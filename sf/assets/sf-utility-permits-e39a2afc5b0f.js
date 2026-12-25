const utilitySource = 'https://data.sf.gov/City-Infrastructure/Utility-Excavation-Permits/smdf-6c45';
const streetSource = 'https://data.sf.gov/City-Infrastructure/Street-Use-Permits/b6tj-gt35';
const maximum = 8000;
const missing = 'missing';
const filterValue = (value       ) => value ? 'value:'+value : missing;
const soqlString = (value       ) => "'"+value.replaceAll("'","''")+"'";

const text = (row    ,key       ) => typeof row[key] === 'string' ? row[key].trim() : '';
const date = (s       ) => /^\d{4}-\d{2}-\d{2}/.exec(s)?.[0] || '';

async function getRows(id       , query       , signal            )               {
  const url = 'https://data.sf.gov/resource/'+id+'.json?'+new URLSearchParams({$query:query});
  const response = await fetch(url,{credentials:'omit',referrerPolicy:'no-referrer',signal:AbortSignal.any([signal,AbortSignal.timeout(16000)])});
  if(!response.ok)throw Error('Permit feed unavailable');
  const rows = await response.json();
  if(!Array.isArray(rows)||rows.some(row=>!row||typeof row!=='object'))throw Error('Invalid permit response');
  return rows;
}

