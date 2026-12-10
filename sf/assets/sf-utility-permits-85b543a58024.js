const utilitySource = 'https://data.sf.gov/City-Infrastructure/Utility-Excavation-Permits/smdf-6c45';
const streetSource = 'https://data.sf.gov/City-Infrastructure/Street-Use-Permits/b6tj-gt35';
const company = 'PACIFIC GAS & ELECTRIC';
const maximum = 1500;

const text = (row    ,key       ) => typeof row[key] === 'string' ? row[key].trim() : '';
const date = (s       ) => /^\d{4}-\d{2}-\d{2}/.exec(s)?.[0] || '';
const paving = (row    ) => /\b(?:paving|repaving|pavement restoration|street restoration|roadway restoration)\b/i.test(text(row,'permit_reason'));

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
  panel.innerHTML='<summary>Public utility excavation permits</summary><div class="sf-utility-body">' +
    '<label>Records<select><option value="paving">Explicit PG&amp;E paving/restoration</option><option value="other">Other PG&amp;E excavation</option><option value="nearby">Nearby public street permits</option></select></label>' +
    '<label class="sf-utility-filter">Filter by permit ID or street<input type="search" maxlength="70" autocomplete="off"></label>' +
    '<p class="sf-utility-note"></p><p class="sf-utility-state" role="status"></p><ol></ol><footer>' +
    '<button type="button" class="sf-utility-refresh">Refresh</button><button type="button" class="sf-utility-more" hidden>Show more</button></footer>' +
    '<small><a>Utility Excavation</a> · <a>Street-Use Permits</a></small></div>';
  host.append(panel);
  panel.querySelectorAll('a').forEach((a,i)=>{a.href=[utilitySource,streetSource][i];a.target='_blank';a.rel='noopener noreferrer';});
  const filter=panel.querySelector('select') , query=panel.querySelector('input') , list=panel.querySelector('ol') ;
  const note=panel.querySelector             ('.sf-utility-note') , message=panel.querySelector             ('.sf-utility-state') ;
  const searchLabel=panel.querySelector             ('.sf-utility-filter') ;
  const more=panel.querySelector                   ('.sf-utility-more') , refresh=panel.querySelector                   ('.sf-utility-refresh') ;
  let data                , checked=0, count=0, visible=10, fetching=false, failed=false;
  let active                          ;

  const place=(row    )=>[text(row,'streetname')||'Street unknown', [text(row,'cross_street_1'),text(row,'cross_street_2')].filter(Boolean).join(' to ')||'Cross streets unknown'].join(' · ');
  const field=(row    ,key       )=>text(row,key)||'Unknown';

  function item(row    ){
    const li=document.createElement('li'), detail=document.createElement('details'), summary=document.createElement('summary'), fields=document.createElement('p');
    const permit=text(row,'permit_number'), cnn=text(row,'cnn');
    summary.textContent=(permit||'Permit ID unknown')+' · '+place(row);
    fields.textContent=field(row,'utility_contractor')+' · '+field(row,'permit_reason')+' · '+field(row,'status')+
      ' · Effective '+(date(text(row,'effective_date'))||'unknown')+' · Expires '+(date(text(row,'expiration_date'))||'unknown');
    const joined=document.createElement('p');joined.textContent='Approval date and map location supplement the excavation record when a matching Street-Use row exists.';
    detail.append(summary,fields,joined);li.append(detail);
    let resolving=false, resolved=false;
    detail.addEventListener('toggle',async ()=>{
      if(!detail.open||resolving||resolved)return;
      if(!/^[A-Z0-9-]{3,30}$/i.test(permit)||!/^\d{1,12}$/.test(cnn)){
        joined.textContent='Approval date unknown. Map location unavailable for this segment.';resolved=true;return;
      }
      resolving=true; joined.textContent='Checking matching Street-Use records…';
      const request=new AbortController();
      try{
        const records=await getRows('b6tj-gt35',"select approved_date,latitude,longitude where permit_number='"+permit+
          "' and cnn="+cnn+" and upper(agent)='"+company+"' limit 30",request.signal);
        if(!detail.isConnected)return;
        const dates=[...new Set(records.map(r=>date(text(r,'approved_date'))).filter(Boolean))];
        const points=new Map                        ();
        for(const r of records){
          const a=text(r,'latitude'),o=text(r,'longitude');
          if(!a||!o)continue;
          const lat=Number(a),lon=Number(o);
          if(lat>=37.70&&lat<=37.84&&lon>=-122.53&&lon<=-122.35)points.set(lat.toFixed(6)+','+lon.toFixed(6),[lat,lon]);
        }
        joined.textContent=dates.length===1&&records.length<30?'Street-Use approval '+dates[0]+'.':'Approval date unknown.';
        if(points.size===1&&records.length<30){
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
    const isNearby=filter.value==='nearby';
    searchLabel.hidden=refresh.hidden=isNearby;
    more.hidden=true;
    if(isNearby){
      note.textContent='Show city street permits near your map location. These records may indicate conflicts and do not identify companies or match parcels.';
      message.textContent='';
      const button=document.createElement('button');button.type='button';button.textContent='Show public street permits on map';
      button.onclick=()=>{nearby();panel.open=false;};
      const li=document.createElement('li');li.append(button);list.append(li);
      return;
    }
    note.textContent=filter.value==='paving'?'Only records with an explicit paving or restoration reason. Scope and actual work remain unverified.':
      'Other excavation reasons may involve restoration. The city record does not confirm a paving scope.';
    const needle=query.value.trim().toLowerCase();
    const results=(data??[]).filter(r=>paving(r)===(filter.value==='paving')&&
      (!needle || [text(r,'permit_number'),place(r)].some(v=>v.toLowerCase().includes(needle))));
    message.textContent=fetching?'Checking DataSF…':failed?'Utility Excavation feed unavailable. Use Refresh to retry.':
      checked?results.length+' matching street segments · checked '+new Intl.DateTimeFormat('en-US',{timeZone:'America/Los_Angeles',month:'short',day:'numeric',hour:'numeric',minute:'2-digit',timeZoneName:'short'}).format(checked)+
      (count>=maximum?' · results capped':''):'';
    list.append(...results.slice(0,visible).map(item));
    more.hidden=results.length<=visible;
  }

  async function load(){
    active?.abort();
    const request=new AbortController();active=request;fetching=true;failed=false;render();
    try{
      const rows=await getRows('smdf-6c45',"select permit_number,streetname,cross_street_1,cross_street_2,utility_contractor,permit_reason,status,effective_date,expiration_date,cnn where upper(utility_contractor)='"+
        company+"' order by effective_date desc,permit_number,cnn limit "+maximum,request.signal);
      if(request.signal.aborted)return;
      count=rows.length;
      data=[...new Map(rows.map(row=>[JSON.stringify(row),row])).values()];
      checked=Date.now();
    }catch{if(request.signal.aborted)return;failed=true;data=undefined;}
    finally{if(active===request){fetching=false;render();}}
  }
  panel.addEventListener('toggle',()=>{if(panel.open&&!fetching&&(!data||Date.now()-checked>180000))void load();});
  filter.onchange=()=>{visible=10;render();if(filter.value!=='nearby'&&!data&&!fetching)void load();};
  query.oninput=()=>{visible=10;render();};
  more.onclick=()=>{visible+=10;render();};
  refresh.onclick=()=>void load();
  render();
  return {close(){panel.open=false;active?.abort();active=undefined;fetching=false;}};
}
