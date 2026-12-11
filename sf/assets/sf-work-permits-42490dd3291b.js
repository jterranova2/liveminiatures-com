// Public Works permitted windows, not observed work. Query citywide only.
export const permitSource = 'https://data.sf.gov/d/bpc9-7sus';
                                                                                                                                                       
                                   
                                                                                         
const clean = (x        ) => typeof x === 'string' ? x.trim().slice(0,100) : '';
const companyName = value => {
  const label=clean(value).replace(/\s+/g,' ');
  return /^(?:N\/?A|NONE|UNKNOWN|NOT (?:AVAILABLE|PROVIDED|APPLICABLE)|-|NULL)$/i.test(label)?'':label;
};
const companyKey = value => value.toLowerCase();
const day = (x        ) => { const y = clean(x).slice(0,10); return /^\d{4}-\d{2}-\d{2}$/.test(y) ? y : ''; };
const dateParts = new Intl.DateTimeFormat('en-US',{timeZone:'America/Los_Angeles',year:'numeric',month:'2-digit',day:'2-digit'});
const today = () => { const p=Object.fromEntries(dateParts.formatToParts(new Date()).map(i=>[i.type,i.value])); return p.year+'-'+p.month+'-'+p.day; };
const plus = (d       ,n       ) => new Date(Date.parse(d+'T00:00:00Z')+n*864e5).toISOString().slice(0,10);
export function permitsFrom(rows      ) {
  const seen = new Set        ();
  return rows.flatMap((x)          => {
    if (!x || typeof x!=='object') return [];
    const lat = Number(x.latitude), lon = Number(x.longitude), id = clean(x.permit_number);
    const start=day(x.permit_start_date), end=day(x.permit_end_date), status=clean(x.status).toUpperCase();
    if (!id || !start || !end || start>end || !['APPROVED','ACTIVE'].includes(status) ||
      !(lat>37.70 && lat<37.84 && lon>-122.52 && lon<-122.36)) return [];
    const street=clean(x.street_name), cross=clean(x.cross_street), key=[id,lat,lon,street,cross,start,end].join('|');
    if (seen.has(key)) return [];
    seen.add(key);
    return [{id,lat,lon,street,cross,start,end,status,type:clean(x.permit_type)||'Street-use permit',company:companyName(x.dba_name),updated:day(x.data_as_of)}];
  });
}
export const withinPermitWindow=(p                           ,from       ,to       )=>p.end>=from&&p.start<=to;
const distances=(p       ,lat       ,lon       )=>Math.hypot((p.lat-lat)*110540,(p.lon-lon)*111320*Math.cos(lat*Math.PI/180));
const dates=(p       )=>p.start+' to '+p.end;
export function permitMarker(type       )                             {
  const kind=type.toLowerCase().replace(/[^a-z]/g,'');
  if(['excavation','excstreet','streetexcavation'].includes(kind))return 'diamond';
  if(['tempoccup','addlstspac','temporaryoccupancy','temporarystreetoccupancy','additionalstreetspace','streetspace'].includes(kind))return 'square';
  return 'circle';
}
const symbols = {
  diamond:{name:'Excavation',fill:'#ffc76b',path:'M7 2 12 7 7 12 2 7Z'},
  square:{name:'Street or sidewalk use',fill:'#71deec',path:'M3 3h8v8H3Z'},
  circle:{name:'Other permits',fill:'#d2b5ff',path:'M11.5 7a4.5 4.5 0 1 1-9 0 4.5 4.5 0 1 1 9 0Z'},
};
function permitKey(){
  return '<div class="sf-permits-key" aria-label="Permit map legend"><ul>'+Object.values(symbols).map(t =>
    '<li><svg width="14" height="14" viewBox="0 0 14 14" aria-hidden="true"><path d="'+t.path+'" fill="'+t.fill+'" stroke="#192224" stroke-width="1.2"/></svg>'+t.name+'</li>'
  ).join('')+'</ul><p class="sf-permits-timing"><span aria-hidden="true">●</span> Filled: permitted today <span aria-hidden="true">○</span> Outline: starts later</p></div>';
}
export function permitMarkerStyle(visibleKm       ){
  const t=Math.max(0,Math.min(1,Math.log2(Math.max(.8,visibleKm)/.8)/4));
  return {scale:1-.50*t,opacity:1-.28*t,spacing:visibleKm>=2.4?Math.round(4+3*t):0};
}
function markerPath(ctx                         ,shape                                ,x       ,y       ,scale       ){
  if(shape==='diamond'){
    const r=5*scale;ctx.moveTo(x,y-r);ctx.lineTo(x+r,y);ctx.lineTo(x,y+r);ctx.lineTo(x-r,y);ctx.closePath();
  }else if(shape==='square'){const r=3.7*scale;ctx.rect(x-r,y-r,2*r,2*r);}
  else ctx.arc(x,y,4.2*scale,0,Math.PI*2);
}
                                                          
