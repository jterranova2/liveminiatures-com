(function(){let e=document.createElement(`link`).relList;if(e&&e.supports&&e.supports(`modulepreload`))return;for(let e of document.querySelectorAll(`link[rel="modulepreload"]`))n(e);new MutationObserver(e=>{for(let t of e)if(t.type===`childList`)for(let e of t.addedNodes)e.tagName===`LINK`&&e.rel===`modulepreload`&&n(e)}).observe(document,{childList:!0,subtree:!0});function t(e){let t={};return e.integrity&&(t.integrity=e.integrity),e.referrerPolicy&&(t.referrerPolicy=e.referrerPolicy),t.credentials=e.crossOrigin===`use-credentials`?`include`:e.crossOrigin===`anonymous`?`omit`:`same-origin`,t}function n(e){if(e.ep)return;e.ep=!0;let n=t(e);fetch(e.href,n)}})();var e=0xfff4d8,t=0xffc24a,n=0xff4a3a,r=5832602,i=0xffa63d,a=0xdfe9ff;function o(i){let o=[],s=i.widthM/2,c=(e,t)=>{let n=Math.hypot(t.x-e.x,t.y-e.y),r=(t.x-e.x)/n,i=(t.y-e.y)/n;return{L:n,at:(t,n)=>({x:e.x+r*t+i*n,y:e.y+i*t-r*n})}},[l,u]=i.ends,d=c(l,u),f=(e,t,n,r,i=2.4,a)=>o.push({...t,h:i,color:n,kind:e,end:r,seq:a});if(i.edge===`HIGH`)for(let n=0;n<=d.L;n+=60)for(let r of[-s-2,s+2])f(`edge`,d.at(n,r),n<610||n>d.L-610?t:e);for(let[t,i]of[[l,u],[u,l]]){let o=c(t,i),l=t.displacedM;for(let e=-s;e<=s+.1;e+=s/4)f(`threshold`,o.at(l-3,e),r,t.id),f(`end`,o.at(-2,e),n,t.id);if(t.cl)for(let n=l+30;n<o.L/2;n+=30)f(`center`,o.at(n,0),e,t.id);if(t.tdz)for(let n=30;n<=900;n+=60)for(let r of[-13,-11,11,13])f(`touchdown`,o.at(l+n,r),e,t.id);if(t.reil)for(let n of[-s-12,s+12])f(`reil`,o.at(l,n),e,t.id,3);if(t.papi){let r=t.papi.endsWith(`L`)?-1:1;for(let i=0;i<4;i++)f(`papi`,o.at(l+320,r*(s+16+i*9)),i<2?n:e,t.id,3)}if(t.als===`ALSF2`){for(let n=30;n<=732;n+=30)for(let r of[-4,-2,0,2,4])f(`approach`,o.at(l-n,r),e,t.id);for(let e=30;e<=270;e+=30)for(let r of[-13,-11,11,13])f(`side`,o.at(l-e,r),n,t.id);for(let n=-15;n<=15;n+=3)f(`approach`,o.at(l-305,n),e,t.id);for(let e=305;e<=732;e+=30.5)f(`flash`,o.at(l-e,0),a,t.id,3,1-(e-305)/427)}else if(t.als===`MALSR`){for(let n=61;n<=427;n+=61)for(let r of[-4,-2,0,2,4])f(`approach`,o.at(l-n,r),e,t.id);for(let n=-10;n<=10;n+=2.5)f(`approach`,o.at(l-305,n),e,t.id);for(let n=488;n<=732;n+=61)f(`approach`,o.at(l-n,0),e,t.id),f(`flash`,o.at(l-n,0),a,t.id,3,1-(n-488)/244)}}return o}function s(e,t,n=t/2){let r=[],i=n;for(let n=2;n<e.length;n+=2){let a=e[n]-e[n-2],o=e[n+1]-e[n-1],s=Math.hypot(a,o);if(s){for(;i<=s;i+=t)r.push({x:e[n-2]+a*i/s,y:e[n-1]+o*i/s,ux:a/s,uy:o/s});i-=s}}return r}var c=e=>[...e,e[0],e[1]];function l(e,t,n){let r=!1;for(let i of n)for(let n=0,a=i.length-2;n<i.length;a=n,n+=2)i[n+1]>t!=i[a+1]>t&&e<(i[a]-i[n])*(t-i[n+1])/(i[a+1]-i[n+1])+i[n]&&(r=!r);return r}function u(e){let t=[1/0,1/0,-1/0,-1/0];for(let n=0;n<e.length;n+=2)t[0]=Math.min(t[0],e[n]),t[2]=Math.max(t[2],e[n]),t[1]=Math.min(t[1],e[n+1]),t[3]=Math.max(t[3],e[n+1]);return t}function d(e){let t=e.map(e=>({p:e,b:u(e[0])}));return(e,n)=>t.some(({p:t,b:r})=>e>=r[0]&&e<=r[2]&&n>=r[1]&&n<=r[3]&&l(e,n,t))}function f(e){let t=new Map,n=(e,t)=>(e+5e4)*1e5+t+5e4;return{add(r,i){let a=n(Math.floor(r/e),Math.floor(i/e)),o=t.get(a);o?o.push(r,i):t.set(a,[r,i])},near(r,i,a){let o=Math.floor(r/e),s=Math.floor(i/e);for(let e=-1;e<=1;e++)for(let c=-1;c<=1;c++){let l=t.get(n(o+e,s+c));if(l){for(let e=0;e<l.length;e+=2)if((l[e]-r)**2+(l[e+1]-i)**2<a*a)return!0}}return!1}}}function p(e,t){let n=f(t);return e.filter(e=>!n.near(e.x,e.y,t)&&(n.add(e.x,e.y),!0))}function m(e,t,n){let[r,i]=e.ends,a=Math.hypot(i.x-r.x,i.y-r.y),o=(i.x-r.x)/a,s=(i.y-r.y)/a;return{L:a,t:(t-r.x)*o+(n-r.y)*s,s:(t-r.x)*s-(n-r.y)*o}}var h=(e,t,n,r)=>e.runways.some(e=>{let i=m(e,t,n);return Math.abs(i.s)<e.widthM/2+r&&i.t>-20&&i.t<i.L+20});function g(e){let t=f(14),n=d(e.apron),r=[];for(let n of e.taxi)for(let e of s(n,7,0))t.add(e.x,e.y);for(let i of e.taxi)for(let a of s(i,42))for(let i of[-13.5,13.5]){let o=a.x+a.uy*i,s=a.y-a.ux*i;t.near(o,s,11.5)||h(e,o,s,4)||n(o,s)||r.push({...a,x:o,y:s})}return{edge:p(r,20),center:p(e.taxi.flatMap(e=>s(e,30)),15).filter(t=>!h(e,t.x,t.y,2)&&!n(t.x,t.y))}}function _(e){let t=[];for(let n of e.runways)for(let r of e.taxi){let e=null;for(let i of s(r,6,0)){let r=m(n,i.x,i.y),a=Math.abs(r.s);e!==null&&(e-78)*(a-78)<0&&r.t>-10&&r.t<r.L+10&&t.push(i),e=a}}return p(t,30).filter(t=>!h(e,t.x,t.y,16)).flatMap(e=>[-15,15].map(t=>({...e,x:e.x+e.uy*t,y:e.y-e.ux*t})))}function v(e){let t=[];for(let[n,r]of[[`major`,64],[`mid`,52],[`minor`,50]])for(let i of e.roads[n])s(i.p,r).forEach((e,r)=>{let a=(r%2?1:-1)*(i.w/2+1);t.push({...e,x:e.x+e.uy*a,y:e.y-e.ux*a,kind:n})});return p(t,24)}var y=e=>{let t=0,n=0;for(let r=0;r<e.length;r+=2)t+=e[r],n+=e[r+1];return{x:t/(e.length/2),y:n/(e.length/2)}},b=e=>p([...e.gates.map(({x:e,y:t})=>({x:e,y:t})),...e.buildings.filter(e=>e.k===`hangar`).map(e=>({x:e.p[0][0],y:e.p[0][1]}))],78),x=e=>p(e.stands.map(y),22);function S(e){let t=[];for(let n of e.lots){let[e,r,i,a]=u(n[0]);for(let o=Math.ceil(e/46)*46;o<i;o+=46)for(let e=Math.ceil(r/46)*46;e<a;e+=46)l(o,e,n)&&t.push({x:o,y:e})}return t}var C=(e,t,n)=>{let r=Math.max(0,Math.min(1,(n-e)/(t-e)));return r*r*(3-2*r)},w=e=>1-C(-7,3,e),T=420,E=[[350,-4300,3700,1300],[7e3,-3700,9200,-1700],[-2100,-6540,-830,-5420]],D=e=>-6120-(e+2100)*.455,O=e=>2050+(e+4300)*.475,k=(e,t,n=0)=>E.some(([r,i,a,o],s)=>e>r-n&&e<(s?a:Math.min(a,O(t)))+n&&t>(s===2?Math.max(i,D(e)):i)-n&&t<o+n),A=(e,t)=>k(e,t)?e>5e3?1:e<0?2:0:-1,j=(e,t)=>k(e,t)&&(e>5e3||e<0||e>350+(t+1e3)*.45),M=[-.6,-.5,.82],N=(e,t)=>(e%t+t)%t,P=e=>Math.floor(e/3)*252+N(e,3)*76,ee=e=>Math.floor(e/2)*94+N(e,2)*36,F=e=>Math.round((e-65)/94)*94+65;function te(e){let t=[],n=d(e.water),r=d(e.buildings.map(e=>e.p));return E.forEach(([e,i,a,o],s)=>{let c=Math.cos(M[s]),l=Math.sin(M[s]),u=(e+a)/2,d=(i+o)/2,f=Math.hypot(a-e,o-i)/2;for(let i=-f,o=0;i<f;i+=152,o++)for(let s=-f+o%2*80;s<f;s+=160){let o=u+i*c-s*l,f=d+i*l+s*c;o>e&&o<a&&j(o,f)&&Math.hypot(o-8413,f+3206)>80&&!n(o,f)&&!r(o,f)&&t.push({x:o,y:f})}}),t}function ne(e){let[t,n,r,i]=e.meta.box,a=[];for(let[o]of e.water)if(!(Math.abs(re(o))<4e5))for(let e=0;e<o.length;e+=2){let s=(e+2)%o.length,c=o[s]-o[e],l=o[s+1]-o[e+1],u=Math.hypot(c,l),d=(e,a)=>Math.min(Math.abs(e-t),Math.abs(e-r),Math.abs(a-n),Math.abs(a-i))<3;u<T||d(o[e],o[e+1])&&d(o[s],o[s+1])||!k(o[e],o[e+1])||!k(o[s],o[s+1])||a.push({x:o[e],y:o[e+1],ux:c/u,uy:l/u,len:u})}return a}var re=e=>{let t=0;for(let n=0,r=e.length-2;n<e.length;r=n,n+=2)t+=e[r]*e[n+1]-e[n]*e[r+1];return t/2},ie=[[1363,-3517,118,260,3],[1813,-3463,29,255,3],[2025,-3063,27,300,4],[2438,-2277,28,366,4],[1960,-1563,310,319,4],[1633,-1299,309,366,4],[1185,-696,308,261,3],[1458,-923,308,332,4],[1753,-1156,309,300,4],[7506,-2418,299,336,4],[-1601,-5501,222,354,4]];function ae(e){let t=ne(e);return ie.flatMap(([e,n,r,i,a],o)=>{let s=t=>(e-t.x)*t.ux+(n-t.y)*t.uy,c=t=>Math.abs((n-t.y)*t.ux-(e-t.x)*t.uy),l=t.filter(e=>s(e)>0&&s(e)<e.len&&c(e)<90).sort((e,t)=>c(e)-c(t))[0];if(!l)return[];let u=Math.sin(r*Math.PI/180)*l.ux+Math.cos(r*Math.PI/180)*l.uy>0?1:-1,d=Math.max(56,Math.min(64,i*.56/(a-1)));return Array.from({length:a},(e,t)=>s(l)+u*(i*.055+(t-(a-1)/2)*d)).filter(e=>e>76&&e<l.len-76).map(e=>({x:l.x+l.ux*e-l.uy*26,y:l.y+l.uy*e+l.ux*26,ux:l.ux,uy:l.uy,berth:o}))})}var oe={LEFT:0,MIDDLE:1,RIGHT:2,ROTATE:0,DOLLY:1,PAN:2},se={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},ce=1e3,le=1001,ue=1002,de=1003,fe=1004,pe=1005,me=1006,he=1007,ge=1008,_e=1009,ve=1010,ye=1011,be=1012,xe=1013,Se=1014,Ce=1015,we=1016,Te=1017,Ee=1018,De=1020,Oe=35902,ke=35899,Ae=1021,I=1022,je=1023,Me=1026,Ne=1027,L=1028,Pe=1029,Fe=1030,Ie=1031,Le=1033,R=33776,z=33777,Re=33778,ze=33779,Be=35840,Ve=35841,He=35842,Ue=35843,We=36196,Ge=37492,Ke=37496,qe=37488,Je=37489,Ye=37490,Xe=37491,Ze=37808,Qe=37809,$e=37810,et=37811,tt=37812,nt=37813,rt=37814,it=37815,at=37816,ot=37817,st=37818,ct=37819,lt=37820,ut=37821,dt=36492,ft=36494,pt=36495,mt=36283,ht=36284,gt=36285,_t=36286,vt=2300,yt=2301,bt=2302,xt=2303,St=2400,Ct=2401,wt=2402,Tt=3200,Et=`srgb`,Dt=`srgb-linear`,Ot=`linear`,kt=`srgb`,At=7680,jt=35044,Mt=35048,Nt=2e3;function Pt(e){for(let t=e.length-1;t>=0;--t)if(e[t]>=65535)return!0;return!1}function Ft(e){return ArrayBuffer.isView(e)&&!(e instanceof DataView)}function It(e){return document.createElementNS(`http://www.w3.org/1999/xhtml`,e)}function Lt(){let e=It(`canvas`);return e.style.display=`block`,e}var Rt={};function zt(...e){let t=`THREE.`+e.shift();console.log(t,...e)}function Bt(e){let t=e[0];if(typeof t==`string`&&t.startsWith(`TSL:`)){let t=e[1];t&&t.isStackTrace?e[0]+=` `+t.getLocation():e[1]=`Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.`}return e}function B(...e){e=Bt(e);let t=`THREE.`+e.shift();{let n=e[0];n&&n.isStackTrace?console.warn(n.getError(t)):console.warn(t,...e)}}function V(...e){e=Bt(e);let t=`THREE.`+e.shift();{let n=e[0];n&&n.isStackTrace?console.error(n.getError(t)):console.error(t,...e)}}function Vt(...e){let t=e.join(` `);t in Rt||(Rt[t]=!0,B(...e))}function Ht(e,t,n){return new Promise(function(r,i){function a(){switch(e.clientWaitSync(t,e.SYNC_FLUSH_COMMANDS_BIT,0)){case e.WAIT_FAILED:i();break;case e.TIMEOUT_EXPIRED:setTimeout(a,n);break;default:r()}}setTimeout(a,n)})}var Ut={0:0,2:6,4:4,3:5,1:1,6:2,7:7,5:3},Wt=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n!==void 0&&n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let r=n[e];if(r!==void 0){let e=r.indexOf(t);e!==-1&&r.splice(e,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let t=n.slice(0);for(let n=0,r=t.length;n<r;n++)t[n].call(this,e);e.target=null}}},Gt=`00.01.02.03.04.05.06.07.08.09.0a.0b.0c.0d.0e.0f.10.11.12.13.14.15.16.17.18.19.1a.1b.1c.1d.1e.1f.20.21.22.23.24.25.26.27.28.29.2a.2b.2c.2d.2e.2f.30.31.32.33.34.35.36.37.38.39.3a.3b.3c.3d.3e.3f.40.41.42.43.44.45.46.47.48.49.4a.4b.4c.4d.4e.4f.50.51.52.53.54.55.56.57.58.59.5a.5b.5c.5d.5e.5f.60.61.62.63.64.65.66.67.68.69.6a.6b.6c.6d.6e.6f.70.71.72.73.74.75.76.77.78.79.7a.7b.7c.7d.7e.7f.80.81.82.83.84.85.86.87.88.89.8a.8b.8c.8d.8e.8f.90.91.92.93.94.95.96.97.98.99.9a.9b.9c.9d.9e.9f.a0.a1.a2.a3.a4.a5.a6.a7.a8.a9.aa.ab.ac.ad.ae.af.b0.b1.b2.b3.b4.b5.b6.b7.b8.b9.ba.bb.bc.bd.be.bf.c0.c1.c2.c3.c4.c5.c6.c7.c8.c9.ca.cb.cc.cd.ce.cf.d0.d1.d2.d3.d4.d5.d6.d7.d8.d9.da.db.dc.dd.de.df.e0.e1.e2.e3.e4.e5.e6.e7.e8.e9.ea.eb.ec.ed.ee.ef.f0.f1.f2.f3.f4.f5.f6.f7.f8.f9.fa.fb.fc.fd.fe.ff`.split(`.`),Kt=1234567,qt=Math.PI/180,Jt=180/Math.PI;function Yt(){let e=Math.random()*0xffffffff|0,t=Math.random()*0xffffffff|0,n=Math.random()*0xffffffff|0,r=Math.random()*0xffffffff|0;return(Gt[e&255]+Gt[e>>8&255]+Gt[e>>16&255]+Gt[e>>24&255]+`-`+Gt[t&255]+Gt[t>>8&255]+`-`+Gt[t>>16&15|64]+Gt[t>>24&255]+`-`+Gt[n&63|128]+Gt[n>>8&255]+`-`+Gt[n>>16&255]+Gt[n>>24&255]+Gt[r&255]+Gt[r>>8&255]+Gt[r>>16&255]+Gt[r>>24&255]).toLowerCase()}function H(e,t,n){return Math.max(t,Math.min(n,e))}function Xt(e,t){return(e%t+t)%t}function Zt(e,t,n,r,i){return r+(e-t)*(i-r)/(n-t)}function Qt(e,t,n){return e===t?0:(n-e)/(t-e)}function $t(e,t,n){return(1-n)*e+n*t}function en(e,t,n,r){return $t(e,t,1-Math.exp(-n*r))}function tn(e,t=1){return t-Math.abs(Xt(e,t*2)-t)}function nn(e,t,n){return e<=t?0:e>=n?1:(e=(e-t)/(n-t),e*e*(3-2*e))}function rn(e,t,n){return e<=t?0:e>=n?1:(e=(e-t)/(n-t),e*e*e*(e*(e*6-15)+10))}function an(e,t){return e+Math.floor(Math.random()*(t-e+1))}function on(e,t){return e+Math.random()*(t-e)}function sn(e){return e*(.5-Math.random())}function cn(e){e!==void 0&&(Kt=e);let t=Kt+=0x6d2b79f5;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function ln(e){return e*qt}function un(e){return e*Jt}function dn(e){return e>0&&Number.isInteger(e)&&2**Math.round(Math.log2(e))===e}function fn(e){return 2**Math.ceil(Math.log(e)/Math.LN2)}function pn(e){return 2**Math.floor(Math.log(e)/Math.LN2)}function mn(e,t,n,r,i){let a=Math.cos,o=Math.sin,s=a(n/2),c=o(n/2),l=a((t+r)/2),u=o((t+r)/2),d=a((t-r)/2),f=o((t-r)/2),p=a((r-t)/2),m=o((r-t)/2);switch(i){case`XYX`:e.set(s*u,c*d,c*f,s*l);break;case`YZY`:e.set(c*f,s*u,c*d,s*l);break;case`ZXZ`:e.set(c*d,c*f,s*u,s*l);break;case`XZX`:e.set(s*u,c*m,c*p,s*l);break;case`YXY`:e.set(c*p,s*u,c*m,s*l);break;case`ZYZ`:e.set(c*m,c*p,s*u,s*l);break;default:B(`MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: `+i)}}function hn(e){switch(e.constructor){case Uint32Array:return 0xffffffff;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 0x7fffffff;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function gn(e,t){if(t.constructor===Float32Array)return e;let n=hn(t);if(n===void 0)throw Error(`THREE.MathUtils: Invalid component type.`);return Math.max(e/n,-1)}function _n(e,t){if(t.constructor===Float32Array)return e;let n=hn(t);if(n===void 0)throw Error(`THREE.MathUtils: Invalid component type.`);return Math.round(e*n)}var vn={DEG2RAD:qt,RAD2DEG:Jt,generateUUID:Yt,clamp:H,euclideanModulo:Xt,mapLinear:Zt,inverseLerp:Qt,lerp:$t,damp:en,pingpong:tn,smoothstep:nn,smootherstep:rn,randInt:an,randFloat:on,randFloatSpread:sn,seededRandom:cn,degToRad:ln,radToDeg:un,isPowerOfTwo:dn,ceilPowerOfTwo:fn,floorPowerOfTwo:pn,setQuaternionFromProperEuler:mn,normalize:_n,denormalize:gn},U=class{static{this.prototype.isVector2=!0}constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw Error(`THREE.Vector2: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw Error(`THREE.Vector2: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6],this.y=r[1]*t+r[4]*n+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=H(this.x,e.x,t.x),this.y=H(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=H(this.x,e,t),this.y=H(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(H(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(H(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),r=Math.sin(t),i=this.x-e.x,a=this.y-e.y;return this.x=i*n-a*r+e.x,this.y=i*r+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},yn=class{constructor(e=0,t=0,n=0,r=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=r}static slerpFlat(e,t,n,r,i,a,o){let s=n[r+0],c=n[r+1],l=n[r+2],u=n[r+3],d=i[a+0],f=i[a+1],p=i[a+2],m=i[a+3];if(u!==m||s!==d||c!==f||l!==p){let e=s*d+c*f+l*p+u*m;e<0&&(d=-d,f=-f,p=-p,m=-m,e=-e);let t=1-o;if(e<.9995){let n=Math.acos(e),r=Math.sin(n);t=Math.sin(t*n)/r,o=Math.sin(o*n)/r,s=s*t+d*o,c=c*t+f*o,l=l*t+p*o,u=u*t+m*o}else{s=s*t+d*o,c=c*t+f*o,l=l*t+p*o,u=u*t+m*o;let e=1/Math.sqrt(s*s+c*c+l*l+u*u);s*=e,c*=e,l*=e,u*=e}}e[t]=s,e[t+1]=c,e[t+2]=l,e[t+3]=u}static multiplyQuaternionsFlat(e,t,n,r,i,a){let o=n[r],s=n[r+1],c=n[r+2],l=n[r+3],u=i[a],d=i[a+1],f=i[a+2],p=i[a+3];return e[t]=o*p+l*u+s*f-c*d,e[t+1]=s*p+l*d+c*u-o*f,e[t+2]=c*p+l*f+o*d-s*u,e[t+3]=l*p-o*u-s*d-c*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,r){return this._x=e,this._y=t,this._z=n,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,r=e._y,i=e._z,a=e._order,o=Math.cos,s=Math.sin,c=o(n/2),l=o(r/2),u=o(i/2),d=s(n/2),f=s(r/2),p=s(i/2);switch(a){case`XYZ`:this._x=d*l*u+c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u-d*f*p;break;case`YXZ`:this._x=d*l*u+c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u+d*f*p;break;case`ZXY`:this._x=d*l*u-c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u-d*f*p;break;case`ZYX`:this._x=d*l*u-c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u+d*f*p;break;case`YZX`:this._x=d*l*u+c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u-d*f*p;break;case`XZY`:this._x=d*l*u-c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u+d*f*p;break;default:B(`Quaternion: .setFromEuler() encountered an unknown order: `+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,r=Math.sin(n);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],r=t[4],i=t[8],a=t[1],o=t[5],s=t[9],c=t[2],l=t[6],u=t[10],d=n+o+u;if(d>0){let e=.5/Math.sqrt(d+1);this._w=.25/e,this._x=(l-s)*e,this._y=(i-c)*e,this._z=(a-r)*e}else if(n>o&&n>u){let e=2*Math.sqrt(1+n-o-u);this._w=(l-s)/e,this._x=.25*e,this._y=(r+a)/e,this._z=(i+c)/e}else if(o>u){let e=2*Math.sqrt(1+o-n-u);this._w=(i-c)/e,this._x=(r+a)/e,this._y=.25*e,this._z=(s+l)/e}else{let e=2*Math.sqrt(1+u-n-o);this._w=(a-r)/e,this._x=(i+c)/e,this._y=(s+l)/e,this._z=.25*e}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(H(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let r=Math.min(1,t/n);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x*=e,this._y*=e,this._z*=e,this._w*=e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,r=e._y,i=e._z,a=e._w,o=t._x,s=t._y,c=t._z,l=t._w;return this._x=n*l+a*o+r*c-i*s,this._y=r*l+a*s+i*o-n*c,this._z=i*l+a*c+n*s-r*o,this._w=a*l-n*o-r*s-i*c,this._onChangeCallback(),this}slerp(e,t){let n=e._x,r=e._y,i=e._z,a=e._w,o=this.dot(e);o<0&&(n=-n,r=-r,i=-i,a=-a,o=-o);let s=1-t;if(o<.9995){let e=Math.acos(o),c=Math.sin(e);s=Math.sin(s*e)/c,t=Math.sin(t*e)/c,this._x=this._x*s+n*t,this._y=this._y*s+r*t,this._z=this._z*s+i*t,this._w=this._w*s+a*t,this._onChangeCallback()}else this._x=this._x*s+n*t,this._y=this._y*s+r*t,this._z=this._z*s+i*t,this._w=this._w*s+a*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),r=Math.sqrt(1-n),i=Math.sqrt(n);return this.set(r*Math.sin(e),r*Math.cos(e),i*Math.sin(t),i*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},W=class{static{this.prototype.isVector3=!0}constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw Error(`THREE.Vector3: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw Error(`THREE.Vector3: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(xn.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(xn.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,r=this.z,i=e.elements;return this.x=i[0]*t+i[3]*n+i[6]*r,this.y=i[1]*t+i[4]*n+i[7]*r,this.z=i[2]*t+i[5]*n+i[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,i=e.elements,a=1/(i[3]*t+i[7]*n+i[11]*r+i[15]);return this.x=(i[0]*t+i[4]*n+i[8]*r+i[12])*a,this.y=(i[1]*t+i[5]*n+i[9]*r+i[13])*a,this.z=(i[2]*t+i[6]*n+i[10]*r+i[14])*a,this}applyQuaternion(e){let t=this.x,n=this.y,r=this.z,i=e.x,a=e.y,o=e.z,s=e.w,c=2*(a*r-o*n),l=2*(o*t-i*r),u=2*(i*n-a*t);return this.x=t+s*c+a*u-o*l,this.y=n+s*l+o*c-i*u,this.z=r+s*u+i*l-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,r=this.z,i=e.elements;return this.x=i[0]*t+i[4]*n+i[8]*r,this.y=i[1]*t+i[5]*n+i[9]*r,this.z=i[2]*t+i[6]*n+i[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=H(this.x,e.x,t.x),this.y=H(this.y,e.y,t.y),this.z=H(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=H(this.x,e,t),this.y=H(this.y,e,t),this.z=H(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(H(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,r=e.y,i=e.z,a=t.x,o=t.y,s=t.z;return this.x=r*s-i*o,this.y=i*a-n*s,this.z=n*o-r*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return bn.copy(this).projectOnVector(e),this.sub(bn)}reflect(e){return this.sub(bn.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(H(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,r=this.z-e.z;return t*t+n*n+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let r=Math.sin(t)*e;return this.x=r*Math.sin(n),this.y=Math.cos(t)*e,this.z=r*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=r,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},bn=new W,xn=new yn,G=class{static{this.prototype.isMatrix3=!0}constructor(e,t,n,r,i,a,o,s,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,r,i,a,o,s,c)}set(e,t,n,r,i,a,o,s,c){let l=this.elements;return l[0]=e,l[1]=r,l[2]=o,l[3]=t,l[4]=i,l[5]=s,l[6]=n,l[7]=a,l[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,i=this.elements,a=n[0],o=n[3],s=n[6],c=n[1],l=n[4],u=n[7],d=n[2],f=n[5],p=n[8],m=r[0],h=r[3],g=r[6],_=r[1],v=r[4],y=r[7],b=r[2],x=r[5],S=r[8];return i[0]=a*m+o*_+s*b,i[3]=a*h+o*v+s*x,i[6]=a*g+o*y+s*S,i[1]=c*m+l*_+u*b,i[4]=c*h+l*v+u*x,i[7]=c*g+l*y+u*S,i[2]=d*m+f*_+p*b,i[5]=d*h+f*v+p*x,i[8]=d*g+f*y+p*S,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8];return t*a*l-t*o*c-n*i*l+n*o*s+r*i*c-r*a*s}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8],u=l*a-o*c,d=o*s-l*i,f=c*i-a*s,p=t*u+n*d+r*f;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let m=1/p;return e[0]=u*m,e[1]=(r*c-l*n)*m,e[2]=(o*n-r*a)*m,e[3]=d*m,e[4]=(l*t-r*s)*m,e[5]=(r*i-o*t)*m,e[6]=f*m,e[7]=(n*s-c*t)*m,e[8]=(a*t-n*i)*m,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,r,i,a,o){let s=Math.cos(i),c=Math.sin(i);return this.set(n*s,n*c,-n*(s*a+c*o)+a+e,-r*c,r*s,-r*(-c*a+s*o)+o+t,0,0,1),this}scale(e,t){return Vt(`Matrix3: .scale() is deprecated. Use .makeScale() instead.`),this.premultiply(Sn.makeScale(e,t)),this}rotate(e){return Vt(`Matrix3: .rotate() is deprecated. Use .makeRotation() instead.`),this.premultiply(Sn.makeRotation(-e)),this}translate(e,t){return Vt(`Matrix3: .translate() is deprecated. Use .makeTranslation() instead.`),this.premultiply(Sn.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let e=0;e<9;e++)if(t[e]!==n[e])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},Sn=new G,Cn=new G().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),wn=new G().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Tn(){let e={enabled:!0,workingColorSpace:Dt,spaces:{},convert:function(e,t,n){return this.enabled===!1||t===n||!t||!n||(this.spaces[t].transfer===`srgb`&&(e.r=Dn(e.r),e.g=Dn(e.g),e.b=Dn(e.b)),this.spaces[t].primaries!==this.spaces[n].primaries&&(e.applyMatrix3(this.spaces[t].toXYZ),e.applyMatrix3(this.spaces[n].fromXYZ)),this.spaces[n].transfer===`srgb`&&(e.r=On(e.r),e.g=On(e.g),e.b=On(e.b))),e},workingToColorSpace:function(e,t){return this.convert(e,this.workingColorSpace,t)},colorSpaceToWorking:function(e,t){return this.convert(e,t,this.workingColorSpace)},getPrimaries:function(e){return this.spaces[e].primaries},getTransfer:function(e){return e===``?Ot:this.spaces[e].transfer},getToneMappingMode:function(e){return this.spaces[e].outputColorSpaceConfig.toneMappingMode||`standard`},getLuminanceCoefficients:function(e,t=this.workingColorSpace){return e.fromArray(this.spaces[t].luminanceCoefficients)},define:function(e){Object.assign(this.spaces,e)},_getMatrix:function(e,t,n){return e.copy(this.spaces[n].fromXYZ).multiply(this.spaces[t].toXYZ)},_getDrawingBufferColorSpace:function(e){return this.spaces[e].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(e=this.workingColorSpace){return this.spaces[e].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],n=[.2126,.7152,.0722],r=[.3127,.329];return e.define({[Dt]:{primaries:t,whitePoint:r,transfer:Ot,toXYZ:Cn,fromXYZ:wn,luminanceCoefficients:n,workingColorSpaceConfig:{unpackColorSpace:Et},outputColorSpaceConfig:{drawingBufferColorSpace:Et}},[Et]:{primaries:t,whitePoint:r,transfer:kt,toXYZ:Cn,fromXYZ:wn,luminanceCoefficients:n,outputColorSpaceConfig:{drawingBufferColorSpace:Et}}}),e}var En=Tn();function Dn(e){return e<.04045?e*.0773993808:(e*.9478672986+.0521327014)**2.4}function On(e){return e<.0031308?e*12.92:1.055*e**.41666-.055}var kn,An=class{static getDataURL(e,t=`image/png`){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>`u`)return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{kn===void 0&&(kn=It(`canvas`)),kn.width=e.width,kn.height=e.height;let t=kn.getContext(`2d`);e instanceof ImageData?t.putImageData(e,0,0):t.drawImage(e,0,0,e.width,e.height),n=kn}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap){let t=It(`canvas`);t.width=e.width,t.height=e.height;let n=t.getContext(`2d`);n.drawImage(e,0,0,e.width,e.height);let r=n.getImageData(0,0,e.width,e.height),i=r.data;for(let e=0;e<i.length;e++)i[e]=Dn(i[e]/255)*255;return n.putImageData(r,0,0),t}if(e.data){let t=e.data.slice(0);for(let e=0;e<t.length;e++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[e]=Math.floor(Dn(t[e]/255)*255):t[e]=Dn(t[e]);return{data:t,width:e.width,height:e.height}}return B(`ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied.`),e}},jn=0,Mn=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:jn++}),this.uuid=Yt(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<`u`&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<`u`&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t===null?e.set(0,0,0):e.set(t.width||0,t.height||0,t.depth||0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e==`string`;if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:``},r=this.data;if(r!==null){let e;if(Array.isArray(r)){e=[];for(let t=0,n=r.length;t<n;t++)r[t].isDataTexture?e.push(Nn(r[t].image)):e.push(Nn(r[t]))}else e=Nn(r);n.url=e}return t||(e.images[this.uuid]=n),n}};function Nn(e){return typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap?An.getDataURL(e):e.data?{data:Array.from(e.data),width:e.width,height:e.height,type:e.data.constructor.name}:(B(`Texture: Unable to serialize Texture.`),{})}var Pn=0,Fn=new W,In=class e extends Wt{constructor(t=e.DEFAULT_IMAGE,n=e.DEFAULT_MAPPING,r=le,i=le,a=me,o=ge,s=je,c=_e,l=e.DEFAULT_ANISOTROPY,u=``){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Pn++}),this.uuid=Yt(),this.name=``,this.source=new Mn(t),this.mipmaps=[],this.mapping=n,this.channel=0,this.wrapS=r,this.wrapT=i,this.magFilter=a,this.minFilter=o,this.anisotropy=l,this.format=s,this.internalFormat=null,this.type=c,this.offset=new U(0,0),this.repeat=new U(1,1),this.center=new U(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new G,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Fn).x}get height(){return this.source.getSize(Fn).y}get depth(){return this.source.getSize(Fn).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){B(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let r=this[t];r===void 0?B(`Texture.setValues(): property '${t}' does not exist.`):r&&n&&r.isVector2&&n.isVector2||r&&n&&r.isVector3&&n.isVector3||r&&n&&r.isMatrix3&&n.isMatrix3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e==`string`;if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:`Texture`,generator:`Texture.toJSON`},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:`dispose`})}transformUv(e){if(this.mapping!==300)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case ce:e.x-=Math.floor(e.x);break;case le:e.x=e.x<0?0:1;break;case ue:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x-=Math.floor(e.x)}if(e.y<0||e.y>1)switch(this.wrapT){case ce:e.y-=Math.floor(e.y);break;case le:e.y=e.y<0?0:1;break;case ue:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y-=Math.floor(e.y)}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};In.DEFAULT_IMAGE=null,In.DEFAULT_MAPPING=300,In.DEFAULT_ANISOTROPY=1;var Ln=class{static{this.prototype.isVector4=!0}constructor(e=0,t=0,n=0,r=1){this.x=e,this.y=t,this.z=n,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,r){return this.x=e,this.y=t,this.z=n,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw Error(`THREE.Vector4: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw Error(`THREE.Vector4: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w===void 0?1:e.w,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,i=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*r+a[12]*i,this.y=a[1]*t+a[5]*n+a[9]*r+a[13]*i,this.z=a[2]*t+a[6]*n+a[10]*r+a[14]*i,this.w=a[3]*t+a[7]*n+a[11]*r+a[15]*i,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,r,i,a=.01,o=.1,s=e.elements,c=s[0],l=s[4],u=s[8],d=s[1],f=s[5],p=s[9],m=s[2],h=s[6],g=s[10];if(Math.abs(l-d)<a&&Math.abs(u-m)<a&&Math.abs(p-h)<a){if(Math.abs(l+d)<o&&Math.abs(u+m)<o&&Math.abs(p+h)<o&&Math.abs(c+f+g-3)<o)return this.set(1,0,0,0),this;t=Math.PI;let e=(c+1)/2,s=(f+1)/2,_=(g+1)/2,v=(l+d)/4,y=(u+m)/4,b=(p+h)/4;return e>s&&e>_?e<a?(n=0,r=.707106781,i=.707106781):(n=Math.sqrt(e),r=v/n,i=y/n):s>_?s<a?(n=.707106781,r=0,i=.707106781):(r=Math.sqrt(s),n=v/r,i=b/r):_<a?(n=.707106781,r=.707106781,i=0):(i=Math.sqrt(_),n=y/i,r=b/i),this.set(n,r,i,t),this}let _=Math.sqrt((h-p)*(h-p)+(u-m)*(u-m)+(d-l)*(d-l));return Math.abs(_)<.001&&(_=1),this.x=(h-p)/_,this.y=(u-m)/_,this.z=(d-l)/_,this.w=Math.acos((c+f+g-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=H(this.x,e.x,t.x),this.y=H(this.y,e.y,t.y),this.z=H(this.z,e.z,t.z),this.w=H(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=H(this.x,e,t),this.y=H(this.y,e,t),this.z=H(this.z,e,t),this.w=H(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(H(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Rn=class extends Wt{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:me,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new Ln(0,0,e,t),this.scissorTest=!1,this.viewport=new Ln(0,0,e,t),this.textures=[];let r=n.count;for(let i=0;i<r;i++)this.textures[i]=new In({width:e,height:t,depth:n.depth}),this.textures[i].isRenderTargetTexture=!0,this.textures[i].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:me,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let e=0;e<this.textures.length;e++)this.textures[e].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let r=0,i=this.textures.length;r<i;r++)this.textures[r].image.width=e,this.textures[r].image.height=t,this.textures[r].image.depth=n,this.textures[r].isData3DTexture!==!0&&(this.textures[r].isArrayTexture=this.textures[r].image.depth>1);this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let n=Object.assign({},e.textures[t].image);this.textures[t].source=new Mn(n)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null){if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture}else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:`dispose`})}},zn=class extends Rn{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},Bn=class extends In{constructor(e=null,t=1,n=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=de,this.minFilter=de,this.wrapR=le,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}},Vn=class extends In{constructor(e=null,t=1,n=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=de,this.minFilter=de,this.wrapR=le,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}},Hn=class e{static{this.prototype.isMatrix4=!0}constructor(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h)}set(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h){let g=this.elements;return g[0]=e,g[4]=t,g[8]=n,g[12]=r,g[1]=i,g[5]=a,g[9]=o,g[13]=s,g[2]=c,g[6]=l,g[10]=u,g[14]=d,g[3]=f,g[7]=p,g[11]=m,g[15]=h,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new e().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,n=e.elements,r=1/Un.setFromMatrixColumn(e,0).length(),i=1/Un.setFromMatrixColumn(e,1).length(),a=1/Un.setFromMatrixColumn(e,2).length();return t[0]=n[0]*r,t[1]=n[1]*r,t[2]=n[2]*r,t[3]=0,t[4]=n[4]*i,t[5]=n[5]*i,t[6]=n[6]*i,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,r=e.y,i=e.z,a=Math.cos(n),o=Math.sin(n),s=Math.cos(r),c=Math.sin(r),l=Math.cos(i),u=Math.sin(i);if(e.order===`XYZ`){let e=a*l,n=a*u,r=o*l,i=o*u;t[0]=s*l,t[4]=-s*u,t[8]=c,t[1]=n+r*c,t[5]=e-i*c,t[9]=-o*s,t[2]=i-e*c,t[6]=r+n*c,t[10]=a*s}else if(e.order===`YXZ`){let e=s*l,n=s*u,r=c*l,i=c*u;t[0]=e+i*o,t[4]=r*o-n,t[8]=a*c,t[1]=a*u,t[5]=a*l,t[9]=-o,t[2]=n*o-r,t[6]=i+e*o,t[10]=a*s}else if(e.order===`ZXY`){let e=s*l,n=s*u,r=c*l,i=c*u;t[0]=e-i*o,t[4]=-a*u,t[8]=r+n*o,t[1]=n+r*o,t[5]=a*l,t[9]=i-e*o,t[2]=-a*c,t[6]=o,t[10]=a*s}else if(e.order===`ZYX`){let e=a*l,n=a*u,r=o*l,i=o*u;t[0]=s*l,t[4]=r*c-n,t[8]=e*c+i,t[1]=s*u,t[5]=i*c+e,t[9]=n*c-r,t[2]=-c,t[6]=o*s,t[10]=a*s}else if(e.order===`YZX`){let e=a*s,n=a*c,r=o*s,i=o*c;t[0]=s*l,t[4]=i-e*u,t[8]=r*u+n,t[1]=u,t[5]=a*l,t[9]=-o*l,t[2]=-c*l,t[6]=n*u+r,t[10]=e-i*u}else if(e.order===`XZY`){let e=a*s,n=a*c,r=o*s,i=o*c;t[0]=s*l,t[4]=-u,t[8]=c*l,t[1]=e*u+i,t[5]=a*l,t[9]=n*u-r,t[2]=r*u-n,t[6]=o*l,t[10]=i*u+e}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Gn,e,Kn)}lookAt(e,t,n){let r=this.elements;return Yn.subVectors(e,t),Yn.lengthSq()===0&&(Yn.z=1),Yn.normalize(),qn.crossVectors(n,Yn),qn.lengthSq()===0&&(Math.abs(n.z)===1?Yn.x+=1e-4:Yn.z+=1e-4,Yn.normalize(),qn.crossVectors(n,Yn)),qn.normalize(),Jn.crossVectors(Yn,qn),r[0]=qn.x,r[4]=Jn.x,r[8]=Yn.x,r[1]=qn.y,r[5]=Jn.y,r[9]=Yn.y,r[2]=qn.z,r[6]=Jn.z,r[10]=Yn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,i=this.elements,a=n[0],o=n[4],s=n[8],c=n[12],l=n[1],u=n[5],d=n[9],f=n[13],p=n[2],m=n[6],h=n[10],g=n[14],_=n[3],v=n[7],y=n[11],b=n[15],x=r[0],S=r[4],C=r[8],w=r[12],T=r[1],E=r[5],D=r[9],O=r[13],k=r[2],A=r[6],j=r[10],M=r[14],N=r[3],P=r[7],ee=r[11],F=r[15];return i[0]=a*x+o*T+s*k+c*N,i[4]=a*S+o*E+s*A+c*P,i[8]=a*C+o*D+s*j+c*ee,i[12]=a*w+o*O+s*M+c*F,i[1]=l*x+u*T+d*k+f*N,i[5]=l*S+u*E+d*A+f*P,i[9]=l*C+u*D+d*j+f*ee,i[13]=l*w+u*O+d*M+f*F,i[2]=p*x+m*T+h*k+g*N,i[6]=p*S+m*E+h*A+g*P,i[10]=p*C+m*D+h*j+g*ee,i[14]=p*w+m*O+h*M+g*F,i[3]=_*x+v*T+y*k+b*N,i[7]=_*S+v*E+y*A+b*P,i[11]=_*C+v*D+y*j+b*ee,i[15]=_*w+v*O+y*M+b*F,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],r=e[8],i=e[12],a=e[1],o=e[5],s=e[9],c=e[13],l=e[2],u=e[6],d=e[10],f=e[14],p=e[3],m=e[7],h=e[11],g=e[15],_=s*f-c*d,v=o*f-c*u,y=o*d-s*u,b=a*f-c*l,x=a*d-s*l,S=a*u-o*l;return t*(m*_-h*v+g*y)-n*(p*_-h*b+g*x)+r*(p*v-m*b+g*S)-i*(p*y-m*x+h*S)}determinantAffine(){let e=this.elements,t=e[0],n=e[4],r=e[8],i=e[1],a=e[5],o=e[9],s=e[2],c=e[6],l=e[10];return t*(a*l-o*c)-n*(i*l-o*s)+r*(i*c-a*s)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=t,r[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8],u=e[9],d=e[10],f=e[11],p=e[12],m=e[13],h=e[14],g=e[15],_=t*o-n*a,v=t*s-r*a,y=t*c-i*a,b=n*s-r*o,x=n*c-i*o,S=r*c-i*s,C=l*m-u*p,w=l*h-d*p,T=l*g-f*p,E=u*h-d*m,D=u*g-f*m,O=d*g-f*h,k=_*O-v*D+y*E+b*T-x*w+S*C;if(k===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let A=1/k;return e[0]=(o*O-s*D+c*E)*A,e[1]=(r*D-n*O-i*E)*A,e[2]=(m*S-h*x+g*b)*A,e[3]=(d*x-u*S-f*b)*A,e[4]=(s*T-a*O-c*w)*A,e[5]=(t*O-r*T+i*w)*A,e[6]=(h*y-p*S-g*v)*A,e[7]=(l*S-d*y+f*v)*A,e[8]=(a*D-o*T+c*C)*A,e[9]=(n*T-t*D-i*C)*A,e[10]=(p*x-m*y+g*_)*A,e[11]=(u*y-l*x-f*_)*A,e[12]=(o*w-a*E-s*C)*A,e[13]=(t*E-n*w+r*C)*A,e[14]=(m*v-p*b-h*_)*A,e[15]=(l*b-u*v+d*_)*A,this}scale(e){let t=this.elements,n=e.x,r=e.y,i=e.z;return t[0]*=n,t[4]*=r,t[8]*=i,t[1]*=n,t[5]*=r,t[9]*=i,t[2]*=n,t[6]*=r,t[10]*=i,t[3]*=n,t[7]*=r,t[11]*=i,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,r))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),r=Math.sin(t),i=1-n,a=e.x,o=e.y,s=e.z,c=i*a,l=i*o;return this.set(c*a+n,c*o-r*s,c*s+r*o,0,c*o+r*s,l*o+n,l*s-r*a,0,c*s-r*o,l*s+r*a,i*s*s+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,r,i,a){return this.set(1,n,i,0,e,1,a,0,t,r,1,0,0,0,0,1),this}compose(e,t,n){let r=this.elements,i=t._x,a=t._y,o=t._z,s=t._w,c=i+i,l=a+a,u=o+o,d=i*c,f=i*l,p=i*u,m=a*l,h=a*u,g=o*u,_=s*c,v=s*l,y=s*u,b=n.x,x=n.y,S=n.z;return r[0]=(1-(m+g))*b,r[1]=(f+y)*b,r[2]=(p-v)*b,r[3]=0,r[4]=(f-y)*x,r[5]=(1-(d+g))*x,r[6]=(h+_)*x,r[7]=0,r[8]=(p+v)*S,r[9]=(h-_)*S,r[10]=(1-(d+m))*S,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,t,n){let r=this.elements;e.x=r[12],e.y=r[13],e.z=r[14];let i=this.determinantAffine();if(i===0)return n.set(1,1,1),t.identity(),this;let a=Un.set(r[0],r[1],r[2]).length(),o=Un.set(r[4],r[5],r[6]).length(),s=Un.set(r[8],r[9],r[10]).length();i<0&&(a=-a),Wn.copy(this);let c=1/a,l=1/o,u=1/s;return Wn.elements[0]*=c,Wn.elements[1]*=c,Wn.elements[2]*=c,Wn.elements[4]*=l,Wn.elements[5]*=l,Wn.elements[6]*=l,Wn.elements[8]*=u,Wn.elements[9]*=u,Wn.elements[10]*=u,t.setFromRotationMatrix(Wn),n.x=a,n.y=o,n.z=s,this}makePerspective(e,t,n,r,i,a,o=Nt,s=!1){let c=this.elements,l=2*i/(t-e),u=2*i/(n-r),d=(t+e)/(t-e),f=(n+r)/(n-r),p,m;if(s)p=i/(a-i),m=a*i/(a-i);else if(o===2e3)p=-(a+i)/(a-i),m=-2*a*i/(a-i);else if(o===2001)p=-a/(a-i),m=-a*i/(a-i);else throw Error(`THREE.Matrix4.makePerspective(): Invalid coordinate system: `+o);return c[0]=l,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=u,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=m,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,r,i,a,o=Nt,s=!1){let c=this.elements,l=2/(t-e),u=2/(n-r),d=-(t+e)/(t-e),f=-(n+r)/(n-r),p,m;if(s)p=1/(a-i),m=a/(a-i);else if(o===2e3)p=-2/(a-i),m=-(a+i)/(a-i);else if(o===2001)p=-1/(a-i),m=-i/(a-i);else throw Error(`THREE.Matrix4.makeOrthographic(): Invalid coordinate system: `+o);return c[0]=l,c[4]=0,c[8]=0,c[12]=d,c[1]=0,c[5]=u,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=p,c[14]=m,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let e=0;e<16;e++)if(t[e]!==n[e])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},Un=new W,Wn=new Hn,Gn=new W(0,0,0),Kn=new W(1,1,1),qn=new W,Jn=new W,Yn=new W,Xn=new Hn,Zn=new yn,Qn=class e{constructor(t=0,n=0,r=0,i=e.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=n,this._z=r,this._order=i}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,r=this._order){return this._x=e,this._y=t,this._z=n,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let r=e.elements,i=r[0],a=r[4],o=r[8],s=r[1],c=r[5],l=r[9],u=r[2],d=r[6],f=r[10];switch(t){case`XYZ`:this._y=Math.asin(H(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-l,f),this._z=Math.atan2(-a,i)):(this._x=Math.atan2(d,c),this._z=0);break;case`YXZ`:this._x=Math.asin(-H(l,-1,1)),Math.abs(l)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(s,c)):(this._y=Math.atan2(-u,i),this._z=0);break;case`ZXY`:this._x=Math.asin(H(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(s,i));break;case`ZYX`:this._y=Math.asin(-H(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(s,i)):(this._x=0,this._z=Math.atan2(-a,c));break;case`YZX`:this._z=Math.asin(H(s,-1,1)),Math.abs(s)<.9999999?(this._x=Math.atan2(-l,c),this._y=Math.atan2(-u,i)):(this._x=0,this._y=Math.atan2(o,f));break;case`XZY`:this._z=Math.asin(-H(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(o,i)):(this._x=Math.atan2(-l,f),this._y=0);break;default:B(`Euler: .setFromRotationMatrix() encountered an unknown order: `+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return Xn.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Xn,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Zn.setFromEuler(this),this.setFromQuaternion(Zn,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Qn.DEFAULT_ORDER=`XYZ`;var $n=class{constructor(){this.mask=1}set(e){this.mask=1<<e>>>0}enable(e){this.mask|=1<<e}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e}disable(e){this.mask&=~(1<<e)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return!!(this.mask&1<<e)}},er=0,tr=new W,nr=new yn,rr=new Hn,ir=new W,ar=new W,or=new W,sr=new yn,cr=new W(1,0,0),lr=new W(0,1,0),ur=new W(0,0,1),dr={type:`added`},fr={type:`removed`},pr={type:`childadded`,child:null},mr={type:`childremoved`,child:null},hr=class e extends Wt{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:er++}),this.uuid=Yt(),this.name=``,this.type=`Object3D`,this.parent=null,this.children=[],this.up=e.DEFAULT_UP.clone();let t=new W,n=new Qn,r=new yn,i=new W(1,1,1);function a(){r.setFromEuler(n,!1)}function o(){n.setFromQuaternion(r,void 0,!1)}n._onChange(a),r._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:n},quaternion:{configurable:!0,enumerable:!0,value:r},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new Hn},normalMatrix:{value:new G}}),this.matrix=new Hn,this.matrixWorld=new Hn,this.matrixAutoUpdate=e.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=e.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new $n,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return nr.setFromAxisAngle(e,t),this.quaternion.multiply(nr),this}rotateOnWorldAxis(e,t){return nr.setFromAxisAngle(e,t),this.quaternion.premultiply(nr),this}rotateX(e){return this.rotateOnAxis(cr,e)}rotateY(e){return this.rotateOnAxis(lr,e)}rotateZ(e){return this.rotateOnAxis(ur,e)}translateOnAxis(e,t){return tr.copy(e).applyQuaternion(this.quaternion),this.position.add(tr.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(cr,e)}translateY(e){return this.translateOnAxis(lr,e)}translateZ(e){return this.translateOnAxis(ur,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(rr.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?ir.copy(e):ir.set(e,t,n);let r=this.parent;this.updateWorldMatrix(!0,!1),ar.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?rr.lookAt(ar,ir,this.up):rr.lookAt(ir,ar,this.up),this.quaternion.setFromRotationMatrix(rr),r&&(rr.extractRotation(r.matrixWorld),nr.setFromRotationMatrix(rr),this.quaternion.premultiply(nr.invert()))}add(e){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return e===this?(V(`Object3D.add: object can't be added as a child of itself.`,e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(dr),pr.child=e,this.dispatchEvent(pr),pr.child=null):V(`Object3D.add: object not an instance of THREE.Object3D.`,e),this)}remove(e){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.remove(arguments[e]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(fr),mr.child=e,this.dispatchEvent(mr),mr.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),rr.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),rr.multiply(e.parent.matrixWorld)),e.applyMatrix4(rr),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(dr),pr.child=e,this.dispatchEvent(pr),pr.child=null,this}getObjectById(e){return this.getObjectByProperty(`id`,e)}getObjectByName(e){return this.getObjectByProperty(`name`,e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,r=this.children.length;n<r;n++){let r=this.children[n].getObjectByProperty(e,t);if(r!==void 0)return r}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let r=this.children;for(let i=0,a=r.length;i<a;i++)r[i].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ar,e,or),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ar,sr,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,n=e.y,r=e.z,i=this.matrix.elements;i[12]+=t-i[0]*t-i[4]*n-i[8]*r,i[13]+=n-i[1]*t-i[5]*n-i[9]*r,i[14]+=r-i[2]*t-i[6]*n-i[10]*r}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){let r=this.parent;if(e===!0&&r!==null&&r.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){let e=this.children;for(let t=0,r=e.length;t<r;t++)e[t].updateWorldMatrix(!1,!0,n)}}toJSON(e){let t=e===void 0||typeof e==`string`,n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:`Object`,generator:`Object3D.toJSON`});let r={};r.uuid=this.uuid,r.type=this.type,r.name=this.name,r.castShadow=this.castShadow,r.receiveShadow=this.receiveShadow,r.visible=this.visible,r.frustumCulled=this.frustumCulled,r.renderOrder=this.renderOrder,r.static=this.static,r.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.pivot!==null&&(r.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(r.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(r.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(r.type=`InstancedMesh`,r.count=this.count,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(r.type=`BatchedMesh`,r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.geometryInfo=this._geometryInfo.map(e=>({...e,boundingBox:e.boundingBox?e.boundingBox.toJSON():void 0,boundingSphere:e.boundingSphere?e.boundingSphere.toJSON():void 0})),r.instanceInfo=this._instanceInfo.map(e=>({...e})),r.availableInstanceIds=this._availableInstanceIds.slice(),r.availableGeometryIds=this._availableGeometryIds.slice(),r.nextIndexStart=this._nextIndexStart,r.nextVertexStart=this._nextVertexStart,r.geometryCount=this._geometryCount,r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.matricesTexture=this._matricesTexture.toJSON(e),r.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(r.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(r.boundingBox=this.boundingBox.toJSON()));function i(t,n){return t[n.uuid]===void 0&&(t[n.uuid]=n.toJSON(e)),n.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=i(e.geometries,this.geometry);let t=this.geometry.parameters;if(t!==void 0&&t.shapes!==void 0){let n=t.shapes;if(Array.isArray(n))for(let t=0,r=n.length;t<r;t++){let r=n[t];i(e.shapes,r)}else i(e.shapes,n)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(i(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0){if(Array.isArray(this.material)){let t=[];for(let n=0,r=this.material.length;n<r;n++)t.push(i(e.materials,this.material[n]));r.material=t}else r.material=i(e.materials,this.material)}if(this.children.length>0){r.children=[];for(let t=0;t<this.children.length;t++)r.children.push(this.children[t].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let t=0;t<this.animations.length;t++){let n=this.animations[t];r.animations.push(i(e.animations,n))}}if(t){let t=a(e.geometries),r=a(e.materials),i=a(e.textures),o=a(e.images),s=a(e.shapes),c=a(e.skeletons),l=a(e.animations),u=a(e.nodes);t.length>0&&(n.geometries=t),r.length>0&&(n.materials=r),i.length>0&&(n.textures=i),o.length>0&&(n.images=o),s.length>0&&(n.shapes=s),c.length>0&&(n.skeletons=c),l.length>0&&(n.animations=l),u.length>0&&(n.nodes=u)}return n.object=r,n;function a(e){let t=[];for(let n in e){let r=e[n];delete r.metadata,t.push(r)}return t}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot===null?null:e.pivot.clone(),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let t=0;t<e.children.length;t++){let n=e.children[t];this.add(n.clone())}return this}dispose(){this.dispatchEvent({type:`dispose`})}};hr.DEFAULT_UP=new W(0,1,0),hr.DEFAULT_MATRIX_AUTO_UPDATE=!0,hr.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var gr=class extends hr{constructor(){super(),this.isGroup=!0,this.type=`Group`}},_r={type:`move`},vr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new gr,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new gr,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new W,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new W),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new gr,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new W,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new W,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:`connected`,data:e}),this}disconnect(e){return this.dispatchEvent({type:`disconnected`,data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let r=null,i=null,a=null,o=this._targetRay,s=this._grip,c=this._hand;if(e&&t.session.visibilityState!==`visible-blurred`){if(c&&e.hand){a=!0;for(let r of e.hand.values()){let e=t.getJointPose(r,n),i=this._getHandJoint(c,r);e!==null&&(i.matrix.fromArray(e.transform.matrix),i.matrix.decompose(i.position,i.quaternion,i.scale),i.matrixWorldNeedsUpdate=!0,i.jointRadius=e.radius),i.visible=e!==null}let r=c.joints[`index-finger-tip`],i=c.joints[`thumb-tip`],o=r.position.distanceTo(i.position);c.inputState.pinching&&o>.025?(c.inputState.pinching=!1,this.dispatchEvent({type:`pinchend`,handedness:e.handedness,target:this})):!c.inputState.pinching&&o<=.015&&(c.inputState.pinching=!0,this.dispatchEvent({type:`pinchstart`,handedness:e.handedness,target:this}))}else s!==null&&e.gripSpace&&(i=t.getPose(e.gripSpace,n),i!==null&&(s.matrix.fromArray(i.transform.matrix),s.matrix.decompose(s.position,s.quaternion,s.scale),s.matrixWorldNeedsUpdate=!0,i.linearVelocity?(s.hasLinearVelocity=!0,s.linearVelocity.copy(i.linearVelocity)):s.hasLinearVelocity=!1,i.angularVelocity?(s.hasAngularVelocity=!0,s.angularVelocity.copy(i.angularVelocity)):s.hasAngularVelocity=!1,s.eventsEnabled&&s.dispatchEvent({type:`gripUpdated`,data:e,target:this})));o!==null&&(r=t.getPose(e.targetRaySpace,n),r===null&&i!==null&&(r=i),r!==null&&(o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,r.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(r.linearVelocity)):o.hasLinearVelocity=!1,r.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(r.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(_r)))}return o!==null&&(o.visible=r!==null),s!==null&&(s.visible=i!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new gr;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},yr={aliceblue:0xf0f8ff,antiquewhite:0xfaebd7,aqua:65535,aquamarine:8388564,azure:0xf0ffff,beige:0xf5f5dc,bisque:0xffe4c4,black:0,blanchedalmond:0xffebcd,blue:255,blueviolet:9055202,brown:0xa52a2a,burlywood:0xdeb887,cadetblue:6266528,chartreuse:8388352,chocolate:0xd2691e,coral:0xff7f50,cornflowerblue:6591981,cornsilk:0xfff8dc,crimson:0xdc143c,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:0xb8860b,darkgray:0xa9a9a9,darkgreen:25600,darkgrey:0xa9a9a9,darkkhaki:0xbdb76b,darkmagenta:9109643,darkolivegreen:5597999,darkorange:0xff8c00,darkorchid:0x9932cc,darkred:9109504,darksalmon:0xe9967a,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:0xff1493,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:0xb22222,floralwhite:0xfffaf0,forestgreen:2263842,fuchsia:0xff00ff,gainsboro:0xdcdcdc,ghostwhite:0xf8f8ff,gold:0xffd700,goldenrod:0xdaa520,gray:8421504,green:32768,greenyellow:0xadff2f,grey:8421504,honeydew:0xf0fff0,hotpink:0xff69b4,indianred:0xcd5c5c,indigo:4915330,ivory:0xfffff0,khaki:0xf0e68c,lavender:0xe6e6fa,lavenderblush:0xfff0f5,lawngreen:8190976,lemonchiffon:0xfffacd,lightblue:0xadd8e6,lightcoral:0xf08080,lightcyan:0xe0ffff,lightgoldenrodyellow:0xfafad2,lightgray:0xd3d3d3,lightgreen:9498256,lightgrey:0xd3d3d3,lightpink:0xffb6c1,lightsalmon:0xffa07a,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:0xb0c4de,lightyellow:0xffffe0,lime:65280,limegreen:3329330,linen:0xfaf0e6,magenta:0xff00ff,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:0xba55d3,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:0xc71585,midnightblue:1644912,mintcream:0xf5fffa,mistyrose:0xffe4e1,moccasin:0xffe4b5,navajowhite:0xffdead,navy:128,oldlace:0xfdf5e6,olive:8421376,olivedrab:7048739,orange:0xffa500,orangered:0xff4500,orchid:0xda70d6,palegoldenrod:0xeee8aa,palegreen:0x98fb98,paleturquoise:0xafeeee,palevioletred:0xdb7093,papayawhip:0xffefd5,peachpuff:0xffdab9,peru:0xcd853f,pink:0xffc0cb,plum:0xdda0dd,powderblue:0xb0e0e6,purple:8388736,rebeccapurple:6697881,red:0xff0000,rosybrown:0xbc8f8f,royalblue:4286945,saddlebrown:9127187,salmon:0xfa8072,sandybrown:0xf4a460,seagreen:3050327,seashell:0xfff5ee,sienna:0xa0522d,silver:0xc0c0c0,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:0xfffafa,springgreen:65407,steelblue:4620980,tan:0xd2b48c,teal:32896,thistle:0xd8bfd8,tomato:0xff6347,turquoise:4251856,violet:0xee82ee,wheat:0xf5deb3,white:0xffffff,whitesmoke:0xf5f5f5,yellow:0xffff00,yellowgreen:0x9acd32},br={h:0,s:0,l:0},xr={h:0,s:0,l:0};function Sr(e,t,n){return n<0&&(n+=1),n>1&&--n,n<1/6?e+(t-e)*6*n:n<.5?t:n<2/3?e+(t-e)*6*(2/3-n):e}var K=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let t=e;t&&t.isColor?this.copy(t):typeof t==`number`?this.setHex(t):typeof t==`string`&&this.setStyle(t)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Et){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,En.colorSpaceToWorking(this,t),this}setRGB(e,t,n,r=En.workingColorSpace){return this.r=e,this.g=t,this.b=n,En.colorSpaceToWorking(this,r),this}setHSL(e,t,n,r=En.workingColorSpace){if(e=Xt(e,1),t=H(t,0,1),n=H(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,i=2*n-r;this.r=Sr(i,r,e+1/3),this.g=Sr(i,r,e),this.b=Sr(i,r,e-1/3)}return En.colorSpaceToWorking(this,r),this}setStyle(e,t=Et){function n(t){t!==void 0&&parseFloat(t)<1&&B(`Color: Alpha component of `+e+` will be ignored.`)}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let i,a=r[1],o=r[2];switch(a){case`rgb`:case`rgba`:if(i=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(i[4]),this.setRGB(Math.min(255,parseInt(i[1],10))/255,Math.min(255,parseInt(i[2],10))/255,Math.min(255,parseInt(i[3],10))/255,t);if(i=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(i[4]),this.setRGB(Math.min(100,parseFloat(i[1]))/100,Math.min(100,parseFloat(i[2]))/100,Math.min(100,parseFloat(i[3]))/100,t);break;case`hsl`:case`hsla`:if(i=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(i[4]),this.setHSL(parseFloat(i[1])/360,parseFloat(i[2])/100,parseFloat(i[3])/100,t);break;default:B(`Color: Unknown color model `+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){let n=r[1],i=n.length;if(i===3)return this.setRGB(parseInt(n.charAt(0),16)/15,parseInt(n.charAt(1),16)/15,parseInt(n.charAt(2),16)/15,t);if(i===6)return this.setHex(parseInt(n,16),t);B(`Color: Invalid hex color `+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Et){let n=yr[e.toLowerCase()];return n===void 0?B(`Color: Unknown color `+e):this.setHex(n,t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Dn(e.r),this.g=Dn(e.g),this.b=Dn(e.b),this}copyLinearToSRGB(e){return this.r=On(e.r),this.g=On(e.g),this.b=On(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Et){return En.workingToColorSpace(Cr.copy(this),e),Math.round(H(Cr.r*255,0,255))*65536+Math.round(H(Cr.g*255,0,255))*256+Math.round(H(Cr.b*255,0,255))}getHexString(e=Et){return(`000000`+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=En.workingColorSpace){En.workingToColorSpace(Cr.copy(this),t);let n=Cr.r,r=Cr.g,i=Cr.b,a=Math.max(n,r,i),o=Math.min(n,r,i),s,c,l=(o+a)/2;if(o===a)s=0,c=0;else{let e=a-o;switch(c=l<=.5?e/(a+o):e/(2-a-o),a){case n:s=(r-i)/e+(r<i?6:0);break;case r:s=(i-n)/e+2;break;case i:s=(n-r)/e+4}s/=6}return e.h=s,e.s=c,e.l=l,e}getRGB(e,t=En.workingColorSpace){return En.workingToColorSpace(Cr.copy(this),t),e.r=Cr.r,e.g=Cr.g,e.b=Cr.b,e}getStyle(e=Et){En.workingToColorSpace(Cr.copy(this),e);let t=Cr.r,n=Cr.g,r=Cr.b;return e===`srgb`?`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(r*255)})`:`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${r.toFixed(3)})`}offsetHSL(e,t,n){return this.getHSL(br),this.setHSL(br.h+e,br.s+t,br.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(br),e.getHSL(xr);let n=$t(br.h,xr.h,t),r=$t(br.s,xr.s,t),i=$t(br.l,xr.l,t);return this.setHSL(n,r,i),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,r=this.b,i=e.elements;return this.r=i[0]*t+i[3]*n+i[6]*r,this.g=i[1]*t+i[4]*n+i[7]*r,this.b=i[2]*t+i[5]*n+i[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Cr=new K;K.NAMES=yr;var wr=class extends hr{constructor(){super(),this.isScene=!0,this.type=`Scene`,this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Qn,this.environmentIntensity=1,this.environmentRotation=new Qn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`,{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background===null?null:e.background.clone(),this.environment=e.environment===null?null:e.environment.clone(),this.fog=e.fog===null?null:e.fog.clone(),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial===null?null:e.overrideMaterial.clone(),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},Tr=new W,Er=new W,Dr=new W,Or=new W,kr=new W,Ar=new W,jr=new W,Mr=new W,Nr=new W,Pr=new W,Fr=new Ln,Ir=new Ln,Lr=new Ln,Rr=class e{constructor(e=new W,t=new W,n=new W){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,r){r.subVectors(n,t),Tr.subVectors(e,t),r.cross(Tr);let i=r.lengthSq();return i>0?r.multiplyScalar(1/Math.sqrt(i)):r.set(0,0,0)}static getBarycoord(e,t,n,r,i){Tr.subVectors(r,t),Er.subVectors(n,t),Dr.subVectors(e,t);let a=Tr.dot(Tr),o=Tr.dot(Er),s=Tr.dot(Dr),c=Er.dot(Er),l=Er.dot(Dr),u=a*c-o*o;if(u===0)return i.set(0,0,0),null;let d=1/u,f=(c*s-o*l)*d,p=(a*l-o*s)*d;return i.set(1-f-p,p,f)}static containsPoint(e,t,n,r){return this.getBarycoord(e,t,n,r,Or)!==null&&Or.x>=0&&Or.y>=0&&Or.x+Or.y<=1}static getInterpolation(e,t,n,r,i,a,o,s){return this.getBarycoord(e,t,n,r,Or)===null?(s.x=0,s.y=0,`z`in s&&(s.z=0),`w`in s&&(s.w=0),null):(s.setScalar(0),s.addScaledVector(i,Or.x),s.addScaledVector(a,Or.y),s.addScaledVector(o,Or.z),s)}static getInterpolatedAttribute(e,t,n,r,i,a){return Fr.setScalar(0),Ir.setScalar(0),Lr.setScalar(0),Fr.fromBufferAttribute(e,t),Ir.fromBufferAttribute(e,n),Lr.fromBufferAttribute(e,r),a.setScalar(0),a.addScaledVector(Fr,i.x),a.addScaledVector(Ir,i.y),a.addScaledVector(Lr,i.z),a}static isFrontFacing(e,t,n,r){return Tr.subVectors(n,t),Er.subVectors(e,t),Tr.cross(Er).dot(r)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,r){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,t,n,r){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Tr.subVectors(this.c,this.b),Er.subVectors(this.a,this.b),Tr.cross(Er).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return e.getNormal(this.a,this.b,this.c,t)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,n){return e.getBarycoord(t,this.a,this.b,this.c,n)}getInterpolation(t,n,r,i,a){return e.getInterpolation(t,this.a,this.b,this.c,n,r,i,a)}containsPoint(t){return e.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return e.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,r=this.b,i=this.c,a,o;kr.subVectors(r,n),Ar.subVectors(i,n),Mr.subVectors(e,n);let s=kr.dot(Mr),c=Ar.dot(Mr);if(s<=0&&c<=0)return t.copy(n);Nr.subVectors(e,r);let l=kr.dot(Nr),u=Ar.dot(Nr);if(l>=0&&u<=l)return t.copy(r);let d=s*u-l*c;if(d<=0&&s>=0&&l<=0&&s-l>0)return a=s/(s-l),t.copy(n).addScaledVector(kr,a);Pr.subVectors(e,i);let f=kr.dot(Pr),p=Ar.dot(Pr);if(p>=0&&f<=p)return t.copy(i);let m=f*c-s*p;if(m<=0&&c>=0&&p<=0)return o=c/(c-p),t.copy(n).addScaledVector(Ar,o);let h=l*p-f*u;if(h<=0&&u-l>=0&&f-p>=0)return jr.subVectors(i,r),o=(u-l)/(u-l+(f-p)),t.copy(r).addScaledVector(jr,o);let g=1/(h+m+d);return a=m*g,o=d*g,t.copy(n).addScaledVector(kr,a).addScaledVector(Ar,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},zr=class{constructor(e=new W(1/0,1/0,1/0),t=new W(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(Vr.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(Vr.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=Vr.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute(`position`);if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let t=0,n=r.count;t<n;t++)e.isMesh===!0?e.getVertexPosition(t,Vr):Vr.fromBufferAttribute(r,t),Vr.applyMatrix4(e.matrixWorld),this.expandByPoint(Vr);else e.boundingBox===void 0?(n.boundingBox===null&&n.computeBoundingBox(),Hr.copy(n.boundingBox)):(e.boundingBox===null&&e.computeBoundingBox(),Hr.copy(e.boundingBox)),Hr.applyMatrix4(e.matrixWorld),this.union(Hr)}let r=e.children;for(let e=0,n=r.length;e<n;e++)this.expandByObject(r[e],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Vr),Vr.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Yr),Xr.subVectors(this.max,Yr),Ur.subVectors(e.a,Yr),Wr.subVectors(e.b,Yr),Gr.subVectors(e.c,Yr),Kr.subVectors(Wr,Ur),qr.subVectors(Gr,Wr),Jr.subVectors(Ur,Gr);let t=[0,-Kr.z,Kr.y,0,-qr.z,qr.y,0,-Jr.z,Jr.y,Kr.z,0,-Kr.x,qr.z,0,-qr.x,Jr.z,0,-Jr.x,-Kr.y,Kr.x,0,-qr.y,qr.x,0,-Jr.y,Jr.x,0];return!$r(t,Ur,Wr,Gr,Xr)||(t=[1,0,0,0,1,0,0,0,1],!$r(t,Ur,Wr,Gr,Xr))?!1:(Zr.crossVectors(Kr,qr),t=[Zr.x,Zr.y,Zr.z],$r(t,Ur,Wr,Gr,Xr))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Vr).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Vr).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()||(Br[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Br[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Br[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Br[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Br[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Br[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Br[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Br[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Br)),this}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},Br=[new W,new W,new W,new W,new W,new W,new W,new W],Vr=new W,Hr=new zr,Ur=new W,Wr=new W,Gr=new W,Kr=new W,qr=new W,Jr=new W,Yr=new W,Xr=new W,Zr=new W,Qr=new W;function $r(e,t,n,r,i){for(let a=0,o=e.length-3;a<=o;a+=3){Qr.fromArray(e,a);let o=i.x*Math.abs(Qr.x)+i.y*Math.abs(Qr.y)+i.z*Math.abs(Qr.z),s=t.dot(Qr),c=n.dot(Qr),l=r.dot(Qr);if(Math.max(-Math.max(s,c,l),Math.min(s,c,l))>o)return!1}return!0}var ei=new W,ti=new U,ni=0,ri=class extends Wt{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw TypeError(`THREE.BufferAttribute: array should be a Typed Array.`);this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:ni++}),this.name=``,this.array=e,this.itemSize=t,this.count=e===void 0?0:e.length/t,this.normalized=n,this.usage=jt,this.updateRanges=[],this.gpuType=Ce,this.version=0,this._normalizationScale=e===void 0?void 0:hn(e)}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let r=0,i=this.itemSize;r<i;r++)this.array[e+r]=t.array[n+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)ti.fromBufferAttribute(this,t),ti.applyMatrix3(e),this.setXY(t,ti.x,ti.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)ei.fromBufferAttribute(this,t),ei.applyMatrix3(e),this.setXYZ(t,ei.x,ei.y,ei.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)ei.fromBufferAttribute(this,t),ei.applyMatrix4(e),this.setXYZ(t,ei.x,ei.y,ei.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)ei.fromBufferAttribute(this,t),ei.applyNormalMatrix(e),this.setXYZ(t,ei.x,ei.y,ei.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)ei.fromBufferAttribute(this,t),ei.transformDirection(e),this.setXYZ(t,ei.x,ei.y,ei.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this}setXYZW(e,t,n,r,i){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r),i=this._normalize(i)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this.array[e+3]=i,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:`dispose`})}_denormalize(e){let t=this._normalizationScale;return t===void 0?gn(e,this.array):Math.max(e/t,-1)}_normalize(e){let t=this._normalizationScale;return t===void 0?_n(e,this.array):Math.round(e*t)}},ii=class extends ri{constructor(e,t,n){super(new Uint16Array(e),t,n)}},ai=class extends ri{constructor(e,t,n){super(new Uint32Array(e),t,n)}},oi=class extends ri{constructor(e,t,n){super(new Float32Array(e),t,n)}},si=new zr,ci=new W,li=new W,ui=class{constructor(e=new W,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t===void 0?si.setFromPoints(e).getCenter(n):n.copy(t);let r=0;for(let t=0,i=e.length;t<i;t++)r=Math.max(r,n.distanceToSquared(e[t]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius*=e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;ci.subVectors(e,this.center);let t=ci.lengthSq();if(t>this.radius*this.radius){let e=Math.sqrt(t),n=(e-this.radius)*.5;this.center.addScaledVector(ci,n/e),this.radius+=n}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(li.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(ci.copy(e.center).add(li)),this.expandByPoint(ci.copy(e.center).sub(li))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},di=0,fi=new Hn,pi=new hr,mi=new W,hi=new zr,gi=new zr,_i=new W,vi=class e extends Wt{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:di++}),this.uuid=Yt(),this.name=``,this.type=`BufferGeometry`,this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return this.index=Array.isArray(e)?new(Pt(e)?ai:ii)(e,1):e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let t=new G().getNormalMatrix(e);n.applyNormalMatrix(t),n.needsUpdate=!0}let r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return fi.makeRotationFromQuaternion(e),this.applyMatrix4(fi),this}rotateX(e){return fi.makeRotationX(e),this.applyMatrix4(fi),this}rotateY(e){return fi.makeRotationY(e),this.applyMatrix4(fi),this}rotateZ(e){return fi.makeRotationZ(e),this.applyMatrix4(fi),this}translate(e,t,n){return fi.makeTranslation(e,t,n),this.applyMatrix4(fi),this}scale(e,t,n){return fi.makeScale(e,t,n),this.applyMatrix4(fi),this}lookAt(e){return pi.lookAt(e),pi.updateMatrix(),this.applyMatrix4(pi.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(mi).negate(),this.translate(mi.x,mi.y,mi.z),this}setFromPoints(e){let t=this.getAttribute(`position`);if(t===void 0){let t=[];for(let n=0,r=e.length;n<r;n++){let r=e[n];t.push(r.x,r.y,r.z||0)}this.setAttribute(`position`,new oi(t,3))}else{let n=Math.min(e.length,t.count);for(let r=0;r<n;r++){let n=e[r];t.setXYZ(r,n.x,n.y,n.z||0)}e.length>t.count&&B(`BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry.`),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new zr);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute)V(`BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.`,this),this.boundingBox.set(new W(-1/0,-1/0,-1/0),new W(1/0,1/0,1/0));else{if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let e=0,n=t.length;e<n;e++){let n=t[e];hi.setFromBufferAttribute(n),this.morphTargetsRelative?(_i.addVectors(this.boundingBox.min,hi.min),this.boundingBox.expandByPoint(_i),_i.addVectors(this.boundingBox.max,hi.max),this.boundingBox.expandByPoint(_i)):(this.boundingBox.expandByPoint(hi.min),this.boundingBox.expandByPoint(hi.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&V(`BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.`,this)}}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new ui);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute)V(`BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.`,this),this.boundingSphere.set(new W,1/0);else if(e){let n=this.boundingSphere.center;if(hi.setFromBufferAttribute(e),t)for(let e=0,n=t.length;e<n;e++){let n=t[e];gi.setFromBufferAttribute(n),this.morphTargetsRelative?(_i.addVectors(hi.min,gi.min),hi.expandByPoint(_i),_i.addVectors(hi.max,gi.max),hi.expandByPoint(_i)):(hi.expandByPoint(gi.min),hi.expandByPoint(gi.max))}hi.getCenter(n);let r=0;for(let t=0,i=e.count;t<i;t++)_i.fromBufferAttribute(e,t),r=Math.max(r,n.distanceToSquared(_i));if(t)for(let i=0,a=t.length;i<a;i++){let a=t[i],o=this.morphTargetsRelative;for(let t=0,i=a.count;t<i;t++)_i.fromBufferAttribute(a,t),o&&(mi.fromBufferAttribute(e,t),_i.add(mi)),r=Math.max(r,n.distanceToSquared(_i))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&V(`BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.`,this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){V(`BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)`);return}let n=t.position,r=t.normal,i=t.uv,a=this.getAttribute(`tangent`);(a===void 0||a.count!==n.count)&&(a=new ri(new Float32Array(4*n.count),4),this.setAttribute(`tangent`,a));let o=[],s=[],c=new Uint8Array(n.count);for(let e=0;e<n.count;e++)o[e]=new W,s[e]=new W;let l=new W,u=new W,d=new W,f=new U,p=new U,m=new U,h=new W,g=new W;function _(e,t,r){c[e]=c[t]=c[r]=1,l.fromBufferAttribute(n,e),u.fromBufferAttribute(n,t),d.fromBufferAttribute(n,r),f.fromBufferAttribute(i,e),p.fromBufferAttribute(i,t),m.fromBufferAttribute(i,r),u.sub(l),d.sub(l),p.sub(f),m.sub(f);let a=1/(p.x*m.y-m.x*p.y);isFinite(a)&&(h.copy(u).multiplyScalar(m.y).addScaledVector(d,-p.y).multiplyScalar(a),g.copy(d).multiplyScalar(p.x).addScaledVector(u,-m.x).multiplyScalar(a),o[e].add(h),o[t].add(h),o[r].add(h),s[e].add(g),s[t].add(g),s[r].add(g))}let v=this.groups;v.length===0&&(v=[{start:0,count:e.count}]);for(let t=0,n=v.length;t<n;++t){let n=v[t],r=n.start,i=n.count;for(let t=r,n=r+i;t<n;t+=3)_(e.getX(t+0),e.getX(t+1),e.getX(t+2))}let y=new W,b=new W,x=new W,S=new W;function C(e){x.fromBufferAttribute(r,e),S.copy(x);let t=o[e];y.copy(t),y.sub(x.multiplyScalar(x.dot(t))).normalize(),b.crossVectors(S,t);let n=b.dot(s[e])<0?-1:1;a.setXYZW(e,y.x,y.y,y.z,n)}for(let e=0,t=n.count;e<t;++e)c[e]&&C(e);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute(`position`);if(t!==void 0){let n=this.getAttribute(`normal`);if(n===void 0||n.count!==t.count)n=new ri(new Float32Array(t.count*3),3),this.setAttribute(`normal`,n);else for(let e=0,t=n.count;e<t;e++)n.setXYZ(e,0,0,0);let r=new W,i=new W,a=new W,o=new W,s=new W,c=new W,l=new W,u=new W;if(e)for(let d=0,f=e.count;d<f;d+=3){let f=e.getX(d+0),p=e.getX(d+1),m=e.getX(d+2);r.fromBufferAttribute(t,f),i.fromBufferAttribute(t,p),a.fromBufferAttribute(t,m),l.subVectors(a,i),u.subVectors(r,i),l.cross(u),o.fromBufferAttribute(n,f),s.fromBufferAttribute(n,p),c.fromBufferAttribute(n,m),o.add(l),s.add(l),c.add(l),n.setXYZ(f,o.x,o.y,o.z),n.setXYZ(p,s.x,s.y,s.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let e=0,o=t.count;e<o;e+=3)r.fromBufferAttribute(t,e+0),i.fromBufferAttribute(t,e+1),a.fromBufferAttribute(t,e+2),l.subVectors(a,i),u.subVectors(r,i),l.cross(u),n.setXYZ(e+0,l.x,l.y,l.z),n.setXYZ(e+1,l.x,l.y,l.z),n.setXYZ(e+2,l.x,l.y,l.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)_i.fromBufferAttribute(e,t),_i.normalize(),e.setXYZ(t,_i.x,_i.y,_i.z)}toNonIndexed(){function t(e,t){let n=e.array,r=e.itemSize,i=e.normalized,a=new n.constructor(t.length*r),o=0,s=0;for(let i=0,c=t.length;i<c;i++){o=e.isInterleavedBufferAttribute?t[i]*e.data.stride+e.offset:t[i]*r;for(let e=0;e<r;e++)a[s++]=n[o++]}return new ri(a,r,i)}if(this.index===null)return B(`BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed.`),this;let n=new e,r=this.index.array,i=this.attributes;for(let e in i){let a=t(i[e],r);n.setAttribute(e,a)}let a=this.morphAttributes;for(let e in a){let i=[],o=a[e];for(let e=0,n=o.length;e<n;e++){let n=t(o[e],r);i.push(n)}n.morphAttributes[e]=i}n.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let e=0,t=o.length;e<t;e++){let t=o[e];n.addGroup(t.start,t.count,t.materialIndex)}return n}toJSON(){let e={metadata:{version:4.7,type:`BufferGeometry`,generator:`BufferGeometry.toJSON`}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?`BufferGeometry`:this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let t=this.parameters;for(let n in t)t[n]!==void 0&&(e[n]=t[n]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let t in n){let r=n[t];e.data.attributes[t]=r.toJSON(e.data)}let r={},i=!1;for(let t in this.morphAttributes){let n=this.morphAttributes[t],a=[];for(let t=0,r=n.length;t<r;t++){let r=n[t];a.push(r.toJSON(e.data))}a.length>0&&(r[t]=a,i=!0)}i&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let r=e.attributes;for(let e in r){let n=r[e];this.setAttribute(e,n.clone(t))}let i=e.morphAttributes;for(let e in i){let n=[],r=i[e];for(let e=0,i=r.length;e<i;e++)n.push(r[e].clone(t));this.morphAttributes[e]=n}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let e=0,t=a.length;e<t;e++){let t=a[e];this.addGroup(t.start,t.count,t.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let s=e.boundingSphere;return s!==null&&(this.boundingSphere=s.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:`dispose`})}},yi=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e===void 0?0:e.length/t,this.usage=jt,this.updateRanges=[],this.version=0,this.uuid=Yt()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let r=0,i=this.stride;r<i;r++)this.array[e+r]=t.array[n+r];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=bi(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=this.array.slice(0).buffer);let n=new this.array.constructor(e.arrayBuffers[t]),r=new this.constructor(n,this.stride);return r.setUsage(this.usage),r}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=bi(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let n={uuid:this.uuid,buffer:t,type:this.array.constructor.name,stride:this.stride};return n.usage=this.usage,n}};function bi(e){return e.buffer._uuid===void 0&&(e.buffer._uuid=Yt()),e.byteOffset===0&&e.byteLength===e.buffer.byteLength?e.buffer._uuid:e.buffer._uuid+`:`+e.byteOffset+`:`+e.byteLength}var xi=new W,Si=class e{constructor(e,t,n,r=!1){this.isInterleavedBufferAttribute=!0,this.name=``,this.data=e,this.itemSize=t,this.offset=n,this.normalized=r,this._normalizationScale=e===void 0?void 0:hn(e.array)}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)xi.fromBufferAttribute(this,t),xi.applyMatrix4(e),this.setXYZ(t,xi.x,xi.y,xi.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)xi.fromBufferAttribute(this,t),xi.applyNormalMatrix(e),this.setXYZ(t,xi.x,xi.y,xi.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)xi.fromBufferAttribute(this,t),xi.transformDirection(e),this.setXYZ(t,xi.x,xi.y,xi.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=this._denormalize(t)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=this._denormalize(t)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=this._denormalize(t)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=this._denormalize(t)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=r,this}setXYZW(e,t,n,r,i){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r),i=this._normalize(i)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=r,this.data.array[e+3]=i,this}clone(t){if(t===void 0){zt(`InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.`);let e=[];for(let t=0;t<this.count;t++){let n=t*this.data.stride+this.offset;for(let t=0;t<this.itemSize;t++)e.push(this.data.array[n+t])}return new ri(new this.array.constructor(e),this.itemSize,this.normalized)}return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new e(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){zt(`InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.`);let e=[];for(let t=0;t<this.count;t++){let n=t*this.data.stride+this.offset;for(let t=0;t<this.itemSize;t++)e.push(this.data.array[n+t])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(e){let t=this._normalizationScale;return t===void 0?gn(e,this.data.array):Math.max(e/t,-1)}_normalize(e){let t=this._normalizationScale;return t===void 0?_n(e,this.data.array):Math.round(e*t)}},Ci=new W,wi=new W,Ti=new G,Ei=class{constructor(e=new W(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,r){return this.normal.set(e,t,n),this.constant=r,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let r=Ci.subVectors(n,t).cross(wi.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){let r=e.delta(Ci),i=this.normal.dot(r);if(i===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let a=-(e.start.dot(this.normal)+this.constant)/i;return n===!0&&(a<0||a>1)?null:t.copy(e.start).addScaledVector(r,a)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||Ti.getNormalMatrix(e),r=this.coplanarPoint(Ci).applyMatrix4(e),i=this.normal.applyMatrix3(n).normalize();return this.constant=-r.dot(i),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},Di=0,Oi=class extends Wt{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Di++}),this.uuid=Yt(),this.name=``,this.type=`Material`,this.blending=1,this.side=0,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=204,this.blendDst=205,this.blendEquation=100,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new K(0,0,0),this.blendAlpha=0,this.depthFunc=3,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=519,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=At,this.stencilZFail=At,this.stencilZPass=At,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){B(`Material: parameter '${t}' has value of undefined.`);continue}let r=this[t];r===void 0?B(`Material: '${t}' is not a property of THREE.${this.type}.`):r&&r.isColor?r.set(n):r&&r.isVector2&&n&&n.isVector2||r&&r.isEuler&&n&&n.isEuler||r&&r.isVector3&&n&&n.isVector3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e==`string`;t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:`Material`,generator:`Material.toJSON`}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(e=>e.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function r(e){let t=[];for(let n in e){let r=e[n];delete r.metadata,t.push(r)}return t}if(t){let t=r(e.textures),i=r(e.images);t.length>0&&(n.textures=t),i.length>0&&(n.images=i)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new K().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(e=>new Ei().fromJSON(e))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(this.vertexColors=typeof e.vertexColors==`number`?e.vertexColors>0:e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let t=e.normalScale;Array.isArray(t)===!1&&(t=[t,t]),this.normalScale=new U().fromArray(t)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new U().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let e=t.length;n=Array(e);for(let r=0;r!==e;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:`dispose`})}set needsUpdate(e){e===!0&&this.version++}},ki=new W,Ai=new W,ji=new W,Mi=new W,Ni=class{constructor(e=new W,t=new W(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,ki)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=ki.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(ki.copy(this.origin).addScaledVector(this.direction,t),ki.distanceToSquared(e))}distanceSqToSegment(e,t,n,r){Ai.copy(e).add(t).multiplyScalar(.5),ji.copy(t).sub(e).normalize(),Mi.copy(this.origin).sub(Ai);let i=e.distanceTo(t)*.5,a=-this.direction.dot(ji),o=Mi.dot(this.direction),s=-Mi.dot(ji),c=Mi.lengthSq(),l=Math.abs(1-a*a),u,d,f,p;if(l>0){if(u=a*s-o,d=a*o-s,p=i*l,u>=0){if(d>=-p){if(d<=p){let e=1/l;u*=e,d*=e,f=u*(u+a*d+2*o)+d*(a*u+d+2*s)+c}else d=i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c}else d=-i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c}else d<=-p?(u=Math.max(0,-(-a*i+o)),d=u>0?-i:Math.min(Math.max(-i,-s),i),f=-u*u+d*(d+2*s)+c):d<=p?(u=0,d=Math.min(Math.max(-i,-s),i),f=d*(d+2*s)+c):(u=Math.max(0,-(a*i+o)),d=u>0?i:Math.min(Math.max(-i,-s),i),f=-u*u+d*(d+2*s)+c)}else d=a>0?-i:i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),r&&r.copy(Ai).addScaledVector(ji,d),f}intersectSphere(e,t){if(e.radius<0)return null;ki.subVectors(e.center,this.origin);let n=ki.dot(this.direction),r=ki.dot(ki)-n*n,i=e.radius*e.radius;if(r>i)return null;let a=Math.sqrt(i-r),o=n-a,s=n+a;return s<0?null:o<0?this.at(s,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,r,i,a,o,s,c=1/this.direction.x,l=1/this.direction.y,u=1/this.direction.z,d=this.origin;return c>=0?(n=(e.min.x-d.x)*c,r=(e.max.x-d.x)*c):(n=(e.max.x-d.x)*c,r=(e.min.x-d.x)*c),l>=0?(i=(e.min.y-d.y)*l,a=(e.max.y-d.y)*l):(i=(e.max.y-d.y)*l,a=(e.min.y-d.y)*l),n>a||i>r||((i>n||isNaN(n))&&(n=i),(a<r||isNaN(r))&&(r=a),u>=0?(o=(e.min.z-d.z)*u,s=(e.max.z-d.z)*u):(o=(e.max.z-d.z)*u,s=(e.min.z-d.z)*u),n>s||o>r)||((o>n||n!==n)&&(n=o),(s<r||r!==r)&&(r=s),r<0)?null:this.at(n>=0?n:r,t)}intersectsBox(e){return this.intersectBox(e,ki)!==null}intersectTriangle(e,t,n,r,i){let a=this.origin,o=this.direction,s=o.x,c=o.y,l=o.z,u=e.x-a.x,d=e.y-a.y,f=e.z-a.z,p=t.x-a.x,m=t.y-a.y,h=t.z-a.z,g=n.x-a.x,_=n.y-a.y,v=n.z-a.z,y=Math.abs(s),b=Math.abs(c),x=Math.abs(l),S,C,w,T,E,D,O,k,A,j,M,N;if(y>=b&&y>=x?(w=s,D=u,A=p,N=g,s>=0?(S=c,C=l,T=d,E=f,O=m,k=h,j=_,M=v):(S=l,C=c,T=f,E=d,O=h,k=m,j=v,M=_)):b>=x?(w=c,D=d,A=m,N=_,c>=0?(S=l,C=s,T=f,E=u,O=h,k=p,j=v,M=g):(S=s,C=l,T=u,E=f,O=p,k=h,j=g,M=v)):(w=l,D=f,A=h,N=v,l>=0?(S=s,C=c,T=u,E=d,O=p,k=m,j=g,M=_):(S=c,C=s,T=d,E=u,O=m,k=p,j=_,M=g)),w===0)return null;let P=S/w,ee=C/w,F=1/w,te=T-P*D,ne=E-ee*D,re=O-P*A,ie=k-ee*A,ae=j-P*N,oe=M-ee*N,se=ae*ie-oe*re,ce=te*oe-ne*ae,le=re*ne-ie*te;if(r){if(se<0||ce<0||le<0)return null}else if((se<0||ce<0||le<0)&&(se>0||ce>0||le>0))return null;let ue=se+ce+le;if(ue===0)return null;let de=F*(se*D+ce*A+le*N);return(ue>0?de<0:de>0)?null:this.at(de/ue,i)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Pi=class extends Oi{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type=`MeshBasicMaterial`,this.color=new K(0xffffff),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Qn,this.combine=0,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap=`round`,this.wireframeLinejoin=`round`,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},Fi=new Hn,Ii=new Ni,Li=new ui,Ri=new W,zi=new W,Bi=new W,Vi=new W,Hi=new W,Ui=new W,Wi=new W,Gi=new W,Ki=class extends hr{constructor(e=new vi,t=new Pi){super(),this.isMesh=!0,this.type=`Mesh`,this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.morphTargetInfluences=e.morphTargetInfluences===void 0?void 0:e.morphTargetInfluences.slice(),this.morphTargetDictionary=e.morphTargetDictionary===void 0?void 0:Object.assign({},e.morphTargetDictionary),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let n=e[t[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let e=0,t=n.length;e<t;e++){let t=n[e].name||String(e);this.morphTargetInfluences.push(0),this.morphTargetDictionary[t]=e}}}}getVertexPosition(e,t){let n=this.geometry,r=n.attributes.position,i=n.morphAttributes.position,a=n.morphTargetsRelative;t.fromBufferAttribute(r,e);let o=this.morphTargetInfluences;if(i&&o){Ui.set(0,0,0);for(let n=0,r=i.length;n<r;n++){let r=o[n],s=i[n];r!==0&&(Hi.fromBufferAttribute(s,e),a?Ui.addScaledVector(Hi,r):Ui.addScaledVector(Hi.sub(t),r))}t.add(Ui)}return t}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,r=this.material,i=this.matrixWorld;r!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Li.copy(n.boundingSphere),Li.applyMatrix4(i),Ii.copy(e.ray).recast(e.near),Li.containsPoint(Ii.origin)===!1&&(Ii.intersectSphere(Li,Ri)===null||Ii.origin.distanceToSquared(Ri)>(e.far-e.near)**2)||(Fi.copy(i).invert(),Ii.copy(e.ray).applyMatrix4(Fi),(n.boundingBox===null||Ii.intersectsBox(n.boundingBox)!==!1)&&this._computeIntersections(e,t,Ii)))}_computeIntersections(e,t,n){let r,i=this.geometry,a=this.material,o=i.index,s=i.attributes.position,c=i.attributes.uv,l=i.attributes.uv1,u=i.attributes.normal,d=i.groups,f=i.drawRange;if(o!==null){if(Array.isArray(a))for(let i=0,s=d.length;i<s;i++){let s=d[i],p=a[s.materialIndex],m=Math.max(s.start,f.start),h=Math.min(o.count,Math.min(s.start+s.count,f.start+f.count));for(let i=m,a=h;i<a;i+=3){let a=o.getX(i),d=o.getX(i+1),f=o.getX(i+2);r=Ji(this,p,e,n,c,l,u,a,d,f),r&&(r.faceIndex=Math.floor(i/3),r.face.materialIndex=s.materialIndex,t.push(r))}}else{let i=Math.max(0,f.start),s=Math.min(o.count,f.start+f.count);for(let d=i,f=s;d<f;d+=3){let i=o.getX(d),s=o.getX(d+1),f=o.getX(d+2);r=Ji(this,a,e,n,c,l,u,i,s,f),r&&(r.faceIndex=Math.floor(d/3),t.push(r))}}}else if(s!==void 0){if(Array.isArray(a))for(let i=0,o=d.length;i<o;i++){let o=d[i],p=a[o.materialIndex],m=Math.max(o.start,f.start),h=Math.min(s.count,Math.min(o.start+o.count,f.start+f.count));for(let i=m,a=h;i<a;i+=3){let a=i,s=i+1,d=i+2;r=Ji(this,p,e,n,c,l,u,a,s,d),r&&(r.faceIndex=Math.floor(i/3),r.face.materialIndex=o.materialIndex,t.push(r))}}else{let i=Math.max(0,f.start),o=Math.min(s.count,f.start+f.count);for(let s=i,d=o;s<d;s+=3){let i=s,o=s+1,d=s+2;r=Ji(this,a,e,n,c,l,u,i,o,d),r&&(r.faceIndex=Math.floor(s/3),t.push(r))}}}}};function qi(e,t,n,r,i,a,o,s){let c;if(c=t.side===1?r.intersectTriangle(o,a,i,!0,s):r.intersectTriangle(i,a,o,t.side===0,s),c===null)return null;Gi.copy(s),Gi.applyMatrix4(e.matrixWorld);let l=n.ray.origin.distanceTo(Gi);return l<n.near||l>n.far?null:{distance:l,point:Gi.clone(),object:e}}function Ji(e,t,n,r,i,a,o,s,c,l){e.getVertexPosition(s,zi),e.getVertexPosition(c,Bi),e.getVertexPosition(l,Vi);let u=qi(e,t,n,r,zi,Bi,Vi,Wi);if(u){let e=new W;Rr.getBarycoord(Wi,zi,Bi,Vi,e),i&&(u.uv=Rr.getInterpolatedAttribute(i,s,c,l,e,new U)),a&&(u.uv1=Rr.getInterpolatedAttribute(a,s,c,l,e,new U)),o&&(u.normal=Rr.getInterpolatedAttribute(o,s,c,l,e,new W),u.normal.dot(r.direction)>0&&u.normal.multiplyScalar(-1));let t={a:s,b:c,c:l,normal:new W,materialIndex:0};Rr.getNormal(zi,Bi,Vi,t.normal),u.face=t,u.barycoord=e}return u}var Yi=class extends In{constructor(e=null,t=1,n=1,r,i,a,o,s,c=de,l=de,u,d){super(null,a,o,s,c,l,r,i,u,d),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},Xi=class extends ri{constructor(e,t,n,r=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=r}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},Zi=new Hn,Qi=new Hn,$i=[],ea=new zr,ta=new Hn,na=new Ki,ra=new ui,ia=class extends Ki{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new Xi(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let e=0;e<n;e++)this.setMatrixAt(e,ta)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new zr),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Zi),ea.copy(e.boundingBox).applyMatrix4(Zi),this.boundingBox.union(ea)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new ui),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Zi),ra.copy(e.boundingSphere).applyMatrix4(Zi),this.boundingSphere.union(ra)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture===null?null:e.morphTexture.clone(),this.instanceColor=e.instanceColor===null?null:e.instanceColor.clone(),this.count=e.count,this.boundingBox=e.boundingBox===null?null:e.boundingBox.clone(),this.boundingSphere=e.boundingSphere===null?null:e.boundingSphere.clone(),this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,r=this.morphTexture.source.data.data,i=e*(n.length+1)+1;for(let e=0;e<n.length;e++)n[e]=r[i+e]}raycast(e,t){let n=this.matrixWorld,r=this.count;if(na.geometry=this.geometry,na.material=this.material,na.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),ra.copy(this.boundingSphere),ra.applyMatrix4(n),e.ray.intersectsSphere(ra)!==!1))for(let i=0;i<r;i++){this.getMatrixAt(i,Zi),Qi.multiplyMatrices(n,Zi),na.matrixWorld=Qi,na.raycast(e,$i);for(let e=0,n=$i.length;e<n;e++){let n=$i[e];n.instanceId=i,n.object=this,t.push(n)}$i.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new Xi(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let n=t.morphTargetInfluences,r=n.length+1;this.morphTexture===null&&(this.morphTexture=new Yi(new Float32Array(r*this.count),r,this.count,L,Ce));let i=this.morphTexture.source.data.data,a=0;for(let e=0;e<n.length;e++)a+=n[e];let o=this.geometry.morphTargetsRelative?1:1-a,s=r*e;return i[s]=o,i.set(n,s+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},aa=new ui,oa=new U(.5,.5),sa=new W,ca=class{constructor(e=new Ei,t=new Ei,n=new Ei,r=new Ei,i=new Ei,a=new Ei){this.planes=[e,t,n,r,i,a]}set(e,t,n,r,i,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(r),o[4].copy(i),o[5].copy(a),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=Nt,n=!1){let r=this.planes,i=e.elements,a=i[0],o=i[1],s=i[2],c=i[3],l=i[4],u=i[5],d=i[6],f=i[7],p=i[8],m=i[9],h=i[10],g=i[11],_=i[12],v=i[13],y=i[14],b=i[15];if(r[0].setComponents(c-a,f-l,g-p,b-_).normalize(),r[1].setComponents(c+a,f+l,g+p,b+_).normalize(),r[2].setComponents(c+o,f+u,g+m,b+v).normalize(),r[3].setComponents(c-o,f-u,g-m,b-v).normalize(),n)r[4].setComponents(s,d,h,y).normalize(),r[5].setComponents(c-s,f-d,g-h,b-y).normalize();else if(r[4].setComponents(c-s,f-d,g-h,b-y).normalize(),t===2e3)r[5].setComponents(c+s,f+d,g+h,b+y).normalize();else if(t===2001)r[5].setComponents(s,d,h,y).normalize();else throw Error(`THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: `+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),aa.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),aa.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(aa)}intersectsSprite(e){return aa.center.set(0,0,0),aa.radius=.7071067811865476+oa.distanceTo(e.center),aa.applyMatrix4(e.matrixWorld),this.intersectsSphere(aa)}intersectsSphere(e){let t=this.planes,n=e.center,r=-e.radius;for(let e=0;e<6;e++)if(t[e].distanceToPoint(n)<r)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let r=t[n];if(sa.x=r.normal.x>0?e.max.x:e.min.x,sa.y=r.normal.y>0?e.max.y:e.min.y,sa.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(sa)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},la=new Hn,ua=class e{constructor(){this.coordinateSystem=Nt,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,n=this._frustums;for(let e=0;e<t.length;e++){let r=t[e];la.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[e]===void 0&&(n[e]=new ca),n[e].setFromProjectionMatrix(la,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,n=e._frustums;for(let r=0;r<e._count;r++)t[r]===void 0&&(t[r]=new ca),t[r].copy(n[r]);return this._count=e._count,this}clone(){return new e().copy(this)}},da=class extends Oi{constructor(e){super(),this.isPointsMaterial=!0,this.type=`PointsMaterial`,this.color=new K(0xffffff),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},fa=new Hn,pa=new Ni,ma=new ui,ha=new W,ga=class extends hr{constructor(e=new vi,t=new da){super(),this.isPoints=!0,this.type=`Points`,this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.morphTargetInfluences=e.morphTargetInfluences===void 0?void 0:e.morphTargetInfluences.slice(),this.morphTargetDictionary=e.morphTargetDictionary===void 0?void 0:Object.assign({},e.morphTargetDictionary),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,r=this.matrixWorld,i=e.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),ma.copy(n.boundingSphere),ma.applyMatrix4(r),ma.radius+=i,e.ray.intersectsSphere(ma)===!1)return;fa.copy(r).invert(),pa.copy(e.ray).applyMatrix4(fa);let o=i/((this.scale.x+this.scale.y+this.scale.z)/3),s=o*o,c=n.index,l=n.attributes.position;if(c!==null){let n=Math.max(0,a.start),i=Math.min(c.count,a.start+a.count);for(let a=n,o=i;a<o;a++){let n=c.getX(a);ha.fromBufferAttribute(l,n),_a(ha,n,s,r,e,t,this)}}else{let n=Math.max(0,a.start),i=Math.min(l.count,a.start+a.count);for(let a=n,o=i;a<o;a++)ha.fromBufferAttribute(l,a),_a(ha,a,s,r,e,t,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let n=e[t[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let e=0,t=n.length;e<t;e++){let t=n[e].name||String(e);this.morphTargetInfluences.push(0),this.morphTargetDictionary[t]=e}}}}};function _a(e,t,n,r,i,a,o){let s=pa.distanceSqToPoint(e);if(s<n){let n=new W;pa.closestPointToPoint(e,n),n.applyMatrix4(r);let c=i.ray.origin.distanceTo(n);if(c<i.near||c>i.far)return;a.push({distance:c,distanceToRay:Math.sqrt(s),point:n,index:t,face:null,faceIndex:null,barycoord:null,object:o})}}var va=class extends In{constructor(e=[],t=301,n,r,i,a,o,s,c,l){super(e,t,n,r,i,a,o,s,c,l),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},ya=class extends In{constructor(e,t,n,r,i,a,o,s,c){super(e,t,n,r,i,a,o,s,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},ba=class extends In{constructor(e,t,n=Se,r,i,a,o=de,s=de,c,l=Me,u=1){if(l!==1026&&l!==1027)throw Error(`THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat`);super({width:e,height:t,depth:u},r,i,a,o,s,l,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Mn(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},xa=class extends ba{constructor(e,t=Se,n=301,r,i,a=de,o=de,s,c=Me){let l={width:e,height:e,depth:1},u=[l,l,l,l,l,l];super(e,e,t,n,r,i,a,o,s,c),this.image=u,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},Sa=class extends In{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},Ca=class e extends vi{constructor(e=1,t=1,n=1,r=1,i=1,a=1){super(),this.type=`BoxGeometry`,this.parameters={width:e,height:t,depth:n,widthSegments:r,heightSegments:i,depthSegments:a};let o=this;r=Math.floor(r),i=Math.floor(i),a=Math.floor(a);let s=[],c=[],l=[],u=[],d=0,f=0;p(`z`,`y`,`x`,-1,-1,n,t,e,a,i,0),p(`z`,`y`,`x`,1,-1,n,t,-e,a,i,1),p(`x`,`z`,`y`,1,1,e,n,t,r,a,2),p(`x`,`z`,`y`,1,-1,e,n,-t,r,a,3),p(`x`,`y`,`z`,1,-1,e,t,n,r,i,4),p(`x`,`y`,`z`,-1,-1,e,t,-n,r,i,5),this.setIndex(s),this.setAttribute(`position`,new oi(c,3)),this.setAttribute(`normal`,new oi(l,3)),this.setAttribute(`uv`,new oi(u,2));function p(e,t,n,r,i,a,p,m,h,g,_){let v=a/h,y=p/g,b=a/2,x=p/2,S=m/2,C=h+1,w=g+1,T=0,E=0,D=new W;for(let a=0;a<w;a++){let o=a*y-x;for(let s=0;s<C;s++)D[e]=(s*v-b)*r,D[t]=o*i,D[n]=S,c.push(D.x,D.y,D.z),D[e]=0,D[t]=0,D[n]=m>0?1:-1,l.push(D.x,D.y,D.z),u.push(s/h),u.push(1-a/g),T+=1}for(let e=0;e<g;e++)for(let t=0;t<h;t++){let n=d+t+C*e,r=d+t+C*(e+1),i=d+(t+1)+C*(e+1),a=d+(t+1)+C*e;s.push(n,r,a),s.push(r,i,a),E+=6}o.addGroup(f,E,_),f+=E,d+=T}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}},wa=class e extends vi{constructor(e=1,t=1,n=1,r=32,i=1,a=!1,o=0,s=Math.PI*2){super(),this.type=`CylinderGeometry`,this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:r,heightSegments:i,openEnded:a,thetaStart:o,thetaLength:s};let c=this;r=Math.floor(r),i=Math.floor(i);let l=[],u=[],d=[],f=[],p=0,m=[],h=n/2,g=0;_(),a===!1&&(e>0&&v(!0),t>0&&v(!1)),this.setIndex(l),this.setAttribute(`position`,new oi(u,3)),this.setAttribute(`normal`,new oi(d,3)),this.setAttribute(`uv`,new oi(f,2));function _(){let a=new W,_=new W,v=0,y=(t-e)/n;for(let c=0;c<=i;c++){let l=[],g=c/i,v=g*(t-e)+e;for(let e=0;e<=r;e++){let t=e/r,i=t*s+o,c=Math.sin(i),m=Math.cos(i);_.x=v*c,_.y=-g*n+h,_.z=v*m,u.push(_.x,_.y,_.z),a.set(c,y,m).normalize(),d.push(a.x,a.y,a.z),f.push(t,1-g),l.push(p++)}m.push(l)}for(let n=0;n<r;n++)for(let r=0;r<i;r++){let a=m[r][n],o=m[r+1][n],s=m[r+1][n+1],c=m[r][n+1];(e>0||r!==0)&&(l.push(a,o,c),v+=3),(t>0||r!==i-1)&&(l.push(o,s,c),v+=3)}c.addGroup(g,v,0),g+=v}function v(n){let i=p,a=new U,m=new W,_=0,v=n===!0?e:t,y=n===!0?1:-1;for(let e=1;e<=r;e++)u.push(0,h*y,0),d.push(0,y,0),f.push(.5,.5),p++;let b=p;for(let e=0;e<=r;e++){let t=e/r*s+o,n=Math.cos(t),i=Math.sin(t);m.x=v*i,m.y=h*y,m.z=v*n,u.push(m.x,m.y,m.z),d.push(0,y,0),a.x=n*.5+.5,a.y=i*.5*y+.5,f.push(a.x,a.y),p++}for(let e=0;e<r;e++){let t=i+e,r=b+e;n===!0?l.push(r,r+1,t):l.push(r+1,r,t),_+=3}c.addGroup(g,_,n===!0?1:2),g+=_}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},Ta=class{constructor(){this.type=`Curve`,this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){B(`Curve: .getPoint() not implemented.`)}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,r=this.getPoint(0),i=0;t.push(0);for(let a=1;a<=e;a++)n=this.getPoint(a/e),i+=n.distanceTo(r),t.push(i),r=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let n=this.getLengths(),r=0,i=n.length,a;a=t||e*n[i-1];let o=0,s=i-1,c;for(;o<=s;)if(r=Math.floor(o+(s-o)/2),c=n[r]-a,c<0)o=r+1;else if(c>0)s=r-1;else{s=r;break}if(r=s,n[r]===a)return r/(i-1);let l=n[r],u=n[r+1]-l,d=(a-l)/u;return(r+d)/(i-1)}getTangent(e,t){let n=1e-4,r=e-n,i=e+n;r<0&&(r=0),i>1&&(i=1);let a=this.getPoint(r),o=this.getPoint(i),s=t||(a.isVector2?new U:new W);return s.copy(o).sub(a).normalize(),s}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){let n=new W,r=[],i=[],a=[],o=new W,s=new Hn;for(let t=0;t<=e;t++){let n=t/e;r[t]=this.getTangentAt(n,new W)}i[0]=new W,a[0]=new W;let c=Number.MAX_VALUE,l=Math.abs(r[0].x),u=Math.abs(r[0].y),d=Math.abs(r[0].z);l<=c&&(c=l,n.set(1,0,0)),u<=c&&(c=u,n.set(0,1,0)),d<=c&&n.set(0,0,1),o.crossVectors(r[0],n).normalize(),i[0].crossVectors(r[0],o),a[0].crossVectors(r[0],i[0]);for(let t=1;t<=e;t++){if(i[t]=i[t-1].clone(),a[t]=a[t-1].clone(),o.crossVectors(r[t-1],r[t]),o.length()>2**-52){o.normalize();let e=Math.acos(H(r[t-1].dot(r[t]),-1,1));i[t].applyMatrix4(s.makeRotationAxis(o,e))}a[t].crossVectors(r[t],i[t])}if(t===!0){let t=Math.acos(H(i[0].dot(i[e]),-1,1));t/=e,r[0].dot(o.crossVectors(i[0],i[e]))>0&&(t=-t);for(let n=1;n<=e;n++)i[n].applyMatrix4(s.makeRotationAxis(r[n],t*n)),a[n].crossVectors(r[n],i[n])}return{tangents:r,normals:i,binormals:a}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let e={metadata:{version:4.7,type:`Curve`,generator:`Curve.toJSON`}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}},Ea=class extends Ta{constructor(e=0,t=0,n=1,r=1,i=0,a=Math.PI*2,o=!1,s=0){super(),this.isEllipseCurve=!0,this.type=`EllipseCurve`,this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=r,this.aStartAngle=i,this.aEndAngle=a,this.aClockwise=o,this.aRotation=s}getPoint(e,t=new U){let n=t,r=Math.PI*2,i=this.aEndAngle-this.aStartAngle,a=Math.abs(i)<2**-52;for(;i<0;)i+=r;for(;i>r;)i-=r;i<2**-52&&(i=a?0:r),this.aClockwise===!0&&!a&&(i===r?i=-r:i-=r);let o=this.aStartAngle+e*i,s=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let e=Math.cos(this.aRotation),t=Math.sin(this.aRotation),n=s-this.aX,r=c-this.aY;s=n*e-r*t+this.aX,c=n*t+r*e+this.aY}return n.set(s,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},Da=class extends Ea{constructor(e,t,n,r,i,a){super(e,t,n,n,r,i,a),this.isArcCurve=!0,this.type=`ArcCurve`}};function Oa(){let e=0,t=0,n=0,r=0;function i(i,a,o,s){e=i,t=o,n=-3*i+3*a-2*o-s,r=2*i-2*a+o+s}return{initCatmullRom:function(e,t,n,r,a){i(t,n,a*(n-e),a*(r-t))},initNonuniformCatmullRom:function(e,t,n,r,a,o,s){let c=(t-e)/a-(n-e)/(a+o)+(n-t)/o,l=(n-t)/o-(r-t)/(o+s)+(r-n)/s;c*=o,l*=o,i(t,n,c,l)},calc:function(i){let a=i*i,o=a*i;return e+t*i+n*a+r*o}}}var ka=new W,Aa=new W,ja=new Oa,Ma=new Oa,Na=new Oa,Pa=class extends Ta{constructor(e=[],t=!1,n=`centripetal`,r=.5){super(),this.isCatmullRomCurve3=!0,this.type=`CatmullRomCurve3`,this.points=e,this.closed=t,this.curveType=n,this.tension=r}getPoint(e,t=new W){let n=t,r=this.points,i=r.length,a=(i-+!this.closed)*e,o=Math.floor(a),s=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/i)+1)*i:s===0&&o===i-1&&(o=i-2,s=1);let c,l;this.closed||o>0?c=r[(o-1)%i]:(Aa.subVectors(r[0],r[1]).add(r[0]),c=Aa);let u=r[o%i],d=r[(o+1)%i];if(this.closed||o+2<i?l=r[(o+2)%i]:(ka.subVectors(r[i-1],r[i-2]).add(r[i-1]),l=ka),this.curveType===`centripetal`||this.curveType===`chordal`){let e=this.curveType===`chordal`?.5:.25,t=c.distanceToSquared(u)**+e,n=u.distanceToSquared(d)**+e,r=d.distanceToSquared(l)**+e;n<1e-4&&(n=1),t<1e-4&&(t=n),r<1e-4&&(r=n),ja.initNonuniformCatmullRom(c.x,u.x,d.x,l.x,t,n,r),Ma.initNonuniformCatmullRom(c.y,u.y,d.y,l.y,t,n,r),Na.initNonuniformCatmullRom(c.z,u.z,d.z,l.z,t,n,r)}else this.curveType===`catmullrom`&&(ja.initCatmullRom(c.x,u.x,d.x,l.x,this.tension),Ma.initCatmullRom(c.y,u.y,d.y,l.y,this.tension),Na.initCatmullRom(c.z,u.z,d.z,l.z,this.tension));return n.set(ja.calc(s),Ma.calc(s),Na.calc(s)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let n=e.points[t];this.points.push(n.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let n=this.points[t];e.points.push(n.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let n=e.points[t];this.points.push(new W().fromArray(n))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function Fa(e,t,n,r,i){let a=(r-t)*.5,o=(i-n)*.5,s=e*e,c=e*s;return(2*n-2*r+a+o)*c+(-3*n+3*r-2*a-o)*s+a*e+n}function Ia(e,t){let n=1-e;return n*n*t}function La(e,t){return 2*(1-e)*e*t}function Ra(e,t){return e*e*t}function za(e,t,n,r){return Ia(e,t)+La(e,n)+Ra(e,r)}function Ba(e,t){let n=1-e;return n*n*n*t}function Va(e,t){let n=1-e;return 3*n*n*e*t}function Ha(e,t){return 3*(1-e)*e*e*t}function Ua(e,t){return e*e*e*t}function Wa(e,t,n,r,i){return Ba(e,t)+Va(e,n)+Ha(e,r)+Ua(e,i)}var Ga=class extends Ta{constructor(e=new U,t=new U,n=new U,r=new U){super(),this.isCubicBezierCurve=!0,this.type=`CubicBezierCurve`,this.v0=e,this.v1=t,this.v2=n,this.v3=r}getPoint(e,t=new U){let n=t,r=this.v0,i=this.v1,a=this.v2,o=this.v3;return n.set(Wa(e,r.x,i.x,a.x,o.x),Wa(e,r.y,i.y,a.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Ka=class extends Ta{constructor(e=new W,t=new W,n=new W,r=new W){super(),this.isCubicBezierCurve3=!0,this.type=`CubicBezierCurve3`,this.v0=e,this.v1=t,this.v2=n,this.v3=r}getPoint(e,t=new W){let n=t,r=this.v0,i=this.v1,a=this.v2,o=this.v3;return n.set(Wa(e,r.x,i.x,a.x,o.x),Wa(e,r.y,i.y,a.y,o.y),Wa(e,r.z,i.z,a.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},qa=class extends Ta{constructor(e=new U,t=new U){super(),this.isLineCurve=!0,this.type=`LineCurve`,this.v1=e,this.v2=t}getPoint(e,t=new U){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new U){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Ja=class extends Ta{constructor(e=new W,t=new W){super(),this.isLineCurve3=!0,this.type=`LineCurve3`,this.v1=e,this.v2=t}getPoint(e,t=new W){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new W){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Ya=class extends Ta{constructor(e=new U,t=new U,n=new U){super(),this.isQuadraticBezierCurve=!0,this.type=`QuadraticBezierCurve`,this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new U){let n=t,r=this.v0,i=this.v1,a=this.v2;return n.set(za(e,r.x,i.x,a.x),za(e,r.y,i.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Xa=class extends Ta{constructor(e=new W,t=new W,n=new W){super(),this.isQuadraticBezierCurve3=!0,this.type=`QuadraticBezierCurve3`,this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new W){let n=t,r=this.v0,i=this.v1,a=this.v2;return n.set(za(e,r.x,i.x,a.x),za(e,r.y,i.y,a.y),za(e,r.z,i.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Za=class extends Ta{constructor(e=[]){super(),this.isSplineCurve=!0,this.type=`SplineCurve`,this.points=e}getPoint(e,t=new U){let n=t,r=this.points,i=(r.length-1)*e,a=Math.floor(i),o=i-a,s=r[a===0?a:a-1],c=r[a],l=r[a>r.length-2?r.length-1:a+1],u=r[a>r.length-3?r.length-1:a+2];return n.set(Fa(o,s.x,c.x,l.x,u.x),Fa(o,s.y,c.y,l.y,u.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let n=e.points[t];this.points.push(n.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let n=this.points[t];e.points.push(n.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let n=e.points[t];this.points.push(new U().fromArray(n))}return this}},Qa=Object.freeze({__proto__:null,ArcCurve:Da,CatmullRomCurve3:Pa,CubicBezierCurve:Ga,CubicBezierCurve3:Ka,EllipseCurve:Ea,LineCurve:qa,LineCurve3:Ja,QuadraticBezierCurve:Ya,QuadraticBezierCurve3:Xa,SplineCurve:Za}),$a=class extends Ta{constructor(){super(),this.type=`CurvePath`,this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let n=e.isVector2===!0?`LineCurve`:`LineCurve3`;this.curves.push(new Qa[n](t,e))}return this}getPoint(e,t){let n=e*this.getLength(),r=this.getCurveLengths(),i=0;for(;i<r.length;){if(r[i]>=n){let e=r[i]-n,a=this.curves[i],o=a.getLength(),s=o===0?0:1-e/o;return a.getPointAt(s,t)}i++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let n=0,r=this.curves.length;n<r;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],n;for(let r=0,i=this.curves;r<i.length;r++){let a=i[r],o=a.isEllipseCurve?e*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?e*a.points.length:e,s=a.getPoints(o);for(let e=0;e<s.length;e++){let r=s[e];n&&n.equals(r)||(t.push(r),n=r)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let n=e.curves[t];this.curves.push(n.clone())}return this.autoClose=e.autoClose,this.cacheLengths=null,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){let n=this.curves[t];e.curves.push(n.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let n=e.curves[t];this.curves.push(new Qa[n.type]().fromJSON(n))}return this.cacheLengths=null,this}},eo=class extends $a{constructor(e){super(),this.type=`Path`,this.currentPoint=new U,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let n=new qa(this.currentPoint.clone(),new U(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,r){let i=new Ya(this.currentPoint.clone(),new U(e,t),new U(n,r));return this.curves.push(i),this.currentPoint.set(n,r),this}bezierCurveTo(e,t,n,r,i,a){let o=new Ga(this.currentPoint.clone(),new U(e,t),new U(n,r),new U(i,a));return this.curves.push(o),this.currentPoint.set(i,a),this}splineThru(e){let t=new Za([this.currentPoint.clone()].concat(e));return this.curves.push(t),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,r,i,a){let o=this.currentPoint.x,s=this.currentPoint.y;return this.absarc(e+o,t+s,n,r,i,a),this}absarc(e,t,n,r,i,a){return this.absellipse(e,t,n,n,r,i,a),this}ellipse(e,t,n,r,i,a,o,s){let c=this.currentPoint.x,l=this.currentPoint.y;return this.absellipse(e+c,t+l,n,r,i,a,o,s),this}absellipse(e,t,n,r,i,a,o,s){let c=new Ea(e,t,n,r,i,a,o,s);if(this.curves.length>0){let e=c.getPoint(0);e.equals(this.currentPoint)||this.lineTo(e.x,e.y)}this.curves.push(c);let l=c.getPoint(1);return this.currentPoint.copy(l),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},to=class extends eo{constructor(e){super(e),this.uuid=Yt(),this.type=`Shape`,this.holes=[]}getPointsHoles(e){let t=[];for(let n=0,r=this.holes.length;n<r;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let n=e.holes[t];this.holes.push(n.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){let n=this.holes[t];e.holes.push(n.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let n=e.holes[t];this.holes.push(new eo().fromJSON(n))}return this}};function no(e,t,n=2){let r=t&&t.length,i=r?t[0]*n:e.length,a=ro(e,0,i,n,!0),o=[];if(!a||a.next===a.prev)return o;let s,c,l;if(r&&(a=uo(e,t,a,n)),e.length>80*n){s=e[0],c=e[1];let t=s,r=c;for(let a=n;a<i;a+=n){let n=e[a],i=e[a+1];n<s&&(s=n),i<c&&(c=i),n>t&&(t=n),i>r&&(r=i)}l=Math.max(t-s,r-c),l=l===0?0:32767/l}return ao(a,o,n,s,c,l,0),o}function ro(e,t,n,r,i){let a;if(i===Fo(e,t,n,r)>0)for(let i=t;i<n;i+=r)a=Mo(i/r|0,e[i],e[i+1],a);else for(let i=n-r;i>=t;i-=r)a=Mo(i/r|0,e[i],e[i+1],a);return a&&wo(a,a.next)&&(No(a),a=a.next),a}function io(e,t){if(!e)return e;t||=e;let n=e,r;do if(r=!1,!n.steiner&&(wo(n,n.next)||Co(n.prev,n,n.next)===0)){if(No(n),n=t=n.prev,n===n.next)break;r=!0}else n=n.next;while(r||n!==t);return t}function ao(e,t,n,r,i,a,o){if(!e)return;!o&&a&&go(e,r,i,a);let s=e;for(;e.prev!==e.next;){let c=e.prev,l=e.next;if(a?so(e,r,i,a):oo(e))t.push(c.i,e.i,l.i),No(e),e=l.next,s=l.next;else if(e=l,e===s){o?o===1?(e=co(io(e),t),ao(e,t,n,r,i,a,2)):o===2&&lo(e,t,n,r,i,a):ao(io(e),t,n,r,i,a,1);break}}}function oo(e){let t=e.prev,n=e,r=e.next;if(Co(t,n,r)>=0)return!1;let i=t.x,a=n.x,o=r.x,s=t.y,c=n.y,l=r.y,u=Math.min(i,a,o),d=Math.min(s,c,l),f=Math.max(i,a,o),p=Math.max(s,c,l),m=r.next;for(;m!==t;){if(m.x>=u&&m.x<=f&&m.y>=d&&m.y<=p&&xo(i,s,a,c,o,l,m.x,m.y)&&Co(m.prev,m,m.next)>=0)return!1;m=m.next}return!0}function so(e,t,n,r){let i=e.prev,a=e,o=e.next;if(Co(i,a,o)>=0)return!1;let s=i.x,c=a.x,l=o.x,u=i.y,d=a.y,f=o.y,p=Math.min(s,c,l),m=Math.min(u,d,f),h=Math.max(s,c,l),g=Math.max(u,d,f),_=vo(p,m,t,n,r),v=vo(h,g,t,n,r),y=e.prevZ,b=e.nextZ;for(;y&&y.z>=_&&b&&b.z<=v;){if(y.x>=p&&y.x<=h&&y.y>=m&&y.y<=g&&y!==i&&y!==o&&xo(s,u,c,d,l,f,y.x,y.y)&&Co(y.prev,y,y.next)>=0||(y=y.prevZ,b.x>=p&&b.x<=h&&b.y>=m&&b.y<=g&&b!==i&&b!==o&&xo(s,u,c,d,l,f,b.x,b.y)&&Co(b.prev,b,b.next)>=0))return!1;b=b.nextZ}for(;y&&y.z>=_;){if(y.x>=p&&y.x<=h&&y.y>=m&&y.y<=g&&y!==i&&y!==o&&xo(s,u,c,d,l,f,y.x,y.y)&&Co(y.prev,y,y.next)>=0)return!1;y=y.prevZ}for(;b&&b.z<=v;){if(b.x>=p&&b.x<=h&&b.y>=m&&b.y<=g&&b!==i&&b!==o&&xo(s,u,c,d,l,f,b.x,b.y)&&Co(b.prev,b,b.next)>=0)return!1;b=b.nextZ}return!0}function co(e,t){let n=e;do{let r=n.prev,i=n.next.next;!wo(r,i)&&To(r,n,n.next,i)&&ko(r,i)&&ko(i,r)&&(t.push(r.i,n.i,i.i),No(n),No(n.next),n=e=i),n=n.next}while(n!==e);return io(n)}function lo(e,t,n,r,i,a){let o=e;do{let e=o.next.next;for(;e!==o.prev;){if(o.i!==e.i&&So(o,e)){let s=jo(o,e);o=io(o,o.next),s=io(s,s.next),ao(o,t,n,r,i,a,0),ao(s,t,n,r,i,a,0);return}e=e.next}o=o.next}while(o!==e)}function uo(e,t,n,r){let i=[];for(let n=0,a=t.length;n<a;n++){let o=ro(e,t[n]*r,n<a-1?t[n+1]*r:e.length,r,!1);o===o.next&&(o.steiner=!0),i.push(yo(o))}i.sort(fo);for(let e=0;e<i.length;e++)n=po(i[e],n);return n}function fo(e,t){let n=e.x-t.x;return n===0&&(n=e.y-t.y,n===0&&(n=(e.next.y-e.y)/(e.next.x-e.x)-(t.next.y-t.y)/(t.next.x-t.x))),n}function po(e,t){let n=mo(e,t);if(!n)return t;let r=jo(n,e);return io(r,r.next),io(n,n.next)}function mo(e,t){let n=t,r=e.x,i=e.y,a=-1/0,o;if(wo(e,n))return n;do{if(wo(e,n.next))return n.next;if(i<=n.y&&i>=n.next.y&&n.next.y!==n.y){let e=n.x+(i-n.y)*(n.next.x-n.x)/(n.next.y-n.y);if(e<=r&&e>a&&(a=e,o=n.x<n.next.x?n:n.next,e===r))return o}n=n.next}while(n!==t);if(!o)return null;let s=o,c=o.x,l=o.y,u=1/0;n=o;do{if(r>=n.x&&n.x>=c&&r!==n.x&&bo(i<l?r:a,i,c,l,i<l?a:r,i,n.x,n.y)){let t=Math.abs(i-n.y)/(r-n.x);ko(n,e)&&(t<u||t===u&&(n.x>o.x||n.x===o.x&&ho(o,n)))&&(o=n,u=t)}n=n.next}while(n!==s);return o}function ho(e,t){return Co(e.prev,e,t.prev)<0&&Co(t.next,e,e.next)<0}function go(e,t,n,r){let i=e;do i.z===0&&(i.z=vo(i.x,i.y,t,n,r)),i.prevZ=i.prev,i.nextZ=i.next,i=i.next;while(i!==e);i.prevZ.nextZ=null,i.prevZ=null,_o(i)}function _o(e){let t,n=1;do{let r=e,i;e=null;let a=null;for(t=0;r;){t++;let o=r,s=0;for(let e=0;e<n&&(s++,o=o.nextZ,o);e++);let c=n;for(;s>0||c>0&&o;)s!==0&&(c===0||!o||r.z<=o.z)?(i=r,r=r.nextZ,s--):(i=o,o=o.nextZ,c--),a?a.nextZ=i:e=i,i.prevZ=a,a=i;r=o}a.nextZ=null,n*=2}while(t>1);return e}function vo(e,t,n,r,i){return e=(e-n)*i|0,t=(t-r)*i|0,e=(e|e<<8)&0xff00ff,e=(e|e<<4)&0xf0f0f0f,e=(e|e<<2)&858993459,e=(e|e<<1)&0x55555555,t=(t|t<<8)&0xff00ff,t=(t|t<<4)&0xf0f0f0f,t=(t|t<<2)&858993459,t=(t|t<<1)&0x55555555,e|t<<1}function yo(e){let t=e,n=e;do(t.x<n.x||t.x===n.x&&t.y<n.y)&&(n=t),t=t.next;while(t!==e);return n}function bo(e,t,n,r,i,a,o,s){return(i-o)*(t-s)>=(e-o)*(a-s)&&(e-o)*(r-s)>=(n-o)*(t-s)&&(n-o)*(a-s)>=(i-o)*(r-s)}function xo(e,t,n,r,i,a,o,s){return(e!==o||t!==s)&&bo(e,t,n,r,i,a,o,s)}function So(e,t){return e.next.i!==t.i&&e.prev.i!==t.i&&!Oo(e,t)&&(ko(e,t)&&ko(t,e)&&Ao(e,t)&&(Co(e.prev,e,t.prev)||Co(e,t.prev,t))||wo(e,t)&&Co(e.prev,e,e.next)>0&&Co(t.prev,t,t.next)>0)}function Co(e,t,n){return(t.y-e.y)*(n.x-t.x)-(t.x-e.x)*(n.y-t.y)}function wo(e,t){return e.x===t.x&&e.y===t.y}function To(e,t,n,r){let i=Do(Co(e,t,n)),a=Do(Co(e,t,r)),o=Do(Co(n,r,e)),s=Do(Co(n,r,t));return!!(i!==a&&o!==s||i===0&&Eo(e,n,t)||a===0&&Eo(e,r,t)||o===0&&Eo(n,e,r)||s===0&&Eo(n,t,r))}function Eo(e,t,n){return t.x<=Math.max(e.x,n.x)&&t.x>=Math.min(e.x,n.x)&&t.y<=Math.max(e.y,n.y)&&t.y>=Math.min(e.y,n.y)}function Do(e){return e>0?1:e<0?-1:0}function Oo(e,t){let n=e;do{if(n.i!==e.i&&n.next.i!==e.i&&n.i!==t.i&&n.next.i!==t.i&&To(n,n.next,e,t))return!0;n=n.next}while(n!==e);return!1}function ko(e,t){return Co(e.prev,e,e.next)<0?Co(e,t,e.next)>=0&&Co(e,e.prev,t)>=0:Co(e,t,e.prev)<0||Co(e,e.next,t)<0}function Ao(e,t){let n=e,r=!1,i=(e.x+t.x)/2,a=(e.y+t.y)/2;do n.y>a!=n.next.y>a&&n.next.y!==n.y&&i<(n.next.x-n.x)*(a-n.y)/(n.next.y-n.y)+n.x&&(r=!r),n=n.next;while(n!==e);return r}function jo(e,t){let n=Po(e.i,e.x,e.y),r=Po(t.i,t.x,t.y),i=e.next,a=t.prev;return e.next=t,t.prev=e,n.next=i,i.prev=n,r.next=n,n.prev=r,a.next=r,r.prev=a,r}function Mo(e,t,n,r){let i=Po(e,t,n);return r?(i.next=r.next,i.prev=r,r.next.prev=i,r.next=i):(i.prev=i,i.next=i),i}function No(e){e.next.prev=e.prev,e.prev.next=e.next,e.prevZ&&(e.prevZ.nextZ=e.nextZ),e.nextZ&&(e.nextZ.prevZ=e.prevZ)}function Po(e,t,n){return{i:e,x:t,y:n,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function Fo(e,t,n,r){let i=0;for(let a=t,o=n-r;a<n;a+=r)i+=(e[o]-e[a])*(e[a+1]+e[o+1]),o=a;return i}var Io=class{static triangulate(e,t,n=2){return no(e,t,n)}},Lo=class e{static area(e){let t=e.length,n=0;for(let r=t-1,i=0;i<t;r=i++)n+=e[r].x*e[i].y-e[i].x*e[r].y;return n*.5}static isClockWise(t){return e.area(t)<0}static triangulateShape(e,t){let n=[],r=[],i=[];Ro(e),zo(n,e);let a=e.length;t.forEach(Ro);for(let e=0;e<t.length;e++)r.push(a),a+=t[e].length,zo(n,t[e]);let o=Io.triangulate(n,r);for(let e=0;e<o.length;e+=3)i.push(o.slice(e,e+3));return i}};function Ro(e){let t=e.length;t>2&&e[t-1].equals(e[0])&&e.pop()}function zo(e,t){for(let n=0;n<t.length;n++)e.push(t[n].x),e.push(t[n].y)}var Bo=class e extends vi{constructor(e=1,t=1,n=1,r=1){super(),this.type=`PlaneGeometry`,this.parameters={width:e,height:t,widthSegments:n,heightSegments:r};let i=e/2,a=t/2,o=Math.floor(n),s=Math.floor(r),c=o+1,l=s+1,u=e/o,d=t/s,f=[],p=[],m=[],h=[];for(let e=0;e<l;e++){let t=e*d-a;for(let n=0;n<c;n++){let r=n*u-i;p.push(r,-t,0),m.push(0,0,1),h.push(n/o),h.push(1-e/s)}}for(let e=0;e<s;e++)for(let t=0;t<o;t++){let n=t+c*e,r=t+c*(e+1),i=t+1+c*(e+1),a=t+1+c*e;f.push(n,r,a),f.push(r,i,a)}this.setIndex(f),this.setAttribute(`position`,new oi(p,3)),this.setAttribute(`normal`,new oi(m,3)),this.setAttribute(`uv`,new oi(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.width,t.height,t.widthSegments,t.heightSegments)}},Vo=class e extends vi{constructor(e=new to([new U(0,.5),new U(-.5,-.5),new U(.5,-.5)]),t=12){super(),this.type=`ShapeGeometry`,this.parameters={shapes:e,curveSegments:t};let n=[],r=[],i=[],a=[],o=0,s=0;if(Array.isArray(e)===!1)c(e);else for(let t=0;t<e.length;t++)c(e[t]),this.addGroup(o,s,t),o+=s,s=0;this.setIndex(n),this.setAttribute(`position`,new oi(r,3)),this.setAttribute(`normal`,new oi(i,3)),this.setAttribute(`uv`,new oi(a,2));function c(e){let o=r.length/3,c=e.extractPoints(t),l=c.shape,u=c.holes;Lo.isClockWise(l)===!1&&(l=l.reverse());for(let e=0,t=u.length;e<t;e++){let t=u[e];Lo.isClockWise(t)===!0&&(u[e]=t.reverse())}let d=Lo.triangulateShape(l,u);for(let e=0,t=u.length;e<t;e++){let t=u[e];l=l.concat(t)}for(let e=0,t=l.length;e<t;e++){let t=l[e];r.push(t.x,t.y,0),i.push(0,0,1),a.push(t.x,t.y)}for(let e=0,t=d.length;e<t;e++){let t=d[e],r=t[0]+o,i=t[1]+o,a=t[2]+o;n.push(r,i,a),s+=3}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return Ho(this.parameters.shapes,e)}static fromJSON(t,n){let r=[];for(let e=0,i=t.shapes.length;e<i;e++){let i=n[t.shapes[e]];r.push(i)}return new e(r,t.curveSegments)}};function Ho(e,t){if(t.shapes=[],Array.isArray(e))for(let n=0,r=e.length;n<r;n++){let r=e[n];t.shapes.push(r.uuid)}else t.shapes.push(e.uuid);return t}function Uo(e){let t={};for(let n in e){t[n]={};for(let r in e[n]){let i=e[n][r];if(Go(i))i.isRenderTargetTexture?(B(`UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms().`),t[n][r]=null):t[n][r]=i.clone();else if(Array.isArray(i)){if(Go(i[0])){let e=[];for(let t=0,n=i.length;t<n;t++)e[t]=i[t].clone();t[n][r]=e}else t[n][r]=i.slice()}else t[n][r]=i}}return t}function Wo(e){let t={};for(let n=0;n<e.length;n++){let r=Uo(e[n]);for(let e in r)t[e]=r[e]}return t}function Go(e){return e&&(e.isColor||e.isMatrix3||e.isMatrix4||e.isVector2||e.isVector3||e.isVector4||e.isTexture||e.isQuaternion)}function Ko(e){let t=[];for(let n=0;n<e.length;n++)t.push(e[n].clone());return t}function qo(e){let t=e.getRenderTarget();return t===null?e.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:En.workingColorSpace}var Jo={clone:Uo,merge:Wo},Yo=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Xo=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Zo=class extends Oi{constructor(e){super(),this.isShaderMaterial=!0,this.type=`ShaderMaterial`,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Yo,this.fragmentShader=Xo,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Uo(e.uniforms),this.uniformsGroups=Ko(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let n in this.uniforms){let r=this.uniforms[n].value;r&&r.isTexture?t.uniforms[n]={type:`t`,value:r.toJSON(e).uuid}:r&&r.isColor?t.uniforms[n]={type:`c`,value:r.getHex()}:r&&r.isVector2?t.uniforms[n]={type:`v2`,value:r.toArray()}:r&&r.isVector3?t.uniforms[n]={type:`v3`,value:r.toArray()}:r&&r.isVector4?t.uniforms[n]={type:`v4`,value:r.toArray()}:r&&r.isMatrix3?t.uniforms[n]={type:`m3`,value:r.toArray()}:r&&r.isMatrix4?t.uniforms[n]={type:`m4`,value:r.toArray()}:t.uniforms[n]={value:r}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let e in this.extensions)this.extensions[e]===!0&&(n[e]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let n in e.uniforms){let r=e.uniforms[n];switch(this.uniforms[n]={},r.type){case`t`:this.uniforms[n].value=t[r.value]||null;break;case`c`:this.uniforms[n].value=new K().setHex(r.value);break;case`v2`:this.uniforms[n].value=new U().fromArray(r.value);break;case`v3`:this.uniforms[n].value=new W().fromArray(r.value);break;case`v4`:this.uniforms[n].value=new Ln().fromArray(r.value);break;case`m3`:this.uniforms[n].value=new G().fromArray(r.value);break;case`m4`:this.uniforms[n].value=new Hn().fromArray(r.value);break;default:this.uniforms[n].value=r.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let t in e.extensions)this.extensions[t]=e.extensions[t];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},Qo=class extends Zo{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type=`RawShaderMaterial`}},$o=class extends Oi{constructor(e){super(),this.isMeshLambertMaterial=!0,this.type=`MeshLambertMaterial`,this.color=new K(0xffffff),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new K(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new U(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Qn,this.combine=0,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap=`round`,this.wireframeLinejoin=`round`,this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.envMapIntensity=e.envMapIntensity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},es=class extends Oi{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type=`MeshDepthMaterial`,this.depthPacking=Tt,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},ts=class extends Oi{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type=`MeshDistanceMaterial`,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function ns(e,t){return!e||e.constructor===t?e:typeof t.BYTES_PER_ELEMENT==`number`?new t(e):Array.prototype.slice.call(e)}function rs(e){return e!==void 0&&e.inTangents!==void 0&&e.outTangents!==void 0}var is=class{constructor(e,t,n,r){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=r===void 0?new t.constructor(n):r,this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,r=t[n],i=t[n-1];e:{t:{let a;n:{r:if(!(e<r)){for(let a=n+2;;){if(r===void 0){if(e<i)break r;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(i=r,r=t[++n],e<r)break t}a=t.length;break n}if(!(e>=i)){let o=t[1];e<o&&(n=2,i=o);for(let a=n-2;;){if(i===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===a)break;if(r=i,i=t[--n-1],e>=i)break t}a=n,n=0;break n}break e}for(;n<a;){let r=n+a>>>1;e<t[r]?a=r:n=r+1}if(r=t[n],i=t[n-1],i===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(r===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,i,r)}return this.interpolate_(n,i,e,r)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,r=this.valueSize,i=e*r;for(let e=0;e!==r;++e)t[e]=n[i+e];return t}interpolate_(){throw Error(`THREE.Interpolant: Call to abstract method.`)}intervalChanged_(){}},as=class extends is{constructor(e,t,n,r){super(e,t,n,r),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:St,endingEnd:St}}intervalChanged_(e,t,n){let r=this.parameterPositions,i=e-2,a=e+1,o=r[i],s=r[a];if(o===void 0)switch(this.getSettings_().endingStart){case Ct:i=e,o=2*t-n;break;case wt:i=r.length-2,o=t+r[i]-r[i+1];break;default:i=e,o=n}if(s===void 0)switch(this.getSettings_().endingEnd){case Ct:a=e,s=2*n-t;break;case wt:a=1,s=n+r[1]-r[0];break;default:a=e-1,s=t}let c=(n-t)*.5,l=this.valueSize;this._weightPrev=c/(t-o),this._weightNext=c/(s-n),this._offsetPrev=i*l,this._offsetNext=a*l}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,f=this._weightNext,p=(n-t)/(r-t),m=p*p,h=m*p,g=-d*h+2*d*m-d*p,_=(1+d)*h+(-1.5-2*d)*m+(-.5+d)*p+1,v=(-1-f)*h+(1.5+f)*m+.5*p,y=f*h-f*m;for(let e=0;e!==o;++e)i[e]=g*a[l+e]+_*a[c+e]+v*a[s+e]+y*a[u+e];return i}},os=class extends is{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=(n-t)/(r-t),u=1-l;for(let e=0;e!==o;++e)i[e]=a[c+e]*u+a[s+e]*l;return i}},ss=class extends is{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e){return this.copySampleValue_(e-1)}},cs=class extends is{interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=this.inTangents,u=this.outTangents;if(!l||!u){let e=(n-t)/(r-t),l=1-e;for(let t=0;t!==o;++t)i[t]=a[c+t]*l+a[s+t]*e;return i}let d=o*2,f=e-1;for(let p=0;p!==o;++p){let o=a[c+p],m=a[s+p],h=f*d+p*2,g=u[h],_=u[h+1],v=e*d+p*2,y=l[v],b=l[v+1],x=ds(n,t,g,y,r);i[p]=ls(x,o,_,b,m)}return i}};function ls(e,t,n,r,i){let a=1-e;return a*a*a*t+3*a*a*e*n+3*a*e*e*r+e*e*e*i}function us(e,t,n,r,i){let a=1-e;return 3*a*a*(n-t)+6*a*e*(r-n)+3*e*e*(i-r)}function ds(e,t,n,r,i){let a=(e-t)/(i-t);for(let o=0;o<8;o++){let o=ls(a,t,n,r,i)-e;if(Math.abs(o)<1e-10)break;let s=us(a,t,n,r,i);if(Math.abs(s)<1e-10)break;a=Math.max(0,Math.min(1,a-o/s))}return a}var fs=class{constructor(e,t,n,r){if(e===void 0)throw Error(`THREE.KeyframeTrack: track name is undefined`);if(t===void 0||t.length===0)throw Error(`THREE.KeyframeTrack: no keyframes in track named `+e);this.name=e,this.times=ns(t,this.TimeBufferType),this.values=ns(n,this.ValueBufferType),this.setInterpolation(r||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:ns(e.times,Array),values:ns(e.values,Array)};let t=e.getInterpolation();t!==e.DefaultInterpolation&&(n.interpolation=t),rs(e.settings)&&(n.settings={inTangents:ns(e.settings.inTangents,Array),outTangents:ns(e.settings.outTangents,Array)})}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new ss(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new os(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new as(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new cs(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case vt:t=this.InterpolantFactoryMethodDiscrete;break;case yt:t=this.InterpolantFactoryMethodLinear;break;case bt:t=this.InterpolantFactoryMethodSmooth;break;case xt:t=this.InterpolantFactoryMethodBezier}if(t===void 0){let t=`unsupported interpolation for `+this.ValueTypeName+` keyframe track named `+this.name;if(this.createInterpolant===void 0){if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw Error(t)}return B(`KeyframeTrack:`,t),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return vt;case this.InterpolantFactoryMethodLinear:return yt;case this.InterpolantFactoryMethodSmooth:return bt;case this.InterpolantFactoryMethodBezier:return xt}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]+=e;rs(this.settings)&&(ps(this.settings.inTangents,e),ps(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]*=e;rs(this.settings)&&(ms(this.settings.inTangents,e),ms(this.settings.outTangents,e))}return this}trim(e,t){let n=this.times,r=n.length,i=0,a=r-1;for(;i!==r&&n[i]<e;)++i;for(;a!==-1&&n[a]>t;)--a;if(++a,i!==0||a!==r){i>=a&&(a=Math.max(a,1),i=a-1);let e=this.getValueSize();this.times=n.slice(i,a),this.values=this.values.slice(i*e,a*e)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(V(`KeyframeTrack: Invalid value size in track.`,this),e=!1);let n=this.times,r=this.values,i=n.length;i===0&&(V(`KeyframeTrack: Track is empty.`,this),e=!1);let a=null;for(let t=0;t!==i;t++){let r=n[t];if(typeof r==`number`&&isNaN(r)){V(`KeyframeTrack: Time is not a valid number.`,this,t,r),e=!1;break}if(a!==null&&a>r){V(`KeyframeTrack: Out of order keys.`,this,t,r,a),e=!1;break}a=r}if(r!==void 0&&Ft(r))for(let t=0,n=r.length;t!==n;++t){let n=r[t];if(isNaN(n)){V(`KeyframeTrack: Value is not a valid number.`,this,t,n),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),r=this.getInterpolation()===bt,i=e.length-1,a=1;for(let o=1;o<i;++o){let i=!1,s=e[o];if(s!==e[o+1]&&(o!==1||s!==e[0])){if(r)i=!0;else{let e=o*n,r=e-n,a=e+n;for(let o=0;o!==n;++o){let n=t[e+o];if(n!==t[r+o]||n!==t[a+o]){i=!0;break}}}}if(i){if(o!==a){e[a]=e[o];let r=o*n,i=a*n;for(let e=0;e!==n;++e)t[i+e]=t[r+e]}++a}}if(i>0){e[a]=e[i];for(let e=i*n,r=a*n,o=0;o!==n;++o)t[r+o]=t[e+o];++a}return a===e.length?(this.times=e,this.values=t):(this.times=e.slice(0,a),this.values=t.slice(0,a*n)),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=new this.constructor(this.name,e,t);return n.createInterpolant=this.createInterpolant,rs(this.settings)&&(n.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),n}};function ps(e,t){for(let n=0,r=e.length;n!==r;n+=2)e[n]+=t}function ms(e,t){for(let n=0,r=e.length;n!==r;n+=2)e[n]*=t}fs.prototype.ValueTypeName=``,fs.prototype.TimeBufferType=Float32Array,fs.prototype.ValueBufferType=Float32Array,fs.prototype.DefaultInterpolation=yt;var hs=class extends fs{constructor(e,t,n){super(e,t,n)}};hs.prototype.ValueTypeName=`bool`,hs.prototype.ValueBufferType=Array,hs.prototype.DefaultInterpolation=vt,hs.prototype.InterpolantFactoryMethodLinear=void 0,hs.prototype.InterpolantFactoryMethodSmooth=void 0;var gs=class extends fs{constructor(e,t,n,r){super(e,t,n,r)}};gs.prototype.ValueTypeName=`color`;var _s=class extends fs{constructor(e,t,n,r){super(e,t,n,r)}};_s.prototype.ValueTypeName=`number`;var vs=class extends is{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=(n-t)/(r-t),c=e*o;for(let e=c+o;c!==e;c+=4)yn.slerpFlat(i,0,a,c-o,a,c,s);return i}},ys=class extends fs{constructor(e,t,n,r){super(e,t,n,r)}InterpolantFactoryMethodLinear(e){return new vs(this.times,this.values,this.getValueSize(),e)}};ys.prototype.ValueTypeName=`quaternion`,ys.prototype.InterpolantFactoryMethodSmooth=void 0;var bs=class extends fs{constructor(e,t,n){super(e,t,n)}};bs.prototype.ValueTypeName=`string`,bs.prototype.ValueBufferType=Array,bs.prototype.DefaultInterpolation=vt,bs.prototype.InterpolantFactoryMethodLinear=void 0,bs.prototype.InterpolantFactoryMethodSmooth=void 0;var xs=class extends fs{constructor(e,t,n,r){super(e,t,n,r)}};xs.prototype.ValueTypeName=`vector`;var Ss=class extends hr{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type=`Light`,this.color=new K(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}},Cs=class extends Ss{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type=`HemisphereLight`,this.position.copy(hr.DEFAULT_UP),this.updateMatrix(),this.groundColor=new K(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){let t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}},ws=new Hn,Ts=new W,Es=new W,Ds=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new U(512,512),this.mapType=_e,this.map=null,this.mapPass=null,this.matrix=new Hn,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new ca,this._frameExtents=new U(1,1),this._viewportCount=1,this._viewports=[new Ln(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;Ts.setFromMatrixPosition(e.matrixWorld),t.position.copy(Ts),Es.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Es),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,n,r){ws.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),n.setFromProjectionMatrix(ws,e.coordinateSystem,e.reversedDepth);let i=this._frameExtents,a=r?r.z/i.x:1,o=r?r.w/i.y:1,s=r?r.x/i.x:0,c=r?r.y/i.y:0;e.coordinateSystem===2001||e.reversedDepth?t.set(.5*a,0,0,.5*a+s,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):t.set(.5*a,0,0,.5*a+s,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),t.multiply(ws)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},Os=new W,ks=new yn,As=new W,js=class extends hr{constructor(){super(),this.isCamera=!0,this.type=`Camera`,this.matrixWorldInverse=new Hn,this.projectionMatrix=new Hn,this.projectionMatrixInverse=new Hn,this.coordinateSystem=Nt,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(Os,ks,As),As.x===1&&As.y===1&&As.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Os,ks,As.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){super.updateWorldMatrix(e,t,n),this.matrixWorld.decompose(Os,ks,As),As.x===1&&As.y===1&&As.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Os,ks,As.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},Ms=new W,Ns=new U,Ps=new U,Fs=class extends js{constructor(e=50,t=1,n=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type=`PerspectiveCamera`,this.fov=e,this.zoom=1,this.near=n,this.far=r,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=Jt*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(qt*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Jt*2*Math.atan(Math.tan(qt*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){Ms.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Ms.x,Ms.y).multiplyScalar(-e/Ms.z),Ms.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Ms.x,Ms.y).multiplyScalar(-e/Ms.z)}getViewSize(e,t){return this.getViewBounds(e,Ns,Ps),t.subVectors(Ps,Ns)}setViewOffset(e,t,n,r,i,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=i,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(qt*.5*this.fov)/this.zoom,n=2*t,r=this.aspect*n,i=-.5*r,a=this.view;if(this.view!==null&&this.view.enabled){let e=a.fullWidth,o=a.fullHeight;i+=a.offsetX*r/e,t-=a.offsetY*n/o,r*=a.width/e,n*=a.height/o}let o=this.filmOffset;o!==0&&(i+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(i,i+r,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},Is=class extends js{constructor(e=-1,t=1,n=1,r=-1,i=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type=`OrthographicCamera`,this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=r,this.near=i,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,r,i,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=i,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,r=(this.top+this.bottom)/2,i=n-e,a=n+e,o=r+t,s=r-t;if(this.view!==null&&this.view.enabled){let e=(this.right-this.left)/this.view.fullWidth/this.zoom,t=(this.top-this.bottom)/this.view.fullHeight/this.zoom;i+=e*this.view.offsetX,a=i+e*this.view.width,o-=t*this.view.offsetY,s=o-t*this.view.height}this.projectionMatrix.makeOrthographic(i,a,o,s,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},Ls=class extends Ds{constructor(){super(new Is(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Rs=class extends Ss{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type=`DirectionalLight`,this.position.copy(hr.DEFAULT_UP),this.updateMatrix(),this.target=new hr,this.shadow=new Ls}dispose(){super.dispose(),this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}},zs=class extends Ss{constructor(e,t){super(e,t),this.isAmbientLight=!0,this.type=`AmbientLight`}},Bs=class extends vi{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type=`InstancedBufferGeometry`,this.instanceCount=1/0}copy(e){return super.copy(e),this.instanceCount=e.instanceCount,this}toJSON(){let e=super.toJSON();return e.instanceCount=this.instanceCount,e.isInstancedBufferGeometry=!0,e}},Vs=-90,Hs=1,Us=class extends hr{constructor(e,t,n){super(),this.type=`CubeCamera`,this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let r=new Fs(Vs,Hs,e,t);r.layers=this.layers,this.add(r);let i=new Fs(Vs,Hs,e,t);i.layers=this.layers,this.add(i);let a=new Fs(Vs,Hs,e,t);a.layers=this.layers,this.add(a);let o=new Fs(Vs,Hs,e,t);o.layers=this.layers,this.add(o);let s=new Fs(Vs,Hs,e,t);s.layers=this.layers,this.add(s);let c=new Fs(Vs,Hs,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,r,i,a,o,s]=t;for(let e of t)this.remove(e);if(e===2e3)n.up.set(0,1,0),n.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),i.up.set(0,0,-1),i.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),s.up.set(0,1,0),s.lookAt(0,0,-1);else if(e===2001)n.up.set(0,-1,0),n.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),i.up.set(0,0,1),i.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),s.up.set(0,-1,0),s.lookAt(0,0,-1);else throw Error(`THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: `+e);for(let e of t)this.add(e),e.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[i,a,o,s,c,l]=this.children,u=e.getRenderTarget(),d=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),p=e.xr.enabled;e.xr.enabled=!1;let m=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let h=!1;h=e.isWebGLRenderer===!0?e.state.buffers.depth.getReversed():e.reversedDepthBuffer,e.setRenderTarget(n,0,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,i),e.setRenderTarget(n,1,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,2,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,3,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,s),e.setRenderTarget(n,4,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),n.texture.mipmapsAutoUpdate=m,e.setRenderTarget(n,5,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(u,d,f),e.xr.enabled=p,n.texture.needsPMREMUpdate=!0}},Ws=class extends Fs{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}},Gs=`\\[\\]\\.:\\/`,Ks=RegExp(`[\\[\\]\\.:\\/]`,`g`),qs=`[^\\[\\]\\.:\\/]`,Js=`[^`+Gs.replace(`\\.`,``)+`]`,Ys=`((?:WC+[\\/:])*)`.replace(`WC`,qs),Xs=`(WCOD+)?`.replace(`WCOD`,Js),Zs=`(?:\\.(WC+)(?:\\[(.+)\\])?)?`.replace(`WC`,qs),Qs=`\\.(WC+)(?:\\[(.+)\\])?`.replace(`WC`,qs),$s=RegExp(`^`+Ys+Xs+Zs+Qs+`$`),ec=[`material`,`materials`,`bones`,`map`],tc=class{constructor(e,t,n){let r=n||nc.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,r)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,r=this._bindings[n];r!==void 0&&r.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let r=this._targetGroup.nCachedObjects_,i=n.length;r!==i;++r)n[r].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},nc=class e{constructor(t,n,r){this.path=n,this.parsedPath=r||e.parseTrackName(n),this.node=e.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,n,r){return t&&t.isAnimationObjectGroup?new e.Composite(t,n,r):new e(t,n,r)}static sanitizeNodeName(e){return e.replace(/\s/g,`_`).replace(Ks,``)}static parseTrackName(e){let t=$s.exec(e);if(t===null)throw Error(`THREE.PropertyBinding: Cannot parse trackName: `+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},r=n.nodeName&&n.nodeName.lastIndexOf(`.`);if(r!==void 0&&r!==-1){let e=n.nodeName.substring(r+1);ec.indexOf(e)!==-1&&(n.nodeName=n.nodeName.substring(0,r),n.objectName=e)}if(n.propertyName===null||n.propertyName.length===0)throw Error(`THREE.PropertyBinding: can not parse propertyName from trackName: `+e);return n}static findNode(e,t){if(t===void 0||t===``||t===`.`||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(e){for(let r=0;r<e.length;r++){let i=e[r];if(i.name===t||i.uuid===t)return i;let a=n(i.children);if(a)return a}return null},r=n(e.children);if(r)return r}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)e[t++]=n[r]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let t=this.node,n=this.parsedPath,r=n.objectName,i=n.propertyName,a=n.propertyIndex;if(t||(t=e.findNode(this.rootNode,n.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){B(`PropertyBinding: No target node found for track: `+this.path+`.`);return}if(r){let e=n.objectIndex;switch(r){case`materials`:if(!t.material){V(`PropertyBinding: Can not bind to material as node does not have a material.`,this);return}if(!t.material.materials){V(`PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.`,this);return}t=t.material.materials;break;case`bones`:if(!t.skeleton){V(`PropertyBinding: Can not bind to bones as node does not have a skeleton.`,this);return}t=t.skeleton.bones;for(let n=0;n<t.length;n++)if(t[n].name===e){e=n;break}break;case`map`:if(`map`in t){t=t.map;break}if(!t.material){V(`PropertyBinding: Can not bind to material as node does not have a material.`,this);return}if(!t.material.map){V(`PropertyBinding: Can not bind to material.map as node.material does not have a map.`,this);return}t=t.material.map;break;default:if(t[r]===void 0){V(`PropertyBinding: Can not bind to objectName of node undefined.`,this);return}t=t[r]}if(e!==void 0){if(t[e]===void 0){V(`PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.`,this,t);return}t=t[e]}}let o=t[i];if(o===void 0){V(`PropertyBinding: Trying to update property for track: `+n.nodeName+`.`+i+` but it wasn't found.`,t);return}let s=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?s=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(s=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(a!==void 0){if(i===`morphTargetInfluences`){if(!t.geometry){V(`PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.`,this);return}if(!t.geometry.morphAttributes){V(`PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.`,this);return}t.morphTargetDictionary[a]!==void 0&&(a=t.morphTargetDictionary[a])}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=a}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=i;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][s]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};nc.Composite=tc,nc.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3},nc.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2},nc.prototype.GetterByBindingType=[nc.prototype._getValue_direct,nc.prototype._getValue_array,nc.prototype._getValue_arrayElement,nc.prototype._getValue_toArray],nc.prototype.SetterByBindingTypeAndVersioning=[[nc.prototype._setValue_direct,nc.prototype._setValue_direct_setNeedsUpdate,nc.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[nc.prototype._setValue_array,nc.prototype._setValue_array_setNeedsUpdate,nc.prototype._setValue_array_setMatrixWorldNeedsUpdate],[nc.prototype._setValue_arrayElement,nc.prototype._setValue_arrayElement_setNeedsUpdate,nc.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[nc.prototype._setValue_fromArray,nc.prototype._setValue_fromArray_setNeedsUpdate,nc.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var rc=new Hn,ic=class{constructor(e,t,n=0,r=1/0){this.ray=new Ni(e,t),this.near=n,this.far=r,this.camera=null,this.layers=new $n,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,t.projectionMatrix.elements[14]).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):V(`Raycaster: Unsupported camera type: `+t.type)}setFromXRController(e){return rc.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(rc),this}intersectObject(e,t=!0,n=[]){return oc(e,this,n,t),n.sort(ac),n}intersectObjects(e,t=!0,n=[]){for(let r=0,i=e.length;r<i;r++)oc(e[r],this,n,t);return n.sort(ac),n}};function ac(e,t){return e.distance-t.distance}function oc(e,t,n,r){let i=!0;if(e.layers.test(t.layers)&&e.raycast(t,n)===!1&&(i=!1),i===!0&&r===!0){let r=e.children;for(let e=0,i=r.length;e<i;e++)oc(r[e],t,n,!0)}}var sc=class{constructor(e=1,t=0,n=0){this.radius=e,this.phi=t,this.theta=n}set(e,t,n){return this.radius=e,this.phi=t,this.theta=n,this}copy(e){return this.radius=e.radius,this.phi=e.phi,this.theta=e.theta,this}makeSafe(){let e=1e-6;return this.phi=H(this.phi,e,Math.PI-e),this}setFromVector3(e){return this.setFromCartesianCoords(e.x,e.y,e.z)}setFromCartesianCoords(e,t,n){return this.radius=Math.sqrt(e*e+t*t+n*n),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(e,n),this.phi=Math.acos(H(t/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}};(class{static{this.prototype.isMatrix2=!0}constructor(e,t,n,r){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,r)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,r){let i=this.elements;return i[0]=e,i[2]=t,i[1]=n,i[3]=r,this}});var cc=class extends Wt{constructor(e,t=null){super(),this.object=e,this.domElement=t,this.enabled=!0,this.state=-1,this.keys={},this.mouseButtons={LEFT:null,MIDDLE:null,RIGHT:null},this.touches={ONE:null,TWO:null}}connect(e){this.domElement!==null&&this.disconnect(),this.domElement=e}disconnect(){}dispose(){}update(){}};function lc(e,t,n,r){let i=uc(r);switch(n){case Ae:return e*t;case L:case Pe:return e*t/i.components*i.byteLength;case Fe:case Ie:return e*t*2/i.components*i.byteLength;case I:return e*t*3/i.components*i.byteLength;case je:case Le:return e*t*4/i.components*i.byteLength;case R:case z:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case Re:case ze:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case Ve:case Ue:return Math.max(e,16)*Math.max(t,8)/4;case Be:case He:return Math.max(e,8)*Math.max(t,8)/2;case We:case Ge:case qe:case Je:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case Ke:case Ye:case Xe:case Ze:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case Qe:return Math.floor((e+4)/5)*Math.floor((t+3)/4)*16;case $e:return Math.floor((e+4)/5)*Math.floor((t+4)/5)*16;case et:return Math.floor((e+5)/6)*Math.floor((t+4)/5)*16;case tt:return Math.floor((e+5)/6)*Math.floor((t+5)/6)*16;case nt:return Math.floor((e+7)/8)*Math.floor((t+4)/5)*16;case rt:return Math.floor((e+7)/8)*Math.floor((t+5)/6)*16;case it:return Math.floor((e+7)/8)*Math.floor((t+7)/8)*16;case at:return Math.floor((e+9)/10)*Math.floor((t+4)/5)*16;case ot:return Math.floor((e+9)/10)*Math.floor((t+5)/6)*16;case st:return Math.floor((e+9)/10)*Math.floor((t+7)/8)*16;case ct:return Math.floor((e+9)/10)*Math.floor((t+9)/10)*16;case lt:return Math.floor((e+11)/12)*Math.floor((t+9)/10)*16;case ut:return Math.floor((e+11)/12)*Math.floor((t+11)/12)*16;case dt:case ft:case pt:return Math.ceil(e/4)*Math.ceil(t/4)*16;case mt:case ht:return Math.ceil(e/4)*Math.ceil(t/4)*8;case gt:case _t:return Math.ceil(e/4)*Math.ceil(t/4)*16}throw Error(`Unable to determine texture byte length for ${n} format.`)}function uc(e){switch(e){case _e:case ve:return{byteLength:1,components:1};case be:case ye:case we:return{byteLength:2,components:1};case Te:case Ee:return{byteLength:2,components:4};case Se:case xe:case Ce:return{byteLength:4,components:1};case Oe:case ke:return{byteLength:4,components:3}}throw Error(`THREE.TextureUtils: Unknown texture type ${e}.`)}typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`register`,{detail:{revision:`187`}})),typeof window<`u`&&(window.__THREE__?B(`WARNING: Multiple instances of Three.js being imported.`):window.__THREE__=`187`);function dc(){let e=null,t=!1,n=null,r=null;function i(t,a){r=e.requestAnimationFrame(i),n(t,a)}return{start:function(){t!==!0&&n!==null&&e!==null&&(r=e.requestAnimationFrame(i),t=!0)},stop:function(){e!==null&&e.cancelAnimationFrame(r),t=!1},setAnimationLoop:function(e){n=e},setContext:function(t){e=t}}}function fc(e){let t=new WeakMap;function n(t,n){let r=t.array,i=t.usage,a=r.byteLength,o=e.createBuffer();e.bindBuffer(n,o),e.bufferData(n,r,i),t.onUploadCallback();let s;if(r instanceof Float32Array)s=e.FLOAT;else if(typeof Float16Array<`u`&&r instanceof Float16Array)s=e.HALF_FLOAT;else if(r instanceof Uint16Array)s=t.isFloat16BufferAttribute?e.HALF_FLOAT:e.UNSIGNED_SHORT;else if(r instanceof Int16Array)s=e.SHORT;else if(r instanceof Uint32Array)s=e.UNSIGNED_INT;else if(r instanceof Int32Array)s=e.INT;else if(r instanceof Int8Array)s=e.BYTE;else if(r instanceof Uint8Array)s=e.UNSIGNED_BYTE;else if(r instanceof Uint8ClampedArray)s=e.UNSIGNED_BYTE;else throw Error(`THREE.WebGLAttributes: Unsupported buffer data format: `+r);return{buffer:o,type:s,bytesPerElement:r.BYTES_PER_ELEMENT,version:t.version,size:a}}function r(t,n,r){let i=n.array,a=n.updateRanges;if(e.bindBuffer(r,t),a.length===0)e.bufferSubData(r,0,i);else{a.sort((e,t)=>e.start-t.start);let t=0;for(let e=1;e<a.length;e++){let n=a[t],r=a[e];r.start<=n.start+n.count+1?n.count=Math.max(n.count,r.start+r.count-n.start):(++t,a[t]=r)}a.length=t+1;for(let t=0,n=a.length;t<n;t++){let n=a[t];e.bufferSubData(r,n.start*i.BYTES_PER_ELEMENT,i,n.start,n.count)}n.clearUpdateRanges()}n.onUploadCallback()}function i(e){return e.isInterleavedBufferAttribute&&(e=e.data),t.get(e)}function a(n){n.isInterleavedBufferAttribute&&(n=n.data);let r=t.get(n);r&&(e.deleteBuffer(r.buffer),t.delete(n))}function o(e,i){if(e.isInterleavedBufferAttribute&&(e=e.data),e.isGLBufferAttribute){let n=t.get(e);(!n||n.version<e.version)&&t.set(e,{buffer:e.buffer,type:e.type,bytesPerElement:e.elementSize,version:e.version});return}let a=t.get(e);if(a===void 0)t.set(e,n(e,i));else if(a.version<e.version){if(a.size!==e.array.byteLength)throw Error(`THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.`);r(a.buffer,e,i),a.version=e.version}}return{get:i,remove:a,update:o}}var q={alphahash_fragment:`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,alphahash_pars_fragment:`#ifdef USE_ALPHAHASH
	const float ALPHA_HASH_SCALE = 0.05;
	float hash2D( vec2 value ) {
		return fract( 1.0e4 * sin( 17.0 * value.x + 0.1 * value.y ) * ( 0.1 + abs( sin( 13.0 * value.y + value.x ) ) ) );
	}
	float hash3D( vec3 value ) {
		return hash2D( vec2( hash2D( value.xy ), value.z ) );
	}
	float getAlphaHashThreshold( vec3 position ) {
		float maxDeriv = max(
			length( dFdx( position.xyz ) ),
			length( dFdy( position.xyz ) )
		);
		float pixScale = 1.0 / ( ALPHA_HASH_SCALE * maxDeriv );
		vec2 pixScales = vec2(
			exp2( floor( log2( pixScale ) ) ),
			exp2( ceil( log2( pixScale ) ) )
		);
		vec2 alpha = vec2(
			hash3D( floor( pixScales.x * position.xyz ) ),
			hash3D( floor( pixScales.y * position.xyz ) )
		);
		float lerpFactor = fract( log2( pixScale ) );
		float x = ( 1.0 - lerpFactor ) * alpha.x + lerpFactor * alpha.y;
		float a = min( lerpFactor, 1.0 - lerpFactor );
		vec3 cases = vec3(
			x * x / ( 2.0 * a * ( 1.0 - a ) ),
			( x - 0.5 * a ) / ( 1.0 - a ),
			1.0 - ( ( 1.0 - x ) * ( 1.0 - x ) / ( 2.0 * a * ( 1.0 - a ) ) )
		);
		float threshold = ( x < ( 1.0 - a ) )
			? ( ( x < a ) ? cases.x : cases.y )
			: cases.z;
		return clamp( threshold , 1.0e-6, 1.0 );
	}
#endif`,alphamap_fragment:`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,alphamap_pars_fragment:`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,alphatest_fragment:`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,alphatest_pars_fragment:`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,aomap_fragment:`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	reflectedLight.indirectDiffuse *= ambientOcclusion;
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		reflectedLight.indirectSpecular *= computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
	#endif
#endif`,aomap_pars_fragment:`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,batching_pars_vertex:`#ifdef USE_BATCHING
	#if ! defined( GL_ANGLE_multi_draw )
	#define gl_DrawID _gl_DrawID
	uniform int _gl_DrawID;
	#endif
	uniform highp sampler2D batchingTexture;
	uniform highp usampler2D batchingIdTexture;
	mat4 getBatchingMatrix( const in float i ) {
		int size = textureSize( batchingTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( batchingTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( batchingTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( batchingTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( batchingTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
	float getIndirectIndex( const in int i ) {
		int size = textureSize( batchingIdTexture, 0 ).x;
		int x = i % size;
		int y = i / size;
		return float( texelFetch( batchingIdTexture, ivec2( x, y ), 0 ).r );
	}
#endif
#ifdef USE_BATCHING_COLOR
	uniform sampler2D batchingColorTexture;
	vec4 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 );
	}
#endif`,batching_vertex:`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,begin_vertex:`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,beginnormal_vertex:`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,bsdfs:`float G_BlinnPhong_Implicit( ) {
	return 0.25;
}
float D_BlinnPhong( const in float shininess, const in float dotNH ) {
	return RECIPROCAL_PI * ( shininess * 0.5 + 1.0 ) * pow( dotNH, shininess );
}
vec3 BRDF_BlinnPhong( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 specularColor, const in float shininess ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( specularColor, 1.0, dotVH );
	float G = G_BlinnPhong_Implicit( );
	float D = D_BlinnPhong( shininess, dotNH );
	return F * ( G * D );
} // validated`,iridescence_fragment:`#ifdef USE_IRIDESCENCE
	const mat3 XYZ_TO_REC709 = mat3(
		 3.2404542, -0.9692660,  0.0556434,
		-1.5371385,  1.8760108, -0.2040259,
		-0.4985314,  0.0415560,  1.0572252
	);
	vec3 Fresnel0ToIor( vec3 fresnel0 ) {
		vec3 sqrtF0 = sqrt( fresnel0 );
		return ( vec3( 1.0 ) + sqrtF0 ) / ( vec3( 1.0 ) - sqrtF0 );
	}
	vec3 IorToFresnel0( vec3 transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - vec3( incidentIor ) ) / ( transmittedIor + vec3( incidentIor ) ) );
	}
	float IorToFresnel0( float transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - incidentIor ) / ( transmittedIor + incidentIor ));
	}
	vec3 evalSensitivity( float OPD, vec3 shift ) {
		float phase = 2.0 * PI * OPD * 1.0e-9;
		vec3 val = vec3( 5.4856e-13, 4.4201e-13, 5.2481e-13 );
		vec3 pos = vec3( 1.6810e+06, 1.7953e+06, 2.2084e+06 );
		vec3 var = vec3( 4.3278e+09, 9.3046e+09, 6.6121e+09 );
		vec3 xyz = val * sqrt( 2.0 * PI * var ) * cos( pos * phase + shift ) * exp( - pow2( phase ) * var );
		xyz.x += 9.7470e-14 * sqrt( 2.0 * PI * 4.5282e+09 ) * cos( 2.2399e+06 * phase + shift[ 0 ] ) * exp( - 4.5282e+09 * pow2( phase ) );
		xyz /= 1.0685e-7;
		vec3 rgb = XYZ_TO_REC709 * xyz;
		return rgb;
	}
	vec3 evalIridescence( float outsideIOR, float eta2, float cosTheta1, float thinFilmThickness, vec3 baseF0 ) {
		vec3 I;
		float iridescenceIOR = mix( outsideIOR, eta2, smoothstep( 0.0, 0.03, thinFilmThickness ) );
		float sinTheta2Sq = pow2( outsideIOR / iridescenceIOR ) * ( 1.0 - pow2( cosTheta1 ) );
		float cosTheta2Sq = 1.0 - sinTheta2Sq;
		if ( cosTheta2Sq < 0.0 ) {
			return vec3( 1.0 );
		}
		float cosTheta2 = sqrt( cosTheta2Sq );
		float R0 = IorToFresnel0( iridescenceIOR, outsideIOR );
		float R12 = F_Schlick( R0, 1.0, cosTheta1 );
		float T121 = 1.0 - R12;
		float phi12 = 0.0;
		if ( iridescenceIOR < outsideIOR ) phi12 = PI;
		float phi21 = PI - phi12;
		vec3 baseIOR = Fresnel0ToIor( clamp( baseF0, 0.0, 0.9999 ) );		vec3 R1 = IorToFresnel0( baseIOR, iridescenceIOR );
		vec3 R23 = F_Schlick( R1, 1.0, cosTheta2 );
		vec3 phi23 = vec3( 0.0 );
		if ( baseIOR[ 0 ] < iridescenceIOR ) phi23[ 0 ] = PI;
		if ( baseIOR[ 1 ] < iridescenceIOR ) phi23[ 1 ] = PI;
		if ( baseIOR[ 2 ] < iridescenceIOR ) phi23[ 2 ] = PI;
		float OPD = 2.0 * iridescenceIOR * thinFilmThickness * cosTheta2;
		vec3 phi = vec3( phi21 ) + phi23;
		vec3 R123 = clamp( R12 * R23, 1e-5, 0.9999 );
		vec3 r123 = sqrt( R123 );
		vec3 Rs = pow2( T121 ) * R23 / ( vec3( 1.0 ) - R123 );
		vec3 C0 = R12 + Rs;
		I = C0;
		vec3 Cm = Rs - T121;
		for ( int m = 1; m <= 2; ++ m ) {
			Cm *= r123;
			vec3 Sm = 2.0 * evalSensitivity( float( m ) * OPD, float( m ) * phi );
			I += Cm * Sm;
		}
		return max( I, vec3( 0.0 ) );
	}
#endif`,bumpmap_pars_fragment:`#ifdef USE_BUMPMAP
	uniform sampler2D bumpMap;
	uniform float bumpScale;
	vec2 dHdxy_fwd() {
		vec2 dSTdx = dFdx( vBumpMapUv );
		vec2 dSTdy = dFdy( vBumpMapUv );
		float Hll = bumpScale * texture2D( bumpMap, vBumpMapUv ).x;
		float dBx = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdx ).x - Hll;
		float dBy = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdy ).x - Hll;
		return vec2( dBx, dBy );
	}
	vec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {
		vec3 vSigmaX = normalize( dFdx( surf_pos.xyz ) );
		vec3 vSigmaY = normalize( dFdy( surf_pos.xyz ) );
		vec3 vN = surf_norm;
		vec3 R1 = cross( vSigmaY, vN );
		vec3 R2 = cross( vN, vSigmaX );
		float fDet = dot( vSigmaX, R1 ) * faceDirection;
		vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );
		return normalize( abs( fDet ) * surf_norm - vGrad );
	}
#endif`,clipping_planes_fragment:`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
	#ifdef ALPHA_TO_COVERAGE
		float distanceToPlane, distanceGradient;
		float clipOpacity = 1.0;
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
			distanceGradient = fwidth( distanceToPlane ) / 2.0;
			clipOpacity *= smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			if ( clipOpacity == 0.0 ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			float unionClipOpacity = 1.0;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
				distanceGradient = fwidth( distanceToPlane ) / 2.0;
				unionClipOpacity *= 1.0 - smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			}
			#pragma unroll_loop_end
			clipOpacity *= 1.0 - unionClipOpacity;
		#endif
		diffuseColor.a *= clipOpacity;
		if ( diffuseColor.a == 0.0 ) discard;
	#else
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			if ( dot( vClipPosition, plane.xyz ) > plane.w ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			bool clipped = true;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				clipped = ( dot( vClipPosition, plane.xyz ) > plane.w ) && clipped;
			}
			#pragma unroll_loop_end
			if ( clipped ) discard;
		#endif
	#endif
#endif`,clipping_planes_pars_fragment:`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,clipping_planes_pars_vertex:`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,clipping_planes_vertex:`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,color_fragment:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,color_pars_fragment:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,color_pars_vertex:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,color_vertex:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec4( 1.0 );
#endif
#ifdef USE_COLOR_ALPHA
	vColor *= color;
#elif defined( USE_COLOR )
	vColor.rgb *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.rgb *= instanceColor.rgb;
#endif
#ifdef USE_BATCHING_COLOR
	vColor *= getBatchingColor( getIndirectIndex( gl_DrawID ) );
#endif`,common:`#define PI 3.141592653589793
#define PI2 6.283185307179586
#define PI_HALF 1.5707963267948966
#define RECIPROCAL_PI 0.3183098861837907
#define RECIPROCAL_PI2 0.15915494309189535
#define EPSILON 1e-6
#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
#define whiteComplement( a ) ( 1.0 - saturate( a ) )
float pow2( const in float x ) { return x*x; }
vec3 pow2( const in vec3 x ) { return x*x; }
float pow3( const in float x ) { return x*x*x; }
float pow4( const in float x ) { float x2 = x*x; return x2*x2; }
float max3( const in vec3 v ) { return max( max( v.x, v.y ), v.z ); }
float average( const in vec3 v ) { return dot( v, vec3( 0.3333333 ) ); }
highp float rand( const in vec2 uv ) {
	const highp float a = 12.9898, b = 78.233, c = 43758.5453;
	highp float dt = dot( uv.xy, vec2( a,b ) ), sn = mod( dt, PI );
	return fract( sin( sn ) * c );
}
#ifdef HIGH_PRECISION
	float precisionSafeLength( vec3 v ) { return length( v ); }
#else
	float precisionSafeLength( vec3 v ) {
		float maxComponent = max3( abs( v ) );
		return length( v / maxComponent ) * maxComponent;
	}
#endif
struct IncidentLight {
	vec3 color;
	vec3 direction;
	bool visible;
};
struct ReflectedLight {
	vec3 directDiffuse;
	vec3 directSpecular;
	vec3 indirectDiffuse;
	vec3 indirectSpecular;
};
#ifdef USE_ALPHAHASH
	varying vec3 vPosition;
#endif
vec3 transformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );
}
#define inverseTransformDirection transformDirectionByInverseViewMatrix
vec3 transformNormalByInverseViewMatrix( in vec3 normal, in mat4 viewMatrix ) {
	return normalize( ( vec4( normal, 0.0 ) * viewMatrix ).xyz );
}
vec3 transformDirectionByInverseViewMatrix( in vec3 dir, in mat4 viewMatrix ) {
	return normalize( ( vec4( dir, 0.0 ) * viewMatrix ).xyz );
}
bool isPerspectiveMatrix( mat4 m ) {
	return m[ 2 ][ 3 ] == - 1.0;
}
vec2 equirectUv( in vec3 dir ) {
	float u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;
	float v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;
	return vec2( u, v );
}
vec3 BRDF_Lambert( const in vec3 diffuseColor ) {
	return RECIPROCAL_PI * diffuseColor;
}
vec3 F_Schlick( const in vec3 f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
}
float F_Schlick( const in float f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
} // validated`,defaultnormal_vertex:`vec3 transformedNormal = objectNormal;
#ifdef USE_TANGENT
	vec3 transformedTangent = objectTangent;
#endif
#ifdef USE_BATCHING
	mat3 bm = mat3( batchingMatrix );
	transformedNormal /= vec3( dot( bm[ 0 ], bm[ 0 ] ), dot( bm[ 1 ], bm[ 1 ] ), dot( bm[ 2 ], bm[ 2 ] ) );
	transformedNormal = bm * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = bm * transformedTangent;
	#endif
#endif
#ifdef USE_INSTANCING
	mat3 im = mat3( instanceMatrix );
	transformedNormal /= vec3( dot( im[ 0 ], im[ 0 ] ), dot( im[ 1 ], im[ 1 ] ), dot( im[ 2 ], im[ 2 ] ) );
	transformedNormal = im * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = im * transformedTangent;
	#endif
#endif
transformedNormal = normalMatrix * transformedNormal;
#ifdef FLIP_SIDED
	transformedNormal = - transformedNormal;
#endif
#ifdef USE_TANGENT
	transformedTangent = ( modelViewMatrix * vec4( transformedTangent, 0.0 ) ).xyz;
#endif`,displacementmap_pars_vertex:`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,displacementmap_vertex:`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,emissivemap_fragment:`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,emissivemap_pars_fragment:`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,colorspace_fragment:`gl_FragColor = linearToOutputTexel( gl_FragColor );`,colorspace_pars_fragment:`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,envmap_fragment:`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * reflectVec );
		#ifdef ENVMAP_BLENDING_MULTIPLY
			outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_MIX )
			outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_ADD )
			outgoingLight += envColor.xyz * specularStrength * reflectivity;
		#endif
	#endif
#endif`,envmap_common_pars_fragment:`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,envmap_pars_fragment:`#ifdef USE_ENVMAP
	uniform float reflectivity;
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		varying vec3 vWorldPosition;
		uniform float refractionRatio;
	#else
		varying vec3 vReflect;
	#endif
#endif`,envmap_pars_vertex:`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,envmap_physical_pars_fragment:`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * worldNormal, ENVMAP_MAX_LOD );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, pow4( roughness ) ) );
			reflectVec = transformDirectionByInverseViewMatrix( reflectVec, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * reflectVec, roughnessToMip( roughness ) );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_RETROREFLECTION
		vec3 getIBLRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
			#ifdef ENVMAP_TYPE_PMREM
				vec3 retroVec = normalize( mix( viewDir, normal, pow4( roughness ) ) );
				retroVec = transformDirectionByInverseViewMatrix( retroVec, viewMatrix );
				vec4 envMapColor = textureLod( envMap, envMapRotation * retroVec, roughnessToMip( roughness ) );
				return envMapColor.rgb * envMapIntensity;
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_PMREM
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
		#ifdef USE_RETROREFLECTION
			vec3 getIBLAnisotropyRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
				#ifdef ENVMAP_TYPE_PMREM
					vec3 bentNormal = cross( bitangent, viewDir );
					bentNormal = normalize( cross( bentNormal, bitangent ) );
					bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
					return getIBLRetroRadiance( viewDir, bentNormal, roughness );
				#else
					return vec3( 0.0 );
				#endif
			}
		#endif
	#endif
#endif`,envmap_vertex:`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,fog_vertex:`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,fog_pars_vertex:`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,fog_fragment:`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,fog_pars_fragment:`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,gradientmap_pars_fragment:`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( texture2D( gradientMap, coord ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,lightmap_pars_fragment:`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,lights_lambert_fragment:`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,lights_lambert_pars_fragment:`varying vec3 vViewPosition;
struct LambertMaterial {
	vec3 diffuseColor;
	float specularStrength;
};
void RE_Direct_Lambert( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Lambert( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Lambert
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,lights_pars_begin:`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
#if defined( USE_LIGHT_PROBES )
	uniform vec3 lightProbe[ 9 ];
#endif
vec3 shGetIrradianceAt( in vec3 normal, in vec3 shCoefficients[ 9 ] ) {
	float x = normal.x, y = normal.y, z = normal.z;
	vec3 result = shCoefficients[ 0 ] * 0.886227;
	result += shCoefficients[ 1 ] * 2.0 * 0.511664 * y;
	result += shCoefficients[ 2 ] * 2.0 * 0.511664 * z;
	result += shCoefficients[ 3 ] * 2.0 * 0.511664 * x;
	result += shCoefficients[ 4 ] * 2.0 * 0.429043 * x * y;
	result += shCoefficients[ 5 ] * 2.0 * 0.429043 * y * z;
	result += shCoefficients[ 6 ] * ( 0.743125 * z * z - 0.247708 );
	result += shCoefficients[ 7 ] * 2.0 * 0.429043 * x * z;
	result += shCoefficients[ 8 ] * 0.429043 * ( x * x - y * y );
	return result;
}
vec3 getLightProbeIrradiance( const in vec3 lightProbe[ 9 ], const in vec3 normal ) {
	vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
	vec3 irradiance = shGetIrradianceAt( worldNormal, lightProbe );
	return irradiance;
}
vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {
	vec3 irradiance = ambientLightColor;
	return irradiance;
}
float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {
	float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
	if ( cutoffDistance > 0.0 ) {
		distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
	}
	return distanceFalloff;
}
float getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {
	return smoothstep( coneCosine, penumbraCosine, angleCosine );
}
#if NUM_SUN_LIGHTS > 0
	struct SunLight {
		vec3 direction;
		vec3 color;
	};
	uniform SunLight sunLights[ NUM_SUN_LIGHTS ];
	void getSunLightInfo( const in SunLight sunLight, out IncidentLight light ) {
		light.color = sunLight.color;
		light.direction = sunLight.direction;
		light.visible = true;
	}
#endif
#if NUM_DIR_LIGHTS > 0
	struct DirectionalLight {
		vec3 direction;
		vec3 color;
	};
	uniform DirectionalLight directionalLights[ NUM_DIR_LIGHTS ];
	void getDirectionalLightInfo( const in DirectionalLight directionalLight, out IncidentLight light ) {
		light.color = directionalLight.color;
		light.direction = directionalLight.direction;
		light.visible = true;
	}
#endif
#if NUM_POINT_LIGHTS > 0
	struct PointLight {
		vec3 position;
		vec3 color;
		float distance;
		float decay;
	};
	uniform PointLight pointLights[ NUM_POINT_LIGHTS ];
	void getPointLightInfo( const in PointLight pointLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = pointLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float lightDistance = length( lVector );
		light.color = pointLight.color;
		light.color *= getDistanceAttenuation( lightDistance, pointLight.distance, pointLight.decay );
		light.visible = ( light.color != vec3( 0.0 ) );
	}
#endif
#if NUM_SPOT_LIGHTS > 0
	struct SpotLight {
		vec3 position;
		vec3 direction;
		vec3 color;
		float distance;
		float decay;
		float coneCos;
		float penumbraCos;
	};
	uniform SpotLight spotLights[ NUM_SPOT_LIGHTS ];
	void getSpotLightInfo( const in SpotLight spotLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = spotLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float angleCos = dot( light.direction, spotLight.direction );
		float spotAttenuation = getSpotAttenuation( spotLight.coneCos, spotLight.penumbraCos, angleCos );
		if ( spotAttenuation > 0.0 ) {
			float lightDistance = length( lVector );
			light.color = spotLight.color * spotAttenuation;
			light.color *= getDistanceAttenuation( lightDistance, spotLight.distance, spotLight.decay );
			light.visible = ( light.color != vec3( 0.0 ) );
		} else {
			light.color = vec3( 0.0 );
			light.visible = false;
		}
	}
#endif
#if NUM_RECT_AREA_LIGHTS > 0
	struct RectAreaLight {
		vec3 color;
		vec3 position;
		vec3 halfWidth;
		vec3 halfHeight;
	};
	uniform sampler2D ltc_1;	uniform sampler2D ltc_2;
	uniform RectAreaLight rectAreaLights[ NUM_RECT_AREA_LIGHTS ];
#endif
#if NUM_HEMI_LIGHTS > 0
	struct HemisphereLight {
		vec3 direction;
		vec3 skyColor;
		vec3 groundColor;
	};
	uniform HemisphereLight hemisphereLights[ NUM_HEMI_LIGHTS ];
	vec3 getHemisphereLightIrradiance( const in HemisphereLight hemiLight, const in vec3 normal ) {
		float dotNL = dot( normal, hemiLight.direction );
		float hemiDiffuseWeight = 0.5 * dotNL + 0.5;
		vec3 irradiance = mix( hemiLight.groundColor, hemiLight.skyColor, hemiDiffuseWeight );
		return irradiance;
	}
#endif
#include <lightprobes_pars_fragment>`,lights_toon_fragment:`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,lights_toon_pars_fragment:`varying vec3 vViewPosition;
struct ToonMaterial {
	vec3 diffuseColor;
};
void RE_Direct_Toon( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 irradiance = getGradientIrradiance( geometryNormal, directLight.direction ) * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Toon( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Toon
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,lights_phong_fragment:`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,lights_phong_pars_fragment:`varying vec3 vViewPosition;
struct BlinnPhongMaterial {
	vec3 diffuseColor;
	vec3 specularColor;
	float specularShininess;
	float specularStrength;
};
void RE_Direct_BlinnPhong( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
	reflectedLight.directSpecular += irradiance * BRDF_BlinnPhong( directLight.direction, geometryViewDir, geometryNormal, material.specularColor, material.specularShininess ) * material.specularStrength;
}
void RE_IndirectDiffuse_BlinnPhong( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_BlinnPhong
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,lights_physical_fragment:`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.diffuseContribution = diffuseColor.rgb * ( 1.0 - metalnessFactor );
material.metalness = metalnessFactor;
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.045 );
material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef USE_DIFFUSE_ROUGHNESS
	float diffuseRoughnessFactor = diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		diffuseRoughnessFactor *= texture2D( diffuseRoughnessMap, vDiffuseRoughnessMapUv ).r;
	#endif
	material.diffuseRoughness = saturate( diffuseRoughnessFactor );
#endif
#ifdef IOR
	material.ior = ior;
	#ifdef USE_SPECULAR
		float specularIntensityFactor = specularIntensity;
		vec3 specularColorFactor = specularColor;
		#ifdef USE_SPECULAR_COLORMAP
			specularColorFactor *= texture2D( specularColorMap, vSpecularColorMapUv ).rgb;
		#endif
		#ifdef USE_SPECULAR_INTENSITYMAP
			specularIntensityFactor *= texture2D( specularIntensityMap, vSpecularIntensityMapUv ).a;
		#endif
		material.specularF90 = mix( specularIntensityFactor, 1.0, metalnessFactor );
	#else
		float specularIntensityFactor = 1.0;
		vec3 specularColorFactor = vec3( 1.0 );
		material.specularF90 = 1.0;
	#endif
	material.specularColor = min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor;
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = vec3( 0.04 );
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
	material.specularF90 = 1.0;
#endif
#ifdef USE_CLEARCOAT
	material.clearcoat = clearcoat;
	material.clearcoatRoughness = clearcoatRoughness;
	material.clearcoatF0 = vec3( 0.04 );
	material.clearcoatF90 = 1.0;
	#ifdef USE_CLEARCOATMAP
		material.clearcoat *= texture2D( clearcoatMap, vClearcoatMapUv ).x;
	#endif
	#ifdef USE_CLEARCOAT_ROUGHNESSMAP
		material.clearcoatRoughness *= texture2D( clearcoatRoughnessMap, vClearcoatRoughnessMapUv ).y;
	#endif
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.045 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_RETROREFLECTION
	material.retroreflectivity = retroreflectivity;
#endif
#ifdef USE_IRIDESCENCE
	material.iridescence = iridescence;
	material.iridescenceIOR = iridescenceIOR;
	#ifdef USE_IRIDESCENCEMAP
		material.iridescence *= texture2D( iridescenceMap, vIridescenceMapUv ).r;
	#endif
	#ifdef USE_IRIDESCENCE_THICKNESSMAP
		material.iridescenceThickness = (iridescenceThicknessMaximum - iridescenceThicknessMinimum) * texture2D( iridescenceThicknessMap, vIridescenceThicknessMapUv ).g + iridescenceThicknessMinimum;
	#else
		material.iridescenceThickness = iridescenceThicknessMaximum;
	#endif
#endif
#ifdef USE_SHEEN
	material.sheenColor = sheenColor;
	#ifdef USE_SHEEN_COLORMAP
		material.sheenColor *= texture2D( sheenColorMap, vSheenColorMapUv ).rgb;
	#endif
	material.sheenRoughness = clamp( sheenRoughness, 0.0001, 1.0 );
	#ifdef USE_SHEEN_ROUGHNESSMAP
		material.sheenRoughness *= texture2D( sheenRoughnessMap, vSheenRoughnessMapUv ).a;
	#endif
#endif
#ifdef USE_ANISOTROPY
	#ifdef USE_ANISOTROPYMAP
		mat2 anisotropyMat = mat2( anisotropyVector.x, anisotropyVector.y, - anisotropyVector.y, anisotropyVector.x );
		vec3 anisotropyPolar = texture2D( anisotropyMap, vAnisotropyMapUv ).rgb;
		vec2 anisotropyV = anisotropyMat * normalize( 2.0 * anisotropyPolar.rg - vec2( 1.0 ) ) * anisotropyPolar.b;
	#else
		vec2 anisotropyV = anisotropyVector;
	#endif
	material.anisotropy = length( anisotropyV );
	if( material.anisotropy == 0.0 ) {
		anisotropyV = vec2( 1.0, 0.0 );
	} else {
		anisotropyV /= material.anisotropy;
		material.anisotropy = saturate( material.anisotropy );
	}
	material.alphaT = mix( pow2( material.roughness ), 1.0, pow2( material.anisotropy ) );
	material.anisotropyT = tbn[ 0 ] * anisotropyV.x + tbn[ 1 ] * anisotropyV.y;
	material.anisotropyB = tbn[ 1 ] * anisotropyV.x - tbn[ 0 ] * anisotropyV.y;
#endif`,lights_physical_pars_fragment:`uniform sampler2D dfgLUT;
struct PhysicalMaterial {
	vec3 diffuseColor;
	vec3 diffuseContribution;
	vec3 specularColor;
	vec3 specularColorBlended;
	float roughness;
	float metalness;
	float specularF90;
	float dispersion;
	vec2 dfg;
	vec3 multiScatteringCompensation;
	#ifdef USE_DIFFUSE_ROUGHNESS
		float diffuseRoughness;
	#endif
	#ifdef USE_RETROREFLECTION
		float retroreflectivity;
	#endif
	#ifdef USE_CLEARCOAT
		float clearcoat;
		float clearcoatRoughness;
		vec3 clearcoatF0;
		float clearcoatF90;
	#endif
	#ifdef USE_IRIDESCENCE
		float iridescence;
		float iridescenceIOR;
		float iridescenceThickness;
		vec3 iridescenceFresnel;
		vec3 iridescenceF0Dielectric;
		vec3 iridescenceF0Metallic;
	#endif
	#ifdef USE_SHEEN
		vec3 sheenColor;
		float sheenRoughness;
	#endif
	#ifdef IOR
		float ior;
	#endif
	#ifdef USE_TRANSMISSION
		float transmission;
		float transmissionAlpha;
		float thickness;
		float attenuationDistance;
		vec3 attenuationColor;
	#endif
	#ifdef USE_ANISOTROPY
		float anisotropy;
		float alphaT;
		vec3 anisotropyT;
		vec3 anisotropyB;
	#endif
};
vec3 clearcoatSpecularDirect = vec3( 0.0 );
vec3 clearcoatSpecularIndirect = vec3( 0.0 );
vec3 sheenSpecularDirect = vec3( 0.0 );
vec3 sheenSpecularIndirect = vec3(0.0 );
vec3 Schlick_to_F0( const in vec3 f, const in float f90, const in float dotVH ) {
    float x = clamp( 1.0 - dotVH, 0.0, 1.0 );
    float x2 = x * x;
    float x5 = clamp( x * x2 * x2, 0.0, 0.9999 );
    return ( f - vec3( f90 ) * x5 ) / ( 1.0 - x5 );
}
#ifdef USE_DIFFUSE_ROUGHNESS
	const float EON_EPSILON = 1e-7;
	float FON_DirectionalAlbedo( const in float mu, const in float roughness, const in float A ) {
		float muComp = 1.0 - mu;
		float gOverPi = muComp * ( 0.0571085289 + muComp * ( 0.491881867 + muComp * ( - 0.332181442 + muComp * 0.0714429953 ) ) );
		return A * ( 1.0 + roughness * gOverPi );
	}
	vec3 BRDF_EON( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 diffuseColor, const in float roughness ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return BRDF_Lambert( rho );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float s = dot( lightDir, viewDir ) - dotNL * dotNV;
		float sOverT = ( s > 0.0 ) ? s / max( max( dotNL, dotNV ), EON_EPSILON ) : s;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		vec3 singleScatter = rho * RECIPROCAL_PI * A * ( 1.0 + roughness * sOverT );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		float albedoV = FON_DirectionalAlbedo( dotNV, roughness, A );
		float albedoL = FON_DirectionalAlbedo( dotNL, roughness, A );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		vec3 multiScatter = rhoMultiScatter * RECIPROCAL_PI
			* max( EON_EPSILON, 1.0 - albedoV )
			* max( EON_EPSILON, 1.0 - albedoL )
			/ max( EON_EPSILON, 1.0 - averageAlbedo );
		return singleScatter + multiScatter;
	}
	vec3 EON_DirectionalAlbedo( const in vec3 diffuseColor, const in float roughness, const in float dotNV ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return rho;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		float directionalAlbedo = FON_DirectionalAlbedo( dotNV, roughness, A );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		return rho * directionalAlbedo + rhoMultiScatter * ( 1.0 - directionalAlbedo );
	}
#endif
float V_GGX_SmithCorrelated( const in float alpha, const in float dotNL, const in float dotNV ) {
	float a2 = pow2( alpha );
	float gv = dotNL * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );
	float gl = dotNV * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );
	return 0.5 / max( gv + gl, EPSILON );
}
float D_GGX( const in float alpha, const in float dotNH ) {
	float a2 = pow2( alpha );
	float denom = pow2( dotNH ) * ( a2 - 1.0 ) + 1.0;
	return RECIPROCAL_PI * a2 / pow2( denom );
}
#ifdef USE_ANISOTROPY
	float V_GGX_SmithCorrelated_Anisotropic( const in float alphaT, const in float alphaB, const in float dotTV, const in float dotBV, const in float dotTL, const in float dotBL, const in float dotNV, const in float dotNL ) {
		float gv = dotNL * length( vec3( alphaT * dotTV, alphaB * dotBV, dotNV ) );
		float gl = dotNV * length( vec3( alphaT * dotTL, alphaB * dotBL, dotNL ) );
		return 0.5 / max( gv + gl, EPSILON );
	}
	float D_GGX_Anisotropic( const in float alphaT, const in float alphaB, const in float dotNH, const in float dotTH, const in float dotBH ) {
		float a2 = alphaT * alphaB;
		highp vec3 v = vec3( alphaB * dotTH, alphaT * dotBH, a2 * dotNH );
		highp float v2 = dot( v, v );
		float w2 = a2 / v2;
		return RECIPROCAL_PI * a2 * pow2 ( w2 );
	}
#endif
#ifdef USE_CLEARCOAT
	vec3 BRDF_GGX_Clearcoat( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material) {
		vec3 f0 = material.clearcoatF0;
		float f90 = material.clearcoatF90;
		float roughness = max( material.clearcoatRoughness, 0.045 );
		float alpha = pow2( roughness );
		vec3 halfDir = normalize( lightDir + viewDir );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float dotNH = saturate( dot( normal, halfDir ) );
		float dotVH = saturate( dot( viewDir, halfDir ) );
		vec3 F = F_Schlick( f0, f90, dotVH );
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
		return F * ( V * D );
	}
#endif
vec3 BRDF_GGX( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 f0 = material.specularColorBlended;
	float f90 = material.specularF90;
	float roughness = max( material.roughness, 0.045 );
	float alpha = pow2( roughness );
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( f0, f90, dotVH );
	#ifdef USE_IRIDESCENCE
		F = mix( F, material.iridescenceFresnel, material.iridescence );
	#endif
	#ifdef USE_ANISOTROPY
		float dotTL = dot( material.anisotropyT, lightDir );
		float dotTV = dot( material.anisotropyT, viewDir );
		float dotTH = dot( material.anisotropyT, halfDir );
		float dotBL = dot( material.anisotropyB, lightDir );
		float dotBV = dot( material.anisotropyB, viewDir );
		float dotBH = dot( material.anisotropyB, halfDir );
		float alphaT = max( material.alphaT, alpha );
		float V = V_GGX_SmithCorrelated_Anisotropic( alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( alphaT, alpha, dotNH, dotTH, dotBH );
	#else
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
	#endif
	return F * ( V * D );
}
vec2 LTC_Uv( const in vec3 N, const in vec3 V, const in float roughness ) {
	const float LUT_SIZE = 64.0;
	const float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;
	const float LUT_BIAS = 0.5 / LUT_SIZE;
	float dotNV = saturate( dot( N, V ) );
	vec2 uv = vec2( roughness, sqrt( 1.0 - dotNV ) );
	uv = uv * LUT_SCALE + LUT_BIAS;
	return uv;
}
float LTC_ClippedSphereFormFactor( const in vec3 f ) {
	float l = length( f );
	return max( ( l * l + f.z ) / ( l + 1.0 ), 0.0 );
}
vec3 LTC_EdgeVectorFormFactor( const in vec3 v1, const in vec3 v2 ) {
	float x = dot( v1, v2 );
	float y = abs( x );
	float a = 0.8543985 + ( 0.4965155 + 0.0145206 * y ) * y;
	float b = 3.4175940 + ( 4.1616724 + y ) * y;
	float v = a / b;
	float theta_sintheta = ( x > 0.0 ) ? v : 0.5 * inversesqrt( max( 1.0 - x * x, 1e-7 ) ) - v;
	return cross( v1, v2 ) * theta_sintheta;
}
vec3 LTC_Evaluate( const in vec3 N, const in vec3 V, const in vec3 P, const in mat3 mInv, const in vec3 rectCoords[ 4 ] ) {
	vec3 v1 = rectCoords[ 1 ] - rectCoords[ 0 ];
	vec3 v2 = rectCoords[ 3 ] - rectCoords[ 0 ];
	vec3 lightNormal = cross( v1, v2 );
	if( dot( lightNormal, P - rectCoords[ 0 ] ) < 0.0 ) return vec3( 0.0 );
	vec3 T1, T2;
	T1 = normalize( V - N * dot( V, N ) );
	T2 = - cross( N, T1 );
	mat3 mat = mInv * transpose( mat3( T1, T2, N ) );
	vec3 coords[ 4 ];
	coords[ 0 ] = mat * ( rectCoords[ 0 ] - P );
	coords[ 1 ] = mat * ( rectCoords[ 1 ] - P );
	coords[ 2 ] = mat * ( rectCoords[ 2 ] - P );
	coords[ 3 ] = mat * ( rectCoords[ 3 ] - P );
	coords[ 0 ] = normalize( coords[ 0 ] );
	coords[ 1 ] = normalize( coords[ 1 ] );
	coords[ 2 ] = normalize( coords[ 2 ] );
	coords[ 3 ] = normalize( coords[ 3 ] );
	vec3 vectorFormFactor = vec3( 0.0 );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 0 ], coords[ 1 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 1 ], coords[ 2 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 2 ], coords[ 3 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 3 ], coords[ 0 ] );
	float result = LTC_ClippedSphereFormFactor( vectorFormFactor );
	return vec3( result );
}
#if defined( USE_SHEEN )
float D_Charlie( float roughness, float dotNH ) {
	float alpha = pow2( roughness );
	float invAlpha = 1.0 / alpha;
	float cos2h = dotNH * dotNH;
	float sin2h = max( 1.0 - cos2h, 0.0078125 );
	return ( 2.0 + invAlpha ) * pow( sin2h, invAlpha * 0.5 ) / ( 2.0 * PI );
}
float V_Neubelt( float dotNV, float dotNL ) {
	return saturate( 1.0 / ( 4.0 * ( dotNL + dotNV - dotNL * dotNV ) ) );
}
vec3 BRDF_Sheen( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, vec3 sheenColor, const in float sheenRoughness ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float D = D_Charlie( sheenRoughness, dotNH );
	float V = V_Neubelt( dotNV, dotNL );
	return sheenColor * ( D * V );
}
#endif
float IBLSheenBRDF( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	float r2 = roughness * roughness;
	float rInv = 1.0 / ( roughness + 0.1 );
	float a = -1.9362 + 1.0678 * roughness + 0.4573 * r2 - 0.8469 * rInv;
	float b = -0.6014 + 0.5538 * roughness - 0.4670 * r2 - 0.1255 * rInv;
	float DG = exp( a * dotNV + b );
	return saturate( DG );
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 fab = texture2D( dfgLUT, vec2( roughness, dotNV ) ).rg;
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec2 fab, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec2 fab, const in vec3 specularColor, const in float specularF90, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	#ifdef USE_IRIDESCENCE
		vec3 Fr = mix( specularColor, iridescenceF0, iridescence );
	#else
		vec3 Fr = specularColor;
	#endif
	vec3 FssEss = Fr * fab.x + specularF90 * fab.y;
	float Ess = fab.x + fab.y;
	float Ems = 1.0 - Ess;
	vec3 Favg = Fr + ( 1.0 - Fr ) * 0.047619;	vec3 Fms = FssEss * Favg / ( 1.0 - Ems * Favg );
	singleScatter += FssEss;
	multiScatter += Fms * Ems;
}
#if NUM_RECT_AREA_LIGHTS > 0
	void RE_Direct_RectArea_Physical( const in RectAreaLight rectAreaLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
		vec3 normal = geometryNormal;
		vec3 viewDir = geometryViewDir;
		vec3 position = geometryPosition;
		vec3 lightPos = rectAreaLight.position;
		vec3 halfWidth = rectAreaLight.halfWidth;
		vec3 halfHeight = rectAreaLight.halfHeight;
		vec3 lightColor = rectAreaLight.color;
		float roughness = material.roughness;
		vec3 rectCoords[ 4 ];
		rectCoords[ 0 ] = lightPos + halfWidth - halfHeight;		rectCoords[ 1 ] = lightPos - halfWidth - halfHeight;
		rectCoords[ 2 ] = lightPos - halfWidth + halfHeight;
		rectCoords[ 3 ] = lightPos + halfWidth + halfHeight;
		vec2 uv = LTC_Uv( normal, viewDir, roughness );
		vec4 t1 = texture2D( ltc_1, uv );
		vec4 t2 = texture2D( ltc_2, uv );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColorBlended * t2.x + ( material.specularF90 - material.specularColorBlended ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseContribution * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
		#ifdef USE_CLEARCOAT
			vec3 Ncc = geometryClearcoatNormal;
			vec2 uvClearcoat = LTC_Uv( Ncc, viewDir, material.clearcoatRoughness );
			vec4 t1Clearcoat = texture2D( ltc_1, uvClearcoat );
			vec4 t2Clearcoat = texture2D( ltc_2, uvClearcoat );
			mat3 mInvClearcoat = mat3(
				vec3( t1Clearcoat.x, 0, t1Clearcoat.y ),
				vec3(             0, 1,             0 ),
				vec3( t1Clearcoat.z, 0, t1Clearcoat.w )
			);
			vec3 fresnelClearcoat = material.clearcoatF0 * t2Clearcoat.x + ( material.clearcoatF90 - material.clearcoatF0 ) * t2Clearcoat.y;
			clearcoatSpecularDirect += lightColor * fresnelClearcoat * LTC_Evaluate( Ncc, viewDir, position, mInvClearcoat, rectCoords );
		#endif
	}
#endif
void RE_Direct_Physical( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	#ifdef USE_CLEARCOAT
		float dotNLcc = saturate( dot( geometryClearcoatNormal, directLight.direction ) );
		vec3 ccIrradiance = dotNLcc * directLight.color;
		clearcoatSpecularDirect += ccIrradiance * BRDF_GGX_Clearcoat( directLight.direction, geometryViewDir, geometryClearcoatNormal, material );
	#endif
	#ifdef USE_SHEEN
 
 		sheenSpecularDirect += irradiance * BRDF_Sheen( directLight.direction, geometryViewDir, geometryNormal, material.sheenColor, material.sheenRoughness );
 
 		float sheenAlbedoV = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
 		float sheenAlbedoL = IBLSheenBRDF( geometryNormal, directLight.direction, material.sheenRoughness );
 
 		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * max( sheenAlbedoV, sheenAlbedoL );
 
 		irradiance *= sheenEnergyComp;
 
 	#endif
	vec3 specularBRDF = BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	#ifdef USE_RETROREFLECTION
		vec3 retroViewDir = reflect( - geometryViewDir, geometryNormal );
		vec3 retroSpecularBRDF = BRDF_GGX( directLight.direction, retroViewDir, geometryNormal, material );
		specularBRDF = mix( specularBRDF, retroSpecularBRDF, saturate( material.retroreflectivity ) );
	#endif
	reflectedLight.directSpecular += irradiance * specularBRDF * material.multiScatteringCompensation;
	vec3 halfDir = normalize( directLight.direction + geometryViewDir );
	float dotVH = saturate( dot( geometryViewDir, halfDir ) );
	vec3 F = F_Schlick( material.specularColor, material.specularF90, dotVH );
	#ifdef USE_RETROREFLECTION
		vec3 retroHalfDir = normalize( directLight.direction + retroViewDir );
		float dotRetroVH = saturate( dot( retroViewDir, retroHalfDir ) );
		vec3 retroF = F_Schlick( material.specularColor, material.specularF90, dotRetroVH );
		F = mix( F, retroF, saturate( material.retroreflectivity ) );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		vec3 diffuseBRDF = BRDF_EON( directLight.direction, geometryViewDir, geometryNormal, material.diffuseColor, material.diffuseRoughness ) * ( 1.0 - material.metalness );
	#else
		vec3 diffuseBRDF = BRDF_Lambert( material.diffuseContribution );
	#endif
	reflectedLight.directDiffuse += irradiance * diffuseBRDF * ( 1.0 - F );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScattering, multiScattering );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScattering, multiScattering );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuseAlbedo = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness );
		vec3 diffuse = irradiance * RECIPROCAL_PI * diffuseAlbedo * ( 1.0 - singleScattering - multiScattering );
	#else
		vec3 diffuse = irradiance * BRDF_Lambert( material.diffuseContribution ) * ( 1.0 - singleScattering - multiScattering );
	#endif
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		sheenSpecularIndirect += irradiance * material.sheenColor * sheenAlbedo * RECIPROCAL_PI;
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		diffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectDiffuse += diffuse;
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness ) * RECIPROCAL_PI;
 	#endif
	vec3 singleScatteringDielectric = vec3( 0.0 );
	vec3 multiScatteringDielectric = vec3( 0.0 );
	vec3 singleScatteringMetallic = vec3( 0.0 );
	vec3 multiScatteringMetallic = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscatteringIridescence( material.dfg, material.diffuseColor, material.specularF90, material.iridescence, material.iridescenceF0Metallic, singleScatteringMetallic, multiScatteringMetallic );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscattering( material.dfg, material.diffuseColor, material.specularF90, singleScatteringMetallic, multiScatteringMetallic );
	#endif
	vec3 singleScattering = mix( singleScatteringDielectric, singleScatteringMetallic, material.metalness );
	vec3 multiScattering = mix( multiScatteringDielectric, multiScatteringMetallic, material.metalness );
	vec3 totalScatteringDielectric = singleScatteringDielectric + multiScatteringDielectric;
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuse = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness ) * ( 1.0 - totalScatteringDielectric );
	#else
		vec3 diffuse = material.diffuseContribution * ( 1.0 - totalScatteringDielectric );
	#endif
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	vec3 indirectSpecular = radiance * singleScattering;
	indirectSpecular += multiScattering * cosineWeightedIrradiance;
	vec3 indirectDiffuse = diffuse * cosineWeightedIrradiance;
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		indirectSpecular *= sheenEnergyComp;
		indirectDiffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectSpecular += indirectSpecular;
	reflectedLight.indirectDiffuse += indirectDiffuse;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,lights_fragment_begin:`
vec3 geometryPosition = - vViewPosition;
vec3 geometryNormal = normal;
vec3 geometryViewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );
vec3 geometryClearcoatNormal = vec3( 0.0 );
#ifdef USE_CLEARCOAT
	geometryClearcoatNormal = clearcoatNormal;
#endif
#ifdef USE_IRIDESCENCE
	float dotNVi = saturate( dot( normal, geometryViewDir ) );
	if ( material.iridescenceThickness == 0.0 ) {
		material.iridescence = 0.0;
	} else {
		material.iridescence = saturate( material.iridescence );
	}
	if ( material.iridescence > 0.0 ) {
		vec3 iridescenceFresnelDielectric = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		vec3 iridescenceFresnelMetallic = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.diffuseColor );
		material.iridescenceFresnel = mix( iridescenceFresnelDielectric, iridescenceFresnelMetallic, material.metalness );
		material.iridescenceF0Dielectric = Schlick_to_F0( iridescenceFresnelDielectric, 1.0, dotNVi );
		material.iridescenceF0Metallic = Schlick_to_F0( iridescenceFresnelMetallic, 1.0, dotNVi );
	}
#endif
#ifdef STANDARD
	float dotNVms = saturate( dot( geometryNormal, geometryViewDir ) );
	material.dfg = texture2D( dfgLUT, vec2( material.roughness, dotNVms ) ).rg;
	#if ( NUM_SUN_LIGHTS > 0 || NUM_DIR_LIGHTS > 0 || NUM_POINT_LIGHTS > 0 || NUM_SPOT_LIGHTS > 0 )
		float EssMs = material.dfg.x + material.dfg.y;
		material.multiScatteringCompensation = 1.0 + material.specularColorBlended * ( 1.0 / EssMs - 1.0 );
	#endif
#endif
IncidentLight directLight;
#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )
	PointLight pointLight;
	#if defined( USE_SHADOWMAP ) && NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {
		pointLight = pointLights[ i ];
		getPointLightInfo( pointLight, geometryPosition, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS ) && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowIntensity, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )
	SpotLight spotLight;
	vec4 spotColor;
	vec3 spotLightCoord;
	bool inSpotLightMap;
	#if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {
		spotLight = spotLights[ i ];
		getSpotLightInfo( spotLight, geometryPosition, directLight );
		#if ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#define SPOT_LIGHT_MAP_INDEX UNROLLED_LOOP_INDEX
		#elif ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		#define SPOT_LIGHT_MAP_INDEX NUM_SPOT_LIGHT_MAPS
		#else
		#define SPOT_LIGHT_MAP_INDEX ( UNROLLED_LOOP_INDEX - NUM_SPOT_LIGHT_SHADOWS + NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#endif
		#if ( SPOT_LIGHT_MAP_INDEX < NUM_SPOT_LIGHT_MAPS )
			spotLightCoord = vSpotLightCoord[ i ].xyz / vSpotLightCoord[ i ].w;
			inSpotLightMap = all( lessThan( abs( spotLightCoord * 2. - 1. ), vec3( 1.0 ) ) );
			spotColor = texture2D( spotLightMap[ SPOT_LIGHT_MAP_INDEX ], spotLightCoord.xy );
			directLight.color = inSpotLightMap ? directLight.color * spotColor.rgb : directLight.color;
		#endif
		#undef SPOT_LIGHT_MAP_INDEX
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		spotLightShadow = spotLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowIntensity, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SUN_LIGHTS > 0 ) && defined( RE_Direct )
	SunLight sunLight;
	#if defined( USE_SHADOWMAP ) && NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHTS; i ++ ) {
		sunLight = sunLights[ i ];
		getSunLightInfo( sunLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SUN_LIGHT_SHADOWS )
		sunLightShadow = sunLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getSunShadow( sunShadowMap[ i ], sunLightShadow, UNROLLED_LOOP_INDEX ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )
	DirectionalLight directionalLight;
	#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {
		directionalLight = directionalLights[ i ];
		getDirectionalLightInfo( directionalLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
		directionalLightShadow = directionalLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )
	RectAreaLight rectAreaLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {
		rectAreaLight = rectAreaLights[ i ];
		RE_Direct_RectArea( rectAreaLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if defined( RE_IndirectDiffuse )
	vec3 iblIrradiance = vec3( 0.0 );
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if defined( USE_LIGHT_PROBES )
		irradiance += getLightProbeIrradiance( lightProbe, geometryNormal );
	#endif
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_LIGHT_PROBE_GRIDS > 0
		vec3 probeWorldPos = ( ( vec4( geometryPosition, 1.0 ) - viewMatrix[ 3 ] ) * viewMatrix ).xyz;
		vec3 probeWorldNormal = transformNormalByInverseViewMatrix( geometryNormal, viewMatrix );
		int probeGrid = - 1;
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( isInsideLightProbeGrid( probeWorldPos, probeWorldNormal, probesMin[ i ], probesMax[ i ], probesResolution[ i ] ) ) probeGrid = UNROLLED_LOOP_INDEX;
		}
		#pragma unroll_loop_end
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( probeGrid == UNROLLED_LOOP_INDEX ) irradiance += getLightProbeGridIrradiance( probesSH[ i ], probesMin[ i ], probesMax[ i ], probesResolution[ i ], probeWorldPos, probeWorldNormal );
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,lights_fragment_maps:`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_PMREM )
		#if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG )
			iblIrradiance += getIBLIrradiance( geometryNormal );
		#endif
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 iblRadiance = getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 iblRadiance = getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_RETROREFLECTION
		#ifdef USE_ANISOTROPY
			vec3 retroIBLRadiance = getIBLAnisotropyRetroRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
		#else
			vec3 retroIBLRadiance = getIBLRetroRadiance( geometryViewDir, geometryNormal, material.roughness );
		#endif
		iblRadiance = mix( iblRadiance, retroIBLRadiance, saturate( material.retroreflectivity ) );
	#endif
	radiance += iblRadiance;
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,lights_fragment_end:`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,lightprobes_pars_fragment:`#if NUM_LIGHT_PROBE_GRIDS > 0
uniform highp sampler3D probesSH[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMin[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMax[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesResolution[ NUM_LIGHT_PROBE_GRIDS ];
bool isInsideLightProbeGrid( vec3 worldPos, vec3 worldNormal, vec3 probesMin, vec3 probesMax, vec3 probesResolution ) {
	vec3 spacing = ( probesMax - probesMin ) / probesResolution;
	vec3 samplePos = worldPos + worldNormal * spacing * 0.5;
	vec3 margin = spacing * 0.01;
	return all( greaterThanEqual( samplePos, probesMin - margin ) ) && all( lessThanEqual( samplePos, probesMax + margin ) );
}
vec3 getLightProbeGridIrradiance( highp sampler3D probesSH, vec3 probesMin, vec3 probesMax, vec3 probesResolution, vec3 worldPos, vec3 worldNormal ) {
	vec3 res = probesResolution;
	vec3 gridRange = probesMax - probesMin;
	vec3 probeSpacing = gridRange / res;
	vec3 samplePos = worldPos + worldNormal * probeSpacing * 0.5;
	vec3 uvw = clamp( ( samplePos - probesMin ) / gridRange, 0.5 / res, 1.0 - 0.5 / res );
	float nz          = res.z;
	float paddedSlices = nz + 2.0;
	float atlasDepth  = 7.0 * paddedSlices;
	float uvZBase     = uvw.z * nz + 1.0;
	vec4 s0 = texture( probesSH, vec3( uvw.xy, ( uvZBase                       ) / atlasDepth ) );
	vec4 s1 = texture( probesSH, vec3( uvw.xy, ( uvZBase +       paddedSlices   ) / atlasDepth ) );
	vec4 s2 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 2.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s3 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 3.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s4 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 4.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s5 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 5.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s6 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 6.0 * paddedSlices   ) / atlasDepth ) );
	vec3 c0 = s0.xyz;
	vec3 c1 = vec3( s0.w, s1.xy );
	vec3 c2 = vec3( s1.zw, s2.x );
	vec3 c3 = s2.yzw;
	vec3 c4 = s3.xyz;
	vec3 c5 = vec3( s3.w, s4.xy );
	vec3 c6 = vec3( s4.zw, s5.x );
	vec3 c7 = s5.yzw;
	vec3 c8 = s6.xyz;
	float x = worldNormal.x, y = worldNormal.y, z = worldNormal.z;
	vec3 result = c0 * 0.886227;
	result += c1 * 2.0 * 0.511664 * y;
	result += c2 * 2.0 * 0.511664 * z;
	result += c3 * 2.0 * 0.511664 * x;
	result += c4 * 2.0 * 0.429043 * x * y;
	result += c5 * 2.0 * 0.429043 * y * z;
	result += c6 * ( 0.743125 * z * z - 0.247708 );
	result += c7 * 2.0 * 0.429043 * x * z;
	result += c8 * 0.429043 * ( x * x - y * y );
	return max( result, vec3( 0.0 ) );
}
#endif`,logdepthbuf_fragment:`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,logdepthbuf_pars_fragment:`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,logdepthbuf_pars_vertex:`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,logdepthbuf_vertex:`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,map_fragment:`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,map_pars_fragment:`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,map_particle_fragment:`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	#if defined( USE_POINTS_UV )
		vec2 uv = vUv;
	#else
		vec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;
	#endif
#endif
#ifdef USE_MAP
	diffuseColor *= texture2D( map, uv );
#endif
#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, uv ).g;
#endif`,map_particle_pars_fragment:`#if defined( USE_POINTS_UV )
	varying vec2 vUv;
#else
	#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
		uniform mat3 uvTransform;
	#endif
#endif
#ifdef USE_MAP
	uniform sampler2D map;
#endif
#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,metalnessmap_fragment:`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,metalnessmap_pars_fragment:`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,morphinstance_vertex:`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,morphcolor_vertex:`#if defined( USE_MORPHCOLORS )
	#if defined( USE_COLOR_ALPHA )
		vColor *= morphTargetBaseInfluence;
	#elif defined( USE_COLOR )
		vColor.rgb *= morphTargetBaseInfluence;
	#endif
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor.rgb += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,morphnormal_vertex:`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,morphtarget_pars_vertex:`#ifdef USE_MORPHTARGETS
	#ifndef USE_INSTANCING_MORPH
		uniform float morphTargetBaseInfluence;
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	#endif
	uniform sampler2DArray morphTargetsTexture;
	uniform ivec2 morphTargetsTextureSize;
	vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
		int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
		int y = texelIndex / morphTargetsTextureSize.x;
		int x = texelIndex - y * morphTargetsTextureSize.x;
		ivec3 morphUV = ivec3( x, y, morphTargetIndex );
		return texelFetch( morphTargetsTexture, morphUV, 0 );
	}
#endif`,morphtarget_vertex:`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,normal_fragment_begin:`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
#ifdef FLAT_SHADED
	vec3 fdx = dFdx( vViewPosition );
	vec3 fdy = dFdy( vViewPosition );
	vec3 normal = normalize( cross( fdx, fdy ) );
#else
	vec3 normal = normalize( vNormal );
	#ifdef DOUBLE_SIDED
		normal *= faceDirection;
	#endif
#endif
#if defined( USE_NORMALMAP_TANGENTSPACE ) || defined( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY )
	#ifdef USE_TANGENT
		mat3 tbn = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn = getTangentFrame( - vViewPosition, normal,
		#if defined( USE_NORMALMAP )
			vNormalMapUv
		#elif defined( USE_CLEARCOAT_NORMALMAP )
			vClearcoatNormalMapUv
		#else
			vUv
		#endif
		);
	#endif
	#ifdef DOUBLE_SIDED
		tbn[0] *= faceDirection;
		tbn[1] *= faceDirection;
	#endif
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	#ifdef USE_TANGENT
		mat3 tbn2 = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn2 = getTangentFrame( - vViewPosition, normal, vClearcoatNormalMapUv );
	#endif
	#ifdef DOUBLE_SIDED
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,normal_fragment_maps:`#ifdef USE_NORMALMAP_OBJECTSPACE
	normal = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#ifdef FLIP_SIDED
		normal = - normal;
	#endif
	#ifdef DOUBLE_SIDED
		normal = normal * faceDirection;
	#endif
	normal = normalize( normalMatrix * normal );
#elif defined( USE_NORMALMAP_TANGENTSPACE )
	vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#if defined( USE_PACKED_NORMALMAP )
		mapN = vec3( mapN.xy, sqrt( saturate( 1.0 - dot( mapN.xy, mapN.xy ) ) ) );
	#endif
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,normal_pars_fragment:`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,normal_pars_vertex:`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,normal_vertex:`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,normalmap_pars_fragment:`#ifdef USE_NORMALMAP
	uniform sampler2D normalMap;
	uniform vec2 normalScale;
#endif
#ifdef USE_NORMALMAP_OBJECTSPACE
	uniform mat3 normalMatrix;
#endif
#if ! defined ( USE_TANGENT ) && ( defined ( USE_NORMALMAP_TANGENTSPACE ) || defined ( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY ) )
	mat3 getTangentFrame( vec3 eye_pos, vec3 surf_norm, vec2 uv ) {
		vec3 q0 = dFdx( eye_pos.xyz );
		vec3 q1 = dFdy( eye_pos.xyz );
		vec2 st0 = dFdx( uv.st );
		vec2 st1 = dFdy( uv.st );
		vec3 N = surf_norm;
		vec3 q1perp = cross( q1, N );
		vec3 q0perp = cross( N, q0 );
		vec3 T = q1perp * st0.x + q0perp * st1.x;
		vec3 B = q1perp * st0.y + q0perp * st1.y;
		float det = max( dot( T, T ), dot( B, B ) );
		float scale = ( det == 0.0 ) ? 0.0 : inversesqrt( det );
		return mat3( T * scale, B * scale, N );
	}
#endif`,clearcoat_normal_fragment_begin:`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,clearcoat_normal_fragment_maps:`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,clearcoat_pars_fragment:`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,iridescence_pars_fragment:`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,opaque_fragment:`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,packing:`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;const float ShiftRight8 = 1. / 256.;
const float Inv255 = 1. / 255.;
const vec4 PackFactors = vec4( 1.0, 256.0, 256.0 * 256.0, 256.0 * 256.0 * 256.0 );
const vec2 UnpackFactors2 = vec2( UnpackDownscale, 1.0 / PackFactors.g );
const vec3 UnpackFactors3 = vec3( UnpackDownscale / PackFactors.rg, 1.0 / PackFactors.b );
const vec4 UnpackFactors4 = vec4( UnpackDownscale / PackFactors.rgb, 1.0 / PackFactors.a );
vec4 packDepthToRGBA( const in float v ) {
	if( v <= 0.0 )
		return vec4( 0., 0., 0., 0. );
	if( v >= 1.0 )
		return vec4( 1., 1., 1., 1. );
	float vuf;
	float af = modf( v * PackFactors.a, vuf );
	float bf = modf( vuf * ShiftRight8, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec4( vuf * Inv255, gf * PackUpscale, bf * PackUpscale, af );
}
vec3 packDepthToRGB( const in float v ) {
	if( v <= 0.0 )
		return vec3( 0., 0., 0. );
	if( v >= 1.0 )
		return vec3( 1., 1., 1. );
	float vuf;
	float bf = modf( v * PackFactors.b, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec3( vuf * Inv255, gf * PackUpscale, bf );
}
vec2 packDepthToRG( const in float v ) {
	if( v <= 0.0 )
		return vec2( 0., 0. );
	if( v >= 1.0 )
		return vec2( 1., 1. );
	float vuf;
	float gf = modf( v * 256., vuf );
	return vec2( vuf * Inv255, gf );
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors4 );
}
float unpackRGBToDepth( const in vec3 v ) {
	return dot( v, UnpackFactors3 );
}
float unpackRGToDepth( const in vec2 v ) {
	return v.r * UnpackFactors2.r + v.g * UnpackFactors2.g;
}
vec4 pack2HalfToRGBA( const in vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( const in vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {
	#ifdef USE_REVERSED_DEPTH_BUFFER
	
		return depth * ( far - near ) - far;
	#else
		return depth * ( near - far ) - near;
	#endif
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	
	#ifdef USE_REVERSED_DEPTH_BUFFER
		return ( near * far ) / ( ( near - far ) * depth - near );
	#else
		return ( near * far ) / ( ( far - near ) * depth - far );
	#endif
}`,premultiplied_alpha_fragment:`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,project_vertex:`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,dithering_fragment:`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,dithering_pars_fragment:`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,roughnessmap_fragment:`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,roughnessmap_pars_fragment:`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,shadowmap_pars_fragment:`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		#define SUN_LIGHT_CASCADES 2
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#else
			uniform sampler2D sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#endif
		uniform mat4 sunShadowMatrix[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		uniform vec4 sunShadowCascade[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
		struct SunLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SunLightShadow sunLightShadows[ NUM_SUN_LIGHT_SHADOWS ];
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#else
			uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#endif
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#else
			uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#endif
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform samplerCubeShadow pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#elif defined( SHADOWMAP_TYPE_BASIC )
			uniform samplerCube pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#endif
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float interleavedGradientNoise( vec2 position ) {
			return fract( 52.9829189 * fract( dot( position, vec2( 0.06711056, 0.00583715 ) ) ) );
		}
		vec2 vogelDiskSample( int sampleIndex, int samplesCount, float phi ) {
			const float goldenAngle = 2.399963229728653;
			float r = sqrt( ( float( sampleIndex ) + 0.5 ) / float( samplesCount ) );
			float theta = float( sampleIndex ) * goldenAngle + phi;
			return vec2( cos( theta ), sin( theta ) ) * r;
		}
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float getShadow( sampler2DShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
				vec2 radius = shadowRadius * texelSize;
				float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
				shadow = (
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 0, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 1, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 2, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 3, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 4, 5, phi ) * radius, shadowCoord.z ) )
				) * 0.2;
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#elif defined( SHADOWMAP_TYPE_VSM )
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 distribution = texture2D( shadowMap, shadowCoord.xy ).rg;
				float mean = distribution.x;
				float variance = distribution.y * distribution.y;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					float hard_shadow = step( mean, shadowCoord.z );
				#else
					float hard_shadow = step( shadowCoord.z, mean );
				#endif
				
				if ( hard_shadow == 1.0 ) {
					shadow = 1.0;
				} else {
					variance = max( variance, 0.0000001 );
					float d = shadowCoord.z - mean;
					float p_max = variance / ( variance + d * d );
					p_max = clamp( ( p_max - 0.3 ) / 0.65, 0.0, 1.0 );
					shadow = max( hard_shadow, p_max );
				}
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#else
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				float depth = texture2D( shadowMap, shadowCoord.xy ).r;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					shadow = step( depth, shadowCoord.z );
				#else
					shadow = step( shadowCoord.z, depth );
				#endif
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#endif
	#if NUM_SUN_LIGHT_SHADOWS > 0
		float getSunShadow(
			#if defined( SHADOWMAP_TYPE_PCF )
				sampler2DShadow shadowMap,
			#else
				sampler2D shadowMap,
			#endif
			SunLightShadow sunLightShadow,
			int shadowIndex
		) {
			vec4 shadowWorldPosition = vec4( vSunShadowWorldPosition.xyz + vSunShadowWorldNormal * sunLightShadow.shadowNormalBias, 1.0 );
			float viewDepth = vSunShadowWorldPosition.w;
			int cascadeOffset = shadowIndex * SUN_LIGHT_CASCADES;
			float shadow = 1.0;
			for ( int i = SUN_LIGHT_CASCADES - 1; i >= 0; i -- ) {
				vec4 cascade = sunShadowCascade[ cascadeOffset + i ];
				if ( viewDepth >= cascade.x && viewDepth < cascade.y ) {
					float cascadeShadow = getShadow(
						shadowMap,
						sunLightShadow.shadowMapSize,
						sunLightShadow.shadowIntensity,
						sunLightShadow.shadowBias,
						sunLightShadow.shadowRadius,
						sunShadowMatrix[ cascadeOffset + i ] * shadowWorldPosition
					);
					shadow = mix( cascadeShadow, shadow, smoothstep( cascade.z, cascade.y, viewDepth ) );
				}
			}
			return shadow;
		}
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	#if defined( SHADOWMAP_TYPE_PCF )
	float getPointShadow( samplerCubeShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 bd3D = normalize( lightToPosition );
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float lightDistance = length( lightToPosition );
			float depthRange = shadowCameraFar - shadowCameraNear;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				float depthA = - shadowCameraNear / depthRange - shadowBias;
				float depthB = shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#else
				float depthA = shadowCameraFar / depthRange + shadowBias;
				float depthB = - shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#endif
			float texelSize = shadowRadius / shadowMapSize.x;
			vec3 absDir = abs( bd3D );
			vec3 tangent = absDir.x > absDir.z ? vec3( 0.0, 1.0, 0.0 ) : vec3( 1.0, 0.0, 0.0 );
			tangent = normalize( cross( bd3D, tangent ) );
			vec3 bitangent = cross( bd3D, tangent );
			float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
			shadow = 0.0;
			for ( int i = 0; i < 5; i ++ ) {
				vec2 offset = vogelDiskSample( i, 5, phi );
				vec3 direction = bd3D + ( tangent * offset.x + bitangent * offset.y ) * texelSize;
				vec3 absDirection = abs( direction );
				float dp = depthA + depthB / max( max( absDirection.x, absDirection.y ), absDirection.z );
				shadow += texture( shadowMap, vec4( direction, dp ) );
			}
			shadow *= 0.2;
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#elif defined( SHADOWMAP_TYPE_BASIC )
	float getPointShadow( samplerCube shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float dp = ( shadowCameraFar * ( viewSpaceZ - shadowCameraNear ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			float depth = textureCube( shadowMap, bd3D ).r;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				depth = 1.0 - depth;
			#endif
			shadow = step( dp, depth );
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#endif
	#endif
#endif`,shadowmap_pars_vertex:`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform mat4 pointShadowMatrix[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,shadowmap_vertex:`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	#ifdef HAS_NORMAL
		vec3 shadowWorldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
	#else
		vec3 shadowWorldNormal = vec3( 0.0 );
	#endif
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_SUN_LIGHT_SHADOWS > 0
		vSunShadowWorldPosition = vec4( worldPosition.xyz, - mvPosition.z );
		vSunShadowWorldNormal = shadowWorldNormal;
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * directionalLightShadows[ i ].shadowNormalBias, 0 );
			vDirectionalShadowCoord[ i ] = directionalShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * pointLightShadows[ i ].shadowNormalBias, 0 );
			vPointShadowCoord[ i ] = pointShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
#endif
#if NUM_SPOT_LIGHT_COORDS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_COORDS; i ++ ) {
		shadowWorldPosition = worldPosition;
		#if ( defined( USE_SHADOWMAP ) && UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
			shadowWorldPosition.xyz += shadowWorldNormal * spotLightShadows[ i ].shadowNormalBias;
		#endif
		vSpotLightCoord[ i ] = spotLightMatrix[ i ] * shadowWorldPosition;
	}
	#pragma unroll_loop_end
#endif`,shadowmask_pars_fragment:`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHT_SHADOWS; i ++ ) {
		sunLight = sunLightShadows[ i ];
		shadow *= receiveShadow ? getSunShadow( sunShadowMap[ i ], sunLight, UNROLLED_LOOP_INDEX ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowIntensity, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowIntensity, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0 && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowIntensity, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,skinbase_vertex:`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,skinning_pars_vertex:`#ifdef USE_SKINNING
	uniform mat4 bindMatrix;
	uniform mat4 bindMatrixInverse;
	uniform highp sampler2D boneTexture;
	mat4 getBoneMatrix( const in float i ) {
		int size = textureSize( boneTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( boneTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( boneTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( boneTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( boneTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
#endif`,skinning_vertex:`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,skinnormal_vertex:`#ifdef USE_SKINNING
	mat4 skinMatrix = mat4( 0.0 );
	skinMatrix += skinWeight.x * boneMatX;
	skinMatrix += skinWeight.y * boneMatY;
	skinMatrix += skinWeight.z * boneMatZ;
	skinMatrix += skinWeight.w * boneMatW;
	skinMatrix = bindMatrixInverse * skinMatrix * bindMatrix;
	objectNormal = vec4( skinMatrix * vec4( objectNormal, 0.0 ) ).xyz;
	#ifdef USE_TANGENT
		objectTangent = vec4( skinMatrix * vec4( objectTangent, 0.0 ) ).xyz;
	#endif
#endif`,specularmap_fragment:`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,specularmap_pars_fragment:`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,tonemapping_fragment:`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,tonemapping_pars_fragment:`#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
uniform float toneMappingExposure;
vec3 LinearToneMapping( vec3 color ) {
	return saturate( toneMappingExposure * color );
}
vec3 ReinhardToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	return saturate( color / ( vec3( 1.0 ) + color ) );
}
vec3 CineonToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	color = max( vec3( 0.0 ), color - 0.004 );
	return pow( ( color * ( 6.2 * color + 0.5 ) ) / ( color * ( 6.2 * color + 1.7 ) + 0.06 ), vec3( 2.2 ) );
}
vec3 RRTAndODTFit( vec3 v ) {
	vec3 a = v * ( v + 0.0245786 ) - 0.000090537;
	vec3 b = v * ( 0.983729 * v + 0.4329510 ) + 0.238081;
	return a / b;
}
vec3 ACESFilmicToneMapping( vec3 color ) {
	const mat3 ACESInputMat = mat3(
		vec3( 0.59719, 0.07600, 0.02840 ),		vec3( 0.35458, 0.90834, 0.13383 ),
		vec3( 0.04823, 0.01566, 0.83777 )
	);
	const mat3 ACESOutputMat = mat3(
		vec3(  1.60475, -0.10208, -0.00327 ),		vec3( -0.53108,  1.10813, -0.07276 ),
		vec3( -0.07367, -0.00605,  1.07602 )
	);
	color *= toneMappingExposure / 0.6;
	color = ACESInputMat * color;
	color = RRTAndODTFit( color );
	color = ACESOutputMat * color;
	return saturate( color );
}
const mat3 LINEAR_REC2020_TO_LINEAR_SRGB = mat3(
	vec3( 1.6605, - 0.1246, - 0.0182 ),
	vec3( - 0.5876, 1.1329, - 0.1006 ),
	vec3( - 0.0728, - 0.0083, 1.1187 )
);
const mat3 LINEAR_SRGB_TO_LINEAR_REC2020 = mat3(
	vec3( 0.6274, 0.0691, 0.0164 ),
	vec3( 0.3293, 0.9195, 0.0880 ),
	vec3( 0.0433, 0.0113, 0.8956 )
);
vec3 agxDefaultContrastApprox( vec3 x ) {
	vec3 x2 = x * x;
	vec3 x4 = x2 * x2;
	return + 15.5 * x4 * x2
		- 40.14 * x4 * x
		+ 31.96 * x4
		- 6.868 * x2 * x
		+ 0.4298 * x2
		+ 0.1191 * x
		- 0.00232;
}
vec3 AgXToneMapping( vec3 color ) {
	const mat3 AgXInsetMatrix = mat3(
		vec3( 0.856627153315983, 0.137318972929847, 0.11189821299995 ),
		vec3( 0.0951212405381588, 0.761241990602591, 0.0767994186031903 ),
		vec3( 0.0482516061458583, 0.101439036467562, 0.811302368396859 )
	);
	const mat3 AgXOutsetMatrix = mat3(
		vec3( 1.1271005818144368, - 0.1413297634984383, - 0.14132976349843826 ),
		vec3( - 0.11060664309660323, 1.157823702216272, - 0.11060664309660294 ),
		vec3( - 0.016493938717834573, - 0.016493938717834257, 1.2519364065950405 )
	);
	const float AgxMinEv = - 12.47393;	const float AgxMaxEv = 4.026069;
	color *= toneMappingExposure;
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	color = clamp( color, 0.0, 1.0 );
	return color;
}
vec3 NeutralToneMapping( vec3 color ) {
	const float StartCompression = 0.8 - 0.04;
	const float Desaturation = 0.15;
	color *= toneMappingExposure;
	float x = min( color.r, min( color.g, color.b ) );
	float offset = x < 0.08 ? x - 6.25 * x * x : 0.04;
	color -= offset;
	float peak = max( color.r, max( color.g, color.b ) );
	if ( peak < StartCompression ) return color;
	float d = 1. - StartCompression;
	float newPeak = 1. - d * d / ( peak + d - StartCompression );
	color *= newPeak / peak;
	float g = 1. - 1. / ( Desaturation * ( peak - newPeak ) + 1. );
	return mix( color, vec3( newPeak ), g );
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,transmission_fragment:`#ifdef USE_TRANSMISSION
	material.transmission = transmission;
	material.transmissionAlpha = 1.0;
	material.thickness = thickness;
	material.attenuationDistance = attenuationDistance;
	material.attenuationColor = attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		material.transmission *= texture2D( transmissionMap, vTransmissionMapUv ).r;
	#endif
	#ifdef USE_THICKNESSMAP
		material.thickness *= texture2D( thicknessMap, vThicknessMapUv ).g;
	#endif
	vec3 pos = vWorldPosition;
	vec3 v = normalize( cameraPosition - pos );
	vec3 n = transformNormalByInverseViewMatrix( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseContribution, material.specularColorBlended, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,transmission_pars_fragment:`#ifdef USE_TRANSMISSION
	uniform float transmission;
	uniform float thickness;
	uniform float attenuationDistance;
	uniform vec3 attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		uniform sampler2D transmissionMap;
	#endif
	#ifdef USE_THICKNESSMAP
		uniform sampler2D thicknessMap;
	#endif
	uniform vec2 transmissionSamplerSize;
	uniform sampler2D transmissionSamplerMap;
	uniform mat4 modelMatrix;
	uniform mat4 projectionMatrix;
	varying vec3 vWorldPosition;
	float w0( float a ) {
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - a + 3.0 ) - 3.0 ) + 1.0 );
	}
	float w1( float a ) {
		return ( 1.0 / 6.0 ) * ( a *  a * ( 3.0 * a - 6.0 ) + 4.0 );
	}
	float w2( float a ){
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - 3.0 * a + 3.0 ) + 3.0 ) + 1.0 );
	}
	float w3( float a ) {
		return ( 1.0 / 6.0 ) * ( a * a * a );
	}
	float g0( float a ) {
		return w0( a ) + w1( a );
	}
	float g1( float a ) {
		return w2( a ) + w3( a );
	}
	float h0( float a ) {
		return - 1.0 + w1( a ) / ( w0( a ) + w1( a ) );
	}
	float h1( float a ) {
		return 1.0 + w3( a ) / ( w2( a ) + w3( a ) );
	}
	vec4 bicubic( sampler2D tex, vec2 uv, vec4 texelSize, float lod ) {
		uv = uv * texelSize.zw + 0.5;
		vec2 iuv = floor( uv );
		vec2 fuv = fract( uv );
		float g0x = g0( fuv.x );
		float g1x = g1( fuv.x );
		float h0x = h0( fuv.x );
		float h1x = h1( fuv.x );
		float h0y = h0( fuv.y );
		float h1y = h1( fuv.y );
		vec2 p0 = ( vec2( iuv.x + h0x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p1 = ( vec2( iuv.x + h1x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p2 = ( vec2( iuv.x + h0x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		vec2 p3 = ( vec2( iuv.x + h1x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		return g0( fuv.y ) * ( g0x * textureLod( tex, p0, lod ) + g1x * textureLod( tex, p1, lod ) ) +
			g1( fuv.y ) * ( g0x * textureLod( tex, p2, lod ) + g1x * textureLod( tex, p3, lod ) );
	}
	vec4 textureBicubic( sampler2D sampler, vec2 uv, float lod ) {
		vec2 fLodSize = vec2( textureSize( sampler, int( lod ) ) );
		vec2 cLodSize = vec2( textureSize( sampler, int( lod + 1.0 ) ) );
		vec2 fLodSizeInv = 1.0 / fLodSize;
		vec2 cLodSizeInv = 1.0 / cLodSize;
		vec4 fSample = bicubic( sampler, uv, vec4( fLodSizeInv, fLodSize ), floor( lod ) );
		vec4 cSample = bicubic( sampler, uv, vec4( cLodSizeInv, cLodSize ), ceil( lod ) );
		return mix( fSample, cSample, fract( lod ) );
	}
	vec3 getVolumeTransmissionRay( const in vec3 n, const in vec3 v, const in float thickness, const in float ior, const in mat4 modelMatrix ) {
		vec3 refractionVector = refract( - v, normalize( n ), 1.0 / ior );
		vec3 modelScale;
		modelScale.x = length( vec3( modelMatrix[ 0 ].xyz ) );
		modelScale.y = length( vec3( modelMatrix[ 1 ].xyz ) );
		modelScale.z = length( vec3( modelMatrix[ 2 ].xyz ) );
		return normalize( refractionVector ) * thickness * modelScale;
	}
	float applyIorToRoughness( const in float roughness, const in float ior ) {
		return roughness * clamp( ior * 2.0 - 2.0, 0.0, 1.0 );
	}
	vec4 getTransmissionSample( const in vec2 fragCoord, const in float roughness, const in float ior ) {
		float lod = log2( transmissionSamplerSize.x ) * applyIorToRoughness( roughness, ior );
		return textureBicubic( transmissionSamplerMap, fragCoord.xy, lod );
	}
	vec3 volumeAttenuation( const in float transmissionDistance, const in vec3 attenuationColor, const in float attenuationDistance ) {
		if ( isinf( attenuationDistance ) ) {
			return vec3( 1.0 );
		} else {
			vec3 attenuationCoefficient = -log( attenuationColor ) / attenuationDistance;
			vec3 transmittance = exp( - attenuationCoefficient * transmissionDistance );			return transmittance;
		}
	}
	vec4 getIBLVolumeRefraction( const in vec3 n, const in vec3 v, const in float roughness, const in vec3 diffuseColor,
		const in vec3 specularColor, const in float specularF90, const in vec3 position, const in mat4 modelMatrix,
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float dispersion, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec4 transmittedLight;
		vec3 transmittance;
		#ifdef USE_DISPERSION
			float halfSpread = ( ior - 1.0 ) * 0.025 * dispersion;
			vec3 iors = vec3( ior - halfSpread, ior, ior + halfSpread );
			for ( int i = 0; i < 3; i ++ ) {
				vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, iors[ i ], modelMatrix );
				vec3 refractedRayExit = position + transmissionRay;
				vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
				vec2 refractionCoords = ndcPos.xy / ndcPos.w;
				refractionCoords += 1.0;
				refractionCoords /= 2.0;
				vec4 transmissionSample = getTransmissionSample( refractionCoords, roughness, iors[ i ] );
				transmittedLight[ i ] = transmissionSample[ i ];
				transmittedLight.a += transmissionSample.a;
				transmittance[ i ] = diffuseColor[ i ] * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance )[ i ];
			}
			transmittedLight.a /= 3.0;
		#else
			vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
			vec3 refractedRayExit = position + transmissionRay;
			vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
			vec2 refractionCoords = ndcPos.xy / ndcPos.w;
			refractionCoords += 1.0;
			refractionCoords /= 2.0;
			transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
			transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		#endif
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,uv_pars_fragment:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	varying vec2 vDiffuseRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_SPECULARMAP
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,uv_pars_vertex:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	uniform mat3 mapTransform;
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	uniform mat3 alphaMapTransform;
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	uniform mat3 lightMapTransform;
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	uniform mat3 aoMapTransform;
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	uniform mat3 bumpMapTransform;
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	uniform mat3 normalMapTransform;
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_DISPLACEMENTMAP
	uniform mat3 displacementMapTransform;
	varying vec2 vDisplacementMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	uniform mat3 emissiveMapTransform;
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	uniform mat3 metalnessMapTransform;
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	uniform mat3 roughnessMapTransform;
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	uniform mat3 diffuseRoughnessMapTransform;
	varying vec2 vDiffuseRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	uniform mat3 anisotropyMapTransform;
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	uniform mat3 clearcoatMapTransform;
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform mat3 clearcoatNormalMapTransform;
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform mat3 clearcoatRoughnessMapTransform;
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	uniform mat3 sheenColorMapTransform;
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	uniform mat3 sheenRoughnessMapTransform;
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	uniform mat3 iridescenceMapTransform;
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform mat3 iridescenceThicknessMapTransform;
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SPECULARMAP
	uniform mat3 specularMapTransform;
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	uniform mat3 specularColorMapTransform;
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	uniform mat3 specularIntensityMapTransform;
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,uv_vertex:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	vUv = vec3( uv, 1 ).xy;
#endif
#ifdef USE_MAP
	vMapUv = ( mapTransform * vec3( MAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ALPHAMAP
	vAlphaMapUv = ( alphaMapTransform * vec3( ALPHAMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_LIGHTMAP
	vLightMapUv = ( lightMapTransform * vec3( LIGHTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_AOMAP
	vAoMapUv = ( aoMapTransform * vec3( AOMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_BUMPMAP
	vBumpMapUv = ( bumpMapTransform * vec3( BUMPMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_NORMALMAP
	vNormalMapUv = ( normalMapTransform * vec3( NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DISPLACEMENTMAP
	vDisplacementMapUv = ( displacementMapTransform * vec3( DISPLACEMENTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_EMISSIVEMAP
	vEmissiveMapUv = ( emissiveMapTransform * vec3( EMISSIVEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_METALNESSMAP
	vMetalnessMapUv = ( metalnessMapTransform * vec3( METALNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ROUGHNESSMAP
	vRoughnessMapUv = ( roughnessMapTransform * vec3( ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	vDiffuseRoughnessMapUv = ( diffuseRoughnessMapTransform * vec3( DIFFUSE_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ANISOTROPYMAP
	vAnisotropyMapUv = ( anisotropyMapTransform * vec3( ANISOTROPYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOATMAP
	vClearcoatMapUv = ( clearcoatMapTransform * vec3( CLEARCOATMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	vClearcoatNormalMapUv = ( clearcoatNormalMapTransform * vec3( CLEARCOAT_NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	vClearcoatRoughnessMapUv = ( clearcoatRoughnessMapTransform * vec3( CLEARCOAT_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCEMAP
	vIridescenceMapUv = ( iridescenceMapTransform * vec3( IRIDESCENCEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	vIridescenceThicknessMapUv = ( iridescenceThicknessMapTransform * vec3( IRIDESCENCE_THICKNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_COLORMAP
	vSheenColorMapUv = ( sheenColorMapTransform * vec3( SHEEN_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	vSheenRoughnessMapUv = ( sheenRoughnessMapTransform * vec3( SHEEN_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULARMAP
	vSpecularMapUv = ( specularMapTransform * vec3( SPECULARMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_COLORMAP
	vSpecularColorMapUv = ( specularColorMapTransform * vec3( SPECULAR_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	vSpecularIntensityMapUv = ( specularIntensityMapTransform * vec3( SPECULAR_INTENSITYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_TRANSMISSIONMAP
	vTransmissionMapUv = ( transmissionMapTransform * vec3( TRANSMISSIONMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_THICKNESSMAP
	vThicknessMapUv = ( thicknessMapTransform * vec3( THICKNESSMAP_UV, 1 ) ).xy;
#endif`,worldpos_vertex:`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,background_vert:`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,background_frag:`uniform sampler2D t2D;
uniform float backgroundIntensity;
varying vec2 vUv;
void main() {
	vec4 texColor = texture2D( t2D, vUv );
	#ifdef DECODE_VIDEO_TEXTURE
		texColor = vec4( mix( pow( texColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), texColor.rgb * 0.0773993808, vec3( lessThanEqual( texColor.rgb, vec3( 0.04045 ) ) ) ), texColor.w );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,backgroundCube_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,backgroundCube_frag:`uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <envmap_common_pars_fragment>
void main() {
	#ifdef ENVMAP_TYPE_PMREM
		vec4 texColor = textureLod( envMap, backgroundRotation * vWorldDirection, roughnessToMip( backgroundBlurriness ) );
	#else
		vec4 texColor = textureCube( envMap, backgroundRotation * vWorldDirection );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,cube_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,cube_frag:`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,depth_vert:`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
varying vec2 vHighPrecisionZW;
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vHighPrecisionZW = gl_Position.zw;
}`,depth_frag:`#if DEPTH_PACKING == 3200
	uniform float opacity;
#endif
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
varying vec2 vHighPrecisionZW;
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <logdepthbuf_fragment>
	#ifdef USE_REVERSED_DEPTH_BUFFER
		float fragCoordZ = vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ];
	#else
		float fragCoordZ = 0.5 * vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ] + 0.5;
	#endif
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,distance_vert:`#define DISTANCE
varying vec3 vWorldPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <worldpos_vertex>
	#include <clipping_planes_vertex>
	vWorldPosition = worldPosition.xyz;
}`,distance_frag:`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = vec4( dist, 0.0, 0.0, 1.0 );
}`,equirect_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,equirect_frag:`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,linedashed_vert:`uniform float scale;
attribute float lineDistance;
varying float vLineDistance;
#include <common>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	vLineDistance = scale * lineDistance;
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,linedashed_frag:`uniform vec3 diffuse;
uniform float opacity;
uniform float dashSize;
uniform float totalSize;
varying float vLineDistance;
#include <common>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,meshbasic_vert:`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinbase_vertex>
		#include <skinnormal_vertex>
		#include <defaultnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <fog_vertex>
}`,meshbasic_frag:`uniform vec3 diffuse;
uniform float opacity;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		reflectedLight.indirectDiffuse += lightMapTexel.rgb * lightMapIntensity * RECIPROCAL_PI;
	#else
		reflectedLight.indirectDiffuse += vec3( 1.0 );
	#endif
	#include <aomap_fragment>
	reflectedLight.indirectDiffuse *= diffuseColor.rgb;
	vec3 outgoingLight = reflectedLight.indirectDiffuse;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,meshlambert_vert:`#define LAMBERT
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,meshlambert_frag:`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_lambert_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_lambert_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,meshmatcap_vert:`#define MATCAP
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <displacementmap_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
	vViewPosition = - mvPosition.xyz;
}`,meshmatcap_frag:`#define MATCAP
uniform vec3 diffuse;
uniform float opacity;
uniform sampler2D matcap;
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	vec3 viewDir = normalize( vViewPosition );
	vec3 x = normalize( vec3( viewDir.z, 0.0, - viewDir.x ) );
	vec3 y = cross( viewDir, x );
	vec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5;
	#ifdef USE_MATCAP
		vec4 matcapColor = texture2D( matcap, uv );
	#else
		vec4 matcapColor = vec4( vec3( mix( 0.2, 0.8, uv.y ) ), 1.0 );
	#endif
	vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,meshnormal_vert:`#define NORMAL
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	vViewPosition = - mvPosition.xyz;
#endif
}`,meshnormal_frag:`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <uv_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 0.0, 0.0, 0.0, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( normalize( normal ) * 0.5 + 0.5, diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,meshphong_vert:`#define PHONG
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,meshphong_frag:`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_phong_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_phong_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,meshphysical_vert:`#define STANDARD
varying vec3 vViewPosition;
#ifdef USE_TRANSMISSION
	varying vec3 vWorldPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
#ifdef USE_TRANSMISSION
	vWorldPosition = worldPosition.xyz;
#endif
}`,meshphysical_frag:`#define STANDARD
#ifdef PHYSICAL
	#define IOR
	#define USE_SPECULAR
#endif
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float roughness;
uniform float metalness;
uniform float opacity;
#ifdef IOR
	uniform float ior;
#endif
#ifdef USE_SPECULAR
	uniform float specularIntensity;
	uniform vec3 specularColor;
	#ifdef USE_SPECULAR_COLORMAP
		uniform sampler2D specularColorMap;
	#endif
	#ifdef USE_SPECULAR_INTENSITYMAP
		uniform sampler2D specularIntensityMap;
	#endif
#endif
#ifdef USE_CLEARCOAT
	uniform float clearcoat;
	uniform float clearcoatRoughness;
#endif
#ifdef USE_DIFFUSE_ROUGHNESS
	uniform float diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		uniform sampler2D diffuseRoughnessMap;
	#endif
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_RETROREFLECTION
	uniform float retroreflectivity;
#endif
#ifdef USE_IRIDESCENCE
	uniform float iridescence;
	uniform float iridescenceIOR;
	uniform float iridescenceThicknessMinimum;
	uniform float iridescenceThicknessMaximum;
#endif
#ifdef USE_SHEEN
	uniform vec3 sheenColor;
	uniform float sheenRoughness;
	#ifdef USE_SHEEN_COLORMAP
		uniform sampler2D sheenColorMap;
	#endif
	#ifdef USE_SHEEN_ROUGHNESSMAP
		uniform sampler2D sheenRoughnessMap;
	#endif
#endif
#ifdef USE_ANISOTROPY
	uniform vec2 anisotropyVector;
	#ifdef USE_ANISOTROPYMAP
		uniform sampler2D anisotropyMap;
	#endif
#endif
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <iridescence_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_physical_pars_fragment>
#include <transmission_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <clearcoat_pars_fragment>
#include <iridescence_pars_fragment>
#include <roughnessmap_pars_fragment>
#include <metalnessmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <roughnessmap_fragment>
	#include <metalnessmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <clearcoat_normal_fragment_begin>
	#include <clearcoat_normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_physical_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 totalDiffuse = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;
	vec3 totalSpecular = reflectedLight.directSpecular + reflectedLight.indirectSpecular;
	#include <transmission_fragment>
	vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;
	#ifdef USE_SHEEN
 
		outgoingLight = outgoingLight + sheenSpecularDirect + sheenSpecularIndirect;
 
 	#endif
	#ifdef USE_CLEARCOAT
		float dotNVcc = saturate( dot( geometryClearcoatNormal, geometryViewDir ) );
		vec3 Fcc = F_Schlick( material.clearcoatF0, material.clearcoatF90, dotNVcc );
		outgoingLight = outgoingLight * ( 1.0 - material.clearcoat * Fcc ) + ( clearcoatSpecularDirect + clearcoatSpecularIndirect ) * material.clearcoat;
	#endif
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,meshtoon_vert:`#define TOON
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,meshtoon_frag:`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <gradientmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_toon_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_toon_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,points_vert:`uniform float size;
uniform float scale;
#include <common>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
#ifdef USE_POINTS_UV
	varying vec2 vUv;
	uniform mat3 uvTransform;
#endif
void main() {
	#ifdef USE_POINTS_UV
		vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	#endif
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	gl_PointSize = size;
	#ifdef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) gl_PointSize *= ( scale / - mvPosition.z );
	#endif
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <fog_vertex>
}`,points_frag:`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <color_pars_fragment>
#include <map_particle_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_particle_fragment>
	#include <color_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,shadow_vert:`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,shadow_frag:`uniform vec3 color;
uniform float opacity;
#include <common>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <logdepthbuf_pars_fragment>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
void main() {
	#include <logdepthbuf_fragment>
	gl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,sprite_vert:`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix[ 3 ];
	vec2 scale = vec2( length( modelMatrix[ 0 ].xyz ), length( modelMatrix[ 1 ].xyz ) );
	#ifndef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) scale *= - mvPosition.z;
	#endif
	vec2 alignedPosition = ( position.xy - ( center - vec2( 0.5 ) ) ) * scale;
	vec2 rotatedPosition;
	rotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;
	rotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;
	mvPosition.xy += rotatedPosition;
	gl_Position = projectionMatrix * mvPosition;
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,sprite_frag:`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`},J={common:{diffuse:{value:new K(0xffffff)},opacity:{value:1},map:{value:null},mapTransform:{value:new G},alphaMap:{value:null},alphaMapTransform:{value:new G},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new G}},envmap:{envMap:{value:null},envMapRotation:{value:new G},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new G}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new G}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new G},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new G},normalScale:{value:new U(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new G},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new G}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new G}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new G}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new K(0xffffff)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new K(0xffffff)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new G},alphaTest:{value:0},uvTransform:{value:new G}},sprite:{diffuse:{value:new K(0xffffff)},opacity:{value:1},center:{value:new U(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new G},alphaMap:{value:null},alphaMapTransform:{value:new G},alphaTest:{value:0}}},pc={basic:{uniforms:Wo([J.common,J.specularmap,J.envmap,J.aomap,J.lightmap,J.fog]),vertexShader:q.meshbasic_vert,fragmentShader:q.meshbasic_frag},lambert:{uniforms:Wo([J.common,J.specularmap,J.envmap,J.aomap,J.lightmap,J.emissivemap,J.bumpmap,J.normalmap,J.displacementmap,J.fog,J.lights,{emissive:{value:new K(0)},envMapIntensity:{value:1}}]),vertexShader:q.meshlambert_vert,fragmentShader:q.meshlambert_frag},phong:{uniforms:Wo([J.common,J.specularmap,J.envmap,J.aomap,J.lightmap,J.emissivemap,J.bumpmap,J.normalmap,J.displacementmap,J.fog,J.lights,{emissive:{value:new K(0)},specular:{value:new K(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:q.meshphong_vert,fragmentShader:q.meshphong_frag},standard:{uniforms:Wo([J.common,J.envmap,J.aomap,J.lightmap,J.emissivemap,J.bumpmap,J.normalmap,J.displacementmap,J.roughnessmap,J.metalnessmap,J.fog,J.lights,{emissive:{value:new K(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:q.meshphysical_vert,fragmentShader:q.meshphysical_frag},toon:{uniforms:Wo([J.common,J.aomap,J.lightmap,J.emissivemap,J.bumpmap,J.normalmap,J.displacementmap,J.gradientmap,J.fog,J.lights,{emissive:{value:new K(0)}}]),vertexShader:q.meshtoon_vert,fragmentShader:q.meshtoon_frag},matcap:{uniforms:Wo([J.common,J.bumpmap,J.normalmap,J.displacementmap,J.fog,{matcap:{value:null}}]),vertexShader:q.meshmatcap_vert,fragmentShader:q.meshmatcap_frag},points:{uniforms:Wo([J.points,J.fog]),vertexShader:q.points_vert,fragmentShader:q.points_frag},dashed:{uniforms:Wo([J.common,J.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:q.linedashed_vert,fragmentShader:q.linedashed_frag},depth:{uniforms:Wo([J.common,J.displacementmap]),vertexShader:q.depth_vert,fragmentShader:q.depth_frag},normal:{uniforms:Wo([J.common,J.bumpmap,J.normalmap,J.displacementmap,{opacity:{value:1}}]),vertexShader:q.meshnormal_vert,fragmentShader:q.meshnormal_frag},sprite:{uniforms:Wo([J.sprite,J.fog]),vertexShader:q.sprite_vert,fragmentShader:q.sprite_frag},background:{uniforms:{uvTransform:{value:new G},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:q.background_vert,fragmentShader:q.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new G}},vertexShader:q.backgroundCube_vert,fragmentShader:q.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:q.cube_vert,fragmentShader:q.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:q.equirect_vert,fragmentShader:q.equirect_frag},distance:{uniforms:Wo([J.common,J.displacementmap,{referencePosition:{value:new W},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:q.distance_vert,fragmentShader:q.distance_frag},shadow:{uniforms:Wo([J.lights,J.fog,{color:{value:new K(0)},opacity:{value:1}}]),vertexShader:q.shadow_vert,fragmentShader:q.shadow_frag}};pc.physical={uniforms:Wo([pc.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new G},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new G},clearcoatNormalScale:{value:new U(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new G},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new G},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new G},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new G},sheen:{value:0},sheenColor:{value:new K(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new G},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new G},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new G},transmissionSamplerSize:{value:new U},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new G},attenuationDistance:{value:0},attenuationColor:{value:new K(0)},specularColor:{value:new K(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new G},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new G},anisotropyVector:{value:new U},anisotropyMap:{value:null},anisotropyMapTransform:{value:new G}}]),vertexShader:q.meshphysical_vert,fragmentShader:q.meshphysical_frag};var mc={r:0,b:0,g:0},hc=new Hn,gc=new G;gc.set(-1,0,0,0,1,0,0,0,1);function _c(e,t,n,r,i,a){let o=new K(0),s=i===!0?0:1,c,l,u=null,d=0,f=null;function p(e){let n=e.isScene===!0?e.background:null;if(n&&n.isTexture){let r=e.backgroundBlurriness>0;n=t.get(n,r)}return n}function m(t){let r=!1,i=p(t);i===null?g(o,s):i&&i.isColor&&(g(i,1),r=!0);let c=e.xr.getEnvironmentBlendMode();c===`additive`?n.buffers.color.setClear(0,0,0,1,a):c===`alpha-blend`&&n.buffers.color.setClear(0,0,0,0,a),(e.autoClear||r)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil))}function h(t,n){let i=p(n);i&&i.isCubeTexture?(l===void 0&&(l=new Ki(new Ca(1,1,1),new Zo({name:`BackgroundCubeMaterial`,uniforms:Uo(pc.backgroundCube.uniforms),vertexShader:pc.backgroundCube.vertexShader,fragmentShader:pc.backgroundCube.fragmentShader,side:1,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute(`normal`),l.geometry.deleteAttribute(`uv`),l.onBeforeRender=function(e,t,n){this.matrixWorld.copyPosition(n.matrixWorld)},Object.defineProperty(l.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),r.update(l)),l.material.uniforms.envMap.value=i,l.material.uniforms.backgroundBlurriness.value=n.backgroundBlurriness,l.material.uniforms.backgroundIntensity.value=n.backgroundIntensity,l.material.uniforms.backgroundRotation.value.setFromMatrix4(hc.makeRotationFromEuler(n.backgroundRotation)).transpose(),i.isRenderTargetTexture===!1&&l.material.uniforms.backgroundRotation.value.premultiply(gc),l.material.toneMapped=En.getTransfer(i.colorSpace)!==kt,(u!==i||d!==i.version||f!==e.toneMapping)&&(l.material.needsUpdate=!0,u=i,d=i.version,f=e.toneMapping),l.layers.enableAll(),t.unshift(l,l.geometry,l.material,0,0,null)):i&&i.isTexture&&(c===void 0&&(c=new Ki(new Bo(2,2),new Zo({name:`BackgroundMaterial`,uniforms:Uo(pc.background.uniforms),vertexShader:pc.background.vertexShader,fragmentShader:pc.background.fragmentShader,side:0,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute(`normal`),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),r.update(c)),c.material.uniforms.t2D.value=i,c.material.uniforms.backgroundIntensity.value=n.backgroundIntensity,c.material.toneMapped=En.getTransfer(i.colorSpace)!==kt,i.matrixAutoUpdate===!0&&i.updateMatrix(),c.material.uniforms.uvTransform.value.copy(i.matrix),(u!==i||d!==i.version||f!==e.toneMapping)&&(c.material.needsUpdate=!0,u=i,d=i.version,f=e.toneMapping),c.layers.enableAll(),t.unshift(c,c.geometry,c.material,0,0,null))}function g(t,r){t.getRGB(mc,qo(e)),n.buffers.color.setClear(mc.r,mc.g,mc.b,r,a)}function _(){l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return o},setClearColor:function(e,t=1){o.set(e),s=t,g(o,s)},getClearAlpha:function(){return s},setClearAlpha:function(e){s=e,g(o,s)},render:m,addToRenderList:h,dispose:_}}function vc(e,t){let n=e.getParameter(e.MAX_VERTEX_ATTRIBS),r={},i=f(null),a=i,o=!1;function s(n,r,i,s,c){let u=!1,f=d(n,s,i,r);a!==f&&(a=f,l(a.object)),u=p(n,s,i,c),u&&m(n,s,i,c),c!==null&&t.update(c,e.ELEMENT_ARRAY_BUFFER),(u||o)&&(o=!1,b(n,r,i,s),c!==null&&e.bindBuffer(e.ELEMENT_ARRAY_BUFFER,t.get(c).buffer))}function c(){return e.createVertexArray()}function l(t){return e.bindVertexArray(t)}function u(t){return e.deleteVertexArray(t)}function d(e,t,n,i){let a=i.wireframe===!0,o=r[t.id];o===void 0&&(o={},r[t.id]=o);let s=e.isInstancedMesh===!0?e.id:0,l=o[s];l===void 0&&(l={},o[s]=l);let u=l[n.id];u===void 0&&(u={},l[n.id]=u);let d=u[a];return d===void 0&&(d=f(c()),u[a]=d),d}function f(e){let t=[],r=[],i=[];for(let e=0;e<n;e++)t[e]=0,r[e]=0,i[e]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:t,enabledAttributes:r,attributeDivisors:i,object:e,attributes:{},index:null}}function p(e,t,n,r){let i=a.attributes,o=t.attributes,s=0,c=n.getAttributes();for(let t in c)if(c[t].location>=0){let n=i[t],r=o[t];if(r===void 0&&(t===`instanceMatrix`&&e.instanceMatrix&&(r=e.instanceMatrix),t===`instanceColor`&&e.instanceColor&&(r=e.instanceColor)),n===void 0||n.attribute!==r||r&&n.data!==r.data)return!0;s++}return a.attributesNum!==s||a.index!==r}function m(e,t,n,r){let i={},o=t.attributes,s=0,c=n.getAttributes();for(let t in c)if(c[t].location>=0){let n=o[t];n===void 0&&(t===`instanceMatrix`&&e.instanceMatrix&&(n=e.instanceMatrix),t===`instanceColor`&&e.instanceColor&&(n=e.instanceColor));let r={};r.attribute=n,n&&n.data&&(r.data=n.data),i[t]=r,s++}a.attributes=i,a.attributesNum=s,a.index=r}function h(){let e=a.newAttributes;for(let t=0,n=e.length;t<n;t++)e[t]=0}function g(e){_(e,0)}function _(t,n){let r=a.newAttributes,i=a.enabledAttributes,o=a.attributeDivisors;r[t]=1,i[t]===0&&(e.enableVertexAttribArray(t),i[t]=1),o[t]!==n&&(e.vertexAttribDivisor(t,n),o[t]=n)}function v(){let t=a.newAttributes,n=a.enabledAttributes;for(let r=0,i=n.length;r<i;r++)n[r]!==t[r]&&(e.disableVertexAttribArray(r),n[r]=0)}function y(t,n,r,i,a,o,s){s===!0?e.vertexAttribIPointer(t,n,r,a,o):e.vertexAttribPointer(t,n,r,i,a,o)}function b(n,r,i,a){h();let o=a.attributes,s=i.getAttributes(),c=r.defaultAttributeValues;for(let r in s){let i=s[r];if(i.location>=0){let s=o[r];if(s===void 0&&(r===`instanceMatrix`&&n.instanceMatrix&&(s=n.instanceMatrix),r===`instanceColor`&&n.instanceColor&&(s=n.instanceColor)),s!==void 0){let r=s.normalized,o=s.itemSize,c=t.get(s);if(c===void 0)continue;let l=c.buffer,u=c.type,d=c.bytesPerElement,f=u===e.INT||u===e.UNSIGNED_INT||s.gpuType===1013;if(s.isInterleavedBufferAttribute){let t=s.data,c=t.isInterleavedBuffer===!0?t.stride:t.itemSize,p=s.offset;if(t.isInstancedInterleavedBuffer||t.isInstancedBufferAttribute){for(let e=0;e<i.locationSize;e++)_(i.location+e,t.meshPerAttribute);n.isInstancedMesh!==!0&&a._maxInstanceCount===void 0&&(a._maxInstanceCount=t.meshPerAttribute*t.count)}else for(let e=0;e<i.locationSize;e++)g(i.location+e);e.bindBuffer(e.ARRAY_BUFFER,l);for(let e=0;e<i.locationSize;e++)y(i.location+e,o/i.locationSize,u,r,c*d,(p+o/i.locationSize*e)*d,f)}else{if(s.isInstancedBufferAttribute){for(let e=0;e<i.locationSize;e++)_(i.location+e,s.meshPerAttribute);n.isInstancedMesh!==!0&&a._maxInstanceCount===void 0&&(a._maxInstanceCount=s.meshPerAttribute*s.count)}else for(let e=0;e<i.locationSize;e++)g(i.location+e);e.bindBuffer(e.ARRAY_BUFFER,l);for(let e=0;e<i.locationSize;e++)y(i.location+e,o/i.locationSize,u,r,o*d,o/i.locationSize*e*d,f)}}else if(c!==void 0){let t=c[r];if(t!==void 0)switch(t.length){case 2:e.vertexAttrib2fv(i.location,t);break;case 3:e.vertexAttrib3fv(i.location,t);break;case 4:e.vertexAttrib4fv(i.location,t);break;default:e.vertexAttrib1fv(i.location,t)}}}}v()}function x(){T();for(let e in r){let t=r[e];for(let e in t){let n=t[e];for(let e in n){let t=n[e];for(let e in t)u(t[e].object),delete t[e];delete n[e]}}delete r[e]}}function S(e){if(r[e.id]===void 0)return;let t=r[e.id];for(let e in t){let n=t[e];for(let e in n){let t=n[e];for(let e in t)u(t[e].object),delete t[e];delete n[e]}}delete r[e.id]}function C(e){for(let t in r){let n=r[t];for(let t in n){let r=n[t];if(r[e.id]===void 0)continue;let i=r[e.id];for(let e in i)u(i[e].object),delete i[e];delete r[e.id]}}}function w(e){for(let t in r){let n=r[t],i=e.isInstancedMesh===!0?e.id:0,a=n[i];if(a!==void 0){for(let e in a){let t=a[e];for(let e in t)u(t[e].object),delete t[e];delete a[e]}delete n[i],Object.keys(n).length===0&&delete r[t]}}}function T(){E(),o=!0,a!==i&&(a=i,l(a.object))}function E(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:s,reset:T,resetDefaultState:E,dispose:x,releaseStatesOfGeometry:S,releaseStatesOfObject:w,releaseStatesOfProgram:C,initAttributes:h,enableAttribute:g,disableUnusedAttributes:v}}function yc(e,t,n){let r;this.setMode=function(e){r=e},this.render=function(t,i){e.drawArrays(r,t,i),n.update(i,r,1)},this.renderInstances=function(t,i,a){a!==0&&(e.drawArraysInstanced(r,t,i,a),n.update(i,r,a))},this.renderMultiDraw=function(e,i,a){if(a===0)return;t.get(`WEBGL_multi_draw`).multiDrawArraysWEBGL(r,e,0,i,0,a);let o=0;for(let e=0;e<a;e++)o+=i[e];n.update(o,r,1)}}function bc(e,t,n,r){let i;function a(){if(i!==void 0)return i;if(t.has(`EXT_texture_filter_anisotropic`)===!0){let n=t.get(`EXT_texture_filter_anisotropic`);i=e.getParameter(n.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i}function o(t){return t===1023||r.convert(t)===e.getParameter(e.IMPLEMENTATION_COLOR_READ_FORMAT)}function s(n){let i=n===1016&&(t.has(`EXT_color_buffer_half_float`)||t.has(`EXT_color_buffer_float`));return!(n!==1009&&n!==1015&&!i&&r.convert(n)!==e.getParameter(e.IMPLEMENTATION_COLOR_READ_TYPE))}function c(t){if(t===`highp`){if(e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.HIGH_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.HIGH_FLOAT).precision>0)return`highp`;t=`mediump`}return t===`mediump`&&e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.MEDIUM_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.MEDIUM_FLOAT).precision>0?`mediump`:`lowp`}let l=n.precision===void 0?`highp`:n.precision,u=c(l);u!==l&&(B(`WebGLRenderer:`,l,`not supported, using`,u,`instead.`),l=u);let d=n.reversedDepthBuffer===!0&&t.has(`EXT_clip_control`),f=n.logarithmicDepthBuffer===!0&&d===!1;n.reversedDepthBuffer===!0&&d===!1&&B(`WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer.`),n.logarithmicDepthBuffer===!0&&d===!0&&B(`WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.`);let p=e.getParameter(e.MAX_TEXTURE_IMAGE_UNITS),m=e.getParameter(e.MAX_VERTEX_TEXTURE_IMAGE_UNITS),h=e.getParameter(e.MAX_TEXTURE_SIZE),g=e.getParameter(e.MAX_CUBE_MAP_TEXTURE_SIZE),_=e.getParameter(e.MAX_VERTEX_ATTRIBS),v=e.getParameter(e.MAX_VERTEX_UNIFORM_VECTORS),y=e.getParameter(e.MAX_VARYING_VECTORS),b=e.getParameter(e.MAX_FRAGMENT_UNIFORM_VECTORS),x=e.getParameter(e.MAX_SAMPLES),S=e.getParameter(e.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:a,getMaxPrecision:c,textureFormatReadable:o,textureTypeReadable:s,precision:l,logarithmicDepthBuffer:f,reversedDepthBuffer:d,maxTextures:p,maxVertexTextures:m,maxTextureSize:h,maxCubemapSize:g,maxAttributes:_,maxVertexUniforms:v,maxVaryings:y,maxFragmentUniforms:b,maxSamples:x,samples:S}}function xc(e){let t=this,n=null,r=0,i=!1,a=!1,o=new Ei,s=new G,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(e,t){let n=e.length!==0||t||r!==0||i;return i=t,r=e.length,n},this.beginShadows=function(){a=!0,u(null)},this.endShadows=function(){a=!1},this.setGlobalState=function(e,t){n=u(e,t,0)},this.setState=function(t,o,s){let d=t.clippingPlanes,f=t.clipIntersection,p=t.clipShadows,m=e.get(t);if(!i||d===null||d.length===0||a&&!p)a?u(null):l();else{let e=a?0:r,t=e*4,i=m.clippingState||null;c.value=i,i=u(d,o,t,s);for(let e=0;e!==t;++e)i[e]=n[e];m.clippingState=i,this.numIntersection=f?this.numPlanes:0,this.numPlanes+=e}};function l(){c.value!==n&&(c.value=n,c.needsUpdate=r>0),t.numPlanes=r,t.numIntersection=0}function u(e,n,r,i){let a=e===null?0:e.length,l=null;if(a!==0){if(l=c.value,i!==!0||l===null){let t=r+a*4,i=n.matrixWorldInverse;s.getNormalMatrix(i),(l===null||l.length<t)&&(l=new Float32Array(t));for(let t=0,n=r;t!==a;++t,n+=4)o.copy(e[t]).applyMatrix4(i,s),o.normal.toArray(l,n),l[n+3]=o.constant}c.value=l,c.needsUpdate=!0}return t.numPlanes=a,t.numIntersection=0,l}}var Sc=class extends zn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},r=[n,n,n,n,n,n];this.texture=new va(r),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

				varying vec3 vWorldDirection;

				vec3 transformDirection( in vec3 dir, in mat4 matrix ) {

					return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );

				}

				void main() {

					vWorldDirection = transformDirection( position, modelMatrix );

					#include <begin_vertex>
					#include <project_vertex>

				}
			`,fragmentShader:`

				uniform sampler2D tEquirect;

				varying vec3 vWorldDirection;

				#include <common>

				void main() {

					vec3 direction = normalize( vWorldDirection );

					vec2 sampleUV = equirectUv( direction );

					gl_FragColor = texture2D( tEquirect, sampleUV );

				}
			`},r=new Ca(5,5,5),i=new Zo({name:`CubemapFromEquirect`,uniforms:Uo(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:1,blending:0});i.uniforms.tEquirect.value=t;let a=new Ki(r,i),o=t.minFilter;return t.minFilter===1008&&(t.minFilter=me),new Us(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,n=!0,r=!0){let i=e.getRenderTarget();for(let i=0;i<6;i++)e.setRenderTarget(this,i),e.clear(t,n,r);e.setRenderTarget(i)}},Cc=256,wc=3,Tc=20,Ec=256,Dc=16,Oc=3,kc=new W,Ac=new K,jc=class e{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new Us(1,10,null),this._boxMesh=new Ki(new Ca(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,r=100,i={}){let{size:a=256,position:o=kc}=i,s=this._renderer;this._setSize(a);let c=this._allocateTarget(),l=this._getSourceTarget(!0);t>0&&(l.texture.mipmapsAutoUpdate=!1);let u=s.autoClear,d=s.autoClearColor,f=s.autoClearDepth,p=s.autoClearStencil,m=e.background;s.autoClear=!0,s.autoClearColor=!0,s.autoClearDepth=!0,s.autoClearStencil=!0,m===null&&(e.background=s.getClearColor(Ac));let h=new Us(n,r,l);return h.position.copy(o),h.update(s,e),s.autoClear=u,s.autoClearColor=d,s.autoClearDepth=f,s.autoClearStencil=p,e.background=m,t>0&&(l.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Rc(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Lc(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(Cc,pn(e))}_fromTexture(e,t){e.mapping===301||e.mapping===302?this._setSize(e.image.length===0?Cc:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let n=t||this._allocateTarget();return this._textureToCubemap(e),this._applyPMREM(n),n}_allocateTarget(){let e=this._cubeSize,t=Mc(e,!1,!1),n=Math.log2(e)-wc;for(let r=0;r<=n;r++)t.texture.mipmaps.push({width:e>>r,height:e>>r});return t.texture.name=`PMREM`,t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=Mc(t,!0,e)),this._sourceTarget}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(e,t,n){let r=this._boxMesh,i=this._cubeCamera;r.material=n,i.renderTarget=e,i.activeMipmapLevel=t;let a=e.width>>t;e.viewport.set(0,0,a,a),i.update(this._renderer,r),e.viewport.set(0,0,e.width,e.height)}_textureToCubemap(e){let t;e.mapping===301||e.mapping===302?(this._cubemapMaterial===null&&(this._cubemapMaterial=Rc()),t=this._cubemapMaterial,t.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Lc()),t=this._equirectMaterial),t.uniforms.envMap.value=e,this._renderCube(this._getSourceTarget(),0,t)}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=Pc(),this._integrationMaterial=Fc());let n=this._cubeSize,r=t.texture.mipmaps.length-1,i=this._ggxMaterial.uniforms;i.envMap.value=this._sourceTarget.texture;let a=this._integrationMaterial.uniforms;a.envMap.value=this._sourceTarget.texture,a.sourceLod.value=Math.log2(n/Dc);for(let o=0;o<=r;o++){let s=e.lodToRoughness(o,r);if(o>r-Oc)a.roughness.value=s,this._renderCube(t,o,this._integrationMaterial);else{let e=s>0?Math.log2(n)+.5*Math.log2(6/(Ec*s**4))+.5:0;i.roughness.value=s,i.lodBias.value=e,this._renderCube(t,o,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=Ic());let n=this._blurMaterial,r=n.uniforms,i=this._sourceTarget;r.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,r.envMap.value=i.texture,this._renderCube(e,0,n),r.envMap.value=e.texture,this._renderCube(i,0,n)}};function Mc(e,t,n){return new Sc(e,{minFilter:ge,generateMipmaps:t,type:we,colorSpace:Dt,depthBuffer:n})}function Nc(e,t,n){return new Zo({name:e,uniforms:t,vertexShader:q.cube_vert,fragmentShader:n,side:1,blending:0,depthTest:!1,depthWrite:!1})}function Pc(){return Nc(`PMREMGGXConvolution`,{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Ec}u

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float lodBias;

		#include <common>

		// Van der Corput radical inverse
		float radicalInverse_VdC( uint bits ) {

			bits = ( bits << 16u ) | ( bits >> 16u );
			bits = ( ( bits & 0x55555555u ) << 1u ) | ( ( bits & 0xAAAAAAAAu ) >> 1u );
			bits = ( ( bits & 0x33333333u ) << 2u ) | ( ( bits & 0xCCCCCCCCu ) >> 2u );
			bits = ( ( bits & 0x0F0F0F0Fu ) << 4u ) | ( ( bits & 0xF0F0F0F0u ) >> 4u );
			bits = ( ( bits & 0x00FF00FFu ) << 8u ) | ( ( bits & 0xFF00FF00u ) >> 8u );
			return float( bits ) * 2.3283064365386963e-10; // / 0x100000000

		}

		// Hammersley sequence
		vec2 hammersley( uint i, uint N ) {

			return vec2( float( i ) / float( N ), radicalInverse_VdC( i ) );

		}

		void main() {

			vec3 N = normalize( vWorldDirection );

			// For very low roughness, just sample the environment directly
			if ( roughness < 0.001 ) {

				gl_FragColor = vec4( textureLod( envMap, N, 0.0 ).rgb, 1.0 );
				return;

			}

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			// Tangent space basis for VNDF sampling
			vec3 up = abs( N.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, N ) );
			vec3 bitangent = cross( N, tangent );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			for ( uint i = 0u; i < GGX_SAMPLES; i ++ ) {

				vec2 Xi = hammersley( i, GGX_SAMPLES );

				// With V = N, sample the reflected direction directly.
				float invQ = 1.0 / ( 1.0 - Xi.x + alpha2 * Xi.x );
				float NdotL = ( 1.0 - Xi.x - alpha2 * Xi.x ) * invQ;

				if ( NdotL > 0.0 ) {

					float phi = 2.0 * PI * Xi.y;
					float sinTheta = 2.0 * alpha * sqrt( Xi.x * ( 1.0 - Xi.x ) ) * invQ;
					vec3 L = N * NdotL + ( tangent * cos( phi ) + bitangent * sin( phi ) ) * sinTheta;

					// Match the source mip to the sample's solid angle. The terms
					// independent of the sample are precomputed in lodBias.
					float d = alpha2 * invQ;
					float lod = max( log2( d ) + lodBias, 0.0 );

					// Weight by NdotL for the split-sum approximation
					prefilteredColor += textureLod( envMap, L, lod ).rgb * NdotL;
					totalWeight += NdotL;

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function Fc(){return Nc(`PMREMGGXIntegration`,{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Dc}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float sourceLod;
		uniform int sourceSize;

		void main() {

			vec3 N = normalize( vWorldDirection );

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			float texelSize = 2.0 / float( sourceSize );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			// Pair opposite texels: only the one in N's hemisphere contributes.
			for ( int face = 0; face < 3; face ++ ) {

				for ( int y = 0; y < sourceSize; y ++ ) {

					for ( int x = 0; x < sourceSize; x ++ ) {

						vec2 uv = ( vec2( x, y ) + 0.5 ) * texelSize - 1.0;
						vec3 texelDirection = face == 0 ? vec3( 1.0, uv ) : ( face == 1 ? vec3( uv.x, 1.0, uv.y ) : vec3( uv, 1.0 ) );

						float invDistance = inversesqrt( 1.0 + dot( uv, uv ) );
						float NdotL = dot( N, texelDirection );
						texelDirection *= NdotL < 0.0 ? - 1.0 : 1.0;
						NdotL = abs( NdotL ) * invDistance;

						// With V = N, NdotH squared is ( 1 + NdotL ) / 2. Common factors
						// in the GGX distribution and texel solid angle cancel when normalized.
						float d = 1.0 + alpha2 + ( alpha2 - 1.0 ) * NdotL;
						float weight = NdotL * invDistance * invDistance * invDistance / ( d * d );

						prefilteredColor += textureLod( envMap, texelDirection, sourceLod ).rgb * weight;
						totalWeight += weight;

					}

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function Ic(){return Nc(`PMREMSphericalGaussianBlur`,{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${Tc}
		#define GOLDEN_ANGLE 2.39996322973

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float sigma;

		#include <common>

		void main() {

			vec3 outputDirection = normalize( vWorldDirection );

			vec3 up = abs( outputDirection.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, outputDirection ) );
			vec3 bitangent = cross( outputDirection, tangent );

			// Truncate the kernel at three standard deviations or at the antipode.
			float thetaMax = min( 3.0 * sigma, PI );
			float truncation = 1.0 - exp( - 0.5 * thetaMax * thetaMax / ( sigma * sigma ) );

			vec3 accumColor = vec3( 0.0 );
			float accumWeight = 0.0;

			for ( int i = 0; i < SAMPLES; i ++ ) {

				// Stratified inverse-CDF sampling of the Gaussian, placed on a golden-angle spiral.
				float stratum = ( float( i ) + 0.5 ) / float( SAMPLES );
				float theta = sigma * sqrt( - 2.0 * log( 1.0 - stratum * truncation ) );
				float phi = float( i ) * GOLDEN_ANGLE;

				vec3 offset = cos( phi ) * tangent + sin( phi ) * bitangent;
				vec3 sampleDirection = cos( theta ) * outputDirection + sin( theta ) * offset;

				// Correct the planar sample density to solid angle.
				float weight = sin( theta ) / theta;

				accumColor += weight * textureLod( envMap, sampleDirection, 0.0 ).rgb;
				accumWeight += weight;

			}

			gl_FragColor = vec4( accumColor / accumWeight, 1.0 );

		}
	`)}function Lc(){return Nc(`PMREMEquirectangularToCubemap`,{envMap:{value:null}},`

		varying vec3 vWorldDirection;

		uniform sampler2D envMap;

		#include <common>

		void main() {

			// Average four subpixel samples to preserve small, bright features.
			vec3 direction = normalize( vWorldDirection );
			vec3 dx = dFdx( direction ) * 0.25;
			vec3 dy = dFdy( direction ) * 0.25;

			vec3 color = textureLod( envMap, equirectUv( normalize( direction - dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction - dx + dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx + dy ) ), 0.0 ).rgb;
			gl_FragColor = vec4( color * 0.25, 1.0 );

		}
	`)}function Rc(){return Nc(`PMREMCubemapToCubemap`,{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function zc(e){let t=new WeakMap,n=new WeakMap,r=null;function i(e,t=!1){return e==null?null:t?o(e):a(e)}function a(n){if(n&&n.isTexture){let r=n.mapping;if(r===303||r===304){if(t.has(n))return s(t.get(n).texture,n.mapping);{let r=n.image;if(r&&r.height>0){let i=new Sc(r.height);return i.fromEquirectangularTexture(e,n),t.set(n,i),n.addEventListener(`dispose`,l),s(i.texture,n.mapping)}return null}}}return n}function o(t){if(t&&t.isTexture&&t.isPMREMTexture!==!0){let i=t.mapping,a=i===303||i===304,o=i===301||i===302;if(a||o){let i=n.get(t),s=i===void 0?0:i.texture.pmremVersion;if(t.isRenderTargetTexture&&t.pmremVersion!==s)return r===null&&(r=new jc(e)),i=a?r.fromEquirectangular(t,i):r.fromCubemap(t,i),i.texture.pmremVersion=t.pmremVersion,n.set(t,i),i.texture;if(i!==void 0)return i.texture;{let s=t.image;return a&&s&&s.height>0||o&&s&&c(s)?(r===null&&(r=new jc(e)),i=a?r.fromEquirectangular(t):r.fromCubemap(t),i.texture.pmremVersion=t.pmremVersion,n.set(t,i),t.addEventListener(`dispose`,u),i.texture):null}}}return t}function s(e,t){return t===303?e.mapping=301:t===304&&(e.mapping=302),e}function c(e){let t=0;for(let n=0;n<6;n++)e[n]!==void 0&&t++;return t===6}function l(e){let n=e.target;n.removeEventListener(`dispose`,l);let r=t.get(n);r!==void 0&&(t.delete(n),r.dispose())}function u(e){let t=e.target;t.removeEventListener(`dispose`,u);let r=n.get(t);r!==void 0&&(n.delete(t),r.dispose())}function d(){t=new WeakMap,n=new WeakMap,r!==null&&(r.dispose(),r=null)}return{get:i,dispose:d}}function Bc(e){let t={};function n(n){if(t[n]!==void 0)return t[n];let r=e.getExtension(n);return t[n]=r,r}return{has:function(e){return n(e)!==null},init:function(){n(`EXT_color_buffer_float`),n(`WEBGL_clip_cull_distance`),n(`OES_texture_float_linear`),n(`EXT_color_buffer_half_float`),n(`WEBGL_multisampled_render_to_texture`),n(`WEBGL_render_shared_exponent`)},get:function(e){let t=n(e);return t===null&&Vt(`WebGLRenderer: `+e+` extension not supported.`),t}}}function Vc(e,t,n,r){let i={},a=new WeakMap,o=new FinalizationRegistry(e=>delete i[e]);function s(e){c(e.target)}function c(e){e.index!==null&&t.remove(e.index);for(let n in e.attributes)t.remove(e.attributes[n]);e.removeEventListener(`dispose`,s),delete i[e.id],o.unregister(e);let c=a.get(e);c&&(t.remove(c),a.delete(e)),r.releaseStatesOfGeometry(e),e.isInstancedBufferGeometry===!0&&delete e._maxInstanceCount,n.memory.geometries--}function l(e,t){return i[t.id]===void 0&&(t.addEventListener(`dispose`,s),i[t.id]=new WeakRef(t),o.register(t,t.id,t),n.memory.geometries++),t}function u(n){let r=n.attributes;for(let n in r)t.update(r[n],e.ARRAY_BUFFER)}function d(e){let n=e.index,r=e.attributes.position,i=0;if(r===void 0)return;let o=n===null?r.array.length/3-1:n.array.length,s=new(r.count>=65535?ai:ii)(Math.ceil(o/3)*6,1),c=s.array;if(n!==null){let e=n.array;i=n.version;for(let t=0,n=0;t<o;t+=3){let r=e[t+0],i=e[t+1],a=e[t+2];c[n++]=r,c[n++]=i,c[n++]=i,c[n++]=a,c[n++]=a,c[n++]=r}}else{i=r.version;for(let e=0,t=0;e<o;e+=3){let n=e+0,r=e+1,i=e+2;c[t++]=n,c[t++]=r,c[t++]=r,c[t++]=i,c[t++]=i,c[t++]=n}}s.version=i;let l=a.get(e);l&&t.remove(l),a.set(e,s)}function f(e){let t=a.get(e);if(t){let n=e.index;n!==null&&t.version<n.version&&d(e)}else d(e);return a.get(e)}function p(){for(let e in i){let t=i[e].deref();t!==void 0&&c(t)}}return{get:l,update:u,getWireframeAttribute:f,dispose:p}}function Hc(e,t,n){let r,i,a;this.setMode=function(e){r=e},this.setIndex=function(e){i=e.type,a=e.bytesPerElement},this.render=function(t,o){e.drawElements(r,o,i,t*a),n.update(o,r,1)},this.renderInstances=function(t,o,s){s!==0&&(e.drawElementsInstanced(r,o,i,t*a,s),n.update(o,r,s))},this.renderMultiDraw=function(e,a,o){if(o===0)return;t.get(`WEBGL_multi_draw`).multiDrawElementsWEBGL(r,a,0,i,e,0,o);let s=0;for(let e=0;e<o;e++)s+=a[e];n.update(s,r,1)}}function Uc(e){let t={geometries:0,textures:0},n={frame:0,calls:0,triangles:0,points:0,lines:0};function r(t,r,i){switch(n.calls++,r){case e.TRIANGLES:n.triangles+=t/3*i;break;case e.LINES:n.lines+=t/2*i;break;case e.LINE_STRIP:n.lines+=i*(t-1);break;case e.LINE_LOOP:n.lines+=i*t;break;case e.POINTS:n.points+=i*t;break;default:V(`WebGLInfo: Unknown draw mode:`,r)}}function i(){n.calls=0,n.triangles=0,n.points=0,n.lines=0}return{memory:t,render:n,programs:null,autoReset:!0,reset:i,update:r}}function Wc(e,t,n){let r=new WeakMap,i=new Ln;function a(a,o,s){let c=a.morphTargetInfluences,l=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=l===void 0?0:l.length,d=r.get(o);if(d===void 0||d.count!==u){d!==void 0&&d.texture.dispose();let e=o.morphAttributes.position!==void 0,n=o.morphAttributes.normal!==void 0,a=o.morphAttributes.color!==void 0,s=o.morphAttributes.position||[],c=o.morphAttributes.normal||[],l=o.morphAttributes.color||[],f=0;e===!0&&(f=1),n===!0&&(f=2),a===!0&&(f=3);let p=o.attributes.position.count*f,m=1;p>t.maxTextureSize&&(m=Math.ceil(p/t.maxTextureSize),p=t.maxTextureSize);let h=new Float32Array(p*m*4*u),g=new Bn(h,p,m,u);g.type=Ce,g.needsUpdate=!0;let _=f*4;for(let t=0;t<u;t++){let r=s[t],o=c[t],u=l[t],d=p*m*4*t;for(let t=0;t<r.count;t++){let s=t*_;e===!0&&(i.fromBufferAttribute(r,t),h[d+s+0]=i.x,h[d+s+1]=i.y,h[d+s+2]=i.z,h[d+s+3]=0),n===!0&&(i.fromBufferAttribute(o,t),h[d+s+4]=i.x,h[d+s+5]=i.y,h[d+s+6]=i.z,h[d+s+7]=0),a===!0&&(i.fromBufferAttribute(u,t),h[d+s+8]=i.x,h[d+s+9]=i.y,h[d+s+10]=i.z,h[d+s+11]=u.itemSize===4?i.w:1)}}d={count:u,texture:g,size:new U(p,m)},r.set(o,d);function v(){g.dispose(),r.delete(o),o.removeEventListener(`dispose`,v)}o.addEventListener(`dispose`,v)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)s.getUniforms().setValue(e,`morphTexture`,a.morphTexture,n);else{let t=0;for(let e=0;e<c.length;e++)t+=c[e];let n=o.morphTargetsRelative?1:1-t;s.getUniforms().setValue(e,`morphTargetBaseInfluence`,n),s.getUniforms().setValue(e,`morphTargetInfluences`,c)}s.getUniforms().setValue(e,`morphTargetsTexture`,d.texture,n),s.getUniforms().setValue(e,`morphTargetsTextureSize`,d.size)}return{update:a}}function Gc(e,t,n,r,i){let a=new WeakMap;function o(r){let o=i.render.frame,s=r.geometry,l=t.get(r,s);if(a.get(l)!==o&&(t.update(l),a.set(l,o)),r.isInstancedMesh&&(r.hasEventListener(`dispose`,c)===!1&&r.addEventListener(`dispose`,c),a.get(r)!==o&&(n.update(r.instanceMatrix,e.ARRAY_BUFFER),r.instanceColor!==null&&n.update(r.instanceColor,e.ARRAY_BUFFER),a.set(r,o))),r.isSkinnedMesh){let e=r.skeleton;a.get(e)!==o&&(e.update(),a.set(e,o))}return l}function s(){a=new WeakMap}function c(e){let t=e.target;t.removeEventListener(`dispose`,c),r.releaseStatesOfObject(t),n.remove(t.instanceMatrix),t.instanceColor!==null&&n.remove(t.instanceColor)}return{update:o,dispose:s}}var Kc={1:`LINEAR_TONE_MAPPING`,2:`REINHARD_TONE_MAPPING`,3:`CINEON_TONE_MAPPING`,4:`ACES_FILMIC_TONE_MAPPING`,6:`AGX_TONE_MAPPING`,7:`NEUTRAL_TONE_MAPPING`,5:`CUSTOM_TONE_MAPPING`};function qc(e,t,n,r,i,a){let o=new zn(t,n,{type:e,depthBuffer:i,stencilBuffer:a,samples:r?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),s=null,c=null,l=null,u=new vi;u.setAttribute(`position`,new oi([-1,3,0,-1,-1,0,3,-1,0],3)),u.setAttribute(`uv`,new oi([0,2,0,0,2,0],2));let d=new Qo({uniforms:{tDiffuse:{value:null}},vertexShader:`
			precision highp float;

			uniform mat4 modelViewMatrix;
			uniform mat4 projectionMatrix;

			attribute vec3 position;
			attribute vec2 uv;

			varying vec2 vUv;

			void main() {
				vUv = uv;
				gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
			}`,fragmentShader:`
			precision highp float;

			uniform sampler2D tDiffuse;

			varying vec2 vUv;

			#include <tonemapping_pars_fragment>
			#include <colorspace_pars_fragment>

			void main() {
				gl_FragColor = texture2D( tDiffuse, vUv );

				#ifdef LINEAR_TONE_MAPPING
					gl_FragColor.rgb = LinearToneMapping( gl_FragColor.rgb );
				#elif defined( REINHARD_TONE_MAPPING )
					gl_FragColor.rgb = ReinhardToneMapping( gl_FragColor.rgb );
				#elif defined( CINEON_TONE_MAPPING )
					gl_FragColor.rgb = CineonToneMapping( gl_FragColor.rgb );
				#elif defined( ACES_FILMIC_TONE_MAPPING )
					gl_FragColor.rgb = ACESFilmicToneMapping( gl_FragColor.rgb );
				#elif defined( AGX_TONE_MAPPING )
					gl_FragColor.rgb = AgXToneMapping( gl_FragColor.rgb );
				#elif defined( NEUTRAL_TONE_MAPPING )
					gl_FragColor.rgb = NeutralToneMapping( gl_FragColor.rgb );
				#elif defined( CUSTOM_TONE_MAPPING )
					gl_FragColor.rgb = CustomToneMapping( gl_FragColor.rgb );
				#endif

				#ifdef SRGB_TRANSFER
					gl_FragColor = sRGBTransferOETF( gl_FragColor );
				#endif
			}`,depthTest:!1,depthWrite:!1}),f=new Ki(u,d),p=new Is(-1,1,1,-1,0,1),m=null,h=null,g=!1,_,v=null,y=[],b=!1;this.setSize=function(e,t){o.setSize(e,t),s!==null&&s.setSize(e,t),c!==null&&c.setSize(e,t);for(let n=0;n<y.length;n++){let r=y[n];r.setSize&&r.setSize(e,t)}},this.setEffects=function(e){y=e,b=y.length>0&&y[0].isRenderPass===!0;let t=o.width,n=o.height;y.length>0&&s===null&&(s=new zn(t,n,{type:we,depthBuffer:!1,stencilBuffer:!1}),c=new zn(t,n,{type:we,depthBuffer:!1,stencilBuffer:!1}));let r=i===!0&&y.some(e=>e.needsDepthTexture===!0);r!==(o.depthTexture!==null)&&(r===!0&&l===null&&(l=new ba(t,n),a===!0&&(l.format=Ne,l.type=De)),o.dispose(),o.depthTexture=r?l:null,o.resolveDepthBuffer=r,o.storeMultisampledDepthBuffer=r);for(let e=0;e<y.length;e++){let i=y[e];i.setSize&&i.setSize(t,n),r&&i.needsDepthTexture===!0&&i.setDepthTexture&&i.setDepthTexture(l)}},this.begin=function(e,t){if(g||e.toneMapping===0&&y.length===0)return!1;if(v=t,t!==null){let e=t.width,n=t.height;(o.width!==e||o.height!==n)&&this.setSize(e,n)}return b===!1&&e.setRenderTarget(o),_=e.toneMapping,e.toneMapping=0,!0},this.hasRenderPass=function(){return b},this.end=function(e,t){e.toneMapping=_,g=!0;let n=o,r=s;for(let i=0;i<y.length;i++){let a=y[i];a.enabled!==!1&&(a.render(e,r,n,t),a.needsSwap!==!1&&(n=r,r=r===s?c:s))}if(m!==e.outputColorSpace||h!==e.toneMapping){m=e.outputColorSpace,h=e.toneMapping,d.defines={},En.getTransfer(m)===`srgb`&&(d.defines.SRGB_TRANSFER=``);let t=Kc[h];t&&(d.defines[t]=``),d.needsUpdate=!0}d.uniforms.tDiffuse.value=n.texture,e.setRenderTarget(v),e.render(f,p),v=null,g=!1},this.isCompositing=function(){return g},this.dispose=function(){o.dispose(),s!==null&&s.dispose(),c!==null&&c.dispose(),u.dispose(),d.dispose()}}var Jc=new In,Yc=new ba(1,1),Xc=new xa(1),Zc=new Bn,Qc=new Vn,$c=new va,el=[],tl=[],nl=new Float32Array(16),rl=new Float32Array(9),il=new Float32Array(4);function al(e,t,n){let r=e[0];if(r<=0||r>0)return e;let i=t*n,a=el[i];if(a===void 0&&(a=new Float32Array(i),el[i]=a),t!==0){r.toArray(a,0);for(let r=1,i=0;r!==t;++r)i+=n,e[r].toArray(a,i)}return a}function ol(e,t){if(e.length!==t.length)return!1;for(let n=0,r=e.length;n<r;n++)if(e[n]!==t[n])return!1;return!0}function sl(e,t){for(let n=0,r=t.length;n<r;n++)e[n]=t[n]}function cl(e,t){let n=tl[t];n===void 0&&(n=new Int32Array(t),tl[t]=n);for(let r=0;r!==t;++r)n[r]=e.allocateTextureUnit();return n}function ll(e,t){let n=this.cache;n[0]!==t&&(e.uniform1f(this.addr,t),n[0]=t)}function ul(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2f(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(ol(n,t))return;e.uniform2fv(this.addr,t),sl(n,t)}}function dl(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3f(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else if(t.r!==void 0)(n[0]!==t.r||n[1]!==t.g||n[2]!==t.b)&&(e.uniform3f(this.addr,t.r,t.g,t.b),n[0]=t.r,n[1]=t.g,n[2]=t.b);else{if(ol(n,t))return;e.uniform3fv(this.addr,t),sl(n,t)}}function fl(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4f(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(ol(n,t))return;e.uniform4fv(this.addr,t),sl(n,t)}}function pl(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(ol(n,t))return;e.uniformMatrix2fv(this.addr,!1,t),sl(n,t)}else{if(ol(n,r))return;il.set(r),e.uniformMatrix2fv(this.addr,!1,il),sl(n,r)}}function ml(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(ol(n,t))return;e.uniformMatrix3fv(this.addr,!1,t),sl(n,t)}else{if(ol(n,r))return;rl.set(r),e.uniformMatrix3fv(this.addr,!1,rl),sl(n,r)}}function hl(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(ol(n,t))return;e.uniformMatrix4fv(this.addr,!1,t),sl(n,t)}else{if(ol(n,r))return;nl.set(r),e.uniformMatrix4fv(this.addr,!1,nl),sl(n,r)}}function gl(e,t){let n=this.cache;n[0]!==t&&(e.uniform1i(this.addr,t),n[0]=t)}function _l(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2i(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(ol(n,t))return;e.uniform2iv(this.addr,t),sl(n,t)}}function vl(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3i(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(ol(n,t))return;e.uniform3iv(this.addr,t),sl(n,t)}}function yl(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4i(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(ol(n,t))return;e.uniform4iv(this.addr,t),sl(n,t)}}function bl(e,t){let n=this.cache;n[0]!==t&&(e.uniform1ui(this.addr,t),n[0]=t)}function xl(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2ui(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(ol(n,t))return;e.uniform2uiv(this.addr,t),sl(n,t)}}function Sl(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3ui(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(ol(n,t))return;e.uniform3uiv(this.addr,t),sl(n,t)}}function Cl(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4ui(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(ol(n,t))return;e.uniform4uiv(this.addr,t),sl(n,t)}}function wl(e){return e.version===0&&(e.compareFunction=519,e.needsUpdate=!0),e}function Tl(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i);let a;a=this.type===e.SAMPLER_2D_SHADOW?wl(Yc):Jc,n.setTexture2D(t||a,i)}function El(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),n.setTexture3D(t||Qc,i)}function Dl(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i);let a;a=this.type===e.SAMPLER_CUBE_SHADOW?wl(Xc):$c,n.setTextureCube(t||a,i)}function Ol(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),n.setTexture2DArray(t||Zc,i)}function kl(e){switch(e){case 5126:return ll;case 35664:return ul;case 35665:return dl;case 35666:return fl;case 35674:return pl;case 35675:return ml;case 35676:return hl;case 5124:case 35670:return gl;case 35667:case 35671:return _l;case 35668:case 35672:return vl;case 35669:case 35673:return yl;case 5125:return bl;case 36294:return xl;case 36295:return Sl;case 36296:return Cl;case 35678:case 36198:case 36298:case 36306:case 35682:return Tl;case 35679:case 36299:case 36307:return El;case 35680:case 36300:case 36308:case 36293:return Dl;case 36289:case 36303:case 36311:case 36292:return Ol}}function Al(e,t){e.uniform1fv(this.addr,t)}function jl(e,t){let n=al(t,this.size,2);e.uniform2fv(this.addr,n)}function Ml(e,t){let n=al(t,this.size,3);e.uniform3fv(this.addr,n)}function Nl(e,t){let n=al(t,this.size,4);e.uniform4fv(this.addr,n)}function Pl(e,t){let n=al(t,this.size,4);e.uniformMatrix2fv(this.addr,!1,n)}function Fl(e,t){let n=al(t,this.size,9);e.uniformMatrix3fv(this.addr,!1,n)}function Il(e,t){let n=al(t,this.size,16);e.uniformMatrix4fv(this.addr,!1,n)}function Ll(e,t){e.uniform1iv(this.addr,t)}function Rl(e,t){e.uniform2iv(this.addr,t)}function zl(e,t){e.uniform3iv(this.addr,t)}function Bl(e,t){e.uniform4iv(this.addr,t)}function Vl(e,t){e.uniform1uiv(this.addr,t)}function Hl(e,t){e.uniform2uiv(this.addr,t)}function Ul(e,t){e.uniform3uiv(this.addr,t)}function Wl(e,t){e.uniform4uiv(this.addr,t)}function Gl(e,t,n){let r=this.cache,i=t.length,a=cl(n,i);ol(r,a)||(e.uniform1iv(this.addr,a),sl(r,a));let o;o=this.type===e.SAMPLER_2D_SHADOW?wl(Yc):Jc;for(let e=0;e!==i;++e)n.setTexture2D(t[e]||o,a[e])}function Kl(e,t,n){let r=this.cache,i=t.length,a=cl(n,i);ol(r,a)||(e.uniform1iv(this.addr,a),sl(r,a));for(let e=0;e!==i;++e)n.setTexture3D(t[e]||Qc,a[e])}function ql(e,t,n){let r=this.cache,i=t.length,a=cl(n,i);ol(r,a)||(e.uniform1iv(this.addr,a),sl(r,a));let o;o=this.type===e.SAMPLER_CUBE_SHADOW?wl(Xc):$c;for(let e=0;e!==i;++e)n.setTextureCube(t[e]||o,a[e])}function Jl(e,t,n){let r=this.cache,i=t.length,a=cl(n,i);ol(r,a)||(e.uniform1iv(this.addr,a),sl(r,a));for(let e=0;e!==i;++e)n.setTexture2DArray(t[e]||Zc,a[e])}function Yl(e){switch(e){case 5126:return Al;case 35664:return jl;case 35665:return Ml;case 35666:return Nl;case 35674:return Pl;case 35675:return Fl;case 35676:return Il;case 5124:case 35670:return Ll;case 35667:case 35671:return Rl;case 35668:case 35672:return zl;case 35669:case 35673:return Bl;case 5125:return Vl;case 36294:return Hl;case 36295:return Ul;case 36296:return Wl;case 35678:case 36198:case 36298:case 36306:case 35682:return Gl;case 35679:case 36299:case 36307:return Kl;case 35680:case 36300:case 36308:case 36293:return ql;case 36289:case 36303:case 36311:case 36292:return Jl}}var Xl=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=kl(t.type)}},Zl=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=Yl(t.type)}},Ql=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let r=this.seq;for(let i=0,a=r.length;i!==a;++i){let a=r[i];a.setValue(e,t[a.id],n)}}},$l=/(\w+)(\])?(\[|\.)?/g;function eu(e,t){e.seq.push(t),e.map[t.id]=t}function tu(e,t,n){let r=e.name,i=r.length;for($l.lastIndex=0;;){let a=$l.exec(r),o=$l.lastIndex,s=a[1],c=a[2]===`]`,l=a[3];if(c&&(s|=0),l===void 0||l===`[`&&o+2===i){eu(n,l===void 0?new Xl(s,e,t):new Zl(s,e,t));break}{let e=n.map[s];e===void 0&&(e=new Ql(s),eu(n,e)),n=e}}}var nu=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let r=0;r<n;++r){let n=e.getActiveUniform(t,r);tu(n,e.getUniformLocation(t,n.name),this)}let r=[],i=[];for(let t of this.seq)t.type===e.SAMPLER_2D_SHADOW||t.type===e.SAMPLER_CUBE_SHADOW||t.type===e.SAMPLER_2D_ARRAY_SHADOW?r.push(t):i.push(t);r.length>0&&(this.seq=r.concat(i))}setValue(e,t,n,r){let i=this.map[t];i!==void 0&&i.setValue(e,n,r)}setOptional(e,t,n){let r=t[n];r!==void 0&&this.setValue(e,n,r)}static upload(e,t,n,r){for(let i=0,a=t.length;i!==a;++i){let a=t[i],o=n[a.id];o.needsUpdate!==!1&&a.setValue(e,o.value,r)}}static seqWithValue(e,t){let n=[];for(let r=0,i=e.length;r!==i;++r){let i=e[r];i.id in t&&n.push(i)}return n}};function ru(e,t,n){let r=e.createShader(t);return e.shaderSource(r,n),e.compileShader(r),r}var iu=37297,au=0;function ou(e,t){let n=e.split(`
`),r=[],i=Math.max(t-6,0),a=Math.min(t+6,n.length);for(let e=i;e<a;e++){let i=e+1;r.push(`${i===t?`>`:` `} ${i}: ${n[e]}`)}return r.join(`
`)}var su=new G;function cu(e){En._getMatrix(su,En.workingColorSpace,e);let t=`mat3( ${su.elements.map(e=>e.toFixed(4))} )`;switch(En.getTransfer(e)){case Ot:return[t,`LinearTransferOETF`];case kt:return[t,`sRGBTransferOETF`];default:return B(`WebGLProgram: Unsupported color space: `,e),[t,`LinearTransferOETF`]}}function lu(e,t,n){let r=e.getShaderParameter(t,e.COMPILE_STATUS),i=(e.getShaderInfoLog(t)||``).trim();if(r&&i===``)return``;let a=/ERROR: 0:(\d+)/.exec(i);if(a){let r=parseInt(a[1]);return n.toUpperCase()+`

`+i+`

`+ou(e.getShaderSource(t),r)}return i}function uu(e,t){let n=cu(t);return[`vec4 ${e}( vec4 value ) {`,`	return ${n[1]}( vec4( ${n[0]} * value.rgb, value.a ) );`,`}`].join(`
`)}var du={1:`Linear`,2:`Reinhard`,3:`Cineon`,4:`ACESFilmic`,6:`AgX`,7:`Neutral`,5:`Custom`};function fu(e,t){let n=du[t];return n===void 0?(B(`WebGLProgram: Unsupported toneMapping:`,t),`vec3 `+e+`( vec3 color ) { return LinearToneMapping( color ); }`):`vec3 `+e+`( vec3 color ) { return `+n+`ToneMapping( color ); }`}var pu=new W;function mu(){return En.getLuminanceCoefficients(pu),[`float luminance( const in vec3 rgb ) {`,`	const vec3 weights = vec3( ${pu.x.toFixed(4)}, ${pu.y.toFixed(4)}, ${pu.z.toFixed(4)} );`,`	return dot( weights, rgb );`,`}`].join(`
`)}function hu(e){return[e.extensionClipCullDistance?`#extension GL_ANGLE_clip_cull_distance : require`:``,e.extensionMultiDraw?`#extension GL_ANGLE_multi_draw : require`:``].filter(vu).join(`
`)}function gu(e){let t=[];for(let n in e){let r=e[n];r!==!1&&t.push(`#define `+n+` `+r)}return t.join(`
`)}function _u(e,t){let n={},r=e.getProgramParameter(t,e.ACTIVE_ATTRIBUTES);for(let i=0;i<r;i++){let r=e.getActiveAttrib(t,i),a=r.name,o=1;r.type===e.FLOAT_MAT2&&(o=2),r.type===e.FLOAT_MAT3&&(o=3),r.type===e.FLOAT_MAT4&&(o=4),n[a]={type:r.type,location:e.getAttribLocation(t,a),locationSize:o}}return n}function vu(e){return e!==``}function yu(e,t){let n=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return e.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,n).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function bu(e,t){return e.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var xu=/^[ \t]*#include +<([\w\d./]+)>/gm;function Su(e){return e.replace(xu,Cu)}function Cu(e,t){let n=q[t];if(n===void 0)throw Error(`THREE.WebGLProgram: Can not resolve #include <`+t+`>`);return Su(n)}var wu=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Tu(e){return e.replace(wu,Eu)}function Eu(e,t,n,r){let i=``;for(let e=parseInt(t);e<parseInt(n);e++)i+=r.replace(/\[\s*i\s*\]/g,`[ `+e+` ]`).replace(/UNROLLED_LOOP_INDEX/g,e);return i}function Du(e){let t=`precision ${e.precision} float;
	precision ${e.precision} int;
	precision ${e.precision} sampler2D;
	precision ${e.precision} samplerCube;
	precision ${e.precision} sampler3D;
	precision ${e.precision} sampler2DArray;
	precision ${e.precision} sampler2DShadow;
	precision ${e.precision} samplerCubeShadow;
	precision ${e.precision} sampler2DArrayShadow;
	precision ${e.precision} isampler2D;
	precision ${e.precision} isampler3D;
	precision ${e.precision} isamplerCube;
	precision ${e.precision} isampler2DArray;
	precision ${e.precision} usampler2D;
	precision ${e.precision} usampler3D;
	precision ${e.precision} usamplerCube;
	precision ${e.precision} usampler2DArray;
	`;return e.precision===`highp`?t+=`
#define HIGH_PRECISION`:e.precision===`mediump`?t+=`
#define MEDIUM_PRECISION`:e.precision===`lowp`&&(t+=`
#define LOW_PRECISION`),t}var Ou={1:`SHADOWMAP_TYPE_PCF`,3:`SHADOWMAP_TYPE_VSM`};function ku(e){return Ou[e.shadowMapType]||`SHADOWMAP_TYPE_BASIC`}var Au={302:`ENVMAP_MODE_REFRACTION`};function ju(e){return e.envMap===!1?`ENVMAP_MODE_REFLECTION`:Au[e.envMapMode]||`ENVMAP_MODE_REFLECTION`}var Mu={0:`ENVMAP_BLENDING_MULTIPLY`,1:`ENVMAP_BLENDING_MIX`,2:`ENVMAP_BLENDING_ADD`};function Nu(e){return e.envMap===!1?`ENVMAP_BLENDING_NONE`:Mu[e.combine]||`ENVMAP_BLENDING_NONE`}function Pu(e,t,n,r){let i=e.getContext(),a=n.defines,o=n.vertexShader,s=n.fragmentShader,c=ku(n),l=n.envMapPMREM===!0?`ENVMAP_TYPE_PMREM`:`ENVMAP_TYPE_CUBE`,u=ju(n),d=Nu(n),f=hu(n),p=gu(a),m=i.createProgram(),h,g,_=n.glslVersion?`#version `+n.glslVersion+`
`:``;n.isRawShaderMaterial?(h=[`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p].filter(vu).join(`
`),h.length>0&&(h+=`
`),g=[`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p].filter(vu).join(`
`),g.length>0&&(g+=`
`)):(h=[Du(n),`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p,n.extensionClipCullDistance?`#define USE_CLIP_DISTANCE`:``,n.batching?`#define USE_BATCHING`:``,n.batchingColor?`#define USE_BATCHING_COLOR`:``,n.instancing?`#define USE_INSTANCING`:``,n.instancingColor?`#define USE_INSTANCING_COLOR`:``,n.instancingMorph?`#define USE_INSTANCING_MORPH`:``,n.useFog&&n.fog?`#define USE_FOG`:``,n.useFog&&n.fogExp2?`#define FOG_EXP2`:``,n.map?`#define USE_MAP`:``,n.envMap?`#define USE_ENVMAP`:``,n.envMap?`#define `+u:``,n.lightMap?`#define USE_LIGHTMAP`:``,n.aoMap?`#define USE_AOMAP`:``,n.bumpMap?`#define USE_BUMPMAP`:``,n.normalMap?`#define USE_NORMALMAP`:``,n.normalMapObjectSpace?`#define USE_NORMALMAP_OBJECTSPACE`:``,n.normalMapTangentSpace?`#define USE_NORMALMAP_TANGENTSPACE`:``,n.displacementMap?`#define USE_DISPLACEMENTMAP`:``,n.emissiveMap?`#define USE_EMISSIVEMAP`:``,n.anisotropy?`#define USE_ANISOTROPY`:``,n.anisotropyMap?`#define USE_ANISOTROPYMAP`:``,n.clearcoatMap?`#define USE_CLEARCOATMAP`:``,n.clearcoatRoughnessMap?`#define USE_CLEARCOAT_ROUGHNESSMAP`:``,n.clearcoatNormalMap?`#define USE_CLEARCOAT_NORMALMAP`:``,n.diffuseRoughnessMap?`#define USE_DIFFUSE_ROUGHNESSMAP`:``,n.iridescenceMap?`#define USE_IRIDESCENCEMAP`:``,n.iridescenceThicknessMap?`#define USE_IRIDESCENCE_THICKNESSMAP`:``,n.specularMap?`#define USE_SPECULARMAP`:``,n.specularColorMap?`#define USE_SPECULAR_COLORMAP`:``,n.specularIntensityMap?`#define USE_SPECULAR_INTENSITYMAP`:``,n.roughnessMap?`#define USE_ROUGHNESSMAP`:``,n.metalnessMap?`#define USE_METALNESSMAP`:``,n.alphaMap?`#define USE_ALPHAMAP`:``,n.alphaHash?`#define USE_ALPHAHASH`:``,n.transmission?`#define USE_TRANSMISSION`:``,n.transmissionMap?`#define USE_TRANSMISSIONMAP`:``,n.thicknessMap?`#define USE_THICKNESSMAP`:``,n.sheenColorMap?`#define USE_SHEEN_COLORMAP`:``,n.sheenRoughnessMap?`#define USE_SHEEN_ROUGHNESSMAP`:``,n.mapUv?`#define MAP_UV `+n.mapUv:``,n.alphaMapUv?`#define ALPHAMAP_UV `+n.alphaMapUv:``,n.lightMapUv?`#define LIGHTMAP_UV `+n.lightMapUv:``,n.aoMapUv?`#define AOMAP_UV `+n.aoMapUv:``,n.emissiveMapUv?`#define EMISSIVEMAP_UV `+n.emissiveMapUv:``,n.bumpMapUv?`#define BUMPMAP_UV `+n.bumpMapUv:``,n.normalMapUv?`#define NORMALMAP_UV `+n.normalMapUv:``,n.displacementMapUv?`#define DISPLACEMENTMAP_UV `+n.displacementMapUv:``,n.metalnessMapUv?`#define METALNESSMAP_UV `+n.metalnessMapUv:``,n.roughnessMapUv?`#define ROUGHNESSMAP_UV `+n.roughnessMapUv:``,n.anisotropyMapUv?`#define ANISOTROPYMAP_UV `+n.anisotropyMapUv:``,n.clearcoatMapUv?`#define CLEARCOATMAP_UV `+n.clearcoatMapUv:``,n.clearcoatNormalMapUv?`#define CLEARCOAT_NORMALMAP_UV `+n.clearcoatNormalMapUv:``,n.clearcoatRoughnessMapUv?`#define CLEARCOAT_ROUGHNESSMAP_UV `+n.clearcoatRoughnessMapUv:``,n.diffuseRoughnessMapUv?`#define DIFFUSE_ROUGHNESSMAP_UV `+n.diffuseRoughnessMapUv:``,n.iridescenceMapUv?`#define IRIDESCENCEMAP_UV `+n.iridescenceMapUv:``,n.iridescenceThicknessMapUv?`#define IRIDESCENCE_THICKNESSMAP_UV `+n.iridescenceThicknessMapUv:``,n.sheenColorMapUv?`#define SHEEN_COLORMAP_UV `+n.sheenColorMapUv:``,n.sheenRoughnessMapUv?`#define SHEEN_ROUGHNESSMAP_UV `+n.sheenRoughnessMapUv:``,n.specularMapUv?`#define SPECULARMAP_UV `+n.specularMapUv:``,n.specularColorMapUv?`#define SPECULAR_COLORMAP_UV `+n.specularColorMapUv:``,n.specularIntensityMapUv?`#define SPECULAR_INTENSITYMAP_UV `+n.specularIntensityMapUv:``,n.transmissionMapUv?`#define TRANSMISSIONMAP_UV `+n.transmissionMapUv:``,n.thicknessMapUv?`#define THICKNESSMAP_UV `+n.thicknessMapUv:``,n.vertexTangents&&n.flatShading===!1?`#define USE_TANGENT`:``,n.vertexNormals?`#define HAS_NORMAL`:``,n.vertexColors?`#define USE_COLOR`:``,n.vertexAlphas?`#define USE_COLOR_ALPHA`:``,n.vertexUv1s?`#define USE_UV1`:``,n.vertexUv2s?`#define USE_UV2`:``,n.vertexUv3s?`#define USE_UV3`:``,n.pointsUvs?`#define USE_POINTS_UV`:``,n.flatShading?`#define FLAT_SHADED`:``,n.skinning?`#define USE_SKINNING`:``,n.morphTargets?`#define USE_MORPHTARGETS`:``,n.morphNormals&&n.flatShading===!1?`#define USE_MORPHNORMALS`:``,n.morphColors?`#define USE_MORPHCOLORS`:``,n.morphTargetsCount>0?`#define MORPHTARGETS_TEXTURE_STRIDE `+n.morphTextureStride:``,n.morphTargetsCount>0?`#define MORPHTARGETS_COUNT `+n.morphTargetsCount:``,n.doubleSided?`#define DOUBLE_SIDED`:``,n.flipSided?`#define FLIP_SIDED`:``,n.shadowMapEnabled?`#define USE_SHADOWMAP`:``,n.shadowMapEnabled?`#define `+c:``,n.sizeAttenuation?`#define USE_SIZEATTENUATION`:``,n.numLightProbes>0?`#define USE_LIGHT_PROBES`:``,n.logarithmicDepthBuffer?`#define USE_LOGARITHMIC_DEPTH_BUFFER`:``,n.reversedDepthBuffer?`#define USE_REVERSED_DEPTH_BUFFER`:``,`uniform mat4 modelMatrix;`,`uniform mat4 modelViewMatrix;`,`uniform mat4 projectionMatrix;`,`uniform mat4 viewMatrix;`,`uniform mat3 normalMatrix;`,`uniform vec3 cameraPosition;`,`uniform bool isOrthographic;`,`#ifdef USE_INSTANCING`,`	attribute mat4 instanceMatrix;`,`#endif`,`#ifdef USE_INSTANCING_COLOR`,`	attribute vec3 instanceColor;`,`#endif`,`#ifdef USE_INSTANCING_MORPH`,`	uniform sampler2D morphTexture;`,`#endif`,`attribute vec3 position;`,`attribute vec3 normal;`,`attribute vec2 uv;`,`#ifdef USE_UV1`,`	attribute vec2 uv1;`,`#endif`,`#ifdef USE_UV2`,`	attribute vec2 uv2;`,`#endif`,`#ifdef USE_UV3`,`	attribute vec2 uv3;`,`#endif`,`#ifdef USE_TANGENT`,`	attribute vec4 tangent;`,`#endif`,`#if defined( USE_COLOR_ALPHA )`,`	attribute vec4 color;`,`#elif defined( USE_COLOR )`,`	attribute vec3 color;`,`#endif`,`#ifdef USE_SKINNING`,`	attribute vec4 skinIndex;`,`	attribute vec4 skinWeight;`,`#endif`,`
`].filter(vu).join(`
`),g=[Du(n),`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p,n.useFog&&n.fog?`#define USE_FOG`:``,n.useFog&&n.fogExp2?`#define FOG_EXP2`:``,n.alphaToCoverage?`#define ALPHA_TO_COVERAGE`:``,n.map?`#define USE_MAP`:``,n.matcap?`#define USE_MATCAP`:``,n.envMap?`#define USE_ENVMAP`:``,n.envMap?`#define `+l:``,n.envMap?`#define `+u:``,n.envMap?`#define `+d:``,n.envMapPMREM?`#define ENVMAP_MAX_LOD `+n.envMapMaxLod+`.0`:``,n.envMapPMREM?`#define ENVMAP_SIZE `+n.envMapSize+`.0`:``,n.lightMap?`#define USE_LIGHTMAP`:``,n.aoMap?`#define USE_AOMAP`:``,n.bumpMap?`#define USE_BUMPMAP`:``,n.normalMap?`#define USE_NORMALMAP`:``,n.normalMapObjectSpace?`#define USE_NORMALMAP_OBJECTSPACE`:``,n.normalMapTangentSpace?`#define USE_NORMALMAP_TANGENTSPACE`:``,n.packedNormalMap?`#define USE_PACKED_NORMALMAP`:``,n.emissiveMap?`#define USE_EMISSIVEMAP`:``,n.anisotropy?`#define USE_ANISOTROPY`:``,n.anisotropyMap?`#define USE_ANISOTROPYMAP`:``,n.clearcoat?`#define USE_CLEARCOAT`:``,n.clearcoatMap?`#define USE_CLEARCOATMAP`:``,n.clearcoatRoughnessMap?`#define USE_CLEARCOAT_ROUGHNESSMAP`:``,n.clearcoatNormalMap?`#define USE_CLEARCOAT_NORMALMAP`:``,n.diffuseRoughness?`#define USE_DIFFUSE_ROUGHNESS`:``,n.diffuseRoughnessMap?`#define USE_DIFFUSE_ROUGHNESSMAP`:``,n.dispersion?`#define USE_DISPERSION`:``,n.retroreflection?`#define USE_RETROREFLECTION`:``,n.iridescence?`#define USE_IRIDESCENCE`:``,n.iridescenceMap?`#define USE_IRIDESCENCEMAP`:``,n.iridescenceThicknessMap?`#define USE_IRIDESCENCE_THICKNESSMAP`:``,n.specularMap?`#define USE_SPECULARMAP`:``,n.specularColorMap?`#define USE_SPECULAR_COLORMAP`:``,n.specularIntensityMap?`#define USE_SPECULAR_INTENSITYMAP`:``,n.roughnessMap?`#define USE_ROUGHNESSMAP`:``,n.metalnessMap?`#define USE_METALNESSMAP`:``,n.alphaMap?`#define USE_ALPHAMAP`:``,n.alphaTest?`#define USE_ALPHATEST`:``,n.alphaHash?`#define USE_ALPHAHASH`:``,n.sheen?`#define USE_SHEEN`:``,n.sheenColorMap?`#define USE_SHEEN_COLORMAP`:``,n.sheenRoughnessMap?`#define USE_SHEEN_ROUGHNESSMAP`:``,n.transmission?`#define USE_TRANSMISSION`:``,n.transmissionMap?`#define USE_TRANSMISSIONMAP`:``,n.thicknessMap?`#define USE_THICKNESSMAP`:``,n.vertexTangents&&n.flatShading===!1?`#define USE_TANGENT`:``,n.vertexColors||n.instancingColor?`#define USE_COLOR`:``,n.vertexAlphas||n.batchingColor?`#define USE_COLOR_ALPHA`:``,n.vertexUv1s?`#define USE_UV1`:``,n.vertexUv2s?`#define USE_UV2`:``,n.vertexUv3s?`#define USE_UV3`:``,n.pointsUvs?`#define USE_POINTS_UV`:``,n.gradientMap?`#define USE_GRADIENTMAP`:``,n.flatShading?`#define FLAT_SHADED`:``,n.doubleSided?`#define DOUBLE_SIDED`:``,n.flipSided?`#define FLIP_SIDED`:``,n.shadowMapEnabled?`#define USE_SHADOWMAP`:``,n.shadowMapEnabled?`#define `+c:``,n.premultipliedAlpha?`#define PREMULTIPLIED_ALPHA`:``,n.numLightProbes>0?`#define USE_LIGHT_PROBES`:``,n.decodeVideoTexture?`#define DECODE_VIDEO_TEXTURE`:``,n.decodeVideoTextureEmissive?`#define DECODE_VIDEO_TEXTURE_EMISSIVE`:``,n.logarithmicDepthBuffer?`#define USE_LOGARITHMIC_DEPTH_BUFFER`:``,n.reversedDepthBuffer?`#define USE_REVERSED_DEPTH_BUFFER`:``,`uniform mat4 viewMatrix;`,`uniform vec3 cameraPosition;`,`uniform bool isOrthographic;`,n.toneMapping===0?``:`#define TONE_MAPPING`,n.toneMapping===0?``:q.tonemapping_pars_fragment,n.toneMapping===0?``:fu(`toneMapping`,n.toneMapping),n.dithering?`#define DITHERING`:``,n.opaque?`#define OPAQUE`:``,q.colorspace_pars_fragment,uu(`linearToOutputTexel`,n.outputColorSpace),mu(),n.useDepthPacking?`#define DEPTH_PACKING `+n.depthPacking:``,`
`].filter(vu).join(`
`)),o=Su(o),o=yu(o,n),o=bu(o,n),s=Su(s),s=yu(s,n),s=bu(s,n),o=Tu(o),s=Tu(s),n.isRawShaderMaterial!==!0&&(_=`#version 300 es
`,h=[f,`#define attribute in`,`#define varying out`,`#define texture2D texture`].join(`
`)+`
`+h,g=[`#define varying in`,n.glslVersion===`300 es`?``:`layout(location = 0) out highp vec4 pc_fragColor;`,n.glslVersion===`300 es`?``:`#define gl_FragColor pc_fragColor`,`#define gl_FragDepthEXT gl_FragDepth`,`#define texture2D texture`,`#define textureCube texture`,`#define texture2DProj textureProj`,`#define texture2DLodEXT textureLod`,`#define texture2DProjLodEXT textureProjLod`,`#define textureCubeLodEXT textureLod`,`#define texture2DGradEXT textureGrad`,`#define texture2DProjGradEXT textureProjGrad`,`#define textureCubeGradEXT textureGrad`].join(`
`)+`
`+g);let v=_+h+o,y=_+g+s,b=ru(i,i.VERTEX_SHADER,v),x=ru(i,i.FRAGMENT_SHADER,y);i.attachShader(m,b),i.attachShader(m,x),n.index0AttributeName===void 0?n.hasPositionAttribute===!0&&i.bindAttribLocation(m,0,`position`):i.bindAttribLocation(m,0,n.index0AttributeName),i.linkProgram(m);function S(t){if(e.debug.checkShaderErrors){let n=i.getProgramInfoLog(m)||``,r=i.getShaderInfoLog(b)||``,a=i.getShaderInfoLog(x)||``,o=n.trim(),s=r.trim(),c=a.trim(),l=!0,u=!0;if(i.getProgramParameter(m,i.LINK_STATUS)===!1){if(l=!1,typeof e.debug.onShaderError==`function`)e.debug.onShaderError(i,m,b,x);else{let e=lu(i,b,`vertex`),n=lu(i,x,`fragment`);V(`WebGLProgram: Shader Error `+i.getError()+` - VALIDATE_STATUS `+i.getProgramParameter(m,i.VALIDATE_STATUS)+`

Material Name: `+t.name+`
Material Type: `+t.type+`

Program Info Log: `+o+`
`+e+`
`+n)}}else o===``?(s===``||c===``)&&(u=!1):B(`WebGLProgram: Program Info Log:`,o);u&&(t.diagnostics={runnable:l,programLog:o,vertexShader:{log:s,prefix:h},fragmentShader:{log:c,prefix:g}})}i.deleteShader(b),i.deleteShader(x),C=new nu(i,m),w=_u(i,m)}let C;this.getUniforms=function(){return C===void 0&&S(this),C};let w;this.getAttributes=function(){return w===void 0&&S(this),w};let T=n.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return T===!1&&(T=i.getProgramParameter(m,iu)),T},this.destroy=function(){r.releaseStatesOfProgram(this),i.deleteProgram(m),this.program=void 0},this.type=n.shaderType,this.name=n.shaderName,this.id=au++,this.cacheKey=t,this.usedTimes=1,this.program=m,this.vertexShader=b,this.fragmentShader=x,this}var Fu=0,Iu=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let r=this._getShaderCacheForMaterial(e);return r.has(t)===!1&&(r.add(t),t.usedTimes++),r.has(n)===!1&&(r.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let e of t)e.usedTimes--,e.usedTimes===0&&this.shaderCache.delete(e.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new Lu(e),t.set(e,n)),n}},Lu=class{constructor(e){this.id=Fu++,this.code=e,this.usedTimes=0}};function Ru(e){return e===1030||e===37490||e===36285}function zu(e,t,n,r,i,a){let o=new $n,s=new Iu,c=new Set,l=[],u=new Map,d=r.logarithmicDepthBuffer,f={MeshDepthMaterial:`depth`,MeshDistanceMaterial:`distance`,MeshNormalMaterial:`normal`,MeshBasicMaterial:`basic`,MeshLambertMaterial:`lambert`,MeshPhongMaterial:`phong`,MeshToonMaterial:`toon`,MeshStandardMaterial:`physical`,MeshPhysicalMaterial:`physical`,MeshMatcapMaterial:`matcap`,LineBasicMaterial:`basic`,LineDashedMaterial:`dashed`,PointsMaterial:`points`,ShadowMaterial:`shadow`,SpriteMaterial:`sprite`};function p(e){return c.add(e),e===0?`uv`:`uv${e}`}function m(i,o,l,u,m,h){let g=u.fog,_=m.geometry,v=i.isMeshStandardMaterial||i.isMeshLambertMaterial||i.isMeshPhongMaterial?u.environment:null,y=i.isMeshStandardMaterial||i.isMeshLambertMaterial&&!i.envMap||i.isMeshPhongMaterial&&!i.envMap,b=t.get(i.envMap||v,y),x=f[i.type],S=r.precision;i.precision!==null&&(S=r.getMaxPrecision(i.precision),S!==i.precision&&B(`WebGLProgram.getParameters:`,i.precision,`not supported, using`,S,`instead.`));let C=_.morphAttributes.position||_.morphAttributes.normal||_.morphAttributes.color,w=C===void 0?0:C.length,T=0;_.morphAttributes.position!==void 0&&(T=1),_.morphAttributes.normal!==void 0&&(T=2),_.morphAttributes.color!==void 0&&(T=3);let E,D,O,k;if(x){let e=pc[x];E=e.vertexShader,D=e.fragmentShader}else{E=i.vertexShader,D=i.fragmentShader;let e=s.getVertexShaderStage(i),t=s.getFragmentShaderStage(i);s.update(i,e,t),O=e.id,k=t.id}let A=e.getRenderTarget(),j=e.state.buffers.depth.getReversed(),M=m.isInstancedMesh===!0,N=m.isBatchedMesh===!0,P=!!i.map,ee=!!i.matcap,F=!!b,te=F&&b.isPMREMTexture===!0,ne=!!i.aoMap,re=!!i.lightMap,ie=!!i.bumpMap&&i.wireframe===!1,ae=!!i.normalMap,oe=!!i.displacementMap,se=!!i.emissiveMap,ce=!!i.metalnessMap,le=!!i.roughnessMap,ue=i.anisotropy>0,de=i.clearcoat>0,fe=i.diffuseRoughness>0,pe=i.dispersion>0,me=i.retroreflectivity>0,he=i.iridescence>0,ge=i.sheen>0,_e=i.transmission>0,ve=ue&&!!i.anisotropyMap,ye=de&&!!i.clearcoatMap,be=de&&!!i.clearcoatNormalMap,xe=de&&!!i.clearcoatRoughnessMap,Se=fe&&!!i.diffuseRoughnessMap,Ce=he&&!!i.iridescenceMap,we=he&&!!i.iridescenceThicknessMap,Te=ge&&!!i.sheenColorMap,Ee=ge&&!!i.sheenRoughnessMap,De=!!i.specularMap,Oe=!!i.specularColorMap,ke=!!i.specularIntensityMap,Ae=_e&&!!i.transmissionMap,I=_e&&!!i.thicknessMap,je=!!i.gradientMap,Me=!!i.alphaMap,Ne=i.alphaTest>0,L=!!i.alphaHash,Pe=!!i.extensions,Fe=0;i.toneMapped&&(A===null||A.isXRRenderTarget===!0)&&(Fe=e.toneMapping);let Ie=te?b.isCompressedCubeTexture?b.image[0].mipmaps:b.mipmaps:null,Le={shaderID:x,shaderType:i.type,shaderName:i.name,vertexShader:E,fragmentShader:D,defines:i.defines,customVertexShaderID:O,customFragmentShaderID:k,isRawShaderMaterial:i.isRawShaderMaterial===!0,glslVersion:i.glslVersion,precision:S,batching:N,batchingColor:N&&m._colorsTexture!==null,instancing:M,instancingColor:M&&m.instanceColor!==null,instancingMorph:M&&m.morphTexture!==null,outputColorSpace:A===null?e.outputColorSpace:A.isXRRenderTarget===!0?A.texture.colorSpace:En.workingColorSpace,alphaToCoverage:!!i.alphaToCoverage,map:P,matcap:ee,envMap:F,envMapMode:F&&b.mapping,envMapPMREM:te,envMapMaxLod:te?Ie.length-1:null,envMapSize:te?Ie[0].width:null,aoMap:ne,lightMap:re,bumpMap:ie,normalMap:ae,displacementMap:oe,emissiveMap:se,normalMapObjectSpace:ae&&i.normalMapType===1,normalMapTangentSpace:ae&&i.normalMapType===0,packedNormalMap:ae&&i.normalMapType===0&&Ru(i.normalMap.format),metalnessMap:ce,roughnessMap:le,anisotropy:ue,anisotropyMap:ve,clearcoat:de,clearcoatMap:ye,clearcoatNormalMap:be,clearcoatRoughnessMap:xe,diffuseRoughness:fe,diffuseRoughnessMap:Se,dispersion:pe,retroreflection:me,iridescence:he,iridescenceMap:Ce,iridescenceThicknessMap:we,sheen:ge,sheenColorMap:Te,sheenRoughnessMap:Ee,specularMap:De,specularColorMap:Oe,specularIntensityMap:ke,transmission:_e,transmissionMap:Ae,thicknessMap:I,gradientMap:je,opaque:i.transparent===!1&&i.blending===1&&i.alphaToCoverage===!1,alphaMap:Me,alphaTest:Ne,alphaHash:L,combine:i.combine,mapUv:P&&p(i.map.channel),aoMapUv:ne&&p(i.aoMap.channel),lightMapUv:re&&p(i.lightMap.channel),bumpMapUv:ie&&p(i.bumpMap.channel),normalMapUv:ae&&p(i.normalMap.channel),displacementMapUv:oe&&p(i.displacementMap.channel),emissiveMapUv:se&&p(i.emissiveMap.channel),metalnessMapUv:ce&&p(i.metalnessMap.channel),roughnessMapUv:le&&p(i.roughnessMap.channel),anisotropyMapUv:ve&&p(i.anisotropyMap.channel),clearcoatMapUv:ye&&p(i.clearcoatMap.channel),clearcoatNormalMapUv:be&&p(i.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:xe&&p(i.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:Se&&p(i.diffuseRoughnessMap.channel),iridescenceMapUv:Ce&&p(i.iridescenceMap.channel),iridescenceThicknessMapUv:we&&p(i.iridescenceThicknessMap.channel),sheenColorMapUv:Te&&p(i.sheenColorMap.channel),sheenRoughnessMapUv:Ee&&p(i.sheenRoughnessMap.channel),specularMapUv:De&&p(i.specularMap.channel),specularColorMapUv:Oe&&p(i.specularColorMap.channel),specularIntensityMapUv:ke&&p(i.specularIntensityMap.channel),transmissionMapUv:Ae&&p(i.transmissionMap.channel),thicknessMapUv:I&&p(i.thicknessMap.channel),alphaMapUv:Me&&p(i.alphaMap.channel),vertexTangents:!!_.attributes.tangent&&(ae||ue),vertexNormals:!!_.attributes.normal,vertexColors:i.vertexColors,vertexAlphas:i.vertexColors===!0&&!!_.attributes.color&&_.attributes.color.itemSize===4,pointsUvs:m.isPoints===!0&&!!_.attributes.uv&&(P||Me),fog:!!g,useFog:i.fog===!0,fogExp2:!!g&&g.isFogExp2,flatShading:i.wireframe===!1&&(i.flatShading===!0||_.attributes.normal===void 0&&ae===!1&&(i.isMeshLambertMaterial||i.isMeshPhongMaterial||i.isMeshStandardMaterial||i.isMeshPhysicalMaterial)),sizeAttenuation:i.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:j,skinning:m.isSkinnedMesh===!0,hasPositionAttribute:_.attributes.position!==void 0,morphTargets:_.morphAttributes.position!==void 0,morphNormals:_.morphAttributes.normal!==void 0,morphColors:_.morphAttributes.color!==void 0,morphTargetsCount:w,morphTextureStride:T,numSunLights:o.sun.length,numDirLights:o.directional.length,numPointLights:o.point.length,numSpotLights:o.spot.length,numSpotLightMaps:o.spotLightMap.length,numRectAreaLights:o.rectArea.length,numHemiLights:o.hemi.length,numSunLightShadows:o.sunShadowMap.length,numDirLightShadows:o.directionalShadowMap.length,numPointLightShadows:o.pointShadowMap.length,numSpotLightShadows:o.spotShadowMap.length,numSpotLightShadowsWithMaps:o.numSpotLightShadowsWithMaps,numLightProbes:o.numLightProbes,numLightProbeGrids:h.filter(e=>e.texture!==null).length,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:i.dithering,shadowMapEnabled:e.shadowMap.enabled&&l.length>0,shadowMapType:e.shadowMap.type,toneMapping:Fe,decodeVideoTexture:P&&i.map.isVideoTexture===!0&&En.getTransfer(i.map.colorSpace)===`srgb`,decodeVideoTextureEmissive:se&&i.emissiveMap.isVideoTexture===!0&&En.getTransfer(i.emissiveMap.colorSpace)===`srgb`,premultipliedAlpha:i.premultipliedAlpha,doubleSided:i.side===2,flipSided:i.side===1,useDepthPacking:i.depthPacking>=0,depthPacking:i.depthPacking||0,index0AttributeName:i.index0AttributeName,extensionClipCullDistance:Pe&&i.extensions.clipCullDistance===!0&&n.has(`WEBGL_clip_cull_distance`),extensionMultiDraw:(Pe&&i.extensions.multiDraw===!0||N)&&n.has(`WEBGL_multi_draw`),rendererExtensionParallelShaderCompile:n.has(`KHR_parallel_shader_compile`),customProgramCacheKey:i.customProgramCacheKey()};return Le.vertexUv1s=c.has(1),Le.vertexUv2s=c.has(2),Le.vertexUv3s=c.has(3),c.clear(),Le}function h(t){let n=[];if(t.shaderID?n.push(t.shaderID):(n.push(t.customVertexShaderID),n.push(t.customFragmentShaderID)),t.defines!==void 0)for(let e in t.defines)n.push(e),n.push(t.defines[e]);return t.isRawShaderMaterial===!1&&(g(n,t),_(n,t),n.push(e.outputColorSpace)),n.push(t.customProgramCacheKey),n.join()}function g(e,t){e.push(t.precision),e.push(t.outputColorSpace),e.push(t.envMapMode),e.push(t.envMapPMREM),e.push(t.envMapMaxLod),e.push(t.envMapSize),e.push(t.mapUv),e.push(t.alphaMapUv),e.push(t.lightMapUv),e.push(t.aoMapUv),e.push(t.bumpMapUv),e.push(t.normalMapUv),e.push(t.displacementMapUv),e.push(t.emissiveMapUv),e.push(t.metalnessMapUv),e.push(t.roughnessMapUv),e.push(t.anisotropyMapUv),e.push(t.clearcoatMapUv),e.push(t.clearcoatNormalMapUv),e.push(t.clearcoatRoughnessMapUv),e.push(t.diffuseRoughnessMapUv),e.push(t.iridescenceMapUv),e.push(t.iridescenceThicknessMapUv),e.push(t.sheenColorMapUv),e.push(t.sheenRoughnessMapUv),e.push(t.specularMapUv),e.push(t.specularColorMapUv),e.push(t.specularIntensityMapUv),e.push(t.transmissionMapUv),e.push(t.thicknessMapUv),e.push(t.combine),e.push(t.fogExp2),e.push(t.sizeAttenuation),e.push(t.morphTargetsCount),e.push(t.numSunLights),e.push(t.numDirLights),e.push(t.numPointLights),e.push(t.numSpotLights),e.push(t.numSpotLightMaps),e.push(t.numHemiLights),e.push(t.numRectAreaLights),e.push(t.numSunLightShadows),e.push(t.numDirLightShadows),e.push(t.numPointLightShadows),e.push(t.numSpotLightShadows),e.push(t.numSpotLightShadowsWithMaps),e.push(t.numLightProbes),e.push(t.numLightProbeGrids),e.push(t.shadowMapType),e.push(t.toneMapping),e.push(t.numClippingPlanes),e.push(t.numClipIntersection),e.push(t.depthPacking)}function _(e,t){o.disableAll(),t.instancing&&o.enable(0),t.instancingColor&&o.enable(1),t.instancingMorph&&o.enable(2),t.matcap&&o.enable(3),t.envMap&&o.enable(4),t.normalMapObjectSpace&&o.enable(5),t.normalMapTangentSpace&&o.enable(6),t.clearcoat&&o.enable(7),t.iridescence&&o.enable(8),t.alphaTest&&o.enable(9),t.vertexColors&&o.enable(10),t.vertexAlphas&&o.enable(11),t.vertexUv1s&&o.enable(12),t.vertexUv2s&&o.enable(13),t.vertexUv3s&&o.enable(14),t.vertexTangents&&o.enable(15),t.anisotropy&&o.enable(16),t.alphaHash&&o.enable(17),t.batching&&o.enable(18),t.dispersion&&o.enable(19),t.retroreflection&&o.enable(24),t.diffuseRoughness&&o.enable(25),t.batchingColor&&o.enable(20),t.gradientMap&&o.enable(21),t.packedNormalMap&&o.enable(22),t.vertexNormals&&o.enable(23),e.push(o.mask),o.disableAll(),t.fog&&o.enable(0),t.useFog&&o.enable(1),t.flatShading&&o.enable(2),t.logarithmicDepthBuffer&&o.enable(3),t.reversedDepthBuffer&&o.enable(4),t.skinning&&o.enable(5),t.morphTargets&&o.enable(6),t.morphNormals&&o.enable(7),t.morphColors&&o.enable(8),t.premultipliedAlpha&&o.enable(9),t.shadowMapEnabled&&o.enable(10),t.doubleSided&&o.enable(11),t.flipSided&&o.enable(12),t.useDepthPacking&&o.enable(13),t.dithering&&o.enable(14),t.transmission&&o.enable(15),t.sheen&&o.enable(16),t.opaque&&o.enable(17),t.pointsUvs&&o.enable(18),t.decodeVideoTexture&&o.enable(19),t.decodeVideoTextureEmissive&&o.enable(20),t.alphaToCoverage&&o.enable(21),t.numLightProbeGrids>0&&o.enable(22),t.hasPositionAttribute&&o.enable(23),e.push(o.mask)}function v(e){let t=f[e.type],n;if(t){let e=pc[t];n=Jo.clone(e.uniforms)}else n=e.uniforms;return n}function y(t,n){let r=u.get(n);return r===void 0?(r=new Pu(e,n,t,i),l.push(r),u.set(n,r)):++r.usedTimes,r}function b(e){if(--e.usedTimes===0){let t=l.indexOf(e);l[t]=l[l.length-1],l.pop(),u.delete(e.cacheKey),e.destroy()}}function x(e){s.remove(e)}function S(){s.dispose()}return{getParameters:m,getProgramCacheKey:h,getUniforms:v,acquireProgram:y,releaseProgram:b,releaseShaderCache:x,programs:l,dispose:S}}function Bu(){let e=new WeakMap;function t(t){return e.has(t)}function n(t){let n=e.get(t);return n===void 0&&(n={},e.set(t,n)),n}function r(t){e.delete(t)}function i(t,n,r){e.get(t)[n]=r}function a(){e=new WeakMap}return{has:t,get:n,remove:r,update:i,dispose:a}}function Vu(e,t){return e.groupOrder===t.groupOrder?e.renderOrder===t.renderOrder?e.material.id===t.material.id?e.materialVariant===t.materialVariant?e.z===t.z?e.id-t.id:e.z-t.z:e.materialVariant-t.materialVariant:e.material.id-t.material.id:e.renderOrder-t.renderOrder:e.groupOrder-t.groupOrder}function Hu(e,t){return e.groupOrder===t.groupOrder?e.renderOrder===t.renderOrder?e.z===t.z?e.id-t.id:t.z-e.z:e.renderOrder-t.renderOrder:e.groupOrder-t.groupOrder}function Uu(){let e=[],t=0,n=[],r=[],i=[];function a(){t=0,n.length=0,r.length=0,i.length=0}function o(e){let t=0;return e.isInstancedMesh&&(t+=2),e.isSkinnedMesh&&(t+=1),t}function s(n,r,i,a,s,c){let l=e[t];return l===void 0?(l={id:n.id,object:n,geometry:r,material:i,materialVariant:o(n),groupOrder:a,renderOrder:n.renderOrder,z:s,group:c},e[t]=l):(l.id=n.id,l.object=n,l.geometry=r,l.material=i,l.materialVariant=o(n),l.groupOrder=a,l.renderOrder=n.renderOrder,l.z=s,l.group=c),t++,l}function c(e,t,a,o,c,l,u){u.reversedDepth===!0&&(c=-c);let d=s(e,t,a,o,c,l);a.transmission>0?r.push(d):a.transparent===!0?i.push(d):n.push(d)}function l(e,t,a,o,c,l){let u=s(e,t,a,o,c,l);a.transmission>0?r.unshift(u):a.transparent===!0?i.unshift(u):n.unshift(u)}function u(e,t){n.length>1&&n.sort(e||Vu),r.length>1&&r.sort(t||Hu),i.length>1&&i.sort(t||Hu)}function d(){for(let n=t,r=e.length;n<r;n++){let t=e[n];if(t.id===null)break;t.id=null,t.object=null,t.geometry=null,t.material=null,t.group=null}}return{opaque:n,transmissive:r,transparent:i,init:a,push:c,unshift:l,finish:d,sort:u}}function Wu(){let e=new WeakMap;function t(t,n){let r=e.get(t),i;return r===void 0?(i=new Uu,e.set(t,[i])):n>=r.length?(i=new Uu,r.push(i)):i=r[n],i}function n(){e=new WeakMap}return{get:t,dispose:n}}function Gu(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case`SunLight`:case`DirectionalLight`:n={direction:new W,color:new K};break;case`SpotLight`:n={position:new W,direction:new W,color:new K,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case`PointLight`:n={position:new W,color:new K,distance:0,decay:0};break;case`HemisphereLight`:n={direction:new W,skyColor:new K,groundColor:new K};break;case`RectAreaLight`:n={color:new K,position:new W,halfWidth:new W,halfHeight:new W}}return e[t.id]=n,n}}}function Ku(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case`SunLight`:case`DirectionalLight`:case`SpotLight`:n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new U};break;case`PointLight`:n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new U,shadowCameraNear:1,shadowCameraFar:1e3}}return e[t.id]=n,n}}}var qu=0;function Ju(e,t){return(t.castShadow?2:0)-(e.castShadow?2:0)+ +!!t.map-!!e.map}function Yu(e){let t=new Gu,n=Ku(),r={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let e=0;e<9;e++)r.probe.push(new W);let i=new W,a=new Hn,o=new Hn;function s(i){let a=0,o=0,s=0;for(let e=0;e<9;e++)r.probe[e].set(0,0,0);let c=0,l=0,u=0,d=0,f=0,p=0,m=0,h=0,g=0,_=0,v=0,y=0,b=0,x=0;i.sort(Ju);for(let e=0,S=i.length;e<S;e++){let S=i[e],C=S.color,w=S.intensity,T=S.distance,E=null;if(S.shadow&&S.shadow.map&&(E=S.shadow.map.texture.format===1030?S.shadow.map.texture:S.shadow.map.depthTexture||S.shadow.map.texture),S.isAmbientLight)a+=C.r*w,o+=C.g*w,s+=C.b*w;else if(S.isLightProbe){for(let e=0;e<9;e++)r.probe[e].addScaledVector(S.sh.coefficients[e],w);x++}else if(S.isSunLight){let e=t.get(S);if(e.color.copy(S.color).multiplyScalar(S.intensity),S.castShadow){let e=S.shadow,t=n.get(S);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize.copy(e.mapSize).multiply(e.getFrameExtents()),r.sunShadow[l]=t,r.sunShadowMap[l]=E;let i=e.getViewportCount();for(let t=0;t<i;t++)r.sunShadowMatrix[u+t]=e.getMatrix(t),r.sunShadowCascade[u+t]=e._cascadeData[t];u+=i,l++}r.sun[c]=e,c++}else if(S.isDirectionalLight){let e=t.get(S);if(e.color.copy(S.color).multiplyScalar(S.intensity),S.castShadow){let e=S.shadow,t=n.get(S);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize=e.mapSize,r.directionalShadow[d]=t,r.directionalShadowMap[d]=E,r.directionalShadowMatrix[d]=S.shadow.matrix,g++}r.directional[d]=e,d++}else if(S.isSpotLight){let e=t.get(S);e.position.setFromMatrixPosition(S.matrixWorld),e.color.copy(C).multiplyScalar(w),e.distance=T,e.coneCos=Math.cos(S.angle),e.penumbraCos=Math.cos(S.angle*(1-S.penumbra)),e.decay=S.decay,r.spot[p]=e;let i=S.shadow;if(S.map&&(r.spotLightMap[y]=S.map,y++,i.updateMatrices(S),S.castShadow&&b++),r.spotLightMatrix[p]=i.matrix,S.castShadow){let e=n.get(S);e.shadowIntensity=i.intensity,e.shadowBias=i.bias,e.shadowNormalBias=i.normalBias,e.shadowRadius=i.radius,e.shadowMapSize=i.mapSize,r.spotShadow[p]=e,r.spotShadowMap[p]=E,v++}p++}else if(S.isRectAreaLight){let e=t.get(S);e.color.copy(C).multiplyScalar(w),e.halfWidth.set(S.width*.5,0,0),e.halfHeight.set(0,S.height*.5,0),r.rectArea[m]=e,m++}else if(S.isPointLight){let e=t.get(S);if(e.color.copy(S.color).multiplyScalar(S.intensity),e.distance=S.distance,e.decay=S.decay,S.castShadow){let e=S.shadow,t=n.get(S);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize=e.mapSize,t.shadowCameraNear=e.camera.near,t.shadowCameraFar=e.camera.far,r.pointShadow[f]=t,r.pointShadowMap[f]=E,r.pointShadowMatrix[f]=S.shadow.matrix,_++}r.point[f]=e,f++}else if(S.isHemisphereLight){let e=t.get(S);e.skyColor.copy(S.color).multiplyScalar(w),e.groundColor.copy(S.groundColor).multiplyScalar(w),r.hemi[h]=e,h++}}m>0&&(e.has(`OES_texture_float_linear`)===!0?(r.rectAreaLTC1=J.LTC_FLOAT_1,r.rectAreaLTC2=J.LTC_FLOAT_2):(r.rectAreaLTC1=J.LTC_HALF_1,r.rectAreaLTC2=J.LTC_HALF_2)),r.ambient[0]=a,r.ambient[1]=o,r.ambient[2]=s;let S=r.hash;(S.sunLength!==c||S.directionalLength!==d||S.pointLength!==f||S.spotLength!==p||S.rectAreaLength!==m||S.hemiLength!==h||S.numSunShadows!==l||S.numDirectionalShadows!==g||S.numPointShadows!==_||S.numSpotShadows!==v||S.numSpotMaps!==y||S.numLightProbes!==x)&&(r.sun.length=c,r.directional.length=d,r.spot.length=p,r.rectArea.length=m,r.point.length=f,r.hemi.length=h,r.sunShadow.length=l,r.sunShadowMap.length=l,r.sunShadowMatrix.length=u,r.sunShadowCascade.length=u,r.directionalShadow.length=g,r.directionalShadowMap.length=g,r.directionalShadowMatrix.length=g,r.pointShadow.length=_,r.pointShadowMap.length=_,r.pointShadowMatrix.length=_,r.spotShadow.length=v,r.spotShadowMap.length=v,r.spotLightMatrix.length=v+y-b,r.spotLightMap.length=y,r.numSpotLightShadowsWithMaps=b,r.numLightProbes=x,S.sunLength=c,S.directionalLength=d,S.pointLength=f,S.spotLength=p,S.rectAreaLength=m,S.hemiLength=h,S.numSunShadows=l,S.numDirectionalShadows=g,S.numPointShadows=_,S.numSpotShadows=v,S.numSpotMaps=y,S.numLightProbes=x,r.version=qu++)}function c(e,t){let n=0,s=0,c=0,l=0,u=0,d=0,f=t.matrixWorldInverse;for(let t=0,p=e.length;t<p;t++){let p=e[t];if(p.isSunLight){let e=r.sun[n];e.direction.setFromMatrixPosition(p.matrixWorld),e.direction.transformDirection(f),n++}else if(p.isDirectionalLight){let e=r.directional[s];e.direction.setFromMatrixPosition(p.matrixWorld),i.setFromMatrixPosition(p.target.matrixWorld),e.direction.sub(i),e.direction.transformDirection(f),s++}else if(p.isSpotLight){let e=r.spot[l];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),e.direction.setFromMatrixPosition(p.matrixWorld),i.setFromMatrixPosition(p.target.matrixWorld),e.direction.sub(i),e.direction.transformDirection(f),l++}else if(p.isRectAreaLight){let e=r.rectArea[u];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),o.identity(),a.copy(p.matrixWorld),a.premultiply(f),o.extractRotation(a),e.halfWidth.set(p.width*.5,0,0),e.halfHeight.set(0,p.height*.5,0),e.halfWidth.applyMatrix4(o),e.halfHeight.applyMatrix4(o),u++}else if(p.isPointLight){let e=r.point[c];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),c++}else if(p.isHemisphereLight){let e=r.hemi[d];e.direction.setFromMatrixPosition(p.matrixWorld),e.direction.transformDirection(f),d++}}}return{setup:s,setupView:c,state:r}}function Xu(e){let t=new Yu(e),n=[],r=[],i=[];function a(e){u.camera=e,n.length=0,r.length=0,i.length=0}function o(e){e.isLightProbeGrid?i.push(e):n.push(e)}function s(e){r.push(e)}function c(){t.setup(n),i.sort((e,t)=>e.priority-t.priority||e.id-t.id)}function l(e){t.setupView(n,e)}let u={lightsArray:n,shadowsArray:r,lightProbeGridArray:i,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:a,state:u,setupLights:c,setupLightsView:l,pushLight:o,pushShadow:s}}function Zu(e){let t=new WeakMap;function n(n,r=0){let i=t.get(n),a;return i===void 0?(a=new Xu(e),t.set(n,[a])):r>=i.length?(a=new Xu(e),i.push(a)):a=i[r],a}function r(){t=new WeakMap}return{get:n,dispose:r}}var Qu=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,$u=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ).rg;
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ).r;
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( max( 0.0, squared_mean - mean * mean ) );
	gl_FragColor = vec4( mean, std_dev, 0.0, 1.0 );
}`,ed=[new W(1,0,0),new W(-1,0,0),new W(0,1,0),new W(0,-1,0),new W(0,0,1),new W(0,0,-1)],td=[new W(0,-1,0),new W(0,-1,0),new W(0,0,1),new W(0,0,-1),new W(0,-1,0),new W(0,-1,0)],nd=new Hn,rd=new W,id=new W;function ad(e,t,n){let r=new ca,i=new U,a=new U,o=new Ln,s=new es,c=new ts,l={},u=n.maxTextureSize,d={0:1,1:0,2:2},f=new Zo({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new U},radius:{value:4}},vertexShader:Qu,fragmentShader:$u}),p=f.clone();p.defines.HORIZONTAL_PASS=1;let m=new vi;m.setAttribute(`position`,new ri(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let h=new Ki(m,f),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=1;let _=this.type;this.render=function(t,n,s){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||t.length===0)return;this.type===2&&(B(`WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead.`),this.type=1);let c=e.getRenderTarget(),l=e.getActiveCubeFace(),d=e.getActiveMipmapLevel(),f=e.state;f.setBlending(0),f.buffers.depth.getReversed()===!0?f.buffers.color.setClear(0,0,0,0):f.buffers.color.setClear(1,1,1,1),f.buffers.depth.setTest(!0),f.setScissorTest(!1);let p=_!==this.type;p&&n.traverse(function(e){e.material&&(Array.isArray(e.material)?e.material.forEach(e=>e.needsUpdate=!0):e.material.needsUpdate=!0)});for(let c=0,l=t.length;c<l;c++){let l=t[c],d=l.shadow;if(d===void 0){B(`WebGLShadowMap:`,l,`has no shadow.`);continue}if(d.autoUpdate===!1&&d.needsUpdate===!1)continue;i.copy(d.mapSize);let m=d.getFrameExtents();i.multiply(m),a.copy(d.mapSize),(i.x>u||i.y>u)&&(i.x>u&&(a.x=Math.floor(u/m.x),i.x=a.x*m.x,d.mapSize.x=a.x),i.y>u&&(a.y=Math.floor(u/m.y),i.y=a.y*m.y,d.mapSize.y=a.y));let h=e.state.buffers.depth.getReversed();if(d.camera._reversedDepth=h,d.map===null||p===!0){if(d.map!==null&&(d.map.depthTexture!==null&&(d.map.depthTexture.dispose(),d.map.depthTexture=null),d.map.dispose()),this.type===3){if(l.isPointLight){B(`WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.`);continue}d.map=new zn(i.x,i.y,{format:Fe,type:we,minFilter:me,magFilter:me,generateMipmaps:!1}),d.map.texture.name=l.name+`.shadowMap`,d.map.depthTexture=new ba(i.x,i.y,Ce),d.map.depthTexture.name=l.name+`.shadowMapDepth`,d.map.depthTexture.format=Me,d.map.depthTexture.compareFunction=null,d.map.depthTexture.minFilter=de,d.map.depthTexture.magFilter=de}else l.isPointLight?(d.map=new Sc(i.x),d.map.depthTexture=new xa(i.x,Se)):(d.map=new zn(i.x,i.y),d.map.depthTexture=new ba(i.x,i.y,Se)),d.map.depthTexture.name=l.name+`.shadowMap`,d.map.depthTexture.format=Me,this.type===1?(d.map.depthTexture.compareFunction=h?518:515,d.map.depthTexture.minFilter=me,d.map.depthTexture.magFilter=me):(d.map.depthTexture.compareFunction=null,d.map.depthTexture.minFilter=de,d.map.depthTexture.magFilter=de);d.camera.updateProjectionMatrix()}d.map.isWebGLCubeRenderTarget!==!0&&(d.map.width!==i.x||d.map.height!==i.y)&&d.map.setSize(i.x,i.y);let g=d.map.isWebGLCubeRenderTarget?6:d.getViewportCount();l.isPointLight!==!0&&d.updateMatrices(l,s);let _=d.camera.layers.mask&0xfffffffe?d.camera.layers:s.layers;for(let t=0;t<g;t++){let i=d.getCamera(t);if(l.isPointLight){let e=d.camera,n=d.matrix,r=l.distance||e.far;r!==e.far&&(e.far=r,e.updateProjectionMatrix()),rd.setFromMatrixPosition(l.matrixWorld),e.position.copy(rd),id.copy(e.position),id.add(ed[t]),e.up.copy(td[t]),e.lookAt(id),e.updateMatrixWorld(),n.makeTranslation(-rd.x,-rd.y,-rd.z),nd.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),d._frustum.setFromProjectionMatrix(nd,e.coordinateSystem,e.reversedDepth)}if(d.map.isWebGLCubeRenderTarget)e.setRenderTarget(d.map,t),e.clear();else{t===0&&(e.setRenderTarget(d.map),e.clear());let n=d.getViewport(t);o.set(a.x*n.x,a.y*n.y,a.x*n.z,a.y*n.w),f.viewport(o)}r=d.getFrustum(t),b(n,s,i,l,_,this.type)}d.isPointLightShadow!==!0&&this.type===3&&v(d,s),d.needsUpdate=!1}_=this.type,g.needsUpdate=!1,e.setRenderTarget(c,l,d)};function v(n,r){let a=t.update(h);f.defines.VSM_SAMPLES!==n.blurSamples&&(f.defines.VSM_SAMPLES=n.blurSamples,p.defines.VSM_SAMPLES=n.blurSamples,f.needsUpdate=!0,p.needsUpdate=!0),n.mapPass===null?n.mapPass=new zn(i.x,i.y,{format:Fe,type:we}):(n.mapPass.width!==n.map.width||n.mapPass.height!==n.map.height)&&n.mapPass.setSize(n.map.width,n.map.height),f.uniforms.shadow_pass.value=n.map.depthTexture,f.uniforms.resolution.value.set(n.map.width,n.map.height),f.uniforms.radius.value=n.radius,e.setRenderTarget(n.mapPass),e.clear(),e.renderBufferDirect(r,null,a,f,h,null),p.uniforms.shadow_pass.value=n.mapPass.texture,p.uniforms.resolution.value.set(n.map.width,n.map.height),p.uniforms.radius.value=n.radius,e.setRenderTarget(n.map),e.clear(),e.renderBufferDirect(r,null,a,p,h,null)}function y(t,n,r,i){let a=null,o=r.isPointLight===!0?t.customDistanceMaterial:t.customDepthMaterial;if(o!==void 0)a=o;else if(a=r.isPointLight===!0?c:s,e.localClippingEnabled&&n.clipShadows===!0&&Array.isArray(n.clippingPlanes)&&n.clippingPlanes.length!==0||n.displacementMap&&n.displacementScale!==0||n.alphaMap&&n.alphaTest>0||n.map&&n.alphaTest>0||n.alphaToCoverage===!0){let e=a.uuid,t=n.uuid,r=l[e];r===void 0&&(r={},l[e]=r);let i=r[t];i===void 0&&(i=a.clone(),r[t]=i,n.addEventListener(`dispose`,x)),a=i}if(a.visible=n.visible,a.wireframe=n.wireframe,i===3?a.side=n.shadowSide===null?n.side:n.shadowSide:a.side=n.shadowSide===null?d[n.side]:n.shadowSide,a.alphaMap=n.alphaMap,a.alphaTest=n.alphaToCoverage===!0?.5:n.alphaTest,a.map=n.map,a.clipShadows=n.clipShadows,a.clippingPlanes=n.clippingPlanes,a.clipIntersection=n.clipIntersection,a.displacementMap=n.displacementMap,a.displacementScale=n.displacementScale,a.displacementBias=n.displacementBias,a.wireframeLinewidth=n.wireframeLinewidth,a.linewidth=n.linewidth,r.isPointLight===!0&&a.isMeshDistanceMaterial===!0){let t=e.properties.get(a);t.light=r}return a}function b(n,i,a,o,s,c){if(n.visible===!1)return;if(n.layers.test(s)&&(n.isMesh||n.isLine||n.isPoints)&&(n.castShadow||n.receiveShadow&&c===3)&&(!n.frustumCulled||n.intersectsFrustum(r))){n.modelViewMatrix.multiplyMatrices(a.matrixWorldInverse,n.matrixWorld);let r=t.update(n),s=n.material;if(Array.isArray(s)){let t=r.groups;for(let l=0,u=t.length;l<u;l++){let u=t[l],d=s[u.materialIndex];if(d&&d.visible){let t=y(n,d,o,c);n.onBeforeShadow(e,n,i,a,r,t,u),e.renderBufferDirect(a,null,r,t,n,u),n.onAfterShadow(e,n,i,a,r,t,u)}}}else if(s.visible){let t=y(n,s,o,c);n.onBeforeShadow(e,n,i,a,r,t,null),e.renderBufferDirect(a,null,r,t,n,null),n.onAfterShadow(e,n,i,a,r,t,null)}}let l=n.children;for(let e=0,t=l.length;e<t;e++)b(l[e],i,a,o,s,c)}function x(e){e.target.removeEventListener(`dispose`,x);for(let t in l){let n=l[t],r=e.target.uuid;r in n&&(n[r].dispose(),delete n[r])}}}function od(e,t){function n(){let t=!1,n=new Ln,r=null,i=new Ln(0,0,0,0);return{setMask:function(n){r!==n&&!t&&(e.colorMask(n,n,n,n),r=n)},setLocked:function(e){t=e},setClear:function(t,r,a,o,s){s===!0&&(t*=o,r*=o,a*=o),n.set(t,r,a,o),i.equals(n)===!1&&(e.clearColor(t,r,a,o),i.copy(n))},reset:function(){t=!1,r=null,i.set(-1,0,0,0)}}}function r(){let n=!1,r=!1,i=null,a=null,o=null;return{setReversed:function(e){if(r!==e){let n=t.get(`EXT_clip_control`);e?n.clipControlEXT(n.LOWER_LEFT_EXT,n.ZERO_TO_ONE_EXT):n.clipControlEXT(n.LOWER_LEFT_EXT,n.NEGATIVE_ONE_TO_ONE_EXT),r=e;let i=o;o=null,this.setClear(i)}},getReversed:function(){return r},setTest:function(t){t?ce(e.DEPTH_TEST):le(e.DEPTH_TEST)},setMask:function(t){i!==t&&!n&&(e.depthMask(t),i=t)},setFunc:function(t){if(r&&(t=Ut[t]),a!==t){switch(t){case 0:e.depthFunc(e.NEVER);break;case 1:e.depthFunc(e.ALWAYS);break;case 2:e.depthFunc(e.LESS);break;case 3:e.depthFunc(e.LEQUAL);break;case 4:e.depthFunc(e.EQUAL);break;case 5:e.depthFunc(e.GEQUAL);break;case 6:e.depthFunc(e.GREATER);break;case 7:e.depthFunc(e.NOTEQUAL);break;default:e.depthFunc(e.LEQUAL)}a=t}},setLocked:function(e){n=e},setClear:function(t){o!==t&&(o=t,r&&(t=1-t),e.clearDepth(t))},reset:function(){n=!1,i=null,a=null,o=null,r=!1}}}function i(){let t=!1,n=null,r=null,i=null,a=null,o=null,s=null,c=null,l=null;return{setTest:function(n){t||(n?ce(e.STENCIL_TEST):le(e.STENCIL_TEST))},setMask:function(r){n!==r&&!t&&(e.stencilMask(r),n=r)},setFunc:function(t,n,o){(r!==t||i!==n||a!==o)&&(e.stencilFunc(t,n,o),r=t,i=n,a=o)},setOp:function(t,n,r){(o!==t||s!==n||c!==r)&&(e.stencilOp(t,n,r),o=t,s=n,c=r)},setLocked:function(e){t=e},setClear:function(t){l!==t&&(e.clearStencil(t),l=t)},reset:function(){t=!1,n=null,r=null,i=null,a=null,o=null,s=null,c=null,l=null}}}let a=new n,o=new r,s=new i,c={},l=new WeakMap,u={},d={},f={},p=new WeakMap,m=[],h=null,g=!1,_=null,v=null,y=null,b=null,x=null,S=null,C=null,w=new K(0,0,0),T=0,E=!1,D=null,O=null,k=null,A=null,j=null,M=e.getParameter(e.MAX_COMBINED_TEXTURE_IMAGE_UNITS),N=!1,P=0,ee=e.getParameter(e.VERSION);ee.indexOf(`WebGL`)===-1?ee.indexOf(`OpenGL ES`)!==-1&&(P=parseFloat(/^OpenGL ES (\d)/.exec(ee)[1]),N=P>=2):(P=parseFloat(/^WebGL (\d)/.exec(ee)[1]),N=P>=1);let F=null,te={},ne=e.getParameter(e.SCISSOR_BOX),re=e.getParameter(e.VIEWPORT),ie=new Ln().fromArray(ne),ae=new Ln().fromArray(re);function oe(t,n,r,i){let a=new Uint8Array(4),o=e.createTexture();e.bindTexture(t,o),e.texParameteri(t,e.TEXTURE_MIN_FILTER,e.NEAREST),e.texParameteri(t,e.TEXTURE_MAG_FILTER,e.NEAREST);for(let o=0;o<r;o++)t===e.TEXTURE_3D||t===e.TEXTURE_2D_ARRAY?e.texImage3D(n,0,e.RGBA,1,1,i,0,e.RGBA,e.UNSIGNED_BYTE,a):e.texImage2D(n+o,0,e.RGBA,1,1,0,e.RGBA,e.UNSIGNED_BYTE,a);return o}let se={};se[e.TEXTURE_2D]=oe(e.TEXTURE_2D,e.TEXTURE_2D,1),se[e.TEXTURE_CUBE_MAP]=oe(e.TEXTURE_CUBE_MAP,e.TEXTURE_CUBE_MAP_POSITIVE_X,6),se[e.TEXTURE_2D_ARRAY]=oe(e.TEXTURE_2D_ARRAY,e.TEXTURE_2D_ARRAY,1,1),se[e.TEXTURE_3D]=oe(e.TEXTURE_3D,e.TEXTURE_3D,1,1),a.setClear(0,0,0,1),o.setClear(1),s.setClear(0),ce(e.DEPTH_TEST),o.setFunc(3),_e(!1),ve(1),ce(e.CULL_FACE),he(0);function ce(t){u[t]!==!0&&(e.enable(t),u[t]=!0)}function le(t){u[t]!==!1&&(e.disable(t),u[t]=!1)}function ue(t,n){return f[t]!==n&&(e.bindFramebuffer(t,n),f[t]=n,t===e.DRAW_FRAMEBUFFER&&(f[e.FRAMEBUFFER]=n),t===e.FRAMEBUFFER&&(f[e.DRAW_FRAMEBUFFER]=n),!0)}function de(t,n){let r=m,i=!1;if(t){r=p.get(n),r===void 0&&(r=[],p.set(n,r));let a=t.textures;if(r.length!==a.length||r[0]!==e.COLOR_ATTACHMENT0){for(let t=0,n=a.length;t<n;t++)r[t]=e.COLOR_ATTACHMENT0+t;r.length=a.length,i=!0}}else r[0]!==e.BACK&&(r[0]=e.BACK,i=!0);i&&e.drawBuffers(r)}function fe(t){return h!==t&&(e.useProgram(t),h=t,!0)}let pe={100:e.FUNC_ADD,101:e.FUNC_SUBTRACT,102:e.FUNC_REVERSE_SUBTRACT};pe[103]=e.MIN,pe[104]=e.MAX;let me={200:e.ZERO,201:e.ONE,202:e.SRC_COLOR,204:e.SRC_ALPHA,210:e.SRC_ALPHA_SATURATE,208:e.DST_COLOR,206:e.DST_ALPHA,203:e.ONE_MINUS_SRC_COLOR,205:e.ONE_MINUS_SRC_ALPHA,209:e.ONE_MINUS_DST_COLOR,207:e.ONE_MINUS_DST_ALPHA,211:e.CONSTANT_COLOR,212:e.ONE_MINUS_CONSTANT_COLOR,213:e.CONSTANT_ALPHA,214:e.ONE_MINUS_CONSTANT_ALPHA};function he(t,n,r,i,a,o,s,c,l,u){if(t===0)g===!0&&(le(e.BLEND),g=!1);else if(g===!1&&(ce(e.BLEND),g=!0),t!==5){if(t!==_||u!==E){if((v!==100||x!==100)&&(e.blendEquation(e.FUNC_ADD),v=100,x=100),u)switch(t){case 1:e.blendFuncSeparate(e.ONE,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case 2:e.blendFunc(e.ONE,e.ONE);break;case 3:e.blendFuncSeparate(e.ZERO,e.ONE_MINUS_SRC_COLOR,e.ZERO,e.ONE);break;case 4:e.blendFuncSeparate(e.DST_COLOR,e.ONE_MINUS_SRC_ALPHA,e.ZERO,e.ONE);break;default:V(`WebGLState: Invalid blending: `,t)}else switch(t){case 1:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case 2:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE,e.ONE,e.ONE);break;case 3:V(`WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true`);break;case 4:V(`WebGLState: MultiplyBlending requires material.premultipliedAlpha = true`);break;default:V(`WebGLState: Invalid blending: `,t)}y=null,b=null,S=null,C=null,w.set(0,0,0),T=0,_=t,E=u}}else a||=n,o||=r,s||=i,(n!==v||a!==x)&&(e.blendEquationSeparate(pe[n],pe[a]),v=n,x=a),(r!==y||i!==b||o!==S||s!==C)&&(e.blendFuncSeparate(me[r],me[i],me[o],me[s]),y=r,b=i,S=o,C=s),(c.equals(w)===!1||l!==T)&&(e.blendColor(c.r,c.g,c.b,l),w.copy(c),T=l),_=t,E=!1}function ge(t,n){t.side===2?le(e.CULL_FACE):ce(e.CULL_FACE);let r=t.side===1;n&&(r=!r),_e(r),t.blending===1&&t.transparent===!1?he(0):he(t.blending,t.blendEquation,t.blendSrc,t.blendDst,t.blendEquationAlpha,t.blendSrcAlpha,t.blendDstAlpha,t.blendColor,t.blendAlpha,t.premultipliedAlpha),o.setFunc(t.depthFunc),o.setTest(t.depthTest),o.setMask(t.depthWrite),a.setMask(t.colorWrite);let i=t.stencilWrite;s.setTest(i),i&&(s.setMask(t.stencilWriteMask),s.setFunc(t.stencilFunc,t.stencilRef,t.stencilFuncMask),s.setOp(t.stencilFail,t.stencilZFail,t.stencilZPass)),be(t.polygonOffset,t.polygonOffsetFactor,t.polygonOffsetUnits),t.alphaToCoverage===!0?ce(e.SAMPLE_ALPHA_TO_COVERAGE):le(e.SAMPLE_ALPHA_TO_COVERAGE)}function _e(t){D!==t&&(t?e.frontFace(e.CW):e.frontFace(e.CCW),D=t)}function ve(t){t===0?le(e.CULL_FACE):(ce(e.CULL_FACE),t!==O&&(t===1?e.cullFace(e.BACK):t===2?e.cullFace(e.FRONT):e.cullFace(e.FRONT_AND_BACK))),O=t}function ye(t){t!==k&&(N&&e.lineWidth(t),k=t)}function be(t,n,r){t?(ce(e.POLYGON_OFFSET_FILL),(A!==n||j!==r)&&(A=n,j=r,o.getReversed()&&(n=-n,r=-r),e.polygonOffset(n,r))):le(e.POLYGON_OFFSET_FILL)}function xe(t){t?ce(e.SCISSOR_TEST):le(e.SCISSOR_TEST)}function Se(t){t===void 0&&(t=e.TEXTURE0+M-1),F!==t&&(e.activeTexture(t),F=t)}function Ce(t,n,r){r===void 0&&(r=F===null?e.TEXTURE0+M-1:F);let i=te[r];i===void 0&&(i={type:void 0,texture:void 0},te[r]=i),(i.type!==t||i.texture!==n)&&(F!==r&&(e.activeTexture(r),F=r),e.bindTexture(t,n||se[t]),i.type=t,i.texture=n)}function we(){let t=te[F];t!==void 0&&t.type!==void 0&&(e.bindTexture(t.type,null),t.type=void 0,t.texture=void 0)}function Te(){try{e.compressedTexImage2D(...arguments)}catch(e){V(`WebGLState:`,e)}}function Ee(){try{e.compressedTexImage3D(...arguments)}catch(e){V(`WebGLState:`,e)}}function De(){try{e.texSubImage2D(...arguments)}catch(e){V(`WebGLState:`,e)}}function Oe(){try{e.texSubImage3D(...arguments)}catch(e){V(`WebGLState:`,e)}}function ke(){try{e.compressedTexSubImage2D(...arguments)}catch(e){V(`WebGLState:`,e)}}function Ae(){try{e.compressedTexSubImage3D(...arguments)}catch(e){V(`WebGLState:`,e)}}function I(){try{e.texStorage2D(...arguments)}catch(e){V(`WebGLState:`,e)}}function je(){try{e.texStorage3D(...arguments)}catch(e){V(`WebGLState:`,e)}}function Me(){try{e.texImage2D(...arguments)}catch(e){V(`WebGLState:`,e)}}function Ne(){try{e.texImage3D(...arguments)}catch(e){V(`WebGLState:`,e)}}function L(t){return d[t]===void 0?e.getParameter(t):d[t]}function Pe(t,n){d[t]!==n&&(e.pixelStorei(t,n),d[t]=n)}function Fe(t){ie.equals(t)===!1&&(e.scissor(t.x,t.y,t.z,t.w),ie.copy(t))}function Ie(t){ae.equals(t)===!1&&(e.viewport(t.x,t.y,t.z,t.w),ae.copy(t))}function Le(t,n){let r=l.get(n);r===void 0&&(r=new WeakMap,l.set(n,r));let i=r.get(t);i===void 0&&(i=e.getUniformBlockIndex(n,t.name),e.uniformBlockBinding(n,i,i),r.set(t,i))}function R(t,n,r){let i=l.get(n).get(t);c[i]!==r&&(e.bindBufferBase(e.UNIFORM_BUFFER,i,r),c[i]=r)}function z(){e.disable(e.BLEND),e.disable(e.CULL_FACE),e.disable(e.DEPTH_TEST),e.disable(e.POLYGON_OFFSET_FILL),e.disable(e.SCISSOR_TEST),e.disable(e.STENCIL_TEST),e.disable(e.SAMPLE_ALPHA_TO_COVERAGE),e.blendEquation(e.FUNC_ADD),e.blendFunc(e.ONE,e.ZERO),e.blendFuncSeparate(e.ONE,e.ZERO,e.ONE,e.ZERO),e.blendColor(0,0,0,0),e.colorMask(!0,!0,!0,!0),e.clearColor(0,0,0,0),e.depthMask(!0),e.depthFunc(e.LESS),o.setReversed(!1),e.clearDepth(1),e.stencilMask(0xffffffff),e.stencilFunc(e.ALWAYS,0,0xffffffff),e.stencilOp(e.KEEP,e.KEEP,e.KEEP),e.clearStencil(0),e.cullFace(e.BACK),e.frontFace(e.CCW),e.polygonOffset(0,0),e.activeTexture(e.TEXTURE0),e.bindFramebuffer(e.FRAMEBUFFER,null),e.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),e.bindFramebuffer(e.READ_FRAMEBUFFER,null),e.useProgram(null),e.lineWidth(1),e.scissor(0,0,e.canvas.width,e.canvas.height),e.viewport(0,0,e.canvas.width,e.canvas.height),e.pixelStorei(e.PACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,!1),e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),e.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,e.BROWSER_DEFAULT_WEBGL),e.pixelStorei(e.PACK_ROW_LENGTH,0),e.pixelStorei(e.PACK_SKIP_PIXELS,0),e.pixelStorei(e.PACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_ROW_LENGTH,0),e.pixelStorei(e.UNPACK_IMAGE_HEIGHT,0),e.pixelStorei(e.UNPACK_SKIP_PIXELS,0),e.pixelStorei(e.UNPACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_SKIP_IMAGES,0),u={},d={},F=null,te={},f={},c={},p=new WeakMap,m=[],h=null,g=!1,_=null,v=null,y=null,b=null,x=null,S=null,C=null,w=new K(0,0,0),T=0,E=!1,D=null,O=null,k=null,A=null,j=null,ie.set(0,0,e.canvas.width,e.canvas.height),ae.set(0,0,e.canvas.width,e.canvas.height),a.reset(),o.reset(),s.reset()}return{buffers:{color:a,depth:o,stencil:s},enable:ce,disable:le,bindFramebuffer:ue,drawBuffers:de,useProgram:fe,setBlending:he,setMaterial:ge,setFlipSided:_e,setCullFace:ve,setLineWidth:ye,setPolygonOffset:be,setScissorTest:xe,activeTexture:Se,bindTexture:Ce,unbindTexture:we,compressedTexImage2D:Te,compressedTexImage3D:Ee,texImage2D:Me,texImage3D:Ne,pixelStorei:Pe,getParameter:L,updateUBOMapping:Le,uniformBlockBinding:R,texStorage2D:I,texStorage3D:je,texSubImage2D:De,texSubImage3D:Oe,compressedTexSubImage2D:ke,compressedTexSubImage3D:Ae,scissor:Fe,viewport:Ie,reset:z}}function sd(e,t,n,r,i,a,o){let s=t.has(`WEBGL_multisampled_render_to_texture`)?t.get(`WEBGL_multisampled_render_to_texture`):null,c=typeof navigator>`u`?!1:/OculusBrowser/g.test(navigator.userAgent),l=new U,u=new WeakMap,d=new Set,f,p=new WeakMap,m=new Set,h=new FinalizationRegistry(e=>m.delete(e)),g=!1;try{g=typeof OffscreenCanvas<`u`&&new OffscreenCanvas(1,1).getContext(`2d`)!==null}catch{}function _(e,t){return g?new OffscreenCanvas(e,t):It(`canvas`)}function v(e,t,n){let r=1,i=ke(e);if((i.width>n||i.height>n)&&(r=n/Math.max(i.width,i.height)),r<1){if(typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap||typeof VideoFrame<`u`&&e instanceof VideoFrame){let n=Math.floor(r*i.width),a=Math.floor(r*i.height);f===void 0&&(f=_(n,a));let o=t?_(n,a):f;return o.width=n,o.height=a,o.getContext(`2d`).drawImage(e,0,0,n,a),B(`WebGLRenderer: Texture has been resized from (`+i.width+`x`+i.height+`) to (`+n+`x`+a+`).`),o}return`data`in e&&B(`WebGLRenderer: Image in DataTexture is too big (`+i.width+`x`+i.height+`).`),e}return e}function y(e){return e.generateMipmaps}function b(t){e.generateMipmap(t)}function x(t){return t.isWebGLCubeRenderTarget?e.TEXTURE_CUBE_MAP:t.isWebGL3DRenderTarget?e.TEXTURE_3D:t.isWebGLArrayRenderTarget||t.isCompressedArrayTexture?e.TEXTURE_2D_ARRAY:e.TEXTURE_2D}function S(n,r,i,a,o,s=!1){if(n!==null){if(e[n]!==void 0)return e[n];B(`WebGLRenderer: Attempt to use non-existing WebGL internal format '`+n+`'`)}let c;a&&(c=t.get(`EXT_texture_norm16`),c||B(`WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension`));let l=r;if(r===e.RED&&(i===e.FLOAT&&(l=e.R32F),i===e.HALF_FLOAT&&(l=e.R16F),i===e.UNSIGNED_BYTE&&(l=e.R8),i===e.UNSIGNED_SHORT&&c&&(l=c.R16_EXT),i===e.SHORT&&c&&(l=c.R16_SNORM_EXT)),r===e.RED_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.R8UI),i===e.UNSIGNED_SHORT&&(l=e.R16UI),i===e.UNSIGNED_INT&&(l=e.R32UI),i===e.BYTE&&(l=e.R8I),i===e.SHORT&&(l=e.R16I),i===e.INT&&(l=e.R32I)),r===e.RG&&(i===e.FLOAT&&(l=e.RG32F),i===e.HALF_FLOAT&&(l=e.RG16F),i===e.UNSIGNED_BYTE&&(l=e.RG8),i===e.UNSIGNED_SHORT&&c&&(l=c.RG16_EXT),i===e.SHORT&&c&&(l=c.RG16_SNORM_EXT)),r===e.RG_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.RG8UI),i===e.UNSIGNED_SHORT&&(l=e.RG16UI),i===e.UNSIGNED_INT&&(l=e.RG32UI),i===e.BYTE&&(l=e.RG8I),i===e.SHORT&&(l=e.RG16I),i===e.INT&&(l=e.RG32I)),r===e.RGB_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.RGB8UI),i===e.UNSIGNED_SHORT&&(l=e.RGB16UI),i===e.UNSIGNED_INT&&(l=e.RGB32UI),i===e.BYTE&&(l=e.RGB8I),i===e.SHORT&&(l=e.RGB16I),i===e.INT&&(l=e.RGB32I)),r===e.RGBA_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.RGBA8UI),i===e.UNSIGNED_SHORT&&(l=e.RGBA16UI),i===e.UNSIGNED_INT&&(l=e.RGBA32UI),i===e.BYTE&&(l=e.RGBA8I),i===e.SHORT&&(l=e.RGBA16I),i===e.INT&&(l=e.RGBA32I)),r===e.RGB&&(i===e.UNSIGNED_SHORT&&c&&(l=c.RGB16_EXT),i===e.SHORT&&c&&(l=c.RGB16_SNORM_EXT),i===e.UNSIGNED_INT_5_9_9_9_REV&&(l=e.RGB9_E5),i===e.UNSIGNED_INT_10F_11F_11F_REV&&(l=e.R11F_G11F_B10F)),r===e.RGBA){let t=s?Ot:En.getTransfer(o);i===e.FLOAT&&(l=e.RGBA32F),i===e.HALF_FLOAT&&(l=e.RGBA16F),i===e.UNSIGNED_BYTE&&(l=t===`srgb`?e.SRGB8_ALPHA8:e.RGBA8),i===e.UNSIGNED_SHORT&&c&&(l=c.RGBA16_EXT),i===e.SHORT&&c&&(l=c.RGBA16_SNORM_EXT),i===e.UNSIGNED_SHORT_4_4_4_4&&(l=e.RGBA4),i===e.UNSIGNED_SHORT_5_5_5_1&&(l=e.RGB5_A1)}return(l===e.R16F||l===e.R32F||l===e.RG16F||l===e.RG32F||l===e.RGBA16F||l===e.RGBA32F)&&t.get(`EXT_color_buffer_float`),l}function C(t,n){let r;return t?n===null||n===1014||n===1020?r=e.DEPTH24_STENCIL8:n===1015?r=e.DEPTH32F_STENCIL8:n===1012&&(r=e.DEPTH24_STENCIL8,B(`DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.`)):n===null||n===1014||n===1020?r=e.DEPTH_COMPONENT24:n===1015?r=e.DEPTH_COMPONENT32F:n===1012&&(r=e.DEPTH_COMPONENT16),r}function w(e,t){return y(e)===!0||e.isFramebufferTexture&&e.minFilter!==1003&&e.minFilter!==1006?Math.log2(Math.max(t.width,t.height))+1:e.mipmaps.length>0?e.mipmaps.length:e.isCompressedTexture&&Array.isArray(e.image)?t.mipmaps.length:1}function T(e){let t=new WeakRef(e);r.get(e).__ref=t,m.add(t),h.register(e,t,t)}function E(e){let t=r.get(e).__ref;t!==void 0&&(m.delete(t),h.unregister(t))}function D(e){k(e.target)}function O(e){A(e.target)}function k(e){e.removeEventListener(`dispose`,D),E(e),j(e),e.isVideoTexture&&u.delete(e),e.isHTMLTexture&&d.delete(e)}function A(e){e.removeEventListener(`dispose`,O),E(e),N(e)}function j(e){let t=r.get(e);if(t.__webglInit===void 0)return;let n=e.source,i=p.get(n);if(i){let r=i[t.__cacheKey];r.usedTimes--,r.usedTimes===0&&M(e),Object.keys(i).length===0&&p.delete(n)}r.remove(e)}function M(t){let n=r.get(t);e.deleteTexture(n.__webglTexture);let i=t.source,a=p.get(i);delete a[n.__cacheKey],o.memory.textures--}function N(t){let n=r.get(t);n.__depthDisposeCallback&&n.__depthDisposeCallback();let i=t.depthTexture;if(i&&i.renderTarget===t&&k(i),t.isWebGLCubeRenderTarget)for(let t=0;t<6;t++){if(Array.isArray(n.__webglFramebuffer[t]))for(let r=0;r<n.__webglFramebuffer[t].length;r++)e.deleteFramebuffer(n.__webglFramebuffer[t][r]);else e.deleteFramebuffer(n.__webglFramebuffer[t]);n.__webglDepthbuffer&&e.deleteRenderbuffer(n.__webglDepthbuffer[t])}else{if(Array.isArray(n.__webglFramebuffer))for(let t=0;t<n.__webglFramebuffer.length;t++)e.deleteFramebuffer(n.__webglFramebuffer[t]);else e.deleteFramebuffer(n.__webglFramebuffer);if(n.__webglDepthbuffer&&e.deleteRenderbuffer(n.__webglDepthbuffer),n.__webglMultisampledFramebuffer&&e.deleteFramebuffer(n.__webglMultisampledFramebuffer),n.__webglColorRenderbuffer)for(let t=0;t<n.__webglColorRenderbuffer.length;t++)n.__webglColorRenderbuffer[t]&&e.deleteRenderbuffer(n.__webglColorRenderbuffer[t]);n.__webglDepthRenderbuffer&&e.deleteRenderbuffer(n.__webglDepthRenderbuffer)}let a=t.textures;for(let t=0,n=a.length;t<n;t++){let n=r.get(a[t]);n.__webglTexture&&(e.deleteTexture(n.__webglTexture),o.memory.textures--),r.remove(a[t])}r.remove(t)}let P=0;function ee(e){let t=[];return t.push(e.wrapS),t.push(e.wrapT),t.push(e.wrapR||0),t.push(e.magFilter),t.push(e.minFilter),t.push(e.anisotropy),t.push(e.internalFormat),t.push(e.format),t.push(e.type),t.push(e.generateMipmaps),t.push(e.mipmapsAutoUpdate),t.push(e.premultiplyAlpha),t.push(e.flipY),t.push(e.unpackAlignment),t.push(e.colorSpace),t.join()}function F(t,i){let a=r.get(t);if(t.isVideoTexture&&De(t),t.isRenderTargetTexture===!1&&t.isExternalTexture!==!0&&t.version>0&&a.__version!==t.version){let e=t.image;if(e===null)B(`WebGLRenderer: Texture marked for update but no image data found.`);else if(e.complete===!1)B(`WebGLRenderer: Texture marked for update but image is incomplete`);else{ve(a,t,i);return}}else t.isExternalTexture&&(a.__webglTexture=t.sourceTexture?t.sourceTexture:null);n.bindTexture(e.TEXTURE_2D,a.__webglTexture,e.TEXTURE0+i)}function te(t,i){let a=r.get(t);t.version>0&&a.__version!==t.version?ye(a,t,i):n.bindTexture(e.TEXTURE_CUBE_MAP,a.__webglTexture,e.TEXTURE0+i)}let ne={[ce]:e.REPEAT,[le]:e.CLAMP_TO_EDGE,[ue]:e.MIRRORED_REPEAT},re={[de]:e.NEAREST,[fe]:e.NEAREST_MIPMAP_NEAREST,[pe]:e.NEAREST_MIPMAP_LINEAR,[me]:e.LINEAR,[he]:e.LINEAR_MIPMAP_NEAREST,[ge]:e.LINEAR_MIPMAP_LINEAR},ie={512:e.NEVER,519:e.ALWAYS,513:e.LESS,515:e.LEQUAL,514:e.EQUAL,518:e.GEQUAL,516:e.GREATER,517:e.NOTEQUAL};function ae(n,a){if(a.type===1015&&t.has(`OES_texture_float_linear`)===!1&&(a.magFilter===1006||a.magFilter===1007||a.magFilter===1005||a.magFilter===1008||a.minFilter===1006||a.minFilter===1007||a.minFilter===1005||a.minFilter===1008)&&B(`WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device.`),e.texParameteri(n,e.TEXTURE_WRAP_S,ne[a.wrapS]),e.texParameteri(n,e.TEXTURE_WRAP_T,ne[a.wrapT]),(n===e.TEXTURE_3D||n===e.TEXTURE_2D_ARRAY)&&e.texParameteri(n,e.TEXTURE_WRAP_R,ne[a.wrapR]),e.texParameteri(n,e.TEXTURE_MAG_FILTER,re[a.magFilter]),e.texParameteri(n,e.TEXTURE_MIN_FILTER,re[a.minFilter]),a.compareFunction&&(e.texParameteri(n,e.TEXTURE_COMPARE_MODE,e.COMPARE_REF_TO_TEXTURE),e.texParameteri(n,e.TEXTURE_COMPARE_FUNC,ie[a.compareFunction])),t.has(`EXT_texture_filter_anisotropic`)===!0){if(a.magFilter===1003||a.minFilter!==1005&&a.minFilter!==1008||a.type===1015&&t.has(`OES_texture_float_linear`)===!1)return;if(a.anisotropy>1||r.get(a).__currentAnisotropy){let o=t.get(`EXT_texture_filter_anisotropic`);e.texParameterf(n,o.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(a.anisotropy,i.getMaxAnisotropy())),r.get(a).__currentAnisotropy=a.anisotropy}}}function oe(t,n){let r=!1;t.__webglInit===void 0&&(t.__webglInit=!0,n.addEventListener(`dispose`,D),T(n));let i=n.source,a=p.get(i);a===void 0&&(a={},p.set(i,a));let s=ee(n);if(s!==t.__cacheKey){a[s]===void 0&&(a[s]={texture:e.createTexture(),usedTimes:0},o.memory.textures++,r=!0),a[s].usedTimes++;let i=a[t.__cacheKey];i!==void 0&&(a[t.__cacheKey].usedTimes--,i.usedTimes===0&&M(n)),t.__cacheKey=s,t.__webglTexture=a[s].texture}return r}function se(e,t,n){return Math.floor(Math.floor(e/n)/t)}function _e(t,r,i,a){let o=t.updateRanges;if(o.length===0)n.texSubImage2D(e.TEXTURE_2D,0,0,0,r.width,r.height,i,a,r.data);else{o.sort((e,t)=>e.start-t.start);let s=0;for(let e=1;e<o.length;e++){let t=o[s],n=o[e],i=t.start+t.count,a=se(n.start,r.width,4),c=se(t.start,r.width,4);n.start<=i+1&&a===c&&se(n.start+n.count-1,r.width,4)===a?t.count=Math.max(t.count,n.start+n.count-t.start):(++s,o[s]=n)}o.length=s+1;let c=n.getParameter(e.UNPACK_ROW_LENGTH),l=n.getParameter(e.UNPACK_SKIP_PIXELS),u=n.getParameter(e.UNPACK_SKIP_ROWS);n.pixelStorei(e.UNPACK_ROW_LENGTH,r.width);for(let t=0,s=o.length;t<s;t++){let s=o[t],c=Math.floor(s.start/4),l=Math.ceil(s.count/4),u=c%r.width,d=Math.floor(c/r.width),f=l;n.pixelStorei(e.UNPACK_SKIP_PIXELS,u),n.pixelStorei(e.UNPACK_SKIP_ROWS,d),n.texSubImage2D(e.TEXTURE_2D,0,u,d,f,1,i,a,r.data)}t.clearUpdateRanges(),n.pixelStorei(e.UNPACK_ROW_LENGTH,c),n.pixelStorei(e.UNPACK_SKIP_PIXELS,l),n.pixelStorei(e.UNPACK_SKIP_ROWS,u)}}function ve(t,o,s){let c=e.TEXTURE_2D;(o.isDataArrayTexture||o.isCompressedArrayTexture)&&(c=e.TEXTURE_2D_ARRAY),o.isData3DTexture&&(c=e.TEXTURE_3D);let l=oe(t,o),u=o.source;n.bindTexture(c,t.__webglTexture,e.TEXTURE0+s);let f=r.get(u);if(u.version!==f.__version||l===!0){if(n.activeTexture(e.TEXTURE0+s),!(typeof ImageBitmap<`u`&&o.image instanceof ImageBitmap)){let t=En.getPrimaries(En.workingColorSpace),r=o.colorSpace===``?null:En.getPrimaries(o.colorSpace),i=o.colorSpace===``||t===r?e.NONE:e.BROWSER_DEFAULT_WEBGL;n.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,o.flipY),n.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,o.premultiplyAlpha),n.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,i)}n.pixelStorei(e.UNPACK_ALIGNMENT,o.unpackAlignment);let t=v(o.image,!1,i.maxTextureSize);t=Oe(o,t);let r=a.convert(o.format,o.colorSpace),p=a.convert(o.type),m=S(o.internalFormat,r,p,o.normalized,o.colorSpace,o.isVideoTexture);ae(c,o);let h,g=o.mipmaps,_=o.isVideoTexture!==!0,x=f.__version===void 0||l===!0,T=u.dataReady,E=w(o,t);if(o.isDepthTexture)m=C(o.format===Ne,o.type),x&&(_?n.texStorage2D(e.TEXTURE_2D,1,m,t.width,t.height):n.texImage2D(e.TEXTURE_2D,0,m,t.width,t.height,0,r,p,null));else if(o.isDataTexture){if(g.length>0){_&&x&&n.texStorage2D(e.TEXTURE_2D,E,m,g[0].width,g[0].height);for(let t=0,i=g.length;t<i;t++)h=g[t],_?T&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,h.width,h.height,r,p,h.data):n.texImage2D(e.TEXTURE_2D,t,m,h.width,h.height,0,r,p,h.data);o.generateMipmaps=!1}else _?(x&&n.texStorage2D(e.TEXTURE_2D,E,m,t.width,t.height),T&&_e(o,t,r,p)):n.texImage2D(e.TEXTURE_2D,0,m,t.width,t.height,0,r,p,t.data)}else if(o.isCompressedTexture){if(o.isCompressedArrayTexture){_&&x&&n.texStorage3D(e.TEXTURE_2D_ARRAY,E,m,g[0].width,g[0].height,t.depth);for(let i=0,a=g.length;i<a;i++)if(h=g[i],o.format!==1023){if(r!==null){if(_){if(T){if(o.layerUpdates.size>0){let t=lc(h.width,h.height,o.format,o.type);for(let a of o.layerUpdates){let o=h.data.subarray(a*t/h.data.BYTES_PER_ELEMENT,(a+1)*t/h.data.BYTES_PER_ELEMENT);n.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,i,0,0,a,h.width,h.height,1,r,o)}}else n.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,i,0,0,0,h.width,h.height,t.depth,r,h.data)}}else n.compressedTexImage3D(e.TEXTURE_2D_ARRAY,i,m,h.width,h.height,t.depth,0,h.data,0,0)}else B(`WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()`)}else _?T&&n.texSubImage3D(e.TEXTURE_2D_ARRAY,i,0,0,0,h.width,h.height,t.depth,r,p,h.data):n.texImage3D(e.TEXTURE_2D_ARRAY,i,m,h.width,h.height,t.depth,0,r,p,h.data);o.layerUpdates.size>0&&o.clearLayerUpdates()}else{_&&x&&n.texStorage2D(e.TEXTURE_2D,E,m,g[0].width,g[0].height);for(let t=0,i=g.length;t<i;t++)h=g[t],o.format===1023?_?T&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,h.width,h.height,r,p,h.data):n.texImage2D(e.TEXTURE_2D,t,m,h.width,h.height,0,r,p,h.data):r===null?B(`WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()`):_?T&&n.compressedTexSubImage2D(e.TEXTURE_2D,t,0,0,h.width,h.height,r,h.data):n.compressedTexImage2D(e.TEXTURE_2D,t,m,h.width,h.height,0,h.data)}}else if(o.isDataArrayTexture){if(_){if(x&&n.texStorage3D(e.TEXTURE_2D_ARRAY,E,m,t.width,t.height,t.depth),T){if(o.layerUpdates.size>0){let i=lc(t.width,t.height,o.format,o.type);for(let a of o.layerUpdates){let o=t.data.subarray(a*i/t.data.BYTES_PER_ELEMENT,(a+1)*i/t.data.BYTES_PER_ELEMENT);n.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,a,t.width,t.height,1,r,p,o)}o.clearLayerUpdates()}else n.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,0,t.width,t.height,t.depth,r,p,t.data)}}else n.texImage3D(e.TEXTURE_2D_ARRAY,0,m,t.width,t.height,t.depth,0,r,p,t.data)}else if(o.isData3DTexture)_?(x&&n.texStorage3D(e.TEXTURE_3D,E,m,t.width,t.height,t.depth),T&&n.texSubImage3D(e.TEXTURE_3D,0,0,0,0,t.width,t.height,t.depth,r,p,t.data)):n.texImage3D(e.TEXTURE_3D,0,m,t.width,t.height,t.depth,0,r,p,t.data);else if(o.isFramebufferTexture){if(x){if(_)n.texStorage2D(e.TEXTURE_2D,E,m,t.width,t.height);else{let i=t.width,a=t.height;for(let t=0;t<E;t++)n.texImage2D(e.TEXTURE_2D,t,m,i,a,0,r,p,null),i>>=1,a>>=1}}}else if(o.isHTMLTexture){if(`texElementImage2D`in e){let n=e.canvas;if(n.hasAttribute(`layoutsubtree`)||n.setAttribute(`layoutsubtree`,`true`),t.parentNode!==n){n.appendChild(t),d.add(o),n.onpaint=e=>{let t=e.changedElements;for(let e of d)t.includes(e.image)&&(e.needsUpdate=!0)},n.requestPaint();return}if(e.texElementImage2D.length===3)e.texElementImage2D(e.TEXTURE_2D,e.RGBA8,t);else{let n=e.RGBA,r=e.RGBA,i=e.UNSIGNED_BYTE;e.texElementImage2D(e.TEXTURE_2D,0,n,r,i,t)}e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE)}}else if(g.length>0){if(_&&x){let t=ke(g[0]);n.texStorage2D(e.TEXTURE_2D,E,m,t.width,t.height)}for(let t=0,i=g.length;t<i;t++)h=g[t],_?T&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,r,p,h):n.texImage2D(e.TEXTURE_2D,t,m,r,p,h);o.generateMipmaps=!1}else if(_){if(x){let r=ke(t);n.texStorage2D(e.TEXTURE_2D,E,m,r.width,r.height)}T&&n.texSubImage2D(e.TEXTURE_2D,0,0,0,r,p,t)}else n.texImage2D(e.TEXTURE_2D,0,m,r,p,t);y(o)&&o.mipmapsAutoUpdate===!0&&b(c),f.__version=u.version,o.onUpdate&&o.onUpdate(o)}t.__version=o.version}function ye(t,o,s){if(o.image.length!==6)return;let c=oe(t,o),l=o.source;n.bindTexture(e.TEXTURE_CUBE_MAP,t.__webglTexture,e.TEXTURE0+s);let u=r.get(l);if(l.version!==u.__version||c===!0){n.activeTexture(e.TEXTURE0+s);let t=En.getPrimaries(En.workingColorSpace),r=o.colorSpace===``?null:En.getPrimaries(o.colorSpace),d=o.colorSpace===``||t===r?e.NONE:e.BROWSER_DEFAULT_WEBGL;n.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,o.flipY),n.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,o.premultiplyAlpha),n.pixelStorei(e.UNPACK_ALIGNMENT,o.unpackAlignment),n.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,d);let f=o.isCompressedTexture||o.image[0].isCompressedTexture,p=o.image[0]&&o.image[0].isDataTexture,m=[];for(let e=0;e<6;e++)!f&&!p?m[e]=v(o.image[e],!0,i.maxCubemapSize):m[e]=p?o.image[e].image:o.image[e],m[e]=Oe(o,m[e]);let h=m[0],g=a.convert(o.format,o.colorSpace),_=a.convert(o.type),x=S(o.internalFormat,g,_,o.normalized,o.colorSpace),T=o.isVideoTexture!==!0,E=u.__version===void 0||c===!0,D=l.dataReady,O=w(o,h);ae(e.TEXTURE_CUBE_MAP,o);let k;if(o.isDepthTexture){if(x=C(o.format===Ne,o.type),E){if(T)n.texStorage2D(e.TEXTURE_CUBE_MAP,1,x,h.width,h.height);else for(let t=0;t<6;t++)n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,x,h.width,h.height,0,g,_,null)}}else if(f){T&&E&&n.texStorage2D(e.TEXTURE_CUBE_MAP,O,x,h.width,h.height);for(let t=0;t<6;t++){k=m[t].mipmaps;for(let r=0;r<k.length;r++){let i=k[r];o.format===1023?T?D&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,0,0,i.width,i.height,g,_,i.data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,x,i.width,i.height,0,g,_,i.data):g===null?B(`WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()`):T?D&&n.compressedTexSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,0,0,i.width,i.height,g,i.data):n.compressedTexImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,x,i.width,i.height,0,i.data)}}}else{if(k=o.mipmaps,T&&E){k.length>0&&O++;let t=ke(m[0]);n.texStorage2D(e.TEXTURE_CUBE_MAP,O,x,t.width,t.height)}for(let t=0;t<6;t++)if(p){T?D&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,0,0,m[t].width,m[t].height,g,_,m[t].data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,x,m[t].width,m[t].height,0,g,_,m[t].data);for(let r=0;r<k.length;r++){let i=k[r].image[t].image;T?D&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,0,0,i.width,i.height,g,_,i.data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,x,i.width,i.height,0,g,_,i.data)}}else{T?D&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,0,0,g,_,m[t]):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,x,g,_,m[t]);for(let r=0;r<k.length;r++){let i=k[r];T?D&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,0,0,g,_,i.image[t]):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,x,g,_,i.image[t])}}}y(o)&&o.mipmapsAutoUpdate===!0&&b(e.TEXTURE_CUBE_MAP),u.__version=l.version,o.onUpdate&&o.onUpdate(o)}t.__version=o.version}function be(t,i,o,c,l,u){let d=a.convert(o.format,o.colorSpace),f=a.convert(o.type),p=S(o.internalFormat,d,f,o.normalized,o.colorSpace),m=r.get(i),h=r.get(o);if(h.__renderTarget=i,!m.__hasExternalTextures){let t=Math.max(1,i.width>>u),r=Math.max(1,i.height>>u);l===e.TEXTURE_3D||l===e.TEXTURE_2D_ARRAY?n.texImage3D(l,u,p,t,r,i.depth,0,d,f,null):n.texImage2D(l,u,p,t,r,0,d,f,null)}n.bindFramebuffer(e.FRAMEBUFFER,t),Ee(i)?s.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,c,l,h.__webglTexture,0,Te(i)):(l===e.TEXTURE_2D||l>=e.TEXTURE_CUBE_MAP_POSITIVE_X&&l<=e.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&e.framebufferTexture2D(e.FRAMEBUFFER,c,l,h.__webglTexture,u),n.bindFramebuffer(e.FRAMEBUFFER,null)}function xe(t,n,r){if(e.bindRenderbuffer(e.RENDERBUFFER,t),n.depthBuffer){let i=n.depthTexture,a=i&&i.isDepthTexture?i.type:null,o=C(n.stencilBuffer,a),c=n.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;Ee(n)?s.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,Te(n),o,n.width,n.height):r?e.renderbufferStorageMultisample(e.RENDERBUFFER,Te(n),o,n.width,n.height):e.renderbufferStorage(e.RENDERBUFFER,o,n.width,n.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,c,e.RENDERBUFFER,t)}else{let t=n.textures;for(let i=0;i<t.length;i++){let o=t[i],c=a.convert(o.format,o.colorSpace),l=a.convert(o.type),u=S(o.internalFormat,c,l,o.normalized,o.colorSpace);Ee(n)?s.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,Te(n),u,n.width,n.height):r?e.renderbufferStorageMultisample(e.RENDERBUFFER,Te(n),u,n.width,n.height):e.renderbufferStorage(e.RENDERBUFFER,u,n.width,n.height)}}e.bindRenderbuffer(e.RENDERBUFFER,null)}function Se(t,i,a){let o=i.isWebGLCubeRenderTarget===!0;if(n.bindFramebuffer(e.FRAMEBUFFER,t),!(i.depthTexture&&i.depthTexture.isDepthTexture))throw Error(`THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.`);let c=r.get(i.depthTexture);c.__renderTarget=i;let l=o?i.depthTexture.image[0]:i.depthTexture.image;c.__webglTexture&&l.width===i.width&&l.height===i.height||(l.width=i.width,l.height=i.height,i.depthTexture.needsUpdate=!0),o?te(i.depthTexture,0):F(i.depthTexture,0);let u=c.__webglTexture,d=Te(i),f=o?e.TEXTURE_CUBE_MAP_POSITIVE_X+a:e.TEXTURE_2D,p=i.depthTexture.format===1027?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;if(i.depthTexture.format===1026)Ee(i)?s.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,p,f,u,0,d):e.framebufferTexture2D(e.FRAMEBUFFER,p,f,u,0);else if(i.depthTexture.format===1027)Ee(i)?s.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,p,f,u,0,d):e.framebufferTexture2D(e.FRAMEBUFFER,p,f,u,0);else throw Error(`THREE.WebGLTextures: Unknown depthTexture format.`)}function Ce(t){let i=r.get(t),a=t.isWebGLCubeRenderTarget===!0;if(i.__boundDepthTexture!==t.depthTexture){let e=t.depthTexture;if(i.__depthDisposeCallback&&i.__depthDisposeCallback(),e){let t=()=>{delete i.__boundDepthTexture,delete i.__depthDisposeCallback,e.removeEventListener(`dispose`,t)};e.addEventListener(`dispose`,t),i.__depthDisposeCallback=t}i.__boundDepthTexture=e}if(t.depthTexture&&!i.__autoAllocateDepthBuffer){if(a)for(let e=0;e<6;e++)Se(i.__webglFramebuffer[e],t,e);else t.texture.mipmaps.length>0?Se(i.__webglFramebuffer[0],t,0):Se(i.__webglFramebuffer,t,0)}else if(a){i.__webglDepthbuffer=[];for(let r=0;r<6;r++)if(n.bindFramebuffer(e.FRAMEBUFFER,i.__webglFramebuffer[r]),i.__webglDepthbuffer[r]===void 0)i.__webglDepthbuffer[r]=e.createRenderbuffer(),xe(i.__webglDepthbuffer[r],t,!1);else{let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,a=i.__webglDepthbuffer[r];e.bindRenderbuffer(e.RENDERBUFFER,a),e.framebufferRenderbuffer(e.FRAMEBUFFER,n,e.RENDERBUFFER,a)}}else if(t.texture.mipmaps.length>0?n.bindFramebuffer(e.FRAMEBUFFER,i.__webglFramebuffer[0]):n.bindFramebuffer(e.FRAMEBUFFER,i.__webglFramebuffer),i.__webglDepthbuffer===void 0)i.__webglDepthbuffer=e.createRenderbuffer(),xe(i.__webglDepthbuffer,t,!1);else{let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,r=i.__webglDepthbuffer;e.bindRenderbuffer(e.RENDERBUFFER,r),e.framebufferRenderbuffer(e.FRAMEBUFFER,n,e.RENDERBUFFER,r)}n.bindFramebuffer(e.FRAMEBUFFER,null)}let we=[];function Te(e){return Math.min(i.maxSamples,e.samples)}function Ee(e){let n=r.get(e);return e.samples>0&&t.has(`WEBGL_multisampled_render_to_texture`)===!0&&n.__useRenderToTexture!==!1}function De(e){let t=o.render.frame;u.get(e)!==t&&(u.set(e,t),e.update())}function Oe(e,t){let n=e.colorSpace,r=e.format,i=e.type;return e.isCompressedTexture===!0||e.isVideoTexture===!0||n!==`srgb-linear`&&n!==``&&(En.getTransfer(n)===`srgb`?(r!==1023||i!==1009)&&B(`WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType.`):V(`WebGLTextures: Unsupported texture color space:`,n)),t}function ke(e){return typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement?(l.width=e.naturalWidth||e.width,l.height=e.naturalHeight||e.height):typeof VideoFrame<`u`&&e instanceof VideoFrame?(l.width=e.displayWidth,l.height=e.displayHeight):(l.width=e.width,l.height=e.height),l}this.allocateTextureUnit=function(){let e=P;return e>=i.maxTextures&&B(`WebGLTextures: Trying to use `+(e+1)+` texture units while this GPU supports only `+i.maxTextures),P+=1,e},this.resetTextureUnits=function(){P=0},this.getTextureUnits=function(){return P},this.setTextureUnits=function(e){P=e},this.setTexture2D=F,this.setTexture2DArray=function(t,i){let a=r.get(t);t.isRenderTargetTexture===!1&&t.version>0&&a.__version!==t.version?ve(a,t,i):(t.isExternalTexture&&(a.__webglTexture=t.sourceTexture?t.sourceTexture:null),n.bindTexture(e.TEXTURE_2D_ARRAY,a.__webglTexture,e.TEXTURE0+i))},this.setTexture3D=function(t,i){let a=r.get(t);t.isRenderTargetTexture===!1&&t.version>0&&a.__version!==t.version?ve(a,t,i):n.bindTexture(e.TEXTURE_3D,a.__webglTexture,e.TEXTURE0+i)},this.setTextureCube=te,this.rebindTextures=function(t,n,i){let a=r.get(t);n!==void 0&&be(a.__webglFramebuffer,t,t.texture,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,0),i!==void 0&&Ce(t)},this.setupRenderTarget=function(t){let i=t.texture,s=r.get(t),c=r.get(i);t.addEventListener(`dispose`,O),T(t);let l=t.textures,u=t.isWebGLCubeRenderTarget===!0,d=l.length>1;if(d||(c.__webglTexture===void 0&&(c.__webglTexture=e.createTexture()),c.__version=i.version,o.memory.textures++),u){s.__webglFramebuffer=[];for(let t=0;t<6;t++)if(i.mipmaps.length>0){s.__webglFramebuffer[t]=[];for(let n=0;n<i.mipmaps.length;n++)s.__webglFramebuffer[t][n]=e.createFramebuffer()}else s.__webglFramebuffer[t]=e.createFramebuffer()}else{if(i.mipmaps.length>0){s.__webglFramebuffer=[];for(let t=0;t<i.mipmaps.length;t++)s.__webglFramebuffer[t]=e.createFramebuffer()}else s.__webglFramebuffer=e.createFramebuffer();if(d)for(let t=0,n=l.length;t<n;t++){let n=r.get(l[t]);n.__webglTexture===void 0&&(n.__webglTexture=e.createTexture(),o.memory.textures++)}if(t.samples>0&&Ee(t)===!1){s.__webglMultisampledFramebuffer=e.createFramebuffer(),s.__webglColorRenderbuffer=[],n.bindFramebuffer(e.FRAMEBUFFER,s.__webglMultisampledFramebuffer);for(let n=0;n<l.length;n++){let r=l[n];s.__webglColorRenderbuffer[n]=e.createRenderbuffer(),e.bindRenderbuffer(e.RENDERBUFFER,s.__webglColorRenderbuffer[n]);let i=a.convert(r.format,r.colorSpace),o=a.convert(r.type),c=S(r.internalFormat,i,o,r.normalized,r.colorSpace,t.isXRRenderTarget===!0),u=Te(t);e.renderbufferStorageMultisample(e.RENDERBUFFER,u,c,t.width,t.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+n,e.RENDERBUFFER,s.__webglColorRenderbuffer[n])}e.bindRenderbuffer(e.RENDERBUFFER,null),t.depthBuffer&&(s.__webglDepthRenderbuffer=e.createRenderbuffer(),xe(s.__webglDepthRenderbuffer,t,!0)),n.bindFramebuffer(e.FRAMEBUFFER,null)}}if(u){n.bindTexture(e.TEXTURE_CUBE_MAP,c.__webglTexture),ae(e.TEXTURE_CUBE_MAP,i);for(let n=0;n<6;n++)if(i.mipmaps.length>0)for(let r=0;r<i.mipmaps.length;r++)be(s.__webglFramebuffer[n][r],t,i,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+n,r);else be(s.__webglFramebuffer[n],t,i,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+n,0);y(i)?b(e.TEXTURE_CUBE_MAP):i.mipmaps.length>0&&e.texParameteri(e.TEXTURE_CUBE_MAP,e.TEXTURE_MAX_LEVEL,i.mipmaps.length-1),n.unbindTexture()}else if(d){for(let i=0,a=l.length;i<a;i++){let a=l[i],o=r.get(a),c=e.TEXTURE_2D;(t.isWebGL3DRenderTarget||t.isWebGLArrayRenderTarget)&&(c=t.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),n.bindTexture(c,o.__webglTexture),ae(c,a),be(s.__webglFramebuffer,t,a,e.COLOR_ATTACHMENT0+i,c,0),y(a)&&b(c)}n.unbindTexture()}else{let r=e.TEXTURE_2D;if((t.isWebGL3DRenderTarget||t.isWebGLArrayRenderTarget)&&(r=t.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),n.bindTexture(r,c.__webglTexture),ae(r,i),i.mipmaps.length>0)for(let n=0;n<i.mipmaps.length;n++)be(s.__webglFramebuffer[n],t,i,e.COLOR_ATTACHMENT0,r,n);else be(s.__webglFramebuffer,t,i,e.COLOR_ATTACHMENT0,r,0);y(i)?b(r):i.mipmaps.length>0&&e.texParameteri(r,e.TEXTURE_MAX_LEVEL,i.mipmaps.length-1),n.unbindTexture()}t.depthBuffer&&Ce(t)},this.updateRenderTargetMipmap=function(e){let t=e.textures;for(let i=0,a=t.length;i<a;i++){let a=t[i];if(y(a)&&a.mipmapsAutoUpdate===!0){let t=x(e),i=r.get(a).__webglTexture;n.bindTexture(t,i),b(t),n.unbindTexture()}}},this.updateMultisampleRenderTarget=function(t){if(t.samples>0){if(Ee(t)===!1){let i=t.textures,a=t.width,o=t.height,s=e.COLOR_BUFFER_BIT,l=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,u=r.get(t),d=i.length>1;if(d)for(let t=0;t<i.length;t++)n.bindFramebuffer(e.FRAMEBUFFER,u.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.RENDERBUFFER,null),n.bindFramebuffer(e.FRAMEBUFFER,u.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.TEXTURE_2D,null,0);n.bindFramebuffer(e.READ_FRAMEBUFFER,u.__webglMultisampledFramebuffer),t.texture.mipmaps.length>0?n.bindFramebuffer(e.DRAW_FRAMEBUFFER,u.__webglFramebuffer[0]):n.bindFramebuffer(e.DRAW_FRAMEBUFFER,u.__webglFramebuffer);for(let n=0;n<i.length;n++){if(t.resolveDepthBuffer&&(t.depthBuffer&&(s|=e.DEPTH_BUFFER_BIT),t.stencilBuffer&&t.resolveStencilBuffer&&(s|=e.STENCIL_BUFFER_BIT)),d){e.framebufferRenderbuffer(e.READ_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.RENDERBUFFER,u.__webglColorRenderbuffer[n]);let t=r.get(i[n]).__webglTexture;e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,t,0)}e.blitFramebuffer(0,0,a,o,0,0,a,o,s,e.NEAREST),c===!0&&(we.length=0,we.push(e.COLOR_ATTACHMENT0+n),t.depthBuffer&&t.storeMultisampledDepthBuffer===!1&&we.push(l),e.invalidateFramebuffer(e.READ_FRAMEBUFFER,we))}if(n.bindFramebuffer(e.READ_FRAMEBUFFER,null),n.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),d)for(let t=0;t<i.length;t++){n.bindFramebuffer(e.FRAMEBUFFER,u.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.RENDERBUFFER,u.__webglColorRenderbuffer[t]);let a=r.get(i[t]).__webglTexture;n.bindFramebuffer(e.FRAMEBUFFER,u.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.TEXTURE_2D,a,0)}n.bindFramebuffer(e.DRAW_FRAMEBUFFER,u.__webglMultisampledFramebuffer)}else if(t.depthBuffer&&t.storeMultisampledDepthBuffer===!1&&c){let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;e.invalidateFramebuffer(e.DRAW_FRAMEBUFFER,[n])}}},this.setupDepthRenderbuffer=Ce,this.setupFrameBufferTexture=be,this.useMultisampledRTT=Ee,this.dispose=function(){for(let e of m){let t=e.deref();t!==void 0&&(t.isRenderTarget===!0?A(t):k(t))}m.clear(),d.clear()}}function cd(e,t){function n(n,r=``){let i,a=En.getTransfer(r);if(n===1009)return e.UNSIGNED_BYTE;if(n===1017)return e.UNSIGNED_SHORT_4_4_4_4;if(n===1018)return e.UNSIGNED_SHORT_5_5_5_1;if(n===35902)return e.UNSIGNED_INT_5_9_9_9_REV;if(n===35899)return e.UNSIGNED_INT_10F_11F_11F_REV;if(n===1010)return e.BYTE;if(n===1011)return e.SHORT;if(n===1012)return e.UNSIGNED_SHORT;if(n===1013)return e.INT;if(n===1014)return e.UNSIGNED_INT;if(n===1015)return e.FLOAT;if(n===1016)return e.HALF_FLOAT;if(n===1021)return e.ALPHA;if(n===1022)return e.RGB;if(n===1023)return e.RGBA;if(n===1026)return e.DEPTH_COMPONENT;if(n===1027)return e.DEPTH_STENCIL;if(n===1028)return e.RED;if(n===1029)return e.RED_INTEGER;if(n===1030)return e.RG;if(n===1031)return e.RG_INTEGER;if(n===1033)return e.RGBA_INTEGER;if(n===33776||n===33777||n===33778||n===33779){if(a===`srgb`){if(i=t.get(`WEBGL_compressed_texture_s3tc_srgb`),i!==null){if(n===33776)return i.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===33777)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===33778)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===33779)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null}else if(i=t.get(`WEBGL_compressed_texture_s3tc`),i!==null){if(n===33776)return i.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===33777)return i.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===33778)return i.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===33779)return i.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null}if(n===35840||n===35841||n===35842||n===35843){if(i=t.get(`WEBGL_compressed_texture_pvrtc`),i!==null){if(n===35840)return i.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===35841)return i.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===35842)return i.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===35843)return i.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null}if(n===36196||n===37492||n===37496||n===37488||n===37489||n===37490||n===37491){if(i=t.get(`WEBGL_compressed_texture_etc`),i!==null){if(n===36196||n===37492)return a===`srgb`?i.COMPRESSED_SRGB8_ETC2:i.COMPRESSED_RGB8_ETC2;if(n===37496)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:i.COMPRESSED_RGBA8_ETC2_EAC;if(n===37488)return i.COMPRESSED_R11_EAC;if(n===37489)return i.COMPRESSED_SIGNED_R11_EAC;if(n===37490)return i.COMPRESSED_RG11_EAC;if(n===37491)return i.COMPRESSED_SIGNED_RG11_EAC}else return null}if(n===37808||n===37809||n===37810||n===37811||n===37812||n===37813||n===37814||n===37815||n===37816||n===37817||n===37818||n===37819||n===37820||n===37821){if(i=t.get(`WEBGL_compressed_texture_astc`),i!==null){if(n===37808)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:i.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===37809)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:i.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===37810)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:i.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===37811)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:i.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===37812)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:i.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===37813)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:i.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===37814)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:i.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===37815)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:i.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===37816)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:i.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===37817)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:i.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===37818)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:i.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===37819)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:i.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===37820)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:i.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===37821)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:i.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null}if(n===36492||n===36494||n===36495){if(i=t.get(`EXT_texture_compression_bptc`),i!==null){if(n===36492)return a===`srgb`?i.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:i.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===36494)return i.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===36495)return i.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null}if(n===36283||n===36284||n===36285||n===36286){if(i=t.get(`EXT_texture_compression_rgtc`),i!==null){if(n===36283)return i.COMPRESSED_RED_RGTC1_EXT;if(n===36284)return i.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===36285)return i.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===36286)return i.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null}return n===1020?e.UNSIGNED_INT_24_8:e[n]===void 0?null:e[n]}return{convert:n}}var ld=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,ud=`
uniform sampler2DArray depthColor;
uniform float depthWidth;
uniform float depthHeight;

void main() {

	vec2 coord = vec2( gl_FragCoord.x / depthWidth, gl_FragCoord.y / depthHeight );

	if ( coord.x >= 1.0 ) {

		gl_FragDepth = texture( depthColor, vec3( coord.x - 1.0, coord.y, 1 ) ).r;

	} else {

		gl_FragDepth = texture( depthColor, vec3( coord.x, coord.y, 0 ) ).r;

	}

}`,dd=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new Sa(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new Zo({vertexShader:ld,fragmentShader:ud,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Ki(new Bo(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},fd=class extends Wt{constructor(e,t){super();let n=this,r=null,i=1,a=null,o=`local-floor`,s=1,c=null,l=null,u=null,d=null,f=null,p=null,m=typeof XRWebGLBinding<`u`,h=new dd,g={},_=t.getContextAttributes(),v=null,y=null,b=[],x=[],S=new U,C=null,w=null,T=new Fs;T.viewport=new Ln;let E=new Fs;E.viewport=new Ln;let D=[T,E],O=new Ws,k=null,A=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(e){let t=b[e];return t===void 0&&(t=new vr,b[e]=t),t.getTargetRaySpace()},this.getControllerGrip=function(e){let t=b[e];return t===void 0&&(t=new vr,b[e]=t),t.getGripSpace()},this.getHand=function(e){let t=b[e];return t===void 0&&(t=new vr,b[e]=t),t.getHandSpace()};function j(e){let t=x.indexOf(e.inputSource);if(t===-1)return;let n=b[t];n!==void 0&&(n.update(e.inputSource,e.frame,c||a),n.dispatchEvent({type:e.type,data:e.inputSource}))}function M(){r.removeEventListener(`select`,j),r.removeEventListener(`selectstart`,j),r.removeEventListener(`selectend`,j),r.removeEventListener(`squeeze`,j),r.removeEventListener(`squeezestart`,j),r.removeEventListener(`squeezeend`,j),r.removeEventListener(`end`,M),r.removeEventListener(`inputsourceschange`,N);for(let e=0;e<b.length;e++){let t=x[e];t!==null&&(x[e]=null,b[e].disconnect(t))}k=null,A=null,h.reset();for(let e in g)delete g[e];if(e.setRenderTarget(v),f=null,d=null,u=null,r=null,y=null,ne.stop(),n.isPresenting=!1,e.setPixelRatio(C),e.setSize(S.width,S.height,!1),w!==null){let e=w.camera;e.fov=w.fov,e.zoom=w.zoom,e.updateProjectionMatrix(),w=null}n.dispatchEvent({type:`sessionend`})}this.setFramebufferScaleFactor=function(e){i=e,n.isPresenting===!0&&B(`WebXRManager: Cannot change framebuffer scale while presenting.`)},this.setReferenceSpaceType=function(e){o=e,n.isPresenting===!0&&B(`WebXRManager: Cannot change reference space type while presenting.`)},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(e){c=e},this.getBaseLayer=function(){return d===null?f:d},this.getBinding=function(){return u===null&&m&&(u=new XRWebGLBinding(r,t)),u},this.getFrame=function(){return p},this.getSession=function(){return r},this.setSession=async function(l){if(r=l,r!==null){if(v=e.getRenderTarget(),r.addEventListener(`select`,j),r.addEventListener(`selectstart`,j),r.addEventListener(`selectend`,j),r.addEventListener(`squeeze`,j),r.addEventListener(`squeezestart`,j),r.addEventListener(`squeezeend`,j),r.addEventListener(`end`,M),r.addEventListener(`inputsourceschange`,N),_.xrCompatible!==!0&&await t.makeXRCompatible(),C=e.getPixelRatio(),e.getSize(S),m&&`createProjectionLayer`in XRWebGLBinding.prototype){let n=null,a=null,o=null;_.depth&&(o=_.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,n=_.stencil?Ne:Me,a=_.stencil?De:Se);let s={colorFormat:t.RGBA8,depthFormat:o,scaleFactor:i};u=this.getBinding(),d=u.createProjectionLayer(s),r.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),y=new zn(d.textureWidth,d.textureHeight,{format:je,type:_e,depthTexture:new ba(d.textureWidth,d.textureHeight,a,void 0,void 0,void 0,void 0,void 0,void 0,n),stencilBuffer:_.stencil,colorSpace:e.outputColorSpace,samples:_.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}else{let n={antialias:_.antialias,alpha:!0,depth:_.depth,stencil:_.stencil,framebufferScaleFactor:i};f=new XRWebGLLayer(r,t,n),r.updateRenderState({baseLayer:f}),e.setPixelRatio(1),e.setSize(f.framebufferWidth,f.framebufferHeight,!1),y=new zn(f.framebufferWidth,f.framebufferHeight,{format:je,type:_e,colorSpace:e.outputColorSpace,stencilBuffer:_.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}y.isXRRenderTarget=!0,this.setFoveation(s),c=null,a=await r.requestReferenceSpace(o),ne.setContext(r),ne.start(),n.isPresenting=!0,n.dispatchEvent({type:`sessionstart`})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return h.getDepthTexture()};function N(e){for(let t=0;t<e.removed.length;t++){let n=e.removed[t],r=x.indexOf(n);r>=0&&(x[r]=null,b[r].disconnect(n))}for(let t=0;t<e.added.length;t++){let n=e.added[t],r=x.indexOf(n);if(r===-1){for(let e=0;e<b.length;e++)if(e>=x.length){x.push(n),r=e;break}else if(x[e]===null){x[e]=n,r=e;break}if(r===-1)break}let i=b[r];i&&i.connect(n)}}function P(e,t){t===null?e.matrixWorld.copy(e.matrix):e.matrixWorld.multiplyMatrices(t.matrixWorld,e.matrix),e.matrixWorldInverse.copy(e.matrixWorld).invert()}this.updateCamera=function(e){if(r===null)return;let t=e.near,n=e.far;h.texture!==null&&(h.depthNear>0&&(t=h.depthNear),h.depthFar>0&&(n=h.depthFar)),O.near=E.near=T.near=t,O.far=E.far=T.far=n,(k!==O.near||A!==O.far)&&(r.updateRenderState({depthNear:O.near,depthFar:O.far}),k=O.near,A=O.far),O.layers.mask=e.layers.mask|6,T.layers.mask=O.layers.mask&-5,E.layers.mask=O.layers.mask&-3;let i=e.parent,a=O.cameras;P(O,i);for(let e=0;e<a.length;e++)P(a[e],i);O.projectionMatrix.copy(T.projectionMatrix),O.projectionMatrixInverse.copy(T.projectionMatrixInverse),w===null&&e.isPerspectiveCamera&&(w={camera:e,fov:e.fov,zoom:e.zoom}),ee(e,O,i)};function ee(e,t,n){n===null?e.matrix.copy(t.matrixWorld):(e.matrix.copy(n.matrixWorld),e.matrix.invert(),e.matrix.multiply(t.matrixWorld)),e.matrix.decompose(e.position,e.quaternion,e.scale),e.updateMatrixWorld(!0),e.projectionMatrix.copy(t.projectionMatrix),e.projectionMatrixInverse.copy(t.projectionMatrixInverse),e.isPerspectiveCamera&&(e.fov=Jt*2*Math.atan(1/e.projectionMatrix.elements[5]),e.zoom=1)}this.getCamera=function(){return O},this.getFoveation=function(){if(d!==null||f!==null)return s},this.setFoveation=function(e){s=e,d!==null&&(d.fixedFoveation=e),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=e)},this.hasDepthSensing=function(){return h.texture!==null},this.getDepthSensingMesh=function(){return h.getMesh(O)},this.getCameraTexture=function(e){return g[e]};let F=null;function te(t,i){if(l=i.getViewerPose(c||a),p=i,l!==null){let t=l.views;f!==null&&(e.setRenderTargetFramebuffer(y,f.framebuffer),e.setRenderTarget(y));let i=!1;t.length!==O.cameras.length&&(O.cameras.length=0,i=!0);for(let n=0;n<t.length;n++){let r=t[n],a=null;if(f!==null)a=f.getViewport(r);else{let t=u.getViewSubImage(d,r);a=t.viewport,n===0&&(e.setRenderTargetTextures(y,t.colorTexture,t.depthStencilTexture),e.setRenderTarget(y))}let o=D[n];o===void 0&&(o=new Fs,o.layers.enable(n),o.viewport=new Ln,D[n]=o),o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.projectionMatrix.fromArray(r.projectionMatrix),o.projectionMatrixInverse.copy(o.projectionMatrix).invert(),o.viewport.set(a.x,a.y,a.width,a.height),n===0&&(O.matrix.copy(o.matrix),O.matrix.decompose(O.position,O.quaternion,O.scale)),i===!0&&O.cameras.push(o)}let a=r.enabledFeatures;if(a&&a.includes(`depth-sensing`)&&r.depthUsage==`gpu-optimized`&&m){u=n.getBinding();let e=u.getDepthInformation(t[0]);e&&e.isValid&&e.texture&&h.init(e,r.renderState)}if(a&&a.includes(`camera-access`)&&m){e.state.unbindTexture(),u=n.getBinding();for(let e=0;e<t.length;e++){let n=t[e].camera;if(n){let e=g[n];e||(e=new Sa,g[n]=e);let t=u.getCameraImage(n);e.sourceTexture=t}}}}for(let e=0;e<b.length;e++){let t=x[e],n=b[e];t!==null&&n!==void 0&&n.update(t,i,c||a)}F&&F(t,i),i.detectedPlanes&&n.dispatchEvent({type:`planesdetected`,data:i}),p=null}let ne=new dc;ne.setAnimationLoop(te),this.setAnimationLoop=function(e){F=e},this.dispose=function(){}}},pd=new Hn,md=new G;md.set(-1,0,0,0,1,0,0,0,1);function hd(e,t){function n(e,t){e.matrixAutoUpdate===!0&&e.updateMatrix(),t.value.copy(e.matrix)}function r(t,n){n.color.getRGB(t.fogColor.value,qo(e)),n.isFog?(t.fogNear.value=n.near,t.fogFar.value=n.far):n.isFogExp2&&(t.fogDensity.value=n.density)}function i(e,t,n,r,i){t.isNodeMaterial?t.uniformsNeedUpdate=!1:t.isMeshBasicMaterial?a(e,t):t.isMeshLambertMaterial?(a(e,t),t.envMap&&(e.envMapIntensity.value=t.envMapIntensity)):t.isMeshToonMaterial?(a(e,t),d(e,t)):t.isMeshPhongMaterial?(a(e,t),u(e,t),t.envMap&&(e.envMapIntensity.value=t.envMapIntensity)):t.isMeshStandardMaterial?(a(e,t),f(e,t),t.isMeshPhysicalMaterial&&p(e,t,i)):t.isMeshMatcapMaterial?(a(e,t),m(e,t)):t.isMeshDepthMaterial?a(e,t):t.isMeshDistanceMaterial?(a(e,t),h(e,t)):t.isMeshNormalMaterial?a(e,t):t.isLineBasicMaterial?(o(e,t),t.isLineDashedMaterial&&s(e,t)):t.isPointsMaterial?c(e,t,n,r):t.isSpriteMaterial?l(e,t):t.isShadowMaterial?(e.color.value.copy(t.color),e.opacity.value=t.opacity):t.isShaderMaterial&&(t.uniformsNeedUpdate=!1)}function a(e,r){e.opacity.value=r.opacity,r.color&&e.diffuse.value.copy(r.color),r.emissive&&e.emissive.value.copy(r.emissive).multiplyScalar(r.emissiveIntensity),r.map&&(e.map.value=r.map,n(r.map,e.mapTransform)),r.alphaMap&&(e.alphaMap.value=r.alphaMap,n(r.alphaMap,e.alphaMapTransform)),r.bumpMap&&(e.bumpMap.value=r.bumpMap,n(r.bumpMap,e.bumpMapTransform),e.bumpScale.value=r.bumpScale,r.side===1&&(e.bumpScale.value*=-1)),r.normalMap&&(e.normalMap.value=r.normalMap,n(r.normalMap,e.normalMapTransform),e.normalScale.value.copy(r.normalScale),r.side===1&&e.normalScale.value.negate()),r.displacementMap&&(e.displacementMap.value=r.displacementMap,n(r.displacementMap,e.displacementMapTransform),e.displacementScale.value=r.displacementScale,e.displacementBias.value=r.displacementBias),r.emissiveMap&&(e.emissiveMap.value=r.emissiveMap,n(r.emissiveMap,e.emissiveMapTransform)),r.specularMap&&(e.specularMap.value=r.specularMap,n(r.specularMap,e.specularMapTransform)),r.alphaTest>0&&(e.alphaTest.value=r.alphaTest);let i=t.get(r),a=i.envMap,o=i.envMapRotation;a&&(e.envMap.value=a,e.envMapRotation.value.setFromMatrix4(pd.makeRotationFromEuler(o)).transpose(),a.isCubeTexture&&a.isRenderTargetTexture===!1&&e.envMapRotation.value.premultiply(md),e.reflectivity.value=r.reflectivity,e.ior.value=r.ior,e.refractionRatio.value=r.refractionRatio),r.lightMap&&(e.lightMap.value=r.lightMap,e.lightMapIntensity.value=r.lightMapIntensity,n(r.lightMap,e.lightMapTransform)),r.aoMap&&(e.aoMap.value=r.aoMap,e.aoMapIntensity.value=r.aoMapIntensity,n(r.aoMap,e.aoMapTransform))}function o(e,t){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,t.map&&(e.map.value=t.map,n(t.map,e.mapTransform))}function s(e,t){e.dashSize.value=t.dashSize,e.totalSize.value=t.dashSize+t.gapSize,e.scale.value=t.scale}function c(e,t,r,i){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,e.size.value=t.size*r,e.scale.value=i*.5,t.map&&(e.map.value=t.map,n(t.map,e.uvTransform)),t.alphaMap&&(e.alphaMap.value=t.alphaMap,n(t.alphaMap,e.alphaMapTransform)),t.alphaTest>0&&(e.alphaTest.value=t.alphaTest)}function l(e,t){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,e.rotation.value=t.rotation,t.map&&(e.map.value=t.map,n(t.map,e.mapTransform)),t.alphaMap&&(e.alphaMap.value=t.alphaMap,n(t.alphaMap,e.alphaMapTransform)),t.alphaTest>0&&(e.alphaTest.value=t.alphaTest)}function u(e,t){e.specular.value.copy(t.specular),e.shininess.value=Math.max(t.shininess,1e-4)}function d(e,t){t.gradientMap&&(e.gradientMap.value=t.gradientMap)}function f(e,t){e.metalness.value=t.metalness,t.metalnessMap&&(e.metalnessMap.value=t.metalnessMap,n(t.metalnessMap,e.metalnessMapTransform)),e.roughness.value=t.roughness,t.roughnessMap&&(e.roughnessMap.value=t.roughnessMap,n(t.roughnessMap,e.roughnessMapTransform)),t.envMap&&(e.envMapIntensity.value=t.envMapIntensity)}function p(e,t,r){e.ior.value=t.ior,t.diffuseRoughness>0&&(e.diffuseRoughness.value=t.diffuseRoughness,t.diffuseRoughnessMap&&(e.diffuseRoughnessMap.value=t.diffuseRoughnessMap,n(t.diffuseRoughnessMap,e.diffuseRoughnessMapTransform))),t.sheen>0&&(e.sheenColor.value.copy(t.sheenColor).multiplyScalar(t.sheen),e.sheenRoughness.value=t.sheenRoughness,t.sheenColorMap&&(e.sheenColorMap.value=t.sheenColorMap,n(t.sheenColorMap,e.sheenColorMapTransform)),t.sheenRoughnessMap&&(e.sheenRoughnessMap.value=t.sheenRoughnessMap,n(t.sheenRoughnessMap,e.sheenRoughnessMapTransform))),t.clearcoat>0&&(e.clearcoat.value=t.clearcoat,e.clearcoatRoughness.value=t.clearcoatRoughness,t.clearcoatMap&&(e.clearcoatMap.value=t.clearcoatMap,n(t.clearcoatMap,e.clearcoatMapTransform)),t.clearcoatRoughnessMap&&(e.clearcoatRoughnessMap.value=t.clearcoatRoughnessMap,n(t.clearcoatRoughnessMap,e.clearcoatRoughnessMapTransform)),t.clearcoatNormalMap&&(e.clearcoatNormalMap.value=t.clearcoatNormalMap,n(t.clearcoatNormalMap,e.clearcoatNormalMapTransform),e.clearcoatNormalScale.value.copy(t.clearcoatNormalScale),t.side===1&&e.clearcoatNormalScale.value.negate())),t.dispersion>0&&(e.dispersion.value=t.dispersion),t.retroreflectivity>0&&(e.retroreflectivity.value=t.retroreflectivity),t.iridescence>0&&(e.iridescence.value=t.iridescence,e.iridescenceIOR.value=t.iridescenceIOR,e.iridescenceThicknessMinimum.value=t.iridescenceThicknessMinimum,e.iridescenceThicknessMaximum.value=t.iridescenceThicknessMaximum,t.iridescenceMap&&(e.iridescenceMap.value=t.iridescenceMap,n(t.iridescenceMap,e.iridescenceMapTransform)),t.iridescenceThicknessMap&&(e.iridescenceThicknessMap.value=t.iridescenceThicknessMap,n(t.iridescenceThicknessMap,e.iridescenceThicknessMapTransform))),t.transmission>0&&(e.transmission.value=t.transmission,e.transmissionSamplerMap.value=r.texture,e.transmissionSamplerSize.value.set(r.width,r.height),t.transmissionMap&&(e.transmissionMap.value=t.transmissionMap,n(t.transmissionMap,e.transmissionMapTransform)),e.thickness.value=t.thickness,t.thicknessMap&&(e.thicknessMap.value=t.thicknessMap,n(t.thicknessMap,e.thicknessMapTransform)),e.attenuationDistance.value=t.attenuationDistance,e.attenuationColor.value.copy(t.attenuationColor)),t.anisotropy>0&&(e.anisotropyVector.value.set(t.anisotropy*Math.cos(t.anisotropyRotation),t.anisotropy*Math.sin(t.anisotropyRotation)),t.anisotropyMap&&(e.anisotropyMap.value=t.anisotropyMap,n(t.anisotropyMap,e.anisotropyMapTransform))),e.specularIntensity.value=t.specularIntensity,e.specularColor.value.copy(t.specularColor),t.specularColorMap&&(e.specularColorMap.value=t.specularColorMap,n(t.specularColorMap,e.specularColorMapTransform)),t.specularIntensityMap&&(e.specularIntensityMap.value=t.specularIntensityMap,n(t.specularIntensityMap,e.specularIntensityMapTransform))}function m(e,t){t.matcap&&(e.matcap.value=t.matcap)}function h(e,n){let r=t.get(n).light;e.referencePosition.value.setFromMatrixPosition(r.matrixWorld),e.nearDistance.value=r.shadow.camera.near,e.farDistance.value=r.shadow.camera.far}return{refreshFogUniforms:r,refreshMaterialUniforms:i}}function gd(e,t,n,r){let i={},a={};function o(e,t){let n=t.program;r.uniformBlockBinding(e,n,i[e.id])}function s(e,n){let o=i[e.id];o===void 0&&(m(e),o=c(e),i[e.id]=o,e.addEventListener(`dispose`,g));let s=n.program;r.updateUBOMapping(e,s);let u=t.render.frame;a[e.id]!==u&&(l(e),a[e.id]=u)}function c(t){let n=e.createBuffer(),r=t.__size,i=t.usage;return e.bindBuffer(e.UNIFORM_BUFFER,n),e.bufferData(e.UNIFORM_BUFFER,r,i),e.bindBuffer(e.UNIFORM_BUFFER,null),n}function l(t){let n=i[t.id],r=t.uniforms,a=t.__cache;e.bindBuffer(e.UNIFORM_BUFFER,n);for(let e=0,t=r.length;e<t;e++){let t=r[e];if(Array.isArray(t))for(let n=0,r=t.length;n<r;n++)u(t[n],e,n,a);else u(t,e,0,a)}e.bindBuffer(e.UNIFORM_BUFFER,null)}function u(t,n,r,i){if(f(t,n,r,i)===!0){let n=t.__offset,r=t.value;if(Array.isArray(r)){let e=0;for(let n=0;n<r.length;n++){let i=r[n],a=h(i,!0);d(i,t.__data,e),e+=a.storage/Float32Array.BYTES_PER_ELEMENT}}else d(r,t.__data,0);e.bufferSubData(e.UNIFORM_BUFFER,n,t.__data)}}function d(e,t,n){typeof e==`number`||typeof e==`boolean`?t[n]=e:e.isMatrix3?(t[n]=e.elements[0],t[n+1]=e.elements[1],t[n+2]=e.elements[2],t[n+3]=0,t[n+4]=e.elements[3],t[n+5]=e.elements[4],t[n+6]=e.elements[5],t[n+7]=0,t[n+8]=e.elements[6],t[n+9]=e.elements[7],t[n+10]=e.elements[8],t[n+11]=0):ArrayBuffer.isView(e)?t.set(e.subarray(0,t.length-n),n):e.toArray(t,n)}function f(e,t,n,r){let i=e.value,a=t+`_`+n;if(Array.isArray(i)){r[a]===void 0&&(r[a]=[]);let e=r[a],t=!1;for(let n=0;n<i.length;n++)p(i[n],e,n)===!0&&(t=!0);return t}return p(i,r,a)}function p(e,t,n){if(t[n]===void 0)return t[n]=typeof e==`number`||typeof e==`boolean`?e:ArrayBuffer.isView(e)?e.slice():e.clone(),!0;{let r=t[n];if(typeof e==`number`||typeof e==`boolean`){if(r!==e)return t[n]=e,!0}else if(ArrayBuffer.isView(e))return!0;else if(r.equals(e)===!1)return r.copy(e),!0}return!1}function m(e){let t=e.uniforms,n=0;for(let e=0,r=t.length;e<r;e++){let r=Array.isArray(t[e])?t[e]:[t[e]];for(let i=0,a=r.length;i<a;i++){let a=r[i],o=Array.isArray(a.value)?a.value:[a.value],s=Array.isArray(t[e])||Array.isArray(a.value),c=n;for(let e=0,t=o.length;e<t;e++){let t=h(o[e],s),r=n%16,i=r%t.boundary,a=r+i;n+=i,a!==0&&16-a<t.storage&&(n+=16-a),e===0&&(c=n),n+=t.storage}a.__data=new(a.type===`int`?Int32Array:a.type===`uint`?Uint32Array:Float32Array)((n-c)/Float32Array.BYTES_PER_ELEMENT),a.__offset=c}}let r=n%16;return r>0&&(n+=16-r),e.__size=n,e.__cache={},this}function h(e,t){let n={boundary:0,storage:0};return typeof e==`number`||typeof e==`boolean`?(n.boundary=4,n.storage=4):e.isVector2?(n.boundary=8,n.storage=8):e.isVector3||e.isColor?(n.boundary=16,n.storage=12):e.isVector4?(n.boundary=16,n.storage=16):e.isMatrix3?(n.boundary=16,n.storage=48):e.isMatrix4?(n.boundary=16,n.storage=64):e.isTexture?B(`WebGLRenderer: Texture samplers can not be part of an uniforms group.`):ArrayBuffer.isView(e)?(n.boundary=16,n.storage=e.byteLength):B(`WebGLRenderer: Unsupported uniform value type.`,e),t===!0&&(n.boundary=16,n.storage=Math.ceil(n.storage/16)*16),n}function g(t){let n=t.target;n.removeEventListener(`dispose`,g),e.deleteBuffer(i[n.id]),delete i[n.id],delete a[n.id]}function _(){for(let t in i)e.deleteBuffer(i[t]);i={},a={}}return{bind:o,update:s,dispose:_}}var _d=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),vd=null;function yd(){return vd===null&&(vd=new Yi(_d,16,16,Fe,we),vd.name=`DFG_LUT`,vd.minFilter=me,vd.magFilter=me,vd.wrapS=le,vd.wrapT=le,vd.generateMipmaps=!1,vd.needsUpdate=!0),vd}var bd=class{constructor(e={}){let{canvas:t=Lt(),context:n=null,depth:r=!0,stencil:i=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:s=!0,preserveDrawingBuffer:c=!1,powerPreference:l=`default`,failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:d=!1,outputBufferType:f=_e}=e;this.isWebGLRenderer=!0;let p;if(n!==null){if(typeof WebGLRenderingContext<`u`&&n instanceof WebGLRenderingContext)throw Error(`THREE.WebGLRenderer: WebGL 1 is not supported since r163.`);p=n.getContextAttributes().alpha}else p=a;let m=f,h=new Set([Le,Ie,Pe]),g=new Set([_e,Se,be,De,Te,Ee]),_=new Uint32Array(4),v=new Int32Array(4),y={textures:[],min:[],max:[],resolution:[]},b=null,x=null,S=[],C=[],w=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=0,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let T=this,E=!1,D=null,O=null,k=null,A=null;this._outputColorSpace=Et;let j=0,M=0,N=null,P=-1,ee=null,F=new Ln,te=new Ln,ne=null,re=new K(0),ie=0,ae=t.width,oe=t.height,se=1,ce=null,le=null,ue=new Ln(0,0,ae,oe),de=new Ln(0,0,ae,oe),fe=!1,pe=new ca,me=new ua,he=!1,ve=!1,ye=new Hn,xe=new W,Ce=new Ln,Oe={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},ke=!1;function Ae(){return N===null?se:1}let I=n;function je(e,n){return t.getContext(e,n)}let Me,Ne,L,Fe,R,z,Re,ze,Be,Ve,He,Ue,We,Ge,Ke,qe,Je,Ye,Xe,Ze,Qe,$e,et;try{let e={alpha:!0,depth:r,stencil:i,antialias:o,premultipliedAlpha:s,preserveDrawingBuffer:c,powerPreference:l,failIfMajorPerformanceCaveat:u};if(`setAttribute`in t&&t.setAttribute(`data-engine`,`three.js r187`),t.addEventListener(`webglcontextlost`,rt,!1),t.addEventListener(`webglcontextrestored`,it,!1),t.addEventListener(`webglcontextcreationerror`,at,!1),I===null){let t=`webgl2`;if(I=je(t,e),I===null)throw je(t)?Error(`THREE.WebGLRenderer: Error creating WebGL context with your selected attributes.`):Error(`THREE.WebGLRenderer: Error creating WebGL context.`)}tt()}catch(e){throw t.removeEventListener(`webglcontextlost`,rt,!1),t.removeEventListener(`webglcontextrestored`,it,!1),t.removeEventListener(`webglcontextcreationerror`,at,!1),V(`WebGLRenderer: `+e.message),e}function tt(){Me=new Bc(I),Me.init(),Qe=new cd(I,Me),Ne=new bc(I,Me,e,Qe),L=new od(I,Me),Ne.reversedDepthBuffer&&d&&L.buffers.depth.setReversed(!0),O=I.createFramebuffer(),k=I.createFramebuffer(),A=I.createFramebuffer(),Fe=new Uc(I),R=new Bu,z=new sd(I,Me,L,R,Ne,Qe,Fe),Re=new zc(T),ze=new fc(I),$e=new vc(I,ze),Be=new Vc(I,ze,Fe,$e),Ve=new Gc(I,Be,ze,$e,Fe),Ye=new Wc(I,Ne,z),Ke=new xc(R),He=new zu(T,Re,Me,Ne,$e,Ke),Ue=new hd(T,R),We=new Wu,Ge=new Zu(Me),Je=new _c(T,Re,L,Ve,p,s),qe=new ad(T,Ve,Ne),et=new gd(I,Fe,Ne,L),Xe=new yc(I,Me,Fe),Ze=new Hc(I,Me,Fe),Fe.programs=He.programs,T.capabilities=Ne,T.extensions=Me,T.properties=R,T.renderLists=We,T.shadowMap=qe,T.state=L,T.info=Fe}m!==1009&&(w=new qc(m,t.width,t.height,o,r,i));let nt=new fd(T,I);this.xr=nt,this.getContext=function(){return I},this.getContextAttributes=function(){return I.getContextAttributes()},this.forceContextLoss=function(){let e=Me.get(`WEBGL_lose_context`);e&&e.loseContext()},this.forceContextRestore=function(){let e=Me.get(`WEBGL_lose_context`);e&&e.restoreContext()},this.getPixelRatio=function(){return se},this.setPixelRatio=function(e){e!==void 0&&(se=e,this.setSize(ae,oe,!1))},this.getSize=function(e){return e.set(ae,oe)},this.setSize=function(e,n,r=!0){nt.isPresenting?B(`WebGLRenderer: Can't change size while VR device is presenting.`):(ae=e,oe=n,t.width=Math.floor(e*se),t.height=Math.floor(n*se),r===!0&&(t.style.width=e+`px`,t.style.height=n+`px`),w!==null&&w.setSize(t.width,t.height),this.setViewport(0,0,e,n))},this.getDrawingBufferSize=function(e){return e.set(ae*se,oe*se).floor()},this.setDrawingBufferSize=function(e,n,r){ae=e,oe=n,se=r,t.width=Math.floor(e*r),t.height=Math.floor(n*r),this.setViewport(0,0,e,n)},this.setEffects=function(e){if(m===1009)V(`WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.`);else{if(e){for(let t=0;t<e.length;t++)if(e[t].isOutputPass===!0){B(`WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.`);break}}w.setEffects(e||[])}},this.getCurrentViewport=function(e){return e.copy(F)},this.getViewport=function(e){return e.copy(ue)},this.setViewport=function(e,t,n,r){e.isVector4?ue.set(e.x,e.y,e.z,e.w):ue.set(e,t,n,r),L.viewport(F.copy(ue).multiplyScalar(Ae()).round())},this.getScissor=function(e){return e.copy(de)},this.setScissor=function(e,t,n,r){e.isVector4?de.set(e.x,e.y,e.z,e.w):de.set(e,t,n,r),L.scissor(te.copy(de).multiplyScalar(Ae()).round())},this.getScissorTest=function(){return fe},this.setScissorTest=function(e){L.setScissorTest(fe=e)},this.setOpaqueSort=function(e){ce=e},this.setTransparentSort=function(e){le=e},this.getClearColor=function(e){return e.copy(Je.getClearColor())},this.setClearColor=function(){Je.setClearColor(...arguments)},this.getClearAlpha=function(){return Je.getClearAlpha()},this.setClearAlpha=function(){Je.setClearAlpha(...arguments)},this.clear=function(e=!0,t=!0,n=!0){let r=0;if(e){let e=!1;if(N!==null){let t=N.texture.format;e=h.has(t)}if(e){let e=N.texture.type,t=g.has(e),n=Je.getClearColor(),r=Je.getClearAlpha(),i=n.r,a=n.g,o=n.b;t?(_[0]=i,_[1]=a,_[2]=o,_[3]=r,I.clearBufferuiv(I.COLOR,0,_)):(v[0]=i,v[1]=a,v[2]=o,v[3]=r,I.clearBufferiv(I.COLOR,0,v))}else r|=I.COLOR_BUFFER_BIT}t&&(r|=I.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),n&&(r|=I.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(0xffffffff)),r!==0&&I.clear(r)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(e){e.setRenderer(this),D=e},this.dispose=function(){t.removeEventListener(`webglcontextlost`,rt,!1),t.removeEventListener(`webglcontextrestored`,it,!1),t.removeEventListener(`webglcontextcreationerror`,at,!1),Je.dispose(),We.dispose(),Ge.dispose(),z.dispose(),R.dispose(),Re.dispose(),Ve.dispose(),Be.dispose(),$e.dispose(),et.dispose(),He.dispose(),nt.dispose(),nt.removeEventListener(`sessionstart`,ft),nt.removeEventListener(`sessionend`,pt),mt.stop()};function rt(e){e.preventDefault(),zt(`WebGLRenderer: Context Lost.`),E=!0}function it(){zt(`WebGLRenderer: Context Restored.`),E=!1;let e=Fe.autoReset,t=qe.enabled,n=qe.autoUpdate,r=qe.needsUpdate,i=qe.type;tt(),Fe.autoReset=e,qe.enabled=t,qe.autoUpdate=n,qe.needsUpdate=r,qe.type=i}function at(e){V(`WebGLRenderer: A WebGL context could not be created. Reason: `,e.statusMessage)}function ot(e){let t=e.target;t.removeEventListener(`dispose`,ot),st(t)}function st(e){ct(e),R.remove(e)}function ct(e){let t=R.get(e).programs;t!==void 0&&(t.forEach(function(e){He.releaseProgram(e)}),e.isShaderMaterial&&He.releaseShaderCache(e))}this.renderBufferDirect=function(e,t,n,r,i,a){t===null&&(t=Oe);let o=i.isMesh&&i.matrixWorld.determinantAffine()<0,s=Tt(e,t,n,r,i);L.setMaterial(r,o);let c=n.index,l=1;if(r.wireframe===!0){if(c=Be.getWireframeAttribute(n),c===void 0)return;l=2}let u=n.drawRange,d=n.attributes.position,f=u.start*l,p=(u.start+u.count)*l;a!==null&&(f=Math.max(f,a.start*l),p=Math.min(p,(a.start+a.count)*l)),c===null?d!=null&&(f=Math.max(f,0),p=Math.min(p,d.count)):(f=Math.max(f,0),p=Math.min(p,c.count));let m=p-f;if(m<0||m===1/0)return;$e.setup(i,r,s,n,c);let h,g=Xe;if(c!==null&&(h=ze.get(c),g=Ze,g.setIndex(h)),i.isMesh)r.wireframe===!0?(L.setLineWidth(r.wireframeLinewidth*Ae()),g.setMode(I.LINES)):g.setMode(I.TRIANGLES);else if(i.isLine){let e=r.linewidth;e===void 0&&(e=1),L.setLineWidth(e*Ae()),i.isLineSegments?g.setMode(I.LINES):i.isLineLoop?g.setMode(I.LINE_LOOP):g.setMode(I.LINE_STRIP)}else i.isPoints?g.setMode(I.POINTS):i.isSprite&&g.setMode(I.TRIANGLES);if(i.isBatchedMesh){if(Me.get(`WEBGL_multi_draw`))g.renderMultiDraw(i._multiDrawStarts,i._multiDrawCounts,i._multiDrawCount);else{let e=i._multiDrawStarts,t=i._multiDrawCounts,n=i._multiDrawCount,a=c?ze.get(c).bytesPerElement:1,o=R.get(r).currentProgram.getUniforms();for(let r=0;r<n;r++)o.setValue(I,`_gl_DrawID`,r),g.render(e[r]/a,t[r])}}else if(i.isInstancedMesh)g.renderInstances(f,m,i.count);else if(n.isInstancedBufferGeometry){let e=n._maxInstanceCount===void 0?1/0:n._maxInstanceCount,t=Math.min(n.instanceCount,e);g.renderInstances(f,m,t)}else g.render(f,m)};function lt(e,t,n,r){D!==null&&e.isNodeMaterial&&D.setObject(r,e),he===!0&&Ke.setState(e,n,!1),e.transparent===!0&&e.side===2&&e.forceSinglePass===!1?(e.side=1,e.needsUpdate=!0,xt(e,t,r),e.side=0,e.needsUpdate=!0,xt(e,t,r),e.side=2):xt(e,t,r)}this.compile=function(e,t,n=null){n===null&&(n=e),D!==null&&D.renderStart(e,t,n),x=Ge.get(n),x.init(t),C.push(x),n.traverseVisible(function(e){e.isLight&&e.layers.test(t.layers)&&(x.pushLight(e),e.castShadow&&x.pushShadow(e))}),e!==n&&e.traverseVisible(function(e){e.isLight&&e.layers.test(t.layers)&&(x.pushLight(e),e.castShadow&&x.pushShadow(e))}),x.setupLights(),D!==null&&D.updateLights(x.state.lightsArray),ve=this.localClippingEnabled,he=Ke.init(this.clippingPlanes,ve),he===!0&&Ke.setGlobalState(this.clippingPlanes,t),D!==null&&qe.render(x.state.shadowsArray,n,t);let r=new Set;return e.traverse(function(e){if(!(e.isMesh||e.isPoints||e.isLine||e.isSprite))return;let i=e.material;if(i){if(Array.isArray(i))for(let a=0;a<i.length;a++){let o=i[a];lt(o,n,t,e),r.add(o)}else lt(i,n,t,e),r.add(i)}}),x=C.pop(),D!==null&&D.renderEnd(),r},this.compileAsync=function(e,t,n=null){let r=this.compile(e,t,n);return new Promise(t=>{function n(){r.forEach(function(e){let t=R.get(e).currentProgram;(t===void 0||t.isReady())&&r.delete(e)}),r.size===0?t(e):setTimeout(n,10)}Me.get(`KHR_parallel_shader_compile`)===null?setTimeout(n,10):n()})};let ut=null;function dt(e){ut&&ut(e)}function ft(){mt.stop()}function pt(){mt.start()}let mt=new dc;mt.setAnimationLoop(dt),typeof self<`u`&&mt.setContext(self),this.setAnimationLoop=function(e){ut=e,nt.setAnimationLoop(e),e===null?mt.stop():mt.start()},nt.addEventListener(`sessionstart`,ft),nt.addEventListener(`sessionend`,pt),this.render=function(e,t){if(t!==void 0&&t.isCamera!==!0){V(`WebGLRenderer.render: camera is not an instance of THREE.Camera.`);return}if(E===!0)return;D!==null&&D.renderStart(e,t);let n=nt.enabled===!0&&nt.isPresenting===!0,r=w!==null&&(N===null||n)&&w.begin(T,N);if(e.matrixWorldAutoUpdate===!0&&e.updateMatrixWorld(),t.parent===null&&t.matrixWorldAutoUpdate===!0&&t.updateMatrixWorld(),nt.enabled===!0&&nt.isPresenting===!0&&(w===null||w.isCompositing()===!1)&&(nt.cameraAutoUpdate===!0&&nt.updateCamera(t),t=nt.getCamera()),e.isScene===!0&&e.onBeforeRender(T,e,t,N),x=Ge.get(e,C.length),x.init(t),x.state.textureUnits=z.getTextureUnits(),C.push(x),ye.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),t.isArrayCamera?me.setFromArrayCamera(t):pe.setFromProjectionMatrix(ye,Nt,t.reversedDepth),ve=this.localClippingEnabled,he=Ke.init(this.clippingPlanes,ve),b=We.get(e,S.length),b.init(),S.push(b),this.info.render.frame++,nt.enabled===!0&&nt.isPresenting===!0){let e=T.xr.getDepthSensingMesh();e!==null&&ht(e,t,-1/0,T.sortObjects)}ht(e,t,0,T.sortObjects),b.finish(),D!==null&&D.updateLights(x.state.lightsArray),T.sortObjects===!0&&b.sort(ce,le),ke=nt.enabled===!1||nt.isPresenting===!1||nt.hasDepthSensing()===!1,ke&&Je.addToRenderList(b,e),this.info.autoReset===!0&&this.info.reset(),he===!0&&Ke.beginShadows();let i=x.state.shadowsArray;if(qe.render(i,e,t),he===!0&&Ke.endShadows(),(r&&w.hasRenderPass())===!1){let n=b.opaque,r=b.transmissive;if(x.setupLights(),t.isArrayCamera){let i=t.cameras;if(r.length>0)for(let t=0,a=i.length;t<a;t++)_t(n,r,e,i[t]);ke&&Je.render(e);for(let t=0,n=i.length;t<n;t++){let n=i[t];gt(b,e,n,n.viewport)}}else r.length>0&&_t(n,r,e,t),ke&&Je.render(e),gt(b,e,t)}N!==null&&M===0&&(z.updateMultisampleRenderTarget(N),z.updateRenderTargetMipmap(N)),r&&w.end(T),e.isScene===!0&&e.onAfterRender(T,e,t),$e.resetDefaultState(),P=-1,ee=null,C.pop(),C.length>0?(x=C[C.length-1],z.setTextureUnits(x.state.textureUnits),he===!0&&Ke.setGlobalState(T.clippingPlanes,x.state.camera)):x=null,S.pop(),b=S.length>0?S[S.length-1]:null,D!==null&&D.renderEnd()};function ht(e,t,n,r){if(e.visible===!1)return;if(e.layers.test(t.layers)){if(e.isGroup)n=e.renderOrder;else if(e.isLOD)e.autoUpdate===!0&&e.update(t);else if(e.isLight)x.pushLight(e),e.castShadow&&x.pushShadow(e);else if(e.isSprite){let i=t.isArrayCamera?me:pe;if(!e.frustumCulled||e.intersectsFrustum(i)){r&&Ce.setFromMatrixPosition(e.matrixWorld).applyMatrix4(ye);let i=Ve.update(e),a=e.material;a.visible&&b.push(e,i,a,n,Ce.z,null,t)}}else if(e.isMesh||e.isLine||e.isPoints){let i=t.isArrayCamera?me:pe;if(!e.frustumCulled||e.intersectsFrustum(i)){let i=Ve.update(e),a=e.material;if(r&&(e.boundingSphere===void 0?(i.boundingSphere===null&&i.computeBoundingSphere(),Ce.copy(i.boundingSphere.center)):(e.boundingSphere===null&&e.computeBoundingSphere(),Ce.copy(e.boundingSphere.center)),Ce.applyMatrix4(e.matrixWorld).applyMatrix4(ye)),Array.isArray(a)){let r=i.groups;for(let o=0,s=r.length;o<s;o++){let s=r[o],c=a[s.materialIndex];c&&c.visible&&b.push(e,i,c,n,Ce.z,s,t)}}else a.visible&&b.push(e,i,a,n,Ce.z,null,t)}}}let i=e.children;for(let e=0,a=i.length;e<a;e++)ht(i[e],t,n,r)}function gt(e,t,n,r){let{opaque:i,transmissive:a,transparent:o}=e;x.setupLightsView(n),he===!0&&Ke.setGlobalState(T.clippingPlanes,n),r&&L.viewport(F.copy(r)),i.length>0&&vt(i,t,n),a.length>0&&vt(a,t,n),o.length>0&&vt(o,t,n),L.buffers.depth.setTest(!0),L.buffers.depth.setMask(!0),L.buffers.color.setMask(!0),L.setPolygonOffset(!1)}function _t(e,t,n,r){if((n.isScene===!0?n.overrideMaterial:null)!==null)return;if(x.state.transmissionRenderTarget[r.id]===void 0){let e=Me.has(`EXT_color_buffer_half_float`)||Me.has(`EXT_color_buffer_float`);x.state.transmissionRenderTarget[r.id]=new zn(1,1,{generateMipmaps:!0,type:e?we:_e,minFilter:ge,samples:Math.max(4,Ne.samples),stencilBuffer:i,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:En.workingColorSpace})}let a=x.state.transmissionRenderTarget[r.id],o=r.viewport||F;a.setSize(o.z*T.transmissionResolutionScale,o.w*T.transmissionResolutionScale);let s=T.getRenderTarget(),c=T.getActiveCubeFace(),l=T.getActiveMipmapLevel();T.setRenderTarget(a),T.getClearColor(re),ie=T.getClearAlpha(),ie<1&&T.setClearColor(0xffffff,.5),T.clear(),ke&&Je.render(n);let u=T.toneMapping;T.toneMapping=0;let d=r.viewport;if(r.viewport!==void 0&&(r.viewport=void 0),x.setupLightsView(r),he===!0&&Ke.setGlobalState(T.clippingPlanes,r),vt(e,n,r),z.updateMultisampleRenderTarget(a),z.updateRenderTargetMipmap(a),Me.has(`WEBGL_multisampled_render_to_texture`)===!1){let e=!1;for(let i=0,a=t.length;i<a;i++){let{object:a,geometry:o,material:s,group:c}=t[i];if(s.side===2&&a.layers.test(r.layers)){let t=s.side;s.side=1,s.needsUpdate=!0,yt(a,n,r,o,s,c),s.side=t,s.needsUpdate=!0,e=!0}}e===!0&&(z.updateMultisampleRenderTarget(a),z.updateRenderTargetMipmap(a))}T.setRenderTarget(s,c,l),T.setClearColor(re,ie),d!==void 0&&(r.viewport=d),T.toneMapping=u}function vt(e,t,n){let r=t.isScene===!0?t.overrideMaterial:null;for(let i=0,a=e.length;i<a;i++){let a=e[i],{object:o,geometry:s,group:c}=a,l=a.material;l.allowOverride===!0&&r!==null&&(l=r),o.layers.test(n.layers)&&yt(o,t,n,s,l,c)}}function yt(e,t,n,r,i,a){D!==null&&i.isNodeMaterial&&D.setObject(e,i),e.onBeforeRender(T,t,n,r,i,a),e.modelViewMatrix.multiplyMatrices(n.matrixWorldInverse,e.matrixWorld),e.normalMatrix.getNormalMatrix(e.modelViewMatrix),i.onBeforeRender(T,t,n,r,e,a),i.transparent===!0&&i.side===2&&i.forceSinglePass===!1?(i.side=1,i.needsUpdate=!0,T.renderBufferDirect(n,t,r,i,e,a),i.side=0,i.needsUpdate=!0,T.renderBufferDirect(n,t,r,i,e,a),i.side=2):T.renderBufferDirect(n,t,r,i,e,a),e.onAfterRender(T,t,n,r,i,a)}function bt(e){let t=0;for(let n of e)n.texture!==null&&t++;return t}function xt(e,t,n){t.isScene!==!0&&(t=Oe);let r=R.get(e),i=x.state.lights,a=x.state.shadowsArray,o=i.state.version,s=He.getParameters(e,i.state,a,t,n,x.state.lightProbeGridArray),c=He.getProgramCacheKey(s),l=r.programs;r.environment=e.isMeshStandardMaterial||e.isMeshLambertMaterial||e.isMeshPhongMaterial?t.environment:null,r.fog=t.fog;let u=e.isMeshStandardMaterial||e.isMeshLambertMaterial&&!e.envMap||e.isMeshPhongMaterial&&!e.envMap;r.envMap=Re.get(e.envMap||r.environment,u),r.envMapRotation=r.environment!==null&&e.envMap===null?t.environmentRotation:e.envMapRotation,l===void 0&&(e.addEventListener(`dispose`,ot),l=new Map,r.programs=l,r.programVariants=new Map);let d=l.get(c);if(d!==void 0){if(r.currentProgram===d&&r.lightsStateVersion===o)return wt(e,s),d}else s.uniforms=He.getUniforms(e),D!==null&&e.isNodeMaterial&&D.build(e,n,s),e.onBeforeCompile(s,T),d=He.acquireProgram(s,c),l.set(c,d),r.uniforms=s.uniforms;let f=r.uniforms;return(!e.isShaderMaterial&&!e.isRawShaderMaterial||e.clipping===!0)&&(f.clippingPlanes=Ke.uniform),wt(e,s),r.needsLights=Ot(e),r.lightsStateVersion=o,r.needsLights&&(f.ambientLightColor.value=i.state.ambient,f.lightProbe.value=i.state.probe,f.sunLights.value=i.state.sun,f.sunLightShadows.value=i.state.sunShadow,f.directionalLights.value=i.state.directional,f.directionalLightShadows.value=i.state.directionalShadow,f.spotLights.value=i.state.spot,f.spotLightShadows.value=i.state.spotShadow,f.rectAreaLights.value=i.state.rectArea,f.ltc_1.value=i.state.rectAreaLTC1,f.ltc_2.value=i.state.rectAreaLTC2,f.pointLights.value=i.state.point,f.pointLightShadows.value=i.state.pointShadow,f.hemisphereLights.value=i.state.hemi,f.sunShadowMatrix.value=i.state.sunShadowMatrix,f.sunShadowCascade.value=i.state.sunShadowCascade,f.directionalShadowMatrix.value=i.state.directionalShadowMatrix,f.spotLightMatrix.value=i.state.spotLightMatrix,f.spotLightMap.value=i.state.spotLightMap,f.pointShadowMatrix.value=i.state.pointShadowMatrix),r.numLightProbeGrids=bt(x.state.lightProbeGridArray),r.currentProgram=d,r.uniformsList=null,d}function St(e,t,n,r,i){let a=R.get(e),o=a.currentProgram.id+`,`+r+`,`+i,s=a.programVariants.get(o);return s===void 0?(s=xt(e,t,n),a.programVariants.set(o,s)):(a.currentProgram=s,a.uniformsList=null,a.outputColorSpace=r,a.toneMapping=i),s}function Ct(e){if(e.uniformsList===null){let t=e.currentProgram.getUniforms();e.uniformsList=nu.seqWithValue(t.seq,e.uniforms)}return e.uniformsList}function wt(e,t){let n=R.get(e);n.outputColorSpace=t.outputColorSpace,n.batching=t.batching,n.batchingColor=t.batchingColor,n.instancing=t.instancing,n.instancingColor=t.instancingColor,n.instancingMorph=t.instancingMorph,n.skinning=t.skinning,n.morphTargets=t.morphTargets,n.morphNormals=t.morphNormals,n.morphColors=t.morphColors,n.morphTargetsCount=t.morphTargetsCount,n.numClippingPlanes=t.numClippingPlanes,n.numIntersection=t.numClipIntersection,n.vertexAlphas=t.vertexAlphas,n.vertexTangents=t.vertexTangents,n.toneMapping=t.toneMapping}function Tt(e,t,n,r,i){t.isScene!==!0&&(t=Oe),z.resetTextureUnits();let a=t.fog,o=r.isMeshStandardMaterial||r.isMeshLambertMaterial||r.isMeshPhongMaterial?t.environment:null,s=N===null?T.outputColorSpace:N.isXRRenderTarget===!0?N.texture.colorSpace:En.workingColorSpace,c=r.isMeshStandardMaterial||r.isMeshLambertMaterial&&!r.envMap||r.isMeshPhongMaterial&&!r.envMap,l=Re.get(r.envMap||o,c),u=r.vertexColors===!0&&!!n.attributes.color&&n.attributes.color.itemSize===4,d=!!n.attributes.tangent&&(!!r.normalMap||r.anisotropy>0),f=!!n.morphAttributes.position,p=!!n.morphAttributes.normal,m=!!n.morphAttributes.color,h=0;r.toneMapped&&(N===null||N.isXRRenderTarget===!0)&&(h=T.toneMapping);let g=n.morphAttributes.position||n.morphAttributes.normal||n.morphAttributes.color,_=g===void 0?0:g.length,v=R.get(r),b=x.state.lights;if(he===!0&&(ve===!0||e!==ee)){let t=e===ee&&r.id===P;Ke.setState(r,e,t)}let S=!1,C=!1;r.version===v.__version?v.needsLights&&v.lightsStateVersion!==b.state.version||i.isBatchedMesh&&v.batching===!1||!i.isBatchedMesh&&v.batching===!0||i.isBatchedMesh&&v.batchingColor===!0&&i._colorsTexture===null||i.isBatchedMesh&&v.batchingColor===!1&&i._colorsTexture!==null||i.isInstancedMesh&&v.instancing===!1||!i.isInstancedMesh&&v.instancing===!0||i.isSkinnedMesh&&v.skinning===!1||!i.isSkinnedMesh&&v.skinning===!0||i.isInstancedMesh&&v.instancingColor===!0&&i.instanceColor===null||i.isInstancedMesh&&v.instancingColor===!1&&i.instanceColor!==null||i.isInstancedMesh&&v.instancingMorph===!0&&i.morphTexture===null||i.isInstancedMesh&&v.instancingMorph===!1&&i.morphTexture!==null?S=!0:v.envMap===l?r.fog===!0&&v.fog!==a||v.numClippingPlanes!==void 0&&(v.numClippingPlanes!==Ke.numPlanes||v.numIntersection!==Ke.numIntersection)?S=!0:v.vertexAlphas===u&&v.vertexTangents===d&&v.morphTargets===f&&v.morphNormals===p&&v.morphColors===m&&v.morphTargetsCount===_&&v.numLightProbeGrids===bt(x.state.lightProbeGridArray)?(v.outputColorSpace!==s||v.toneMapping!==h)&&(C=!0):S=!0:S=!0:(S=!0,v.__version=r.version);let w=v.currentProgram;(S===!0||C===!0)&&(w=C===!0?St(r,t,i,s,h):xt(r,t,i),D&&r.isNodeMaterial&&D.onUpdateProgram(r,w,v));let E=!1,O=!1,k=!1,A=w.getUniforms(),j=v.uniforms;if(L.useProgram(w.program)&&(E=!0,O=!0,k=!0),r.id!==P&&(P=r.id,O=!0),E||ee!==e){L.buffers.depth.getReversed()&&e.reversedDepth!==!0&&(e._reversedDepth=!0,e.updateProjectionMatrix()),A.setValue(I,`projectionMatrix`,e.projectionMatrix),A.setValue(I,`viewMatrix`,e.matrixWorldInverse);let t=A.map.cameraPosition;t!==void 0&&t.setValue(I,xe.setFromMatrixPosition(e.matrixWorld)),Ne.logarithmicDepthBuffer&&A.setValue(I,`logDepthBufFC`,2/(Math.log(e.far+1)/Math.LN2)),(r.isMeshPhongMaterial||r.isMeshToonMaterial||r.isMeshLambertMaterial||r.isMeshBasicMaterial||r.isMeshStandardMaterial||r.isShaderMaterial)&&A.setValue(I,`isOrthographic`,e.isOrthographicCamera===!0),ee!==e&&(ee=e,O=!0,k=!0)}if(v.needsLights&&(b.state.sunShadowMap.length>0&&A.setValue(I,`sunShadowMap`,b.state.sunShadowMap,z),b.state.directionalShadowMap.length>0&&A.setValue(I,`directionalShadowMap`,b.state.directionalShadowMap,z),b.state.spotShadowMap.length>0&&A.setValue(I,`spotShadowMap`,b.state.spotShadowMap,z),b.state.pointShadowMap.length>0&&A.setValue(I,`pointShadowMap`,b.state.pointShadowMap,z)),i.isSkinnedMesh){A.setOptional(I,i,`bindMatrix`),A.setOptional(I,i,`bindMatrixInverse`);let e=i.skeleton;e&&(e.boneTexture===null&&e.computeBoneTexture(),A.setValue(I,`boneTexture`,e.boneTexture,z))}i.isBatchedMesh&&(A.setOptional(I,i,`batchingTexture`),A.setValue(I,`batchingTexture`,i._matricesTexture,z),A.setOptional(I,i,`batchingIdTexture`),A.setValue(I,`batchingIdTexture`,i._indirectTexture,z),A.setOptional(I,i,`batchingColorTexture`),i._colorsTexture!==null&&A.setValue(I,`batchingColorTexture`,i._colorsTexture,z));let M=n.morphAttributes;if((M.position!==void 0||M.normal!==void 0||M.color!==void 0)&&Ye.update(i,n,w),(O||v.receiveShadow!==i.receiveShadow)&&(v.receiveShadow=i.receiveShadow,A.setValue(I,`receiveShadow`,i.receiveShadow)),(r.isMeshStandardMaterial||r.isMeshLambertMaterial||r.isMeshPhongMaterial)&&r.envMap===null&&t.environment!==null&&(j.envMapIntensity.value=t.environmentIntensity),j.dfgLUT!==void 0&&(j.dfgLUT.value=yd()),O){if(A.setValue(I,`toneMappingExposure`,T.toneMappingExposure),v.needsLights&&Dt(j,k),a&&r.fog===!0&&Ue.refreshFogUniforms(j,a),Ue.refreshMaterialUniforms(j,r,se,oe,x.state.transmissionRenderTarget[e.id]),v.needsLights&&v.numLightProbeGrids>0){let e=y,t=0;for(let n of x.state.lightProbeGridArray)n.texture!==null&&(e.textures[t]=n.texture,e.min[t]=n.boundingBox.min,e.max[t]=n.boundingBox.max,e.resolution[t]=n.resolution,t++);for(let n in e)e[n].length=t;j.probesSH.value=e.textures,j.probesMin.value=e.min,j.probesMax.value=e.max,j.probesResolution.value=e.resolution}nu.upload(I,Ct(v),j,z)}if(r.isShaderMaterial&&r.uniformsNeedUpdate===!0&&(nu.upload(I,Ct(v),j,z),r.uniformsNeedUpdate=!1),r.isSpriteMaterial&&A.setValue(I,`center`,i.center),A.setValue(I,`modelViewMatrix`,i.modelViewMatrix),A.setValue(I,`normalMatrix`,i.normalMatrix),A.setValue(I,`modelMatrix`,i.matrixWorld),r.uniformsGroups!==void 0){let e=r.uniformsGroups;for(let t=0,n=e.length;t<n;t++){let n=e[t];et.update(n,w),et.bind(n,w)}}return w}function Dt(e,t){e.ambientLightColor.needsUpdate=t,e.lightProbe.needsUpdate=t,e.sunLights.needsUpdate=t,e.sunLightShadows.needsUpdate=t,e.directionalLights.needsUpdate=t,e.directionalLightShadows.needsUpdate=t,e.pointLights.needsUpdate=t,e.pointLightShadows.needsUpdate=t,e.spotLights.needsUpdate=t,e.spotLightShadows.needsUpdate=t,e.rectAreaLights.needsUpdate=t,e.hemisphereLights.needsUpdate=t}function Ot(e){return e.isMeshLambertMaterial||e.isMeshToonMaterial||e.isMeshPhongMaterial||e.isMeshStandardMaterial||e.isShadowMaterial||e.isShaderMaterial&&e.lights===!0}this.getActiveCubeFace=function(){return j},this.getActiveMipmapLevel=function(){return M},this.getRenderTarget=function(){return N},this.setRenderTargetTextures=function(e,t,n){let r=R.get(e);r.__autoAllocateDepthBuffer=e.resolveDepthBuffer===!1,r.__autoAllocateDepthBuffer===!1&&(r.__useRenderToTexture=!1),R.get(e.texture).__webglTexture=t,R.get(e.depthTexture).__webglTexture=r.__autoAllocateDepthBuffer?void 0:n,r.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(e,t){let n=R.get(e);n.__webglFramebuffer=t,n.__useDefaultFramebuffer=t===void 0},this.setRenderTarget=function(e,t=0,n=0){N=e,j=t,M=n;let r=null,i=!1,a=!1;if(e){let o=R.get(e);if(o.__useDefaultFramebuffer!==void 0){L.bindFramebuffer(I.FRAMEBUFFER,o.__webglFramebuffer),F.copy(e.viewport),te.copy(e.scissor),ne=e.scissorTest,L.viewport(F),L.scissor(te),L.setScissorTest(ne),P=-1;return}if(o.__webglFramebuffer===void 0)z.setupRenderTarget(e);else if(o.__hasExternalTextures)z.rebindTextures(e,R.get(e.texture).__webglTexture,R.get(e.depthTexture).__webglTexture);else if(e.depthBuffer){let t=e.depthTexture;if(o.__boundDepthTexture!==t){if(t!==null&&R.has(t)&&(e.width!==t.image.width||e.height!==t.image.height))throw Error(`THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.`);z.setupDepthRenderbuffer(e)}}let s=e.texture;(s.isData3DTexture||s.isDataArrayTexture||s.isCompressedArrayTexture)&&(a=!0);let c=R.get(e).__webglFramebuffer;e.isWebGLCubeRenderTarget?(r=Array.isArray(c[t])?c[t][n]:c[t],i=!0):r=e.samples>0&&z.useMultisampledRTT(e)===!1?R.get(e).__webglMultisampledFramebuffer:Array.isArray(c)?c[n]:c,F.copy(e.viewport),te.copy(e.scissor),ne=e.scissorTest}else F.copy(ue).multiplyScalar(se).floor(),te.copy(de).multiplyScalar(se).floor(),ne=fe;if(n!==0&&(r=O),L.bindFramebuffer(I.FRAMEBUFFER,r)&&L.drawBuffers(e,r),L.viewport(F),L.scissor(te),L.setScissorTest(ne),i){let r=R.get(e.texture);I.framebufferTexture2D(I.FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_CUBE_MAP_POSITIVE_X+t,r.__webglTexture,n)}else if(a){let r=t;for(let t=0;t<e.textures.length;t++){let i=R.get(e.textures[t]);I.framebufferTextureLayer(I.FRAMEBUFFER,I.COLOR_ATTACHMENT0+t,i.__webglTexture,n,r)}}else if(e!==null&&n!==0){let t=R.get(e.texture);I.framebufferTexture2D(I.FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_2D,t.__webglTexture,n)}P=-1};function kt(e){let t=R.get(e);return(t.__readFormat!==e.format||t.__readType!==e.type)&&(t.__readFormat=e.format,t.__readType=e.type,t.__formatReadable=Ne.textureFormatReadable(e.format),t.__typeReadable=Ne.textureTypeReadable(e.type)),t}this.readRenderTargetPixels=function(e,t,n,r,i,a,o,s=0){if(!(e&&e.isWebGLRenderTarget)){V(`WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.`);return}let c=R.get(e).__webglFramebuffer;if(e.isWebGLCubeRenderTarget&&o!==void 0&&(c=c[o],Array.isArray(c)&&(c=c[0])),c){L.bindFramebuffer(I.FRAMEBUFFER,c);try{let o=e.textures[s],c=o.format,l=o.type;e.textures.length>1&&I.readBuffer(I.COLOR_ATTACHMENT0+s);let u=kt(o);if(u.__formatReadable===!1){V(`WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.`);return}if(u.__typeReadable===!1){V(`WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.`);return}t>=0&&t<=e.width-r&&n>=0&&n<=e.height-i&&I.readPixels(t,n,r,i,Qe.convert(c),Qe.convert(l),a)}finally{let e=N===null?null:R.get(N).__webglFramebuffer;L.bindFramebuffer(I.FRAMEBUFFER,e)}}},this.readRenderTargetPixelsAsync=async function(e,t,n,r,i,a,o,s=0){if(!(e&&e.isWebGLRenderTarget))throw Error(`THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.`);let c=R.get(e).__webglFramebuffer;if(e.isWebGLCubeRenderTarget&&o!==void 0&&(c=c[o],Array.isArray(c)&&(c=c[0])),c){if(t>=0&&t<=e.width-r&&n>=0&&n<=e.height-i){L.bindFramebuffer(I.FRAMEBUFFER,c);let o=e.textures[s],l=o.format,u=o.type;e.textures.length>1&&I.readBuffer(I.COLOR_ATTACHMENT0+s);let d=kt(o);if(d.__formatReadable===!1)throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.`);if(d.__typeReadable===!1)throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.`);let f=I.createBuffer();I.bindBuffer(I.PIXEL_PACK_BUFFER,f),I.bufferData(I.PIXEL_PACK_BUFFER,a.byteLength,I.STREAM_READ),I.readPixels(t,n,r,i,Qe.convert(l),Qe.convert(u),0),I.bindBuffer(I.PIXEL_PACK_BUFFER,null);let p=N===null?null:R.get(N).__webglFramebuffer;L.bindFramebuffer(I.FRAMEBUFFER,p);let m=I.fenceSync(I.SYNC_GPU_COMMANDS_COMPLETE,0);return I.flush(),await Ht(I,m,4),I.bindBuffer(I.PIXEL_PACK_BUFFER,f),I.getBufferSubData(I.PIXEL_PACK_BUFFER,0,a),I.bindBuffer(I.PIXEL_PACK_BUFFER,null),I.deleteBuffer(f),I.deleteSync(m),a}throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.`)}},this.copyFramebufferToTexture=function(e,t=null,n=0){let r=2**-n,i=Math.floor(e.image.width*r),a=Math.floor(e.image.height*r),o=t===null?0:t.x,s=t===null?0:t.y;z.setTexture2D(e,0),I.copyTexSubImage2D(I.TEXTURE_2D,n,0,0,o,s,i,a),L.unbindTexture()},this.copyTextureToTexture=function(e,t,n=null,r=null,i=0,a=0){let o,s,c,l,u,d,f,p,m,h=e.isCompressedTexture?e.mipmaps[a]:e.image;if(n!==null)o=n.max.x-n.min.x,s=n.max.y-n.min.y,c=n.isBox3?n.max.z-n.min.z:1,l=n.min.x,u=n.min.y,d=n.isBox3?n.min.z:0;else{let t=2**-i;o=Math.floor(h.width*t),s=Math.floor(h.height*t),c=e.isDataArrayTexture?h.depth:e.isData3DTexture?Math.floor(h.depth*t):1,l=0,u=0,d=0}r===null?(f=0,p=0,m=0):(f=r.x,p=r.y,m=r.z);let g=Qe.convert(t.format),_=Qe.convert(t.type),v;t.isData3DTexture?(z.setTexture3D(t,0),v=I.TEXTURE_3D):t.isDataArrayTexture||t.isCompressedArrayTexture?(z.setTexture2DArray(t,0),v=I.TEXTURE_2D_ARRAY):(z.setTexture2D(t,0),v=I.TEXTURE_2D),L.activeTexture(I.TEXTURE0),L.pixelStorei(I.UNPACK_FLIP_Y_WEBGL,t.flipY),L.pixelStorei(I.UNPACK_PREMULTIPLY_ALPHA_WEBGL,t.premultiplyAlpha),L.pixelStorei(I.UNPACK_ALIGNMENT,t.unpackAlignment);let y=L.getParameter(I.UNPACK_ROW_LENGTH),b=L.getParameter(I.UNPACK_IMAGE_HEIGHT),x=L.getParameter(I.UNPACK_SKIP_PIXELS),S=L.getParameter(I.UNPACK_SKIP_ROWS),C=L.getParameter(I.UNPACK_SKIP_IMAGES);L.pixelStorei(I.UNPACK_ROW_LENGTH,h.width),L.pixelStorei(I.UNPACK_IMAGE_HEIGHT,h.height),L.pixelStorei(I.UNPACK_SKIP_PIXELS,l),L.pixelStorei(I.UNPACK_SKIP_ROWS,u),L.pixelStorei(I.UNPACK_SKIP_IMAGES,d);let w=e.isDataArrayTexture||e.isData3DTexture,T=t.isDataArrayTexture||t.isData3DTexture;if(e.isDepthTexture){let n=R.get(e),r=R.get(t),h=R.get(n.__renderTarget),g=R.get(r.__renderTarget);L.bindFramebuffer(I.READ_FRAMEBUFFER,h.__webglFramebuffer),L.bindFramebuffer(I.DRAW_FRAMEBUFFER,g.__webglFramebuffer);for(let n=0;n<c;n++)w&&(I.framebufferTextureLayer(I.READ_FRAMEBUFFER,I.COLOR_ATTACHMENT0,R.get(e).__webglTexture,i,d+n),I.framebufferTextureLayer(I.DRAW_FRAMEBUFFER,I.COLOR_ATTACHMENT0,R.get(t).__webglTexture,a,m+n)),I.blitFramebuffer(l,u,l+o,u+s,f,p,f+o,p+s,I.DEPTH_BUFFER_BIT,I.NEAREST);L.bindFramebuffer(I.READ_FRAMEBUFFER,null),L.bindFramebuffer(I.DRAW_FRAMEBUFFER,null)}else if(i!==0||e.isRenderTargetTexture||R.has(e)){let n=R.get(e),r=R.get(t);L.bindFramebuffer(I.READ_FRAMEBUFFER,k),L.bindFramebuffer(I.DRAW_FRAMEBUFFER,A);for(let e=0;e<c;e++)w?I.framebufferTextureLayer(I.READ_FRAMEBUFFER,I.COLOR_ATTACHMENT0,n.__webglTexture,i,d+e):I.framebufferTexture2D(I.READ_FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_2D,n.__webglTexture,i),T?I.framebufferTextureLayer(I.DRAW_FRAMEBUFFER,I.COLOR_ATTACHMENT0,r.__webglTexture,a,m+e):I.framebufferTexture2D(I.DRAW_FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_2D,r.__webglTexture,a),i===0?T?I.copyTexSubImage3D(v,a,f,p,m+e,l,u,o,s):I.copyTexSubImage2D(v,a,f,p,l,u,o,s):I.blitFramebuffer(l,u,l+o,u+s,f,p,f+o,p+s,I.COLOR_BUFFER_BIT,I.NEAREST);L.bindFramebuffer(I.READ_FRAMEBUFFER,null),L.bindFramebuffer(I.DRAW_FRAMEBUFFER,null)}else T?e.isDataTexture||e.isData3DTexture?I.texSubImage3D(v,a,f,p,m,o,s,c,g,_,h.data):t.isCompressedArrayTexture?I.compressedTexSubImage3D(v,a,f,p,m,o,s,c,g,h.data):I.texSubImage3D(v,a,f,p,m,o,s,c,g,_,h):e.isDataTexture?I.texSubImage2D(I.TEXTURE_2D,a,f,p,o,s,g,_,h.data):e.isCompressedTexture?I.compressedTexSubImage2D(I.TEXTURE_2D,a,f,p,h.width,h.height,g,h.data):I.texSubImage2D(I.TEXTURE_2D,a,f,p,o,s,g,_,h);L.pixelStorei(I.UNPACK_ROW_LENGTH,y),L.pixelStorei(I.UNPACK_IMAGE_HEIGHT,b),L.pixelStorei(I.UNPACK_SKIP_PIXELS,x),L.pixelStorei(I.UNPACK_SKIP_ROWS,S),L.pixelStorei(I.UNPACK_SKIP_IMAGES,C),a===0&&t.generateMipmaps===!0&&t.mipmapsAutoUpdate===!0&&I.generateMipmap(v),L.unbindTexture()},this.initRenderTarget=function(e){R.get(e).__webglFramebuffer===void 0&&z.setupRenderTarget(e)},this.initTexture=function(e){e.isCubeTexture?z.setTextureCube(e,0):e.isData3DTexture?z.setTexture3D(e,0):e.isDataArrayTexture||e.isCompressedArrayTexture?z.setTexture2DArray(e,0):z.setTexture2D(e,0),L.unbindTexture()},this.resetState=function(){j=0,M=0,N=null,L.reset(),$e.reset()},typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`,{detail:this}))}get coordinateSystem(){return Nt}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=En._getDrawingBufferColorSpace(e),t.unpackColorSpace=En._getUnpackColorSpace()}};function xd(e,t,n){let r=new vi,i=new yi(t,4),a=new yi(n,4);return r.setAttribute(`position`,new ri(e,3)),r.setAttribute(`normal`,new Si(i,4,0,!0)),r.setAttribute(`kind`,new Si(i,1,3,!1)),r.setAttribute(`color`,new Si(a,3,0,!0)),r}var Sd=e=>{try{(e?.buffer)?.transfer?.(0)}catch{}};function Cd(e){e.computeBoundingSphere();let t=function(){let e=this.array;this.array=null,Sd(e)};for(let n of[e.index,e.getAttribute(`position`),e.getAttribute(`normal`).data,e.getAttribute(`color`).data])n?.onUpload(t);return e}var wd=(e,t)=>t<65536?new ii(e,1):new ri(e instanceof Uint32Array?e:new Uint32Array(e),1),Td=class{pos=[];nor=[];col=[];knd=[];idx=[];c=new K(1,1,1);k=0;lods=[0,0];only(e,t){this.lods.push(this.idx.length/3,e),t(),this.lods.push(this.idx.length/3,0)}color(e,t=0){return this.c.setHex(e),this.k=t,this}at(e,t){return this.pos.push(e[0],e[1],e[2]),this.nor.push(t[0],t[1],t[2]),this.col.push(this.c.r,this.c.g,this.c.b),this.knd.push(this.k)-1}tri(e,t,n,r){let i=this.at(e,r);this.at(t,r),this.at(n,r),this.idx.push(i,i+1,i+2)}smooth(e,t){let n=this.at(e[0],t[0]);this.at(e[1],t[1]),this.at(e[2],t[2]),this.idx.push(n,n+1,n+2)}quad(e,t,n,r,i){let a=this.at(e,i);this.at(t,i),this.at(n,i),this.at(r,i),this.idx.push(a,a+1,a+2,a,a+2,a+3)}flat(e,t){let[n,...r]=e.map(Dd);if(n.length<3)return this;Lo.isClockWise(n)&&n.reverse(),r.forEach(e=>{Lo.isClockWise(e)||e.reverse()});let i=this.knd.length;for(let e of[n,...r].flat())this.at([e.x,t,-e.y],Ed);for(let[e,t,a]of Lo.triangulateShape(n,r))this.idx.push(i+e,i+t,i+a);return this}walls(e,t,n){return e.forEach((e,r)=>{let i=Dd(e);Lo.isClockWise(i)===(r===0)&&i.reverse(),i.forEach((e,r)=>{let a=i[(r+1)%i.length],o=a.x-e.x,s=a.y-e.y,c=Math.hypot(o,s);c<.001||this.quad([e.x,t,-e.y],[a.x,t,-a.y],[a.x,n,-a.y],[e.x,n,-e.y],[s/c,0,o/c])})}),this}ribbon(e,t,n,r=!1){let i=Od(e,t/2);for(let e=1;e<i.length;e++){let[t,r]=i[e-1],[a,o]=i[e];this.quad([r[0],n,-r[1]],[o[0],n,-o[1]],[a[0],n,-a[1]],[t[0],n,-t[1]],Ed)}if(r)for(let[r,i]of[[0,2],[e.length-2,e.length-4]]){let a=e[r]-e[i],o=e[r+1]-e[i+1];if(Math.hypot(a,o)<t*.1){this.disc(e[r],e[r+1],t/2,n);continue}let s=Math.atan2(o,a)-Math.PI/2;this.only(1,()=>this.disc(e[r],e[r+1],t/2,n,5,s,Math.PI)),this.only(2,()=>this.disc(e[r],e[r+1],t/2,n,2,s,Math.PI))}return this}disc(e,t,n,r,i=10,a=0,o=Math.PI*2){let s=this.at([e,r,-t],Ed);for(let c=0;c<=i;c++){let l=a+c/i*o;this.at([e+n*Math.cos(l),r,-(t+n*Math.sin(l))],Ed),c&&this.idx.push(s,s+c,s+c+1)}}beam(e,t,n,r){this.ribbon(e,t,r);let i=Od(e,t/2);for(let e=1;e<i.length;e++){let[t,a]=i[e-1],[o,s]=i[e],c=s[0]-a[0],l=s[1]-a[1],u=Math.hypot(c,l)||1;this.quad([a[0],n,-a[1]],[s[0],n,-s[1]],[s[0],r,-s[1]],[a[0],r,-a[1]],[l/u,0,c/u]),this.quad([o[0],n,-o[1]],[t[0],n,-t[1]],[t[0],r,-t[1]],[o[0],r,-o[1]],[-l/u,0,-c/u])}return this}box(e,t,n,r,i,a){let o=[e-n/2,t-r/2,e+n/2,t-r/2,e+n/2,t+r/2,e-n/2,t+r/2];return this.walls([o],i,a).flat([o],a)}obox(e,t,n,r,i,a,o){let s=Math.cos(i),c=Math.sin(i),l=[];for(let[i,a]of[[-n/2,-r/2],[n/2,-r/2],[n/2,r/2],[-n/2,r/2]])l.push(e+i*s-a*c,t+i*c+a*s);return this.walls([l],a,o).flat([l],o)}prism(e,t,n,r,i,a=8,o=n){for(let s=0;s<a;s++){let c=s/a*Math.PI*2,l=(s+1)/a*Math.PI*2,u=(c+l)/2,d=(n,r,i)=>[e+r*Math.cos(n),i,-(t+r*Math.sin(n))];this.quad(d(c,n,r),d(l,n,r),d(l,o,i),d(c,o,i),[Math.cos(u),0,-Math.sin(u)])}return this.disc(e,t,o,i,a),this}blend(e,t,n=Ed){let r=this.c.clone(),i=this.knd.length;e.forEach((e,r)=>{this.c.setHex(t[r]),this.at(e,n)}),this.idx.push(i,i+1,i+2,i,i+2,i+3),this.c.copy(r)}get triangles(){return this.idx.length/3}build(){let{pos:e,nor:t,col:n,knd:r,idx:i}=this,a=r.length,o=new Int16Array(a*4),s=new Uint8Array(a*4);for(let e=0;e<a;e++){for(let r=0;r<3;r++)o[4*e+r]=Math.round(t[3*e+r]*32767),s[4*e+r]=Math.round(n[3*e+r]*255);o[4*e+3]=r[e]}let c=xd(new Float32Array(e),o,s),{lods:l}=this,u=l.length>2?i.filter((e,t)=>{let n=0;for(let e=0;e<l.length&&l[e]<=t/3;e+=2)n=l[e+1];return n!==2}):i;return c.setIndex(wd(u,a)),c}},Ed=[0,1,0];function Dd(e){let t=[];for(let n=0;n<e.length;n+=2)t.push(new U(e[n],e[n+1]));return t}function Od(e,t){let n=Dd(e),r=[];for(let e=0;e<n.length;e++){let i=n[Math.max(0,e-1)],a=n[Math.min(n.length-1,e+1)],o=n[e],s=o.clone().sub(i).normalize(),c=a.clone().sub(o).normalize(),l=s.clone().add(c).normalize();l.lengthSq()<.5&&l.copy(c.lengthSq()>.5?c:s);let u=c.lengthSq()>.5?c:s,d=t*Math.min(2,1/Math.max(.2,l.dot(u)));r.push([[o.x-l.y*d,o.y+l.x*d],[o.x+l.y*d,o.y-l.x*d]])}return r}function kd(e,t,n=t/2){let r=[],i=n;for(let n=2;n<e.length;n+=2){let a=e[n]-e[n-2],o=e[n+1]-e[n-1],s=Math.hypot(a,o);for(;i<=s&&s>0;)r.push({x:e[n-2]+a*i/s,y:e[n-1]+o*i/s}),i+=t;i-=s}return r}function Ad(e,t,n=!1){let r=e.length/2,i=[];for(let a=0;a<r;a++){let o=n?(a+r-1)%r:Math.max(0,a-1),s=n?(a+1)%r:Math.min(r-1,a+1),c=e[2*a]-e[2*o],l=e[2*a+1]-e[2*o+1],u=e[2*s]-e[2*a],d=e[2*s+1]-e[2*a+1],f=Math.hypot(c,l),p=Math.hypot(u,d);f>0?(c/=f,l/=f):(c=u/(p||1),l=d/(p||1)),p>0?(u/=p,d/=p):(u=c,d=l);let m=-(l+d),h=c+u,g=Math.hypot(m,h);g<.2?(m=-d,h=u):(m/=g,h/=g);let _=t/Math.max(.45,-m*d+h*u);i.push(e[2*a]+m*_,e[2*a+1]+h*_)}return i}function jd(e){let t=0;for(let n=0;n<e.length;n+=2){let r=(n+2)%e.length;t+=e[n]*e[r+1]-e[r]*e[n+1]}return t}function Md(e,t,n,r,i,a,o,s=!1){Nd(e,t,n,r,i,()=>a,()=>o,s)}function Nd(e,t,n,r,i,a,o,s=!1,c){let l=Ad(t,n,s),u=Ad(t,r,s),d=t.length/2;for(let t=0;t<(s?d:d-1);t++){let s=(t+1)%d;if(c?.(t))continue;let f=[l[2*t],i,-l[2*t+1]],p=[l[2*s],i,-l[2*s+1]],m=[u[2*s],i,-u[2*s+1]],h=[u[2*t],i,-u[2*t+1]];r>n?e.blend([f,p,m,h],[a(t),a(s),o(s),o(t)]):e.blend([h,m,p,f],[o(t),o(s),a(s),a(t)])}}function Pd(e,t){let n=t.map(([e])=>{let t=1/0,n=1/0,r=-1/0,i=-1/0;for(let a=0;a<e.length;a+=2)t=Math.min(t,e[a]),r=Math.max(r,e[a]),n=Math.min(n,e[a+1]),i=Math.max(i,e[a+1]);return[t,n,r,i]}),r=(e,t,n)=>{let r=!1;for(let i=0,a=n.length-2;i<n.length;a=i,i+=2)n[i+1]>t!=n[a+1]>t&&e<(n[a]-n[i])*(t-n[i+1])/(n[a+1]-n[i+1])+n[i]&&(r=!r);return r},i=(e,i)=>t.some((t,a)=>e>=n[a][0]&&i>=n[a][1]&&e<=n[a][2]&&i<=n[a][3]&&t.reduce((t,n)=>t!==r(e,i,n),!1)),a=[],o=[],s=(e,t)=>{i(e,t)?o.push(e,t):(o.length>3&&a.push(o),o=[])};s(e[0],e[1]);for(let t=2;t<e.length;t+=2){let n=e[t]-e[t-2],r=e[t+1]-e[t-1],i=Math.ceil(Math.hypot(n,r)/10);for(let a=1;a<i;a++)s(e[t-2]+n*a/i,e[t-1]+r*a/i);s(e[t],e[t+1])}return o.length>3&&a.push(o),a}function Fd(e,t,n){return[16,8,0].reduce((r,i)=>r|Math.round((e>>i&255)*(1-n)+(t>>i&255)*n)<<i,0)}function Id(e){if(e.session&&!e.sessionAlive)return!0;let t=e.now-e.local;return e.local>0&&t>=0&&t<864e5&&(e.localAlive===null?t>25e3:!e.localAlive)}var Ld={small:!1,light:!1},Rd=`ewr-run`,zd=`ewr-light`,Bd=`sessionStorage`,Vd=`localStorage`;function Hd(e,t,n){try{if(n===void 0)return window[e].getItem(t)||``;n===null?window[e].removeItem(t):window[e].setItem(t,n)}catch{}return``}async function Ud(){let e=new URLSearchParams(location.search),t=Date.now(),n=`${t}:${Math.random().toString(36).slice(2,8)}`,r=`#${Rd}`,i=Hd(Bd,Rd)||(location.hash===r?Rd:``),a=Hd(Vd,Rd),o=await navigator.locks?.query().then(e=>(e.held??[]).map(e=>e.name),()=>null)??null,s=Id({session:!!i,sessionAlive:o&&o.includes(i),local:parseInt(a)||0,localAlive:o&&o.includes(a),now:t});Ld.small=innerWidth<700||matchMedia(`(pointer: coarse)`).matches;let c=()=>Hd(Vd,zd,`${Date.now()}`);e.has(`full`)?Hd(Vd,zd,null):s&&Ld.small&&c(),Ld.light=!e.has(`full`)&&(e.has(`light`)||s||t-(parseInt(Hd(Vd,zd))||0)<6048e5);let l=e=>{if(Hd(Bd,Rd,e?n:null),e?Hd(Bd,Rd)!==n:location.hash===r)try{history.replaceState(history.state,``,e?r:location.pathname+location.search)}catch{}},u=()=>{Hd(Vd,Rd)===n&&Hd(Vd,Rd,null)};return navigator.locks?.request(n,()=>new Promise(()=>{})).catch(()=>{}),l(!0),Hd(Vd,Rd,n),addEventListener(`pagehide`,()=>{l(!1),u()}),document.addEventListener(`visibilitychange`,()=>{document.hidden?(l(!1),u()):l(!0)}),{shown:()=>setTimeout(u,1e4),restart:()=>{c(),l(!1),u(),e.delete(`full`),e.set(`light`,`1`),location.replace(`?${e}`)}}}var Wd=e=>new Yi(new Float32Array(e*16),e*4,1,je,Ce),Gd=new ca,Kd=new Hn,qd=e=>Gd.setFromProjectionMatrix(Kd.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse)),Jd=class extends Ki{isBatchedMesh=!0;_colorsTexture=null;_multiDrawStarts;_multiDrawCounts;_multiDrawCount=0;_indirectTexture;_matricesTexture;ids;wide=4;constructor(e,t,n,r){super(e,t),this.frustumCulled=!1,this._multiDrawStarts=new Int32Array(n),this._multiDrawCounts=new Int32Array(n),this._indirectTexture=new Yi(this.ids=new Uint32Array(n),n,1,Pe,Se),this._indirectTexture.needsUpdate=!0,r||(r=Wd(1),r.image.data.set([1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1]),r.needsUpdate=!0),this._matricesTexture=r,this.wide=e.index?.array.BYTES_PER_ELEMENT??4}reset(){this._multiDrawCount=0}draw(e,t,n=0){let r=this.wide=this.geometry.index?.array?.BYTES_PER_ELEMENT??this.wide,i=this._multiDrawStarts,a=this._multiDrawCounts,o=this._multiDrawCount;o&&this.ids[o-1]===n&&i[o-1]+a[o-1]*r===e*r?a[o-1]+=t:(o=this._multiDrawCount++,i[o]=e*r,a[o]=t,this.ids[o]!==n&&(this.ids[o]=n,this._indirectTexture.needsUpdate=!0))}},Y=0xff00ff,Yd=65535,Xd=0xffff00,Zd=0,Qd=1,$d=2;function ef(e,t,n){let r=new Uint8Array(n.length/3);for(let i=0;i<r.length;i++){let a=3*n[3*i],o=3*n[3*i+1],s=3*n[3*i+2],c=e[o]-e[a],l=e[o+1]-e[a+1],u=e[o+2]-e[a+2],d=e[s]-e[a],f=e[s+1]-e[a+1],p=e[s+2]-e[a+2],m=l*p-u*f,h=u*d-c*p,g=c*f-l*d,_=Math.sqrt(m*m+h*h+g*g)||1,v=(m*t[a]+h*t[a+1]+g*t[a+2])/_;r[i]=v<.99?Qd:h/_>.999?Zd:Math.abs(h/_)<.004?$d:Qd}return r}function X(e,t,n){let r=new Td;e(r);let{pos:i,nor:a,col:o,knd:s}=r,c=s.length,l=new Uint8Array(c*3),u=new Uint8Array(c);for(let e=0;e<c;e++){let t=o[3*e],n=o[3*e+1],r=o[3*e+2];u[e]=t===1&&n===0&&r===1?1:t===0&&n===1&&r===1?2:t===1&&n===1&&r===0?3:0;for(let t=0;t<3;t++)l[3*e+t]=Math.round(o[3*e+t]*255)}return{n:c,pos:Float32Array.from(i),nor:Float32Array.from(a),col:l,slot:u,kind:Uint8Array.from(s),idx:Uint16Array.from(r.idx),face:ef(i,a,r.idx),...t!==void 0&&{far:t&&X(t)},...n!==void 0&&{wide:n&&X(n)}}}var tf=new Map,nf=new K,rf=e=>{let t=tf.get(e);return t||(nf.setHex(e),tf.set(e,t=[nf.r,nf.g,nf.b].map(e=>Math.round(e*255)))),t},af=16,of=9,sf=(e,t)=>Math.floor((Math.atan2(t,e)/Math.PI+1)*(af/2))%af,cf=null,lf=()=>cf??=Uint8Array.from({length:65536},(e,t)=>sf((t>>8)-(t>>15)*256,(t&255)-(t>>7&1)*256)),uf=class{n=0;t=0;cap=0;capT=0;pos=new Float32Array;nk=new Int16Array;col=new Uint8Array;idx=new Uint32Array;cls=new Uint8Array;lod=new Uint8Array;turn=lf();get triangles(){return this.t}drop(){for(let e of[this.pos,this.nk,this.col,this.idx,this.cls,this.lod])Sd(e)}room(e,t){let n=(e,t)=>(t.set(e),Sd(e),t);if(this.n+e>this.cap){let t=this.cap=Math.max(2048,Math.ceil((this.n+e)*1.7));this.pos=n(this.pos,new Float32Array(t*3)),this.nk=n(this.nk,new Int16Array(t*4)),this.col=n(this.col,new Uint8Array(t*4))}if(this.t+t>this.capT){let e=this.capT=Math.max(1024,Math.ceil((this.t+t)*1.7));this.idx=n(this.idx,new Uint32Array(e*3)),this.cls=n(this.cls,new Uint8Array(e)),this.lod=n(this.lod,new Uint8Array(e))}}add(e,t,n,r=0,i=0,a=1,o=a,s=a,c=0,l=0,u=0){let d=e.face.length,f=this.n;this.room(e.n,d);let p=Math.cos(i),m=Math.sin(i),h=[null,rf(c),rf(l),rf(u)],{pos:g,nk:_,col:v,idx:y,cls:b,turn:x}=this;for(let i=0,c=f;i<e.n;i++,c++){let l=e.pos[3*i]*a,u=-e.pos[3*i+2]*o;g[3*c]=t+l*p-u*m,g[3*c+1]=r+e.pos[3*i+1]*s,g[3*c+2]=-(n+l*m+u*p);let d=e.nor[3*i]/a,f=e.nor[3*i+1]/s,y=-e.nor[3*i+2]/o,b=127/(Math.sqrt(d*d+f*f+y*y)||1);_[4*c]=Math.trunc((d*p-y*m)*b)*258,_[4*c+1]=Math.trunc(f*b)*258,_[4*c+2]=Math.trunc(-(d*m+y*p)*b)*258,_[4*c+3]=e.kind[i];let x=h[e.slot[i]];x?(v[4*c]=x[0],v[4*c+1]=x[1],v[4*c+2]=x[2]):(v[4*c]=e.col[3*i],v[4*c+1]=e.col[3*i+1],v[4*c+2]=e.col[3*i+2])}for(let t=0,n=this.t;t<d;t++,n++){let r=f+e.idx[3*t];y[3*n]=r,y[3*n+1]=f+e.idx[3*t+1],y[3*n+2]=f+e.idx[3*t+2],b[n]=e.face[t]<$d?e.face[t]:2+x[_[4*r]&65280|_[4*r+2]>>8&255]}this.n+=e.n,this.t+=d}corner(e,t){this.room(1,0);let n=this.n++;for(let r=0;r<3;r++)this.pos[3*n+r]=e.pos[3*t+r],this.nk[4*n+r]=Math.round(e.nor[3*t+r]*32767),this.col[4*n+r]=Math.round(e.col[3*t+r]*255);return this.nk[4*n+3]=e.knd[t],n}triangle(e,t,n,r,i){this.room(0,1);let a=this.t++;this.lod[a]=i,this.idx[3*a]=e,this.idx[3*a+1]=t,this.idx[3*a+2]=n,this.cls[a]=r<$d?r:2+this.turn[this.nk[4*e]&65280|this.nk[4*e+2]>>8&255]}walled(){let{t:e,cls:t,idx:n}=this,r=new Uint32Array(35);for(let n=0;n<e;n++){let e=t[n];r[e+1]++,e>1&&r[e+1+af]++}for(let e=1;e<r.length;e++)r[e]+=r[e-1];let i=r.slice(),a=new Uint32Array(r[34]*3),o=(e,t)=>{let r=3*i[e]++;a[r]=n[3*t],a[r+1]=n[3*t+1],a[r+2]=n[3*t+2]};for(let n=0;n<e;n++){let e=t[n];o(e,n),e>1&&o(e+af,n)}return{all:a,at:r}}layered(){let{t:e,idx:t,pos:n,lod:r}=this,i=new Uint32Array(e*3),a=new Map,o=new Uint32Array(3);for(let i=0;i<e;i++){let e=[1,0,2][r[i]]*1e7+Math.round(Math.max(n[3*t[3*i]+1],n[3*t[3*i+1]+1],n[3*t[3*i+2]+1])*1e3),s=a.get(e);s?s.push(i):a.set(e,[i]),o[r[i]]++}let s=0;for(let e of[...a.keys()].sort((e,t)=>t-e))for(let n of a.get(e))i.set(t.subarray(3*n,3*n+3),s),s+=3;return{all:i,at:o}}},df=e=>{for(;;){let t=e.next();if(t.done)return t.value}};function*ff(e,t,n,r){let i=[];for(let n of e)i.push(t(n)),yield;let a=0,o=0;for(let t=0;t<e.length;t++)a+=e[t].n,o+=i[t].all.length;let s=new Float32Array(a*3),c=new Int16Array(a*4),l=new Uint8Array(a*4),u=new Uint32Array(o),d=[],f=[];a=o=0;for(let t=0;t<e.length;t++){let n=e[t],{all:r}=i[t];s.set(n.pos.subarray(0,n.n*3),a*3),c.set(n.nk.subarray(0,n.n*4),a*4),l.set(n.col.subarray(0,n.n*4),a*4);for(let e of r)u[o++]=e+a;f.push(new zr().setFromArray(n.pos.subarray(0,n.n*3))),d.push(o-r.length),a+=n.n,n.drop(),Sd(r),e[t]=i[t].all=null,yield}let p=xd(s,c,l);p.setIndex(wd(u,a)),p.index.array!==u&&Sd(u),Ld.small&&!Ld.light&&Cd(p);let m=new Jd(p,n,2*e.length),h=i.map(e=>e.at);m.receiveShadow=!0;let g=(e,t)=>{let n=qd(e);m.reset(),h.forEach((i,a)=>{n.intersectsBox(f[a])&&r(e,i,(e,t)=>{t>e&&m.draw(d[a]+3*e,3*(t-e))},t)})};return m.onBeforeRender=(e,t,n)=>g(n,!1),m.onBeforeShadow=(e,t,n,r)=>g(r,!0),m}var pf=-1150,mf=-7550,hf=11400,gf=8700,_f=(e,t)=>Math.max(0,Math.min(t-1,Math.floor(e))),vf=class{parts=[];nx;ny;constructor(e=1,t=1){this.nx=e,this.ny=t}cell(e,t){return _f((e-pf)/hf*this.nx,this.nx)+this.nx*_f((t-mf)/gf*this.ny,this.ny)}at(e,t){return this.parts[this.cell(e,t)]??=new uf}get triangles(){return this.parts.reduce((e,t)=>e+t.triangles,0)}take(){let e=this.parts.filter(Boolean);return this.parts=[],e}add=(e,t,n,...r)=>this.at(t,n).add(e,t,n,...r);pour(e){let t=ef(e.pos,e.nor,e.idx),n=e.pos,{lods:r}=e,i=e.knd.length,a=new Uint16Array(i),o=new Int32Array(i),s=new Map,c=0,l=0;for(let u=0;u<t.length;u++){for(;l<r.length&&r[l]<=u;)c=r[l+1],l+=2;let[d,f,p]=[e.idx[3*u],e.idx[3*u+1],e.idx[3*u+2]],m=this.cell((n[3*d]+n[3*f]+n[3*p])/3,-(n[3*d+2]+n[3*f+2]+n[3*p+2])/3),h=this.parts[m]??=new uf,g=t=>{if(!a[t])return a[t]=m+1,o[t]=h.corner(e,t);if(a[t]===m+1)return o[t];let n=s.get(m*i+t);return n===void 0&&s.set(m*i+t,n=h.corner(e,t)),n};h.triangle(g(d),g(f),g(p),t[u],c)}return Sd(a),Sd(o),this}build(e,t=!0){return df(this.slowly(e,t))}*slowly(e,t=!0){let n=this.take();if(!n.length)return[];let r=yield*ff(n,e=>e.walled(),e,(e,t,n,r)=>{let i=e.matrixWorld.elements,a=(sf(i[8]*(r?-1:1),i[10]*(r?-1:1))+af-af/4)%af;n(r?t[1]:0,t[2]),n(t[2+a],t[2+a+of])});return r.castShadow=t,[r]}ground(e,t){let n=this.take();return n.length?[df(ff(n,e=>e.layered(),e,(e,[n,r,i],a)=>{t()?a(i,i+n+r):a(0,i+n)}))]:[]}},yf=(e,t)=>t===2?e:t===1||e.wide===void 0?e.far===void 0?e:e.far:e.wide,bf=class{kits=[];nums=[];fine=[];small;constructor(){let e=()=>{this.fine[this.fine.length-1]=!0};this.small={add:(...t)=>{this.add(...t),e()},draw:(t,n,r)=>{this.draw(t,n,r),e()}}}add=(e,t,n,r=0,i=0,a=1,o=a,s=a,c=0,l=0,u=0,d=!1)=>{this.kits.push(e),this.fine.push(!1),this.nums.push(t,n,r,i,a,o,s,c,l,u,+!!d)};draw(e,t,n){this.add(X(n),e,t,0,0,1,1,1,0,0,0,!0)}bake(e,t){let n=0,{kits:r,nums:i,fine:a}=this;return()=>{for(let o=Math.min(r.length,n+600);n<o;n++){let o=yf(r[n],e),s=11*n;if(!o||e===0&&a[n])continue;let c=i[s],l=i[s+1];i[s+10]?t.at(c,l).add(o,0,0):t.at(c,l).add(o,c,l,i[s+2],i[s+3],i[s+4],i[s+5],i[s+6],i[s+7],i[s+8],i[s+9])}return n<r.length}}};function Z(e,t,n){let[r,i,a]=t,o=[i[0]-r[0],i[1]-r[1],i[2]-r[2]],s=[a[0]-r[0],a[1]-r[1],a[2]-r[2]],c=[o[1]*s[2]-o[2]*s[1],o[2]*s[0]-o[0]*s[2],o[0]*s[1]-o[1]*s[0]],l=Math.hypot(c[0],c[1],c[2])||1,u=c[0]*n[0]+c[1]*n[1]+c[2]*n[2]<0?-1/l:1/l,d=u<0?[...t].reverse():t,f=[c[0]*u,c[2]*u,-c[1]*u],p=d.map(([e,t,n])=>[e,n,-t]);for(let t=2;t<p.length;t++)e.tri(p[0],p[t-1],p[t],f)}function xf(e,t,n,r,i,a,o,s=0,c=0){let l=[[-t/2,s-n/2,a],[t/2,s-n/2,a],[t/2,s+n/2,a],[-t/2,s+n/2,a]],u=[[-r/2,s+c-i/2,o],[r/2,s+c-i/2,o],[r/2,s+c+i/2,o],[-r/2,s+c+i/2,o]];[[0,-1,0],[1,0,0],[0,1,0],[-1,0,0]].forEach((t,n)=>{let r=(n+1)%4;Z(e,[l[n],l[r],u[r],u[n]],t)})}var Q=(e,t)=>t[Math.floor(e()*t.length)];function Sf(e,t,n){let r=(e,[t,r])=>{let i=e/n*Math.PI*2;return[t*Math.cos(i),r,t*Math.sin(i)]},i=(t[0][1]+t[t.length-1][1])/2-.6,a=e=>{let t=Math.hypot(e[0],e[1]-i,e[2])||1;return[e[0]/t,(e[1]-i)/t,e[2]/t]};for(let i=1;i<t.length;i++)for(let o=0;o<n;o++){let n=r(o,t[i-1]),s=r(o+1,t[i-1]),c=r(o+1,t[i]),l=r(o,t[i]);t[i-1][0]>0&&e.smooth([n,l,s],[n,l,s].map(a)),t[i][0]>0&&e.smooth([s,l,c],[s,l,c].map(a))}}var Cf=(e,t)=>{e.color(9071178,8);for(let n=0;n<3;n++){let r=n/3*6.283,i=(n+1)/3*6.283;Z(e,[[.35*Math.cos(r),.35*Math.sin(r),0],[.35*Math.cos(i),.35*Math.sin(i),0],[0,0,t]],[Math.cos((r+i)/2),Math.sin((r+i)/2),0])}},wf=[X(e=>{Cf(e,4),e.color(Y,8),Sf(e,[[1.7,1.7],[3,4],[0,7.4]],5)},e=>{e.color(Y,8),Sf(e,[[2.75,2.2],[0,7.4]],5)}),X(e=>{e.color(Y,8),Sf(e,[[2.5,.9],[2.7,3.6],[0,6.8]],4)},e=>{e.color(Y,8),Sf(e,[[2.8,1.4],[0,6.8]],4)}),X(e=>{e.color(Y,8),Sf(e,[[2.5,.7],[0,8.4]],5)},e=>{e.color(Y,8),Sf(e,[[2.5,.7],[0,8.4]],4)}),X(e=>{e.color(Y,8),Sf(e,[[1.1,.8],[1.6,4],[0,9.6]],4)},e=>{e.color(Y,8),Sf(e,[[1.55,1.2],[0,9.6]],4)})],Tf=X(e=>{e.color(Y,8),Sf(e,[[1.6,.1],[0,2]],5)}),Ef=X(e=>{e.color(Y,8),Sf(e,[[.9,0],[0,2.6]],3)}),Df=[8365927,9418099,7314018,0x9cbb74,8825183,7905914,0xa9b86c],Of=[0xd9a253,0xcf7f4a,0xb9653f,0xe0b864],kf=4016724,Af=2829615,jf=(e,t,n,r,i)=>{e.color(Af,8);for(let a of[-t,t])Z(e,[[a,n,0],[a,r,0],[a,r,i],[a,n,i]],[a,0,0])};function Mf(e,t){jf(e,.9,-1.95,1.95,.4),e.color(t,8).walls([[-.95,-2.3,.95,-2.3,.95,2.3,-.95,2.3]],.36,.95).flat([[-.95,-2.3,.95,-2.3,.95,2.3,-.95,2.3]],.95),e.color(kf,8),xf(e,1.84,3,1.5,1.7,.95,1.55,-.45,-.1),e.color(t,8).flat([[-.75,-1.4,.75,-1.4,.75,.3,-.75,.3]],1.55)}X(e=>Mf(e,Y));function Nf(e,t){jf(e,.95,-2.3,2.4,.46),e.color(t,8).box(0,-.5,2,4.6,.4,2.3).box(0,2.3,1.96,1.1,.4,1.15),e.color(kf,8),Z(e,[[-.9,1.8,2.2],[.9,1.8,2.2],[.9,2.45,1.15],[-.9,2.45,1.15]],[0,1,.5])}X(e=>Nf(e,Y));function Pf(e,t,n){jf(e,1.24,-7.9,-4.9,1),jf(e,1.18,2.6,6.6,.95),e.color(4868165,8);for(let t of[-1,1])Z(e,[[t,-4.9,.7],[t,2.6,.7],[t,2.6,1.15],[t,-4.9,1.15]],[t,0,0]);e.color(t,8).box(0,-2.4,2.6,11.6,1.15,4),e.color(n,8).box(0,5.3,2.4,2.2,.6,3.2).box(0,6.75,2.2,.9,.6,1.8),e.color(kf,8),Z(e,[[-1,6.42,2.95],[1,6.42,2.95],[1,6.42,1.95],[-1,6.42,1.95]],[0,1,0])}var Ff=X(e=>Pf(e,Y,Yd),e=>{e.color(Y,8).box(0,-2.4,2.6,11.6,.4,4).color(Yd,8).box(0,5.5,2.4,2.6,.4,3.2)});function If(e,t){jf(e,1.24,-4.9,4.9,.55),e.color(t,8).box(0,0,2.6,12,.5,3.2),e.color(kf,8).walls([[-1.34,-5.2,1.34,-5.2,1.34,6.04,-1.34,6.04]],1.6,2.6),e.color(0xf4f0e6,8).box(0,-2.5,1.6,3,3.2,3.6)}X(e=>If(e,Y));var Lf=X(e=>{e.color(4868165,8).walls([[-1.2,-6,1.2,-6,1.2,6,-1.2,6]],.3,1).color(Y,8).walls([[-1.3,-6.5,1.3,-6.5,1.3,6.5,-1.3,6.5]],1,4).flat([[-1.3,-6.5,1.3,-6.5,1.3,6.5,-1.3,6.5]],4)},void 0,e=>{e.color(Y,8).box(0,0,2.6,13,.3,4)}),Rf=X(e=>{e.color(Y,8).box(0,0,1,1,0,1)}),zf=X(e=>{e.color(Y,8).box(0,0,1,1,0,1)},void 0,null),Bf=[0xf6f3ea,0xf6f3ea,0xdfe0dd,0xb9bec0,9278618,4936280,3356991,4155020,0xb5493c,8206902,5208680,0xd8cbb0,0xc9a24f],Vf=[0xbd4e3a,4095910,0xefe9db,0xd98c36,3963490,2905722,5729144,0xb86442],Hf=e=>()=>(e=Math.imul(e,1664525)+0x3c6ef35f>>>0,e/4294967296),Uf=1024,Wf=2048,Gf=4096,Kf=8192,qf=[-1900,-7550,10400,1900],Jf=(e,t)=>e>qf[0]&&t>qf[1]&&e<qf[2]&&t<qf[3];function Yf(e,t,n){let r=!1;for(let i=0,a=n.length-2;i<n.length;a=i,i+=2)n[i+1]>t!=n[a+1]>t&&e<(n[a]-n[i])*(t-n[i+1])/(n[a+1]-n[i+1])+n[i]&&(r=!r);return r}var Xf=(e,t,n)=>Yf(e,t,n[0])&&!n.slice(1).some(n=>Yf(e,t,n));function Zf(e,t,n,r=!1){let i=1/0,a=0,o=0,s=0,c=n.length;for(let l=0;l<(r?c:c-2);l+=2){let r=(l+2)%c,u=n[r]-n[l],d=n[r+1]-n[l+1],f=Math.max(0,Math.min(1,((e-n[l])*u+(t-n[l+1])*d)/(u*u+d*d||1))),p=e-n[l]-u*f,m=t-n[l+1]-d*f,h=p*p+m*m;h<i&&(i=h,a=l,o=n[l]+u*f,s=n[l+1]+d*f)}let l=(a+2)%c;return{d:Math.sqrt(i),i:a,a:Math.atan2(n[l+1]-n[a+1],n[l]-n[a]),x:o,y:s}}var Qf=(e,t,n)=>Math.min(...n.map(n=>Zf(e,t,n,!0).d));function $f(e){let t=0;for(let n=0;n<e.length;n+=2){let r=(n+2)%e.length;t+=e[n]*e[r+1]-e[r]*e[n+1]}return t/2}function ep(e){let t=null,n=1/0;for(let r=0;r<e.length;r+=2){let i=(r+2)%e.length,a=Math.atan2(e[i+1]-e[r+1],e[i]-e[r]),o=Math.cos(a),s=Math.sin(a),c=1/0,l=-1/0,u=1/0,d=-1/0;for(let t=0;t<e.length;t+=2){let n=e[t]*o+e[t+1]*s,r=e[t+1]*o-e[t]*s;c=Math.min(c,n),l=Math.max(l,n),u=Math.min(u,r),d=Math.max(d,r)}let f=l-c,p=d-u,m=(c+l)/2,h=(u+d)/2;f*p<n-1e-6&&(n=f*p,t={x:m*o-h*s,y:m*s+h*o,a:f>=p?a:a+Math.PI/2,w:Math.max(f,p),d:Math.min(f,p)})}return t}function tp(e,t,n=0,r=t/2){let i=[],a=r;for(let r=2;r<e.length;r+=2){let o=e[r]-e[r-2],s=e[r+1]-e[r-1],c=Math.hypot(o,s);if(c===0)continue;let l=o/c,u=s/c;for(;a<=c;a+=t)i.push({x:e[r-2]+l*a-u*n,y:e[r-1]+u*a+l*n,a:Math.atan2(s,o)});a-=c}return i}var np=class{cell;w;h;x0;y0;bits;constructor(e,t=4){this.cell=t,this.x0=e[0],this.y0=e[1],this.w=Math.ceil((e[2]-e[0])/t),this.h=Math.ceil((e[3]-e[1])/t),this.bits=new Uint16Array(this.w*this.h)}get(e,t){let n=Math.floor((e-this.x0)/this.cell),r=Math.floor((t-this.y0)/this.cell);return n<0||r<0||n>=this.w||r>=this.h?Wf:this.bits[r*this.w+n]}works(e,t){return(this.get(e,t)&Gf)!==0}poly(e,t){let n=1/0,r=-1/0;for(let t=1;t<e[0].length;t+=2)n=Math.min(n,e[0][t]),r=Math.max(r,e[0][t]);let i=Math.max(0,Math.round((n-this.y0)/this.cell)),a=Math.min(this.h,Math.round((r-this.y0)/this.cell)),o=[];for(let n=i;n<a;n++){let r=this.y0+(n+.5)*this.cell;o.length=0;for(let t of e)for(let e=0,n=t.length-2;e<t.length;n=e,e+=2)t[e+1]>r!=t[n+1]>r&&o.push((t[n]-t[e])*(r-t[e+1])/(t[n+1]-t[e+1])+t[e]);o.sort((e,t)=>e-t);for(let e=0;e+1<o.length;e+=2){let r=Math.max(0,Math.round((o[e]-this.x0)/this.cell)),i=Math.min(this.w,Math.round((o[e+1]-this.x0)/this.cell));for(let e=r;e<i;e++)this.bits[n*this.w+e]|=t}}return this}line(e,t,n){let r=t/2;for(let t=2;t<e.length;t+=2){let i=e[t]-e[t-2],a=e[t+1]-e[t-1],o=Math.hypot(i,a)||1,s=i/o*r,c=a/o*r,l=e[t-2]-s,u=e[t-1]-c,d=e[t]+s,f=e[t+1]+c;this.poly([[l-c,u+s,d-c,f+s,d+c,f-s,l+c,u-s]],n)}return this}box(e,t,n,r,i,a){let o=Math.cos(i),s=Math.sin(i),c=[];for(let[i,a]of[[-n,-r],[n,-r],[n,r],[-n,r]])c.push(e+(i*o-a*s)/2,t+(i*s+a*o)/2);return this.poly([c],a)}free(e,t,n,r,i,a){let o=Math.cos(i),s=Math.sin(i),c=Math.max(1,Math.ceil(n/this.cell)),l=Math.max(1,Math.ceil(r/this.cell));for(let i=0;i<=c;i++)for(let u=0;u<=l;u++){let d=(i/c-.5)*n,f=(u/l-.5)*r;if(this.get(e+d*o-f*s,t+d*s+f*o)&a)return!1}return!0}},rp=new WeakMap;function ip(e){let t=rp.get(e);if(t)return t;let n=new np(e.meta.box);rp.set(e,n),e.industrial?.forEach(e=>n.poly(e,Gf)),e.airfield.forEach(e=>n.poly(e,8)),e.green.forEach(e=>n.poly(e,64)),e.marsh.forEach(e=>n.poly(e,128)),e.lots.forEach(e=>n.poly(e,32)),e.water.forEach(e=>n.poly(e,4)),e.apron.forEach(e=>n.poly(e,256)),e.buildings.forEach(e=>n.poly(e.p,2));for(let t of[`major`,`mid`,`minor`])for(let r of e.roads[t])n.line(r.p,r.w*1.15+2,1);e.rail.forEach(e=>n.line(e,7,16)),e.guideway.forEach(e=>n.line(e,8,16)),e.taxi.forEach(e=>n.line(e,60,256));for(let t of e.runways)n.line([t.ends[0].x,t.ends[0].y,t.ends[1].x,t.ends[1].y],t.widthM+30,256);return n}function ap(e){let t=new np(e.meta.box,16);e.taxi.forEach(e=>t.line(e,240,Uf));for(let n of e.runways)t.line([n.ends[0].x,n.ends[0].y,n.ends[1].x,n.ends[1].y],n.widthM+300,Uf);return t}function op(e){e.color(Y,8);for(let t of[-11,11]){for(let n of[-13,13])e.box(t,n,2.6,2.6,0,64);e.box(t,0,1.8,26,22,25).box(t,0,1.8,26,60,64)}for(let t of[-13,13])e.box(0,t,22,1.8,40,43).box(0,t,22,1.8,60,63);for(let t of[-4,4])e.box(t,-18,1.8,128,64,67.5);for(let t=-78;t<48;t+=14)e.box(0,t,9,1,66,67.5);for(let t of[-9,9])Z(e,[[t,-14,64],[t,-11,64],[t*.25,-8,98],[t*.25,-10,98]],[t,0,0]),Z(e,[[t,14,64],[t,11,64],[t*.25,-8,98],[t*.25,-6,98]],[t,0,0]),Z(e,[[t,-14,64],[t,-11,64],[t*.25,-8,98],[t*.25,-10,98]],[-t,0,0]),Z(e,[[t,14,64],[t,11,64],[t*.25,-8,98],[t*.25,-6,98]],[-t,0,0]);e.box(0,-8,6,2.4,96,99),e.color(7172210,8);for(let[t,n]of[[-76,66],[-44,66],[42,66]])for(let r of[-3,3])for(let i of[-1,1])Z(e,[[r,-8,98],[r,-8,96.8],[r,t,n+.6],[r,t,n+1.8]],[i,0,0]);for(let t of[-11,11])for(let n of[-13,13])e.box(t,n,8,3.4,0,2.2);e.color(0xf2e8d6,8).box(0,24,12,16,67.5,76).color(4016724,8).box(0,-38,5,5,58,63)}var sp=X(e=>{op(e),e.color(Y,8);for(let t of[-11,11])for(let n of[-1,1])Z(e,[[t+n*.7,-12,26],[t+n*.7,-10,26],[t+n*.7,12,60],[t+n*.7,10,60]],[n,0,0]);for(let t of[-11,11])e.box(t,-13,3.6,3.6,0,6).box(t,13,3.6,3.6,0,6);e.color(0xe9e2d1,8);for(let t of[-6.4,6.4]){e.box(t,-18,1.5,124,66,66.5),e.box(t*1.1,-18,.25,124,68.6,68.9);for(let n=-78;n<=42;n+=8)e.box(t*1.1,n,.25,.25,66.5,68.6)}e.color(Y,8);for(let t=0;t<8;t++){let n=5+t*7.3,[r,i]=t%2?[10.2,15.8]:[15.8,10.2];for(let t of[-1,1])Z(e,[[13.2+t*.6,r,n],[13.2+t*.6,r,n+1],[13.2+t*.6,i,n+8.3],[13.2+t*.6,i,n+7.3]],[t,0,0]);e.box(13,i,2.2,2.4,n+7.3,n+7.9)}e.color(0xcfc6b2,8).box(0,24,13,17,76,77).color(7172210,8);for(let t of[-6.1,6.1])e.box(t,24,.2,9,70,73.5);e.color(3817282,8).box(0,-46,9.4,8,67.5,69.6);for(let t of[-2.6,2.6])for(let n of[-47.2,-44.8])e.box(t,n,.28,.28,45,67);e.color(0xe0a93a,8).box(0,-46,12.4,2.4,44,45.2).color(Yd,8).box(0,-46,12,2.4,41.2,44)},op);function cp(e,t,n,r,i,a,o=3.6){let s=n/2+.12,c=r/2+.12,l=[-s,t-c,s,t-c,s,t+c,-s,t+c];e.color(4016724,13);for(let t=i;t+o<=a+.01;t+=o)e.walls([l],t+1.1,t+2.5)}function lp(e,t,n,r,i){e.color(0xe4ddcc,12).box(0,t,r,5.6,i-.9,i).color(0xf7f1e3,12).box(0,t,n,8.4,i,i+5);for(let n of[-1,1])e.box(n*(r/2-1.4),t,2.8,5.6,i,i+2.6);cp(e,t,n,8.4,i+.4,i+4.2,3.6),e.color(0xe4ddcc,12).box(0,t,n+1.4,9.4,i+5,i+5.6).color(6120552,12).box(0,t-1,1.2,1.2,i+5.6,i+14).box(0,t-1,7,.8,i+10,i+10.8).box(0,t-1,4,.8,i+12.4,i+13),e.color(0xfaf6ec,12).prism(n*.28,t-1,1.5,i+5.6,i+8,8,.9)}function up(e,t,n,r=1,i=n,a=0xe8a23c){let o=Hf(t),s=r,c=[[0,122],[13,100],[20,72],[20,-104],[16,-118],[-16,-118],[-20,-104],[-20,72],[-13,100]].flatMap(([e,t])=>[e*s,t*s]);e.color(9191222,12).walls([c],-.5,3.5*s).color(n,12).walls([c],3.5*s,15*s).color(7764600,12).flat([c],15*s),e.color(0xf7f1e3,12).box(0,-74*s,36*s,11*s,15*s,52*s).box(0,-74*s,44*s,7*s,48*s,54*s).color(4016724,12).box(0,-70.5*s,34*s,5*s,48.5*s,51.5*s),e.color(i,12).box(0,-90*s,10*s,9*s,15*s,46*s).color(a,12).box(0,-90*s,10.4*s,9.4*s,38*s,42*s);for(let t=-54;t<84;t+=14.5){let n=t>66?3:5,r=1+o()*3.2;for(let i=0;i<n;i++){let a=Math.max(1,Math.round(r+o()*1.6-.5));e.color(Q(o,Vf),12).box((i-(n-1)/2)*7.2*s,t*s,6.8*s,13.4*s,15*s,(15+a*5.4)*s)}}for(let t=0;t<4;t++)e.color(Q(o,Vf),12).box((t-1.5)*7.2*s,-106*s,6.8*s,12*s,15*s,(20+o()*8)*s)}function dp(e,t,n,r=1,i=n,a=0xe8a23c){let o=Hf(t),s=r,c=[[0,122],[7,113],[13,100],[18,84],[20,68],[20,-104],[16,-118],[-16,-118],[-20,-104],[-20,68],[-18,84],[-13,100],[-7,113]].flatMap(([e,t])=>[e*s,t*s]);e.color(9191222,12).walls([c],-.5,3.5*s).color(n,12).walls([c],3.5*s,15*s).color(7035474,12).flat([c],15*s);let l=[0,123,7.3,113,13.4,100,14.6,96,-14.6,96,-13.4,100,-7.3,113];e.color(n,12).walls([l],14,19.5).color(7035474,12).flat([l.map((e,t)=>t%2?(e-105)*.9+104.6:e*.9)],19.6).color(Fd(n,0xffffff,.22),12).flat([l],19.5),e.color(0xc9c4b6,12).box(-4,106,3,3.4,19.6,21.6).box(4,106,3,3.4,19.6,21.6).color(0xf0e9d8,12).box(0,112,1.3,1.3,19.6,33).box(0,97,27,1.2,19.5,23),e.color(0xf7f1e3,12).box(0,-74,33,11,15,48),cp(e,-74,33,11,18.4,47.4),lp(e,-73.4,30,43,48);for(let t of[-1,1])e.color(0xd9682c,12).box(t*18.2,-74,3,8.5,21.5,24.6).color(0xe4ddcc,12).box(t*18,-74,3.4,10,18.6,19.2);e.color(0xe9e2d1,12).box(0,-91,22,11,15,27).color(i,12).box(0,-91,11,9,27,46).color(a,12).box(0,-91,11.4,9.4,37,42).color(2764080,12).box(0,-91,9,7,46,47.2);for(let t of[-2.4,.4,2.8])e.box(t,-91,1.3,1.6,47.2,50);let u=3.6,d=13.2,f=2.75,p=16.4,m=[...Array.from({length:10},(e,t)=>-55+t*14.6),-106.5],h=m.map((e,t)=>{let n=e>85?6:e>70?8:10,r=e<-100?3:t>7?9-t+3:4+Math.floor(o()*4),i=0;return Array.from({length:10},(e,t)=>(t%2==0&&(i=o()<.55?0:o()<.6?1:2),Math.abs(t-4.5)>n/2?0:Math.max(1,r-i)))});m.forEach((t,n)=>{let r=h[n],i=r.filter(Boolean).length,a=n>0&&n<10?h[n-1]:null,s=n<9?h[n+1]:null,c=[Q(o,Vf),Q(o,Vf)];e.color(5065287,12).box(0,t,i*u+.6,13.6,15,p),n<10&&e.color(5593435,12).box(0,t+7.3,i*u+1.6,.7,15,21.625),r.forEach((n,i)=>{if(!n)return;let l=(i-4.5)*u,m=Array.from({length:n},()=>Fd(o()<.62?c[o()<.72?0:1]:Q(o,Vf),o()<.5?1911352:0xfff3dc,o()*.14)),h=p+n*f,g=[r[i-1]??0,r[i+1]??0],_=[a?.[i]??0,s?.[i]??0];for(let r=0;r<n;r++){let n=p+r*f,i=n+f-.22;for(let a of[0,1]){let o=a?1:-1;if(r>=g[a])for(let[a,s,c]of[[m[r],n,i],[Fd(m[r],1711135,.55),i,n+f]])e.color(a,12),Z(e,[[l+o*u/2,t-d/2,s],[l+o*u/2,t+d/2,s],[l+o*u/2,t+d/2,c],[l+o*u/2,t-d/2,c]],[o,0,0]);r>=_[a]&&(e.color(m[r],12),Z(e,[[l-u/2+.14,t+o*d/2,n],[l+u/2-.14,t+o*d/2,n],[l+u/2-.14,t+o*d/2,i],[l-u/2+.14,t+o*d/2,i]],[0,o,0]))}}let v=m[n-1];e.color(Fd(v,1711135,.5),12).flat([[l-u/2,t-d/2,l+u/2,t-d/2,l+u/2,t+d/2,l-u/2,t+d/2]],h),e.color(v,12).flat([[l-u/2+.2,t-d/2+.2,l+u/2-.2,t-d/2+.2,l+u/2-.2,t+d/2-.2,l-u/2+.2,t+d/2-.2]],h+.08)})})}var fp=X(e=>{e.color(Y,8).flat([[-.5,-.5,.5,-.5,.5,.5,-.5,.5]],0)}),pp=X(e=>{e.color(Y,8).flat([[-.5,-.5,.5,-.5,.5,.5,-.5,.5]],0)},void 0,null);function mp(e,t,n,r){let i=Hf(21);t.forEach(e=>{let t=Math.atan2(e.uy,e.ux);r.add(sp,e.x,e.y,0,t,1.15,1.15,1.15,[0xd84b30,2518430,0xd84b30,2518430,0xe29a2e][e.berth%5],Q(i,Vf));for(let n of[-9,-3,3,9])if(i()<.55){let a=(i()-.5)*30;r.add(Ff,e.x+e.ux*a-e.uy*n,e.y+e.uy*a+e.ux*n,1.2,t+(n<0?-1:1)*Math.PI/2,1.25,1.25,1.25,Q(i,Vf),Q(i,[0xf4f0e6,0xc8553d,4157327]))}for(let n=0;n<3;n++)i()<.6&&r.add(Rf,e.x+e.ux*(34+n*15)-e.uy*23,e.y+e.uy*(34+n*15)+e.ux*23,1,t,13,11,1.2+i()*2,9071196);for(let n=0;n<8;n++)if(i()<.6){let a=(n%4-1.5)*14+7,o=30+Math.floor(n/4)*5;r.add(Rf,e.x+e.ux*a-e.uy*o,e.y+e.uy*a+e.ux*o,.4,t,13.6,3.2,3.4*(1+Math.floor(i()*2)),Q(i,Vf))}});let a=d(e.water);for(let e of n){let t=Math.atan2(e.uy,e.ux),n=(t,n)=>[e.x+e.ux*t-e.uy*n,e.y+e.uy*t+e.ux*n];for(let i=12;i<e.len-4;i+=24){if([-12,12].some(e=>[4,24,46].some(t=>a(...n(i+e,t)))))continue;let o=i>58&&i<e.len-58,s=(e,a,o,s,c,l=24.02)=>r.add(e,...n(i,a),s,t,l,o,1,c);if(s(fp,1.9,2.2,1.13,0xe6b63c),o){s(fp,24,42,1.11,0xbdb6a8),s(fp,26,24.6,1.13,9407623);for(let e of[11,41])s(fp,e,3.4,1.14,0xa49d90),s(pp,e,.9,1.17,4867651);for(let e of[14.6,37.4])s(pp,e,.7,1.16,0xf6efdf);for(let e of[20,32])s(pp,e,.6,1.16,0xf6efdf,12);s(pp,26,.6,1.16,0xe6b63c)}}}for(let e of n)for(let t=20;t<e.len-20;t+=26)r.add(Rf,e.x+e.ux*t+e.uy*.6,e.y+e.uy*t-e.ux*.6,-1,Math.atan2(e.uy,e.ux),3,1.6,2.6,3816768)}function hp(){let e=new Td;e.color(0xfdfaf2,8);for(let t of[-1,1])Z(e,[[0,1.2,0],[0,-.8,0],[t*2.6,.4,1.5]],[0,0,1]),e.color(0xb9c0c4,8),Z(e,[[t*2.6,.4,1.5],[t*1.5,.1,.85],[t*4.6,-.7,1.1]],[0,0,1]),e.color(0xfdfaf2,8);return Z(e,[[-.45,0,.1],[.45,0,.1],[0,2,.1]],[0,0,1]),Z(e,[[-.45,0,.1],[.45,0,.1],[0,-1.7,.1]],[0,0,1]),e}function gp(e){let t=matchMedia(`(prefers-reduced-motion: reduce)`).matches,n=Hf(9),r=new $o({vertexColors:!0,side:2}),i=(t,n,i)=>{let a=new ia(t.build(),r,n);return a.frustumCulled=!1,a.receiveShadow=i,e.scene.add(a),a},a=[[2950,-900,70],[-2820,1120,45],[3600,-1800,60],[1150,260,55]],o=Array.from({length:22},(e,t)=>({f:a[t%4],rad:40+n()*110,ph:n()*6.28,sp:(.1+n()*.12)*(t%8<4?1:-1),h:n()*40,flap:5+n()*4})),s=i(hp(),o.length,!1),c=new Hn,l=new yn,u=new W,d=new W,f=new W(0,1,0),p=new W,m=(t,n,r)=>(p.set(t,r,-n).project(e.camera),Math.abs(p.x)<1.1&&Math.abs(p.y)<1.1);function h(t,n=!1){let r=!1;return s.visible=e.camera.zoom>1.1,(s.visible||n)&&(o.forEach((e,n)=>{let i=e.ph+t/1e3*e.sp*2,a=e.f[0]+Math.cos(i)*e.rad,o=e.f[1]+Math.sin(i)*e.rad*.7,p=e.f[2]+e.h+Math.sin(i*2)*6,h=Math.sin(t/2300+e.ph)>.2?.5:Math.sin(t/1e3*e.flap+e.ph);r||=m(a,o,p),s.setMatrixAt(n,c.compose(u.set(a,p,-o),l.setFromAxisAngle(f,Math.atan2(Math.cos(i)*.7,-Math.sin(i))+(e.sp<0?Math.PI/2:-Math.PI/2)),d.set(1.7,.4+h*1.3,1.7)))}),s.instanceMatrix.needsUpdate=!0),r}if(h(4e4,!0),t){e.addMover(()=>{let t=e.camera.zoom>1.1,n=s.visible!==t;return s.visible=t,n});return}let g=0;e.addMover(e=>e-g<60?!1:(g=e,h(e)))}var _p=(e,t,n)=>Math.hypot(e.x-t.x,e.y-t.y)<n,vp=(e,t,n)=>k(t,n)||!!e.industrial?.some(e=>Xf(t,n,e)),yp=e=>{let t=new WeakMap;return n=>{let r=t.get(n);return r||t.set(n,r=e(n)),r}};function bp(e){let t=e.p[0],n=t.length/2;if(e.k!==`other`||e.p.length>1||e.m||n<6||e.h>22)return null;let r=0;for(let e=0;e<t.length;e+=2){let n=(e+2)%t.length;r+=Math.hypot(t[n]-t[e],t[n+1]-t[e+1])}if(4*Math.PI*Math.abs($f(t))/r**2<.9)return null;let i=ep(t);return i.d/i.w>.85&&i.w<70?{x:i.x,y:i.y,r:(i.w+i.d)/4}:null}var xp=yp(e=>{let t=e.buildings.flatMap(e=>{let t=bp(e);return t?[{b:e,c:t}]:[]});return new Map(t.filter(({c:n})=>vp(e,n.x,n.y)||t.filter(e=>_p(e.c,n,90)).length>2).map(({b:e,c:t})=>[e,t]))}),Sp=yp(e=>{let t=[...xp(e).values()];return e.tanks?.forEach((e,n,r)=>{n%3==0&&t.push({x:r[n],y:r[n+1],r:r[n+2]})}),t}),Cp={x:2219,y:111},wp=yp(e=>{let t=Qp(e),n=Sp(e),r=t.filter(t=>t.kind<4&&Math.abs(t.w/t.d-1)<.06&&vp(e,t.x,t.y)),i=new Set(t.filter(e=>e.kind!==5&&_p(e,Cp,170)&&Math.abs(e.w/e.d-1)<.12));for(let e of r)(n.filter(t=>_p(t,e,60)).length>2||r.filter(t=>_p(t,e,60)&&Math.abs(t.w/e.w-1)<.12).length>3)&&i.add(e);return i}),Tp={add(){},draw(){}},Ep={homes:Tp,plant:Tp,tiny:Tp,fine:Tp,ground:Tp,rows:{add(){}}};function Dp(e,t){let n=atob(e),r=[],i=e=>n.charCodeAt(e);for(let e=0;e+8<=n.length;e+=8)r.push({x:t[0]+(i(e)+i(e+1)*256)/65535*(t[2]-t[0]),y:t[1]+(i(e+2)+i(e+3)*256)/65535*(t[3]-t[1]),w:i(e+4)/4,d:i(e+5)/4,a:i(e+6)/256*Math.PI,kind:i(e+7)});return r}var Op=e=>[[-e,-e,e,-e,e,e,-e,e]],kp=(e,t,n=.57,r=.95,i=1.62)=>{e.color(Y,0).walls(Op(.5),0,1);for(let t of[-1,1])Z(e,[[t*.5,-.5,1],[t*.5,.5,1],[t*.5,0,i-.06]],[t,0,0]);e.color(Yd,7);for(let t of[-1,1])Z(e,[[-.54,t*n,r],[.54,t*n,r],[.54,0,i],[-.54,0,i]],[0,t,1]);if(e.color(Xd,8),t)for(let t of[-1,1])for(let a of[-1,1])Z(e,[[t*.54,a*n,r],[t*.54,0,i],[t*.54,0,i-.11],[t*.54,a*n,r-.11]],[t,0,0])},Ap=X(e=>kp(e,!0),void 0,e=>kp(e,!1)),jp=X(e=>kp(e,!1)),Mp=X(e=>{e.color(Y,0).walls(Op(.5),0,1),e.color(Yd,7);for(let t of[-1,1])Z(e,[[-.56,t*.57,.95],[.56,t*.57,.95],[.22,0,1.56],[-.22,0,1.56]],[0,t,1]);for(let t of[-1,1])Z(e,[[t*.56,-.57,.95],[t*.56,.57,.95],[t*.22,0,1.56]],[t,0,1])}),Np=X(e=>{e.color(Y,0).walls(Op(.5),0,1),e.color(Xd,8).walls(Op(.53),.9,1.04).flat(Op(.53),1.04),e.color(Yd,7).flat(Op(.46),1.06)},void 0,e=>{e.color(Y,0).walls(Op(.5),0,1).color(Xd,8).flat(Op(.53),1.04).color(Yd,7).flat(Op(.46),1.06)}),Pp=e=>{e.color(Yd,7),Z(e,[[-.55,0,1.5],[.55,0,1.5],[.55,1.1,1],[-.55,1.1,1]],[0,1,1])},Fp=X(e=>{e.color(Y,8).walls([[-.5,0,.5,0,.5,1,-.5,1]],0,1),Pp(e)},e=>Pp(e),null),Ip=X(e=>{e.color(Y,0).walls(Op(.5),0,1),e.color(Yd,7);for(let[t,n]of[[1,0],[-1,0],[0,1],[0,-1]])Z(e,[[t*.58+n*.58,n*.58+t*.58,.98],[t*.58-n*.58,n*.58-t*.58,.98],[0,0,2.1]],[t,n,.4])}),Lp=X(e=>{e.color(Y,8);for(let t of[-.4,.4])for(let n of[-.4,.4])e.box(t,n,.03,.03,0,.8);e.color(Yd,8).box(0,0,1,1,.8,1)}),Rp=X(e=>{e.color(Y,1).flat(Op(.5),0)}),zp=X(e=>{e.color(Y,2).flat(Op(.5),0)}),Bp=X(e=>{e.color(Y,2).flat(Op(.5),0)},void 0,e=>{e.color(Yd,2).flat(Op(.5),0)}),Vp=X(e=>{e.color(Y,8).prism(0,0,1,0,.94,14).color(Yd,8).prism(0,0,1,.94,1,14,.94)},void 0,e=>{e.color(Y,8).prism(0,0,1,0,.94,8).color(Yd,8).prism(0,0,1,.94,1,8,.94)}),Hp=[0xf5ead2,0xfaf5ea,0xe9dcc0,0xdde3dc,0xcfdbe0,0xf0d9b8,0xe3c9a8,0xd9b79a,0xc98f75,0xb7c4b0,0xead2c4,0xf2e2a9],Up=[0xb8705a,0xc48368,0xa9614f,0xd1a184,0xe0cdb0,0xcbb59a],Wp=[9921618,0xa0705a,0xa8826a,9731168,9598815,8416864,9142904,9869967,8424341,7306629],Gp=[0xe4dfd4,0xd3cfc5,0xc4c6c4,0xdde3dc,0xc9b9a6],Kp=[0xb4c795,0xa9c08a,0xbfcb9c],qp=822|Wf,Jp=(e,t)=>(Math.imul(Math.floor(e/150)*73856093^Math.floor(t/150)*19349663,0x9e3779b1)>>>0)/4294967296,Yp=(e,t)=>.5+.28*Math.sin(e/235+1.4*Math.sin(t/310))+.22*Math.sin(t/190-1.1*Math.sin(e/270));function Xp(e,t){for(let n of Qp(e))t.box(n.x,n.y,n.w+2,n.d+2,n.a,512)}var Zp=null,Qp=e=>Zp??=Dp(e.small??``,e.meta.box);function $p(e){return e()<.07?Q(e,Of):Q(e,Df)}function em(e,t,n,r,i=1,a=3.2){let o=a>3.5&&t()<.3?2:Math.floor(t()*a),s=i*(1.05+t()*.65);e.add(wf[Math.min(3,o)],n,r,.5,t()*6,s,s,s*(.9+t()*.25),$p(t))}function*tm(e,t,n,r){let i=Hf(41),a=Hf(42),o=Qp(e),s=wp(e),c=0;for(let e of o){let o=s.has(e),l=!o&&e.kind<3&&!k(e.x,e.y)&&t.works(e.x,e.y),{homes:u,ground:d,plant:f,fine:p}=o||l?Ep:n,m=o||l?Ep.rows:r;l&&t.free(e.x,e.y,e.w+2,e.d+2,e.a,2048)&&n.homes.add(Np,e.x,e.y,0,e.a,e.w,e.d,e.kind===1?3.6:5.5+a()*3,Q(a,Gp),Q(a,[0xd8d0c2,0xc9c2b6,0xb9b3aa]),0xe6e0d4),c++%400==399&&(yield);let h=e.w*e.d,g=Jp(e.x,e.y),_=Yp(e.x,e.y),v=k(e.x,e.y)&&e.kind!==5,y=0,b=99;for(let n=0;n<4;n++){let r=(n%2?e.d:e.w)/2,i=Math.cos(e.a+n*Math.PI/2),a=Math.sin(e.a+n*Math.PI/2);for(let o=2;o<30;o+=4)if(t.get(e.x+i*(r+o),e.y+a*(r+o))&1){o<b&&(b=o,y=n);break}}if(e.kind===5){u.add(Lp,e.x,e.y,.5,e.a,e.w,e.d,7,0xd9d3c6,Q(i,[0xfaf5ea,0xc8553d,4157327,6130278]));continue}if(o&&(n.homes.add(Vp,e.x,e.y,0,0,e.w/2,e.w/2,7+e.w*.35,0xe9e4d8,0xd2ccbf),v))continue;if(e.kind===3){u.add(Vp,e.x,e.y,0,0,e.w/2,e.w/2,9,0xe9e4d8,0xd2ccbf);continue}if(e.kind===4){let t=Q(i,[0xf7f1e3,0xc48368,0xd9c7a8]),n=Q(i,[7306118,9071186]);u.add(Ap,e.x,e.y,0,e.a,e.w,e.d,9.5,t,n,0xfaf5ea);let r=e.w/2-2,a=y===2?-1:1;u.add(Ip,e.x+Math.cos(e.a)*r*a,e.y+Math.sin(e.a)*r*a,0,e.a,5.2,5.2,19,t,n);continue}if(!t.free(e.x,e.y,e.w+2,e.d+2,e.a,2048))continue;let x=!v&&!(t.get(e.x,e.y)&296);if(x){let n=Math.floor(g*3),r=y%2?1:0,i=e.w+(r?9:24),a=e.d+(r?24:9),o=t.free(e.x,e.y,i,a,e.a,Wf);d.add(Rp,e.x,e.y,.26+n*.05,e.a,o?i:e.w+2,o?a:e.d+2,1,Fd(Kp[n],7772490,.4+.6*_))}if(e.kind===1){i()<.5?u.add(jp,e.x,e.y,0,e.a,e.w,e.d,3.4,Q(i,Hp),Q(i,Wp),0xf5ead2):u.add(Np,e.x,e.y,0,e.a,e.w,e.d,3.6,Q(i,Hp),0xcfc7b8,0xe9dfca);continue}if(v||e.kind===2||e.w/e.d>2.7||h>215){let t=i()<.6,n=v?6+i()*4:7.5+i()*4.5;u.add(Np,e.x,e.y,0,e.a,e.w,e.d,n,t?Q(i,Up):Q(i,Hp),Q(i,[0xd8d0c2,0xc9c2b6,0xe4dccb,0xb9b3aa]),0xf2e8d6);for(let t=0;t<2;t++)p.add(Rf,e.x+(i()-.5)*e.w*.6,e.y+(i()-.5)*e.d*.4,n+.3,e.a,2,1.6,1.5,0xdad7cf);continue}let S=5.2+(h>80?1.8:.4)+i()*1.8,C=Q(i,g<.25?Up:Hp),w=Fd(Wp[Math.min(9,Math.floor(g*7.3%1*7.6+i()*2.6))],g<.5?5920340:0xd8c4a4,Math.abs(g-.5)*.45),T=i(),E=e.w/e.d<1.25&&i()<.5?Math.PI/2:0,D=E?e.d:e.w,O=E?e.w:e.d;if(u.add(T<.36?Ap:T<.66?jp:T<.9?Mp:Np,e.x,e.y,0,e.a+E,D,O,T<.9?S:S+1.5,C,w,0xfaf5ea),T<.5&&i()<.4){let t=(i()-.5)*D*.6,n=Math.cos(e.a+E),r=Math.sin(e.a+E);u.add(zf,e.x+n*t,e.y+r*t,S,e.a,1.1,1.1,S*.75,0xa9614f)}if(b<30){let n=e.a+y*Math.PI/2,r=(y%2?e.d:e.w)/2,a=y%2?e.w:e.d,o=Math.cos(n),s=Math.sin(n);if(i()<.45&&u.add(Fp,e.x+o*r,e.y+s*r,0,n-Math.PI/2,a*(.4+i()*.45),2.2,2.6,0xf5ead2,w),x){let c=a/2+1.6,l=e.x+o*(r+b/2)-s*c,u=e.y+s*(r+b/2)+o*c;!(t.get(l,u)&514)&&t.free(l,u,b+r,3,n,2048)&&(d.add(zp,l,u,.45,n,b+r,2.8,1,0xe2d8c6),i()<.3&&m.add(l,u,.5,n+1.571,1,.99,i()))}}if(!x)continue;let A=e.a+y*Math.PI/2+Math.PI,j=(y%2?e.d:e.w)/2;for(let n=0;n<2;n++){if(i()<.8-.4*_)continue;let n=j+4+i()*7,r=(i()-.5)*14,a=e.x+Math.cos(A)*n-Math.sin(A)*r,o=e.y+Math.sin(A)*n+Math.cos(A)*r;t.get(a,o)&(qp|1)||(t.box(a,o,4,4,0,512),i()<.7?em(f,i,a,o,.85):f.add(Tf,a,o,.3,i()*6,1.1,1.1,1,$p(i)))}if(i()<.02)d.add(zp,e.x+Math.cos(A)*(j+6),e.y+Math.sin(A)*(j+6),.5,e.a,7,4,1,8176852);else if(i()<.16){let t=j+5;f.add(zf,e.x+Math.cos(A)*t,e.y+Math.sin(A)*t,0,A+1.571,10,1.1,1.3,8363878)}}e.tanks?.forEach((e,t,r)=>{t%3==0&&n.homes.add(Vp,r[t],r[t+1],0,0,r[t+2],r[t+2],11,0xe9e4d8,0xd2ccbf)})}function nm(e,t,n,r,i){let a=Hf(77),{ground:o}=n,s=(e,n,r)=>[14,20].some(i=>(t.get(e-Math.sin(r)*i,n+Math.cos(r)*i)|t.get(e+Math.sin(r)*i,n-Math.cos(r)*i))&514);for(let c of[`minor`,`mid`])for(let l of e.roads[c]){if(l.b||l.w<6||k(l.p[0],l.p[1]))continue;let e=l.w*1.15/2;for(let u of[-1,1]){for(let n of tp(l.p,20,u*(e+1.7)))t.get(n.x,n.y)&286||!t.free(n.x,n.y,21,3,n.a,2048)||!s(n.x,n.y,n.a)||t.works(n.x,n.y)||o.add(Bp,n.x,n.y,.6,n.a,20.4,2.2,1,0xf1e8d6,0xc9c0ae);for(let r of tp(l.p,17,u*(e+3.4)))a()<.5&&a()<i&&s(r.x,r.y,r.a)&&!(t.get(r.x,r.y)&(qp|9))&&(t.box(r.x,r.y,5,5,0,512),em(t.works(r.x,r.y)?Ep.plant:n.plant,a,r.x,r.y,.95,2.1));if(l.w<9&&!(t.get(l.p[0],l.p[1])&8))for(let n of tp(l.p,46,u*(e-1.35),34))s(n.x,n.y,n.a)&&t.free(n.x,n.y,40,3,n.a,2048)&&(t.works(n.x,n.y)?Ep.rows:r).add(n.x,n.y,1.1,n.a,5,c===`mid`?.3:.55,a(),!0)}}}function rm(e,t,n){let r=Hf(64),{ground:i}=n,a=(e,t,n,r,a,o,s,c)=>i.add(e,t,n,.6+r*.06,a,o,s,1,c);for(let n of e.green){let e=Math.abs($f(n[0])),i=ep(n[0]);if(e<5200||e>9e4||i.d<62||t.get(i.x,i.y)&8||![60,110,160].some(e=>[0,1.57,3.14,4.71].some(n=>t.get(i.x+Math.cos(n)*e,i.y+Math.sin(n)*e)&512))||!t.free(i.x,i.y,70,62,i.a,qp|1))continue;let o=Math.cos(i.a),s=Math.sin(i.a),c=(e,t)=>[i.x+e*o-t*s,i.y+e*s+t*o];a(im,...c(-8,-8),1,0,34,34,0xa3c486),a(Rp,...c(-16,-16),2,i.a,27,27,0xd9b98a),a(Rp,...c(-13,-13),3,i.a,16,16,0xa3c486);for(let[e,t]of[[-5,-13],[-13,-5]])a(Rp,...c(e*1.2-8,t*1.2-8),4,i.a,e>t?46:.5,e>t?.5:46,0xfdfaf2);if(t.box(i.x-8*o+8*s,i.y-8*s-8*o,72,72,i.a,512),i.w>130&&r()<.8)for(let e of[0,1]){let[n,r]=c(56+e*17,0);t.free(n,r,15,28,i.a,qp|1)&&(a(Rp,n,r,1,i.a,15,28,0xb5795c),a(Rp,n,r,2,i.a,11,24,7315376),a(Rp,n,r,3,i.a,11,.4,0xfdfaf2),t.box(n,r,18,30,i.a,512))}}}var im=X(e=>{e.color(Y,1).disc(0,0,1,0,24)});function am(e,t,n,r,i){let a=Hf(5),{plant:o}=r,[s,c,l,u]=e.meta.box,d=(e,t)=>Math.sin(e/61+1.7*Math.sin(t/83))+Math.sin(t/47-1.3*Math.sin(e/71));for(let e=s+5;e<l;e+=13)for(let r=c+5;r<u;r+=13){if(t.get(e,r)&(qp|1))continue;let s=e+(a()-.5)*11,c=r+(a()-.5)*11,l=t.get(s,c),u=a();if(u>.7||l&(qp|1)||n.get(s,c)&1024)continue;let f=d(s,c);if(l&128){if(u<.5*i)for(let e=0;e<2;e++)o.add(Ef,s+(a()-.5)*8,c+(a()-.5)*8,.2,a()*6,1+a(),1+a(),.8+a()*.8,Q(a,[0xb7ae6e,0xa4ab68,9676643,0xc9b878]))}else l&64?u<(f>.35?.56:f>-.4?.13:.04)*i&&em(o,a,s,c,1.3,4):l&8?u<(f>.5?.42:f>-.6?.1:.03)*i&&em(o,a,s,c,1.15,2.2):!k(s,c)&&!t.works(s,c)&&u<(f>.9?.1:.012)*i&&em(o,a,s,c,.95,3.2)}}var om=(e,t,n,r=255)=>{let i=new Yi(new Uint8Array([e,t,n,r]),1,1);return i.needsUpdate=!0,i},sm=256;function cm(e,t,n){let r=new Float32Array(sm*sm),i=()=>(n=n*1664525+0x3c6ef35f>>>0,n/4294967296);for(let n=0,a=e,o=1;n<t;n++,a*=2,o*=.55){let e=Float32Array.from({length:a*a},i),t=a/sm;for(let n=0;n<sm;n++){let i=n*t,s=Math.floor(i),c=i-s,l=c*c*(3-2*c),u=s%a*a,d=(s+1)%a*a;for(let i=0;i<sm;i++){let s=i*t,c=Math.floor(s),f=s-c,p=f*f*(3-2*f),m=(c+1)%a,h=e[u+c]+(e[u+m]-e[u+c])*p,g=e[d+c]+(e[d+m]-e[d+c])*p;r[n*sm+i]+=(h+(g-h)*l)*o}}}let a=1/0,o=-1/0;for(let e of r)e<a&&(a=e),e>o&&(o=e);for(let e=0;e<r.length;e++)r[e]=(r[e]-a)/(o-a);return r}function lm(){let e=[cm(4,6,11),cm(12,4,29),cm(64,2,47)],t=new Uint8Array(sm*sm*4).fill(255);for(let n=0;n<sm*sm;n++)for(let r=0;r<3;r++)t[4*n+r]=Math.round(e[r][n]*255);let n=new Yi(t,sm,sm);return n.wrapS=n.wrapT=ce,n.magFilter=me,n.minFilter=ge,n.generateMipmaps=!0,n.anisotropy=4,n.needsUpdate=!0,n}var um={uNight:{value:0},uGlow:{value:0},uGlowMap:{value:om(0,0,0)},uShade:{value:om(255,255,255)},uDepth:{value:om(255,255,0)},uTown:{value:om(0,0,0,0)},uBox:{value:new Ln(0,0,1,1)},uTime:{value:0},uSunDir:{value:new W(0,1,0)},uSunColor:{value:new K(1,1,1)},uSky:{value:new K(1,1,1)},uFog:{value:new K(0,0,0)},uNoise:{value:lm()},uReach:{value:1},uFar:{value:1}},dm=24 .toFixed(1),fm=`
uniform float uReach;
float inside(vec2 p) {
  vec2 h = (uBox.zw - uBox.xy) * 0.5, q = abs(vec2(p.x, -p.y) - (uBox.xy + uBox.zw) * 0.5) - h + 1200.0;
  return 1200.0 - length(max(q, 0.0)) - min(max(q.x, q.y), 0.0);
}
/** Metres in from the end of the map, in units of uReach, wandering in broad bays with smaller billows on them. */
float rimAt(vec2 p) {
  float d = inside(p) / uReach;
  // Well inside, or outside, the wandering changes nothing.
  if (d < 0.0 || d > 1100.0) return d;
  float w = (textureLod(uNoise, p / 4700.0, 2.0).r - 0.5) * 520.0 + (textureLod(uNoise, p / 3100.0, 2.0).g - 0.5) * 300.0;
  return d + w * smoothstep(0.0, 350.0, d);
}
float edge(vec2 p) { return 1.0 - smoothstep(190.0, 430.0, rimAt(p)); }
float dark(vec2 p) { return 1.0 - pow(1.0 - edge(p), 2.2); }
// The same for something h metres up, as seen along V: as dark as the sheet behind it, and past 110 m less, so the toy Manhattan's towers stand up out of it.
float veil(vec2 p, float h, vec3 V) { return dark(p - V.xz / V.y * (clamp(h, ${dm}, 110.0) - ${dm})) * (1.0 - 0.8 * smoothstep(110.0, 560.0, h)); }`,pm=`${fm}
float dither() { return fract(52.9829189 * fract(dot(gl_FragCoord.xy, vec2(0.06711056, 0.00583715)))) - 0.5; }`,mm=`
// vK is the same at all three corners of a triangle, so it needs no "flat": with that word a phone's graphics layer rewrites every index buffer drawn.
varying vec3 vW; varying vec3 vN; varying vec2 vG; varying float vK;
uniform float uNight, uGlow, uTime, uFar; uniform sampler2D uGlowMap, uShade, uNoise, uDepth, uTown; uniform vec4 uBox;
uniform vec3 uSunDir, uSunColor, uSky, uFog;
// On open water a shadow keeps only a fifth of its depth, so hulls and cranes leave a faint, soft shade, not a dark smudge.
// How far this spot is drawn as part of its city block rather than by itself: 0 close up, and always 0 outside the towns.
float inTown = 0.0;
float waterShade(float s) { return abs(vK - 4.0) < 0.5 ? mix(1.0, s, 0.2) : mix(s, 1.0, 0.7 * inTown); }
float h21(vec2 p){ p = fract(p * vec2(0.1031, 0.1237)); p += dot(p, p.yx + 33.33); return fract((p.x + p.y) * p.x); }
// Cover of lines w wide every p along u. Melts to its average once finer than a pixel.
float rule(float u, float p, float w) {
  float f = fwidth(u) + 1e-4, d = abs(fract(u / p + 0.5) - 0.5) * p;
  return mix(clamp((w * 0.5 + f * 0.5 - d) / f, 0.0, 1.0), w / p, smoothstep(0.2, 0.55, f / p));
}
// Cover of the span a..b within each unit cell of u, smoothed by f.
float pane(float u, float a, float b, float f) { float x = fract(u); return smoothstep(a - f, a + f, x) * (1.0 - smoothstep(b - f, b + f, x)); }
// The container terminals (TERMINALS in extras.ts), with their yard grid (yards.ts): u and v square to the quays. 0 outside.
float yardAt(vec2 P, out vec2 G) {
  float x = P.x, y = -P.y;
  if (x > max(350.0, 350.0 + (y + 1000.0) * 0.45) && x < min(3700.0, 2050.0 + (y + 4300.0) * 0.475) && y > -4300.0 && y < 1300.0) { float c = cos(-0.6), s = sin(-0.6); G = vec2(x * c + y * s, -x * s + y * c); return 1.0; }
  if (x > 7000.0 && x < 9200.0 && y > -3700.0 && y < -1700.0) { float c = cos(-0.5), s = sin(-0.5); G = vec2(x * c + y * s, -x * s + y * c); return 1.0; }
  if (x > -2100.0 && x < -830.0 && y > max(-6540.0, -6120.0 - (x + 2100.0) * 0.455) && y < -5420.0) { float c = cos(0.82), s = sin(0.82); G = vec2(x * c + y * s, -x * s + y * c); return 1.0; }
  G = vec2(0.0); return 0.0;
}
vec2 mapUv(vec2 p) { return vec2((p.x - uBox.x) / (uBox.z - uBox.x), (-p.y - uBox.y) / (uBox.w - uBox.y)); }
${pm}`,hm=`
int K = int(vK + 0.5);
vec2 P = vW.xz, uvMap = mapUv(P);
// 1 on a container terminal, with the place on its yard grid in Y.
vec2 Y;
float port = yardAt(P, Y);
vec3 V = vec3(viewMatrix[0][2], viewMatrix[1][2], viewMatrix[2][2]);
bool up = vN.y > 0.5, wall = abs(vN.y) < 0.4;
// Along and across the main runways.
vec2 A = vec2(dot(P, vec2(0.4384, -0.8988)), dot(P, vec2(0.8988, 0.4384)));
float px = max(fwidth(vG.x), fwidth(vG.y));
float near = 1.0 - smoothstep(1.2, 3.2, px);
// The fine grain counts for nothing from far away (but for the tower cab's glass), so it is not looked up there.
vec3 broad = texture2D(uNoise, P / 1500.0).rgb, fine = near > 0.0 || K == 6 ? texture2D(uNoise, vG / 46.0).rgb : vec3(0.5);
vec3 col = diffuseColor.rgb, extra = vec3(0.0);
vec2 wave = vec2(0.0);
if (K == 1 || K == 10) {
  vec3 mid = texture2D(uNoise, P / 260.0).rgb, tuft = texture2D(uNoise, P / 70.0 + 0.31).rgb;
  if (K == 1) {
    col *= 0.88 + 0.24 * broad.g + 0.14 * (tuft.g - 0.5);
    // Lush hollows, straw drifts, and small dry flecks within the drifts.
    col = mix(col, col * vec3(0.72, 0.90, 0.70), smoothstep(0.52, 0.8, mid.r * 0.6 + broad.r * 0.4) * 0.6);
    float dry = smoothstep(0.34, 0.62, mid.g * 0.62 + broad.b * 0.38 - 0.03);
    float fleck = smoothstep(0.50, 0.60, tuft.g * 0.62 + texture2D(uNoise, P / vec2(58.0, 38.0)).b * 0.38);
    col = mix(col, col * vec3(1.42, 1.12, 0.98), dry * mix(0.35, 0.30 + 0.75 * fleck, 1.0 - smoothstep(1.5, 5.0, px)));
    float f = fwidth(A.y) + 1e-4, mow = clamp((abs(fract(A.y / 52.0) - 0.5) - 0.25) * 52.0 / f, -1.0, 1.0);
    col *= 1.0 + 0.055 * mow * (1.0 - smoothstep(6.0, 18.0, f));
    col *= 1.0 + (fine.b - 0.5) * 0.30 * near;
  } else {
    // City ground: blocks of lawn, bare earth, gravel and old paving, cut on the street grid.
    float yard = smoothstep(0.38, 0.72, mid.r * 0.5 + tuft.g * 0.34 + broad.g * 0.2);
    vec2 B = (P + (broad.rg - 0.5) * 60.0) / 92.0;
    float block = h21(floor(B)) * 0.75 + h21(floor(B * 0.37) + 5.0) * 0.6 + (broad.r - 0.5) * 0.5;
    col *= 0.90 + 0.18 * broad.r;
    col = mix(col, vec3(0.50, 0.485, 0.455) * (0.9 + 0.2 * mid.g), smoothstep(0.86, 0.9, block) * 0.75);
    col = mix(col, col * vec3(0.86, 0.70, 0.56), (1.0 - smoothstep(0.27, 0.31, block)) * 0.55);
    col = mix(col, vec3(0.235, 0.315, 0.10) * (0.8 + 0.4 * mid.g), yard * mix(0.82, 0.35, smoothstep(0.86, 0.9, block)));
    col *= 1.0 + (fine.b - 0.5) * 0.14 * near;
  }
} else if (K == 2) {
  float show = 1.0 - smoothstep(2.5, 7.0, px);
  col *= 0.95 + 0.10 * broad.g + (h21(floor(A / 15.0)) - 0.5) * 0.085 * show + (h21(floor(A / 60.0) + 7.0) - 0.5) * 0.10 + (h21(floor(A / vec2(240.0, 120.0)) + 3.0) - 0.5) * 0.07;
  // Here and there a slab has been poured again: paler, or freshly patched.
  float pour = h21(floor(A / vec2(30.0, 15.0)) + 11.0);
  col *= 1.0 + (step(0.955, pour) * 0.09 - step(pour, 0.04) * 0.11) * show;
  col *= 1.0 - 0.20 * max(rule(A.x, 15.0, 0.42), rule(A.y, 15.0, 0.42));
  // Oil and tire shade, soft and broad.
  col *= 1.0 - 0.11 * smoothstep(0.5, 0.9, texture2D(uNoise, P / 210.0).g);
  col *= 1.0 + (fine.b - 0.5) * 0.06 * near;
} else if (K == 3) {
  float streak = texture2D(uNoise, vec2(A.x / 900.0, A.y / 34.0)).g;
  col *= 0.93 + 0.12 * broad.g + 0.14 * (streak - 0.5);
  col *= 1.0 - 0.10 * step(0.90, h21(floor(A / vec2(96.0, 22.0)))) * (1.0 - smoothstep(6.0, 14.0, px));
  col *= 1.0 - 0.10 * rule(A.y, 22.0, 0.3) * near;
  col *= 1.0 + (fine.b - 0.5) * 0.20 * near;
} else if (K == 4) {
  float t = uTime * 0.012;
  vec3 a = texture2D(uNoise, P / 230.0 + vec2(t, t * 0.6)).rgb, b = texture2D(uNoise, P / 110.0 - vec2(t * 0.9, -t)).rgb;
  wave = (vec2(a.g + b.b * 0.7, b.g + a.b * 0.7) - 0.85) * mix(1.0, 0.3, smoothstep(1.0, 4.5, px));
  float deep = smoothstep(0.42, 0.97, texture2D(uDepth, uvMap).r);
  col *= mix(vec3(1.15, 1.14, 1.04), vec3(0.64, 0.80, 0.96), deep);
  col *= 0.88 + 0.18 * texture2D(uNoise, P / 2900.0 + 0.2).r;
  // Deeper tone out in the channels, a soft swell of long ripples that fades out before it would shimmer.
  col *= mix(1.0, 0.86, smoothstep(0.55, 1.0, texture2D(uDepth, uvMap).r));
  // Wind lanes: long, soft streaks of rougher and smoother water, so the open bay is not one even sheet.
  vec2 W = vec2(dot(P, vec2(0.94, -0.34)), dot(P, vec2(0.34, 0.94)));
  float lane = texture2D(uNoise, vec2(W.x / 2600.0 + t * 0.1, W.y / 430.0)).g * 0.65 + texture2D(uNoise, vec2(W.x / 900.0, W.y / 150.0) + 0.5).g * 0.35;
  col *= 1.0 + (lane - 0.5) * 0.26 * smoothstep(0.35, 0.8, deep + 0.25);
  float swell = sin(dot(P, vec2(0.83, 0.56)) / 7.0 + texture2D(uNoise, P / 520.0).g * 9.0 + uTime * 0.25);
  col *= 1.0 + 0.035 * swell * smoothstep(0.35, 0.75, texture2D(uNoise, P / 340.0 + 0.4).b) * (1.0 - smoothstep(1.2, 3.0, px));
  col *= 1.0 + 0.06 * wave.x + 0.045 * wave.y;
  // A fine paper grain on the water, so the bay is not one flat sheet; it fades before it would shimmer far out.
  col *= 1.0 + (texture2D(uNoise, P / 38.0).r - 0.5) * 0.09 * (1.0 - smoothstep(2.0, 6.0, px)) + (texture2D(uNoise, P / 160.0 + 0.3).g - 0.5) * 0.06;
  col = mix(col, uSky * 0.55, clamp(0.10 + 0.16 * wave.y, 0.0, 0.4) * (1.0 - 0.45 * uNight));
  float g = max(dot(normalize(vec3(wave.x * 0.55, 1.0, wave.y * 0.55)), normalize(V + uSunDir)), 0.0);
  // Every ray is parallel, so the whole bay catches the sun at once: keep the sheen low and let the sparkles carry it.
  extra += uSunColor * (0.068 * pow(g, 24.0) + 0.045 * pow(g, 190.0) * (1.0 - smoothstep(1.0, 2.5, px))) * (1.0 - 0.85 * uNight);
} else if (K == 7 && up) {
  col *= 0.965 + 0.06 * broad.g + (h21(floor(A / vec2(12.0, 48.0))) - 0.5) * 0.05 * near;
  col *= 1.0 - 0.10 * max(rule(A.y, 12.0, 0.38), rule(A.x, 48.0, 0.38)) * (1.0 - smoothstep(1.5, 4.0, px));
  col *= 1.0 - 0.035 * smoothstep(0.5, 0.85, texture2D(uNoise, P / 120.0).g);
} else {
  col *= 0.955 + 0.06 * texture2D(uNoise, vG / 90.0).g + 0.04 * fine.b * near;
  // Skylights: the hall below shines up through pale glass.
  if (K == 5 && !wall) extra += vec3(1.0, 0.72, 0.4) * smoothstep(0.2, 0.5, col.g) * uGlow * 0.42;
}
// Terminal yards: one clean pavement, in place of earth, scrub and patchy slabs.
if (up && vW.y < 1.5 && (K == 1 || K == 2 || K == 10) && port > 0.5) {
  col = vec3(0.60, 0.575, 0.53) * (0.975 + 0.04 * broad.g + 0.02 * (fine.b - 0.5) * near);
}
if (K == 13) {
  // Ship's windows: panes along the strip, glass that takes the sky, and about two in three lit after dark.
  float fw = fwidth(vG.x) / 2.3, pane1 = mix(pane(vG.x / 2.3, 0.14, 0.86, fw * 0.5 + 0.01), 0.72, smoothstep(0.4, 1.0, fw)), id = h21(vec2(floor(vG.x / 2.3), floor(vG.y / 2.0)) + floor(vN.xz * 3.0));
  col = mix(vec3(0.62, 0.60, 0.55), vec3(0.05, 0.085, 0.115) + uSky * 0.09 * id, pane1);
  extra += vec3(1.0, 0.70, 0.34) * pane1 * mix(step(0.36, id) * (0.6 + 0.5 * id), 0.52, smoothstep(0.4, 1.0, fw)) * uGlow * 0.95;
}
if (wall && vG.y > 0.6) {
  float u = vG.x, y = vG.y, f = fwidth(u) + 1e-4, fy = fwidth(y) + 1e-4;
  if (K == 5) {
    // Curtain wall: bays, floors, a soft diagonal sheen, a solid band at the foot.
    vec2 bay = floor(vec2(u / 4.2, y / 8.5));
    float show = 1.0 - smoothstep(1.2, 3.0, f), frame = max(rule(u, 4.2, 0.5), rule(y, 8.5, 1.3));
    float sheen = texture2D(uNoise, vec2((u * 0.55 + y * 1.1) / 260.0, 0.37)).r, hi = smoothstep(2.0, 27.0, y);
    vec3 glass = col * (0.62 + 0.30 * (h21(bay) - 0.5) * show);
    glass = mix(glass, uSky * vec3(0.72, 0.84, 0.94), (0.16 + 0.34 * hi) * (0.45 + 0.9 * smoothstep(0.35, 0.7, sheen)) * (1.0 - uNight * 0.75));
    float foot = 1.0 - smoothstep(1.6 - fy, 1.6 + fy, y);
    col = mix(glass, vec3(0.80, 0.79, 0.75), max(frame * 0.85, foot));
    float b = h21(bay + 3.0), bright = (0.45 + 0.75 * fract(y / 8.5)) * mix(0.72, 0.30 + 0.75 * sqrt(b), show);
    extra += vec3(1.0, 0.70, 0.37) * (1.0 - frame * 0.8) * (1.0 - foot) * bright * uGlow * 0.9;
  } else if (K == 11) {
    // Parking decks: dark open slots between floor edges.
    float slot = pane(y / 9.0, 0.30, 0.82, clamp(fy / 9.0, 0.02, 0.5));
    slot = mix(slot, 0.5, smoothstep(0.35, 0.8, fy / 9.0)) * (1.0 - rule(u, 14.0, 1.6));
    col = mix(col, vec3(0.055, 0.052, 0.05), slot * 0.82);
    extra += vec3(1.0, 0.78, 0.48) * slot * uGlow * 0.34;
  } else if (K == 6) {
    // Lit from within, like the tower cab: sky in the glass by day, a low glow of its own color after dark.
    extra += col * vec3(0.84, 0.32, 0.09) * uGlow;
    col = mix(col * 0.7, uSky * vec3(0.72, 0.84, 0.94), 0.4 * (0.45 + 0.9 * smoothstep(0.35, 0.7, fine.r)) * (1.0 - uNight * 0.75));
  } else if (WINDOWS == 1 && (K == 0 || K == 9) && y > 2.5) {
    vec2 size = K == 9 ? vec2(9.0, 8.0) : vec2(7.0, 6.0), w = vec2(u, y) / size, fw = vec2(f, fy) / size, cell = floor(w);
    float lit = h21(cell + floor(vW.xz / 60.0)), fade = smoothstep(0.35, 0.9, max(fw.x, fw.y));
    float p = mix(pane(w.x, 0.2, 0.8, fw.x * 0.5) * pane(w.y, 0.25, 0.75, fw.y * 0.5), 0.3, fade);
    float sill = pane(w.x, 0.14, 0.86, fw.x * 0.5) * pane(w.y, 0.14, 0.23, fw.y * 0.5) * (1.0 - fade);
    col = mix(col, vec3(0.085, 0.13, 0.17) + uSky * 0.10 * h21(cell + 1.7), p * 0.72);
    col = mix(col, vec3(0.9, 0.87, 0.8), sill * 0.35);
    extra += vec3(1.0, 0.74, 0.38) * p * mix(step(K == 9 ? 0.52 : 0.68, lit), K == 9 ? 0.48 : 0.32, fade) * uGlow * 0.85; // one window in three: homes are quiet at night
  }
  // Walls sink into shade at the foot.
  col *= mix(0.70, 1.0, smoothstep(-1.0, 14.0, vW.y));
}
// Contact shade is cool, like the sky that fills it, so it never greys the paper.
if (vW.y < 14.0) col *= mix(vec3(1.0), mix(vec3(0.41, 0.45, 0.60), vec3(1.0), texture2D(uShade, uvMap).r), exp(-max(vW.y - 1.5, 0.0) / 5.0) * (up ? 1.0 : 0.6));
// Towns from far away: each block takes on one tone, its side streets a little paler and its main roads dark, so the main roads carry the picture and the roofs are only its grain.
if (uFar > 0.0 && K != 4 && K != 5 && K != 9 && K != 12 && K != 13 && P.x < uBox.z) {
  vec4 town = texture2D(uTown, uvMap);
  inTown = uFar * town.a;
  if (K == 3) {
    float main = 1.0 - smoothstep(0.30, 0.42, vColor.g);
    col = mix(col, mix(vec3(0.90, 0.83, 0.70), vec3(0.13, 0.13, 0.15), main), inTown * mix(0.6, 0.75, main));
    inTown *= 0.5;
  } else col = mix(col, town.rgb * (wall ? 0.86 : 1.0), inTown * 0.76);
}
// Windows melt into the block as well.
extra *= 1.0 - 0.5 * inTown;
diffuseColor.rgb = col;`,gm=`
// Roof slopes and walls catch the light more alike, too.
if (inTown > 0.0) normal = normalize(mix(normal, viewMatrix[1].xyz, 0.8 * inTown));
if (uGlow > 0.004) {
  // Lamps light the ground, and the lower part of whatever stands in their pool.
  vec3 lamp = textureLod(uGlowMap, mapUv(P + (wall ? vN.xz * 7.0 : vec2(0.0))), 0.0).rgb * step(0.0, inside(P));
  float y = max(vW.y - 1.5, 0.0);
  // Harbor night (Dec 7): the lamp light is added on its own as well as multiplied by the paper, so pools read on dark yards and water at the home zoom.
  vec3 lit = (diffuseColor.rgb + vec3(0.95, 0.72, 0.46)) * lamp * uGlow * (up ? exp(-y / 14.0) : 0.85 * exp(-y / 22.0));
  // Container yards are lit from high masts: warm on the ground, while the stacks and cranes keep their own colors, blues included.
  if (K != 4 && port > 0.5) lit = mix(1.1, 1.5, uFar) * diffuseColor.rgb * (vW.y < 1.5 ? vec3(1.0, 0.86, 0.64) * lamp : 2.5 * mix(lamp, vec3(max(lamp.r, max(lamp.g, lamp.b))), 0.6)) * uGlow * (up ? 1.0 : 0.7) * exp(-y / 75.0);
  // Parks and marsh stay dark beside a lit road.
  else if (K == 1) lit *= 0.35;
  // Pale paper under a floodlight keeps its tone instead of bleaching. Water shows lamps only as reflections.
  if (K != 4) totalEmissiveRadiance += lit / (1.0 + 0.5 * max(lit.r, max(lit.g, lit.b)));
  else {
    // Each lamp on the quay behind draws out towards the viewer as a short streak, broken up by the ripples. Only the lamps count,
    // not the lit ground round them, which came out as gray smoke.
    vec2 away = -normalize(V.xz + 1e-4);
    float s = 0.0;
    for (int i = 0; i < 6; i++) {
      float d = 12.0 + float(i) * 20.0, lamp = textureLod(uDepth, mapUv(P + away * (d + wave.y * 14.0) + vec2(away.y, -away.x) * wave.x * d * 0.09), 0.0).b;
      s += lamp * lamp * (1.3 - d * 0.01);
    }
    s = min(s, 1.0) * uGlow * clamp(0.8 + 0.9 * wave.y, 0.35, 1.25);
    // The light takes the place of the blue in the water, or amber over blue would be gray again.
    diffuseColor.rgb *= 1.0 - 0.6 * min(s, 1.0);
    totalEmissiveRadiance += vec3(0.34, 0.175, 0.055) * s;
  }
}
// Ships carry their own light: floodlit decks and cargo, a bright deckhouse, and a hull that fades to the waterline.
if (K == 12) totalEmissiveRadiance += diffuseColor.rgb * vec3(1.0, 0.84, 0.62) * uGlow * mix(0.16, 0.95, smoothstep(9.0, 17.0, up ? 17.0 : vG.y)) * (up ? 0.9 : 0.30 + 0.30 * abs(vN.x)) * mix(1.0, 1.3, uFar);
totalEmissiveRadiance += extra;`,_m=`
vec3 lightSum = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;
reflectedLight.indirectDiffuse += (dot(lightSum, vec3(0.25, 0.6, 0.15)) * vec3(0.66, 0.86, 1.5) - lightSum) * 0.38 * uNight;
// The moon does less for everything that is not the port, parks least of all, so that the terminals are the bright place on the map.
if (port < 0.5 && K != 12 && K != 13) {
  float hush = 1.0 - uNight * (K == 4 ? 0.14 : K == 1 ? mix(0.25, 0.55, uFar) : mix(0.12, 0.32, uFar));
  reflectedLight.directDiffuse *= hush; reflectedLight.indirectDiffuse *= hush;
}`,vm=`
float seam = fwidth(vW.y) * 1.5 + 0.5;
if (vW.y > ${dm} - seam) gl_FragColor.rgb = mix(gl_FragColor.rgb, uFog, veil(P, vW.y, V));
gl_FragColor.rgb += dither() / 255.0;`;function ym(e=!0){let t=new $o({vertexColors:!0});return t.customProgramCacheKey=()=>`paper${e}`,t.onBeforeCompile=t=>{Object.assign(t.uniforms,um),t.vertexShader=`#undef USE_BATCHING
`+t.vertexShader.replace(`#include <common>`,`#include <common>
attribute float kind; varying vec3 vW; varying vec3 vN; varying vec2 vG; varying float vK;`).replace(`#include <begin_vertex>`,`#include <begin_vertex>
vec4 wp = vec4(position, 1.0); vec3 wn = normal;
#ifdef USE_INSTANCING
wp = instanceMatrix * wp; wn = mat3(instanceMatrix) * wn;
#endif
vW = (modelMatrix * wp).xyz; vN = normalize(mat3(modelMatrix) * wn); vK = kind;
// Pattern coordinates: flat on tops, along and up on walls. Local, so grain travels with moving things.
vG = abs(normal.y) > 0.5 ? position.xz : vec2(dot(position.xz, vec2(-normal.z, normal.x)), position.y);`),t.fragmentShader=t.fragmentShader.replace(`#include <common>`,`#include <common>\n#define WINDOWS ${+!!e}\n${mm}`).replace(`#include <color_fragment>`,`#include <color_fragment>\n${hm}`).replace(`#include <emissivemap_fragment>`,`#include <emissivemap_fragment>\n${gm}`).replace(`#include <lights_fragment_begin>`,q.lights_fragment_begin.replace(`directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ]`,`directLight.color *= ( directLight.visible && receiveShadow ) ? waterShade( getShadow( directionalShadowMap[ i ]`).replace(`vDirectionalShadowCoord[ i ] ) : 1.0;`,`vDirectionalShadowCoord[ i ] ) ) : 1.0;`)).replace(`#include <lights_fragment_end>`,`#include <lights_fragment_end>\n${_m}`).replace(`#include <opaque_fragment>`,`#include <opaque_fragment>\n${vm}`)},t}var bm=2.95,xm=6.8,Sm=5.6,Cm=[[.12,0],[.8,1],[1.3,2],[1.7,3]],wm=[3,0,2,1],Tm=class{spot=[];size=[];count=0;add(e,t,n,r,i,a,o,s=!1){this.count+=i*a,this.spot.push(e,t,n,r),this.size.push(i*(s?xm:bm)/2,(s?2.9:Sm)/2,(Math.round(o*997)+1+a*.999)*(s?-1:1))}build(){let e=(e,t)=>new ri(new Float32Array(wm.map(e=>Cm[e]).flatMap(e=>[[-1,-1],[1,-1],[1,1],[-1,1]].flatMap(([n,r])=>t(n,r,e)))),e),t={position:e(3,(e,t,n)=>[e,n[0],t]),normal:e(3,()=>[0,1,0]),color:e(3,()=>[1,1,1]),kind:e(1,()=>[8]),lay:e(1,(e,t,n)=>[n[1]])},n=new ri(new Uint16Array(Cm.flatMap((e,t)=>[0,1,2,0,2,3].map(e=>e+4*t))),1),r=Em(),i=new Map,{spot:a,size:o}=this;for(let e=0;e<a.length/4;e++){let t=Math.floor(a[4*e]/1700)*8+Math.floor(a[4*e+1]/2e3),n=i.get(t);n||i.set(t,n=[]),n.push(e)}return[...i.values()].map(e=>{let i=new Bs,s=new ui;for(let[e,n]of Object.entries(t))i.setAttribute(e,n);i.setIndex(n),i.setAttribute(`spot`,new Xi(new Float32Array(e.flatMap(e=>a.slice(4*e,4*e+4))),4)),i.setAttribute(`size`,new Xi(new Float32Array(e.flatMap(e=>o.slice(3*e,3*e+3))),3)),i.instanceCount=e.length,i.boundingSphere=s.setFromPoints(e.map(e=>new W(a[4*e],a[4*e+2],-a[4*e+1]))),s.radius+=60;let c=new Ki(i,r);return c.receiveShadow=!0,c})}};function Em(){let e=ym(!1),t=e.onBeforeCompile;return e.customProgramCacheKey=()=>`rows`,e.onBeforeCompile=(n,r)=>{t.call(e,n,r),n.vertexShader=n.vertexShader.replace(`#include <common>`,`#include <common>
attribute vec4 spot; attribute vec3 size; attribute float lay; varying vec3 vRow; varying float vLay;`).replace(`#include <begin_vertex>`,`float ca = cos(spot.w), sa = sin(spot.w); vec2 at = position.xz * size.xy;
vec3 here = vec3(spot.x + at.x * ca - at.y * sa, spot.z + position.y, -(spot.y + at.x * sa + at.y * ca));
vRow = vec3(at.x + size.x, at.y, size.z); vLay = lay;
#include <begin_vertex>
transformed = here;`).replace(`vec4(position, 1.0)`,`vec4(here, 1.0)`).replace(`? position.xz`,`? here.xz`),n.fragmentShader=n.fragmentShader.replace(`#include <common>`,`#include <common>
varying vec3 vRow; varying float vLay;
float carHash(vec2 p){ p = fract(p * vec2(0.1731, 0.3137)); p += dot(p, p.yx + 23.19); return fract((p.x + p.y) * p.x); }`).replace(`#include <map_fragment>`,`{
  // Far away, several stalls share one color, so the rows do not sparkle.
  bool curb = vRow.z < 0.0; float z = abs(vRow.z), pitch = curb ? ${xm.toFixed(2)} : ${bm.toFixed(2)};
  float cs = pitch * exp2(max(0.0, ceil(log2(max(fwidth(vRow.x), 1e-4) / 1.7))));
  vec2 id = vec2(floor(vRow.x / cs), floor(z));
  float k = carHash(id + 0.5), k2 = carHash(id.yx + 7.5), k3 = carHash(id + 31.5);
  if (k > fract(z) / 0.999) discard;
  float u = cs > pitch * 1.5 ? 0.0 : (fract(vRow.x / cs) - 0.5) * cs;
  vec2 p = curb ? vec2(vRow.y, u + (k3 - 0.5) * 1.2) : vec2(u, vRow.y + (k3 - 0.5) * 0.5);
  if (!curb && k2 > 0.5) p.y = -p.y;
  float big = k3 > 0.82 ? 1.0 : 0.0;
  vec2 b = vec2(0.98, 2.35);
  vec3 c = k2 < 0.3 ? vec3(0.9, 0.88, 0.83) : k2 < 0.46 ? vec3(0.5, 0.52, 0.54) : k2 < 0.6 ? vec3(0.2, 0.22, 0.24) : k2 < 0.7 ? vec3(0.05, 0.055, 0.065)
    : k2 < 0.78 ? vec3(0.05, 0.13, 0.27) : k2 < 0.86 ? vec3(0.46, 0.07, 0.045) : k2 < 0.91 ? vec3(0.1, 0.2, 0.15) : k2 < 0.96 ? vec3(0.66, 0.58, 0.44) : vec3(0.28, 0.07, 0.05);
  if (vLay < 0.5) { b += 0.3; c = vec3(0.12, 0.11, 0.1); }
  else if (vLay > 1.5) {
    p.y += 0.42 - big * 0.5; b = vec2(0.86, 1.5 + big * 0.35) - (vLay > 2.5 ? 0.16 : 0.0);
    if (vLay < 2.5) c = vec3(0.05, 0.065, 0.08);
  }
  vec2 q = abs(p) - b + 0.3;
  if (cs < pitch * 1.5 && length(max(q, 0.0)) > 0.3) discard;
  if (vLay < 1.5 && vLay > 0.5 && abs(p.y) > b.y - 0.28) c *= 0.8;
  diffuseColor.rgb = c;
}`)},e}function Dm(e,t,n,r,i,a){let o=ep(t[0]),s=Math.cos(o.a),c=Math.sin(o.a);for(let t=-o.d/2+Sm/2+1,l=0;t<o.d/2-Sm/2;t+=l%2?12:5.8999999999999995,l++){let l=0,u=0;for(let d=-o.w/2+1;d<o.w/2+bm;d+=bm){let f=e=>r(o.x+d*s-(t+e)*c,o.y+d*c+(t+e)*s);if(d<o.w/2-1&&f(-2.8)&&f(Sm/2)&&l<34)l||(u=d),l++;else{if(l>2){let r=u+(l-1)*bm/2,d=Math.max(.12,Math.min(.97,a+(i()-.5)*.5));e.add(o.x+r*s-t*c,o.y+r*c+t*s,n,o.a,l,d,i())}l=0}}}}function Om(e,t,n){let r=Hf(13);for(let i of e.lots)Math.abs($f(i[0]))<500||Dm(n,i,1,(e,n)=>{let r=t.get(e,n);return!!(r&32)&&!(r&263)},r,Math.hypot(i[0][0]+1e3,i[0][1])<1500?.74:.35+r()*.45);for(let t of e.buildings)t.k===`parking`&&Math.abs($f(t.p[0]))>1500&&Dm(n,t.p,t.h*1.5+.1,(e,n)=>Xf(e,n,t.p)&&Qf(e,n,t.p)>2.5,r,.6)}function km(e){let t=e.buildings.filter(e=>e.k===`terminal`).map(e=>e.p),n=[],r=(e,n)=>Math.min(...t.map(t=>Qf(e,n,t)));for(let t of e.stands){let e=t.length;if(e<4||Math.hypot(t[0]-t[e-2],t[1]-t[e-1])<12)continue;let i=r(t[0],t[1]),a=r(t[e-2],t[e-1]),o=i<a,s=Math.min(i,a);if(s>62)continue;let[c,l,u,d]=o?[t[0],t[1],t[2],t[3]]:[t[e-2],t[e-1],t[e-4],t[e-3]],f=Math.hypot(c-u,l-d)||1;n.push({x:c,y:l,ux:(c-u)/f,uy:(l-d)/f,gap:s})}return n}function Am(e,t,n,r=0){let i=t-e.x,a=n-e.y,o=i*e.ux+a*e.uy,s=Math.abs(i*-e.uy+a*e.ux);return o<5+r&&o>-48-r&&s<(o>-9+r?3.4:19.5)+r}var jm=(e,t,n)=>{e.color(3092787,8).box(0,0,t,n,0,.6)},Mm=4016724,Nm=(e,t,n,r,i)=>{e.color(Mm,8),Z(e,[[-t,n,r],[t,n,r],[t,n,i],[-t,n,i]],[0,1,0])},Pm=X(e=>{jm(e,2,3.4),e.color(Y,8).box(0,0,1.9,3.8,.5,1.2),e.color(Mm,8).walls([[-.8,-1.4,.8,-1.4,.8,-.2,-.8,-.2]],1.2,1.95),e.color(Y,8).flat([[-.86,-1.46,.86,-1.46,.86,-.14,-.86,-.14]],1.95)}),Fm=X(e=>{jm(e,1.4,2.6),e.color(0xc9ccca,8).box(0,0,1.8,3.2,.6,1),e.color(Y,8).box(0,0,1.6,2.9,1,2.2)}),Im=X(e=>{e.color(7239031,8).box(0,0,2.6,3.6,.4,.8),e.color(Y,8).box(0,0,2.2,3,.8,2.5)}),Lm=X(e=>{jm(e,1.8,4),e.color(Y,8).box(.1,0,2,5,.6,1.1),e.color(3816768,8),Z(e,[[-.7,-3.6,.9],[.5,-3.6,.9],[.5,4.2,3.2],[-.7,4.2,3.2]],[0,-1,2]),e.color(0xd9d3c6,8);for(let t of[-.72,.52])Z(e,[[t,-3.6,.5],[t,-3.6,1.1],[t,4.2,3.4],[t,4.2,2.8]],[Math.sign(t),0,0])}),Rm=X(e=>{jm(e,2.2,8.4),e.color(0xeef0ec,8);for(let t=0;t<6;t++){let n=t/6*3.1416,r=(t+1)/6*3.1416;Z(e,[[1.3*Math.cos(n),-4.4,1.9+1.3*Math.sin(n)],[1.3*Math.cos(n),2.4,1.9+1.3*Math.sin(n)],[1.3*Math.cos(r),2.4,1.9+1.3*Math.sin(r)],[1.3*Math.cos(r),-4.4,1.9+1.3*Math.sin(r)]],[Math.cos((n+r)/2),0,Math.sin((n+r)/2)])}e.box(0,-1,2.5,6.8,.7,1.9).color(Y,8).box(0,3.6,2.4,2,.6,2.9),Nm(e,1.05,4.62,1.8,2.7)}),zm=X(e=>{jm(e,2.2,8),e.color(Y,8).box(0,3.3,2.4,1.8,.6,2.6),Nm(e,1.05,4.22,1.6,2.4),e.color(0xf6f3ea,8).box(0,-1,2.6,6,2.4,5),e.color(9278100,8).box(0,-1,.4,5.4,.7,2.4).box(0,2.4,2,1.4,2.4,2.6)}),Bm=X(e=>Nf(e,Y)),Vm=X(e=>{e.color(0xe8641f,8).prism(0,0,.45,0,1.1,4,.08)},null),Hm=X(e=>{jm(e,2.4,7.4),e.color(0xc8352b,8).box(0,0,2.6,8.6,.6,2.6),Nm(e,1.15,4.32,1.6,2.45),e.color(0xf6f3ea,8).box(0,-.6,2.3,6.6,2.6,3).color(9278100,8).box(0,-.4,.9,8,3,3.5)}),Um=X(e=>{e.color(Y,2).flat([[-.5,-.5,.5,-.5,.5,.5,-.5,.5]],0)}),Wm=X(e=>{e.color(0xb5b9b8,8).prism(0,0,.5,0,34,5,.25),e.color(0xe9e4d8,8).box(0,0,6,1.2,33,34.2).box(0,0,1.2,6,33.2,34)}),Gm=[0xf2c230,0xf6f3ea,4155020,0xe8a23c,0xdfe0dd];function Km(e,t,n,r){let i=Hf(505),{ground:a}=n,o=n.fine,s=km(e),c=e.buildings.filter(e=>e.k===`terminal`).map(e=>e.p),l=[],u=Ym(e,t),d=(n,r,i)=>qm(t,n,r)&&!s.some(e=>Math.abs(e.x-n)<60&&Math.abs(e.y-r)<60&&Am(e,n,r,i*.75))&&!e.bridges.some(e=>Math.abs(e[0]-n)<90&&Math.abs(e[1]-r)<90&&Zf(n,r,e).d<i+2.6)&&!u.some(e=>Math.abs(e[0]-n)<900&&Zf(n,r,e).d<i+2.4)&&!c.some(e=>Xf(n,r,e)||Qf(n,r,e)<i+.8)&&!l.some(e=>Math.hypot(e[0]-n,e[1]-r)<e[2]+i);for(let e of u)a.draw(e[0],e[1],t=>{let n=e.filter((t,n)=>n%6<2||n>e.length-3);t.color(0xc5beb1,2).ribbon(n,5.4,1.29).color(0xf6f1e6,8);for(let e of[-2.7,2.7])t.ribbon(Ad(n,e),.45,1.3)});for(let e of s){let t=Math.atan2(e.uy,e.ux)-Math.PI/2,n=(t,n)=>[e.x+e.ux*t-e.uy*n,e.y+e.uy*t+e.ux*n],s=(e,a,s,c,u,f=0)=>{let[p,m]=n(a,s);return i()>r||!d(p,m,u)?!1:(l.push([p,m,u]),o.add(e,p,m,1.15,t+c,1.2,1.2,1.2,f),!0)};a.add(Um,...n(1,0),1.34,t,5,.6,1,0xfaf5ea);for(let e of[-1,1])if(i()<.8){let[r,i]=n(-2,e*13);d(r,i,3)&&(a.add(Um,r,i,1.31,t,7.4,10,1,0xf3efe4),a.add(Um,r,i,1.35,t,6.8,9.4,1,0xb9b7b2))}let c=i()<.5?1:-1;if(i()<.8&&s(Pm,10.5,0,Math.PI,2,0xf6f3ea),i()<.8&&s(Lm,-1,c*10,-c*.15,3,Q(i,Gm)),i()<.75){let e=c*(13.6+i()*2),t=2+i()*2;if(s(Pm,t+4.5,e,0,2,Q(i,Gm)))for(let n=0;n<3;n++)s(Fm,t-n*4.2,e,0,1.7,Q(i,[5208680,4155020,0xb9bec0]))}if(i()<.5&&s(i()<.5?zm:Bm,1,-c*(11+i()*3),i()<.3?1.571:0,3.2,Q(i,[0xf6f3ea,4155020,0xe8a23c])),i()<.4&&s(Rm,5+i()*4,-c*(17+i()*3),1.571,4,Q(i,[0xc8553d,4155020,0xf2c230])),i()<.6)for(let e=0;e<3;e++)s(Im,14,-c*(6+e*4.4),0,1.6,Q(i,[0xdfe0dd,0xb9bec0,0xd8cbb0]));for(let e of[-4.4,4.4])s(Vm,4,e,0,.5);for(let e of[-1,1])s(Vm,-12,e*22,0,.5)}for(let e of c)for(let t of tp([...e[0],e[0][0],e[0][1]],62,$f(e[0])>0?-6:6))d(t.x,t.y,1.4)&&(o.add(Wm,t.x,t.y,.8,t.a,1),l.push([t.x,t.y,2]));for(let t of e.apron)for(let n of tp(t[0],46,$f(t[0])>0?9:-9)){if(i()>.5*r||!d(n.x,n.y,6)||e.stands.some(e=>Math.abs(e[0]-n.x)<120&&Zf(n.x,n.y,e).d<24)||e.taxi.some(e=>Zf(n.x,n.y,e).d<34))continue;let t=i();if(t<.4)for(let e=0;e<4;e++)o.add(Im,n.x+Math.cos(n.a)*e*4,n.y+Math.sin(n.a)*e*4,1.1,n.a,1.2,1.2,1.2,Q(i,[0xdfe0dd,0xb9bec0,4155020,0xd8cbb0]));else t<.55?o.add(Hm,n.x,n.y,1.1,n.a,1.2):t<.8?o.add(Bm,n.x,n.y,1.1,n.a,1.2,1.2,1.2,Q(i,Gm)):o.add(Rm,n.x,n.y,1.1,n.a,1.2,1.2,1.2,Q(i,[0xc8553d,0xf2c230]))}}var qm=(e,t,n)=>!(e.get(t,n)&7)&&(!!(e.get(t,n)&256)||[[18,0],[-18,0],[0,18],[0,-18]].some(([r,i])=>e.get(t+r,n+i)&256)),Jm=new WeakMap;function Ym(e,t){let n=Jm.get(e);if(n)return n;let r=e.buildings.filter(e=>e.k===`terminal`).map(e=>e.p),i=km(e),a=[],o=(e,n)=>qm(t,e,n)&&!r.some(t=>Xf(e,n,t)||Qf(e,n,t)<5.8)&&!i.some(t=>Math.abs(t.x-e)<60&&Math.abs(t.y-n)<60&&Am(t,e,n,1.5));for(let e of r){let t=[...e[0],e[0][0],e[0][1]],n=[],r=()=>{if(n.length>18){let e=n;for(let t=0;t<3;t++)e=e.map((t,n)=>n<2||n>=e.length-2?t:(e[n-2]+2*t+e[n+2])/4);a.push(e)}n=[]};for(let i of tp(t,5,$f(e[0])>0?-8.5:8.5)){if(!o(i.x,i.y)){r();continue}let e=n.length;e&&Math.hypot(i.x-n[e-2],i.y-n[e-1])>16&&r(),n.push(i.x,i.y)}r()}return Jm.set(e,a),a}var Xm={type:`change`},Zm={type:`start`},Qm={type:`end`},$m=new Ni,eh=new Ei,th=Math.cos(70*vn.DEG2RAD),nh=new W,rh=2*Math.PI,ih={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},ah=1e-6,oh=class extends cc{constructor(e,t=null){super(e,t),this.state=ih.NONE,this.target=new W,this.cursor=new W,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.keyRotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:`ArrowLeft`,UP:`ArrowUp`,RIGHT:`ArrowRight`,BOTTOM:`ArrowDown`},this.mouseButtons={LEFT:oe.ROTATE,MIDDLE:oe.DOLLY,RIGHT:oe.PAN},this.touches={ONE:se.ROTATE,TWO:se.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._cursorStyle=`auto`,this._domElementKeyEvents=null,this._lastPosition=new W,this._lastQuaternion=new yn,this._lastTargetPosition=new W,this._quat=new yn().setFromUnitVectors(e.up,new W(0,1,0)),this._quatInverse=this._quat.clone().invert(),this._spherical=new sc,this._sphericalDelta=new sc,this._scale=1,this._panOffset=new W,this._rotateStart=new U,this._rotateEnd=new U,this._rotateDelta=new U,this._panStart=new U,this._panEnd=new U,this._panDelta=new U,this._dollyStart=new U,this._dollyEnd=new U,this._dollyDelta=new U,this._dollyDirection=new W,this._mouse=new U,this._performCursorZoom=!1,this._pointers=[],this._pointerPositions={},this._controlActive=!1,this._onPointerMove=ch.bind(this),this._onPointerDown=sh.bind(this),this._onPointerUp=lh.bind(this),this._onContextMenu=gh.bind(this),this._onMouseWheel=fh.bind(this),this._onKeyDown=ph.bind(this),this._onTouchStart=mh.bind(this),this._onTouchMove=hh.bind(this),this._onMouseDown=uh.bind(this),this._onMouseMove=dh.bind(this),this._interceptControlDown=_h.bind(this),this._interceptControlUp=vh.bind(this),this.domElement!==null&&this.connect(this.domElement),this.update()}set cursorStyle(e){this._cursorStyle=e,e===`grab`?this.domElement.style.cursor=`grab`:this.domElement.style.cursor=`auto`}get cursorStyle(){return this._cursorStyle}connect(e){super.connect(e),this.domElement.addEventListener(`pointerdown`,this._onPointerDown),this.domElement.addEventListener(`pointercancel`,this._onPointerUp),this.domElement.addEventListener(`contextmenu`,this._onContextMenu),this.domElement.addEventListener(`wheel`,this._onMouseWheel,{passive:!1}),this.domElement.ownerDocument.addEventListener(`keydown`,this._interceptControlDown,{passive:!0,capture:!0}),this.domElement.style.touchAction=`none`}disconnect(){this.state=ih.NONE,this.domElement.removeEventListener(`pointerdown`,this._onPointerDown),this.domElement.ownerDocument.removeEventListener(`pointermove`,this._onPointerMove),this.domElement.ownerDocument.removeEventListener(`pointerup`,this._onPointerUp),this.domElement.removeEventListener(`pointercancel`,this._onPointerUp),this.domElement.removeEventListener(`wheel`,this._onMouseWheel),this.domElement.removeEventListener(`contextmenu`,this._onContextMenu),this.stopListenToKeyEvents(),this.domElement.ownerDocument.removeEventListener(`keydown`,this._interceptControlDown,{capture:!0}),this.domElement.ownerDocument.removeEventListener(`keyup`,this._interceptControlUp,{capture:!0}),this._controlActive=!1,this._pointers.length=0,this._pointerPositions={},this.domElement.style.touchAction=``,this.domElement.style.cursor=`auto`}dispose(){this.disconnect()}getPolarAngle(){return this._spherical.phi}getAzimuthalAngle(){return this._spherical.theta}getDistance(){return this.object.position.distanceTo(this.target)}listenToKeyEvents(e){e.addEventListener(`keydown`,this._onKeyDown),this._domElementKeyEvents=e}stopListenToKeyEvents(){this._domElementKeyEvents!==null&&(this._domElementKeyEvents.removeEventListener(`keydown`,this._onKeyDown),this._domElementKeyEvents=null)}saveState(){this.target0.copy(this.target),this.position0.copy(this.object.position),this.zoom0=this.object.zoom}reset(){this.target.copy(this.target0),this.object.position.copy(this.position0),this.object.zoom=this.zoom0,this.object.updateProjectionMatrix(),this.dispatchEvent(Xm),this.update(),this.state=ih.NONE}pan(e,t){this._pan(e,t),this.update()}dollyIn(e){this._dollyIn(e),this.update()}dollyOut(e){this._dollyOut(e),this.update()}rotateLeft(e){this._rotateLeft(e),this.update()}rotateUp(e){this._rotateUp(e),this.update()}update(e=null){let t=this.object.position;nh.copy(t).sub(this.target),nh.applyQuaternion(this._quat),this._spherical.setFromVector3(nh),this.autoRotate&&this.state===ih.NONE&&this._rotateLeft(this._getAutoRotationAngle(e)),this.enableDamping?(this._spherical.theta+=this._sphericalDelta.theta*this.dampingFactor,this._spherical.phi+=this._sphericalDelta.phi*this.dampingFactor):(this._spherical.theta+=this._sphericalDelta.theta,this._spherical.phi+=this._sphericalDelta.phi);let n=this.minAzimuthAngle,r=this.maxAzimuthAngle;isFinite(n)&&isFinite(r)&&(n<-Math.PI?n+=rh:n>Math.PI&&(n-=rh),r<-Math.PI?r+=rh:r>Math.PI&&(r-=rh),n<=r?this._spherical.theta=Math.max(n,Math.min(r,this._spherical.theta)):this._spherical.theta=this._spherical.theta>(n+r)/2?Math.max(n,this._spherical.theta):Math.min(r,this._spherical.theta)),this._spherical.phi=Math.max(this.minPolarAngle,Math.min(this.maxPolarAngle,this._spherical.phi)),this._spherical.makeSafe(),this.enableDamping===!0?this.target.addScaledVector(this._panOffset,this.dampingFactor):this.target.add(this._panOffset),this.target.sub(this.cursor),this.target.clampLength(this.minTargetRadius,this.maxTargetRadius),this.target.add(this.cursor);let i=!1;if(this.zoomToCursor&&this._performCursorZoom||this.object.isOrthographicCamera)this._spherical.radius=this._clampDistance(this._spherical.radius);else{let e=this._spherical.radius;this._spherical.radius=this._clampDistance(this._spherical.radius*this._scale),i=e!=this._spherical.radius}if(nh.setFromSpherical(this._spherical),nh.applyQuaternion(this._quatInverse),t.copy(this.target).add(nh),this.object.lookAt(this.target),this.enableDamping===!0?(this._sphericalDelta.theta*=1-this.dampingFactor,this._sphericalDelta.phi*=1-this.dampingFactor,this._panOffset.multiplyScalar(1-this.dampingFactor)):(this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0)),this.zoomToCursor&&this._performCursorZoom){let e=null;if(this.object.isPerspectiveCamera){let t=nh.length();e=this._clampDistance(t*this._scale);let n=t-e;this.object.position.addScaledVector(this._dollyDirection,n),this.object.updateMatrixWorld(),i=!!n}else if(this.object.isOrthographicCamera){let t=new W(this._mouse.x,this._mouse.y,0);t.unproject(this.object);let n=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),this.object.updateProjectionMatrix(),i=n!==this.object.zoom;let r=new W(this._mouse.x,this._mouse.y,0);r.unproject(this.object),this.object.position.sub(r).add(t),this.object.updateMatrixWorld(),e=nh.length()}else console.warn(`WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled.`),this.zoomToCursor=!1;e!==null&&(this.screenSpacePanning?this.target.set(0,0,-1).transformDirection(this.object.matrix).multiplyScalar(e).add(this.object.position):($m.origin.copy(this.object.position),$m.direction.set(0,0,-1).transformDirection(this.object.matrix),Math.abs(this.object.up.dot($m.direction))<th?this.object.lookAt(this.target):(eh.setFromNormalAndCoplanarPoint(this.object.up,this.target),$m.intersectPlane(eh,this.target))))}else if(this.object.isOrthographicCamera){let e=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),e!==this.object.zoom&&(this.object.updateProjectionMatrix(),i=!0)}return this._scale=1,this._performCursorZoom=!1,i||this._lastPosition.distanceToSquared(this.object.position)>ah||8*(1-this._lastQuaternion.dot(this.object.quaternion))>ah||this._lastTargetPosition.distanceToSquared(this.target)>ah?(this.dispatchEvent(Xm),this._lastPosition.copy(this.object.position),this._lastQuaternion.copy(this.object.quaternion),this._lastTargetPosition.copy(this.target),!0):!1}_getAutoRotationAngle(e){return e===null?rh/60/60*this.autoRotateSpeed:rh/60*this.autoRotateSpeed*e}_getZoomScale(e){let t=Math.abs(e*.01);return .95**(this.zoomSpeed*t)}_rotateLeft(e){this._sphericalDelta.theta-=e}_rotateUp(e){this._sphericalDelta.phi-=e}_panLeft(e,t){nh.setFromMatrixColumn(t,0),nh.multiplyScalar(-e),this._panOffset.add(nh)}_panUp(e,t){this.screenSpacePanning===!0?nh.setFromMatrixColumn(t,1):(nh.setFromMatrixColumn(t,0),nh.crossVectors(this.object.up,nh)),nh.multiplyScalar(e),this._panOffset.add(nh)}_pan(e,t){let n=this.domElement;if(this.object.isPerspectiveCamera){let r=this.object.position;nh.copy(r).sub(this.target);let i=nh.length();i*=Math.tan(this.object.fov/2*Math.PI/180),this._panLeft(2*e*i/n.clientHeight,this.object.matrix),this._panUp(2*t*i/n.clientHeight,this.object.matrix)}else this.object.isOrthographicCamera?(this._panLeft(e*(this.object.right-this.object.left)/this.object.zoom/n.clientWidth,this.object.matrix),this._panUp(t*(this.object.top-this.object.bottom)/this.object.zoom/n.clientHeight,this.object.matrix)):(console.warn(`WARNING: OrbitControls.js encountered an unknown camera type - pan disabled.`),this.enablePan=!1)}_dollyOut(e){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale/=e:(console.warn(`WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled.`),this.enableZoom=!1)}_dollyIn(e){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale*=e:(console.warn(`WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled.`),this.enableZoom=!1)}_updateZoomParameters(e,t){if(!this.zoomToCursor)return;this._performCursorZoom=!0;let n=this.domElement.getBoundingClientRect(),r=e-n.left,i=t-n.top,a=n.width,o=n.height;this._mouse.x=r/a*2-1,this._mouse.y=-(i/o)*2+1,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()}_clampDistance(e){return Math.max(this.minDistance,Math.min(this.maxDistance,e))}_handleMouseDownRotate(e){this._rotateStart.set(e.clientX,e.clientY)}_handleMouseDownDolly(e){this._updateZoomParameters(e.clientX,e.clientY),this._dollyStart.set(e.clientX,e.clientY)}_handleMouseDownPan(e){this._panStart.set(e.clientX,e.clientY)}_handleMouseMoveRotate(e){this._rotateEnd.set(e.clientX,e.clientY),this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let t=this.domElement;this._rotateLeft(rh*this._rotateDelta.x/t.clientHeight),this._rotateUp(rh*this._rotateDelta.y/t.clientHeight),this._rotateStart.copy(this._rotateEnd),this.update()}_handleMouseMoveDolly(e){this._dollyEnd.set(e.clientX,e.clientY),this._dollyDelta.subVectors(this._dollyEnd,this._dollyStart),this._dollyDelta.y>0?this._dollyOut(this._getZoomScale(this._dollyDelta.y)):this._dollyDelta.y<0&&this._dollyIn(this._getZoomScale(this._dollyDelta.y)),this._dollyStart.copy(this._dollyEnd),this.zoomToCursor&&(this._performCursorZoom=!0,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()),this.update()}_handleMouseMovePan(e){this._panEnd.set(e.clientX,e.clientY),this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd),this.update()}_handleMouseWheel(e){this._updateZoomParameters(e.clientX,e.clientY),e.deltaY<0?this._dollyIn(this._getZoomScale(e.deltaY)):e.deltaY>0&&this._dollyOut(this._getZoomScale(e.deltaY)),this.update()}_handleKeyDown(e){let t=!1;switch(e.code){case this.keys.UP:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateUp(rh*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,this.keyPanSpeed),t=!0;break;case this.keys.BOTTOM:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateUp(-rh*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,-this.keyPanSpeed),t=!0;break;case this.keys.LEFT:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateLeft(rh*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(this.keyPanSpeed,0),t=!0;break;case this.keys.RIGHT:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateLeft(-rh*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(-this.keyPanSpeed,0),t=!0}t&&(e.preventDefault(),this.update())}_handleTouchStartRotate(e){if(this._pointers.length===1)this._rotateStart.set(e.pageX,e.pageY);else{let t=this._getSecondPointerPosition(e),n=.5*(e.pageX+t.x),r=.5*(e.pageY+t.y);this._rotateStart.set(n,r)}}_handleTouchStartPan(e){if(this._pointers.length===1)this._panStart.set(e.pageX,e.pageY);else{let t=this._getSecondPointerPosition(e),n=.5*(e.pageX+t.x),r=.5*(e.pageY+t.y);this._panStart.set(n,r)}}_handleTouchStartDolly(e){let t=this._getSecondPointerPosition(e),n=e.pageX-t.x,r=e.pageY-t.y,i=Math.sqrt(n*n+r*r);this._dollyStart.set(0,i)}_handleTouchStartDollyPan(e){this.enableZoom&&this._handleTouchStartDolly(e),this.enablePan&&this._handleTouchStartPan(e)}_handleTouchStartDollyRotate(e){this.enableZoom&&this._handleTouchStartDolly(e),this.enableRotate&&this._handleTouchStartRotate(e)}_handleTouchMoveRotate(e){if(this._pointers.length==1)this._rotateEnd.set(e.pageX,e.pageY);else{let t=this._getSecondPointerPosition(e),n=.5*(e.pageX+t.x),r=.5*(e.pageY+t.y);this._rotateEnd.set(n,r)}this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let t=this.domElement;this._rotateLeft(rh*this._rotateDelta.x/t.clientHeight),this._rotateUp(rh*this._rotateDelta.y/t.clientHeight),this._rotateStart.copy(this._rotateEnd)}_handleTouchMovePan(e){if(this._pointers.length===1)this._panEnd.set(e.pageX,e.pageY);else{let t=this._getSecondPointerPosition(e),n=.5*(e.pageX+t.x),r=.5*(e.pageY+t.y);this._panEnd.set(n,r)}this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd)}_handleTouchMoveDolly(e){let t=this._getSecondPointerPosition(e),n=e.pageX-t.x,r=e.pageY-t.y,i=Math.sqrt(n*n+r*r);this._dollyEnd.set(0,i),this._dollyDelta.set(0,(this._dollyEnd.y/this._dollyStart.y)**+this.zoomSpeed),this._dollyOut(this._dollyDelta.y),this._dollyStart.copy(this._dollyEnd);let a=(e.pageX+t.x)*.5,o=(e.pageY+t.y)*.5;this._updateZoomParameters(a,o)}_handleTouchMoveDollyPan(e){this.enableZoom&&this._handleTouchMoveDolly(e),this.enablePan&&this._handleTouchMovePan(e)}_handleTouchMoveDollyRotate(e){this.enableZoom&&this._handleTouchMoveDolly(e),this.enableRotate&&this._handleTouchMoveRotate(e)}_addPointer(e){this._pointers.push(e.pointerId)}_removePointer(e){delete this._pointerPositions[e.pointerId];for(let t=0;t<this._pointers.length;t++)if(this._pointers[t]==e.pointerId){this._pointers.splice(t,1);return}}_isTrackingPointer(e){for(let t=0;t<this._pointers.length;t++)if(this._pointers[t]==e.pointerId)return!0;return!1}_trackPointer(e){let t=this._pointerPositions[e.pointerId];t===void 0&&(t=new U,this._pointerPositions[e.pointerId]=t),t.set(e.pageX,e.pageY)}_getSecondPointerPosition(e){let t=e.pointerId===this._pointers[0]?this._pointers[1]:this._pointers[0];return this._pointerPositions[t]}_customWheelEvent(e){let t=e.deltaMode,n={clientX:e.clientX,clientY:e.clientY,deltaY:e.deltaY};switch(t){case 1:n.deltaY*=16;break;case 2:n.deltaY*=100}return e.ctrlKey&&!this._controlActive&&(n.deltaY*=10),n}};function sh(e){this.enabled!==!1&&(this._pointers.length===0&&(this.domElement.setPointerCapture(e.pointerId),this.domElement.ownerDocument.addEventListener(`pointermove`,this._onPointerMove),this.domElement.ownerDocument.addEventListener(`pointerup`,this._onPointerUp)),this._isTrackingPointer(e)||(this._addPointer(e),e.pointerType===`touch`?this._onTouchStart(e):this._onMouseDown(e),this._cursorStyle===`grab`&&(this.domElement.style.cursor=`grabbing`)))}function ch(e){this.enabled!==!1&&(e.pointerType===`touch`?this._onTouchMove(e):this._onMouseMove(e))}function lh(e){switch(this._removePointer(e),this._pointers.length){case 0:this.domElement.releasePointerCapture(e.pointerId),this.domElement.ownerDocument.removeEventListener(`pointermove`,this._onPointerMove),this.domElement.ownerDocument.removeEventListener(`pointerup`,this._onPointerUp),this.dispatchEvent(Qm),this.state=ih.NONE,this._cursorStyle===`grab`&&(this.domElement.style.cursor=`grab`);break;case 1:let t=this._pointers[0],n=this._pointerPositions[t];this._onTouchStart({pointerId:t,pageX:n.x,pageY:n.y})}}function uh(e){let t;switch(e.button){case 0:t=this.mouseButtons.LEFT;break;case 1:t=this.mouseButtons.MIDDLE;break;case 2:t=this.mouseButtons.RIGHT;break;default:t=-1}switch(t){case oe.DOLLY:if(this.enableZoom===!1)return;this._handleMouseDownDolly(e),this.state=ih.DOLLY;break;case oe.ROTATE:if(e.ctrlKey||e.metaKey||e.shiftKey){if(this.enablePan===!1)return;this._handleMouseDownPan(e),this.state=ih.PAN}else{if(this.enableRotate===!1)return;this._handleMouseDownRotate(e),this.state=ih.ROTATE}break;case oe.PAN:if(e.ctrlKey||e.metaKey||e.shiftKey){if(this.enableRotate===!1)return;this._handleMouseDownRotate(e),this.state=ih.ROTATE}else{if(this.enablePan===!1)return;this._handleMouseDownPan(e),this.state=ih.PAN}break;default:this.state=ih.NONE}this.state!==ih.NONE&&this.dispatchEvent(Zm)}function dh(e){switch(this.state){case ih.ROTATE:if(this.enableRotate===!1)return;this._handleMouseMoveRotate(e);break;case ih.DOLLY:if(this.enableZoom===!1)return;this._handleMouseMoveDolly(e);break;case ih.PAN:if(this.enablePan===!1)return;this._handleMouseMovePan(e)}}function fh(e){this.enabled!==!1&&this.enableZoom!==!1&&this.state===ih.NONE&&(e.preventDefault(),this.dispatchEvent(Zm),this._handleMouseWheel(this._customWheelEvent(e)),this.dispatchEvent(Qm))}function ph(e){this.enabled!==!1&&this._handleKeyDown(e)}function mh(e){switch(this._trackPointer(e),this._pointers.length){case 1:switch(this.touches.ONE){case se.ROTATE:if(this.enableRotate===!1){this.state=ih.NONE;break}this._handleTouchStartRotate(e),this.state=ih.TOUCH_ROTATE;break;case se.PAN:if(this.enablePan===!1){this.state=ih.NONE;break}this._handleTouchStartPan(e),this.state=ih.TOUCH_PAN;break;default:this.state=ih.NONE}break;case 2:switch(this.touches.TWO){case se.DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchStartDollyPan(e),this.state=ih.TOUCH_DOLLY_PAN;break;case se.DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchStartDollyRotate(e),this.state=ih.TOUCH_DOLLY_ROTATE;break;default:this.state=ih.NONE}break;default:this.state=ih.NONE}this.state!==ih.NONE&&this.dispatchEvent(Zm)}function hh(e){switch(this._trackPointer(e),this.state){case ih.TOUCH_ROTATE:if(this.enableRotate===!1)return;this._handleTouchMoveRotate(e),this.update();break;case ih.TOUCH_PAN:if(this.enablePan===!1)return;this._handleTouchMovePan(e),this.update();break;case ih.TOUCH_DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchMoveDollyPan(e),this.update();break;case ih.TOUCH_DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchMoveDollyRotate(e),this.update();break;default:this.state=ih.NONE}}function gh(e){this.enabled!==!1&&e.preventDefault()}function _h(e){e.key===`Control`&&(this._controlActive=!0,this.domElement.ownerDocument.addEventListener(`keyup`,this._interceptControlUp,{passive:!0,capture:!0}))}function vh(e){e.key===`Control`&&(this._controlActive=!1,this.domElement.ownerDocument.removeEventListener(`keyup`,this._interceptControlUp,{passive:!0,capture:!0}))}var yh=new Ei,bh=new ic,xh=new U,Sh=new W,Ch=class extends oh{constructor(e,t){super(e,t),this.screenSpacePanning=!1,this.mouseButtons={LEFT:oe.PAN,MIDDLE:oe.DOLLY,RIGHT:oe.ROTATE},this.touches={ONE:se.PAN,TWO:se.DOLLY_ROTATE},this._panWorldStart=new W}_handleMouseDownPan(e){if(super._handleMouseDownPan(e),this._panOffset.set(0,0,0),this.screenSpacePanning===!0)return;yh.setFromNormalAndCoplanarPoint(this.object.up,this.target);let t=this.domElement.getBoundingClientRect();xh.x=(e.clientX-t.left)/t.width*2-1,xh.y=-((e.clientY-t.top)/t.height)*2+1,bh.setFromCamera(xh,this.object),bh.ray.intersectPlane(yh,this._panWorldStart)}_handleMouseMovePan(e){if(this.screenSpacePanning===!0){super._handleMouseMovePan(e);return}let t=this.domElement.getBoundingClientRect();xh.x=(e.clientX-t.left)/t.width*2-1,xh.y=-((e.clientY-t.top)/t.height)*2+1,bh.setFromCamera(xh,this.object),bh.ray.intersectPlane(yh,Sh)&&(Sh.sub(this._panWorldStart),this._panOffset.copy(Sh).negate(),this.update())}},wh=Math.PI/180,Th=e=>[(e>>16)/255,(e>>8&255)/255,(e&255)/255],Eh=(e,t,n)=>Math.min(n,Math.max(t,e)),Dh=(e,t,n)=>{let r=Eh((n-e)/(t-e),0,1);return r*r*(3-2*r)},Oh=(e,t,n)=>e+(t-e)*n,kh=(e,t,n)=>e.map((e,r)=>Oh(e,t[r],n)),Ah=[-15,0xa8bbff,.72,2570601,1186357,.81,.052,527387,1054251],jh=[[22,0xffeecf,4.4,0xa6c8ff,0x9a8c7c,.72,.1,0xcfa878,0xf3ebdf],[45,0xfff6e2,4.1,0xb0d0ff,0x9c9284,.78,.12,0xcba678,0xf4efe6]],Mh=[Ah,[-9,0xa8a8cc,.8,2771112,1186360,1,.06,1712192,2502751],[-5,0xe0a4b4,1,3960024,1977436,1.3,.07,3817840,4872862],[-3.6,0xff9e8c,1.6,5669088,3686508,1.32,.08,5920892,8026286],[-2,0xffa47c,2.5,8427748,6444654,1.2,.05,8417422,0xb296c4],[.5,0xffb060,5,0x9a9cee,9464420,1.15,.07,0xb4897f,0xeab4ac],[4,0xffcc6c,8,0xa4a6f2,0xaa8468,1,.09,0xcb9a68,0xf6cfae],[10,0xffe0a4,6.3,0xa4b6f6,0xa0866a,.72,.08,0xd0a26c,0xf6dfc4],...jh],Nh=[Ah,[-9,9414894,.85,3101334,1186872,1,.06,1582144,2373726],[-5,0x9fb4e8,.9,4881604,2766938,1.22,.07,3821170,5798566],[-2,0xffb8a8,1.6,8431856,5659264,1.3,.06,7895188,0xa8b2d0],[.5,0xffc4a0,4,9220858,7499912,1.12,.06,0xae9690,0xe4c6c2],[4,0xffd8ac,5.6,9354495,8682628,.92,.06,0xc9a580,0xf1ddcd],[10,0xffe8c8,5.4,0x9cc6ff,9471616,.78,.07,0xcfa97a,0xf3e8da],...jh];function Ph(e,t){let n=Eh(t,e[0][0],e[e.length-1][0]),r=1;for(;r<e.length-1&&n>e[r][0];)r++;let i=e[r-1],a=e[r],o=(n-i[0])/(a[0]-i[0]),s=e=>Oh(i[e],a[e],o),c=e=>kh(Th(i[e]),Th(a[e]),o);return{key:c(1),keyI:s(2),sky:c(3),ground:c(4),skyI:s(5),ambI:s(6),table:c(7),fog:c(8)}}function Fh(e,t){let n=Eh(((t-160)%360+540)%360-180,-120,150);return{alt:Eh(e*.8+17.5,16.5,50),az:152+70*Math.tanh(n/15)+.35*n}}function Ih(e){let t=((e-50)%360+540)%360-180;return{alt:44,az:157-98*Math.tanh(t/12)}}var Lh=({alt:e,az:t})=>[Math.sin(t*wh)*Math.cos(e*wh),Math.sin(e*wh),-Math.cos(t*wh)*Math.cos(e*wh)];function Rh(e,t){let n=Ph(Mh,e),r=Ph(Nh,e),i=1-Dh(168,196,t),a=kh(Lh(Fh(e,t)),Lh(Ih(t)),1-Dh(-7,-3,e)),o=Math.hypot(...a)||1;return{night:w(e),glow:1-Dh(-6,3.5,e),dir:a.map(e=>e/o),key:kh(n.key,r.key,i),keyI:Oh(n.keyI,r.keyI,i),sky:kh(n.sky,r.sky,i),ground:kh(n.ground,r.ground,i),skyI:Oh(n.skyI,r.skyI,i),ambI:Oh(n.ambI,r.ambI,i),table:kh(n.table,r.table,i),fog:kh(n.fog,r.fog,i)}}var zh=[`N`,`NNE`,`NE`,`ENE`,`E`,`ESE`,`SE`,`SSE`,`S`,`SSW`,`SW`,`WSW`,`W`,`WNW`,`NW`,`NNW`];function Bh(e){let t=(e.text??``).toLowerCase(),n=e=>e.test(t),r=n(/heavy/)?1:n(/light|drizzle|flurr/)?.45:.7,i=n(/thunder|squall/),a=n(/snow|sleet|ice|flurr|wintry/),o=i||n(/rain|drizzle|shower/)&&!n(/snow shower/),s=n(/fog|mist|haze|smoke/)||e.visMi!=null&&e.visMi<3,c=o||a||n(/overcast/)?.85:n(/mostly cloudy|broken/)||t===`cloudy`?.74:n(/partly|scattered/)?.6:n(/few|mostly (clear|sunny)/)?.5:.38,l=Math.max(0,zh.indexOf(e.windDir??`W`))*Math.PI/8;return{cover:s?Math.max(c,.8):c,soft:s?1:a?.4:o?.12:0,rain:o?i?1:r:0,snow:a?r:0,heavy:i?1:o?.45+.3*r:n(/overcast/)?.4:n(/mostly cloudy/)?.2:0,knots:Math.min(40,e.windKt??0),to:[-Math.sin(l),Math.cos(l)]}}var Vh=64;function Hh(e,t,n){let r={uShow:{value:0},uCover:{value:0},uSoft:{value:0},uRain:{value:0},uSnow:{value:0},uHeavy:{value:0},uStretch:{value:1},uSlant:{value:0},uFall:{value:0},uWind:{value:new U(1,0)},uDrift:{value:0},uPx:{value:1}},i=new Zo({uniforms:{...um,...r},transparent:!0,premultipliedAlpha:!0,depthWrite:!1,vertexShader:`varying vec2 vP; void main() {
  vec4 w = modelMatrix * vec4(position, 1.0);
  vec3 look = vec3(viewMatrix[0][2], viewMatrix[1][2], viewMatrix[2][2]);
  vP = w.xz - look.xz * (w.y - ${24 .toFixed(1)}) / look.y;
  gl_Position = projectionMatrix * viewMatrix * w;
}`,fragmentShader:`varying vec2 vP; uniform sampler2D uNoise; uniform vec4 uBox; uniform vec3 uSunDir, uSunColor;
uniform float uNight, uGlow, uShow, uCover, uSoft, uRain, uSnow, uHeavy, uStretch, uSlant, uFall, uDrift, uPx; uniform vec2 uWind;
${pm}
float hash(float n) { return fract(sin(n * 91.345) * 47453.5453); }
vec2 along(vec2 p) { return vec2((dot(p, uWind) - uDrift) / uStretch, dot(p, vec2(-uWind.y, uWind.x))); }
float cloud(vec2 q) { return textureLod(uNoise, q / 2600.0, 2.4).g * 0.62 + textureLod(uNoise, q / 1500.0 + 0.37, 1.4).r * 0.38; }
void main() {
  // e: 0 where the dark ends, 1 at the clear middle. Cloud is worn away towards the middle, not thinned, so no haze lies on the map.
  float e = (rimAt(vP) - 270.0) / 400.0;
  if (e < -0.6 || e > 1.0) discard;
  vec2 q = along(vP);
  float n = cloud(q), left = uCover - 0.5 - max(e, 0.0), rim = 1.0 - smoothstep(0.72, 1.0, e);
  float body = smoothstep(0.0, mix(0.10, 0.62, uSoft), n + left) * rim;
  // Lit from the sun's side, with a soft shade on the paper below.
  vec2 sun = normalize(uSunDir.xz + 1e-4), qs = along(vP + sun * 46.0);
  float lit = clamp(0.62 + (n - cloud(qs)) * (5.0 + 4.0 * uHeavy) * (1.0 - 0.7 * uSoft), 0.0, 1.0);
  float shade = smoothstep(0.0, 0.2, cloud(along(vP + sun * 70.0)) + left) * rim * 0.30 * (1.0 - uSoft);
  vec3 day = mix(vec3(0.60, 0.68, 0.78), vec3(1.0, 0.98, 0.94) * mix(vec3(1.0), uSunColor, 0.45), lit) * mix(1.0, 0.42, uHeavy) * (1.0 - 0.6 * uGlow);
  vec3 night = mix(vec3(0.020, 0.028, 0.062), vec3(0.075, 0.095, 0.17), lit) * mix(1.0, 0.7, uHeavy);
  vec3 col = mix(day, night, uNight);
  float a = body * mix(0.93, 0.8, uSoft);
  vec4 sum = vec4(col * a, a + (1.0 - a) * shade);
  if (uRain + uSnow > 0.0) {
    // Falling in front of the board, so sized in screen pixels.
    vec2 f = gl_FragCoord.xy / uPx;
    float zone = smoothstep(1.0, 0.55, e);
    if (uRain > 0.0) {
      float x = (f.x + f.y * uSlant) / 5.0, i = floor(x), h = hash(i), y = fract(f.y / (44.0 + 26.0 * h) + uFall * (1.0 + 0.4 * h) + h * 7.0);
      float s = smoothstep(0.0, 0.05, y) * smoothstep(0.42, 0.3, y) * smoothstep(0.24, 0.1, abs(fract(x) - 0.5)) * step(1.0 - 0.3 - 0.5 * uRain, hash(i + 17.0)) * zone * 0.62;
      sum = mix(sum, vec4(mix(vec3(0.72, 0.82, 0.90), vec3(0.16, 0.21, 0.34), uNight), 1.0), s);
    }
    if (uSnow > 0.0) for (int k = 0; k < 2; k++) {
      vec2 g = (f + vec2(f.y * uSlant * 0.6, uFall * (k == 0 ? 26.0 : 40.0))) / (k == 0 ? 9.0 : 14.0), c = floor(g);
      float h = hash(c.x + c.y * 57.0 + float(k) * 13.0);
      float s = smoothstep(0.24, 0.12, length(fract(g) - 0.3 - 0.4 * vec2(h, fract(h * 7.0)))) * step(0.75 - 0.4 * uSnow, h) * zone * 0.9;
      sum = mix(sum, vec4(mix(vec3(0.98), vec3(0.26, 0.31, 0.44), uNight), 1.0), s);
    }
  }
  // Gone well before the dark is full, over the sheet and over cranes alike.
  float open = 1.0 - edge(vP);
  sum *= uShow * open * open;
  if (sum.a < 0.004) discard;
  // Blended on screen in sRGB: turn the color, not its cover.
  gl_FragColor = vec4(sum.rgb / sum.a, 1.0);
  #include <colorspace_fragment>
  gl_FragColor *= sum.a;
}`}),[a,o,s,c]=t,l=1650,u=new to([[a,o],[s,o],[s,c],[a,c]].map(e=>new U(e[0],e[1])));u.holes.push(new to([[a+l,o+l],[a+l,c-l],[s-l,c-l],[s-l,o+l]].map(e=>new U(e[0],e[1]))));let d=new Ki(new Vo(u),i);d.rotation.x=-Math.PI/2,d.position.y=Vh,d.renderOrder=6,d.visible=!1,e.add(d);let f=null,p=null,m=!1,h=e=>{f=e,r.uCover.value=e.cover,r.uSoft.value=e.soft,r.uRain.value=e.rain,r.uSnow.value=e.snow,r.uHeavy.value=e.heavy,r.uWind.value.set(...e.to),r.uStretch.value=1+Math.min(2.4,Math.max(0,e.knots-7)/9)};return{set(e){if(m=!e.text||e.kind===`snapshot`,m){p=null;return}let t=Bh(e);JSON.stringify(t)!==JSON.stringify(p??f)&&(p=t)},falls:()=>!n&&d.visible&&!!f&&f.rain+f.snow>0,frame(e,t,i,a){um.uReach.value=Math.min(1.15,Math.max(.3,t/4.6)),um.uFar.value=.7*vn.smoothstep(t,1.1,1.65)+.3*vn.smoothstep(t,1.65,2.85);let o=r.uShow,s=n?1:e*1.4;return m?f&&(o.value=Math.max(0,o.value-s))===0&&(f=null):p?f&&(o.value=Math.max(0,o.value-s))!==0||(h(p),p=null):f&&(o.value=Math.min(1,o.value+s)),d.visible=o.value>0,f&&(r.uPx.value=i,r.uSlant.value=(f.to[0]*a.x+f.to[1]*a.z)*Math.min(1,f.knots/26),n||(r.uDrift.value+=e*(3+f.knots*.9),r.uFall.value+=e*(f.rain?1.5:1))),!!p||!!f&&(m||o.value<1)}}}var Uh=4672340,Wh=9143930,Gh=0xfbf7ea,Kh=0xf4bd35,qh=3421757,Jh=84,Yh=1.4,Xh=1.7;function Zh(e,t){let n=Math.hypot(t.x-e.x,t.y-e.y),r=(t.x-e.x)/n,i=(t.y-e.y)/n;return{L:n,ux:r,uy:i,at:(t,n)=>[e.x+r*t+i*n,e.y+i*t-r*n]}}function Qh(e,t,n,r,i,a,o){e.flat([[...t.at(n,i),...t.at(r,i),...t.at(r,a),...t.at(n,a)]],o)}function $h(e,t){let[n,r]=t.ends,i=t.widthM/2,a=Zh(n,r),o=[];e.color(Wh,3),Qh(e,a,0,a.L,-i-10,i+10,1.21),e.color(Uh,3),Qh(e,a,0,a.L,-i,i,Yh);for(let[t,i]of[[n,r],[r,n]])eg(e,Zh(t,i),t.displacedM);e.color(Gh,8);for(let t of[-i+1.5,i-1.5])Qh(e,a,0,a.L,t-.9,t+.9,Xh);for(let[t,a]of[[n,r],[r,n]]){let n=Zh(t,a),r=t.displacedM;if(r>0){e.color(Gh,8),Qh(e,n,r-3,r,-i,i,Xh);for(let t=25;t<r-40;t+=70)rg(e,n,t,24)}e.color(Gh,8);for(let t=0;t<6;t++)for(let i of[-1,1]){let a=i*(3+t*3.4);Qh(e,n,r+6,r+52,a-1,a+1,Xh)}for(let t of[-1,1])Qh(e,n,r+305,r+350,t*11-3.5,t*11+3.5,Xh);for(let t of[152,457,610])for(let i of[-1,1])Qh(e,n,r+t,r+t+23,i*11-1.4,i*11+1.4,Xh);o.push(ig(t,n,r+88))}e.color(Gh,8);for(let t=n.displacedM+125;t<a.L-r.displacedM-125;t+=61)Qh(e,a,t,t+36.6,-.9,.9,Xh);return o}function eg(e,t,n){let r=[[n+60,0],[n+230,.8],[n+520,1],[n+900,.35],[n+1350,0]],i=[[-12.5,0],[-7.5,.85],[-3,.5],[0,.22],[3,.5],[7.5,.85],[12.5,0]],a=e=>Fd(Uh,qh,e);e.color(Uh,3);for(let n=1;n<r.length;n++)for(let o=1;o<i.length;o++){let[s,c]=r[n-1],[l,u]=r[n],[d,f]=i[o-1],[p,m]=i[o],h=([e,t])=>[e,1.46,-t];e.blend([h(t.at(s,p)),h(t.at(l,p)),h(t.at(l,d)),h(t.at(s,d))],[a(c*m),a(u*m),a(u*f),a(c*f)])}}function tg(e,t){let n=[];for(let r of t){let t=Zh(r.ends[0],r.ends[1]),i=r.ends[0],a=(e,n)=>[(e-i.x)*t.ux+(n-i.y)*t.uy,(e-i.x)*t.uy-(n-i.y)*t.ux];for(let r of e)for(let e=2;e<r.length;e+=2){let[i,o]=a(r[e-2],r[e-1]),[s,c]=a(r[e],r[e+1]),l=Math.hypot(s-i,c-o);for(let a of[-84,Jh]){if((o-a)*(c-a)>=0)continue;let u=(a-o)/(c-o),d=i+(s-i)*u;if(d<0||d>t.L||Math.abs(c-o)/l<.5)continue;let f=(c-o)*-a>0?1:-1,p={x:r[e-2]+(r[e]-r[e-2])*u,y:r[e-1]+(r[e+1]-r[e-1])*u,ux:f*(r[e]-r[e-2])/l,uy:f*(r[e+1]-r[e-1])/l};n.some(e=>Math.hypot(e.x-p.x,e.y-p.y)<30)||n.push(p)}}}return n}function ng(e,t,n,r){let i=(e,n)=>[t.x+t.ux*e-t.uy*n,t.y+t.uy*e+t.ux*n],a=(t,n,a)=>e.flat([[...i(t,n),...i(t+.75,n),...i(t+.75,a),...i(t,a)]],r);e.color(2895411,8).flat([[...i(-4.2,-n),...i(2.6,-n),...i(2.6,n),...i(-4.2,n)]],r-.05),e.color(Kh,8),a(-3.6,-n,n),a(-2,-n,n);for(let e of[-.4,1.2])for(let t=-n;t<n;t+=3)a(e,t,Math.min(n,t+1.7))}function rg(e,t,n,r){Qh(e,t,n,n+r,-.8,.8,Xh),e.flat([[...t.at(n+r,-4),...t.at(n+r+10,0),...t.at(n+r,4)]],Xh)}function ig(e,t,n){let r=e.id.replace(/\D/g,``),i=e.id.replace(/\d/g,``),a=document.createElement(`canvas`);a.width=128,a.height=i?256:150;let o=a.getContext(`2d`);o.fillStyle=`#fbf7ea`,o.textAlign=`center`,o.textBaseline=`middle`,o.font=`800 118px "Arial Narrow", Arial, sans-serif`,o.fillText(r,64,66,122),i&&o.fillText(i,64,192,122);let s=new ya(a);s.colorSpace=Et,s.anisotropy=4;let c=new Ki(new Bo(29,i?58:34),new $o({map:s,transparent:!0,depthWrite:!1})),[l,u]=t.at(n,0);return c.rotation.set(-Math.PI/2,0,Math.atan2(t.uy,t.ux)-Math.PI/2),c.position.set(l,1.75,-u),c}var ag=.516,og=1.06,sg=3.98,cg=(e,t)=>e<t?2900/Math.max(.42,e/t):2900,lg=1.344;function ug(e,t){let n=e<t,r=n?Math.min(e/650,Math.max(240,t-210)/700):lg*Math.min(e/1650,t/911);return{x:n?2080:2950,y:n?-1230:-2050,zoom:cg(e,t)/t*r/sg,alt:0,az:ag,pol:og}}var dg=(e,t)=>Math.min(.62,ug(e,t).zoom/(e<t?1:lg)*.72);function fg(e,t,n,r){let i=Math.min(340+420/Math.max(r,.3),1500);e=Math.min(n[2]-i,Math.max(n[0]+i,e)),t=Math.min(n[3]-i,Math.max(n[1]+i,t));let a=1700,o=Math.min(n[2]-a,Math.max(n[0]+a,e)),s=Math.min(n[3]-a,Math.max(n[1]+a,t)),c=Math.hypot(e-o,t-s);return c>a-i?[o+(e-o)*(a-i)/c,s+(t-s)*(a-i)/c]:[e,t]}var pg=(e,t)=>e[0]*t[0]+e[1]*t[1]+e[2]*t[2];function mg(e){let t=Math.hypot(e[0],e[2])||1,n=[e[2]/t,0,-e[0]/t];return{x:n,y:[e[1]*n[2]-e[2]*n[1],e[2]*n[0]-e[0]*n[2],e[0]*n[1]-e[1]*n[0]]}}var hg=250,gg=e=>2**(Math.ceil(Math.log2(e)*3)/3);function _g(e,t,n,r=1){let{x:i,y:a}=mg(e),o=(e,t)=>{let n=e.map(e=>pg(e,t));return[Math.min(...n),Math.max(...n)]},s=e=>{let r=o(t,e),i=o(n,e),a=Math.max(r[0],i[0]),s=Math.min(r[1],i[1]);return s>a?[a,s]:r},c=e=>{let[t,n]=s(e),i=gg((n-t)*1.12*r),a=i/16;return{lo:t,hi:n,size:i,mid:Math.round((t+n)/2/a)*a}},l=c(i),u=c(a),d=s(e),f=Math.floor(d[0]/400)*400-200,p=Math.ceil((d[1]+hg/Math.max(.2,e[1]))/400)*400+200;return{near:[0,1,2].map(t=>i[t]*l.mid+a[t]*u.mid+e[t]*p),w:l.size,h:u.size,depth:p-f,key:[l.size,l.mid,u.size,u.mid,f,p].map(e=>e.toFixed(2)).join(),need:[l.lo,l.hi,u.lo,u.hi,f,p],box:[l.mid-l.size/2,l.mid+l.size/2,u.mid-u.size/2,u.mid+u.size/2,f,p]}}var vg=[20,18,16],yg=[7,9,19];function bg(e){let t=Math.min(1,Math.max(0,e.night));return new K().setRGB(...vg.map((e,n)=>(e+(yg[n]-e)*t)/255),Et)}var $={land:0xe3d2ad,marsh:0x98a66c,green:9545814,airfield:9939800,lots:0x9c9a98,water:2985637,shallow:7259072,shore:0xefe2c6,quayFace:4603966,apron:0xd3cbbd,apronEdge:0xf1e8d8,lane:0xbcb4a7,laneEdge:0xaba294,casing:9406329,lead:0xe9ab22,oil:0xa49a8a,quay:0xd3c4a5,taxi:6251114,worn:5198426,taxiEdge:0xbcb19d,minor:0xc3baab,mid:9277074,major:7040115,curb:0xe9dec8,dash:0xf6efdf,centre:0xe6c268,ballast:9732972,bed:0xa3a099,stone:9078398,floor:0x9b9993,kerb:0xd0ccc2,rail:5917762,guideway:0xe0583a,guideEdge:0xf4866a,pillar:0xd9cfbd},xg={terminal:0xf1eade,station:0xe0603f,parking:0xc9c2b6,hangar:9416898,tower:0xfffaf0},Sg={terminal:4165544,station:0xf4e6cf,parking:0xd6cbb9,hangar:0xdde3e4,tower:7312547},Cg={A:[0xf8f5ee,4885684],B:[0xeedfc4,4036758],C:[0xe4e6e1,3899046]},wg=e=>e.p[0][1]>100?`C`:e.p[0][0]<-1300?`A`:`B`,Tg=[0xf6ecd9,0xe3dfd7,0xfaf4e6,0xb7aa9c,9280163,0xd98f6b,0xe6cf9f,0xc7cdb4,0xc77a5c],Eg=[0xe4cda9,0xd9d2c4,0xe9d9bd,0xcfc4b4,0xdcb995],Dg=[0xb9b6ae,0xafada6,0xc0bcb2,0xa8a7a2],Og=1.75,kg=.72,Ag=.22,jg=new W(0,1,0);function Mg(e,t,n){let{small:r,light:i}=Ld;if(i){let t=e.getContext.bind(e);e.getContext=((e,n)=>{let r=t(e,n),i=r?.getExtension.bind(r);return r&&(r.getExtension=(e=>/multi_draw|parallel/.test(e)?null:i(e))),r}),q.batching_pars_vertex=q.batching_pars_vertex.replace(/!\s*defined\(\s*GL_ANGLE_multi_draw\s*\)/,`1`)}let a=new bd({canvas:e,antialias:!i,stencil:!0,...!r&&{powerPreference:`low-power`}});a.setPixelRatio(i?Math.min(1.5,devicePixelRatio):Math.min(2,innerWidth<700?devicePixelRatio:Math.max(1.5,devicePixelRatio))),a.shadowMap.enabled=!i,a.shadowMap.type=1,a.shadowMap.autoUpdate=!1;let o=new wr;o.background=new K(0,0,0),um.uBox.value.set(...t.meta.box);let s=!1,c=zg(t,()=>s);o.add(c.all,Bg(t));for(let e of Ng)o.add(e);let l=new Cs(0xf4f5ff,0xc2ad92,1),u=new zs(0xffffff,.2);o.add(l,u);let d=new Rs(0xfff0d6,2.75);d.castShadow=!i;let f=Math.min(a.capabilities.maxTextureSize,r?1536:4096);d.shadow.mapSize.set(f,f);let p=d.shadow.map=new zn(f,f,{format:L}),m=p.depthTexture=new ba(f,f);m.compareFunction=515,m.minFilter=m.magFilter=me,d.shadow.radius=innerWidth<700?1.4:2.2,o.add(d,d.target);for(let e of[l,u,d])e.layers.enableAll();let h=new Is(-1,1,1,-1,10,24e3),g=12e3,_=ug(innerWidth,innerHeight);h.position.set(0,g,1);let v=()=>i?Promise.resolve():Promise.race([a.compileAsync(o,h),new Promise(e=>setTimeout(e,6e3))]),y=v(),b=new Ch(h,e);b.enableDamping=!0,b.dampingFactor=.12,b.zoomToCursor=!0,b.minPolarAngle=.3,b.maxPolarAngle=1.06,b.minZoom=dg(innerWidth,innerHeight),b.maxZoom=14,b.mouseButtons={LEFT:oe.PAN,MIDDLE:oe.DOLLY,RIGHT:oe.ROTATE},b.touches={ONE:se.PAN,TWO:se.DOLLY_ROTATE};let x=[],S=!1,C=!1,w=0,T=0,E=!1,D=()=>{!S&&C&&!E&&(S=!0,requestAnimationFrame(je))},O=e=>{try{return e()}catch(e){console.error(e)}},k=matchMedia(`(prefers-reduced-motion: reduce)`).matches,A=t.meta.box,j=Hh(o,A,k),M=new W,N=new W,P=new W,ee=[-40,90].flatMap(e=>[A[0],A[2]+1100].flatMap(t=>[-A[1],-A[3]].map(n=>[t,e,n]))),F=Rh(40,220),te=``,ne=0,re=null,ie=!1,ae=0,ce=0;function le(){h.matrix.extractBasis(M,N,P);let e=h.right/h.zoom,t=h.top/h.zoom,n=b.target,r=[];for(let i of[-5,90])for(let[a,o]of[[-e,-t],[e,-t],[e,t],[-e,t]]){let e=n.x+M.x*a+N.x*o,t=M.y*a+N.y*o,s=n.z+M.z*a+N.z*o,c=(i-t)/P.y;r.push([e+P.x*c,i,s+P.z*c])}let i=performance.now(),o=b.getAzimuthalAngle();Math.abs(o-ae)>1e-4&&(ae=o,ce=i);let s=_g(F.dir,r,ee);if(s.key===te)return;if(ie=i-w<250){let e=re&&s.need.every((e,t)=>t%2?e<=re.box[t]:e>=re.box[t]);if(e&&re.w<=s.w*1.3&&re.h<=s.h*1.3)return;let t=r,a=1.26;if(i-ce<250){let e=Math.max(...r.map(e=>Math.hypot(e[0]-n.x,e[2]-n.z)))*1.036;t=[-5,90].flatMap(t=>Array.from({length:12},(r,i)=>[n.x+e*Math.cos(i*Math.PI/6),t,n.z+e*Math.sin(i*Math.PI/6)])),a=1.1}if(s=_g(F.dir,t,ee,a),e&&re.w<=s.w&&re.h<=s.h)return}te=s.key,re=s;let c=d.shadow.camera,l=Math.max(s.w,s.h)/f;d.position.set(...s.near),d.target.position.set(s.near[0]-F.dir[0],s.near[1]-F.dir[1],s.near[2]-F.dir[2]),Object.assign(c,{left:-s.w/2,right:s.w/2,top:s.h/2,bottom:-s.h/2,near:0,far:s.depth}),c.updateProjectionMatrix(),d.shadow.bias=-l*.9/s.depth,d.shadow.normalBias=l*1.1,a.shadowMap.needsUpdate=!0}let ue=[e=>{s=e>1&&!i;for(let e of c.fine)e.visible=s}],de=new Ln,fe=-1,pe=(e,t)=>{let n=t*e.zoom/(e.top-e.bottom);return{ppm:n,level:n>kg?2:+(n/a.getPixelRatio()>Ag)}};o.onBeforeRender=(e,t,n)=>{let{ppm:r,level:i}=pe(n,a.getCurrentViewport(de).w);if(r!==fe){fe=r;for(let e of ue)e(i,r)}};let he=a.getPixelRatio(),ge=Math.min(he,r?1.25:1),_e=a.getContext(),ve=()=>_e.getExtension(`EXT_disjoint_timer_query_webgl2`),ye=ve(),be=!1,xe=0,Se=0,Ce=0,we=0,Te=0,Ee=null,De=!1,Oe=1/0,ke=(e,t)=>{let n=a.getPixelRatio();e>t&&n>ge&&(a.setPixelRatio(Math.max(ge,n*.8)),D())};function Ae(e){let t=e-xe,n=be;if(xe=e,be=!1,e<Oe)De=!1;else if(ye){if(!Ee||!De||!_e.getQueryParameter(Ee,_e.QUERY_RESULT_AVAILABLE)||(De=!1,_e.getParameter(ye.GPU_DISJOINT_EXT))||(Se+=_e.getQueryParameter(Ee,_e.QUERY_RESULT)/1e6,++Ce<40))return;ke(Se/Ce,22),Se=Ce=0}else t>1e3||t<4||(n?(Se+=t,++Ce<60||(ke(Se/Ce,Math.max(28,(Te?we/Te:17)*1.5+4)),Se=Ce=we=Te=0)):(we+=t,Te++))}function I(){let e=!De&&ye;e&&(Ee??=_e.createQuery(),_e.beginQuery(e.TIME_ELAPSED_EXT,Ee)),a.render(o,h),e&&(_e.endQuery(e.TIME_ELAPSED_EXT),De=!0)}function je(e){if(S=!1,E)return;be=!0,b.update();let t=b.target,[n,r]=fg(t.x,-t.z,A,h.zoom),i=-r;(n!==t.x||i!==t.z)&&(h.position.x+=n-t.x,h.position.z+=i-t.z,t.x=n,t.z=i),h.updateMatrixWorld(),le(),k||(um.uTime.value+=Math.min(.1,Math.max(0,(e-ne)/1e3)));let o=h.matrixWorld.elements;j.frame(Math.min(.1,Math.max(0,(e-ne)/1e3)),(h.top-h.bottom)/h.zoom/innerHeight,a.getPixelRatio(),{x:o[0],z:o[2]})&&D(),ne=e,O(I),x.forEach(O),ie&&(clearTimeout(T),T=window.setTimeout(D,280)),z??=Ye()}b.addEventListener(`change`,()=>{w=performance.now(),D()});function Me(e){let t=e.map(e=>e.visible),n=a.shadowMap.needsUpdate;for(let t of e)t.visible=!0,t.layers.set(1);h.layers.set(1),a.shadowMap.needsUpdate=!1,a.setScissor(0,0,1,1),a.setScissorTest(!0),O(()=>a.render(o,h)),h.layers.set(0),a.shadowMap.needsUpdate=n,a.setScissorTest(!1),e.forEach((e,n)=>{e.visible=t[n],e.layers.set(0)}),C&&O(I)}let Ne=!0,Pe=0,Fe=()=>{clearTimeout(Pe),Pe=window.setTimeout(()=>{E&&(document.hidden?Fe():(document.body.classList.remove(`ready`),document.body.classList.add(`failed`)))},8e3)};e.addEventListener(`webglcontextlost`,e=>{e.preventDefault(),E=!0,Ne=!document.hidden,S=!1,Ee=null,De=!1,Fe()}),e.addEventListener(`webglcontextrestored`,()=>{clearTimeout(Pe),document.body.classList.contains(`failed`)&&(document.body.classList.remove(`failed`),document.body.classList.add(`ready`)),r&&!i&&n?n(Ne):(E=!1,ye=ve(),Ee=null,De=!1,te=``,fe=-1,a.shadowMap.needsUpdate=!0,D())});let Ie=new Set,Le=!1,R=()=>Ie.size>0||performance.now()-w<300;addEventListener(`pointerdown`,t=>{Le=!1,t.target===e&&Ie.add(t.pointerId)},!0);for(let e of[`pointerup`,`pointercancel`])addEventListener(e,t=>{Ie.delete(t.pointerId)&&(Le=e===`pointerup`&&t.pointerType!==`mouse`)},!0);addEventListener(`click`,t=>{Le&&t.detail&&t.target!==e&&(t.preventDefault(),t.stopPropagation()),Le=!1},!0);let z=null,Re=``;function ze(){let e=innerWidth,t=innerHeight,n=cg(e,t),r=Re;if(a.setSize(e,t,!1),h.left=-n*e/t/2,h.right=-h.left,h.top=n/2,h.bottom=-n/2,h.updateProjectionMatrix(),r!==(Re=`${e}x${t}`)&&r){let n=Ye(),r=e=>Math.hypot(n.x-e.x,n.y-e.y)<2&&Math.abs(n.zoom/e.zoom-1)+Math.abs(n.az-e.az)+Math.abs(n.pol-e.pol)<.01,i=!z||r(z)||r(_);Object.assign(_,ug(e,t)),b.minZoom=dg(e,t),i&&(Xe(_),z=null)}D()}addEventListener(`resize`,ze),ze();let Be=document.querySelector(`meta[name="theme-color"]`);function Ve(e){F=e;let[t,n,r]=F.dir;d.color.setRGB(...F.key,Et),d.intensity=F.keyI*1.08,l.color.setRGB(...F.sky,Et),l.groundColor.setRGB(...F.ground,Et),l.intensity=F.skyI*.86,u.intensity=F.ambI*.55,um.uNight.value=F.night,um.uGlow.value=F.glow,um.uSunDir.value.set(t,n,r),um.uSunColor.value.copy(d.color),um.uSky.value.copy(l.color),um.uFog.value.copy(bg(F)).multiplyScalar(.4),o.background.copy(um.uFog.value);let i=`#${um.uFog.value.getHexString(Et)}`;document.documentElement.style.setProperty(`--edge`,i),Be&&(Be.content=i),te=``,D()}let He=(e,t,n)=>{let r=h.matrixWorldInverse.elements,i=h.zoom,a=r[0]*e-r[8]*t+r[12],o=r[1]*e-r[9]*t+r[13];return Math.abs(a)<(h.right-h.left)/2/i+n&&Math.abs(o)<(h.top-h.bottom)/2/i+n},Ue=()=>b.getAzimuthalAngle()*-180/Math.PI,We=()=>Math.abs(b.getAzimuthalAngle())<.02;function Ge(e){let t=b.getAzimuthalAngle(),n=Math.atan2(Math.sin(e-t),Math.cos(e-t)),r=performance.now(),i=new W,a=e=>{let o=k?1:Math.min(1,(e-r)/350),s=t+n*(1-(1-o)**3);i.copy(h.position).sub(b.target).applyAxisAngle(jg,s-b.getAzimuthalAngle()),h.position.copy(b.target).add(i),D(),o<1&&requestAnimationFrame(a)};requestAnimationFrame(a)}let Ke=()=>Ge(0),qe=()=>Ge(We()?_.az:0);function Je(e,t,n=0){let r=b.target.clone(),i=performance.now(),a=new W().subVectors(h.position,b.target),o=Math.hypot(a.x,a.z)||1,s=n*o/a.y,c=new W(e-a.x/o*s,0,-t-a.z/o*s),l=e=>{let t=k?1:Math.min(1,(e-i)/500),n=1-(1-t)**3,a=new W().lerpVectors(r,c,n).sub(b.target);b.target.add(a),h.position.add(a),D(),t<1&&requestAnimationFrame(l)};requestAnimationFrame(l)}let Ye=()=>({x:b.target.x,y:-b.target.z,alt:0,zoom:h.zoom,az:b.getAzimuthalAngle(),pol:b.getPolarAngle()});function Xe(e){let t=Math.sin(e.az),n=Math.cos(e.az),r=e.alt*Math.tan(e.pol);b.target.set(e.x-t*r,0,-e.y-n*r),h.position.set(b.target.x+t*Math.sin(e.pol)*g,Math.cos(e.pol)*g,b.target.z+n*Math.sin(e.pol)*g),h.zoom=e.zoom,h.updateProjectionMatrix()}Xe(_);let Ze=[],Qe=0,$e=0;(function e(t){if(requestAnimationFrame(e),Ae(t),document.hidden||E||t-Qe<(s||t-w<400?31:43))return;Qe=t;let n=!1;for(let e of Ze)n=O(()=>e(t))||n;j.falls()&&t-$e>60&&($e=t,n=!0),n&&D()})(0);async function et(e){await Promise.all([y,v(),e]).then(v).catch(e=>console.error(e)),C=!0,Oe=performance.now()+3e3,D(),setTimeout(()=>R()||s||Me(c.fine),2500)}return{camera:h,controls:b,renderer:a,scene:o,sees:He,heading:Ue,faceNorth:Ke,toggleNorth:qe,northUp:We,home:_,panTo:Je,getView:Ye,setView:Xe,setAir:Ve,setWeather:e=>{j.set(e),D()},air:()=>F,addMover:e=>{Ze.push(e)},addLevel:e=>{ue.push(e),fe=-1},level:()=>pe(h,a.domElement.height),open:et,requestRender:D,onRender:e=>x.push(e),stats:()=>({calls:a.info.render.calls,triangles:a.info.render.triangles}),busy:R,prime:Me}}var Ng=[];function Pg(e,t,n,r,i,a,o){let s=jd(n)>0?1:-1,c=Ad(n,-.5*s,!0),l=Ad(n,a*s,!0),u=n.length/2,d=r+o;e.color(i,8),t.color(i,8);for(let i=0;i<u;i++){let a=(i+1)%u,o=s>0?[i,a]:[a,i],f=(e,t,n)=>[e[2*o[t]],n,-e[2*o[t]+1]],p=n[2*o[1]]-n[2*o[0]],m=n[2*o[1]+1]-n[2*o[0]+1],h=Math.hypot(p,m);h<.001||(e.quad(f(c,0,d),f(c,1,d),f(l,1,d),f(l,0,d),[0,1,0]),e.quad(f(c,0,r-1),f(c,1,r-1),f(c,1,d),f(c,0,d),[m/h,0,p/h]),t.quad(f(l,1,r),f(l,0,r),f(l,0,d),f(l,1,d),[-m/h,0,-p/h]))}}function Fg(e,{x:t,y:n,r},i){let a=e=>[Array.from({length:32},(r,i)=>i%2?n+e*Math.sin((i-1)*Math.PI/16):t+e*Math.cos(i*Math.PI/16))];e.color(0xe9e4d8,8).walls(a(r),0,i).flat(a(r),i).color(0xd2ccbf,8).flat(a(r*.93),i+.3)}function Ig(e,t){let n=t.filter(e=>!k(e.x,e.y)).map(e=>{let n=160,r=0;for(let i of t){let t=Math.hypot(i.x-e.x,i.y-e.y);i!==e&&t<n&&t>1&&(n=t,r=Math.atan2(i.y-e.y,i.x-e.x))}return{...e,a:r,half:e.r+(e.r>12?7.5:3.5)}});for(let[t,r,i]of[[$.kerb,1.2,.58],[$.floor,0,.6]]){e.color(t,8);for(let t of n){let n=Math.cos(t.a)*(t.half+r),a=Math.sin(t.a)*(t.half+r);e.flat([[t.x-n+a,t.y-a-n,t.x+n+a,t.y+a-n,t.x+n-a,t.y+a+n,t.x-n-a,t.y-a+n]],i)}}}function Lg(e,t,n,r,i){let a=n.h*Og,o=(n.m??0)*Og,s=Math.abs(jd(n.p[0]))/2,c=s>1100;if(i){Fg(e,i,a);return}if(n.k===`other`){let i=(e,t,n)=>e[Math.floor((r*7919+n*1049)%9973/9973*t)];e.color(i(Eg,5,1),a>9&&(s<6e3||a>40)?0:8).walls(n.p,o,a),e.color(i(Tg,c?5:9,2),7).flat(n.p,a),c&&Pg(e,t,n.p[0],a,0xfbf5e8,1.5,1.1);return}let l=n.k===`terminal`?Cg[wg(n)]:[xg[n.k],Sg[n.k]];e.color(l[1],{terminal:5,station:0,parking:11,hangar:8,tower:0}[n.k]).walls(n.p,o,a),e.color(l[0],n.k===`parking`?3:7).flat(n.p,a);for(let r of n.p)Pg(e,t,r,a,n.k===`station`?0xf08a6c:0xffffff,n.k===`terminal`?1.8:1.4,n.k===`parking`?2.2:1.4)}function Rg(e,t,n,r,i,a){let o=i/2;for(let s=2;s<t.length;s+=2){let c=t[s]-t[s-2],l=t[s+1]-t[s-1],u=Math.hypot(c,l);if(!(u<.001)){for(;o+r<=u;o+=r+i)e.ribbon([t[s-2]+c*o/u,t[s-1]+l*o/u,t[s-2]+c*(o+r)/u,t[s-1]+l*(o+r)/u],a,n);o=Math.max(0,o-u)}}}function zg(e,t){let[n,r,i,a]=e.meta.box,o=new Td,s=new Td,c=new Td;o.color($.land,10).flat([[n,r,i,r,i,a,n,a]],0),e.industrial?.forEach((e,t)=>o.color(Dg[t%4],2).flat(e,.12+t%4*.015)),e.site?.forEach(e=>o.color(0xa3937a,0).flat(e,.24)),e.marsh.forEach(e=>o.color($.marsh,1).flat(e,.2)),e.airfield.forEach(e=>o.color($.airfield,1).flat(e,.4)),e.green.forEach(e=>o.color($.green,1).flat(e,.55)),Ig(o,Sp(e)),e.lots.forEach(e=>{o.color($.lots,3).flat(e,.7),o.color($.curb,8).ribbon([...e[0],e[0][0],e[0][1]],1.6,.74)});let l=d([...e.green,...e.marsh].filter(([e])=>k(e[0],e[1],600))),u=d(e.water),f=(e,t,n,r)=>{let i=Math.hypot(n-e,r-t)||1,a=-(r-t)/i*9,o=(n-e)/i*9,s=(e+n)/2,c=(t+r)/2;return u(s+a,c+o)&&u(s-a,c-o)};e.water.forEach(e=>{o.color($.water,4).flat(e,.8);let t=Math.abs(jd(e[0]))>4e5;e.forEach((e,n)=>{let r=jd(e)>0==(n===0)?1:-1,i=e.length/2,a=Array.from({length:i},(t,r)=>{let a=2*r,o=2*((r+1)%i);return n===0&&f(e[a],e[a+1],e[o],e[o+1])});if(t){let t=e.length/2,n=Array.from({length:t},(n,r)=>{let i=2*r,a=2*((r+1)%t),o=(e[i]+e[a])/2,s=(e[i+1]+e[a+1])/2,c=e[a]-e[i],u=e[a+1]-e[i+1],d=Math.hypot(c,u)||1,f=20/d;return k(e[i],e[i+1])&&k(e[a],e[a+1])&&(d>420||!(l(o-u*f,s+c*f)||l(o+u*f,s-c*f)))});o.color($.shallow,4),Nd(o,e,0,46*r,.83,e=>n[e]||n[(e+t-1)%t]?$.water:$.shallow,()=>$.water,!0,e=>n[e]||a[e])}if(!a.includes(!0))o.color($.shore,8).ribbon([...e,e[0],e[1]],t?2.6:2,.86);else{let n=a.findIndex((e,t)=>e&&!a[(t+1)%i])+1,r=[],s=()=>{r.length>2&&o.color($.shore,8).ribbon(r,t?2.6:2,.86),r=[]};for(let t=0;t<i;t++){let c=(n+t)%i,l=2*c,u=2*((c+1)%i);a[c]?(s(),o.color($.water,4).ribbon([e[l],e[l+1],e[u],e[u+1]],14,.81)):(r.length||r.push(e[l],e[l+1]),r.push(e[u],e[u+1]))}s()}if(t)for(let t=0;t<e.length;t+=2){let n=(t+2)%e.length;k(e[t],e[t+1])&&k(e[n],e[n+1])&&o.color($.quayFace,8).ribbon([e[t],e[t+1],e[n],e[n+1]],2.2,.87)}})});let p=(e,t,n)=>Math.min(Math.abs(e-t),Math.abs(e-n))<3;for(let[t]of e.water){if(Math.abs(jd(t))<4e5)continue;let e=jd(t)>0?-1:1;for(let s=0;s<t.length;s+=2){let c=(s+2)%t.length,l=t[s],u=t[s+1],d=t[c],f=t[c+1];if(Math.hypot(d-l,f-u)<300||p(l,n,i)&&p(d,n,i)||p(u,r,a)&&p(f,r,a)||!k(l,u)||!k(d,f))continue;o.color($.quay,2);let m=[l,u,d,f];Md(o,m,0,250*e,.75,$.quay,$.quay),Md(o,m,250*e,330*e,.74,$.quay,$.land)}}e.islands.forEach(e=>o.color($.land,10).flat(e,.9));for(let{k:t,p:[n]}of e.buildings)(t===`terminal`||t===`hangar`||Math.abs(jd(n))>1600&&Pd([n[0],n[1],n[0]+1,n[1]],e.airfield).length)&&o.color($.apron,2).ribbon([...n,n[0],n[1]],t===`terminal`?40:24,.9,!0);let m=new Map,h=new Set,g=(e,t)=>Math.round(e[t])*9973+Math.round(e[t+1]),_=e=>[[0,2],[e.length-2,e.length-4]].map(([t,n])=>[t,Math.atan2(e[t+1]-e[n+1],e[t]-e[n])]);for(let{p:t}of[...e.roads.minor,...e.roads.mid,...e.roads.major]){for(let e=2;e<t.length-2;e+=2)h.add(g(t,e));for(let[e,n]of _(t)){let r=g(t,e),i=m.get(r)??[];i.some(e=>Math.cos(n-e)<-.99)&&h.add(r),m.set(r,[...i,n])}}let v=(e,t,n)=>{o.ribbon(e,t,n);for(let[r,i]of _(e))if(!h.has(g(e,r)))for(let a of[1,2])o.only(a,()=>o.disc(e[r],e[r+1],t/2,n,a>1?2:5,i-Math.PI/2,Math.PI))};o.color($.minor,3);for(let t of e.roads.minor)v(t.p,t.w*1.15,.95);let y=new Set(e.oneway?.mid);for(let t of[`mid`,`major`])e.roads[t].forEach((e,n)=>{let r=e.b*.1,i=e.w*1.15,a=(t===`major`?1.09:1.065)+r;e.b?o.color(6117456,8).ribbon(e.p,i+7.4,1.1).color($.curb,8).ribbon(e.p,i+3.8,1.02+r):(o.color($.curb,8),v(e.p,i+(t===`major`?3.4:2.4),1.02+r)),o.color($[t],3),v(e.p,i,a-.02),o.color($.dash,8),t===`major`&&e.w>7?(o.only(2,()=>Rg(o,e.p,a,11,17,.9)),o.only(1,()=>{for(let t of[-2.1,2.1])Rg(o,Ad(e.p,t),a,9,17,.8)})):t===`mid`&&o.only(1,()=>{y.has(n)?Rg(o,e.p,a,7,14,.7):o.color($.centre,8).ribbon(e.p,.7,a)})});e.rail.forEach(e=>{let t=(e.length>>2)*2,n=!k(e[t],e[t+1]);n&&o.color($.bed,8).ribbon(e,11,.62),o.color(n?$.stone:$.ballast,8).ribbon(e,5.2,1.48),o.color($.rail,8).ribbon(e,1.7,1.5)});for(let t of e.taxi)o.color($.taxiEdge,3).ribbon(t,37,1.2,!0),o.color(Kh,8).ribbon(t,25.4,1.225,!0),o.color($.taxi,3).ribbon(t,23.4,1.25,!0),Md(o,t,-8,0,1.262,$.taxi,$.worn),Md(o,t,0,8,1.262,$.worn,$.taxi),o.color(Kh,8).ribbon(t,1.5,1.33);e.apron.forEach(e=>{e.forEach(e=>o.color($.apronEdge,8).ribbon([...e,e[0],e[1]],2.4,1.272,!0)),o.color($.apron,2).flat(e,1.28)});let b=e.taxi.flatMap(t=>Pd(t,e.apron).map(n=>{let r=[];for(let[i,a]of[[0,2],[n.length-2,-2]]){let o=a>0?0:t.length-2,s=n[i]-n[i+a],c=n[i+1]-n[i+a+1],l=Math.hypot(s,c)||1;if(Math.hypot(n[i]-t[o],n[i+1]-t[o+1])<1){r.push([n[i],n[i+1]]);continue}let u=[n[i],n[i+1]];for(let t=1;t<12&&Pd([...u,n[i]+s*t/l,n[i+1]+c*t/l],e.apron).length;t++)u[0]=n[i]+s*t/l,u[1]=n[i+1]+c*t/l;a>0?n.unshift(...u):n.push(...u)}return(e,t)=>{o.ribbon(n,e,t);for(let[n,i]of r)o.disc(n,i,e/2,t,16)}}));o.color($.laneEdge,8);for(let e of b)e(25.4,1.287);o.color($.lane,2);for(let e of b)e(24,1.294);o.color($.casing,8);for(let e of b)e(2.5,1.312);for(let t of e.stands){let n=t.length,r=t[n-2],i=t[n-1],a=t.slice(),s=r-t[n-4],c=i-t[n-3],l=Math.hypot(s,c)||1,u=s/l,d=c/l;if(!Pd(a,e.apron).length||(o.color($.casing,8).ribbon(t,1.7,1.306),o.color($.lead,8).ribbon(t,.95,1.32),!e.gates.some(e=>Math.hypot(e.x-r,e.y-i)<60)))continue;let f=(e,t)=>[r-u*e-d*t,i-d*e+u*t],p=[...f(44,0),...f(34,0),...f(8,0),...f(0,0)],m=e=>Fd($.apron,$.oil,[0,.8,1,.2][e]),h=()=>$.apron;o.color($.apron,2),Nd(o,p,-5.5,0,1.283,h,m),Nd(o,p,0,5.5,1.283,m,h),o.color($.lead,8).ribbon([...f(0,-4),...f(0,4)],1.1,1.321)}for(let t of tg(e.taxi,e.runways))ng(o,t,11.6,1.36);Ng=e.runways.flatMap(e=>$h(o,e));let x=xp(e);e.buildings.forEach((e,t)=>Lg(s,c,e,t,x.get(e))),e.guideway.forEach(e=>{s.color($.guideway,8).beam(e,6.5,31,34),s.color($.guideEdge,8);for(let t of[-2.8,2.8])s.beam(Ad(e,t),.9,34,34.8)});let S=new gr,C=ym(),w=new vf(12,9).pour(o).ground(C,t),T=new vf(12,9).pour(c).build(C);return w.forEach((e,t)=>{e.renderOrder=1+t*.01}),S.add(...w,...new vf(12,9).pour(s).build(C),...T),{all:S,fine:T}}function Bg(e){let t=e.guideway.flatMap(e=>kd(e,38)),n=new ia(new wa(1.6,1.9,31,6,1,!0),new $o({color:$.pillar}),t.length),r=new Hn;return t.forEach((e,t)=>n.setMatrixAt(t,r.makeTranslation(e.x,15.5,-e.y))),n.castShadow=!0,n}var Vg=1.75,Hg=0xfdf8ec,Ug=X(e=>{e.color(0xd9d7d0,8).box(0,0,3.6,2.4,0,1.9).color(8357770,8).flat([[-1.4,-.8,1.4,-.8,1.4,.8,-1.4,.8]],1.98)}),Wg=X(e=>{e.color(0xe4e1d9,8).box(0,0,8,4.4,0,2.8).color(8357770,8);for(let t of[-2.4,0,2.4])e.flat([[t-.95,-1.4,t+.95,-1.4,t+.95,1.4,t-.95,1.4]],2.88)}),Gg=X(e=>{e.color(0xc2c6c6,8).box(0,0,1.4,1.4,0,1.5)}),Kg=X(e=>{e.color(Y,5);for(let t of[-1,1])Z(e,[[-.5,t*.5,0],[.5,t*.5,0],[.5,0,1],[-.5,0,1]],[0,t,1]);for(let t of[-1,1])Z(e,[[t*.5,-.5,0],[t*.5,.5,0],[t*.5,0,1]],[t,0,0])}),qg=X(e=>{e.color(3559787,5),Z(e,[[-.5,-.5,.3],[.5,-.5,.3],[.5,.5,1.1],[-.5,.5,1.1]],[0,-1,1]),e.color(0xcfd2d0,8),Z(e,[[-.5,.5,0],[.5,.5,0],[.5,.5,1.1],[-.5,.5,1.1]],[0,1,0])}),Jg=X(e=>{e.color(0xf7f3e8,8).prism(0,0,.3,0,1.5,4);for(let t=0;t<8;t++){let n=t/8*6.283,r=(t+1)/8*6.283;for(let t of[1,-1])Z(e,[[0,.1,1.8],[2*Math.cos(n),.9+Math.sin(n)*.9,2.6+Math.sin(n)*1.4],[2*Math.cos(r),.9+Math.sin(r)*.9,2.6+Math.sin(r)*1.4]],[0,t,t])}}),Yg=X(e=>{e.color(Y,7).flat([[-.5,-.5,.5,-.5,.5,.5,-.5,.5]],0)}),Xg=[0xc9b89c,0xa7adb0,0xb79c86,0xd9d3c4,0xb4b9a2,9674920,0xc2a78a];function Zg(e,t){let n=e.length/2,r=$f(e)>0?1:-1,i=[];for(let a=0;a<n;a++){let o=(a+n-1)%n,s=(a+1)%n,c=e[2*a]-e[2*o],l=e[2*a+1]-e[2*o+1],u=e[2*s]-e[2*a],d=e[2*s+1]-e[2*a+1],f=Math.hypot(c,l)||1,p=Math.hypot(u,d)||1;c/=f,l/=f,u/=p,d/=p;let m=-(l+d),h=c+u,g=Math.hypot(m,h);if(g<.3){i.push(e[2*a],e[2*a+1]);continue}let _=r*t/Math.max(.5,g/2)/g;i.push(e[2*a]+m*_,e[2*a+1]+h*_)}return i}function Qg(e,t,n,r){let i=Hf(301),a=xp(e);for(let o of e.buildings){let{tiny:e,homes:s,fine:c}=a.has(o)?Ep:n,l=o.p,u=Math.abs($f(l[0])),d=o.h*Vg;if(u<260||o.k===`station`||o.k===`tower`||o.k===`parking`&&u<1500)continue;let f=o.k===`terminal`;if(o.k===`parking`)continue;if(o.k===`hangar`){$g(o,t,n,d);continue}let p=ep(l[0]),m=Math.cos(p.a),h=Math.sin(p.a),g=(e,t)=>[p.x+e*m-t*h,p.y+e*h+t*m];if(f){e_(o,d,n,i,r);continue}u>420&&u/(p.w*p.d)>.93&&i()<.5&&s.add(Yg,p.x,p.y,d+.08,p.a,p.w-5,p.d-5,1,Q(i,Xg));let _=u/(p.w*p.d)>.86,v=3.2,y=(e,t,n,r)=>[[-1,-1],[1,-1],[1,1],[-1,1]].every(([i,a])=>{let[o,s]=g(e+i*(n/2+v),t+a*(r/2+v));return Xf(o,s,l)});if(u>2400&&(_||u>6e3&&d<34)){let t=i(),n=Math.max(1,Math.floor(p.d/16));if(t<.2){for(let t=-p.d/2+5;t<p.d/2-5;t+=4.2)for(let n=-p.w/2+12;n<p.w/2-10;n+=16)if(Math.abs(n)<p.w*.36&&y(n,t,15,3)&&i()<r){let[r,i]=g(n,t);e.add(qg,r,i,d,p.a,15,3,1)}}else if(t<.85){let e=Math.max(11,Math.sqrt(u/50));for(let t=0;t<n;t++)for(let r=-p.w/2+8;r<p.w/2-6;r+=e){let e=(t+.5-n/2)*16;if(y(r,e,4,2)){let[t,n]=g(r,e);c.add(Yg,t,n,d+.2,p.a,4.8,2.2,1,0xa9c9d4)}}}for(let t=_?0:-p.w*.43+7;t<(_?1:p.w*.43);t+=14)(_||y(t,p.d*.12,14,1.6))&&e.add(Yg,...g(t,p.d*.12),d+.12,p.a,_?p.w*.86:14.1,1.6,1,0xfaf4e6)}let b=Math.min(u>6e3?18:8,Math.round(u/800)+1);for(let e=0,t=0;e<b&&t<b*2;t++){let t=(i()-.5)*(p.w-8),n=(i()-.5)*(p.d-8)*.8,a=u>1500&&i()<.35;if(i()>r||!y(t,n,a?8:3.6,a?4.4:2.4))continue;let[o,s]=g(t,n),l=i(),f=p.a+(i()<.25?Math.PI/2:0);e++,c.add(a?Wg:l<.62?Ug:l<.9?Gg:Jg,o,s,d,f,1)}d>34&&s.add(Rf,...g(0,0),d,p.a,13,9,5,0xd9c7ab)}}function $g(e,t,{tiny:n},r){let i=e.p,a=ep(i[0]),o=Math.cos(a.a),s=Math.sin(a.a);for(let e=-a.w/2+6;e<a.w/2-4;e+=9){let t=a.x+e*o,c=a.y+e*s;if(Xf(t,c,i))for(let e=-a.d/2+4,l=e,u=!1;e<a.d/2+4;e+=8){let d=t-e*s,f=c+e*o,p=e<a.d/2-4&&Xf(d,f,i)&&Qf(d,f,i)>4,m=(l+e)/2-4;u&&!p&&n.add(Rf,t-m*s,c+m*o,r,a.a,.9,e-l,.5,0xc9d8df),p&&!u&&(l=e),u=p}}let c=i[0];for(let e=0;e<c.length;e+=2){let i=(e+2)%c.length,a=c[i]-c[e],o=c[i+1]-c[e+1],s=Math.hypot(a,o),l=$f(c)>0?1:-1,u=o/s*l,d=-a/s*l,f=(c[e]+c[i])/2,p=(c[e+1]+c[i+1])/2;if(s<34||!(t.get(f+u*22,p+d*22)&256))continue;let m=Math.atan2(o,a),h=Math.floor((s-8)/9);for(let e=0;e<h;e++){let t=(e-(h-1)/2)*9;n.add(Rf,f+a/s*t+u*.4,p+o/s*t+d*.4,0,m,8.5,.8+e%2*.5,r*.74,e%2?0xe6edf0:0xd3dee3)}n.add(Rf,f+u*.5,p+d*.5,r*.75,m,s-6,1.6,1.5,0xe0603f)}}function e_(e,t,{tiny:n,homes:r},i,a){let o=e.p,s=wg(e),c=[...o[0],o[0][0],o[0][1]],l=$f(o[0])>0?1:-1,u=[],d=(e,t,n)=>u.every(r=>Math.hypot(r[0]-e,r[1]-t)>r[2]+n);if(s===`B`)for(let[e,r,i]of t_)!Xf(e,r,o)||Qf(e,r,o)<i*.9||(u.push([e,r,i*.66]),n.draw(e,r,n=>{n.color(0xf7ecd6,7).prism(e,r,i*.66,t,t+1.2,20,i*.6).color(4889752,5).prism(e,r,i*.24,t+1.2,t+4.6,12),n.color(Hg,8).prism(e,r,i*.28,t+4.6,t+5.3,12);for(let a=0;a<12;a++)n.obox(e+Math.cos(a*.5236)*i*.43,r+Math.sin(a*.5236)*i*.43,i*.34,.8,a*.5236,t+1.2,t+1.75)}));else for(let e of a_(o))u.push([e.x,e.y,3]),r.add(s===`A`?r_:i_,e.x,e.y,t,e.a,8.4,s===`A`?7:Math.min(11,e.d*.62),s===`A`?3.6:3.8,5083061);let f=(e,t,n)=>Xf(e,t,o)&&Qf(e,t,o)>n-.7,p=[[Zg(o[0],12)[0],Zg(o[0],12)[1]]],m=(e,t,n)=>p.every(r=>Math.hypot(r[0]-e,r[1]-t)>n)&&p.push([e,t])>0,h=0;for(let e of[42,29,17])for(let o of tp(c,15,l*e,8))f(o.x,o.y,e)&&d(o.x,o.y,9)&&m(o.x,o.y,14.2)&&(h++%5<3?r.add(Kg,o.x,o.y,t,o.a,11.5,4.2,1.7,0xa9cbd6):i()<a&&n.add(Wg,o.x,o.y,t,o.a,1.1));h=0;for(let e of tp(c,12.5,l*8.4,6))if(f(e.x,e.y,8)&&d(e.x,e.y,3)&&m(e.x,e.y,8.5)&&i()<a){let r=h++%6;r===2?n.add(Rf,e.x,e.y,t+.4,e.a,11,.9,.9,0xcdd0cd):r===5?n.add(i()<.25?Jg:Gg,e.x,e.y,t,e.a,1.1):n.add(Ug,e.x,e.y,t,e.a,1.15)}n.draw(o[0][0],o[0][1],e=>{e.color(0xf0e6d2,7);let n=Zg(o[0],4.4),r=n.length,i=Zg(o[0],5.4);for(let a=0;a<r;a+=2){let s=(a+2)%r;Xf((n[a]+n[s])/2,(n[a+1]+n[s+1])/2,o)&&Math.hypot(n[s]-n[a],n[s+1]-n[a+1])>6&&Z(e,[[n[a],n[a+1],t+.15],[n[s],n[s+1],t+.15],[i[s],i[s+1],t+.15],[i[a],i[a+1],t+.15]],[0,0,1])}})}var t_=[[-471,-50,42.6],[-579,-284,32.4],[-696,-509,32.1]],n_=[-.5,-.5,.5,-.5,.5,.5,-.5,.5],r_=X(e=>{e.color(Y,5).walls([n_],0,.8).color(Hg,8).box(0,0,1,1.1,.8,.96).color(0xa9cbd6,5).flat([[-.5,-.4,.5,-.4,.5,.4,-.5,.4]],.98)}),i_=X(e=>{let t=[[.5,0],[.46,.45],[.22,.92],[-.22,.92],[-.46,.45],[-.5,0]];for(let n=0;n<5;n++){let[r,i]=t[n],[a,o]=t[n+1],s=n%4==0;e.color(s?Y:0xf4f1ea,s?5:7),Z(e,[[-.5,r,i],[.5,r,i],[.5,a,o],[-.5,a,o]],[0,r+a,1])}e.color(Hg,8);for(let n of[-.5,.5])Z(e,t.map(([e,t])=>[n,e,t]),[n,0,0])});function a_(e,t=8,n=9,r=30){let i=[];for(let a of e){let o=$f(a)>0==(a===e[0])?1:-1;for(let s of tp([...a,a[0],a[1]],t,o*.5)){let a=-Math.sin(s.a)*o,c=Math.cos(s.a)*o,l=99;for(let t of e)for(let e=0;e<t.length;e+=2){let n=(e+2)%t.length,r=t[n]-t[e],i=t[n+1]-t[e+1],o=a*i-c*r,u=t[e]-s.x,d=t[e+1]-s.y,f=(u*i-d*r)/o,p=(u*c-d*a)/o;f>1&&f<l&&p>=0&&p<=1&&(l=f)}let u=l/2,d=s.x+a*u,f=s.y+c*u;u>n&&u<r&&Qf(d,f,e)>u*.55&&i.every(e=>Math.hypot(e.x-d,e.y-f)>t*.9)&&i.push({x:d,y:f,a:s.a,d:u})}}let a=e=>i.filter(n=>Math.hypot(e.x-n.x,e.y-n.y)<t*3.2&&Math.abs(Math.sin(e.a-n.a))<.3);for(let e=0;e<3;e++)i=i.map(e=>{let t=a(e),n=Math.cos(e.a),r=Math.sin(e.a),i=t.reduce((t,i)=>t+(i.y-e.y)*n-(i.x-e.x)*r,0)/t.length;return{...e,x:e.x-r*i,y:e.y+n*i}});return i.filter(t=>a(t).length>3&&Qf(t.x,t.y,e)>t.d*.55)}var o_=X(e=>{e.color(0x9a9d9b,8).box(0,0,1.6,1.6,0,5),e.color(0xe8e4da,8).prism(0,0,3.1,5,10.2,8)},e=>{e.color(0xe8e4da,8).prism(0,0,3.1,5,10.2,6)}),s_=X(e=>{e.color(0xd0cec6,8).flat([[-.3,-.5,.3,-.5,.3,.5,-.3,.5]],1);for(let t of[-1,1])Z(e,[[-.3,t*.5,0],[.3,t*.5,0],[.3,t*.5,1],[-.3,t*.5,1]],[0,t,0])},null),c_=X(e=>{e.color(0xe3dfd5,8).box(0,.4,5.2,5,5.2,9.9).color(0xc9c8c1,8).box(0,.4,5.6,5.2,9.9,10.4),e.color(4935506,8).box(0,3.4,4.4,1.2,5.4,9.5),e.color(4016724,8),Z(e,[[2.64,-.8,7],[2.64,1.8,7],[2.64,1.8,8.9],[2.64,-.8,8.9]],[1,0,0]),Z(e,[[-2.64,-.8,7],[-2.64,1.8,7],[-2.64,1.8,8.9],[-2.64,-.8,8.9]],[-1,0,0])},e=>{e.color(0xd9d5cb,8).box(0,.4,5.4,5.1,5.2,10.4).color(4935506,8).box(0,3.4,4.4,1.2,5.4,9.5)}),l_=X(e=>{e.color(9278100,8).box(-2.5,0,.5,.6,.8,6.4).box(2.5,0,.5,.6,.8,6.4).box(0,0,5,.5,2.4,3.1),e.color(3487802,8).box(-2.5,0,.8,2.2,0,1).box(2.5,0,.8,2.2,0,1),e.color(0xe8a23c,8).box(0,0,4.6,.6,4.6,5)},null);function u_(e,t,n,r,i,a,o,s,c){let l=Math.hypot(r-t,i-n),u=Math.atan2(i-n,r-t);if(e(Rf,(t+r)/2,(n+i)/2,o,u,l,a,s-o,0xf1ece0),!c)return;let d=Math.max(1,Math.floor(l/c));for(let c=0;c<=d;c++){let l=c/d;e(s_,t+(r-t)*l,n+(i-n)*l,o-.2,u,1,a+.5,s-o+.5,0)}}function d_(e,t){let n=(e,n)=>Math.min(...t.map(t=>Xf(e,n,t)?0:Qf(e,n,t))),r=(t,n,r)=>e.some((e,i)=>i!==r&&[0,e.length-2].some(r=>Math.hypot(e[r]-t,e[r+1]-n)<1.5));return e.map((e,t)=>{let i=e.length,a=[e[0],e[1]],o=[e[i-2],e[i-1]],s=r(...a,t),c=r(...o,t),l=n(...a),u=n(...o),d=Math.min(l,u)>5&&s!==c?c:u<l,f=[];for(let t=0;t<i;t+=2){let n=d?i-2-t:t;f.push(e[n],e[n+1])}return{p:f,free:!(d?s:c)}})}function f_(e,t){let{tiny:n}=t,r=(e,t,r,i,a,o,s,c,l)=>n.add(e,t,r,i,a,o,s,c,l);for(let{p:t,free:i}of d_(e.bridges,e.buildings.filter(e=>e.k===`terminal`).map(e=>e.p))){let e=t.length,a=e-2,o=i&&e>4&&Math.hypot(t[a]-t[a-2],t[a+1]-t[a-1])<5?a-2:a;for(let e=2;e<=o;e+=2){let a=t[e-2],s=t[e-1],c=t[e],l=t[e+1],u=Math.hypot(c-a,l-s);if(e===o&&i&&u>12){let e=.55,t=a+(c-a)*e,i=s+(l-s)*e,o=Math.atan2(l-s,c-a)-Math.PI/2;u_(r,a,s,t,i,4.3,5.6,9.6,4.2),u_(r,t,i,c,l,3.6,5.4,9.1,4.2),n.add(l_,a+(c-a)*.8,s+(l-s)*.8,0,o,1)}else u_(r,a,s,c,l,4.3,5.6,9.6,u>8?6:0);(e<o||!i)&&n.add(o_,c,l,0,0,1)}if((o>2||Math.hypot(t[2]-t[0],t[3]-t[1])>12)&&n.add(o_,t[0],t[1],0,0,.8,.8,1),i){let e=t[a]-t[a-2],r=t[a+1]-t[a-1];n.add(c_,t[o],t[o+1],0,Math.atan2(r,e)-Math.PI/2,1)}}}function p_(e,t,n){let{tiny:r,homes:i}=n;for(let n of e.buildings)if(n.k===`terminal`){let e=n.p[0],i=$f(e)>0?1:-1;for(let n=0;n<e.length;n+=2){let a=(n+2)%e.length,o=e[a]-e[n],s=e[a+1]-e[n+1],c=Math.hypot(o,s),l=s/c*i,u=-o/c*i;if(c<22)continue;let d=(e[n]+e[a])/2,f=(e[n+1]+e[a+1])/2,p=Math.atan2(s,o);if([10,16,24,32].some(e=>t.get(d+l*e,f+u*e)&1)&&![10,20,30].some(e=>t.get(d+l*e,f+u*e)&256)){r.add(Rf,d+l*4.4,f+u*4.4,9.4,p,c-2,8.8,.9,Hg),r.add(Rf,d+l*8.7,f+u*8.7,8.9,p,c-2,.5,1.9,0xe0603f);for(let e=-c/2+5;e<c/2-3;e+=11)r.add(Rf,d+o/c*e+l*7.8,f+s/c*e+u*7.8,.5,p,.7,.7,9,0xcfcabf);r.add(Rf,d+l*5,f+u*5,.5,p,c,9,.7,0xe6ded0)}}}for(let t of e.buildings)if(t.k===`station`&&t.n!==`Newark Liberty Airport Station`){let e=ep(t.p[0]);i.add(h_,e.x,e.y,t.h*Vg,e.a,e.w*.96,e.d*.9,33-t.h*Vg,0xf4e6cf),r.add(m_,e.x,e.y,33,e.a,e.w*1.04,e.d*1.06,1)}let a=e.stations.find(e=>e.name===`RailLink`);if(a)for(let n of e.rail)for(let i of tp(n,14,6.5)){let o=Math.hypot(i.x-a.x+60,i.y-a.y+25);o>190||e.rail.some(e=>e!==n&&Zf(i.x,i.y,e).d<3.4)||t.get(i.x,i.y)&1||Zf(i.x,i.y,n).d<5||(r.add(Rf,i.x,i.y,.6,i.a,14.2,4.6,2.2,0xe6ded0),o<120&&(r.add(Rf,i.x,i.y,2.8,i.a,.6,.6,5,9411228),r.add(Rf,i.x,i.y,7.8,i.a,14.2,5,.6,0xe0603f)),t.box(i.x,i.y,14,8,i.a,1))}g_(e,n)}var m_=X(e=>{for(let t of[-.46,-.15,.15,.46])for(let n of[-.46,.46])e.color(0xd9d3c6,8).box(t,n,.012,.03,0,8.4);e.color(0xe9e0cf,8).box(0,.36,.98,.24,0,1).box(0,-.36,.98,.24,0,1);let t=e=>{let t=e/8*Math.PI;return[.5*Math.cos(t),8+4.6*Math.sin(t)]};for(let n=0;n<8;n++){let[r,i]=t(n),[a,o]=t(n+1);e.color(n===3||n===4?0xbcd6dc:0xfaf1e0,n===3||n===4?5:7),Z(e,[[-.5,r,i],[.5,r,i],[.5,a,o],[-.5,a,o]],[0,(r+a)/2,.5]),e.color(0xfaf5ea,8);for(let t of[-1,1])Z(e,[[t*.5,r,i],[t*.5,a,o],[t*.5,a*.93,8+(o-8)*.8],[t*.5,r*.93,8+(i-8)*.8]],[t,0,0])}}),h_=X(e=>{e.color(Y,0).walls([[-.5,-.5,.5,-.5,.5,.5,-.5,.5]],0,1).flat([[-.5,-.5,.5,-.5,.5,.5,-.5,.5]],1)});function g_(e,{tiny:t}){let n=e.buildings.find(e=>e.k===`tower`);if(!n)return;let{x:r,y:i}=ep(n.p[0]),a=n.h*Vg+6;t.draw(r,i,e=>{let t=(t,n,a,o,s,c=s)=>{let l=Math.cos(t*.5236),u=Math.sin(t*.5236),d=(e,t,a)=>[r+l*e-u*n*t,i+u*e+l*n*t,a];Z(e,[d(s,1,a),d(s,-1,a),d(c,-1,o),d(c,1,o)],[l,u,0])};e.color(0xf3ece0,8).prism(r,i,8.15,0,64,12).prism(r,i,8.15,64,79,12,12.4);for(let n of[14,28,42,56]){e.color(6845040,6);for(let e=1.5;e<12;e+=3)t(e,.7,n-8,n-2,7.92);e.color(0xd9cfbd,8).prism(r,i,8.3,n,n+.8,12)}e.prism(r,i,13.4,79,80.2,12),e.color(9417389,6).prism(r,i,12,80.2,83.4,12,12.4).color(5210776,6).prism(r,i,12.4,83.4,a,12,14),e.color(0xf3ece0,8);for(let e=0;e<12;e++)t(e,.3,80.2,a,12.1,14.1),t(e,.13,80.2,82,13.2);e.color(0xfaf5ea,8).prism(r,i,14.8,a,a+1.4,12,13.8).prism(r,i,5,a+1.4,a+4,10,4.4),e.color(0x9a9d9b,8).prism(r,i,.5,a+4,a+25-7,5,.25).prism(r+3,i+1,.25,a+4,a+12,4,.1).prism(r-3,i-1.5,.25,a+4,a+11,4,.1),e.color(0xe0603f,8).prism(r,i,.7,a+25-7,a+25-6,5)})}var __=X(e=>{e.color(Y,2).box(0,0,1,1,0,1)}),v_=X(e=>{e.color(Y,8).flat([[-.5,-.5,.5,-.5,.5,.5,-.5,.5]],0)}),y_=X(e=>{e.color(Y,8).prism(0,0,1,0,.42,9,.5).prism(0,0,.5,.42,.56,9,.12)}),b_=X(e=>{e.color(3487546,8).box(-1.3,0,.7,4.6,0,1).box(1.3,0,.7,4.6,0,1),e.color(Y,8).box(0,-.6,2.8,3.8,1.1,2.7),e.color(4016724,8).box(-.8,.8,1.1,1.5,2.7,3.8),e.color(Y,8),Z(e,[[.5,1,2.2],[.5,4.6,5.4],[.5,4.9,4.7],[.5,1.4,1.6]],[1,0,0]),Z(e,[[.1,1,2.2],[.1,4.6,5.4],[.1,4.9,4.7],[.1,1.4,1.6]],[-1,0,0]),Z(e,[[.1,1,2.2],[.5,1,2.2],[.5,4.6,5.4],[.1,4.6,5.4]],[0,-.3,1]),e.box(.3,5.4,.45,.6,1.4,5.2).box(.3,5.7,1.3,1.1,.4,1.5)}),x_=X(e=>{e.color(3487546,8).box(-2.2,0,1.1,7,0,1.3).box(2.2,0,1.1,7,0,1.3),e.color(Y,8).box(0,-1,4.2,6.4,1.4,4.2);for(let t of[-.9,.9])Z(e,[[t,2,3],[t,24,44],[t,24.9,43.6],[t,3.4,3]],[t,0,0]),Z(e,[[t,2,3],[t,24,44],[t,24.9,43.6],[t,3.4,3]],[-t,0,0]);e.color(3816768,8).box(0,24.3,.3,.3,14,43.6).box(0,24.3,1.2,1.2,12.4,14)}),S_=[[-.27,-.17,.2,.22,2],[-.02,-.17,.2,.22,1],[.23,-.15,.2,.22,0],[-.24,.17,.2,.2,0],[.02,.17,.2,.2,1]];function C_(e,t,n){let r=Hf(1226),{ground:i,tiny:a,plant:o}=n,s=23|Wf;for(let n of e.site??[]){let e=ep(n[0]),c=Math.cos(e.a),l=Math.sin(e.a),u=(t,n)=>[e.x+t*c-n*l,e.y+t*l+n*c],d=(e,r,i)=>Xf(e,r,n)&&Qf(e,r,n)>i&&!(t.get(e,r)&s),f=(e,t,n,r)=>[[-1,-1],[1,-1],[1,1],[-1,1],[0,0]].every(([i,a])=>d(...u(e+i*n/2,t+a*r/2),5)),p=(t,n,r,a,o)=>{let s=Math.hypot(r-t,a-n),c=Math.atan2(a-n,r-t);for(let r=6;r<s;r+=12){let[a,s]=u(t+Math.cos(c)*r,n+Math.sin(c)*r);d(a,s,9)&&i.add(v_,a,s,.62,e.a+c,12.4,o,1,0xcdc2ad)}},m=e.w,h=e.d;p(-m/2,0,m/2,0,13);for(let e of[-.4,-.145,.105,.36])p(e*m,-h/2,e*m,h/2,9);for(let[t,n,o,s,c]of S_){let l=t*m,d=n*h,p=o*m,g=s*h;if(!f(l,d,p,g))continue;let[_,v]=u(l,d);if(i.add(v_,_,v,.64,e.a,p+12,g+12,1,9271905),!c){for(let e=0;e<3;e++){let e=u(l+(r()-.5)*p*.7,d+(r()-.5)*g*.7);a.add(b_,e[0],e[1],.7,r()*6.28,1.5,1.5,1.5,0xe2a52e)}continue}i.add(__,_,v,.5,e.a,p,g,1,0xc2bfb8);let y=Math.round(p/18),b=Math.round(g/18),x=c===2?15:.9;for(let t=0;t<=y;t++)for(let n=0;n<=b;n++){let r=u(l+(t/y-.5)*p*.96,d+(n/b-.5)*g*.96);a.add(Rf,r[0],r[1],1.5,e.a,.9,.9,x,c===2?0xa2503a:9407364)}if(c<2)continue;for(let t=0;t<=y;t++){let n=u(l+(t/y-.5)*p*.96,d);a.add(Rf,n[0],n[1],16,e.a,.8,g*.96,1.1,0xa2503a)}for(let t of[-.48,0,.48]){let n=u(l,d+t*g);a.add(Rf,n[0],n[1],16.2,e.a,p*.96,.8,.9,0xa2503a)}let S=u(l+p/2+12,d-g*.2);a.add(x_,S[0],S[1],.7,e.a+1.2,1.2,1.2,1.2,0xd8622f)}for(let n=0;n<90;n++){let n=(r()-.5)*m,i=(r()-.5)*h,[o,s]=u(n,i),f=r();if(!(S_.some(([e,t,r,a])=>Math.abs(n-e*m)<r*m/2+16&&Math.abs(i-t*h)<a*h/2+16)||Math.abs(i)<12||!d(o,s,14)||!t.free(o,s,18,18,0,512))){if(t.box(o,s,26,26,0,512),f<.42){let e=6+r()*7;a.add(y_,o,s,.5,r()*6,e*1.3,e,e*.8,Q(r,[0x9a8468,9140062,0xb7ac9a,0xa59478]))}else if(f<.6)for(let t=-1;t<2;t++)a.add(Rf,o-l*t*5,s+c*t*5,.5,e.a,12,3,3,Q(r,[0xf1ede2,0xe5e2d8,0xb9c6c9]));else if(f<.8)for(let t=0;t<5;t++)a.add(Rf,o-l*(t-2)*1.8,s+c*(t-2)*1.8,.5,e.a,13,1.2,1+t%2*.6,Q(r,[9146774,0xa2503a,0xc9b48a]));else a.add(b_,o,s,.5,r()*6.28,1.5,1.5,1.5,0xe2a52e)}}for(let t=0;t<9;t++){let[t,n]=u((r()-.5)*m*.9,r()<.5?-3:3);d(t,n,10)&&a.add(Ff,t,n,.7,e.a+(r()<.5?1:-1)*Math.PI/2,1.2,1.2,1.2,0xb8a27c,Q(r,[0xe2a52e,0xf1ede2,0xc4482f]))}let g=[...n[0],n[0][0],n[0][1]],_=(t,n)=>{let r=(t-e.x)*c+(n-e.y)*l,i=(n-e.y)*c-(t-e.x)*l;return S_.some(([e,t,n,a])=>Math.abs(r-e*m)<n*m/2+8&&Math.abs(i-t*h)<a*h/2+8)};for(let e of[7,13])for(let t of tp(g,6.5,e))for(let n of[1,-1]){let i=t.x+(n<0?2*e*Math.sin(t.a):0)+(r()-.5)*6,a=t.y-(n<0?2*e*Math.cos(t.a):0)+(r()-.5)*6;if(r()<.75&&d(i,a,4)&&!_(i,a)){let e=1.1+r()*1.3;o.add(Tf,i,a,.4,r()*6,e*1.3,e*1.3,e,Q(r,Df))}}t.poly(n,512)}}var w_=10,T_=[9665134,0xb3aa99,8555128,8028810,0xa08a80,0xb2a78f],E_=[60,61,66],D_=520,O_=(e,t,n)=>{let r=Math.imul(e*73856093^t*19349663^n*83492791,0x9e3779b1);return r=Math.imul(r^r>>>15,739982445),((r^r>>>13)>>>0)/4294967296};function k_(e,t){let n=Math.floor(e/D_),r=Math.floor(t/D_),i=1/0,a=0;for(let o=n-1;o<=n+1;o++)for(let n=r-1;n<=r+1;n++){let r=Math.hypot((o+.15+.7*O_(o,n,1))*D_-e,(n+.15+.7*O_(o,n,2))*D_-t);r<i&&(i=r,a=((o*2+n*3+ +(O_(o,n,3)<.3))%T_.length+T_.length)%T_.length)}return T_[a]}function*A_(e,t){let[n,r,i,a]=e.meta.box,o=Math.ceil((i-n)/w_),s=Math.ceil((a-r)/w_),c=(i-n)/o,l=(a-r)/s,u=new Uint16Array(o*s),d=new Uint8Array(o*s*4),f=new Uint8Array(o*s),p=(e,t)=>{let i=Math.floor((e-n)/c),a=Math.floor((t-r)/l);return i<0||a<0||i>=o||a>=s?-1:a*o+i};for(let e=0;e<s;e++){e%60==59&&(yield);for(let i=0;i<o;i++){let a=n+(i+.5)*c,s=r+(e+.5)*l,d=t.get(a,s);d&476||k(a,s)?u[e*o+i]=2:d&2&&(f[e*o+i]=1)}}yield;let m=new Float32Array(o*s);for(let t of[`major`,`mid`,`minor`])for(let{p:i}of e.roads[t])for(let e=2;e<i.length;e+=2){let a=i[e]-i[e-2],d=i[e+1]-i[e-1],f=Math.max(1,Math.ceil(Math.hypot(a,d)/6));for(let h=0;h<=f;h++){let g=i[e-2]+a*h/f,_=i[e-1]+d*h/f,v=p(g,_);if(v>=0&&!u[v]&&(u[v]=t===`minor`?3:1),t===`minor`)continue;let y=(g-n)/c-.5,b=(_-r)/l-.5,x=Math.floor(y),S=Math.floor(b);if(x>=0&&S>=0&&x<o-1&&S<s-1)for(let[e,t]of[[0,(1-y+x)*(1-b+S)],[1,(y-x)*(1-b+S)],[o,(1-y+x)*(b-S)],[o+1,(y-x)*(b-S)]])m[S*o+x+e]+=t}}yield;let h=new Float32Array(o*s);for(let t of Qp(e)){let e=p(t.x,t.y);e>=0&&(h[e]+=t.w*t.d)}yield;let g=new Int32Array(o*s),_=new Uint8Array(o*s),v=new Uint8Array(o*s),y=new K,b=3,x=0;for(let e=0;e<u.length;e++){if(u[e])continue;x>6e4&&(x=0,yield);let i=0,a=0,s=0,p=0;b<65535&&b++,g[i++]=e,u[e]=b;for(let e=0;e<i;e++){let t=g[e],n=t%o;a+=h[t],s+=n,p+=(t-n)/o,n>0&&!u[t-1]&&(u[t-1]=b,g[i++]=t-1),n<o-1&&!u[t+1]&&(u[t+1]=b,g[i++]=t+1),t>=o&&!u[t-o]&&(u[t-o]=b,g[i++]=t-o),t<u.length-o&&!u[t+o]&&(u[t+o]=b,g[i++]=t+o)}x+=i;let m=a/(i*c*l)>.07,S=n+s/i*c,C=r+p/i*l,w=O_(Math.round(S),Math.round(C),6);y.setHex(m?w<.4?T_[Math.floor(w*2.5*T_.length)]:k_(S,C):Dg[Math.floor(4*O_(Math.round(S),Math.round(C),9))]).multiplyScalar(m?.84+.32*O_(Math.round(S),Math.round(C),5):.91+.18*O_(Math.round(S),Math.round(C),5));let T=y.getHex();for(let e=0;e<i;e++){let i=g[e],a=4*i;m||(v[i]=1),d[a]=T>>16,d[a+1]=T>>8&255,d[a+2]=T&255,d[a+3]=(m?255:t.works(n+(i%o+.5)*c,r+(Math.floor(i/o)+.5)*l)?150:190)*(f[g[e]]?.6:1),_[g[e]]=1}}yield;for(let e=0;e<v.length;e++){if(!v[e])continue;let i=e%o,a=1;for(;i+a<o&&v[e+a];)a++;t.box(n+(i+a/2)*c,r+(Math.floor(e/o)+.5)*l,a*c,l,0,Kf),e+=a-1}yield;for(let e=1;e<5;e++){for(let t=o;t<u.length-o;t++)if(!_[t])for(let n=0;n<4;n++){let r=t+(n===0?-1:n===1?1:n===2?-o:o);if(!(!_[r]||_[r]>e)){for(let e=0;e<3;e++)d[4*t+e]=d[4*r+e];d[4*t+3]=(u[t]===1||u[t]===3)&&e<4?d[4*r+3]:0,_[t]=e+1;break}}yield}for(let e=0;e<u.length;e++){let t=.8*Math.min(1,m[e]);for(let n=0;n<3;n++){let r=4*e+n;u[e]===3&&(d[r]+=([240,228,202][n]-d[r])*.5),t&&(d[r]+=(E_[n]-d[r])*t)}}for(let t of Sp(e))for(let e=t.y-t.r;e<=t.y+t.r;e+=l/2)for(let n=t.x-t.r;n<=t.x+t.r;n+=c/2){let r=p(n,e);r>=0&&Math.hypot(n-t.x,e-t.y)<=t.r&&(d[4*r+3]=0)}let S=new Yi(d,o,s);S.colorSpace=Et,S.magFilter=S.minFilter=me,S.needsUpdate=!0,um.uTown.value=S}var j_=791|Wf,M_=j_|232,N_=X(e=>{e.color(Y,2).flat([[-.5,-.5,.5,-.5,.5,.5,-.5,.5]],0)});function P_(e,t,n,r,i){let a=Hf(99),o=xp(e);for(let n of ne(e))for(let e=190;e<n.len-150;e+=240)t.box(n.x+n.ux*e-n.uy*30,n.y+n.uy*e+n.ux*30,250,62,Math.atan2(n.uy,n.ux),512);for(let s of e.buildings){let{ground:e,tiny:c}=o.has(s)?Ep:n,l=o.has(s)?Ep.rows:r,u=Math.abs($f(s.p[0]));if(s.k!==`other`||u<900||s.m)continue;let d=ep(s.p[0]),f=Math.cos(d.a),p=Math.sin(d.a);if(t.get(d.x,d.y)&256||u/(d.w*d.d)<.5)continue;!(t.get(d.x+f*(d.w/2+12),d.y+p*(d.w/2+12))&72)&&t.free(d.x,d.y,d.w+34,d.d+38,d.a,2048)&&e.add(N_,d.x,d.y,.42+d.w%1*.04,d.a,d.w+34,d.d+38,1,Fd(Q(a,[0xd9d2c4,0xd2cbbe,0xded7c8]),0xaaa8a2,t.works(d.x,d.y)?.5:0));let m=u>2600,h=a()<.5?1:-1;for(let e of[h,-h]){let n=m&&e===h,r=n?15:5.6,o=e*(d.d/2+(n?8.4:5.5)),s=0,u=0,g=a()<.75,_=n?4.3:bm,v=d.w-8;for(let m=-v/2;m<v/2+_;m+=_){let h=d.x+m*f-o*p,y=d.y+m*p+o*f,b=m<v/2&&!(t.get(h,y)&j_)&&t.free(h,y,1,r,d.a,j_);if(n)a()<.16&&(g=!g),b&&g&&a()<.85*i&&c.add(a()<.8?Lf:Ff,h,y,.6,d.a+(e>0?Math.PI:0)+(a()<.2?Math.PI:0),1.12,1.12,1.12,Q(a,[0xf4f0e6,0xf4f0e6,0xe6e2d8,0xd5d2ca,0xc8553d,4157327,0xd9a441,6130278]),0xd8553d),b&&t.box(h,y,4,16,d.a,512);else{if(b&&s<30){s||(u=m),s++;continue}if(s>3){let e=u+(s-1)*_/2;l.add(d.x+e*f-o*p,d.y+e*p+o*f,.5,d.a,s,.35+a()*.5,a()),t.box(d.x+e*f-o*p,d.y+e*p+o*f,s*_,8,d.a,512)}s=0}}}}}function*F_(e,t,n){let r=Hf(17),[i,a,o,s]=e.meta.box;for(let[e,c]of M.entries())yield*I_(t,n,r,c,(t,n)=>j(t,n)&&A(t,n)===e&&t>i&&t<o&&n>a+20&&n<s-20)}function*I_(e,t,n,r,i){let{tiny:a,ground:o,plant:s}=t,c=Math.cos(r),l=Math.sin(r),u=e=>Q(n,e),d=0,f=0;for(let t=-160;t<160;t++)for(let p=-260;p<260;p++){p===-260&&(yield);let m=P(t),h=ee(p),g=m*c-h*l,_=m*l+h*c;if(!i(g,_))continue;let v=(e,t)=>[g+e*c-t*l,_+e*l+t*c],y=[0,1,2,3,4].map(t=>{let[n,a]=v((t-2)*14.4,0);return i(n,a)&&e.free(n,a,14,31,r,j_)}),b=y.filter(Boolean).length;if(!b)continue;let x=[90,180,300,450,620].some(t=>(e.get(g-l*t,_+c*t)|e.get(g+l*t,_-c*t))&4),S=!x&&[[76,0],[-76,0],[0,40],[0,-40]].some(([t,n])=>{let[r,a]=v(t,n);return!i(r,a)||!!(e.get(r,a)&17)});if(b<2){if(S&&n()<.5)for(let e=0;e<3;e++){let[e,t]=v((y.indexOf(!0)-2)*14.4+(n()-.5)*9,(n()-.5)*31*.7);em(s,n,e,t,1.05,4)}continue}if(b===5&&S&&++d%5<2){if(e.box(g,_,74,31,r,512),d%10==0){o.add(z_,g,_,.36,r,76,36,1,9341829);for(let e=-3;e<=3;e++)o.add(N_,...v(e*9.6,0),.38,r,.5,35,1,0xf1e9d6);for(let e=-3;e<3;e++)a.add(Rf,...v(e*9.6+4.8,0),.4,r,1.8,2.6,2.8,0xeae5da);for(let e of[-30,0,30])a.add(Rf,...v(e,0),.4,r,.6,.6,6,9277842);a.add(Rf,...v(0,0),6,r,66,9,.7,0xe3e6e4)}else{o.add(z_,g,_,.36,r,76,36,1,0xa3b47c);for(let e=0;e<9;e++){let[t,r]=v((e-4)*8.2+(n()-.5)*3,(n()-.5)*31*.6);em(s,n,t,r,1.05,4)}}continue}{let n=(p%2+2)%2?1:-1,i=(t%3+3)%3==2,a=n*23.4,s=i&&e.free(...v(51,a),26,10,r,22)?26:0;if(e.free(...v(0,a),74,10,r,22)&&(o.add(z_,...v(s/2,a),.77,r,76+s,11.4,1,0xa7a197),o.add(z_,...v(s/2,a),.785,r,76+s,4.6,1,0x99938a),o.add(B_,...v(0,n*18.1),.79,r,70,.6,1,0xf3ead6),o.add(B_,...v(-18,n*28.8),.79,r,14,.6,1,0xf3ead6),o.add(B_,...v(20,n*28.8),.79,r,14,.6,1,0xf3ead6)),i&&e.free(...v(51,0),20,31,r,22)){o.add(z_,...v(51,0),.772,r,20,36,1,0xa7a197);for(let e of[-4.8,4.8])o.add(z_,...v(51+e,0),.787,r,4.6,36,1,0x99938a);o.add(B_,...v(51,0),.79,r,.6,13,1,0xf3ead6)}}if(b===5&&(p%14+14)%14==7&&(t%5+5)%5!=0){o.add(z_,g,_,.38,r,76,4.2,1,8221027);for(let e of[-.75,.75])o.add(N_,...v(0,e),.4,r,76,.22,1,4866104);let t=u(Vf);if(n()<.6)for(let e=-2;e<=2;e++){let[i,o]=v(e*14.6,0);a.add(Rf,i,o,1.6,r,13.8,2.8,.9,5919564),a.add(Rf,i,o,2.5,r,12.2,2.5,n()<.5?5.4:2.7,n()<.7?t:u(Vf))}e.box(g,_,74,8,r,16);continue}let C=Math.floor(t/3),w=Math.floor(p/2),T=R_[Math.floor(L_(Math.floor(m/700),Math.floor(h/520),3)*R_.length)],E=T[n()<.8?Math.floor(L_(C,w,7)*1.7):Math.floor(n()*T.length)],D=Fd(E,0xd2c7b2,.2),O=x?n()<.35?3:n()<.7?4:5:n()<.15?2:n()<.4?3:n()<.75?4:5,k=n()<.12?Math.floor(n()*5):-1,A=n()<.18?1+Math.floor(n()*7):-9,j=y.map((e,t)=>!e||t===k?0:Math.max(1,O-+(!y[t-1]||!y[t+1])-(n()<.25))),M=j.map(e=>Array.from({length:9},(t,r)=>!e||r===A||r===A+1||n()<.04?0:Math.max(1,e-+(n()<.3)-(n()<.08)))),N=(e,t)=>e<0||t<1||e>4||t>8?0:M[e][t]*2.9;for(let t=0;t<5;t++){if(!j[t])continue;let i=(t-2)*14.4;e.box(...v(i,0),14.4,31,r,512),o.add(z_,...v(i,0),.78,r,14.5,34,1,0xb3ada1);for(let e=1;e<=8;e++){e%2&&(f=n()<.6?E:u(Vf));let o=N(t,e),s=n()<.84?f:u(Vf),c=(e-4.5)*3.75;if(!o)continue;let l=Fd(s,D,.55),d=(e,t,n,u,d)=>{d<o&&a.add(W_,...v(i+e,c+t),.4+d,r+n,u,1,o-d,s,l)};a.add(U_,...v(i,c),.4+o,r,13.7,3.6,1,s,l),d(0,1.8,0,13.7,N(t,e+1)),d(0,-1.8,Math.PI,13.7,N(t,e-1)),d(6.85,0,-Math.PI/2,3.6,N(t+1,e)),d(-6.85,0,Math.PI/2,3.6,N(t-1,e))}}let F=(e,t)=>e<0||t<0||e>4||t>3?0:Math.max(N(e,2*t+1),N(e,2*t+2));for(let e=0;e<5;e++)for(let t=0;t<4;t++){let i=F(e,t);if(!i)continue;let o=(e-2)*14.4,s=(t-1.5)*7.5,c=n(),l=Fd(n()<.1?Fd(D,u(Vf),.6):D,c<.5?1911352:0xfff3dc,Math.abs(c-.5)*.3),d=(e,t,n,c,u)=>{u<i&&a.add(K_,...v(o+e,s+t),.4+u,r+n,c,1,i-u,l)};a.add(G_,...v(o,s),.4+i,r,14.4,7.5,1,l),d(0,3.75,0,14.4,F(e,t+1)),d(0,-3.75,Math.PI,14.4,F(e,t-1)),d(7.2,0,-Math.PI/2,7.5,F(e+1,t)),d(-7.2,0,Math.PI/2,7.5,F(e-1,t))}let te=y.map((e,t)=>e&&y[t+1]?t:-1).filter(e=>e>=0);n()<.24&&te.length?a.add(q_,...v((u(te)-2)*14.4+7.2,0),.4,r,1,1,1):b===5&&n()<.16&&a.add(J_,...v((n()-.5)*74*.8,((p%2+2)%2?1:-1)*21.5),.4,r+(n()<.5?0:Math.PI),1,1,1)}}var L_=(e,t,n)=>{let r=Math.imul(e*73856093^t*19349663^n*83492791,0x9e3779b1);return r=Math.imul(r^r>>>15,739982445),((r^r>>>13)>>>0)/4294967296},R_=[[2905722,4095910,5729144],[0xb86442,5729144,0xbd4e3a],[4095910,5729144,0xefe9db],[3963490,5729144,4095910],[5729144,3963490,0xd98c36],[4095910,0xb86442,2905722]],z_=X(e=>{e.color(Y,8).flat([[-.5,-.5,.5,-.5,.5,.5,-.5,.5]],0)}),B_=X(e=>{e.color(Y,8).flat([[-.5,-.5,.5,-.5,.5,.5,-.5,.5]],0)},void 0,null),V_=e=>t=>{t.color(e,8).flat([[-.5,-.5,.5,-.5,.5,.5,-.5,.5]],0)},H_=e=>t=>{t.color(e,8),Z(t,[[-.5,0,0],[.5,0,0],[.5,0,1],[-.5,0,1]],[0,1,0])},U_=X(V_(Y),V_(Yd),null),W_=X(H_(Y),H_(Yd),null),G_=X(()=>{},null,V_(Y)),K_=X(()=>{},null,H_(Y)),q_=X(e=>{e.color(0xe0a93a,8);for(let t of[-3.2,3.2])for(let n of[-17.6,17.6])e.box(t,n,1.3,1.3,0,20);for(let t of[-17.6,17.6])e.box(0,t,8,1.4,0,1.3);for(let t of[-3.2,3.2])e.box(t,0,1.6,37.5,19,21.2);e.color(0xf1ece0,8).box(0,6,5.6,4.6,18.4,22),e.color(4016724,8).box(-3.2,-15.5,1.8,2.6,15,18)},void 0,e=>{e.color(0xc9a869,8);for(let t of[-17.6,17.6])e.box(0,t,8,1.4,0,20);e.box(0,0,8,37.5,19,21.2)}),J_=X(e=>{e.color(0xdcd5c3,8);for(let t of[-2.4,2.4])for(let n of[-4.6,4.6])e.box(t,n,.5,.6,0,11.5);e.box(0,0,5.4,10,11,12.2),e.color(0xc8553d,8).box(2.6,4.2,1.6,1.8,9,11.5)});function Y_(e,t,n,r,i,a){let o=Hf(230);for(let[s,c]of[[44,34],[26,20]])for(let l of[`mid`,`minor`])for(let u of e.roads[l])if(!u.b)for(let e of[-1,1])for(let l of tp(u.p,s+5,e*(u.w*1.15/2+4+c/2))){if(!t.free(l.x,l.y,s+2,c,l.a,M_)||n.get(l.x,l.y)&1024)continue;let u=Math.cos(l.a),d=Math.sin(l.a),f=o(),p=!k(l.x,l.y),m=(t,n)=>[l.x+t*u-n*d*e,l.y+t*d+n*u*e],h=l.a+(e<0?Math.PI:0);if(f>.93||!p&&o()<.9)continue;t.box(l.x,l.y,s,c,l.a,512);let g=p&&(t.works(l.x,l.y)||!!(t.get(l.x,l.y)&8192)),_=g?Ep:r,v=g?Ep.rows:i,{tiny:y,ground:b,homes:x,plant:S}=_;if(f>.8){for(let e=0;e<s/7;e++){let[e,t]=m((o()-.5)*s,(o()-.5)*c);em(S,o,e,t,1.1,4)}b.add(N_,l.x,l.y,.3,l.a,s,c,1,0xb9c79b)}else if(b.add(N_,l.x,l.y,.36,l.a,s+2,c+4,1,Q(o,[0xd9d2c4,0xd2cbbe,0xded7c8,0xcfc8bc])),f<(p?.5:.3)){let e=s*(.55+o()*.35),t=c*.42,n=5.5+o()*4,r=m((o()-.5)*(s-e)*.8,c*.22),i=Q(o,[0xd8d0c2,0xc9c2b6,0xe4dccb,0xb9b3aa,0xa9bcc0]);x.add(X_,r[0],r[1],0,h,e,t,n,Q(o,[0xe9dcc0,0xd8c5aa,0xc48368,0xcfdbe0,0xf0d9b8,0xb8705a]),i,Q(o,[0xf2e8d6,0xc8553d,4157327,6130278,0xd9a441])),_.fine.add(Rf,r[0]+u*e*.2,r[1]+d*e*.2,n+.3,h,2.2,1.8,1.4,0xdad7cf);let a=m(0,-c*.26);v.add(a[0],a[1],.5,l.a,Math.floor((s-4)/bm),.35+o()*.5,o())}else if(f<.55)for(let e of c>30?[-10,.6,10.5]:[-5,5]){let t=m(0,e);v.add(t[0],t[1],.5,l.a,Math.floor((s-4)/bm),.4+o()*.55,o())}else if(f<.68||c<30){for(let e=-s/2+4;e<s/2-2;e+=4.4)if(o()<.6*a){let t=m(e,c>30?4:0);y.add(Lf,t[0],t[1],.5,h+(o()<.2?Math.PI:0),1.1,1.1,1.1,Q(o,[0xf4f0e6,0xf4f0e6,0xe6e2d8,0xd5d2ca,0xc8553d,4157327,0xd9a441]))}}else{let e=Q(o,Vf);for(let t=0;t<9;t++)if(o()<.75*a){let n=m((t%3-1)*14,(Math.floor(t/3)-1)*9);y.add(Rf,n[0],n[1],.4,h,12,2.9,o()<.4?6.2:3.1,o()<.65?e:Q(o,Vf))}}}}var X_=X(e=>{let t=e=>[[-e,-e,e,-e,e,e,-e,e]];e.color(Y,0).walls(t(.5),0,1).color(Yd,7).flat(t(.5),1),e.color(Xd,8).box(0,-.53,1,.1,.62,.8)});function Z_(e,t,n,r){let i=Hf(61);for(let a of e.rail){let e=tp(a,19.5),o=i()<.25,s=i(),c=Q(i,Vf);for(let a of e){if(i()<.07&&(o=i()<.2,s=i(),c=Q(i,Vf)),!o||i()>r||!k(a.x,a.y,400)||t.get(a.x,a.y)&5)continue;let e=a.a-Math.PI/2,l=n.tiny;s<.4?(l.add(Rf,a.x,a.y,1.8,a.a,18,3,1.1,5919564),l.add(Rf,a.x,a.y,2.9,a.a,14,2.9,i()<.6?6.6:3.3,i()<.65?c:Q(i,Vf))):s<.7?l.add(Rf,a.x,a.y,1.9,a.a,18,3.2,4.4,i()<.7?c:9071186):l.add(Q_,a.x,a.y,1.8,e,1,1,1,i()<.6?4146248:0xe6e2d8)}}}var Q_=X(e=>{e.color(Y,8);for(let t=0;t<6;t++){let n=t/6*3.1416-.2,r=(t+1)/6*3.1416+.2;Z(e,[[1.6*Math.cos(n),-8.5,2+1.6*Math.sin(n)],[1.6*Math.cos(n),8.5,2+1.6*Math.sin(n)],[1.6*Math.cos(r),8.5,2+1.6*Math.sin(r)],[1.6*Math.cos(r),-8.5,2+1.6*Math.sin(r)]],[Math.cos((n+r)/2),0,Math.sin((n+r)/2)])}e.box(0,0,1,1,3.4,4.2)}),$_=X(e=>{e.color(9277842,8);for(let[t,n]of[[1,0],[-1,0],[0,1]])Z(e,[[-.2*n,.2*t,0],[.2*n,-.2*t,0],[.2*n,-.2*t,9],[-.2*n,.2*t,9]],[t,n,0]);e.color(0xe9e4d8,8).flat([[0,-.35,2.8,-.35,2.8,.35,0,.35]],9.1)}),e1=X(e=>{e.color(9146514,8).box(-.5,0,.04,.6,0,9).box(.5,0,.04,.6,0,9).box(0,0,1,.5,8.3,9),e.color(3109719,8).box(-.2,-.5,.3,.3,6.6,10).box(.22,-.5,.32,.3,6.8,9.8),e.color(0xeef2ea,8);for(let[t,n]of[[-.2,8.9],[-.2,7.6],[.22,8.4]])Z(e,[[t-.1,-.68,n],[t+.1,-.68,n],[t+.1,-.68,n+.5],[t-.1,-.68,n+.5]],[0,-1,0])}),t1=X(e=>{e.color(8093568,8).prism(0,0,.7,0,15,6),e.color(0xfaf5ea,8).box(0,0,16,1,13,21),e.color(Y,8);for(let t of[-.55,.55])Z(e,[[-7.3,t,13.8],[7.3,t,13.8],[7.3,t,20.2],[-7.3,t,20.2]],[0,t,0])}),n1=X(e=>{e.color(0xd8d3c8,8).prism(0,0,.3,0,8,4,.2),e.color(0xe8772e,8),r1(e)});function r1(e){for(let t=0;t<4;t++){let n=7.5,r=.9-t*.14,i=.9-(t+1)*.14;e.color(t%2?0xfaf5ea:0xe8772e,8);for(let a of[-1,1])Z(e,[[t*1.3,a*r,n],[(t+1)*1.3,a*i,n],[(t+1)*1.3,0,n+i],[t*1.3,0,n+r]],[0,a,1])}}var i1=X(e=>{e.color(0xbfc4c0,8);for(let t of[-1,1])Z(e,[[-6,t*.12,0],[6,t*.12,0],[6,t*.12,2.3],[-6,t*.12,2.3]],[0,t,0])});function a1(e,t,n,r,i){let a=Hf(8),o=r.fine;for(let r of[`mid`,`major`])for(let s of e.roads[r]){if(a()>i)continue;let e=s.w/2+1,c=r===`major`?64:52;for(let i of[-1,1])for(let a of tp(s.p,c*2,i*-e,i<0?c/2:c*1.5))r===`major`&&i>0||!(n.get(a.x,a.y)&1024)&&!(t.get(a.x,a.y)&2566)&&o.add($_,a.x,a.y,.5,a.a+(i<0?-Math.PI/2:Math.PI/2));if(r===`major`&&s.w===13)for(let e of tp(s.p,900,0,420))a()<.55&&!s.b&&o.add(e1,e.x,e.y,.6,e.a-Math.PI/2,s.w*1.15+4,1,1);if(r===`major`&&s.w===13)for(let e of tp(s.p,1300,-22,700))t.free(e.x,e.y,14,8,e.a,2839)&&!(n.get(e.x,e.y)&1024)&&o.add(t1,e.x,e.y,0,e.a-1.2,1,1,1,Q(a,[0xd9a441,7315624,0xc8553d,6130278]))}for(let n of e.airfield){let e=[...n[0],n[0][0],n[0][1]];for(let n of tp(e,12))t.get(n.x,n.y)&23||o.add(i1,n.x,n.y,.4,n.a)}for(let t of e.lots){let e=ep(t[0]),n=Math.hypot(e.w,e.d)/2;for(let r=Math.ceil((e.x-n)/46)*46;r<e.x+n;r+=46)for(let s=Math.ceil((e.y-n)/46)*46;s<e.y+n;s+=46)Xf(r,s,t)&&a()<i&&o.add($_,r,s,.5,e.a)}for(let n of e.runways)for(let[e,r]of[[n.ends[0],n.ends[1]],[n.ends[1],n.ends[0]]]){let n=Math.hypot(e.x-r.x,e.y-r.y),i=(e.x-r.x)/n,a=(e.y-r.y)/n,s=e.x+i*190,c=e.y+a*190,l=Math.atan2(a,i);if(t.free(s,c,8,44,l,2311))for(let e=-7;e<8;e++)o.add(Rf,s-a*e*2.8,c+i*e*2.8,.4,l,2.2,.5,2.4,0xe8641f)}e.socks?.forEach((e,t,n)=>{t%2==0&&o.add(n1,n[t],n[t+1],.4,.6,1.5)})}var o1=X(e=>{let t=[[-.5,-.5,.5,-.5,.5,.5,-.5,.5]];e.color(Y,0).walls(t,0,1).color(Yd,7).flat(t,1)});function s1(e,t,n){let r=n?130:80,i=0,a=(e,t)=>({add:((n,r,i,...a)=>{Jf(r,i)?e.add(n,r,i,...a):t?.(n,r,i,...a)}),draw:((t,n,r)=>{Jf(t,n)&&e.draw(t,n,r)})});return{sets:{homes:a(e,(t,n,i,a=0,o=0,s=1,c=s,l=s,u=0,d=0,f=0)=>{s*c<r||a>2||(o===0&&s===c?e.add(t,n,i,a,o,s,c,l,u,d,f):e.add(o1,n,i,0,o,s,c,l*1.2,u,d))}),plant:a(e,(...t)=>{!n&&i++%5==0&&e.add(...t)}),tiny:a(e),ground:a(e),fine:a(e.small)},rows:{add:((e,n,...r)=>{Jf(e,n)&&t.add(e,n,...r)})}}}var c1=1.5;function l1(e,t){let n=innerWidth<700?.45:1,r=new bf,i=new Set,a=null,o,s,c=new bf,l=new bf,u=new Tm,d=new Tm;d.add(0,0,-60,0,1,0,0);let f=d.build();e.scene.add(...f);let{sets:p,rows:m}=s1(c,u,n<1),h=[()=>{o=ip(t)},()=>{s=ap(t),o.box(8413,-3206,118,82,-.5,512);for(let e of ae(t))o.box(e.x-e.uy*4,e.y+e.ux*4,250,62,Math.atan2(e.uy,e.ux),512)},()=>Xp(t,o),()=>C_(t,o,p),()=>P_(t,o,p,m,n),()=>F_(t,o,{...p,tiny:r,ground:r,plant:r}),()=>mp(t,ae(t),ne(t),l),function*(){let t=y(e.level().level),n=yield*A(t),r=yield*N(t),i=[...n,...r];a={level:t,meshes:n,quay:r},x=i;for(let e of i)e.visible=!0;O(e=>{for(let t of i)t.scale.y=e})},()=>A_(t,o),()=>tm(t,o,p,m),()=>nm(t,o,p,m,n),()=>Y_(t,o,s,p,m,n),()=>Z_(t,o,p,n),()=>a1(t,o,s,p,n),()=>Om(t,o,m),()=>Qg(t,o,p,n),()=>f_(t,p),()=>p_(t,o,p),()=>Km(t,o,p,n),()=>rm(t,o,p),()=>am(t,o,s,p,n)],g=ym(),_=[null,null,null],v=[[12,9],[12,9],[12,9]],y=e=>Ld.light?0:e,b=y(e.level().level),x=[],S=[],C=!1,w=null,T=1,E=!1,D=()=>{let e=[b,1,2,0].find(e=>_[e]);for(let e of x)e.visible=!1;x=e===void 0?[]:_[e];for(let e of x)e.visible=!0;x.length&&!E&&(E=!0,k())},O=t=>{let n=performance.now(),r=matchMedia(`(prefers-reduced-motion: reduce)`).matches,i=a=>{let o=r?1:Math.min(1,(a-n)/550);t(.06+.94*(1-(1-o)**3)),e.renderer.shadowMap.needsUpdate=!0,e.requestRender(),o<1&&requestAnimationFrame(i)};i(n)},k=()=>O(e=>{T=e;for(let e of[..._.flat(),...S])e&&!i.has(e)&&(e.scale.y=T,e.visible||=S.includes(e))});function*A(t){let n=new vf(8,6),a=r.bake(t,n);for(;a();)yield;let o=yield*n.slowly(g);for(let t of o)t.visible=!1,i.add(t),e.scene.add(t);return o}let j=new Set,M=!1;function*N(t){let n=new vf(4,3),r=l.bake(t,n);for(;r();)yield;let a=yield*n.slowly(g,M);for(let t of a)t.visible=!1,i.add(t),j.add(t),e.scene.add(t);return a}let P=t=>{if(_[t]||C)return;C=!0;let r=new vf(...v[t]),o=c.bake(t,r);h.push(o,function*(){let o=a?.level===t?[...a.meshes,...a.quay]:[...yield*A(t),...yield*N(t)],s=yield*r.slowly(g);for(let t of s)t.visible=!1,t.scale.y=T,e.scene.add(t);let c=_[t]=[...o,...s];if(a&&a.level!==t&&Ld.small){let t=[...a.meshes,...a.quay];for(let n of t)e.scene.remove(n),i.delete(n),j.delete(n),n.geometry.dispose();x[0]===t[0]&&(x=[])}if((a?.level===t||Ld.small)&&(a=null),n<1&&!E){E=!0,T=1;for(let e of s)e.scale.y=1;for(let e of S)e.visible=!0,e.scale.y=1}C=!1;let l=x;if(D(),w?.(),w=null,x===l?Ld.small||h.push(()=>{x!==c&&e.prime(c)}):(e.renderer.shadowMap.needsUpdate=!0,e.requestRender()),Ld.small){_.forEach((t,n)=>{if(t&&t!==x){for(let n of t)e.scene.remove(n),i.delete(n),j.delete(n),n.geometry.dispose();_[n]=null}}),_[b]||P(b);return}let u=[b,1,2,0].find(e=>!_[e]);u!==void 0&&P(u)}),ee||(ee=!0,setTimeout(re))},ee=!1,F=e=>console.error(e),te=0,re=()=>{ee=!0;let t=e.busy();if(t&&++te%20){setTimeout(re,100);return}let n=performance.now();try{for(;h.length;){let e=h[0]();if(e!==!0&&(e&&e.next().done===!1?h[0]=()=>e:h.shift()),t||performance.now()-n>8){setTimeout(re);return}}}catch(e){h.length=0,F(e)}ee=!1};return new Promise((t,n)=>{w=t,F=n,h.push(()=>{S=u.build(),e.scene.remove(...f);for(let t of S)t.visible=!1,e.scene.add(t);e.addLevel((t,n)=>{if(b=y(t),_[b]?D():P(b),M!==n>c1){M=!M;for(let e of j)e.castShadow=M;e.renderer.shadowMap.needsUpdate=!0}for(let e of S)e.geometry.setDrawRange(0,n<.58?12:1/0)}),P(b)});let r=!1;e.onRender(()=>{r||(r=ee=!0,setTimeout(re))})})}function u1(e,t){let[n,r,i,a]=t.meta.box,o=new Zo({uniforms:um,transparent:!0,premultipliedAlpha:!0,depthWrite:!1,vertexShader:`varying vec2 vP; void main() { vec4 w = modelMatrix * vec4(position, 1.0); vP = w.xz; gl_Position = projectionMatrix * viewMatrix * w; }`,fragmentShader:`varying vec2 vP; uniform sampler2D uNoise; uniform vec4 uBox; uniform vec3 uFog;
${pm}
void main() {
  // Dithered within the fade, so it does not band; flat beyond it, so the loading picture packs small.
  float a = edge(vP);
  if (a < 1.0) a = clamp(a + dither() / 255.0, 0.0, 1.0);
  if (a < 0.002) discard;
  gl_FragColor = vec4(uFog, 1.0);
  #include <colorspace_fragment>
  gl_FragColor *= a;
}`}),s=new Ki(new Bo(6e4,6e4),o);s.rotation.x=-Math.PI/2,s.position.set((n+i)/2,24,-(r+a)/2),s.renderOrder=5,e.scene.add(s)}function d1(){let e=document,t=e.documentElement,n=t.requestFullscreen??t.webkitRequestFullscreen,r=e.exitFullscreen??e.webkitExitFullscreen;if(!n||!(e.fullscreenEnabled??e.webkitFullscreenEnabled))return;let i=e.createElement(`button`),a=()=>!!(e.fullscreenElement??e.webkitFullscreenElement),o=()=>{let e=`${a()?`Exit`:`Enter`} full screen`;i.setAttribute(`aria-label`,e),i.setAttribute(`aria-pressed`,`${a()}`),i.title=`${e} (F)`},s=()=>{i.offsetWidth&&(a()?r.call(e):n.call(t))?.catch(()=>{})};i.id=`full`,i.className=`sheet`,i.onclick=s,o(),e.querySelector(`#compass`).before(i),e.onfullscreenchange=e.onwebkitfullscreenchange=o,addEventListener(`keydown`,e=>{e.key!==`f`&&e.key!==`F`||e.shiftKey||e.ctrlKey||e.metaKey||e.altKey||e.repeat||e.defaultPrevented||e.target.closest?.(`input, textarea, [contenteditable]`)||s()})}var f1=64,p1=[[420,[10200,-6400,9300,-5300,7800,-4800,6400,-5e3,5e3,-5200,3800,-5400,2800,-5450,2e3,-5e3,1500,-4450,1750,-3950,2050,-3650,1500,-3580,950,-3560]],[420,[1600,-4400,2300,-3450,2800,-2600,3200,-1800,3550,-1e3,3600,-350,3e3,-150,2400,250]],[800,[9800,-7500,9500,-5600,9300,-4300,9500,-3e3,9700,-1500,9500,0]]],m1=[[0,1],[.15,.95],[.32,.76],[.5,.5],[.68,.26],[.85,.08],[1,0]];function h1(e,t,n){let[r,i,a,o]=e.meta.box,s=document.createElement(`canvas`),c=t/(a-r);s.width=t,s.height=Math.round(c*(o-i));let l=s.getContext(`2d`);l.setTransform(c,0,0,-s.height/(o-i),-r*c,o*s.height/(o-i)),l.lineJoin=l.lineCap=`round`,l.fillStyle=n,l.fillRect(r,i,a-r,o-i);let u=(e,t)=>{l.moveTo(e[0],e[1]);for(let t=2;t<e.length;t+=2)l.lineTo(e[t],e[t+1]);t&&l.closePath()};return{c:s,x:l,line:u,polys:e=>{l.beginPath();for(let t of e)for(let e of t)u(e,!0)}}}function g1(e,t){let n=new ya(e);return n.colorSpace=t,n.minFilter=ge,n.anisotropy=4,Ld.small&&!Ld.light&&(n.onUpdate=()=>{e.width=0}),n}function _1(e,t){let{c:a,x:o,polys:l}=h1(e,t,`#000`),d=new Map,f=e=>{let t=document.createElement(`canvas`),n=f1/2;t.width=t.height=f1;let r=t.getContext(`2d`),i=r.createRadialGradient(n,n,0,n,n,n);for(let[t,n]of m1)i.addColorStop(t,`rgba(${e>>16},${e>>8&255},${e&255},${n})`);return r.fillStyle=i,r.fillRect(0,0,f1,f1),d.set(e,t),t},p=(e,t,n,r,i)=>{o.globalAlpha=i,o.drawImage(d.get(r)??f(r),e-n,t-n,2*n,2*n)},m=(e,t,n)=>{l(e),o.globalAlpha=n,o.fillStyle=t,o.fill(`evenodd`)};o.globalCompositeOperation=`screen`;for(let t of v(e))(t.kind!==`minor`||Jf(t.x,t.y))&&(t.kind===`major`?p(t.x,t.y,50,0xf09648,.34):t.kind===`mid`?p(t.x,t.y,36,0xeca45c,.4):p(t.x,t.y,24,0xd89c5c,.15));for(let t of S(e))p(t.x,t.y,50,9413848,.12);for(let t of ne(e))for(let e of s([t.x,t.y,t.x+t.ux*t.len,t.y+t.uy*t.len],58))p(e.x-t.uy*12,e.y+t.ux*12,80,0xffcf96,.8);for(let t of ae(e))for(let e of[-118,-180])p(t.x+t.uy*e,t.y-t.ux*e,110,0xffdcae,.42);let h=[0xffb96a,0xffcf94,0xffa552,0xffe0b4,0xffc27c];te(e).forEach((e,t)=>{p(e.x,e.y,150,0xffb878,.2),p(e.x,e.y,84+t*7%5*7,h[t*3%5],.42+t*11%7*.05)}),m(e.apron,`#3a3c4c`,.62);for(let t of x(e))p(t.x,t.y,54,0xe8c698,.42);for(let t of b(e))p(t.x,t.y,96,0xffd296,.8);for(let t of e.buildings){let e=(e,n,r,i)=>{for(let a of s(c(t.p[0]),e))p(a.x,a.y,n,r,i)};if(t.k===`terminal`)e(20,48,0xffb468,.27);else if(t.k===`station`||t.k===`tower`)e(22,46,0xffb46c,.24);else if(t.k===`hangar`)e(40,70,0xe8c48c,.27);else if(t.k===`parking`){let[e,n,r,i]=u(t.p[0]);for(let t=e+16;t<r;t+=34)for(let e=n+16;e<i;e+=34)p(t,e,34,0xa9b9e6,.24)}else t.h>14&&e(46,34,0xffbe78,.13)}let y=g(e);for(let e of y.edge)p(e.x,e.y,20,3103999,.34);for(let e of y.center)p(e.x,e.y,12,r,.2);for(let t of _(e))p(t.x,t.y,20,i,.6);for(let t of e.runways){let[e,i]=t.ends,a=t.widthM/2+2;for(let t of s([e.x,e.y,i.x,i.y],30,0)){for(let e of[-a,a])p(t.x+t.uy*e,t.y-t.ux*e,32,0xe6d8c0,.27);p(t.x,t.y,44,0xc8c0b4,.1)}for(let[a,o]of[[e,i],[i,e]]){let e=Math.hypot(o.x-a.x,o.y-a.y),i=(o.x-a.x)/e,s=(o.y-a.y)/e,c=t.widthM/2,l=(e,t,n,r,o)=>p(a.x+i*e+s*t,a.y+s*e-i*t,n,r,o);for(let e=-c;e<=c;e+=c/2)l(a.displacedM-3,e,34,r,.2),l(-2,e,28,n,.22);if(a.tdz)for(let e=40;e<900;e+=60)l(a.displacedM+e,0,30,0xfff0d4,.2);if(a.als)for(let e=30;e<=730;e+=61)l(a.displacedM-e,0,e>270?22:30,0xfff2da,.45)}}o.globalCompositeOperation=`multiply`,m(e.buildings.filter(e=>e.k===`terminal`||e.k===`hangar`).map(e=>e.p),`#8a8694`,1),m(e.water,`#56637c`,1);for(let e of d.values())e.width=0;return a}function v1(e,t){let{c:n,x:r,line:i,polys:a}=h1(e,t,`#fff`),o=`#1c2036`,s=(e,t,n=5)=>{r.strokeStyle=o,r.globalAlpha=1-(1-t)**(1/n);for(let t=1;t<=n;t++)r.lineWidth=2*e*t/n,r.stroke()},c=[e.roads.major,e.roads.mid,e.roads.minor].flat().filter(e=>e.b);for(let e of c)r.beginPath(),i(e.p,!1),s(e.w*.6+8,.3,4);r.globalAlpha=1,r.strokeStyle=`#fff`;for(let e of c)r.lineWidth=e.w*1.15,r.beginPath(),i(e.p,!1),r.stroke();r.beginPath();for(let t of e.guideway)i(t,!1);s(9,.26,4);for(let[t,n,i,c]of[[0,8,6,.3],[8,14,10,.36],[14,30,15,.42],[30,999,24,.46]])a(e.buildings.filter(e=>e.h>=t&&e.h<n&&!e.m&&Jf(e.p[0][0],e.p[0][1])).map(e=>e.p)),s(i,c),r.fillStyle=o,r.globalAlpha=c,r.fill();a(e.buildings.filter(e=>!e.m&&!Jf(e.p[0][0],e.p[0][1])).map(e=>e.p)),s(10,.3,1),r.fillStyle=o,r.globalAlpha=.36,r.fill();let l=t>>1,u=n.height>>1,[d,f,p,m]=e.meta.box,h=l/(p-d),g=new Float32Array(l*u),_=document.createElement(`canvas`),v=_.getContext(`2d`),y=v.createImageData(l,u);for(let t of Qp(e)){let e=Math.cos(t.a),n=Math.sin(t.a),r=t.w+5,i=t.d+5,a=Math.ceil(r/6),o=Math.ceil(i/6),s=r*i*h*h/(a*o);for(let c=0;c<a;c++)for(let p=0;p<o;p++){let _=((c+.5)/a-.5)*r,v=((p+.5)/o-.5)*i,y=Math.floor((t.x+_*e-v*n-d)*h),b=Math.floor((m-t.y-_*n-v*e)*(u/(m-f)));y>=0&&b>=0&&y<l&&b<u&&(g[b*l+y]+=s)}}for(let e=0;e<g.length;e++)y.data[4*e]=28,y.data[4*e+1]=32,y.data[4*e+2]=54,y.data[4*e+3]=91.8*Math.min(1,g[e]);return _.width=l,_.height=u,v.putImageData(y,0,0),r.save(),r.setTransform(1,0,0,1,0,0),r.globalAlpha=1,r.drawImage(_,0,0,n.width,n.height),r.restore(),_.width=0,a(e.buildings.filter(e=>e.m).map(e=>e.p)),s(6,.24,3),n}function y1(e,t,n){if(`filter`in CanvasRenderingContext2D.prototype){e.filter=`blur(${n}px)`,e.drawImage(t,0,0),e.filter=`none`;return}let r=t.width,i=t.height,a=Math.max(1,Math.round(Math.log2(n*2))),o=(e,n)=>{let a=document.createElement(`canvas`);a.width=Math.max(1,Math.round(r/2**n)),a.height=Math.max(1,Math.round(i/2**n));let o=a.getContext(`2d`);return o.imageSmoothingQuality=`high`,o.drawImage(e,0,0,a.width,a.height),e!==t&&(e.width=0),a},s=t;for(let e=1;e<=a;e++)s=o(s,e);for(let e=a-1;e>=0;e--)s=o(s,e);e.drawImage(s,0,0),s.width=0}function b1(e,t){let{c:n,x:r,polys:i}=h1(e,t,`#000`);i(e.water),r.fillStyle=`#fff`,r.fill(`evenodd`);let a=document.createElement(`canvas`);a.width=n.width,a.height=n.height;let o=a.getContext(`2d`);y1(o,n,Math.round(t/46)),o.globalCompositeOperation=`multiply`,o.fillStyle=`#c0c0c0`,o.fillRect(0,0,a.width,a.height);let c=h1(e,t,`#000`);c.x.strokeStyle=`#fff`;for(let[e,t]of p1)c.x.lineWidth=e,c.x.beginPath(),c.line(t,!1),c.x.stroke();c.x.lineWidth=320,c.x.beginPath();for(let{x:t,y:n,ux:r,uy:i,len:a}of ne(e))c.line([t+i*100,n-r*100,t+r*a+i*100,n+i*a-r*100],!1);c.x.stroke(),o.globalCompositeOperation=`lighten`,y1(o,c.c,Math.round(t/85)),o.globalCompositeOperation=`multiply`,o.drawImage(n,0,0),n.width=c.c.width=0,o.fillStyle=`#ff0`,o.fillRect(0,0,a.width,a.height),o.globalCompositeOperation=`lighter`,o.fillStyle=`#00f`;let[l,u,d,f]=e.meta.box,p=a.width/(d-l);o.beginPath();for(let t of ne(e))for(let e of s([t.x,t.y,t.x+t.ux*t.len,t.y+t.uy*t.len],70)){let n=(e.x-t.uy*8-l)*p,r=(f-e.y-t.ux*8)*a.height/(f-u),i=Math.max(1.1,11*p);o.moveTo(n+i,r),o.arc(n,r,i,0,7)}return o.fill(),a}function x1(e){let t=Ld.light?512:Ld.small?1024:2048;um.uGlowMap.value=g1(_1(e,t),Et),um.uShade.value=g1(v1(e,t),``),um.uDepth.value=g1(b1(e,Math.min(t,1024)),``)}var S1=Math.PI/180;function C1(e){let t=(e/864e5+2440587.5-2451545)/36525,n=(280.46646+t*(36000.76983+t*3032e-7))%360,r=357.52911+t*(35999.05029-1537e-7*t),i=.016708634-t*(42037e-9+1.267e-7*t),a=Math.sin(r*S1)*(1.914602-t*(.004817+14e-6*t))+Math.sin(2*r*S1)*(.019993-101e-6*t)+Math.sin(3*r*S1)*289e-6,o=(125.04-1934.136*t)*S1,s=n+a-.00569-.00478*Math.sin(o),c=23+(26+(21.448-t*(46.815+t*(59e-5-t*.001813)))/60)/60+.00256*Math.cos(o),l=Math.asin(Math.sin(c*S1)*Math.sin(s*S1))/S1,u=Math.tan(c/2*S1)**2;return{decl:l,eqTime:4/S1*(u*Math.sin(2*n*S1)-2*i*Math.sin(r*S1)+4*i*u*Math.sin(r*S1)*Math.cos(2*n*S1)-.5*u*u*Math.sin(4*n*S1)-1.25*i*i*Math.sin(2*r*S1))}}function w1(e,t,n){let{decl:r,eqTime:i}=C1(e),a=((e/6e4%1440+i+4*n)/4-180)*S1,o=t*S1,s=r*S1;return{alt:Math.asin(Math.sin(o)*Math.sin(s)+Math.cos(o)*Math.cos(s)*Math.cos(a))/S1,az:(Math.atan2(Math.sin(a),Math.cos(a)*Math.sin(o)-Math.tan(s)*Math.cos(o))/S1+180+360)%360}}var T1=(e,t,n)=>w1(e,t,n).alt;function E1(e,t,n){let r=Math.floor((e+n/360*864e5)/864e5)*864e5,i=e=>{let i=r+(720-4*n)*6e4;for(let a=0;a<4;a++){let{decl:a,eqTime:o}=C1(i),s=(Math.cos(90.833*S1)-Math.sin(t*S1)*Math.sin(a*S1))/(Math.cos(t*S1)*Math.cos(a*S1));if(Math.abs(s)>1)return null;i=r+(720-4*n-o+e*4*(Math.acos(s)/S1))*6e4}return i},a=i(-1),o=i(1);return a===null||o===null?null:{rise:a,set:o}}function D1(e,t,n,r,i){for(let a=e,o=T1(e,r,i);a<t;a+=6e4){let e=T1(a+6e4,r,i);if((o-n)*(e-n)<=0)return a+6e4;o=e}return null}function O1(e,t,n){let r=E1(e,t,n),i=6e4;if(!r)return[];let a=(r.rise+r.set)/2,o=(e,r,i,a)=>D1(e,r,i,t,n)??a;return[[`Sunrise`,o(r.rise-10*i,a,1.2,r.rise)],[`Midday`,a+60*i],[`Golden hour`,o(a,r.set,5,r.set-40*i)],[`Dusk`,o(r.set,r.set+480*i,-4.2,r.set+24*i)],[`Night`,o(r.set,r.set+480*i,-17,r.set+100*i)]]}var k1=`America/New_York`,A1=1200;function j1(e){let t=new Intl.DateTimeFormat(`en-US`,{timeZone:k1,hour:`numeric`,minute:`numeric`,second:`numeric`,hourCycle:`h23`}).formatToParts(e),n=e=>Number(t.find(t=>t.type===e)?.value??0);return n(`hour`)*60+n(`minute`)+n(`second`)/60}var M1=e=>new Intl.DateTimeFormat(`en-CA`,{timeZone:k1,year:`numeric`,month:`2-digit`,day:`2-digit`}).format(e),N1=e=>new Intl.DateTimeFormat(`en-US`,{timeZone:k1,timeZoneName:`longOffset`}).formatToParts(e).find(e=>e.type===`timeZoneName`)?.value.replace(`GMT`,``)||`-05:00`;function P1(){let e=new URLSearchParams(location.search).get(`at`);if(!e)return null;let t=/^(\d{1,2}):(\d{2})$/.exec(e);if(t){let e=Date.now(),n=Date.parse(`${M1(e)}T${t[1].padStart(2,`0`)}:${t[2]}:00${N1(e)}`);return Number.isNaN(n)?null:n}let n=Date.parse(e);return Number.isNaN(n)?null:n}var F1=(e,t,n)=>e+(((t-e)%360+540)%360-180)*n;function I1(e,t,n){let{lat:r,lon:i}=t,a=matchMedia(`(prefers-reduced-motion: reduce)`).matches,o=P1(),s=()=>o??Date.now(),c=e=>{let t=s();return t+(e-j1(t))*6e4},l=null,u=()=>w1(l===null?s():c(l),r,i),d=u(),f=d,p=d,m=0,h=0,g=t=>{d=t;let r=Rh(t.alt,t.az);e.setAir(r),n(r.night)},_=e=>{f=d,p=u(),a||!e?(h=0,g(p)):(m=performance.now(),h=e)};e.addMover(()=>{if(!h)return!1;let e=Math.min(1,(performance.now()-m)/h),t=e*e*(3-2*e);return g({alt:f.alt+(p.alt-f.alt)*t,az:F1(f.az,p.az,t)}),e===1&&(h=0),!0}),g(d),window.setInterval(()=>{if(l!==null||h||o!==null)return;let e=u();Math.abs(e.alt-d.alt)+Math.abs(e.az-d.az)*Math.cos(e.alt*Math.PI/180)>.25&&g(e)},3e4);let v=()=>{},y=(e,t=A1)=>{l=e===null?null:(Math.round(e)%1440+1440)%1440,b.hidden=l===null,l!==null&&(x.textContent=`Light at ${C(l)}`),v(),_(t)},b=document.createElement(`div`),x=document.createElement(`span`),S=document.createElement(`button`);b.id=`lightchip`,b.className=`sheet`,b.hidden=!0,S.type=`button`,S.textContent=`Back to now`,b.append(x,S),S.addEventListener(`click`,()=>y(null)),(document.querySelector(`#side`)??document.body).append(b);let C=e=>{let t=Math.round(e)%1440,n=Math.floor(t/60);return`${n%12||12}:${String(t%60).padStart(2,`0`)} ${n<12?`AM`:`PM`}`};return{panel:()=>{let e=document.createElement(`div`);e.className=`lightpanel`;let t=document.createElement(`p`);t.className=`lighthead`;let n=document.createElement(`label`);n.textContent=`Time of day`,n.htmlFor=`lightrange`;let a=document.createElement(`output`);a.id=`lighttime`,t.append(n,a);let o=document.createElement(`input`);Object.assign(o,{type:`range`,id:`lightrange`,min:`0`,max:`1435`,step:`5`});let u=Array.from({length:49},(e,t)=>{let n=w1(c(t*30),r,i),a=Rh(n.alt,n.az);return`#${a.fog.map((e,t)=>e*.72+a.sky[t]*.28).map(e=>Math.round(Math.min(1,e)*255).toString(16).padStart(2,`0`)).join(``)}`});o.style.setProperty(`--sky`,`linear-gradient(90deg, ${u.join(`, `)})`),o.addEventListener(`input`,()=>y(Number(o.value),0));let d=document.createElement(`p`);d.className=`lightmarks`;let f=E1(s(),r,i);if(f)for(let[e,t]of[[`Sunrise`,f.rise],[`Sunset`,f.set]]){let n=document.createElement(`span`);n.textContent=`${e} ${new Intl.DateTimeFormat(`en-US`,{timeZone:k1,hour:`numeric`,minute:`2-digit`}).format(t)}`,d.append(n)}let p=document.createElement(`div`);p.className=`lightpicks`,p.setAttribute(`role`,`group`),p.setAttribute(`aria-label`,`Light presets`);let m=[[`Now`,null],...O1(s(),r,i).map(([e,t])=>[e,Math.round(j1(t)/5)*5])].map(([e,t])=>{let n=document.createElement(`button`);return n.type=`button`,n.textContent=e,n.addEventListener(`click`,()=>y(t)),p.append(n),[n,t]}),h=()=>{let e=l??j1(s());o.value=String(e),a.textContent=l===null?`Now, ${C(e)}`:C(e),o.setAttribute(`aria-valuetext`,a.textContent);for(let[e,t]of m)e.setAttribute(`aria-pressed`,String(t===l))};h(),v=h;let g=document.createElement(`p`);return g.className=`note`,g.textContent=`Only the light changes. The ships and the clock stay as they are.`,e.append(t,o,d,p,g),e},held:o}}function L1(e,t){let n=e.controls,r=e.camera;t.tabIndex=0,n.keyPanSpeed=48,n.listenToKeyEvents(t),t.addEventListener(`keydown`,t=>{let i=t.ctrlKey||t.metaKey||t.altKey?0:`+=`.includes(t.key)?1.3:`-_`.includes(t.key)?1/1.3:0;i&&(r.zoom=Math.min(n.maxZoom,Math.max(n.minZoom,r.zoom*i)),r.updateProjectionMatrix(),e.requestRender())})}var R1=[],z1=[],B1={w:innerWidth,h:innerHeight};addEventListener(`resize`,()=>{B1.w=innerWidth,B1.h=innerHeight});var V1=(e,t)=>{e.hidden!==t&&(e.hidden=t)},H1=[0,0,0,0],U1=(e,t)=>Math.min(B1.w-t/2-16-H1[1],Math.max(t/2+16+H1[3],e)),W1=(e,t)=>t.some(t=>e[0]<t[2]&&e[2]>t[0]&&e[1]<t[3]&&e[3]>t[1]),G1=new WeakMap,K1=devicePixelRatio;addEventListener(`resize`,()=>{G1=new WeakMap,K1=devicePixelRatio});function q1(e,t,n,r=!0){let i=e.className.replace(` under`,``)+e.textContent,a=G1.get(e);if(a?.[0]!==i){let t=e.getBoundingClientRect();G1.set(e,a=[i,t.width/2,t.height,``])}let o=`translate(${Math.round((t-a[1])*K1)/K1}px,${Math.round((n-(r?a[2]:0))*K1)/K1}px)`;a[3]!==o&&(e.style.transform=a[3]=o)}var J1=()=>{},Y1=()=>!0;function X1(e,t){let n=()=>[`#side`,`#compass`,`#full`,`#alert`,`.lm-zoom`,`#shipcard`].map(e=>document.querySelector(e)).filter(e=>!!e),r=n(),i=()=>{z1=n().filter(e=>e.offsetWidth).map(e=>{let t=e.getBoundingClientRect();return[t.left-6,t.top-6,t.right+6,t.bottom+6]});let r=getComputedStyle(t);H1=[r.paddingTop,r.paddingRight,r.paddingBottom,r.paddingLeft].map(e=>parseFloat(e)||0),H1[0]&&z1.push([0,0,innerWidth,H1[0]]),H1[2]&&z1.push([0,innerHeight-H1[2],innerWidth,innerHeight]),e.requestRender()};J1=i;let a=matchMedia(`(max-width: 640px), (max-height: 500px) and (pointer: coarse)`),o=0,s=new ResizeObserver(()=>{clearTimeout(o),a.matches?i():o=window.setTimeout(i,90)});for(let e of r)s.observe(e);new MutationObserver(()=>{let e=document.querySelector(`.lm-zoom`);e&&!r.includes(e)&&(r.push(e),s.observe(e),requestAnimationFrame(i))}).observe(document.body,{childList:!0}),addEventListener(`resize`,i),i()}var Z1=[];function Q1(e,t=40){let[n,r,i,a]=e.meta.box,o=Math.ceil((i-n)/t),s=Math.ceil((a-r)/t),c=new Uint8Array(o*s);for(let i of e.water)for(let e=0;e<s;e++){let a=r+(e+.5)*t,s=[];for(let e of i)for(let t=0,n=e.length-2;t<e.length;n=t,t+=2)e[t+1]>a!=e[n+1]>a&&s.push(e[t]+(a-e[t+1])*(e[n]-e[t])/(e[n+1]-e[t+1]));s.sort((e,t)=>e-t);for(let r=0;r+1<s.length;r+=2)for(let i=Math.max(0,Math.ceil((s[r]-n)/t-.5));i<o&&n+(i+.5)*t<s[r+1];i++)c[e*o+i]=1}return(e,i)=>{let a=Math.floor((e-n)/t),l=Math.floor((i-r)/t);return a>=0&&l>=0&&a<o&&l<s&&c[l*o+a]===1}}var $1={"Newark Bay":{box:[2200,-4400,4300,400],at:[3150,-1500]},"Kill Van Kull":{box:[2900,-5900,6800,-5e3],at:[3900,-5450]},"Upper Bay":{box:[7800,-7400,10200,-800],at:[9e3,-4300]}},e0=[[`Newark Bay`,2750,-2500,0,`water`],[`Kill Van Kull`,3700,-5400,0,`water`],[`Upper Bay`,9e3,-4300,0,`water`],[`Port Elizabeth`,2e3,-2e3,0,`area`],[`Port Newark`,2350,-650,0,`area`],[`Bayonne Bridge`,2310,-5570,125,`area`],[`Bayonne`,4700,-3300,0,`area`],[`Staten Island`,4300,-6300,0,`area`]];function t0(e,t,n){let r=[],i=[],a=(t,n,i,a,o,s=0,c=99)=>{let l=document.createElement(`span`);l.className=`label ${n}`,l.textContent=t,e.append(l);let u={el:l,at:new W(i,o,-a),minZoom:s,maxZoom:c,w:0,h:0,pill:n.startsWith(`flow`)};return r.push(u),u};for(let[e,t,n,r,i]of e0){let o=a(e,i,t,n,r,0,5),s=$1[e];if(!s)continue;let c=[];for(let e=s.box[0];e<=s.box[2];e+=150)for(let t=s.box[1];t<=s.box[3];t+=150)c.push(new W(e,0,-t));c.sort((e,t)=>Math.hypot(e.x-s.at[0],-e.z-s.at[1])-Math.hypot(t.x-s.at[0],-t.z-s.at[1])),o.spots=c}let o=Y1=Q1(n),s=new ic,c=new Ei(new W(0,1,0),-.8),l=new U,u=new W,d=(e,n)=>(l.set(e/B1.w*2-1,1-n/B1.h*2),s.setFromCamera(l,t.camera),!!s.ray.intersectPlane(c,u)&&o(u.x,-u.z)),f=new W,p=()=>Z1.map(e=>{let n=Math.cos(e.a),r=Math.sin(e.a),i=[[e.len/2,e.w],[e.len/2,-e.w],[-e.len/2-e.back,e.w],[-e.len/2-e.back,-e.w]],a=1/0,o=1/0,s=-1/0,c=-1/0;for(let[l,u]of i){f.set(e.x+l*n-u*r,1,-(e.y+l*r+u*n)).project(t.camera);let i=(f.x+1)*B1.w/2,d=(1-f.y)*B1.h/2;a=Math.min(a,i),s=Math.max(s,i),o=Math.min(o,d),c=Math.max(c,d)}return[a-6,o-6,s+6,c+6]}).filter(e=>e[2]>0&&e[0]<B1.w&&e[3]>0&&e[1]<B1.h),m=(e,t)=>{if(e[0]<16||e[1]<16||e[2]>B1.w-16||e[3]>B1.h-16||W1(e,z1)||W1(e,t))return!1;let n=[e[0]-9,(e[0]+e[2])/2,e[2]+9],r=[e[1]-9,(e[1]+e[3])/2,e[3]+9];for(let e of n)for(let t of r)if(!d(e,t))return!1;for(let t of[e[0]+(e[2]-e[0])/4,e[2]-(e[2]-e[0])/4])for(let n of[e[1]-9,e[3]+9])if(!d(t,n))return!1;return!0};X1(t,e);let h=new W;return t.onRender(()=>{let{w:e,h:n}=B1,i=t.camera.zoom;R1=[...z1];let a=null;for(let o of r){if(o.spots){o.w||(o.el.hidden=!1,o.w=o.el.offsetWidth,o.h=o.el.offsetHeight),a??=p();let r=r=>{h.copy(o.spots[r]).project(t.camera);let i=(h.x+1)*e/2,a=(1-h.y)*n/2;return[i-o.w/2-2,a-o.h-2,i+o.w/2+2,a+2]},s=e=>{if(Math.abs(h.copy(o.spots[e]).project(t.camera).x)>1||Math.abs(h.y)>1)return null;let n=r(e);return m(n,a)&&!W1(n,R1)?n:null},c=i>=o.minZoom&&i<=o.maxZoom&&o.pick!==void 0?s(o.pick):null;if(!c&&i>=o.minZoom&&i<=o.maxZoom){o.pick=void 0;for(let e=0,n=0;e<o.spots.length&&!c&&n<80;e++)h.copy(o.spots[e]).project(t.camera),Math.abs(h.x)>.95||Math.abs(h.y)>.95||(n++,(c=s(e))&&(o.pick=e))}if(V1(o.el,!c),!c)continue;q1(o.el,(c[0]+c[2])/2,c[3]-2),R1.push(c);continue}h.copy(o.at).project(t.camera);let r=o.pill?1.1:1,s=i>=o.minZoom&&i<=o.maxZoom&&Math.abs(h.x)<r&&Math.abs(h.y)<r;s&&!o.w&&(o.el.hidden=!1,o.w=o.el.offsetWidth,o.h=o.el.offsetHeight);let c=U1((h.x+1)*e/2,o.w),l=Math.min(n-16-H1[2],Math.max(o.h+16+H1[0],(1-h.y)*n/2)),u=[c-o.w/2-2,l-o.h-2,c+o.w/2+2,l+2],d=s&&R1.find((e,t)=>t>=z1.length&&W1(u,[e]));d&&(l=l-o.h/2<(d[1]+d[3])/2?d[1]:d[3]+o.h,u=[u[0],l-o.h-2,u[2],l+2]),s&&W1(u,z1)&&(s=!1),V1(o.el,!s),s&&(q1(o.el,c,l),R1.push(u))}}),{set(e){for(let e of i)e.el.remove(),r.splice(r.indexOf(e),1);i=e.map(e=>a(e.text,e.cls,e.x,e.y,e.h))}}}var n0=`attribute vec4 aLamp; attribute float aMin; varying vec3 vC; varying float vA; varying float vCore; varying float vW;
uniform float uGlow, uTime, uPx, uPpm, uCalm, uZoom; uniform sampler2D uNoise; uniform vec4 uBox;
${fm}
void main() {
  vec4 mv = modelViewMatrix * vec4(position, 1.0);
  float on = smoothstep(aLamp.y, aLamp.y + 0.16, uGlow) * smoothstep(aMin * 0.75, aMin + 0.001, uZoom + 0.001);
  bool flash = aLamp.z > 0.5 && aLamp.z < 1.5;
  float t = fract((uTime - aLamp.w) * (aLamp.z > 3.5 ? 0.5 : 1.0)), pulse = 1.0;
  if (flash) pulse = uCalm > 0.5 ? 0.5 : exp(-t * 26.0) * 1.5;
  else if (uCalm < 0.5 && aLamp.z > 2.5) pulse = 0.45 + 0.55 * (0.5 + 0.5 * cos(t * 6.2832));
  else if (uCalm < 0.5 && aLamp.z > 1.5) pulse = 0.25 + 0.75 * smoothstep(0.0, 0.08, t) * smoothstep(0.58, 0.5, t);
  // While there is still daylight, lamps are faint sparks rather than white dots.
  vA = on * min(pulse, 1.3) * mix(0.3, 1.0, smoothstep(0.15, 0.8, uGlow));
  // The dark over the edge of the map is a sheet that cranes and masts stand through, so their lamps go out with them, by the same rule.
  vec4 w = modelMatrix * vec4(position, 1.0);
  // Only near the rim: from 1,500 m in there is no dark, however tall the mast.
  if (vA >= 0.004 && inside(w.xz) < 1500.0) vA *= 1.0 - veil(w.xz, w.y, vec3(viewMatrix[0][2], viewMatrix[1][2], viewMatrix[2][2]));
  if (vA < 0.004) { gl_Position = vec4(2.0, 2.0, 2.0, 1.0); gl_PointSize = 0.0; return; }
  // Lamps shrink with the map from far off, so a small screen shows fine points, not a crust of light.
  float size = uPx * aLamp.x * clamp(uZoom < 1.0 ? 12.2 * pow(uZoom, 0.7) : 4.6 + 7.6 * uZoom, 4.6, 48.0) * (flash ? 0.7 + 0.6 * pulse : 1.0);
  // Never let a core fall under a pixel or two, or far lamps flicker as the map moves.
  vCore = clamp(uPx * 1.25 / max(size, 1.0), 0.09, 0.4);
  // Bigger lamps burn whiter in the middle; small ones keep their color.
  vC = color; vW = clamp((size / uPx - 6.0) / 30.0, 0.08, 0.7);
  // A soft glow is measured in metres, so it stays on its building at any zoom, and has no bright middle.
  if (aLamp.z < 0.0) { size = aLamp.x * uPpm; vCore = 0.8; vW = 0.0; }
  gl_PointSize = size;
  // Lift towards the eye by the halo's reach, so the ground in front does not cut it in half.
  mv.z += min(60.0, 0.6 * size / uPpm) + 3.0;
  gl_Position = projectionMatrix * mv;
}`,r0=`varying vec3 vC; varying float vA; varying float vCore; varying float vW;
void main() {
  float d = length(gl_PointCoord * 2.0 - 1.0);
  if (d > 1.0) discard;
  float core = 1.0 - smoothstep(vCore * 0.55, vCore * 1.25, d), h = 1.0 - d;
  gl_FragColor = vec4((vC * (h * h * h * 0.62 + h * h * 0.1) + mix(vC, vec3(1.0), vW) * core) * vA, 1.0);
}`;function i0(e){let t=[],n=[],r=[],i=[],a=new K,o=matchMedia(`(prefers-reduced-motion: reduce)`).matches;return{put:(e,o,s,c,l,u,d={})=>{a.setHex(c,Dt),t.push(e,s,-o),n.push(a.r,a.g,a.b),r.push(l,u+i.length*.618%1*.14,d.kind??0,d.phase??0),i.push(d.zoom??0)},count:()=>i.length,build:()=>{let a=new vi,s=new oi(t,3);a.setAttribute(`position`,s),a.setAttribute(`color`,new oi(n,3)),a.setAttribute(`aLamp`,new oi(r,4)),a.setAttribute(`aMin`,new oi(i,1));let c={uGlow:{value:0},uTime:{value:0},uPx:{value:1},uPpm:{value:1},uCalm:{value:+!!o},uZoom:{value:1},uNoise:um.uNoise,uBox:um.uBox,uReach:um.uReach},l=new ga(a,new Zo({uniforms:c,vertexShader:n0,fragmentShader:r0,vertexColors:!0,transparent:!0,depthWrite:!1,blending:2}));return l.frustumCulled=!1,l.visible=!1,l.renderOrder=-1,l.onBeforeRender=()=>{let t=e.camera;c.uPx.value=e.renderer.getPixelRatio();let n=innerHeight*t.zoom/(t.top-t.bottom);c.uPpm.value=n*c.uPx.value,c.uZoom.value=n/.31,o||(c.uTime.value=performance.now()/1250%2)},e.scene.add(l),{dim:()=>{let t=c.uGlow.value;return c.uGlow.value=e.air().glow,l.visible=c.uGlow.value>.02,t!==c.uGlow.value},move:(e,t,n)=>{s.array[3*e]=t,s.array[3*e+2]=-n},moved:()=>{s.setUsage(Mt),s.needsUpdate=!0}}}}}function a0(e,t){let n=i0(e),r=t.map(e=>{let t=n.count();for(let t of e)n.put(0,0,t[2],t[3],t[4],.12);return{from:t,list:e}}),i=n.build();return{dim:i.dim,moved:i.moved,move:(e,t,n,a)=>{let o=Math.cos(a),s=Math.sin(a),{from:c,list:l}=r[e];l.forEach(([e,r],a)=>i.move(c+a,t+e*o-r*s,n+e*s+r*o))}}}function o0(e,t,n,r,i=r){let a=n[0]-t[0],o=n[1]-t[1],s=Math.hypot(a,o)||1,c=-o/s*(r/2),l=a/s*(r/2),u=(e,t)=>[e[0]+(t&1?c:-c),e[1]+(t&1?l:-l),e[2]+(t&2?i/2:-i/2)],d=[0,1,3,2].map(e=>u(t,e)),f=[0,1,3,2].map(e=>u(n,e)),p=[[0,0,-1],[c,l,0],[0,0,1],[-c,-l,0]];for(let t=0;t<4;t++){let n=(t+1)%4;Z(e,[d[t],d[n],f[n],f[t]],p[t])}}var s0=0xb4bdc1,c0=9147802,l0=7829629,u0=0xe9dec8,d0=0xd8d0c2,f0=.2,p0=.04,m0=.3,h0=4,g0=-1;function _0(e,t){let n=t.water.filter(e=>Math.abs(D0(e[0]))>4e5).map(e=>e[0]),r=(e,t)=>n.some(n=>Yf(e,t,n)),i=new Td,a=i0(e),{bayonne:o,viaducts:s}=t.landmarks??{},c=[],l=(e,t,n,r,i,o,s={})=>{a.put(e,t,n,r,i,o,s),s.kind>0&&c.push([e,t])};o?.length&&S0(i,new v0(o),r,l),s?.length===2&&C0(i,s.map(e=>new v0(e)),r,l),w0(i,l),T0(i,l),E0(i,l);let u=new Ki(i.build(),Object.assign(ym(),{side:2}));u.castShadow=u.receiveShadow=!0,e.scene.add(u);let d=a.build();e.onRender(()=>{d.dim()&&e.requestRender()});let f=0;matchMedia(`(prefers-reduced-motion: reduce)`).matches||e.addMover(t=>e.air().glow<p0||t-f<62?!1:(f=t,c.some(([t,n])=>e.sees(t,n,110))))}var v0=class{cum=[0];p;constructor(e){this.p=e;for(let t=2;t<e.length;t+=2)this.cum.push(this.cum.at(-1)+Math.hypot(e[t]-e[t-2],e[t+1]-e[t-1]))}get len(){return this.cum.at(-1)}at(e){let{p:t,cum:n}=this,r=1;for(;r<n.length-1&&n[r]<e;)r++;let i=n[r]-n[r-1]||1,a=(t[2*r]-t[2*r-2])/i,o=(t[2*r+1]-t[2*r-1])/i,s=e-n[r-1];return{x:t[2*r-2]+a*s,y:t[2*r-1]+o*s,ux:a,uy:o,a:Math.atan2(o,a)}}off(e,t,n){let r=this.at(e);return[r.x-r.uy*t,r.y+r.ux*t,n]}static steps(e,t,n){let r=Math.max(1,Math.round((t-e)/n));return Array.from({length:r+1},(n,i)=>e+(t-e)*i/r)}near(e,t){let{p:n,cum:r}=this,i=1/0,a=0;for(let o=1;o<r.length;o++){let s=n[2*o-2],c=n[2*o-1],l=n[2*o]-s,u=n[2*o+1]-c,d=Math.min(1,Math.max(0,((e-s)*l+(t-c)*u)/(l*l+u*u||1))),f=Math.hypot(s+l*d-e,c+u*d-t);f<i&&(i=f,a=r[o-1]+d*(r[o]-r[o-1]))}return a}};function y0(e,t,n,r,i,a,o,s,c,l){let u=([e,t],n)=>e+(t-e)*4*n*(c-n)/(c*c),d=e=>n+(r-n)*e/c,f=(e,n)=>t.off(d(e),n,u(a,e)),p=(e,n)=>t.off(d(e),n,u(o,e));for(let t of[-i,i])for(let n=0;n<c;n++)e.color(s0,8),o0(e,f(n,t),f(n+1,t),l,l*.8),o0(e,p(n,t),p(n+1,t),l,l*.7),e.color(c0,8),n<c/2?o0(e,f(n,t),p(n+1,t),l*.4):o0(e,p(n,t),f(n+1,t),l*.4),n&&o0(e,p(n,t),f(n,t),l*.4);for(let n=1;n<c;n++){let r=s(d(n));u(a,n)>r+11&&o0(e,f(n,-i),f(n,i),l*.45),u(o,n)>r+11&&o0(e,p(n,-i),p(n,i),l*.45);for(let s of[-i,i])u(o,n)>r+3?o0(e,t.off(d(n),s,r-1),p(n,s),.9):u(a,n)<r-4&&o0(e,f(n,s),t.off(d(n),s,r-1),1.6);o0(e,t.off(d(n),-i,r-2),t.off(d(n),i,r-2),1.6)}}function b0(e,t,n,r,i,a=()=>!1){let o=v0.steps(0,t.len,i);for(let i=1;i<o.length;i++){let[s,c]=[o[i-1],o[i]];e.color(l0,8),o0(e,t.off(s,0,n(s)),t.off(c,0,n(c)),r,2.4),e.color(u0,8);for(let i of[-r/2,r/2]){let r=t.off(s,i,n(s)+1.8),o=t.off(c,i,n(c)+1.8);a(r[0],r[1])||o0(e,r,o,1,1.4)}}}function x0(e,t,n,r,i){v0.steps(30,t.len-30,i).forEach((i,a)=>{e(...t.off(i,a%2?r:-r,n(i)+9),0xff9a42,.5,p0,{zoom:a%2?.75:0})})}function S0(e,t,r,i){let a=v0.steps(0,t.len,10).filter(e=>{let n=t.at(e);return r(n.x,n.y)});if(!a.length)return;let o=a[0]-8,s=a.at(-1)+8,c=(o+s)/2,l=(s-o)/2,u=e=>{let n=Math.abs(e-c),r=66.5/((e<c?c:t.len-c)-l/2);return 66.7-(n<l?r*n*n/(2*l):r*(n-l/2))};b0(e,t,u,26,20);for(let[n,i]of[[60,o-34],[s+34,t.len-60]])for(let a of v0.steps(n,i,62)){let n=t.at(a),i=u(a)-1.2;if(!(i<3||r(n.x,n.y))){e.color(d0,8).obox(n.x,n.y,4.4,22,n.a,i-3,i);for(let r of[-7.5,7.5]){let o=t.off(a,r,0);e.obox(o[0],o[1],4,5,n.a,0,i-3)}}}y0(e,t,o,s,18,[22,97.4],[8,86],u,26,5);for(let n of[o,s]){let r=t.at(n);e.color(d0,8).obox(r.x,r.y,22,48,r.a,0,12);for(let i of[-18,18]){let a=t.off(n,i,0);e.obox(a[0],a[1],9,8,r.a,12,25)}}x0(i,t,u,12,62);for(let e of[-18,18])for(let n=1;n<14;n++)i(...t.off(o+(s-o)*n/14,e,22+301.6*n*(14-n)/196+3),0xdfe8ff,.42,m0,{zoom:e<0?0:1.2});for(let e of[-18,18])i(...t.off(c,e,101),n,.8,m0,{kind:h0})}function C0(e,t,r,i){let[a,o]=t,s=3990,c=e=>t=>f0+42*Math.min(1,Math.min(t,e.len-t)/700),l=new v0(v0.steps(0,a.len,60).flatMap(e=>{let t=a.at(e),n=o.at(o.near(t.x,t.y));return[(t.x+n.x)/2,(t.y+n.y)/2]})),u=l.near(s,421),d=u-193.5,f=u+193.5;t.forEach((n,a)=>{let o=t[1-a],l=c(n),u=n.near(s,421);b0(e,n,l,13,24,(e,t)=>{let n=o.at(o.near(e,t));return Math.abs((e-n.x)*n.uy-(t-n.y)*n.ux)<6.4});for(let t of v0.steps(36,n.len-36,60)){if(l(t)<4||Math.abs(t-u)<333.5)continue;let i=n.at(t);e.color(d0,8).obox(i.x,i.y,4,9,i.a,r(i.x,i.y)?.6:0,l(t)-1.2)}x0(i,n,l,a?5:-5,90)}),y0(e,l,d,f,14,[28,86],[13,76],()=>42.2,18,3);for(let[t,n]of[[d,-1],[f,1]]){let r=e=>13+(38.2-13)*(1-(1-e/7)**2);for(let i of[-14,14])for(let a=0;a<7;a++){let o=(e,r)=>l.off(t+n*150*e/7,i,r);e.color(s0,8),o0(e,o(a,r(a)),o(a+1,r(a+1)),3,2.2),o0(e,o(a,41.2),o(a+1,41.2),2.4,2),e.color(c0,8),o0(e,o(a,r(a)),o(a,41.2),1.2),o0(e,o(a,41.2),o(a+1,r(a+1)),1.2)}let i=l.at(t);e.color(d0,8).obox(i.x,i.y,12,38,i.a,.6,6);for(let n of[-14,14]){let r=l.off(t,n,0);e.obox(r[0],r[1],8,7,i.a,6,14)}}for(let e of[-14,14])i(...l.off(u,e,89),n,.7,m0,{kind:h0})}function w0(e,t){let r=new v0([3876.2,909.2,4113.6,756.5,4197.4,698.1,4907.2,241.4]),i=6709854,a=8223092,o=r.near(4113.6,756.5),s=r.near(4197.4,698.1),c=e=>.5+11.299999999999999*Math.min(1,e/(o-30),(r.len-e)/480),l=(t,n,a)=>{e.color(i,8),o0(e,r.off(t,0,a(t)),r.off(n,0,a(n)),11,2.2),e.color(4866106,8);for(let i of[-2.4,2.4])o0(e,r.off(t,i,a(t)+1.2),r.off(n,i,a(n)+1.2),1.7,.6)},u=(t,n,o,s,c)=>{let u=(e,i,a)=>{let s=t+(n-t)*e/c;return r.off(s,i,o(s)+a)};l(t,n,o);for(let t of[-6,6])for(let n=0;n<c;n++){let r=n<c/2;e.color(a,8),n&&n<c-1&&o0(e,u(n,t,s),u(n+1,t,s),1.3),o0(e,u(n,t,r?0:s),u(n+1,t,r?s:0),n&&n<c-1?.8:1.3),n&&o0(e,u(n,t,0),u(n,t,s),.8)}e.color(i,8);for(let t=1;t<c;t++)o0(e,u(t,-6,s),u(t,6,s),.9)},d=(t,n,i)=>{let a=r.at(t);c(t)>3&&e.color(d0,8).obox(a.x,a.y,n,i,a.a,.4,c(t)-1.1)},f=o-124,p=s+186;for(let e=0;e<2;e++)u(f+e*62,f+(e+1)*62,c,9.5,6),d(f+e*62,4.5,14);for(let e=0;e<3;e++)u(s+e*62,s+(e+1)*62,c,9.5,6),d(s+(e+1)*62,4.5,14);for(let[e,t]of[[0,f],[p,r.len]]){let n=v0.steps(e,t,34);for(let e=1;e<n.length;e++)l(n[e-1],n[e],c),e<n.length-1&&d(n[e],3,10)}u(o+1,s-1,()=>42.1,13,8);for(let[c,l]of[[o,-1],[s,1]]){let o=(e,t,n)=>r.off(c+l*(1+e*13),t*8,n),s=r.at(c+l*7.5),u=[[0,-1],[0,1],[1,1],[1,-1]];e.color(d0,8).obox(s.x,s.y,19,21,s.a,.4,6),u.forEach(([t,n],r)=>{let[c,l]=u[(r+1)%4];e.color(a,8).obox(o(t,n,0)[0],o(t,n,0)[1],2.2,2.2,s.a,6,64),e.color(i,8);for(let[i,a]of[[24,37],[37,50],[50,64]])o0(e,o(t,n,i),o(c,l,i),1),r%2&&o0(e,o(t,n,i),o(c,l,a),.9)}),e.color(i,8).obox(s.x,s.y,17,19,s.a,64,66.4).color(a,8).obox(s.x,s.y,10,9,s.a,66.4,71),e.color(d0,8).obox(s.x,s.y,6,13,s.a,25,34),e.color(i,8);for(let t of[-6,6])o0(e,r.off(c-l*1.5,t,55.1),r.off(c-l*1.4,t,64),.8);t(s.x,s.y,73,n,.7,m0,{kind:h0})}}function T0(e,t){let n=8734,i=-3899;e.color(0xa9a196,8).prism(n,i,12.5,.5,3.4,10,11.5),e.color(0xe4dccb,8).prism(n,i,8,3.4,7.4,10).color(7170662,8).prism(n,i,8.8,7.4,9.2,10,5.4),e.color(8016704,8).prism(n,i,5.6,7.4,15.4,10,4.7).color(0xf4efe3,8).prism(n,i,4.7,15.4,23,10,3.8),e.color(2895151,8).prism(n,i,5.2,23,23.9,10).prism(n,i,2.6,23.9,27,8).prism(n,i,3.2,27,29.4,8,.4),t(n,i,25.6,r,1.1,p0,{kind:h0})}function E0(e,t){let n=8412,r=-3206,i=.48,a=.877,o=a,s=-.48,c=9859148,l=2.6;e.color(0xb7b1a6,8).prism(n,r,14,.8,1.7,11).color(9275520,8).prism(n,r,10.5,1.7,2.7,11);let u=(e,t,c)=>[n+i*e+o*c,r+a*e+s*c,t],d=[[-8.5,2.7],[-8.5,31.5],[8.5,31.5],[8.5,2.7],[2.2,2.7],[3.4,8],[2.6,11.5],[4.3,16],[3.3,20],[3.9,23.5],[1.6,26.4],[.7,29],[-.9,27.2],[-2.7,24.6],[-4.1,20.5],[-3.2,17],[-4.4,13],[-2.8,9.4],[-3.3,6],[-1.6,2.7]],f=Lo.triangulateShape(d.map(([e,t])=>new U(e,t)),[]);for(let t of[-2.6,l]){e.color(c,8);for(let n of f)Z(e,n.map(e=>u(d[e][0],d[e][1],t)),[o*t,s*t,0])}d.forEach(([t,n],r)=>{let[o,s]=d[(r+1)%d.length],f=r>3&&r<d.length-1;e.color(f?7163702:c,8),Z(e,[u(t,n,-2.6),u(o,s,-2.6),u(o,s,l),u(t,n,l)],[i*(n-s),a*(n-s),o-t])});let p=[[.12,28.6],[.3,25.5],[1.1,21],[2,17],[1.7,14.6],[.1,13.4]];e.color(0xd3dbde,8);for(let t=1;t<p.length;t++)for(let i=0;i<7;i++){let a=([e,t],i)=>{let a=i/7*Math.PI*2;return[n+e*Math.cos(a),r+e*Math.sin(a),t]},o=(i+.5)/7*Math.PI*2;Z(e,[a(p[t-1],i),a(p[t-1],i+1),a(p[t],i+1),a(p[t],i)],[Math.cos(o),Math.sin(o),0])}t(8416.385,-3208.4,14,1840912,46,m0,{kind:g0})}var D0=e=>{let t=0;for(let n=0,r=e.length-2;n<e.length;r=n,n+=2)t+=e[r]*e[n+1]-e[n]*e[r+1];return t/2},O0=0,k0=()=>Date.now()+O0,A0=86400,j0=new Intl.DateTimeFormat(`en-US`,{timeZone:`America/New_York`,hour:`numeric`,minute:`numeric`,second:`numeric`,hourCycle:`h23`});function M0(e){let t=Object.fromEntries(j0.formatToParts(e).map(e=>[e.type,+e.value]));return t.hour*3600+t.minute*60+t.second+e%1e3/1e3}function N0(e){let t=M0(Date.parse(`${e}T00:00:00Z`));return e=>(M0(e)-t+A0)%A0}var P0=(e,t)=>new Date(Date.parse(`${e}T00:00:00Z`)+t*1e3).toLocaleTimeString(`en-US`,{timeZone:`America/New_York`,hour:`numeric`,minute:`2-digit`}),F0=14,I0=300,L0=new WeakMap;function R0(e){let t=L0.get(e);if(t===void 0){let n=e.tracks[0],r=e.tracks[e.tracks.length-1],i=r.length-4,a=r[i+1]-n[1],o=r[i+2]-n[2],s=(r[i+3]-n[3]+540)%360-180;L0.set(e,t=n[0]<I0&&r[i]>86100&&Math.hypot(a,o)<Math.min(20,e.len/4)&&Math.abs(s)<12?{x:a,y:o,a:s}:null)}return t}function z0(e,t,n){n.show=0,n.v=0;let r=R0(e),i=e.tracks[e.tracks.length-1];for(let a of e.tracks){let o=a.length/4,s=a[0],c=a[(o-1)*4],l=a===e.tracks[0]&&s<I0,u=a===i&&c>86100;if(t<s&&!l||t>c&&!u)continue;let d=Math.min(c,Math.max(s,t)),f=0,p=o-1;for(;p-f>1;){let e=f+p>>1;a[e*4]<=d?f=e:p=e}let m=f*4,h=p*4,g=a[h]-a[m]||1,_=(d-a[m])/g,v=a[h+1]-a[m+1],y=a[h+2]-a[m+2],b=(a[h+3]-a[m+3]+540)%360-180,x=l?Math.max(0,1-t/I0):0;return n.x=a[m+1]+v*_+(r?r.x*x:0),n.y=a[m+2]+y*_+(r?r.y*x:0),n.v=d===t?Math.hypot(v,y)/g:0,n.c=Math.atan2(y,v),n.a=(90-a[m+3]-b*_-(r?r.a*x:0))*Math.PI/180,n.show=Math.max(0,Math.min(1,r&&l?1:(t-(l?0:s))/F0,r&&u?1:((u?A0:c)-t)/F0)),n}return n}var B0=0xf7f1e3,V0=0xe4ddcc,H0=4016724,U0=9191222,W0=3093816,G0=0xd9682c,K0=0x9aa09c,q0=0xe9dfc4,J0=[-1,1],Y0=e=>[...e,...e.filter(e=>e[0]>.01).reverse().map(([e,t,n])=>[-e,t,n])],X0=(e,t,n=0)=>e.map(([e,r])=>[e>0?e+n:0,r+Math.sign(r)*n,t]);function Z0(e,t,n,r=0,i=0){t.forEach((a,o)=>{let s=(o+1)%t.length,c=t[s];Z(e,[a,c,n[s],n[o]],[(a[0]+c[0]+n[o][0]+n[s][0])/4-r,((a[1]+c[1]+n[o][1]+n[s][1])/4-i)*.12,0])})}function Q0(e,t){t.slice(1).forEach(([n,r,i],a)=>{let[o,s,c]=t[a];Z(e,o>.01?[[-n,r,i],[n,r,i],[o,s,c],[-o,s,c]]:[[-n,r,i],[n,r,i],[0,s,c]],[0,0,1])})}function $0(e,t,n){t.forEach((r,i)=>{let a=(i+1)%t.length;Z(e,[r,t[a],n[a],n[i]],[0,0,1])})}function ev(e,t,n,r,i,a=U0){e.color(a,12),Z0(e,Y0(X0(t,-.5)),Y0(X0(t,i))),e.color(r,12),Z0(e,Y0(X0(t,i)),Y0(n))}var tv=(e,t,n,r=0,i=0)=>{let a=n/2+i,o=t+i,s=r+i*.4;return r?[-a,e-i,a,e-i,a,o-s,a-s,o,-a+s,o,-a,o-s]:[-a,e-i,a,e-i,a,o,-a,o]};function nv(e,t,n,r,i,a,o=0,s=0,c=0,l=B0,u=V0){e.color(l,12).walls([tv(t,n,r,o)],i,a).color(u,12).flat([tv(t,n,r,o)],a),c&&e.color(H0,13).walls([tv(t,n,r,o,.1)],s,c)}function rv(e,t,n,r,i=1){e.color(6120552,12).box(0,t,.7*i,.7*i,n,r).box(0,t,4.2*i,.6*i,n+(r-n)*.55,n+(r-n)*.55+.5*i)}function iv(e,t,n,r,i,a=3){let o=[t,n-i/2,t+a/2,n-i*.3,t+a/2,n+i*.3,t,n+i/2,t-a/2,n+i*.3,t-a/2,n-i*.3];e.color(G0,12).walls([o],r,r+a*.62).color(0xe08a55,12).flat([o],r+a*.62)}var av={hull:0xb5493c,house:B0,top:B0,trim:0xb5493c,stack:0xd99a3c};function ov(e,t=av){let n=new Td,r=[[0,17,6.4],[2.7,15.4,6.1],[4.7,11.6,5.3],[5.8,5,4.3],[6,-8,3.4],[5.3,-13,3.3],[3.4,-15.4,3.3]],i=[[0,15.2,0],[1.9,13,0],[3.8,9,0],[5.2,3,0],[5.4,-8,0],[4.7,-12.4,0],[3,-14.4,0]],a=(e,t)=>r.map(([n,r,i])=>[n>0?n+t:0,r+Math.sign(r)*t,i-e]);n.color(t.hull,12),Z0(n,Y0(X0(i,-.3)),Y0(r)),n.color(W0,12),Z0(n,Y0(a(1.3,.42)),Y0(a(.25,.42))),$0(n,Y0(a(.25,.42)),Y0(a(.1,0))),n.color(0xb79b7c,12),Q0(n,a(1,-.15)),nv(n,-4.5,9,7.2,2.2,7.2,1.6,5,6.2,t.house),e?nv(n,-.5,7.8,5.8,7.2,9.6,1.3,7.9,8.9,t.house):n.color(t.house,12).box(0,3.6,5.8,8.2,7.2,9.6),nv(n,2,7,4.8,9.6,12.6,1.2,10.7,12.1,t.top),n.color(t.trim,12).walls([tv(1.7,7.5,5.4,1.3)],12.5,13).color(q0,12).flat([tv(1.7,7.5,5.4,1.3)],13);for(let e of J0)n.color(t.stack,12).box(e*2.1,-2.7,1.7,2.4,7.2,11.4),t.band&&n.color(t.band,12).box(e*2.1,-2.7,1.8,2.5,9.2,10.4),n.color(W0,12).box(e*2.1,-2.7,1.8,2.5,11.4,12.4);if(!e)return n;rv(n,2.8,13,17,.6),n.color(B0,12).box(0,3.4,2.6,.5,14,14.5),n.color(2369578,12);for(let[e,t,r]of[[0,17,0],[-2,16,.6],[2,16,-.6]])n.obox(e,t,2.4,1.1,r,3.2,6.7);for(let e of J0)for(let t of[8,3.6,-.8,-5.2,-9.6]){let r=2.9-(t<0?.5:0),i=e*(t>6?6.05:6.75);Z(n,[0,1,2,3,4,5].map(e=>[i,t+Math.cos(e*1.0472)*1.05,r+Math.sin(e*1.0472)*1.05]),[e,0,0])}n.color(K0,12).box(0,11.4,2.8,1.8,4.4,6.2).box(0,-7.2,3.2,2.2,2.4,4.4).color(6120552,12).box(0,-7.2,2.2,2.5,2.7,4.7),n.color(W0,12);for(let e of J0)n.box(+e,13.6,.6,.6,5,6.7).box(e*1.1,-10.4,.7,.7,2.3,4.3);n.box(0,-10.4,3.4,.6,3.4,3.9),n.color(0xd99a3c,12);for(let e of J0)n.box(e*4.2,-12.6,.5,.6,2.3,4.9);n.box(0,-12.6,8.9,.6,4.9,5.4),n.color(9402978,12).box(-3.2,-6.6,1.3,1.6,2.4,3).box(3.2,-6.6,1.3,1.6,2.4,3);for(let e of J0)n.color(0xe08a55,12).box(e*2.95,2.5,.25,1.3,9.7,10.9);return n}function sv(e,t,n){let r=new Td,i=e=>[...e,...[...e].reverse().map(([e,t,n])=>[e,-t,n])],a=i([[3,43,0],[7,37,0],[9.6,28,0],[10.4,16,0]]),o=i([[5.6,46,4],[9,42,4],[10.6,35,4],[11,25,4]]);r.color(W0,12),Z0(r,Y0(X0(a,-.5)),Y0(o)),r.color(t,12),Z0(r,Y0(o),Y0(X0(o,9))),r.color(0xb9b3a4,12),Q0(r,X0(o,9)),r.color(2238508,12);for(let e of J0)r.box(0,e*45.95,9,.3,4.4,8.1);let s=(e,n,i,a)=>{let o=[-n/2,-e+4,-n/2+3,-e,n/2-3,-e,n/2,-e+4,n/2,e-4,n/2-3,e,-n/2+3,e,-n/2,e-4],s=o.map((e,t)=>e*(t%2?1.003:1.012));r.color(t,12).walls([o],i,a).color(H0,13).walls([s],i+1.3,a-.9).color(V0,12).walls([s],a-.45,a).color(0xc9c4b6,12).flat([s],a)};s(39,20.4,9,13),n&&s(32,18.6,13,17);let c=n?17:13,l=n?26:33;for(let e of J0)r.color(B0,12).box(0,e*l,8,5,c,c+3.6),cp(r,e*l,8,5,c+.3,c+3.6,3.2),r.color(t,12).box(0,e*l,9,6,c+3.6,c+4.2);if(r.color(t,12).box(0,0,5.4,9,c,c+7).color(W0,12).box(0,0,5.6,9.2,c+7,c+8.2),!e)return r;for(let e of J0){rv(r,e*(l-1),c+4.2,c+9,.8),r.color(V0,12).box(0,e*l,15,2.2,c,c+1.2),r.color(0xd8b04a,12).box(0,e*46.1,10.4,.5,3.7,4.4).color(V0,12).box(0,e*45.4,11,.3,9,10.2);for(let t of J0)r.obox(t*7.4,e*43.8,.3,5.2,t*e*.7,9,10.2),r.color(H0,12).box(t*3,e*39.1,2,.4,9.2,11.8).color(V0,12)}r.color(H0,13);for(let e of J0)for(let t of[-18.5,0,18.5])Z(r,[[e*11.12,t-8,5.7],[e*11.12,t+8,5.7],[e*11.12,t+8,7.4],[e*11.12,t-8,7.4]],[e,0,0]);r.color(V0,12);for(let e of J0)r.box(e*11.05,0,.3,50,8.6,9);for(let e of J0){iv(r,e*(n?7.6:8.2),11,c+.6,7,2.4),r.color(B0,12);for(let t of[-19,-15.5,-12])r.box(e*(n?7.6:8.4),t,1.5,2.6,c,c+1.3);r.color(0xaaa595,12).box(e*4.6,9,2,4,c,c+1.7).box(e*4.6,-9,2,4,c,c+1.7)}return r.color(q0,12).box(0,0,5.8,9.4,c+4.4,c+5.6),r}function cv(e){let t=new Td,n=[[0,20,4.4],[1.9,17.2,4],[3.7,12.4,3.5],[4.8,6,3],[5,-4,2.7],[5,-18.6,2.7],[4.4,-20,2.7]];if(t.color(3363692,12),Z0(t,Y0(X0([[0,18,0],[1,15,0],[2.7,10,0],[4.2,4,0],[4.6,-4,0],[4.6,-18,0],[4.1,-19.4,0]],-.3)),Y0(n)),t.color(B0,12),Z0(t,Y0(n.map(([e,t,n])=>[e?e+.12:0,t+Math.sign(t)*.12,n-.7])),Y0(n.map(([e,t,n])=>[e?e+.12:0,t+Math.sign(t)*.12,n+.15]))),t.color(0xb9b3a4,12),Q0(t,n.map(([e,t,n])=>[e,t,n-.45])),nv(t,-18,10,9,2.2,5.5,2.4,3.4,4.9),nv(t,-16,7.5,9.2,5.5,8.3,2.2,6.4,7.7,B0,0xaebbbf),nv(t,2.6,6.6,5,8.3,11,1,9.4,10.6),t.color(3363692,12).box(0,4.5,5.6,4.8,11,11.4),!e)return t;rv(t,3.6,11.4,15,.6),t.color(B0,12);for(let e of J0)t.box(e*4.45,-6.9,.2,18,8.3,9.4);t.box(0,-15.9,9,.2,8.3,9.4),t.color(5075592,12);for(let e=.4;e>-5;e-=1.7)for(let n of J0)t.box(n*2.3,e,3,.6,8.3,9);t.color(q0,12).box(0,-10.6,8.4,8.6,11,11.3),t.color(K0,12);for(let e of J0)for(let n of[-14.6,-6.6])t.box(e*4,n,.25,.25,8.3,11);for(let e of J0)t.color(W0,12).box(e*3.4,-17,1,1.4,5.5,9).color(G0,12).box(e*4.72,1.6,.25,1,8.5,9.4).color(W0,12).box(e*4.98,-7.5,.4,21,1.9,2.4);return t.color(K0,12).box(0,14.6,1.6,1,3.2,4.5).color(V0,12).box(0,-18.9,8.4,.2,2.3,3.6),t}function lv(e){let t=new Td;for(let e of J0){let n=e*2.9,r=(e,t,r)=>[[n,r,e],[n+1.1*t,r-4.6,e],[n+1.1*t,-12.6,e],[n-1.1*t,-12.6,e],[n-1.1*t,r-4.6,e]];t.color(3363692,12),Z0(t,r(-.3,.8,11.6),r(2.5,1,13),n,0),t.color(0xb9b3a4,12),Z(t,r(2.5,1,13),[0,0,1])}t.color(B0,12).box(0,-1.4,8,22,1.7,3).color(0x9fa39c,12).flat([[-4,9.6,4,9.6,4,-12.4,-4,-12.4]],3.05);let n=(e,n,r,i,a,o,s,c)=>{let l=e=>n-o*(e-i)/(a-i),u=(t,n)=>[[-r/2-n,e-n,t],[r/2+n,e-n,t],[r/2+n,l(t)-1+n,t],[r/2-1.2+n,l(t)+n,t],[-r/2+1.2-n,l(t)+n,t],[-r/2-n,l(t)-1+n,t]];t.color(B0,12),Z0(t,u(i,0),u(a,0),0,(e+n)/2),t.color(V0,12),Z(t,u(a,0),[0,0,1]),t.color(H0,13),Z0(t,u(s,.09),u(c,.09),0,(e+n)/2)};if(n(-10.6,8,7.6,3,5.6,1.6,3.9,5.1),n(-2.5,4.6,5.4,5.6,8,1.4,6.5,7.5),!e)return t;rv(t,.4,8,11.4,.5),t.color(3363692,12);for(let e of J0)t.box(e*3.88,-1.6,.14,17,3.1,3.6);t.color(B0,12);for(let e of J0)t.box(e*3.7,-6.4,.16,8,5.6,6.6);t.box(0,-10.4,7.4,.16,5.6,6.6),t.color(5075592,12);for(let e of[-4.4,-6,-7.6])for(let n of J0)t.box(n*1.9,e,2.4,.55,5.6,6.3);for(let e of J0)t.color(W0,12).box(e*3,-11.8,.9,.9,3,5).box(e*4.05,-2.2,.35,20,1.9,2.3).color(G0,12).box(e*2.8,-1,.2,.9,6.1,7);return t.color(V0,12).box(0,9.5,7.8,.16,3,4),t}function uv(e){let t=new Td,n=3098208,r=[[0,93,0],[4,87,0],[9.5,74,0],[14.6,56,0],[16.4,36,0],[16.4,-72,0],[11,-97,0]],i=[[0,100,13],[6.6,98.4,13],[12,93.6,13],[15.4,85,13],[16.5,72,13],[16.5,-84,13],[13,-100,13]];ev(t,r,i,n,3),t.color(0xe9e4d6,12),Z0(t,Y0(i),Y0(X0(i,30))),t.color(0xbdb8aa,12),Q0(t,X0(i,30)),t.color(B0,12).box(0,68,27,24,30,33.8),cp(t,68,27,24,30.2,33.8),e?lp(t,74,22,33,33.8):t.color(B0,12).box(0,74,22,8.4,33.8,38.8).box(0,74,33,5.6,32.9,33.8),t.color(V0,12).box(-6,-72,11,13,30,34).color(n,12).box(-6,-72,7,9,34,42).color(W0,12).box(-6,-72,5.6,7.6,42,43);let a=(e,n,r,i,a)=>t.quad(...[[e-n/2,r],[e+n/2,r],[e+n/2,i],[e-n/2,i]].map(([e,t])=>{let n=.9,r=Math.cos(n),i=Math.sin(n);return[14.9+e*r+a*i,t,-(-92.4+e*i-a*r)]}),[Math.sin(.9),0,Math.cos(.9)]);if(t.color(7304820,12).obox(15.2,-92.6,13,1.6,.9,6,27),!e)return t;t.color(5462618,12);for(let e of[-5.8,-2,2,5.8])a(e,.7,6.4,26.6,1.3);t.color(9410195,12);for(let e of[11,16,21])a(0,11.6,e,e+.7,1.25);t.color(0xd8b04a,12),a(0,13,26.2,27.1,1.32);for(let e of J0){let r=(n,r,i,a,o=.1)=>Z(t,[[e*(16.5+o),n,i],[e*(16.5+o),r,i],[e*(16.5+o),r,a],[e*(16.5+o),n,a]],[e,0,0]);t.color(0xcbc5b5,12);for(let e of[16.4,19.8,23.2])r(-83,71,e,e+.35);t.color(7173234,12);for(let e=-76;e<70;e+=9.2)r(e,e+4.6,26.2,28.3);t.color(0xb5b0a2,12),r(-22,0,5,14.5,.14),t.color(n,12),r(-20.8,-1.2,5.8,13.4,.22),t.color(0xb08d4c,12),r(-83,71,13,13.6,.08),iv(t,e*15.2,62,31.2,9);for(let n=-56;n<50;n+=13)t.color(V0,12).box(e*13.2,n,3,4.4,30,32.2),t.color(0x9a9c92,12).box(e*13.2,n,2.4,3.6,32.2,32.6);for(let n=-49;n<50;n+=26)t.color(0xd5cfbf,12).prism(e*6.4,n,1.5,30,31.9,6)}return t.color(0xa8a496,12).box(0,-4,2.2,112,30,30.35).color(V0,12).box(6,-80,9,10,30,32.6).box(5,52,8,5,30,32.4),t.color(q0,12).box(0,95,1,1,30,37).color(7764600,12).box(-4,90,3,2.4,30,31.4).box(4,90,3,2.4,30,31.4).color(q0,12).box(-6,-72,7.3,9.3,37,39.6),t}function dv(e){let t=new Td,n=0xf7f3ea,r=3.3,i=[[0,137,0],[4,124,0],[11,100,0],[16.6,72,0],[18,44,0],[18,-128,0],[15.6,-144,0]],a=[[0,150,15],[6,138,14.6],[12.6,118,14],[17,94,14],[19,66,14],[19,-132,14],[16.4,-147,14]];ev(t,i,a,n,3.4,2903918),t.color(0xb99a78,12),Q0(t,a);let o=(e,t,n,r=0)=>{let i=n/2+r,a=t+r,o=e-r;return[-i+3,o,i-3,o,i,o+5,i,a-20,i*.8,a-7,i*.4,a,-i*.4,a,-i*.8,a-7,-i,a-20,-i,o+5]};t.color(V0,12).walls([o(-136,104,32)],14,18.4).color(H0,13).walls([o(-136,104,32,.12)],15.2,17);let s=e=>[-134+e*4.5+(e>2?3:0),101-e*3.4,37];for(let e=0;e<5;e++){let[i,a,c]=s(e),l=18.4+e*r;t.color(n,12).walls([o(i,a,c)],l-.3,l+1.15).color(0xcdbfa6,12).flat([o(i,a,c)],l+.05).color(H0,13).walls([o(i+2,a-1,c-2.4)],l+.1,l+r)}let c=34.9;t.color(n,12).walls([o(-112,87,36.6)],34.6,36.1).color(0xc6a880,12).flat([o(-112,87,36.6)],c);let l=(e,r,i,a,o)=>nv(t,e,r,i,a,o,6,a+1,o-.9,n,0xdcd3c0);l(30,80,31,c,39.3),l(-98,-34,31,c,39.3),e?(l(44,72,23,39.3,42.9),l(-88,-50,22,39.3,42.9)):t.color(n,12).box(0,58,23,28,39.3,42.9).box(0,-69,22,38,39.3,42.9),t.color(4890548,12).box(0,4,11,24,c,35.5);let u=(e,n,r,i,a,o,s,c)=>{let l=[[-e/2,n,o],[e/2,n,o],[e/2,r,o],[-e/2,r,o]],u=[[-e*c/2,i,s],[e*c/2,i,s],[e*c/2,a,s],[-e*c/2,a,s]];Z0(t,l,u,0,(n+r)/2),Z(t,u,[0,0,1])};if(t.color(2903918,12),u(13,-76,-57,-80,-65,42.9,53.9,.8),t.color(W0,12),u(8,-79,-67,-80,-68.5,53.9,55.5,.9),!e)return t;t.color(n,12).box(0,86,42,6,25,28.3),cp(t,86,42,6,25.1,28.3,3),t.color(2903918,12),Z0(t,Y0(a.map(([e,t])=>[e?e+.12:0,t+Math.sign(t)*.12,12.1])),Y0(a.map(([e,t])=>[e?e+.12:0,t+Math.sign(t)*.12,12.9]))),rv(t,62,42.9,52.9,1.6),t.color(B0,12);for(let[e,n]of[[-6,52],[6,52],[-6,-54],[6,-54]])t.prism(e,n,2,42.9,44.5,8,2.2).prism(e,n,2.2,44.5,46.099999999999994,8,.8);for(let e of J0){t.color(H0,13);for(let n of[6.2,9.4])Z(t,[[e*18.72+(n>7?e*.32:0),-122,n],[e*18.72+(n>7?e*.32:0),42,n],[e*18.8+(n>7?e*.32:0),42,n+1.3],[e*18.8+(n>7?e*.32:0),-122,n+1.3]],[e,0,0]);for(let r=0;r<9;r++){let i=-96+r*17.5;iv(t,e*18.2,i,15,12,3.6),t.color(n,12).box(e*17.6,i+8.7,3,.7,14,18.2)}for(let i=0;i<5;i++){let[a,o]=s(i),c=18.4+i*r;t.color(n,12);for(let n=a+9;n<o-22;n+=8.6)for(let i of J0)Z(t,[[e*17.3,n+i*.16,c],[e*18.45,n+i*.16,c],[e*18.45,n+i*.16,c+r],[e*17.3,n+i*.16,c+r]],[0,i,0])}t.color(0xe8d9b8,12);for(let n=-24;n<28;n+=4)t.box(e*11.5,n,5,1.5,c,35.6);t.color(9416888,12).box(e*17.6,-2,.3,62,36.1,37.5)}t.color(n,12);for(let e of[-11,19])t.prism(0,e,2.6,c,35.9,8);t.color(7321284,12);for(let e of[-11,19])t.disc(0,e,2.1,35.96,8);return t.color(6064772,12).box(0,-104,18,10,c,35.3).color(q0,12).box(0,-104,18.2,.4,c,35.5).color(7049116,12).box(0,58,12,16,42.9,43.4),t.color(q0,12).box(0,126,1,1,14,24).color(K0,12).box(-4,122,3,3,14,16).box(4,122,3,3,14,16).color(9085850,12).disc(0,109,4.4,14.35,12),t}function fv(e,t,n,r,i){let a=[[0,95,0],[5,88,0],[11.5,76,0],[15.6,60,0],[16,44,0],[16,-74,0],[11,-96,0]],o=[[0,100,i+3.6],[6,93.5,i+3.4],[12,81,i+3.2],[15.4,66,i],[16,48,i],[16,-84,i],[13,-100,i]];ev(e,a,o,n,3.4),e.color(r,12),Q0(e,o.slice(3)),Q0(e,o.slice(0,3)),Z(e,[[-12,81,i+3.2],[12,81,i+3.2],[15.4,66,i],[-15.4,66,i]],[0,-.3,1]);let s=i+19;if(e.color(B0,12).box(0,-80,26,12,i,s).box(0,-81,31,15,i,i+3.4),cp(e,-80,26,12,i+3.8,s-.6,3.5),t?lp(e,-78.5,20,32,s):e.color(B0,12).box(0,-78.5,20,8.4,s,s+5).box(0,-78.5,32,5.6,s-.9,s),e.color(V0,12).box(0,-93,15,9,i,i+9).color(n,12).box(0,-93,8,7.4,i+9,s+2).color(W0,12).box(0,-93,6.4,6,s+2,s+3),t){e.color(q0,12).box(0,-93,8.3,7.7,s-4,s-1);for(let t of J0)iv(e,t*14.6,-80.5,i+6.6,8),e.color(V0,12).box(t*14.3,-80.5,3,9,i+5.8,i+6.4),e.color(K0,12).box(t*4,87,3,2.6,i+3.3,i+5.4).box(t*6,-95,3,2.4,i,i+1.8);e.color(q0,12).box(0,90,1,1,i+3.3,i+15).box(0,90,4,.7,i+11,i+11.7)}}function pv(e){let t=new Td,n=11.5,r=0xc9cfc8;fv(t,e,8141363,8228742,n),t.color(r,12);for(let n of e?[-3.6,-2,2,3.6]:[-3,3])t.box(n,-2,e?.9:2,136,12.4,13.5);t.color(0xb9b29c,12).box(0,-2,2,138,14.7,15.2),t.color(r,12);for(let n of e?[-6,-3,0,3,6]:[0])t.box(0,n,27,e?1:9,13.3,14.4);if(!e)return t;for(let e=-66;e<68;e+=12)t.color(9277832,12).box(0,e,1.4,.6,n,14.7).color(9610138,12).box(0,e-6,31,.8,n,12.2);for(let e of J0){t.color(5595227,12).box(e*13.2,0,3.6,17,n,12.5).color(0xb5493c,12);for(let n of[-6,-3,0,3,6])t.box(e*13.7,n,.5,1.7,13,14.7);t.color(0xd8b04a,12).box(e*7.6,12,1.9,1.9,n,20.5).obox(e*7.6,4.5,1.1,17,0,20.5,21.7);for(let r=-58;r<64;r+=20)t.color(V0,12).prism(e*9.4,r,1.5,n,13,6),t.color(0xb5493c,12).box(e*6,r+4,.6,.6,n,15.5);t.color(0xa9b0a8,12).box(e*15.6,-14,.25,140,n,12.5)}return t.color(V0,12).box(0,40,7,5,12,16.1).box(0,-44,7,5,12,16.1),t}function mv(e){let t=new Td;fv(t,e,4147794,9064776,13);for(let n=0;n<5;n++){let r=54-n*27.5;if(t.color(8018512,12).box(0,r,20,18,13,15.2).color(0xb5978a,12).box(0,r,21,19,15.2,16.8),e){t.color(9730156,12).box(0,r,21.2,.7,15.4,17);for(let e of[-6.8,-3.4,3.4,6.8])t.box(0,r+e,21,.5,16.8,17.1)}if(n>3)continue;let i=r-13.7;if(t.color(0xd9b45a,12).box(0,i,3.4,3.4,13,26).box(0,i,4.6,5,26,31),!e)t.box(0,i+13,1.6,23,26.4,27.8);else{for(let e of J0)t.box(e*1.4,i+14,.7,23,26.4,27.6);for(let e=5;e<26;e+=5)t.box(0,i+e,2.8,.6,26.6,27.3);t.color(H0,12).box(2.5,i+1.6,1.6,2,26.6,29).color(W0,12);for(let e of J0)Z(t,[[e*.9,i+1,31],[e*.9,i+1,30.6],[e*.9,i+25,27.5],[e*.9,i+25,27.9]],[e,0,0]);t.color(0xb5493c,12).box(0,i+24,1.4,1.4,22,24.6)}}if(e)for(let e of J0){t.color(0xa58f86,12).box(e*15.6,-14,.25,140,13,14),t.color(V0,12);for(let n=40;n>-70;n-=27.5)t.box(e*12.6,n,1.6,1.6,13,15.4)}return t}function hv(e,t=av){let n=new Td,r=6.5,i=[[7,70,0],[11.4,60,0],[11.8,40,0],[11.8,-48,0],[9,-51,0]],a=[[9.4,79,7.9],[11.6,72,7.1],[12,60,r],[12,-50,r],[10,-51,r]];n.color(W0,12),Z0(n,Y0(X0(i,-.5)),Y0(a),0,14),n.color(8014402,12),Q0(n,a.map(([e,t,n])=>[e,t,n-.1])),n.color(0xb9bdb6,12);for(let t of e?[-2.4,0,2.4]:[0])n.box(t,12,e?.8:3,92,7.3,8.3);for(let t of e?[9,12,15]:[12])n.box(0,t,20,e?.9:5,8.1,9);let o=[[0,-44,6],[4.6,-47,6],[5.6,-53,5.6],[5.8,-68,4.6],[4.6,-77,4.4],[3,-79,4.4]],s=o.map(([e,t])=>[e*.88,t<-70?t+1.2:t,-.4]);n.color(t.hull,12),Z0(n,Y0(s),Y0(o),0,-62),n.color(0xb79b7c,12),Q0(n,o.map(([e,t,n])=>[e,t,n-.7])),n.color(W0,12),Z0(n,Y0(o.map(([e,t,n])=>[e?e+.35:0,t-.2,n-1])),Y0(o.map(([e,t,n])=>[e?e+.35:0,t-.2,n-.2])),0,-62),$0(n,Y0(o.map(([e,t,n])=>[e?e+.35:0,t-.2,n-.2])),Y0(o)),nv(n,-67,-51,8,4.4,9,1.4,6.6,8,t.house),nv(n,-62,-52.5,6.4,9,12,1.2,10,11.2,t.house),n.color(t.house,12).box(0,-57,3.6,4,12,18),nv(n,-59.6,-54,5.4,18,21,1.2,19,20.5,t.top),n.color(t.trim,12).box(0,-56.8,6,6.2,21,21.5);for(let e of J0)n.color(t.stack,12).box(e*2.6,-65,1.8,2.6,9,14).color(W0,12).box(e*2.6,-65,1.9,2.7,14,15);if(!e)return n;rv(n,-57.4,21.5,26,.7);for(let e of J0){n.color(5595227,12).box(e*10.4,12,1.8,11,r,7.5).color(0xa9705f,12).box(e*11.8,4,.25,108,r,7.5),n.color(0xc4beb0,12);for(let t=-36;t<64;t+=16)n.prism(e*6.6,t,1.2,r,7.8,6);n.color(W0,12).box(e*3.8,-73.4,.6,.6,3.8,5.8);for(let t=50;t>-46;t-=24)n.box(e*12.2,t,.7,2.4,2.4,5.4);n.color(G0,12).box(e*3.3,-57,.3,1.2,9.2,10.6)}n.color(9394767,12);for(let e=-44;e<64;e+=16)n.box(0,e,23.6,.5,r,6.9);return n.color(0xd8b04a,12).box(6.2,18,1.4,1.4,r,13.5).box(6.2,11.5,.9,15,13.5,14.5),n.color(V0,12).box(0,-43,9,5,r,9.9).color(K0,12).box(0,70,5,2.4,6.9,8.9).box(0,-71.6,3,2,3.8,5.8).color(q0,12).box(0,74,.7,.7,7.3,13.5),n}function gv(e,t){let n=new Td,r=ov(e,t),i=-4.3,a=.74,o=(e,t)=>[[-11.899999999999999,e,t],[3.3,e,t],[3.3,-e,t],[-11.899999999999999,-e,t]];if(n.color(W0,12),Z0(n,o(20.5,-.4),o(24.5,2.2),i),n.color(8014402,12),Z0(n,o(24.5,2.2),o(24.5,3),i),n.color(9275002,12),Z(n,o(24.5,3),[0,0,1]),e){n.color(W0,12);for(let e of J0)for(let t of[-21,-7,7,21])n.box(i+e*6.6,t,.7,1.4,3,3.9);n.color(8222315,12);for(let e=-18;e<20;e+=6)n.box(i,e,14.6,.35,3,3.12)}let s=n.knd.length;for(let e=0;e<r.pos.length;e+=3)n.pos.push(r.pos[e]*a+7.9,r.pos[e+1]*a,r.pos[e+2]*a+9.5);for(let[e,t]of[[r.nor,n.nor],[r.col,n.col],[r.knd,n.knd]])for(let n of e)t.push(n);for(let e of r.idx)n.idx.push(e+s);return n}var _v={Maersk:{hull:4889798,funnel:4889798,band:0xf6f3ea},"Hapag-Lloyd":{hull:2042424,funnel:0xd9622a,band:2046559},Evergreen:{hull:3107392,funnel:3107392,band:0xf6f3ea},"CMA CGM":{hull:2243177,funnel:0xf6f3ea,band:0xc23a3a},COSCO:{hull:2574982,funnel:0xf6f3ea,band:2775976},ONE:{hull:0xb8235f,funnel:0xb8235f,band:0xf6f3ea},OOCL:{hull:0xd9dad6,funnel:0xe9dfc4,band:0xc23a3a},MSC:{hull:2829875,funnel:0xe9dfc4,band:2829875}},vv={hull:3821411,funnel:3821411,band:0xd9cfb8},yv={moran:{hull:2964271,house:9382700,top:9382700,trim:0xf0eadc,stack:2106149,who:/ Moran$| Turecamo$/},mcallister:{hull:3816769,house:0xa82d33,top:0xa82d33,trim:0xf4efe4,stack:0xa82d33,band:0xf4efe4,who:/ McAllister$/},reinauer:{hull:2434859,house:0xd99a4c,top:0xd99a4c,trim:0xa8452f,stack:0xd99a4c,who:/ Reinauer$|^Matthew Tibbetts$/},vane:{hull:2764083,house:0xf4f2ea,top:0xf4f2ea,trim:3095116,stack:0xf4f2ea,band:4168524,who:/^(Bohemia|Cape Fear|Charleston|Elk River|Fells Point|Fort McHenry|Fort Schuyler|Philadelphia|Pocomoke|Potomac|Red Hook|Schuylkill)$/},dannmarine:{hull:2573964,house:2573964,top:0xf4f2ea,trim:2573964,stack:2573964,band:0xe0b440,who:/^(Coral|Gulf|Treasure) Coast$|^Zeus$/},dannocean:{hull:4169147,house:0xecdccd,top:0xecdccd,trim:4169147,stack:4169147,who:/^(Charles A|Comet|Helen)$/},donjon:{hull:2895667,house:3515842,top:0xf4f2ea,trim:3515842,stack:3515842,who:/ Witte$|^(Atlantic Enterprise|Brian Nicholas|Casey Ann|Douglas J\.|Mary Alice|Meagan Ann|Paul Andrew|Sarah Ann)$/},norfolk:{hull:2434859,house:0xf2ede2,top:0xf2ede2,trim:2434859,stack:0xc23a31,who:/^(Captain D|George Holland|James William|Paula Atwell|Pathfinder|Robert Burton)$/},miller:{hull:2303272,house:0xf6f3ea,top:0xf6f3ea,trim:0xf6f3ea,stack:2303272,who:/ Miller$/},buchanan:{hull:2303272,house:0xf4f2ea,top:3099804,trim:0xf4f2ea,stack:2303272,who:/^Buchanan /}},bv=[av,{hull:5073496,house:0xf1ead8,top:0xf1ead8,trim:5073496,stack:0xcdbb8c},{hull:6056050,house:0xe9e4d6,top:0xe9e4d6,trim:9062972,stack:6056050},{hull:3815996,house:0xd9c9a2,top:0xf1ead8,trim:7162935,stack:7162935}];function xv(e){for(let t in yv)if(yv[t].who.test(e.name))return[t,yv[t]];if(e.len>=45)return[`plain0`,av];let t=0;for(let n of e.name)t=(t*31+n.charCodeAt(0))%9973;return[`plain`+t%bv.length,bv[t%bv.length]]}var Sv=e=>e.split(`/`)[0],Cv=e=>Math.max(0,...e.tracks.flatMap(e=>e.flatMap((t,n)=>n%4||n<4||t-e[n-4]<15?[]:[Math.hypot(e[n+1]-e[n-3],e[n+2]-e[n-2])/(t-e[n-4])])));function wv(e){if(e.kind===`box`){let t=_v[e.carrier??``]??vv,n=`box:${_v[e.carrier??``]?e.carrier:``}`,r=e=>()=>{let r=new Td;return e(r,5+n.length,t.hull,1,t.funnel,t.band),r};return{key:n,soup:r(up),fine:r(dp),scale:e.len/240,beam:(e.w||e.len/7.4)/40,tall:Math.min(e.len/240,59/Ov.box[4]),float:.6}}let t=e=>({soup:()=>e(!1),fine:()=>e(!0)}),n=(n,r,i,a)=>({key:n,...t(r),scale:e.len/i,beam:(e.w||e.len*a/i)/a,tall:e.len/i,float:.6});if(e.kind===`cars`)return n(`cars`,uv,200,33);if(e.kind===`bulk`)return n(`bulk`,mv,200,32);if(e.kind===`tanker`)return n(`tanker`,pv,200,32);if(e.kind===`cruise`)return n(`cruise`,dv,300,38);if(e.kind===`ferry`){let n=Math.max(50.6,e.len*1.2),r=Math.min((e.w||e.len*.27)*(n/e.len),n*.36),i=(e,i,a,o)=>({key:e,...t(i),scale:n/a,beam:r/o,tall:n/a,float:.9});return e.len>=80?i(`ferry`,e=>sv(e,0xc77c45,!0),92,22):e.len>=50?i(`ferry:short`,e=>sv(e,0xdcd8cc,!1),92,22):e.len>=35&&e.w<12&&Cv(e)<12?i(`ferry:tour`,cv,40,10):i(`ferry:fast`,lv,26,8)}let[r,i]=xv(e),a=(e,t)=>({key:`${e}/${r}`,soup:()=>t(!1,i),fine:()=>t(!0,i)});if(e.len>=45&&e.len<100&&e.w>=18)return{...a(`side`,gv),scale:e.len/49*1.25,beam:e.w/24*1.25,tall:1.25,float:.6};if(e.len>=60){let t=e.len/158;return{...a(`pushed`,hv),scale:t,beam:t,tall:t,float:.6}}let o=Math.min(1.6,Math.max(.5,.17+e.len*.0475));return{...a(`tug`,ov),scale:o,beam:o,tall:o,float:.95}}var Tv={tug:[32,12],pushed:[158,24],side:[49,24],ferry:[92,22],"ferry:short":[92,22],"ferry:tour":[40,10],"ferry:fast":[26,8]};function Ev(e){let t=wv(e),n=Tv[Sv(t.key)];return n?{l:n[0]*t.scale,w:n[1]*t.beam}:{l:e.len,w:e.w||e.len/7}}function Dv(e){let{l:t,w:n}=Ev(e);return{bow:t*.5,beam:n*1.1,reach:t<100?t*4.4:260+t*1.7,foam:t<100?.9:1}}var Ov={box:[29,-.31,.055,53,62],cars:[30,.34,.12,38,47],cruise:[35,-.03,.6,41,53],tanker:[14,-.4,.065,35,44],bulk:[16,-.4,.065,36,45],pushed:[7,-.36,.08,18,26],tug:[4,.09,.32,12,17],side:[3,-.15,.15,6,12.6],ferry:[13,0,.66,18,26],"ferry:short":[9,0,.8,14,22],"ferry:tour":[5,-.1,.58,9,15],"ferry:fast":[5,.04,.27,8,11.4]},kv=e=>Ov[Sv(e)]??Ov.box;function Av(e){let{l:t,w:n}=Ev(e),r=wv(e),[i,a,o,s]=kv(r.key);return{l:t*.94,w:n*.94,hull:i*r.tall,house:a*t,deep:o*t,top:s*r.tall}}function jv(e){let{l:t,w:n}=Ev(e);return[t*1.45+10,n*3+t*.2]}function Mv(e){let{l:t,w:n}=Ev(e),r=wv(e),i=r.scale,a=r.tall,[,o,,,s]=kv(r.key),c=0xffe9c4,l=0xfff0d2,u=0xffd9a0,d=0xff4a3a,f=5832602;if(r.key===`ferry`)return[[25*i,0,s*a,c,.5],[-25*i,0,s*a,c,.5]];if(r.key===`ferry:short`)return[[32*i,0,s*a,c,.45],[-32*i,0,s*a,c,.45]];if(e.kind===`ferry`){let e=r.key===`ferry:tour`;return[[(e?3.6:.4)*i,0,s*a,c,.5],[(e?-10:-6)*i,0,(e?10.4:7.4)*a,u,.4]]}let p=Sv(r.key);if(p===`tug`)return[[2.8*i,0,s*a,c,.6],[5*i,2.8*i,12*a,d,.3],[5*i,-2.8*i,12*a,f,.3],[-9*i,0,7*a,u,.35]];if(p===`side`)return[[-7.4*i,-7.9*r.beam,s*a,c,.6],[-16.2*i,-7.9*r.beam,5.2*a,u,.35],[23*i,4.3*r.beam,4.5*a,c,.3]];if(p===`pushed`)return[[-57.4*i,0,s*a,c,.6],[-70*i,0,9*a,u,.35],[74*i,0,14*a,c,.35]];if(e.kind===`cruise`)return[[t*.42,0,25*a,l,.5],[62*i,0,s*a,l,.65],...[-.31,-.1,.01,.09,.22].map(e=>[e*t,0,(Math.abs(e)>.2?45:38)*a,u,.4])];let m=e.kind===`cars`,h=m?73*i:o*t,g=(m?37:e.kind===`box`?48:33)*a,_=(m?33:e.kind===`box`?34:20)*a;return[[t*(m?.475:.46),0,(m?37:26)*a,l,.55],[h,0,s*a,l,.8],[h,n*.5,g,d,.5],[h,-n*.5,g,f,.5],[t*.2,0,_,u,.4],[-t*.04,0,_,u,.4],[-t*.2,0,_,u,.45]]}var Nv=`#ships{z-index:6;left:max(12px, env(safe-area-inset-left));box-sizing:border-box;pointer-events:none;flex-direction:column;gap:8px;width:282px;display:flex;position:fixed;top:0}#ships>*{pointer-events:auto}#shipcard{box-sizing:border-box;border-left:4px solid var(--coral,#c8553d);color:var(--ink);padding:11px 14px 10px;font-size:13px;line-height:1.35;position:relative}#shipcard[hidden]{display:none}#shipcard h2{overflow-wrap:anywhere;margin:0;padding-right:34px;font-size:16px;font-weight:700;line-height:21px}#shipkind{color:var(--soft);margin:0 0 6px;padding-right:34px}#shipcard dl{grid-template-columns:auto 1fr;gap:2px 12px;margin:0;display:grid}#shipcard dt{color:var(--soft)}#shipcard dd{font-variant-numeric:tabular-nums;margin:0;font-weight:600}#shipcard small{color:var(--soft);margin-top:6px;font-size:11px;display:block}#shipclose{width:44px;height:44px;color:inherit;cursor:pointer;-webkit-tap-highlight-color:transparent;background:0 0;border:0;border-radius:12px;place-items:center;padding:0;display:grid;position:absolute;top:0;right:0}#shipclose:hover{background:var(--hover,#f4e8d1)}#shipclose:active{background:var(--press,#ecdcc0)}#shipclose:focus-visible,#shippick select:focus-visible{outline:2px solid var(--coral,#c8553d);outline-offset:-3px}#shipclose svg{fill:none;stroke:currentColor;stroke-width:1.8px;stroke-linecap:round;width:14px;height:14px}#shippick{color:var(--ink);align-items:center;gap:8px;padding:0 0 0 12px;font-size:13px;font-weight:600;display:flex}#shippick select{background:var(--paper);min-width:0;height:44px;color:inherit;font:inherit;border:0;border-radius:12px;flex:1;font-weight:400}#shippick:not(:focus-within),#shipsaid{clip-path:inset(50%);white-space:nowrap;border:0;width:1px;height:1px;margin:0;padding:0;position:absolute;overflow:hidden}.night #shipcard,.night #shippick{color:#f2f5ef;background:#172120f5;border-color:#59696399}.night #shipcard{border-left-color:#e8b867}.night #shipcard :is(#shipkind,dt,small){color:#c9dbd2}.night #shippick select{background:#172120}.night #shipclose:hover{background:#ffffff1f}.night #shipclose:active{background:#ffffff2b}.tv #ships{display:none}@media (width<=640px){#ships{left:max(10px, env(safe-area-inset-left));width:min(290px,100vw - 84px)}}`,Pv={box:`Container ship`,cars:`Car carrier`,tanker:`Tanker`,bulk:`Cargo ship`,cruise:`Cruise ship`,ferry:`Passenger boat`,tug:`Tug`},Fv=[`north`,`northeast`,`east`,`southeast`,`south`,`southwest`,`west`,`northwest`],Iv=.4;function Lv(e,t,n){if(e<.4)return n?`Docked`:`Stopped`;let r=Math.round(e*1.94384),i=(450-t*180/Math.PI)%360;return`Under way at ${r} knot${r===1?``:`s`}, ${Fv[Math.round(i/45)%8]}`}function Rv(e,t,n){let r=document.createElement(`style`),i=document.createElement(`div`),a=document.querySelector(`#scene`);r.textContent=Nv,document.head.append(r),i.id=`ships`,i.innerHTML=`<div id="shippick" class="sheet"><label for="shiplist">Ship</label><select id="shiplist"></select></div>
<section id="shipcard" class="sheet" aria-labelledby="shipname" hidden><h2 id="shipname"></h2><p id="shipkind"></p><dl></dl><small>Recorded Sept 22–23, 2026, not live</small><button id="shipclose" type="button" aria-label="Close ship details"><svg viewBox="0 0 14 14" aria-hidden="true"><path d="M2 2l10 10M12 2L2 12"/></svg></button></section>
<p id="shipsaid" role="status"></p>`,a.after(i);let o=e=>i.querySelector(e),s=o(`#shipcard`),c=o(`#shiplist`),l=o(`dl`),u=o(`#shipclose`),d=o(`#shipsaid`),f=-1,p=null,m,h,g=(e,t)=>{let n=document.createElement(`dt`),r=document.createElement(`dd`);return n.textContent=e,r.textContent=t,l.append(n,r),[n,r]},_=e=>{let t=document.querySelector(e)?.getBoundingClientRect();return t&&t.width?t:null};function v(){i.style.left=``;let e=i.getBoundingClientRect(),t=(_(`#side #card`)?.bottom??0)+8,n=_(`#alert`),r=_(`#osm`),a=Math.min(innerHeight-12,...[n,r].filter(t=>t&&t.left<e.right&&t.right>e.left&&t.top>innerHeight/2).map(e=>e.top-8)),o=a-e.height;o<t&&n?(i.style.left=`${n.right+8}px`,o=Math.max(t,Math.min(innerHeight-12,(r?.top??innerHeight)-8)-e.height)):p&&p[0]<e.right+60&&p[1]>o-12&&p[1]<a+50&&t+e.height<p[1]-60&&(o=t),i.style.top=`${Math.round(Math.max(o,0))}px`,J1()}addEventListener(`resize`,()=>{p=null,v()}),new ResizeObserver(v).observe(i);for(let e of[`#alert`,`#side #card`]){let t=document.querySelector(e);t&&new ResizeObserver(v).observe(t)}function y(){let t=new Map,r=new Option(`Choose a ship`,`-1`),i=n();f>=0&&!i.includes(f)&&i.unshift(f),i.length||(r.text=`No ships in view. Move the map.`);for(let n of i){let r=e[n].kind,i=r===`tug`?`Tugs`:r===`ferry`?`Passenger boats`:`Large ships`;if(!t.has(i)){let e=document.createElement(`optgroup`);e.label=i,t.set(i,e)}t.get(i).append(new Option(e[n].name,String(n)))}c.replaceChildren(r,...[`Large ships`,`Passenger boats`,`Tugs`].flatMap(e=>t.get(e)??[])),c.value=String(f)}c.addEventListener(`focus`,y),c.addEventListener(`change`,()=>t(+c.value));let b=!1,x=()=>{s.contains(document.activeElement)&&(b?c:a).focus({preventScroll:!0})};return u.addEventListener(`click`,e=>{b=!e.detail,t(-1)}),addEventListener(`keydown`,e=>{e.key===`Escape`&&f>=0&&!e.defaultPrevented&&(b=!0,t(-1))}),y(),{open(t,n){let r=e[t];f=t,p=n,o(`#shipname`).textContent=r.name,o(`#shipkind`).textContent=Pv[r.kind],l.replaceChildren(),r.carrier&&g(`Line`,r.carrier),r.guess||g(r.kind===`tug`&&r.len>=40?`Reported length`:`Length`,`${Math.round(r.len*3.28084).toLocaleString(`en-US`)} ft (${r.len} m)`),[m,h]=g(``,``),s.hidden=!1,document.activeElement===c&&c.value!==String(t)&&y()},close(){x(),f=-1,s.hidden=!0,d.textContent=``,c.value=`-1`},tell(t,n){let r=!h.textContent;m.textContent!==t&&(m.textContent=t),h.textContent!==n&&(h.textContent=n),r&&(d.textContent=[e[f].name,Pv[e[f].kind],...[...l.querySelectorAll(`dt`)].map(e=>`${e.textContent} ${e.nextElementSibling.textContent}`),`Recorded, not live`].join(`, `),v())}}}function zv(e,t){let n=new Set,r=null,i=!1,a=-1,o=-1,s=e=>e.pointerType===`mouse`?5:10,c=(n,r)=>{a=n,o=r,i||(i=!0,requestAnimationFrame(()=>{i=!1,e.style.cursor=t.hover(a,o)?`pointer`:``}))};e.addEventListener(`pointerdown`,e=>{n.add(e.pointerId),r=n.size===1&&e.button===0?{id:e.pointerId,x:e.clientX,y:e.clientY}:null}),e.addEventListener(`pointermove`,e=>{r?.id===e.pointerId&&Math.hypot(e.clientX-r.x,e.clientY-r.y)>s(e)&&(r=null),e.pointerType===`mouse`&&(e.buttons?c(-1,-1):c(e.clientX,e.clientY))}),e.addEventListener(`pointerup`,e=>{n.delete(e.pointerId);let i=r;i?.id===e.pointerId&&(r=null,Math.hypot(e.clientX-i.x,e.clientY-i.y)<=s(e)&&t.tap(e.clientX,e.clientY,e.pointerType!==`mouse`))}),e.addEventListener(`pointercancel`,e=>{n.delete(e.pointerId),r?.id===e.pointerId&&(r=null)}),e.addEventListener(`pointerleave`,()=>c(-1,-1))}var Bv=.34;function Vv(e,t){let n=new Bo(1,1).translate(0,-.5,0).rotateX(-Math.PI/2),r=e=>e.beam+2*Bv*e.reach+24,i=new Xi(new Float32Array(t.flatMap((e,t)=>[e.beam,e.reach,e.foam,t*.37])),4),a=t.map(()=>1);n.setAttribute(`wash`,i);let o=new ia(n,new Zo({uniforms:um,transparent:!0,depthWrite:!1,vertexShader:`attribute vec4 wash; varying vec2 vAt, vP; varying vec4 vWash;
void main() {
  vec4 w = modelMatrix * instanceMatrix * vec4(position, 1.0);
  vWash = wash; vAt = vec2(position.x * (wash.x + ${(2*Bv).toFixed(2)} * wash.y + 24.0), position.z * wash.y); vP = w.xz;
  gl_Position = projectionMatrix * viewMatrix * w;
}`,fragmentShader:`varying vec2 vAt, vP; varying vec4 vWash; uniform sampler2D uNoise; uniform vec4 uBox; uniform vec3 uFog, uSunColor, uSky; uniform float uNight, uTime;
${pm}
void main() {
  float beam = vWash.x, d = vAt.y, side = abs(vAt.x), k = d / vWash.y, px = max(fwidth(vAt.x), fwidth(vAt.y));
  vec3 n = texture2D(uNoise, vAt / vec2(70.0, 190.0) + vec2(vWash.w, -uTime * 0.02)).rgb, f = texture2D(uNoise, vAt / 46.0 + vWash.w - vec2(0.0, uTime * 0.05)).rgb;
  // Arms: thin and bright at the bow, wider and fainter as they open.
  float line = beam * 0.36 + d * ${Bv.toFixed(2)}, w = beam * 0.07 + d * 0.022 + px * 0.6, off = side - line;
  float arm = exp(-off * off / (w * w)) * (1.0 - smoothstep(0.0, 1.0, k)) * (0.62 + 0.7 * n.g);
  // Short waves riding inside the arms.
  float inside = 1.0 - smoothstep(line - w * 2.0, line, side);
  float wave = pow(0.5 + 0.5 * sin((d + side * 0.9) * 6.2832 / (beam * 0.95)), 3.0) * inside * smoothstep(0.35, 1.0, side / max(line, 1.0)) * (1.0 - smoothstep(0.1, 0.85, k)) * (1.0 - smoothstep(beam * 0.2, beam * 0.45, px));
  // Trail: churned water the width of the hull, breaking up behind.
  float half_ = beam * (0.36 + 0.16 * k), trail = (1.0 - smoothstep(half_ * 0.45, half_, side)) * (1.0 - smoothstep(0.25, 1.0, k)) * smoothstep(0.32, 0.72, n.g * 0.6 + f.b * 0.25 + (1.0 - k) * 0.28);
  float a = clamp(arm * 0.4 + wave * 0.2 + trail * 0.72, 0.0, 0.85) * vWash.z * (1.0 - 0.45 * uNight) * smoothstep(0.0, beam * 0.4, d + side * 0.4);
  if (a < 0.004) discard;
  vec3 foam = mix(vec3(0.60, 0.78, 0.80), vec3(0.055, 0.105, 0.19), uNight);
  gl_FragColor = vec4(foam, a);
  #include <colorspace_fragment>
}`}),t.length),s=new Hn,c=new yn,l=new W,u=new W,d=new W(0,1,0),f=new Hn().makeScale(0,0,0);return o.frustumCulled=!1,o.renderOrder=-2,e.scene.add(o),(e,n,p,m,h=1)=>{let g=t[e];o.instanceMatrix.needsUpdate=!0,h<=0?o.setMatrixAt(e,f):(h!==a[e]&&(a[e]=h,i.setZ(e,g.foam*h),i.needsUpdate=!0),o.setMatrixAt(e,s.compose(l.set(n+Math.cos(m)*g.bow,1.1,-(p+Math.sin(m)*g.bow)),c.setFromAxisAngle(d,m-Math.PI/2),u.set(r(g),1,g.reach))))}}function Hv(e,t){let n=new Zo({uniforms:um,transparent:!0,depthWrite:!1,blending:2,vertexShader:`varying vec2 vAt; varying vec2 vP; void main() { vec4 w = modelMatrix * instanceMatrix * vec4(position, 1.0); vAt = position.xz * 2.0; vP = w.xz; gl_Position = projectionMatrix * viewMatrix * w; }`,fragmentShader:`varying vec2 vAt, vP; uniform sampler2D uNoise; uniform float uGlow, uTime;
void main() {
  float d = length(vAt), n = texture2D(uNoise, vP / 90.0 + uTime * 0.01).g, a = pow(max(1.0 - d, 0.0), 1.7) * (0.55 + 0.9 * n);
  gl_FragColor = vec4(vec3(0.42, 0.30, 0.17) * a * uGlow, 1.0);
}`}),r=new ia(new Bo(1,1).rotateX(-Math.PI/2),n,t.length),i=new Hn,a=new yn,o=new W,s=new W,c=new W(0,1,0);return r.frustumCulled=!1,r.renderOrder=-2,r.onBeforeRender=()=>{r.count=um.uGlow.value>.02?t.length:0},e.scene.add(r),(e,n,l,u)=>{r.setMatrixAt(e,i.compose(o.set(n,1.05,-l),a.setFromAxisAngle(c,u-Math.PI/2),s.set(t[e][1],1,t[e][0]))),r.instanceMatrix.needsUpdate=!0}}function Uv(e,t){let n=new Bo(1,1).translate(.5,.5,0);n.setAttribute(`hull`,new Xi(new Float32Array(t.flatMap(e=>[e.w/2,e.l/2,e.hull])),3)),n.setAttribute(`house`,new Xi(new Float32Array(t.flatMap(e=>[e.house,e.deep/2,e.top])),3));let r=new ia(n,new Zo({uniforms:um,transparent:!0,depthWrite:!1,side:2,vertexShader:`attribute vec3 hull, house; uniform vec3 uSunDir; varying vec2 vAt, vRun; varying vec3 vHull, vHouse;
void main() {
  mat4 m = modelMatrix * instanceMatrix;
  vec2 run = -uSunDir.xz / max(uSunDir.y, 0.2), ax = normalize(m[0].xz + vec2(1e-9, 0.0)), ay = normalize(-m[2].xz + vec2(0.0, 1e-9));
  vRun = vec2(dot(run, ax), dot(run, ay)); vHull = hull; vHouse = house;
  vec2 far = vRun * max(hull.z, house.z), pad = vec2(hull.x * 0.8 + 4.0), lo = min(vec2(0.0), far) - hull.xy - pad, hi = max(vec2(0.0), far) + hull.xy + pad;
  vAt = mix(lo, hi, position.xy);
  gl_Position = projectionMatrix * viewMatrix * m * vec4(vAt.x, 0.0, -vAt.y, 1.0);
}`,fragmentShader:`varying vec2 vAt, vRun; varying vec3 vHull, vHouse; uniform float uNight;
// How far the light on its way to p passes through a box h high, in metres along the ground: over a metre or two that is a soft edge.
float through(vec2 p, vec2 half_, float h) {
  vec2 d = vRun * h; d = mix(d, vec2(0.01), lessThan(abs(d), vec2(0.01)));
  vec2 a = (p - half_) / d, b = (p + half_) / d, lo = min(a, b), hi = max(a, b);
  return (min(min(hi.x, hi.y), 1.0) - max(max(lo.x, lo.y), 0.0)) * length(d);
}
void main() {
  float soft = max(2.5, 1.5 * max(fwidth(vAt.x), fwidth(vAt.y)));
  float fall = max(smoothstep(0.0, soft, through(vAt, vHull.xy, vHull.z)), smoothstep(0.0, soft, through(vAt - vec2(0.0, vHouse.x), vec2(vHull.x * 0.85, vHouse.y), vHouse.z)));
  vec2 q = abs(vAt) - vHull.xy * vec2(0.9, 0.96);
  float round_ = exp(-max(length(max(q, 0.0)) - 1.0, 0.0) / (vHull.x * 0.22 + 1.0));
  float a = 1.0 - (1.0 - 0.42 * fall * (1.0 - 0.6 * uNight)) * (1.0 - 0.34 * round_);
  if (a < 0.004) discard;
  gl_FragColor = vec4(mix(vec3(0.012, 0.055, 0.085), vec3(0.003, 0.008, 0.022), uNight), a);
  #include <colorspace_fragment>
}`}),t.length),i=new Hn,a=new yn,o=new W,s=new W,c=new W(0,1,0),l=new Hn().makeScale(0,0,0);r.frustumCulled=!1,r.renderOrder=-3;let u=!1;return e.onRender(()=>{u||(u=!0,setTimeout(()=>void e.renderer.compileAsync(r,e.camera,e.scene).catch(()=>{}).then(()=>{e.scene.add(r),e.requestRender()}),600))}),(e,t,n,u,d)=>{r.setMatrixAt(e,d>0?i.compose(o.set(t,1.3,-n),a.setFromAxisAngle(c,u-Math.PI/2),s.set(d,d,d)):l),r.instanceMatrix.needsUpdate=!0}}var Wv={box:.55,cars:.55,cruise:.55,tanker:.7,bulk:.7,ferry:2.4,tug:2.4};function Gv(e,t,n){let{ships:r}=t,i=N0(t.day),a=matchMedia(`(prefers-reduced-motion: reduce)`).matches,o=ym(!1);o.side=2;let s=r.map(wv),c=new Map,l=[];r.forEach((e,t)=>{let n=s[t].key;l[t]=s.slice(0,t).filter(e=>e.key===n).length});let u=t=>(t.castShadow=!1,t.receiveShadow=!0,t.frustumCulled=!1,e.scene.add(t),t);for(let e of s)c.has(e.key)||c.set(e.key,u(new ia(e.soup().build(),o,s.filter(t=>t.key===e.key).length)));let d=[...new Map(s.filter(e=>e.fine).map(e=>[e.key,e])).values()],f=()=>{if(e.busy()){setTimeout(f,200);return}let t=d.shift();if(!t)return;let n=c.get(t.key),r=n.geometry;n.geometry=t.fine().build(),r.dispose(),e.requestRender(),setTimeout(f,60)},p=!1;e.onRender(()=>{p||(p=!0,setTimeout(f,900))});let m=Vv(e,r.map(Dv)),h=Uv(e,r.map(Av)),g=Hv(e,r.map(jv)),_=a0(e,r.map(Mv)),v=1e6,y=r.map(()=>({x:0,y:0,a:0,c:0,v:0,show:0})),b=r.map(e=>{if(e.len<100)return null;let t={x:1e6,y:1e6,a:0,len:e.len,w:(e.w||e.len/7)*.9,back:0};return Z1.push(t),t}),x=document.querySelector(`#labels`),S=r.map(e=>{let t=document.createElement(`span`);return t.className=`label plane ship`,t.textContent=e.name,t.hidden=!0,x.append(t),t}),C=r.map(()=>0),w=new Hn,T=new yn,E=new W,D=new W,O=new W(0,1,0),k=new W,A=new Hn().makeScale(0,0,0),j=r.map(()=>[1e9,1e9]);function M(){let t=i(n()),a=!1;r.forEach((n,r)=>{let i=y[r].show,o=z0(n,t,y[r]),u=s[r],d=c.get(u.key),f=300+n.len*2,p=j[r];if((o.show!==i||Math.hypot(o.x-p[0],o.y-p[1])>.05&&(e.sees(o.x,o.y,f)||e.sees(p[0],p[1],f)))&&(a=!0,p[0]=o.x,p[1]=o.y),!o.show){d.setMatrixAt(l[r],A),m(r,0,0,0,0),h(r,0,0,0,0),g(r,v,v,0),_.move(r,v,v,0),b[r]&&(b[r].x=v);return}let x=u.scale*o.show;T.setFromAxisAngle(O,o.a-Math.PI/2),d.setMatrixAt(l[r],w.compose(E.set(o.x,u.float,-o.y),T,D.set(u.beam*o.show,u.tall*o.show,x)));let S=Math.min(1,Math.max(0,(o.v-1)/5))*o.show;m(r,o.x,o.y,o.a,S),h(r,o.x,o.y,o.a,o.show),g(r,o.x,o.y,o.a),_.move(r,o.x,o.y,o.a),b[r]&&Object.assign(b[r],{x:o.x,y:o.y,a:o.a,back:S*60})});for(let e of c.values())e.instanceMatrix.needsUpdate=!0;return _.moved(),_.dim()||a}M();let N=-1,P=-1,ee=-1,F=new Map,te=(e,t,n)=>{let r=S[e],i=C[e]*2,a=U1(t,i),o=[[a,n,!1],[a,n+52,!0],[U1(t+C[e]+26,i),n+24,!1],[U1(t-C[e]-26,i),n+24,!1]],s=([t,n])=>[t-C[e],n-22,t+C[e],n+2],c=o.find(e=>{let t=s(e);return t[1]>4&&t[3]<innerHeight-4&&!W1(t,z1)})??o[0],l=s(c);r.classList.toggle(`under`,c[2]),V1(r,!1),q1(r,c[0],c[1]),R1.push(l),F.set(e,l)};e.onRender(()=>{_.dim()&&e.requestRender();let t=e.camera.zoom,n=innerWidth,i=innerHeight,a=a=>{let o=r[a],s=y[a],c=S[a],l=a===P||a===ee,u=s.show>.5&&(l||t>Wv[o.kind]);if(c.classList.toggle(`parked`,s.v<Iv),u){if(k.set(s.x,55,-s.y).project(e.camera),!C[a]){let e=c.hidden;c.hidden=!1,C[a]=c.offsetWidth/2+4,c.hidden=e}let t=(k.x+1)*n/2,r=(1-k.y)*i/2,o=[t-C[a],r-22,t+C[a],r+2];if(l){if(t>0&&t<n&&r>0&&r<i){te(a,t,r);return}V1(c,!0);return}if(c.classList.remove(`under`),u=t>66&&t<n-66&&r>30&&r<i-60&&!W1(o,z1)&&!W1([o[0]-10,o[1]-3,o[2]+10,o[3]+3],R1),u){V1(c,!1),q1(c,t,r),R1.push(o),F.set(a,o);return}}V1(c,!0)};F.clear();let o=[...new Set([P,ee,N])].filter(e=>e>=0);o.forEach(a),r.forEach((e,t)=>{!o.includes(t)&&y[t].v>=.4&&a(t)}),r.forEach((e,t)=>{!o.includes(t)&&y[t].v<.4&&a(t)})});let ne=r.map(Ev),re=r.map((e,t)=>Math.min(34,ne[t].l*.13,e.kind===`box`?Av(e).hull:34)),ie=(t,n,r)=>(k.set(t,r,-n).project(e.camera),[(k.x+1)*innerWidth/2,(1-k.y)*innerHeight/2]),ae=(t,n,i)=>{for(let[e,r]of F)if(t>=r[0]&&t<=r[2]&&n>=r[1]&&n<=r[3])return e;let a=innerHeight*e.camera.zoom/(e.camera.top-e.camera.bottom),o=-1,s=i;if(r.forEach((e,r)=>{let i=y[r],{l:c,w:l}=ne[r],u=Math.cos(i.a)*c/2,d=Math.sin(i.a)*c/2;if(!(i.show<=.5))for(let e of[4,re[r]]){let[c,f]=ie(i.x-u,i.y-d,e),[p,m]=ie(i.x+u,i.y+d,e),h=p-c,g=m-f,_=Math.min(1,Math.max(0,((t-c)*h+(n-f)*g)/(h*h+g*g||1))),v=Math.max(0,Math.hypot(t-c-h*_,n-f-g*_)-l/2*a);(v<s||v===0&&s===0)&&(s=v,o=r)}}),o>=0)return o;for(let[e,r]of F)if(t>=r[0]&&t<=r[2]&&Math.abs(n-(r[1]+r[3])/2)<=i)return e;return-1},oe=e=>e.kind===`tug`||e.kind===`ferry`,se=e=>{let t=y[e],n=Math.max(90,ne[e].w/2+60);for(let e=0;e<6.28;e+=.26)if(!Y1(t.x+n*Math.cos(e),t.y+n*Math.sin(e)))return!0;return!1},ce=e=>{if(y[e].show<=.5)return null;let t=ie(y[e].x,y[e].y,0);return t[0]>0&&t[0]<innerWidth&&t[1]>0&&t[1]<innerHeight?t:null},le=Rv(r,de,()=>r.flatMap((e,t)=>ce(t)?[t]:[])),ue=()=>{if(P<0)return;let e=y[P];le.tell(P0(t.day,i(n())),e.show?Lv(e.v,e.c,!oe(r[P])&&se(P)):`Not on the map at this time`)};function de(t){t!==P&&(S[P]?.classList.remove(`chosen`),P=t,t<0?le.close():(S[t].classList.add(`chosen`),C[t]=0,le.open(t,ce(t)),ue()),e.requestRender())}setInterval(ue,1e3),zv(e.renderer.domElement,{tap:(e,t,n)=>de(ae(e,t,n?22:8)),hover:(t,n)=>{let r=t<0?-1:ae(t,n,8);return r!==ee&&(ee=r,e.requestRender()),r>=0}});let fe=r.flatMap((e,t)=>(e.arrive??[]).map(([e,n,r])=>({i:t,t:e,x:n,y:r}))),pe=()=>{if(!fe.length)return null;let e=i(n()),a=t=>(t.t-e+86400)%86400,o=fe.reduce((e,t)=>a(t)<a(e)?t:e),s=Math.ceil(a(o)/60),c=y[o.i];N!==o.i&&(S[N]?.classList.remove(`focus`),N=o.i,S[N].classList.add(`focus`));let l=c.show>0&&c.v>.4;return{text:l&&s<90?`${r[o.i].name} docks in ${s} min`:`${r[o.i].name}, docks ${P0(t.day,o.t)}`,x:l?c.x:o.x,y:l?c.y:o.y}},me=-1e9;return e.addMover(e=>e-me<(a?6e4:66)?!1:(me=e,M())),pe}var Kv=1.5,qv=1,Jv=2,Yv=4,Xv=-1;function Zv(e,t){let a=matchMedia(`(prefers-reduced-motion: reduce)`).matches,l=innerWidth<700,u=i0(e),d=[],f=(e,t,n,r,i,a,o={})=>{u.put(e,t,n,r,i,a,o),o.kind>0&&d.push(new W(e,n,-t))},m=(e,t,r,i)=>f(e,t,r,n,i,y,{kind:Yv}),h=.04,y=.3,x=.56,C=v(t),w=new Set(p(C.filter(e=>e.kind!==`minor`),120));for(let e of C){if(e.kind===`minor`){l||f(e.x,e.y,7,0xffb469,.32,h,{zoom:2.7});continue}let t=e.kind===`major`;f(e.x,e.y,t?10:8,t?0xf0913e:0xd99a58,t?.42:.34,h,{zoom:w.has(e)?0:1.5})}for(let e of S(t))f(e.x,e.y,9,0xc4d4ff,.36,h,{zoom:2});for(let e of b(t))f(e.x,e.y,34,0xffe6bc,1.15,y);let T=t.buildings.find(e=>e.k===`tower`)?.p[0]??[];for(let e of t.buildings){let t=e.h*Kv+.6,n=(t,n,r,i,a=0)=>{for(let o of s(c(e.p[0]),t))f(o.x,o.y,n,r,i,y,{zoom:a})};if(e.k===`terminal`)n(60,t,0xffb765,.34),n(20,t,0xffb765,.28,3);else if(e.k===`station`)n(9,t,0xffa06a,.34);else if(e.k===`parking`)n(26,t,0xd6e2ff,.26,1.2);else if(e.k===`tower`){let n=ep(e.p[0]);m(n.x,n.y,t+25,.9),f(n.x,n.y,t-15,1446666,32,y,{kind:Xv})}t>48&&!(Math.hypot(e.p[0][0]-T[0],e.p[0][1]-T[1])<30)&&m(e.p[0][0],e.p[0][1],t+2,.8)}for(let e of t.guideway)for(let t of s(e,24))for(let e of[-3.4,3.4])f(t.x+t.uy*e,t.y-t.ux*e,35,0xff9a72,.22,y,{zoom:e<0?1.4:0});for(let e of ae(t)){m(e.x+e.uy*10,e.y-e.ux*10,126,.75);for(let t of[-30,10,50])f(e.x+e.uy*t,e.y-e.ux*t,84,0xffc27a,.5,y)}for(let e of ne(t))for(let t of s([e.x,e.y,e.x+e.ux*e.len,e.y+e.uy*e.len],70))f(t.x-e.uy*8,t.y+e.ux*8,26,0xffe2b8,1,h);for(let e of te(t))f(e.x,e.y,42,0xfff0d6,.7,h);let E=g(t);E.edge.forEach((e,t)=>f(e.x,e.y,2,t%3?4880639:6065407,t%3?.36:.5,x,{zoom:t%3?2.2:0})),E.center.forEach((e,t)=>f(e.x,e.y,1.6,r,.22,x,{zoom:t%2?4:2})),_(t).forEach((e,t)=>f(e.x,e.y,3,i,.62,x,{kind:Jv,phase:t%2/2}));let D={edge:1.45,center:.4,touchdown:.3,threshold:.95,end:.55,approach:.55,side:.42,reil:1.5,papi:.95,flash:1.5};for(let e of t.runways.flatMap(o)){let t=e.kind===`center`||e.kind===`touchdown`?{zoom:1.7}:e.kind===`flash`?{kind:qv,phase:(e.seq??0)*.5}:e.kind===`reil`?{kind:qv,phase:.6}:{};f(e.x,e.y,e.h,e.color,D[e.kind],x,t)}let O=u.build(),k=new W,A=0;return a||e.addMover(t=>e.air().glow<y||t-A<62?!1:(A=t,d.some(t=>(k.copy(t).project(e.camera),Math.abs(k.x)<1&&Math.abs(k.y)<1)))),()=>{O.dim()}}var Qv=(e,t)=>{let n=t?e.length-4:0;return Math.atan2(e[n+3]-e[n+1],e[n+2]-e[n])},$v=(e,t)=>Math.abs(((t-e)%6.28319+9.42478)%6.28319-3.14159);function ey(e,t,n,r,i){let a=[0];for(let t=2;t<e.length;t+=2)a.push(a[a.length-1]+Math.hypot(e[t]-e[t-2],e[t+1]-e[t-1]));return{p:e,cum:a,len:a[a.length-1],h:t,speed:n,off:r,next:[],kind:i}}var ty=e=>{let t=[];for(let n=e.length-2;n>=0;n-=2)t.push(e[n],e[n+1]);return t};function ny(e){let t=[],n=(e,t)=>Array.from({length:e},(n,r)=>(r-(e-1)/2)*t),r=(e,r,i)=>{if(e.p.length<4)return;let a=1.2+e.b*.25,o=e.w===7;if(r)t.push(ey(e.p,a,i&&!o?24:o?15:12,o?[0]:n(e.w>11?3:2,e.w>11?4.2:3.6),i?o?`ramp`:`major`:`mid`));else for(let n of[e.p,ty(e.p)])t.push(ey(n,a,11,e.w>=11?[2,5]:[2.2],`mid`))};e.roads.major.forEach(e=>r(e,!0,!0));let i=new Set(e.oneway?.mid);e.roads.mid.forEach((e,t)=>r(e,i.has(t),!1));let a=(e,t)=>`${Math.round(e/2)},${Math.round(t/2)}`,o=new Map,s=new Map,c=(e,t)=>`${Math.floor(e/60)},${Math.floor(t/60)}`;return t.forEach((e,t)=>{let n=a(e.p[0],e.p[1]);o.set(n,[...o.get(n)??[],t]);for(let n=2;n<e.p.length;n+=2){let r=new Set,i=Math.ceil((e.cum[n/2]-e.cum[n/2-1])/40)+1;for(let t=0;t<=i;t++)r.add(c(e.p[n-2]+(e.p[n]-e.p[n-2])*t/i,e.p[n-1]+(e.p[n+1]-e.p[n-1])*t/i));for(let e of r)s.set(e,[...s.get(e)??[],[t,n]])}}),t.forEach((e,n)=>{let r=e.p.length,i=e.p[r-2],a=e.p[r-1],l=Qv(e.p,!0);for(let r=-1;r<2;r++)for(let s=-1;s<2;s++)for(let c of o.get(`${Math.round(i/2)+r},${Math.round(a/2)+s}`)??[])c!==n&&$v(l,Qv(t[c].p,!1))<1.9&&Math.hypot(t[c].p[0]-i,t[c].p[1]-a)<1.5&&e.next.push({to:c,s:0});if(e.next.length)return;let u=7,d=null;for(let[e,r]of s.get(c(i,a))??[]){if(e===n)continue;let o=t[e],s=o.p[r]-o.p[r-2],c=o.p[r+1]-o.p[r-1],f=s*s+c*c||1,p=Math.max(0,Math.min(1,((i-o.p[r-2])*s+(a-o.p[r-1])*c)/f)),m=Math.hypot(i-o.p[r-2]-s*p,a-o.p[r-1]-c*p),h=o.cum[r/2-1]+p*Math.sqrt(f);m<u&&$v(l,Math.atan2(c,s))<.9&&h<o.len-4&&(u=m,d={to:e,s:h})}d&&e.next.push(d)}),t}var ry=[1.5,1.5,1.4,1.5,1.35];function iy(e,t){setTimeout(()=>ay(e,t),60)}function ay(e,t){let n=innerWidth<700,r=matchMedia(`(prefers-reduced-motion: reduce)`).matches,i=Hf(1234),a=t.meta.box,o=ny(t),s=o.length;for(let e of Ym(t,ip(t))){let t=o.length;for(let t of[e,ty(e)])o.push(ey(t,1.2,6,[1.5],`apron`));o[t].next.push({to:t+1,s:0}),o[t+1].next.push({to:t,s:0})}let c=o.map(e=>{let t=Math.hypot(e.p[0]+900,e.p[1]);return e.len*{major:1,ramp:.5,mid:.6,apron:0}[e.kind]*(t<1800?1.4:.8)}),l=[];c.reduce((e,t,n)=>l[n]=e+t,0);let u=l[s-1],d=()=>{let e=i()*u,t=0,n=s-1;for(;t<n;){let r=t+n>>1;l[r]<e?t=r+1:n=r}return t},f=[e=>Mf(e,0xffffff),e=>Nf(e,0xffffff),e=>Pf(e,0xffffff,0xf4f0e6),e=>If(e,0xffffff),e=>{e.color(0xffffff).box(0,3,1.8,3.4,.5,1.2).color(5595754).box(0,2.4,1.5,1.2,1.2,1.95).color(0xffffff).flat([[-.8,1.75,.8,1.75,.8,3.05,-.8,3.05]],1.96);for(let t=0;t<4;t++)e.color(7830912).box(0,-1.2-t*4,1.8,3.2,.5,.9),e.color([7312304,0xb9bec0,0xc9b38a][t%3]).box(0,-1.2-t*4,1.6,2.9,.9,2.1)}],p=n?420:1300,m=[],h=[0,0,0,0,0],g=[[],[],[],[],[]],_=(e,t,n,r)=>{let a=o[e],s=Math.floor(i()*a.off.length);g[n].push(r),m.push({lane:e,s:t,seg:1,li:s,off:a.off[s],v:a.speed,pace:.9+i()*.2-(n===2?.1:0),a:NaN,fade:1,kind:n,i:h[n]++,x:0,y:0,out:!1})};for(let e=0;e<p;e++){let e=d(),t=i(),n=Math.hypot(o[e].p[0]+1e3,o[e].p[1])<650&&o[e].kind===`mid`,r=n?t<.86?0:t<.93?1:3:t<.72?0:t<.84?1:t<.97?2:3;_(e,i()*o[e].len,r,r===0&&n&&i()<.4?0xf2b824:r===3?Q(i,[0xf4f0e6,4155020,0xdfe0dd,0xc8553d]):r===2?Q(i,[0xf6f3ea,0xf6f3ea,0xe6e2d8,0xc8553d,4157327,0xd9a441,6130278]):Q(i,Bf))}for(let e=s;e<o.length;e+=2)for(let t=0;t*260<o[e].len;t++)_(e+t%2,i()*o[e].len,4,Q(i,[0xf2c230,0xf6f3ea,4155020]));let v=new $o({vertexColors:!0}),y=new K;v.onBeforeCompile=e=>{e.uniforms.uNight=um.uNight,e.fragmentShader=e.fragmentShader.replace(`#include <common>`,`#include <common>
uniform float uNight;`).replace(`#include <emissivemap_fragment>`,`totalEmissiveRadiance += diffuseColor.rgb * uNight * 0.22;`)};let b=f.map((t,n)=>{let r=new Td;t(r);let i=new ia(r.build(),v,h[n]);return i.frustumCulled=!1,i.receiveShadow=!0,i.instanceMatrix.setUsage(Mt),g[n].forEach((e,t)=>i.setColorAt(t,y.setHex(e))),e.scene.add(i),i}),x=b.map(e=>e.instanceMatrix.array),S=oy(e,m.length);function C(e,t,n){let r=o[e.lane],i=r.p;for(;e.seg<r.cum.length-1&&r.cum[e.seg]<e.s;)e.seg++;let s=e.seg*2,c=r.cum[e.seg]-r.cum[e.seg-1]||1,l=(e.s-r.cum[e.seg-1])/c,u=(i[s]-i[s-2])/c,d=(i[s+1]-i[s-1])/c,f=Math.atan2(d,u);Number.isNaN(e.a)&&(e.a=f);let p=((f-e.a)%6.28319+9.42478)%6.28319-3.14159;e.a+=p*Math.min(1,n*5);let m=r.off[Math.min(e.li,r.off.length-1)];e.off+=(m-e.off)*Math.min(1,n*.9);let h=Math.cos(e.a),g=Math.sin(e.a);e.x=i[s-2]+u*c*l+g*e.off,e.y=i[s-1]+d*c*l-h*e.off;let _=Math.min(e.x-a[0],a[2]-e.x,e.y-a[1],a[3]-e.y),v=ry[e.kind]*Math.max(.001,e.fade*Math.min(1,Math.max(0,_/60))),y=x[e.kind],b=e.i*16;y[b]=g*v,y[b+1]=0,y[b+2]=h*v,y[b+4]=0,y[b+5]=v,y[b+6]=0,y[b+8]=-h*v,y[b+9]=0,y[b+10]=g*v,y[b+12]=e.x,y[b+13]=r.h,y[b+14]=-e.y,y[b+15]=1;let C=[2.4,2.8,7.4,6.1,4.8][e.kind]*v,w=S.pos,T=t*6,E=r.h+1.1*v;w[T]=e.x+h*C,w[T+1]=E,w[T+2]=-(e.y+g*C),w[T+3]=e.x-h*C,w[T+4]=E,w[T+5]=-(e.y-g*C),S.k[t*2]=S.k[t*2+1]=e.fade*+(v>.4),S.dir[T]=S.dir[T+3]=h,S.dir[T+2]=S.dir[T+5]=-g}function w(e){for(let t=0;t<m.length;t++){let n=m[t],r=o[n.lane];n.v+=(r.speed*n.pace-n.v)*Math.min(1,e*.7),n.s+=n.v*e,n.out?(n.fade-=e*2,n.fade<=0&&(n.lane=d(),n.s=0,n.seg=1,n.a=NaN,n.out=!1,n.fade=0,n.li=Math.floor(i()*o[n.lane].off.length),n.off=o[n.lane].off[n.li])):n.fade<1&&(n.fade=Math.min(1,n.fade+e*1.5));let a=o[n.lane];if(n.s>=a.len){if(a.next.length){let e=a.next.length===1?a.next[0]:a.next[Math.floor(i()*a.next.length)];n.s=Math.min(e.s+n.s-a.len,o[e.to].len-.01),n.lane=e.to,a=o[e.to],n.seg=1;let t=0;a.off.forEach((e,r)=>{Math.abs(e-n.off)<Math.abs(a.off[t]-n.off)&&(t=r)}),n.li=t}else n.s=a.len-.01,n.out=!0}}}let T=m.slice();function E(){for(let e=1;e<T.length;e++){let t=T[e],n=t.lane*1e5+t.s,r=e-1;for(;r>=0&&T[r].lane*1e5+T[r].s>n;)T[r+1]=T[r],r--;T[r+1]=t}for(let e=0;e<T.length-1;e++){let t=T[e];for(let n=e+1;n<Math.min(T.length,e+4);n++){let e=T[n];if(e.lane!==t.lane)break;let r=e.s-t.s;if(r>40)break;if(e.li===t.li){r<14+t.v*.7&&t.v>e.v*.97&&(t.v=Math.max(0,e.v*(r<12?.9:.98)));break}}}}let D=()=>{b.forEach(e=>{e.instanceMatrix.needsUpdate=!0}),S.flush()};if(m.forEach((e,t)=>C(e,t,1)),D(),T.sort((e,t)=>e.lane*1e5+e.s-t.lane*1e5-t.s),e.requestRender(),r){e.addMover(()=>S.fit());return}let O=0,k=0,A=0;e.addMover(t=>{let n=e.camera.zoom<1.6?62:30;if(t-O<n)return!1;let r=performance.now(),i=Math.min(.1,(t-O)/1e3);O=t,E(),w(i),m.forEach((e,t)=>C(e,t,i)),D(),k+=performance.now()-r,A++;let a=e.camera.matrixWorldInverse.elements,o=e.camera,s=o.zoom,c=(o.right-o.left)/2/s+20,l=(o.top-o.bottom)/2/s+20;return m.some(e=>{let t=a[0]*e.x-a[8]*e.y+a[12],n=a[1]*e.x-a[9]*e.y+a[13];return Math.abs(t)<c&&Math.abs(n)<l})})}function oy(e,t){let n=new vi,r=new Float32Array(t*6),i=new Float32Array(t*6),a=new Float32Array(t*2),o=new Float32Array(t*2);for(let e=0;e<t;e++)o[2*e+1]=1;let s=new ri(r,3),c=new ri(i,3),l=new ri(a,1);for(let e of[s,c,l])e.setUsage(Mt);n.setAttribute(`position`,s),n.setAttribute(`dir`,c),n.setAttribute(`k`,l),n.setAttribute(`red`,new ri(o,1));let u={value:new U},d=new ga(n,new Zo({transparent:!0,depthWrite:!1,blending:2,uniforms:{uGlow:um.uGlow,size:u},vertexShader:`attribute float k, red; attribute vec3 dir; uniform float uGlow; uniform vec2 size; varying vec3 vC;
void main() {
  vec4 mv = modelViewMatrix * vec4(position, 1.0);
  // Brighter when the lamp points at you.
  float face = dot(normalize((viewMatrix * vec4(dir, 0.0)).xyz), vec3(0.0, 0.0, 1.0)) * (red > 0.5 ? -1.0 : 1.0);
  float f = 0.55 + 0.45 * face;
  vC = (red > 0.5 ? vec3(1.0, 0.1, 0.05) * 0.9 : vec3(1.0, 0.9, 0.68)) * k * uGlow * f;
  gl_Position = projectionMatrix * mv;
  gl_PointSize = red > 0.5 ? size.y : size.x;
}`,fragmentShader:`varying vec3 vC;
void main() { float d = length(gl_PointCoord - 0.5) * 2.0; float a = smoothstep(1.0, 0.0, d); gl_FragColor = vec4(vC * (a * a * 0.8 + smoothstep(0.45, 0.2, d) * 0.6), 1.0); }`}));d.frustumCulled=!1,e.scene.add(d);let f=()=>{let t=innerHeight*e.camera.zoom/(e.camera.top-e.camera.bottom),n=e.renderer.getPixelRatio();u.value.set(Math.min(26,Math.max(3.4,t*8))*n,Math.min(16,Math.max(2.8,t*5))*n);let r=d.visible;return d.visible=um.uGlow.value>.02,d.visible&&!r&&(s.needsUpdate=c.needsUpdate=l.needsUpdate=!0),r!==d.visible};return f(),{pos:r,dir:i,k:a,fit:f,flush(){f(),d.visible&&(s.needsUpdate=c.needsUpdate=l.needsUpdate=!0)}}}var sy=`./`;async function cy(e,t=8e3,n){let r=new AbortController,i=setTimeout(()=>r.abort(),t);try{let t=await fetch(e,{...n,signal:r.signal,cache:`no-store`});if(!t.ok)throw Error(`${t.status}`);return await t.json()}finally{clearTimeout(i)}}var ly=[`N`,`NNE`,`NE`,`ENE`,`E`,`ESE`,`SE`,`SSE`,`S`,`SSW`,`SW`,`WSW`,`W`,`WNW`,`NW`,`NNW`],uy=e=>e==null?null:ly[Math.round(e/22.5)%16],dy=`https://api.tidesandcurrents.noaa.gov/api/prod/datagetter`,fy=e=>`${dy}?${new URLSearchParams({units:`english`,time_zone:`lst_ldt`,format:`json`,application:`port_miniature`,...e})}`,py=e=>`${e.getUTCFullYear()}${String(e.getUTCMonth()+1).padStart(2,`0`)}${String(e.getUTCDate()).padStart(2,`0`)}`;async function my(){let e=[],[t,n,r,i]=await Promise.allSettled([cy(`https://api.weather.gov/stations/KEWR/observations/latest`,8e3,{headers:{accept:`application/geo+json`}}),cy(fy({station:`8518750`,product:`water_level`,datum:`MLLW`,range:`2`})),cy(fy({station:`8530973`,product:`wind`,range:`2`})),cy(fy({station:`8518750`,product:`predictions`,datum:`MLLW`,interval:`hilo`,time_zone:`gmt`,begin_date:py(new Date),range:`48`}))]),a={kind:`live`,at:new Date().toISOString(),text:null,tempF:null,windDir:null,windKt:null,gustKt:null,visMi:null,tideFt:null,tideTrend:null,nextTide:null,sources:e};if(t.status===`fulfilled`){let n=t.value.properties,r=e=>e==null?null:Math.round(e/1.852);Object.assign(a,{at:n.timestamp,text:n.textDescription||null,tempF:n.temperature.value==null?null:Math.round(n.temperature.value*9/5+32),windDir:uy(n.windDirection.value),windKt:r(n.windSpeed.value),gustKt:r(n.windGust.value),visMi:n.visibility.value==null?null:Math.round(n.visibility.value/1609.34)}),e.push(`NWS Newark (KEWR)`)}let o=r.status===`fulfilled`?r.value.data?.at(-1):void 0;o&&a.windKt==null&&(a.windKt=Math.round(+(o.s??0)),a.windDir=o.d?uy(+o.d):null,a.gustKt=o.g?Math.round(+o.g):null,e.push(`NOAA Robbins Reef`));let s=n.status===`fulfilled`?n.value.data?.filter(e=>e.v):void 0;if(s?.length){let t=+s.at(-1).v,n=+s[Math.max(0,s.length-6)].v;a.tideFt=Math.round(t*10)/10,a.tideTrend=t>=n?`rising`:`falling`,e.push(`NOAA The Battery`)}let c=e=>`${e.replace(` `,`T`)}:00Z`,l=i.status===`fulfilled`?i.value.predictions?.find(e=>new Date(c(e.t))>new Date):void 0;return l&&(a.nextTide={type:l.type===`H`?`High`:`Low`,t:c(l.t),ft:Math.round(l.v*10)/10}),e.length?a:hy()}async function hy(){return{...await cy(`${sy}data/weather-snapshot.json`,6e3),kind:`snapshot`}}function gy(e,t){let n=Hf(77),r=matchMedia(`(prefers-reduced-motion: reduce)`).matches,i=innerWidth<700?14:26,a=(e,n)=>!t.water.some(t=>Xf(e,n,t)),o=[];for(let e=0;o.length<i&&e<4e3;e++){let e=n()<.6?0:1,[t,r,i,s]=E[e],c=M[e],l=Math.cos(c),u=Math.sin(c),d=t+250+n()*(i-t-500),f=r+250+n()*(s-r-500),p=d*l+f*u,m=F(-d*u+f*l)+(n()<.5?-6:6),h=240+n()*320,g=p*l-m*u,_=p*u+m*l;[-1,-.5,0,.5,1].every(e=>{let t=g+l*h*e/2,n=_+u*h*e/2;return k(t,n)&&a(t,n)})&&o.push({x:g,y:_,c:l,s:u,len:h,v:5+n()*4,ph:n()*1e3})}let s=new Td;Pf(s,0xffffff,0xf4f0e6);let c=new ia(s.build(),new $o({vertexColors:!0}),o.length);c.instanceMatrix.setUsage(Mt),c.frustumCulled=!1,c.castShadow=!0,c.receiveShadow=!0;let l=new K,u=[0xf6f3ea,0xc8553d,4157327,0xd9a441,6130278,0xe6e2d8];o.forEach((e,t)=>c.setColorAt(t,l.setHex(u[t%u.length]))),e.scene.add(c);let d=new Hn,f=new yn,p=new W,m=new W().setScalar(1.15),h=new W(0,1,0),g=e=>{o.forEach((t,n)=>{let r=2*t.len/t.v,i=((e/1e3+t.ph)%r+r)%r/r,a=i>.5,o=a?2-2*i:2*i,s=((1-Math.cos(o*Math.PI))/2-.5)*t.len,l=t.x+t.c*s,u=t.y+t.s*s,g=Math.atan2(t.s,t.c)+(a?Math.PI:0);c.setMatrixAt(n,d.compose(p.set(l,.45,-u),f.setFromAxisAngle(h,g-Math.PI/2),m))}),c.instanceMatrix.needsUpdate=!0};if(g(3e4),r)return;let _=0;e.addMover(t=>t-_<66?!1:(_=t,g(t),o.some(t=>e.sees(t.x,t.y,t.len/2+20))))}async function _y(e){for(let t=0;;t++)try{let t=await fetch(`./data/${e}`);if(!t.ok)throw Error(`${e} ${t.status}`);return await t.json()}catch(e){if(t)throw e;await new Promise(e=>setTimeout(e,1200))}}var vy=e=>[e.windKt==null?null:e.windKt?`Wind ${e.windDir??`variable`} ${e.windKt} kn`:`Wind calm`,e.tempF==null?null:`${e.tempF}°F`].filter(Boolean).join(` · `),yy=new Intl.DateTimeFormat(`en-US`,{hour:`numeric`,minute:`2-digit`,timeZone:`America/New_York`});function by(){let e=document.querySelector(`#card`),t=e.querySelector(`#bar`),n=e.querySelector(`#panel`),r=e.querySelector(`#menu`),i=e.querySelector(`#back`),a=e.querySelector(`h1`),o=a.textContent,s=n=>{e.classList.toggle(`fold`,n),t.ariaExpanded=String(!n)};t.addEventListener(`click`,()=>s(!e.classList.contains(`fold`))),document.querySelector(`#scene`).addEventListener(`pointerdown`,()=>{e.classList.contains(`open`)||s(!0)});let c=null;return i.addEventListener(`click`,()=>{e.classList.remove(`open`),n.replaceChildren(),a.textContent=o,c?.focus({preventScroll:!0})}),{item:(t,o)=>{let s=document.createElement(`button`);s.type=`button`,s.textContent=t,s.addEventListener(`click`,()=>{c=s,e.classList.add(`open`),a.textContent=t,n.replaceChildren(...o()),i.focus({preventScroll:!0})}),r.append(s)},fold:s}}var xy=e=>{let t=document.createElement(`p`);return t.innerHTML=e,t};function Sy(e,t){if(t||matchMedia(`(prefers-reduced-motion: reduce)`).matches)return;let n={...e.home},r={...n,zoom:n.zoom*.8,az:n.az-.075,pol:n.pol-.065},i=new AbortController,a=!1,o=0,s=()=>{i.abort(),cancelAnimationFrame(o)};for(let e of[`pointerdown`,`wheel`,`keydown`,`resize`])addEventListener(e,s,{capture:!0,passive:!0,signal:i.signal});e.setView(r),e.onRender(()=>{if(a||i.signal.aborted)return;a=!0;let t=performance.now(),c=i=>{let a=Math.min(1,(i-t)/1050),l=a*a*(3-2*a);e.setView(a===1?n:{...n,zoom:r.zoom+(n.zoom-r.zoom)*l,az:r.az+(n.az-r.az)*l,pol:r.pol+(n.pol-r.pol)*l}),e.requestRender(),a===1?s():o=requestAnimationFrame(c)};o=requestAnimationFrame(c)})}async function Cy(){let e=_y(`ships.json`).catch(e=>(console.error(e),null)),[t,n]=await Promise.all([Ud(),_y(`map.json`)]);d1();let r=document.querySelector(`#scene`),i=document.querySelector(`#labels`),a=Mg(r,n,e=>{e?t.restart():location.reload()}),o=new URLSearchParams(location.search).get(`v`)?.split(`,`).map(Number);o&&o.length>=3&&o.every(Number.isFinite)&&a.setView({...a.home,x:o[0],y:o[1],zoom:o[2],...o.length>3?{az:-o[3]*Math.PI/180}:{}}),t0(i,a,n),L1(a,r);let s=by();x1(n);let c=Zv(a,n),l=I1(a,n.meta.origin,e=>{c(e),document.body.classList.toggle(`night`,e>.5)}),u=l1(a,n);Ld.light||iy(a,n),u1(a,n),gp(a),_0(a,n),gy(a,n);let d=document.querySelector(`#alert`),f=document.querySelector(`#nowline`),p=Date.parse(new URLSearchParams(location.search).get(`at`)??``),m=Number.isFinite(p)?p-Date.now():null;e.then(e=>{if(!e){f.textContent=`Ships could not be loaded. Reload to try again.`,d.querySelector(`small`)?.remove(),document.querySelector(`#nowgo`).remove(),d.hidden=!1;return}let t=Gv(a,e,()=>m==null?k0():Date.now()+m),n=()=>{let e=t();e&&f.textContent!==e.text&&(f.textContent=e.text),d.hidden=!e};n(),setInterval(n,4e3),document.querySelector(`#nowgo`).addEventListener(`click`,()=>{let e=t();e&&a.panTo(e.x,e.y)}),a.requestRender()});let h=document.querySelector(`#bar .rw`),g=document.querySelector(`#ops span`),_=null,v=e=>{if(e.kind===`snapshot`&&_?.kind===`live`&&Date.now()-Date.parse(_.at)<72e5)return;_=e,a.setWeather(e);let t=vy(e),n=t?e.kind===`snapshot`?`Stored ${new Date(e.at).toLocaleDateString(`en-US`,{month:`short`,day:`numeric`,timeZone:`America/New_York`})}: ${t}`:t:`Weather unavailable`;h.textContent=n,g.textContent=e.tideFt==null?n:`${n} · tide ${e.tideFt} ft, ${e.tideTrend}`},y=()=>{_||(h.textContent=`Weather unavailable`,g.textContent=`Weather unavailable right now`)},b=0,x=()=>(b=Date.now(),my().then(v,()=>hy().then(v,y)));x(),setTimeout(()=>{_||hy().then(e=>{_||v(e)},y)},12e3),setInterval(()=>{document.hidden||x()},6e5),document.addEventListener(`visibilitychange`,()=>{!document.hidden&&Date.now()-b>6e5&&x()}),s.item(`Weather and tide`,()=>{let e=_;if(!e)return[xy(`Waiting for the weather.`)];let t=[xy(`<b>${vy(e)||`No reading`}</b>${e.text?` · ${e.text}`:``}`)];return e.gustKt&&t.push(xy(`Gusts to ${e.gustKt} kn`)),e.visMi!=null&&t.push(xy(`Visibility ${e.visMi} mi`)),e.tideFt!=null&&t.push(xy(`Water level ${e.tideFt} ft above low water, ${e.tideTrend}`)),e.nextTide&&t.push(xy(`Next ${e.nextTide.type.toLowerCase()} tide ${yy.format(new Date(e.nextTide.t))} ET, ${e.nextTide.ft} ft`)),t.push(xy(`<small>${e.kind===`snapshot`?`Stored reading`:`Read at ${yy.format(new Date(e.at))} ET`} · ${e.sources.join(`, `)}</small>`)),t}),s.item(`About this model`,()=>[xy(`A small paper model of Port Newark and Port Elizabeth, the container terminals on Newark Bay, with Bayonne across the water, the Kill Van Kull under the Bayonne Bridge, and the piers on the Upper Bay. Newark airport, behind the terminals, is shown without planes.`),xy(`The ships are real, and recorded, not live: this is the harbor of September 22 and 23, 2026, played back on today’s New York clock. Names and positions come from the signals ships broadcast (AIS); some ship types are worked out from the name, and docked ships are nudged clear of the pier. Police, military, Coast Guard, Army Corps, fishing and pleasure boats are left out, a few other ships are missing, and small boats are drawn larger than life. Not for navigation.`),xy(`Tap or click a ship, or its name, to see its type, its length and what it was doing.`),xy(`Containers, cranes, trucks and road traffic are illustrative, and so is everything drawn on the Bergen Point building site.`),xy(`Weather and water levels come from the National Weather Service and NOAA.`),xy(`The light follows the real sun over the harbor, as on the Newark airport board, and the lamps come on at dusk. The Lighting panel previews another time of day.`)]),s.item(`Lighting`,()=>[l.panel()]),s.item(`Attribution`,()=>[xy(`Map data © <a href="https://www.openstreetmap.org/copyright" target="_blank" rel="noopener">OpenStreetMap</a> contributors, ODbL.`),xy(`Weather: <a href="https://www.weather.gov" target="_blank" rel="noopener">National Weather Service</a>. Water levels and tides: <a href="https://tidesandcurrents.noaa.gov" target="_blank" rel="noopener">NOAA</a>.`),xy(`Ship positions: <a href="https://hub.marinecadastre.gov/pages/vesseltraffic" target="_blank" rel="noopener">Marine Cadastre</a>, from the U.S. Coast Guard, the Bureau of Ocean Energy Management and NOAA. Container line colors are matched by eye. Not affiliated with any shipping line.`),xy(`Created by <b>Justin Terranova</b>.`)]);let S=!1;a.onRender(()=>{S||(S=!0,document.body.classList.add(`ready`),t.shown())});let C=document.querySelector(`#compass`);C.addEventListener(`click`,()=>a.toggleNorth()),a.onRender(()=>{let e=a.northUp()?`Turn the map back to the home angle`:`Turn the map north-up`;C.getAttribute(`aria-label`)!==e&&C.setAttribute(`aria-label`,e),C.style.setProperty(`--turn`,`${-a.heading()}deg`)}),Sy(a,!!o),a.open(Promise.resolve()),u.catch(e=>console.error(e))}Cy().catch(e=>{console.error(e),/webgl/i.test(String(e?.message??e))&&(document.querySelector(`#status .bad`).textContent=`This browser could not start 3D graphics. Restart the browser, then try again.`),document.body.classList.add(`failed`)});