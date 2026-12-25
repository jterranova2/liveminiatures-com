// Public Works permitted windows, not observed work. Query citywide only.
export const permitSource = 'https://data.sf.gov/d/bpc9-7sus';



const clean = (x        ) => typeof x === 'string' ? x.trim().slice(0,100) : '';
const companyName = (value        ) => {
  const label=clean(value).replace(/\s+/g,' ');
  return /^(?:N\/?A|NONE|UNKNOWN|NOT (?:AVAILABLE|PROVIDED|APPLICABLE)|-|NULL)$/i.test(label)?'':label;
};
const companyKey = (value       ) => value.toLowerCase();
const day = (x        ) => { const y = clean(x).slice(0,10); return /^\d{4}-\d{2}-\d{2}$/.test(y) ? y : ''; };
const dateParts = new Intl.DateTimeFormat('en-US',{timeZone:'America/Los_Angeles',year:'numeric',month:'2-digit',day:'2-digit'});
const today = () => { const p=Object.fromEntries(dateParts.formatToParts(new Date()).map(i=>[i.type,i.value])); return p.year+'-'+p.month+'-'+p.day; };
/** 2026-12-24 as Dec 24, 2026. Anything else comes back unchanged. */
const dayName=new Intl.DateTimeFormat('en-US',{timeZone:'UTC',month:'short',day:'numeric',year:'numeric'});
export const niceDay=(d       )=>/^\d{4}-\d{2}-\d{2}$/.test(d)&&Number.isFinite(Date.parse(d))?dayName.format(Date.parse(d)):d;
const plus = (d       ,n       ) => new Date(Date.parse(d+'T00:00:00Z')+n*864e5).toISOString().slice(0,10);
export function permitsFrom(rows      ) {
  const seen = new Set        ();
  return rows.flatMap((x)          => {
    if (!x || typeof x!=='object') return [];
    const lat = Number(x.latitude), lon = Number(x.longitude), id = clean(x.permit_number);
    const start=day(x.permit_start_date), end=day(x.permit_end_date), status=clean(x.status).toUpperCase();
    if (!id || !start || !end || start>end || !['APPROVED','ACTIVE'].includes(status) ||
      !(lat>37.70 && lat<37.84 && lon>-122.52 && lon<-122.36)) return [];
    const street=plainStreet(clean(x.street_name)), cross=plainStreet(clean(x.cross_street)), key=[id,lat,lon,street,cross,start,end].join('|');
    if (seen.has(key)) return [];
    seen.add(key);
    return [{id,lat,lon,street,cross,start,end,status,type:clean(x.permit_type)||'Street-use permit',company:companyName(x.dba_name),updated:day(x.data_as_of)}];
  });
}
/* Agency picker, as in Permit Watch: Public Works (this feed), its night noise permits, SFMTA permitted closures
   (traffic permits, events and Shared Spaces) and Caltrans lane closures. The extra feeds load only when picked; Check Stops and the parcel note stay on Public Works. */

