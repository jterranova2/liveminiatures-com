import { closureHours, closureSource, nearbyClosures, shiftClosures } from './sf-address-closures-056503873445.js';
import { fetchSigns, nearbySigns, signSource, signStopText } from './sf-temp-signs-64e7c126cdcf.js';
import { niceDay, permitSource, permitTypeName } from './sf-work-permits-fcc0ce1ad9a4.js';




const formatter=new Intl.DateTimeFormat('en-CA',{timeZone:'America/Los_Angeles',year:'numeric',month:'2-digit',day:'2-digit',hour:'2-digit',minute:'2-digit',hourCycle:'h23'});
const hours=new Intl.DateTimeFormat('en-US',{timeZone:'America/Los_Angeles',month:'short',day:'numeric',hour:'numeric',minute:'2-digit'});
const fields=(x       )=>Object.fromEntries(formatter.formatToParts(new Date(x)).map(p=>[p.type,p.value]));
const day=(x       )=>{const p=fields(x);return p.year+'-'+p.month+'-'+p.day;};
const addDays=(d       ,n       )=>new Date(Date.parse(d+'T00:00:00Z')+n*864e5).toISOString().slice(0,10);
export function toPacificInstant(date       ,time       ){
  if(!/^\d{4}-\d{2}-\d{2}$/.test(date)||!/^\d{2}:\d{2}$/.test(time))return NaN;
  const query=date+'T'+time, wanted=Date.parse(query+':00Z');
  if(!Number.isFinite(wanted))return NaN;
  let value=wanted;
  for(let i=0;i<4;i++){
    const p=fields(value),display=p.year+'-'+p.month+'-'+p.day+'T'+p.hour+':'+p.minute;
    if(display===query)return value;
    value+=wanted-Date.parse(display+':00Z');
  }
  return NaN;
}

