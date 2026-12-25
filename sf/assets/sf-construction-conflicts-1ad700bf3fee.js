import { closureSource, shiftClosures } from './sf-address-closures-056503873445.js';
import { niceDay, permitSource } from './sf-work-permits-fcc0ce1ad9a4.js';
import { toPacificInstant } from './sf-stop-review-d6a6aa4fc056.js';






const fmt = new Intl.DateTimeFormat('en-CA', {timeZone:'America/Los_Angeles',year:'numeric',month:'2-digit',day:'2-digit'});
const lat0=37.75, lon0=-122.46, latStep=200/110540, lonStep=200/(111320*Math.cos(lat0*Math.PI/180));
const coord = (lat       , lon       ) => [Math.floor((lat-lat0)/latStep), Math.floor((lon-lon0)/lonStep)]         ;
const inCity = (lat       , lon       ) => lat>37.70 && lat<37.84 && lon>-122.52 && lon<-122.36;
const key = ([y,x]                         ) => y+':'+x;

export function conflictZones(permits           , closures          , from       , to       ) {
  const cells=new Map                                                                          ();
  for(const p of permits){
    if(!inCity(p.lat,p.lon)) continue;
    const ij=coord(p.lat,p.lon), k=key(ij);
    let cell=cells.get(k);
    if(!cell){cell={ids:new Set(),latSum:0,lonSum:0,overlap:false};cells.set(k,cell);}
    if(cell.ids.has(p.id))continue;
    cell.ids.add(p.id);
    cell.latSum+=p.lat;
    cell.lonSum+=p.lon;
  }
  for(const c of closures){
    if(c.start>=to || c.end<=from) continue;
    for(const line of c.lines) for(let i=1;i<line.length;i++){
      const [ax,ay]=line[i-1], [bx,by]=line[i];
      const n=Math.min(600,Math.max(1,Math.ceil(Math.hypot((bx-ax)/lonStep,(by-ay)/latStep)*5)));
      for(let j=0;j<=n;j++){
        const u=j/n, cell=cells.get(key(coord(ay+(by-ay)*u,ax+(bx-ax)*u)));
        if(cell)cell.overlap=true;
      }
    }
  }
  return [...cells.values()].map(({latSum,lonSum,ids,overlap})=>({lat:latSum/ids.size,lon:lonSum/ids.size,count:ids.size,overlap}));
}

function chip(rgb       ){
  const c=document.createElement('canvas');c.width=c.height=96;
  const ctx=c.getContext('2d') ;
  const g=ctx.createRadialGradient(48,48,0,48,48,48);
  g.addColorStop(0,'rgba('+rgb+',0.85)');g.addColorStop(.35,'rgba('+rgb+',0.42)');
  g.addColorStop(.70,'rgba('+rgb+',0.09)');g.addColorStop(1,'rgba('+rgb+',0)');
  ctx.fillStyle=g;ctx.fillRect(0,0,96,96);return c;
}

