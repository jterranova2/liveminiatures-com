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
   verts.push(frame.x+x*frame.step,n*.0065,frame.z+y*frame.step);uv.push(x*frame.step/frame.texW,y*frame.step/frame.texH);
 }
 for(let j=0;j<col-1;j++)for(let i=0;i<row-1;i++){let x=j*row+i,A=ids[x],B=ids[x+1],C=ids[x+row],D=ids[x+row+1];if(Math.min(A,B,C,D)>=0)cells.push(A,C,B,B,C,D);}
 const geo=new T.BufferGeometry();geo.setAttribute('position',new T.Float32BufferAttribute(verts,3));geo.setAttribute('uv',new T.Float32BufferAttribute(uv,2));geo.setIndex(cells);geo.computeVertexNormals();
 scene.add(new T.Mesh(geo,new T.MeshLambertMaterial({map:land})));
 scene.add(new T.HemisphereLight('#fffcf2','#bfd2c4',1.65));
 const sun=new T.DirectionalLight('#fff0d2',1.35);sun.position.set(-520,900,-350);scene.add(sun);
 const board=new T.Mesh(new T.PlaneGeometry(1800,1900),new T.MeshBasicMaterial({color:'#b2c6c4'}));board.rotateX(-Math.PI/2);board.position.set(0,-5,0);scene.add(board);
 const landmarks=[['San Francisco',37.7749,-122.4194,'/sf/'],['Sacramento',38.5816,-121.4944,'/sacramento/'],['Los Angeles',34.0522,-118.2437],['San Diego',32.7157,-117.1611],['Fresno',36.7378,-119.7871],['Redding',40.5865,-122.3917]];
 for(const v of landmarks){const [x,y]=find(v[1],v[2]),gx=Math.round((x-frame.x)/frame.step),gy=Math.round((y-frame.z)/frame.step);const el=document.createElement(v[3]?'a':'span');el.className='cal-pin';el.textContent=v[0];if(v[3])el.href=v[3];stage.append(el);v[4]=el;v[5]=new T.Vector3(x,Math.max(0,h(gx,gy))*.0065+4,y);}
 let view='state';
 function fit(){const w=stage.clientWidth,ht=stage.clientHeight;if(!w||!ht)return;const ratio=w/ht;const v=Math.max(1240,935/ratio);camera.left=-v*ratio/2;camera.right=v*ratio/2;camera.top=v/2;camera.bottom=-v/2;camera.updateProjectionMatrix();renderer.setSize(w,ht);}
 function home(which){view=which;const center=which==='bay'?find(37.78,-122.20):[a,z];controls.target.set(center[0],0,center[1]);camera.position.set(center[0]+8,975,center[1]+385);camera.zoom=which==='bay'?3:1;camera.updateProjectionMatrix();controls.update();document.querySelectorAll('[data-cal]').forEach(e=>e.setAttribute('aria-pressed',String(e.dataset.cal===which)));dirty=true;}
 let dirty=true,wasMoving=false;
 controls.addEventListener('change',()=>{dirty=true;});
 new ResizeObserver(()=>{fit();dirty=true;}).observe(stage);
 document.querySelectorAll('[data-cal]').forEach(e=>e.onclick=()=>home(e.dataset.cal));
 document.querySelectorAll('[data-cal-zoom]').forEach(e=>e.onclick=()=>{camera.zoom=T.MathUtils.clamp(camera.zoom*(e.dataset.calZoom==='in'?1.25:.8),.55,6);camera.updateProjectionMatrix();dirty=true;});
 renderer.setAnimationLoop(()=>{wasMoving=controls.update();if(!dirty&&!wasMoving)return;dirty=false;renderer.render(scene,camera);
   const used=[];for(const [, , , , el,pos] of landmarks){const p=pos.clone().project(camera);const x=(p.x+1)*stage.clientWidth/2,y=(1-p.y)*stage.clientHeight/2;const visible=p.z<1&&p.z>-1&&x>=46&&x<=stage.clientWidth-46&&y>25&&y<stage.clientHeight-25&&used.every(o=>Math.abs(o.x-x)>98||Math.abs(o.y-y)>25);el.hidden=!visible;if(visible){used.push({x,y});el.style.transform='translate('+Math.round(x)+'px,'+Math.round(y)+'px) translate(-50%,-50%)';}}
 });
 controls.enableDamping=!stopReduced.matches;fit();home(view);status.hidden=true;stage.dataset.ready='true';
}catch{status.textContent='3D is unavailable. You can still open Bay Area, San Francisco, or Sacramento above.';}
