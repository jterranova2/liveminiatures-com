import { installUtilityPermits } from "./sf-utility-permits-e39a2afc5b0f.js";
import { installMarkKeys } from "./sf-mark-keys-9588f1287b8d.js";
let sfShadowsStale=true;
import { installPermitting } from "./sf-permitting-753e34418e2d.js";
import { installCurbStaging } from "./sf-curb-staging-2a9f5aebbfe6.js";
import { installSfUseCase } from "./sf-use-case-f2788ddde217.js";
import {installSfLayerAppearance} from "./sf-layer-appearance-07deabd872a8.js";
import { attachSfWeather, sfWeatherLook } from "./sf-weather-look-02df436566cd.js";
import { sfSplitOpening } from "./sf-viewport-framing-35309789eea0.js";
import { installSfCameraMove, moveSfCamera } from "./sf-camera-move-e22d9ae6e5d5.js";
import { installWorkAhead } from "./sf-work-ahead-0a8fc010a2ae.js";
import {installExcavation} from "./sf-excavation-9e8bfe17738c.js";
import { installTrafficCameras } from "./sf-traffic-cameras-0f4f59b02c62.js";
import { installConstructionConflicts } from "./sf-construction-conflicts-4054c07e69f7.js";
import { installAerial } from "./sf-aerial-35de4e38635c.js";
import { sfStreetLabelWidth, streetNames } from "./sf-streets-366b7af759da.js";
let sfNearbyNames;
import { installAddressSearch } from "./sf-field-addresses-dce8e7bcf5d0.js";
import { installWorkPermits } from "./sf-work-permits-fcc0ce1ad9a4.js";
import { installSfLayers, dockSfLayerCards } from "./sf-layer-menu-f3e6886f5b75.js";
import{C as e,D as t,E as n,O as r,T as i,a,c as o,i as s,l as c,n as l,o as u,r as d,s as f,t as p,u as m,w as h}from"./scene-3b45b8fedf79.js";var g=e=>e.toFixed(4);function _(e){let t=(e.x0+e.x1)/2,n=(e.z0+e.z1)/2,r=(e.x1-e.x0)/2-e.round,i=(e.z1-e.z0)/2-e.round;return h.fog_pars_vertex=`#ifdef USE_FOG
 varying vec2 vEdgeXZ;
#endif
`,h.fog_vertex=`#ifdef USE_FOG
  vec4 edgeW = vec4(transformed, 1.0);
  #ifdef USE_INSTANCING
    edgeW = instanceMatrix * edgeW;
  #endif
  edgeW = modelMatrix * edgeW;
  vEdgeXZ = edgeW.xz;
#endif
`,h.fog_pars_fragment=`#ifdef USE_FOG
 uniform vec3 fogColor; uniform float fogNear; uniform float fogFar; varying vec2 vEdgeXZ;
#endif
`,h.fog_fragment=`#ifdef USE_FOG
  vec2 edgeQ = abs(vEdgeXZ - vec2(${g(t)}, ${g(n)})) - vec2(${g(r)}, ${g(i)});
  float edgeD = length(max(edgeQ, 0.0)) + min(max(edgeQ.x, edgeQ.y), 0.0) - ${g(e.round)};
  float fogFactor = smoothstep(fogNear, fogFar, edgeD);
  gl_FragColor.rgb = mix(gl_FragColor.rgb, fogColor, fogFactor);
#endif
`,{outside(a,o){let s=Math.abs(a-t)-r,c=Math.abs(o-n)-i;return Math.hypot(Math.max(s,0),Math.max(c,0))+Math.min(Math.max(s,c),0)-e.round},clamp(t,n,r){return[Math.min(e.x1-r,Math.max(e.x0+r,t)),Math.min(e.z1-r,Math.max(e.z0+r,n))]}}}var v=[13,16,17],y=[8,10,14];function ee(e,n=new i){let r=Math.min(1,Math.max(0,e));return n.setRGB(...v.map((e,t)=>(e+(y[t]-e)*r)/255),t)}var b=Math.PI/180;function x(e){let t=(e/864e5+2440587.5-2451545)/36525,n=(280.46646+t*(36000.76983+t*3032e-7))%360,r=357.52911+t*(35999.05029-1537e-7*t),i=.016708634-t*(42037e-9+1.267e-7*t),a=Math.sin(r*b)*(1.914602-t*(.004817+14e-6*t))+Math.sin(2*r*b)*(.019993-101e-6*t)+Math.sin(3*r*b)*289e-6,o=(125.04-1934.136*t)*b,s=n+a-.00569-.00478*Math.sin(o),c=23+(26+(21.448-t*(46.815+t*(59e-5-t*.001813)))/60)/60+.00256*Math.cos(o),l=Math.asin(Math.sin(c*b)*Math.sin(s*b))/b,u=Math.tan(c/2*b)**2;return{decl:l,eqTime:4/b*(u*Math.sin(2*n*b)-2*i*Math.sin(r*b)+4*i*u*Math.sin(r*b)*Math.cos(2*n*b)-.5*u*u*Math.sin(4*n*b)-1.25*i*i*Math.sin(2*r*b))}}function te(e,t,n){let{decl:r,eqTime:i}=x(e),a=(((e/6e4%1440+1440)%1440+i+4*n)/4-180)*b,o=t*b,s=r*b;return{alt:Math.asin(Math.sin(o)*Math.sin(s)+Math.cos(o)*Math.cos(s)*Math.cos(a))/b,az:(Math.atan2(Math.sin(a),Math.cos(a)*Math.sin(o)-Math.tan(s)*Math.cos(o))/b+180+360)%360}}function S(e,t,n){let r=Math.floor((e+n/360*864e5)/864e5)*864e5,i=e=>{let i=r+(720-4*n)*6e4;for(let a=0;a<4;a++){let{decl:a,eqTime:o}=x(i),s=(Math.cos(90.833*b)-Math.sin(t*b)*Math.sin(a*b))/(Math.cos(t*b)*Math.cos(a*b));if(Math.abs(s)>1)return null;i=r+(720-4*n-o+e*4*(Math.acos(s)/b))*6e4}return i},a=i(-1),o=i(1);return a===null||o===null?null:{rise:a,set:o}}var C=37.7793,w=-122.4193,T=e=>Math.min(1,Math.max(0,e)),E=(e,t,n)=>{let r=T((n-e)/(t-e));return r*r*(3-2*r)},D=Math.PI/180;function O(e,t,n,o,s,c){let{sun:l,hemi:u,ambient:d}=t,f=new i,p=new i,m=new r,h=new r(Math.sin(200*D)*Math.cos(50*D),Math.sin(50*D),-Math.cos(200*D)*Math.cos(50*D)),g=Math.min(4096,innerWidth>700?4096:2048);l.shadow.mapSize.set(g,g),l.shadow.map&&(l.shadow.map.dispose(),l.shadow.map=null);let _=0,v=0,y=Date.now(),b=0;function x(){let t=te(y,C,w);b=t.alt;let r=E(-3,8,b),i=1-E(4,28,b);_=1-E(-9,-1,b);let s=Math.max(b,4)*D,c=t.az*D;m.set(Math.sin(c)*Math.cos(s),Math.sin(s),-Math.cos(c)*Math.cos(s)),b<-2&&m.copy(h);let g=v*v;l.color.set(`#fff2dc`).lerp(f.set(`#ffad6b`),i*.85).lerp(f.set(`#9cb2d8`),_),l.intensity=3.25*r*(1-.62*g)+.26*_,l.shadow.radius=1.4+5*g,u.color.set(`#cfe2f8`).lerp(f.set(`#ffe2c4`),i*.5*r).lerp(f.set(`#e4e9ee`),g*.6).lerp(f.set(`#374566`),_),u.groundColor.set(`#8e7e68`).lerp(f.set(`#0a0e1a`),_),u.intensity=(.72+.45*g)*(1-_)+.38*_,d.color.set(`#ffffff`).lerp(f.set(`#4c5875`),_),d.intensity=.1*(1-_)+.11*_,n.color.set(`#ffffff`).lerp(f.set(`#c9d4d8`),g*.45).lerp(f.set(`#172133`),_*.91),n.emissive.set("#27364b"),n.emissiveIntensity=.16*_;for(let e of o){let t=!!e.userData.wild;e.userData.base&&(t?e.color.copy(e.userData.base).multiplyScalar(1-.55*_):e.color.copy(e.userData.base).lerp(f.set(`#2b3140`),_*.9)),t?(e.emissive.set(`#3a3226`),e.emissiveIntensity=_*.05):(e.emissive.set(`#ffb468`),e.emissiveIntensity=_*.015);let n=e.userData.rim;n&&(n.opacity=_*.6,n.visible=_>.02)}ee(_,p),e.background.copy(p),e.fog.color.copy(p);let x=`#${p.getHexString()}`;document.documentElement.style.setProperty(`--edge`,x),document.querySelector(`meta[name="theme-color"]`)?.setAttribute(`content`,x),document.documentElement.classList.toggle(`night`,_>.55);let S=+new Intl.DateTimeFormat(`en-US`,{timeZone:`America/Los_Angeles`,hour:`numeric`,hourCycle:`h23`}).format(new Date(y));a(_,S<5?.5:S>=23?.75:1),O(!0)}let S=``;function O(e=!1){let t=s.right/s.zoom,n=s.top/s.zoom,r=c.getPolarAngle(),i=Math.max(t,n/Math.max(.35,Math.cos(r)))*1.15+.6,a=Math.min(16,2**(Math.ceil(Math.log2(i)*3)/3)),o=a/12,u=c.target,d=Math.round(u.x/o)*o,f=Math.round(u.z/o)*o,p=`${a.toFixed(3)},${d.toFixed(3)},${f.toFixed(3)}`;if(p===S&&!e)return;S=p;let h=l.shadow.camera;Object.assign(h,{left:-a,right:a,top:a,bottom:-a,near:1,far:140}),h.updateProjectionMatrix(),l.target.position.set(d,0,f),l.position.set(d,0,f).addScaledVector(m,60);let _=2*a/g;l.shadow.bias=-4e-4,l.shadow.normalBias=_*1.2;sfShadowsStale=!0}return{set(e,t){y=e,v=T(t),x()},fit:O,get night(){return _},get alt(){return b}}}var k=`https://api.open-meteo.com/v1/forecast?latitude=37.7793&longitude=-122.4193&current=temperature_2m,weather_code,cloud_cover,wind_speed_10m,wind_direction_10m&temperature_unit=fahrenheit&wind_speed_unit=mph&timezone=America%2FLos_Angeles`,A=9e5,ne=12e4,re=1e4,ie=72e5;function j(e){let t=0,n=!1,r=null;e({kind:`loading`});async function i(){if(clearTimeout(t),n||document.hidden)return;n=!0;let a=!1,o=new AbortController,s=setTimeout(()=>o.abort(),re);try{let t=await fetch(k,{signal:o.signal,cache:`no-store`});if(!t.ok)throw Error(`HTTP ${t.status}`);let n=(await t.json())?.current;if(![n?.temperature_2m,n?.weather_code,n?.cloud_cover,n?.wind_speed_10m,n?.wind_direction_10m].every(e=>typeof e==`number`&&isFinite(e))||typeof n.time!=`string`)throw Error(`unexpected reply`);r={w:{tempF:n.temperature_2m,code:n.weather_code,cloud:n.cloud_cover/100,windMph:n.wind_speed_10m,windFrom:n.wind_direction_10m,observed:n.time},at:Date.now()},e({kind:`ok`,...r}),a=!0}catch{let t=o.signal.aborted?`no answer in 10 s`:navigator.onLine===!1?`offline`:`request failed`;e(r&&Date.now()-r.at<ie?{kind:`stale`,...r}:{kind:`down`,reason:t})}finally{clearTimeout(s),n=!1}t=window.setTimeout(i,a?A:ne)}document.addEventListener(`visibilitychange`,()=>{!document.hidden&&(!r||Date.now()-r.at>A)&&i()}),addEventListener(`online`,()=>i()),i()}function M(e){return e===0?`Clear`:e<=2?`Partly cloudy`:e===3?`Overcast`:e===45||e===48?`Fog`:e>=51&&e<=57?`Drizzle`:e>=61&&e<=67||e>=80&&e<=82?`Rain`:e>=71&&e<=77||e===85||e===86?`Snow`:e>=95?`Thunderstorm`:`Mixed`}var ae=[`N`,`NE`,`E`,`SE`,`S`,`SW`,`W`,`NW`],N=e=>ae[Math.round((e%360+360)%360/45)%8],oe=new URL(`closures-862b0fcc8c8d.json`,import.meta.url).href,se=[`#4fc3f7`,`#ff8a65`,`#c3a6ff`,`#ffd166`],ce=[`New building`,`Demolition`,`Renovation, $25k or more`,`Street work`],le=[1.7,2.6,3.8,5.6],ue=`https://data.sf.gov/d/`;function de(e){let t=Object.fromEntries(new Intl.DateTimeFormat(`en-US`,{timeZone:`America/Los_Angeles`,hourCycle:`h23`,hour:`numeric`,minute:`numeric`,weekday:`short`}).formatToParts(new Date(e)).map(e=>[e.type,e.value])),n=+t.hour+t.minute/60,r=t.weekday===`Sat`||t.weekday===`Sun`,i=(e,t)=>Math.exp(-(((n-e)/t)**2)),a=r?.15+.5*i(14,4):.12+.75*i(8.2,1.4)+.85*i(17.4,1.7)+.35*i(12.5,2.5);return{v:Math.min(1,a),h:n,wkend:r}}// Fictional demonstration records, not imported or tied to any utility.
// Coordinates are illustrative locations within the named neighborhoods.
const addressAreas = [
 ["Richmond",37.7792,-122.4721],["Inner Sunset",37.7620,-122.4682],
 ["Sunset",37.7541,-122.4915],["Haight",37.7690,-122.4452],
 ["Hayes Valley",37.7762,-122.4262],["Mission",37.7600,-122.4192],
 ["Bernal Heights",37.7405,-122.4148],["Potrero Hill",37.7570,-122.3978],
 ["Western Addition",37.7824,-122.4334],["SoMa",37.7752,-122.4038],
 ["Noe Valley",37.7503,-122.4337],["Excelsior",37.7239,-122.4330],
];
const addressStates = [["Ready","#6ce6c9"],["Waiting","#ffd178"],["Scheduled","#a0bcff"]];
const sampleAddresses = addressAreas.flatMap(([area,lat,lon],group)=>
 Array.from({length:5},(_,index)=>{
   const id=group*5+index+1, [state,color]=addressStates[(group+index)%3];
   return {id,area,state,color,
     lat:lat+[-.0027,-.0011,.0006,.0015,.0025][index],
     lon:lon+[-.0029,.0027,-.0009,.0013,-.0017][(index+group)%5],
     value:Math.round((5200+((id*7919+index*5947)%126000))/100)*100};
 }));