export function installWorkPermits(stage            ,before            ,legacyCard            ,project        ,redraw         ,changed         ,visibleWidthKm           =()=>.8, onMapFilter=()=>{}) {
  const canvas=document.createElement('canvas'); canvas.className='viewfx sf-permits-canvas'; canvas.hidden=true;
  canvas.setAttribute('aria-hidden','true'); stage.insertBefore(canvas,before);
  const ctx=canvas.getContext('2d') ;
  const card=document.createElement('section'); card.className='viewcard sf-permits'; card.hidden=true;
  card.setAttribute('aria-label','Street permits');
  card.innerHTML='<header><h2>Street permits</h2><label>Window <select aria-label="Permit window"><option value="0">Today</option><option value="3" selected>Now + 3 days</option><option value="7">Now + 7 days</option></select></label></header>'+permitKey()+'<label class="sf-permits-start"><input type="checkbox"> Starts in this window only</label><p class="sf-permits-state" role="status"></p><div class="sf-permits-record" hidden></div><details><summary>What this tells you</summary><p>Public Works allows work during these dates. It does not tell us when crews will be on site, whether a lane is blocked, or whether access is clear. Dates are local to San Francisco.</p></details><a class="sf-permits-source" href="https://data.sf.gov/d/bpc9-7sus" target="_blank" rel="noopener noreferrer">Source: SF Public Works (DataSF)</a>';
  const filters=document.createElement('details');
  filters.className='sf-nearby-filters';
  filters.hidden=true;
  filters.innerHTML='<summary>Filter nearby construction</summary><div class="sf-nearby-filter-grid">'+
    '<label>Work type<select name="work-type"><option value="">All work types</option><option value="diamond">Excavation</option><option value="square">Street or sidewalk use</option><option value="circle">Other permit types</option></select></label>'+
    '<label>Company<select name="company"><option value="">All companies</option></select></label></div>'+
    '<p>Company is the name the city lists. Filters narrow the map, not Check Stops.</p>'+
    '<button type="button" disabled>Clear filters</button>';
  card.querySelector('header').after(filters);
  const types=filters.querySelector('[name="work-type"]'), companies=filters.querySelector('[name="company"]');
  const clear=filters.querySelector('button'), summary=filters.querySelector('summary');
  let filterEnabled=false, work='', company='', companySignature='';
  const matches=p=>(!filterEnabled||((!work||permitMarker(p.type)===work)&&(!company||
    (company===':missing'?!p.company:companyKey(p.company??'')===company))));
  const describeFilter=()=>{const n=Number(Boolean(work))+Number(Boolean(company));summary.textContent='Filter nearby construction'+(n?' ('+n+' on)':'');clear.disabled=!n;};
  function synchronizeCompanies(data){
    const names=new Map(), selectedLabel=companies.selectedOptions[0]?.text;
    let missing=false;
    for(const p of data??[]){
      if(p.company){const key=companyKey(p.company);if(!names.has(key))names.set(key,p.company);}
      else missing=true;
    }
    if(company&&company!==':missing'&&!names.has(company))names.set(company,selectedLabel||company);
    const options=[...names].sort((a,b)=>a[1].localeCompare(b[1],undefined,{numeric:true}));
    if(missing||company===':missing')options.push([':missing','Company not listed']);
    const signature=JSON.stringify(options);
    if(signature!==companySignature){
      companySignature=signature;
      companies.replaceChildren(new Option('All companies',''),...options.map(([key,label])=>new Option(label,key)));
    }
    companies.value=company;
  }
  function filterChanged(){work=types.value;company=companies.value;describeFilter();refresh();onMapFilter();}
  types.addEventListener('change',filterChanged);
  companies.addEventListener('change',filterChanged);
  clear.onclick=()=>{types.value=companies.value='';filterChanged();types.focus();};
  legacyCard.after(card);
  const picker=card.querySelector('select') , starts=card.querySelector('input') , state=card.querySelector             ('.sf-permits-state') , record=card.querySelector             ('.sf-permits-record') ;
  let enabled=false, rows              =null, fetchDay='', fetched=0, unavailable=false, incomplete=false, shown         =[], pending                        ;
  let previewDay            =null, previewFeed                            ;
  const timing=card.querySelector             (".sf-permits-timing") , timingDefault=timing.innerHTML;
  const sourceRows=()=>previewDay?previewFeed?.permits?.rows:rows;
  const partial=()=>previewDay?Boolean(previewFeed?.permits?.partial):incomplete;
  let hit                               =[];
  const refresh=()=>{
    const from=previewDay??today(), until=previewDay??plus(from,+picker.value), data=sourceRows();
    const windowRows=data?.filter(p=>withinPermitWindow(p,from,until)&&(!starts.checked||Boolean(previewDay)||p.start>=from))??[];
    if(filterEnabled&&data)synchronizeCompanies(windowRows);
    shown=filterEnabled?windowRows.filter(matches):windowRows;
    const last=data?.reduce((a,p)=>p.updated>a?p.updated:a,'');
    const note=last?' Data dated '+last+'.':'';
    const label=previewDay?'Preview '+previewDay+' · ':'';
    state.textContent=label+(data ? shown.length.toLocaleString()+' permitted locations'+(partial()?' (partial)':'')+(shown.length?'. Zoom in or tap a mark.':filterEnabled&&(work||company)?' match the filters. Clear filters to see all permitted locations.':'.')+note : previewDay?(previewFeed&&!previewFeed.loading?'City permit feed unavailable for the preview date.':'Checking permits for the preview date.') : unavailable?'City permit feed unavailable.':'Checking Public Works.');
    record.hidden=true; hit=[]; changed(); redraw();
  };
  async function load() {
    const from=today();
    if (pending) return pending;
    if (rows && fetchDay===from && Date.now()-fetched<10*60_000) return;
    unavailable=false; rows=null; hit=[]; refresh();
    const limit=6000, to=plus(from,7);
    const params=new URLSearchParams({$select:'permit_number,street_name,cross_street,permit_type,status,permit_start_date,permit_end_date,latitude,longitude,data_as_of,dba_name',
      $where:`status IN ('ACTIVE','APPROVED') AND permit_start_date < '${plus(to,1)}T00:00:00' AND permit_end_date >= '${from}T00:00:00' AND latitude IS NOT NULL AND longitude IS NOT NULL`,
      $order:'permit_number,:id',$limit:String(limit)});
    pending=fetch('https://data.sf.gov/resource/bpc9-7sus.json?'+params,{signal:AbortSignal.timeout(10000),credentials:'omit',referrerPolicy:'no-referrer'})
      .then(async r=>{ if(!r.ok)throw Error('City feed'); const raw=await r.json(); if(!Array.isArray(raw))throw Error('City response');
        const usable=permitsFrom(raw); if(raw.length&&!usable.length)throw Error('No usable city records');
        incomplete=raw.length>=limit||raw.some((p    )=>!day(p.permit_start_date)||!day(p.permit_end_date));
        rows=usable; fetchDay=from; fetched=Date.now(); })
      .catch(()=>{unavailable=true;}).finally(()=>{pending=undefined;refresh();});
    return pending;
  }
  picker.onchange=()=>{refresh();void load();};
  starts.onchange=refresh;
  let down                          ;
  stage.addEventListener('pointerdown',e=>{down=e.isPrimary?[e.clientX,e.clientY]:undefined;});
  stage.addEventListener('pointercancel',()=>{down=undefined;});
  stage.addEventListener('pointerup',e=>{
    const start=down;down=undefined;
    if(!enabled||!e.isPrimary||!start||Math.hypot(start[0]-e.clientX,start[1]-e.clientY)>7)return;
    let best=matchMedia('(pointer:coarse)').matches?20:13;
    let match                 ;
    for(const q of hit){const d=Math.hypot(q.x-e.clientX,q.y-e.clientY);if(d<=best){best=d;match=q.p;}}
    if(!match){record.hidden=true;return;}
    const p=match;
    const title=document.createElement('strong');title.textContent=p.type+' · '+(p.street||'Street not supplied')+(p.cross?' at '+p.cross:'');
    const line=document.createElement('p');line.textContent='Permit '+p.id+' · '+p.status.toLowerCase()+' · '+dates(p)+' (local dates)';
    const companyLine=document.createElement('p');companyLine.textContent='Company: '+(p.company||'not listed');
    const why=document.createElement('p');why.textContent='Shown because the permitted work dates overlap this window. Actual work and lane impacts are unverified.';
    const link=document.createElement('a');link.href=permitSource;link.target='_blank';link.rel='noopener noreferrer';link.textContent='City record source';
    record.replaceChildren(title,line,companyLine,why,link);record.hidden=false;
  });
  const set=(on        )=>{ enabled=on; card.hidden=canvas.hidden=!on; record.hidden=true; if(on){refresh();if(!previewDay)void load();} else {hit=[];redraw();} };
  setInterval(()=>{if(!previewDay&&(enabled||rows)&&!document.hidden)void load();},60_000);
  return {card,set,load,matches,setFilterVisibility(on){
    if(on===filterEnabled)return;
    filterEnabled=on;filters.hidden=!on;if(!on)filters.open=false;
    card.querySelector('h2').textContent=on?'Nearby construction':'Street permits';
    refresh();
  },setPreviewDay(date            ,feed                   ){
    if(previewDay===date&&previewFeed===feed)return;
    const changedDay=previewDay!==date;
    previewDay=date;previewFeed=feed;
    if(changedDay){
      picker.disabled=starts.disabled=Boolean(previewDay);
      if(previewDay)timing.textContent="Filled: permit window includes the preview date.";
      else timing.innerHTML=timingDefault;
    }
    hit=[];refresh();if(enabled&&!previewDay)void load();
  },async shiftPermits(date       ){
    await load();
    if(!rows)throw Error('Permit feed unavailable');
    const selected=rows.filter(p=>withinPermitWindow(p,date,date));
    return {partial:incomplete,locations:selected,nearby(lat       ,lon       ){
      const matches=new Map                            ();
      for(const p of selected){const m=distances(p,lat,lon);if(m<=150&&(matches.get(p.id)?.m??Infinity)>m)matches.set(p.id,{p,m});}
      return [...matches.values()].sort((a,b)=>a.m-b.m);
    }};
  },nearby(lat       ,lon       ){
    if(!sourceRows())return previewDay?(previewFeed&&!previewFeed.loading?'Street permits unavailable for '+previewDay+'.':'Checking permits for '+previewDay+'.'):unavailable?'Street permits unavailable.':'Checking nearby street permits.';
    const tickets=new Map                            ();
    const from=previewDay??today(), to=previewDay??plus(from,+picker.value);
    const nearbyRows=sourceRows().filter(p=>withinPermitWindow(p,from,to)&&(!starts.checked||Boolean(previewDay)||p.start>=from));
    for(const p of nearbyRows){const m=distances(p,lat,lon);if(m<=150&&(tickets.get(p.id)?.m??Infinity)>m)tickets.set(p.id,{p,m});}
    const closest=[...tickets.values()].sort((a,b)=>a.m-b.m)[0];
    const note=previewDay??((picker.value==='0'?'today':'now + '+picker.value+' days')+(starts.checked?', starts only':''));
    return closest?`${partial()?'At least ':''}${tickets.size} street permit${tickets.size===1?'':'s'} within 150 m (${note}). Nearest: ${closest.p.type.toLowerCase()}, ~${Math.round(closest.m/10)*10} m, ${dates(closest.p)}. On-site conditions unverified.`:
      partial()?'Permit coverage incomplete. Verify on-site conditions.':`No street permits listed within 150 m (${note}). Access not verified.`;
  },draw(){
    if(!enabled||!ctx)return;
    const w=innerWidth,h=innerHeight,dpr=Math.min(devicePixelRatio||1,2);
    if(canvas.width!==Math.round(w*dpr)||canvas.height!==Math.round(h*dpr)){canvas.width=Math.round(w*dpr);canvas.height=Math.round(h*dpr);}
    ctx.setTransform(dpr,0,0,dpr,0,0); ctx.clearRect(0,0,w,h); hit=[];
    const from=previewDay??today(), {scale,opacity,spacing}=permitMarkerStyle(visibleWidthKm());
    const occupied=spacing?new Set        ():null, columns=Math.ceil(w/Math.max(1,spacing))+1;
    ctx.globalAlpha=opacity;ctx.lineWidth=Math.max(.65,1.5*scale);
    for(const p of shown){const {x,y}=project(p.lat,p.lon);if(!(x>=0&&x<=w&&y>=0&&y<=h))continue;
      // At city scale do not pile multiple marks on the same few pixels.
      if(occupied){const cell=Math.floor(y/spacing)*columns+Math.floor(x/spacing);if(occupied.has(cell))continue;occupied.add(cell);}
      hit.push({p,x,y});ctx.beginPath();
      const shape=permitMarker(p.type), color=symbols[shape].fill, upcoming=p.start>from;
      markerPath(ctx,shape,x,y,scale);
      if(!upcoming||scale>=.72){ctx.fillStyle=upcoming?'#223034':color;ctx.fill();}
      ctx.strokeStyle=upcoming?color:'#192224';ctx.stroke();
    }
    ctx.globalAlpha=1;
  }};
}