export const permitAgencies                        =[['dpw','SF Public Works'],['nn','Public Works night noise'],['mta','SFMTA closures'],['ct','Caltrans lane closures'],['all','All agencies']];
const agencySource={mta:'https://data.sf.gov/d/8x25-yybr',ct:'https://cwwp2.dot.ca.gov/documentation/lcs/lcs.htm'};
const isNightNoise=(p       )=>p.type.toLowerCase().replace(/[^a-z]/g,'')==='nightnoise';
const inCity=(lat       ,lon       )=>lat>37.70&&lat<37.84&&lon>-122.52&&lon<-122.36;
const localDay=(d     )=>{const p=Object.fromEntries(dateParts.formatToParts(d).map(i=>[i.type,i.value]));return p.year+'-'+p.month+'-'+p.day;};
function linePoint(g        )                     {
  let c=(g                          )?.coordinates;
  while(Array.isArray(c)&&Array.isArray(c[0])&&Array.isArray((c[0]             )[0]))c=c[0];
  if(!Array.isArray(c)||!c.length)return null;
  const pts=(Array.isArray(c[0])?c:[c])              , a=pts[0], b=pts[pts.length-1];
  const lon=(+a[0]+ +b[0])/2, lat=(+a[1]+ +b[1])/2;
  return Number.isFinite(lat)&&Number.isFinite(lon)?[lat,lon]:null;
}
// The city writes 3rd Street as 03RD ST.
const plainStreet=(s       )=>s.replace(/\b0(\d(?:st|nd|rd|th)\b)/gi,'$1');
const title=(x        )=>plainStreet(clean(x)).toLowerCase().replace(/\b([a-z])/g,c=>c.toUpperCase());
const clock=new Intl.DateTimeFormat('en-US',{timeZone:'America/Los_Angeles',month:'short',day:'numeric',hour:'numeric',minute:'2-digit'});
const clockYear=new Intl.DateTimeFormat('en-US',{timeZone:'America/Los_Angeles',month:'short',day:'numeric',year:'numeric',hour:'numeric',minute:'2-digit'});
// Closures that run for months or years need the year more than the minute. Short ones show it only across New Year.
const span=(a       ,b            )=>{
  if(!Number.isFinite(a)||b!==null&&!Number.isFinite(b))return undefined;
  const first=localDay(new Date(a)), last=b===null?today():localDay(new Date(b));
  if(b!==null&&b-a>180*864e5)return niceDay(first)+' to '+niceDay(last);
  const f=first.slice(0,4)===last.slice(0,4)?clock:clockYear;
  return f.format(a)+(b===null?' PT, no end listed':' to '+f.format(b)+' PT');
};
// Some of SFMTA's UTC times are an hour late on summer dates (51 seen Dec 2026). Its San Francisco times are right.
// When the clocks go back an hour happens twice: a start takes the first and an end the second.
const hourMinute=new Intl.DateTimeFormat('en-GB',{timeZone:'America/Los_Angeles',hour:'2-digit',minute:'2-digit',hourCycle:'h23'});
const instant=(wall       ,offsets         )=>{
  const at=/^\d{4}-\d\d-\d\dT\d\d:\d\d/.test(wall)?Date.parse(wall.slice(0,19)+'Z'):NaN;
  if(!Number.isFinite(at))return NaN;
  return offsets.map(h=>at+h*36e5).find(t=>hourMinute.format(t)===wall.slice(11,16))??at+8*36e5;
};
const mtaKinds                      ={'Special Traffic Permit':'Traffic permit','Special Event':'Special event','Roadway Shared Spaces':'Shared Spaces'};
async function loadMta(from       )                  {
  const params=new URLSearchParams({$select:'case_num,case_name,type,status,veh_imp,start_dt,end_dt,street,from_st,to_st,shape,data_as_of',
    $where:`status = 'Permitted' AND end_dt >= '${plus(from,-1)}T00:00:00' AND start_dt < '${plus(from,32)}T00:00:00'`,$limit:'5000'});
  const r=await fetch('https://data.sf.gov/resource/8x25-yybr.json?'+params,{signal:AbortSignal.timeout(10000),credentials:'omit',referrerPolicy:'no-referrer'});
  if(!r.ok)throw Error('SFMTA feed'); const raw=await r.json(); if(!Array.isArray(raw))throw Error('SFMTA response');
  const seen=new Set        ();
  const usable=raw.flatMap((x    )         =>{
    if(!x||typeof x!=='object')return [];
    const id=clean(x.case_num), pt=linePoint(x.shape), start=day(x.start_dt), last=day(x.end_dt);
    // A closure that ends at midnight is over when that day starts.
    const end=last>start&&/T00:00/.test(clean(x.end_dt))?plus(last,-1):last;
    if(!id||!pt||!start||!end||start>end||!inCity(pt[0],pt[1]))return [];
    const key=id+'|'+pt.join(',')+'|'+start+'|'+end; if(seen.has(key))return []; seen.add(key);
    return [{id,lat:pt[0],lon:pt[1],street:title(x.street),cross:[title(x.from_st),title(x.to_st)].filter(Boolean).join(' to '),type:(mtaKinds[clean(x.type)]??(clean(x.type)||'SFMTA permit'))+': '+(clean(x.veh_imp).replace(/-/g,' ')||'lane impact not listed'),
      status:'PERMITTED',start,end,updated:day(x.data_as_of),company:companyName(x.case_name),agency:'mta',
      holder:clean(x.type)==='Special Traffic Permit'?'Permit holder':'Listed as',
      // Midnight to 11:59 PM is how the feed fills in hours it does not have. Never show them as real.
      when:/T00:00/.test(clean(x.start_dt))&&/T23:59/.test(clean(x.end_dt))?niceDay(start)+' to '+niceDay(end)+', daily hours not listed here':span(instant(clean(x.start_dt),[7,8]),instant(clean(x.end_dt),[8,7]))}];
  });
  if(raw.length&&!usable.length)throw Error('No usable SFMTA records');
  return usable;
}
async function loadCaltrans()                  {
  const r=await fetch('https://cwwp2.dot.ca.gov/data/d4/lcs/lcsStatusD04.json',{signal:AbortSignal.timeout(15000),credentials:'omit',referrerPolicy:'no-referrer'});
  if(!r.ok)throw Error('Caltrans feed'); const j=await r.json();


  const ep=(v        )=>v&&+v>0?new Date(+v*1000):null, seen=new Set        ();
  const all=j?.data                ;
  if(!Array.isArray(all)||all.length&&!all.some(d=>d?.lcs?.location?.begin?.beginCounty))throw Error('Caltrans response');
  return all.flatMap((row)         =>{
    const x=row?.lcs;
    const b=x?.location?.begin, c=x?.closure, t=c?.closureTimestamp??{};
    if(!b||b.beginCounty!=='San Francisco'||String(c?.code1022?.isCode1022)==='true')return [];
    // Code 1098: crews reported it finished. Drop nightly ones; keep long-term ones, which can close again, and say so.
    const ended=String(c?.code1098?.isCode1098)==='true';
    if(ended&&c?.durationOfClosure!=='Long Term')return [];
    const lat=+b.beginLatitude, lon=+b.beginLongitude, s=ep(t.closureStartEpoch);
    const listedEnd=ep(t.closureEndEpoch), e=String(t.isClosureEndIndefinite)==='true'?null:listedEnd??s;
    if(!s||!inCity(lat,lon))return [];
    const id=clean(c?.closureID||x?.index), start=localDay(s), end=e?localDay(e>s?new Date(e.getTime()-1):e):plus(start>today()?start:today(),30);
    const key=[id,x?.index??c?.logNumber,lat,lon,s.getTime(),e?.getTime()].join('|'); if(!id||seen.has(key))return []; seen.add(key);
    const at=ep(x?.recordTimestamp?.recordEpoch);
    return [{id,lat,lon,street:[b.beginRoute,x?.location?.travelFlowDirection].filter(Boolean).join(' '),cross:clean(b.beginLocationName),
      type:'Caltrans '+(/^(mainline)?$/i.test(clean(c?.facility))?'':clean(c?.facility).toLowerCase().replace(/ ramp$/,'-ramp')+' ')+(clean(c?.typeOfClosure)||'lane').toLowerCase()+' closure'+(c?.typeOfWork?' ('+clean(c.typeOfWork).toLowerCase()+')':''),
      status:ended?'PLANNED, BUT LAST REPORTED ENDED':'PLANNED',start,end,updated:at?localDay(at):'',agency:'ct',when:span(s.getTime(),e&&listedEnd?e.getTime():null)}];
  });
}
export const withinPermitWindow=(p                           ,from       ,to       )=>p.end>=from&&p.start<=to;
const distances=(p       ,lat       ,lon       )=>Math.hypot((p.lat-lat)*110540,(p.lon-lon)*111320*Math.cos(lat*Math.PI/180));
const dates=(p       )=>niceDay(p.start)+' to '+niceDay(p.end);
export function permitMarker(type       )                             {
  const kind=type.toLowerCase().replace(/[^a-z]/g,'');
  if(['excavation','excstreet','streetexcavation'].includes(kind))return 'diamond';
  if(['tempoccup','addlstspac','temporaryoccupancy','temporarystreetoccupancy','additionalstreetspace','streetspace'].includes(kind))return 'square';
  return 'circle';
}
// The city's short permit codes, in plain words. Anything not listed shows as the city wrote it.
const typeNames                      ={excstreet:'Street excavation',tempoccup:'Temporary occupancy',addlstspac:'Additional street space',
  strtimprov:'Street improvement',storcont:'Storage container',minorenc:'Minor encroachment',foodfac:'Food facility',streetvendingreferral:'Street vending',nightnoise:'Night noise'};
