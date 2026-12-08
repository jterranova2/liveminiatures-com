


const actions=['up','left','down','right','turn-left','turn-right','tilt-up','tilt-down']         ;


const isPan=(action     )=>actions.slice(0,4).includes(action);
const clamp=(n       ,lo       ,hi       )=>Math.min(hi,Math.max(lo,n));

export function moveSfCamera(cam                   ,c        ,action     ,allowOrbit        ){
  if(!isPan(action)&&!allowOrbit)return;
  const damping=c.enableDamping;
  c.enableDamping=false;
  try {
    c.update(); // finish old gesture inertia before applying a deliberate button step
    if(isPan(action)){
      cam.updateMatrixWorld();
      const e=cam.matrixWorld.elements;
      const length=Math.hypot(e[0],e[2])||1, rx=e[0]/length, rz=e[2]/length;
      const stepX=(cam.right-cam.left)/cam.zoom*.14;
      const offset=cam.position.clone().sub(c.target);
      const verticalScale=Math.max(.45,Math.abs(offset.y)/Math.max(.001,offset.length()));
      const stepY=(cam.top-cam.bottom)/cam.zoom*.13/verticalScale;
      const x=action==='right'?stepX:action==='left'?-stepX:0, y=action==='up'?stepY:action==='down'?-stepY:0;
      const dx=rx*x+rz*y, dz=rz*x-rx*y;
      cam.position.x+=dx;cam.position.z+=dz;c.target.x+=dx;c.target.z+=dz;
    }else{
      const offset=cam.position.clone().sub(c.target), distance=offset.length();
      if(distance<=0)return;
      const oldTilt=Math.acos(clamp(offset.y/distance,-1,1));
      const az=Math.atan2(offset.x,offset.z)+(action==='turn-left'?-.26:action==='turn-right'?.26:0);
      const tilt=clamp(oldTilt+(action==='tilt-up'?-.14:action==='tilt-down'?.14:0),c.minPolarAngle,c.maxPolarAngle);
      cam.position.setFromSphericalCoords(distance,tilt,az).add(c.target);
    }
    c.update(); // applies native OrbitControls limits; the map's existing beforeDraw guard clips pan
    cam.updateMatrixWorld();
  }finally {c.enableDamping=damping;}
}

export function installSfCameraMove(group            , act                  , redraw         ){
  const details=document.createElement('details');details.className='sf-move-control';
  details.innerHTML='<summary aria-label="Move map">Move</summary><section class="sf-move-panel" aria-label="Move map controls"><div class="sf-move-pan" role="group" aria-label="Pan map"><span>Pan</span><button type="button" data-sf-move-action="up" aria-label="Pan up">&#8593;</button><button type="button" data-sf-move-action="left" aria-label="Pan left">&#8592;</button><button type="button" data-sf-move-action="down" aria-label="Pan down">&#8595;</button><button type="button" data-sf-move-action="right" aria-label="Pan right">&#8594;</button></div><div class="sf-move-orbit" role="group" aria-label="Turn and tilt camera"><span>Angle</span><button type="button" data-sf-move-action="turn-left">Turn left</button><button type="button" data-sf-move-action="turn-right">Turn right</button><button type="button" data-sf-move-action="tilt-up" aria-label="Tilt up, more overhead">Tilt up</button><button type="button" data-sf-move-action="tilt-down" aria-label="Tilt down, lower angle">Tilt down</button></div><p class="sf-move-fixed" hidden>Turn and tilt are available in Tilted view.</p></section>';
  group.append(details);
  const panel=details.querySelector             ('.sf-move-panel') , summary=details.querySelector('summary') ;
  const fixed=details.querySelector             ('.sf-move-fixed') ;
  const buttons=[...details.querySelectorAll                   ('button[data-sf-move-action]')];
  let tilted=true, floor=-1, gap=-1, side=NaN;
  const position=()=>{
    if(!details.open)return;
    const bar=group.getBoundingClientRect();
    const right=innerWidth<=720?58:126;
    const inset=Math.round(right-(innerWidth-bar.right));
    if(side!==inset){side=inset;panel.style.setProperty("--sf-move-inset",inset+"px");}
    const rect=panel.getBoundingClientRect(), set=new Set             ();
    for(const q of ['.lm-bar','#caption','.lm-zoom','#home','.sf-camera-controls','#sf-aerial-credit:not([hidden])','#sf-aerial-status:not(:empty)','#sf-camera-selected:not([hidden])','.viewcard:not([hidden]):not(.sf-docked-view)']){
      for(const e of document.querySelectorAll             (q))set.add(e);
    }
    const boxes=[...set].map(e=>e.getBoundingClientRect()).filter(r=>r.width&&r.height&&r.left<rect.right&&r.right>rect.left);
    const isBottom=(r        )=>r.top>innerHeight*.42;
    const bottom=Math.ceil(Math.max(62,...boxes.filter(isBottom).map(r=>innerHeight-r.top+6)));
    const top=Math.ceil(Math.max(12,...boxes.filter(r=>!isBottom(r)).map(r=>r.bottom+6)));
    const space=Math.max(56,innerHeight-bottom-top);
    const relative=Math.max(bar.height+4,Math.ceil(bottom-(innerHeight-bar.bottom)));
    if(floor!==relative){floor=relative;panel.style.setProperty('--sf-move-bottom',relative+'px');}
    if(gap!==space){gap=space;panel.style.setProperty('--sf-move-space',space+'px');}
  };
  const run=(action     )=>{if(isPan(action)||tilted)act(action);};
  for(const b of buttons)b.onclick=()=>run(b.dataset.sfMoveAction        );
  summary.addEventListener('click',e=>{e.preventDefault();details.open=!details.open;position();redraw();});
  details.addEventListener('toggle',()=>{position();redraw();});
  details.addEventListener('keydown',e=>{
    if(!details.open||e.altKey||e.ctrlKey||e.metaKey||e.shiftKey)return;
    if(e.key==='Escape'){e.preventDefault();e.stopPropagation();details.open=false;summary.focus();return;}
    const arrows                    ={ArrowUp:'up',ArrowDown:'down',ArrowLeft:'left',ArrowRight:'right'};
    if(arrows[e.key]){e.preventDefault();e.stopPropagation();run(arrows[e.key]);}
  });
  document.addEventListener('pointerdown',e=>{if(details.open&&e.target instanceof Node&&!details.contains(e.target))details.open=false;});
  return {
    sync(allowOrbit        ){
      if(tilted!==allowOrbit){
        tilted=allowOrbit;fixed.hidden=tilted;
        for(const b of buttons)if(!isPan(b.dataset.sfMoveAction        ))b.disabled=!tilted;
      }
      position();
    }
  };
}
