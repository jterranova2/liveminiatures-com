
// Pins identify public venues/viewpoints, not exact camera hardware.
export const scenicWebcams=[
  {id:'crissy',name:'Crissy Field · Golden Gate',operator:'Golden Gate National Parks Conservancy',lat:37.8052,lon:-122.4518,href:'https://www.parksconservancy.org/parks/golden-gate-bridge-live-webcams'},
  {id:'pier39',name:'PIER 39 sea lions',operator:'PIER 39',lat:37.8098,lon:-122.4113,href:'https://www.pier39.com/sealions/'},
  {id:'treasure',name:'Treasure Island bay view',operator:'ABC7',lat:37.8192,lon:-122.3735,href:'https://abc7news.com/post/treasure-island-live-cam-247-stream/17515374/'},
  {id:'fogcam',name:'SF State FogCam',operator:'San Francisco State University',lat:37.7228,lon:-122.4785,href:'https://www.fogcam.org/'},
  {id:'funston',name:'Fort Funston coastal view',operator:'Fellow Feathers',lat:37.7181,lon:-122.5018,href:'https://flyfunston.org/webcams-only/'},
]         ;
export function installSfScenicWebcams(stage            ,legend        ,project                               ,redraw         ) {
  const host=document.createElement('div');host.className='sf-scenic-pins';host.setAttribute('role','group');
  host.setAttribute('aria-label','Scenic webcams');host.hidden=true;stage.append(host);
  const directory=document.createElement('details');directory.className='sf-scenic-directory';directory.hidden=true;
  directory.innerHTML='<summary>Scenic webcam links</summary><p>Viewpoint pins are approximate. Streams open on the operator’s site.</p><ul></ul>';
  legend.after(directory);
  function link(c                             ){
    const el=document.createElement('a');el.href=c.href;el.target='_blank';el.rel='noopener noreferrer';el.title=c.name+' · '+c.operator+' (opens in a new tab)';return el;
  }
  const pins=scenicWebcams.map(c=>{
    const el=link(c);el.className='sf-scenic-pin';el.setAttribute('aria-label',c.name+' webcam (opens in a new tab)');el.hidden=true;
    el.innerHTML='<svg viewBox="0 0 20 20" width="17" height="17" role="presentation"><rect x="2.5" y="4.5" width="15" height="11" rx="2"/><path d="M4 13l4.5-5 3.1 3 2.1-1.9L16 12"/><circle cx="12.4" cy="7.7" r=".9"/></svg>';
    el.addEventListener('pointerdown',e=>e.stopPropagation());el.addEventListener('click',e=>e.stopPropagation());
    host.append(el);
    const li=document.createElement('li'),listed=link(c);
    listed.textContent=c.name+' ↗';li.append(listed,document.createTextNode(' · '+c.operator));directory.querySelector('ul') .append(li);
    return {...c,el};
  });
  let enabled=false;
  directory.addEventListener('toggle',redraw);
  return {
    set(show        ){
      enabled=show;host.hidden=directory.hidden=!show;
      if(!show)directory.open=false;
      redraw();
    },
    draw(){
      if(!enabled)return;
      const rectangles=[...document.querySelectorAll             ('.lm-bar,#caption,.sf-camera-controls,.lm-zoom,.viewcard:not([hidden]),#sf-camera-selected:not([hidden]),.sf-address-pin[aria-pressed=true]:not([hidden]),.sf-camera-pin:not([hidden])')].map(e=>e.getBoundingClientRect()).filter(r=>r.width&&r.height);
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