export const permitTypeName=(type       )=>typeNames[type.toLowerCase().replace(/[^a-z]/g,'')]??type;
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

export function installWorkPermits(stage            ,before            ,legacyCard            ,project        ,redraw         ,changed         ,visibleWidthKm           =()=>.8, onMapFilter         =()=>{}) {
  const canvas=document.createElement('canvas'); canvas.className='viewfx sf-permits-canvas'; canvas.hidden=true;
  canvas.setAttribute('aria-hidden','true'); stage.insertBefore(canvas,before);
  const ctx=canvas.getContext('2d') ;
  const card=document.createElement('section'); card.className='viewcard sf-permits'; card.hidden=true;
  card.setAttribute('aria-label','Street permits');
  card.innerHTML='<header><h2>Street permits</h2><label>Window <select aria-label="Permit window"><option value="0">Today</option><option value="3" selected>Now + 3 days</option><option value="7">Now + 7 days</option></select></label></header>'+permitKey()+'<label class="sf-permits-start"><input type="checkbox"> Starts in this window only</label><p class="sf-permits-state" role="status"></p><div class="sf-permits-record" hidden></div><details><summary>What this tells you</summary><p>The agency lists these dates. They do not tell us when crews will be on site, whether a lane is blocked, or whether access is clear. The city list leaves out some permit types, such as wireless and side sewer work. Dates and times are San Francisco time.</p></details><p class="sf-permits-sources"></p>';
  const filters=document.createElement('details');
  filters.className='sf-nearby-filters';
  filters.hidden=true;
  filters.innerHTML='<summary>Filter nearby construction</summary><div class="sf-nearby-filter-grid">'+
    '<label>Work type<select name="work-type"><option value="">All work types</option><option value="diamond">Excavation</option><option value="square">Street or sidewalk use</option><option value="circle">Other permit types</option></select></label>'+
    '<label>Company<select name="company"><option value="">All companies</option></select></label></div>'+
    '<p>Company is the name the city lists. Filters narrow the map, not Check Stops.</p>'+
    '<button type="button" disabled>Clear filters</button>';
  card.querySelector('header') .after(filters);
  const agencyRow=document.createElement('label'); agencyRow.className='sf-permits-agency';
  agencyRow.innerHTML='Agency <select name="agency" aria-label="Permit agency"></select>';
  const agencies=agencyRow.querySelector('select') ;
  agencies.replaceChildren(...permitAgencies.map(([k,label])=>new Option(label,k)));
  card.querySelector('header') .after(agencyRow);
  // The count and a tapped record come right after the agency, so a short phone card shows them without scrolling.
  agencyRow.after(card.querySelector('.sf-permits-state') ,card.querySelector('.sf-permits-record') );
  let agency             ='dpw';
  const sources=card.querySelector             ('.sf-permits-sources') ;
  const renderSources=()=>{
    const all                  =[[permitSource,'SF Public Works (DataSF)'],[agencySource.mta,'SFMTA (DataSF)'],[agencySource.ct,'Caltrans']];
    const picked=agency==='all'?all:agency==='mta'?[all[1]]:agency==='ct'?[all[2]]:[all[0]];
    sources.replaceChildren(picked.length>1?'Sources: ':'Source: ',...picked.flatMap(([href,label],i)=>{
      const a=document.createElement('a');a.className='sf-permits-source';a.href=href;a.textContent=label;a.target='_blank';a.rel='noopener noreferrer';
      return i?[' · ',a]:[a];
    }));
  };
  renderSources();
  const retry=document.createElement('button');retry.type='button';retry.className='sf-permits-retry';retry.hidden=true;
  card.querySelector('.sf-permits-state') .after(retry);
  const extra                                                                                              ={};
  function loadExtra(k           ){
    const e=extra[k];
    // After a failed check, wait at least 15 seconds however often someone asks.
    if(e?.pending||(e?.failed?Date.now()-e.at<retryGap:e?.rows&&Date.now()-e.at<10*60_000))return;
    const next                                                                  ={rows:e?.rows,at:e?.at??0};
    extra[k]=next;
    next.pending=(k==='mta'?loadMta(today()):loadCaltrans()).then(r=>{next.rows=r;next.at=Date.now();next.failed=false;})
      .catch(()=>{next.failed=true;next.at=Date.now();setTimeout(showRetry,retryGap+50);}).finally(()=>{next.pending=undefined;refresh();});
    showRetry();
  }
  const retryGap=15_000, retrySlow=5*60_000;
  const pickedExtras=()=>(['mta','ct']         ).filter(k=>agency===k||agency==='all');
  // "Try again" for a failed SFMTA or Caltrans feed. It stays focusable while it waits, so keyboard focus is not lost.
  function showRetry(){
    const down=pickedExtras().filter(k=>extra[k]&&!extra[k] .rows&&(extra[k] .failed||extra[k] .pending));
    const failed=down.filter(k=>extra[k] .failed), busy=down.some(k=>extra[k] .pending);
    const show=failed.length>0||(busy&&!retry.hidden);
    if(!show&&document.activeElement===retry)agencies.focus();
    retry.hidden=!show;
    const ready=failed.some(k=>!extra[k] .pending&&Date.now()-extra[k] .at>=retryGap);
    retry.setAttribute('aria-disabled',String(!ready));
    retry.textContent=ready?'Try again':busy?'Checking again…':'Try again in a few seconds';
  }
  retry.onclick=()=>{
    if(retry.getAttribute('aria-disabled')==='true')return;
    for(const k of pickedExtras())if(extra[k]?.failed)loadExtra(k);
    refresh();
  };
  const extraState=(k           )=>extra[k]?.rows?(extra[k] .failed?'Could not refresh '+(k==='mta'?'SFMTA':'Caltrans')+'; showing the last list. ':''):extra[k]?.failed?(k==='mta'?'SFMTA':'Caltrans')+' feed unavailable. ':'Loading '+(k==='mta'?'SFMTA closures':'Caltrans closures')+'. ';
  const agencyRows=(data                        )=>{
    data=data??undefined;
    if(agency==='dpw')return data;
    if(agency==='nn')return data?.filter(isNightNoise);
    if(agency==='mta'||agency==='ct')return extra[agency]?.rows;
    if(!data&&!extra.mta?.rows&&!extra.ct?.rows)return undefined;
    return [...data??[],...extra.mta?.rows??[],...extra.ct?.rows??[]];
  };
  agencies.addEventListener('change',()=>{agency=agencies.value                ;renderSources();
    if(agency==='mta'||agency==='all')loadExtra('mta');
    if(agency==='ct'||agency==='all')loadExtra('ct');
    refresh();onMapFilter();});
  const types=filters.querySelector                   ('[name="work-type"]') , companies=filters.querySelector                   ('[name="company"]') ;
  const clear=filters.querySelector('button') , summary=filters.querySelector('summary') ;
  let filterEnabled=false, work='', company='', companySignature='';
  const matches=(p       )=>(!filterEnabled||((!work||permitMarker(p.type)===work)&&(!company||
    (company===':missing'?!p.company:companyKey(p.company??'')===company))));
  const describeFilter=()=>{const n=Number(Boolean(work))+Number(Boolean(company));summary.textContent='Filter nearby construction'+(n?' ('+n+' on)':'');clear.disabled=!n;};
  function synchronizeCompanies(data         ){
    const names=new Map               (), selectedLabel=companies.selectedOptions[0]?.text;
    let missing=false;
    for(const p of data??[]){
      if(p.company){const key=companyKey(p.company);if(!names.has(key))names.set(key,p.company);}
      else missing=true;
    }
    if(company&&company!==':missing'&&!names.has(company))names.set(company,selectedLabel||company);
    const options                  =[...names].sort((a,b)=>a[1].localeCompare(b[1],undefined,{numeric:true}));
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
  let open='';  // the permit in the open record, so a refresh can keep it
  const recordKey=(p       )=>[p.id,p.lat,p.lon,p.street,p.cross,p.start,p.end,p.when,p.status].join('|');
  const closeRecord=()=>{record.hidden=true;open='';};
  const refresh=()=>{
    const from=previewDay??today(), until=previewDay??plus(from,+picker.value), data=agencyRows(sourceRows());
    const missing=agency==='all'&&!sourceRows(), down=previewDay?Boolean(previewFeed&&!previewFeed.loading):unavailable;
    const pendingNote=(missing&&data?down?'Public Works feed unavailable. ':'Loading Public Works permits. ':'')+(agency==='mta'||agency==='all'?extraState('mta'):'')+(agency==='ct'||agency==='all'?extraState('ct'):'');
    const windowRows=data?.filter(p=>withinPermitWindow(p,from,until)&&(!starts.checked||Boolean(previewDay)||p.start>=from))??[];
    if(filterEnabled&&data)synchronizeCompanies(windowRows);
    shown=filterEnabled?windowRows.filter(matches):windowRows;
    const one=shown.length===1;
    const noun=agency==='dpw'||agency==='nn'?(one?'permitted location':'permitted locations'):agency==='all'?(one?'permitted location or closure':'permitted locations and closures'):one?'closure location':'closure locations';
    const last=data?.reduce((a,p)=>p.updated>a?p.updated:a,'');
    const note=last?' Data dated '+niceDay(last)+'.':'';
    const ahead=(agency==='ct'||agency==='all')&&until>plus(today(),7)?' Caltrans lists planned closures only about 7 days ahead.':'';
    const label=previewDay?'Preview '+niceDay(previewDay)+' · ':'';
    state.textContent=label+pendingNote+(data ? shown.length.toLocaleString()+' '+noun+(partial()?' (partial)':'')+(shown.length?'. Zoom in or tap a mark.':filterEnabled&&(work||company)?' match the filters. Clear filters to see all permitted locations.':'.')+ahead+note : agency==='mta'||agency==='ct'?'' : previewDay?(previewFeed&&!previewFeed.loading?'Permits unavailable. Move the slider to retry.':'Checking permits for the preview date.') : unavailable?'City permit feed unavailable; trying again each minute.':'Checking Public Works.');
    // A feed that loads or retries must not close the record someone is reading. It closes once its mark is gone.
    if(open&&!shown.some(p=>recordKey(p)===open))closeRecord();
    hit=[]; showRetry(); changed(); redraw();
  };
  async function load() {
    const from=today();
    if (pending) return pending;
    if (rows && fetchDay===from && Date.now()-fetched<10*60_000) return;
    // The ten-minute check keeps today's marks up while it runs. A new day starts empty, and a failed check still clears them.
    unavailable=false; if(fetchDay!==from)rows=null; refresh();
    const limit=6000, to=plus(from,7);
    const params=new URLSearchParams({$select:'permit_number,street_name,cross_street,permit_type,status,permit_start_date,permit_end_date,latitude,longitude,data_as_of,dba_name',
      $where:`status IN ('ACTIVE','APPROVED') AND permit_start_date < '${plus(to,1)}T00:00:00' AND permit_end_date >= '${from}T00:00:00' AND latitude IS NOT NULL AND longitude IS NOT NULL`,
      $order:'permit_number,:id',$limit:String(limit)});
    pending=fetch('https://data.sf.gov/resource/bpc9-7sus.json?'+params,{signal:AbortSignal.timeout(10000),credentials:'omit',referrerPolicy:'no-referrer'})
      .then(async r=>{ if(!r.ok)throw Error('City feed'); const raw=await r.json(); if(!Array.isArray(raw))throw Error('City response');
        const usable=permitsFrom(raw); if(raw.length&&!usable.length)throw Error('No usable city records');
        incomplete=raw.length>=limit||raw.some((p    )=>!day(p.permit_start_date)||!day(p.permit_end_date));
        rows=usable; fetchDay=from; fetched=Date.now(); })
      .catch(()=>{unavailable=true;rows=null;}).finally(()=>{pending=undefined;refresh();});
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
    if(!match){closeRecord();return;}
    openRecord(match);
  });
  // A tap and the keyboard (sf-mark-keys) open the same record.
  function openRecord(p       ){
    const title=document.createElement('strong');title.textContent=permitTypeName(p.type)+' · '+(p.street||'Street not supplied')+(p.cross?' at '+p.cross:'');
    const line=document.createElement('p');line.textContent=(p.agency==='ct'?'Closure ':p.agency==='mta'?'Case ':'Permit ')+p.id+' · status: '+p.status.toLowerCase()+' · '+(p.when??dates(p));
    const companyLine=document.createElement('p');companyLine.textContent=p.agency==='ct'?'Agency: Caltrans':(p.agency==='mta'?p.holder+': ':'Company: ')+(p.company||'not listed');
    const why=document.createElement('p');why.textContent=p.agency?'Shown because the listed dates overlap this window. Conditions on the street are unverified.':'Shown because the listed dates overlap this window. Actual work and lane impacts are unverified.';
    const link=document.createElement('a');link.href=p.agency?agencySource[p.agency]:permitSource;link.target='_blank';link.rel='noopener noreferrer';link.textContent=p.agency==='ct'?'Caltrans lane closure source':p.agency==='mta'?'SFMTA closure source':'City record source';
    record.replaceChildren(title,line,companyLine,why,link);record.hidden=false;open=recordKey(p);
    // Bring the record to the top of a short, scrolling card.
    card.scrollTop+=record.getBoundingClientRect().top-card.getBoundingClientRect().top-8;
    return [title,line,companyLine,why].map(e=>e.textContent .replace(/\.$/,'')).join('. ')+'.';
  }
  const markKeys={
    on:()=>enabled,
    label:()=>agency==='mta'||agency==='ct'?'Listed street closure marks':agency==='all'?'Street permit and listed closure marks':'Street permit marks',
    empty:()=>shown.length?'No marks in this part of the map. Move or zoom out to reach some.':'No marks to step through. See the permits card.',
    marks:()=>hit.map(({p,x,y})=>({key:recordKey(p),x,y,open:()=>openRecord(p),
      name:permitTypeName(p.type)+', '+(p.street||'street not supplied')+(p.cross?' at '+p.cross:'')+'. Listed '+(p.when??'dates '+dates(p))+'.'})),
    close:()=>{const was=!record.hidden;closeRecord();return was;},
  };
  const set=(on        )=>{ enabled=on; card.hidden=canvas.hidden=!on; closeRecord(); if(on){refresh();if(!previewDay)void load();} else {hit=[];redraw();} };
  setInterval(()=>{if(!previewDay&&(enabled||rows)&&!document.hidden)void load();
    // Picked SFMTA and Caltrans feeds refresh after ten minutes, and a failed one tries again after five.
    if(enabled&&!document.hidden)for(const k of pickedExtras())if(!extra[k]?.failed||Date.now()-extra[k] .at>=retrySlow)loadExtra(k);
  },60_000);
  // What the Date slider's own marks should show, so it never disagrees with the Agency picker or the filters.
  const scope=()=>({permits:(p       )=>!enabled||(agency!=='mta'&&agency!=='ct'&&(agency!=='nn'||isNightNoise(p))&&matches(p)),
    closures:!enabled||agency==='dpw'||agency==='mta'||agency==='all',
    closuresOnly:enabled&&agency==='mta',
    note:enabled&&agency==='ct'?'Caltrans closures for this day are counted in the permits card.'+(previewDay&&previewDay>plus(today(),7)?' Caltrans lists them only about 7 days ahead.':''):''});
  return {card,set,load,scope,matches,markKeys,setFilterVisibility(on        ){
    if(on===filterEnabled)return;
    filterEnabled=on;filters.hidden=!on;if(!on)filters.open=false;
    card.querySelector('h2') .textContent=on?'Nearby construction':'Street permits';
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
    if(!sourceRows())return previewDay?(previewFeed&&!previewFeed.loading?'Street permits unavailable for '+niceDay(previewDay)+'.':'Checking permits for '+niceDay(previewDay)+'.'):unavailable?'Street permits unavailable.':'Checking nearby street permits.';
    const tickets=new Map                            ();
    const from=previewDay??today(), to=previewDay??plus(from,+picker.value);
    const nearbyRows=sourceRows() .filter(p=>withinPermitWindow(p,from,to)&&(!starts.checked||Boolean(previewDay)||p.start>=from));
    for(const p of nearbyRows){const m=distances(p,lat,lon);if(m<=150&&(tickets.get(p.id)?.m??Infinity)>m)tickets.set(p.id,{p,m});}
    const closest=[...tickets.values()].sort((a,b)=>a.m-b.m)[0];
    const note=previewDay?niceDay(previewDay):((picker.value==='0'?'today':'now + '+picker.value+' days')+(starts.checked?', starts only':''));
    return closest?`${partial()?'At least ':''}${tickets.size} street permit${tickets.size===1?'':'s'} within 150 m (${note}). Nearest: ${permitTypeName(closest.p.type).toLowerCase()}, ~${Math.round(closest.m/10)*10} m, ${dates(closest.p)}. On-site conditions unverified.`:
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
