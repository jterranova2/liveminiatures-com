import * as T from './vendor/three.module.js';
import { OrbitControls } from './vendor/OrbitControls.js';
const stage=document.querySelector('#cal-stage'), status=document.querySelector('#cal-status');
const frame={step:1.75,w:541,h:618,x:-460,z:-548,texW:3584*.2636,texH:4096*.2636};
const deg=Math.PI/180;
const find=(lat,lon)=>[(lon+119.4)*111.32*Math.cos(37.2*deg),(37.2-lat)*110.57];
const scene=new T.Scene(), camera=new T.OrthographicCamera(-1,1,1,-1,5,5000);
const [a,z]=find(37.3,-119.6);
const stopReduced=matchMedia('(prefers-reduced-motion: reduce)');
let controls,renderer;
try{
 renderer=new T.WebGLRenderer({antialias:true,alpha:true,powerPreference:'low-power'});
 renderer.setPixelRatio(Math.min(devicePixelRatio,1.6));
 renderer.outputColorSpace=T.SRGBColorSpace;
 const el=renderer.domElement;el.setAttribute('aria-label','Interactive 3D California terrain');stage.append(el);
 controls=new OrbitControls(camera,el);controls.enableDamping=true;controls.minZoom=.55;controls.maxZoom=6;
 controls.minPolarAngle=0;controls.maxPolarAngle=1.22;controls.listenToKeyEvents(el);el.tabIndex=0;
 const [res,land]=await Promise.all([fetch('./height.bin'),new T.TextureLoader().loadAsync('./land.webp')]);
 if(!res.ok)throw Error();const height=new Int16Array(await res.arrayBuffer());if(height.length!==frame.w*frame.h)throw Error();
 land.flipY=false;land.colorSpace=T.SRGBColorSpace;land.anisotropy=Math.min(renderer.capabilities.getMaxAnisotropy(),4);land.needsUpdate=true;
 const h=(x,y)=>height[Math.min(frame.h-1,Math.max(0,y))*frame.w+Math.min(frame.w-1,Math.max(0,x))];
 const verts=[],uv=[],cells=[],stride=2,row=Math.ceil(frame.w/stride),col=Math.ceil(frame.h/stride),ids=new Int32Array(row*col).fill(-1);
 for(let j=0;j<col;j++)for(let i=0;i<row;i++){
   const x=i*stride,y=j*stride,n=h(x,y);if(n===-32768)continue;
   ids[j*row+i]=verts.length/3;
   verts.push(frame.x+x*frame.step,n*.0105,frame.z+y*frame.step);uv.push(x*frame.step/frame.texW,y*frame.step/frame.texH);
 }
 for(let j=0;j<col-1;j++)for(let i=0;i<row-1;i++){let x=j*row+i,A=ids[x],B=ids[x+1],C=ids[x+row],D=ids[x+row+1];if(Math.min(A,B,C,D)>=0)cells.push(A,C,B,B,C,D);}
 const geo=new T.BufferGeometry();geo.setAttribute('position',new T.Float32BufferAttribute(verts,3));geo.setAttribute('uv',new T.Float32BufferAttribute(uv,2));geo.setIndex(cells);geo.computeVertexNormals();
 scene.add(new T.Mesh(geo,new T.MeshLambertMaterial({map:land})));
 // Reuse the terrain's actual boundary to turn the flat mask into a miniature slab.
 const boundary=new Map();
 for(let i=0;i<cells.length;i+=3){
   const tri=cells.slice(i,i+3);
   for(let j=0;j<3;j++){const p=tri[j],q=tri[(j+1)%3],key=Math.min(p,q)*ids.length+Math.max(p,q);
     if(boundary.has(key))boundary.delete(key);else boundary.set(key,[p,q]);
   }
 }
 const walls=[], rim=[];
 for(const [p,q] of boundary.values()){
   const v=verts.slice(p*3,p*3+3),w=verts.slice(q*3,q*3+3);
   const v0=[v[0],-15,v[2]],w0=[w[0],-15,w[2]];
   walls.push(...v,...w,...w0,...v,...w0,...v0);rim.push(...v0,...w0);
 }
 const wallGeo=new T.BufferGeometry();wallGeo.setAttribute('position',new T.Float32BufferAttribute(walls,3));wallGeo.computeVertexNormals();
 scene.add(new T.Mesh(wallGeo,new T.MeshLambertMaterial({color:'#655744',side:T.DoubleSide})));
 const edge=new T.BufferGeometry();edge.setAttribute('position',new T.Float32BufferAttribute(rim,3));
 scene.add(new T.LineSegments(edge,new T.LineBasicMaterial({color:'#a58b66',transparent:true,opacity:.55})));
 scene.add(new T.HemisphereLight('#fff7e6','#648397',1.42));
 const sun=new T.DirectionalLight('#fff0cd',1.65);sun.position.set(-520,360,-430);scene.add(sun);
 // A thin highlight follows the actual exposed rim, including the bays.
 const lip=[];
 for(const [p,q] of boundary.values()){
   lip.push(...verts.slice(p*3,p*3+3),...verts.slice(q*3,q*3+3));
 }
 const lipGeo=new T.BufferGeometry();
 lipGeo.setAttribute('position',new T.Float32BufferAttribute(lip,3));
 const lipMaterial=new T.LineBasicMaterial({color:'#e9d9ab',transparent:true,opacity:.26,depthWrite:false});
 scene.add(new T.LineSegments(lipGeo,lipMaterial));

 const regions=[
   ['Pacific Ocean',35.35,-122.7,'ocean'],
   ['Sierra Nevada',37.45,-118.72,'land'],
   ['Mojave Desert',35.1,-116.45,'land'],
 ].map(([name,lat,lon,kind])=>{
   const [x,z]=find(lat,lon);
   const el=document.createElement('span');
   el.className='cal-region '+kind;
   el.textContent=name;
   el.hidden=true;
   stage.append(el);
   const terrain=h(Math.round((x-frame.x)/frame.step),Math.round((z-frame.z)/frame.step));
   return {el,pos:new T.Vector3(x,Math.max(0,terrain)*.0105+5,z)};
 });
 const landmarks=[['San Francisco',37.7749,-122.4194,'/sf/'],['Sacramento',38.5816,-121.4944,'/sacramento/'],['Los Angeles',34.0522,-118.2437],['San Diego',32.7157,-117.1611],['Fresno',36.7378,-119.7871],['Redding',40.5865,-122.3917]];
 for(const v of landmarks){const [x,y]=find(v[1],v[2]),gx=Math.round((x-frame.x)/frame.step),gy=Math.round((y-frame.z)/frame.step);const el=document.createElement(v[3]?'a':'span');el.className='cal-pin';el.textContent=v[0];if(v[3])el.href=v[3];stage.append(el);v[4]=el;v[5]=new T.Vector3(x,Math.max(0,h(gx,gy))*.0105+4,y);}
 let view='state';
 const offset=new T.Vector3(140,845,580),select=document.querySelector('#cal-view');
 const now=()=>performance.now();
 let flight,dirty=true,wasMoving=false;
 function fit(){
   const w=stage.clientWidth,ht=stage.clientHeight;if(!w||!ht)return;
   const ratio=w/ht,probe=new T.OrthographicCamera(-1,1,1,-1,5,5000);
   probe.position.copy(offset);probe.lookAt(0,0,0);probe.updateMatrixWorld();
   let x=0,y=0;
   const v=new T.Vector3();
   for(let i=0;i<verts.length;i+=3){
     v.set(verts[i]-a,verts[i+1],verts[i+2]-z).applyMatrix4(probe.matrixWorldInverse);
     x=Math.max(x,Math.abs(v.x));y=Math.max(y,Math.abs(v.y));
   }
   const size=Math.max(2*(y+54),2*(x+46)/ratio);
   camera.left=-size*ratio/2;camera.right=size*ratio/2;camera.top=size/2;camera.bottom=-size/2;
   camera.updateProjectionMatrix();renderer.setSize(w,ht);dirty=true;
 }
 function setPose(center,zoom){
   controls.target.copy(center);camera.position.copy(center).add(offset);
   camera.zoom=zoom;camera.updateProjectionMatrix();controls.update();dirty=true;
 }
 function home(which,initial=false){
   view=which;select.value=which;
   const [x,y]=which==='bay'?find(37.79,-122.24):[a,z],target=new T.Vector3(x,0,y);
   const zoom=which==='bay'?Math.max(3.2,Math.min(5,camera.right/92)):1;
   if(initial)setPose(target,stopReduced.matches?zoom:.78);
   if(stopReduced.matches){flight=null;setPose(target,zoom);return;}
   const start=controls.target.clone(),pos=camera.position.clone().sub(start);
   flight={time:now(),start,pos,target,from:camera.zoom,zoom,duration:initial?1050:640};
 }
 controls.addEventListener('change',()=>{dirty=true;});
 controls.addEventListener('start',()=>{flight=null;});
 el.addEventListener('lm:touchzoom',event=>{
   event.preventDefault();
   const prior=controls.zoomToCursor;
   controls.zoomToCursor=true;
   try {
     el.dispatchEvent(new WheelEvent('wheel',{...event.detail,cancelable:true}));
   } finally {
     controls.zoomToCursor=prior;
   }
 });
 new ResizeObserver(fit).observe(stage);
 select.addEventListener('change',()=>home(select.value));
 const menu=document.querySelector('#cal-destinations');
 document.addEventListener('pointerdown',e=>{if(menu.open&&!menu.contains(e.target))menu.open=false;});
 menu.addEventListener('keydown',e=>{if(e.key==='Escape'&&menu.open){menu.open=false;menu.querySelector('summary').focus();}});
 document.querySelectorAll('[data-cal-zoom]').forEach(e=>e.onclick=()=>{flight=null;camera.zoom=T.MathUtils.clamp(camera.zoom*(e.dataset.calZoom==='in'?1.25:.8),.55,6);camera.updateProjectionMatrix();dirty=true;});
 const at=new T.Vector3(),delta=new T.Vector3(),p=new T.Vector3();
 renderer.setAnimationLoop(()=>{
   if(document.hidden)return;
   if(flight){
     const k=Math.min(1,(now()-flight.time)/flight.duration),e=k*k*(3-2*k);
     at.lerpVectors(flight.start,flight.target,e);delta.lerpVectors(flight.pos,offset,e);
     controls.target.copy(at);camera.position.copy(at).add(delta);
     camera.zoom=T.MathUtils.lerp(flight.from,flight.zoom,e);camera.updateProjectionMatrix();dirty=true;
     if(k===1)flight=null;
   }
   wasMoving=controls.update();if(!dirty&&!wasMoving)return;dirty=false;renderer.render(scene,camera);
   const used=[];
   for(const [name,,,,el,pos] of landmarks){
     p.copy(pos).project(camera);
     const x=(p.x+1)*stage.clientWidth/2,y=(1-p.y)*stage.clientHeight/2;
     const textWidth=Math.ceil(name.length*6.3+20);
     let direction='',dy=0;
     if(p.z<1&&p.z>-1&&x>=10&&x<=stage.clientWidth-10&&y>22&&y<stage.clientHeight-50){
       for(const [side,lift] of [['right',0],['left',0],['right',-25],['left',-25]]){
         const left=side==='right'?x:x-textWidth,right=left+textWidth;
         if(left<5||right>stage.clientWidth-5||used.some(o=>left<o.right+5&&right>o.left-5&&Math.abs(y+lift-o.y)<23))continue;
         direction=side;dy=lift;used.push({left,right,y:y+lift});break;
       }
     }
     el.hidden=!direction;
     if(direction){el.dataset.side=direction;el.classList.toggle('cal-lift',dy<0);el.style.transform='translate('+Math.round(x)+'px,'+Math.round(y+dy)+'px) translate('+(direction==='left'?'-100%':'0')+',-50%)';}
   }
   // Keep contextual labels clear of city links and out of the close-up.
   for(const {el,pos} of regions){
     p.copy(pos).project(camera);
     const x=(p.x+1)*stage.clientWidth/2,y=(1-p.y)*stage.clientHeight/2;
     const halfWidth=el.textContent.length*3.9;
     el.hidden=view!=='state'||camera.zoom>1.65||p.z>=1||p.z<=-1||
       x-halfWidth<10||x+halfWidth>stage.clientWidth-10||y<20||y>stage.clientHeight-60||
       used.some(o=>x-halfWidth<o.right+8&&x+halfWidth>o.left-8&&Math.abs(y-o.y)<27);
     if(!el.hidden){
       used.push({left:x-halfWidth,right:x+halfWidth,y});
       el.style.transform='translate('+Math.round(x)+'px,'+Math.round(y)+'px) translate(-50%,-50%)';
     }
   }
 });
 controls.enableDamping=!stopReduced.matches;fit();home(view,true);status.hidden=true;stage.dataset.ready='true';
}catch{status.textContent='3D is unavailable. You can still open Bay Area, San Francisco, or Sacramento above.';}
