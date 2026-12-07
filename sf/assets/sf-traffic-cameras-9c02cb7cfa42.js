const snapshot={"verified":"2026-12-07","cameras":[{"id":"26","lat":37.79138,"lon":-122.46968,"name":"SR-1 just south of the Presidio Tunnel","href":"https://cwwp2.dot.ca.gov/data/d4/cctv/image/tv388sr1justsouthofpresidiotunnel/tv388sr1justsouthofpresidiotunnel.jpg"},{"id":"37","lat":37.77696,"lon":-122.40347,"name":"I-80 at 6th Street","href":"https://cwwp2.dot.ca.gov/data/d4/cctv/image/tv316i806thstreet/tv316i806thstreet.jpg"},{"id":"49","lat":37.78537,"lon":-122.39244,"name":"I-80 at Fremont Street","href":"https://cwwp2.dot.ca.gov/data/d4/cctv/image/tvd01i80fremont/tvd01i80fremont.jpg"},{"id":"204","lat":37.764283,"lon":-122.405225,"name":"US-101 at 17th Street","href":"https://cwwp2.dot.ca.gov/data/d4/cctv/image/tv302us10117thstreet/tv302us10117thstreet.jpg"},{"id":"270","lat":37.756079,"lon":-122.39198,"name":"I-280 at Indiana Street","href":"https://cwwp2.dot.ca.gov/data/d4/cctv/image/tv314i280atindianast/tv314i280atindianast.jpg"},{"id":"430","lat":37.77001,"lon":-122.41983,"name":"US-101 at South Van Ness Avenue","href":"https://cwwp2.dot.ca.gov/data/d4/cctv/image/tv303us101s101atsvannessav/tv303us101s101atsvannessav.jpg"},{"id":"492","lat":37.77146,"lon":-122.42323,"name":"US-101 at Octavia Street","href":"https://cwwp2.dot.ca.gov/data/d4/cctv/image/tv301us101atoctaviast/tv301us101atoctaviast.jpg"},{"id":"813","lat":37.79537,"lon":-122.3806,"name":"Bay Bridge upper deck at Pier W3X","href":"https://cwwp2.dot.ca.gov/data/d4/cctv/image/tvd05i80atupperdeckonpierw3x/tvd05i80atupperdeckonpierw3x.jpg"}]};
const source='https://cwwp2.dot.ca.gov/closed-circuit-television-cameras.html';
const catalog='https://data.ca.gov/@caltrans/closed-circuit-television';
const allow=(s       )=>{
  try {const u=new URL(s);return u.origin==='https://cwwp2.dot.ca.gov'&&/^\/data\/d4\/cctv\/image\/[a-z0-9]+\/[a-z0-9]+\.jpg$/i.test(u.pathname)&&!u.search&&!u.hash;}
  catch {return false;}
};
                               

export function installTrafficCameras(stage            , legendHost        , project                               ,redraw         ){
  const pins=document.createElement('div');pins.className='sf-camera-pins';pins.setAttribute('role','group');
  pins.setAttribute('aria-label','Public Caltrans camera locations');pins.hidden=true;stage.append(pins);
  const info=document.createElement('section');info.className='sf-camera-layer-info';info.hidden=true;
  const summary=document.createElement('details');summary.innerHTML='<summary>Caltrans traffic cameras <small>Highways only</small></summary><p>Tap a pin for the location and an official snapshot link. Images may be delayed or unavailable.</p>';
  const sourceLine=document.createElement('p');
  for(const [href,label] of [[source,'Caltrans cameras'],[catalog,'CC BY location data']]){
    if(sourceLine.childNodes.length)sourceLine.append(' · ');
    const a=document.createElement('a');a.href=href;a.textContent=label;a.target='_blank';a.rel='noopener noreferrer';sourceLine.append(a);
  }
  sourceLine.append(' · Checked '+snapshot.verified+'.');summary.append(sourceLine);
  const selected=document.createElement('div');selected.className='sf-camera-selected';selected.hidden=true;
  selected.id='sf-camera-selected';
  const name=document.createElement('strong');name.setAttribute('role','status');
  const visit=document.createElement('a');visit.target='_blank';visit.rel='noopener noreferrer';visit.textContent='Open Caltrans snapshot ↗';
  const close=document.createElement('button');close.type='button';close.textContent='×';close.setAttribute('aria-label','Close camera details');
  selected.append(name,visit,close);info.append(summary,selected);legendHost.after(info);
  let enabled=false,active='';
  const items=snapshot.cameras.filter(c=>allow(c.href)).map(c=>{
    const button=document.createElement('button');button.type='button';button.className='sf-camera-pin';
    button.setAttribute('aria-label','Traffic camera: '+c.name);button.setAttribute('aria-controls',selected.id);button.setAttribute('aria-pressed','false');button.hidden=true;
    button.innerHTML='<svg viewBox="0 0 20 20" width="15" height="15" aria-hidden="true"><rect x="2.75" y="5.25" width="10.5" height="9.5" rx="1.75"/><path d="M13.5 8.4l3.6-2v7.2l-3.6-2"/></svg>';
    button.addEventListener('pointerdown',e=>e.stopPropagation());
    button.addEventListener('click',e=>{
      e.stopPropagation();active=c.id;name.textContent=c.name;visit.href=c.href;selected.hidden=false;
      for(const item of items)item.button.setAttribute('aria-pressed',String(item.id===active));
      redraw();
    });
    pins.append(button);
    return {...c,button};
  });
  const dismiss=(focus        )=>{
    if(focus)items.find(c=>c.id===active&&!c.button.hidden)?.button.focus();
    active='';selected.hidden=true;visit.removeAttribute('href');
    for(const item of items)item.button.setAttribute('aria-pressed','false');
    redraw();
  };
  close.onclick=()=>dismiss(true);
  for(const host of [info,pins])host.addEventListener('keydown',e=>{if(e.key==='Escape'&&active){e.stopPropagation();dismiss(true);}});
  return {
    set(on        ){if(on===enabled)return;enabled=on;info.hidden=pins.hidden=!on;if(!on){dismiss(false);summary.open=false;}redraw();},
    draw(){
      if(!enabled)return;
      const occupied=new Set        (), min=matchMedia('(pointer:coarse)').matches?42:32;
      const w=innerWidth,h=innerHeight;
      const avoid=['.lm-bar','#caption','.sf-camera-controls','.lm-zoom','.viewcard:not([hidden])','#home','#sf-aerial-credit:not([hidden])']
        .flatMap(q=>[...document.querySelectorAll             (q)].map(e=>e.getBoundingClientRect()).filter(r=>r.width && r.height));
      const order=active?[...items].sort((a,b)=>Number(b.id===active)-Number(a.id===active)):items;
      for(const c of order){
        const {x,y}=project(c.lat,c.lon);
        const key=Math.floor(x/min)+':'+Math.floor(y/min);
        const shown=x>=16&&x<=w-16&&y>=16&&y<=h-16&&!occupied.has(key)&&
          !avoid.some(r=>x>r.left-14&&x<r.right+14&&y>r.top-14&&y<r.bottom+14);
        c.button.hidden=!shown;
        if(!shown)continue;
        occupied.add(key);c.button.style.transform='translate('+x+'px,'+y+'px) translate(-50%,-50%)';
      }
    },
  };
}