export function installStopReview(host            , select                                    , permitLookup             ){
  const open=document.createElement('button');open.type='button';open.className='sf-address-review';open.hidden=true;open.textContent='Check stops';
  const dialog=document.createElement('dialog');dialog.className='sf-address-dialog sf-review-dialog';dialog.setAttribute('aria-labelledby','sf-review-title');
  dialog.innerHTML='<header><h2 id="sf-review-title">Check tomorrow’s stops</h2><button type="button" class="sf-review-close" aria-label="Close stop review">×</button></header><p>See city-reported restrictions, street permits and listed temporary signs before you head out. Use non-confidential addresses on this public map.</p><form><div class="sf-review-shift"><label>Day<input type="date" required></label><label>Start<input type="time" value="07:00" required></label><label>End<input type="time" value="15:00" required></label></div><button type="submit">Check this shift</button><small>San Francisco time</small></form><p class="sf-review-status" role="status"></p><ol class="sf-review-results"></ol><p class="sf-review-sources"></p>';
  host.append(open,dialog);
  const qs=                       (s       )=>dialog.querySelector   (s) ;
  const [date,start,end]=[...dialog.querySelectorAll('input')];
  const message=qs('.sf-review-status'), results=qs('.sf-review-results'), sources=qs('.sf-review-sources');
  const link=(url       ,name       )=>{const a=document.createElement('a');a.href=url;a.textContent=name;a.target='_blank';a.rel='noopener noreferrer';return a;};
  sources.append(link(closureSource,'Street restrictions: SFMTA'), ' · ',link(permitSource,'Permit windows: SF Public Works'), ' · ',link(signSource,'Temporary signs: SF Public Works'));
  let stops             =[], generation=0;
  const invalidate=()=>{generation++;results.replaceChildren();message.textContent='';};
  dialog.addEventListener('close',invalidate);
  qs                   ('.sf-review-close').onclick=()=>dialog.close();
  open.onclick=()=>{
    const today=day(Date.now());date.min=today;date.max=addDays(today,7);date.value=addDays(today,1);
    invalidate();dialog.showModal();
  };
  qs                 ('form').oninput=invalidate;
  qs                 ('form').onsubmit=async e=>{
    e.preventDefault();invalidate();
    const id=generation, d=date.value, from=toPacificInstant(d,start.value), to=toPacificInstant(d,end.value);
    if(!Number.isFinite(from)||!Number.isFinite(to)||to<=from){message.textContent='Choose a valid start and a later end on the same day.';return;}
    if(d<date.min||d>date.max){message.textContent='Choose a date between today and seven days from today.';return;}
    if(!stops.length){message.textContent='Plot at least one address before checking.';return;}
    message.textContent='Checking city sources…';
    // The sign list is asked for citywide, so no stop's location is sent.
    const [c,p,t]=await Promise.allSettled([shiftClosures(from,to),permitLookup(d),fetchSigns()]);
    if(id!==generation)return;
    const closures=c.status==='fulfilled'?c.value:null, permits=p.status==='fulfilled'?p.value:null, signList=t.status==='fulfilled'?t.value:null;
    const report=stops.map((stop,i)=>{
      const hits=closures?nearbyClosures(closures.rows,stop[2],stop[3],from,to):[];
      const ps=permits?.nearby(stop[2],stop[3])??[];
      const signs=nearbySigns(signList?.signs??[],stop[2],stop[3],d,stop[0]);
      return {stop,hits,ps,signs,rank:hits.length?0:signs.blocks.length?1:ps.length?2:3,i,distance:hits[0]?.meters??signs.blocks[0]?.meters??ps[0]?.m??Infinity};
    }).sort((a,b)=>a.rank-b.rank||(a.distance-b.distance||a.i-b.i));
    const flagged=report.filter(r=>r.rank<3).length;
    const partial=!closures||!permits||!signList||closures.partial||permits.partial||signList.cut||signList.unusable>0||report.some(r=>r.signs.doubtful>0);
    const unchecked=!closures&&!permits&&!signList;
    message.textContent=(unchecked?'City feeds unavailable. No stops could be checked. Try again in a minute.':
      flagged+' of '+stops.length+(stops.length===1?' stop has':' stops have')+' nearby records.')+(partial&&!unchecked?' Some source coverage is missing or incomplete.':'')+' Not a clearance check.';
    for(const {stop,hits,ps,signs} of report){
      const li=document.createElement('li'), title=document.createElement('strong'), flag=document.createElement('span');
      title.textContent=stop[0];flag.className='sf-review-flag';
      flag.textContent=hits.length?'Scheduled restriction nearby':signs.blocks.length?'Temporary signs listed nearby':ps.length?'Street permit nearby':unchecked?'Not checked':partial?'No match in available data':'No records matched, check posted signs';
      li.append(title,flag);
      const note=(value       )=>{const text=document.createElement('p');text.textContent=value;li.append(text);};
      if(hits.length){
        const h=hits[0], segment=h.from&&h.to?' ('+h.from+' to '+h.to+')':'';
        const impact=h.impact?h.impact.replace(/-/g,' '):'lane impact not specified';
        note((h.street||'Unnamed street')+segment+' · '+impact+' · ~'+Math.round(h.meters/10)*10+' m away · '+closureHours(h,hours));
        if(hits.length>1)note('+'+(hits.length-1)+(hits.length===2?' other nearby segment overlaps':' other nearby segments overlap')+' this shift.');
      }
      if(!unchecked)note(signStopText(signList,signs));
      if(ps.length){
        const {p,m}=ps[0];note((ps.length===1?'1 street permit: ':ps.length+' street permits; nearest: ')+permitTypeName(p.type)+' · '+(p.street||'Street not supplied')+' · ~'+Math.round(m/10)*10+' m away · allowed '+niceDay(p.start)+' to '+niceDay(p.end)+'. Actual work unverified.');
      }
      const button=document.createElement('button');button.type='button';button.textContent='Show on map';
      button.onclick=()=>{dialog.close();select(stop,niceDay(d)+' · '+start.value+'–'+end.value+' PT · '+flag.textContent+'.');};li.append(button);results.append(li);
    }
  };
  return {setStops(data             ){stops=data;open.hidden=!data.length;if(dialog.open)invalidate();}};
}
