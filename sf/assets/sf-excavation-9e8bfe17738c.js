const SOURCE='https://data.sf.gov/City-Infrastructure/Utility-Excavation-Moratorium-Streets/5wbp-dwzt';
const RULES='https://sfpublicworks.org/node/35266';
const CENTERLINES=new URL('./sf-excavation-centerlines-f22739452867.json',import.meta.url);
const zfmt=new Intl.DateTimeFormat('en-CA',{timeZone:'America/Los_Angeles',year:'numeric',month:'2-digit',day:'2-digit'});
const dfmt=new Intl.DateTimeFormat('en-US',{timeZone:'UTC',month:'short',day:'numeric',year:'numeric'});
const date=(s       )=>dfmt.format(new Date(s+'T12:00:00Z'));






const validDay=(s       )=>/^\d{4}-\d{2}-\d{2}$/.test(s)&&Number.isFinite(Date.parse(s));
export function restrictionRecords(rows      ,day       )             {
  const distinct=new Map                   ();
  for(const row of rows){
    const cnn=String(row.cnn??''),start=String(row.effectivedate??'').slice(0,10),end=String(row.expirationdate??'').slice(0,10);
    const street=String(row.streetname??'').trim().slice(0,100),limits=String(row.limits??'').trim().slice(0,180);
    const lat=Number(row.latitude),lon=Number(row.longitude);
    if(!/^\d{1,10}$/.test(cnn)||!street||!validDay(start)||!validDay(end)||start>day||end<day||!(lat>37.68&&lat<37.86&&lon>-122.55&&lon<-122.34))continue;
    const prior=distinct.get(cnn);
    if(!prior||prior.end<end)distinct.set(cnn,{cnn,street,limits,start,end,lat,lon});
  }
  return [...distinct.values()];
}
function dist(p   ,a   ,b   ){
  const dx=b.x-a.x,dy=b.y-a.y,l=dx*dx+dy*dy;
  const t=l?Math.min(1,Math.max(0,((p.x-a.x)*dx+(p.y-a.y)*dy)/l)):0;
  return Math.hypot(p.x-a.x-dx*t,p.y-a.y-dy*t);
}
export function installExcavation(stage            ,before        ,host        ,project                            ,redraw         ,visibleKm           ){
  const canvas=document.createElement('canvas');canvas.className='viewfx sf-excavation-canvas';canvas.hidden=true;canvas.setAttribute('aria-hidden','true');stage.insertBefore(canvas,before);
  const ctx=canvas.getContext('2d');
  const info=document.createElement('details');info.className='sf-excavation-info';info.hidden=true;
  info.innerHTML='<summary><i aria-hidden="true"></i> Excavation restrictions <small>Checking</small></summary><div class="sf-excavation-body"><p class="sf-excavation-state" role="status"></p><p>Dashed lines mark city-listed street segments; hollow dots mark intersections or records without a matched line. Tap a mark for dates.</p><p>For planning only. Verify exceptions and current requirements with Public Works. Unmarked streets are not cleared for excavation.</p><p><a target="_blank" rel="noopener noreferrer">City restriction records</a> <span aria-hidden="true">·</span> <a target="_blank" rel="noopener noreferrer">Public Works guidance</a></p><div class="sf-excavation-selected" hidden><strong></strong><p class="sf-excavation-limits"></p><p class="sf-excavation-dates" role="status"></p><button type="button">Clear selection</button></div></div>';
  const [dataLink,ruleLink]=info.querySelectorAll('a');dataLink.href=SOURCE;ruleLink.href=RULES;host.after(info);
  const state=info.querySelector             ('.sf-excavation-state') ,badge=info.querySelector             ('small') ,selection=info.querySelector             ('.sf-excavation-selected') ;
  let enabled=false,records             =[],geometry         ={},day='',since=0,loading=false,hit      =[],selected='',displayed='',shapesOk=false;
  let geometryPromise                            ;
  function status(msg       ,short       ){state.textContent=msg;badge.textContent=short;}
  function clear(){selected='';selection.hidden=true;redraw();}
  selection.querySelector('button') .onclick=clear;
  async function refresh(){
    if(!enabled||loading)return;
    const today=zfmt.format(new Date());
    if(day===today&&Date.now()-since<5*60_000)return;
    loading=true;records=[];clear();status('Loading published Public Works records.','Checking');
    const url=new URL('https://data.sf.gov/resource/5wbp-dwzt.json');
    url.search=new URLSearchParams({
      '$select':'cnn,streetname,limits,effectivedate,expirationdate,latitude,longitude',
      '$where':"effectivedate <= '"+today+"T23:59:59' AND expirationdate >= '"+today+"T00:00:00'",
      '$order':'cnn,expirationdate DESC,id','$limit':'10000',
    }).toString();
    const fetchJson=async(u    )=>{
      const res=await fetch(u,{signal:AbortSignal.timeout(15000),credentials:'omit',referrerPolicy:'no-referrer'});
      if(!res.ok)throw Error('Request failed');return res.json();
    };
    if(!geometryPromise)geometryPromise=fetchJson(CENTERLINES).then(d=>{
      if(!d||Array.isArray(d)||typeof d!=='object')throw Error('Geometry unavailable');
      shapesOk=true;return d            ;
    }).catch(()=>{geometryPromise=undefined;shapesOk=false;return {};});
    try{
      const [raw,lines]=await Promise.all([fetchJson(url),geometryPromise]);
      if(!Array.isArray(raw)||raw.length>=10000||!raw.every(r=>r&&typeof r==='object'))throw Error('Unexpected records');
      const rows=restrictionRecords(raw,today);
      if(raw.length&&!rows.length)throw Error('Invalid record coverage');
      geometry=lines;records=rows;day=today;since=Date.now();displayed=rows.length?rows.length.toLocaleString()+' listed':'No records';
      status(rows.length.toLocaleString()+' locations listed by SF Public Works for '+date(today)+'.'+(shapesOk?'':' Street lines unavailable; showing published points.'),displayed);
    } catch {
      day='';records=[];status('City restrictions are unavailable. Turn the layer off and on to retry, or check the Public Works source.','Unavailable');
    } finally {loading=false;redraw();}
  }
  document.addEventListener('visibilitychange',()=>{if(!document.hidden)void refresh();});
  stage.addEventListener('pointerdown',e=>{
    if(!enabled||!e.isPrimary||e.button!==0||!(e.target instanceof Element)||e.target.closest('button,input,select,a,label,dialog')){pointer=undefined;return;}
    pointer={x:e.clientX,y:e.clientY};
  });
  let pointer             ;
  stage.addEventListener('pointercancel',()=>{pointer=undefined;});
  stage.addEventListener('pointerup',e=>{
    const prior=pointer;pointer=undefined;
    if(!enabled||!e.isPrimary||visibleKm()>3||!prior||Math.hypot(prior.x-e.clientX,prior.y-e.clientY)>10)return;
    const p={x:e.clientX,y:e.clientY};
    let choice                     ,best=matchMedia('(pointer:coarse)').matches?16:11;
    for(const h of hit){
      if(h.dot){const d=dist(p,h.dot,h.dot);if(d<=best){best=d;choice=h.r;}}
      if(h.line)for(let i=1;i<h.line.length;i++){const d=dist(p,h.line[i-1],h.line[i]);if(d<best){best=d;choice=h.r;}}
    }
    if(!choice)return;
    openRecord(choice);
  });
  // A tap and the keyboard (sf-mark-keys) open the same record.
  function openRecord(choice           ){
    selected=choice.cnn;info.open=true;selection.hidden=false;
    selection.querySelector('strong') .textContent=choice.street;
    selection.querySelector('.sf-excavation-limits') .textContent=choice.limits||'Limits not specified in city record.';
    selection.querySelector('.sf-excavation-dates') .textContent='Paved '+date(choice.start)+' · Listed end '+date(choice.end)+'.';
    redraw();
    return choice.street+'. '+(choice.limits||'Limits not specified in city record')+'. Details are open under Excavation restrictions.';
  }
  // One point per record: the middle of the part of its line that is on screen.
  function anchor(h    )             {
    const seen=(p   )=>p.x>=0&&p.x<=innerWidth&&p.y>=0&&p.y<=innerHeight;
    if(h.dot)return seen(h.dot)?h.dot:undefined;
    const line=h.line ,sizes=line.slice(1).map((p,i)=>Math.hypot(p.x-line[i].x,p.y-line[i].y)),total=sizes.reduce((a,b)=>a+b,0);
    const points     =[];
    for(let step=0;step<=20;step++){
      let left=total*step/20,i=0;
      while(i<sizes.length-1&&left>sizes[i])left-=sizes[i++];
      const t=sizes[i]?Math.min(1,left/sizes[i]):0,a=line[i],b=line[i+1]??a,p={x:a.x+(b.x-a.x)*t,y:a.y+(b.y-a.y)*t};
      if(seen(p))points.push(p);
    }
    return points[points.length>>1];
  }
  const markKeys={
    on:()=>enabled,
    label:()=>'Excavation restriction marks',
    empty:()=>!records.length?state.textContent||'No excavation records loaded.':visibleKm()>3?'Zoom in to step through excavation restrictions.':'No excavation restrictions listed in this part of the map. Unmarked streets are not cleared for excavation.',
    marks(){
      const found=new Map                                                                   ();
      for(const h of hit){
        const r=h.r,at=found.has(r.cnn)?undefined:anchor(h);
        if(at)found.set(r.cnn,{key:r.cnn,...at,open:()=>openRecord(r),name:r.street+(r.limits?', '+r.limits:'')+'. Listed end '+date(r.end)+'.'});
      }
      return [...found.values()];
    },
    close:()=>{const open=Boolean(selected);if(open)clear();return open;},
  };
  return {
    markKeys,
    set(on        ){if(on===enabled)return;enabled=on;info.hidden=canvas.hidden=!on;if(on)void refresh();else{info.open=false;hit=[];clear();}redraw();},
    draw(){
      if(!enabled||!ctx)return;
      const w=innerWidth,h=innerHeight,dpr=Math.min(devicePixelRatio||1,1.5),km=visibleKm(),close=km<=3;
      if(canvas.width!==Math.round(w*dpr)||canvas.height!==Math.round(h*dpr)){canvas.width=Math.round(w*dpr);canvas.height=Math.round(h*dpr);}
      ctx.setTransform(dpr,0,0,dpr,0,0);ctx.clearRect(0,0,w,h);hit=[];
      if(records.length&&badge.textContent!==(close?displayed:'Zoom in for details'))badge.textContent=close?displayed:'Zoom in for details';
      const lines         =[],dots     =[],focus      =[];
      for(const r of records){
        const c=project(r.lat,r.lon);
        if(!Number.isFinite(c.x)||!Number.isFinite(c.y)||c.x<-120||c.x>w+120||c.y<-120||c.y>h+120)continue;
        const l=geometry[r.cnn];
        if(l?.length){
          for(const path of l){
            const line=path.map(([lon,lat])=>project(lat,lon));
            if(line.some(p=>!Number.isFinite(p.x)||!Number.isFinite(p.y)))continue;
            if(close)hit.push({r,line});lines.push(line);if(selected===r.cnn)focus.push({r,line});
          }
        }else{if(close)hit.push({r,dot:c});dots.push(c);if(selected===r.cnn)focus.push({r,dot:c});}
      }
      ctx.lineCap='round';ctx.lineJoin='round';
      const paths=(ls         )=>{ctx.beginPath();for(const a of ls){ctx.moveTo(a[0].x,a[0].y);for(let i=1;i<a.length;i++)ctx.lineTo(a[i].x,a[i].y);}};
      paths(lines);ctx.strokeStyle=close?'#1d1435d9':'#241a3b99';ctx.lineWidth=close?6:3;ctx.stroke();
      ctx.setLineDash(close?[5,4]:[]);ctx.strokeStyle=close?'#e1c5fd':'#b99aedd0';ctx.lineWidth=close?2.6:1.5;ctx.stroke();ctx.setLineDash([]);
      ctx.beginPath();const size=close?3.6:1.35;for(const d of dots){ctx.moveTo(d.x+size,d.y);ctx.arc(d.x,d.y,size,0,Math.PI*2);}
      ctx.strokeStyle='#1c1634';ctx.lineWidth=close?3.8:2.2;ctx.stroke();ctx.strokeStyle='#e1c5fd';ctx.lineWidth=close?1.5:1;ctx.stroke();
      if(focus.length){
        paths(focus.flatMap(f=>f.line?[f.line]:[]));for(const f of focus)if(f.dot){ctx.moveTo(f.dot.x+6,f.dot.y);ctx.arc(f.dot.x,f.dot.y,6,0,Math.PI*2);}
        ctx.strokeStyle='#fffaf1';ctx.lineWidth=3;ctx.stroke();
      }
    },
  };
}
