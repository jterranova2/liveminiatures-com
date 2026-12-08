

// Public viewpoints and operator-published snapshot images. Never scrape, archive, or proxy.
export const scenicWebcams=[
  {id:'fogcam',name:'SF State FogCam',operator:'San Francisco State University',lat:37.7228,lon:-122.4785,snapshot:'https://www.fogcam.org/fogcam2.jpg'},
  {id:'funston',name:'Fort Funston coastal view',operator:'Fellow Feathers',lat:37.7181,lon:-122.5018,snapshot:'https://flyfunston.org/old-website/newwebcam/panosmall.jpg'},
]         ;

export function installSfScenicWebcams(stage            ,legend        ,project                               ,redraw         ) {
  const host=document.createElement('div');
  host.className='sf-scenic-pins';host.setAttribute('role','group');host.setAttribute('aria-label','Scenic webcams');host.hidden=true;stage.append(host);
  const directory=document.createElement('details');
  directory.className='sf-scenic-directory';directory.hidden=true;
  directory.innerHTML='<summary>Scenic webcams</summary><p>Choose a viewpoint to see its latest available snapshot here.</p><ul></ul>';
  legend.after(directory);
  const card=document.createElement('section');
  card.id='sf-scenic-snapshot';card.className='sf-scenic-snapshot';card.hidden=true;card.setAttribute('aria-labelledby','sf-scenic-name');
  card.innerHTML='<header><h2 id="sf-scenic-name"></h2><button type="button" class="sf-scenic-close" aria-label="Close camera snapshot">×</button></header><p class="sf-scenic-operator"></p><div class="sf-scenic-image"></div><footer><span role="status"></span><button type="button" class="sf-scenic-refresh">Refresh</button></footer>';
  document.body.append(card);
  const title=card.querySelector('h2') ,operator=card.querySelector                      ('.sf-scenic-operator') ,imageHost=card.querySelector('.sf-scenic-image') ,status=card.querySelector('footer span') ,refresh=card.querySelector                   ('.sf-scenic-refresh') ,close=card.querySelector                   ('.sf-scenic-close') ;
  let active                                       ,trigger                            ,timer=0,revision=0;
  function cancel() {
    revision++;window.clearTimeout(timer);imageHost.replaceChildren();refresh.disabled=false;
  }
  function load() {
    if(!active||card.hidden)return;
    cancel();
    const id=revision,img=document.createElement('img');
    img.alt='Camera snapshot: '+active.name;img.referrerPolicy='no-referrer';img.decoding='async';img.hidden=true;
    status.textContent='Loading snapshot…';refresh.disabled=true;
    const finish=(ok        )=>{
      if(id!==revision)return;
      window.clearTimeout(timer);refresh.disabled=false;
      if(ok){img.hidden=false;status.textContent='Latest available from camera';}
      else {imageHost.replaceChildren();status.textContent='Snapshot unavailable. Try Refresh.';}
      redraw();
    };
    img.onload=()=>finish(img.naturalWidth>0);img.onerror=()=>finish(false);
    imageHost.append(img);
    timer=window.setTimeout(()=>{if(id===revision){finish(false);revision++;}},9000);
    img.src=active.snapshot+'?t='+Date.now();
    redraw();
  }
  function open(c                             ,from                  ) {
    active=c;trigger=from;title.textContent=c.name;operator.textContent=c.operator;card.hidden=false;sync();load();close.focus({preventScroll:true});
  }
  function dismiss(restore        ) {
    cancel();card.hidden=true;
    if(restore&&trigger&&!trigger.hidden)trigger.focus({preventScroll:true});
    trigger=undefined;active=undefined;sync();redraw();
  }
  function makeButton(c                             ){
    const el=document.createElement('button');el.type='button';el.setAttribute('aria-controls',card.id);el.setAttribute('aria-expanded','false');
    el.addEventListener('pointerdown',e=>e.stopPropagation());
    el.addEventListener('click',e=>{e.stopPropagation();open(c,el);});
    return el;
  }
  const pins=scenicWebcams.map(c=>{
    const el=makeButton(c);el.className='sf-scenic-pin';el.title=c.name;
    el.setAttribute('aria-label',c.name+' camera snapshot');el.hidden=true;
    el.innerHTML='<svg viewBox="0 0 20 20" width="17" height="17" aria-hidden="true"><rect x="2.5" y="4.5" width="15" height="11" rx="2"/><path d="M4 13l4.5-5 3.1 3 2.1-1.9L16 12"/><circle cx="12.4" cy="7.7" r=".9"/></svg>';
    host.append(el);
    const li=document.createElement('li'),listed=makeButton(c);
    listed.textContent=c.name;li.append(listed);directory.querySelector('ul') .append(li);
    return {...c,el,listed};
  });
  function sync(){
    for(const p of pins) for(const el of [p.el,p.listed])el.setAttribute('aria-expanded',String(p.id===active?.id));
  }
  let enabled=false;
  close.addEventListener('click',()=>dismiss(true));refresh.addEventListener('click',load);
  for(const e of ['pointerdown','pointermove','click','wheel'])card.addEventListener(e,event=>event.stopPropagation());
  for(const el of [card,host,directory])el.addEventListener('keydown',e=>{if(e.key==='Escape'&&active){e.stopPropagation();dismiss(true);}});
  directory.addEventListener('toggle',redraw);
  return {
    set(show        ){
      if(enabled===show)return;
      enabled=show;host.hidden=directory.hidden=!show;
      if(!show){directory.open=false;dismiss(false);}
      redraw();
    },
    draw(){
      if(!enabled)return;
      const rectangles=[...document.querySelectorAll             ('.lm-bar,#caption,.sf-camera-controls,.lm-zoom,.viewcard:not([hidden]),#sf-camera-selected:not([hidden]),#sf-scenic-snapshot:not([hidden]),.sf-address-pin[aria-pressed=true]:not([hidden]),.sf-camera-pin:not([hidden])')].map(e=>e.getBoundingClientRect()).filter(r=>r.width&&r.height);
      const taken        =[];
      const radius=matchMedia('(pointer:coarse)').matches?22:17;
      for(const {el,lat,lon} of pins){
        const {x,y}=project(lat,lon);
        const collision=rectangles.some(r=>x>r.left-radius&&x<r.right+radius&&y>r.top-radius&&y<r.bottom+radius);
        const shown=!collision&&x>=radius&&x<innerWidth-radius&&y>=radius&&y<innerHeight-radius&&!taken.some(p=>Math.hypot(x-p.x,y-p.y)<radius*2);
        el.hidden=!shown;
        if(shown){taken.push({x,y});el.style.transform='translate('+x+'px,'+y+'px) translate(-50%,-50%)';}
      }
    }
  };
}