const samplePrice = new Intl.NumberFormat("en-US",{style:"currency",currency:"USD",maximumFractionDigits:0});
const valueArc = value => value<25000 ? .28 : value<75000 ? .58 : .92;

/** The city's San Francisco times are right; its UTC times are sometimes an hour late in summer, so they are only a fallback. */
const closureClock = new Intl.DateTimeFormat('en-GB', { timeZone: 'America/Los_Angeles', hour: '2-digit', minute: '2-digit', hourCycle: 'h23' });
const closureDay = new Intl.DateTimeFormat('sv-SE', { timeZone: 'America/Los_Angeles', dateStyle: 'short', timeStyle: 'medium' });
const closureInstant = (local                    , utc                    , offsets                   ) => {
  const at = /^\d{4}-\d\d-\d\dT\d\d:\d\d/.test(local ?? '') ? Date.parse(local .slice(0, 19) + 'Z') : NaN;
  if (!Number.isFinite(at)) return Date.parse(utc ? utc.replace(/Z$/i, '') + 'Z' : '');
  return offsets.map((h) => at + h * 36e5).find((t) => closureClock.format(t) === local .slice(11, 16)) ?? at + 8 * 36e5;
};

/** When the clocks go back an hour happens twice: a start takes the first and an end the second. */
const closureStart = (row       ) => closureInstant(row.start_dt, row.start_utc, [7, 8]);
const closureEnd = (row       ) => closureInstant(row.end_dt, row.end_utc, [8, 7]);
/** A moment as San Francisco time, the way the feed's start_dt and end_dt are written: 2026-12-24T07:00:00 */
const closureLocal = (t        ) => closureDay.format(t).replace(' ', 'T');
/** Which closure list the Traffic card may show, and what it says about that list's age. */
const closureZone = 'America/Los_Angeles', closureReach = 12 * 36e5, closureFresh = 15 * 6e4;
const closureStamp = (t        ) => new Date(t).toLocaleString('en-US', { month: 'short', day: 'numeric', hour: 'numeric', minute: '2-digit', timeZone: closureZone });
/** A fetched list holds closures that start within 12 hours of the fetch, so it covers no later moment. The saved list has no such limit. */
const closureCovers = (fetched        , shown        ) => fetched > 0 && shown >= fetched - 6e4 && shown < fetched + closureReach;
/** fetched: when the city's list last arrived, or 0. real: the time now. shown: the time on the map. saved: the saved list's date, as "Dec 24, 2026". */
const closureWords = (fetched        , real        , shown        , saved        , asking         ) => {
  const unseen = 'Newer closures are not shown, so an unmarked street may still be closed.', at = closureStamp(fetched);
  if (closureCovers(fetched, shown)) {
    const more = shown - fetched < closureFresh ? 'in the next 12 hours' : `by ${closureStamp(fetched + closureReach)} PT`;
    return real - fetched < closureFresh
      ? { tag: 'Live schedule', note: '', more, source: `fetched live at ${new Date(fetched).toLocaleTimeString('en-US', { hour: 'numeric', minute: '2-digit', timeZone: closureZone })} PT, every 10 minutes while this view is on` }
      : { tag: `Schedule from ${at}`, note: `The city's list was last fetched ${at} PT. ${unseen}`, more, source: `last fetched ${at} PT, with a new try every 10 minutes while this view is on` };
  }
  const day = saved.replace(`, ${new Date(shown).toLocaleDateString('en-US', { year: 'numeric', timeZone: closureZone })}`, '');
  return { tag: `Saved schedule, ${day}`, note: `This list was saved ${day}. ${unseen}`, more: 'in the next 12 hours',
    source: (asking ? 'fetching the live list. Until it arrives, this is the copy from ' : fetched ? `the live list fetched ${at} PT does not cover the time shown, so this is the copy from ` : "the city's live list couldn't be reached, so this is the copy from ") + saved };
};
function fe(t,r,i,a,o){let s=document.createElement(`canvas`);s.className=`viewfx`,s.setAttribute(`aria-hidden`,`true`),t.insertBefore(s,r);let c=s.getContext(`2d`),active=new Set(),u=null,d=null,f=null,p=null,m=null,h=null,g=(t,n=.004)=>{let r=e(t);return[r[0],a(r)+n,-r[1]]},_=0,v=0,y=!1,ee=()=>{},b={s:37.65,w:-122.56,n:37.86,e:-122.3};let sfLive=null,sfDrawn=null;const sfList=()=>closureCovers(_,A())?sfLive:u.closures;async function x(){if(!(y||Date.now()-v<6e5)){y=!0,v=Date.now();try{let t=new URLSearchParams({$select:`type,veh_imp,start_dt,end_dt,start_utc,end_utc,shape`,$where:`status='Permitted' AND (veh_imp IS NULL OR veh_imp!='all-lanes-open') AND end_dt>'${closureLocal(Date.now())}' AND start_dt<'${closureLocal(Date.now()+432e5)}'`,$limit:`5000`}),n=new AbortController,r=setTimeout(()=>n.abort(),1e4),i=await fetch(`https://data.sf.gov/resource/8x25-yybr.json?${t}`,{signal:n.signal});if(clearTimeout(r),!i.ok)throw Error(String(i.status));let a=await i.json(),o=[];for(let e of a){let t=(e.shape?.coordinates??[]).map(([e,t])=>[t,e]).filter(([e,t])=>e>b.s&&e<b.n&&t>b.w&&t<b.e);t.length>=2&&o.push({s:closureStart(e),e:closureEnd(e),all:+(e.veh_imp===`all-lanes-closed`),k:e.type??``,p:t})}u&&(sfLive=o,m=null,_=Date.now())}catch{}finally{y=!1,active.has(`traffic`)&&(P(),ee())}}}async function te(){u||(d??=fetch(oe).then(e=>{if(!e.ok)throw Error(`views: ${e.status}`);return e.json()}).then(e=>{u=e}),await d)}function S(){if(u){if(active.has(`construction`)&&!f){let e=[...u.construction].sort((e,t)=>(e[2]>=2?0:1)-(t[2]>=2?0:1)||e[3]-t[3]);u.construction=e,f=new Float32Array(e.length*3),e.forEach((e,t)=>f.set(g([e[0],e[1]]),t*3))}active.has(`traffic`)&&(!m||sfDrawn!==sfList())&&(m=(sfDrawn=sfList()).map(e=>{let t=new Float32Array(e.p.length*3);return e.p.forEach((e,n)=>t.set(g(e,.012),n*3)),{c:e,xyz:t}})),active.has(`traffic`)&&!p&&(p=[],[`secondary`,`primary`,`motorway`].forEach((e,t)=>{for(let n of o[e]??[]){let e=new Float32Array(n.length/2*3);for(let t=0;t<n.length;t+=2){let r=[n[t]/1e3,n[t+1]/1e3];e.set([r[0],a(r)+.008,-r[1]],t/2*3)}p.push({cls:t,xyz:e})}})),active.has(`outage`)&&!h&&(h=new Float32Array(u.trees.cells.length*3),u.trees.cells.forEach((e,t)=>h.set(g([e[0],e[1]]),t*3)))}}let C=new n,w=C.elements,T=0,E=0,D=(e,t)=>(w[0]*t[e]+w[4]*t[e+1]+w[8]*t[e+2]+w[12]+1)*.5*T,O=(e,t)=>(1-(w[1]*t[e]+w[5]*t[e+1]+w[9]*t[e+2]+w[13]))*.5*E,k={windMph:null,windFrom:null,rain:!1},A=Date.now;function ne(){let e=Math.min(2,devicePixelRatio||1),n=t.clientWidth,r=t.clientHeight;addressHits.length=0;if((s.width!==Math.round(n*e)||s.height!==Math.round(r*e))&&(s.width=Math.round(n*e),s.height=Math.round(r*e)),c.setTransform(e,0,0,e,0,0),c.clearRect(0,0,n,r),!active.size||(!u&&!active.has(`jobs`)))return;S(),i.updateMatrixWorld(),C.multiplyMatrices(i.projectionMatrix,i.matrixWorldInverse),w=C.elements,T=n,E=r,c.fillStyle=`rgba(10,14,16,.17)`,c.fillRect(0,0,n,r);let a=Math.min(1.8,Math.max(.8,Math.sqrt(i.zoom/18)));if(active.has(`outage`)&&u&&h){let e=re(),t=u.trees.cells,i=g([37.77,-122.44]),a=g([37.77,-122.44+u.trees.cell]),o=new Float32Array([...i,...a]),s=Math.max(4,Math.hypot(D(3,o)-D(0,o),O(3,o)-O(0,o))*1.1);for(let i=0;i<t.length;i++){let a=Math.min(1,t[i][2]/110),o=Math.min(1,a*e);if(a<.1)continue;let l=D(i*3,h),u=O(i*3,h);if(l<-s||u<-s||l>n+s||u>r+s)continue;let d=o<.34?`255,214,102`:o<.67?`255,160,60`:`255,80,70`,f=c.createRadialGradient(l,u,0,l,u,s);f.addColorStop(0,`rgba(${d},${(.04+.27*a*a).toFixed(3)})`),f.addColorStop(1,`rgba(${d},0)`),c.fillStyle=f,c.fillRect(l-s,u-s,s*2,s*2)}}if(active.has(`construction`)&&u&&f){let e=u.construction;c.lineWidth=1,c.strokeStyle=`rgba(8,10,12,.75)`;for(let t=0;t<e.length;t++){let i=D(t*3,f),o=O(t*3,f);if(i<-10||o<-10||i>n+10||o>r+10)continue;let s=e[t][2],l=s>=2,u=(s===3?1.9:s===2?le[e[t][3]]*.8:Math.max(3.4,le[e[t][3]]*1.15))*a;c.globalAlpha=s===3?.6:l?.55:.95,c.fillStyle=se[e[t][2]],c.beginPath(),c.arc(i,o,u,0,6.2832),c.fill(),u>2.4&&c.stroke()}c.globalAlpha=1}if(active.has(`traffic`)&&u&&p&&m){let e=de(A()).v,t=e=>e<.4?`#8fd694`:e<.7?`#f2c94c`:`#f2994a`;c.lineCap=`round`,c.lineJoin=`round`;for(let n of p){let r=e*[.7,.85,1][n.cls];c.strokeStyle=t(r),c.globalAlpha=.5,c.lineWidth=[1.6,2.4,3.4][n.cls]*a,c.beginPath();for(let e=0;e<n.xyz.length;e+=3){let t=D(e,n.xyz),r=O(e,n.xyz);e?c.lineTo(t,r):c.moveTo(t,r)}c.stroke()}c.globalAlpha=1;let n=A();for(let e of[0,1])for(let{c:t,xyz:r}of m){let i=t.s<=n&&t.e>n,o=!i&&t.s>n&&t.s-n<432e5;if(i||o){c.beginPath();for(let e=0;e<r.length;e+=3){let t=D(e,r),n=O(e,r);e?c.lineTo(t,n):c.moveTo(t,n)}e===0?(c.setLineDash([]),c.strokeStyle=`rgba(8,10,12,.85)`,c.lineWidth=8*a,c.stroke()):(c.strokeStyle=i?`#ff4d4f`:`#ffb3b4`,c.lineWidth=5*a,c.setLineDash(i?t.all?[]:[9,6]:[2,7]),c.stroke())}}c.setLineDash([])}
    addressHits.length=0;
    if(active.has("jobs")){
      if(!addressPoints)addressPoints=new Float32Array(sampleAddresses.flatMap(item=>g([item.lat,item.lon],.022)));
      const buckets=new Map(), cell=i.zoom<14?44:26;
      for (const [index,item] of sampleAddresses.entries()){
        const x=D(index*3,addressPoints),y=O(index*3,addressPoints);
        if(x<10||y<10||x>n-10||y>r-10)continue;
        const key=Math.floor(x/cell)+":"+Math.floor(y/cell);
        const bucket=buckets.get(key)||{items:[],x:0,y:0};
        bucket.items.push(item);bucket.x+=x;bucket.y+=y;buckets.set(key,bucket);
      }
      for(const group of buckets.values()){
        const count=group.items.length,x=group.x/count,y=group.y/count,item=group.items[0],cluster=count>1;
        addressHits.push({x,y,items:group.items});
        c.fillStyle="#111d1e";
        c.beginPath();c.arc(x,y,cluster?12:8.5,0,Math.PI*2);c.fill();
        if(cluster){
          c.strokeStyle="#e6ce96";c.lineWidth=1.6;c.stroke();
          c.fillStyle="#fff4d8";c.font="bold 10px system-ui";c.textAlign="center";c.textBaseline="middle";c.fillText(String(count),x,y);
        }else{
          c.strokeStyle="#273b3c";c.lineWidth=2;c.stroke();
          c.strokeStyle="#ffdb89";c.lineWidth=2;c.beginPath();c.arc(x,y,8,-Math.PI/2,-Math.PI/2+Math.PI*2*valueArc(item.value));c.stroke();
          c.fillStyle=item.color;c.beginPath();c.arc(x,y,4,0,Math.PI*2);c.fill();
        }
      }
      c.textAlign="start";c.textBaseline="alphabetic";
    }
}function re(){let e=k.windMph??8;return Math.min(1,Math.max(.2,(e-4)/26))*(k.rain?1.3:1)}let ie=()=>{let e=re();return e<.4?`low`:e<.75?`raised`:`high`},j=document.createElement(`section`);j.className=`viewcard`,j.hidden=!0,j.setAttribute(`aria-live`,`polite`),document.body.appendChild(j);let M=(e,t)=>`<a href="${ue}${e}" target="_blank" rel="noopener">${t}</a>`,ae=(e,t=9)=>`<i class="dot" style="background:${e};width:${t}px;height:${t}px"></i>`,N=(e,t=``)=>`<i class="sw" style="${t?`background:repeating-linear-gradient(90deg,${e} 0 7px,transparent 7px 12px)`:`background:${e}`}"></i>`,fe=e=>new Date(e+`T12:00:00`).toLocaleDateString(`en-US`,{month:`short`,day:`numeric`,year:`numeric`});
let permitDetail = "", permitLoadFailed = false;
function explainPermit(row) {
  const street = row[2] === 3;
  const source = street ? "DataSF Active and Upcoming Street Surface Permits" : "DataSF Building Permits";
  const status = street ? "Individual status unavailable" : "Issued at snapshot selection";
  return "Why it's flagged: " + ce[row[2]] + " from " + source + ". " + status +
    ". Record dates unavailable. Snapshot " + fe(u.asOf) + ". Permit indicates possible work; closure unverified.";
}
function nearbyConstruction(lat, lon) {
  if (!active.has("construction")) return "";
  if (!u) return permitLoadFailed ? "City permit snapshot unavailable." : "Loading city permit snapshot.";
  const [x,y] = e([lat,lon]);
  let closest, distance = .15;
  for (const row of u.construction) {
    const [rx,ry] = e([row[0],row[1]]);
    const next = Math.hypot(rx-x,ry-y);
    if (next < distance) { closest = row; distance = next; }
  }
  return closest ? "Nearest permit within 150 m (about " + Math.round(distance*1000) + " m away). " +
    explainPermit(closest) : "No permit within 150 m in the " + fe(u.asOf) + " snapshot. On-site conditions unknown.";
}
function layerLegend(l){
const j={innerHTML:""};
if (!u && permitLoadFailed) return "<p>City permit snapshot unavailable. Switch layers to retry.</p>";
if (!u) return d ? "<p>City data is loading or unavailable.</p>" : "<p>Loading city data…</p>";
let e=fe(u.asOf);if(l===`construction`){let t=u.construction.length;j.innerHTML=`<header><h2>Nearby construction</h2><span class="tagreal">Permit snapshot</span></header>
        <div class="keys">${ce.map((e,t)=>`<span>${ae(se[t])}${e}</span>`).join(``)}</div>
        <p class="vc-what">Reported permits indicate possible work. Tap a dot for its source. See Traffic for city-reported timed restrictions.</p>
        <p class="vc-what permit-detail" ${permitDetail?"":"hidden"}>${permitDetail}</p>
        <details><summary>Why permits appear</summary><p>${t.toLocaleString()} mapped records. DataSF ${M(`i98e-djp9`,`Building Permits`)} were marked issued and dated within 548 days of the snapshot. Alterations under $25,000 were excluded. ${M(`bpc9-7sus`,`Active and Upcoming Street Surface Permits`)} had an end date after the bake and a start date before its 30-day lookahead cutoff. Snapshot copied ${e}. Record dates and individual street permit status are unavailable.</p></details>`}else if(l===`traffic`){let t=A(),sfSaid=closureWords(_,Date.now(),t,e,y||!v),sfNow=sfList().filter(e=>e.s<=t&&e.e>t),sfDated=sfNow.filter(e=>e.k===`Special Traffic Permit`).length,n=sfNow.length-sfDated,r=sfList().filter(e=>e.s>t&&e.s-t<432e5).length,i=de(t);j.innerHTML=`<header><h2>Traffic</h2><span class="tagreal">${sfSaid.tag}</span><span class="tagill">Busy streets illustrative</span></header>
        <div class="keys"><span>${N(`#ff4d4f`)}Listed closed now</span><span>${N(`#ff4d4f`,`d`)}Traffic permit, hours vary</span><span>${N(`#ffb3b4`,`d`)}Starts within 12 h</span></div>
        <div class="keys"><span>${N(`#8fd694`)}Quiet</span><span>${N(`#f2c94c`)}Busy</span><span>${N(`#f2994a`)}Rush hour</span><em>illustrative</em></div>
        ${sfSaid.note?`<p class="vc-what">${sfSaid.note}</p>`:``}<p class="vc-what"><b>${n}</b> closure${n===1?``:`s`} scheduled now, <b>${sfDated}</b> traffic permit${sfDated===1?``:`s`} with dates that include today (daily hours vary), <b>${r}</b> more starting ${sfSaid.more} (events, shared spaces, special permits). The soft colour on main streets and freeways is <b>illustrative</b>: how busy they typically are at this hour of a ${i.wkend?`weekend`:`weekday`}, from the road type and the clock. It is not live speeds.</p>
        <details><summary>Where this comes from</summary><p>Closures: DataSF ${M(`8x25-yybr`,`Temporary Street Closures`)}, ${sfSaid.source}; whether each one is on is checked against the clock as you look. Streets: © OpenStreetMap contributors. Busy-street colours: a simple typical-day curve, not measured. Live speeds are not shown.</p></details>`}else{let t=k.windMph===null?`wind not known`:`wind ${Math.round(k.windMph)} mph${k.windFrom?` from the ${k.windFrom}`:``}`;j.innerHTML=`<header><h2>Outage risk</h2><span class="tagill">Illustrative index</span></header>
        <div class="keys"><span>${N(`#ffd666`)}Lower</span><span>${N(`#ffa03c`)}Raised</span><span>${N(`#ff5046`)}Higher</span><em>stronger glow = more trees</em></div>
        <p class="vc-what">An illustration of where tree branches in wind could matter most right now: places with many street trees, scaled by the live wind and rain. Now: ${t}${k.rain?`, rain`:``}, so the city-wide level is <b>${ie()}</b>. Illustrative only: it is not an outage forecast and uses no power-company data.</p>
        <details><summary>Where this comes from</summary><p>Trees: DataSF ${M(`tkzw-k3nq`,`San Francisco Street Tree Inventory`)} (${u.trees.cells.reduce((e,t)=>e+t[2],0).toLocaleString()} trees, counted per block-sized square), copied ${e}. Wind and rain: <a href="https://open-meteo.com/" target="_blank" rel="noopener">Open-Meteo</a>, live, every 15 minutes. The index is ours, for illustration.</p></details>`}
return j.innerHTML;
}
const layerNames={jobs:"Address list · Simulated",construction:"Nearby construction · Permits",traffic:"Traffic · Closures",outage:"Outage risk · Illustrative"};
const addressHits=[];
let cardText="";
let addressPoints=null,addressSelection=[],press=null;
t.addEventListener("pointerdown",ev=>{press=[ev.clientX,ev.clientY]},true);
t.addEventListener("pointerup",ev=>{
  if(!active.has("construction")||!u||!f||!press||!ev.isPrimary||Math.hypot(ev.clientX-press[0],ev.clientY-press[1])>6)return;
  const box=t.getBoundingClientRect(),x=ev.clientX-box.left,y=ev.clientY-box.top;
  let closest=-1,best=12;
  for(let index=u.construction.length-1;index>=0;index--){
    const distance=Math.hypot(D(index*3,f)-x,O(index*3,f)-y);
    if(distance<best){closest=index;best=distance}
  }
  permitDetail=closest<0?"":explainPermit(u.construction[closest]);
  P();
},true);
t.addEventListener("click",ev=>{
  if(!active.has("jobs")||!press||Math.hypot(ev.clientX-press[0],ev.clientY-press[1])>8)return;
  const box=t.getBoundingClientRect(),x=ev.clientX-box.left,y=ev.clientY-box.top;
  let closest=null,best=17;
  for(const point of addressHits){
    const distance=Math.hypot(x-point.x,y-point.y);
    if(distance<best){closest=point;best=distance}
  }
  if(!closest)return;
  addressSelection=closest.items;P();
  const section=j.querySelector('[data-layer="jobs"]');
  if(section)section.open=true;
},true);
const jobsLegend=()=>{
  const intro=`<p><b>${sampleAddresses.length} simulated addresses.</b> To plot your own, use Add address list.</p><p><b>Gold rim:</b> under $25k · $25k to under $75k · $75k+. Center color shows status. Numbered circles group nearby addresses.</p>`;
  const details=addressSelection.length?addressSelection.map(item=>`<p><b>Sample address ${item.id} · ${item.area}</b><br>${item.state} · ${samplePrice.format(item.value)} simulated value</p>`).join(""):"<p>Tap a pin or numbered group for sample values.</p>";
  return intro+details;
};
function P(){
  j.hidden=!active.size;
  document.body.classList.toggle("viewing",!!active.size);
  const open = new Set([...j.querySelectorAll(":scope > details[open]")].map(el=>el.dataset.layer));
  const next = Object.keys(layerNames).filter(l=>active.has(l)).map(l=>
    `<details class="stack-legend" data-layer="${l}" ${(open.has(l)||l==="construction")?"open":""}><summary>${layerNames[l]}</summary><div>${l==="jobs"?jobsLegend():layerLegend(l)}</div></details>`
  ).join("");
  if(next===cardText)return;
  const inner = new Set([...j.querySelectorAll(":scope > details details[open]")].map(el=>el.closest("[data-layer]").dataset.layer));
  j.innerHTML = cardText = next;
  for(const l of inner){const el=j.querySelector(`[data-layer="${l}"] details`);if(el)el.open=true;}
}
return{el:s,card:j,nearbyConstruction,get layers(){return new Set(active)},async setLayers(items){
  active=new Set(items);permitDetail="";permitLoadFailed=false;if(!active.has("jobs"))addressSelection=[];P();
  if([...active].some(l=>l!=="jobs")) {
    try {await te()} catch {d=null;permitLoadFailed=true;P();return;}
    P();
    if(active.has("traffic"))x();
  }
},setSky(e){k=e;if(active.has("outage"))P()},setClock(e){A=e},refresh(){if(active.has("traffic")){P();x()}},onUpdate(e){ee=e},draw:ne}}var P=e=>document.getElementById(e),F=new URLSearchParams(location.search),pe=()=>innerWidth<=640,I=0,me=0,L=!0,he=!0,[ge,_e]=l.edge.map(e=>m(e)),R={x0:ge.x,x1:_e.x,z0:_e.z,z1:ge.z,round:2.2},ve=_(R),z=P(`caption`),ye=P(`more`),be=e=>{z.classList.toggle(`folded`,!e),ye.setAttribute(`aria-expanded`,String(e)),L=!0};ye.onclick=()=>be(z.classList.contains(`folded`)),z.addEventListener(`keydown`,e=>{if(e.key===`Escape`&&!e.defaultPrevented&&!z.classList.contains(`folded`)&&(e.target===ye||e.target.closest?.(`#details`))){e.preventDefault();be(!1);ye.focus()}}),l.inset=()=>{let e=innerHeight,t=z.getBoundingClientRect();return pe()?{l:0,r:0,t:(t.bottom+6)/e,b:70/e}:{l:0,r:0,t:Math.min(.24,(t.bottom+12)/e),b:.06}};var B=P(`stage`);
/* Prevent mobile viewport scroll for gestures that begin on the map.
   Leave touchstart alone so a tap still selects an address pin. */
B.addEventListener("touchmove", event=>{
  if(event.cancelable)event.preventDefault();
},{passive:false});
var xe=await o();u(xe);var V=p(B,()=>{},l);V.controls.dispatchEvent({type:"start"});
V.renderer.domElement.addEventListener("webglcontextrestored",()=>{V.renderer.shadowMap.needsUpdate=true;L=true});
var H=fe(B,V.labels,V.camera,f,xe.roads),sfLayerSelect=document.getElementById("sf-layer");
const addressDemo=["addresses","jobs"].includes(F.get("demo"));
let sfCameraMode="tilted", sfWeatherKind="clear";
const sfWeatherFx=attachSfWeather(V.scene,V.camera,V.controls);
let sfPermittingActive=false, sfPermittingPriorAngle="tilted";
let sfAerialReturn=null, sfAerialUseCase;
const sfLayers=installSfLayers(sfLayerSelect, selected=>{
  const construction=selected.includes("construction");
  const permitting=z.dataset.useCase==="permitting", entering=permitting&&!sfPermittingActive, leaving=!permitting&&sfPermittingActive;
  if(entering)sfPermittingPriorAngle=sfCameraMode;
  const useCaseChanged=z.dataset.useCase!==sfAerialUseCase;
  sfAerialUseCase=z.dataset.useCase;
  if(useCaseChanged)sfAerialReturn=null;
  sfPermittingActive=permitting;
  sfPermitting.set(permitting);
  if(leaving)sfUtilities.close();
  const showPermits=construction||selected.includes("permits");
  workPermits.setFilterVisibility(construction);
  workPermits.set(showPermits);
  sfExcavation.set(selected.includes("excavation"));
  sfCameras.set(selected.includes("cameras"));
  sfConflicts.set(construction);
  sfAhead.setAvailable(construction);
  sfCurb.set(selected.includes("curb"));
  dockSfLayerCards(showPermits,workPermits.card,H.card);
  const aerialButton=P("sf-aerial-toggle");
  const wantingAerial=selected.includes("aerial"), hasAerial=aerialButton.getAttribute("aria-pressed")==="true";
  if(wantingAerial&&!hasAerial){
    aerialButton.click();
    if(useCaseChanged)sfAerialReturn=null;
    if(permitting&&fieldAddress.hasLocation())fieldAddress.refocus();
  }
  if(!wantingAerial&&hasAerial){sfAerial.exit();leaveSfAerial();}
  if(entering&&!wantingAerial){
    setSfCamera("top");
    if(fieldAddress.hasLocation())fieldAddress.refocus();
  }
  if(leaving&&!wantingAerial)setSfCamera(sfPermittingPriorAngle);
  const extra=selected.filter(k=>k==="traffic");
  H.setLayers(selected.length?extra:addressDemo?["jobs"]:[]).then(()=>{fieldAddress.updateDetail();L=true});
  L=true;
});
H.onUpdate(()=>{L=true});
var we=O(V.scene,V.lights,s.water??V.waterMat,[],V.camera,V.controls),Te=F.get(`view`)===`close`&&!!l.close,Ee=0;
let sfArrivalFreeZoom=null;
let sfCameraEnvelope = null, cancelOpening = null, sfUserMoved = false;
/* San Francisco opening camera and data-view framing. Elevation is measured
 * above the water, not off vertical; frame points are lat / lon / model height. */
const skylineFrame = [
  [37.829,-122.479,.45], [37.807,-122.474,.45],
  [37.809,-122.367,.55], [37.794,-122.378,.60],
  [37.7897,-122.3968,1.52], [37.789,-122.404,.60],
  [37.766,-122.426,.10], [37.773,-122.472,.18],
];
const sfOpeningAngle={az:-35.6,el:25.6};
const scenicWideFrame = [[37.8326,-122.4804,.68],[37.8105,-122.4775,.3],[37.7985,-122.3780,.6],[37.7520,-122.5080,.05],[37.7520,-122.3900,.05]];
const cityFrame = [
  [37.811,-122.502,.05], [37.810,-122.381,.15],
  [37.732,-122.510,.05], [37.728,-122.383,.05],
];
const corridorFrame = [
  [37.806,-122.491,.05], [37.802,-122.380,.10],
  [37.728,-122.495,.05], [37.720,-122.377,.05],
];

function fitSfPreset(view, close = false) {
  const phone = pe();
  const scenic = view === "none";
  const cityWide = view === "construction";
  const demoFrame=phone
    ? [[37.787,-122.458,.1],[37.784,-122.403,.1],[37.743,-122.454,.1],[37.744,-122.401,.1]]
    : [[37.787,-122.486,.1],[37.787,-122.392,.1],[37.742,-122.486,.1],[37.742,-122.392,.1]];
  const recipe = view === "addresses" ? {az:0,el:87,pad:.04,lift:0,frame:demoFrame} : close ? l.close : scenic
    ? {...sfOpeningAngle,pad:.052,lift:0,frame:scenicWideFrame}
    : view === "outage"
      ? { az: phone ? 40 : 24, el: 55, pad: .06, lift: 0, frame: cityFrame }
      : { az: 0, el: cityWide ? 87 : 86, pad: .065, lift: 0, frame: cityWide ? cityFrame : corridorFrame };
  sfArrivalFreeZoom=null;
  sfCameraEnvelope = null;
  Y.minPolarAngle = .035;
  Y.minZoom = l.zoom[0];
  const damping = Y.enableDamping;
  Y.enableDamping = false;
  Y.update(); // Consume any impulse before setting a new view.
  d(recipe, X, Y.target, l.inset?.());
  const split = !phone && sfSplitOpening(innerWidth,innerHeight);
  let phoneTravelEnvelope = null, phoneTravelZoom = null;
  if (scenic && !close && (phone||split)) {
    // Same camera orientation as desktop; crop around downtown on portrait screens.
    const w=innerWidth,h=innerHeight;
    Y.update(); // Apply the same tilt limit as desktop before anchoring the portrait crop.
    const crop = km => {
      X.zoom=(X.right-X.left)/km;
      X.updateProjectionMatrix();
      X.updateMatrixWorld();
      const anchor=m([37.7919,-122.3990]);
      anchor.y=.55;
      anchor.project(X);
      const shift=new r().setFromMatrixColumn(X.matrixWorld,0)
        .multiplyScalar((anchor.x+1-2*(split?split.x:.57))*(X.right-X.left)/(2*X.zoom));
      shift.addScaledVector(new r().setFromMatrixColumn(X.matrixWorld,1),
        (2*(split?split.y:.42)-(1-anchor.y))*(X.top-X.bottom)/(2*X.zoom));
      const forward=new r();
      X.getWorldDirection(forward);
      if(Math.abs(forward.y)>.001)shift.addScaledVector(forward,-shift.y/forward.y);
      Y.target.add(shift);
      X.position.add(shift);
    };
    if (phone) {
      // Keep the former overview available for manual zooming and panning.
      crop(8.05);
      Y.update();
      X.updateMatrixWorld();
      phoneTravelEnvelope={...He(),centerX:Y.target.x,centerZ:Y.target.z};
      phoneTravelZoom=X.zoom;
      crop(6.25);
    } else {
      crop(split.km);
    }
  }
  if (scenic && !close && !phone && !split) {
    // Keep downtown as the focal point while bringing the full Golden Gate Bridge inside the left edge.
    const w = innerWidth, h = innerHeight;
    const scale = Math.min(w / 1920, h / 912);
    X.zoom = (X.right - X.left) / w * 169 * scale;
    X.updateProjectionMatrix();
    X.updateMatrixWorld();
    const anchor = m([37.8235, -122.4228]);
    anchor.y = .308;
    anchor.project(X);
    const desiredX = w * .5 + (748 - 960) * scale;
    const desiredY = h * .5 + (216 - 456) * scale;
    const shift = new r().setFromMatrixColumn(X.matrixWorld, 0)
      .multiplyScalar(((anchor.x + 1) * w / 2 - desiredX) * (X.right - X.left) / (X.zoom * w));
    shift.addScaledVector(new r().setFromMatrixColumn(X.matrixWorld, 1),
      (desiredY - (1 - anchor.y) * h / 2) * (X.top - X.bottom) / (X.zoom * h));
    const forward = new r();
    X.getWorldDirection(forward);
    if (Math.abs(forward.y) > .001) shift.addScaledVector(forward, -shift.y / forward.y);
    Y.target.add(shift);
    X.position.add(shift);
  }
  X.updateProjectionMatrix();
  Y.update();
  Y.enableDamping = damping;
  if (scenic && !close) {
    // Preserve the exact hero fit without unbounding orbit/pan. Extend the
    // existing travel limits only as far as this fitted viewport needs.
    sfCameraEnvelope = phoneTravelEnvelope ?? { ...He(), centerX: Y.target.x, centerZ: Y.target.z };
  }
  Ee = phoneTravelZoom ?? X.zoom;
  document.body.dataset.cameraView = view === "none" ? "map" : view;
  L = true;
}

const cameraButtons=[...document.querySelectorAll("[data-sf-camera]")];
const sfCanTurn=()=>sfCameraMode==="tilted"&&!sfAerialPriorLimits&&Y.enableRotate;
const sfMove=installSfCameraMove(document.querySelector(".sf-camera-controls"),action=>{
  cancelOpening?.();sfUserMoved=true;sfAerialReturn=null;
  moveSfCamera(X,Y,action,sfCanTurn());L=true;
},()=>{L=true});
function sfVisibleKm(){return (X.right-X.left)/X.zoom} function sfCloseZoom(){Y.maxZoom=(X.right-X.left)/(sfCameraMode==="top"?(innerWidth<=640?.09:.12):(innerWidth<=640?.03:.04));}
function showCameraMode(mode){
  sfCameraMode=mode;
  Y.enableRotate=mode==="tilted";
  sfCloseZoom();
  document.body.dataset.sfCamera=mode;
  for(const button of cameraButtons)button.setAttribute("aria-pressed",String(button.dataset.sfCamera===mode));
}
let sfAerialPriorLimits = null;
function setSfCamera(mode, aerialMode = false){
  cancelOpening?.();
  if(mode===sfCameraMode && aerialMode===Boolean(sfAerialPriorLimits))return;
  if(aerialMode && !sfAerialPriorLimits){
    sfAerialPriorLimits = {minPolarAngle:Y.minPolarAngle, maxPolarAngle:Y.maxPolarAngle, enableRotate:Y.enableRotate};
    Object.assign(Y,{minPolarAngle:.0001,maxPolarAngle:.0001,enableRotate:false});
  }else if(!aerialMode && sfAerialPriorLimits){
    Object.assign(Y,sfAerialPriorLimits);
    sfAerialPriorLimits=null;
  }
  sfUserMoved=true;
  showCameraMode(mode);
  const delta=X.position.clone().sub(Y.target), dist=delta.length();
  const az=mode==="top"?0:(pe()?62:40)*Math.PI/180;
  const el=aerialMode ? Math.PI/2-.0001 : (mode==="top"?87:pe()?41:32)*Math.PI/180;
  const damping=Y.enableDamping;
  Y.enableDamping=false;Y.update();
  X.position.set(
    Y.target.x + dist*Math.sin(az)*Math.cos(el),
    Y.target.y + dist*Math.sin(el),
    Y.target.z + dist*Math.cos(az)*Math.cos(el)
  );
  X.lookAt(Y.target);
  X.zoom=Math.min(X.zoom,Y.maxZoom);X.updateProjectionMatrix();
  Y.update();Y.enableDamping=damping;
  sfCameraEnvelope={...He(),centerX:Y.target.x,centerZ:Y.target.z};
  L=true;
}
// Drags, pinches and wheel zooms show up as a different centre or zoom; a plain tap does not.
function rememberSfView(){
  cancelOpening?.();
  return {position:X.position.clone(),target:Y.target.clone(),zoom:X.zoom,minZoom:Y.minZoom,mode:sfCameraMode,
    envelope:sfCameraEnvelope,freeZoom:sfArrivalFreeZoom,moved:sfUserMoved,width:innerWidth,height:innerHeight};
}
function leaveSfAerial(){
  const back=sfAerialReturn;
  sfAerialReturn=null;
  const stayed=back&&Y.target.distanceTo(back.aerialTarget)<sfVisibleKm()*.005&&Math.abs(X.zoom/back.aerialZoom-1)<.005;
  setSfCamera("top");
  if(!stayed)return;
  // The untouched opening is fitted to the window, so fit it again if the window changed.
  if(!back.moved&&(back.width!==innerWidth||back.height!==innerHeight)){resetSfCamera();return;}
  const damping=Y.enableDamping;
  Y.enableDamping=false;Y.update();
  showCameraMode(back.mode);
  X.position.copy(back.position);Y.target.copy(back.target);X.lookAt(Y.target);
  Y.minZoom=back.minZoom;
  X.zoom=Math.min(back.zoom,Y.maxZoom);X.updateProjectionMatrix();
  Y.update();Y.enableDamping=damping;
  sfCameraEnvelope=back.envelope;sfArrivalFreeZoom=back.freeZoom;sfUserMoved=back.moved;
  L=true;
}
function resetSfCamera(){
  sfAerialReturn=null;
  sfLayers.clearLayer("aerial");
  if(sfAerialPriorLimits) setSfCamera("tilted");
  cancelOpening?.();
  sfUserMoved=false;
  showCameraMode("tilted");
  fitSfPreset("none");
}
for(const button of cameraButtons)button.onclick=()=>{sfAerialReturn=null;sfLayers.clearLayer("aerial");setSfCamera(button.dataset.sfCamera)};
const De=resetSfCamera;
P("home").onclick=resetSfCamera;
var U=/^(\d{1,2})(\d{2})$/.exec(F.get(`time`)??``),W=F.has(`cloud`)?Math.min(100,Math.max(0,Number(F.get(`cloud`))||0))/100:null,G=[`fog`,`cloud`,`rain`,`clear`].find(e=>e===F.get(`wx`))??null,K=!!U||W!==null||G!==null;H.setClock(()=>ke());var Oe=e=>Object.fromEntries(new Intl.DateTimeFormat(`en-US`,{timeZone:`America/Los_Angeles`,hourCycle:`h23`,year:`numeric`,month:`numeric`,day:`numeric`,hour:`numeric`,minute:`numeric`}).formatToParts(new Date(e)).map(e=>[e.type,+e.value||0]));function ke(){let e=Date.now();if(!U)return e;let t=Oe(e),n=Date.UTC(t.year,t.month-1,t.day,t.hour,t.minute)-Math.floor(e/6e4)*6e4;return Date.UTC(t.year,t.month-1,t.day,U[1]%24,U[2]%60)-n}var q=e=>new Date(e).toLocaleTimeString(`en-US`,{hour:`numeric`,minute:`2-digit`,timeZone:`America/Los_Angeles`}),Ae=e=>{let t=+e.slice(11,13),n=e.slice(14,16);return`${t%12||12}:${n} ${t<12?`AM`:`PM`}`},je=e=>e<.15?`clear sky`:e<.4?`light cloud`:e<.75?`partly cloudy`:`overcast`,J={kind:`loading`},Me=()=>J.kind===`ok`||J.kind===`stale`?J.w.cloud:null;function Ne(){let e=ke();we.set(e,W??Me()??.3);sfWeatherKind=sfWeatherLook(!K&&J.kind==="ok"?J.w.code:null,J.kind==="ok"?J.w.observed:void 0,G);{let e=J.kind===`ok`||J.kind===`stale`?J.w:null,t=e?.code??null,n=G?G===`rain`:t!==null&&(t>=51&&t<=67||t>=80&&t<=82||t>=95);H.setSky({windMph:e?e.windMph:null,windFrom:e?N(e.windFrom):null,rain:n}),H.refresh()}let t=we.alt,n=S(e,C,w),r=t>0?`Sun ${Math.round(t)}° above the horizon`:t>-6?`Twilight`:`Sun down`;n&&(r+=e<n.rise?` · sunrise ${q(n.rise)} PT`:e<n.set?` · sunset ${q(n.set)} PT`:``),P(`sunline`).textContent=r,Pe(e),L=!0}function Pe(e){let t=P(`mode`),n=P(`wxnote`),r=!K&&J.kind===`down`;if(t.className=K?`pill replay`:r?`pill late`:`pill live`,t.textContent=K?`Simulated`:r?`Live · time only`:`Live`,P(`livenote`).hidden=K,K){let t=W??Me();P(`summary`).textContent=`${q(e)} · ${G?{fog:`fog`,cloud:`low cloud`,rain:`rain`,clear:`clear sky`}[G]:t===null?`cloud not known`:je(t)} (simulated)`,P(`wxsrc`).textContent=`Simulated time and sky, not the live view. For live, remove the ? and everything after it from the address.`}else{let t=Me()!==null&&(J.kind===`ok`||J.kind===`stale`)?J.w:null;P(`summary`).textContent=t?`${q(e)} PT · ${Math.round(t.tempF)}°F, ${M(t.code).toLowerCase()}`:`${q(e)} PT · ${J.kind===`loading`?`weather loading…`:`weather unavailable`}`,P(`summary`).classList.toggle(`warn`,!t&&J.kind===`down`),P(`wxsrc`).textContent=t?`${Math.round(t.cloud*100)}% cloud · wind ${Math.round(t.windMph)} mph from the ${N(t.windFrom)} · observed ${Ae(t.observed)} PT (Open-Meteo)`:`Weather: Open-Meteo.`}let i=J.kind===`loading`?`Weather loading…`:J.kind===`down`?`Weather unavailable · retrying`:J.kind===`stale`?`Weather reading is old · retrying`:``,a=!K&&(J.kind===`down`||J.kind===`loading`);n.hidden=!i||a||K&&W!==null&&J.kind!==`down`,n.textContent=i}{let e=document.createElement(`p`);e.className=`fine`,e.textContent=`Map data © OpenStreetMap contributors (ODbL) · terrain: public terrain tiles`,P(`details`).appendChild(e)}j(e=>{J=e,Ne()}),setInterval(()=>{document.hidden||Ne()},6e4);var Y=V.controls,X=V.camera,Z=1.4,Q=new r,Fe=new r,[Ie,Le]=[m([37.715,-122.5]),m([37.825,-122.34])],Re={x0:Ie.x,x1:Le.x,z0:Le.z,z1:Ie.z},ze=!1;B.addEventListener(`pointerdown`,()=>{ze=!0}),addEventListener(`pointerup`,()=>{ze=!1});var Be=P(`gesture`),Vt=0,Ve=()=>{clearTimeout(Vt),Be.classList.add(`gone`);for(let e of[`pointerdown`,`wheel`])B.removeEventListener(e,Ve);removeEventListener(`keydown`,Ve)};for(let e of[`pointerdown`,`wheel`])B.addEventListener(e,Ve,{passive:!0});addEventListener(`keydown`,Ve,{passive:!0});Vt=setTimeout(Ve,4500);function He(){X.updateMatrixWorld(),X.getWorldDirection(Q);let e=1/0,t=-1/0,n=1/0,r=-1/0;for(let[i,a]of[[-1,-1],[1,-1],[1,1],[-1,1]]){Fe.set(i,a,-1).unproject(X);let o=(c-Fe.y)/Q.y,s=Fe.x+Q.x*o,l=Fe.z+Q.z*o;e=Math.min(e,s),t=Math.max(t,s),n=Math.min(n,l),r=Math.max(r,l)}return{x0:e,x1:t,z0:n,z1:r}}function Ue(){const fov = sfCameraEnvelope;
let e=Math.min(R.x0+Z,(fov?.x0??Infinity)-.25),t=Math.max(R.x1-Z,(fov?.x1??-Infinity)+.25),n=Math.min(R.z0+Z,(fov?.z0??Infinity)-.25),r=Math.max(R.z1-Z,(fov?.z1??-Infinity)+.25),i=He(),a=Math.max((i.x1-i.x0)/(t-e),(i.z1-i.z0)/(r-n)),o=X.right/X.top<.9;Y.minZoom=Math.max(l.zoom[0],X.zoom*a,Math.max(X.right,X.top)*2/(pe()?30:24),o?0:Math.min(Ee*.99,sfArrivalFreeZoom??Infinity)),a>1&&(X.zoom*=a*1.001,X.updateProjectionMatrix(),i=He());let s=Y.target,c=Math.max(0,Math.min(Re.x0,fov?.centerX??Infinity)-s.x)-Math.max(0,s.x-Math.max(Re.x1,fov?.centerX??-Infinity)),u=Math.max(0,Math.min(Re.z0,fov?.centerZ??Infinity)-s.z)-Math.max(0,s.z-Math.max(Re.z1,fov?.centerZ??-Infinity));if(Math.abs(c)+Math.abs(u)>1e-4){let e=ze?.25:.35;s.x+=c*e,s.z+=u*e,X.position.x+=c*e,X.position.z+=u*e,X.updateMatrixWorld(),i=He(),L=!0}let d=Math.max(0,e-i.x0)-Math.max(0,i.x1-t),f=Math.max(0,n-i.z0)-Math.max(0,i.z1-r);(d||f)&&(Y.target.x+=d,Y.target.z+=f,X.position.x+=d,X.position.z+=f,X.updateMatrixWorld())}V.renderer.shadowMap.autoUpdate=false;V.hooks.beforeDraw=()=>{Xe||Ue(),we.fit();if(sfShadowsStale){sfShadowsStale=!1;V.renderer.shadowMap.needsUpdate=!0}};var $=[],We=()=>[...V.labels.querySelectorAll(`.tag`)].map((e,t)=>({el:e,i:t,at:new r(+e.dataset.x,+e.dataset.y,+e.dataset.z),pri:+(e.dataset.pri??9),zoom:+(e.dataset.zoom??0),w:0,h:0})).sort((e,t)=>e.pri-t.pri||e.i-t.i),Ge=()=>{L=!0};document.fonts?.ready.then(Ge);var Ke=(e,t)=>e[0]<t[2]&&e[2]>t[0]&&e[1]<t[3]&&e[3]>t[1],qe=new r;const sfAerial=installAerial(B,(lat,lon)=>m([lat,lon],0),()=>{L=true},center=>{
  const back=sfPermittingActive?null:rememberSfView();
  setSfCamera("top",true);
  if(center)jumpToSfAerial(center);
  sfAerialReturn=back&&Object.assign(back,{aerialTarget:Y.target.clone(),aerialZoom:X.zoom});
},()=>{leaveSfAerial();sfLayers.clearLayer("aerial");});
function jumpToSfAerial(center){
  const damping=Y.enableDamping;Y.enableDamping=false;
  X.position.add(center.clone().sub(Y.target));Y.target.copy(center);
  X.zoom=Math.min(Y.maxZoom,(X.right-X.left)/(pe()?Math.min(.45,.90*innerWidth/innerHeight):.78));
  X.updateProjectionMatrix();Y.update();Y.enableDamping=damping;
  sfCameraEnvelope={...He(),centerX:Y.target.x,centerZ:Y.target.z};
}
const sfSceneDetails=installSfLayerAppearance(V.scene,()=>{L=true;V.renderer.shadowMap.needsUpdate=true;});
function Je(){sfMove.sync(sfCanTurn());sfCurb.draw();sfPermitting.draw();sfAhead.draw();sfExcavation.draw();sfAerial.draw(X,Y.target,sfCameraMode==="top");let e=innerWidth,t=innerHeight,n=[];$.length||($=We());for(let e of[z,P(`home`),...document.querySelectorAll(".lm-bar,#caption,.sf-camera-controls,.sf-move-control[open] .sf-move-panel,#sf-search-host,#sf-aerial-credit:not([hidden]),#sf-aerial-status:not(:empty),.sf-address-pin[aria-pressed=true]:not([hidden])"),...H.card.hidden?[]:[H.card],...workPermits.card.hidden?[]:[workPermits.card]]){let t=e.getBoundingClientRect();n.push([t.left-6,t.top-6,t.right+6,t.bottom+6])}let r=X.zoom*(pe()?1.25:1);const streetVisible=(X.right-X.left)/X.zoom<=sfStreetLabelWidth(sfCameraMode==="top",pe());document.body.dataset.zoom=X.zoom.toFixed(1);for(let e of $)e.el.style.display!==`none`&&(e.w=e.el.offsetWidth,e.h=e.el.offsetHeight);for(let i of $){if(!i.w){i.el.classList.add(`off`);continue}qe.copy(i.at).project(X);let a=(qe.x+1)/2*e,o=(1-qe.y)/2*t,s=[a-i.w/2-4,o-i.h/2-3,a+i.w/2+4,o+i.h/2+3],street=i.el.classList.contains("sf-street-tag"),c=(!street&&!streetVisible)&&r>=i.zoom&&ve.outside(i.at.x,i.at.z)<-1.4&&s[0]>6&&s[2]<e-6&&s[1]>6&&s[3]<t-6&&!n.some(e=>Ke(s,e));street&&(i.el.style.transform="translate(-50%,-50%) translate("+a+"px,"+o+"px)"),c&&n.push(s),i.el.classList.toggle(`off`,!c)}(sfNearbyNames??=streetNames(B,f,()=>{L=!0}))(X,Y.target,sfCameraMode==="top",n)}function Ye(e){if(I=requestAnimationFrame(Ye),he&&(he=!1,sfCloseZoom(),fitSfPreset("none",Te&&!H.layers.size),addressDemo?(showCameraMode("top"),fitSfPreset("addresses")):!Te&&Ze()),!Xe&&e-me<1e3/31)return;me=e;let t=L;L=!1,V.still(sfWeatherFx(sfWeatherKind,sfSceneDetails.weather()&&sfCameraMode==="tilted"&&!sfAerialPriorLimits,we.night)||t)&&(Je(),H.draw(),sfConflicts.draw(),workPermits.draw(),fieldAddress.draw(),sfCameras.draw(),sfMarkKeys.forEach(k=>k.draw()))}var Xe=!1;
function Ze(){
  if(matchMedia('(prefers-reduced-motion: reduce)').matches||F.has('view')||F.has('layer'))return;
  const target=Y.target, center=target.clone(), offset=X.position.clone().sub(target), radius=offset.length();
  const end={pol:Math.acos(offset.y/radius),az:Math.atan2(offset.x,offset.z),zoom:X.zoom};
  const deck= /[#&]tt=(-?\d*\.?\d+),(\d*\.?\d+)(?![\d.])/.exec(location.hash);
  const clamp=(x,lo,hi)=>Math.max(lo,Math.min(hi,x));
  const delta=deck?clamp(Math.atan2(Math.sin(+deck[1]-end.az),Math.cos(+deck[1]-end.az)),-.24,.24):-.10;
  const opening={pol:clamp(deck?clamp(+deck[2],end.pol-.14,end.pol+.08):end.pol-.11,Y.minPolarAngle,Y.maxPolarAngle),az:end.az+delta,zoom:end.zoom*.82};
  const stop=new AbortController();let frame=0;
  const cleanup=(complete)=>{
    stop.abort();cancelAnimationFrame(frame);cancelOpening=null;Xe=false;L=true;
    if(!complete){
      const visible=He(), prior=sfCameraEnvelope;
      sfCameraEnvelope={x0:Math.min(visible.x0,prior?.x0??Infinity),x1:Math.max(visible.x1,prior?.x1??-Infinity),z0:Math.min(visible.z0,prior?.z0??Infinity),z1:Math.max(visible.z1,prior?.z1??-Infinity),centerX:target.x,centerZ:target.z};
      sfArrivalFreeZoom=X.zoom;
      Y.minZoom=Math.min(Y.minZoom,X.zoom);
    }
  };
  cancelOpening=()=>cleanup(false);
  for(const key of ['pointerdown','wheel','keydown','resize'])addEventListener(key,cancelOpening,{capture:true,passive:true,signal:stop.signal});
  Xe=true;
  if(deck)history.replaceState(null,'',location.pathname+location.search);
  const paint=({pol,az,zoom})=>{
    target.copy(center);
    X.position.set(target.x+radius*Math.sin(pol)*Math.sin(az),target.y+radius*Math.cos(pol),target.z+radius*Math.sin(pol)*Math.cos(az));
    X.zoom=zoom;X.updateProjectionMatrix();X.lookAt(target);L=true;
  };
  paint(opening);
  let t0;
  const next=now=>{
    t0??=now;
    const t=Math.min(1,Math.max(0,(now-t0)/1050)), k=t*t*(3-2*t);
    paint(t===1?end:{pol:opening.pol+(end.pol-opening.pol)*k,az:opening.az+(end.az-opening.az)*k,zoom:opening.zoom+(end.zoom-opening.zoom)*k});
    if(t===1)cleanup(true);else frame=requestAnimationFrame(next);
  };
  frame=requestAnimationFrame(next);
}
var Qe=()=>{I||(I=requestAnimationFrame(Ye),Ne())},$e=()=>{cancelAnimationFrame(I),I=0};
function stepSfZoom(factor){
  cancelOpening?.();sfUserMoved=true;sfAerialReturn=null;
  X.zoom=Math.max(Y.minZoom,Math.min(Y.maxZoom,X.zoom*factor));
  X.updateProjectionMatrix();Y.update();L=true;
}
document.addEventListener('wheel',e=>{
  if(!(e.target instanceof Element)||!e.target.closest('.sf-address-pin'))return;
  if(e.cancelable)e.preventDefault();
  if(e.deltaY)stepSfZoom(Math.exp(Math.max(-.5,Math.min(.5,-e.deltaY*.0018))));
},{passive:false});
document.addEventListener('click',e=>{
  const button=e.target instanceof Element?e.target.closest('.lm-zoom button'):null;
  if(!button)return;
  e.stopImmediatePropagation();
  stepSfZoom(button.getAttribute('aria-label')==='Zoom in'?1.23:1/1.23);
},true);
const projectField = new r();
function fieldPoint(lat, lon, lift=0) {
  const point=m([lat,lon]);
  point.y=f([point.x,-point.z])+lift;
  return point;
}
// Invert the miniature's affine longitude/latitude projection at the ground.
const curbRef = [37.775,-122.42], curbOrigin = m(curbRef);
const curbEast = m([curbRef[0],curbRef[1]+.01]), curbNorth = m([curbRef[0]+.01,curbRef[1]]);
const curbNear = new r(), curbFar = new r();
function sfCurbView(maxKm=.78){
  if(sfCameraMode!=="top" || sfVisibleKm()>maxKm)return null;
  const positions=[];
  for(const sx of [-1,1])for(const sy of [-1,1]){
    const near=curbNear.set(sx,sy,-1).unproject(X), far=curbFar.set(sx,sy,1).unproject(X);
    const ratio=near.y/(near.y-far.y), x=near.x+(far.x-near.x)*ratio, z=near.z+(far.z-near.z)*ratio;
    positions.push([curbRef[1]+.01*(x-curbOrigin.x)/(curbEast.x-curbOrigin.x),curbRef[0]+.01*(z-curbOrigin.z)/(curbNorth.z-curbOrigin.z)]);
  }
  if(!positions.flat().every(Number.isFinite))return null;
  const xs=positions.map(([x])=>x), ys=positions.map(([,y])=>y);
  const extent=[Math.min(...xs),Math.min(...ys),Math.max(...xs),Math.max(...ys)];
  const bounds=extent.map((n,i)=>Number(((i<2?Math.floor(n*1000):Math.ceil(n*1000))/1000).toFixed(3)));
  const revision=[innerWidth,innerHeight,X.zoom,...X.matrixWorld.elements].join(',');
  return {bounds,revision};
}
const sfCurb=installCurbStaging(B,sfCurbView,(lon,lat)=>{
  projectField.copy(fieldPoint(lat,lon,.003)).project(X);
  return [(projectField.x+1)*innerWidth/2,(1-projectField.y)*innerHeight/2];
},()=>{L=true});
const workPermits=installWorkPermits(B,V.labels,H.card,(lat,lon)=>{
  projectField.copy(fieldPoint(lat,lon,Math.min(.012,sfVisibleKm()*.09))).project(X);
  return {x:(projectField.x+1)*innerWidth/2,y:(1-projectField.y)*innerHeight/2};
},()=>{L=true},()=>fieldAddress.updateDetail(),()=>((X.right-X.left)/X.zoom),()=>{sfConflicts.refreshFilter();sfAhead.refresh();});
const sfExcavation=installExcavation(B,B.querySelector(".viewfx")??V.labels,document.querySelector("#sf-layer-legend-anchor"),(lat,lon)=>{
  projectField.copy(fieldPoint(lat,lon,.004)).project(X);
  return {x:(projectField.x+1)*innerWidth/2,y:(1-projectField.y)*innerHeight/2};
},()=>{L=true},sfVisibleKm);
// Each goes in front of the last, so Tab reaches permits, then excavation, then curbs.
const sfMarkKeys=[sfCurb,sfExcavation,workPermits].map(layer=>installMarkKeys(B,layer.markKeys));
const sfConflicts=installConstructionConflicts(B,B.querySelector(".viewfx")??V.labels,workPermits.card,(lat,lon)=>{
  projectField.copy(fieldPoint(lat,lon)).project(X);
  return {x:(projectField.x+1)*innerWidth/2,y:(1-projectField.y)*innerHeight/2};
},()=>{L=true},workPermits.shiftPermits,()=>((X.right-X.left)/X.zoom),workPermits.matches);
const sfCameras=installTrafficCameras(B,document.querySelector("#sf-layer-legend-anchor"),(lat,lon)=>{
  projectField.copy(fieldPoint(lat,lon,.006)).project(X);
  return {x:(projectField.x+1)*innerWidth/2,y:(1-projectField.y)*innerHeight/2};
},()=>{L=true});
const sfAhead=installWorkAhead(B,B.querySelector(".viewfx")??V.labels,document.querySelector("#sf-date-slot"),(lat,lon)=>{
  projectField.copy(fieldPoint(lat,lon,.004)).project(X);
  return {x:(projectField.x+1)*innerWidth/2,y:(1-projectField.y)*innerHeight/2};
},()=>{L=true},(date,snapshot)=>{workPermits.setPreviewDay(date,snapshot);sfConflicts.setPreviewDay(date,snapshot);},workPermits.scope);
const fieldAddress=installAddressSearch(document.getElementById("sf-search-host"),(lat,lon)=>{
  projectField.copy(fieldPoint(lat,lon,Math.min(.11,sfVisibleKm()*.2))).project(X);
  return {x:(projectField.x+1)*innerWidth/2,y:(1-projectField.y)*innerHeight/2};
},points=>{
  cancelOpening?.();
  sfUserMoved=true;
  sfAerialReturn=null;
  const list=points.map(point=>fieldPoint(point[2],point[3]));
  const target=new r();
  for(const point of list)target.add(point);
  target.divideScalar(list.length);
  X.position.add(target.clone().sub(Y.target));
  Y.target.copy(target);
  X.updateMatrixWorld();
  let dx=0,dy=0;
  for(const point of list){
    projectField.copy(point).project(X);
    dx=Math.max(dx,Math.abs(projectField.x));
    dy=Math.max(dy,Math.abs(projectField.y));
  }
  const desired=points.length===1?(X.right-X.left)/(pe()?(sfCameraMode==="top"?.53:.34):.72):X.zoom*Math.min(.69/dx,.49/dy);
  X.zoom=Math.max(Y.minZoom,Math.min(Y.maxZoom,desired));
  X.updateProjectionMatrix();Y.update();L=true;
},()=>{L=true},workPermits.nearby,workPermits.load,workPermits.shiftPermits);
const sfPermitting=installPermitting(B,document.getElementById("sf-search-host"),()=>{
  const v=sfCurbView(.85);
  if(v)v.revision+=document.body.classList.contains("sf-aerial-active");
  return v;
},(lon,lat)=>{
  const aerial=document.body.classList.contains("sf-aerial-active");
  projectField.copy(aerial?m([lat,lon],0):fieldPoint(lat,lon,.003)).project(X);
  return [(projectField.x+1)*innerWidth/2,(1-projectField.y)*innerHeight/2];
},(lat,lon)=>{
  if(sfCameraMode!=="top")setSfCamera("top");
  fieldAddress.locateCoordinates(lat,lon);
},()=>{L=true});
const sfUtilities=installUtilityPermits(document.querySelector(".sf-parcel-card"),(lat,lon)=>{
  if(sfCameraMode!=="top")setSfCamera("top");
  fieldAddress.locateCoordinates(lat,lon);
},()=>{
  const checkbox=document.querySelector('.sf-layer-choices input[value="permits"]');
  if(checkbox&&!checkbox.checked)checkbox.click();
});
for(const [name,lat,lon] of [
  ["Market St",37.77884,-122.41663],["Larkin St",37.78001,-122.41659],
  ["Hyde St",37.78002,-122.41514],["Grove St",37.77824,-122.41775],
  ["McAllister St",37.78025,-122.41823],["Polk St",37.77918,-122.41811]
]){
  const at=fieldPoint(lat,lon,.015),tag=document.createElement("div");
  tag.className="tag sf-street-tag off";tag.textContent=name;
  Object.assign(tag.dataset,{x:at.x,y:at.y,z:at.z,pri:"0"});
  V.labels.append(tag);
}
document.addEventListener(`visibilitychange`,()=>document.hidden?$e():Qe()),Y.addEventListener("start",()=>{sfUserMoved=true;cancelOpening?.()});
addEventListener("resize",()=>{if(!he&&!sfUserMoved)resetSfCamera();else {sfCloseZoom(); if(X.zoom>Y.maxZoom){X.zoom=Y.maxZoom;X.updateProjectionMatrix();}}Ge()}),document.hidden||Qe();
if((document.documentElement.dataset.sfUseCase||F.get("use"))==="permitting"&&!addressDemo){he=!1;sfCloseZoom();fitSfPreset("none")}
installSfUseCase(sfLayers,F.get("layer")??"");
if((F.get("layer")??"").split(",").includes("ahead"))sfAhead.open();