export function installConstructionConflicts(
  stage             , before         , legendHost         , project                             ,
  redraw          , loadPermits                                  , visibleKm           , matches                      =()=>true,
){
  const canvas=document.createElement('canvas');canvas.className='viewfx sf-conflicts-canvas';canvas.hidden=true;
  canvas.setAttribute('aria-hidden','true');stage.insertBefore(canvas,before);
  const ctx=canvas.getContext('2d');
  const legend=document.createElement('details');legend.className='sf-conflicts-legend';legend.hidden=true;
  legend.innerHTML='<summary><span aria-hidden="true"></span> Permit clusters <small>Today</small></summary><p class="sf-conflicts-state" role="status"></p><ul><li>Amber: Three or more nearby permits</li><li>Coral: Cluster near a scheduled restriction</li></ul><p>Halos summarize nearby records for the selected date and fade at block zoom. Permit pins may cover a wider date window. Halos do not show closure limits or confirm site access.</p><p><a rel="noopener noreferrer" target="_blank">SF Public Works</a> · <a rel="noopener noreferrer" target="_blank">SFMTA</a></p>';
  const [pLink,cLink]=legend.querySelectorAll('a');pLink.href=permitSource;cLink.href=closureSource;
  const state=legend.querySelector             ('.sf-conflicts-state') ;
  const summary=legend.querySelector('summary') ;
  legendHost.append(legend);
  let enabled=false, pending=false, checked=0, checkedDate='', lastAttempt=0;
  let previewDate            =null, preview                              ;
  let normal                              ;
  let zones                                 =[], gold                            , coral                            ;
  function status(text       , short='Today'){
    state.textContent=text; summary.querySelector('small') .textContent=short;
    legend.classList.toggle('sf-conflicts-notice',short!=='Today');
  }
  function limits(date       ){
    const tomorrow=new Date(Date.parse(date+'T00:00:00Z')+864e5).toISOString().slice(0,10);
    return [toPacificInstant(date,'00:00'),toPacificInstant(tomorrow,'00:00')]         ;
  }
  function present(){
    if(!enabled)return;
    const date=previewDate??fmt.format(Date.now()), isPreview=previewDate!==null;
    const data=isPreview?preview:checkedDate===date?normal:undefined;
    const scope=isPreview?' on '+niceDay(date):' today';
    if(!data||data.loading){zones=[];status('Checking city feeds for permits and restrictions'+scope+'.','Checking…');redraw();return;}
    if(!data.permits){zones=[];status('Permit feed unavailable'+scope+'. No conflict shading is shown.','Unavailable');redraw();return;}
    const [from,to]=limits(date), p=data.permits, c=data.closures, incomplete=p.partial||!c||c.partial;
    zones=conflictZones(p.rows.filter(matches),c?.rows??[],from,to).filter(zone=>zone.count>=3);
    const pt=new Intl.DateTimeFormat('en-US',{timeZone:'America/Los_Angeles',hour:'numeric',minute:'2-digit'}).format(checked);
    const n=zones.filter(z=>z.overlap).length;
    const suffix=!c?' Closure feed unavailable; only permits are shown.':incomplete?' City feed coverage is incomplete.':'';
    status(zones.length+(zones.length===1?' permit cluster':' permit clusters')+scope+'; '+(!c?'overlap unknown':n+' near '+(n===1?'a scheduled restriction':'scheduled restrictions'))+'.'+(isPreview?'':' Checked '+pt+' PT.')+suffix,incomplete?'Partial':zones.length?(isPreview?'Preview':'Today'):'No clusters');
    redraw();
  }
  async function load(){
    if(previewDate)return;
    const now=Date.now(), date=fmt.format(now);
    if(pending || (date===checkedDate && now-checked<5*60_000) || now-lastAttempt<30_000)return;
    lastAttempt=now;checkedDate=date;pending=true;normal=undefined;present();
    const [from,to]=limits(date);
    const [p,c]=await Promise.allSettled([loadPermits(date),shiftClosures(from,to)]);
    pending=false;checked=Date.now();
    normal={loading:false,permits:p.status==='fulfilled'?{rows:p.value.locations,partial:p.value.partial}:undefined,closures:c.status==='fulfilled'?c.value:undefined};
    present();
  }
  document.addEventListener('visibilitychange',()=>{if(enabled&&!document.hidden)void load();});
  setInterval(()=>{if(enabled&&!document.hidden)void load();},60_000);
  return {
    set(on        ){
      if(on===enabled)return;
      enabled=on;legend.hidden=canvas.hidden=!on;
      if(on){present();void load();}
      else {
        legend.open=false;
        zones=[];
        // Discard the backing bitmap too, including when a browser keeps the old composited canvas.
        if(ctx){ctx.setTransform(1,0,0,1,0,0);ctx.clearRect(0,0,canvas.width,canvas.height);}
      }
      redraw();
    },
    refreshFilter:present,
    setPreviewDay(date            ,data                     ){
      if(previewDate===date&&preview===data)return;
      previewDate=date;preview=data;present();if(enabled&&!previewDate)void load();
    },
    draw(){
      if(!enabled||canvas.hidden||!ctx)return;
      const w=innerWidth,h=innerHeight, dpr=Math.min(devicePixelRatio||1,1.5);
      if(canvas.width!==Math.round(w*dpr)||canvas.height!==Math.round(h*dpr)){canvas.width=Math.round(w*dpr);canvas.height=Math.round(h*dpr);}
      ctx.setTransform(dpr,0,0,dpr,0,0);ctx.clearRect(0,0,w,h);
      const km=visibleKm();
      if(!zones.length||!Number.isFinite(km)||km<=1.4)return;
      const fade=Math.min(1,(km-1.4)/1.6);
      const r=Math.max(5,Math.min(22,.055/km*w));
      gold??=chip('255,168,83');coral??=chip('255,111,94');
      for(const overlap of [false,true])for(const z of zones){
        if(z.overlap!==overlap)continue;
        const {x,y}=project(z.lat,z.lon);if(!(x>=-r&&x<=w+r&&y>=-r&&y<=h+r))continue;
        ctx.globalAlpha=fade*Math.min(.22,.09+.035*Math.log2(z.count));
        ctx.drawImage(overlap?coral:gold,x-r,y-r,r*2,r*2);
      }
      ctx.globalAlpha=1;
    },
  };
}
