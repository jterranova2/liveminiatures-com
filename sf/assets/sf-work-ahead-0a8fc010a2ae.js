import { closureSource, shiftClosures } from './sf-address-closures-056503873445.js';
import { permitSource, permitsFrom, withinPermitWindow } from './sf-work-permits-fcc0ce1ad9a4.js';
import { toPacificInstant } from './sf-stop-review-91cbf8fd2dd0.js';

const tz='America/Los_Angeles', maxDay=30, dayMs=864e5;
const dayKey=new Intl.DateTimeFormat('en-CA',{timeZone:tz,year:'numeric',month:'2-digit',day:'2-digit'});
const pretty=new Intl.DateTimeFormat('en-US',{timeZone:'UTC',weekday:'short',month:'short',day:'numeric'});
const plus=(date       ,n       )=>new Date(Date.parse(date+'T00:00:00Z')+n*dayMs).toISOString().slice(0,10);
const dayStart=(date       )=>toPacificInstant(date,'00:00');
const inSF=(lat       ,lon       )=>lat>=37.69&&lat<=37.84&&lon>=-122.54&&lon<=-122.35;





async function upcomingPermits(first       , last       ){
  const cap=6000;
  const params=new URLSearchParams({
    $select:'permit_number,street_name,cross_street,permit_type,status,permit_start_date,permit_end_date,latitude,longitude,data_as_of,dba_name',
    $where:"status IN ('ACTIVE','APPROVED') AND permit_start_date < '"+plus(last,1)+"T00:00:00' AND permit_end_date >= '"+first+"T00:00:00' AND latitude IS NOT NULL AND longitude IS NOT NULL",
    $order:'permit_number,:id',$limit:String(cap),
  });
  const r=await fetch('https://data.sf.gov/resource/bpc9-7sus.json?'+params,{signal:AbortSignal.timeout(10000),credentials:'omit',referrerPolicy:'no-referrer'});
  if(!r.ok)throw Error('Permit feed unavailable');
  const raw=await r.json();if(!Array.isArray(raw))throw Error('Invalid permit data');
  const rows=permitsFrom(raw);
  if(raw.length&&!rows.length)throw Error('No usable permit data');
  return {rows,partial:raw.length>=cap||raw.some(x=>!x?.permit_start_date||!x?.permit_end_date)};
}

function cityClosures(rows    ){
  const result=new Map          ();
  for(const c of rows) {
    const lines=c.lines.filter(l=>l.some(([lon,lat])=>inSF(lat,lon)));
    if(!lines.length)continue;
    const id=JSON.stringify([c.street,c.from,c.to,c.start,c.end,c.impact,c.direction,lines]);
    if(!result.has(id))result.set(id,{...c,lines});
  }
  return [...result.values()];
}