export function installUtilityPermits(host            , locate                              , nearby         ){
  const panel=document.createElement('details');
  panel.className='sf-utility-card';
  panel.innerHTML='<summary><span>Public utility excavation permits</span><span class="sf-utility-count"></span></summary><div class="sf-utility-body">' +
    '<label>Company<select name="company"><option value="">All companies</option></select></label>' +
    '<label>Permit reason<select name="reason"><option value="">All reasons</option></select></label>' +
    '<div class="sf-utility-search"><label>Filter by permit ID or street<input type="search" maxlength="70" autocomplete="off" placeholder="e.g. 26EXC or Market"></label>' +
    '<button type="button" class="sf-utility-reset" disabled>Clear filters</button></div>' +
    '<p class="sf-utility-state" role="status"></p><ol></ol><footer>' +
    '<button type="button" class="sf-utility-refresh">Refresh</button><button type="button" class="sf-utility-more" hidden>Show more</button>' +
    '<button type="button" class="sf-utility-nearby">Show street permits</button></footer>' +
    '<small>SF Public Works records; dates are each permit\u2019s effective and expiration window. Sources: <a>Utility Excavation</a> · <a>Street-Use Permits</a></small></div>';
  host.append(panel);
  const dashboard=document.createElement('a');
  dashboard.className='sf-permits-link';dashboard.href='https://www.justinterranova.com/permit-watch/';
  dashboard.textContent='Open the street permit tracker \u2192';
  host.append(dashboard);
  panel.querySelectorAll                   ('.sf-utility-body a').forEach((a,i)=>{a.href=[utilitySource,streetSource][i];a.target='_blank';a.rel='noopener noreferrer';});
  const companies=panel.querySelector                   ('select[name=company]') ;
  const reasons=panel.querySelector                   ('select[name=reason]') ;
  const query=panel.querySelector('input') , list=panel.querySelector('ol') ;
  const message=panel.querySelector             ('.sf-utility-state') ;
  const badge=panel.querySelector             ('.sf-utility-count') ;
  const reset=panel.querySelector                   ('.sf-utility-reset') ;
  const nearbyButton=panel.querySelector                   ('.sf-utility-nearby') ;
  const more=panel.querySelector                   ('.sf-utility-more') , refresh=panel.querySelector                   ('.sf-utility-refresh') ;
  let data                , checked=0, count=0, visible=10, fetching=false, failed=false;
  let active                          ;

  const place=(row    )=>[text(row,'streetname')||'Street unknown', [text(row,'cross_street_1'),text(row,'cross_street_2')].filter(Boolean).join(' to ')||'Cross streets unknown'].join(' · ');
  const field=(row    ,key       )=>text(row,key)||'Unknown';
  function populate(select                  ,key       ,all       ,unknown       ,rows      ){
    const selected=select.selectedOptions[0], previous=select.value;
    const values=[...new Set(rows.map(row=>text(row,key)))];
    const options=values.filter(Boolean).sort((a,b)=>a.localeCompare(b))
      .map(value=>new Option(value,filterValue(value)));
    if(values.includes(''))options.push(new Option(unknown,missing));
    if(previous&&!options.some(option=>option.value===previous))options.push(new Option(selected.text,previous));
    select.replaceChildren(new Option(all,''),...options);
    select.value=previous;
  }

  function item(row    ){
    const li=document.createElement('li'), detail=document.createElement('details'), summary=document.createElement('summary'), fields=document.createElement('p');
    const permit=text(row,'permit_number'), cnn=text(row,'cnn'), company=text(row,'utility_contractor');
    summary.textContent=(permit||'Permit ID unknown')+' · '+place(row);
    fields.textContent=field(row,'utility_contractor')+' · '+field(row,'permit_reason')+' · '+field(row,'status')+
      ' · Effective '+(date(text(row,'effective_date'))||'unknown')+' · Expires '+(date(text(row,'expiration_date'))||'unknown');
    const joined=document.createElement('p');joined.textContent='Approval date and map location supplement the excavation record when a matching Street-Use row exists.';
    if(!companies.value)summary.append(' · '+(company||'Company unknown'));
    detail.append(summary,fields,joined);li.append(detail);
    let resolving=false, resolved=false;
    detail.addEventListener('toggle',async ()=>{
      if(!detail.open||resolving||resolved)return;
      if(!company||!/^[A-Z0-9-]{3,30}$/i.test(permit)||!/^\d{1,12}$/.test(cnn)){
        joined.textContent='Approval date unknown. Map location unavailable for this segment.';resolved=true;return;
      }
      resolving=true; joined.textContent='Checking matching Street-Use records…';
      const request=new AbortController();
      try{
        const companyKey=company.toUpperCase();
        const candidates=await getRows('b6tj-gt35',"select agent,approved_date,latitude,longitude where permit_number='"+permit+
          "' and cnn="+cnn+" and upper(agent)="+soqlString(companyKey)+" limit 30",request.signal);
        if(!detail.isConnected)return;
        const records=candidates.filter(row=>text(row,'agent').toUpperCase()===companyKey);
        const dates=[...new Set(records.map(r=>date(text(r,'approved_date'))).filter(Boolean))];
        const points=new Map                        ();
        for(const r of records){
          const a=text(r,'latitude'),o=text(r,'longitude');
          if(!a||!o)continue;
          const lat=Number(a),lon=Number(o);
          if(lat>=37.70&&lat<=37.84&&lon>=-122.53&&lon<=-122.35)points.set(lat.toFixed(6)+','+lon.toFixed(6),[lat,lon]);
        }
        joined.textContent=dates.length===1&&candidates.length<30?'Street-Use approval '+dates[0]+'.':'Approval date unknown.';
        if(points.size===1&&candidates.length<30){
          const [lat,lon]=points.values().next().value ;
          const map=document.createElement('button');map.type='button';map.textContent='Show recorded location';
          map.onclick=()=>{locate(lat,lon);panel.open=false;};
          detail.append(map);
        }else joined.append(' Map location unavailable for this segment.');
        resolved=true;
      }catch{
        if(detail.isConnected)joined.textContent='Approval date and map location unavailable. Close and reopen to retry.';
      }finally{resolving=false;}
    });
    return li;
  }

  function render(){
    list.replaceChildren();
    more.hidden=true;
    const company=companies.value, reason=reasons.value, needle=query.value.trim().toLowerCase();
    reset.disabled=!company&&!reason&&!query.value;
    const results=(data??[]).filter(row=>
      (!company||filterValue(text(row,'utility_contractor'))===company)&&
      (!reason||filterValue(text(row,'permit_reason'))===reason)&&
      (!needle||[text(row,'permit_number'),place(row)].some(value=>value.toLowerCase().includes(needle))));
    message.textContent=fetching?'Checking DataSF.':failed?'Utility Excavation feed unavailable. Use Refresh to retry.':
      checked?(results.length?results.length.toLocaleString('en-US')+(results.length===1?' matching street segment':' matching street segments'):'No street segments match these filters')+
      ' · checked '+new Intl.DateTimeFormat('en-US',{timeZone:'America/Los_Angeles',month:'short',day:'numeric',hour:'numeric',minute:'2-digit',timeZoneName:'short'}).format(checked)+
      (count>=maximum?' · results capped':''):'';
    badge.textContent=checked&&!fetching&&!failed?results.length.toLocaleString('en-US'):'';
    list.append(...results.slice(0,visible).map(item));
    more.hidden=results.length<=visible;
  }

  async function load(){
    active?.abort();
    const request=new AbortController();active=request;fetching=true;failed=false;render();
    try{
      const rows=await getRows('smdf-6c45',"select permit_number,streetname,cross_street_1,cross_street_2,utility_contractor,permit_reason,status,effective_date,expiration_date,cnn order by effective_date desc,permit_number,cnn limit "+maximum,request.signal);
      if(request.signal.aborted)return;
      count=rows.length;
      data=[...new Map(rows.map(row=>[JSON.stringify(row),row])).values()];
      populate(companies,'utility_contractor','All companies','Company unknown',data);
      populate(reasons,'permit_reason','All reasons','Reason unknown',data);
      checked=Date.now();
    }catch{if(request.signal.aborted)return;failed=true;data=undefined;}
    finally{if(active===request){fetching=false;render();}}
  }
  panel.addEventListener('toggle',()=>{if(panel.open&&!fetching&&(!data||Date.now()-checked>180000))void load();});
  panel.addEventListener('keydown',e=>{if(e.key==='Escape'&&panel.open&&!e.defaultPrevented){e.preventDefault();panel.open=false;panel.querySelector('summary') .focus();}});
  const applyFilters=()=>{visible=10;render();};
  companies.onchange=reasons.onchange=query.oninput=applyFilters;
  reset.onclick=()=>{companies.value=reasons.value=query.value='';applyFilters();};
  nearbyButton.onclick=()=>{nearby();panel.open=false;};
  more.onclick=()=>{visible+=10;render();};
  refresh.onclick=()=>void load();
  render();
  return {close(){panel.open=false;active?.abort();active=undefined;fetching=false;render();}};
}
