const api='https://services8.arcgis.com/X84q166Srnyl4JMV/arcgis/rest/services/ALERTCalifornia_Camera_Feed/FeatureServer/0/query';
const source='https://www.arcgis.com/home/item.html?id=0c1c1166688f4f2db938194799337be4';
const boxes=[[-125,40,-121.5,42.1],[-121.5,40,-119,42.1],[-125,36.5,-121,40],[-121,36.5,-117,40],[-122,32.4,-118,36.5],[-118,32.4,-114,36.5]];
const fields='OBJECTID,cameraName,siteId,isOnline,viewTime,imageURL,positionPan';
async function query(params,signal){
  const response=await fetch(api+'?'+new URLSearchParams({...params,f:'json',outFields:fields}),{signal,credentials:'omit'});
  if(!response.ok)throw Error('Public camera source unavailable');
  const body=await response.json();
  if(!Array.isArray(body.features))throw Error('Unexpected public camera response');
  return body.features;
}
const frameUrl=value=>{
  try{
    const u=new URL(value);
    if(u.origin==='https://cameras.alertcalifornia.org'&&/^\/public-camera-data\/[^/]+\/latest-frame\.jpg$/.test(u.pathname))return u;
  }catch{}
  return null;
};
const formatTime=new Intl.DateTimeFormat('en-US',{timeZone:'America/Los_Angeles',month:'short',day:'numeric',hour:'numeric',minute:'2-digit',second:'2-digit',timeZoneName:'short'});
export function installAlertCameras(stage, addPin, repaint, project){
  const panel=document.createElement('section');
  panel.className='cal-alert-panel';
  panel.hidden=true;
  panel.setAttribute('aria-label','ALERTCalifornia camera');
  panel.innerHTML='<header><strong>ALERTCalifornia</strong><button type="button" aria-label="Close camera">×</button></header>'+
    '<p class="cal-alert-note" role="status"></p><img hidden alt="Latest public camera image">'+
    '<p class="cal-alert-credit"><a href="'+source+'" target="_blank" rel="noopener noreferrer">ALERTCalifornia | UC San Diego</a> · <a href="https://alertcalifornia.org/terms/" target="_blank" rel="noopener noreferrer">CC BY-NC-ND 4.0</a></p>'+
    '<p class="cal-alert-disclaimer">For public viewing only. Not a fire alert or evacuation guide.</p>';
  const nav=document.createElement('nav');
  nav.className='cal-alert-actions';nav.setAttribute('aria-label','Camera viewing controls');
  nav.innerHTML='<button type="button" data-camera="prev" aria-label="Previous camera">←</button><button type="button" data-camera="play" aria-pressed="false">Play tour</button><button type="button" data-camera="next" aria-label="Next camera">→</button><button type="button" data-camera="size" aria-pressed="false">Enlarge</button>';
  panel.querySelector('header').after(nav);
  const fan=document.createElementNS('http://www.w3.org/2000/svg','svg');
  fan.setAttribute('class','cal-alert-fan');fan.setAttribute('aria-hidden','true');
  fan.style.display='none';fan.innerHTML='<path></path>';
  stage.append(fan,panel);
  const helper=document.querySelector('#cal-alert-layer-status');
  const closeButton=panel.querySelector('header button'), title=panel.querySelector('strong'), note=panel.querySelector('.cal-alert-note'), img=panel.querySelector('img');
  let enabled=false, loaded=false, loading, selected=null, lastUrl='', timer, selection=0, photoRequest;
  const by=k=>nav.querySelector('[data-camera="'+k+'"]'), play=by('play'), size=by('size');
  const cameras=[], seenSites=new Set();
  let direction=null, tourTimer, expanded=false;
  const draw=()=>{
    const cam=selected, bearing=direction;
    if(!cam||!Number.isFinite(bearing)||cam.button.hidden||expanded){fan.style.display='none';return;}
    const t=bearing*Math.PI/180, offset=.08;
    const a=project(cam.lat,cam.lon), b=project(cam.lat+offset*Math.cos(t),cam.lon+offset*Math.sin(t)/Math.cos(cam.lat*Math.PI/180));
    if(!a.visible||!b.visible||Math.hypot(b.x-a.x,b.y-a.y)<.001){fan.style.display='none';return;}
    const angle=Math.atan2(b.y-a.y,b.x-a.x), x=a.x, y=a.y;
    const edge=d=>[x+58*Math.cos(angle+d),y+58*Math.sin(angle+d)].map(v=>Math.round(v*10)/10).join(' ');
    fan.querySelector('path').setAttribute('d','M'+x+' '+y+' L'+edge(-.29)+' A58 58 0 0 1 '+edge(.29)+' Z');
    fan.style.display='';
  };
  function stopTour(){clearInterval(tourTimer);tourTimer=null;play.textContent='Play tour';play.setAttribute('aria-pressed','false');}
  function resize(on){
    expanded=on;const host=on?document.body:stage;if(panel.parentElement!==host)host.append(panel);panel.classList.toggle('cal-alert-expanded',on);panel.dataset.expanded=String(on);
    size.textContent=on?'Shrink':'Enlarge';size.setAttribute('aria-pressed',String(on));if(!panel.hidden)size.focus();draw();
  }
  function step(amount){
    if(cameras.length<2)return;
    const index=cameras.indexOf(selected), next=index<0?(amount>0?0:cameras.length-1):(index+amount+cameras.length)%cameras.length;
    open(cameras[next],true);
  }
  by('prev').onclick=()=>step(-1);by('next').onclick=()=>step(1);
  play.onclick=()=>{
    if(tourTimer){stopTour();return;}
    if(cameras.length<2)return;
    play.textContent='Pause tour';play.setAttribute('aria-pressed','true');
    tourTimer=setInterval(()=>{if(!document.hidden)step(1);},12000);
  };
  size.onclick=()=>resize(!expanded);
  function close(restore=false){
    const button=selected?.button;button?.setAttribute('aria-pressed','false');
    ++selection;clearInterval(timer);photoRequest?.abort();photoRequest=null;
    selected=null;direction=null;lastUrl='';img.hidden=true;img.removeAttribute('src');panel.hidden=true;stopTour();resize(false);draw();
    if(restore&&enabled&&button&&!button.hidden)button.focus();
  }
  closeButton.onclick=()=>close(true);
  panel.addEventListener('keydown',e=>{if(e.key==='Escape'){e.stopPropagation();if(expanded)resize(false);else close(true);}});
  img.addEventListener('error',()=>{img.hidden=true;lastUrl='';note.textContent='The current camera image is unavailable.';});
  async function refresh(){
    if(!selected||document.hidden)return;
    photoRequest?.abort();
    const request=new AbortController(), token=selection, id=selected.id;
    photoRequest=request;
    try{
      const [record]=await query({objectIds:id,returnGeometry:'false'},AbortSignal.any([request.signal,AbortSignal.timeout(9000)]));
      if(token!==selection||photoRequest!==request)return;
      const a=record?.attributes, url=frameUrl(a?.imageURL), ms=Date.parse((a?.viewTime??'').replace(' ','T'));
      if(a?.isOnline!=='online'||!url){direction=null;draw();img.hidden=true;lastUrl='';img.removeAttribute('src');note.textContent='The camera is offline or the image is unavailable.';return;}
      direction=typeof a.positionPan==='number'&&a.positionPan>=0&&a.positionPan<=360?a.positionPan:null;draw();
      note.textContent=Number.isFinite(ms)?'Camera frame: '+formatTime.format(ms)+(Date.now()-ms>300000?' · older image':''):'Camera frame time unavailable';
      url.searchParams.set('frame',Number.isFinite(ms)?String(ms):String(Math.floor(Date.now()/30000)));
      if(lastUrl!==url.href){lastUrl=url.href;img.src=lastUrl;}
      img.hidden=false;
    }catch{
      if(token!==selection||photoRequest!==request||request.signal.aborted)return;
      note.textContent='Could not check for a new image.'+(lastUrl?' Showing the last image loaded.':'');
    }
  }
  function open(camera, keepTour=false){
    if(!keepTour)stopTour();
    const old=selected?.button;
    if(old)old.setAttribute('aria-pressed','false');
    ++selection;clearInterval(timer);photoRequest?.abort();photoRequest=null;
    direction=null;lastUrl='';img.hidden=true;img.removeAttribute('src');
    selected=camera;camera.button.setAttribute('aria-pressed','true');draw();
    for(const k of ['prev','play','next'])by(k).disabled=cameras.length<2;title.textContent=camera.name;note.textContent='Checking the latest camera frame…';
    img.alt='Latest public view from '+camera.name;panel.hidden=false;if(!keepTour)closeButton.focus();
    void refresh();timer=setInterval(refresh,30000);
  }
  function load(){
    const ids=new Set();
    helper.textContent='Loading public camera locations…';
    loading=Promise.allSettled(boxes.map(box=>query({
      where:"organization='alertcalifornia' AND isActive='active'",
      geometry:box.join(','),geometryType:'esriGeometryEnvelope',inSR:4326,outSR:4326,
      spatialRel:'esriSpatialRelIntersects',returnGeometry:'true',orderByFields:'OBJECTID ASC',resultRecordCount:35,
    },AbortSignal.timeout(12000)))).then(results=>{
      for(const result of results){
        if(result.status!=='fulfilled')continue;
        for(const row of result.value){
          const a=row.attributes, point=row.geometry, id=a?.OBJECTID;
          if(!Number.isInteger(id)||ids.has(id)||!a.cameraName||!Number.isFinite(point?.x)||!Number.isFinite(point?.y))continue;
          ids.add(id);
          const button=document.createElement('button');
          button.type='button';button.className='cal-alert-pin';button.hidden=true;
          button.title=a.cameraName;button.setAttribute('aria-label','View '+a.cameraName+' camera');
          button.innerHTML='<svg viewBox="0 0 24 24" width="16" height="16" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.6"><path d="M3 7.5h13v10H3zM16 11l5-3v9l-5-3"/></svg>';
          const camera={id,name:a.cameraName,lat:point.y,lon:point.x,button};
          button.setAttribute('aria-pressed','false');
          if(a.isOnline==='online'&&!seenSites.has(a.siteId||id)){seenSites.add(a.siteId||id);cameras.push(camera);}
          button.onclick=()=>open(camera);stage.append(button);addPin(camera);
        }
      }
      cameras.sort((a,b)=>b.lat-a.lat||a.lon-b.lon);
      loaded=ids.size>0;
      helper.textContent=loaded?'Selected public cameras · tap a pin':'Camera locations unavailable. Toggle to retry.';
      repaint();
    }).finally(()=>{loading=null;});
  }
  return {set(on){if(enabled===on)return;enabled=on;if(!on)close();else if(!loaded&&!loading)load();},close,draw};
}