export function installWorkAhead(stage            , before        , legendHost            , project                            ,redraw         ,dateChanged                                             =()=>{},
  scope                                                                               =()=>({permits:()=>true,closures:true,closuresOnly:false,note:''})){
  const canvas=document.createElement('canvas');canvas.className='viewfx sf-work-ahead-canvas';canvas.hidden=true;
  canvas.setAttribute('aria-hidden','true');stage.insertBefore(canvas,before);
  const ctx=canvas.getContext('2d');
  const panel=document.createElement('details');panel.className='sf-work-ahead';panel.setAttribute('name','sf-map-tools');
  panel.innerHTML='<summary>Date slider <small>Off</small></summary><div class="sf-date-popover"><label for="sf-work-ahead-day">Pick a day <output for="sf-work-ahead-day"></output></label><input id="sf-work-ahead-day" type="range" min="0" max="30" step="1" value="0" aria-describedby="sf-work-ahead-description"><div class="sf-work-ahead-range" aria-hidden="true"><span>Today</span><span>+30 days</span></div><div class="sf-work-ahead-key"><span>○ Permit window</span><span>━ Scheduled restriction</span></div><p id="sf-work-ahead-status" role="status"></p><p id="sf-work-ahead-description">San Francisco time. Published dates only, not actual crew schedules. No record does not mean the street is clear.</p><div class="sf-date-footer"><p class="sf-work-ahead-sources"></p><button type="button" class="sf-date-off">Turn off</button></div></div>';
  legendHost.append(panel);
  const dateLabel=panel.querySelector                   ('output') ;
  const slider=panel.querySelector                  ('input') ;
  const note=panel.querySelector             ('#sf-work-ahead-status') ;
  const heading=panel.querySelector             ('summary small') ;
  const feeds=panel.querySelector             ('.sf-work-ahead-sources') ;
  for(const [href,label] of [[permitSource,'SF Public Works'],[closureSource,'SFMTA']]){
    if(feeds.childNodes.length)feeds.append(' · ');
    const a=document.createElement('a');a.href=href;a.textContent=label;a.rel='noopener noreferrer';a.target='_blank';feeds.append(a);
  }
  let available=false,restorePreview=false,enabled=false,base='',saved=0,loading=false,generation=0;
  let permitData                                     , closeData                                     ;
  let permits    =[], closures    =[];
  function update(){
    if(!base)return;
    const n=Number(slider.value), date=plus(base,n), label=pretty.format(Date.parse(date+'T12:00:00Z'));
    dateLabel.value=label;slider.setAttribute('aria-valuetext',(n===0?'Today, ':'')+label+' San Francisco time');
    if(enabled)heading.textContent=n===0?'Today':label;
    const from=dayStart(date), until=dayStart(plus(date,1));
    permits=permitData?.rows.filter(p=>withinPermitWindow(p,date,date))??[];
    closures=closeData?.rows.filter(c=>c.end>from&&c.start<until)??[];
    if(enabled)dateChanged(date,{loading,permits:permitData?{rows:permits,partial:permitData.partial}:undefined,closures:closeData?{rows:closures,partial:closeData.partial}:undefined});
    const show=scope(), listed=permits.filter(show.permits), permitCount=new Set(listed.map(p=>p.id)).size;
    if(!enabled)note.textContent='Move the slider to preview a day. Until then the map keeps its current window.';
    else if(show.note)note.textContent=show.note;
    else if(loading)note.textContent='Checking published city records…';
    else{
      const p=permitData?(permitData.partial?'At least ':'')+permitCount+' permit'+(permitCount===1?'':'s')+' at '+listed.length.toLocaleString('en-US')+' location'+(listed.length===1?'':'s'):'Permits unavailable';
      const c=closeData?(closeData.partial?'at least ':'')+closures.length+' restriction'+(closures.length===1?'':'s'):'restrictions unavailable';
      note.textContent=(show.closuresOnly?c:p+(show.closures?' · '+c:''))+'.'+((permitData?.partial||closeData?.partial)?' Some records could not be checked.':'')+(permitData&&closeData?'':' Move the slider to retry.');
    }
    if(enabled&&n>14&&!show.note&&!show.closuresOnly&&!loading)note.textContent+=' The city lists new permits only about 14 days ahead, so later days look quieter than they will be.';
    redraw();
  }
  async function load(){
    const day=dayKey.format(Date.now());
    // Past midnight, keep the day that was picked instead of the distance from today.
    if(base&&base!==day)slider.value=String(Math.max(0,Math.round((Date.parse(plus(base,Number(slider.value)))-Date.parse(day))/dayMs)));
    if((loading||Date.now()-saved<5*60_000)&&base===day){update();return;}
    const token=++generation;base=day;loading=true;permitData=closeData=undefined;update();
    const last=plus(base,maxDay);
    const [ps,cs]=await Promise.allSettled([upcomingPermits(base,last),shiftClosures(dayStart(base),dayStart(plus(last,1)))]);
    if(token!==generation)return;
    permitData=ps.status==='fulfilled'?ps.value:undefined;
    closeData=cs.status==='fulfilled'?{...cs.value,rows:cityClosures(cs.value.rows)}:undefined;
    // After a failed check, moving the slider tries again, at most every 15 seconds.
    saved=permitData&&closeData?Date.now():Date.now()-5*60_000+15_000;loading=false;update();
  }
  function setEnabled(on        , preserveDay=false){
    if(on&&!available)return;
    if(on===enabled)return;
    enabled=on;
    canvas.hidden=!on;
    if(on){if(!preserveDay)slider.value='0';void load();}
    else {panel.open=false;slider.value='0';heading.textContent='Off';dateChanged(null);update();}
  }
  panel.querySelector                   ('.sf-date-off') .onclick=()=>{
    setEnabled(false);panel.querySelector('summary') .focus();
  };
  // Opening the panel only shows it. The preview starts when someone moves the slider, and Turn off ends it.
  panel.addEventListener('toggle',()=>{if(panel.open&&!enabled){base=dayKey.format(Date.now());update();}});
  document.addEventListener('pointerdown',e=>{if(panel.open && !panel.contains(e.target        ))panel.open=false;});
  panel.addEventListener('keydown',e=>{if(e.key==='Escape'&&panel.open){e.preventDefault();e.stopPropagation();panel.open=false;panel.querySelector('summary') .focus();}});
  slider.oninput=()=>{if(!enabled)setEnabled(true,true);else if(!permitData||!closeData||base!==dayKey.format(Date.now()))void load();else update();};
  document.addEventListener('visibilitychange',()=>{if(enabled&&!document.hidden)void load();});
  setInterval(()=>{if(enabled&&!document.hidden&&base!==dayKey.format(Date.now()))void load();},60_000);
  return {
    setAvailable(on        ){
      if(on===available)return;
      available=on;
      legendHost.hidden=!on;
      if(on){
        if(restorePreview)setEnabled(true,true);
      }else{
        const day=slider.value;
        restorePreview=enabled;
        setEnabled(false);
        slider.value=day;
      }
    },
    refresh(){if(base)update();},
    open(){if(available){panel.open=true;setEnabled(true);}},
    draw(){
      if(!enabled||!ctx)return;
      const w=innerWidth,h=innerHeight,dpr=Math.min(devicePixelRatio||1,1.5);
      if(canvas.width!==Math.round(w*dpr)||canvas.height!==Math.round(h*dpr)){canvas.width=Math.round(w*dpr);canvas.height=Math.round(h*dpr);}
      ctx.setTransform(dpr,0,0,dpr,0,0);ctx.clearRect(0,0,w,h);
      ctx.lineCap='round';ctx.lineJoin='round';ctx.beginPath();
      const show=scope();
      if(show.closures)for(const c of closures) for(const l of c.lines) {
        for(let i=0;i<l.length;i++){
          const [lon,lat]=l[i],{x,y}=project(lat,lon);
          if(i===0)ctx.moveTo(x,y);else ctx.lineTo(x,y);
        }
      }
      ctx.strokeStyle='#142129';ctx.lineWidth=5;ctx.stroke();
      ctx.strokeStyle='#ff9e58';ctx.lineWidth=2.4;ctx.stroke();
      const taken=new Set        ();ctx.beginPath();
      for(const p of permits){
        if(!show.permits(p))continue;
        const {x,y}=project(p.lat,p.lon);if(!(x>=0&&x<=w&&y>=0&&y<=h))continue;
        const key=Math.round(x/8)+':'+Math.round(y/8);if(taken.has(key))continue;taken.add(key);
        ctx.moveTo(x+3.8,y);ctx.arc(x,y,3.8,0,2*Math.PI);
      }
      ctx.fillStyle='#162a30';ctx.fill();ctx.strokeStyle='#b5f5e2';ctx.lineWidth=1.6;ctx.stroke();
    },
  };
}
