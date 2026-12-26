(function(){let e=document.createElement(`link`).relList;if(e&&e.supports&&e.supports(`modulepreload`))return;for(let e of document.querySelectorAll(`link[rel="modulepreload"]`))n(e);new MutationObserver(e=>{for(let t of e)if(t.type===`childList`)for(let e of t.addedNodes)e.tagName===`LINK`&&e.rel===`modulepreload`&&n(e)}).observe(document,{childList:!0,subtree:!0});function t(e){let t={};return e.integrity&&(t.integrity=e.integrity),e.referrerPolicy&&(t.referrerPolicy=e.referrerPolicy),t.credentials=e.crossOrigin===`use-credentials`?`include`:e.crossOrigin===`anonymous`?`omit`:`same-origin`,t}function n(e){if(e.ep)return;e.ep=!0;let n=t(e);fetch(e.href,n)}})();var e=e=>()=>(e=Math.imul(e,1664525)+0x3c6ef35f>>>0,e/4294967296),t=1024,n=2048;function r(e,t,n){let r=!1;for(let i=0,a=n.length-2;i<n.length;a=i,i+=2)n[i+1]>t!=n[a+1]>t&&e<(n[a]-n[i])*(t-n[i+1])/(n[a+1]-n[i+1])+n[i]&&(r=!r);return r}var i=(e,t,n)=>r(e,t,n[0])&&!n.slice(1).some(n=>r(e,t,n));function a(e,t,n,r=!1){let i=1/0,a=0,o=0,s=0,c=n.length;for(let l=0;l<(r?c:c-2);l+=2){let r=(l+2)%c,u=n[r]-n[l],d=n[r+1]-n[l+1],f=Math.max(0,Math.min(1,((e-n[l])*u+(t-n[l+1])*d)/(u*u+d*d||1))),p=e-n[l]-u*f,m=t-n[l+1]-d*f,h=p*p+m*m;h<i&&(i=h,a=l,o=n[l]+u*f,s=n[l+1]+d*f)}let l=(a+2)%c;return{d:Math.sqrt(i),i:a,a:Math.atan2(n[l+1]-n[a+1],n[l]-n[a]),x:o,y:s}}function o(e,t,n=12,r=45){let a=t.map(e=>{let t=1/0,n=1/0,r=-1/0,i=-1/0;for(let a=0;a<e[0].length;a+=2)t=Math.min(t,e[0][a]),r=Math.max(r,e[0][a]),n=Math.min(n,e[0][a+1]),i=Math.max(i,e[0][a+1]);return[t,n,r,i]}),o=(e,n)=>t.some((t,r)=>{let o=a[r];return e>o[0]&&e<o[2]&&n>o[1]&&n<o[3]&&i(e,n,t)}),s=[];for(let t of e){let e=[];for(let r=0;r<t.length-2;r+=2){let i=t[r+2]-t[r],a=t[r+3]-t[r+1],o=Math.max(1,Math.ceil(Math.hypot(i,a)/n));for(let n=0;n<o;n++)e.push([t[r]+i*n/o,t[r+1]+a*n/o,!n])}e.push([t.at(-2),t.at(-1),!0]);let i=e.map(([e,t])=>o(e,t));for(let e=0;e<i.length;){if(!i[e]){e++;continue}let t=e;for(;t<i.length&&i[t];)t++;(t-e)*n<=r&&i.fill(!1,e,t),e=t}let a=[];e.forEach(([t,n,r],o)=>{i[o]?(a.length>=4&&s.push(a),a=[]):(r||!a.length||o===e.length-1||i[o+1])&&a.push(t,n)}),a.length>=4&&s.push(a)}return s}var s=(e,t,n)=>Math.min(...n.map(n=>a(e,t,n,!0).d));function c(e){let t=0;for(let n=0;n<e.length;n+=2){let r=(n+2)%e.length;t+=e[n]*e[r+1]-e[r]*e[n+1]}return t/2}function l(e){let t=null,n=1/0;for(let r=0;r<e.length;r+=2){let i=(r+2)%e.length,a=Math.atan2(e[i+1]-e[r+1],e[i]-e[r]),o=Math.cos(a),s=Math.sin(a),c=1/0,l=-1/0,u=1/0,d=-1/0;for(let t=0;t<e.length;t+=2){let n=e[t]*o+e[t+1]*s,r=e[t+1]*o-e[t]*s;c=Math.min(c,n),l=Math.max(l,n),u=Math.min(u,r),d=Math.max(d,r)}let f=l-c,p=d-u,m=(c+l)/2,h=(u+d)/2;f*p<n-1e-6&&(n=f*p,t={x:m*o-h*s,y:m*s+h*o,a:f>=p?a:a+Math.PI/2,w:Math.max(f,p),d:Math.min(f,p)})}return t}function u(e,t,n=0,r=t/2){let i=[],a=r;for(let r=2;r<e.length;r+=2){let o=e[r]-e[r-2],s=e[r+1]-e[r-1],c=Math.hypot(o,s);if(c===0)continue;let l=o/c,u=s/c;for(;a<=c;a+=t)i.push({x:e[r-2]+l*a-u*n,y:e[r-1]+u*a+l*n,a:Math.atan2(s,o)});a-=c}return i}var d=class{cell;w;h;x0;y0;bits;constructor(e,t=4){this.cell=t,this.x0=e[0],this.y0=e[1],this.w=Math.ceil((e[2]-e[0])/t),this.h=Math.ceil((e[3]-e[1])/t),this.bits=new Uint16Array(this.w*this.h)}get(e,t){let r=Math.floor((e-this.x0)/this.cell),i=Math.floor((t-this.y0)/this.cell);return r<0||i<0||r>=this.w||i>=this.h?n:this.bits[i*this.w+r]}poly(e,t){let n=1/0,r=-1/0;for(let t=1;t<e[0].length;t+=2)n=Math.min(n,e[0][t]),r=Math.max(r,e[0][t]);let i=Math.max(0,Math.round((n-this.y0)/this.cell)),a=Math.min(this.h,Math.round((r-this.y0)/this.cell)),o=[];for(let n=i;n<a;n++){let r=this.y0+(n+.5)*this.cell;o.length=0;for(let t of e)for(let e=0,n=t.length-2;e<t.length;n=e,e+=2)t[e+1]>r!=t[n+1]>r&&o.push((t[n]-t[e])*(r-t[e+1])/(t[n+1]-t[e+1])+t[e]);o.sort((e,t)=>e-t);for(let e=0;e+1<o.length;e+=2){let r=Math.max(0,Math.round((o[e]-this.x0)/this.cell)),i=Math.min(this.w,Math.round((o[e+1]-this.x0)/this.cell));for(let e=r;e<i;e++)this.bits[n*this.w+e]|=t}}return this}line(e,t,n){let r=t/2;for(let t=2;t<e.length;t+=2){let i=e[t]-e[t-2],a=e[t+1]-e[t-1],o=Math.hypot(i,a)||1,s=i/o*r,c=a/o*r,l=e[t-2]-s,u=e[t-1]-c,d=e[t]+s,f=e[t+1]+c;this.poly([[l-c,u+s,d-c,f+s,d+c,f-s,l+c,u-s]],n)}return this}box(e,t,n,r,i,a){let o=Math.cos(i),s=Math.sin(i),c=[];for(let[i,a]of[[-n,-r],[n,-r],[n,r],[-n,r]])c.push(e+(i*o-a*s)/2,t+(i*s+a*o)/2);return this.poly([c],a)}free(e,t,n,r,i,a){let o=Math.cos(i),s=Math.sin(i),c=Math.max(1,Math.ceil(n/this.cell)),l=Math.max(1,Math.ceil(r/this.cell));for(let i=0;i<=c;i++)for(let u=0;u<=l;u++){let d=(i/c-.5)*n,f=(u/l-.5)*r;if(this.get(e+d*o-f*s,t+d*s+f*o)&a)return!1}return!0}},f=new WeakMap;function p(e){let t=f.get(e);if(t)return t;let n=new d(e.meta.box);f.set(e,n),e.airfield.forEach(e=>n.poly(e,8)),e.green.forEach(e=>n.poly(e,64)),e.marsh.forEach(e=>n.poly(e,128)),e.lots.forEach(e=>n.poly(e,32)),e.water.forEach(e=>n.poly(e,4)),e.apron.forEach(e=>n.poly(e,256)),e.buildings.forEach(e=>n.poly(e.p,2));for(let t of[`major`,`mid`,`minor`])for(let r of e.roads[t])n.line(r.p,r.w*1.15+2,1);e.rail.forEach(e=>n.line(e,7,16)),e.guideway.forEach(e=>n.line(e,8,16)),e.taxi.forEach(e=>n.line(e,60,256));for(let t of e.runways)n.line([t.ends[0].x,t.ends[0].y,t.ends[1].x,t.ends[1].y],t.widthM+30,256);return n}function m(e){let n=new d(e.meta.box,16);e.taxi.forEach(e=>n.line(e,240,t));for(let r of e.runways)n.line([r.ends[0].x,r.ends[0].y,r.ends[1].x,r.ends[1].y],r.widthM+300,t);return n}var h=0xff4a3a;function g(e,t,n=t/2){let r=[],i=n;for(let n=2;n<e.length;n+=2){let a=e[n]-e[n-2],o=e[n+1]-e[n-1],s=Math.hypot(a,o);if(s){for(;i<=s;i+=t)r.push({x:e[n-2]+a*i/s,y:e[n-1]+o*i/s,ux:a/s,uy:o/s});i-=s}}return r}var _=e=>[...e,e[0],e[1]];function v(e,t,n){let r=!1;for(let i of n)for(let n=0,a=i.length-2;n<i.length;a=n,n+=2)i[n+1]>t!=i[a+1]>t&&e<(i[a]-i[n])*(t-i[n+1])/(i[a+1]-i[n+1])+i[n]&&(r=!r);return r}function y(e){let t=[1/0,1/0,-1/0,-1/0];for(let n=0;n<e.length;n+=2)t[0]=Math.min(t[0],e[n]),t[2]=Math.max(t[2],e[n]),t[1]=Math.min(t[1],e[n+1]),t[3]=Math.max(t[3],e[n+1]);return t}function b(e){let t=e.map(e=>({p:e,b:y(e[0])}));return(e,n)=>t.some(({p:t,b:r})=>e>=r[0]&&e<=r[2]&&n>=r[1]&&n<=r[3]&&v(e,n,t))}function x(e){let t=new Map,n=(e,t)=>(e+5e4)*1e5+t+5e4;return{add(r,i){let a=n(Math.floor(r/e),Math.floor(i/e)),o=t.get(a);o?o.push(r,i):t.set(a,[r,i])},near(r,i,a){let o=Math.floor(r/e),s=Math.floor(i/e);for(let e=-1;e<=1;e++)for(let c=-1;c<=1;c++){let l=t.get(n(o+e,s+c));if(l){for(let e=0;e<l.length;e+=2)if((l[e]-r)**2+(l[e+1]-i)**2<a*a)return!0}}return!1}}}function S(e,t){let n=x(t);return e.filter(e=>!n.near(e.x,e.y,t)&&(n.add(e.x,e.y),!0))}function C(e){let t=[];for(let[n,r]of[[`major`,64],[`mid`,52],[`minor`,50]])for(let i of e.roads[n])g(i.p,r).forEach((e,r)=>{let a=(r%2?1:-1)*(i.w/2+1);t.push({...e,x:e.x+e.uy*a,y:e.y-e.ux*a,kind:n})});return S(t,24)}function w(e){let t=[];for(let n of e.lots){let[e,r,i,a]=y(n[0]);for(let o=Math.ceil(e/46)*46;o<i;o+=46)for(let e=Math.ceil(r/46)*46;e<a;e+=46)v(o,e,n)&&t.push({x:o,y:e})}return t}var T=(e,t,n)=>{let r=Math.max(0,Math.min(1,(n-e)/(t-e)));return r*r*(3-2*r)},E=e=>1-T(-7,3,e),D=Math.PI/180,O=e=>[(e>>16)/255,(e>>8&255)/255,(e&255)/255],k=(e,t,n)=>Math.min(n,Math.max(t,e)),A=(e,t,n)=>{let r=k((n-e)/(t-e),0,1);return r*r*(3-2*r)},j=(e,t,n)=>e+(t-e)*n,M=(e,t,n)=>e.map((e,r)=>j(e,t[r],n)),N=[-15,0xa8bbff,.72,2570601,1186357,.81,.052,527387,1054251],P=[[22,0xffeecf,4.4,0xa6c8ff,0x9a8c7c,.72,.1,0xcfa878,0xf3ebdf],[45,0xfff6e2,4.1,0xb0d0ff,0x9c9284,.78,.12,0xcba678,0xf4efe6]],F=[N,[-9,0xa8a8cc,.8,2771112,1186360,1,.06,1712192,2502751],[-5,0xe0a4b4,1,3960024,1977436,1.3,.07,3817840,4872862],[-3.6,0xff9e8c,1.6,5669088,3686508,1.32,.08,5920892,8026286],[-2,0xffa47c,2.5,8427748,6444654,1.2,.05,8417422,0xb296c4],[.5,0xffbe84,4.4,0x9a9cee,9464420,1.15,.07,0xb4897f,0xeab4ac],[4,0xffd794,6.6,0xa4a6f2,0xaa8468,1,.09,0xcb9a68,0xf6cfae],[10,0xffe0a4,6.3,0xa4b6f6,0xa0866a,.72,.08,0xd0a26c,0xf6dfc4],...P],I=[N,[-9,9414894,.85,3101334,1186872,1,.06,1582144,2373726],[-5,0x9fb4e8,.9,4881604,2766938,1.22,.07,3821170,5798566],[-2,0xffb8a8,1.6,8431856,5659264,1.3,.06,7895188,0xa8b2d0],[.5,0xffc4a0,4,9220858,7499912,1.12,.06,0xae9690,0xe4c6c2],[4,0xffd8ac,5.6,9354495,8682628,.92,.06,0xc9a580,0xf1ddcd],[10,0xffe8c8,5.4,0x9cc6ff,9471616,.78,.07,0xcfa97a,0xf3e8da],...P];function ee(e,t){let n=k(t,e[0][0],e[e.length-1][0]),r=1;for(;r<e.length-1&&n>e[r][0];)r++;let i=e[r-1],a=e[r],o=(n-i[0])/(a[0]-i[0]),s=e=>j(i[e],a[e],o),c=e=>M(O(i[e]),O(a[e]),o);return{key:c(1),keyI:s(2),sky:c(3),ground:c(4),skyI:s(5),ambI:s(6),table:c(7),fog:c(8)}}function te(e,t){let n=k(((t-160)%360+540)%360-180,-120,150);return{alt:k(e*.8+17.5,16.5,50),az:152+70*Math.tanh(n/15)+.35*n}}function ne(e){let t=((e-50)%360+540)%360-180;return{alt:44,az:157-98*Math.tanh(t/12)}}var re=({alt:e,az:t})=>[Math.sin(t*D)*Math.cos(e*D),Math.sin(e*D),-Math.cos(t*D)*Math.cos(e*D)];function ie(e,t){if(t<=0)return e;let n=(e,n,r)=>{let i=e[0]*.3+e[1]*.55+e[2]*.15;return e.map((e,a)=>j(e,i*r[a],n*t))},r=1-.8*e.night;return{...e,key:n(e.key,.6*r,[1,1,1.02]),keyI:e.keyI*(1-.6*r*t),sky:n(e.sky,.6*r,[.98,1,1.06]),skyI:e.skyI+.45*e.keyI*e.dir[1]*t*(1-.68*e.night)}}function ae(e,t){let n=ee(F,e),r=ee(I,e),i=1-A(168,196,t),a=M(re(te(e,t)),re(ne(t)),1-A(-7,-3,e)),o=Math.hypot(...a)||1;return{night:E(e),glow:1-A(-6,3.5,e),dir:a.map(e=>e/o),key:M(n.key,r.key,i),keyI:j(n.keyI,r.keyI,i),sky:M(n.sky,r.sky,i),ground:M(n.ground,r.ground,i),skyI:j(n.skyI,r.skyI,i),ambI:j(n.ambI,r.ambI,i),table:M(n.table,r.table,i),fog:M(n.fog,r.fog,i)}}var L={LEFT:0,MIDDLE:1,RIGHT:2,ROTATE:0,DOLLY:1,PAN:2},oe={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},se=1e3,ce=1001,le=1002,ue=1003,de=1004,fe=1005,pe=1006,me=1007,he=1008,ge=1009,_e=1010,ve=1011,ye=1012,be=1013,xe=1014,Se=1015,Ce=1016,we=1017,Te=1018,Ee=1020,De=35902,Oe=35899,R=1021,ke=1022,Ae=1023,je=1026,z=1027,Me=1028,Ne=1029,B=1030,Pe=1031,Fe=1033,Ie=33776,Le=33777,Re=33778,ze=33779,Be=35840,Ve=35841,He=35842,Ue=35843,We=36196,Ge=37492,Ke=37496,qe=37488,Je=37489,Ye=37490,Xe=37491,Ze=37808,Qe=37809,$e=37810,et=37811,tt=37812,nt=37813,rt=37814,it=37815,at=37816,ot=37817,st=37818,ct=37819,lt=37820,ut=37821,dt=36492,ft=36494,pt=36495,mt=36283,ht=36284,gt=36285,_t=36286,vt=2300,yt=2301,bt=2302,xt=2303,St=2400,Ct=2401,wt=2402,Tt=3200,Et=`srgb`,Dt=`srgb-linear`,Ot=`linear`,kt=`srgb`,At=7680,jt=35044,Mt=35048,Nt=2e3;function Pt(e){for(let t=e.length-1;t>=0;--t)if(e[t]>=65535)return!0;return!1}function Ft(e){return ArrayBuffer.isView(e)&&!(e instanceof DataView)}function It(e){return document.createElementNS(`http://www.w3.org/1999/xhtml`,e)}function Lt(){let e=It(`canvas`);return e.style.display=`block`,e}var Rt={};function zt(...e){let t=`THREE.`+e.shift();console.log(t,...e)}function Bt(e){let t=e[0];if(typeof t==`string`&&t.startsWith(`TSL:`)){let t=e[1];t&&t.isStackTrace?e[0]+=` `+t.getLocation():e[1]=`Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.`}return e}function V(...e){e=Bt(e);let t=`THREE.`+e.shift();{let n=e[0];n&&n.isStackTrace?console.warn(n.getError(t)):console.warn(t,...e)}}function H(...e){e=Bt(e);let t=`THREE.`+e.shift();{let n=e[0];n&&n.isStackTrace?console.error(n.getError(t)):console.error(t,...e)}}function Vt(...e){let t=e.join(` `);t in Rt||(Rt[t]=!0,V(...e))}function Ht(e,t,n){return new Promise(function(r,i){function a(){switch(e.clientWaitSync(t,e.SYNC_FLUSH_COMMANDS_BIT,0)){case e.WAIT_FAILED:i();break;case e.TIMEOUT_EXPIRED:setTimeout(a,n);break;default:r()}}setTimeout(a,n)})}var Ut={0:0,2:6,4:4,3:5,1:1,6:2,7:7,5:3},Wt=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n!==void 0&&n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let r=n[e];if(r!==void 0){let e=r.indexOf(t);e!==-1&&r.splice(e,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let t=n.slice(0);for(let n=0,r=t.length;n<r;n++)t[n].call(this,e);e.target=null}}},Gt=`00.01.02.03.04.05.06.07.08.09.0a.0b.0c.0d.0e.0f.10.11.12.13.14.15.16.17.18.19.1a.1b.1c.1d.1e.1f.20.21.22.23.24.25.26.27.28.29.2a.2b.2c.2d.2e.2f.30.31.32.33.34.35.36.37.38.39.3a.3b.3c.3d.3e.3f.40.41.42.43.44.45.46.47.48.49.4a.4b.4c.4d.4e.4f.50.51.52.53.54.55.56.57.58.59.5a.5b.5c.5d.5e.5f.60.61.62.63.64.65.66.67.68.69.6a.6b.6c.6d.6e.6f.70.71.72.73.74.75.76.77.78.79.7a.7b.7c.7d.7e.7f.80.81.82.83.84.85.86.87.88.89.8a.8b.8c.8d.8e.8f.90.91.92.93.94.95.96.97.98.99.9a.9b.9c.9d.9e.9f.a0.a1.a2.a3.a4.a5.a6.a7.a8.a9.aa.ab.ac.ad.ae.af.b0.b1.b2.b3.b4.b5.b6.b7.b8.b9.ba.bb.bc.bd.be.bf.c0.c1.c2.c3.c4.c5.c6.c7.c8.c9.ca.cb.cc.cd.ce.cf.d0.d1.d2.d3.d4.d5.d6.d7.d8.d9.da.db.dc.dd.de.df.e0.e1.e2.e3.e4.e5.e6.e7.e8.e9.ea.eb.ec.ed.ee.ef.f0.f1.f2.f3.f4.f5.f6.f7.f8.f9.fa.fb.fc.fd.fe.ff`.split(`.`),Kt=1234567,qt=Math.PI/180,Jt=180/Math.PI;function Yt(){let e=Math.random()*0xffffffff|0,t=Math.random()*0xffffffff|0,n=Math.random()*0xffffffff|0,r=Math.random()*0xffffffff|0;return(Gt[e&255]+Gt[e>>8&255]+Gt[e>>16&255]+Gt[e>>24&255]+`-`+Gt[t&255]+Gt[t>>8&255]+`-`+Gt[t>>16&15|64]+Gt[t>>24&255]+`-`+Gt[n&63|128]+Gt[n>>8&255]+`-`+Gt[n>>16&255]+Gt[n>>24&255]+Gt[r&255]+Gt[r>>8&255]+Gt[r>>16&255]+Gt[r>>24&255]).toLowerCase()}function U(e,t,n){return Math.max(t,Math.min(n,e))}function Xt(e,t){return(e%t+t)%t}function W(e,t,n,r,i){return r+(e-t)*(i-r)/(n-t)}function Zt(e,t,n){return e===t?0:(n-e)/(t-e)}function Qt(e,t,n){return(1-n)*e+n*t}function $t(e,t,n,r){return Qt(e,t,1-Math.exp(-n*r))}function en(e,t=1){return t-Math.abs(Xt(e,t*2)-t)}function tn(e,t,n){return e<=t?0:e>=n?1:(e=(e-t)/(n-t),e*e*(3-2*e))}function nn(e,t,n){return e<=t?0:e>=n?1:(e=(e-t)/(n-t),e*e*e*(e*(e*6-15)+10))}function rn(e,t){return e+Math.floor(Math.random()*(t-e+1))}function an(e,t){return e+Math.random()*(t-e)}function on(e){return e*(.5-Math.random())}function sn(e){e!==void 0&&(Kt=e);let t=Kt+=0x6d2b79f5;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function cn(e){return e*qt}function ln(e){return e*Jt}function un(e){return e>0&&Number.isInteger(e)&&2**Math.round(Math.log2(e))===e}function dn(e){return 2**Math.ceil(Math.log(e)/Math.LN2)}function fn(e){return 2**Math.floor(Math.log(e)/Math.LN2)}function pn(e,t,n,r,i){let a=Math.cos,o=Math.sin,s=a(n/2),c=o(n/2),l=a((t+r)/2),u=o((t+r)/2),d=a((t-r)/2),f=o((t-r)/2),p=a((r-t)/2),m=o((r-t)/2);switch(i){case`XYX`:e.set(s*u,c*d,c*f,s*l);break;case`YZY`:e.set(c*f,s*u,c*d,s*l);break;case`ZXZ`:e.set(c*d,c*f,s*u,s*l);break;case`XZX`:e.set(s*u,c*m,c*p,s*l);break;case`YXY`:e.set(c*p,s*u,c*m,s*l);break;case`ZYZ`:e.set(c*m,c*p,s*u,s*l);break;default:V(`MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: `+i)}}function mn(e){switch(e.constructor){case Uint32Array:return 0xffffffff;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 0x7fffffff;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function hn(e,t){if(t.constructor===Float32Array)return e;let n=mn(t);if(n===void 0)throw Error(`THREE.MathUtils: Invalid component type.`);return Math.max(e/n,-1)}function gn(e,t){if(t.constructor===Float32Array)return e;let n=mn(t);if(n===void 0)throw Error(`THREE.MathUtils: Invalid component type.`);return Math.round(e*n)}var _n={DEG2RAD:qt,RAD2DEG:Jt,generateUUID:Yt,clamp:U,euclideanModulo:Xt,mapLinear:W,inverseLerp:Zt,lerp:Qt,damp:$t,pingpong:en,smoothstep:tn,smootherstep:nn,randInt:rn,randFloat:an,randFloatSpread:on,seededRandom:sn,degToRad:cn,radToDeg:ln,isPowerOfTwo:un,ceilPowerOfTwo:dn,floorPowerOfTwo:fn,setQuaternionFromProperEuler:pn,normalize:gn,denormalize:hn},G=class{static{this.prototype.isVector2=!0}constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw Error(`THREE.Vector2: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw Error(`THREE.Vector2: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6],this.y=r[1]*t+r[4]*n+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=U(this.x,e.x,t.x),this.y=U(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=U(this.x,e,t),this.y=U(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(U(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(U(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),r=Math.sin(t),i=this.x-e.x,a=this.y-e.y;return this.x=i*n-a*r+e.x,this.y=i*r+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},vn=class{constructor(e=0,t=0,n=0,r=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=r}static slerpFlat(e,t,n,r,i,a,o){let s=n[r+0],c=n[r+1],l=n[r+2],u=n[r+3],d=i[a+0],f=i[a+1],p=i[a+2],m=i[a+3];if(u!==m||s!==d||c!==f||l!==p){let e=s*d+c*f+l*p+u*m;e<0&&(d=-d,f=-f,p=-p,m=-m,e=-e);let t=1-o;if(e<.9995){let n=Math.acos(e),r=Math.sin(n);t=Math.sin(t*n)/r,o=Math.sin(o*n)/r,s=s*t+d*o,c=c*t+f*o,l=l*t+p*o,u=u*t+m*o}else{s=s*t+d*o,c=c*t+f*o,l=l*t+p*o,u=u*t+m*o;let e=1/Math.sqrt(s*s+c*c+l*l+u*u);s*=e,c*=e,l*=e,u*=e}}e[t]=s,e[t+1]=c,e[t+2]=l,e[t+3]=u}static multiplyQuaternionsFlat(e,t,n,r,i,a){let o=n[r],s=n[r+1],c=n[r+2],l=n[r+3],u=i[a],d=i[a+1],f=i[a+2],p=i[a+3];return e[t]=o*p+l*u+s*f-c*d,e[t+1]=s*p+l*d+c*u-o*f,e[t+2]=c*p+l*f+o*d-s*u,e[t+3]=l*p-o*u-s*d-c*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,r){return this._x=e,this._y=t,this._z=n,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,r=e._y,i=e._z,a=e._order,o=Math.cos,s=Math.sin,c=o(n/2),l=o(r/2),u=o(i/2),d=s(n/2),f=s(r/2),p=s(i/2);switch(a){case`XYZ`:this._x=d*l*u+c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u-d*f*p;break;case`YXZ`:this._x=d*l*u+c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u+d*f*p;break;case`ZXY`:this._x=d*l*u-c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u-d*f*p;break;case`ZYX`:this._x=d*l*u-c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u+d*f*p;break;case`YZX`:this._x=d*l*u+c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u-d*f*p;break;case`XZY`:this._x=d*l*u-c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u+d*f*p;break;default:V(`Quaternion: .setFromEuler() encountered an unknown order: `+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,r=Math.sin(n);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],r=t[4],i=t[8],a=t[1],o=t[5],s=t[9],c=t[2],l=t[6],u=t[10],d=n+o+u;if(d>0){let e=.5/Math.sqrt(d+1);this._w=.25/e,this._x=(l-s)*e,this._y=(i-c)*e,this._z=(a-r)*e}else if(n>o&&n>u){let e=2*Math.sqrt(1+n-o-u);this._w=(l-s)/e,this._x=.25*e,this._y=(r+a)/e,this._z=(i+c)/e}else if(o>u){let e=2*Math.sqrt(1+o-n-u);this._w=(i-c)/e,this._x=(r+a)/e,this._y=.25*e,this._z=(s+l)/e}else{let e=2*Math.sqrt(1+u-n-o);this._w=(a-r)/e,this._x=(i+c)/e,this._y=(s+l)/e,this._z=.25*e}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(U(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let r=Math.min(1,t/n);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x*=e,this._y*=e,this._z*=e,this._w*=e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,r=e._y,i=e._z,a=e._w,o=t._x,s=t._y,c=t._z,l=t._w;return this._x=n*l+a*o+r*c-i*s,this._y=r*l+a*s+i*o-n*c,this._z=i*l+a*c+n*s-r*o,this._w=a*l-n*o-r*s-i*c,this._onChangeCallback(),this}slerp(e,t){let n=e._x,r=e._y,i=e._z,a=e._w,o=this.dot(e);o<0&&(n=-n,r=-r,i=-i,a=-a,o=-o);let s=1-t;if(o<.9995){let e=Math.acos(o),c=Math.sin(e);s=Math.sin(s*e)/c,t=Math.sin(t*e)/c,this._x=this._x*s+n*t,this._y=this._y*s+r*t,this._z=this._z*s+i*t,this._w=this._w*s+a*t,this._onChangeCallback()}else this._x=this._x*s+n*t,this._y=this._y*s+r*t,this._z=this._z*s+i*t,this._w=this._w*s+a*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),r=Math.sqrt(1-n),i=Math.sqrt(n);return this.set(r*Math.sin(e),r*Math.cos(e),i*Math.sin(t),i*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},K=class{static{this.prototype.isVector3=!0}constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw Error(`THREE.Vector3: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw Error(`THREE.Vector3: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(bn.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(bn.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,r=this.z,i=e.elements;return this.x=i[0]*t+i[3]*n+i[6]*r,this.y=i[1]*t+i[4]*n+i[7]*r,this.z=i[2]*t+i[5]*n+i[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,i=e.elements,a=1/(i[3]*t+i[7]*n+i[11]*r+i[15]);return this.x=(i[0]*t+i[4]*n+i[8]*r+i[12])*a,this.y=(i[1]*t+i[5]*n+i[9]*r+i[13])*a,this.z=(i[2]*t+i[6]*n+i[10]*r+i[14])*a,this}applyQuaternion(e){let t=this.x,n=this.y,r=this.z,i=e.x,a=e.y,o=e.z,s=e.w,c=2*(a*r-o*n),l=2*(o*t-i*r),u=2*(i*n-a*t);return this.x=t+s*c+a*u-o*l,this.y=n+s*l+o*c-i*u,this.z=r+s*u+i*l-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,r=this.z,i=e.elements;return this.x=i[0]*t+i[4]*n+i[8]*r,this.y=i[1]*t+i[5]*n+i[9]*r,this.z=i[2]*t+i[6]*n+i[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=U(this.x,e.x,t.x),this.y=U(this.y,e.y,t.y),this.z=U(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=U(this.x,e,t),this.y=U(this.y,e,t),this.z=U(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(U(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,r=e.y,i=e.z,a=t.x,o=t.y,s=t.z;return this.x=r*s-i*o,this.y=i*a-n*s,this.z=n*o-r*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return yn.copy(this).projectOnVector(e),this.sub(yn)}reflect(e){return this.sub(yn.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(U(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,r=this.z-e.z;return t*t+n*n+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let r=Math.sin(t)*e;return this.x=r*Math.sin(n),this.y=Math.cos(t)*e,this.z=r*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=r,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},yn=new K,bn=new vn,xn=class{static{this.prototype.isMatrix3=!0}constructor(e,t,n,r,i,a,o,s,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,r,i,a,o,s,c)}set(e,t,n,r,i,a,o,s,c){let l=this.elements;return l[0]=e,l[1]=r,l[2]=o,l[3]=t,l[4]=i,l[5]=s,l[6]=n,l[7]=a,l[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,i=this.elements,a=n[0],o=n[3],s=n[6],c=n[1],l=n[4],u=n[7],d=n[2],f=n[5],p=n[8],m=r[0],h=r[3],g=r[6],_=r[1],v=r[4],y=r[7],b=r[2],x=r[5],S=r[8];return i[0]=a*m+o*_+s*b,i[3]=a*h+o*v+s*x,i[6]=a*g+o*y+s*S,i[1]=c*m+l*_+u*b,i[4]=c*h+l*v+u*x,i[7]=c*g+l*y+u*S,i[2]=d*m+f*_+p*b,i[5]=d*h+f*v+p*x,i[8]=d*g+f*y+p*S,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8];return t*a*l-t*o*c-n*i*l+n*o*s+r*i*c-r*a*s}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8],u=l*a-o*c,d=o*s-l*i,f=c*i-a*s,p=t*u+n*d+r*f;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let m=1/p;return e[0]=u*m,e[1]=(r*c-l*n)*m,e[2]=(o*n-r*a)*m,e[3]=d*m,e[4]=(l*t-r*s)*m,e[5]=(r*i-o*t)*m,e[6]=f*m,e[7]=(n*s-c*t)*m,e[8]=(a*t-n*i)*m,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,r,i,a,o){let s=Math.cos(i),c=Math.sin(i);return this.set(n*s,n*c,-n*(s*a+c*o)+a+e,-r*c,r*s,-r*(-c*a+s*o)+o+t,0,0,1),this}scale(e,t){return Vt(`Matrix3: .scale() is deprecated. Use .makeScale() instead.`),this.premultiply(Sn.makeScale(e,t)),this}rotate(e){return Vt(`Matrix3: .rotate() is deprecated. Use .makeRotation() instead.`),this.premultiply(Sn.makeRotation(-e)),this}translate(e,t){return Vt(`Matrix3: .translate() is deprecated. Use .makeTranslation() instead.`),this.premultiply(Sn.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let e=0;e<9;e++)if(t[e]!==n[e])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},Sn=new xn,Cn=new xn().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),wn=new xn().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Tn(){let e={enabled:!0,workingColorSpace:Dt,spaces:{},convert:function(e,t,n){return this.enabled===!1||t===n||!t||!n||(this.spaces[t].transfer===`srgb`&&(e.r=Dn(e.r),e.g=Dn(e.g),e.b=Dn(e.b)),this.spaces[t].primaries!==this.spaces[n].primaries&&(e.applyMatrix3(this.spaces[t].toXYZ),e.applyMatrix3(this.spaces[n].fromXYZ)),this.spaces[n].transfer===`srgb`&&(e.r=On(e.r),e.g=On(e.g),e.b=On(e.b))),e},workingToColorSpace:function(e,t){return this.convert(e,this.workingColorSpace,t)},colorSpaceToWorking:function(e,t){return this.convert(e,t,this.workingColorSpace)},getPrimaries:function(e){return this.spaces[e].primaries},getTransfer:function(e){return e===``?Ot:this.spaces[e].transfer},getToneMappingMode:function(e){return this.spaces[e].outputColorSpaceConfig.toneMappingMode||`standard`},getLuminanceCoefficients:function(e,t=this.workingColorSpace){return e.fromArray(this.spaces[t].luminanceCoefficients)},define:function(e){Object.assign(this.spaces,e)},_getMatrix:function(e,t,n){return e.copy(this.spaces[n].fromXYZ).multiply(this.spaces[t].toXYZ)},_getDrawingBufferColorSpace:function(e){return this.spaces[e].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(e=this.workingColorSpace){return this.spaces[e].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],n=[.2126,.7152,.0722],r=[.3127,.329];return e.define({[Dt]:{primaries:t,whitePoint:r,transfer:Ot,toXYZ:Cn,fromXYZ:wn,luminanceCoefficients:n,workingColorSpaceConfig:{unpackColorSpace:Et},outputColorSpaceConfig:{drawingBufferColorSpace:Et}},[Et]:{primaries:t,whitePoint:r,transfer:kt,toXYZ:Cn,fromXYZ:wn,luminanceCoefficients:n,outputColorSpaceConfig:{drawingBufferColorSpace:Et}}}),e}var En=Tn();function Dn(e){return e<.04045?e*.0773993808:(e*.9478672986+.0521327014)**2.4}function On(e){return e<.0031308?e*12.92:1.055*e**.41666-.055}var kn,An=class{static getDataURL(e,t=`image/png`){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>`u`)return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{kn===void 0&&(kn=It(`canvas`)),kn.width=e.width,kn.height=e.height;let t=kn.getContext(`2d`);e instanceof ImageData?t.putImageData(e,0,0):t.drawImage(e,0,0,e.width,e.height),n=kn}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap){let t=It(`canvas`);t.width=e.width,t.height=e.height;let n=t.getContext(`2d`);n.drawImage(e,0,0,e.width,e.height);let r=n.getImageData(0,0,e.width,e.height),i=r.data;for(let e=0;e<i.length;e++)i[e]=Dn(i[e]/255)*255;return n.putImageData(r,0,0),t}if(e.data){let t=e.data.slice(0);for(let e=0;e<t.length;e++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[e]=Math.floor(Dn(t[e]/255)*255):t[e]=Dn(t[e]);return{data:t,width:e.width,height:e.height}}return V(`ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied.`),e}},jn=0,Mn=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:jn++}),this.uuid=Yt(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<`u`&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<`u`&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t===null?e.set(0,0,0):e.set(t.width||0,t.height||0,t.depth||0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e==`string`;if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:``},r=this.data;if(r!==null){let e;if(Array.isArray(r)){e=[];for(let t=0,n=r.length;t<n;t++)r[t].isDataTexture?e.push(Nn(r[t].image)):e.push(Nn(r[t]))}else e=Nn(r);n.url=e}return t||(e.images[this.uuid]=n),n}};function Nn(e){return typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap?An.getDataURL(e):e.data?{data:Array.from(e.data),width:e.width,height:e.height,type:e.data.constructor.name}:(V(`Texture: Unable to serialize Texture.`),{})}var Pn=0,Fn=new K,In=class e extends Wt{constructor(t=e.DEFAULT_IMAGE,n=e.DEFAULT_MAPPING,r=ce,i=ce,a=pe,o=he,s=Ae,c=ge,l=e.DEFAULT_ANISOTROPY,u=``){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Pn++}),this.uuid=Yt(),this.name=``,this.source=new Mn(t),this.mipmaps=[],this.mapping=n,this.channel=0,this.wrapS=r,this.wrapT=i,this.magFilter=a,this.minFilter=o,this.anisotropy=l,this.format=s,this.internalFormat=null,this.type=c,this.offset=new G(0,0),this.repeat=new G(1,1),this.center=new G(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new xn,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Fn).x}get height(){return this.source.getSize(Fn).y}get depth(){return this.source.getSize(Fn).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){V(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let r=this[t];r===void 0?V(`Texture.setValues(): property '${t}' does not exist.`):r&&n&&r.isVector2&&n.isVector2||r&&n&&r.isVector3&&n.isVector3||r&&n&&r.isMatrix3&&n.isMatrix3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e==`string`;if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:`Texture`,generator:`Texture.toJSON`},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:`dispose`})}transformUv(e){if(this.mapping!==300)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case se:e.x-=Math.floor(e.x);break;case ce:e.x=e.x<0?0:1;break;case le:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x-=Math.floor(e.x)}if(e.y<0||e.y>1)switch(this.wrapT){case se:e.y-=Math.floor(e.y);break;case ce:e.y=e.y<0?0:1;break;case le:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y-=Math.floor(e.y)}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};In.DEFAULT_IMAGE=null,In.DEFAULT_MAPPING=300,In.DEFAULT_ANISOTROPY=1;var Ln=class{static{this.prototype.isVector4=!0}constructor(e=0,t=0,n=0,r=1){this.x=e,this.y=t,this.z=n,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,r){return this.x=e,this.y=t,this.z=n,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw Error(`THREE.Vector4: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw Error(`THREE.Vector4: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w===void 0?1:e.w,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,i=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*r+a[12]*i,this.y=a[1]*t+a[5]*n+a[9]*r+a[13]*i,this.z=a[2]*t+a[6]*n+a[10]*r+a[14]*i,this.w=a[3]*t+a[7]*n+a[11]*r+a[15]*i,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,r,i,a=.01,o=.1,s=e.elements,c=s[0],l=s[4],u=s[8],d=s[1],f=s[5],p=s[9],m=s[2],h=s[6],g=s[10];if(Math.abs(l-d)<a&&Math.abs(u-m)<a&&Math.abs(p-h)<a){if(Math.abs(l+d)<o&&Math.abs(u+m)<o&&Math.abs(p+h)<o&&Math.abs(c+f+g-3)<o)return this.set(1,0,0,0),this;t=Math.PI;let e=(c+1)/2,s=(f+1)/2,_=(g+1)/2,v=(l+d)/4,y=(u+m)/4,b=(p+h)/4;return e>s&&e>_?e<a?(n=0,r=.707106781,i=.707106781):(n=Math.sqrt(e),r=v/n,i=y/n):s>_?s<a?(n=.707106781,r=0,i=.707106781):(r=Math.sqrt(s),n=v/r,i=b/r):_<a?(n=.707106781,r=.707106781,i=0):(i=Math.sqrt(_),n=y/i,r=b/i),this.set(n,r,i,t),this}let _=Math.sqrt((h-p)*(h-p)+(u-m)*(u-m)+(d-l)*(d-l));return Math.abs(_)<.001&&(_=1),this.x=(h-p)/_,this.y=(u-m)/_,this.z=(d-l)/_,this.w=Math.acos((c+f+g-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=U(this.x,e.x,t.x),this.y=U(this.y,e.y,t.y),this.z=U(this.z,e.z,t.z),this.w=U(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=U(this.x,e,t),this.y=U(this.y,e,t),this.z=U(this.z,e,t),this.w=U(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(U(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Rn=class extends Wt{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:pe,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new Ln(0,0,e,t),this.scissorTest=!1,this.viewport=new Ln(0,0,e,t),this.textures=[];let r=n.count;for(let i=0;i<r;i++)this.textures[i]=new In({width:e,height:t,depth:n.depth}),this.textures[i].isRenderTargetTexture=!0,this.textures[i].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:pe,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let e=0;e<this.textures.length;e++)this.textures[e].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let r=0,i=this.textures.length;r<i;r++)this.textures[r].image.width=e,this.textures[r].image.height=t,this.textures[r].image.depth=n,this.textures[r].isData3DTexture!==!0&&(this.textures[r].isArrayTexture=this.textures[r].image.depth>1);this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let n=Object.assign({},e.textures[t].image);this.textures[t].source=new Mn(n)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null){if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture}else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:`dispose`})}},zn=class extends Rn{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},Bn=class extends In{constructor(e=null,t=1,n=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=ue,this.minFilter=ue,this.wrapR=ce,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}},Vn=class extends In{constructor(e=null,t=1,n=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=ue,this.minFilter=ue,this.wrapR=ce,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}},Hn=class e{static{this.prototype.isMatrix4=!0}constructor(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h)}set(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h){let g=this.elements;return g[0]=e,g[4]=t,g[8]=n,g[12]=r,g[1]=i,g[5]=a,g[9]=o,g[13]=s,g[2]=c,g[6]=l,g[10]=u,g[14]=d,g[3]=f,g[7]=p,g[11]=m,g[15]=h,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new e().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,n=e.elements,r=1/Un.setFromMatrixColumn(e,0).length(),i=1/Un.setFromMatrixColumn(e,1).length(),a=1/Un.setFromMatrixColumn(e,2).length();return t[0]=n[0]*r,t[1]=n[1]*r,t[2]=n[2]*r,t[3]=0,t[4]=n[4]*i,t[5]=n[5]*i,t[6]=n[6]*i,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,r=e.y,i=e.z,a=Math.cos(n),o=Math.sin(n),s=Math.cos(r),c=Math.sin(r),l=Math.cos(i),u=Math.sin(i);if(e.order===`XYZ`){let e=a*l,n=a*u,r=o*l,i=o*u;t[0]=s*l,t[4]=-s*u,t[8]=c,t[1]=n+r*c,t[5]=e-i*c,t[9]=-o*s,t[2]=i-e*c,t[6]=r+n*c,t[10]=a*s}else if(e.order===`YXZ`){let e=s*l,n=s*u,r=c*l,i=c*u;t[0]=e+i*o,t[4]=r*o-n,t[8]=a*c,t[1]=a*u,t[5]=a*l,t[9]=-o,t[2]=n*o-r,t[6]=i+e*o,t[10]=a*s}else if(e.order===`ZXY`){let e=s*l,n=s*u,r=c*l,i=c*u;t[0]=e-i*o,t[4]=-a*u,t[8]=r+n*o,t[1]=n+r*o,t[5]=a*l,t[9]=i-e*o,t[2]=-a*c,t[6]=o,t[10]=a*s}else if(e.order===`ZYX`){let e=a*l,n=a*u,r=o*l,i=o*u;t[0]=s*l,t[4]=r*c-n,t[8]=e*c+i,t[1]=s*u,t[5]=i*c+e,t[9]=n*c-r,t[2]=-c,t[6]=o*s,t[10]=a*s}else if(e.order===`YZX`){let e=a*s,n=a*c,r=o*s,i=o*c;t[0]=s*l,t[4]=i-e*u,t[8]=r*u+n,t[1]=u,t[5]=a*l,t[9]=-o*l,t[2]=-c*l,t[6]=n*u+r,t[10]=e-i*u}else if(e.order===`XZY`){let e=a*s,n=a*c,r=o*s,i=o*c;t[0]=s*l,t[4]=-u,t[8]=c*l,t[1]=e*u+i,t[5]=a*l,t[9]=n*u-r,t[2]=r*u-n,t[6]=o*l,t[10]=i*u+e}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Gn,e,Kn)}lookAt(e,t,n){let r=this.elements;return Yn.subVectors(e,t),Yn.lengthSq()===0&&(Yn.z=1),Yn.normalize(),qn.crossVectors(n,Yn),qn.lengthSq()===0&&(Math.abs(n.z)===1?Yn.x+=1e-4:Yn.z+=1e-4,Yn.normalize(),qn.crossVectors(n,Yn)),qn.normalize(),Jn.crossVectors(Yn,qn),r[0]=qn.x,r[4]=Jn.x,r[8]=Yn.x,r[1]=qn.y,r[5]=Jn.y,r[9]=Yn.y,r[2]=qn.z,r[6]=Jn.z,r[10]=Yn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,i=this.elements,a=n[0],o=n[4],s=n[8],c=n[12],l=n[1],u=n[5],d=n[9],f=n[13],p=n[2],m=n[6],h=n[10],g=n[14],_=n[3],v=n[7],y=n[11],b=n[15],x=r[0],S=r[4],C=r[8],w=r[12],T=r[1],E=r[5],D=r[9],O=r[13],k=r[2],A=r[6],j=r[10],M=r[14],N=r[3],P=r[7],F=r[11],I=r[15];return i[0]=a*x+o*T+s*k+c*N,i[4]=a*S+o*E+s*A+c*P,i[8]=a*C+o*D+s*j+c*F,i[12]=a*w+o*O+s*M+c*I,i[1]=l*x+u*T+d*k+f*N,i[5]=l*S+u*E+d*A+f*P,i[9]=l*C+u*D+d*j+f*F,i[13]=l*w+u*O+d*M+f*I,i[2]=p*x+m*T+h*k+g*N,i[6]=p*S+m*E+h*A+g*P,i[10]=p*C+m*D+h*j+g*F,i[14]=p*w+m*O+h*M+g*I,i[3]=_*x+v*T+y*k+b*N,i[7]=_*S+v*E+y*A+b*P,i[11]=_*C+v*D+y*j+b*F,i[15]=_*w+v*O+y*M+b*I,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],r=e[8],i=e[12],a=e[1],o=e[5],s=e[9],c=e[13],l=e[2],u=e[6],d=e[10],f=e[14],p=e[3],m=e[7],h=e[11],g=e[15],_=s*f-c*d,v=o*f-c*u,y=o*d-s*u,b=a*f-c*l,x=a*d-s*l,S=a*u-o*l;return t*(m*_-h*v+g*y)-n*(p*_-h*b+g*x)+r*(p*v-m*b+g*S)-i*(p*y-m*x+h*S)}determinantAffine(){let e=this.elements,t=e[0],n=e[4],r=e[8],i=e[1],a=e[5],o=e[9],s=e[2],c=e[6],l=e[10];return t*(a*l-o*c)-n*(i*l-o*s)+r*(i*c-a*s)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=t,r[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8],u=e[9],d=e[10],f=e[11],p=e[12],m=e[13],h=e[14],g=e[15],_=t*o-n*a,v=t*s-r*a,y=t*c-i*a,b=n*s-r*o,x=n*c-i*o,S=r*c-i*s,C=l*m-u*p,w=l*h-d*p,T=l*g-f*p,E=u*h-d*m,D=u*g-f*m,O=d*g-f*h,k=_*O-v*D+y*E+b*T-x*w+S*C;if(k===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let A=1/k;return e[0]=(o*O-s*D+c*E)*A,e[1]=(r*D-n*O-i*E)*A,e[2]=(m*S-h*x+g*b)*A,e[3]=(d*x-u*S-f*b)*A,e[4]=(s*T-a*O-c*w)*A,e[5]=(t*O-r*T+i*w)*A,e[6]=(h*y-p*S-g*v)*A,e[7]=(l*S-d*y+f*v)*A,e[8]=(a*D-o*T+c*C)*A,e[9]=(n*T-t*D-i*C)*A,e[10]=(p*x-m*y+g*_)*A,e[11]=(u*y-l*x-f*_)*A,e[12]=(o*w-a*E-s*C)*A,e[13]=(t*E-n*w+r*C)*A,e[14]=(m*v-p*b-h*_)*A,e[15]=(l*b-u*v+d*_)*A,this}scale(e){let t=this.elements,n=e.x,r=e.y,i=e.z;return t[0]*=n,t[4]*=r,t[8]*=i,t[1]*=n,t[5]*=r,t[9]*=i,t[2]*=n,t[6]*=r,t[10]*=i,t[3]*=n,t[7]*=r,t[11]*=i,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,r))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),r=Math.sin(t),i=1-n,a=e.x,o=e.y,s=e.z,c=i*a,l=i*o;return this.set(c*a+n,c*o-r*s,c*s+r*o,0,c*o+r*s,l*o+n,l*s-r*a,0,c*s-r*o,l*s+r*a,i*s*s+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,r,i,a){return this.set(1,n,i,0,e,1,a,0,t,r,1,0,0,0,0,1),this}compose(e,t,n){let r=this.elements,i=t._x,a=t._y,o=t._z,s=t._w,c=i+i,l=a+a,u=o+o,d=i*c,f=i*l,p=i*u,m=a*l,h=a*u,g=o*u,_=s*c,v=s*l,y=s*u,b=n.x,x=n.y,S=n.z;return r[0]=(1-(m+g))*b,r[1]=(f+y)*b,r[2]=(p-v)*b,r[3]=0,r[4]=(f-y)*x,r[5]=(1-(d+g))*x,r[6]=(h+_)*x,r[7]=0,r[8]=(p+v)*S,r[9]=(h-_)*S,r[10]=(1-(d+m))*S,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,t,n){let r=this.elements;e.x=r[12],e.y=r[13],e.z=r[14];let i=this.determinantAffine();if(i===0)return n.set(1,1,1),t.identity(),this;let a=Un.set(r[0],r[1],r[2]).length(),o=Un.set(r[4],r[5],r[6]).length(),s=Un.set(r[8],r[9],r[10]).length();i<0&&(a=-a),Wn.copy(this);let c=1/a,l=1/o,u=1/s;return Wn.elements[0]*=c,Wn.elements[1]*=c,Wn.elements[2]*=c,Wn.elements[4]*=l,Wn.elements[5]*=l,Wn.elements[6]*=l,Wn.elements[8]*=u,Wn.elements[9]*=u,Wn.elements[10]*=u,t.setFromRotationMatrix(Wn),n.x=a,n.y=o,n.z=s,this}makePerspective(e,t,n,r,i,a,o=Nt,s=!1){let c=this.elements,l=2*i/(t-e),u=2*i/(n-r),d=(t+e)/(t-e),f=(n+r)/(n-r),p,m;if(s)p=i/(a-i),m=a*i/(a-i);else if(o===2e3)p=-(a+i)/(a-i),m=-2*a*i/(a-i);else if(o===2001)p=-a/(a-i),m=-a*i/(a-i);else throw Error(`THREE.Matrix4.makePerspective(): Invalid coordinate system: `+o);return c[0]=l,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=u,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=m,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,r,i,a,o=Nt,s=!1){let c=this.elements,l=2/(t-e),u=2/(n-r),d=-(t+e)/(t-e),f=-(n+r)/(n-r),p,m;if(s)p=1/(a-i),m=a/(a-i);else if(o===2e3)p=-2/(a-i),m=-(a+i)/(a-i);else if(o===2001)p=-1/(a-i),m=-i/(a-i);else throw Error(`THREE.Matrix4.makeOrthographic(): Invalid coordinate system: `+o);return c[0]=l,c[4]=0,c[8]=0,c[12]=d,c[1]=0,c[5]=u,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=p,c[14]=m,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let e=0;e<16;e++)if(t[e]!==n[e])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},Un=new K,Wn=new Hn,Gn=new K(0,0,0),Kn=new K(1,1,1),qn=new K,Jn=new K,Yn=new K,Xn=new Hn,Zn=new vn,Qn=class e{constructor(t=0,n=0,r=0,i=e.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=n,this._z=r,this._order=i}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,r=this._order){return this._x=e,this._y=t,this._z=n,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let r=e.elements,i=r[0],a=r[4],o=r[8],s=r[1],c=r[5],l=r[9],u=r[2],d=r[6],f=r[10];switch(t){case`XYZ`:this._y=Math.asin(U(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-l,f),this._z=Math.atan2(-a,i)):(this._x=Math.atan2(d,c),this._z=0);break;case`YXZ`:this._x=Math.asin(-U(l,-1,1)),Math.abs(l)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(s,c)):(this._y=Math.atan2(-u,i),this._z=0);break;case`ZXY`:this._x=Math.asin(U(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(s,i));break;case`ZYX`:this._y=Math.asin(-U(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(s,i)):(this._x=0,this._z=Math.atan2(-a,c));break;case`YZX`:this._z=Math.asin(U(s,-1,1)),Math.abs(s)<.9999999?(this._x=Math.atan2(-l,c),this._y=Math.atan2(-u,i)):(this._x=0,this._y=Math.atan2(o,f));break;case`XZY`:this._z=Math.asin(-U(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(o,i)):(this._x=Math.atan2(-l,f),this._y=0);break;default:V(`Euler: .setFromRotationMatrix() encountered an unknown order: `+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return Xn.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Xn,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Zn.setFromEuler(this),this.setFromQuaternion(Zn,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Qn.DEFAULT_ORDER=`XYZ`;var $n=class{constructor(){this.mask=1}set(e){this.mask=1<<e>>>0}enable(e){this.mask|=1<<e}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e}disable(e){this.mask&=~(1<<e)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return!!(this.mask&1<<e)}},er=0,tr=new K,nr=new vn,rr=new Hn,ir=new K,ar=new K,or=new K,sr=new vn,cr=new K(1,0,0),lr=new K(0,1,0),ur=new K(0,0,1),dr={type:`added`},fr={type:`removed`},pr={type:`childadded`,child:null},mr={type:`childremoved`,child:null},hr=class e extends Wt{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:er++}),this.uuid=Yt(),this.name=``,this.type=`Object3D`,this.parent=null,this.children=[],this.up=e.DEFAULT_UP.clone();let t=new K,n=new Qn,r=new vn,i=new K(1,1,1);function a(){r.setFromEuler(n,!1)}function o(){n.setFromQuaternion(r,void 0,!1)}n._onChange(a),r._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:n},quaternion:{configurable:!0,enumerable:!0,value:r},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new Hn},normalMatrix:{value:new xn}}),this.matrix=new Hn,this.matrixWorld=new Hn,this.matrixAutoUpdate=e.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=e.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new $n,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return nr.setFromAxisAngle(e,t),this.quaternion.multiply(nr),this}rotateOnWorldAxis(e,t){return nr.setFromAxisAngle(e,t),this.quaternion.premultiply(nr),this}rotateX(e){return this.rotateOnAxis(cr,e)}rotateY(e){return this.rotateOnAxis(lr,e)}rotateZ(e){return this.rotateOnAxis(ur,e)}translateOnAxis(e,t){return tr.copy(e).applyQuaternion(this.quaternion),this.position.add(tr.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(cr,e)}translateY(e){return this.translateOnAxis(lr,e)}translateZ(e){return this.translateOnAxis(ur,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(rr.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?ir.copy(e):ir.set(e,t,n);let r=this.parent;this.updateWorldMatrix(!0,!1),ar.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?rr.lookAt(ar,ir,this.up):rr.lookAt(ir,ar,this.up),this.quaternion.setFromRotationMatrix(rr),r&&(rr.extractRotation(r.matrixWorld),nr.setFromRotationMatrix(rr),this.quaternion.premultiply(nr.invert()))}add(e){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return e===this?(H(`Object3D.add: object can't be added as a child of itself.`,e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(dr),pr.child=e,this.dispatchEvent(pr),pr.child=null):H(`Object3D.add: object not an instance of THREE.Object3D.`,e),this)}remove(e){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.remove(arguments[e]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(fr),mr.child=e,this.dispatchEvent(mr),mr.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),rr.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),rr.multiply(e.parent.matrixWorld)),e.applyMatrix4(rr),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(dr),pr.child=e,this.dispatchEvent(pr),pr.child=null,this}getObjectById(e){return this.getObjectByProperty(`id`,e)}getObjectByName(e){return this.getObjectByProperty(`name`,e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,r=this.children.length;n<r;n++){let r=this.children[n].getObjectByProperty(e,t);if(r!==void 0)return r}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let r=this.children;for(let i=0,a=r.length;i<a;i++)r[i].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ar,e,or),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ar,sr,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,n=e.y,r=e.z,i=this.matrix.elements;i[12]+=t-i[0]*t-i[4]*n-i[8]*r,i[13]+=n-i[1]*t-i[5]*n-i[9]*r,i[14]+=r-i[2]*t-i[6]*n-i[10]*r}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){let r=this.parent;if(e===!0&&r!==null&&r.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){let e=this.children;for(let t=0,r=e.length;t<r;t++)e[t].updateWorldMatrix(!1,!0,n)}}toJSON(e){let t=e===void 0||typeof e==`string`,n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:`Object`,generator:`Object3D.toJSON`});let r={};r.uuid=this.uuid,r.type=this.type,r.name=this.name,r.castShadow=this.castShadow,r.receiveShadow=this.receiveShadow,r.visible=this.visible,r.frustumCulled=this.frustumCulled,r.renderOrder=this.renderOrder,r.static=this.static,r.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.pivot!==null&&(r.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(r.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(r.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(r.type=`InstancedMesh`,r.count=this.count,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(r.type=`BatchedMesh`,r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.geometryInfo=this._geometryInfo.map(e=>({...e,boundingBox:e.boundingBox?e.boundingBox.toJSON():void 0,boundingSphere:e.boundingSphere?e.boundingSphere.toJSON():void 0})),r.instanceInfo=this._instanceInfo.map(e=>({...e})),r.availableInstanceIds=this._availableInstanceIds.slice(),r.availableGeometryIds=this._availableGeometryIds.slice(),r.nextIndexStart=this._nextIndexStart,r.nextVertexStart=this._nextVertexStart,r.geometryCount=this._geometryCount,r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.matricesTexture=this._matricesTexture.toJSON(e),r.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(r.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(r.boundingBox=this.boundingBox.toJSON()));function i(t,n){return t[n.uuid]===void 0&&(t[n.uuid]=n.toJSON(e)),n.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=i(e.geometries,this.geometry);let t=this.geometry.parameters;if(t!==void 0&&t.shapes!==void 0){let n=t.shapes;if(Array.isArray(n))for(let t=0,r=n.length;t<r;t++){let r=n[t];i(e.shapes,r)}else i(e.shapes,n)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(i(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0){if(Array.isArray(this.material)){let t=[];for(let n=0,r=this.material.length;n<r;n++)t.push(i(e.materials,this.material[n]));r.material=t}else r.material=i(e.materials,this.material)}if(this.children.length>0){r.children=[];for(let t=0;t<this.children.length;t++)r.children.push(this.children[t].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let t=0;t<this.animations.length;t++){let n=this.animations[t];r.animations.push(i(e.animations,n))}}if(t){let t=a(e.geometries),r=a(e.materials),i=a(e.textures),o=a(e.images),s=a(e.shapes),c=a(e.skeletons),l=a(e.animations),u=a(e.nodes);t.length>0&&(n.geometries=t),r.length>0&&(n.materials=r),i.length>0&&(n.textures=i),o.length>0&&(n.images=o),s.length>0&&(n.shapes=s),c.length>0&&(n.skeletons=c),l.length>0&&(n.animations=l),u.length>0&&(n.nodes=u)}return n.object=r,n;function a(e){let t=[];for(let n in e){let r=e[n];delete r.metadata,t.push(r)}return t}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot===null?null:e.pivot.clone(),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let t=0;t<e.children.length;t++){let n=e.children[t];this.add(n.clone())}return this}dispose(){this.dispatchEvent({type:`dispose`})}};hr.DEFAULT_UP=new K(0,1,0),hr.DEFAULT_MATRIX_AUTO_UPDATE=!0,hr.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var gr=class extends hr{constructor(){super(),this.isGroup=!0,this.type=`Group`}},_r={type:`move`},vr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new gr,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new gr,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new K,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new K),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new gr,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new K,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new K,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:`connected`,data:e}),this}disconnect(e){return this.dispatchEvent({type:`disconnected`,data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let r=null,i=null,a=null,o=this._targetRay,s=this._grip,c=this._hand;if(e&&t.session.visibilityState!==`visible-blurred`){if(c&&e.hand){a=!0;for(let r of e.hand.values()){let e=t.getJointPose(r,n),i=this._getHandJoint(c,r);e!==null&&(i.matrix.fromArray(e.transform.matrix),i.matrix.decompose(i.position,i.quaternion,i.scale),i.matrixWorldNeedsUpdate=!0,i.jointRadius=e.radius),i.visible=e!==null}let r=c.joints[`index-finger-tip`],i=c.joints[`thumb-tip`],o=r.position.distanceTo(i.position);c.inputState.pinching&&o>.025?(c.inputState.pinching=!1,this.dispatchEvent({type:`pinchend`,handedness:e.handedness,target:this})):!c.inputState.pinching&&o<=.015&&(c.inputState.pinching=!0,this.dispatchEvent({type:`pinchstart`,handedness:e.handedness,target:this}))}else s!==null&&e.gripSpace&&(i=t.getPose(e.gripSpace,n),i!==null&&(s.matrix.fromArray(i.transform.matrix),s.matrix.decompose(s.position,s.quaternion,s.scale),s.matrixWorldNeedsUpdate=!0,i.linearVelocity?(s.hasLinearVelocity=!0,s.linearVelocity.copy(i.linearVelocity)):s.hasLinearVelocity=!1,i.angularVelocity?(s.hasAngularVelocity=!0,s.angularVelocity.copy(i.angularVelocity)):s.hasAngularVelocity=!1,s.eventsEnabled&&s.dispatchEvent({type:`gripUpdated`,data:e,target:this})));o!==null&&(r=t.getPose(e.targetRaySpace,n),r===null&&i!==null&&(r=i),r!==null&&(o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,r.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(r.linearVelocity)):o.hasLinearVelocity=!1,r.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(r.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(_r)))}return o!==null&&(o.visible=r!==null),s!==null&&(s.visible=i!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new gr;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},yr={aliceblue:0xf0f8ff,antiquewhite:0xfaebd7,aqua:65535,aquamarine:8388564,azure:0xf0ffff,beige:0xf5f5dc,bisque:0xffe4c4,black:0,blanchedalmond:0xffebcd,blue:255,blueviolet:9055202,brown:0xa52a2a,burlywood:0xdeb887,cadetblue:6266528,chartreuse:8388352,chocolate:0xd2691e,coral:0xff7f50,cornflowerblue:6591981,cornsilk:0xfff8dc,crimson:0xdc143c,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:0xb8860b,darkgray:0xa9a9a9,darkgreen:25600,darkgrey:0xa9a9a9,darkkhaki:0xbdb76b,darkmagenta:9109643,darkolivegreen:5597999,darkorange:0xff8c00,darkorchid:0x9932cc,darkred:9109504,darksalmon:0xe9967a,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:0xff1493,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:0xb22222,floralwhite:0xfffaf0,forestgreen:2263842,fuchsia:0xff00ff,gainsboro:0xdcdcdc,ghostwhite:0xf8f8ff,gold:0xffd700,goldenrod:0xdaa520,gray:8421504,green:32768,greenyellow:0xadff2f,grey:8421504,honeydew:0xf0fff0,hotpink:0xff69b4,indianred:0xcd5c5c,indigo:4915330,ivory:0xfffff0,khaki:0xf0e68c,lavender:0xe6e6fa,lavenderblush:0xfff0f5,lawngreen:8190976,lemonchiffon:0xfffacd,lightblue:0xadd8e6,lightcoral:0xf08080,lightcyan:0xe0ffff,lightgoldenrodyellow:0xfafad2,lightgray:0xd3d3d3,lightgreen:9498256,lightgrey:0xd3d3d3,lightpink:0xffb6c1,lightsalmon:0xffa07a,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:0xb0c4de,lightyellow:0xffffe0,lime:65280,limegreen:3329330,linen:0xfaf0e6,magenta:0xff00ff,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:0xba55d3,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:0xc71585,midnightblue:1644912,mintcream:0xf5fffa,mistyrose:0xffe4e1,moccasin:0xffe4b5,navajowhite:0xffdead,navy:128,oldlace:0xfdf5e6,olive:8421376,olivedrab:7048739,orange:0xffa500,orangered:0xff4500,orchid:0xda70d6,palegoldenrod:0xeee8aa,palegreen:0x98fb98,paleturquoise:0xafeeee,palevioletred:0xdb7093,papayawhip:0xffefd5,peachpuff:0xffdab9,peru:0xcd853f,pink:0xffc0cb,plum:0xdda0dd,powderblue:0xb0e0e6,purple:8388736,rebeccapurple:6697881,red:0xff0000,rosybrown:0xbc8f8f,royalblue:4286945,saddlebrown:9127187,salmon:0xfa8072,sandybrown:0xf4a460,seagreen:3050327,seashell:0xfff5ee,sienna:0xa0522d,silver:0xc0c0c0,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:0xfffafa,springgreen:65407,steelblue:4620980,tan:0xd2b48c,teal:32896,thistle:0xd8bfd8,tomato:0xff6347,turquoise:4251856,violet:0xee82ee,wheat:0xf5deb3,white:0xffffff,whitesmoke:0xf5f5f5,yellow:0xffff00,yellowgreen:0x9acd32},br={h:0,s:0,l:0},xr={h:0,s:0,l:0};function Sr(e,t,n){return n<0&&(n+=1),n>1&&--n,n<1/6?e+(t-e)*6*n:n<.5?t:n<2/3?e+(t-e)*6*(2/3-n):e}var q=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let t=e;t&&t.isColor?this.copy(t):typeof t==`number`?this.setHex(t):typeof t==`string`&&this.setStyle(t)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Et){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,En.colorSpaceToWorking(this,t),this}setRGB(e,t,n,r=En.workingColorSpace){return this.r=e,this.g=t,this.b=n,En.colorSpaceToWorking(this,r),this}setHSL(e,t,n,r=En.workingColorSpace){if(e=Xt(e,1),t=U(t,0,1),n=U(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,i=2*n-r;this.r=Sr(i,r,e+1/3),this.g=Sr(i,r,e),this.b=Sr(i,r,e-1/3)}return En.colorSpaceToWorking(this,r),this}setStyle(e,t=Et){function n(t){t!==void 0&&parseFloat(t)<1&&V(`Color: Alpha component of `+e+` will be ignored.`)}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let i,a=r[1],o=r[2];switch(a){case`rgb`:case`rgba`:if(i=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(i[4]),this.setRGB(Math.min(255,parseInt(i[1],10))/255,Math.min(255,parseInt(i[2],10))/255,Math.min(255,parseInt(i[3],10))/255,t);if(i=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(i[4]),this.setRGB(Math.min(100,parseFloat(i[1]))/100,Math.min(100,parseFloat(i[2]))/100,Math.min(100,parseFloat(i[3]))/100,t);break;case`hsl`:case`hsla`:if(i=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(i[4]),this.setHSL(parseFloat(i[1])/360,parseFloat(i[2])/100,parseFloat(i[3])/100,t);break;default:V(`Color: Unknown color model `+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){let n=r[1],i=n.length;if(i===3)return this.setRGB(parseInt(n.charAt(0),16)/15,parseInt(n.charAt(1),16)/15,parseInt(n.charAt(2),16)/15,t);if(i===6)return this.setHex(parseInt(n,16),t);V(`Color: Invalid hex color `+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Et){let n=yr[e.toLowerCase()];return n===void 0?V(`Color: Unknown color `+e):this.setHex(n,t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Dn(e.r),this.g=Dn(e.g),this.b=Dn(e.b),this}copyLinearToSRGB(e){return this.r=On(e.r),this.g=On(e.g),this.b=On(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Et){return En.workingToColorSpace(Cr.copy(this),e),Math.round(U(Cr.r*255,0,255))*65536+Math.round(U(Cr.g*255,0,255))*256+Math.round(U(Cr.b*255,0,255))}getHexString(e=Et){return(`000000`+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=En.workingColorSpace){En.workingToColorSpace(Cr.copy(this),t);let n=Cr.r,r=Cr.g,i=Cr.b,a=Math.max(n,r,i),o=Math.min(n,r,i),s,c,l=(o+a)/2;if(o===a)s=0,c=0;else{let e=a-o;switch(c=l<=.5?e/(a+o):e/(2-a-o),a){case n:s=(r-i)/e+(r<i?6:0);break;case r:s=(i-n)/e+2;break;case i:s=(n-r)/e+4}s/=6}return e.h=s,e.s=c,e.l=l,e}getRGB(e,t=En.workingColorSpace){return En.workingToColorSpace(Cr.copy(this),t),e.r=Cr.r,e.g=Cr.g,e.b=Cr.b,e}getStyle(e=Et){En.workingToColorSpace(Cr.copy(this),e);let t=Cr.r,n=Cr.g,r=Cr.b;return e===`srgb`?`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(r*255)})`:`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${r.toFixed(3)})`}offsetHSL(e,t,n){return this.getHSL(br),this.setHSL(br.h+e,br.s+t,br.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(br),e.getHSL(xr);let n=Qt(br.h,xr.h,t),r=Qt(br.s,xr.s,t),i=Qt(br.l,xr.l,t);return this.setHSL(n,r,i),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,r=this.b,i=e.elements;return this.r=i[0]*t+i[3]*n+i[6]*r,this.g=i[1]*t+i[4]*n+i[7]*r,this.b=i[2]*t+i[5]*n+i[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Cr=new q;q.NAMES=yr;var wr=class extends hr{constructor(){super(),this.isScene=!0,this.type=`Scene`,this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Qn,this.environmentIntensity=1,this.environmentRotation=new Qn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`,{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background===null?null:e.background.clone(),this.environment=e.environment===null?null:e.environment.clone(),this.fog=e.fog===null?null:e.fog.clone(),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial===null?null:e.overrideMaterial.clone(),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},Tr=new K,Er=new K,Dr=new K,Or=new K,kr=new K,Ar=new K,jr=new K,Mr=new K,Nr=new K,Pr=new K,Fr=new Ln,Ir=new Ln,Lr=new Ln,Rr=class e{constructor(e=new K,t=new K,n=new K){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,r){r.subVectors(n,t),Tr.subVectors(e,t),r.cross(Tr);let i=r.lengthSq();return i>0?r.multiplyScalar(1/Math.sqrt(i)):r.set(0,0,0)}static getBarycoord(e,t,n,r,i){Tr.subVectors(r,t),Er.subVectors(n,t),Dr.subVectors(e,t);let a=Tr.dot(Tr),o=Tr.dot(Er),s=Tr.dot(Dr),c=Er.dot(Er),l=Er.dot(Dr),u=a*c-o*o;if(u===0)return i.set(0,0,0),null;let d=1/u,f=(c*s-o*l)*d,p=(a*l-o*s)*d;return i.set(1-f-p,p,f)}static containsPoint(e,t,n,r){return this.getBarycoord(e,t,n,r,Or)!==null&&Or.x>=0&&Or.y>=0&&Or.x+Or.y<=1}static getInterpolation(e,t,n,r,i,a,o,s){return this.getBarycoord(e,t,n,r,Or)===null?(s.x=0,s.y=0,`z`in s&&(s.z=0),`w`in s&&(s.w=0),null):(s.setScalar(0),s.addScaledVector(i,Or.x),s.addScaledVector(a,Or.y),s.addScaledVector(o,Or.z),s)}static getInterpolatedAttribute(e,t,n,r,i,a){return Fr.setScalar(0),Ir.setScalar(0),Lr.setScalar(0),Fr.fromBufferAttribute(e,t),Ir.fromBufferAttribute(e,n),Lr.fromBufferAttribute(e,r),a.setScalar(0),a.addScaledVector(Fr,i.x),a.addScaledVector(Ir,i.y),a.addScaledVector(Lr,i.z),a}static isFrontFacing(e,t,n,r){return Tr.subVectors(n,t),Er.subVectors(e,t),Tr.cross(Er).dot(r)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,r){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,t,n,r){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Tr.subVectors(this.c,this.b),Er.subVectors(this.a,this.b),Tr.cross(Er).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return e.getNormal(this.a,this.b,this.c,t)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,n){return e.getBarycoord(t,this.a,this.b,this.c,n)}getInterpolation(t,n,r,i,a){return e.getInterpolation(t,this.a,this.b,this.c,n,r,i,a)}containsPoint(t){return e.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return e.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,r=this.b,i=this.c,a,o;kr.subVectors(r,n),Ar.subVectors(i,n),Mr.subVectors(e,n);let s=kr.dot(Mr),c=Ar.dot(Mr);if(s<=0&&c<=0)return t.copy(n);Nr.subVectors(e,r);let l=kr.dot(Nr),u=Ar.dot(Nr);if(l>=0&&u<=l)return t.copy(r);let d=s*u-l*c;if(d<=0&&s>=0&&l<=0&&s-l>0)return a=s/(s-l),t.copy(n).addScaledVector(kr,a);Pr.subVectors(e,i);let f=kr.dot(Pr),p=Ar.dot(Pr);if(p>=0&&f<=p)return t.copy(i);let m=f*c-s*p;if(m<=0&&c>=0&&p<=0)return o=c/(c-p),t.copy(n).addScaledVector(Ar,o);let h=l*p-f*u;if(h<=0&&u-l>=0&&f-p>=0)return jr.subVectors(i,r),o=(u-l)/(u-l+(f-p)),t.copy(r).addScaledVector(jr,o);let g=1/(h+m+d);return a=m*g,o=d*g,t.copy(n).addScaledVector(kr,a).addScaledVector(Ar,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},zr=class{constructor(e=new K(1/0,1/0,1/0),t=new K(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(Vr.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(Vr.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=Vr.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute(`position`);if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let t=0,n=r.count;t<n;t++)e.isMesh===!0?e.getVertexPosition(t,Vr):Vr.fromBufferAttribute(r,t),Vr.applyMatrix4(e.matrixWorld),this.expandByPoint(Vr);else e.boundingBox===void 0?(n.boundingBox===null&&n.computeBoundingBox(),Hr.copy(n.boundingBox)):(e.boundingBox===null&&e.computeBoundingBox(),Hr.copy(e.boundingBox)),Hr.applyMatrix4(e.matrixWorld),this.union(Hr)}let r=e.children;for(let e=0,n=r.length;e<n;e++)this.expandByObject(r[e],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Vr),Vr.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Yr),Xr.subVectors(this.max,Yr),Ur.subVectors(e.a,Yr),Wr.subVectors(e.b,Yr),Gr.subVectors(e.c,Yr),Kr.subVectors(Wr,Ur),qr.subVectors(Gr,Wr),Jr.subVectors(Ur,Gr);let t=[0,-Kr.z,Kr.y,0,-qr.z,qr.y,0,-Jr.z,Jr.y,Kr.z,0,-Kr.x,qr.z,0,-qr.x,Jr.z,0,-Jr.x,-Kr.y,Kr.x,0,-qr.y,qr.x,0,-Jr.y,Jr.x,0];return!$r(t,Ur,Wr,Gr,Xr)||(t=[1,0,0,0,1,0,0,0,1],!$r(t,Ur,Wr,Gr,Xr))?!1:(Zr.crossVectors(Kr,qr),t=[Zr.x,Zr.y,Zr.z],$r(t,Ur,Wr,Gr,Xr))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Vr).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Vr).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()||(Br[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Br[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Br[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Br[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Br[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Br[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Br[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Br[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Br)),this}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},Br=[new K,new K,new K,new K,new K,new K,new K,new K],Vr=new K,Hr=new zr,Ur=new K,Wr=new K,Gr=new K,Kr=new K,qr=new K,Jr=new K,Yr=new K,Xr=new K,Zr=new K,Qr=new K;function $r(e,t,n,r,i){for(let a=0,o=e.length-3;a<=o;a+=3){Qr.fromArray(e,a);let o=i.x*Math.abs(Qr.x)+i.y*Math.abs(Qr.y)+i.z*Math.abs(Qr.z),s=t.dot(Qr),c=n.dot(Qr),l=r.dot(Qr);if(Math.max(-Math.max(s,c,l),Math.min(s,c,l))>o)return!1}return!0}var ei=new K,ti=new G,ni=0,ri=class extends Wt{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw TypeError(`THREE.BufferAttribute: array should be a Typed Array.`);this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:ni++}),this.name=``,this.array=e,this.itemSize=t,this.count=e===void 0?0:e.length/t,this.normalized=n,this.usage=jt,this.updateRanges=[],this.gpuType=Se,this.version=0,this._normalizationScale=e===void 0?void 0:mn(e)}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let r=0,i=this.itemSize;r<i;r++)this.array[e+r]=t.array[n+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)ti.fromBufferAttribute(this,t),ti.applyMatrix3(e),this.setXY(t,ti.x,ti.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)ei.fromBufferAttribute(this,t),ei.applyMatrix3(e),this.setXYZ(t,ei.x,ei.y,ei.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)ei.fromBufferAttribute(this,t),ei.applyMatrix4(e),this.setXYZ(t,ei.x,ei.y,ei.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)ei.fromBufferAttribute(this,t),ei.applyNormalMatrix(e),this.setXYZ(t,ei.x,ei.y,ei.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)ei.fromBufferAttribute(this,t),ei.transformDirection(e),this.setXYZ(t,ei.x,ei.y,ei.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this}setXYZW(e,t,n,r,i){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r),i=this._normalize(i)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this.array[e+3]=i,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:`dispose`})}_denormalize(e){let t=this._normalizationScale;return t===void 0?hn(e,this.array):Math.max(e/t,-1)}_normalize(e){let t=this._normalizationScale;return t===void 0?gn(e,this.array):Math.round(e*t)}},ii=class extends ri{constructor(e,t,n){super(new Uint16Array(e),t,n)}},ai=class extends ri{constructor(e,t,n){super(new Uint32Array(e),t,n)}},oi=class extends ri{constructor(e,t,n){super(new Float32Array(e),t,n)}},si=new zr,ci=new K,li=new K,ui=class{constructor(e=new K,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t===void 0?si.setFromPoints(e).getCenter(n):n.copy(t);let r=0;for(let t=0,i=e.length;t<i;t++)r=Math.max(r,n.distanceToSquared(e[t]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius*=e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;ci.subVectors(e,this.center);let t=ci.lengthSq();if(t>this.radius*this.radius){let e=Math.sqrt(t),n=(e-this.radius)*.5;this.center.addScaledVector(ci,n/e),this.radius+=n}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(li.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(ci.copy(e.center).add(li)),this.expandByPoint(ci.copy(e.center).sub(li))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},di=0,fi=new Hn,pi=new hr,mi=new K,hi=new zr,gi=new zr,_i=new K,vi=class e extends Wt{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:di++}),this.uuid=Yt(),this.name=``,this.type=`BufferGeometry`,this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return this.index=Array.isArray(e)?new(Pt(e)?ai:ii)(e,1):e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let t=new xn().getNormalMatrix(e);n.applyNormalMatrix(t),n.needsUpdate=!0}let r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return fi.makeRotationFromQuaternion(e),this.applyMatrix4(fi),this}rotateX(e){return fi.makeRotationX(e),this.applyMatrix4(fi),this}rotateY(e){return fi.makeRotationY(e),this.applyMatrix4(fi),this}rotateZ(e){return fi.makeRotationZ(e),this.applyMatrix4(fi),this}translate(e,t,n){return fi.makeTranslation(e,t,n),this.applyMatrix4(fi),this}scale(e,t,n){return fi.makeScale(e,t,n),this.applyMatrix4(fi),this}lookAt(e){return pi.lookAt(e),pi.updateMatrix(),this.applyMatrix4(pi.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(mi).negate(),this.translate(mi.x,mi.y,mi.z),this}setFromPoints(e){let t=this.getAttribute(`position`);if(t===void 0){let t=[];for(let n=0,r=e.length;n<r;n++){let r=e[n];t.push(r.x,r.y,r.z||0)}this.setAttribute(`position`,new oi(t,3))}else{let n=Math.min(e.length,t.count);for(let r=0;r<n;r++){let n=e[r];t.setXYZ(r,n.x,n.y,n.z||0)}e.length>t.count&&V(`BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry.`),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new zr);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute)H(`BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.`,this),this.boundingBox.set(new K(-1/0,-1/0,-1/0),new K(1/0,1/0,1/0));else{if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let e=0,n=t.length;e<n;e++){let n=t[e];hi.setFromBufferAttribute(n),this.morphTargetsRelative?(_i.addVectors(this.boundingBox.min,hi.min),this.boundingBox.expandByPoint(_i),_i.addVectors(this.boundingBox.max,hi.max),this.boundingBox.expandByPoint(_i)):(this.boundingBox.expandByPoint(hi.min),this.boundingBox.expandByPoint(hi.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&H(`BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.`,this)}}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new ui);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute)H(`BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.`,this),this.boundingSphere.set(new K,1/0);else if(e){let n=this.boundingSphere.center;if(hi.setFromBufferAttribute(e),t)for(let e=0,n=t.length;e<n;e++){let n=t[e];gi.setFromBufferAttribute(n),this.morphTargetsRelative?(_i.addVectors(hi.min,gi.min),hi.expandByPoint(_i),_i.addVectors(hi.max,gi.max),hi.expandByPoint(_i)):(hi.expandByPoint(gi.min),hi.expandByPoint(gi.max))}hi.getCenter(n);let r=0;for(let t=0,i=e.count;t<i;t++)_i.fromBufferAttribute(e,t),r=Math.max(r,n.distanceToSquared(_i));if(t)for(let i=0,a=t.length;i<a;i++){let a=t[i],o=this.morphTargetsRelative;for(let t=0,i=a.count;t<i;t++)_i.fromBufferAttribute(a,t),o&&(mi.fromBufferAttribute(e,t),_i.add(mi)),r=Math.max(r,n.distanceToSquared(_i))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&H(`BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.`,this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){H(`BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)`);return}let n=t.position,r=t.normal,i=t.uv,a=this.getAttribute(`tangent`);(a===void 0||a.count!==n.count)&&(a=new ri(new Float32Array(4*n.count),4),this.setAttribute(`tangent`,a));let o=[],s=[],c=new Uint8Array(n.count);for(let e=0;e<n.count;e++)o[e]=new K,s[e]=new K;let l=new K,u=new K,d=new K,f=new G,p=new G,m=new G,h=new K,g=new K;function _(e,t,r){c[e]=c[t]=c[r]=1,l.fromBufferAttribute(n,e),u.fromBufferAttribute(n,t),d.fromBufferAttribute(n,r),f.fromBufferAttribute(i,e),p.fromBufferAttribute(i,t),m.fromBufferAttribute(i,r),u.sub(l),d.sub(l),p.sub(f),m.sub(f);let a=1/(p.x*m.y-m.x*p.y);isFinite(a)&&(h.copy(u).multiplyScalar(m.y).addScaledVector(d,-p.y).multiplyScalar(a),g.copy(d).multiplyScalar(p.x).addScaledVector(u,-m.x).multiplyScalar(a),o[e].add(h),o[t].add(h),o[r].add(h),s[e].add(g),s[t].add(g),s[r].add(g))}let v=this.groups;v.length===0&&(v=[{start:0,count:e.count}]);for(let t=0,n=v.length;t<n;++t){let n=v[t],r=n.start,i=n.count;for(let t=r,n=r+i;t<n;t+=3)_(e.getX(t+0),e.getX(t+1),e.getX(t+2))}let y=new K,b=new K,x=new K,S=new K;function C(e){x.fromBufferAttribute(r,e),S.copy(x);let t=o[e];y.copy(t),y.sub(x.multiplyScalar(x.dot(t))).normalize(),b.crossVectors(S,t);let n=b.dot(s[e])<0?-1:1;a.setXYZW(e,y.x,y.y,y.z,n)}for(let e=0,t=n.count;e<t;++e)c[e]&&C(e);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute(`position`);if(t!==void 0){let n=this.getAttribute(`normal`);if(n===void 0||n.count!==t.count)n=new ri(new Float32Array(t.count*3),3),this.setAttribute(`normal`,n);else for(let e=0,t=n.count;e<t;e++)n.setXYZ(e,0,0,0);let r=new K,i=new K,a=new K,o=new K,s=new K,c=new K,l=new K,u=new K;if(e)for(let d=0,f=e.count;d<f;d+=3){let f=e.getX(d+0),p=e.getX(d+1),m=e.getX(d+2);r.fromBufferAttribute(t,f),i.fromBufferAttribute(t,p),a.fromBufferAttribute(t,m),l.subVectors(a,i),u.subVectors(r,i),l.cross(u),o.fromBufferAttribute(n,f),s.fromBufferAttribute(n,p),c.fromBufferAttribute(n,m),o.add(l),s.add(l),c.add(l),n.setXYZ(f,o.x,o.y,o.z),n.setXYZ(p,s.x,s.y,s.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let e=0,o=t.count;e<o;e+=3)r.fromBufferAttribute(t,e+0),i.fromBufferAttribute(t,e+1),a.fromBufferAttribute(t,e+2),l.subVectors(a,i),u.subVectors(r,i),l.cross(u),n.setXYZ(e+0,l.x,l.y,l.z),n.setXYZ(e+1,l.x,l.y,l.z),n.setXYZ(e+2,l.x,l.y,l.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)_i.fromBufferAttribute(e,t),_i.normalize(),e.setXYZ(t,_i.x,_i.y,_i.z)}toNonIndexed(){function t(e,t){let n=e.array,r=e.itemSize,i=e.normalized,a=new n.constructor(t.length*r),o=0,s=0;for(let i=0,c=t.length;i<c;i++){o=e.isInterleavedBufferAttribute?t[i]*e.data.stride+e.offset:t[i]*r;for(let e=0;e<r;e++)a[s++]=n[o++]}return new ri(a,r,i)}if(this.index===null)return V(`BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed.`),this;let n=new e,r=this.index.array,i=this.attributes;for(let e in i){let a=t(i[e],r);n.setAttribute(e,a)}let a=this.morphAttributes;for(let e in a){let i=[],o=a[e];for(let e=0,n=o.length;e<n;e++){let n=t(o[e],r);i.push(n)}n.morphAttributes[e]=i}n.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let e=0,t=o.length;e<t;e++){let t=o[e];n.addGroup(t.start,t.count,t.materialIndex)}return n}toJSON(){let e={metadata:{version:4.7,type:`BufferGeometry`,generator:`BufferGeometry.toJSON`}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?`BufferGeometry`:this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let t=this.parameters;for(let n in t)t[n]!==void 0&&(e[n]=t[n]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let t in n){let r=n[t];e.data.attributes[t]=r.toJSON(e.data)}let r={},i=!1;for(let t in this.morphAttributes){let n=this.morphAttributes[t],a=[];for(let t=0,r=n.length;t<r;t++){let r=n[t];a.push(r.toJSON(e.data))}a.length>0&&(r[t]=a,i=!0)}i&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let r=e.attributes;for(let e in r){let n=r[e];this.setAttribute(e,n.clone(t))}let i=e.morphAttributes;for(let e in i){let n=[],r=i[e];for(let e=0,i=r.length;e<i;e++)n.push(r[e].clone(t));this.morphAttributes[e]=n}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let e=0,t=a.length;e<t;e++){let t=a[e];this.addGroup(t.start,t.count,t.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let s=e.boundingSphere;return s!==null&&(this.boundingSphere=s.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:`dispose`})}},yi=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e===void 0?0:e.length/t,this.usage=jt,this.updateRanges=[],this.version=0,this.uuid=Yt()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let r=0,i=this.stride;r<i;r++)this.array[e+r]=t.array[n+r];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=bi(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=this.array.slice(0).buffer);let n=new this.array.constructor(e.arrayBuffers[t]),r=new this.constructor(n,this.stride);return r.setUsage(this.usage),r}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=bi(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let n={uuid:this.uuid,buffer:t,type:this.array.constructor.name,stride:this.stride};return n.usage=this.usage,n}};function bi(e){return e.buffer._uuid===void 0&&(e.buffer._uuid=Yt()),e.byteOffset===0&&e.byteLength===e.buffer.byteLength?e.buffer._uuid:e.buffer._uuid+`:`+e.byteOffset+`:`+e.byteLength}var xi=new K,Si=class e{constructor(e,t,n,r=!1){this.isInterleavedBufferAttribute=!0,this.name=``,this.data=e,this.itemSize=t,this.offset=n,this.normalized=r,this._normalizationScale=e===void 0?void 0:mn(e.array)}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)xi.fromBufferAttribute(this,t),xi.applyMatrix4(e),this.setXYZ(t,xi.x,xi.y,xi.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)xi.fromBufferAttribute(this,t),xi.applyNormalMatrix(e),this.setXYZ(t,xi.x,xi.y,xi.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)xi.fromBufferAttribute(this,t),xi.transformDirection(e),this.setXYZ(t,xi.x,xi.y,xi.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=this._denormalize(t)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=this._denormalize(t)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=this._denormalize(t)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=this._denormalize(t)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=r,this}setXYZW(e,t,n,r,i){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r),i=this._normalize(i)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=r,this.data.array[e+3]=i,this}clone(t){if(t===void 0){zt(`InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.`);let e=[];for(let t=0;t<this.count;t++){let n=t*this.data.stride+this.offset;for(let t=0;t<this.itemSize;t++)e.push(this.data.array[n+t])}return new ri(new this.array.constructor(e),this.itemSize,this.normalized)}return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new e(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){zt(`InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.`);let e=[];for(let t=0;t<this.count;t++){let n=t*this.data.stride+this.offset;for(let t=0;t<this.itemSize;t++)e.push(this.data.array[n+t])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(e){let t=this._normalizationScale;return t===void 0?hn(e,this.data.array):Math.max(e/t,-1)}_normalize(e){let t=this._normalizationScale;return t===void 0?gn(e,this.data.array):Math.round(e*t)}},Ci=new K,wi=new K,Ti=new xn,Ei=class{constructor(e=new K(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,r){return this.normal.set(e,t,n),this.constant=r,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let r=Ci.subVectors(n,t).cross(wi.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){let r=e.delta(Ci),i=this.normal.dot(r);if(i===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let a=-(e.start.dot(this.normal)+this.constant)/i;return n===!0&&(a<0||a>1)?null:t.copy(e.start).addScaledVector(r,a)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||Ti.getNormalMatrix(e),r=this.coplanarPoint(Ci).applyMatrix4(e),i=this.normal.applyMatrix3(n).normalize();return this.constant=-r.dot(i),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},Di=0,Oi=class extends Wt{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Di++}),this.uuid=Yt(),this.name=``,this.type=`Material`,this.blending=1,this.side=0,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=204,this.blendDst=205,this.blendEquation=100,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new q(0,0,0),this.blendAlpha=0,this.depthFunc=3,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=519,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=At,this.stencilZFail=At,this.stencilZPass=At,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){V(`Material: parameter '${t}' has value of undefined.`);continue}let r=this[t];r===void 0?V(`Material: '${t}' is not a property of THREE.${this.type}.`):r&&r.isColor?r.set(n):r&&r.isVector2&&n&&n.isVector2||r&&r.isEuler&&n&&n.isEuler||r&&r.isVector3&&n&&n.isVector3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e==`string`;t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:`Material`,generator:`Material.toJSON`}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(e=>e.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function r(e){let t=[];for(let n in e){let r=e[n];delete r.metadata,t.push(r)}return t}if(t){let t=r(e.textures),i=r(e.images);t.length>0&&(n.textures=t),i.length>0&&(n.images=i)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new q().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(e=>new Ei().fromJSON(e))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(this.vertexColors=typeof e.vertexColors==`number`?e.vertexColors>0:e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let t=e.normalScale;Array.isArray(t)===!1&&(t=[t,t]),this.normalScale=new G().fromArray(t)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new G().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let e=t.length;n=Array(e);for(let r=0;r!==e;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:`dispose`})}set needsUpdate(e){e===!0&&this.version++}},ki=new K,Ai=new K,ji=new K,Mi=new K,Ni=class{constructor(e=new K,t=new K(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,ki)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=ki.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(ki.copy(this.origin).addScaledVector(this.direction,t),ki.distanceToSquared(e))}distanceSqToSegment(e,t,n,r){Ai.copy(e).add(t).multiplyScalar(.5),ji.copy(t).sub(e).normalize(),Mi.copy(this.origin).sub(Ai);let i=e.distanceTo(t)*.5,a=-this.direction.dot(ji),o=Mi.dot(this.direction),s=-Mi.dot(ji),c=Mi.lengthSq(),l=Math.abs(1-a*a),u,d,f,p;if(l>0){if(u=a*s-o,d=a*o-s,p=i*l,u>=0){if(d>=-p){if(d<=p){let e=1/l;u*=e,d*=e,f=u*(u+a*d+2*o)+d*(a*u+d+2*s)+c}else d=i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c}else d=-i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c}else d<=-p?(u=Math.max(0,-(-a*i+o)),d=u>0?-i:Math.min(Math.max(-i,-s),i),f=-u*u+d*(d+2*s)+c):d<=p?(u=0,d=Math.min(Math.max(-i,-s),i),f=d*(d+2*s)+c):(u=Math.max(0,-(a*i+o)),d=u>0?i:Math.min(Math.max(-i,-s),i),f=-u*u+d*(d+2*s)+c)}else d=a>0?-i:i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),r&&r.copy(Ai).addScaledVector(ji,d),f}intersectSphere(e,t){if(e.radius<0)return null;ki.subVectors(e.center,this.origin);let n=ki.dot(this.direction),r=ki.dot(ki)-n*n,i=e.radius*e.radius;if(r>i)return null;let a=Math.sqrt(i-r),o=n-a,s=n+a;return s<0?null:o<0?this.at(s,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,r,i,a,o,s,c=1/this.direction.x,l=1/this.direction.y,u=1/this.direction.z,d=this.origin;return c>=0?(n=(e.min.x-d.x)*c,r=(e.max.x-d.x)*c):(n=(e.max.x-d.x)*c,r=(e.min.x-d.x)*c),l>=0?(i=(e.min.y-d.y)*l,a=(e.max.y-d.y)*l):(i=(e.max.y-d.y)*l,a=(e.min.y-d.y)*l),n>a||i>r||((i>n||isNaN(n))&&(n=i),(a<r||isNaN(r))&&(r=a),u>=0?(o=(e.min.z-d.z)*u,s=(e.max.z-d.z)*u):(o=(e.max.z-d.z)*u,s=(e.min.z-d.z)*u),n>s||o>r)||((o>n||n!==n)&&(n=o),(s<r||r!==r)&&(r=s),r<0)?null:this.at(n>=0?n:r,t)}intersectsBox(e){return this.intersectBox(e,ki)!==null}intersectTriangle(e,t,n,r,i){let a=this.origin,o=this.direction,s=o.x,c=o.y,l=o.z,u=e.x-a.x,d=e.y-a.y,f=e.z-a.z,p=t.x-a.x,m=t.y-a.y,h=t.z-a.z,g=n.x-a.x,_=n.y-a.y,v=n.z-a.z,y=Math.abs(s),b=Math.abs(c),x=Math.abs(l),S,C,w,T,E,D,O,k,A,j,M,N;if(y>=b&&y>=x?(w=s,D=u,A=p,N=g,s>=0?(S=c,C=l,T=d,E=f,O=m,k=h,j=_,M=v):(S=l,C=c,T=f,E=d,O=h,k=m,j=v,M=_)):b>=x?(w=c,D=d,A=m,N=_,c>=0?(S=l,C=s,T=f,E=u,O=h,k=p,j=v,M=g):(S=s,C=l,T=u,E=f,O=p,k=h,j=g,M=v)):(w=l,D=f,A=h,N=v,l>=0?(S=s,C=c,T=u,E=d,O=p,k=m,j=g,M=_):(S=c,C=s,T=d,E=u,O=m,k=p,j=_,M=g)),w===0)return null;let P=S/w,F=C/w,I=1/w,ee=T-P*D,te=E-F*D,ne=O-P*A,re=k-F*A,ie=j-P*N,ae=M-F*N,L=ie*re-ae*ne,oe=ee*ae-te*ie,se=ne*te-re*ee;if(r){if(L<0||oe<0||se<0)return null}else if((L<0||oe<0||se<0)&&(L>0||oe>0||se>0))return null;let ce=L+oe+se;if(ce===0)return null;let le=I*(L*D+oe*A+se*N);return(ce>0?le<0:le>0)?null:this.at(le/ce,i)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Pi=class extends Oi{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type=`MeshBasicMaterial`,this.color=new q(0xffffff),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Qn,this.combine=0,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap=`round`,this.wireframeLinejoin=`round`,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},Fi=new Hn,Ii=new Ni,Li=new ui,Ri=new K,zi=new K,Bi=new K,Vi=new K,Hi=new K,Ui=new K,Wi=new K,Gi=new K,Ki=class extends hr{constructor(e=new vi,t=new Pi){super(),this.isMesh=!0,this.type=`Mesh`,this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.morphTargetInfluences=e.morphTargetInfluences===void 0?void 0:e.morphTargetInfluences.slice(),this.morphTargetDictionary=e.morphTargetDictionary===void 0?void 0:Object.assign({},e.morphTargetDictionary),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let n=e[t[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let e=0,t=n.length;e<t;e++){let t=n[e].name||String(e);this.morphTargetInfluences.push(0),this.morphTargetDictionary[t]=e}}}}getVertexPosition(e,t){let n=this.geometry,r=n.attributes.position,i=n.morphAttributes.position,a=n.morphTargetsRelative;t.fromBufferAttribute(r,e);let o=this.morphTargetInfluences;if(i&&o){Ui.set(0,0,0);for(let n=0,r=i.length;n<r;n++){let r=o[n],s=i[n];r!==0&&(Hi.fromBufferAttribute(s,e),a?Ui.addScaledVector(Hi,r):Ui.addScaledVector(Hi.sub(t),r))}t.add(Ui)}return t}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,r=this.material,i=this.matrixWorld;r!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Li.copy(n.boundingSphere),Li.applyMatrix4(i),Ii.copy(e.ray).recast(e.near),Li.containsPoint(Ii.origin)===!1&&(Ii.intersectSphere(Li,Ri)===null||Ii.origin.distanceToSquared(Ri)>(e.far-e.near)**2)||(Fi.copy(i).invert(),Ii.copy(e.ray).applyMatrix4(Fi),(n.boundingBox===null||Ii.intersectsBox(n.boundingBox)!==!1)&&this._computeIntersections(e,t,Ii)))}_computeIntersections(e,t,n){let r,i=this.geometry,a=this.material,o=i.index,s=i.attributes.position,c=i.attributes.uv,l=i.attributes.uv1,u=i.attributes.normal,d=i.groups,f=i.drawRange;if(o!==null){if(Array.isArray(a))for(let i=0,s=d.length;i<s;i++){let s=d[i],p=a[s.materialIndex],m=Math.max(s.start,f.start),h=Math.min(o.count,Math.min(s.start+s.count,f.start+f.count));for(let i=m,a=h;i<a;i+=3){let a=o.getX(i),d=o.getX(i+1),f=o.getX(i+2);r=Ji(this,p,e,n,c,l,u,a,d,f),r&&(r.faceIndex=Math.floor(i/3),r.face.materialIndex=s.materialIndex,t.push(r))}}else{let i=Math.max(0,f.start),s=Math.min(o.count,f.start+f.count);for(let d=i,f=s;d<f;d+=3){let i=o.getX(d),s=o.getX(d+1),f=o.getX(d+2);r=Ji(this,a,e,n,c,l,u,i,s,f),r&&(r.faceIndex=Math.floor(d/3),t.push(r))}}}else if(s!==void 0){if(Array.isArray(a))for(let i=0,o=d.length;i<o;i++){let o=d[i],p=a[o.materialIndex],m=Math.max(o.start,f.start),h=Math.min(s.count,Math.min(o.start+o.count,f.start+f.count));for(let i=m,a=h;i<a;i+=3){let a=i,s=i+1,d=i+2;r=Ji(this,p,e,n,c,l,u,a,s,d),r&&(r.faceIndex=Math.floor(i/3),r.face.materialIndex=o.materialIndex,t.push(r))}}else{let i=Math.max(0,f.start),o=Math.min(s.count,f.start+f.count);for(let s=i,d=o;s<d;s+=3){let i=s,o=s+1,d=s+2;r=Ji(this,a,e,n,c,l,u,i,o,d),r&&(r.faceIndex=Math.floor(s/3),t.push(r))}}}}};function qi(e,t,n,r,i,a,o,s){let c;if(c=t.side===1?r.intersectTriangle(o,a,i,!0,s):r.intersectTriangle(i,a,o,t.side===0,s),c===null)return null;Gi.copy(s),Gi.applyMatrix4(e.matrixWorld);let l=n.ray.origin.distanceTo(Gi);return l<n.near||l>n.far?null:{distance:l,point:Gi.clone(),object:e}}function Ji(e,t,n,r,i,a,o,s,c,l){e.getVertexPosition(s,zi),e.getVertexPosition(c,Bi),e.getVertexPosition(l,Vi);let u=qi(e,t,n,r,zi,Bi,Vi,Wi);if(u){let e=new K;Rr.getBarycoord(Wi,zi,Bi,Vi,e),i&&(u.uv=Rr.getInterpolatedAttribute(i,s,c,l,e,new G)),a&&(u.uv1=Rr.getInterpolatedAttribute(a,s,c,l,e,new G)),o&&(u.normal=Rr.getInterpolatedAttribute(o,s,c,l,e,new K),u.normal.dot(r.direction)>0&&u.normal.multiplyScalar(-1));let t={a:s,b:c,c:l,normal:new K,materialIndex:0};Rr.getNormal(zi,Bi,Vi,t.normal),u.face=t,u.barycoord=e}return u}var Yi=class extends In{constructor(e=null,t=1,n=1,r,i,a,o,s,c=ue,l=ue,u,d){super(null,a,o,s,c,l,r,i,u,d),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},Xi=class extends ri{constructor(e,t,n,r=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=r}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},Zi=new Hn,Qi=new Hn,$i=[],ea=new zr,ta=new Hn,na=new Ki,ra=new ui,ia=class extends Ki{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new Xi(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let e=0;e<n;e++)this.setMatrixAt(e,ta)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new zr),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Zi),ea.copy(e.boundingBox).applyMatrix4(Zi),this.boundingBox.union(ea)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new ui),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Zi),ra.copy(e.boundingSphere).applyMatrix4(Zi),this.boundingSphere.union(ra)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture===null?null:e.morphTexture.clone(),this.instanceColor=e.instanceColor===null?null:e.instanceColor.clone(),this.count=e.count,this.boundingBox=e.boundingBox===null?null:e.boundingBox.clone(),this.boundingSphere=e.boundingSphere===null?null:e.boundingSphere.clone(),this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,r=this.morphTexture.source.data.data,i=e*(n.length+1)+1;for(let e=0;e<n.length;e++)n[e]=r[i+e]}raycast(e,t){let n=this.matrixWorld,r=this.count;if(na.geometry=this.geometry,na.material=this.material,na.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),ra.copy(this.boundingSphere),ra.applyMatrix4(n),e.ray.intersectsSphere(ra)!==!1))for(let i=0;i<r;i++){this.getMatrixAt(i,Zi),Qi.multiplyMatrices(n,Zi),na.matrixWorld=Qi,na.raycast(e,$i);for(let e=0,n=$i.length;e<n;e++){let n=$i[e];n.instanceId=i,n.object=this,t.push(n)}$i.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new Xi(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let n=t.morphTargetInfluences,r=n.length+1;this.morphTexture===null&&(this.morphTexture=new Yi(new Float32Array(r*this.count),r,this.count,Me,Se));let i=this.morphTexture.source.data.data,a=0;for(let e=0;e<n.length;e++)a+=n[e];let o=this.geometry.morphTargetsRelative?1:1-a,s=r*e;return i[s]=o,i.set(n,s+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},aa=new ui,oa=new G(.5,.5),sa=new K,ca=class{constructor(e=new Ei,t=new Ei,n=new Ei,r=new Ei,i=new Ei,a=new Ei){this.planes=[e,t,n,r,i,a]}set(e,t,n,r,i,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(r),o[4].copy(i),o[5].copy(a),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=Nt,n=!1){let r=this.planes,i=e.elements,a=i[0],o=i[1],s=i[2],c=i[3],l=i[4],u=i[5],d=i[6],f=i[7],p=i[8],m=i[9],h=i[10],g=i[11],_=i[12],v=i[13],y=i[14],b=i[15];if(r[0].setComponents(c-a,f-l,g-p,b-_).normalize(),r[1].setComponents(c+a,f+l,g+p,b+_).normalize(),r[2].setComponents(c+o,f+u,g+m,b+v).normalize(),r[3].setComponents(c-o,f-u,g-m,b-v).normalize(),n)r[4].setComponents(s,d,h,y).normalize(),r[5].setComponents(c-s,f-d,g-h,b-y).normalize();else if(r[4].setComponents(c-s,f-d,g-h,b-y).normalize(),t===2e3)r[5].setComponents(c+s,f+d,g+h,b+y).normalize();else if(t===2001)r[5].setComponents(s,d,h,y).normalize();else throw Error(`THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: `+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),aa.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),aa.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(aa)}intersectsSprite(e){return aa.center.set(0,0,0),aa.radius=.7071067811865476+oa.distanceTo(e.center),aa.applyMatrix4(e.matrixWorld),this.intersectsSphere(aa)}intersectsSphere(e){let t=this.planes,n=e.center,r=-e.radius;for(let e=0;e<6;e++)if(t[e].distanceToPoint(n)<r)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let r=t[n];if(sa.x=r.normal.x>0?e.max.x:e.min.x,sa.y=r.normal.y>0?e.max.y:e.min.y,sa.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(sa)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},la=new Hn,ua=class e{constructor(){this.coordinateSystem=Nt,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,n=this._frustums;for(let e=0;e<t.length;e++){let r=t[e];la.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[e]===void 0&&(n[e]=new ca),n[e].setFromProjectionMatrix(la,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,n=e._frustums;for(let r=0;r<e._count;r++)t[r]===void 0&&(t[r]=new ca),t[r].copy(n[r]);return this._count=e._count,this}clone(){return new e().copy(this)}},da=class extends Oi{constructor(e){super(),this.isPointsMaterial=!0,this.type=`PointsMaterial`,this.color=new q(0xffffff),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},fa=new Hn,pa=new Ni,ma=new ui,ha=new K,ga=class extends hr{constructor(e=new vi,t=new da){super(),this.isPoints=!0,this.type=`Points`,this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.morphTargetInfluences=e.morphTargetInfluences===void 0?void 0:e.morphTargetInfluences.slice(),this.morphTargetDictionary=e.morphTargetDictionary===void 0?void 0:Object.assign({},e.morphTargetDictionary),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,r=this.matrixWorld,i=e.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),ma.copy(n.boundingSphere),ma.applyMatrix4(r),ma.radius+=i,e.ray.intersectsSphere(ma)===!1)return;fa.copy(r).invert(),pa.copy(e.ray).applyMatrix4(fa);let o=i/((this.scale.x+this.scale.y+this.scale.z)/3),s=o*o,c=n.index,l=n.attributes.position;if(c!==null){let n=Math.max(0,a.start),i=Math.min(c.count,a.start+a.count);for(let a=n,o=i;a<o;a++){let n=c.getX(a);ha.fromBufferAttribute(l,n),_a(ha,n,s,r,e,t,this)}}else{let n=Math.max(0,a.start),i=Math.min(l.count,a.start+a.count);for(let a=n,o=i;a<o;a++)ha.fromBufferAttribute(l,a),_a(ha,a,s,r,e,t,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let n=e[t[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let e=0,t=n.length;e<t;e++){let t=n[e].name||String(e);this.morphTargetInfluences.push(0),this.morphTargetDictionary[t]=e}}}}};function _a(e,t,n,r,i,a,o){let s=pa.distanceSqToPoint(e);if(s<n){let n=new K;pa.closestPointToPoint(e,n),n.applyMatrix4(r);let c=i.ray.origin.distanceTo(n);if(c<i.near||c>i.far)return;a.push({distance:c,distanceToRay:Math.sqrt(s),point:n,index:t,face:null,faceIndex:null,barycoord:null,object:o})}}var va=class extends In{constructor(e=[],t=301,n,r,i,a,o,s,c,l){super(e,t,n,r,i,a,o,s,c,l),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},ya=class extends In{constructor(e,t,n,r,i,a,o,s,c){super(e,t,n,r,i,a,o,s,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},ba=class extends In{constructor(e,t,n=xe,r,i,a,o=ue,s=ue,c,l=je,u=1){if(l!==1026&&l!==1027)throw Error(`THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat`);super({width:e,height:t,depth:u},r,i,a,o,s,l,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Mn(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},xa=class extends ba{constructor(e,t=xe,n=301,r,i,a=ue,o=ue,s,c=je){let l={width:e,height:e,depth:1},u=[l,l,l,l,l,l];super(e,e,t,n,r,i,a,o,s,c),this.image=u,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},Sa=class extends In{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},Ca=class e extends vi{constructor(e=1,t=1,n=1,r=1,i=1,a=1){super(),this.type=`BoxGeometry`,this.parameters={width:e,height:t,depth:n,widthSegments:r,heightSegments:i,depthSegments:a};let o=this;r=Math.floor(r),i=Math.floor(i),a=Math.floor(a);let s=[],c=[],l=[],u=[],d=0,f=0;p(`z`,`y`,`x`,-1,-1,n,t,e,a,i,0),p(`z`,`y`,`x`,1,-1,n,t,-e,a,i,1),p(`x`,`z`,`y`,1,1,e,n,t,r,a,2),p(`x`,`z`,`y`,1,-1,e,n,-t,r,a,3),p(`x`,`y`,`z`,1,-1,e,t,n,r,i,4),p(`x`,`y`,`z`,-1,-1,e,t,-n,r,i,5),this.setIndex(s),this.setAttribute(`position`,new oi(c,3)),this.setAttribute(`normal`,new oi(l,3)),this.setAttribute(`uv`,new oi(u,2));function p(e,t,n,r,i,a,p,m,h,g,_){let v=a/h,y=p/g,b=a/2,x=p/2,S=m/2,C=h+1,w=g+1,T=0,E=0,D=new K;for(let a=0;a<w;a++){let o=a*y-x;for(let s=0;s<C;s++)D[e]=(s*v-b)*r,D[t]=o*i,D[n]=S,c.push(D.x,D.y,D.z),D[e]=0,D[t]=0,D[n]=m>0?1:-1,l.push(D.x,D.y,D.z),u.push(s/h),u.push(1-a/g),T+=1}for(let e=0;e<g;e++)for(let t=0;t<h;t++){let n=d+t+C*e,r=d+t+C*(e+1),i=d+(t+1)+C*(e+1),a=d+(t+1)+C*e;s.push(n,r,a),s.push(r,i,a),E+=6}o.addGroup(f,E,_),f+=E,d+=T}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}},wa=class e extends vi{constructor(e=1,t=1,n=1,r=32,i=1,a=!1,o=0,s=Math.PI*2){super(),this.type=`CylinderGeometry`,this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:r,heightSegments:i,openEnded:a,thetaStart:o,thetaLength:s};let c=this;r=Math.floor(r),i=Math.floor(i);let l=[],u=[],d=[],f=[],p=0,m=[],h=n/2,g=0;_(),a===!1&&(e>0&&v(!0),t>0&&v(!1)),this.setIndex(l),this.setAttribute(`position`,new oi(u,3)),this.setAttribute(`normal`,new oi(d,3)),this.setAttribute(`uv`,new oi(f,2));function _(){let a=new K,_=new K,v=0,y=(t-e)/n;for(let c=0;c<=i;c++){let l=[],g=c/i,v=g*(t-e)+e;for(let e=0;e<=r;e++){let t=e/r,i=t*s+o,c=Math.sin(i),m=Math.cos(i);_.x=v*c,_.y=-g*n+h,_.z=v*m,u.push(_.x,_.y,_.z),a.set(c,y,m).normalize(),d.push(a.x,a.y,a.z),f.push(t,1-g),l.push(p++)}m.push(l)}for(let n=0;n<r;n++)for(let r=0;r<i;r++){let a=m[r][n],o=m[r+1][n],s=m[r+1][n+1],c=m[r][n+1];(e>0||r!==0)&&(l.push(a,o,c),v+=3),(t>0||r!==i-1)&&(l.push(o,s,c),v+=3)}c.addGroup(g,v,0),g+=v}function v(n){let i=p,a=new G,m=new K,_=0,v=n===!0?e:t,y=n===!0?1:-1;for(let e=1;e<=r;e++)u.push(0,h*y,0),d.push(0,y,0),f.push(.5,.5),p++;let b=p;for(let e=0;e<=r;e++){let t=e/r*s+o,n=Math.cos(t),i=Math.sin(t);m.x=v*i,m.y=h*y,m.z=v*n,u.push(m.x,m.y,m.z),d.push(0,y,0),a.x=n*.5+.5,a.y=i*.5*y+.5,f.push(a.x,a.y),p++}for(let e=0;e<r;e++){let t=i+e,r=b+e;n===!0?l.push(r,r+1,t):l.push(r+1,r,t),_+=3}c.addGroup(g,_,n===!0?1:2),g+=_}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}};function Ta(e,t,n=2){let r=t&&t.length,i=r?t[0]*n:e.length,a=Ea(e,0,i,n,!0),o=[];if(!a||a.next===a.prev)return o;let s,c,l;if(r&&(a=Na(e,t,a,n)),e.length>80*n){s=e[0],c=e[1];let t=s,r=c;for(let a=n;a<i;a+=n){let n=e[a],i=e[a+1];n<s&&(s=n),i<c&&(c=i),n>t&&(t=n),i>r&&(r=i)}l=Math.max(t-s,r-c),l=l===0?0:32767/l}return Oa(a,o,n,s,c,l,0),o}function Ea(e,t,n,r,i){let a;if(i===ro(e,t,n,r)>0)for(let i=t;i<n;i+=r)a=eo(i/r|0,e[i],e[i+1],a);else for(let i=n-r;i>=t;i-=r)a=eo(i/r|0,e[i],e[i+1],a);return a&&Ka(a,a.next)&&(to(a),a=a.next),a}function Da(e,t){if(!e)return e;t||=e;let n=e,r;do if(r=!1,!n.steiner&&(Ka(n,n.next)||Ga(n.prev,n,n.next)===0)){if(to(n),n=t=n.prev,n===n.next)break;r=!0}else n=n.next;while(r||n!==t);return t}function Oa(e,t,n,r,i,a,o){if(!e)return;!o&&a&&Ra(e,r,i,a);let s=e;for(;e.prev!==e.next;){let c=e.prev,l=e.next;if(a?Aa(e,r,i,a):ka(e))t.push(c.i,e.i,l.i),to(e),e=l.next,s=l.next;else if(e=l,e===s){o?o===1?(e=ja(Da(e),t),Oa(e,t,n,r,i,a,2)):o===2&&Ma(e,t,n,r,i,a):Oa(Da(e),t,n,r,i,a,1);break}}}function ka(e){let t=e.prev,n=e,r=e.next;if(Ga(t,n,r)>=0)return!1;let i=t.x,a=n.x,o=r.x,s=t.y,c=n.y,l=r.y,u=Math.min(i,a,o),d=Math.min(s,c,l),f=Math.max(i,a,o),p=Math.max(s,c,l),m=r.next;for(;m!==t;){if(m.x>=u&&m.x<=f&&m.y>=d&&m.y<=p&&Ua(i,s,a,c,o,l,m.x,m.y)&&Ga(m.prev,m,m.next)>=0)return!1;m=m.next}return!0}function Aa(e,t,n,r){let i=e.prev,a=e,o=e.next;if(Ga(i,a,o)>=0)return!1;let s=i.x,c=a.x,l=o.x,u=i.y,d=a.y,f=o.y,p=Math.min(s,c,l),m=Math.min(u,d,f),h=Math.max(s,c,l),g=Math.max(u,d,f),_=Ba(p,m,t,n,r),v=Ba(h,g,t,n,r),y=e.prevZ,b=e.nextZ;for(;y&&y.z>=_&&b&&b.z<=v;){if(y.x>=p&&y.x<=h&&y.y>=m&&y.y<=g&&y!==i&&y!==o&&Ua(s,u,c,d,l,f,y.x,y.y)&&Ga(y.prev,y,y.next)>=0||(y=y.prevZ,b.x>=p&&b.x<=h&&b.y>=m&&b.y<=g&&b!==i&&b!==o&&Ua(s,u,c,d,l,f,b.x,b.y)&&Ga(b.prev,b,b.next)>=0))return!1;b=b.nextZ}for(;y&&y.z>=_;){if(y.x>=p&&y.x<=h&&y.y>=m&&y.y<=g&&y!==i&&y!==o&&Ua(s,u,c,d,l,f,y.x,y.y)&&Ga(y.prev,y,y.next)>=0)return!1;y=y.prevZ}for(;b&&b.z<=v;){if(b.x>=p&&b.x<=h&&b.y>=m&&b.y<=g&&b!==i&&b!==o&&Ua(s,u,c,d,l,f,b.x,b.y)&&Ga(b.prev,b,b.next)>=0)return!1;b=b.nextZ}return!0}function ja(e,t){let n=e;do{let r=n.prev,i=n.next.next;!Ka(r,i)&&qa(r,n,n.next,i)&&Za(r,i)&&Za(i,r)&&(t.push(r.i,n.i,i.i),to(n),to(n.next),n=e=i),n=n.next}while(n!==e);return Da(n)}function Ma(e,t,n,r,i,a){let o=e;do{let e=o.next.next;for(;e!==o.prev;){if(o.i!==e.i&&Wa(o,e)){let s=$a(o,e);o=Da(o,o.next),s=Da(s,s.next),Oa(o,t,n,r,i,a,0),Oa(s,t,n,r,i,a,0);return}e=e.next}o=o.next}while(o!==e)}function Na(e,t,n,r){let i=[];for(let n=0,a=t.length;n<a;n++){let o=Ea(e,t[n]*r,n<a-1?t[n+1]*r:e.length,r,!1);o===o.next&&(o.steiner=!0),i.push(Va(o))}i.sort(Pa);for(let e=0;e<i.length;e++)n=Fa(i[e],n);return n}function Pa(e,t){let n=e.x-t.x;return n===0&&(n=e.y-t.y,n===0&&(n=(e.next.y-e.y)/(e.next.x-e.x)-(t.next.y-t.y)/(t.next.x-t.x))),n}function Fa(e,t){let n=Ia(e,t);if(!n)return t;let r=$a(n,e);return Da(r,r.next),Da(n,n.next)}function Ia(e,t){let n=t,r=e.x,i=e.y,a=-1/0,o;if(Ka(e,n))return n;do{if(Ka(e,n.next))return n.next;if(i<=n.y&&i>=n.next.y&&n.next.y!==n.y){let e=n.x+(i-n.y)*(n.next.x-n.x)/(n.next.y-n.y);if(e<=r&&e>a&&(a=e,o=n.x<n.next.x?n:n.next,e===r))return o}n=n.next}while(n!==t);if(!o)return null;let s=o,c=o.x,l=o.y,u=1/0;n=o;do{if(r>=n.x&&n.x>=c&&r!==n.x&&Ha(i<l?r:a,i,c,l,i<l?a:r,i,n.x,n.y)){let t=Math.abs(i-n.y)/(r-n.x);Za(n,e)&&(t<u||t===u&&(n.x>o.x||n.x===o.x&&La(o,n)))&&(o=n,u=t)}n=n.next}while(n!==s);return o}function La(e,t){return Ga(e.prev,e,t.prev)<0&&Ga(t.next,e,e.next)<0}function Ra(e,t,n,r){let i=e;do i.z===0&&(i.z=Ba(i.x,i.y,t,n,r)),i.prevZ=i.prev,i.nextZ=i.next,i=i.next;while(i!==e);i.prevZ.nextZ=null,i.prevZ=null,za(i)}function za(e){let t,n=1;do{let r=e,i;e=null;let a=null;for(t=0;r;){t++;let o=r,s=0;for(let e=0;e<n&&(s++,o=o.nextZ,o);e++);let c=n;for(;s>0||c>0&&o;)s!==0&&(c===0||!o||r.z<=o.z)?(i=r,r=r.nextZ,s--):(i=o,o=o.nextZ,c--),a?a.nextZ=i:e=i,i.prevZ=a,a=i;r=o}a.nextZ=null,n*=2}while(t>1);return e}function Ba(e,t,n,r,i){return e=(e-n)*i|0,t=(t-r)*i|0,e=(e|e<<8)&0xff00ff,e=(e|e<<4)&0xf0f0f0f,e=(e|e<<2)&858993459,e=(e|e<<1)&0x55555555,t=(t|t<<8)&0xff00ff,t=(t|t<<4)&0xf0f0f0f,t=(t|t<<2)&858993459,t=(t|t<<1)&0x55555555,e|t<<1}function Va(e){let t=e,n=e;do(t.x<n.x||t.x===n.x&&t.y<n.y)&&(n=t),t=t.next;while(t!==e);return n}function Ha(e,t,n,r,i,a,o,s){return(i-o)*(t-s)>=(e-o)*(a-s)&&(e-o)*(r-s)>=(n-o)*(t-s)&&(n-o)*(a-s)>=(i-o)*(r-s)}function Ua(e,t,n,r,i,a,o,s){return(e!==o||t!==s)&&Ha(e,t,n,r,i,a,o,s)}function Wa(e,t){return e.next.i!==t.i&&e.prev.i!==t.i&&!Xa(e,t)&&(Za(e,t)&&Za(t,e)&&Qa(e,t)&&(Ga(e.prev,e,t.prev)||Ga(e,t.prev,t))||Ka(e,t)&&Ga(e.prev,e,e.next)>0&&Ga(t.prev,t,t.next)>0)}function Ga(e,t,n){return(t.y-e.y)*(n.x-t.x)-(t.x-e.x)*(n.y-t.y)}function Ka(e,t){return e.x===t.x&&e.y===t.y}function qa(e,t,n,r){let i=Ya(Ga(e,t,n)),a=Ya(Ga(e,t,r)),o=Ya(Ga(n,r,e)),s=Ya(Ga(n,r,t));return!!(i!==a&&o!==s||i===0&&Ja(e,n,t)||a===0&&Ja(e,r,t)||o===0&&Ja(n,e,r)||s===0&&Ja(n,t,r))}function Ja(e,t,n){return t.x<=Math.max(e.x,n.x)&&t.x>=Math.min(e.x,n.x)&&t.y<=Math.max(e.y,n.y)&&t.y>=Math.min(e.y,n.y)}function Ya(e){return e>0?1:e<0?-1:0}function Xa(e,t){let n=e;do{if(n.i!==e.i&&n.next.i!==e.i&&n.i!==t.i&&n.next.i!==t.i&&qa(n,n.next,e,t))return!0;n=n.next}while(n!==e);return!1}function Za(e,t){return Ga(e.prev,e,e.next)<0?Ga(e,t,e.next)>=0&&Ga(e,e.prev,t)>=0:Ga(e,t,e.prev)<0||Ga(e,e.next,t)<0}function Qa(e,t){let n=e,r=!1,i=(e.x+t.x)/2,a=(e.y+t.y)/2;do n.y>a!=n.next.y>a&&n.next.y!==n.y&&i<(n.next.x-n.x)*(a-n.y)/(n.next.y-n.y)+n.x&&(r=!r),n=n.next;while(n!==e);return r}function $a(e,t){let n=no(e.i,e.x,e.y),r=no(t.i,t.x,t.y),i=e.next,a=t.prev;return e.next=t,t.prev=e,n.next=i,i.prev=n,r.next=n,n.prev=r,a.next=r,r.prev=a,r}function eo(e,t,n,r){let i=no(e,t,n);return r?(i.next=r.next,i.prev=r,r.next.prev=i,r.next=i):(i.prev=i,i.next=i),i}function to(e){e.next.prev=e.prev,e.prev.next=e.next,e.prevZ&&(e.prevZ.nextZ=e.nextZ),e.nextZ&&(e.nextZ.prevZ=e.prevZ)}function no(e,t,n){return{i:e,x:t,y:n,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function ro(e,t,n,r){let i=0;for(let a=t,o=n-r;a<n;a+=r)i+=(e[o]-e[a])*(e[a+1]+e[o+1]),o=a;return i}var io=class{static triangulate(e,t,n=2){return Ta(e,t,n)}},ao=class e{static area(e){let t=e.length,n=0;for(let r=t-1,i=0;i<t;r=i++)n+=e[r].x*e[i].y-e[i].x*e[r].y;return n*.5}static isClockWise(t){return e.area(t)<0}static triangulateShape(e,t){let n=[],r=[],i=[];oo(e),so(n,e);let a=e.length;t.forEach(oo);for(let e=0;e<t.length;e++)r.push(a),a+=t[e].length,so(n,t[e]);let o=io.triangulate(n,r);for(let e=0;e<o.length;e+=3)i.push(o.slice(e,e+3));return i}};function oo(e){let t=e.length;t>2&&e[t-1].equals(e[0])&&e.pop()}function so(e,t){for(let n=0;n<t.length;n++)e.push(t[n].x),e.push(t[n].y)}var co=class e extends vi{constructor(e=1,t=1,n=1,r=1){super(),this.type=`PlaneGeometry`,this.parameters={width:e,height:t,widthSegments:n,heightSegments:r};let i=e/2,a=t/2,o=Math.floor(n),s=Math.floor(r),c=o+1,l=s+1,u=e/o,d=t/s,f=[],p=[],m=[],h=[];for(let e=0;e<l;e++){let t=e*d-a;for(let n=0;n<c;n++){let r=n*u-i;p.push(r,-t,0),m.push(0,0,1),h.push(n/o),h.push(1-e/s)}}for(let e=0;e<s;e++)for(let t=0;t<o;t++){let n=t+c*e,r=t+c*(e+1),i=t+1+c*(e+1),a=t+1+c*e;f.push(n,r,a),f.push(r,i,a)}this.setIndex(f),this.setAttribute(`position`,new oi(p,3)),this.setAttribute(`normal`,new oi(m,3)),this.setAttribute(`uv`,new oi(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.width,t.height,t.widthSegments,t.heightSegments)}};function lo(e){let t={};for(let n in e){t[n]={};for(let r in e[n]){let i=e[n][r];if(fo(i))i.isRenderTargetTexture?(V(`UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms().`),t[n][r]=null):t[n][r]=i.clone();else if(Array.isArray(i)){if(fo(i[0])){let e=[];for(let t=0,n=i.length;t<n;t++)e[t]=i[t].clone();t[n][r]=e}else t[n][r]=i.slice()}else t[n][r]=i}}return t}function uo(e){let t={};for(let n=0;n<e.length;n++){let r=lo(e[n]);for(let e in r)t[e]=r[e]}return t}function fo(e){return e&&(e.isColor||e.isMatrix3||e.isMatrix4||e.isVector2||e.isVector3||e.isVector4||e.isTexture||e.isQuaternion)}function po(e){let t=[];for(let n=0;n<e.length;n++)t.push(e[n].clone());return t}function mo(e){let t=e.getRenderTarget();return t===null?e.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:En.workingColorSpace}var ho={clone:lo,merge:uo},go=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,_o=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,vo=class extends Oi{constructor(e){super(),this.isShaderMaterial=!0,this.type=`ShaderMaterial`,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=go,this.fragmentShader=_o,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=lo(e.uniforms),this.uniformsGroups=po(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let n in this.uniforms){let r=this.uniforms[n].value;r&&r.isTexture?t.uniforms[n]={type:`t`,value:r.toJSON(e).uuid}:r&&r.isColor?t.uniforms[n]={type:`c`,value:r.getHex()}:r&&r.isVector2?t.uniforms[n]={type:`v2`,value:r.toArray()}:r&&r.isVector3?t.uniforms[n]={type:`v3`,value:r.toArray()}:r&&r.isVector4?t.uniforms[n]={type:`v4`,value:r.toArray()}:r&&r.isMatrix3?t.uniforms[n]={type:`m3`,value:r.toArray()}:r&&r.isMatrix4?t.uniforms[n]={type:`m4`,value:r.toArray()}:t.uniforms[n]={value:r}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let e in this.extensions)this.extensions[e]===!0&&(n[e]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let n in e.uniforms){let r=e.uniforms[n];switch(this.uniforms[n]={},r.type){case`t`:this.uniforms[n].value=t[r.value]||null;break;case`c`:this.uniforms[n].value=new q().setHex(r.value);break;case`v2`:this.uniforms[n].value=new G().fromArray(r.value);break;case`v3`:this.uniforms[n].value=new K().fromArray(r.value);break;case`v4`:this.uniforms[n].value=new Ln().fromArray(r.value);break;case`m3`:this.uniforms[n].value=new xn().fromArray(r.value);break;case`m4`:this.uniforms[n].value=new Hn().fromArray(r.value);break;default:this.uniforms[n].value=r.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let t in e.extensions)this.extensions[t]=e.extensions[t];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},yo=class extends vo{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type=`RawShaderMaterial`}},bo=class extends Oi{constructor(e){super(),this.isMeshLambertMaterial=!0,this.type=`MeshLambertMaterial`,this.color=new q(0xffffff),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new q(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new G(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Qn,this.combine=0,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap=`round`,this.wireframeLinejoin=`round`,this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.envMapIntensity=e.envMapIntensity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},xo=class extends Oi{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type=`MeshDepthMaterial`,this.depthPacking=Tt,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},So=class extends Oi{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type=`MeshDistanceMaterial`,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function Co(e,t){return!e||e.constructor===t?e:typeof t.BYTES_PER_ELEMENT==`number`?new t(e):Array.prototype.slice.call(e)}function wo(e){return e!==void 0&&e.inTangents!==void 0&&e.outTangents!==void 0}var To=class{constructor(e,t,n,r){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=r===void 0?new t.constructor(n):r,this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,r=t[n],i=t[n-1];e:{t:{let a;n:{r:if(!(e<r)){for(let a=n+2;;){if(r===void 0){if(e<i)break r;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(i=r,r=t[++n],e<r)break t}a=t.length;break n}if(!(e>=i)){let o=t[1];e<o&&(n=2,i=o);for(let a=n-2;;){if(i===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===a)break;if(r=i,i=t[--n-1],e>=i)break t}a=n,n=0;break n}break e}for(;n<a;){let r=n+a>>>1;e<t[r]?a=r:n=r+1}if(r=t[n],i=t[n-1],i===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(r===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,i,r)}return this.interpolate_(n,i,e,r)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,r=this.valueSize,i=e*r;for(let e=0;e!==r;++e)t[e]=n[i+e];return t}interpolate_(){throw Error(`THREE.Interpolant: Call to abstract method.`)}intervalChanged_(){}},Eo=class extends To{constructor(e,t,n,r){super(e,t,n,r),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:St,endingEnd:St}}intervalChanged_(e,t,n){let r=this.parameterPositions,i=e-2,a=e+1,o=r[i],s=r[a];if(o===void 0)switch(this.getSettings_().endingStart){case Ct:i=e,o=2*t-n;break;case wt:i=r.length-2,o=t+r[i]-r[i+1];break;default:i=e,o=n}if(s===void 0)switch(this.getSettings_().endingEnd){case Ct:a=e,s=2*n-t;break;case wt:a=1,s=n+r[1]-r[0];break;default:a=e-1,s=t}let c=(n-t)*.5,l=this.valueSize;this._weightPrev=c/(t-o),this._weightNext=c/(s-n),this._offsetPrev=i*l,this._offsetNext=a*l}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,f=this._weightNext,p=(n-t)/(r-t),m=p*p,h=m*p,g=-d*h+2*d*m-d*p,_=(1+d)*h+(-1.5-2*d)*m+(-.5+d)*p+1,v=(-1-f)*h+(1.5+f)*m+.5*p,y=f*h-f*m;for(let e=0;e!==o;++e)i[e]=g*a[l+e]+_*a[c+e]+v*a[s+e]+y*a[u+e];return i}},Do=class extends To{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=(n-t)/(r-t),u=1-l;for(let e=0;e!==o;++e)i[e]=a[c+e]*u+a[s+e]*l;return i}},Oo=class extends To{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e){return this.copySampleValue_(e-1)}},ko=class extends To{interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=this.inTangents,u=this.outTangents;if(!l||!u){let e=(n-t)/(r-t),l=1-e;for(let t=0;t!==o;++t)i[t]=a[c+t]*l+a[s+t]*e;return i}let d=o*2,f=e-1;for(let p=0;p!==o;++p){let o=a[c+p],m=a[s+p],h=f*d+p*2,g=u[h],_=u[h+1],v=e*d+p*2,y=l[v],b=l[v+1],x=Mo(n,t,g,y,r);i[p]=Ao(x,o,_,b,m)}return i}};function Ao(e,t,n,r,i){let a=1-e;return a*a*a*t+3*a*a*e*n+3*a*e*e*r+e*e*e*i}function jo(e,t,n,r,i){let a=1-e;return 3*a*a*(n-t)+6*a*e*(r-n)+3*e*e*(i-r)}function Mo(e,t,n,r,i){let a=(e-t)/(i-t);for(let o=0;o<8;o++){let o=Ao(a,t,n,r,i)-e;if(Math.abs(o)<1e-10)break;let s=jo(a,t,n,r,i);if(Math.abs(s)<1e-10)break;a=Math.max(0,Math.min(1,a-o/s))}return a}var No=class{constructor(e,t,n,r){if(e===void 0)throw Error(`THREE.KeyframeTrack: track name is undefined`);if(t===void 0||t.length===0)throw Error(`THREE.KeyframeTrack: no keyframes in track named `+e);this.name=e,this.times=Co(t,this.TimeBufferType),this.values=Co(n,this.ValueBufferType),this.setInterpolation(r||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:Co(e.times,Array),values:Co(e.values,Array)};let t=e.getInterpolation();t!==e.DefaultInterpolation&&(n.interpolation=t),wo(e.settings)&&(n.settings={inTangents:Co(e.settings.inTangents,Array),outTangents:Co(e.settings.outTangents,Array)})}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new Oo(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Do(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Eo(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new ko(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case vt:t=this.InterpolantFactoryMethodDiscrete;break;case yt:t=this.InterpolantFactoryMethodLinear;break;case bt:t=this.InterpolantFactoryMethodSmooth;break;case xt:t=this.InterpolantFactoryMethodBezier}if(t===void 0){let t=`unsupported interpolation for `+this.ValueTypeName+` keyframe track named `+this.name;if(this.createInterpolant===void 0){if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw Error(t)}return V(`KeyframeTrack:`,t),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return vt;case this.InterpolantFactoryMethodLinear:return yt;case this.InterpolantFactoryMethodSmooth:return bt;case this.InterpolantFactoryMethodBezier:return xt}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]+=e;wo(this.settings)&&(Po(this.settings.inTangents,e),Po(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]*=e;wo(this.settings)&&(Fo(this.settings.inTangents,e),Fo(this.settings.outTangents,e))}return this}trim(e,t){let n=this.times,r=n.length,i=0,a=r-1;for(;i!==r&&n[i]<e;)++i;for(;a!==-1&&n[a]>t;)--a;if(++a,i!==0||a!==r){i>=a&&(a=Math.max(a,1),i=a-1);let e=this.getValueSize();this.times=n.slice(i,a),this.values=this.values.slice(i*e,a*e)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(H(`KeyframeTrack: Invalid value size in track.`,this),e=!1);let n=this.times,r=this.values,i=n.length;i===0&&(H(`KeyframeTrack: Track is empty.`,this),e=!1);let a=null;for(let t=0;t!==i;t++){let r=n[t];if(typeof r==`number`&&isNaN(r)){H(`KeyframeTrack: Time is not a valid number.`,this,t,r),e=!1;break}if(a!==null&&a>r){H(`KeyframeTrack: Out of order keys.`,this,t,r,a),e=!1;break}a=r}if(r!==void 0&&Ft(r))for(let t=0,n=r.length;t!==n;++t){let n=r[t];if(isNaN(n)){H(`KeyframeTrack: Value is not a valid number.`,this,t,n),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),r=this.getInterpolation()===bt,i=e.length-1,a=1;for(let o=1;o<i;++o){let i=!1,s=e[o];if(s!==e[o+1]&&(o!==1||s!==e[0])){if(r)i=!0;else{let e=o*n,r=e-n,a=e+n;for(let o=0;o!==n;++o){let n=t[e+o];if(n!==t[r+o]||n!==t[a+o]){i=!0;break}}}}if(i){if(o!==a){e[a]=e[o];let r=o*n,i=a*n;for(let e=0;e!==n;++e)t[i+e]=t[r+e]}++a}}if(i>0){e[a]=e[i];for(let e=i*n,r=a*n,o=0;o!==n;++o)t[r+o]=t[e+o];++a}return a===e.length?(this.times=e,this.values=t):(this.times=e.slice(0,a),this.values=t.slice(0,a*n)),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=new this.constructor(this.name,e,t);return n.createInterpolant=this.createInterpolant,wo(this.settings)&&(n.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),n}};function Po(e,t){for(let n=0,r=e.length;n!==r;n+=2)e[n]+=t}function Fo(e,t){for(let n=0,r=e.length;n!==r;n+=2)e[n]*=t}No.prototype.ValueTypeName=``,No.prototype.TimeBufferType=Float32Array,No.prototype.ValueBufferType=Float32Array,No.prototype.DefaultInterpolation=yt;var Io=class extends No{constructor(e,t,n){super(e,t,n)}};Io.prototype.ValueTypeName=`bool`,Io.prototype.ValueBufferType=Array,Io.prototype.DefaultInterpolation=vt,Io.prototype.InterpolantFactoryMethodLinear=void 0,Io.prototype.InterpolantFactoryMethodSmooth=void 0;var Lo=class extends No{constructor(e,t,n,r){super(e,t,n,r)}};Lo.prototype.ValueTypeName=`color`;var Ro=class extends No{constructor(e,t,n,r){super(e,t,n,r)}};Ro.prototype.ValueTypeName=`number`;var zo=class extends To{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=(n-t)/(r-t),c=e*o;for(let e=c+o;c!==e;c+=4)vn.slerpFlat(i,0,a,c-o,a,c,s);return i}},Bo=class extends No{constructor(e,t,n,r){super(e,t,n,r)}InterpolantFactoryMethodLinear(e){return new zo(this.times,this.values,this.getValueSize(),e)}};Bo.prototype.ValueTypeName=`quaternion`,Bo.prototype.InterpolantFactoryMethodSmooth=void 0;var Vo=class extends No{constructor(e,t,n){super(e,t,n)}};Vo.prototype.ValueTypeName=`string`,Vo.prototype.ValueBufferType=Array,Vo.prototype.DefaultInterpolation=vt,Vo.prototype.InterpolantFactoryMethodLinear=void 0,Vo.prototype.InterpolantFactoryMethodSmooth=void 0;var Ho=class extends No{constructor(e,t,n,r){super(e,t,n,r)}};Ho.prototype.ValueTypeName=`vector`;var Uo=class extends hr{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type=`Light`,this.color=new q(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}},Wo=class extends Uo{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type=`HemisphereLight`,this.position.copy(hr.DEFAULT_UP),this.updateMatrix(),this.groundColor=new q(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){let t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}},Go=new Hn,Ko=new K,qo=new K,Jo=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new G(512,512),this.mapType=ge,this.map=null,this.mapPass=null,this.matrix=new Hn,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new ca,this._frameExtents=new G(1,1),this._viewportCount=1,this._viewports=[new Ln(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;Ko.setFromMatrixPosition(e.matrixWorld),t.position.copy(Ko),qo.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(qo),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,n,r){Go.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),n.setFromProjectionMatrix(Go,e.coordinateSystem,e.reversedDepth);let i=this._frameExtents,a=r?r.z/i.x:1,o=r?r.w/i.y:1,s=r?r.x/i.x:0,c=r?r.y/i.y:0;e.coordinateSystem===2001||e.reversedDepth?t.set(.5*a,0,0,.5*a+s,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):t.set(.5*a,0,0,.5*a+s,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),t.multiply(Go)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},Yo=new K,Xo=new vn,Zo=new K,Qo=class extends hr{constructor(){super(),this.isCamera=!0,this.type=`Camera`,this.matrixWorldInverse=new Hn,this.projectionMatrix=new Hn,this.projectionMatrixInverse=new Hn,this.coordinateSystem=Nt,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(Yo,Xo,Zo),Zo.x===1&&Zo.y===1&&Zo.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Yo,Xo,Zo.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){super.updateWorldMatrix(e,t,n),this.matrixWorld.decompose(Yo,Xo,Zo),Zo.x===1&&Zo.y===1&&Zo.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Yo,Xo,Zo.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},$o=new K,es=new G,ts=new G,ns=class extends Qo{constructor(e=50,t=1,n=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type=`PerspectiveCamera`,this.fov=e,this.zoom=1,this.near=n,this.far=r,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=Jt*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(qt*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Jt*2*Math.atan(Math.tan(qt*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){$o.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set($o.x,$o.y).multiplyScalar(-e/$o.z),$o.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set($o.x,$o.y).multiplyScalar(-e/$o.z)}getViewSize(e,t){return this.getViewBounds(e,es,ts),t.subVectors(ts,es)}setViewOffset(e,t,n,r,i,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=i,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(qt*.5*this.fov)/this.zoom,n=2*t,r=this.aspect*n,i=-.5*r,a=this.view;if(this.view!==null&&this.view.enabled){let e=a.fullWidth,o=a.fullHeight;i+=a.offsetX*r/e,t-=a.offsetY*n/o,r*=a.width/e,n*=a.height/o}let o=this.filmOffset;o!==0&&(i+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(i,i+r,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},rs=class extends Qo{constructor(e=-1,t=1,n=1,r=-1,i=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type=`OrthographicCamera`,this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=r,this.near=i,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,r,i,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=i,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,r=(this.top+this.bottom)/2,i=n-e,a=n+e,o=r+t,s=r-t;if(this.view!==null&&this.view.enabled){let e=(this.right-this.left)/this.view.fullWidth/this.zoom,t=(this.top-this.bottom)/this.view.fullHeight/this.zoom;i+=e*this.view.offsetX,a=i+e*this.view.width,o-=t*this.view.offsetY,s=o-t*this.view.height}this.projectionMatrix.makeOrthographic(i,a,o,s,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},is=class extends Jo{constructor(){super(new rs(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},as=class extends Uo{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type=`DirectionalLight`,this.position.copy(hr.DEFAULT_UP),this.updateMatrix(),this.target=new hr,this.shadow=new is}dispose(){super.dispose(),this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}},os=class extends Uo{constructor(e,t){super(e,t),this.isAmbientLight=!0,this.type=`AmbientLight`}},ss=class extends vi{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type=`InstancedBufferGeometry`,this.instanceCount=1/0}copy(e){return super.copy(e),this.instanceCount=e.instanceCount,this}toJSON(){let e=super.toJSON();return e.instanceCount=this.instanceCount,e.isInstancedBufferGeometry=!0,e}},cs=-90,ls=1,us=class extends hr{constructor(e,t,n){super(),this.type=`CubeCamera`,this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let r=new ns(cs,ls,e,t);r.layers=this.layers,this.add(r);let i=new ns(cs,ls,e,t);i.layers=this.layers,this.add(i);let a=new ns(cs,ls,e,t);a.layers=this.layers,this.add(a);let o=new ns(cs,ls,e,t);o.layers=this.layers,this.add(o);let s=new ns(cs,ls,e,t);s.layers=this.layers,this.add(s);let c=new ns(cs,ls,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,r,i,a,o,s]=t;for(let e of t)this.remove(e);if(e===2e3)n.up.set(0,1,0),n.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),i.up.set(0,0,-1),i.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),s.up.set(0,1,0),s.lookAt(0,0,-1);else if(e===2001)n.up.set(0,-1,0),n.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),i.up.set(0,0,1),i.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),s.up.set(0,-1,0),s.lookAt(0,0,-1);else throw Error(`THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: `+e);for(let e of t)this.add(e),e.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[i,a,o,s,c,l]=this.children,u=e.getRenderTarget(),d=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),p=e.xr.enabled;e.xr.enabled=!1;let m=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let h=!1;h=e.isWebGLRenderer===!0?e.state.buffers.depth.getReversed():e.reversedDepthBuffer,e.setRenderTarget(n,0,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,i),e.setRenderTarget(n,1,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,2,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,3,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,s),e.setRenderTarget(n,4,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),n.texture.mipmapsAutoUpdate=m,e.setRenderTarget(n,5,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(u,d,f),e.xr.enabled=p,n.texture.needsPMREMUpdate=!0}},ds=class extends ns{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}},fs=`\\[\\]\\.:\\/`,ps=RegExp(`[\\[\\]\\.:\\/]`,`g`),ms=`[^\\[\\]\\.:\\/]`,hs=`[^`+fs.replace(`\\.`,``)+`]`,gs=`((?:WC+[\\/:])*)`.replace(`WC`,ms),_s=`(WCOD+)?`.replace(`WCOD`,hs),vs=`(?:\\.(WC+)(?:\\[(.+)\\])?)?`.replace(`WC`,ms),ys=`\\.(WC+)(?:\\[(.+)\\])?`.replace(`WC`,ms),bs=RegExp(`^`+gs+_s+vs+ys+`$`),xs=[`material`,`materials`,`bones`,`map`],Ss=class{constructor(e,t,n){let r=n||Cs.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,r)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,r=this._bindings[n];r!==void 0&&r.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let r=this._targetGroup.nCachedObjects_,i=n.length;r!==i;++r)n[r].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},Cs=class e{constructor(t,n,r){this.path=n,this.parsedPath=r||e.parseTrackName(n),this.node=e.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,n,r){return t&&t.isAnimationObjectGroup?new e.Composite(t,n,r):new e(t,n,r)}static sanitizeNodeName(e){return e.replace(/\s/g,`_`).replace(ps,``)}static parseTrackName(e){let t=bs.exec(e);if(t===null)throw Error(`THREE.PropertyBinding: Cannot parse trackName: `+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},r=n.nodeName&&n.nodeName.lastIndexOf(`.`);if(r!==void 0&&r!==-1){let e=n.nodeName.substring(r+1);xs.indexOf(e)!==-1&&(n.nodeName=n.nodeName.substring(0,r),n.objectName=e)}if(n.propertyName===null||n.propertyName.length===0)throw Error(`THREE.PropertyBinding: can not parse propertyName from trackName: `+e);return n}static findNode(e,t){if(t===void 0||t===``||t===`.`||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(e){for(let r=0;r<e.length;r++){let i=e[r];if(i.name===t||i.uuid===t)return i;let a=n(i.children);if(a)return a}return null},r=n(e.children);if(r)return r}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)e[t++]=n[r]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let t=this.node,n=this.parsedPath,r=n.objectName,i=n.propertyName,a=n.propertyIndex;if(t||(t=e.findNode(this.rootNode,n.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){V(`PropertyBinding: No target node found for track: `+this.path+`.`);return}if(r){let e=n.objectIndex;switch(r){case`materials`:if(!t.material){H(`PropertyBinding: Can not bind to material as node does not have a material.`,this);return}if(!t.material.materials){H(`PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.`,this);return}t=t.material.materials;break;case`bones`:if(!t.skeleton){H(`PropertyBinding: Can not bind to bones as node does not have a skeleton.`,this);return}t=t.skeleton.bones;for(let n=0;n<t.length;n++)if(t[n].name===e){e=n;break}break;case`map`:if(`map`in t){t=t.map;break}if(!t.material){H(`PropertyBinding: Can not bind to material as node does not have a material.`,this);return}if(!t.material.map){H(`PropertyBinding: Can not bind to material.map as node.material does not have a map.`,this);return}t=t.material.map;break;default:if(t[r]===void 0){H(`PropertyBinding: Can not bind to objectName of node undefined.`,this);return}t=t[r]}if(e!==void 0){if(t[e]===void 0){H(`PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.`,this,t);return}t=t[e]}}let o=t[i];if(o===void 0){H(`PropertyBinding: Trying to update property for track: `+n.nodeName+`.`+i+` but it wasn't found.`,t);return}let s=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?s=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(s=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(a!==void 0){if(i===`morphTargetInfluences`){if(!t.geometry){H(`PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.`,this);return}if(!t.geometry.morphAttributes){H(`PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.`,this);return}t.morphTargetDictionary[a]!==void 0&&(a=t.morphTargetDictionary[a])}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=a}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=i;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][s]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Cs.Composite=Ss,Cs.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3},Cs.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2},Cs.prototype.GetterByBindingType=[Cs.prototype._getValue_direct,Cs.prototype._getValue_array,Cs.prototype._getValue_arrayElement,Cs.prototype._getValue_toArray],Cs.prototype.SetterByBindingTypeAndVersioning=[[Cs.prototype._setValue_direct,Cs.prototype._setValue_direct_setNeedsUpdate,Cs.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Cs.prototype._setValue_array,Cs.prototype._setValue_array_setNeedsUpdate,Cs.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Cs.prototype._setValue_arrayElement,Cs.prototype._setValue_arrayElement_setNeedsUpdate,Cs.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Cs.prototype._setValue_fromArray,Cs.prototype._setValue_fromArray_setNeedsUpdate,Cs.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var ws=new Hn,Ts=class{constructor(e,t,n=0,r=1/0){this.ray=new Ni(e,t),this.near=n,this.far=r,this.camera=null,this.layers=new $n,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,t.projectionMatrix.elements[14]).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):H(`Raycaster: Unsupported camera type: `+t.type)}setFromXRController(e){return ws.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(ws),this}intersectObject(e,t=!0,n=[]){return Ds(e,this,n,t),n.sort(Es),n}intersectObjects(e,t=!0,n=[]){for(let r=0,i=e.length;r<i;r++)Ds(e[r],this,n,t);return n.sort(Es),n}};function Es(e,t){return e.distance-t.distance}function Ds(e,t,n,r){let i=!0;if(e.layers.test(t.layers)&&e.raycast(t,n)===!1&&(i=!1),i===!0&&r===!0){let r=e.children;for(let e=0,i=r.length;e<i;e++)Ds(r[e],t,n,!0)}}var Os=class{constructor(e=1,t=0,n=0){this.radius=e,this.phi=t,this.theta=n}set(e,t,n){return this.radius=e,this.phi=t,this.theta=n,this}copy(e){return this.radius=e.radius,this.phi=e.phi,this.theta=e.theta,this}makeSafe(){let e=1e-6;return this.phi=U(this.phi,e,Math.PI-e),this}setFromVector3(e){return this.setFromCartesianCoords(e.x,e.y,e.z)}setFromCartesianCoords(e,t,n){return this.radius=Math.sqrt(e*e+t*t+n*n),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(e,n),this.phi=Math.acos(U(t/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}};(class{static{this.prototype.isMatrix2=!0}constructor(e,t,n,r){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,r)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,r){let i=this.elements;return i[0]=e,i[2]=t,i[1]=n,i[3]=r,this}});var ks=class extends Wt{constructor(e,t=null){super(),this.object=e,this.domElement=t,this.enabled=!0,this.state=-1,this.keys={},this.mouseButtons={LEFT:null,MIDDLE:null,RIGHT:null},this.touches={ONE:null,TWO:null}}connect(e){this.domElement!==null&&this.disconnect(),this.domElement=e}disconnect(){}dispose(){}update(){}};function As(e,t,n,r){let i=js(r);switch(n){case R:return e*t;case Me:case Ne:return e*t/i.components*i.byteLength;case B:case Pe:return e*t*2/i.components*i.byteLength;case ke:return e*t*3/i.components*i.byteLength;case Ae:case Fe:return e*t*4/i.components*i.byteLength;case Ie:case Le:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case Re:case ze:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case Ve:case Ue:return Math.max(e,16)*Math.max(t,8)/4;case Be:case He:return Math.max(e,8)*Math.max(t,8)/2;case We:case Ge:case qe:case Je:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case Ke:case Ye:case Xe:case Ze:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case Qe:return Math.floor((e+4)/5)*Math.floor((t+3)/4)*16;case $e:return Math.floor((e+4)/5)*Math.floor((t+4)/5)*16;case et:return Math.floor((e+5)/6)*Math.floor((t+4)/5)*16;case tt:return Math.floor((e+5)/6)*Math.floor((t+5)/6)*16;case nt:return Math.floor((e+7)/8)*Math.floor((t+4)/5)*16;case rt:return Math.floor((e+7)/8)*Math.floor((t+5)/6)*16;case it:return Math.floor((e+7)/8)*Math.floor((t+7)/8)*16;case at:return Math.floor((e+9)/10)*Math.floor((t+4)/5)*16;case ot:return Math.floor((e+9)/10)*Math.floor((t+5)/6)*16;case st:return Math.floor((e+9)/10)*Math.floor((t+7)/8)*16;case ct:return Math.floor((e+9)/10)*Math.floor((t+9)/10)*16;case lt:return Math.floor((e+11)/12)*Math.floor((t+9)/10)*16;case ut:return Math.floor((e+11)/12)*Math.floor((t+11)/12)*16;case dt:case ft:case pt:return Math.ceil(e/4)*Math.ceil(t/4)*16;case mt:case ht:return Math.ceil(e/4)*Math.ceil(t/4)*8;case gt:case _t:return Math.ceil(e/4)*Math.ceil(t/4)*16}throw Error(`Unable to determine texture byte length for ${n} format.`)}function js(e){switch(e){case ge:case _e:return{byteLength:1,components:1};case ye:case ve:case Ce:return{byteLength:2,components:1};case we:case Te:return{byteLength:2,components:4};case xe:case be:case Se:return{byteLength:4,components:1};case De:case Oe:return{byteLength:4,components:3}}throw Error(`THREE.TextureUtils: Unknown texture type ${e}.`)}typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`register`,{detail:{revision:`187`}})),typeof window<`u`&&(window.__THREE__?V(`WARNING: Multiple instances of Three.js being imported.`):window.__THREE__=`187`);function Ms(){let e=null,t=!1,n=null,r=null;function i(t,a){r=e.requestAnimationFrame(i),n(t,a)}return{start:function(){t!==!0&&n!==null&&e!==null&&(r=e.requestAnimationFrame(i),t=!0)},stop:function(){e!==null&&e.cancelAnimationFrame(r),t=!1},setAnimationLoop:function(e){n=e},setContext:function(t){e=t}}}function Ns(e){let t=new WeakMap;function n(t,n){let r=t.array,i=t.usage,a=r.byteLength,o=e.createBuffer();e.bindBuffer(n,o),e.bufferData(n,r,i),t.onUploadCallback();let s;if(r instanceof Float32Array)s=e.FLOAT;else if(typeof Float16Array<`u`&&r instanceof Float16Array)s=e.HALF_FLOAT;else if(r instanceof Uint16Array)s=t.isFloat16BufferAttribute?e.HALF_FLOAT:e.UNSIGNED_SHORT;else if(r instanceof Int16Array)s=e.SHORT;else if(r instanceof Uint32Array)s=e.UNSIGNED_INT;else if(r instanceof Int32Array)s=e.INT;else if(r instanceof Int8Array)s=e.BYTE;else if(r instanceof Uint8Array)s=e.UNSIGNED_BYTE;else if(r instanceof Uint8ClampedArray)s=e.UNSIGNED_BYTE;else throw Error(`THREE.WebGLAttributes: Unsupported buffer data format: `+r);return{buffer:o,type:s,bytesPerElement:r.BYTES_PER_ELEMENT,version:t.version,size:a}}function r(t,n,r){let i=n.array,a=n.updateRanges;if(e.bindBuffer(r,t),a.length===0)e.bufferSubData(r,0,i);else{a.sort((e,t)=>e.start-t.start);let t=0;for(let e=1;e<a.length;e++){let n=a[t],r=a[e];r.start<=n.start+n.count+1?n.count=Math.max(n.count,r.start+r.count-n.start):(++t,a[t]=r)}a.length=t+1;for(let t=0,n=a.length;t<n;t++){let n=a[t];e.bufferSubData(r,n.start*i.BYTES_PER_ELEMENT,i,n.start,n.count)}n.clearUpdateRanges()}n.onUploadCallback()}function i(e){return e.isInterleavedBufferAttribute&&(e=e.data),t.get(e)}function a(n){n.isInterleavedBufferAttribute&&(n=n.data);let r=t.get(n);r&&(e.deleteBuffer(r.buffer),t.delete(n))}function o(e,i){if(e.isInterleavedBufferAttribute&&(e=e.data),e.isGLBufferAttribute){let n=t.get(e);(!n||n.version<e.version)&&t.set(e,{buffer:e.buffer,type:e.type,bytesPerElement:e.elementSize,version:e.version});return}let a=t.get(e);if(a===void 0)t.set(e,n(e,i));else if(a.version<e.version){if(a.size!==e.array.byteLength)throw Error(`THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.`);r(a.buffer,e,i),a.version=e.version}}return{get:i,remove:a,update:o}}var Ps={alphahash_fragment:`#ifdef USE_ALPHAHASH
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
}`},J={common:{diffuse:{value:new q(0xffffff)},opacity:{value:1},map:{value:null},mapTransform:{value:new xn},alphaMap:{value:null},alphaMapTransform:{value:new xn},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new xn}},envmap:{envMap:{value:null},envMapRotation:{value:new xn},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new xn}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new xn}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new xn},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new xn},normalScale:{value:new G(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new xn},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new xn}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new xn}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new xn}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new q(0xffffff)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new q(0xffffff)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new xn},alphaTest:{value:0},uvTransform:{value:new xn}},sprite:{diffuse:{value:new q(0xffffff)},opacity:{value:1},center:{value:new G(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new xn},alphaMap:{value:null},alphaMapTransform:{value:new xn},alphaTest:{value:0}}},Fs={basic:{uniforms:uo([J.common,J.specularmap,J.envmap,J.aomap,J.lightmap,J.fog]),vertexShader:Ps.meshbasic_vert,fragmentShader:Ps.meshbasic_frag},lambert:{uniforms:uo([J.common,J.specularmap,J.envmap,J.aomap,J.lightmap,J.emissivemap,J.bumpmap,J.normalmap,J.displacementmap,J.fog,J.lights,{emissive:{value:new q(0)},envMapIntensity:{value:1}}]),vertexShader:Ps.meshlambert_vert,fragmentShader:Ps.meshlambert_frag},phong:{uniforms:uo([J.common,J.specularmap,J.envmap,J.aomap,J.lightmap,J.emissivemap,J.bumpmap,J.normalmap,J.displacementmap,J.fog,J.lights,{emissive:{value:new q(0)},specular:{value:new q(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:Ps.meshphong_vert,fragmentShader:Ps.meshphong_frag},standard:{uniforms:uo([J.common,J.envmap,J.aomap,J.lightmap,J.emissivemap,J.bumpmap,J.normalmap,J.displacementmap,J.roughnessmap,J.metalnessmap,J.fog,J.lights,{emissive:{value:new q(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Ps.meshphysical_vert,fragmentShader:Ps.meshphysical_frag},toon:{uniforms:uo([J.common,J.aomap,J.lightmap,J.emissivemap,J.bumpmap,J.normalmap,J.displacementmap,J.gradientmap,J.fog,J.lights,{emissive:{value:new q(0)}}]),vertexShader:Ps.meshtoon_vert,fragmentShader:Ps.meshtoon_frag},matcap:{uniforms:uo([J.common,J.bumpmap,J.normalmap,J.displacementmap,J.fog,{matcap:{value:null}}]),vertexShader:Ps.meshmatcap_vert,fragmentShader:Ps.meshmatcap_frag},points:{uniforms:uo([J.points,J.fog]),vertexShader:Ps.points_vert,fragmentShader:Ps.points_frag},dashed:{uniforms:uo([J.common,J.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Ps.linedashed_vert,fragmentShader:Ps.linedashed_frag},depth:{uniforms:uo([J.common,J.displacementmap]),vertexShader:Ps.depth_vert,fragmentShader:Ps.depth_frag},normal:{uniforms:uo([J.common,J.bumpmap,J.normalmap,J.displacementmap,{opacity:{value:1}}]),vertexShader:Ps.meshnormal_vert,fragmentShader:Ps.meshnormal_frag},sprite:{uniforms:uo([J.sprite,J.fog]),vertexShader:Ps.sprite_vert,fragmentShader:Ps.sprite_frag},background:{uniforms:{uvTransform:{value:new xn},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Ps.background_vert,fragmentShader:Ps.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new xn}},vertexShader:Ps.backgroundCube_vert,fragmentShader:Ps.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Ps.cube_vert,fragmentShader:Ps.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Ps.equirect_vert,fragmentShader:Ps.equirect_frag},distance:{uniforms:uo([J.common,J.displacementmap,{referencePosition:{value:new K},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Ps.distance_vert,fragmentShader:Ps.distance_frag},shadow:{uniforms:uo([J.lights,J.fog,{color:{value:new q(0)},opacity:{value:1}}]),vertexShader:Ps.shadow_vert,fragmentShader:Ps.shadow_frag}};Fs.physical={uniforms:uo([Fs.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new xn},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new xn},clearcoatNormalScale:{value:new G(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new xn},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new xn},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new xn},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new xn},sheen:{value:0},sheenColor:{value:new q(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new xn},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new xn},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new xn},transmissionSamplerSize:{value:new G},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new xn},attenuationDistance:{value:0},attenuationColor:{value:new q(0)},specularColor:{value:new q(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new xn},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new xn},anisotropyVector:{value:new G},anisotropyMap:{value:null},anisotropyMapTransform:{value:new xn}}]),vertexShader:Ps.meshphysical_vert,fragmentShader:Ps.meshphysical_frag};var Is={r:0,b:0,g:0},Ls=new Hn,Rs=new xn;Rs.set(-1,0,0,0,1,0,0,0,1);function zs(e,t,n,r,i,a){let o=new q(0),s=i===!0?0:1,c,l,u=null,d=0,f=null;function p(e){let n=e.isScene===!0?e.background:null;if(n&&n.isTexture){let r=e.backgroundBlurriness>0;n=t.get(n,r)}return n}function m(t){let r=!1,i=p(t);i===null?g(o,s):i&&i.isColor&&(g(i,1),r=!0);let c=e.xr.getEnvironmentBlendMode();c===`additive`?n.buffers.color.setClear(0,0,0,1,a):c===`alpha-blend`&&n.buffers.color.setClear(0,0,0,0,a),(e.autoClear||r)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil))}function h(t,n){let i=p(n);i&&i.isCubeTexture?(l===void 0&&(l=new Ki(new Ca(1,1,1),new vo({name:`BackgroundCubeMaterial`,uniforms:lo(Fs.backgroundCube.uniforms),vertexShader:Fs.backgroundCube.vertexShader,fragmentShader:Fs.backgroundCube.fragmentShader,side:1,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute(`normal`),l.geometry.deleteAttribute(`uv`),l.onBeforeRender=function(e,t,n){this.matrixWorld.copyPosition(n.matrixWorld)},Object.defineProperty(l.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),r.update(l)),l.material.uniforms.envMap.value=i,l.material.uniforms.backgroundBlurriness.value=n.backgroundBlurriness,l.material.uniforms.backgroundIntensity.value=n.backgroundIntensity,l.material.uniforms.backgroundRotation.value.setFromMatrix4(Ls.makeRotationFromEuler(n.backgroundRotation)).transpose(),i.isRenderTargetTexture===!1&&l.material.uniforms.backgroundRotation.value.premultiply(Rs),l.material.toneMapped=En.getTransfer(i.colorSpace)!==kt,(u!==i||d!==i.version||f!==e.toneMapping)&&(l.material.needsUpdate=!0,u=i,d=i.version,f=e.toneMapping),l.layers.enableAll(),t.unshift(l,l.geometry,l.material,0,0,null)):i&&i.isTexture&&(c===void 0&&(c=new Ki(new co(2,2),new vo({name:`BackgroundMaterial`,uniforms:lo(Fs.background.uniforms),vertexShader:Fs.background.vertexShader,fragmentShader:Fs.background.fragmentShader,side:0,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute(`normal`),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),r.update(c)),c.material.uniforms.t2D.value=i,c.material.uniforms.backgroundIntensity.value=n.backgroundIntensity,c.material.toneMapped=En.getTransfer(i.colorSpace)!==kt,i.matrixAutoUpdate===!0&&i.updateMatrix(),c.material.uniforms.uvTransform.value.copy(i.matrix),(u!==i||d!==i.version||f!==e.toneMapping)&&(c.material.needsUpdate=!0,u=i,d=i.version,f=e.toneMapping),c.layers.enableAll(),t.unshift(c,c.geometry,c.material,0,0,null))}function g(t,r){t.getRGB(Is,mo(e)),n.buffers.color.setClear(Is.r,Is.g,Is.b,r,a)}function _(){l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return o},setClearColor:function(e,t=1){o.set(e),s=t,g(o,s)},getClearAlpha:function(){return s},setClearAlpha:function(e){s=e,g(o,s)},render:m,addToRenderList:h,dispose:_}}function Bs(e,t){let n=e.getParameter(e.MAX_VERTEX_ATTRIBS),r={},i=f(null),a=i,o=!1;function s(n,r,i,s,c){let u=!1,f=d(n,s,i,r);a!==f&&(a=f,l(a.object)),u=p(n,s,i,c),u&&m(n,s,i,c),c!==null&&t.update(c,e.ELEMENT_ARRAY_BUFFER),(u||o)&&(o=!1,b(n,r,i,s),c!==null&&e.bindBuffer(e.ELEMENT_ARRAY_BUFFER,t.get(c).buffer))}function c(){return e.createVertexArray()}function l(t){return e.bindVertexArray(t)}function u(t){return e.deleteVertexArray(t)}function d(e,t,n,i){let a=i.wireframe===!0,o=r[t.id];o===void 0&&(o={},r[t.id]=o);let s=e.isInstancedMesh===!0?e.id:0,l=o[s];l===void 0&&(l={},o[s]=l);let u=l[n.id];u===void 0&&(u={},l[n.id]=u);let d=u[a];return d===void 0&&(d=f(c()),u[a]=d),d}function f(e){let t=[],r=[],i=[];for(let e=0;e<n;e++)t[e]=0,r[e]=0,i[e]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:t,enabledAttributes:r,attributeDivisors:i,object:e,attributes:{},index:null}}function p(e,t,n,r){let i=a.attributes,o=t.attributes,s=0,c=n.getAttributes();for(let t in c)if(c[t].location>=0){let n=i[t],r=o[t];if(r===void 0&&(t===`instanceMatrix`&&e.instanceMatrix&&(r=e.instanceMatrix),t===`instanceColor`&&e.instanceColor&&(r=e.instanceColor)),n===void 0||n.attribute!==r||r&&n.data!==r.data)return!0;s++}return a.attributesNum!==s||a.index!==r}function m(e,t,n,r){let i={},o=t.attributes,s=0,c=n.getAttributes();for(let t in c)if(c[t].location>=0){let n=o[t];n===void 0&&(t===`instanceMatrix`&&e.instanceMatrix&&(n=e.instanceMatrix),t===`instanceColor`&&e.instanceColor&&(n=e.instanceColor));let r={};r.attribute=n,n&&n.data&&(r.data=n.data),i[t]=r,s++}a.attributes=i,a.attributesNum=s,a.index=r}function h(){let e=a.newAttributes;for(let t=0,n=e.length;t<n;t++)e[t]=0}function g(e){_(e,0)}function _(t,n){let r=a.newAttributes,i=a.enabledAttributes,o=a.attributeDivisors;r[t]=1,i[t]===0&&(e.enableVertexAttribArray(t),i[t]=1),o[t]!==n&&(e.vertexAttribDivisor(t,n),o[t]=n)}function v(){let t=a.newAttributes,n=a.enabledAttributes;for(let r=0,i=n.length;r<i;r++)n[r]!==t[r]&&(e.disableVertexAttribArray(r),n[r]=0)}function y(t,n,r,i,a,o,s){s===!0?e.vertexAttribIPointer(t,n,r,a,o):e.vertexAttribPointer(t,n,r,i,a,o)}function b(n,r,i,a){h();let o=a.attributes,s=i.getAttributes(),c=r.defaultAttributeValues;for(let r in s){let i=s[r];if(i.location>=0){let s=o[r];if(s===void 0&&(r===`instanceMatrix`&&n.instanceMatrix&&(s=n.instanceMatrix),r===`instanceColor`&&n.instanceColor&&(s=n.instanceColor)),s!==void 0){let r=s.normalized,o=s.itemSize,c=t.get(s);if(c===void 0)continue;let l=c.buffer,u=c.type,d=c.bytesPerElement,f=u===e.INT||u===e.UNSIGNED_INT||s.gpuType===1013;if(s.isInterleavedBufferAttribute){let t=s.data,c=t.isInterleavedBuffer===!0?t.stride:t.itemSize,p=s.offset;if(t.isInstancedInterleavedBuffer||t.isInstancedBufferAttribute){for(let e=0;e<i.locationSize;e++)_(i.location+e,t.meshPerAttribute);n.isInstancedMesh!==!0&&a._maxInstanceCount===void 0&&(a._maxInstanceCount=t.meshPerAttribute*t.count)}else for(let e=0;e<i.locationSize;e++)g(i.location+e);e.bindBuffer(e.ARRAY_BUFFER,l);for(let e=0;e<i.locationSize;e++)y(i.location+e,o/i.locationSize,u,r,c*d,(p+o/i.locationSize*e)*d,f)}else{if(s.isInstancedBufferAttribute){for(let e=0;e<i.locationSize;e++)_(i.location+e,s.meshPerAttribute);n.isInstancedMesh!==!0&&a._maxInstanceCount===void 0&&(a._maxInstanceCount=s.meshPerAttribute*s.count)}else for(let e=0;e<i.locationSize;e++)g(i.location+e);e.bindBuffer(e.ARRAY_BUFFER,l);for(let e=0;e<i.locationSize;e++)y(i.location+e,o/i.locationSize,u,r,o*d,o/i.locationSize*e*d,f)}}else if(c!==void 0){let t=c[r];if(t!==void 0)switch(t.length){case 2:e.vertexAttrib2fv(i.location,t);break;case 3:e.vertexAttrib3fv(i.location,t);break;case 4:e.vertexAttrib4fv(i.location,t);break;default:e.vertexAttrib1fv(i.location,t)}}}}v()}function x(){T();for(let e in r){let t=r[e];for(let e in t){let n=t[e];for(let e in n){let t=n[e];for(let e in t)u(t[e].object),delete t[e];delete n[e]}}delete r[e]}}function S(e){if(r[e.id]===void 0)return;let t=r[e.id];for(let e in t){let n=t[e];for(let e in n){let t=n[e];for(let e in t)u(t[e].object),delete t[e];delete n[e]}}delete r[e.id]}function C(e){for(let t in r){let n=r[t];for(let t in n){let r=n[t];if(r[e.id]===void 0)continue;let i=r[e.id];for(let e in i)u(i[e].object),delete i[e];delete r[e.id]}}}function w(e){for(let t in r){let n=r[t],i=e.isInstancedMesh===!0?e.id:0,a=n[i];if(a!==void 0){for(let e in a){let t=a[e];for(let e in t)u(t[e].object),delete t[e];delete a[e]}delete n[i],Object.keys(n).length===0&&delete r[t]}}}function T(){E(),o=!0,a!==i&&(a=i,l(a.object))}function E(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:s,reset:T,resetDefaultState:E,dispose:x,releaseStatesOfGeometry:S,releaseStatesOfObject:w,releaseStatesOfProgram:C,initAttributes:h,enableAttribute:g,disableUnusedAttributes:v}}function Vs(e,t,n){let r;this.setMode=function(e){r=e},this.render=function(t,i){e.drawArrays(r,t,i),n.update(i,r,1)},this.renderInstances=function(t,i,a){a!==0&&(e.drawArraysInstanced(r,t,i,a),n.update(i,r,a))},this.renderMultiDraw=function(e,i,a){if(a===0)return;t.get(`WEBGL_multi_draw`).multiDrawArraysWEBGL(r,e,0,i,0,a);let o=0;for(let e=0;e<a;e++)o+=i[e];n.update(o,r,1)}}function Hs(e,t,n,r){let i;function a(){if(i!==void 0)return i;if(t.has(`EXT_texture_filter_anisotropic`)===!0){let n=t.get(`EXT_texture_filter_anisotropic`);i=e.getParameter(n.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i}function o(t){return t===1023||r.convert(t)===e.getParameter(e.IMPLEMENTATION_COLOR_READ_FORMAT)}function s(n){let i=n===1016&&(t.has(`EXT_color_buffer_half_float`)||t.has(`EXT_color_buffer_float`));return!(n!==1009&&n!==1015&&!i&&r.convert(n)!==e.getParameter(e.IMPLEMENTATION_COLOR_READ_TYPE))}function c(t){if(t===`highp`){if(e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.HIGH_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.HIGH_FLOAT).precision>0)return`highp`;t=`mediump`}return t===`mediump`&&e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.MEDIUM_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.MEDIUM_FLOAT).precision>0?`mediump`:`lowp`}let l=n.precision===void 0?`highp`:n.precision,u=c(l);u!==l&&(V(`WebGLRenderer:`,l,`not supported, using`,u,`instead.`),l=u);let d=n.reversedDepthBuffer===!0&&t.has(`EXT_clip_control`),f=n.logarithmicDepthBuffer===!0&&d===!1;n.reversedDepthBuffer===!0&&d===!1&&V(`WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer.`),n.logarithmicDepthBuffer===!0&&d===!0&&V(`WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.`);let p=e.getParameter(e.MAX_TEXTURE_IMAGE_UNITS),m=e.getParameter(e.MAX_VERTEX_TEXTURE_IMAGE_UNITS),h=e.getParameter(e.MAX_TEXTURE_SIZE),g=e.getParameter(e.MAX_CUBE_MAP_TEXTURE_SIZE),_=e.getParameter(e.MAX_VERTEX_ATTRIBS),v=e.getParameter(e.MAX_VERTEX_UNIFORM_VECTORS),y=e.getParameter(e.MAX_VARYING_VECTORS),b=e.getParameter(e.MAX_FRAGMENT_UNIFORM_VECTORS),x=e.getParameter(e.MAX_SAMPLES),S=e.getParameter(e.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:a,getMaxPrecision:c,textureFormatReadable:o,textureTypeReadable:s,precision:l,logarithmicDepthBuffer:f,reversedDepthBuffer:d,maxTextures:p,maxVertexTextures:m,maxTextureSize:h,maxCubemapSize:g,maxAttributes:_,maxVertexUniforms:v,maxVaryings:y,maxFragmentUniforms:b,maxSamples:x,samples:S}}function Us(e){let t=this,n=null,r=0,i=!1,a=!1,o=new Ei,s=new xn,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(e,t){let n=e.length!==0||t||r!==0||i;return i=t,r=e.length,n},this.beginShadows=function(){a=!0,u(null)},this.endShadows=function(){a=!1},this.setGlobalState=function(e,t){n=u(e,t,0)},this.setState=function(t,o,s){let d=t.clippingPlanes,f=t.clipIntersection,p=t.clipShadows,m=e.get(t);if(!i||d===null||d.length===0||a&&!p)a?u(null):l();else{let e=a?0:r,t=e*4,i=m.clippingState||null;c.value=i,i=u(d,o,t,s);for(let e=0;e!==t;++e)i[e]=n[e];m.clippingState=i,this.numIntersection=f?this.numPlanes:0,this.numPlanes+=e}};function l(){c.value!==n&&(c.value=n,c.needsUpdate=r>0),t.numPlanes=r,t.numIntersection=0}function u(e,n,r,i){let a=e===null?0:e.length,l=null;if(a!==0){if(l=c.value,i!==!0||l===null){let t=r+a*4,i=n.matrixWorldInverse;s.getNormalMatrix(i),(l===null||l.length<t)&&(l=new Float32Array(t));for(let t=0,n=r;t!==a;++t,n+=4)o.copy(e[t]).applyMatrix4(i,s),o.normal.toArray(l,n),l[n+3]=o.constant}c.value=l,c.needsUpdate=!0}return t.numPlanes=a,t.numIntersection=0,l}}var Ws=class extends zn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},r=[n,n,n,n,n,n];this.texture=new va(r),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},r=new Ca(5,5,5),i=new vo({name:`CubemapFromEquirect`,uniforms:lo(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:1,blending:0});i.uniforms.tEquirect.value=t;let a=new Ki(r,i),o=t.minFilter;return t.minFilter===1008&&(t.minFilter=pe),new us(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,n=!0,r=!0){let i=e.getRenderTarget();for(let i=0;i<6;i++)e.setRenderTarget(this,i),e.clear(t,n,r);e.setRenderTarget(i)}},Gs=256,Ks=3,qs=20,Js=256,Ys=16,Xs=3,Zs=new K,Qs=new q,$s=class e{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new us(1,10,null),this._boxMesh=new Ki(new Ca(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,r=100,i={}){let{size:a=256,position:o=Zs}=i,s=this._renderer;this._setSize(a);let c=this._allocateTarget(),l=this._getSourceTarget(!0);t>0&&(l.texture.mipmapsAutoUpdate=!1);let u=s.autoClear,d=s.autoClearColor,f=s.autoClearDepth,p=s.autoClearStencil,m=e.background;s.autoClear=!0,s.autoClearColor=!0,s.autoClearDepth=!0,s.autoClearStencil=!0,m===null&&(e.background=s.getClearColor(Qs));let h=new us(n,r,l);return h.position.copy(o),h.update(s,e),s.autoClear=u,s.autoClearColor=d,s.autoClearDepth=f,s.autoClearStencil=p,e.background=m,t>0&&(l.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=oc(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=ac(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(Gs,fn(e))}_fromTexture(e,t){e.mapping===301||e.mapping===302?this._setSize(e.image.length===0?Gs:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let n=t||this._allocateTarget();return this._textureToCubemap(e),this._applyPMREM(n),n}_allocateTarget(){let e=this._cubeSize,t=ec(e,!1,!1),n=Math.log2(e)-Ks;for(let r=0;r<=n;r++)t.texture.mipmaps.push({width:e>>r,height:e>>r});return t.texture.name=`PMREM`,t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=ec(t,!0,e)),this._sourceTarget}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(e,t,n){let r=this._boxMesh,i=this._cubeCamera;r.material=n,i.renderTarget=e,i.activeMipmapLevel=t;let a=e.width>>t;e.viewport.set(0,0,a,a),i.update(this._renderer,r),e.viewport.set(0,0,e.width,e.height)}_textureToCubemap(e){let t;e.mapping===301||e.mapping===302?(this._cubemapMaterial===null&&(this._cubemapMaterial=oc()),t=this._cubemapMaterial,t.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=ac()),t=this._equirectMaterial),t.uniforms.envMap.value=e,this._renderCube(this._getSourceTarget(),0,t)}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=nc(),this._integrationMaterial=rc());let n=this._cubeSize,r=t.texture.mipmaps.length-1,i=this._ggxMaterial.uniforms;i.envMap.value=this._sourceTarget.texture;let a=this._integrationMaterial.uniforms;a.envMap.value=this._sourceTarget.texture,a.sourceLod.value=Math.log2(n/Ys);for(let o=0;o<=r;o++){let s=e.lodToRoughness(o,r);if(o>r-Xs)a.roughness.value=s,this._renderCube(t,o,this._integrationMaterial);else{let e=s>0?Math.log2(n)+.5*Math.log2(6/(Js*s**4))+.5:0;i.roughness.value=s,i.lodBias.value=e,this._renderCube(t,o,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=ic());let n=this._blurMaterial,r=n.uniforms,i=this._sourceTarget;r.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,r.envMap.value=i.texture,this._renderCube(e,0,n),r.envMap.value=e.texture,this._renderCube(i,0,n)}};function ec(e,t,n){return new Ws(e,{minFilter:he,generateMipmaps:t,type:Ce,colorSpace:Dt,depthBuffer:n})}function tc(e,t,n){return new vo({name:e,uniforms:t,vertexShader:Ps.cube_vert,fragmentShader:n,side:1,blending:0,depthTest:!1,depthWrite:!1})}function nc(){return tc(`PMREMGGXConvolution`,{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Js}u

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
	`)}function rc(){return tc(`PMREMGGXIntegration`,{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Ys}},`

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
	`)}function ic(){return tc(`PMREMSphericalGaussianBlur`,{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${qs}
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
	`)}function ac(){return tc(`PMREMEquirectangularToCubemap`,{envMap:{value:null}},`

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
	`)}function oc(){return tc(`PMREMCubemapToCubemap`,{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function sc(e){let t=new WeakMap,n=new WeakMap,r=null;function i(e,t=!1){return e==null?null:t?o(e):a(e)}function a(n){if(n&&n.isTexture){let r=n.mapping;if(r===303||r===304){if(t.has(n))return s(t.get(n).texture,n.mapping);{let r=n.image;if(r&&r.height>0){let i=new Ws(r.height);return i.fromEquirectangularTexture(e,n),t.set(n,i),n.addEventListener(`dispose`,l),s(i.texture,n.mapping)}return null}}}return n}function o(t){if(t&&t.isTexture&&t.isPMREMTexture!==!0){let i=t.mapping,a=i===303||i===304,o=i===301||i===302;if(a||o){let i=n.get(t),s=i===void 0?0:i.texture.pmremVersion;if(t.isRenderTargetTexture&&t.pmremVersion!==s)return r===null&&(r=new $s(e)),i=a?r.fromEquirectangular(t,i):r.fromCubemap(t,i),i.texture.pmremVersion=t.pmremVersion,n.set(t,i),i.texture;if(i!==void 0)return i.texture;{let s=t.image;return a&&s&&s.height>0||o&&s&&c(s)?(r===null&&(r=new $s(e)),i=a?r.fromEquirectangular(t):r.fromCubemap(t),i.texture.pmremVersion=t.pmremVersion,n.set(t,i),t.addEventListener(`dispose`,u),i.texture):null}}}return t}function s(e,t){return t===303?e.mapping=301:t===304&&(e.mapping=302),e}function c(e){let t=0;for(let n=0;n<6;n++)e[n]!==void 0&&t++;return t===6}function l(e){let n=e.target;n.removeEventListener(`dispose`,l);let r=t.get(n);r!==void 0&&(t.delete(n),r.dispose())}function u(e){let t=e.target;t.removeEventListener(`dispose`,u);let r=n.get(t);r!==void 0&&(n.delete(t),r.dispose())}function d(){t=new WeakMap,n=new WeakMap,r!==null&&(r.dispose(),r=null)}return{get:i,dispose:d}}function cc(e){let t={};function n(n){if(t[n]!==void 0)return t[n];let r=e.getExtension(n);return t[n]=r,r}return{has:function(e){return n(e)!==null},init:function(){n(`EXT_color_buffer_float`),n(`WEBGL_clip_cull_distance`),n(`OES_texture_float_linear`),n(`EXT_color_buffer_half_float`),n(`WEBGL_multisampled_render_to_texture`),n(`WEBGL_render_shared_exponent`)},get:function(e){let t=n(e);return t===null&&Vt(`WebGLRenderer: `+e+` extension not supported.`),t}}}function lc(e,t,n,r){let i={},a=new WeakMap,o=new FinalizationRegistry(e=>delete i[e]);function s(e){c(e.target)}function c(e){e.index!==null&&t.remove(e.index);for(let n in e.attributes)t.remove(e.attributes[n]);e.removeEventListener(`dispose`,s),delete i[e.id],o.unregister(e);let c=a.get(e);c&&(t.remove(c),a.delete(e)),r.releaseStatesOfGeometry(e),e.isInstancedBufferGeometry===!0&&delete e._maxInstanceCount,n.memory.geometries--}function l(e,t){return i[t.id]===void 0&&(t.addEventListener(`dispose`,s),i[t.id]=new WeakRef(t),o.register(t,t.id,t),n.memory.geometries++),t}function u(n){let r=n.attributes;for(let n in r)t.update(r[n],e.ARRAY_BUFFER)}function d(e){let n=e.index,r=e.attributes.position,i=0;if(r===void 0)return;let o=n===null?r.array.length/3-1:n.array.length,s=new(r.count>=65535?ai:ii)(Math.ceil(o/3)*6,1),c=s.array;if(n!==null){let e=n.array;i=n.version;for(let t=0,n=0;t<o;t+=3){let r=e[t+0],i=e[t+1],a=e[t+2];c[n++]=r,c[n++]=i,c[n++]=i,c[n++]=a,c[n++]=a,c[n++]=r}}else{i=r.version;for(let e=0,t=0;e<o;e+=3){let n=e+0,r=e+1,i=e+2;c[t++]=n,c[t++]=r,c[t++]=r,c[t++]=i,c[t++]=i,c[t++]=n}}s.version=i;let l=a.get(e);l&&t.remove(l),a.set(e,s)}function f(e){let t=a.get(e);if(t){let n=e.index;n!==null&&t.version<n.version&&d(e)}else d(e);return a.get(e)}function p(){for(let e in i){let t=i[e].deref();t!==void 0&&c(t)}}return{get:l,update:u,getWireframeAttribute:f,dispose:p}}function uc(e,t,n){let r,i,a;this.setMode=function(e){r=e},this.setIndex=function(e){i=e.type,a=e.bytesPerElement},this.render=function(t,o){e.drawElements(r,o,i,t*a),n.update(o,r,1)},this.renderInstances=function(t,o,s){s!==0&&(e.drawElementsInstanced(r,o,i,t*a,s),n.update(o,r,s))},this.renderMultiDraw=function(e,a,o){if(o===0)return;t.get(`WEBGL_multi_draw`).multiDrawElementsWEBGL(r,a,0,i,e,0,o);let s=0;for(let e=0;e<o;e++)s+=a[e];n.update(s,r,1)}}function dc(e){let t={geometries:0,textures:0},n={frame:0,calls:0,triangles:0,points:0,lines:0};function r(t,r,i){switch(n.calls++,r){case e.TRIANGLES:n.triangles+=t/3*i;break;case e.LINES:n.lines+=t/2*i;break;case e.LINE_STRIP:n.lines+=i*(t-1);break;case e.LINE_LOOP:n.lines+=i*t;break;case e.POINTS:n.points+=i*t;break;default:H(`WebGLInfo: Unknown draw mode:`,r)}}function i(){n.calls=0,n.triangles=0,n.points=0,n.lines=0}return{memory:t,render:n,programs:null,autoReset:!0,reset:i,update:r}}function fc(e,t,n){let r=new WeakMap,i=new Ln;function a(a,o,s){let c=a.morphTargetInfluences,l=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=l===void 0?0:l.length,d=r.get(o);if(d===void 0||d.count!==u){d!==void 0&&d.texture.dispose();let e=o.morphAttributes.position!==void 0,n=o.morphAttributes.normal!==void 0,a=o.morphAttributes.color!==void 0,s=o.morphAttributes.position||[],c=o.morphAttributes.normal||[],l=o.morphAttributes.color||[],f=0;e===!0&&(f=1),n===!0&&(f=2),a===!0&&(f=3);let p=o.attributes.position.count*f,m=1;p>t.maxTextureSize&&(m=Math.ceil(p/t.maxTextureSize),p=t.maxTextureSize);let h=new Float32Array(p*m*4*u),g=new Bn(h,p,m,u);g.type=Se,g.needsUpdate=!0;let _=f*4;for(let t=0;t<u;t++){let r=s[t],o=c[t],u=l[t],d=p*m*4*t;for(let t=0;t<r.count;t++){let s=t*_;e===!0&&(i.fromBufferAttribute(r,t),h[d+s+0]=i.x,h[d+s+1]=i.y,h[d+s+2]=i.z,h[d+s+3]=0),n===!0&&(i.fromBufferAttribute(o,t),h[d+s+4]=i.x,h[d+s+5]=i.y,h[d+s+6]=i.z,h[d+s+7]=0),a===!0&&(i.fromBufferAttribute(u,t),h[d+s+8]=i.x,h[d+s+9]=i.y,h[d+s+10]=i.z,h[d+s+11]=u.itemSize===4?i.w:1)}}d={count:u,texture:g,size:new G(p,m)},r.set(o,d);function v(){g.dispose(),r.delete(o),o.removeEventListener(`dispose`,v)}o.addEventListener(`dispose`,v)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)s.getUniforms().setValue(e,`morphTexture`,a.morphTexture,n);else{let t=0;for(let e=0;e<c.length;e++)t+=c[e];let n=o.morphTargetsRelative?1:1-t;s.getUniforms().setValue(e,`morphTargetBaseInfluence`,n),s.getUniforms().setValue(e,`morphTargetInfluences`,c)}s.getUniforms().setValue(e,`morphTargetsTexture`,d.texture,n),s.getUniforms().setValue(e,`morphTargetsTextureSize`,d.size)}return{update:a}}function pc(e,t,n,r,i){let a=new WeakMap;function o(r){let o=i.render.frame,s=r.geometry,l=t.get(r,s);if(a.get(l)!==o&&(t.update(l),a.set(l,o)),r.isInstancedMesh&&(r.hasEventListener(`dispose`,c)===!1&&r.addEventListener(`dispose`,c),a.get(r)!==o&&(n.update(r.instanceMatrix,e.ARRAY_BUFFER),r.instanceColor!==null&&n.update(r.instanceColor,e.ARRAY_BUFFER),a.set(r,o))),r.isSkinnedMesh){let e=r.skeleton;a.get(e)!==o&&(e.update(),a.set(e,o))}return l}function s(){a=new WeakMap}function c(e){let t=e.target;t.removeEventListener(`dispose`,c),r.releaseStatesOfObject(t),n.remove(t.instanceMatrix),t.instanceColor!==null&&n.remove(t.instanceColor)}return{update:o,dispose:s}}var mc={1:`LINEAR_TONE_MAPPING`,2:`REINHARD_TONE_MAPPING`,3:`CINEON_TONE_MAPPING`,4:`ACES_FILMIC_TONE_MAPPING`,6:`AGX_TONE_MAPPING`,7:`NEUTRAL_TONE_MAPPING`,5:`CUSTOM_TONE_MAPPING`};function hc(e,t,n,r,i,a){let o=new zn(t,n,{type:e,depthBuffer:i,stencilBuffer:a,samples:r?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),s=null,c=null,l=null,u=new vi;u.setAttribute(`position`,new oi([-1,3,0,-1,-1,0,3,-1,0],3)),u.setAttribute(`uv`,new oi([0,2,0,0,2,0],2));let d=new yo({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),f=new Ki(u,d),p=new rs(-1,1,1,-1,0,1),m=null,h=null,g=!1,_,v=null,y=[],b=!1;this.setSize=function(e,t){o.setSize(e,t),s!==null&&s.setSize(e,t),c!==null&&c.setSize(e,t);for(let n=0;n<y.length;n++){let r=y[n];r.setSize&&r.setSize(e,t)}},this.setEffects=function(e){y=e,b=y.length>0&&y[0].isRenderPass===!0;let t=o.width,n=o.height;y.length>0&&s===null&&(s=new zn(t,n,{type:Ce,depthBuffer:!1,stencilBuffer:!1}),c=new zn(t,n,{type:Ce,depthBuffer:!1,stencilBuffer:!1}));let r=i===!0&&y.some(e=>e.needsDepthTexture===!0);r!==(o.depthTexture!==null)&&(r===!0&&l===null&&(l=new ba(t,n),a===!0&&(l.format=z,l.type=Ee)),o.dispose(),o.depthTexture=r?l:null,o.resolveDepthBuffer=r,o.storeMultisampledDepthBuffer=r);for(let e=0;e<y.length;e++){let i=y[e];i.setSize&&i.setSize(t,n),r&&i.needsDepthTexture===!0&&i.setDepthTexture&&i.setDepthTexture(l)}},this.begin=function(e,t){if(g||e.toneMapping===0&&y.length===0)return!1;if(v=t,t!==null){let e=t.width,n=t.height;(o.width!==e||o.height!==n)&&this.setSize(e,n)}return b===!1&&e.setRenderTarget(o),_=e.toneMapping,e.toneMapping=0,!0},this.hasRenderPass=function(){return b},this.end=function(e,t){e.toneMapping=_,g=!0;let n=o,r=s;for(let i=0;i<y.length;i++){let a=y[i];a.enabled!==!1&&(a.render(e,r,n,t),a.needsSwap!==!1&&(n=r,r=r===s?c:s))}if(m!==e.outputColorSpace||h!==e.toneMapping){m=e.outputColorSpace,h=e.toneMapping,d.defines={},En.getTransfer(m)===`srgb`&&(d.defines.SRGB_TRANSFER=``);let t=mc[h];t&&(d.defines[t]=``),d.needsUpdate=!0}d.uniforms.tDiffuse.value=n.texture,e.setRenderTarget(v),e.render(f,p),v=null,g=!1},this.isCompositing=function(){return g},this.dispose=function(){o.dispose(),s!==null&&s.dispose(),c!==null&&c.dispose(),u.dispose(),d.dispose()}}var gc=new In,_c=new ba(1,1),vc=new xa(1),yc=new Bn,bc=new Vn,xc=new va,Sc=[],Cc=[],wc=new Float32Array(16),Tc=new Float32Array(9),Ec=new Float32Array(4);function Dc(e,t,n){let r=e[0];if(r<=0||r>0)return e;let i=t*n,a=Sc[i];if(a===void 0&&(a=new Float32Array(i),Sc[i]=a),t!==0){r.toArray(a,0);for(let r=1,i=0;r!==t;++r)i+=n,e[r].toArray(a,i)}return a}function Oc(e,t){if(e.length!==t.length)return!1;for(let n=0,r=e.length;n<r;n++)if(e[n]!==t[n])return!1;return!0}function kc(e,t){for(let n=0,r=t.length;n<r;n++)e[n]=t[n]}function Ac(e,t){let n=Cc[t];n===void 0&&(n=new Int32Array(t),Cc[t]=n);for(let r=0;r!==t;++r)n[r]=e.allocateTextureUnit();return n}function jc(e,t){let n=this.cache;n[0]!==t&&(e.uniform1f(this.addr,t),n[0]=t)}function Mc(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2f(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(Oc(n,t))return;e.uniform2fv(this.addr,t),kc(n,t)}}function Nc(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3f(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else if(t.r!==void 0)(n[0]!==t.r||n[1]!==t.g||n[2]!==t.b)&&(e.uniform3f(this.addr,t.r,t.g,t.b),n[0]=t.r,n[1]=t.g,n[2]=t.b);else{if(Oc(n,t))return;e.uniform3fv(this.addr,t),kc(n,t)}}function Pc(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4f(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(Oc(n,t))return;e.uniform4fv(this.addr,t),kc(n,t)}}function Fc(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(Oc(n,t))return;e.uniformMatrix2fv(this.addr,!1,t),kc(n,t)}else{if(Oc(n,r))return;Ec.set(r),e.uniformMatrix2fv(this.addr,!1,Ec),kc(n,r)}}function Ic(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(Oc(n,t))return;e.uniformMatrix3fv(this.addr,!1,t),kc(n,t)}else{if(Oc(n,r))return;Tc.set(r),e.uniformMatrix3fv(this.addr,!1,Tc),kc(n,r)}}function Lc(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(Oc(n,t))return;e.uniformMatrix4fv(this.addr,!1,t),kc(n,t)}else{if(Oc(n,r))return;wc.set(r),e.uniformMatrix4fv(this.addr,!1,wc),kc(n,r)}}function Rc(e,t){let n=this.cache;n[0]!==t&&(e.uniform1i(this.addr,t),n[0]=t)}function zc(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2i(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(Oc(n,t))return;e.uniform2iv(this.addr,t),kc(n,t)}}function Bc(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3i(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(Oc(n,t))return;e.uniform3iv(this.addr,t),kc(n,t)}}function Vc(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4i(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(Oc(n,t))return;e.uniform4iv(this.addr,t),kc(n,t)}}function Hc(e,t){let n=this.cache;n[0]!==t&&(e.uniform1ui(this.addr,t),n[0]=t)}function Uc(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2ui(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(Oc(n,t))return;e.uniform2uiv(this.addr,t),kc(n,t)}}function Wc(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3ui(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(Oc(n,t))return;e.uniform3uiv(this.addr,t),kc(n,t)}}function Gc(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4ui(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(Oc(n,t))return;e.uniform4uiv(this.addr,t),kc(n,t)}}function Kc(e){return e.version===0&&(e.compareFunction=519,e.needsUpdate=!0),e}function qc(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i);let a;a=this.type===e.SAMPLER_2D_SHADOW?Kc(_c):gc,n.setTexture2D(t||a,i)}function Jc(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),n.setTexture3D(t||bc,i)}function Yc(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i);let a;a=this.type===e.SAMPLER_CUBE_SHADOW?Kc(vc):xc,n.setTextureCube(t||a,i)}function Xc(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),n.setTexture2DArray(t||yc,i)}function Zc(e){switch(e){case 5126:return jc;case 35664:return Mc;case 35665:return Nc;case 35666:return Pc;case 35674:return Fc;case 35675:return Ic;case 35676:return Lc;case 5124:case 35670:return Rc;case 35667:case 35671:return zc;case 35668:case 35672:return Bc;case 35669:case 35673:return Vc;case 5125:return Hc;case 36294:return Uc;case 36295:return Wc;case 36296:return Gc;case 35678:case 36198:case 36298:case 36306:case 35682:return qc;case 35679:case 36299:case 36307:return Jc;case 35680:case 36300:case 36308:case 36293:return Yc;case 36289:case 36303:case 36311:case 36292:return Xc}}function Qc(e,t){e.uniform1fv(this.addr,t)}function $c(e,t){let n=Dc(t,this.size,2);e.uniform2fv(this.addr,n)}function el(e,t){let n=Dc(t,this.size,3);e.uniform3fv(this.addr,n)}function tl(e,t){let n=Dc(t,this.size,4);e.uniform4fv(this.addr,n)}function nl(e,t){let n=Dc(t,this.size,4);e.uniformMatrix2fv(this.addr,!1,n)}function rl(e,t){let n=Dc(t,this.size,9);e.uniformMatrix3fv(this.addr,!1,n)}function il(e,t){let n=Dc(t,this.size,16);e.uniformMatrix4fv(this.addr,!1,n)}function al(e,t){e.uniform1iv(this.addr,t)}function ol(e,t){e.uniform2iv(this.addr,t)}function sl(e,t){e.uniform3iv(this.addr,t)}function cl(e,t){e.uniform4iv(this.addr,t)}function ll(e,t){e.uniform1uiv(this.addr,t)}function ul(e,t){e.uniform2uiv(this.addr,t)}function dl(e,t){e.uniform3uiv(this.addr,t)}function fl(e,t){e.uniform4uiv(this.addr,t)}function pl(e,t,n){let r=this.cache,i=t.length,a=Ac(n,i);Oc(r,a)||(e.uniform1iv(this.addr,a),kc(r,a));let o;o=this.type===e.SAMPLER_2D_SHADOW?Kc(_c):gc;for(let e=0;e!==i;++e)n.setTexture2D(t[e]||o,a[e])}function ml(e,t,n){let r=this.cache,i=t.length,a=Ac(n,i);Oc(r,a)||(e.uniform1iv(this.addr,a),kc(r,a));for(let e=0;e!==i;++e)n.setTexture3D(t[e]||bc,a[e])}function hl(e,t,n){let r=this.cache,i=t.length,a=Ac(n,i);Oc(r,a)||(e.uniform1iv(this.addr,a),kc(r,a));let o;o=this.type===e.SAMPLER_CUBE_SHADOW?Kc(vc):xc;for(let e=0;e!==i;++e)n.setTextureCube(t[e]||o,a[e])}function gl(e,t,n){let r=this.cache,i=t.length,a=Ac(n,i);Oc(r,a)||(e.uniform1iv(this.addr,a),kc(r,a));for(let e=0;e!==i;++e)n.setTexture2DArray(t[e]||yc,a[e])}function _l(e){switch(e){case 5126:return Qc;case 35664:return $c;case 35665:return el;case 35666:return tl;case 35674:return nl;case 35675:return rl;case 35676:return il;case 5124:case 35670:return al;case 35667:case 35671:return ol;case 35668:case 35672:return sl;case 35669:case 35673:return cl;case 5125:return ll;case 36294:return ul;case 36295:return dl;case 36296:return fl;case 35678:case 36198:case 36298:case 36306:case 35682:return pl;case 35679:case 36299:case 36307:return ml;case 35680:case 36300:case 36308:case 36293:return hl;case 36289:case 36303:case 36311:case 36292:return gl}}var vl=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=Zc(t.type)}},yl=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=_l(t.type)}},bl=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let r=this.seq;for(let i=0,a=r.length;i!==a;++i){let a=r[i];a.setValue(e,t[a.id],n)}}},xl=/(\w+)(\])?(\[|\.)?/g;function Sl(e,t){e.seq.push(t),e.map[t.id]=t}function Cl(e,t,n){let r=e.name,i=r.length;for(xl.lastIndex=0;;){let a=xl.exec(r),o=xl.lastIndex,s=a[1],c=a[2]===`]`,l=a[3];if(c&&(s|=0),l===void 0||l===`[`&&o+2===i){Sl(n,l===void 0?new vl(s,e,t):new yl(s,e,t));break}{let e=n.map[s];e===void 0&&(e=new bl(s),Sl(n,e)),n=e}}}var wl=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let r=0;r<n;++r){let n=e.getActiveUniform(t,r);Cl(n,e.getUniformLocation(t,n.name),this)}let r=[],i=[];for(let t of this.seq)t.type===e.SAMPLER_2D_SHADOW||t.type===e.SAMPLER_CUBE_SHADOW||t.type===e.SAMPLER_2D_ARRAY_SHADOW?r.push(t):i.push(t);r.length>0&&(this.seq=r.concat(i))}setValue(e,t,n,r){let i=this.map[t];i!==void 0&&i.setValue(e,n,r)}setOptional(e,t,n){let r=t[n];r!==void 0&&this.setValue(e,n,r)}static upload(e,t,n,r){for(let i=0,a=t.length;i!==a;++i){let a=t[i],o=n[a.id];o.needsUpdate!==!1&&a.setValue(e,o.value,r)}}static seqWithValue(e,t){let n=[];for(let r=0,i=e.length;r!==i;++r){let i=e[r];i.id in t&&n.push(i)}return n}};function Tl(e,t,n){let r=e.createShader(t);return e.shaderSource(r,n),e.compileShader(r),r}var El=37297,Dl=0;function Ol(e,t){let n=e.split(`
`),r=[],i=Math.max(t-6,0),a=Math.min(t+6,n.length);for(let e=i;e<a;e++){let i=e+1;r.push(`${i===t?`>`:` `} ${i}: ${n[e]}`)}return r.join(`
`)}var kl=new xn;function Al(e){En._getMatrix(kl,En.workingColorSpace,e);let t=`mat3( ${kl.elements.map(e=>e.toFixed(4))} )`;switch(En.getTransfer(e)){case Ot:return[t,`LinearTransferOETF`];case kt:return[t,`sRGBTransferOETF`];default:return V(`WebGLProgram: Unsupported color space: `,e),[t,`LinearTransferOETF`]}}function jl(e,t,n){let r=e.getShaderParameter(t,e.COMPILE_STATUS),i=(e.getShaderInfoLog(t)||``).trim();if(r&&i===``)return``;let a=/ERROR: 0:(\d+)/.exec(i);if(a){let r=parseInt(a[1]);return n.toUpperCase()+`

`+i+`

`+Ol(e.getShaderSource(t),r)}return i}function Ml(e,t){let n=Al(t);return[`vec4 ${e}( vec4 value ) {`,`	return ${n[1]}( vec4( ${n[0]} * value.rgb, value.a ) );`,`}`].join(`
`)}var Nl={1:`Linear`,2:`Reinhard`,3:`Cineon`,4:`ACESFilmic`,6:`AgX`,7:`Neutral`,5:`Custom`};function Pl(e,t){let n=Nl[t];return n===void 0?(V(`WebGLProgram: Unsupported toneMapping:`,t),`vec3 `+e+`( vec3 color ) { return LinearToneMapping( color ); }`):`vec3 `+e+`( vec3 color ) { return `+n+`ToneMapping( color ); }`}var Fl=new K;function Il(){return En.getLuminanceCoefficients(Fl),[`float luminance( const in vec3 rgb ) {`,`	const vec3 weights = vec3( ${Fl.x.toFixed(4)}, ${Fl.y.toFixed(4)}, ${Fl.z.toFixed(4)} );`,`	return dot( weights, rgb );`,`}`].join(`
`)}function Ll(e){return[e.extensionClipCullDistance?`#extension GL_ANGLE_clip_cull_distance : require`:``,e.extensionMultiDraw?`#extension GL_ANGLE_multi_draw : require`:``].filter(Bl).join(`
`)}function Rl(e){let t=[];for(let n in e){let r=e[n];r!==!1&&t.push(`#define `+n+` `+r)}return t.join(`
`)}function zl(e,t){let n={},r=e.getProgramParameter(t,e.ACTIVE_ATTRIBUTES);for(let i=0;i<r;i++){let r=e.getActiveAttrib(t,i),a=r.name,o=1;r.type===e.FLOAT_MAT2&&(o=2),r.type===e.FLOAT_MAT3&&(o=3),r.type===e.FLOAT_MAT4&&(o=4),n[a]={type:r.type,location:e.getAttribLocation(t,a),locationSize:o}}return n}function Bl(e){return e!==``}function Vl(e,t){let n=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return e.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,n).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function Hl(e,t){return e.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var Ul=/^[ \t]*#include +<([\w\d./]+)>/gm;function Wl(e){return e.replace(Ul,Gl)}function Gl(e,t){let n=Ps[t];if(n===void 0)throw Error(`THREE.WebGLProgram: Can not resolve #include <`+t+`>`);return Wl(n)}var Kl=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function ql(e){return e.replace(Kl,Jl)}function Jl(e,t,n,r){let i=``;for(let e=parseInt(t);e<parseInt(n);e++)i+=r.replace(/\[\s*i\s*\]/g,`[ `+e+` ]`).replace(/UNROLLED_LOOP_INDEX/g,e);return i}function Yl(e){let t=`precision ${e.precision} float;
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
#define LOW_PRECISION`),t}var Xl={1:`SHADOWMAP_TYPE_PCF`,3:`SHADOWMAP_TYPE_VSM`};function Zl(e){return Xl[e.shadowMapType]||`SHADOWMAP_TYPE_BASIC`}var Ql={302:`ENVMAP_MODE_REFRACTION`};function $l(e){return e.envMap===!1?`ENVMAP_MODE_REFLECTION`:Ql[e.envMapMode]||`ENVMAP_MODE_REFLECTION`}var eu={0:`ENVMAP_BLENDING_MULTIPLY`,1:`ENVMAP_BLENDING_MIX`,2:`ENVMAP_BLENDING_ADD`};function tu(e){return e.envMap===!1?`ENVMAP_BLENDING_NONE`:eu[e.combine]||`ENVMAP_BLENDING_NONE`}function nu(e,t,n,r){let i=e.getContext(),a=n.defines,o=n.vertexShader,s=n.fragmentShader,c=Zl(n),l=n.envMapPMREM===!0?`ENVMAP_TYPE_PMREM`:`ENVMAP_TYPE_CUBE`,u=$l(n),d=tu(n),f=Ll(n),p=Rl(a),m=i.createProgram(),h,g,_=n.glslVersion?`#version `+n.glslVersion+`
`:``;n.isRawShaderMaterial?(h=[`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p].filter(Bl).join(`
`),h.length>0&&(h+=`
`),g=[`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p].filter(Bl).join(`
`),g.length>0&&(g+=`
`)):(h=[Yl(n),`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p,n.extensionClipCullDistance?`#define USE_CLIP_DISTANCE`:``,n.batching?`#define USE_BATCHING`:``,n.batchingColor?`#define USE_BATCHING_COLOR`:``,n.instancing?`#define USE_INSTANCING`:``,n.instancingColor?`#define USE_INSTANCING_COLOR`:``,n.instancingMorph?`#define USE_INSTANCING_MORPH`:``,n.useFog&&n.fog?`#define USE_FOG`:``,n.useFog&&n.fogExp2?`#define FOG_EXP2`:``,n.map?`#define USE_MAP`:``,n.envMap?`#define USE_ENVMAP`:``,n.envMap?`#define `+u:``,n.lightMap?`#define USE_LIGHTMAP`:``,n.aoMap?`#define USE_AOMAP`:``,n.bumpMap?`#define USE_BUMPMAP`:``,n.normalMap?`#define USE_NORMALMAP`:``,n.normalMapObjectSpace?`#define USE_NORMALMAP_OBJECTSPACE`:``,n.normalMapTangentSpace?`#define USE_NORMALMAP_TANGENTSPACE`:``,n.displacementMap?`#define USE_DISPLACEMENTMAP`:``,n.emissiveMap?`#define USE_EMISSIVEMAP`:``,n.anisotropy?`#define USE_ANISOTROPY`:``,n.anisotropyMap?`#define USE_ANISOTROPYMAP`:``,n.clearcoatMap?`#define USE_CLEARCOATMAP`:``,n.clearcoatRoughnessMap?`#define USE_CLEARCOAT_ROUGHNESSMAP`:``,n.clearcoatNormalMap?`#define USE_CLEARCOAT_NORMALMAP`:``,n.diffuseRoughnessMap?`#define USE_DIFFUSE_ROUGHNESSMAP`:``,n.iridescenceMap?`#define USE_IRIDESCENCEMAP`:``,n.iridescenceThicknessMap?`#define USE_IRIDESCENCE_THICKNESSMAP`:``,n.specularMap?`#define USE_SPECULARMAP`:``,n.specularColorMap?`#define USE_SPECULAR_COLORMAP`:``,n.specularIntensityMap?`#define USE_SPECULAR_INTENSITYMAP`:``,n.roughnessMap?`#define USE_ROUGHNESSMAP`:``,n.metalnessMap?`#define USE_METALNESSMAP`:``,n.alphaMap?`#define USE_ALPHAMAP`:``,n.alphaHash?`#define USE_ALPHAHASH`:``,n.transmission?`#define USE_TRANSMISSION`:``,n.transmissionMap?`#define USE_TRANSMISSIONMAP`:``,n.thicknessMap?`#define USE_THICKNESSMAP`:``,n.sheenColorMap?`#define USE_SHEEN_COLORMAP`:``,n.sheenRoughnessMap?`#define USE_SHEEN_ROUGHNESSMAP`:``,n.mapUv?`#define MAP_UV `+n.mapUv:``,n.alphaMapUv?`#define ALPHAMAP_UV `+n.alphaMapUv:``,n.lightMapUv?`#define LIGHTMAP_UV `+n.lightMapUv:``,n.aoMapUv?`#define AOMAP_UV `+n.aoMapUv:``,n.emissiveMapUv?`#define EMISSIVEMAP_UV `+n.emissiveMapUv:``,n.bumpMapUv?`#define BUMPMAP_UV `+n.bumpMapUv:``,n.normalMapUv?`#define NORMALMAP_UV `+n.normalMapUv:``,n.displacementMapUv?`#define DISPLACEMENTMAP_UV `+n.displacementMapUv:``,n.metalnessMapUv?`#define METALNESSMAP_UV `+n.metalnessMapUv:``,n.roughnessMapUv?`#define ROUGHNESSMAP_UV `+n.roughnessMapUv:``,n.anisotropyMapUv?`#define ANISOTROPYMAP_UV `+n.anisotropyMapUv:``,n.clearcoatMapUv?`#define CLEARCOATMAP_UV `+n.clearcoatMapUv:``,n.clearcoatNormalMapUv?`#define CLEARCOAT_NORMALMAP_UV `+n.clearcoatNormalMapUv:``,n.clearcoatRoughnessMapUv?`#define CLEARCOAT_ROUGHNESSMAP_UV `+n.clearcoatRoughnessMapUv:``,n.diffuseRoughnessMapUv?`#define DIFFUSE_ROUGHNESSMAP_UV `+n.diffuseRoughnessMapUv:``,n.iridescenceMapUv?`#define IRIDESCENCEMAP_UV `+n.iridescenceMapUv:``,n.iridescenceThicknessMapUv?`#define IRIDESCENCE_THICKNESSMAP_UV `+n.iridescenceThicknessMapUv:``,n.sheenColorMapUv?`#define SHEEN_COLORMAP_UV `+n.sheenColorMapUv:``,n.sheenRoughnessMapUv?`#define SHEEN_ROUGHNESSMAP_UV `+n.sheenRoughnessMapUv:``,n.specularMapUv?`#define SPECULARMAP_UV `+n.specularMapUv:``,n.specularColorMapUv?`#define SPECULAR_COLORMAP_UV `+n.specularColorMapUv:``,n.specularIntensityMapUv?`#define SPECULAR_INTENSITYMAP_UV `+n.specularIntensityMapUv:``,n.transmissionMapUv?`#define TRANSMISSIONMAP_UV `+n.transmissionMapUv:``,n.thicknessMapUv?`#define THICKNESSMAP_UV `+n.thicknessMapUv:``,n.vertexTangents&&n.flatShading===!1?`#define USE_TANGENT`:``,n.vertexNormals?`#define HAS_NORMAL`:``,n.vertexColors?`#define USE_COLOR`:``,n.vertexAlphas?`#define USE_COLOR_ALPHA`:``,n.vertexUv1s?`#define USE_UV1`:``,n.vertexUv2s?`#define USE_UV2`:``,n.vertexUv3s?`#define USE_UV3`:``,n.pointsUvs?`#define USE_POINTS_UV`:``,n.flatShading?`#define FLAT_SHADED`:``,n.skinning?`#define USE_SKINNING`:``,n.morphTargets?`#define USE_MORPHTARGETS`:``,n.morphNormals&&n.flatShading===!1?`#define USE_MORPHNORMALS`:``,n.morphColors?`#define USE_MORPHCOLORS`:``,n.morphTargetsCount>0?`#define MORPHTARGETS_TEXTURE_STRIDE `+n.morphTextureStride:``,n.morphTargetsCount>0?`#define MORPHTARGETS_COUNT `+n.morphTargetsCount:``,n.doubleSided?`#define DOUBLE_SIDED`:``,n.flipSided?`#define FLIP_SIDED`:``,n.shadowMapEnabled?`#define USE_SHADOWMAP`:``,n.shadowMapEnabled?`#define `+c:``,n.sizeAttenuation?`#define USE_SIZEATTENUATION`:``,n.numLightProbes>0?`#define USE_LIGHT_PROBES`:``,n.logarithmicDepthBuffer?`#define USE_LOGARITHMIC_DEPTH_BUFFER`:``,n.reversedDepthBuffer?`#define USE_REVERSED_DEPTH_BUFFER`:``,`uniform mat4 modelMatrix;`,`uniform mat4 modelViewMatrix;`,`uniform mat4 projectionMatrix;`,`uniform mat4 viewMatrix;`,`uniform mat3 normalMatrix;`,`uniform vec3 cameraPosition;`,`uniform bool isOrthographic;`,`#ifdef USE_INSTANCING`,`	attribute mat4 instanceMatrix;`,`#endif`,`#ifdef USE_INSTANCING_COLOR`,`	attribute vec3 instanceColor;`,`#endif`,`#ifdef USE_INSTANCING_MORPH`,`	uniform sampler2D morphTexture;`,`#endif`,`attribute vec3 position;`,`attribute vec3 normal;`,`attribute vec2 uv;`,`#ifdef USE_UV1`,`	attribute vec2 uv1;`,`#endif`,`#ifdef USE_UV2`,`	attribute vec2 uv2;`,`#endif`,`#ifdef USE_UV3`,`	attribute vec2 uv3;`,`#endif`,`#ifdef USE_TANGENT`,`	attribute vec4 tangent;`,`#endif`,`#if defined( USE_COLOR_ALPHA )`,`	attribute vec4 color;`,`#elif defined( USE_COLOR )`,`	attribute vec3 color;`,`#endif`,`#ifdef USE_SKINNING`,`	attribute vec4 skinIndex;`,`	attribute vec4 skinWeight;`,`#endif`,`
`].filter(Bl).join(`
`),g=[Yl(n),`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p,n.useFog&&n.fog?`#define USE_FOG`:``,n.useFog&&n.fogExp2?`#define FOG_EXP2`:``,n.alphaToCoverage?`#define ALPHA_TO_COVERAGE`:``,n.map?`#define USE_MAP`:``,n.matcap?`#define USE_MATCAP`:``,n.envMap?`#define USE_ENVMAP`:``,n.envMap?`#define `+l:``,n.envMap?`#define `+u:``,n.envMap?`#define `+d:``,n.envMapPMREM?`#define ENVMAP_MAX_LOD `+n.envMapMaxLod+`.0`:``,n.envMapPMREM?`#define ENVMAP_SIZE `+n.envMapSize+`.0`:``,n.lightMap?`#define USE_LIGHTMAP`:``,n.aoMap?`#define USE_AOMAP`:``,n.bumpMap?`#define USE_BUMPMAP`:``,n.normalMap?`#define USE_NORMALMAP`:``,n.normalMapObjectSpace?`#define USE_NORMALMAP_OBJECTSPACE`:``,n.normalMapTangentSpace?`#define USE_NORMALMAP_TANGENTSPACE`:``,n.packedNormalMap?`#define USE_PACKED_NORMALMAP`:``,n.emissiveMap?`#define USE_EMISSIVEMAP`:``,n.anisotropy?`#define USE_ANISOTROPY`:``,n.anisotropyMap?`#define USE_ANISOTROPYMAP`:``,n.clearcoat?`#define USE_CLEARCOAT`:``,n.clearcoatMap?`#define USE_CLEARCOATMAP`:``,n.clearcoatRoughnessMap?`#define USE_CLEARCOAT_ROUGHNESSMAP`:``,n.clearcoatNormalMap?`#define USE_CLEARCOAT_NORMALMAP`:``,n.diffuseRoughness?`#define USE_DIFFUSE_ROUGHNESS`:``,n.diffuseRoughnessMap?`#define USE_DIFFUSE_ROUGHNESSMAP`:``,n.dispersion?`#define USE_DISPERSION`:``,n.retroreflection?`#define USE_RETROREFLECTION`:``,n.iridescence?`#define USE_IRIDESCENCE`:``,n.iridescenceMap?`#define USE_IRIDESCENCEMAP`:``,n.iridescenceThicknessMap?`#define USE_IRIDESCENCE_THICKNESSMAP`:``,n.specularMap?`#define USE_SPECULARMAP`:``,n.specularColorMap?`#define USE_SPECULAR_COLORMAP`:``,n.specularIntensityMap?`#define USE_SPECULAR_INTENSITYMAP`:``,n.roughnessMap?`#define USE_ROUGHNESSMAP`:``,n.metalnessMap?`#define USE_METALNESSMAP`:``,n.alphaMap?`#define USE_ALPHAMAP`:``,n.alphaTest?`#define USE_ALPHATEST`:``,n.alphaHash?`#define USE_ALPHAHASH`:``,n.sheen?`#define USE_SHEEN`:``,n.sheenColorMap?`#define USE_SHEEN_COLORMAP`:``,n.sheenRoughnessMap?`#define USE_SHEEN_ROUGHNESSMAP`:``,n.transmission?`#define USE_TRANSMISSION`:``,n.transmissionMap?`#define USE_TRANSMISSIONMAP`:``,n.thicknessMap?`#define USE_THICKNESSMAP`:``,n.vertexTangents&&n.flatShading===!1?`#define USE_TANGENT`:``,n.vertexColors||n.instancingColor?`#define USE_COLOR`:``,n.vertexAlphas||n.batchingColor?`#define USE_COLOR_ALPHA`:``,n.vertexUv1s?`#define USE_UV1`:``,n.vertexUv2s?`#define USE_UV2`:``,n.vertexUv3s?`#define USE_UV3`:``,n.pointsUvs?`#define USE_POINTS_UV`:``,n.gradientMap?`#define USE_GRADIENTMAP`:``,n.flatShading?`#define FLAT_SHADED`:``,n.doubleSided?`#define DOUBLE_SIDED`:``,n.flipSided?`#define FLIP_SIDED`:``,n.shadowMapEnabled?`#define USE_SHADOWMAP`:``,n.shadowMapEnabled?`#define `+c:``,n.premultipliedAlpha?`#define PREMULTIPLIED_ALPHA`:``,n.numLightProbes>0?`#define USE_LIGHT_PROBES`:``,n.decodeVideoTexture?`#define DECODE_VIDEO_TEXTURE`:``,n.decodeVideoTextureEmissive?`#define DECODE_VIDEO_TEXTURE_EMISSIVE`:``,n.logarithmicDepthBuffer?`#define USE_LOGARITHMIC_DEPTH_BUFFER`:``,n.reversedDepthBuffer?`#define USE_REVERSED_DEPTH_BUFFER`:``,`uniform mat4 viewMatrix;`,`uniform vec3 cameraPosition;`,`uniform bool isOrthographic;`,n.toneMapping===0?``:`#define TONE_MAPPING`,n.toneMapping===0?``:Ps.tonemapping_pars_fragment,n.toneMapping===0?``:Pl(`toneMapping`,n.toneMapping),n.dithering?`#define DITHERING`:``,n.opaque?`#define OPAQUE`:``,Ps.colorspace_pars_fragment,Ml(`linearToOutputTexel`,n.outputColorSpace),Il(),n.useDepthPacking?`#define DEPTH_PACKING `+n.depthPacking:``,`
`].filter(Bl).join(`
`)),o=Wl(o),o=Vl(o,n),o=Hl(o,n),s=Wl(s),s=Vl(s,n),s=Hl(s,n),o=ql(o),s=ql(s),n.isRawShaderMaterial!==!0&&(_=`#version 300 es
`,h=[f,`#define attribute in`,`#define varying out`,`#define texture2D texture`].join(`
`)+`
`+h,g=[`#define varying in`,n.glslVersion===`300 es`?``:`layout(location = 0) out highp vec4 pc_fragColor;`,n.glslVersion===`300 es`?``:`#define gl_FragColor pc_fragColor`,`#define gl_FragDepthEXT gl_FragDepth`,`#define texture2D texture`,`#define textureCube texture`,`#define texture2DProj textureProj`,`#define texture2DLodEXT textureLod`,`#define texture2DProjLodEXT textureProjLod`,`#define textureCubeLodEXT textureLod`,`#define texture2DGradEXT textureGrad`,`#define texture2DProjGradEXT textureProjGrad`,`#define textureCubeGradEXT textureGrad`].join(`
`)+`
`+g);let v=_+h+o,y=_+g+s,b=Tl(i,i.VERTEX_SHADER,v),x=Tl(i,i.FRAGMENT_SHADER,y);i.attachShader(m,b),i.attachShader(m,x),n.index0AttributeName===void 0?n.hasPositionAttribute===!0&&i.bindAttribLocation(m,0,`position`):i.bindAttribLocation(m,0,n.index0AttributeName),i.linkProgram(m);function S(t){if(e.debug.checkShaderErrors){let n=i.getProgramInfoLog(m)||``,r=i.getShaderInfoLog(b)||``,a=i.getShaderInfoLog(x)||``,o=n.trim(),s=r.trim(),c=a.trim(),l=!0,u=!0;if(i.getProgramParameter(m,i.LINK_STATUS)===!1){if(l=!1,typeof e.debug.onShaderError==`function`)e.debug.onShaderError(i,m,b,x);else{let e=jl(i,b,`vertex`),n=jl(i,x,`fragment`);H(`WebGLProgram: Shader Error `+i.getError()+` - VALIDATE_STATUS `+i.getProgramParameter(m,i.VALIDATE_STATUS)+`

Material Name: `+t.name+`
Material Type: `+t.type+`

Program Info Log: `+o+`
`+e+`
`+n)}}else o===``?(s===``||c===``)&&(u=!1):V(`WebGLProgram: Program Info Log:`,o);u&&(t.diagnostics={runnable:l,programLog:o,vertexShader:{log:s,prefix:h},fragmentShader:{log:c,prefix:g}})}i.deleteShader(b),i.deleteShader(x),C=new wl(i,m),w=zl(i,m)}let C;this.getUniforms=function(){return C===void 0&&S(this),C};let w;this.getAttributes=function(){return w===void 0&&S(this),w};let T=n.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return T===!1&&(T=i.getProgramParameter(m,El)),T},this.destroy=function(){r.releaseStatesOfProgram(this),i.deleteProgram(m),this.program=void 0},this.type=n.shaderType,this.name=n.shaderName,this.id=Dl++,this.cacheKey=t,this.usedTimes=1,this.program=m,this.vertexShader=b,this.fragmentShader=x,this}var ru=0,iu=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let r=this._getShaderCacheForMaterial(e);return r.has(t)===!1&&(r.add(t),t.usedTimes++),r.has(n)===!1&&(r.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let e of t)e.usedTimes--,e.usedTimes===0&&this.shaderCache.delete(e.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new au(e),t.set(e,n)),n}},au=class{constructor(e){this.id=ru++,this.code=e,this.usedTimes=0}};function ou(e){return e===1030||e===37490||e===36285}function su(e,t,n,r,i,a){let o=new $n,s=new iu,c=new Set,l=[],u=new Map,d=r.logarithmicDepthBuffer,f={MeshDepthMaterial:`depth`,MeshDistanceMaterial:`distance`,MeshNormalMaterial:`normal`,MeshBasicMaterial:`basic`,MeshLambertMaterial:`lambert`,MeshPhongMaterial:`phong`,MeshToonMaterial:`toon`,MeshStandardMaterial:`physical`,MeshPhysicalMaterial:`physical`,MeshMatcapMaterial:`matcap`,LineBasicMaterial:`basic`,LineDashedMaterial:`dashed`,PointsMaterial:`points`,ShadowMaterial:`shadow`,SpriteMaterial:`sprite`};function p(e){return c.add(e),e===0?`uv`:`uv${e}`}function m(i,o,l,u,m,h){let g=u.fog,_=m.geometry,v=i.isMeshStandardMaterial||i.isMeshLambertMaterial||i.isMeshPhongMaterial?u.environment:null,y=i.isMeshStandardMaterial||i.isMeshLambertMaterial&&!i.envMap||i.isMeshPhongMaterial&&!i.envMap,b=t.get(i.envMap||v,y),x=f[i.type],S=r.precision;i.precision!==null&&(S=r.getMaxPrecision(i.precision),S!==i.precision&&V(`WebGLProgram.getParameters:`,i.precision,`not supported, using`,S,`instead.`));let C=_.morphAttributes.position||_.morphAttributes.normal||_.morphAttributes.color,w=C===void 0?0:C.length,T=0;_.morphAttributes.position!==void 0&&(T=1),_.morphAttributes.normal!==void 0&&(T=2),_.morphAttributes.color!==void 0&&(T=3);let E,D,O,k;if(x){let e=Fs[x];E=e.vertexShader,D=e.fragmentShader}else{E=i.vertexShader,D=i.fragmentShader;let e=s.getVertexShaderStage(i),t=s.getFragmentShaderStage(i);s.update(i,e,t),O=e.id,k=t.id}let A=e.getRenderTarget(),j=e.state.buffers.depth.getReversed(),M=m.isInstancedMesh===!0,N=m.isBatchedMesh===!0,P=!!i.map,F=!!i.matcap,I=!!b,ee=I&&b.isPMREMTexture===!0,te=!!i.aoMap,ne=!!i.lightMap,re=!!i.bumpMap&&i.wireframe===!1,ie=!!i.normalMap,ae=!!i.displacementMap,L=!!i.emissiveMap,oe=!!i.metalnessMap,se=!!i.roughnessMap,ce=i.anisotropy>0,le=i.clearcoat>0,ue=i.diffuseRoughness>0,de=i.dispersion>0,fe=i.retroreflectivity>0,pe=i.iridescence>0,me=i.sheen>0,he=i.transmission>0,ge=ce&&!!i.anisotropyMap,_e=le&&!!i.clearcoatMap,ve=le&&!!i.clearcoatNormalMap,ye=le&&!!i.clearcoatRoughnessMap,be=ue&&!!i.diffuseRoughnessMap,xe=pe&&!!i.iridescenceMap,Se=pe&&!!i.iridescenceThicknessMap,Ce=me&&!!i.sheenColorMap,we=me&&!!i.sheenRoughnessMap,Te=!!i.specularMap,Ee=!!i.specularColorMap,De=!!i.specularIntensityMap,Oe=he&&!!i.transmissionMap,R=he&&!!i.thicknessMap,ke=!!i.gradientMap,Ae=!!i.alphaMap,je=i.alphaTest>0,z=!!i.alphaHash,Me=!!i.extensions,Ne=0;i.toneMapped&&(A===null||A.isXRRenderTarget===!0)&&(Ne=e.toneMapping);let B=ee?b.isCompressedCubeTexture?b.image[0].mipmaps:b.mipmaps:null,Pe={shaderID:x,shaderType:i.type,shaderName:i.name,vertexShader:E,fragmentShader:D,defines:i.defines,customVertexShaderID:O,customFragmentShaderID:k,isRawShaderMaterial:i.isRawShaderMaterial===!0,glslVersion:i.glslVersion,precision:S,batching:N,batchingColor:N&&m._colorsTexture!==null,instancing:M,instancingColor:M&&m.instanceColor!==null,instancingMorph:M&&m.morphTexture!==null,outputColorSpace:A===null?e.outputColorSpace:A.isXRRenderTarget===!0?A.texture.colorSpace:En.workingColorSpace,alphaToCoverage:!!i.alphaToCoverage,map:P,matcap:F,envMap:I,envMapMode:I&&b.mapping,envMapPMREM:ee,envMapMaxLod:ee?B.length-1:null,envMapSize:ee?B[0].width:null,aoMap:te,lightMap:ne,bumpMap:re,normalMap:ie,displacementMap:ae,emissiveMap:L,normalMapObjectSpace:ie&&i.normalMapType===1,normalMapTangentSpace:ie&&i.normalMapType===0,packedNormalMap:ie&&i.normalMapType===0&&ou(i.normalMap.format),metalnessMap:oe,roughnessMap:se,anisotropy:ce,anisotropyMap:ge,clearcoat:le,clearcoatMap:_e,clearcoatNormalMap:ve,clearcoatRoughnessMap:ye,diffuseRoughness:ue,diffuseRoughnessMap:be,dispersion:de,retroreflection:fe,iridescence:pe,iridescenceMap:xe,iridescenceThicknessMap:Se,sheen:me,sheenColorMap:Ce,sheenRoughnessMap:we,specularMap:Te,specularColorMap:Ee,specularIntensityMap:De,transmission:he,transmissionMap:Oe,thicknessMap:R,gradientMap:ke,opaque:i.transparent===!1&&i.blending===1&&i.alphaToCoverage===!1,alphaMap:Ae,alphaTest:je,alphaHash:z,combine:i.combine,mapUv:P&&p(i.map.channel),aoMapUv:te&&p(i.aoMap.channel),lightMapUv:ne&&p(i.lightMap.channel),bumpMapUv:re&&p(i.bumpMap.channel),normalMapUv:ie&&p(i.normalMap.channel),displacementMapUv:ae&&p(i.displacementMap.channel),emissiveMapUv:L&&p(i.emissiveMap.channel),metalnessMapUv:oe&&p(i.metalnessMap.channel),roughnessMapUv:se&&p(i.roughnessMap.channel),anisotropyMapUv:ge&&p(i.anisotropyMap.channel),clearcoatMapUv:_e&&p(i.clearcoatMap.channel),clearcoatNormalMapUv:ve&&p(i.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:ye&&p(i.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:be&&p(i.diffuseRoughnessMap.channel),iridescenceMapUv:xe&&p(i.iridescenceMap.channel),iridescenceThicknessMapUv:Se&&p(i.iridescenceThicknessMap.channel),sheenColorMapUv:Ce&&p(i.sheenColorMap.channel),sheenRoughnessMapUv:we&&p(i.sheenRoughnessMap.channel),specularMapUv:Te&&p(i.specularMap.channel),specularColorMapUv:Ee&&p(i.specularColorMap.channel),specularIntensityMapUv:De&&p(i.specularIntensityMap.channel),transmissionMapUv:Oe&&p(i.transmissionMap.channel),thicknessMapUv:R&&p(i.thicknessMap.channel),alphaMapUv:Ae&&p(i.alphaMap.channel),vertexTangents:!!_.attributes.tangent&&(ie||ce),vertexNormals:!!_.attributes.normal,vertexColors:i.vertexColors,vertexAlphas:i.vertexColors===!0&&!!_.attributes.color&&_.attributes.color.itemSize===4,pointsUvs:m.isPoints===!0&&!!_.attributes.uv&&(P||Ae),fog:!!g,useFog:i.fog===!0,fogExp2:!!g&&g.isFogExp2,flatShading:i.wireframe===!1&&(i.flatShading===!0||_.attributes.normal===void 0&&ie===!1&&(i.isMeshLambertMaterial||i.isMeshPhongMaterial||i.isMeshStandardMaterial||i.isMeshPhysicalMaterial)),sizeAttenuation:i.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:j,skinning:m.isSkinnedMesh===!0,hasPositionAttribute:_.attributes.position!==void 0,morphTargets:_.morphAttributes.position!==void 0,morphNormals:_.morphAttributes.normal!==void 0,morphColors:_.morphAttributes.color!==void 0,morphTargetsCount:w,morphTextureStride:T,numSunLights:o.sun.length,numDirLights:o.directional.length,numPointLights:o.point.length,numSpotLights:o.spot.length,numSpotLightMaps:o.spotLightMap.length,numRectAreaLights:o.rectArea.length,numHemiLights:o.hemi.length,numSunLightShadows:o.sunShadowMap.length,numDirLightShadows:o.directionalShadowMap.length,numPointLightShadows:o.pointShadowMap.length,numSpotLightShadows:o.spotShadowMap.length,numSpotLightShadowsWithMaps:o.numSpotLightShadowsWithMaps,numLightProbes:o.numLightProbes,numLightProbeGrids:h.filter(e=>e.texture!==null).length,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:i.dithering,shadowMapEnabled:e.shadowMap.enabled&&l.length>0,shadowMapType:e.shadowMap.type,toneMapping:Ne,decodeVideoTexture:P&&i.map.isVideoTexture===!0&&En.getTransfer(i.map.colorSpace)===`srgb`,decodeVideoTextureEmissive:L&&i.emissiveMap.isVideoTexture===!0&&En.getTransfer(i.emissiveMap.colorSpace)===`srgb`,premultipliedAlpha:i.premultipliedAlpha,doubleSided:i.side===2,flipSided:i.side===1,useDepthPacking:i.depthPacking>=0,depthPacking:i.depthPacking||0,index0AttributeName:i.index0AttributeName,extensionClipCullDistance:Me&&i.extensions.clipCullDistance===!0&&n.has(`WEBGL_clip_cull_distance`),extensionMultiDraw:(Me&&i.extensions.multiDraw===!0||N)&&n.has(`WEBGL_multi_draw`),rendererExtensionParallelShaderCompile:n.has(`KHR_parallel_shader_compile`),customProgramCacheKey:i.customProgramCacheKey()};return Pe.vertexUv1s=c.has(1),Pe.vertexUv2s=c.has(2),Pe.vertexUv3s=c.has(3),c.clear(),Pe}function h(t){let n=[];if(t.shaderID?n.push(t.shaderID):(n.push(t.customVertexShaderID),n.push(t.customFragmentShaderID)),t.defines!==void 0)for(let e in t.defines)n.push(e),n.push(t.defines[e]);return t.isRawShaderMaterial===!1&&(g(n,t),_(n,t),n.push(e.outputColorSpace)),n.push(t.customProgramCacheKey),n.join()}function g(e,t){e.push(t.precision),e.push(t.outputColorSpace),e.push(t.envMapMode),e.push(t.envMapPMREM),e.push(t.envMapMaxLod),e.push(t.envMapSize),e.push(t.mapUv),e.push(t.alphaMapUv),e.push(t.lightMapUv),e.push(t.aoMapUv),e.push(t.bumpMapUv),e.push(t.normalMapUv),e.push(t.displacementMapUv),e.push(t.emissiveMapUv),e.push(t.metalnessMapUv),e.push(t.roughnessMapUv),e.push(t.anisotropyMapUv),e.push(t.clearcoatMapUv),e.push(t.clearcoatNormalMapUv),e.push(t.clearcoatRoughnessMapUv),e.push(t.diffuseRoughnessMapUv),e.push(t.iridescenceMapUv),e.push(t.iridescenceThicknessMapUv),e.push(t.sheenColorMapUv),e.push(t.sheenRoughnessMapUv),e.push(t.specularMapUv),e.push(t.specularColorMapUv),e.push(t.specularIntensityMapUv),e.push(t.transmissionMapUv),e.push(t.thicknessMapUv),e.push(t.combine),e.push(t.fogExp2),e.push(t.sizeAttenuation),e.push(t.morphTargetsCount),e.push(t.numSunLights),e.push(t.numDirLights),e.push(t.numPointLights),e.push(t.numSpotLights),e.push(t.numSpotLightMaps),e.push(t.numHemiLights),e.push(t.numRectAreaLights),e.push(t.numSunLightShadows),e.push(t.numDirLightShadows),e.push(t.numPointLightShadows),e.push(t.numSpotLightShadows),e.push(t.numSpotLightShadowsWithMaps),e.push(t.numLightProbes),e.push(t.numLightProbeGrids),e.push(t.shadowMapType),e.push(t.toneMapping),e.push(t.numClippingPlanes),e.push(t.numClipIntersection),e.push(t.depthPacking)}function _(e,t){o.disableAll(),t.instancing&&o.enable(0),t.instancingColor&&o.enable(1),t.instancingMorph&&o.enable(2),t.matcap&&o.enable(3),t.envMap&&o.enable(4),t.normalMapObjectSpace&&o.enable(5),t.normalMapTangentSpace&&o.enable(6),t.clearcoat&&o.enable(7),t.iridescence&&o.enable(8),t.alphaTest&&o.enable(9),t.vertexColors&&o.enable(10),t.vertexAlphas&&o.enable(11),t.vertexUv1s&&o.enable(12),t.vertexUv2s&&o.enable(13),t.vertexUv3s&&o.enable(14),t.vertexTangents&&o.enable(15),t.anisotropy&&o.enable(16),t.alphaHash&&o.enable(17),t.batching&&o.enable(18),t.dispersion&&o.enable(19),t.retroreflection&&o.enable(24),t.diffuseRoughness&&o.enable(25),t.batchingColor&&o.enable(20),t.gradientMap&&o.enable(21),t.packedNormalMap&&o.enable(22),t.vertexNormals&&o.enable(23),e.push(o.mask),o.disableAll(),t.fog&&o.enable(0),t.useFog&&o.enable(1),t.flatShading&&o.enable(2),t.logarithmicDepthBuffer&&o.enable(3),t.reversedDepthBuffer&&o.enable(4),t.skinning&&o.enable(5),t.morphTargets&&o.enable(6),t.morphNormals&&o.enable(7),t.morphColors&&o.enable(8),t.premultipliedAlpha&&o.enable(9),t.shadowMapEnabled&&o.enable(10),t.doubleSided&&o.enable(11),t.flipSided&&o.enable(12),t.useDepthPacking&&o.enable(13),t.dithering&&o.enable(14),t.transmission&&o.enable(15),t.sheen&&o.enable(16),t.opaque&&o.enable(17),t.pointsUvs&&o.enable(18),t.decodeVideoTexture&&o.enable(19),t.decodeVideoTextureEmissive&&o.enable(20),t.alphaToCoverage&&o.enable(21),t.numLightProbeGrids>0&&o.enable(22),t.hasPositionAttribute&&o.enable(23),e.push(o.mask)}function v(e){let t=f[e.type],n;if(t){let e=Fs[t];n=ho.clone(e.uniforms)}else n=e.uniforms;return n}function y(t,n){let r=u.get(n);return r===void 0?(r=new nu(e,n,t,i),l.push(r),u.set(n,r)):++r.usedTimes,r}function b(e){if(--e.usedTimes===0){let t=l.indexOf(e);l[t]=l[l.length-1],l.pop(),u.delete(e.cacheKey),e.destroy()}}function x(e){s.remove(e)}function S(){s.dispose()}return{getParameters:m,getProgramCacheKey:h,getUniforms:v,acquireProgram:y,releaseProgram:b,releaseShaderCache:x,programs:l,dispose:S}}function cu(){let e=new WeakMap;function t(t){return e.has(t)}function n(t){let n=e.get(t);return n===void 0&&(n={},e.set(t,n)),n}function r(t){e.delete(t)}function i(t,n,r){e.get(t)[n]=r}function a(){e=new WeakMap}return{has:t,get:n,remove:r,update:i,dispose:a}}function lu(e,t){return e.groupOrder===t.groupOrder?e.renderOrder===t.renderOrder?e.material.id===t.material.id?e.materialVariant===t.materialVariant?e.z===t.z?e.id-t.id:e.z-t.z:e.materialVariant-t.materialVariant:e.material.id-t.material.id:e.renderOrder-t.renderOrder:e.groupOrder-t.groupOrder}function uu(e,t){return e.groupOrder===t.groupOrder?e.renderOrder===t.renderOrder?e.z===t.z?e.id-t.id:t.z-e.z:e.renderOrder-t.renderOrder:e.groupOrder-t.groupOrder}function du(){let e=[],t=0,n=[],r=[],i=[];function a(){t=0,n.length=0,r.length=0,i.length=0}function o(e){let t=0;return e.isInstancedMesh&&(t+=2),e.isSkinnedMesh&&(t+=1),t}function s(n,r,i,a,s,c){let l=e[t];return l===void 0?(l={id:n.id,object:n,geometry:r,material:i,materialVariant:o(n),groupOrder:a,renderOrder:n.renderOrder,z:s,group:c},e[t]=l):(l.id=n.id,l.object=n,l.geometry=r,l.material=i,l.materialVariant=o(n),l.groupOrder=a,l.renderOrder=n.renderOrder,l.z=s,l.group=c),t++,l}function c(e,t,a,o,c,l,u){u.reversedDepth===!0&&(c=-c);let d=s(e,t,a,o,c,l);a.transmission>0?r.push(d):a.transparent===!0?i.push(d):n.push(d)}function l(e,t,a,o,c,l){let u=s(e,t,a,o,c,l);a.transmission>0?r.unshift(u):a.transparent===!0?i.unshift(u):n.unshift(u)}function u(e,t){n.length>1&&n.sort(e||lu),r.length>1&&r.sort(t||uu),i.length>1&&i.sort(t||uu)}function d(){for(let n=t,r=e.length;n<r;n++){let t=e[n];if(t.id===null)break;t.id=null,t.object=null,t.geometry=null,t.material=null,t.group=null}}return{opaque:n,transmissive:r,transparent:i,init:a,push:c,unshift:l,finish:d,sort:u}}function fu(){let e=new WeakMap;function t(t,n){let r=e.get(t),i;return r===void 0?(i=new du,e.set(t,[i])):n>=r.length?(i=new du,r.push(i)):i=r[n],i}function n(){e=new WeakMap}return{get:t,dispose:n}}function pu(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case`SunLight`:case`DirectionalLight`:n={direction:new K,color:new q};break;case`SpotLight`:n={position:new K,direction:new K,color:new q,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case`PointLight`:n={position:new K,color:new q,distance:0,decay:0};break;case`HemisphereLight`:n={direction:new K,skyColor:new q,groundColor:new q};break;case`RectAreaLight`:n={color:new q,position:new K,halfWidth:new K,halfHeight:new K}}return e[t.id]=n,n}}}function mu(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case`SunLight`:case`DirectionalLight`:case`SpotLight`:n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new G};break;case`PointLight`:n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new G,shadowCameraNear:1,shadowCameraFar:1e3}}return e[t.id]=n,n}}}var hu=0;function gu(e,t){return(t.castShadow?2:0)-(e.castShadow?2:0)+ +!!t.map-!!e.map}function _u(e){let t=new pu,n=mu(),r={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let e=0;e<9;e++)r.probe.push(new K);let i=new K,a=new Hn,o=new Hn;function s(i){let a=0,o=0,s=0;for(let e=0;e<9;e++)r.probe[e].set(0,0,0);let c=0,l=0,u=0,d=0,f=0,p=0,m=0,h=0,g=0,_=0,v=0,y=0,b=0,x=0;i.sort(gu);for(let e=0,S=i.length;e<S;e++){let S=i[e],C=S.color,w=S.intensity,T=S.distance,E=null;if(S.shadow&&S.shadow.map&&(E=S.shadow.map.texture.format===1030?S.shadow.map.texture:S.shadow.map.depthTexture||S.shadow.map.texture),S.isAmbientLight)a+=C.r*w,o+=C.g*w,s+=C.b*w;else if(S.isLightProbe){for(let e=0;e<9;e++)r.probe[e].addScaledVector(S.sh.coefficients[e],w);x++}else if(S.isSunLight){let e=t.get(S);if(e.color.copy(S.color).multiplyScalar(S.intensity),S.castShadow){let e=S.shadow,t=n.get(S);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize.copy(e.mapSize).multiply(e.getFrameExtents()),r.sunShadow[l]=t,r.sunShadowMap[l]=E;let i=e.getViewportCount();for(let t=0;t<i;t++)r.sunShadowMatrix[u+t]=e.getMatrix(t),r.sunShadowCascade[u+t]=e._cascadeData[t];u+=i,l++}r.sun[c]=e,c++}else if(S.isDirectionalLight){let e=t.get(S);if(e.color.copy(S.color).multiplyScalar(S.intensity),S.castShadow){let e=S.shadow,t=n.get(S);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize=e.mapSize,r.directionalShadow[d]=t,r.directionalShadowMap[d]=E,r.directionalShadowMatrix[d]=S.shadow.matrix,g++}r.directional[d]=e,d++}else if(S.isSpotLight){let e=t.get(S);e.position.setFromMatrixPosition(S.matrixWorld),e.color.copy(C).multiplyScalar(w),e.distance=T,e.coneCos=Math.cos(S.angle),e.penumbraCos=Math.cos(S.angle*(1-S.penumbra)),e.decay=S.decay,r.spot[p]=e;let i=S.shadow;if(S.map&&(r.spotLightMap[y]=S.map,y++,i.updateMatrices(S),S.castShadow&&b++),r.spotLightMatrix[p]=i.matrix,S.castShadow){let e=n.get(S);e.shadowIntensity=i.intensity,e.shadowBias=i.bias,e.shadowNormalBias=i.normalBias,e.shadowRadius=i.radius,e.shadowMapSize=i.mapSize,r.spotShadow[p]=e,r.spotShadowMap[p]=E,v++}p++}else if(S.isRectAreaLight){let e=t.get(S);e.color.copy(C).multiplyScalar(w),e.halfWidth.set(S.width*.5,0,0),e.halfHeight.set(0,S.height*.5,0),r.rectArea[m]=e,m++}else if(S.isPointLight){let e=t.get(S);if(e.color.copy(S.color).multiplyScalar(S.intensity),e.distance=S.distance,e.decay=S.decay,S.castShadow){let e=S.shadow,t=n.get(S);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize=e.mapSize,t.shadowCameraNear=e.camera.near,t.shadowCameraFar=e.camera.far,r.pointShadow[f]=t,r.pointShadowMap[f]=E,r.pointShadowMatrix[f]=S.shadow.matrix,_++}r.point[f]=e,f++}else if(S.isHemisphereLight){let e=t.get(S);e.skyColor.copy(S.color).multiplyScalar(w),e.groundColor.copy(S.groundColor).multiplyScalar(w),r.hemi[h]=e,h++}}m>0&&(e.has(`OES_texture_float_linear`)===!0?(r.rectAreaLTC1=J.LTC_FLOAT_1,r.rectAreaLTC2=J.LTC_FLOAT_2):(r.rectAreaLTC1=J.LTC_HALF_1,r.rectAreaLTC2=J.LTC_HALF_2)),r.ambient[0]=a,r.ambient[1]=o,r.ambient[2]=s;let S=r.hash;(S.sunLength!==c||S.directionalLength!==d||S.pointLength!==f||S.spotLength!==p||S.rectAreaLength!==m||S.hemiLength!==h||S.numSunShadows!==l||S.numDirectionalShadows!==g||S.numPointShadows!==_||S.numSpotShadows!==v||S.numSpotMaps!==y||S.numLightProbes!==x)&&(r.sun.length=c,r.directional.length=d,r.spot.length=p,r.rectArea.length=m,r.point.length=f,r.hemi.length=h,r.sunShadow.length=l,r.sunShadowMap.length=l,r.sunShadowMatrix.length=u,r.sunShadowCascade.length=u,r.directionalShadow.length=g,r.directionalShadowMap.length=g,r.directionalShadowMatrix.length=g,r.pointShadow.length=_,r.pointShadowMap.length=_,r.pointShadowMatrix.length=_,r.spotShadow.length=v,r.spotShadowMap.length=v,r.spotLightMatrix.length=v+y-b,r.spotLightMap.length=y,r.numSpotLightShadowsWithMaps=b,r.numLightProbes=x,S.sunLength=c,S.directionalLength=d,S.pointLength=f,S.spotLength=p,S.rectAreaLength=m,S.hemiLength=h,S.numSunShadows=l,S.numDirectionalShadows=g,S.numPointShadows=_,S.numSpotShadows=v,S.numSpotMaps=y,S.numLightProbes=x,r.version=hu++)}function c(e,t){let n=0,s=0,c=0,l=0,u=0,d=0,f=t.matrixWorldInverse;for(let t=0,p=e.length;t<p;t++){let p=e[t];if(p.isSunLight){let e=r.sun[n];e.direction.setFromMatrixPosition(p.matrixWorld),e.direction.transformDirection(f),n++}else if(p.isDirectionalLight){let e=r.directional[s];e.direction.setFromMatrixPosition(p.matrixWorld),i.setFromMatrixPosition(p.target.matrixWorld),e.direction.sub(i),e.direction.transformDirection(f),s++}else if(p.isSpotLight){let e=r.spot[l];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),e.direction.setFromMatrixPosition(p.matrixWorld),i.setFromMatrixPosition(p.target.matrixWorld),e.direction.sub(i),e.direction.transformDirection(f),l++}else if(p.isRectAreaLight){let e=r.rectArea[u];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),o.identity(),a.copy(p.matrixWorld),a.premultiply(f),o.extractRotation(a),e.halfWidth.set(p.width*.5,0,0),e.halfHeight.set(0,p.height*.5,0),e.halfWidth.applyMatrix4(o),e.halfHeight.applyMatrix4(o),u++}else if(p.isPointLight){let e=r.point[c];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),c++}else if(p.isHemisphereLight){let e=r.hemi[d];e.direction.setFromMatrixPosition(p.matrixWorld),e.direction.transformDirection(f),d++}}}return{setup:s,setupView:c,state:r}}function vu(e){let t=new _u(e),n=[],r=[],i=[];function a(e){u.camera=e,n.length=0,r.length=0,i.length=0}function o(e){e.isLightProbeGrid?i.push(e):n.push(e)}function s(e){r.push(e)}function c(){t.setup(n),i.sort((e,t)=>e.priority-t.priority||e.id-t.id)}function l(e){t.setupView(n,e)}let u={lightsArray:n,shadowsArray:r,lightProbeGridArray:i,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:a,state:u,setupLights:c,setupLightsView:l,pushLight:o,pushShadow:s}}function yu(e){let t=new WeakMap;function n(n,r=0){let i=t.get(n),a;return i===void 0?(a=new vu(e),t.set(n,[a])):r>=i.length?(a=new vu(e),i.push(a)):a=i[r],a}function r(){t=new WeakMap}return{get:n,dispose:r}}var bu=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,xu=`uniform sampler2D shadow_pass;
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
}`,Su=[new K(1,0,0),new K(-1,0,0),new K(0,1,0),new K(0,-1,0),new K(0,0,1),new K(0,0,-1)],Cu=[new K(0,-1,0),new K(0,-1,0),new K(0,0,1),new K(0,0,-1),new K(0,-1,0),new K(0,-1,0)],wu=new Hn,Tu=new K,Eu=new K;function Du(e,t,n){let r=new ca,i=new G,a=new G,o=new Ln,s=new xo,c=new So,l={},u=n.maxTextureSize,d={0:1,1:0,2:2},f=new vo({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new G},radius:{value:4}},vertexShader:bu,fragmentShader:xu}),p=f.clone();p.defines.HORIZONTAL_PASS=1;let m=new vi;m.setAttribute(`position`,new ri(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let h=new Ki(m,f),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=1;let _=this.type;this.render=function(t,n,s){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||t.length===0)return;this.type===2&&(V(`WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead.`),this.type=1);let c=e.getRenderTarget(),l=e.getActiveCubeFace(),d=e.getActiveMipmapLevel(),f=e.state;f.setBlending(0),f.buffers.depth.getReversed()===!0?f.buffers.color.setClear(0,0,0,0):f.buffers.color.setClear(1,1,1,1),f.buffers.depth.setTest(!0),f.setScissorTest(!1);let p=_!==this.type;p&&n.traverse(function(e){e.material&&(Array.isArray(e.material)?e.material.forEach(e=>e.needsUpdate=!0):e.material.needsUpdate=!0)});for(let c=0,l=t.length;c<l;c++){let l=t[c],d=l.shadow;if(d===void 0){V(`WebGLShadowMap:`,l,`has no shadow.`);continue}if(d.autoUpdate===!1&&d.needsUpdate===!1)continue;i.copy(d.mapSize);let m=d.getFrameExtents();i.multiply(m),a.copy(d.mapSize),(i.x>u||i.y>u)&&(i.x>u&&(a.x=Math.floor(u/m.x),i.x=a.x*m.x,d.mapSize.x=a.x),i.y>u&&(a.y=Math.floor(u/m.y),i.y=a.y*m.y,d.mapSize.y=a.y));let h=e.state.buffers.depth.getReversed();if(d.camera._reversedDepth=h,d.map===null||p===!0){if(d.map!==null&&(d.map.depthTexture!==null&&(d.map.depthTexture.dispose(),d.map.depthTexture=null),d.map.dispose()),this.type===3){if(l.isPointLight){V(`WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.`);continue}d.map=new zn(i.x,i.y,{format:B,type:Ce,minFilter:pe,magFilter:pe,generateMipmaps:!1}),d.map.texture.name=l.name+`.shadowMap`,d.map.depthTexture=new ba(i.x,i.y,Se),d.map.depthTexture.name=l.name+`.shadowMapDepth`,d.map.depthTexture.format=je,d.map.depthTexture.compareFunction=null,d.map.depthTexture.minFilter=ue,d.map.depthTexture.magFilter=ue}else l.isPointLight?(d.map=new Ws(i.x),d.map.depthTexture=new xa(i.x,xe)):(d.map=new zn(i.x,i.y),d.map.depthTexture=new ba(i.x,i.y,xe)),d.map.depthTexture.name=l.name+`.shadowMap`,d.map.depthTexture.format=je,this.type===1?(d.map.depthTexture.compareFunction=h?518:515,d.map.depthTexture.minFilter=pe,d.map.depthTexture.magFilter=pe):(d.map.depthTexture.compareFunction=null,d.map.depthTexture.minFilter=ue,d.map.depthTexture.magFilter=ue);d.camera.updateProjectionMatrix()}d.map.isWebGLCubeRenderTarget!==!0&&(d.map.width!==i.x||d.map.height!==i.y)&&d.map.setSize(i.x,i.y);let g=d.map.isWebGLCubeRenderTarget?6:d.getViewportCount();l.isPointLight!==!0&&d.updateMatrices(l,s);let _=d.camera.layers.mask&0xfffffffe?d.camera.layers:s.layers;for(let t=0;t<g;t++){let i=d.getCamera(t);if(l.isPointLight){let e=d.camera,n=d.matrix,r=l.distance||e.far;r!==e.far&&(e.far=r,e.updateProjectionMatrix()),Tu.setFromMatrixPosition(l.matrixWorld),e.position.copy(Tu),Eu.copy(e.position),Eu.add(Su[t]),e.up.copy(Cu[t]),e.lookAt(Eu),e.updateMatrixWorld(),n.makeTranslation(-Tu.x,-Tu.y,-Tu.z),wu.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),d._frustum.setFromProjectionMatrix(wu,e.coordinateSystem,e.reversedDepth)}if(d.map.isWebGLCubeRenderTarget)e.setRenderTarget(d.map,t),e.clear();else{t===0&&(e.setRenderTarget(d.map),e.clear());let n=d.getViewport(t);o.set(a.x*n.x,a.y*n.y,a.x*n.z,a.y*n.w),f.viewport(o)}r=d.getFrustum(t),b(n,s,i,l,_,this.type)}d.isPointLightShadow!==!0&&this.type===3&&v(d,s),d.needsUpdate=!1}_=this.type,g.needsUpdate=!1,e.setRenderTarget(c,l,d)};function v(n,r){let a=t.update(h);f.defines.VSM_SAMPLES!==n.blurSamples&&(f.defines.VSM_SAMPLES=n.blurSamples,p.defines.VSM_SAMPLES=n.blurSamples,f.needsUpdate=!0,p.needsUpdate=!0),n.mapPass===null?n.mapPass=new zn(i.x,i.y,{format:B,type:Ce}):(n.mapPass.width!==n.map.width||n.mapPass.height!==n.map.height)&&n.mapPass.setSize(n.map.width,n.map.height),f.uniforms.shadow_pass.value=n.map.depthTexture,f.uniforms.resolution.value.set(n.map.width,n.map.height),f.uniforms.radius.value=n.radius,e.setRenderTarget(n.mapPass),e.clear(),e.renderBufferDirect(r,null,a,f,h,null),p.uniforms.shadow_pass.value=n.mapPass.texture,p.uniforms.resolution.value.set(n.map.width,n.map.height),p.uniforms.radius.value=n.radius,e.setRenderTarget(n.map),e.clear(),e.renderBufferDirect(r,null,a,p,h,null)}function y(t,n,r,i){let a=null,o=r.isPointLight===!0?t.customDistanceMaterial:t.customDepthMaterial;if(o!==void 0)a=o;else if(a=r.isPointLight===!0?c:s,e.localClippingEnabled&&n.clipShadows===!0&&Array.isArray(n.clippingPlanes)&&n.clippingPlanes.length!==0||n.displacementMap&&n.displacementScale!==0||n.alphaMap&&n.alphaTest>0||n.map&&n.alphaTest>0||n.alphaToCoverage===!0){let e=a.uuid,t=n.uuid,r=l[e];r===void 0&&(r={},l[e]=r);let i=r[t];i===void 0&&(i=a.clone(),r[t]=i,n.addEventListener(`dispose`,x)),a=i}if(a.visible=n.visible,a.wireframe=n.wireframe,i===3?a.side=n.shadowSide===null?n.side:n.shadowSide:a.side=n.shadowSide===null?d[n.side]:n.shadowSide,a.alphaMap=n.alphaMap,a.alphaTest=n.alphaToCoverage===!0?.5:n.alphaTest,a.map=n.map,a.clipShadows=n.clipShadows,a.clippingPlanes=n.clippingPlanes,a.clipIntersection=n.clipIntersection,a.displacementMap=n.displacementMap,a.displacementScale=n.displacementScale,a.displacementBias=n.displacementBias,a.wireframeLinewidth=n.wireframeLinewidth,a.linewidth=n.linewidth,r.isPointLight===!0&&a.isMeshDistanceMaterial===!0){let t=e.properties.get(a);t.light=r}return a}function b(n,i,a,o,s,c){if(n.visible===!1)return;if(n.layers.test(s)&&(n.isMesh||n.isLine||n.isPoints)&&(n.castShadow||n.receiveShadow&&c===3)&&(!n.frustumCulled||n.intersectsFrustum(r))){n.modelViewMatrix.multiplyMatrices(a.matrixWorldInverse,n.matrixWorld);let r=t.update(n),s=n.material;if(Array.isArray(s)){let t=r.groups;for(let l=0,u=t.length;l<u;l++){let u=t[l],d=s[u.materialIndex];if(d&&d.visible){let t=y(n,d,o,c);n.onBeforeShadow(e,n,i,a,r,t,u),e.renderBufferDirect(a,null,r,t,n,u),n.onAfterShadow(e,n,i,a,r,t,u)}}}else if(s.visible){let t=y(n,s,o,c);n.onBeforeShadow(e,n,i,a,r,t,null),e.renderBufferDirect(a,null,r,t,n,null),n.onAfterShadow(e,n,i,a,r,t,null)}}let l=n.children;for(let e=0,t=l.length;e<t;e++)b(l[e],i,a,o,s,c)}function x(e){e.target.removeEventListener(`dispose`,x);for(let t in l){let n=l[t],r=e.target.uuid;r in n&&(n[r].dispose(),delete n[r])}}}function Ou(e,t){function n(){let t=!1,n=new Ln,r=null,i=new Ln(0,0,0,0);return{setMask:function(n){r!==n&&!t&&(e.colorMask(n,n,n,n),r=n)},setLocked:function(e){t=e},setClear:function(t,r,a,o,s){s===!0&&(t*=o,r*=o,a*=o),n.set(t,r,a,o),i.equals(n)===!1&&(e.clearColor(t,r,a,o),i.copy(n))},reset:function(){t=!1,r=null,i.set(-1,0,0,0)}}}function r(){let n=!1,r=!1,i=null,a=null,o=null;return{setReversed:function(e){if(r!==e){let n=t.get(`EXT_clip_control`);e?n.clipControlEXT(n.LOWER_LEFT_EXT,n.ZERO_TO_ONE_EXT):n.clipControlEXT(n.LOWER_LEFT_EXT,n.NEGATIVE_ONE_TO_ONE_EXT),r=e;let i=o;o=null,this.setClear(i)}},getReversed:function(){return r},setTest:function(t){t?oe(e.DEPTH_TEST):se(e.DEPTH_TEST)},setMask:function(t){i!==t&&!n&&(e.depthMask(t),i=t)},setFunc:function(t){if(r&&(t=Ut[t]),a!==t){switch(t){case 0:e.depthFunc(e.NEVER);break;case 1:e.depthFunc(e.ALWAYS);break;case 2:e.depthFunc(e.LESS);break;case 3:e.depthFunc(e.LEQUAL);break;case 4:e.depthFunc(e.EQUAL);break;case 5:e.depthFunc(e.GEQUAL);break;case 6:e.depthFunc(e.GREATER);break;case 7:e.depthFunc(e.NOTEQUAL);break;default:e.depthFunc(e.LEQUAL)}a=t}},setLocked:function(e){n=e},setClear:function(t){o!==t&&(o=t,r&&(t=1-t),e.clearDepth(t))},reset:function(){n=!1,i=null,a=null,o=null,r=!1}}}function i(){let t=!1,n=null,r=null,i=null,a=null,o=null,s=null,c=null,l=null;return{setTest:function(n){t||(n?oe(e.STENCIL_TEST):se(e.STENCIL_TEST))},setMask:function(r){n!==r&&!t&&(e.stencilMask(r),n=r)},setFunc:function(t,n,o){(r!==t||i!==n||a!==o)&&(e.stencilFunc(t,n,o),r=t,i=n,a=o)},setOp:function(t,n,r){(o!==t||s!==n||c!==r)&&(e.stencilOp(t,n,r),o=t,s=n,c=r)},setLocked:function(e){t=e},setClear:function(t){l!==t&&(e.clearStencil(t),l=t)},reset:function(){t=!1,n=null,r=null,i=null,a=null,o=null,s=null,c=null,l=null}}}let a=new n,o=new r,s=new i,c={},l=new WeakMap,u={},d={},f={},p=new WeakMap,m=[],h=null,g=!1,_=null,v=null,y=null,b=null,x=null,S=null,C=null,w=new q(0,0,0),T=0,E=!1,D=null,O=null,k=null,A=null,j=null,M=e.getParameter(e.MAX_COMBINED_TEXTURE_IMAGE_UNITS),N=!1,P=0,F=e.getParameter(e.VERSION);F.indexOf(`WebGL`)===-1?F.indexOf(`OpenGL ES`)!==-1&&(P=parseFloat(/^OpenGL ES (\d)/.exec(F)[1]),N=P>=2):(P=parseFloat(/^WebGL (\d)/.exec(F)[1]),N=P>=1);let I=null,ee={},te=e.getParameter(e.SCISSOR_BOX),ne=e.getParameter(e.VIEWPORT),re=new Ln().fromArray(te),ie=new Ln().fromArray(ne);function ae(t,n,r,i){let a=new Uint8Array(4),o=e.createTexture();e.bindTexture(t,o),e.texParameteri(t,e.TEXTURE_MIN_FILTER,e.NEAREST),e.texParameteri(t,e.TEXTURE_MAG_FILTER,e.NEAREST);for(let o=0;o<r;o++)t===e.TEXTURE_3D||t===e.TEXTURE_2D_ARRAY?e.texImage3D(n,0,e.RGBA,1,1,i,0,e.RGBA,e.UNSIGNED_BYTE,a):e.texImage2D(n+o,0,e.RGBA,1,1,0,e.RGBA,e.UNSIGNED_BYTE,a);return o}let L={};L[e.TEXTURE_2D]=ae(e.TEXTURE_2D,e.TEXTURE_2D,1),L[e.TEXTURE_CUBE_MAP]=ae(e.TEXTURE_CUBE_MAP,e.TEXTURE_CUBE_MAP_POSITIVE_X,6),L[e.TEXTURE_2D_ARRAY]=ae(e.TEXTURE_2D_ARRAY,e.TEXTURE_2D_ARRAY,1,1),L[e.TEXTURE_3D]=ae(e.TEXTURE_3D,e.TEXTURE_3D,1,1),a.setClear(0,0,0,1),o.setClear(1),s.setClear(0),oe(e.DEPTH_TEST),o.setFunc(3),he(!1),ge(1),oe(e.CULL_FACE),pe(0);function oe(t){u[t]!==!0&&(e.enable(t),u[t]=!0)}function se(t){u[t]!==!1&&(e.disable(t),u[t]=!1)}function ce(t,n){return f[t]!==n&&(e.bindFramebuffer(t,n),f[t]=n,t===e.DRAW_FRAMEBUFFER&&(f[e.FRAMEBUFFER]=n),t===e.FRAMEBUFFER&&(f[e.DRAW_FRAMEBUFFER]=n),!0)}function le(t,n){let r=m,i=!1;if(t){r=p.get(n),r===void 0&&(r=[],p.set(n,r));let a=t.textures;if(r.length!==a.length||r[0]!==e.COLOR_ATTACHMENT0){for(let t=0,n=a.length;t<n;t++)r[t]=e.COLOR_ATTACHMENT0+t;r.length=a.length,i=!0}}else r[0]!==e.BACK&&(r[0]=e.BACK,i=!0);i&&e.drawBuffers(r)}function ue(t){return h!==t&&(e.useProgram(t),h=t,!0)}let de={100:e.FUNC_ADD,101:e.FUNC_SUBTRACT,102:e.FUNC_REVERSE_SUBTRACT};de[103]=e.MIN,de[104]=e.MAX;let fe={200:e.ZERO,201:e.ONE,202:e.SRC_COLOR,204:e.SRC_ALPHA,210:e.SRC_ALPHA_SATURATE,208:e.DST_COLOR,206:e.DST_ALPHA,203:e.ONE_MINUS_SRC_COLOR,205:e.ONE_MINUS_SRC_ALPHA,209:e.ONE_MINUS_DST_COLOR,207:e.ONE_MINUS_DST_ALPHA,211:e.CONSTANT_COLOR,212:e.ONE_MINUS_CONSTANT_COLOR,213:e.CONSTANT_ALPHA,214:e.ONE_MINUS_CONSTANT_ALPHA};function pe(t,n,r,i,a,o,s,c,l,u){if(t===0)g===!0&&(se(e.BLEND),g=!1);else if(g===!1&&(oe(e.BLEND),g=!0),t!==5){if(t!==_||u!==E){if((v!==100||x!==100)&&(e.blendEquation(e.FUNC_ADD),v=100,x=100),u)switch(t){case 1:e.blendFuncSeparate(e.ONE,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case 2:e.blendFunc(e.ONE,e.ONE);break;case 3:e.blendFuncSeparate(e.ZERO,e.ONE_MINUS_SRC_COLOR,e.ZERO,e.ONE);break;case 4:e.blendFuncSeparate(e.DST_COLOR,e.ONE_MINUS_SRC_ALPHA,e.ZERO,e.ONE);break;default:H(`WebGLState: Invalid blending: `,t)}else switch(t){case 1:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case 2:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE,e.ONE,e.ONE);break;case 3:H(`WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true`);break;case 4:H(`WebGLState: MultiplyBlending requires material.premultipliedAlpha = true`);break;default:H(`WebGLState: Invalid blending: `,t)}y=null,b=null,S=null,C=null,w.set(0,0,0),T=0,_=t,E=u}}else a||=n,o||=r,s||=i,(n!==v||a!==x)&&(e.blendEquationSeparate(de[n],de[a]),v=n,x=a),(r!==y||i!==b||o!==S||s!==C)&&(e.blendFuncSeparate(fe[r],fe[i],fe[o],fe[s]),y=r,b=i,S=o,C=s),(c.equals(w)===!1||l!==T)&&(e.blendColor(c.r,c.g,c.b,l),w.copy(c),T=l),_=t,E=!1}function me(t,n){t.side===2?se(e.CULL_FACE):oe(e.CULL_FACE);let r=t.side===1;n&&(r=!r),he(r),t.blending===1&&t.transparent===!1?pe(0):pe(t.blending,t.blendEquation,t.blendSrc,t.blendDst,t.blendEquationAlpha,t.blendSrcAlpha,t.blendDstAlpha,t.blendColor,t.blendAlpha,t.premultipliedAlpha),o.setFunc(t.depthFunc),o.setTest(t.depthTest),o.setMask(t.depthWrite),a.setMask(t.colorWrite);let i=t.stencilWrite;s.setTest(i),i&&(s.setMask(t.stencilWriteMask),s.setFunc(t.stencilFunc,t.stencilRef,t.stencilFuncMask),s.setOp(t.stencilFail,t.stencilZFail,t.stencilZPass)),ve(t.polygonOffset,t.polygonOffsetFactor,t.polygonOffsetUnits),t.alphaToCoverage===!0?oe(e.SAMPLE_ALPHA_TO_COVERAGE):se(e.SAMPLE_ALPHA_TO_COVERAGE)}function he(t){D!==t&&(t?e.frontFace(e.CW):e.frontFace(e.CCW),D=t)}function ge(t){t===0?se(e.CULL_FACE):(oe(e.CULL_FACE),t!==O&&(t===1?e.cullFace(e.BACK):t===2?e.cullFace(e.FRONT):e.cullFace(e.FRONT_AND_BACK))),O=t}function _e(t){t!==k&&(N&&e.lineWidth(t),k=t)}function ve(t,n,r){t?(oe(e.POLYGON_OFFSET_FILL),(A!==n||j!==r)&&(A=n,j=r,o.getReversed()&&(n=-n,r=-r),e.polygonOffset(n,r))):se(e.POLYGON_OFFSET_FILL)}function ye(t){t?oe(e.SCISSOR_TEST):se(e.SCISSOR_TEST)}function be(t){t===void 0&&(t=e.TEXTURE0+M-1),I!==t&&(e.activeTexture(t),I=t)}function xe(t,n,r){r===void 0&&(r=I===null?e.TEXTURE0+M-1:I);let i=ee[r];i===void 0&&(i={type:void 0,texture:void 0},ee[r]=i),(i.type!==t||i.texture!==n)&&(I!==r&&(e.activeTexture(r),I=r),e.bindTexture(t,n||L[t]),i.type=t,i.texture=n)}function Se(){let t=ee[I];t!==void 0&&t.type!==void 0&&(e.bindTexture(t.type,null),t.type=void 0,t.texture=void 0)}function Ce(){try{e.compressedTexImage2D(...arguments)}catch(e){H(`WebGLState:`,e)}}function we(){try{e.compressedTexImage3D(...arguments)}catch(e){H(`WebGLState:`,e)}}function Te(){try{e.texSubImage2D(...arguments)}catch(e){H(`WebGLState:`,e)}}function Ee(){try{e.texSubImage3D(...arguments)}catch(e){H(`WebGLState:`,e)}}function De(){try{e.compressedTexSubImage2D(...arguments)}catch(e){H(`WebGLState:`,e)}}function Oe(){try{e.compressedTexSubImage3D(...arguments)}catch(e){H(`WebGLState:`,e)}}function R(){try{e.texStorage2D(...arguments)}catch(e){H(`WebGLState:`,e)}}function ke(){try{e.texStorage3D(...arguments)}catch(e){H(`WebGLState:`,e)}}function Ae(){try{e.texImage2D(...arguments)}catch(e){H(`WebGLState:`,e)}}function je(){try{e.texImage3D(...arguments)}catch(e){H(`WebGLState:`,e)}}function z(t){return d[t]===void 0?e.getParameter(t):d[t]}function Me(t,n){d[t]!==n&&(e.pixelStorei(t,n),d[t]=n)}function Ne(t){re.equals(t)===!1&&(e.scissor(t.x,t.y,t.z,t.w),re.copy(t))}function B(t){ie.equals(t)===!1&&(e.viewport(t.x,t.y,t.z,t.w),ie.copy(t))}function Pe(t,n){let r=l.get(n);r===void 0&&(r=new WeakMap,l.set(n,r));let i=r.get(t);i===void 0&&(i=e.getUniformBlockIndex(n,t.name),e.uniformBlockBinding(n,i,i),r.set(t,i))}function Fe(t,n,r){let i=l.get(n).get(t);c[i]!==r&&(e.bindBufferBase(e.UNIFORM_BUFFER,i,r),c[i]=r)}function Ie(){e.disable(e.BLEND),e.disable(e.CULL_FACE),e.disable(e.DEPTH_TEST),e.disable(e.POLYGON_OFFSET_FILL),e.disable(e.SCISSOR_TEST),e.disable(e.STENCIL_TEST),e.disable(e.SAMPLE_ALPHA_TO_COVERAGE),e.blendEquation(e.FUNC_ADD),e.blendFunc(e.ONE,e.ZERO),e.blendFuncSeparate(e.ONE,e.ZERO,e.ONE,e.ZERO),e.blendColor(0,0,0,0),e.colorMask(!0,!0,!0,!0),e.clearColor(0,0,0,0),e.depthMask(!0),e.depthFunc(e.LESS),o.setReversed(!1),e.clearDepth(1),e.stencilMask(0xffffffff),e.stencilFunc(e.ALWAYS,0,0xffffffff),e.stencilOp(e.KEEP,e.KEEP,e.KEEP),e.clearStencil(0),e.cullFace(e.BACK),e.frontFace(e.CCW),e.polygonOffset(0,0),e.activeTexture(e.TEXTURE0),e.bindFramebuffer(e.FRAMEBUFFER,null),e.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),e.bindFramebuffer(e.READ_FRAMEBUFFER,null),e.useProgram(null),e.lineWidth(1),e.scissor(0,0,e.canvas.width,e.canvas.height),e.viewport(0,0,e.canvas.width,e.canvas.height),e.pixelStorei(e.PACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,!1),e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),e.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,e.BROWSER_DEFAULT_WEBGL),e.pixelStorei(e.PACK_ROW_LENGTH,0),e.pixelStorei(e.PACK_SKIP_PIXELS,0),e.pixelStorei(e.PACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_ROW_LENGTH,0),e.pixelStorei(e.UNPACK_IMAGE_HEIGHT,0),e.pixelStorei(e.UNPACK_SKIP_PIXELS,0),e.pixelStorei(e.UNPACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_SKIP_IMAGES,0),u={},d={},I=null,ee={},f={},c={},p=new WeakMap,m=[],h=null,g=!1,_=null,v=null,y=null,b=null,x=null,S=null,C=null,w=new q(0,0,0),T=0,E=!1,D=null,O=null,k=null,A=null,j=null,re.set(0,0,e.canvas.width,e.canvas.height),ie.set(0,0,e.canvas.width,e.canvas.height),a.reset(),o.reset(),s.reset()}return{buffers:{color:a,depth:o,stencil:s},enable:oe,disable:se,bindFramebuffer:ce,drawBuffers:le,useProgram:ue,setBlending:pe,setMaterial:me,setFlipSided:he,setCullFace:ge,setLineWidth:_e,setPolygonOffset:ve,setScissorTest:ye,activeTexture:be,bindTexture:xe,unbindTexture:Se,compressedTexImage2D:Ce,compressedTexImage3D:we,texImage2D:Ae,texImage3D:je,pixelStorei:Me,getParameter:z,updateUBOMapping:Pe,uniformBlockBinding:Fe,texStorage2D:R,texStorage3D:ke,texSubImage2D:Te,texSubImage3D:Ee,compressedTexSubImage2D:De,compressedTexSubImage3D:Oe,scissor:Ne,viewport:B,reset:Ie}}function ku(e,t,n,r,i,a,o){let s=t.has(`WEBGL_multisampled_render_to_texture`)?t.get(`WEBGL_multisampled_render_to_texture`):null,c=typeof navigator>`u`?!1:/OculusBrowser/g.test(navigator.userAgent),l=new G,u=new WeakMap,d=new Set,f,p=new WeakMap,m=new Set,h=new FinalizationRegistry(e=>m.delete(e)),g=!1;try{g=typeof OffscreenCanvas<`u`&&new OffscreenCanvas(1,1).getContext(`2d`)!==null}catch{}function _(e,t){return g?new OffscreenCanvas(e,t):It(`canvas`)}function v(e,t,n){let r=1,i=De(e);if((i.width>n||i.height>n)&&(r=n/Math.max(i.width,i.height)),r<1){if(typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap||typeof VideoFrame<`u`&&e instanceof VideoFrame){let n=Math.floor(r*i.width),a=Math.floor(r*i.height);f===void 0&&(f=_(n,a));let o=t?_(n,a):f;return o.width=n,o.height=a,o.getContext(`2d`).drawImage(e,0,0,n,a),V(`WebGLRenderer: Texture has been resized from (`+i.width+`x`+i.height+`) to (`+n+`x`+a+`).`),o}return`data`in e&&V(`WebGLRenderer: Image in DataTexture is too big (`+i.width+`x`+i.height+`).`),e}return e}function y(e){return e.generateMipmaps}function b(t){e.generateMipmap(t)}function x(t){return t.isWebGLCubeRenderTarget?e.TEXTURE_CUBE_MAP:t.isWebGL3DRenderTarget?e.TEXTURE_3D:t.isWebGLArrayRenderTarget||t.isCompressedArrayTexture?e.TEXTURE_2D_ARRAY:e.TEXTURE_2D}function S(n,r,i,a,o,s=!1){if(n!==null){if(e[n]!==void 0)return e[n];V(`WebGLRenderer: Attempt to use non-existing WebGL internal format '`+n+`'`)}let c;a&&(c=t.get(`EXT_texture_norm16`),c||V(`WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension`));let l=r;if(r===e.RED&&(i===e.FLOAT&&(l=e.R32F),i===e.HALF_FLOAT&&(l=e.R16F),i===e.UNSIGNED_BYTE&&(l=e.R8),i===e.UNSIGNED_SHORT&&c&&(l=c.R16_EXT),i===e.SHORT&&c&&(l=c.R16_SNORM_EXT)),r===e.RED_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.R8UI),i===e.UNSIGNED_SHORT&&(l=e.R16UI),i===e.UNSIGNED_INT&&(l=e.R32UI),i===e.BYTE&&(l=e.R8I),i===e.SHORT&&(l=e.R16I),i===e.INT&&(l=e.R32I)),r===e.RG&&(i===e.FLOAT&&(l=e.RG32F),i===e.HALF_FLOAT&&(l=e.RG16F),i===e.UNSIGNED_BYTE&&(l=e.RG8),i===e.UNSIGNED_SHORT&&c&&(l=c.RG16_EXT),i===e.SHORT&&c&&(l=c.RG16_SNORM_EXT)),r===e.RG_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.RG8UI),i===e.UNSIGNED_SHORT&&(l=e.RG16UI),i===e.UNSIGNED_INT&&(l=e.RG32UI),i===e.BYTE&&(l=e.RG8I),i===e.SHORT&&(l=e.RG16I),i===e.INT&&(l=e.RG32I)),r===e.RGB_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.RGB8UI),i===e.UNSIGNED_SHORT&&(l=e.RGB16UI),i===e.UNSIGNED_INT&&(l=e.RGB32UI),i===e.BYTE&&(l=e.RGB8I),i===e.SHORT&&(l=e.RGB16I),i===e.INT&&(l=e.RGB32I)),r===e.RGBA_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.RGBA8UI),i===e.UNSIGNED_SHORT&&(l=e.RGBA16UI),i===e.UNSIGNED_INT&&(l=e.RGBA32UI),i===e.BYTE&&(l=e.RGBA8I),i===e.SHORT&&(l=e.RGBA16I),i===e.INT&&(l=e.RGBA32I)),r===e.RGB&&(i===e.UNSIGNED_SHORT&&c&&(l=c.RGB16_EXT),i===e.SHORT&&c&&(l=c.RGB16_SNORM_EXT),i===e.UNSIGNED_INT_5_9_9_9_REV&&(l=e.RGB9_E5),i===e.UNSIGNED_INT_10F_11F_11F_REV&&(l=e.R11F_G11F_B10F)),r===e.RGBA){let t=s?Ot:En.getTransfer(o);i===e.FLOAT&&(l=e.RGBA32F),i===e.HALF_FLOAT&&(l=e.RGBA16F),i===e.UNSIGNED_BYTE&&(l=t===`srgb`?e.SRGB8_ALPHA8:e.RGBA8),i===e.UNSIGNED_SHORT&&c&&(l=c.RGBA16_EXT),i===e.SHORT&&c&&(l=c.RGBA16_SNORM_EXT),i===e.UNSIGNED_SHORT_4_4_4_4&&(l=e.RGBA4),i===e.UNSIGNED_SHORT_5_5_5_1&&(l=e.RGB5_A1)}return(l===e.R16F||l===e.R32F||l===e.RG16F||l===e.RG32F||l===e.RGBA16F||l===e.RGBA32F)&&t.get(`EXT_color_buffer_float`),l}function C(t,n){let r;return t?n===null||n===1014||n===1020?r=e.DEPTH24_STENCIL8:n===1015?r=e.DEPTH32F_STENCIL8:n===1012&&(r=e.DEPTH24_STENCIL8,V(`DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.`)):n===null||n===1014||n===1020?r=e.DEPTH_COMPONENT24:n===1015?r=e.DEPTH_COMPONENT32F:n===1012&&(r=e.DEPTH_COMPONENT16),r}function w(e,t){return y(e)===!0||e.isFramebufferTexture&&e.minFilter!==1003&&e.minFilter!==1006?Math.log2(Math.max(t.width,t.height))+1:e.mipmaps.length>0?e.mipmaps.length:e.isCompressedTexture&&Array.isArray(e.image)?t.mipmaps.length:1}function T(e){let t=new WeakRef(e);r.get(e).__ref=t,m.add(t),h.register(e,t,t)}function E(e){let t=r.get(e).__ref;t!==void 0&&(m.delete(t),h.unregister(t))}function D(e){k(e.target)}function O(e){A(e.target)}function k(e){e.removeEventListener(`dispose`,D),E(e),j(e),e.isVideoTexture&&u.delete(e),e.isHTMLTexture&&d.delete(e)}function A(e){e.removeEventListener(`dispose`,O),E(e),N(e)}function j(e){let t=r.get(e);if(t.__webglInit===void 0)return;let n=e.source,i=p.get(n);if(i){let r=i[t.__cacheKey];r.usedTimes--,r.usedTimes===0&&M(e),Object.keys(i).length===0&&p.delete(n)}r.remove(e)}function M(t){let n=r.get(t);e.deleteTexture(n.__webglTexture);let i=t.source,a=p.get(i);delete a[n.__cacheKey],o.memory.textures--}function N(t){let n=r.get(t);n.__depthDisposeCallback&&n.__depthDisposeCallback();let i=t.depthTexture;if(i&&i.renderTarget===t&&k(i),t.isWebGLCubeRenderTarget)for(let t=0;t<6;t++){if(Array.isArray(n.__webglFramebuffer[t]))for(let r=0;r<n.__webglFramebuffer[t].length;r++)e.deleteFramebuffer(n.__webglFramebuffer[t][r]);else e.deleteFramebuffer(n.__webglFramebuffer[t]);n.__webglDepthbuffer&&e.deleteRenderbuffer(n.__webglDepthbuffer[t])}else{if(Array.isArray(n.__webglFramebuffer))for(let t=0;t<n.__webglFramebuffer.length;t++)e.deleteFramebuffer(n.__webglFramebuffer[t]);else e.deleteFramebuffer(n.__webglFramebuffer);if(n.__webglDepthbuffer&&e.deleteRenderbuffer(n.__webglDepthbuffer),n.__webglMultisampledFramebuffer&&e.deleteFramebuffer(n.__webglMultisampledFramebuffer),n.__webglColorRenderbuffer)for(let t=0;t<n.__webglColorRenderbuffer.length;t++)n.__webglColorRenderbuffer[t]&&e.deleteRenderbuffer(n.__webglColorRenderbuffer[t]);n.__webglDepthRenderbuffer&&e.deleteRenderbuffer(n.__webglDepthRenderbuffer)}let a=t.textures;for(let t=0,n=a.length;t<n;t++){let n=r.get(a[t]);n.__webglTexture&&(e.deleteTexture(n.__webglTexture),o.memory.textures--),r.remove(a[t])}r.remove(t)}let P=0;function F(e){let t=[];return t.push(e.wrapS),t.push(e.wrapT),t.push(e.wrapR||0),t.push(e.magFilter),t.push(e.minFilter),t.push(e.anisotropy),t.push(e.internalFormat),t.push(e.format),t.push(e.type),t.push(e.generateMipmaps),t.push(e.mipmapsAutoUpdate),t.push(e.premultiplyAlpha),t.push(e.flipY),t.push(e.unpackAlignment),t.push(e.colorSpace),t.join()}function I(t,i){let a=r.get(t);if(t.isVideoTexture&&Te(t),t.isRenderTargetTexture===!1&&t.isExternalTexture!==!0&&t.version>0&&a.__version!==t.version){let e=t.image;if(e===null)V(`WebGLRenderer: Texture marked for update but no image data found.`);else if(e.complete===!1)V(`WebGLRenderer: Texture marked for update but image is incomplete`);else{ge(a,t,i);return}}else t.isExternalTexture&&(a.__webglTexture=t.sourceTexture?t.sourceTexture:null);n.bindTexture(e.TEXTURE_2D,a.__webglTexture,e.TEXTURE0+i)}function ee(t,i){let a=r.get(t);t.version>0&&a.__version!==t.version?_e(a,t,i):n.bindTexture(e.TEXTURE_CUBE_MAP,a.__webglTexture,e.TEXTURE0+i)}let te={[se]:e.REPEAT,[ce]:e.CLAMP_TO_EDGE,[le]:e.MIRRORED_REPEAT},ne={[ue]:e.NEAREST,[de]:e.NEAREST_MIPMAP_NEAREST,[fe]:e.NEAREST_MIPMAP_LINEAR,[pe]:e.LINEAR,[me]:e.LINEAR_MIPMAP_NEAREST,[he]:e.LINEAR_MIPMAP_LINEAR},re={512:e.NEVER,519:e.ALWAYS,513:e.LESS,515:e.LEQUAL,514:e.EQUAL,518:e.GEQUAL,516:e.GREATER,517:e.NOTEQUAL};function ie(n,a){if(a.type===1015&&t.has(`OES_texture_float_linear`)===!1&&(a.magFilter===1006||a.magFilter===1007||a.magFilter===1005||a.magFilter===1008||a.minFilter===1006||a.minFilter===1007||a.minFilter===1005||a.minFilter===1008)&&V(`WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device.`),e.texParameteri(n,e.TEXTURE_WRAP_S,te[a.wrapS]),e.texParameteri(n,e.TEXTURE_WRAP_T,te[a.wrapT]),(n===e.TEXTURE_3D||n===e.TEXTURE_2D_ARRAY)&&e.texParameteri(n,e.TEXTURE_WRAP_R,te[a.wrapR]),e.texParameteri(n,e.TEXTURE_MAG_FILTER,ne[a.magFilter]),e.texParameteri(n,e.TEXTURE_MIN_FILTER,ne[a.minFilter]),a.compareFunction&&(e.texParameteri(n,e.TEXTURE_COMPARE_MODE,e.COMPARE_REF_TO_TEXTURE),e.texParameteri(n,e.TEXTURE_COMPARE_FUNC,re[a.compareFunction])),t.has(`EXT_texture_filter_anisotropic`)===!0){if(a.magFilter===1003||a.minFilter!==1005&&a.minFilter!==1008||a.type===1015&&t.has(`OES_texture_float_linear`)===!1)return;if(a.anisotropy>1||r.get(a).__currentAnisotropy){let o=t.get(`EXT_texture_filter_anisotropic`);e.texParameterf(n,o.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(a.anisotropy,i.getMaxAnisotropy())),r.get(a).__currentAnisotropy=a.anisotropy}}}function ae(t,n){let r=!1;t.__webglInit===void 0&&(t.__webglInit=!0,n.addEventListener(`dispose`,D),T(n));let i=n.source,a=p.get(i);a===void 0&&(a={},p.set(i,a));let s=F(n);if(s!==t.__cacheKey){a[s]===void 0&&(a[s]={texture:e.createTexture(),usedTimes:0},o.memory.textures++,r=!0),a[s].usedTimes++;let i=a[t.__cacheKey];i!==void 0&&(a[t.__cacheKey].usedTimes--,i.usedTimes===0&&M(n)),t.__cacheKey=s,t.__webglTexture=a[s].texture}return r}function L(e,t,n){return Math.floor(Math.floor(e/n)/t)}function oe(t,r,i,a){let o=t.updateRanges;if(o.length===0)n.texSubImage2D(e.TEXTURE_2D,0,0,0,r.width,r.height,i,a,r.data);else{o.sort((e,t)=>e.start-t.start);let s=0;for(let e=1;e<o.length;e++){let t=o[s],n=o[e],i=t.start+t.count,a=L(n.start,r.width,4),c=L(t.start,r.width,4);n.start<=i+1&&a===c&&L(n.start+n.count-1,r.width,4)===a?t.count=Math.max(t.count,n.start+n.count-t.start):(++s,o[s]=n)}o.length=s+1;let c=n.getParameter(e.UNPACK_ROW_LENGTH),l=n.getParameter(e.UNPACK_SKIP_PIXELS),u=n.getParameter(e.UNPACK_SKIP_ROWS);n.pixelStorei(e.UNPACK_ROW_LENGTH,r.width);for(let t=0,s=o.length;t<s;t++){let s=o[t],c=Math.floor(s.start/4),l=Math.ceil(s.count/4),u=c%r.width,d=Math.floor(c/r.width),f=l;n.pixelStorei(e.UNPACK_SKIP_PIXELS,u),n.pixelStorei(e.UNPACK_SKIP_ROWS,d),n.texSubImage2D(e.TEXTURE_2D,0,u,d,f,1,i,a,r.data)}t.clearUpdateRanges(),n.pixelStorei(e.UNPACK_ROW_LENGTH,c),n.pixelStorei(e.UNPACK_SKIP_PIXELS,l),n.pixelStorei(e.UNPACK_SKIP_ROWS,u)}}function ge(t,o,s){let c=e.TEXTURE_2D;(o.isDataArrayTexture||o.isCompressedArrayTexture)&&(c=e.TEXTURE_2D_ARRAY),o.isData3DTexture&&(c=e.TEXTURE_3D);let l=ae(t,o),u=o.source;n.bindTexture(c,t.__webglTexture,e.TEXTURE0+s);let f=r.get(u);if(u.version!==f.__version||l===!0){if(n.activeTexture(e.TEXTURE0+s),!(typeof ImageBitmap<`u`&&o.image instanceof ImageBitmap)){let t=En.getPrimaries(En.workingColorSpace),r=o.colorSpace===``?null:En.getPrimaries(o.colorSpace),i=o.colorSpace===``||t===r?e.NONE:e.BROWSER_DEFAULT_WEBGL;n.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,o.flipY),n.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,o.premultiplyAlpha),n.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,i)}n.pixelStorei(e.UNPACK_ALIGNMENT,o.unpackAlignment);let t=v(o.image,!1,i.maxTextureSize);t=Ee(o,t);let r=a.convert(o.format,o.colorSpace),p=a.convert(o.type),m=S(o.internalFormat,r,p,o.normalized,o.colorSpace,o.isVideoTexture);ie(c,o);let h,g=o.mipmaps,_=o.isVideoTexture!==!0,x=f.__version===void 0||l===!0,T=u.dataReady,E=w(o,t);if(o.isDepthTexture)m=C(o.format===z,o.type),x&&(_?n.texStorage2D(e.TEXTURE_2D,1,m,t.width,t.height):n.texImage2D(e.TEXTURE_2D,0,m,t.width,t.height,0,r,p,null));else if(o.isDataTexture){if(g.length>0){_&&x&&n.texStorage2D(e.TEXTURE_2D,E,m,g[0].width,g[0].height);for(let t=0,i=g.length;t<i;t++)h=g[t],_?T&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,h.width,h.height,r,p,h.data):n.texImage2D(e.TEXTURE_2D,t,m,h.width,h.height,0,r,p,h.data);o.generateMipmaps=!1}else _?(x&&n.texStorage2D(e.TEXTURE_2D,E,m,t.width,t.height),T&&oe(o,t,r,p)):n.texImage2D(e.TEXTURE_2D,0,m,t.width,t.height,0,r,p,t.data)}else if(o.isCompressedTexture){if(o.isCompressedArrayTexture){_&&x&&n.texStorage3D(e.TEXTURE_2D_ARRAY,E,m,g[0].width,g[0].height,t.depth);for(let i=0,a=g.length;i<a;i++)if(h=g[i],o.format!==1023){if(r!==null){if(_){if(T){if(o.layerUpdates.size>0){let t=As(h.width,h.height,o.format,o.type);for(let a of o.layerUpdates){let o=h.data.subarray(a*t/h.data.BYTES_PER_ELEMENT,(a+1)*t/h.data.BYTES_PER_ELEMENT);n.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,i,0,0,a,h.width,h.height,1,r,o)}}else n.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,i,0,0,0,h.width,h.height,t.depth,r,h.data)}}else n.compressedTexImage3D(e.TEXTURE_2D_ARRAY,i,m,h.width,h.height,t.depth,0,h.data,0,0)}else V(`WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()`)}else _?T&&n.texSubImage3D(e.TEXTURE_2D_ARRAY,i,0,0,0,h.width,h.height,t.depth,r,p,h.data):n.texImage3D(e.TEXTURE_2D_ARRAY,i,m,h.width,h.height,t.depth,0,r,p,h.data);o.layerUpdates.size>0&&o.clearLayerUpdates()}else{_&&x&&n.texStorage2D(e.TEXTURE_2D,E,m,g[0].width,g[0].height);for(let t=0,i=g.length;t<i;t++)h=g[t],o.format===1023?_?T&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,h.width,h.height,r,p,h.data):n.texImage2D(e.TEXTURE_2D,t,m,h.width,h.height,0,r,p,h.data):r===null?V(`WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()`):_?T&&n.compressedTexSubImage2D(e.TEXTURE_2D,t,0,0,h.width,h.height,r,h.data):n.compressedTexImage2D(e.TEXTURE_2D,t,m,h.width,h.height,0,h.data)}}else if(o.isDataArrayTexture){if(_){if(x&&n.texStorage3D(e.TEXTURE_2D_ARRAY,E,m,t.width,t.height,t.depth),T){if(o.layerUpdates.size>0){let i=As(t.width,t.height,o.format,o.type);for(let a of o.layerUpdates){let o=t.data.subarray(a*i/t.data.BYTES_PER_ELEMENT,(a+1)*i/t.data.BYTES_PER_ELEMENT);n.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,a,t.width,t.height,1,r,p,o)}o.clearLayerUpdates()}else n.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,0,t.width,t.height,t.depth,r,p,t.data)}}else n.texImage3D(e.TEXTURE_2D_ARRAY,0,m,t.width,t.height,t.depth,0,r,p,t.data)}else if(o.isData3DTexture)_?(x&&n.texStorage3D(e.TEXTURE_3D,E,m,t.width,t.height,t.depth),T&&n.texSubImage3D(e.TEXTURE_3D,0,0,0,0,t.width,t.height,t.depth,r,p,t.data)):n.texImage3D(e.TEXTURE_3D,0,m,t.width,t.height,t.depth,0,r,p,t.data);else if(o.isFramebufferTexture){if(x){if(_)n.texStorage2D(e.TEXTURE_2D,E,m,t.width,t.height);else{let i=t.width,a=t.height;for(let t=0;t<E;t++)n.texImage2D(e.TEXTURE_2D,t,m,i,a,0,r,p,null),i>>=1,a>>=1}}}else if(o.isHTMLTexture){if(`texElementImage2D`in e){let n=e.canvas;if(n.hasAttribute(`layoutsubtree`)||n.setAttribute(`layoutsubtree`,`true`),t.parentNode!==n){n.appendChild(t),d.add(o),n.onpaint=e=>{let t=e.changedElements;for(let e of d)t.includes(e.image)&&(e.needsUpdate=!0)},n.requestPaint();return}if(e.texElementImage2D.length===3)e.texElementImage2D(e.TEXTURE_2D,e.RGBA8,t);else{let n=e.RGBA,r=e.RGBA,i=e.UNSIGNED_BYTE;e.texElementImage2D(e.TEXTURE_2D,0,n,r,i,t)}e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE)}}else if(g.length>0){if(_&&x){let t=De(g[0]);n.texStorage2D(e.TEXTURE_2D,E,m,t.width,t.height)}for(let t=0,i=g.length;t<i;t++)h=g[t],_?T&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,r,p,h):n.texImage2D(e.TEXTURE_2D,t,m,r,p,h);o.generateMipmaps=!1}else if(_){if(x){let r=De(t);n.texStorage2D(e.TEXTURE_2D,E,m,r.width,r.height)}T&&n.texSubImage2D(e.TEXTURE_2D,0,0,0,r,p,t)}else n.texImage2D(e.TEXTURE_2D,0,m,r,p,t);y(o)&&o.mipmapsAutoUpdate===!0&&b(c),f.__version=u.version,o.onUpdate&&o.onUpdate(o)}t.__version=o.version}function _e(t,o,s){if(o.image.length!==6)return;let c=ae(t,o),l=o.source;n.bindTexture(e.TEXTURE_CUBE_MAP,t.__webglTexture,e.TEXTURE0+s);let u=r.get(l);if(l.version!==u.__version||c===!0){n.activeTexture(e.TEXTURE0+s);let t=En.getPrimaries(En.workingColorSpace),r=o.colorSpace===``?null:En.getPrimaries(o.colorSpace),d=o.colorSpace===``||t===r?e.NONE:e.BROWSER_DEFAULT_WEBGL;n.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,o.flipY),n.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,o.premultiplyAlpha),n.pixelStorei(e.UNPACK_ALIGNMENT,o.unpackAlignment),n.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,d);let f=o.isCompressedTexture||o.image[0].isCompressedTexture,p=o.image[0]&&o.image[0].isDataTexture,m=[];for(let e=0;e<6;e++)!f&&!p?m[e]=v(o.image[e],!0,i.maxCubemapSize):m[e]=p?o.image[e].image:o.image[e],m[e]=Ee(o,m[e]);let h=m[0],g=a.convert(o.format,o.colorSpace),_=a.convert(o.type),x=S(o.internalFormat,g,_,o.normalized,o.colorSpace),T=o.isVideoTexture!==!0,E=u.__version===void 0||c===!0,D=l.dataReady,O=w(o,h);ie(e.TEXTURE_CUBE_MAP,o);let k;if(o.isDepthTexture){if(x=C(o.format===z,o.type),E){if(T)n.texStorage2D(e.TEXTURE_CUBE_MAP,1,x,h.width,h.height);else for(let t=0;t<6;t++)n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,x,h.width,h.height,0,g,_,null)}}else if(f){T&&E&&n.texStorage2D(e.TEXTURE_CUBE_MAP,O,x,h.width,h.height);for(let t=0;t<6;t++){k=m[t].mipmaps;for(let r=0;r<k.length;r++){let i=k[r];o.format===1023?T?D&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,0,0,i.width,i.height,g,_,i.data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,x,i.width,i.height,0,g,_,i.data):g===null?V(`WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()`):T?D&&n.compressedTexSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,0,0,i.width,i.height,g,i.data):n.compressedTexImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,x,i.width,i.height,0,i.data)}}}else{if(k=o.mipmaps,T&&E){k.length>0&&O++;let t=De(m[0]);n.texStorage2D(e.TEXTURE_CUBE_MAP,O,x,t.width,t.height)}for(let t=0;t<6;t++)if(p){T?D&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,0,0,m[t].width,m[t].height,g,_,m[t].data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,x,m[t].width,m[t].height,0,g,_,m[t].data);for(let r=0;r<k.length;r++){let i=k[r].image[t].image;T?D&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,0,0,i.width,i.height,g,_,i.data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,x,i.width,i.height,0,g,_,i.data)}}else{T?D&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,0,0,g,_,m[t]):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,x,g,_,m[t]);for(let r=0;r<k.length;r++){let i=k[r];T?D&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,0,0,g,_,i.image[t]):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,x,g,_,i.image[t])}}}y(o)&&o.mipmapsAutoUpdate===!0&&b(e.TEXTURE_CUBE_MAP),u.__version=l.version,o.onUpdate&&o.onUpdate(o)}t.__version=o.version}function ve(t,i,o,c,l,u){let d=a.convert(o.format,o.colorSpace),f=a.convert(o.type),p=S(o.internalFormat,d,f,o.normalized,o.colorSpace),m=r.get(i),h=r.get(o);if(h.__renderTarget=i,!m.__hasExternalTextures){let t=Math.max(1,i.width>>u),r=Math.max(1,i.height>>u);l===e.TEXTURE_3D||l===e.TEXTURE_2D_ARRAY?n.texImage3D(l,u,p,t,r,i.depth,0,d,f,null):n.texImage2D(l,u,p,t,r,0,d,f,null)}n.bindFramebuffer(e.FRAMEBUFFER,t),we(i)?s.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,c,l,h.__webglTexture,0,Ce(i)):(l===e.TEXTURE_2D||l>=e.TEXTURE_CUBE_MAP_POSITIVE_X&&l<=e.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&e.framebufferTexture2D(e.FRAMEBUFFER,c,l,h.__webglTexture,u),n.bindFramebuffer(e.FRAMEBUFFER,null)}function ye(t,n,r){if(e.bindRenderbuffer(e.RENDERBUFFER,t),n.depthBuffer){let i=n.depthTexture,a=i&&i.isDepthTexture?i.type:null,o=C(n.stencilBuffer,a),c=n.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;we(n)?s.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,Ce(n),o,n.width,n.height):r?e.renderbufferStorageMultisample(e.RENDERBUFFER,Ce(n),o,n.width,n.height):e.renderbufferStorage(e.RENDERBUFFER,o,n.width,n.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,c,e.RENDERBUFFER,t)}else{let t=n.textures;for(let i=0;i<t.length;i++){let o=t[i],c=a.convert(o.format,o.colorSpace),l=a.convert(o.type),u=S(o.internalFormat,c,l,o.normalized,o.colorSpace);we(n)?s.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,Ce(n),u,n.width,n.height):r?e.renderbufferStorageMultisample(e.RENDERBUFFER,Ce(n),u,n.width,n.height):e.renderbufferStorage(e.RENDERBUFFER,u,n.width,n.height)}}e.bindRenderbuffer(e.RENDERBUFFER,null)}function be(t,i,a){let o=i.isWebGLCubeRenderTarget===!0;if(n.bindFramebuffer(e.FRAMEBUFFER,t),!(i.depthTexture&&i.depthTexture.isDepthTexture))throw Error(`THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.`);let c=r.get(i.depthTexture);c.__renderTarget=i;let l=o?i.depthTexture.image[0]:i.depthTexture.image;c.__webglTexture&&l.width===i.width&&l.height===i.height||(l.width=i.width,l.height=i.height,i.depthTexture.needsUpdate=!0),o?ee(i.depthTexture,0):I(i.depthTexture,0);let u=c.__webglTexture,d=Ce(i),f=o?e.TEXTURE_CUBE_MAP_POSITIVE_X+a:e.TEXTURE_2D,p=i.depthTexture.format===1027?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;if(i.depthTexture.format===1026)we(i)?s.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,p,f,u,0,d):e.framebufferTexture2D(e.FRAMEBUFFER,p,f,u,0);else if(i.depthTexture.format===1027)we(i)?s.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,p,f,u,0,d):e.framebufferTexture2D(e.FRAMEBUFFER,p,f,u,0);else throw Error(`THREE.WebGLTextures: Unknown depthTexture format.`)}function xe(t){let i=r.get(t),a=t.isWebGLCubeRenderTarget===!0;if(i.__boundDepthTexture!==t.depthTexture){let e=t.depthTexture;if(i.__depthDisposeCallback&&i.__depthDisposeCallback(),e){let t=()=>{delete i.__boundDepthTexture,delete i.__depthDisposeCallback,e.removeEventListener(`dispose`,t)};e.addEventListener(`dispose`,t),i.__depthDisposeCallback=t}i.__boundDepthTexture=e}if(t.depthTexture&&!i.__autoAllocateDepthBuffer){if(a)for(let e=0;e<6;e++)be(i.__webglFramebuffer[e],t,e);else t.texture.mipmaps.length>0?be(i.__webglFramebuffer[0],t,0):be(i.__webglFramebuffer,t,0)}else if(a){i.__webglDepthbuffer=[];for(let r=0;r<6;r++)if(n.bindFramebuffer(e.FRAMEBUFFER,i.__webglFramebuffer[r]),i.__webglDepthbuffer[r]===void 0)i.__webglDepthbuffer[r]=e.createRenderbuffer(),ye(i.__webglDepthbuffer[r],t,!1);else{let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,a=i.__webglDepthbuffer[r];e.bindRenderbuffer(e.RENDERBUFFER,a),e.framebufferRenderbuffer(e.FRAMEBUFFER,n,e.RENDERBUFFER,a)}}else if(t.texture.mipmaps.length>0?n.bindFramebuffer(e.FRAMEBUFFER,i.__webglFramebuffer[0]):n.bindFramebuffer(e.FRAMEBUFFER,i.__webglFramebuffer),i.__webglDepthbuffer===void 0)i.__webglDepthbuffer=e.createRenderbuffer(),ye(i.__webglDepthbuffer,t,!1);else{let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,r=i.__webglDepthbuffer;e.bindRenderbuffer(e.RENDERBUFFER,r),e.framebufferRenderbuffer(e.FRAMEBUFFER,n,e.RENDERBUFFER,r)}n.bindFramebuffer(e.FRAMEBUFFER,null)}let Se=[];function Ce(e){return Math.min(i.maxSamples,e.samples)}function we(e){let n=r.get(e);return e.samples>0&&t.has(`WEBGL_multisampled_render_to_texture`)===!0&&n.__useRenderToTexture!==!1}function Te(e){let t=o.render.frame;u.get(e)!==t&&(u.set(e,t),e.update())}function Ee(e,t){let n=e.colorSpace,r=e.format,i=e.type;return e.isCompressedTexture===!0||e.isVideoTexture===!0||n!==`srgb-linear`&&n!==``&&(En.getTransfer(n)===`srgb`?(r!==1023||i!==1009)&&V(`WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType.`):H(`WebGLTextures: Unsupported texture color space:`,n)),t}function De(e){return typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement?(l.width=e.naturalWidth||e.width,l.height=e.naturalHeight||e.height):typeof VideoFrame<`u`&&e instanceof VideoFrame?(l.width=e.displayWidth,l.height=e.displayHeight):(l.width=e.width,l.height=e.height),l}this.allocateTextureUnit=function(){let e=P;return e>=i.maxTextures&&V(`WebGLTextures: Trying to use `+(e+1)+` texture units while this GPU supports only `+i.maxTextures),P+=1,e},this.resetTextureUnits=function(){P=0},this.getTextureUnits=function(){return P},this.setTextureUnits=function(e){P=e},this.setTexture2D=I,this.setTexture2DArray=function(t,i){let a=r.get(t);t.isRenderTargetTexture===!1&&t.version>0&&a.__version!==t.version?ge(a,t,i):(t.isExternalTexture&&(a.__webglTexture=t.sourceTexture?t.sourceTexture:null),n.bindTexture(e.TEXTURE_2D_ARRAY,a.__webglTexture,e.TEXTURE0+i))},this.setTexture3D=function(t,i){let a=r.get(t);t.isRenderTargetTexture===!1&&t.version>0&&a.__version!==t.version?ge(a,t,i):n.bindTexture(e.TEXTURE_3D,a.__webglTexture,e.TEXTURE0+i)},this.setTextureCube=ee,this.rebindTextures=function(t,n,i){let a=r.get(t);n!==void 0&&ve(a.__webglFramebuffer,t,t.texture,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,0),i!==void 0&&xe(t)},this.setupRenderTarget=function(t){let i=t.texture,s=r.get(t),c=r.get(i);t.addEventListener(`dispose`,O),T(t);let l=t.textures,u=t.isWebGLCubeRenderTarget===!0,d=l.length>1;if(d||(c.__webglTexture===void 0&&(c.__webglTexture=e.createTexture()),c.__version=i.version,o.memory.textures++),u){s.__webglFramebuffer=[];for(let t=0;t<6;t++)if(i.mipmaps.length>0){s.__webglFramebuffer[t]=[];for(let n=0;n<i.mipmaps.length;n++)s.__webglFramebuffer[t][n]=e.createFramebuffer()}else s.__webglFramebuffer[t]=e.createFramebuffer()}else{if(i.mipmaps.length>0){s.__webglFramebuffer=[];for(let t=0;t<i.mipmaps.length;t++)s.__webglFramebuffer[t]=e.createFramebuffer()}else s.__webglFramebuffer=e.createFramebuffer();if(d)for(let t=0,n=l.length;t<n;t++){let n=r.get(l[t]);n.__webglTexture===void 0&&(n.__webglTexture=e.createTexture(),o.memory.textures++)}if(t.samples>0&&we(t)===!1){s.__webglMultisampledFramebuffer=e.createFramebuffer(),s.__webglColorRenderbuffer=[],n.bindFramebuffer(e.FRAMEBUFFER,s.__webglMultisampledFramebuffer);for(let n=0;n<l.length;n++){let r=l[n];s.__webglColorRenderbuffer[n]=e.createRenderbuffer(),e.bindRenderbuffer(e.RENDERBUFFER,s.__webglColorRenderbuffer[n]);let i=a.convert(r.format,r.colorSpace),o=a.convert(r.type),c=S(r.internalFormat,i,o,r.normalized,r.colorSpace,t.isXRRenderTarget===!0),u=Ce(t);e.renderbufferStorageMultisample(e.RENDERBUFFER,u,c,t.width,t.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+n,e.RENDERBUFFER,s.__webglColorRenderbuffer[n])}e.bindRenderbuffer(e.RENDERBUFFER,null),t.depthBuffer&&(s.__webglDepthRenderbuffer=e.createRenderbuffer(),ye(s.__webglDepthRenderbuffer,t,!0)),n.bindFramebuffer(e.FRAMEBUFFER,null)}}if(u){n.bindTexture(e.TEXTURE_CUBE_MAP,c.__webglTexture),ie(e.TEXTURE_CUBE_MAP,i);for(let n=0;n<6;n++)if(i.mipmaps.length>0)for(let r=0;r<i.mipmaps.length;r++)ve(s.__webglFramebuffer[n][r],t,i,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+n,r);else ve(s.__webglFramebuffer[n],t,i,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+n,0);y(i)?b(e.TEXTURE_CUBE_MAP):i.mipmaps.length>0&&e.texParameteri(e.TEXTURE_CUBE_MAP,e.TEXTURE_MAX_LEVEL,i.mipmaps.length-1),n.unbindTexture()}else if(d){for(let i=0,a=l.length;i<a;i++){let a=l[i],o=r.get(a),c=e.TEXTURE_2D;(t.isWebGL3DRenderTarget||t.isWebGLArrayRenderTarget)&&(c=t.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),n.bindTexture(c,o.__webglTexture),ie(c,a),ve(s.__webglFramebuffer,t,a,e.COLOR_ATTACHMENT0+i,c,0),y(a)&&b(c)}n.unbindTexture()}else{let r=e.TEXTURE_2D;if((t.isWebGL3DRenderTarget||t.isWebGLArrayRenderTarget)&&(r=t.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),n.bindTexture(r,c.__webglTexture),ie(r,i),i.mipmaps.length>0)for(let n=0;n<i.mipmaps.length;n++)ve(s.__webglFramebuffer[n],t,i,e.COLOR_ATTACHMENT0,r,n);else ve(s.__webglFramebuffer,t,i,e.COLOR_ATTACHMENT0,r,0);y(i)?b(r):i.mipmaps.length>0&&e.texParameteri(r,e.TEXTURE_MAX_LEVEL,i.mipmaps.length-1),n.unbindTexture()}t.depthBuffer&&xe(t)},this.updateRenderTargetMipmap=function(e){let t=e.textures;for(let i=0,a=t.length;i<a;i++){let a=t[i];if(y(a)&&a.mipmapsAutoUpdate===!0){let t=x(e),i=r.get(a).__webglTexture;n.bindTexture(t,i),b(t),n.unbindTexture()}}},this.updateMultisampleRenderTarget=function(t){if(t.samples>0){if(we(t)===!1){let i=t.textures,a=t.width,o=t.height,s=e.COLOR_BUFFER_BIT,l=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,u=r.get(t),d=i.length>1;if(d)for(let t=0;t<i.length;t++)n.bindFramebuffer(e.FRAMEBUFFER,u.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.RENDERBUFFER,null),n.bindFramebuffer(e.FRAMEBUFFER,u.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.TEXTURE_2D,null,0);n.bindFramebuffer(e.READ_FRAMEBUFFER,u.__webglMultisampledFramebuffer),t.texture.mipmaps.length>0?n.bindFramebuffer(e.DRAW_FRAMEBUFFER,u.__webglFramebuffer[0]):n.bindFramebuffer(e.DRAW_FRAMEBUFFER,u.__webglFramebuffer);for(let n=0;n<i.length;n++){if(t.resolveDepthBuffer&&(t.depthBuffer&&(s|=e.DEPTH_BUFFER_BIT),t.stencilBuffer&&t.resolveStencilBuffer&&(s|=e.STENCIL_BUFFER_BIT)),d){e.framebufferRenderbuffer(e.READ_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.RENDERBUFFER,u.__webglColorRenderbuffer[n]);let t=r.get(i[n]).__webglTexture;e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,t,0)}e.blitFramebuffer(0,0,a,o,0,0,a,o,s,e.NEAREST),c===!0&&(Se.length=0,Se.push(e.COLOR_ATTACHMENT0+n),t.depthBuffer&&t.storeMultisampledDepthBuffer===!1&&Se.push(l),e.invalidateFramebuffer(e.READ_FRAMEBUFFER,Se))}if(n.bindFramebuffer(e.READ_FRAMEBUFFER,null),n.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),d)for(let t=0;t<i.length;t++){n.bindFramebuffer(e.FRAMEBUFFER,u.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.RENDERBUFFER,u.__webglColorRenderbuffer[t]);let a=r.get(i[t]).__webglTexture;n.bindFramebuffer(e.FRAMEBUFFER,u.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.TEXTURE_2D,a,0)}n.bindFramebuffer(e.DRAW_FRAMEBUFFER,u.__webglMultisampledFramebuffer)}else if(t.depthBuffer&&t.storeMultisampledDepthBuffer===!1&&c){let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;e.invalidateFramebuffer(e.DRAW_FRAMEBUFFER,[n])}}},this.setupDepthRenderbuffer=xe,this.setupFrameBufferTexture=ve,this.useMultisampledRTT=we,this.dispose=function(){for(let e of m){let t=e.deref();t!==void 0&&(t.isRenderTarget===!0?A(t):k(t))}m.clear(),d.clear()}}function Au(e,t){function n(n,r=``){let i,a=En.getTransfer(r);if(n===1009)return e.UNSIGNED_BYTE;if(n===1017)return e.UNSIGNED_SHORT_4_4_4_4;if(n===1018)return e.UNSIGNED_SHORT_5_5_5_1;if(n===35902)return e.UNSIGNED_INT_5_9_9_9_REV;if(n===35899)return e.UNSIGNED_INT_10F_11F_11F_REV;if(n===1010)return e.BYTE;if(n===1011)return e.SHORT;if(n===1012)return e.UNSIGNED_SHORT;if(n===1013)return e.INT;if(n===1014)return e.UNSIGNED_INT;if(n===1015)return e.FLOAT;if(n===1016)return e.HALF_FLOAT;if(n===1021)return e.ALPHA;if(n===1022)return e.RGB;if(n===1023)return e.RGBA;if(n===1026)return e.DEPTH_COMPONENT;if(n===1027)return e.DEPTH_STENCIL;if(n===1028)return e.RED;if(n===1029)return e.RED_INTEGER;if(n===1030)return e.RG;if(n===1031)return e.RG_INTEGER;if(n===1033)return e.RGBA_INTEGER;if(n===33776||n===33777||n===33778||n===33779){if(a===`srgb`){if(i=t.get(`WEBGL_compressed_texture_s3tc_srgb`),i!==null){if(n===33776)return i.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===33777)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===33778)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===33779)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null}else if(i=t.get(`WEBGL_compressed_texture_s3tc`),i!==null){if(n===33776)return i.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===33777)return i.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===33778)return i.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===33779)return i.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null}if(n===35840||n===35841||n===35842||n===35843){if(i=t.get(`WEBGL_compressed_texture_pvrtc`),i!==null){if(n===35840)return i.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===35841)return i.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===35842)return i.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===35843)return i.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null}if(n===36196||n===37492||n===37496||n===37488||n===37489||n===37490||n===37491){if(i=t.get(`WEBGL_compressed_texture_etc`),i!==null){if(n===36196||n===37492)return a===`srgb`?i.COMPRESSED_SRGB8_ETC2:i.COMPRESSED_RGB8_ETC2;if(n===37496)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:i.COMPRESSED_RGBA8_ETC2_EAC;if(n===37488)return i.COMPRESSED_R11_EAC;if(n===37489)return i.COMPRESSED_SIGNED_R11_EAC;if(n===37490)return i.COMPRESSED_RG11_EAC;if(n===37491)return i.COMPRESSED_SIGNED_RG11_EAC}else return null}if(n===37808||n===37809||n===37810||n===37811||n===37812||n===37813||n===37814||n===37815||n===37816||n===37817||n===37818||n===37819||n===37820||n===37821){if(i=t.get(`WEBGL_compressed_texture_astc`),i!==null){if(n===37808)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:i.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===37809)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:i.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===37810)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:i.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===37811)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:i.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===37812)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:i.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===37813)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:i.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===37814)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:i.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===37815)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:i.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===37816)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:i.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===37817)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:i.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===37818)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:i.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===37819)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:i.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===37820)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:i.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===37821)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:i.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null}if(n===36492||n===36494||n===36495){if(i=t.get(`EXT_texture_compression_bptc`),i!==null){if(n===36492)return a===`srgb`?i.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:i.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===36494)return i.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===36495)return i.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null}if(n===36283||n===36284||n===36285||n===36286){if(i=t.get(`EXT_texture_compression_rgtc`),i!==null){if(n===36283)return i.COMPRESSED_RED_RGTC1_EXT;if(n===36284)return i.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===36285)return i.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===36286)return i.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null}return n===1020?e.UNSIGNED_INT_24_8:e[n]===void 0?null:e[n]}return{convert:n}}var ju=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Mu=`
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

}`,Nu=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new Sa(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new vo({vertexShader:ju,fragmentShader:Mu,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Ki(new co(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Pu=class extends Wt{constructor(e,t){super();let n=this,r=null,i=1,a=null,o=`local-floor`,s=1,c=null,l=null,u=null,d=null,f=null,p=null,m=typeof XRWebGLBinding<`u`,h=new Nu,g={},_=t.getContextAttributes(),v=null,y=null,b=[],x=[],S=new G,C=null,w=null,T=new ns;T.viewport=new Ln;let E=new ns;E.viewport=new Ln;let D=[T,E],O=new ds,k=null,A=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(e){let t=b[e];return t===void 0&&(t=new vr,b[e]=t),t.getTargetRaySpace()},this.getControllerGrip=function(e){let t=b[e];return t===void 0&&(t=new vr,b[e]=t),t.getGripSpace()},this.getHand=function(e){let t=b[e];return t===void 0&&(t=new vr,b[e]=t),t.getHandSpace()};function j(e){let t=x.indexOf(e.inputSource);if(t===-1)return;let n=b[t];n!==void 0&&(n.update(e.inputSource,e.frame,c||a),n.dispatchEvent({type:e.type,data:e.inputSource}))}function M(){r.removeEventListener(`select`,j),r.removeEventListener(`selectstart`,j),r.removeEventListener(`selectend`,j),r.removeEventListener(`squeeze`,j),r.removeEventListener(`squeezestart`,j),r.removeEventListener(`squeezeend`,j),r.removeEventListener(`end`,M),r.removeEventListener(`inputsourceschange`,N);for(let e=0;e<b.length;e++){let t=x[e];t!==null&&(x[e]=null,b[e].disconnect(t))}k=null,A=null,h.reset();for(let e in g)delete g[e];if(e.setRenderTarget(v),f=null,d=null,u=null,r=null,y=null,te.stop(),n.isPresenting=!1,e.setPixelRatio(C),e.setSize(S.width,S.height,!1),w!==null){let e=w.camera;e.fov=w.fov,e.zoom=w.zoom,e.updateProjectionMatrix(),w=null}n.dispatchEvent({type:`sessionend`})}this.setFramebufferScaleFactor=function(e){i=e,n.isPresenting===!0&&V(`WebXRManager: Cannot change framebuffer scale while presenting.`)},this.setReferenceSpaceType=function(e){o=e,n.isPresenting===!0&&V(`WebXRManager: Cannot change reference space type while presenting.`)},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(e){c=e},this.getBaseLayer=function(){return d===null?f:d},this.getBinding=function(){return u===null&&m&&(u=new XRWebGLBinding(r,t)),u},this.getFrame=function(){return p},this.getSession=function(){return r},this.setSession=async function(l){if(r=l,r!==null){if(v=e.getRenderTarget(),r.addEventListener(`select`,j),r.addEventListener(`selectstart`,j),r.addEventListener(`selectend`,j),r.addEventListener(`squeeze`,j),r.addEventListener(`squeezestart`,j),r.addEventListener(`squeezeend`,j),r.addEventListener(`end`,M),r.addEventListener(`inputsourceschange`,N),_.xrCompatible!==!0&&await t.makeXRCompatible(),C=e.getPixelRatio(),e.getSize(S),m&&`createProjectionLayer`in XRWebGLBinding.prototype){let n=null,a=null,o=null;_.depth&&(o=_.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,n=_.stencil?z:je,a=_.stencil?Ee:xe);let s={colorFormat:t.RGBA8,depthFormat:o,scaleFactor:i};u=this.getBinding(),d=u.createProjectionLayer(s),r.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),y=new zn(d.textureWidth,d.textureHeight,{format:Ae,type:ge,depthTexture:new ba(d.textureWidth,d.textureHeight,a,void 0,void 0,void 0,void 0,void 0,void 0,n),stencilBuffer:_.stencil,colorSpace:e.outputColorSpace,samples:_.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}else{let n={antialias:_.antialias,alpha:!0,depth:_.depth,stencil:_.stencil,framebufferScaleFactor:i};f=new XRWebGLLayer(r,t,n),r.updateRenderState({baseLayer:f}),e.setPixelRatio(1),e.setSize(f.framebufferWidth,f.framebufferHeight,!1),y=new zn(f.framebufferWidth,f.framebufferHeight,{format:Ae,type:ge,colorSpace:e.outputColorSpace,stencilBuffer:_.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}y.isXRRenderTarget=!0,this.setFoveation(s),c=null,a=await r.requestReferenceSpace(o),te.setContext(r),te.start(),n.isPresenting=!0,n.dispatchEvent({type:`sessionstart`})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return h.getDepthTexture()};function N(e){for(let t=0;t<e.removed.length;t++){let n=e.removed[t],r=x.indexOf(n);r>=0&&(x[r]=null,b[r].disconnect(n))}for(let t=0;t<e.added.length;t++){let n=e.added[t],r=x.indexOf(n);if(r===-1){for(let e=0;e<b.length;e++)if(e>=x.length){x.push(n),r=e;break}else if(x[e]===null){x[e]=n,r=e;break}if(r===-1)break}let i=b[r];i&&i.connect(n)}}function P(e,t){t===null?e.matrixWorld.copy(e.matrix):e.matrixWorld.multiplyMatrices(t.matrixWorld,e.matrix),e.matrixWorldInverse.copy(e.matrixWorld).invert()}this.updateCamera=function(e){if(r===null)return;let t=e.near,n=e.far;h.texture!==null&&(h.depthNear>0&&(t=h.depthNear),h.depthFar>0&&(n=h.depthFar)),O.near=E.near=T.near=t,O.far=E.far=T.far=n,(k!==O.near||A!==O.far)&&(r.updateRenderState({depthNear:O.near,depthFar:O.far}),k=O.near,A=O.far),O.layers.mask=e.layers.mask|6,T.layers.mask=O.layers.mask&-5,E.layers.mask=O.layers.mask&-3;let i=e.parent,a=O.cameras;P(O,i);for(let e=0;e<a.length;e++)P(a[e],i);O.projectionMatrix.copy(T.projectionMatrix),O.projectionMatrixInverse.copy(T.projectionMatrixInverse),w===null&&e.isPerspectiveCamera&&(w={camera:e,fov:e.fov,zoom:e.zoom}),F(e,O,i)};function F(e,t,n){n===null?e.matrix.copy(t.matrixWorld):(e.matrix.copy(n.matrixWorld),e.matrix.invert(),e.matrix.multiply(t.matrixWorld)),e.matrix.decompose(e.position,e.quaternion,e.scale),e.updateMatrixWorld(!0),e.projectionMatrix.copy(t.projectionMatrix),e.projectionMatrixInverse.copy(t.projectionMatrixInverse),e.isPerspectiveCamera&&(e.fov=Jt*2*Math.atan(1/e.projectionMatrix.elements[5]),e.zoom=1)}this.getCamera=function(){return O},this.getFoveation=function(){if(d!==null||f!==null)return s},this.setFoveation=function(e){s=e,d!==null&&(d.fixedFoveation=e),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=e)},this.hasDepthSensing=function(){return h.texture!==null},this.getDepthSensingMesh=function(){return h.getMesh(O)},this.getCameraTexture=function(e){return g[e]};let I=null;function ee(t,i){if(l=i.getViewerPose(c||a),p=i,l!==null){let t=l.views;f!==null&&(e.setRenderTargetFramebuffer(y,f.framebuffer),e.setRenderTarget(y));let i=!1;t.length!==O.cameras.length&&(O.cameras.length=0,i=!0);for(let n=0;n<t.length;n++){let r=t[n],a=null;if(f!==null)a=f.getViewport(r);else{let t=u.getViewSubImage(d,r);a=t.viewport,n===0&&(e.setRenderTargetTextures(y,t.colorTexture,t.depthStencilTexture),e.setRenderTarget(y))}let o=D[n];o===void 0&&(o=new ns,o.layers.enable(n),o.viewport=new Ln,D[n]=o),o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.projectionMatrix.fromArray(r.projectionMatrix),o.projectionMatrixInverse.copy(o.projectionMatrix).invert(),o.viewport.set(a.x,a.y,a.width,a.height),n===0&&(O.matrix.copy(o.matrix),O.matrix.decompose(O.position,O.quaternion,O.scale)),i===!0&&O.cameras.push(o)}let a=r.enabledFeatures;if(a&&a.includes(`depth-sensing`)&&r.depthUsage==`gpu-optimized`&&m){u=n.getBinding();let e=u.getDepthInformation(t[0]);e&&e.isValid&&e.texture&&h.init(e,r.renderState)}if(a&&a.includes(`camera-access`)&&m){e.state.unbindTexture(),u=n.getBinding();for(let e=0;e<t.length;e++){let n=t[e].camera;if(n){let e=g[n];e||(e=new Sa,g[n]=e);let t=u.getCameraImage(n);e.sourceTexture=t}}}}for(let e=0;e<b.length;e++){let t=x[e],n=b[e];t!==null&&n!==void 0&&n.update(t,i,c||a)}I&&I(t,i),i.detectedPlanes&&n.dispatchEvent({type:`planesdetected`,data:i}),p=null}let te=new Ms;te.setAnimationLoop(ee),this.setAnimationLoop=function(e){I=e},this.dispose=function(){}}},Fu=new Hn,Iu=new xn;Iu.set(-1,0,0,0,1,0,0,0,1);function Lu(e,t){function n(e,t){e.matrixAutoUpdate===!0&&e.updateMatrix(),t.value.copy(e.matrix)}function r(t,n){n.color.getRGB(t.fogColor.value,mo(e)),n.isFog?(t.fogNear.value=n.near,t.fogFar.value=n.far):n.isFogExp2&&(t.fogDensity.value=n.density)}function i(e,t,n,r,i){t.isNodeMaterial?t.uniformsNeedUpdate=!1:t.isMeshBasicMaterial?a(e,t):t.isMeshLambertMaterial?(a(e,t),t.envMap&&(e.envMapIntensity.value=t.envMapIntensity)):t.isMeshToonMaterial?(a(e,t),d(e,t)):t.isMeshPhongMaterial?(a(e,t),u(e,t),t.envMap&&(e.envMapIntensity.value=t.envMapIntensity)):t.isMeshStandardMaterial?(a(e,t),f(e,t),t.isMeshPhysicalMaterial&&p(e,t,i)):t.isMeshMatcapMaterial?(a(e,t),m(e,t)):t.isMeshDepthMaterial?a(e,t):t.isMeshDistanceMaterial?(a(e,t),h(e,t)):t.isMeshNormalMaterial?a(e,t):t.isLineBasicMaterial?(o(e,t),t.isLineDashedMaterial&&s(e,t)):t.isPointsMaterial?c(e,t,n,r):t.isSpriteMaterial?l(e,t):t.isShadowMaterial?(e.color.value.copy(t.color),e.opacity.value=t.opacity):t.isShaderMaterial&&(t.uniformsNeedUpdate=!1)}function a(e,r){e.opacity.value=r.opacity,r.color&&e.diffuse.value.copy(r.color),r.emissive&&e.emissive.value.copy(r.emissive).multiplyScalar(r.emissiveIntensity),r.map&&(e.map.value=r.map,n(r.map,e.mapTransform)),r.alphaMap&&(e.alphaMap.value=r.alphaMap,n(r.alphaMap,e.alphaMapTransform)),r.bumpMap&&(e.bumpMap.value=r.bumpMap,n(r.bumpMap,e.bumpMapTransform),e.bumpScale.value=r.bumpScale,r.side===1&&(e.bumpScale.value*=-1)),r.normalMap&&(e.normalMap.value=r.normalMap,n(r.normalMap,e.normalMapTransform),e.normalScale.value.copy(r.normalScale),r.side===1&&e.normalScale.value.negate()),r.displacementMap&&(e.displacementMap.value=r.displacementMap,n(r.displacementMap,e.displacementMapTransform),e.displacementScale.value=r.displacementScale,e.displacementBias.value=r.displacementBias),r.emissiveMap&&(e.emissiveMap.value=r.emissiveMap,n(r.emissiveMap,e.emissiveMapTransform)),r.specularMap&&(e.specularMap.value=r.specularMap,n(r.specularMap,e.specularMapTransform)),r.alphaTest>0&&(e.alphaTest.value=r.alphaTest);let i=t.get(r),a=i.envMap,o=i.envMapRotation;a&&(e.envMap.value=a,e.envMapRotation.value.setFromMatrix4(Fu.makeRotationFromEuler(o)).transpose(),a.isCubeTexture&&a.isRenderTargetTexture===!1&&e.envMapRotation.value.premultiply(Iu),e.reflectivity.value=r.reflectivity,e.ior.value=r.ior,e.refractionRatio.value=r.refractionRatio),r.lightMap&&(e.lightMap.value=r.lightMap,e.lightMapIntensity.value=r.lightMapIntensity,n(r.lightMap,e.lightMapTransform)),r.aoMap&&(e.aoMap.value=r.aoMap,e.aoMapIntensity.value=r.aoMapIntensity,n(r.aoMap,e.aoMapTransform))}function o(e,t){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,t.map&&(e.map.value=t.map,n(t.map,e.mapTransform))}function s(e,t){e.dashSize.value=t.dashSize,e.totalSize.value=t.dashSize+t.gapSize,e.scale.value=t.scale}function c(e,t,r,i){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,e.size.value=t.size*r,e.scale.value=i*.5,t.map&&(e.map.value=t.map,n(t.map,e.uvTransform)),t.alphaMap&&(e.alphaMap.value=t.alphaMap,n(t.alphaMap,e.alphaMapTransform)),t.alphaTest>0&&(e.alphaTest.value=t.alphaTest)}function l(e,t){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,e.rotation.value=t.rotation,t.map&&(e.map.value=t.map,n(t.map,e.mapTransform)),t.alphaMap&&(e.alphaMap.value=t.alphaMap,n(t.alphaMap,e.alphaMapTransform)),t.alphaTest>0&&(e.alphaTest.value=t.alphaTest)}function u(e,t){e.specular.value.copy(t.specular),e.shininess.value=Math.max(t.shininess,1e-4)}function d(e,t){t.gradientMap&&(e.gradientMap.value=t.gradientMap)}function f(e,t){e.metalness.value=t.metalness,t.metalnessMap&&(e.metalnessMap.value=t.metalnessMap,n(t.metalnessMap,e.metalnessMapTransform)),e.roughness.value=t.roughness,t.roughnessMap&&(e.roughnessMap.value=t.roughnessMap,n(t.roughnessMap,e.roughnessMapTransform)),t.envMap&&(e.envMapIntensity.value=t.envMapIntensity)}function p(e,t,r){e.ior.value=t.ior,t.diffuseRoughness>0&&(e.diffuseRoughness.value=t.diffuseRoughness,t.diffuseRoughnessMap&&(e.diffuseRoughnessMap.value=t.diffuseRoughnessMap,n(t.diffuseRoughnessMap,e.diffuseRoughnessMapTransform))),t.sheen>0&&(e.sheenColor.value.copy(t.sheenColor).multiplyScalar(t.sheen),e.sheenRoughness.value=t.sheenRoughness,t.sheenColorMap&&(e.sheenColorMap.value=t.sheenColorMap,n(t.sheenColorMap,e.sheenColorMapTransform)),t.sheenRoughnessMap&&(e.sheenRoughnessMap.value=t.sheenRoughnessMap,n(t.sheenRoughnessMap,e.sheenRoughnessMapTransform))),t.clearcoat>0&&(e.clearcoat.value=t.clearcoat,e.clearcoatRoughness.value=t.clearcoatRoughness,t.clearcoatMap&&(e.clearcoatMap.value=t.clearcoatMap,n(t.clearcoatMap,e.clearcoatMapTransform)),t.clearcoatRoughnessMap&&(e.clearcoatRoughnessMap.value=t.clearcoatRoughnessMap,n(t.clearcoatRoughnessMap,e.clearcoatRoughnessMapTransform)),t.clearcoatNormalMap&&(e.clearcoatNormalMap.value=t.clearcoatNormalMap,n(t.clearcoatNormalMap,e.clearcoatNormalMapTransform),e.clearcoatNormalScale.value.copy(t.clearcoatNormalScale),t.side===1&&e.clearcoatNormalScale.value.negate())),t.dispersion>0&&(e.dispersion.value=t.dispersion),t.retroreflectivity>0&&(e.retroreflectivity.value=t.retroreflectivity),t.iridescence>0&&(e.iridescence.value=t.iridescence,e.iridescenceIOR.value=t.iridescenceIOR,e.iridescenceThicknessMinimum.value=t.iridescenceThicknessMinimum,e.iridescenceThicknessMaximum.value=t.iridescenceThicknessMaximum,t.iridescenceMap&&(e.iridescenceMap.value=t.iridescenceMap,n(t.iridescenceMap,e.iridescenceMapTransform)),t.iridescenceThicknessMap&&(e.iridescenceThicknessMap.value=t.iridescenceThicknessMap,n(t.iridescenceThicknessMap,e.iridescenceThicknessMapTransform))),t.transmission>0&&(e.transmission.value=t.transmission,e.transmissionSamplerMap.value=r.texture,e.transmissionSamplerSize.value.set(r.width,r.height),t.transmissionMap&&(e.transmissionMap.value=t.transmissionMap,n(t.transmissionMap,e.transmissionMapTransform)),e.thickness.value=t.thickness,t.thicknessMap&&(e.thicknessMap.value=t.thicknessMap,n(t.thicknessMap,e.thicknessMapTransform)),e.attenuationDistance.value=t.attenuationDistance,e.attenuationColor.value.copy(t.attenuationColor)),t.anisotropy>0&&(e.anisotropyVector.value.set(t.anisotropy*Math.cos(t.anisotropyRotation),t.anisotropy*Math.sin(t.anisotropyRotation)),t.anisotropyMap&&(e.anisotropyMap.value=t.anisotropyMap,n(t.anisotropyMap,e.anisotropyMapTransform))),e.specularIntensity.value=t.specularIntensity,e.specularColor.value.copy(t.specularColor),t.specularColorMap&&(e.specularColorMap.value=t.specularColorMap,n(t.specularColorMap,e.specularColorMapTransform)),t.specularIntensityMap&&(e.specularIntensityMap.value=t.specularIntensityMap,n(t.specularIntensityMap,e.specularIntensityMapTransform))}function m(e,t){t.matcap&&(e.matcap.value=t.matcap)}function h(e,n){let r=t.get(n).light;e.referencePosition.value.setFromMatrixPosition(r.matrixWorld),e.nearDistance.value=r.shadow.camera.near,e.farDistance.value=r.shadow.camera.far}return{refreshFogUniforms:r,refreshMaterialUniforms:i}}function Ru(e,t,n,r){let i={},a={};function o(e,t){let n=t.program;r.uniformBlockBinding(e,n,i[e.id])}function s(e,n){let o=i[e.id];o===void 0&&(m(e),o=c(e),i[e.id]=o,e.addEventListener(`dispose`,g));let s=n.program;r.updateUBOMapping(e,s);let u=t.render.frame;a[e.id]!==u&&(l(e),a[e.id]=u)}function c(t){let n=e.createBuffer(),r=t.__size,i=t.usage;return e.bindBuffer(e.UNIFORM_BUFFER,n),e.bufferData(e.UNIFORM_BUFFER,r,i),e.bindBuffer(e.UNIFORM_BUFFER,null),n}function l(t){let n=i[t.id],r=t.uniforms,a=t.__cache;e.bindBuffer(e.UNIFORM_BUFFER,n);for(let e=0,t=r.length;e<t;e++){let t=r[e];if(Array.isArray(t))for(let n=0,r=t.length;n<r;n++)u(t[n],e,n,a);else u(t,e,0,a)}e.bindBuffer(e.UNIFORM_BUFFER,null)}function u(t,n,r,i){if(f(t,n,r,i)===!0){let n=t.__offset,r=t.value;if(Array.isArray(r)){let e=0;for(let n=0;n<r.length;n++){let i=r[n],a=h(i,!0);d(i,t.__data,e),e+=a.storage/Float32Array.BYTES_PER_ELEMENT}}else d(r,t.__data,0);e.bufferSubData(e.UNIFORM_BUFFER,n,t.__data)}}function d(e,t,n){typeof e==`number`||typeof e==`boolean`?t[n]=e:e.isMatrix3?(t[n]=e.elements[0],t[n+1]=e.elements[1],t[n+2]=e.elements[2],t[n+3]=0,t[n+4]=e.elements[3],t[n+5]=e.elements[4],t[n+6]=e.elements[5],t[n+7]=0,t[n+8]=e.elements[6],t[n+9]=e.elements[7],t[n+10]=e.elements[8],t[n+11]=0):ArrayBuffer.isView(e)?t.set(e.subarray(0,t.length-n),n):e.toArray(t,n)}function f(e,t,n,r){let i=e.value,a=t+`_`+n;if(Array.isArray(i)){r[a]===void 0&&(r[a]=[]);let e=r[a],t=!1;for(let n=0;n<i.length;n++)p(i[n],e,n)===!0&&(t=!0);return t}return p(i,r,a)}function p(e,t,n){if(t[n]===void 0)return t[n]=typeof e==`number`||typeof e==`boolean`?e:ArrayBuffer.isView(e)?e.slice():e.clone(),!0;{let r=t[n];if(typeof e==`number`||typeof e==`boolean`){if(r!==e)return t[n]=e,!0}else if(ArrayBuffer.isView(e))return!0;else if(r.equals(e)===!1)return r.copy(e),!0}return!1}function m(e){let t=e.uniforms,n=0;for(let e=0,r=t.length;e<r;e++){let r=Array.isArray(t[e])?t[e]:[t[e]];for(let i=0,a=r.length;i<a;i++){let a=r[i],o=Array.isArray(a.value)?a.value:[a.value],s=Array.isArray(t[e])||Array.isArray(a.value),c=n;for(let e=0,t=o.length;e<t;e++){let t=h(o[e],s),r=n%16,i=r%t.boundary,a=r+i;n+=i,a!==0&&16-a<t.storage&&(n+=16-a),e===0&&(c=n),n+=t.storage}a.__data=new(a.type===`int`?Int32Array:a.type===`uint`?Uint32Array:Float32Array)((n-c)/Float32Array.BYTES_PER_ELEMENT),a.__offset=c}}let r=n%16;return r>0&&(n+=16-r),e.__size=n,e.__cache={},this}function h(e,t){let n={boundary:0,storage:0};return typeof e==`number`||typeof e==`boolean`?(n.boundary=4,n.storage=4):e.isVector2?(n.boundary=8,n.storage=8):e.isVector3||e.isColor?(n.boundary=16,n.storage=12):e.isVector4?(n.boundary=16,n.storage=16):e.isMatrix3?(n.boundary=16,n.storage=48):e.isMatrix4?(n.boundary=16,n.storage=64):e.isTexture?V(`WebGLRenderer: Texture samplers can not be part of an uniforms group.`):ArrayBuffer.isView(e)?(n.boundary=16,n.storage=e.byteLength):V(`WebGLRenderer: Unsupported uniform value type.`,e),t===!0&&(n.boundary=16,n.storage=Math.ceil(n.storage/16)*16),n}function g(t){let n=t.target;n.removeEventListener(`dispose`,g),e.deleteBuffer(i[n.id]),delete i[n.id],delete a[n.id]}function _(){for(let t in i)e.deleteBuffer(i[t]);i={},a={}}return{bind:o,update:s,dispose:_}}var zu=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Bu=null;function Vu(){return Bu===null&&(Bu=new Yi(zu,16,16,B,Ce),Bu.name=`DFG_LUT`,Bu.minFilter=pe,Bu.magFilter=pe,Bu.wrapS=ce,Bu.wrapT=ce,Bu.generateMipmaps=!1,Bu.needsUpdate=!0),Bu}var Hu=class{constructor(e={}){let{canvas:t=Lt(),context:n=null,depth:r=!0,stencil:i=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:s=!0,preserveDrawingBuffer:c=!1,powerPreference:l=`default`,failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:d=!1,outputBufferType:f=ge}=e;this.isWebGLRenderer=!0;let p;if(n!==null){if(typeof WebGLRenderingContext<`u`&&n instanceof WebGLRenderingContext)throw Error(`THREE.WebGLRenderer: WebGL 1 is not supported since r163.`);p=n.getContextAttributes().alpha}else p=a;let m=f,h=new Set([Fe,Pe,Ne]),g=new Set([ge,xe,ye,Ee,we,Te]),_=new Uint32Array(4),v=new Int32Array(4),y={textures:[],min:[],max:[],resolution:[]},b=null,x=null,S=[],C=[],w=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=0,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let T=this,E=!1,D=null,O=null,k=null,A=null;this._outputColorSpace=Et;let j=0,M=0,N=null,P=-1,F=null,I=new Ln,ee=new Ln,te=null,ne=new q(0),re=0,ie=t.width,ae=t.height,L=1,oe=null,se=null,ce=new Ln(0,0,ie,ae),le=new Ln(0,0,ie,ae),ue=!1,de=new ca,fe=new ua,pe=!1,me=!1,_e=new Hn,ve=new K,be=new Ln,Se={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},De=!1;function Oe(){return N===null?L:1}let R=n;function ke(e,n){return t.getContext(e,n)}let Ae,je,z,Me,B,Ie,Le,Re,ze,Be,Ve,He,Ue,We,Ge,Ke,qe,Je,Ye,Xe,Ze,Qe,$e;try{let e={alpha:!0,depth:r,stencil:i,antialias:o,premultipliedAlpha:s,preserveDrawingBuffer:c,powerPreference:l,failIfMajorPerformanceCaveat:u};if(`setAttribute`in t&&t.setAttribute(`data-engine`,`three.js r187`),t.addEventListener(`webglcontextlost`,nt,!1),t.addEventListener(`webglcontextrestored`,rt,!1),t.addEventListener(`webglcontextcreationerror`,it,!1),R===null){let t=`webgl2`;if(R=ke(t,e),R===null)throw ke(t)?Error(`THREE.WebGLRenderer: Error creating WebGL context with your selected attributes.`):Error(`THREE.WebGLRenderer: Error creating WebGL context.`)}et()}catch(e){throw t.removeEventListener(`webglcontextlost`,nt,!1),t.removeEventListener(`webglcontextrestored`,rt,!1),t.removeEventListener(`webglcontextcreationerror`,it,!1),H(`WebGLRenderer: `+e.message),e}function et(){Ae=new cc(R),Ae.init(),Ze=new Au(R,Ae),je=new Hs(R,Ae,e,Ze),z=new Ou(R,Ae),je.reversedDepthBuffer&&d&&z.buffers.depth.setReversed(!0),O=R.createFramebuffer(),k=R.createFramebuffer(),A=R.createFramebuffer(),Me=new dc(R),B=new cu,Ie=new ku(R,Ae,z,B,je,Ze,Me),Le=new sc(T),Re=new Ns(R),Qe=new Bs(R,Re),ze=new lc(R,Re,Me,Qe),Be=new pc(R,ze,Re,Qe,Me),Je=new fc(R,je,Ie),Ge=new Us(B),Ve=new su(T,Le,Ae,je,Qe,Ge),He=new Lu(T,B),Ue=new fu,We=new yu(Ae),qe=new zs(T,Le,z,Be,p,s),Ke=new Du(T,Be,je),$e=new Ru(R,Me,je,z),Ye=new Vs(R,Ae,Me),Xe=new uc(R,Ae,Me),Me.programs=Ve.programs,T.capabilities=je,T.extensions=Ae,T.properties=B,T.renderLists=Ue,T.shadowMap=Ke,T.state=z,T.info=Me}m!==1009&&(w=new hc(m,t.width,t.height,o,r,i));let tt=new Pu(T,R);this.xr=tt,this.getContext=function(){return R},this.getContextAttributes=function(){return R.getContextAttributes()},this.forceContextLoss=function(){let e=Ae.get(`WEBGL_lose_context`);e&&e.loseContext()},this.forceContextRestore=function(){let e=Ae.get(`WEBGL_lose_context`);e&&e.restoreContext()},this.getPixelRatio=function(){return L},this.setPixelRatio=function(e){e!==void 0&&(L=e,this.setSize(ie,ae,!1))},this.getSize=function(e){return e.set(ie,ae)},this.setSize=function(e,n,r=!0){tt.isPresenting?V(`WebGLRenderer: Can't change size while VR device is presenting.`):(ie=e,ae=n,t.width=Math.floor(e*L),t.height=Math.floor(n*L),r===!0&&(t.style.width=e+`px`,t.style.height=n+`px`),w!==null&&w.setSize(t.width,t.height),this.setViewport(0,0,e,n))},this.getDrawingBufferSize=function(e){return e.set(ie*L,ae*L).floor()},this.setDrawingBufferSize=function(e,n,r){ie=e,ae=n,L=r,t.width=Math.floor(e*r),t.height=Math.floor(n*r),this.setViewport(0,0,e,n)},this.setEffects=function(e){if(m===1009)H(`WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.`);else{if(e){for(let t=0;t<e.length;t++)if(e[t].isOutputPass===!0){V(`WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.`);break}}w.setEffects(e||[])}},this.getCurrentViewport=function(e){return e.copy(I)},this.getViewport=function(e){return e.copy(ce)},this.setViewport=function(e,t,n,r){e.isVector4?ce.set(e.x,e.y,e.z,e.w):ce.set(e,t,n,r),z.viewport(I.copy(ce).multiplyScalar(Oe()).round())},this.getScissor=function(e){return e.copy(le)},this.setScissor=function(e,t,n,r){e.isVector4?le.set(e.x,e.y,e.z,e.w):le.set(e,t,n,r),z.scissor(ee.copy(le).multiplyScalar(Oe()).round())},this.getScissorTest=function(){return ue},this.setScissorTest=function(e){z.setScissorTest(ue=e)},this.setOpaqueSort=function(e){oe=e},this.setTransparentSort=function(e){se=e},this.getClearColor=function(e){return e.copy(qe.getClearColor())},this.setClearColor=function(){qe.setClearColor(...arguments)},this.getClearAlpha=function(){return qe.getClearAlpha()},this.setClearAlpha=function(){qe.setClearAlpha(...arguments)},this.clear=function(e=!0,t=!0,n=!0){let r=0;if(e){let e=!1;if(N!==null){let t=N.texture.format;e=h.has(t)}if(e){let e=N.texture.type,t=g.has(e),n=qe.getClearColor(),r=qe.getClearAlpha(),i=n.r,a=n.g,o=n.b;t?(_[0]=i,_[1]=a,_[2]=o,_[3]=r,R.clearBufferuiv(R.COLOR,0,_)):(v[0]=i,v[1]=a,v[2]=o,v[3]=r,R.clearBufferiv(R.COLOR,0,v))}else r|=R.COLOR_BUFFER_BIT}t&&(r|=R.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),n&&(r|=R.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(0xffffffff)),r!==0&&R.clear(r)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(e){e.setRenderer(this),D=e},this.dispose=function(){t.removeEventListener(`webglcontextlost`,nt,!1),t.removeEventListener(`webglcontextrestored`,rt,!1),t.removeEventListener(`webglcontextcreationerror`,it,!1),qe.dispose(),Ue.dispose(),We.dispose(),Ie.dispose(),B.dispose(),Le.dispose(),Be.dispose(),ze.dispose(),Qe.dispose(),$e.dispose(),Ve.dispose(),tt.dispose(),tt.removeEventListener(`sessionstart`,dt),tt.removeEventListener(`sessionend`,ft),pt.stop()};function nt(e){e.preventDefault(),zt(`WebGLRenderer: Context Lost.`),E=!0}function rt(){zt(`WebGLRenderer: Context Restored.`),E=!1;let e=Me.autoReset,t=Ke.enabled,n=Ke.autoUpdate,r=Ke.needsUpdate,i=Ke.type;et(),Me.autoReset=e,Ke.enabled=t,Ke.autoUpdate=n,Ke.needsUpdate=r,Ke.type=i}function it(e){H(`WebGLRenderer: A WebGL context could not be created. Reason: `,e.statusMessage)}function at(e){let t=e.target;t.removeEventListener(`dispose`,at),ot(t)}function ot(e){st(e),B.remove(e)}function st(e){let t=B.get(e).programs;t!==void 0&&(t.forEach(function(e){Ve.releaseProgram(e)}),e.isShaderMaterial&&Ve.releaseShaderCache(e))}this.renderBufferDirect=function(e,t,n,r,i,a){t===null&&(t=Se);let o=i.isMesh&&i.matrixWorld.determinantAffine()<0,s=wt(e,t,n,r,i);z.setMaterial(r,o);let c=n.index,l=1;if(r.wireframe===!0){if(c=ze.getWireframeAttribute(n),c===void 0)return;l=2}let u=n.drawRange,d=n.attributes.position,f=u.start*l,p=(u.start+u.count)*l;a!==null&&(f=Math.max(f,a.start*l),p=Math.min(p,(a.start+a.count)*l)),c===null?d!=null&&(f=Math.max(f,0),p=Math.min(p,d.count)):(f=Math.max(f,0),p=Math.min(p,c.count));let m=p-f;if(m<0||m===1/0)return;Qe.setup(i,r,s,n,c);let h,g=Ye;if(c!==null&&(h=Re.get(c),g=Xe,g.setIndex(h)),i.isMesh)r.wireframe===!0?(z.setLineWidth(r.wireframeLinewidth*Oe()),g.setMode(R.LINES)):g.setMode(R.TRIANGLES);else if(i.isLine){let e=r.linewidth;e===void 0&&(e=1),z.setLineWidth(e*Oe()),i.isLineSegments?g.setMode(R.LINES):i.isLineLoop?g.setMode(R.LINE_LOOP):g.setMode(R.LINE_STRIP)}else i.isPoints?g.setMode(R.POINTS):i.isSprite&&g.setMode(R.TRIANGLES);if(i.isBatchedMesh){if(Ae.get(`WEBGL_multi_draw`))g.renderMultiDraw(i._multiDrawStarts,i._multiDrawCounts,i._multiDrawCount);else{let e=i._multiDrawStarts,t=i._multiDrawCounts,n=i._multiDrawCount,a=c?Re.get(c).bytesPerElement:1,o=B.get(r).currentProgram.getUniforms();for(let r=0;r<n;r++)o.setValue(R,`_gl_DrawID`,r),g.render(e[r]/a,t[r])}}else if(i.isInstancedMesh)g.renderInstances(f,m,i.count);else if(n.isInstancedBufferGeometry){let e=n._maxInstanceCount===void 0?1/0:n._maxInstanceCount,t=Math.min(n.instanceCount,e);g.renderInstances(f,m,t)}else g.render(f,m)};function ct(e,t,n,r){D!==null&&e.isNodeMaterial&&D.setObject(r,e),pe===!0&&Ge.setState(e,n,!1),e.transparent===!0&&e.side===2&&e.forceSinglePass===!1?(e.side=1,e.needsUpdate=!0,bt(e,t,r),e.side=0,e.needsUpdate=!0,bt(e,t,r),e.side=2):bt(e,t,r)}this.compile=function(e,t,n=null){n===null&&(n=e),D!==null&&D.renderStart(e,t,n),x=We.get(n),x.init(t),C.push(x),n.traverseVisible(function(e){e.isLight&&e.layers.test(t.layers)&&(x.pushLight(e),e.castShadow&&x.pushShadow(e))}),e!==n&&e.traverseVisible(function(e){e.isLight&&e.layers.test(t.layers)&&(x.pushLight(e),e.castShadow&&x.pushShadow(e))}),x.setupLights(),D!==null&&D.updateLights(x.state.lightsArray),me=this.localClippingEnabled,pe=Ge.init(this.clippingPlanes,me),pe===!0&&Ge.setGlobalState(this.clippingPlanes,t),D!==null&&Ke.render(x.state.shadowsArray,n,t);let r=new Set;return e.traverse(function(e){if(!(e.isMesh||e.isPoints||e.isLine||e.isSprite))return;let i=e.material;if(i){if(Array.isArray(i))for(let a=0;a<i.length;a++){let o=i[a];ct(o,n,t,e),r.add(o)}else ct(i,n,t,e),r.add(i)}}),x=C.pop(),D!==null&&D.renderEnd(),r},this.compileAsync=function(e,t,n=null){let r=this.compile(e,t,n);return new Promise(t=>{function n(){r.forEach(function(e){let t=B.get(e).currentProgram;(t===void 0||t.isReady())&&r.delete(e)}),r.size===0?t(e):setTimeout(n,10)}Ae.get(`KHR_parallel_shader_compile`)===null?setTimeout(n,10):n()})};let lt=null;function ut(e){lt&&lt(e)}function dt(){pt.stop()}function ft(){pt.start()}let pt=new Ms;pt.setAnimationLoop(ut),typeof self<`u`&&pt.setContext(self),this.setAnimationLoop=function(e){lt=e,tt.setAnimationLoop(e),e===null?pt.stop():pt.start()},tt.addEventListener(`sessionstart`,dt),tt.addEventListener(`sessionend`,ft),this.render=function(e,t){if(t!==void 0&&t.isCamera!==!0){H(`WebGLRenderer.render: camera is not an instance of THREE.Camera.`);return}if(E===!0)return;D!==null&&D.renderStart(e,t);let n=tt.enabled===!0&&tt.isPresenting===!0,r=w!==null&&(N===null||n)&&w.begin(T,N);if(e.matrixWorldAutoUpdate===!0&&e.updateMatrixWorld(),t.parent===null&&t.matrixWorldAutoUpdate===!0&&t.updateMatrixWorld(),tt.enabled===!0&&tt.isPresenting===!0&&(w===null||w.isCompositing()===!1)&&(tt.cameraAutoUpdate===!0&&tt.updateCamera(t),t=tt.getCamera()),e.isScene===!0&&e.onBeforeRender(T,e,t,N),x=We.get(e,C.length),x.init(t),x.state.textureUnits=Ie.getTextureUnits(),C.push(x),_e.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),t.isArrayCamera?fe.setFromArrayCamera(t):de.setFromProjectionMatrix(_e,Nt,t.reversedDepth),me=this.localClippingEnabled,pe=Ge.init(this.clippingPlanes,me),b=Ue.get(e,S.length),b.init(),S.push(b),this.info.render.frame++,tt.enabled===!0&&tt.isPresenting===!0){let e=T.xr.getDepthSensingMesh();e!==null&&mt(e,t,-1/0,T.sortObjects)}mt(e,t,0,T.sortObjects),b.finish(),D!==null&&D.updateLights(x.state.lightsArray),T.sortObjects===!0&&b.sort(oe,se),De=tt.enabled===!1||tt.isPresenting===!1||tt.hasDepthSensing()===!1,De&&qe.addToRenderList(b,e),this.info.autoReset===!0&&this.info.reset(),pe===!0&&Ge.beginShadows();let i=x.state.shadowsArray;if(Ke.render(i,e,t),pe===!0&&Ge.endShadows(),(r&&w.hasRenderPass())===!1){let n=b.opaque,r=b.transmissive;if(x.setupLights(),t.isArrayCamera){let i=t.cameras;if(r.length>0)for(let t=0,a=i.length;t<a;t++)gt(n,r,e,i[t]);De&&qe.render(e);for(let t=0,n=i.length;t<n;t++){let n=i[t];ht(b,e,n,n.viewport)}}else r.length>0&&gt(n,r,e,t),De&&qe.render(e),ht(b,e,t)}N!==null&&M===0&&(Ie.updateMultisampleRenderTarget(N),Ie.updateRenderTargetMipmap(N)),r&&w.end(T),e.isScene===!0&&e.onAfterRender(T,e,t),Qe.resetDefaultState(),P=-1,F=null,C.pop(),C.length>0?(x=C[C.length-1],Ie.setTextureUnits(x.state.textureUnits),pe===!0&&Ge.setGlobalState(T.clippingPlanes,x.state.camera)):x=null,S.pop(),b=S.length>0?S[S.length-1]:null,D!==null&&D.renderEnd()};function mt(e,t,n,r){if(e.visible===!1)return;if(e.layers.test(t.layers)){if(e.isGroup)n=e.renderOrder;else if(e.isLOD)e.autoUpdate===!0&&e.update(t);else if(e.isLight)x.pushLight(e),e.castShadow&&x.pushShadow(e);else if(e.isSprite){let i=t.isArrayCamera?fe:de;if(!e.frustumCulled||e.intersectsFrustum(i)){r&&be.setFromMatrixPosition(e.matrixWorld).applyMatrix4(_e);let i=Be.update(e),a=e.material;a.visible&&b.push(e,i,a,n,be.z,null,t)}}else if(e.isMesh||e.isLine||e.isPoints){let i=t.isArrayCamera?fe:de;if(!e.frustumCulled||e.intersectsFrustum(i)){let i=Be.update(e),a=e.material;if(r&&(e.boundingSphere===void 0?(i.boundingSphere===null&&i.computeBoundingSphere(),be.copy(i.boundingSphere.center)):(e.boundingSphere===null&&e.computeBoundingSphere(),be.copy(e.boundingSphere.center)),be.applyMatrix4(e.matrixWorld).applyMatrix4(_e)),Array.isArray(a)){let r=i.groups;for(let o=0,s=r.length;o<s;o++){let s=r[o],c=a[s.materialIndex];c&&c.visible&&b.push(e,i,c,n,be.z,s,t)}}else a.visible&&b.push(e,i,a,n,be.z,null,t)}}}let i=e.children;for(let e=0,a=i.length;e<a;e++)mt(i[e],t,n,r)}function ht(e,t,n,r){let{opaque:i,transmissive:a,transparent:o}=e;x.setupLightsView(n),pe===!0&&Ge.setGlobalState(T.clippingPlanes,n),r&&z.viewport(I.copy(r)),i.length>0&&_t(i,t,n),a.length>0&&_t(a,t,n),o.length>0&&_t(o,t,n),z.buffers.depth.setTest(!0),z.buffers.depth.setMask(!0),z.buffers.color.setMask(!0),z.setPolygonOffset(!1)}function gt(e,t,n,r){if((n.isScene===!0?n.overrideMaterial:null)!==null)return;if(x.state.transmissionRenderTarget[r.id]===void 0){let e=Ae.has(`EXT_color_buffer_half_float`)||Ae.has(`EXT_color_buffer_float`);x.state.transmissionRenderTarget[r.id]=new zn(1,1,{generateMipmaps:!0,type:e?Ce:ge,minFilter:he,samples:Math.max(4,je.samples),stencilBuffer:i,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:En.workingColorSpace})}let a=x.state.transmissionRenderTarget[r.id],o=r.viewport||I;a.setSize(o.z*T.transmissionResolutionScale,o.w*T.transmissionResolutionScale);let s=T.getRenderTarget(),c=T.getActiveCubeFace(),l=T.getActiveMipmapLevel();T.setRenderTarget(a),T.getClearColor(ne),re=T.getClearAlpha(),re<1&&T.setClearColor(0xffffff,.5),T.clear(),De&&qe.render(n);let u=T.toneMapping;T.toneMapping=0;let d=r.viewport;if(r.viewport!==void 0&&(r.viewport=void 0),x.setupLightsView(r),pe===!0&&Ge.setGlobalState(T.clippingPlanes,r),_t(e,n,r),Ie.updateMultisampleRenderTarget(a),Ie.updateRenderTargetMipmap(a),Ae.has(`WEBGL_multisampled_render_to_texture`)===!1){let e=!1;for(let i=0,a=t.length;i<a;i++){let{object:a,geometry:o,material:s,group:c}=t[i];if(s.side===2&&a.layers.test(r.layers)){let t=s.side;s.side=1,s.needsUpdate=!0,vt(a,n,r,o,s,c),s.side=t,s.needsUpdate=!0,e=!0}}e===!0&&(Ie.updateMultisampleRenderTarget(a),Ie.updateRenderTargetMipmap(a))}T.setRenderTarget(s,c,l),T.setClearColor(ne,re),d!==void 0&&(r.viewport=d),T.toneMapping=u}function _t(e,t,n){let r=t.isScene===!0?t.overrideMaterial:null;for(let i=0,a=e.length;i<a;i++){let a=e[i],{object:o,geometry:s,group:c}=a,l=a.material;l.allowOverride===!0&&r!==null&&(l=r),o.layers.test(n.layers)&&vt(o,t,n,s,l,c)}}function vt(e,t,n,r,i,a){D!==null&&i.isNodeMaterial&&D.setObject(e,i),e.onBeforeRender(T,t,n,r,i,a),e.modelViewMatrix.multiplyMatrices(n.matrixWorldInverse,e.matrixWorld),e.normalMatrix.getNormalMatrix(e.modelViewMatrix),i.onBeforeRender(T,t,n,r,e,a),i.transparent===!0&&i.side===2&&i.forceSinglePass===!1?(i.side=1,i.needsUpdate=!0,T.renderBufferDirect(n,t,r,i,e,a),i.side=0,i.needsUpdate=!0,T.renderBufferDirect(n,t,r,i,e,a),i.side=2):T.renderBufferDirect(n,t,r,i,e,a),e.onAfterRender(T,t,n,r,i,a)}function yt(e){let t=0;for(let n of e)n.texture!==null&&t++;return t}function bt(e,t,n){t.isScene!==!0&&(t=Se);let r=B.get(e),i=x.state.lights,a=x.state.shadowsArray,o=i.state.version,s=Ve.getParameters(e,i.state,a,t,n,x.state.lightProbeGridArray),c=Ve.getProgramCacheKey(s),l=r.programs;r.environment=e.isMeshStandardMaterial||e.isMeshLambertMaterial||e.isMeshPhongMaterial?t.environment:null,r.fog=t.fog;let u=e.isMeshStandardMaterial||e.isMeshLambertMaterial&&!e.envMap||e.isMeshPhongMaterial&&!e.envMap;r.envMap=Le.get(e.envMap||r.environment,u),r.envMapRotation=r.environment!==null&&e.envMap===null?t.environmentRotation:e.envMapRotation,l===void 0&&(e.addEventListener(`dispose`,at),l=new Map,r.programs=l,r.programVariants=new Map);let d=l.get(c);if(d!==void 0){if(r.currentProgram===d&&r.lightsStateVersion===o)return Ct(e,s),d}else s.uniforms=Ve.getUniforms(e),D!==null&&e.isNodeMaterial&&D.build(e,n,s),e.onBeforeCompile(s,T),d=Ve.acquireProgram(s,c),l.set(c,d),r.uniforms=s.uniforms;let f=r.uniforms;return(!e.isShaderMaterial&&!e.isRawShaderMaterial||e.clipping===!0)&&(f.clippingPlanes=Ge.uniform),Ct(e,s),r.needsLights=Dt(e),r.lightsStateVersion=o,r.needsLights&&(f.ambientLightColor.value=i.state.ambient,f.lightProbe.value=i.state.probe,f.sunLights.value=i.state.sun,f.sunLightShadows.value=i.state.sunShadow,f.directionalLights.value=i.state.directional,f.directionalLightShadows.value=i.state.directionalShadow,f.spotLights.value=i.state.spot,f.spotLightShadows.value=i.state.spotShadow,f.rectAreaLights.value=i.state.rectArea,f.ltc_1.value=i.state.rectAreaLTC1,f.ltc_2.value=i.state.rectAreaLTC2,f.pointLights.value=i.state.point,f.pointLightShadows.value=i.state.pointShadow,f.hemisphereLights.value=i.state.hemi,f.sunShadowMatrix.value=i.state.sunShadowMatrix,f.sunShadowCascade.value=i.state.sunShadowCascade,f.directionalShadowMatrix.value=i.state.directionalShadowMatrix,f.spotLightMatrix.value=i.state.spotLightMatrix,f.spotLightMap.value=i.state.spotLightMap,f.pointShadowMatrix.value=i.state.pointShadowMatrix),r.numLightProbeGrids=yt(x.state.lightProbeGridArray),r.currentProgram=d,r.uniformsList=null,d}function xt(e,t,n,r,i){let a=B.get(e),o=a.currentProgram.id+`,`+r+`,`+i,s=a.programVariants.get(o);return s===void 0?(s=bt(e,t,n),a.programVariants.set(o,s)):(a.currentProgram=s,a.uniformsList=null,a.outputColorSpace=r,a.toneMapping=i),s}function St(e){if(e.uniformsList===null){let t=e.currentProgram.getUniforms();e.uniformsList=wl.seqWithValue(t.seq,e.uniforms)}return e.uniformsList}function Ct(e,t){let n=B.get(e);n.outputColorSpace=t.outputColorSpace,n.batching=t.batching,n.batchingColor=t.batchingColor,n.instancing=t.instancing,n.instancingColor=t.instancingColor,n.instancingMorph=t.instancingMorph,n.skinning=t.skinning,n.morphTargets=t.morphTargets,n.morphNormals=t.morphNormals,n.morphColors=t.morphColors,n.morphTargetsCount=t.morphTargetsCount,n.numClippingPlanes=t.numClippingPlanes,n.numIntersection=t.numClipIntersection,n.vertexAlphas=t.vertexAlphas,n.vertexTangents=t.vertexTangents,n.toneMapping=t.toneMapping}function wt(e,t,n,r,i){t.isScene!==!0&&(t=Se),Ie.resetTextureUnits();let a=t.fog,o=r.isMeshStandardMaterial||r.isMeshLambertMaterial||r.isMeshPhongMaterial?t.environment:null,s=N===null?T.outputColorSpace:N.isXRRenderTarget===!0?N.texture.colorSpace:En.workingColorSpace,c=r.isMeshStandardMaterial||r.isMeshLambertMaterial&&!r.envMap||r.isMeshPhongMaterial&&!r.envMap,l=Le.get(r.envMap||o,c),u=r.vertexColors===!0&&!!n.attributes.color&&n.attributes.color.itemSize===4,d=!!n.attributes.tangent&&(!!r.normalMap||r.anisotropy>0),f=!!n.morphAttributes.position,p=!!n.morphAttributes.normal,m=!!n.morphAttributes.color,h=0;r.toneMapped&&(N===null||N.isXRRenderTarget===!0)&&(h=T.toneMapping);let g=n.morphAttributes.position||n.morphAttributes.normal||n.morphAttributes.color,_=g===void 0?0:g.length,v=B.get(r),b=x.state.lights;if(pe===!0&&(me===!0||e!==F)){let t=e===F&&r.id===P;Ge.setState(r,e,t)}let S=!1,C=!1;r.version===v.__version?v.needsLights&&v.lightsStateVersion!==b.state.version||i.isBatchedMesh&&v.batching===!1||!i.isBatchedMesh&&v.batching===!0||i.isBatchedMesh&&v.batchingColor===!0&&i._colorsTexture===null||i.isBatchedMesh&&v.batchingColor===!1&&i._colorsTexture!==null||i.isInstancedMesh&&v.instancing===!1||!i.isInstancedMesh&&v.instancing===!0||i.isSkinnedMesh&&v.skinning===!1||!i.isSkinnedMesh&&v.skinning===!0||i.isInstancedMesh&&v.instancingColor===!0&&i.instanceColor===null||i.isInstancedMesh&&v.instancingColor===!1&&i.instanceColor!==null||i.isInstancedMesh&&v.instancingMorph===!0&&i.morphTexture===null||i.isInstancedMesh&&v.instancingMorph===!1&&i.morphTexture!==null?S=!0:v.envMap===l?r.fog===!0&&v.fog!==a||v.numClippingPlanes!==void 0&&(v.numClippingPlanes!==Ge.numPlanes||v.numIntersection!==Ge.numIntersection)?S=!0:v.vertexAlphas===u&&v.vertexTangents===d&&v.morphTargets===f&&v.morphNormals===p&&v.morphColors===m&&v.morphTargetsCount===_&&v.numLightProbeGrids===yt(x.state.lightProbeGridArray)?(v.outputColorSpace!==s||v.toneMapping!==h)&&(C=!0):S=!0:S=!0:(S=!0,v.__version=r.version);let w=v.currentProgram;(S===!0||C===!0)&&(w=C===!0?xt(r,t,i,s,h):bt(r,t,i),D&&r.isNodeMaterial&&D.onUpdateProgram(r,w,v));let E=!1,O=!1,k=!1,A=w.getUniforms(),j=v.uniforms;if(z.useProgram(w.program)&&(E=!0,O=!0,k=!0),r.id!==P&&(P=r.id,O=!0),E||F!==e){z.buffers.depth.getReversed()&&e.reversedDepth!==!0&&(e._reversedDepth=!0,e.updateProjectionMatrix()),A.setValue(R,`projectionMatrix`,e.projectionMatrix),A.setValue(R,`viewMatrix`,e.matrixWorldInverse);let t=A.map.cameraPosition;t!==void 0&&t.setValue(R,ve.setFromMatrixPosition(e.matrixWorld)),je.logarithmicDepthBuffer&&A.setValue(R,`logDepthBufFC`,2/(Math.log(e.far+1)/Math.LN2)),(r.isMeshPhongMaterial||r.isMeshToonMaterial||r.isMeshLambertMaterial||r.isMeshBasicMaterial||r.isMeshStandardMaterial||r.isShaderMaterial)&&A.setValue(R,`isOrthographic`,e.isOrthographicCamera===!0),F!==e&&(F=e,O=!0,k=!0)}if(v.needsLights&&(b.state.sunShadowMap.length>0&&A.setValue(R,`sunShadowMap`,b.state.sunShadowMap,Ie),b.state.directionalShadowMap.length>0&&A.setValue(R,`directionalShadowMap`,b.state.directionalShadowMap,Ie),b.state.spotShadowMap.length>0&&A.setValue(R,`spotShadowMap`,b.state.spotShadowMap,Ie),b.state.pointShadowMap.length>0&&A.setValue(R,`pointShadowMap`,b.state.pointShadowMap,Ie)),i.isSkinnedMesh){A.setOptional(R,i,`bindMatrix`),A.setOptional(R,i,`bindMatrixInverse`);let e=i.skeleton;e&&(e.boneTexture===null&&e.computeBoneTexture(),A.setValue(R,`boneTexture`,e.boneTexture,Ie))}i.isBatchedMesh&&(A.setOptional(R,i,`batchingTexture`),A.setValue(R,`batchingTexture`,i._matricesTexture,Ie),A.setOptional(R,i,`batchingIdTexture`),A.setValue(R,`batchingIdTexture`,i._indirectTexture,Ie),A.setOptional(R,i,`batchingColorTexture`),i._colorsTexture!==null&&A.setValue(R,`batchingColorTexture`,i._colorsTexture,Ie));let M=n.morphAttributes;if((M.position!==void 0||M.normal!==void 0||M.color!==void 0)&&Je.update(i,n,w),(O||v.receiveShadow!==i.receiveShadow)&&(v.receiveShadow=i.receiveShadow,A.setValue(R,`receiveShadow`,i.receiveShadow)),(r.isMeshStandardMaterial||r.isMeshLambertMaterial||r.isMeshPhongMaterial)&&r.envMap===null&&t.environment!==null&&(j.envMapIntensity.value=t.environmentIntensity),j.dfgLUT!==void 0&&(j.dfgLUT.value=Vu()),O){if(A.setValue(R,`toneMappingExposure`,T.toneMappingExposure),v.needsLights&&Tt(j,k),a&&r.fog===!0&&He.refreshFogUniforms(j,a),He.refreshMaterialUniforms(j,r,L,ae,x.state.transmissionRenderTarget[e.id]),v.needsLights&&v.numLightProbeGrids>0){let e=y,t=0;for(let n of x.state.lightProbeGridArray)n.texture!==null&&(e.textures[t]=n.texture,e.min[t]=n.boundingBox.min,e.max[t]=n.boundingBox.max,e.resolution[t]=n.resolution,t++);for(let n in e)e[n].length=t;j.probesSH.value=e.textures,j.probesMin.value=e.min,j.probesMax.value=e.max,j.probesResolution.value=e.resolution}wl.upload(R,St(v),j,Ie)}if(r.isShaderMaterial&&r.uniformsNeedUpdate===!0&&(wl.upload(R,St(v),j,Ie),r.uniformsNeedUpdate=!1),r.isSpriteMaterial&&A.setValue(R,`center`,i.center),A.setValue(R,`modelViewMatrix`,i.modelViewMatrix),A.setValue(R,`normalMatrix`,i.normalMatrix),A.setValue(R,`modelMatrix`,i.matrixWorld),r.uniformsGroups!==void 0){let e=r.uniformsGroups;for(let t=0,n=e.length;t<n;t++){let n=e[t];$e.update(n,w),$e.bind(n,w)}}return w}function Tt(e,t){e.ambientLightColor.needsUpdate=t,e.lightProbe.needsUpdate=t,e.sunLights.needsUpdate=t,e.sunLightShadows.needsUpdate=t,e.directionalLights.needsUpdate=t,e.directionalLightShadows.needsUpdate=t,e.pointLights.needsUpdate=t,e.pointLightShadows.needsUpdate=t,e.spotLights.needsUpdate=t,e.spotLightShadows.needsUpdate=t,e.rectAreaLights.needsUpdate=t,e.hemisphereLights.needsUpdate=t}function Dt(e){return e.isMeshLambertMaterial||e.isMeshToonMaterial||e.isMeshPhongMaterial||e.isMeshStandardMaterial||e.isShadowMaterial||e.isShaderMaterial&&e.lights===!0}this.getActiveCubeFace=function(){return j},this.getActiveMipmapLevel=function(){return M},this.getRenderTarget=function(){return N},this.setRenderTargetTextures=function(e,t,n){let r=B.get(e);r.__autoAllocateDepthBuffer=e.resolveDepthBuffer===!1,r.__autoAllocateDepthBuffer===!1&&(r.__useRenderToTexture=!1),B.get(e.texture).__webglTexture=t,B.get(e.depthTexture).__webglTexture=r.__autoAllocateDepthBuffer?void 0:n,r.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(e,t){let n=B.get(e);n.__webglFramebuffer=t,n.__useDefaultFramebuffer=t===void 0},this.setRenderTarget=function(e,t=0,n=0){N=e,j=t,M=n;let r=null,i=!1,a=!1;if(e){let o=B.get(e);if(o.__useDefaultFramebuffer!==void 0){z.bindFramebuffer(R.FRAMEBUFFER,o.__webglFramebuffer),I.copy(e.viewport),ee.copy(e.scissor),te=e.scissorTest,z.viewport(I),z.scissor(ee),z.setScissorTest(te),P=-1;return}if(o.__webglFramebuffer===void 0)Ie.setupRenderTarget(e);else if(o.__hasExternalTextures)Ie.rebindTextures(e,B.get(e.texture).__webglTexture,B.get(e.depthTexture).__webglTexture);else if(e.depthBuffer){let t=e.depthTexture;if(o.__boundDepthTexture!==t){if(t!==null&&B.has(t)&&(e.width!==t.image.width||e.height!==t.image.height))throw Error(`THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.`);Ie.setupDepthRenderbuffer(e)}}let s=e.texture;(s.isData3DTexture||s.isDataArrayTexture||s.isCompressedArrayTexture)&&(a=!0);let c=B.get(e).__webglFramebuffer;e.isWebGLCubeRenderTarget?(r=Array.isArray(c[t])?c[t][n]:c[t],i=!0):r=e.samples>0&&Ie.useMultisampledRTT(e)===!1?B.get(e).__webglMultisampledFramebuffer:Array.isArray(c)?c[n]:c,I.copy(e.viewport),ee.copy(e.scissor),te=e.scissorTest}else I.copy(ce).multiplyScalar(L).floor(),ee.copy(le).multiplyScalar(L).floor(),te=ue;if(n!==0&&(r=O),z.bindFramebuffer(R.FRAMEBUFFER,r)&&z.drawBuffers(e,r),z.viewport(I),z.scissor(ee),z.setScissorTest(te),i){let r=B.get(e.texture);R.framebufferTexture2D(R.FRAMEBUFFER,R.COLOR_ATTACHMENT0,R.TEXTURE_CUBE_MAP_POSITIVE_X+t,r.__webglTexture,n)}else if(a){let r=t;for(let t=0;t<e.textures.length;t++){let i=B.get(e.textures[t]);R.framebufferTextureLayer(R.FRAMEBUFFER,R.COLOR_ATTACHMENT0+t,i.__webglTexture,n,r)}}else if(e!==null&&n!==0){let t=B.get(e.texture);R.framebufferTexture2D(R.FRAMEBUFFER,R.COLOR_ATTACHMENT0,R.TEXTURE_2D,t.__webglTexture,n)}P=-1};function Ot(e){let t=B.get(e);return(t.__readFormat!==e.format||t.__readType!==e.type)&&(t.__readFormat=e.format,t.__readType=e.type,t.__formatReadable=je.textureFormatReadable(e.format),t.__typeReadable=je.textureTypeReadable(e.type)),t}this.readRenderTargetPixels=function(e,t,n,r,i,a,o,s=0){if(!(e&&e.isWebGLRenderTarget)){H(`WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.`);return}let c=B.get(e).__webglFramebuffer;if(e.isWebGLCubeRenderTarget&&o!==void 0&&(c=c[o],Array.isArray(c)&&(c=c[0])),c){z.bindFramebuffer(R.FRAMEBUFFER,c);try{let o=e.textures[s],c=o.format,l=o.type;e.textures.length>1&&R.readBuffer(R.COLOR_ATTACHMENT0+s);let u=Ot(o);if(u.__formatReadable===!1){H(`WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.`);return}if(u.__typeReadable===!1){H(`WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.`);return}t>=0&&t<=e.width-r&&n>=0&&n<=e.height-i&&R.readPixels(t,n,r,i,Ze.convert(c),Ze.convert(l),a)}finally{let e=N===null?null:B.get(N).__webglFramebuffer;z.bindFramebuffer(R.FRAMEBUFFER,e)}}},this.readRenderTargetPixelsAsync=async function(e,t,n,r,i,a,o,s=0){if(!(e&&e.isWebGLRenderTarget))throw Error(`THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.`);let c=B.get(e).__webglFramebuffer;if(e.isWebGLCubeRenderTarget&&o!==void 0&&(c=c[o],Array.isArray(c)&&(c=c[0])),c){if(t>=0&&t<=e.width-r&&n>=0&&n<=e.height-i){z.bindFramebuffer(R.FRAMEBUFFER,c);let o=e.textures[s],l=o.format,u=o.type;e.textures.length>1&&R.readBuffer(R.COLOR_ATTACHMENT0+s);let d=Ot(o);if(d.__formatReadable===!1)throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.`);if(d.__typeReadable===!1)throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.`);let f=R.createBuffer();R.bindBuffer(R.PIXEL_PACK_BUFFER,f),R.bufferData(R.PIXEL_PACK_BUFFER,a.byteLength,R.STREAM_READ),R.readPixels(t,n,r,i,Ze.convert(l),Ze.convert(u),0),R.bindBuffer(R.PIXEL_PACK_BUFFER,null);let p=N===null?null:B.get(N).__webglFramebuffer;z.bindFramebuffer(R.FRAMEBUFFER,p);let m=R.fenceSync(R.SYNC_GPU_COMMANDS_COMPLETE,0);return R.flush(),await Ht(R,m,4),R.bindBuffer(R.PIXEL_PACK_BUFFER,f),R.getBufferSubData(R.PIXEL_PACK_BUFFER,0,a),R.bindBuffer(R.PIXEL_PACK_BUFFER,null),R.deleteBuffer(f),R.deleteSync(m),a}throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.`)}},this.copyFramebufferToTexture=function(e,t=null,n=0){let r=2**-n,i=Math.floor(e.image.width*r),a=Math.floor(e.image.height*r),o=t===null?0:t.x,s=t===null?0:t.y;Ie.setTexture2D(e,0),R.copyTexSubImage2D(R.TEXTURE_2D,n,0,0,o,s,i,a),z.unbindTexture()},this.copyTextureToTexture=function(e,t,n=null,r=null,i=0,a=0){let o,s,c,l,u,d,f,p,m,h=e.isCompressedTexture?e.mipmaps[a]:e.image;if(n!==null)o=n.max.x-n.min.x,s=n.max.y-n.min.y,c=n.isBox3?n.max.z-n.min.z:1,l=n.min.x,u=n.min.y,d=n.isBox3?n.min.z:0;else{let t=2**-i;o=Math.floor(h.width*t),s=Math.floor(h.height*t),c=e.isDataArrayTexture?h.depth:e.isData3DTexture?Math.floor(h.depth*t):1,l=0,u=0,d=0}r===null?(f=0,p=0,m=0):(f=r.x,p=r.y,m=r.z);let g=Ze.convert(t.format),_=Ze.convert(t.type),v;t.isData3DTexture?(Ie.setTexture3D(t,0),v=R.TEXTURE_3D):t.isDataArrayTexture||t.isCompressedArrayTexture?(Ie.setTexture2DArray(t,0),v=R.TEXTURE_2D_ARRAY):(Ie.setTexture2D(t,0),v=R.TEXTURE_2D),z.activeTexture(R.TEXTURE0),z.pixelStorei(R.UNPACK_FLIP_Y_WEBGL,t.flipY),z.pixelStorei(R.UNPACK_PREMULTIPLY_ALPHA_WEBGL,t.premultiplyAlpha),z.pixelStorei(R.UNPACK_ALIGNMENT,t.unpackAlignment);let y=z.getParameter(R.UNPACK_ROW_LENGTH),b=z.getParameter(R.UNPACK_IMAGE_HEIGHT),x=z.getParameter(R.UNPACK_SKIP_PIXELS),S=z.getParameter(R.UNPACK_SKIP_ROWS),C=z.getParameter(R.UNPACK_SKIP_IMAGES);z.pixelStorei(R.UNPACK_ROW_LENGTH,h.width),z.pixelStorei(R.UNPACK_IMAGE_HEIGHT,h.height),z.pixelStorei(R.UNPACK_SKIP_PIXELS,l),z.pixelStorei(R.UNPACK_SKIP_ROWS,u),z.pixelStorei(R.UNPACK_SKIP_IMAGES,d);let w=e.isDataArrayTexture||e.isData3DTexture,T=t.isDataArrayTexture||t.isData3DTexture;if(e.isDepthTexture){let n=B.get(e),r=B.get(t),h=B.get(n.__renderTarget),g=B.get(r.__renderTarget);z.bindFramebuffer(R.READ_FRAMEBUFFER,h.__webglFramebuffer),z.bindFramebuffer(R.DRAW_FRAMEBUFFER,g.__webglFramebuffer);for(let n=0;n<c;n++)w&&(R.framebufferTextureLayer(R.READ_FRAMEBUFFER,R.COLOR_ATTACHMENT0,B.get(e).__webglTexture,i,d+n),R.framebufferTextureLayer(R.DRAW_FRAMEBUFFER,R.COLOR_ATTACHMENT0,B.get(t).__webglTexture,a,m+n)),R.blitFramebuffer(l,u,l+o,u+s,f,p,f+o,p+s,R.DEPTH_BUFFER_BIT,R.NEAREST);z.bindFramebuffer(R.READ_FRAMEBUFFER,null),z.bindFramebuffer(R.DRAW_FRAMEBUFFER,null)}else if(i!==0||e.isRenderTargetTexture||B.has(e)){let n=B.get(e),r=B.get(t);z.bindFramebuffer(R.READ_FRAMEBUFFER,k),z.bindFramebuffer(R.DRAW_FRAMEBUFFER,A);for(let e=0;e<c;e++)w?R.framebufferTextureLayer(R.READ_FRAMEBUFFER,R.COLOR_ATTACHMENT0,n.__webglTexture,i,d+e):R.framebufferTexture2D(R.READ_FRAMEBUFFER,R.COLOR_ATTACHMENT0,R.TEXTURE_2D,n.__webglTexture,i),T?R.framebufferTextureLayer(R.DRAW_FRAMEBUFFER,R.COLOR_ATTACHMENT0,r.__webglTexture,a,m+e):R.framebufferTexture2D(R.DRAW_FRAMEBUFFER,R.COLOR_ATTACHMENT0,R.TEXTURE_2D,r.__webglTexture,a),i===0?T?R.copyTexSubImage3D(v,a,f,p,m+e,l,u,o,s):R.copyTexSubImage2D(v,a,f,p,l,u,o,s):R.blitFramebuffer(l,u,l+o,u+s,f,p,f+o,p+s,R.COLOR_BUFFER_BIT,R.NEAREST);z.bindFramebuffer(R.READ_FRAMEBUFFER,null),z.bindFramebuffer(R.DRAW_FRAMEBUFFER,null)}else T?e.isDataTexture||e.isData3DTexture?R.texSubImage3D(v,a,f,p,m,o,s,c,g,_,h.data):t.isCompressedArrayTexture?R.compressedTexSubImage3D(v,a,f,p,m,o,s,c,g,h.data):R.texSubImage3D(v,a,f,p,m,o,s,c,g,_,h):e.isDataTexture?R.texSubImage2D(R.TEXTURE_2D,a,f,p,o,s,g,_,h.data):e.isCompressedTexture?R.compressedTexSubImage2D(R.TEXTURE_2D,a,f,p,h.width,h.height,g,h.data):R.texSubImage2D(R.TEXTURE_2D,a,f,p,o,s,g,_,h);z.pixelStorei(R.UNPACK_ROW_LENGTH,y),z.pixelStorei(R.UNPACK_IMAGE_HEIGHT,b),z.pixelStorei(R.UNPACK_SKIP_PIXELS,x),z.pixelStorei(R.UNPACK_SKIP_ROWS,S),z.pixelStorei(R.UNPACK_SKIP_IMAGES,C),a===0&&t.generateMipmaps===!0&&t.mipmapsAutoUpdate===!0&&R.generateMipmap(v),z.unbindTexture()},this.initRenderTarget=function(e){B.get(e).__webglFramebuffer===void 0&&Ie.setupRenderTarget(e)},this.initTexture=function(e){e.isCubeTexture?Ie.setTextureCube(e,0):e.isData3DTexture?Ie.setTexture3D(e,0):e.isDataArrayTexture||e.isCompressedArrayTexture?Ie.setTexture2DArray(e,0):Ie.setTexture2D(e,0),z.unbindTexture()},this.resetState=function(){j=0,M=0,N=null,z.reset(),Qe.reset()},typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`,{detail:this}))}get coordinateSystem(){return Nt}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=En._getDrawingBufferColorSpace(e),t.unpackColorSpace=En._getUnpackColorSpace()}};function Uu(e){if(e.session&&!e.sessionAlive)return!0;let t=e.now-e.local;return e.local>0&&t>=0&&t<864e5&&(e.localAlive===null?t>25e3:!e.localAlive)}var Wu={small:!1,light:!1},Gu=`chs-run`,Ku=`chs-light`,qu=`sessionStorage`,Ju=`localStorage`;function Yu(e,t,n){try{if(n===void 0)return window[e].getItem(t)||``;n===null?window[e].removeItem(t):window[e].setItem(t,n)}catch{}return``}async function Xu(){let e=new URLSearchParams(location.search),t=Date.now(),n=`${t}:${Math.random().toString(36).slice(2,8)}`,r=`#${Gu}`,i=Yu(qu,Gu)||(location.hash===r?Gu:``),a=Yu(Ju,Gu),o=await navigator.locks?.query().then(e=>(e.held??[]).map(e=>e.name),()=>null)??null,s=Uu({session:!!i,sessionAlive:o&&o.includes(i),local:parseInt(a)||0,localAlive:o&&o.includes(a),now:t});Wu.small=innerWidth<700||matchMedia(`(pointer: coarse)`).matches;let c=()=>Yu(Ju,Ku,`${Date.now()}`);e.has(`full`)?Yu(Ju,Ku,null):s&&Wu.small&&c(),Wu.light=!e.has(`full`)&&(e.has(`light`)||s||t-(parseInt(Yu(Ju,Ku))||0)<6048e5);let l=e=>{if(Yu(qu,Gu,e?n:null),e?Yu(qu,Gu)!==n:location.hash===r)try{history.replaceState(history.state,``,e?r:location.pathname+location.search)}catch{}},u=()=>{Yu(Ju,Gu)===n&&Yu(Ju,Gu,null)};return navigator.locks?.request(n,()=>new Promise(()=>{})).catch(()=>{}),l(!0),Yu(Ju,Gu,n),addEventListener(`pagehide`,()=>{l(!1),u()}),document.addEventListener(`visibilitychange`,()=>{document.hidden?(l(!1),u()):l(!0)}),{shown:()=>setTimeout(u,1e4),restart:()=>{c(),l(!1),u(),e.delete(`full`),e.set(`light`,`1`),location.replace(`?${e}`)}}}var Zu=(e,t,n)=>{let r=new Yi(new Uint8Array([e,t,n,255]),1,1);return r.needsUpdate=!0,r},Qu=256;function $u(e,t,n){let r=new Float32Array(Qu*Qu),i=()=>(n=n*1664525+0x3c6ef35f>>>0,n/4294967296);for(let n=0,a=e,o=1;n<t;n++,a*=2,o*=.55){let e=Float32Array.from({length:a*a},i),t=a/Qu;for(let n=0;n<Qu;n++){let i=n*t,s=Math.floor(i),c=i-s,l=c*c*(3-2*c),u=s%a*a,d=(s+1)%a*a;for(let i=0;i<Qu;i++){let s=i*t,c=Math.floor(s),f=s-c,p=f*f*(3-2*f),m=(c+1)%a,h=e[u+c]+(e[u+m]-e[u+c])*p,g=e[d+c]+(e[d+m]-e[d+c])*p;r[n*Qu+i]+=(h+(g-h)*l)*o}}}let a=1/0,o=-1/0;for(let e of r)e<a&&(a=e),e>o&&(o=e);for(let e=0;e<r.length;e++)r[e]=(r[e]-a)/(o-a);return r}function ed(){let e=[$u(4,6,11),$u(12,4,29),$u(64,2,47)],t=new Uint8Array(Qu*Qu*4).fill(255);for(let n=0;n<Qu*Qu;n++)for(let r=0;r<3;r++)t[4*n+r]=Math.round(e[r][n]*255);let n=new Yi(t,Qu,Qu);return n.wrapS=n.wrapT=se,n.magFilter=pe,n.minFilter=he,n.generateMipmaps=!0,n.anisotropy=4,n.needsUpdate=!0,n}var td={uNight:{value:0},uGlow:{value:0},uGlowMap:{value:Zu(0,0,0)},uShade:{value:Zu(255,255,255)},uTown:{value:Zu(255,0,0)},uDepth:{value:Zu(255,0,255)},uBox:{value:new Ln(0,0,1,1)},uTime:{value:0},uMpp:{value:1},uTide:{value:.5},uSunDir:{value:new K(0,1,0)},uSunColor:{value:new q(1,1,1)},uSky:{value:new q(1,1,1)},uFog:{value:new q(0,0,0)},uNoise:{value:ed()}},nd=24 .toFixed(1),rd=`
float inside(vec2 p) {
  vec2 h = (uBox.zw - uBox.xy) * 0.5, q = abs(vec2(p.x, -p.y) - (uBox.xy + uBox.zw) * 0.5) - h + 600.0;
  return 600.0 - length(max(q, 0.0)) - min(max(q.x, q.y), 0.0);
}
float edge(vec2 p) {
  // A slow wobble, so the rim does not look ruled.
  float d = inside(p) + (textureLod(uNoise, p / 4300.0, 0.0).r - 0.5) * 120.0;
  return 1.0 - smoothstep(10.0, 200.0, d);
}
float dark(vec2 p) { return 1.0 - pow(1.0 - edge(p), 2.2); }`,id=`${rd}
float dither() { return fract(52.9829189 * fract(dot(gl_FragCoord.xy, vec2(0.06711056, 0.00583715)))) - 0.5; }`,ad=`
vec3 ownLight(int k, vec3 paint, bool top, float side, float h) {
  // Ships: floodlit decks and cargo, a hull that fades to the waterline.
  if (k == 12) return paint * vec3(1.0, 0.84, 0.62) * mix(0.14, 0.72, smoothstep(9.0, 17.0, top ? 17.0 : h)) * (top ? 0.85 : 0.30 + 0.30 * side);
  if (k == 13) return vec3(1.0, 0.70, 0.36) * 0.8;
  // The Ravenel: towers lit from the deck, fading as they rise and down to the water; cables a trace; a warm roadway.
  if (k == 14) return paint * vec3(1.0, 0.90, 0.74) * (h < 60.0 ? mix(0.05, 0.40, smoothstep(5.0, 60.0, h)) : mix(0.40, 0.18, clamp((h - 60.0) / 115.0, 0.0, 1.0)));
  if (k == 15) return paint * vec3(1.0, 0.92, 0.80) * 0.13;
  if (k == 16) return paint * vec3(1.0, 0.78, 0.50) * 0.20;
  return vec3(0.0);
}`,od=`
// vK is the same at all three corners of a triangle, so it needs no "flat": with that word a phone's graphics layer rewrites every index buffer drawn.
varying vec3 vW; varying vec3 vN; varying vec2 vG; varying float vK;
uniform float uNight, uGlow, uTime, uTide, uMpp; uniform sampler2D uGlowMap, uShade, uTown, uNoise, uDepth; uniform vec4 uBox;
// By moonlight open land shows its reeds: fine pale strokes, all leaning one way, thicker in some places than in others. The day's soft drifts are mostly evened out, as they read as smudges in the dark. Nothing by day.
vec3 moonlit(vec3 col, vec3 mid, vec3 broad, vec2 at, float px, float open) {
  vec2 q = vec2(dot(at, vec2(0.86, 0.51)), dot(at, vec2(-0.51, 0.86)));
  float reed = texture2D(uNoise, q / vec2(30.0, 95.0)).g * 0.6 + texture2D(uNoise, q / vec2(17.0, 52.0) + 0.37).r * 0.4;
  float thick = smoothstep(0.30, 0.70, mid.g * 0.4 + broad.b * 0.6);
  vec3 even = mix(col, vec3(0.262, 0.345, 0.178), 0.6);
  float blade = smoothstep(0.47, 0.60, reed) * (1.0 - smoothstep(2.2, 5.0, px));
  return mix(col, even * (0.90 + 0.22 * thick) * mix(vec3(1.0), vec3(1.42, 1.52, 1.46), blade * (0.45 + 0.55 * thick)), uNight * open);
}
uniform vec3 uSunDir, uSunColor, uSky, uFog;
// On open water a shadow keeps only a fifth of its depth, so hulls and cranes leave a faint, soft shade, not a dark smudge. Close up, where it is sharp, it keeps more.
float waterShade(float s) { return abs(vK - 4.0) < 0.5 ? mix(1.0, s, 0.2 + 0.38 * (1.0 - smoothstep(0.32, 0.6, uMpp))) : s; }
float h21(vec2 p){ p = fract(p * vec2(0.1031, 0.1237)); p += dot(p, p.yx + 33.33); return fract((p.x + p.y) * p.x); }
// Cover of lines w wide every p along u. Melts to its average once finer than a pixel.
float rule(float u, float p, float w) {
  float f = fwidth(u) + 1e-4, d = abs(fract(u / p + 0.5) - 0.5) * p;
  return mix(clamp((w * 0.5 + f * 0.5 - d) / f, 0.0, 1.0), w / p, smoothstep(0.2, 0.55, f / p));
}
// Cover of the span a..b within each unit cell of u, smoothed by f.
float pane(float u, float a, float b, float f) { float x = fract(u); return smoothstep(a - f, a + f, x) * (1.0 - smoothstep(b - f, b + f, x)); }
vec2 mapUv(vec2 p) { return vec2((p.x - uBox.x) / (uBox.z - uBox.x), (-p.y - uBox.y) / (uBox.w - uBox.y)); }
${id}
${ad}`,sd=`
int K = int(vK + 0.5);
vec2 P = vW.xz, uvMap = mapUv(P);
vec3 V = vec3(viewMatrix[0][2], viewMatrix[1][2], viewMatrix[2][2]);
bool up = vN.y > 0.5, wall = abs(vN.y) < 0.4;
// Along and across the main runways.
vec2 A = vec2(dot(P, vec2(0.4384, -0.8988)), dot(P, vec2(0.8988, 0.4384)));
float px = max(fwidth(vG.x), fwidth(vG.y));
vec3 broad = texture2D(uNoise, P / 1500.0).rgb, fine = texture2D(uNoise, vG / 46.0).rgb;
vec3 col = diffuseColor.rgb, extra = vec3(0.0);
// Cranes from middle distance pale towards the quay, so that the ships behind a row of them can be told apart. Otherwise plain card.
bool crane = K > 16;
if (crane) { col = mix(col, vec3(0.61, 0.54, 0.445), (K == 18 ? 0.7 : 0.42) * smoothstep(0.45, 1.15, uMpp)); K = 8; }
vec2 wave = vec2(0.0);
float near = 1.0 - smoothstep(1.2, 3.2, px);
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
    // Mowing stripes are an airfield look; a port's green ground stays unstriped.
    col *= 1.0 + 0.0 * mow * (1.0 - smoothstep(6.0, 18.0, f));
    col *= 1.0 + (fine.b - 0.5) * 0.30 * near;
    col = moonlit(col, mid, broad, P, px, 1.0);
  } else {
    // City ground: blocks of lawn, bare earth, gravel and old paving, cut on the street grid.
    // Paving and turned earth belong to the town: they fade out where the map has no roads.
    vec2 T = texture2D(uTown, uvMap).rg;
    float town = smoothstep(0.2, 0.75, T.r + (broad.g - 0.5) * 0.3);
    float yard = smoothstep(0.38, 0.72, mid.r * 0.5 + tuft.g * 0.34 + broad.g * 0.2);
    vec2 B = (P + (broad.rg - 0.5) * 60.0) / 92.0;
    float block = h21(floor(B)) * 0.75 + h21(floor(B * 0.37) + 5.0) * 0.6 + (broad.r - 0.5) * 0.5;
    col *= 0.90 + 0.18 * broad.r;
    col = mix(col, vec3(0.50, 0.485, 0.455) * (0.9 + 0.2 * mid.g), smoothstep(0.86, 0.9, block) * 0.75 * town);
    col = mix(col, col * vec3(0.86, 0.70, 0.56), (1.0 - smoothstep(0.27, 0.31, block)) * 0.55 * town);
    col = mix(col, vec3(0.235, 0.315, 0.10) * (0.8 + 0.4 * mid.g), yard * mix(0.82, 0.35, smoothstep(0.86, 0.9, block) * town));
    // Open land: the meadow green of the mapped woods beside it, with straw drifts, so the two meet without a line.
    vec3 wild = vec3(0.347, 0.434, 0.168) * (0.88 + 0.24 * broad.g + 0.14 * (tuft.g - 0.5));
    wild = mix(wild, wild * vec3(0.72, 0.90, 0.70), smoothstep(0.52, 0.8, mid.r * 0.6 + broad.r * 0.4) * 0.6);
    wild = mix(wild, wild * vec3(1.42, 1.12, 0.98), smoothstep(0.34, 0.62, mid.g * 0.62 + broad.b * 0.38 - 0.03) * 0.5);
    col = mix(col, wild, (1.0 - town) * (1.0 - T.g) * 0.92);
    col *= 1.0 + (fine.b - 0.5) * 0.14 * near;
    col = moonlit(col, mid, broad, P, px, (1.0 - town) * (1.0 - T.g));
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
  vec3 sea = texture2D(uDepth, uvMap).rgb;
  float depthVal = sea.r;
  // Subtle NOAA tide-driven water tint: low tide warms sandy-teal shallows; high tide deepens harbor blue-teal.
  float tide = clamp(uTide, 0.0, 1.0) - 0.5;
  float deep = smoothstep(0.42 - tide * 0.14, 0.97 - tide * 0.08, depthVal);
  vec3 shallowTint = mix(vec3(1.13, 1.12, 1.03), tide < 0.0 ? vec3(1.24, 1.19, 0.95) : vec3(1.03, 1.09, 1.08), abs(tide) * 2.0);
  vec3 deepTint = mix(vec3(0.74, 0.84, 0.95), tide < 0.0 ? vec3(0.82, 0.88, 0.91) : vec3(0.65, 0.79, 0.98), abs(tide) * 2.0);
  col *= mix(shallowTint, deepTint, deep);
  col *= 0.84 + 0.26 * texture2D(uNoise, P / 2900.0 + 0.2).r;
  // Deeper tone out in open water.
  col *= mix(1.0, 0.86, smoothstep(0.55, 1.0, sea.r));
  // And a trace deeper where the ships run: clear of the shallows, uneven, and too faint to read as a stripe.
  float laneDeep = smoothstep(0.0, 1.0, sea.g) * smoothstep(0.78, 0.98, sea.b) * mix(0.6, 1.0, broad.g);
  col *= mix(vec3(1.0), vec3(0.87, 0.93, 0.955), laneDeep);
  // A soft swell of long ripples that fades out before it would shimmer.
  float swell = sin(dot(P, vec2(0.83, 0.56)) / 7.0 + texture2D(uNoise, P / 520.0).g * 9.0 + uTime * 0.25);
  col *= 1.0 + 0.035 * swell * smoothstep(0.35, 0.75, texture2D(uNoise, P / 340.0 + 0.4).b) * (1.0 - smoothstep(1.2, 3.0, px));
  col *= 1.0 + 0.026 * wave.x + 0.02 * wave.y;
  // A fine paper grain on the water, so the bay is not one flat sheet; it fades before it would shimmer far out.
  col *= 1.0 + (texture2D(uNoise, P / 38.0).r - 0.5) * 0.035 * (1.0 - smoothstep(2.0, 6.0, px)) + (texture2D(uNoise, P / 160.0 + 0.3).g - 0.5) * 0.02;
  col = mix(col, uSky * 0.55, clamp(0.10 + 0.07 * wave.y, 0.0, 0.4) * (1.0 - 0.45 * uNight));
  float g = max(dot(normalize(vec3(wave.x * 0.55, 1.0, wave.y * 0.55)), normalize(V + uSunDir)), 0.0);
  // Every ray is parallel, so the whole bay catches the sun at once: keep the sheen low and let the sparkles carry it.
  extra += uSunColor * (0.04 * pow(g, 30.0) + 0.025 * pow(g, 220.0) * (1.0 - smoothstep(1.0, 2.5, px))) * (1.0 - 0.75 * uNight);
} else if (K == 7 && up) {
  // White membrane roofs in warm paper, not bare white, so big halls do not glare beside small houses.
  col *= mix(vec3(1.0), vec3(0.86, 0.835, 0.79), smoothstep(0.55, 0.85, min(col.r, min(col.g, col.b))));
  col *= 0.965 + 0.06 * broad.g + (h21(floor(A / vec2(12.0, 48.0))) - 0.5) * 0.05 * near;
  col *= 1.0 - 0.10 * max(rule(A.y, 12.0, 0.38), rule(A.x, 48.0, 0.38)) * (1.0 - smoothstep(1.5, 4.0, px));
  col *= 1.0 - 0.035 * smoothstep(0.5, 0.85, texture2D(uNoise, P / 120.0).g);
} else {
  col *= 0.955 + 0.06 * texture2D(uNoise, vG / 90.0).g + 0.04 * fine.b * near;
  // Skylights: the hall below shines up through pale glass.
  if (K == 5 && !wall) extra += vec3(1.0, 0.72, 0.4) * smoothstep(0.2, 0.5, col.g) * uGlow * 0.42;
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
    extra += vec3(1.0, 0.74, 0.38) * p * mix(step(0.52, lit), 0.48, fade) * uGlow * 0.85;
  }
  // Walls sink into shade at the foot.
  col *= mix(0.70, 1.0, smoothstep(-1.0, 14.0, vW.y));
}
// Contact shade is cool, like the sky that fills it, so it never greys the paper.
if (vW.y < 14.0) col *= mix(vec3(1.0), mix(vec3(0.41, 0.45, 0.60), vec3(1.0), texture2D(uShade, uvMap).r), exp(-max(vW.y - 1.5, 0.0) / 5.0) * (up ? 1.0 : 0.6));
diffuseColor.rgb = col;`,cd=`
if (uGlow > 0.004) {
  // Lamps light the ground, and the lower part of whatever stands in their pool.
  vec3 lamp = textureLod(uGlowMap, mapUv(P + (wall ? vN.xz * 7.0 : vec2(0.0))), 0.0).rgb * step(0.0, inside(P));
  float y = max(vW.y - 1.5, 0.0);
  vec3 lit = (diffuseColor.rgb + vec3(0.95, 0.72, 0.46) * 0.22) * lamp * uGlow * (up ? exp(-y / 14.0) : 0.85 * exp(-y / 22.0));
  // Grass takes little of it, or the edge of every pool turns yellow-green.
  if (K == 1) lit *= 0.45;
  // Terminals are lit from high masts: warm on the ground, while the stacks and cranes keep their own colors, blues included.
  if (K == 8 || K == 2 || K == 3 || K == 10) lit = mix(lit, diffuseColor.rgb * (vW.y < 1.5 ? vec3(1.0, 0.86, 0.64) * lamp : 2.2 * mix(lamp, vec3(max(lamp.r, max(lamp.g, lamp.b))), 0.6)) * uGlow * (up ? 1.0 : 0.7) * exp(-y / 75.0), smoothstep(0.2, 0.75, textureLod(uTown, uvMap, 0.0).b));
  // A crane is lit as one thing from foot to boom, though its boom hangs over dark water.
  if (crane) lit = diffuseColor.rgb * vec3(1.0, 0.88, 0.70) * (up ? 0.95 : 0.55 + 0.2 * abs(vN.x)) * uGlow * smoothstep(0.2, 0.75, textureLod(uTown, uvMap, 0.0).b);
  // Pale paper under a floodlight keeps its tone instead of bleaching. Water shows lamps only as reflections.
  if (K != 4) totalEmissiveRadiance += lit / (1.0 + 0.5 * max(lit.r, max(lit.g, lit.b)));
  else {
    // Lights on the far bank draw out towards the viewer.
    vec2 away = -normalize(V.xz + 1e-4);
    vec3 r = vec3(0.0);
    float j = dither() + 0.5;
    for (int i = 0; i < 6; i++) {
      float d = 14.0 + (float(i) + j) * 26.0;
      r += textureLod(uGlowMap, mapUv(P + away * d + vec2(away.y, -away.x) * wave.x * 22.0), 0.0).rgb * exp(-d / 70.0) * (1.0 - d / 170.0);
    }
    totalEmissiveRadiance += r * uGlow * (0.16 + 0.22 * clamp(wave.y + 0.4, 0.0, 1.0));
  }
  if (K > 11) totalEmissiveRadiance += ownLight(K, diffuseColor.rgb, up, abs(vN.x), vG.y) * uGlow;
}
totalEmissiveRadiance += extra;`,ld=`
vec3 lightSum = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;
reflectedLight.indirectDiffuse += (dot(lightSum, vec3(0.25, 0.6, 0.15)) * vec3(0.66, 0.86, 1.5) - lightSum) * 0.38 * uNight;`,ud=`
float seam = fwidth(vW.y) * 1.5 + 0.5;
if (vW.y > ${nd} - seam) gl_FragColor.rgb = mix(gl_FragColor.rgb, uFog, dark(P) * (1.0 - 0.8 * smoothstep(0.0, 560.0, vW.y - ${nd})));
gl_FragColor.rgb += dither() / 255.0;`;function dd(e=!0){let t=new bo({vertexColors:!0});return t.customProgramCacheKey=()=>`paper${e}`,t.onBeforeCompile=t=>{Object.assign(t.uniforms,td),t.vertexShader=`#undef USE_BATCHING
`+t.vertexShader.replace(`#include <common>`,`#include <common>
attribute float kind; uniform float uMpp; varying vec3 vW; varying vec3 vN; varying vec2 vG; varying float vK;`).replace(`#include <begin_vertex>`,`#include <begin_vertex>
vec4 wp = vec4(position, 1.0); vec3 wn = normal;
#ifdef USE_INSTANCING
wp = instanceMatrix * wp; wn = mat3(instanceMatrix) * wn;
#endif
vW = (modelMatrix * wp).xyz; vN = normalize(mat3(modelMatrix) * wn); vK = kind;
// Pattern coordinates: flat on tops, along and up on walls. Local, so grain travels with moving things.
vG = abs(normal.y) > 0.5 ? position.xz : vec2(dot(position.xz, vec2(-normal.z, normal.x)), position.y);
// A crane's stays and rails are finer than a pixel from here on: all their corners go to one point, and nothing is drawn.
if (kind > 17.5 && uMpp > 1.05) transformed = vec3(0.0, -400.0, 0.0);`),t.fragmentShader=t.fragmentShader.replace(`#include <common>`,`#include <common>\n#define WINDOWS ${+!!e}\n${od}`).replace(`#include <color_fragment>`,`#include <color_fragment>\n${sd}`).replace(`#include <emissivemap_fragment>`,`#include <emissivemap_fragment>\n${cd}`).replace(`#include <lights_fragment_begin>`,Ps.lights_fragment_begin.replace(`directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ]`,`directLight.color *= ( directLight.visible && receiveShadow ) ? waterShade( getShadow( directionalShadowMap[ i ]`).replace(`vDirectionalShadowCoord[ i ] ) : 1.0;`,`vDirectionalShadowCoord[ i ] ) ) : 1.0;`)).replace(`#include <lights_fragment_end>`,`#include <lights_fragment_end>\n${ld}`).replace(`#include <opaque_fragment>`,`#include <opaque_fragment>\n${ud}`)},t}function fd(e,t=0){return e.customProgramCacheKey=()=>`night${t}`,e.onBeforeCompile=e=>{e.uniforms.uNight=td.uNight,e.uniforms.uGlow=td.uGlow,e.vertexShader=e.vertexShader.replace(`#include <common>`,`#include <common>
attribute float kind; varying float vKind; varying vec3 vFace; varying float vTall;`).replace(`#include <begin_vertex>`,`#include <begin_vertex>
vKind = kind; vFace = normal; vTall = position.y;`),e.fragmentShader=e.fragmentShader.replace(`#include <common>`,`#include <common>\nuniform float uNight, uGlow; varying float vKind; varying vec3 vFace; varying float vTall;\n${ad}`).replace(`#include <emissivemap_fragment>`,`totalEmissiveRadiance += diffuseColor.rgb * uNight * ${t.toFixed(3)} + ownLight(int(vKind + 0.5), diffuseColor.rgb, vFace.y > 0.5, abs(vFace.x), vTall) * uGlow;`)},e}var pd={cloud:0,rain:0,haze:0,east:0,south:0},md=[`N`,`NNE`,`NE`,`ENE`,`E`,`ESE`,`SE`,`SSE`,`S`,`SSW`,`SW`,`WSW`,`W`,`WNW`,`NW`,`NNW`];function hd(e,t){if(!e||t||e.kind!==`live`)return{...pd};let n=(e.text??``).toLowerCase().replace(/((rain|snow) (?=showers))?[\w/]+ in (the )?vicinity/g,``),r=e=>e.test(n),i=r(/rain|drizzle|shower/)&&!r(/snow shower/)?r(/heavy/)?1:r(/light|drizzle/)?.45:.7:0,a=e.visMi!=null&&e.visMi<1,o=e.visMi!=null&&e.visMi<3,s=r(/fog|mist/)?a||r(/fog(?!\/mist)/)&&!r(/patch|shallow|partial/)?1:.55:r(/haze|smoke|dust/)?.35:i?0:a?1:o?.5:0,c=r(/overcast|thunder|snow|sleet|ice|precip/)||/^cloudy/.test(n.trim())?1:r(/mostly cloudy/)?.7:r(/partly/)?.3:0,l=md.indexOf(e.windDir??``),u=l*Math.PI/8,d=l<0||!i?0:Math.min(1,(e.windKt??0)/26);return{cloud:Math.max(c,i?.9+.1*i:0,s*.8),rain:i,haze:s,east:-Math.sin(u)*d,south:Math.cos(u)*d}}var gd={rain:{cloud:1,rain:.7,haze:0,east:.25,south:0},cloud:{...pd,cloud:1},fog:{...pd,cloud:.8,haze:1}},_d=e=>{let t=new URLSearchParams(e).get(`wx`)??``;return Object.hasOwn(gd,t)?{...gd[t]}:null},vd=(e,t,n)=>{let r={...t};for(let i of Object.keys(r))r[i]=e[i]+(t[i]-e[i])*n;return r},yd=(e,t)=>Object.keys(t).every(n=>Math.abs(e[n]-t[n])<.001);function bd(e){let t=matchMedia(`(prefers-reduced-motion: reduce)`).matches,n={uHaze:{value:0},uRain:{value:0},uFall:{value:0},uSlant:{value:0},uPx:{value:1}},r=null,i={...pd},a=0,o=()=>i.haze>.004||!t&&i.rain>.004;function s(){let[t,r,a,o]=td.uBox.value.toArray(),s=new vo({uniforms:{...td,...n},transparent:!0,premultipliedAlpha:!0,depthWrite:!1,depthTest:!1,vertexShader:`varying vec2 vP; void main() { vec4 w = modelMatrix * vec4(position, 1.0); vP = w.xz; gl_Position = projectionMatrix * viewMatrix * w; }`,fragmentShader:`varying vec2 vP; uniform sampler2D uNoise; uniform vec4 uBox;
uniform float uNight, uGlow, uTime, uHaze, uRain, uFall, uSlant, uPx;
${id}
float h21(vec2 p) { p = fract(p * vec2(0.1031, 0.1237)); p += dot(p, p.yx + 33.33); return fract((p.x + p.y) * p.x); }
// Short falling strokes in columns: f in CSS pixels, wide the column, tall the room for one stroke.
float strokes(vec2 f, float wide, float tall, float seed) {
  float x = f.x / wide, i = floor(x), h = h21(vec2(i, seed));
  float y = f.y / (tall * (0.8 + 0.5 * h)) + uFall * (1.0 + 0.35 * h) + h * 7.0, j = floor(y), v = y - j;
  float side = abs(x - i - 0.5) * wide;
  return (1.0 - smoothstep(0.3, 1.0, side)) * smoothstep(0.0, 0.04, v) * (1.0 - smoothstep(0.08, 0.38, v)) * step(h21(vec2(i + 0.5, j + seed)), 0.16 + 0.30 * uRain);
}
void main() {
  // Nothing over the dark past the map's edge.
  float open = 1.0 - edge(vP);
  if (open <= 0.0) discard;
  float a = 0.0, r = 0.0;
  if (uHaze > 0.0) a = uHaze * 0.26 * (0.72 + 0.28 * textureLod(uNoise, vP / 5200.0 + uTime * 0.0015, 1.0).r);
  if (uRain > 0.0) {
    vec2 f = gl_FragCoord.xy / uPx;
    f.x += f.y * uSlant;
    // The first arrivals fade in; a heavier rain has more strokes, not brighter ones.
    r = max(strokes(f, 9.0, 88.0, 3.0), 0.6 * strokes(f, 6.0, 56.0, 41.0)) * 0.34 * smoothstep(0.0, 0.4, uRain);
  }
  vec3 mist = mix(vec3(0.76, 0.80, 0.83) * (1.0 - 0.6 * uGlow), vec3(0.055, 0.070, 0.115), uNight);
  vec3 drop = mix(vec3(0.46, 0.56, 0.64) * (1.0 - 0.5 * uGlow), vec3(0.16, 0.21, 0.33), uNight);
  float sum = r + a * (1.0 - r);
  if (sum <= 0.0) discard;
  vec3 col = mix(mist, drop, r / sum);
  float cover = clamp(sum * open + dither() / 255.0, 0.0, 1.0);
  // Blended on screen in sRGB: turn the color, not its cover.
  gl_FragColor = vec4(col, 1.0);
  #include <colorspace_fragment>
  gl_FragColor *= cover;
}`}),c=new Ki(new co(a-t,o-r),s);return c.rotation.x=-Math.PI/2,c.position.set((t+a)/2,24,-(r+o)/2),c.frustumCulled=!1,c.renderOrder=6,c.onBeforeRender=(e,t,r)=>{let a=r.matrixWorld.elements;n.uPx.value=e.getPixelRatio(),n.uSlant.value=(i.east*a[0]+i.south*a[2])*.7},c.visible=!1,e.scene.add(c),c}return e.addMover(e=>{let t=!!r?.visible&&n.uRain.value>0;return t&&(n.uFall.value=(n.uFall.value+Math.min(.1,Math.max(0,(e-a)/1e3))*2.4)%400),a=e,t}),a=>{i=a,Wu.light||!r&&!o()||(r??=s(),n.uHaze.value=a.haze,n.uRain.value=t?0:a.rain,r.visible=o(),e.requestRender())}}var xd=Math.PI/180;function Sd(e){let t=(e/864e5+2440587.5-2451545)/36525,n=(280.46646+t*(36000.76983+t*3032e-7))%360,r=357.52911+t*(35999.05029-1537e-7*t),i=.016708634-t*(42037e-9+1.267e-7*t),a=Math.sin(r*xd)*(1.914602-t*(.004817+14e-6*t))+Math.sin(2*r*xd)*(.019993-101e-6*t)+Math.sin(3*r*xd)*289e-6,o=(125.04-1934.136*t)*xd,s=n+a-.00569-.00478*Math.sin(o),c=23+(26+(21.448-t*(46.815+t*(59e-5-t*.001813)))/60)/60+.00256*Math.cos(o),l=Math.asin(Math.sin(c*xd)*Math.sin(s*xd))/xd,u=Math.tan(c/2*xd)**2;return{decl:l,eqTime:4/xd*(u*Math.sin(2*n*xd)-2*i*Math.sin(r*xd)+4*i*u*Math.sin(r*xd)*Math.cos(2*n*xd)-.5*u*u*Math.sin(4*n*xd)-1.25*i*i*Math.sin(2*r*xd))}}function Cd(e,t,n){let{decl:r,eqTime:i}=Sd(e),a=((e/6e4%1440+i+4*n)/4-180)*xd,o=t*xd,s=r*xd;return{alt:Math.asin(Math.sin(o)*Math.sin(s)+Math.cos(o)*Math.cos(s)*Math.cos(a))/xd,az:(Math.atan2(Math.sin(a),Math.cos(a)*Math.sin(o)-Math.tan(s)*Math.cos(o))/xd+180+360)%360}}var wd=`charleston-light`,Td=1100,Ed=3e3,Dd=3e4,Od={day:Date.parse(`2026-09-02T10:40:00-04:00`),night:Date.parse(`2026-09-02T22:30:00-04:00`)},kd=new Intl.DateTimeFormat(`en-US`,{hour:`numeric`,minute:`2-digit`,timeZone:`America/New_York`});function Ad(){let e=new URLSearchParams(location.search).get(`at`),t=/^(\d{1,2}):(\d{2})$/.exec(e??``),n=e?Date.parse(t?`2026-09-02T${t[1].padStart(2,`0`)}:${t[2]}:00-04:00`:e):NaN;return Number.isNaN(n)?null:n}var jd=e=>e===`now`||e===`day`||e===`night`,Md=()=>{try{let e=localStorage.getItem(wd);return jd(e)?e:`now`}catch{return`now`}},Nd=(e,t,n)=>e+(t-e)*n;function Pd(e,t,n){let r={...t};for(let[i,a]of Object.entries(t)){let t=e[i];r[i]=Array.isArray(a)?a.map((e,r)=>Nd(t[r],e,n)):Nd(t,a,n)}return e.dir[0]*t.dir[0]+e.dir[1]*t.dir[1]+e.dir[2]*t.dir[2]>.9995?(r.dir=t.dir,r):(r.dir=n<.5?e.dir:t.dir,r.keyI=(n<.5?e.keyI:t.keyI)*Math.abs(1-2*n),r)}function Fd(e,t){let n=matchMedia(`(prefers-reduced-motion: reduce)`).matches,r=Ad(),i=Md(),a=()=>r??(i===`now`?Date.now():Od[i]),o=()=>Cd(a(),t.lat,t.lon),s=_d(location.search),c=bd(e),l={...pd},u=()=>s??(r===null&&i===`now`?l:pd),d=u(),f=d,p=d,m=o(),h=null,g=ie(ae(m.alt,m.az),d.cloud),_=0,v=Td,y=(t,n)=>{e.setAir(t),document.body.classList.toggle(`night`,t.night>.5),n!==d&&c(n),d=n};y(g,d),c(d),e.addMover(()=>{if(!h)return!1;let e=Math.min(1,(performance.now()-_)/v),t=e*e*(3-2*e);return e<1?y(Pd(h,g,t),yd(f,p)?p:vd(f,p,t)):(h=null,y(g,p)),!0});let b=(t,r=Td)=>{m=o(),p=u(),g=ie(ae(m.alt,m.az),p.cloud),n||!t?(h=null,y(g,p)):(h=e.air(),f=d,_=performance.now(),v=r),e.requestRender()},x=()=>{},S=()=>{if(r===null&&i===`now`&&!h&&!document.hidden){let e=o(),t=Math.abs(e.alt-m.alt)+Math.abs(((e.az-m.az)%360+540)%360-180)*Math.cos(e.alt*Math.PI/180);(t>1||Math.abs(e.alt)<8&&t>.4)&&b(t>4)}x()};return setInterval(S,Dd),document.addEventListener(`visibilitychange`,S),{menu(e,t){e.innerHTML=`<option value="now">Now</option><option value="day">Day</option><option value="night">Night</option>`,x=()=>{let t=e.querySelector(`option[value=""]`);r===null&&!s?t?.remove():t||e.add(new Option(`Set`,``)),e.value=r===null&&!s?i:``;let n=r===null?i===`day`?`held at mid-morning`:i===`night`?`held at night`:`the real sun over Charleston, ${kd.format(Date.now())} Eastern, ${m.alt>-.83?`sun up`:m.alt>-8?`twilight`:`dark`}${s?`, with the weather set by the link`:l.rain?`, with the rain read at the airport`:l.haze?`, with the haze read at the airport`:l.cloud?`, with the cloud read at the airport`:``}`:`held at the time in the link`;e.title=`Light: ${n}`,e.setAttribute(`aria-label`,`Light on the map: ${n}`)},x(),e.addEventListener(`change`,()=>{if(jd(e.value)){i=e.value,r=null,s=null;try{localStorage.setItem(wd,i)}catch{}b(!0),x(),t()}})},weather(e){yd(l,e)||(l=e,!s&&r===null&&i===`now`&&b(!0,Ed),x())}}}var Id=420,Ld=[[1523,3145,3380,4723],[-3495,3979,-2139,5128],[-2355,-1016,-1453,225]],Rd=(e,t,n=0)=>Ld.some(([r,i,a,o])=>e>r-n&&e<a+n&&t>i-n&&t<o+n),zd=1.203,Bd=1.512,Vd=[zd,Bd],Hd=110.8,Ud=(e,t)=>Ld.findIndex(([n,r,i,a])=>e>n-300&&e<i+300&&t>r-300&&t<a+300),Wd=[[1400,3100,2100,4350],[-2300,3950,-2100,4440],[-2100,-900,-1400,300]],Gd=[15,5,0],Kd=(e,t,n)=>t>e[0]&&t<e[2]&&n>e[1]&&n<e[3];function qd(e){let t=Yd(e);return(e,n)=>t.some(([t,r,i,a,o,s])=>{let c=(e-t)*i+(n-r)*a,l=(-(e-t)*a+(n-r)*i)*s;return c>-14&&c<o+14&&l>-5&&l<338})}var Jd=e=>Yd(e).map(([e,t,n,r,i,a])=>{let o=-r*a*318,s=n*a*318;return[e,t,e+n*i,t+r*i,e+n*i+o,t+r*i+s,e+o,t+s]});function Yd(e){let[t,n,r,i]=e.meta.box,a=(e,t,n)=>Math.min(Math.abs(e-t),Math.abs(e-n))<3,o=[];for(let[s]of e.water){if(Math.abs(Qd(s))<4e5)continue;let e=Qd(s)>0?-1:1;for(let c=0;c<s.length;c+=2){let l=(c+2)%s.length,[u,d,f,p]=[s[c],s[c+1],s[l],s[l+1]],m=Math.hypot(f-u,p-d);m<300||a(u,t,r)&&a(f,t,r)||a(d,n,i)&&a(p,n,i)||!Rd(u,d)||!Rd(f,p)||o.push([u,d,(f-u)/m,(p-d)/m,m,e])}}return o}var Xd=(e,t)=>Wd.some(n=>Kd(n,e,t));function Zd(e){let[t,n,r,i]=e.meta.box,a=[];for(let[o]of e.water)if(!(Math.abs(Qd(o))<4e5))for(let e=0;e<o.length;e+=2){let s=(e+2)%o.length,c=o[s]-o[e],l=o[s+1]-o[e+1],u=Math.hypot(c,l),d=(e,a)=>Math.min(Math.abs(e-t),Math.abs(e-r),Math.abs(a-n),Math.abs(a-i))<3;if(u<Id||d(o[e],o[e+1])&&d(o[s],o[s+1]))continue;let f=Wd.findIndex(t=>Kd(t,o[e],o[e+1])&&Kd(t,o[s],o[s+1]));f>=0&&a.push({x:o[e],y:o[e+1],ux:c/u,uy:l/u,len:u,z:f})}return a}var Qd=e=>{let t=0;for(let n=0,r=e.length-2;n<e.length;r=n,n+=2)t+=e[r]*e[n+1]-e[n]*e[r+1];return t/2};function $d(e){let t=Zd(e);return Gd.flatMap((e,n)=>{let r=t.filter(e=>e.z===n).sort((e,t)=>t.len-e.len)[0];if(!r||!e)return[];let i=r.len*.06,a=r.len*.94;return Array.from({length:e},(t,n)=>{let o=e>1?i+(a-i)*n/(e-1):r.len/2;return{x:r.x+r.ux*o-r.uy*26,y:r.y+r.uy*o+r.ux*26,ux:r.ux,uy:r.uy}})})}var ef=e=>e.filter((t,n)=>e.findIndex(e=>Math.abs(e.x-t.x)<1&&Math.abs(e.y-t.y)<1)===n);function tf(e){let t=[],n=b(e.water),r=b(e.buildings.map(e=>e.p)),i=Zd(e),a=(e,t)=>n(e,t)||[0,1,2,3,4,5,6,7].some(r=>n(e+55*Math.cos(r*Math.PI/4),t+55*Math.sin(r*Math.PI/4)));return Ld.forEach(([n,o,s,c],l)=>{let u=e.terminals?.[l]?.p,d=i.filter(e=>e.z===l).sort((e,t)=>t.len-e.len)[0];if(l===1||!u)return;let f=Vd[l]??(d?Math.atan2(d.uy,d.ux):0),p=Math.cos(f),m=Math.sin(f),h=b([[u]]),g=2*Hd;for(let e=-11944.6,i=0;e<12e3;e+=g,i++)for(let l=-11980+i%2*2*40;l<12e3;l+=160){let i=e*p-l*m,u=e*m+l*p;i>n&&i<s&&u>o&&u<c&&h(i,u)&&!a(i,u)&&!r(i,u)&&t.push({x:i,y:u})}}),t}var nf=(e,t)=>ef(Zd(e)).filter(e=>e.z!==1).flatMap(e=>g([e.x,e.y,e.x+e.ux*e.len,e.y+e.uy*e.len],t).map(t=>({x:t.x-e.uy*8,y:t.y+e.ux*8})));function rf(e){let t=Zd(e).filter(e=>e.z===1).sort((e,t)=>t.len-e.len)[0],n=e.terminals?.[1]?.p;if(!t||!n)return[];let r=b([[n]]);return[[.06,40],[.5,40],[.94,40],[.1,430],[.5,430],[.9,430]].map(([e,n])=>({x:t.x+t.ux*t.len*e-t.uy*n,y:t.y+t.uy*t.len*e+t.ux*n})).filter(e=>r(e.x,e.y))}function af(e,t,n){let r=new vi,i=new yi(t,4),a=new yi(n,4);return r.setAttribute(`position`,new ri(e,3)),r.setAttribute(`normal`,new Si(i,4,0,!0)),r.setAttribute(`kind`,new Si(i,1,3,!1)),r.setAttribute(`color`,new Si(a,3,0,!0)),r}var of=e=>{try{(e?.buffer)?.transfer?.(0)}catch{}};function sf(e){e.computeBoundingSphere();let t=function(){let e=this.array;this.array=null,of(e)};for(let n of[e.index,e.getAttribute(`position`),e.getAttribute(`normal`).data,e.getAttribute(`color`).data])n?.onUpload(t);return e}var cf=(e,t)=>t<65536?new ii(e,1):new ri(e instanceof Uint32Array?e:new Uint32Array(e),1),lf=class{pos=[];nor=[];col=[];knd=[];idx=[];c=new q(1,1,1);k=0;lods=[0,0];only(e,t){this.lods.push(this.idx.length/3,e),t(),this.lods.push(this.idx.length/3,0)}color(e,t=0){return this.c.setHex(e),this.k=t,this}at(e,t){return this.pos.push(e[0],e[1],e[2]),this.nor.push(t[0],t[1],t[2]),this.col.push(this.c.r,this.c.g,this.c.b),this.knd.push(this.k)-1}tri(e,t,n,r){let i=this.at(e,r);this.at(t,r),this.at(n,r),this.idx.push(i,i+1,i+2)}smooth(e,t){let n=this.at(e[0],t[0]);this.at(e[1],t[1]),this.at(e[2],t[2]),this.idx.push(n,n+1,n+2)}quad(e,t,n,r,i){let a=this.at(e,i);this.at(t,i),this.at(n,i),this.at(r,i),this.idx.push(a,a+1,a+2,a,a+2,a+3)}flat(e,t){let[n,...r]=e.map(df);if(n.length<3)return this;ao.isClockWise(n)&&n.reverse(),r.forEach(e=>{ao.isClockWise(e)||e.reverse()});let i=this.knd.length;for(let e of[n,...r].flat())this.at([e.x,t,-e.y],uf);for(let[e,t,a]of ao.triangulateShape(n,r))this.idx.push(i+e,i+t,i+a);return this}walls(e,t,n){return e.forEach((e,r)=>{let i=df(e);ao.isClockWise(i)===(r===0)&&i.reverse(),i.forEach((e,r)=>{let a=i[(r+1)%i.length],o=a.x-e.x,s=a.y-e.y,c=Math.hypot(o,s);c<.001||this.quad([e.x,t,-e.y],[a.x,t,-a.y],[a.x,n,-a.y],[e.x,n,-e.y],[s/c,0,o/c])})}),this}ribbon(e,t,n,r=!1){let i=ff(e,t/2);for(let e=1;e<i.length;e++){let[t,r]=i[e-1],[a,o]=i[e];this.quad([r[0],n,-r[1]],[o[0],n,-o[1]],[a[0],n,-a[1]],[t[0],n,-t[1]],uf)}if(r)for(let[r,i]of[[0,2],[e.length-2,e.length-4]]){let a=e[r]-e[i],o=e[r+1]-e[i+1];if(Math.hypot(a,o)<t*.1){this.disc(e[r],e[r+1],t/2,n);continue}let s=Math.atan2(o,a)-Math.PI/2;this.only(1,()=>this.disc(e[r],e[r+1],t/2,n,5,s,Math.PI)),this.only(2,()=>this.disc(e[r],e[r+1],t/2,n,2,s,Math.PI))}return this}taper(e,t,n,r,i,a){let o=ff(e,.5),s=[0];for(let t=4;t<e.length;t+=2)s.push(s[s.length-1]+Math.hypot(e[t]-e[t-2],e[t+1]-e[t-1]));let c=s[s.length-1]||1,l=(i,a)=>{let l=t+(n-t)*(Math.max(0,s[i-1]??0)/c),u=e[2*i],d=e[2*i+1];return[u+(o[i][a][0]-u)*l,r,-(d+(o[i][a][1]-d)*l)]},u=e=>bf(i,a,(s[e-1]??0)/c);for(let e=1;e<o.length;e++)this.blend([l(e-1,1),l(e,1),l(e,0),l(e-1,0)],[u(e-1),u(e),u(e),u(e-1)]);return this}disc(e,t,n,r,i=10,a=0,o=Math.PI*2){let s=this.at([e,r,-t],uf);for(let c=0;c<=i;c++){let l=a+c/i*o;this.at([e+n*Math.cos(l),r,-(t+n*Math.sin(l))],uf),c&&this.idx.push(s,s+c,s+c+1)}}beam(e,t,n,r){this.ribbon(e,t,r);let i=ff(e,t/2);for(let e=1;e<i.length;e++){let[t,a]=i[e-1],[o,s]=i[e],c=s[0]-a[0],l=s[1]-a[1],u=Math.hypot(c,l)||1;this.quad([a[0],n,-a[1]],[s[0],n,-s[1]],[s[0],r,-s[1]],[a[0],r,-a[1]],[l/u,0,c/u]),this.quad([o[0],n,-o[1]],[t[0],n,-t[1]],[t[0],r,-t[1]],[o[0],r,-o[1]],[-l/u,0,-c/u])}return this}box(e,t,n,r,i,a){let o=[e-n/2,t-r/2,e+n/2,t-r/2,e+n/2,t+r/2,e-n/2,t+r/2];return this.walls([o],i,a).flat([o],a)}obox(e,t,n,r,i,a,o){let s=Math.cos(i),c=Math.sin(i),l=[];for(let[i,a]of[[-n/2,-r/2],[n/2,-r/2],[n/2,r/2],[-n/2,r/2]])l.push(e+i*s-a*c,t+i*c+a*s);return this.walls([l],a,o).flat([l],o)}prism(e,t,n,r,i,a=8,o=n){for(let s=0;s<a;s++){let c=s/a*Math.PI*2,l=(s+1)/a*Math.PI*2,u=(c+l)/2,d=(n,r,i)=>[e+r*Math.cos(n),i,-(t+r*Math.sin(n))];this.quad(d(c,n,r),d(l,n,r),d(l,o,i),d(c,o,i),[Math.cos(u),0,-Math.sin(u)])}return this.disc(e,t,o,i,a),this}blend(e,t,n=uf){let r=this.c.clone(),i=this.knd.length;e.forEach((e,r)=>{this.c.setHex(t[r]),this.at(e,n)}),this.idx.push(i,i+1,i+2,i,i+2,i+3),this.c.copy(r)}get triangles(){return this.idx.length/3}build(){let{pos:e,nor:t,col:n,knd:r,idx:i}=this,a=r.length,o=new Int16Array(a*4),s=new Uint8Array(a*4);for(let e=0;e<a;e++){for(let r=0;r<3;r++)o[4*e+r]=Math.round(t[3*e+r]*32767),s[4*e+r]=Math.round(n[3*e+r]*255);o[4*e+3]=r[e]}let c=af(new Float32Array(e),o,s),{lods:l}=this,u=l.length>2?i.filter((e,t)=>{let n=0;for(let e=0;e<l.length&&l[e]<=t/3;e+=2)n=l[e+1];return n!==2}):i;return c.setIndex(cf(u,a)),c}},uf=[0,1,0];function df(e){let t=[];for(let n=0;n<e.length;n+=2)t.push(new G(e[n],e[n+1]));return t}function ff(e,t){let n=df(e),r=[];for(let e=0;e<n.length;e++){let i=n[Math.max(0,e-1)],a=n[Math.min(n.length-1,e+1)],o=n[e],s=o.clone().sub(i).normalize(),c=a.clone().sub(o).normalize(),l=s.clone().add(c).normalize();l.lengthSq()<.5&&l.copy(c.lengthSq()>.5?c:s);let u=c.lengthSq()>.5?c:s,d=t*Math.min(2,1/Math.max(.2,l.dot(u)));r.push([[o.x-l.y*d,o.y+l.x*d],[o.x+l.y*d,o.y-l.x*d]])}return r}function pf(e,t,n=t/2){let r=[],i=n;for(let n=2;n<e.length;n+=2){let a=e[n]-e[n-2],o=e[n+1]-e[n-1],s=Math.hypot(a,o);for(;i<=s&&s>0;)r.push({x:e[n-2]+a*i/s,y:e[n-1]+o*i/s}),i+=t;i-=s}return r}function mf(e,t,n=!1){let r=e.length/2,i=[];for(let a=0;a<r;a++){let o=n?(a+r-1)%r:Math.max(0,a-1),s=n?(a+1)%r:Math.min(r-1,a+1),c=e[2*a]-e[2*o],l=e[2*a+1]-e[2*o+1],u=e[2*s]-e[2*a],d=e[2*s+1]-e[2*a+1],f=Math.hypot(c,l),p=Math.hypot(u,d);f>0?(c/=f,l/=f):(c=u/(p||1),l=d/(p||1)),p>0?(u/=p,d/=p):(u=c,d=l);let m=-(l+d),h=c+u,g=Math.hypot(m,h);g<.2?(m=-d,h=u):(m/=g,h/=g);let _=t/Math.max(.45,-m*d+h*u);i.push(e[2*a]+m*_,e[2*a+1]+h*_)}return i}function hf(e){let t=0;for(let n=0;n<e.length;n+=2){let r=(n+2)%e.length;t+=e[n]*e[r+1]-e[r]*e[n+1]}return t}function gf(e,t,n,r,i,a,o,s=!1){_f(e,t,n,r,i,()=>a,()=>o,s)}function _f(e,t,n,r,i,a,o,s=!1){let c=mf(t,n,s),l=mf(t,r,s),u=t.length/2;for(let t=0;t<(s?u:u-1);t++){let s=(t+1)%u,d=[c[2*t],i,-c[2*t+1]],f=[c[2*s],i,-c[2*s+1]],p=[l[2*s],i,-l[2*s+1]],m=[l[2*t],i,-l[2*t+1]];r>n?e.blend([d,f,p,m],[a(t),a(s),o(s),o(t)]):e.blend([m,p,f,d],[o(t),o(s),a(s),a(t)])}}function vf(e,t){let n=t.map(([e])=>{let t=1/0,n=1/0,r=-1/0,i=-1/0;for(let a=0;a<e.length;a+=2)t=Math.min(t,e[a]),r=Math.max(r,e[a]),n=Math.min(n,e[a+1]),i=Math.max(i,e[a+1]);return[t,n,r,i]}),r=(e,t,n)=>{let r=!1;for(let i=0,a=n.length-2;i<n.length;a=i,i+=2)n[i+1]>t!=n[a+1]>t&&e<(n[a]-n[i])*(t-n[i+1])/(n[a+1]-n[i+1])+n[i]&&(r=!r);return r},i=(e,i)=>t.some((t,a)=>e>=n[a][0]&&i>=n[a][1]&&e<=n[a][2]&&i<=n[a][3]&&t.reduce((t,n)=>t!==r(e,i,n),!1)),a=[],o=[],s=(e,t)=>{i(e,t)?o.push(e,t):(o.length>3&&a.push(o),o=[])};s(e[0],e[1]);for(let t=2;t<e.length;t+=2){let n=e[t]-e[t-2],r=e[t+1]-e[t-1],i=Math.ceil(Math.hypot(n,r)/10);for(let a=1;a<i;a++)s(e[t-2]+n*a/i,e[t-1]+r*a/i);s(e[t],e[t+1])}return o.length>3&&a.push(o),a}function yf(e){let t={minor:0,mid:1,major:2},n=e.meta.box,r=new Map,i=new Map;for(let t of[`minor`,`mid`,`major`])for(let n of e.roads[t])for(let e=2;e<n.p.length;e+=2){let[i,a,o,s]=n.p.slice(e-2,e+2);for(let c=Math.floor((Math.min(i,o)-2)/40);c<=Math.floor((Math.max(i,o)+2)/40);c++)for(let i=Math.floor((Math.min(a,s)-2)/40);i<=Math.floor((Math.max(a,s)+2)/40);i++){let a=`${c},${i}`,o=r.get(a);o?o.push({r:n,k:t,i:e}):r.set(a,[{r:n,k:t,i:e}])}}let a=(e,t,n)=>{let i=new Map;for(let{r:a,k:o,i:s}of r.get(`${Math.floor(e/40)},${Math.floor(t/40)}`)??[]){if(a===n)continue;let r=a.p[s-2],c=a.p[s-1],l=a.p[s]-r,u=a.p[s+1]-c,d=Math.max(0,Math.min(1,((e-r)*l+(t-c)*u)/(l*l+u*u||1))),f=Math.hypot(e-r-l*d,t-c-u*d);f<1.5&&f<(i.get(a)?.d??9)&&i.set(a,{k:o,i:s,d:f})}return i},o=e=>{let t=0;for(let n=2;n<e.length;n+=2)t+=Math.hypot(e[n]-e[n-2],e[n+1]-e[n-1]);return t},s=(e,t)=>Math.abs(Math.atan2(Math.sin(e-t),Math.cos(e-t))),c=(e,t,n)=>[...a(e,t,n)].flatMap(([n,{k:r,i}])=>[n.p.slice(i),n.p.slice(0,i).reduce((e,t,n,r)=>n%2?e:[r[n],r[n+1],...e],[])].flatMap(i=>{for(;i.length&&Math.hypot(i[0]-e,i[1]-t)<2;)i=i.slice(2);return i.length?[{r:n,k:r,p:[e,t,...i],a:Math.atan2(i[1]-t,i[0]-e)}]:[]})),l=(e,t)=>{let n=[e[0],e[1]];for(let r=2;r<e.length&&t>.01;r+=2){let i=e[r]-e[r-2],a=e[r+1]-e[r-1],o=Math.hypot(i,a)||1,s=Math.min(1,t/o);n.push(e[r-2]+i*s,e[r-1]+a*s),t-=o}return n},u=e=>e.reduce((e,t,n,r)=>n%2?e:[r[n],r[n+1],...e],[]),d=e.landmarks?.ravenel??[],f=d.length>4?[d.slice(0,2),d.slice(-2)]:[];for(let r of[`mid`,`major`])for(let a of e.roads[r]){let e=a.p.length,d={p:a.p,square:[!1,!1],on:[],how:[``,``]};if(!(e<4||Math.hypot(a.p[0]-a.p[e-2],a.p[1]-a.p[e-1])<1.5)){for(let i of[0,1]){let[p,m,h,g]=i?[a.p[e-2],a.p[e-1],a.p[e-4],a.p[e-3]]:a.p,_=Math.atan2(m-g,p-h);if(Math.min(p-n[0],n[2]-p,m-n[1],n[3]-m)<2)continue;let v=c(p,m,a),y=a.w*1.15;if(v.some(e=>t[e.k]>=t[r]&&s(e.a,_)<2.2))continue;let b=v.reduce((e,t)=>s(t.a,_)<.8&&(!e||s(t.a,_)<s(e.a,_))?t:e,null);if(b){let e=12+4*Math.max(0,y-b.r.w*1.15),t=b.p,n=b;for(let r=0;r<4&&o(t)<e;r++){let e=t.length,r=Math.atan2(t[e-1]-t[e-3],t[e-2]-t[e-4]),i=c(t[e-2],t[e-1],n.r).filter(e=>e.k===b.k&&s(e.a,r)<.6).sort((e,t)=>s(e.a,r)-s(t.a,r))[0];if(!i)break;t=[...t,...i.p.slice(2)],n=i}d.on.push({p:[p-Math.cos(_)*3,m-Math.sin(_)*3,...l(t,e)],w:b.r.w,k:b.k}),d.square[i]=!0,d.how[i]=`taper`;continue}let x=0;for(let e of v)for(let t of v)if(s(e.a,t.a)>2.4){let n=Math.abs(Math.sin(e.a-_)),r=Math.abs(Math.cos(e.a-_));x=Math.max(x,(Math.min(e.r.w,t.r.w)*.575-y/2*r)/Math.max(.5,n))}if(v.some(e=>v.some(t=>s(e.a,t.a)>2.4))){let e=o(d.p),t=Math.min(x,e*.4);t>.2&&(d.p=i?l(d.p,e-t):u(l(u(d.p),e-t))),d.square[i]=!0,d.how[i]=`cross`}else if(v.some(e=>s(e.a,_)<2.2))d.how[i]=`corner`;else{if(a.b&&a.w>7&&f.some(([e,t])=>Math.hypot(p-e,m-t)<70)){let e=[p+Math.cos(_)*26,m+Math.sin(_)*26];d.p=i?[...d.p,...e]:[...e,...d.p],d.how[i]=`bridge`}else d.how[i]=`free`;d.square[i]=!0}}d.how.some(Boolean)&&i.set(a,d)}}return i}function bf(e,t,n){return[16,8,0].reduce((r,i)=>r|Math.round((e>>i&255)*(1-n)+(t>>i&255)*n)<<i,0)}var xf=e=>new Yi(new Float32Array(e*16),e*4,1,Ae,Se),Sf=new ca,Cf=new Hn,wf=e=>Sf.setFromProjectionMatrix(Cf.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse)),Tf=class extends Ki{isBatchedMesh=!0;_colorsTexture=null;_multiDrawStarts;_multiDrawCounts;_multiDrawCount=0;_indirectTexture;_matricesTexture;ids;wide=4;constructor(e,t,n,r){super(e,t),this.frustumCulled=!1,this._multiDrawStarts=new Int32Array(n),this._multiDrawCounts=new Int32Array(n),this._indirectTexture=new Yi(this.ids=new Uint32Array(n),n,1,Ne,xe),this._indirectTexture.needsUpdate=!0,r||(r=xf(1),r.image.data.set([1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1]),r.needsUpdate=!0),this._matricesTexture=r,this.wide=e.index?.array.BYTES_PER_ELEMENT??4}reset(){this._multiDrawCount=0}draw(e,t,n=0){let r=this.wide=this.geometry.index?.array?.BYTES_PER_ELEMENT??this.wide,i=this._multiDrawStarts,a=this._multiDrawCounts,o=this._multiDrawCount;o&&this.ids[o-1]===n&&i[o-1]+a[o-1]*r===e*r?a[o-1]+=t:(o=this._multiDrawCount++,i[o]=e*r,a[o]=t,this.ids[o]!==n&&(this.ids[o]=n,this._indirectTexture.needsUpdate=!0))}},Y=0xff00ff,Ef=65535,Df=0xffff00,Of=0,kf=1,Af=2;function jf(e,t,n){let r=new Uint8Array(n.length/3);for(let i=0;i<r.length;i++){let a=3*n[3*i],o=3*n[3*i+1],s=3*n[3*i+2],c=e[o]-e[a],l=e[o+1]-e[a+1],u=e[o+2]-e[a+2],d=e[s]-e[a],f=e[s+1]-e[a+1],p=e[s+2]-e[a+2],m=l*p-u*f,h=u*d-c*p,g=c*f-l*d,_=Math.sqrt(m*m+h*h+g*g)||1,v=(m*t[a]+h*t[a+1]+g*t[a+2])/_;r[i]=v<.99?kf:h/_>.999?Of:Math.abs(h/_)<.004?Af:kf}return r}function X(e,t,n){let r=new lf;e(r);let{pos:i,nor:a,col:o,knd:s}=r,c=s.length,l=new Uint8Array(c*3),u=new Uint8Array(c);for(let e=0;e<c;e++){let t=o[3*e],n=o[3*e+1],r=o[3*e+2];u[e]=t===1&&n===0&&r===1?1:t===0&&n===1&&r===1?2:t===1&&n===1&&r===0?3:0;for(let t=0;t<3;t++)l[3*e+t]=Math.round(o[3*e+t]*255)}return{n:c,pos:Float32Array.from(i),nor:Float32Array.from(a),col:l,slot:u,kind:Uint8Array.from(s),idx:Uint16Array.from(r.idx),face:jf(i,a,r.idx),...t!==void 0&&{far:t&&X(t)},...n!==void 0&&{wide:n&&X(n)}}}var Mf=new Map,Nf=new q,Pf=e=>{let t=Mf.get(e);return t||(Nf.setHex(e),Mf.set(e,t=[Nf.r,Nf.g,Nf.b].map(e=>Math.round(e*255)))),t},Ff=16,If=9,Lf=(e,t)=>Math.floor((Math.atan2(t,e)/Math.PI+1)*(Ff/2))%Ff,Rf=null,zf=()=>Rf??=Uint8Array.from({length:65536},(e,t)=>Lf((t>>8)-(t>>15)*256,(t&255)-(t>>7&1)*256)),Bf=class{n=0;t=0;cap=0;capT=0;pos=new Float32Array;nk=new Int16Array;col=new Uint8Array;idx=new Uint32Array;cls=new Uint8Array;lod=new Uint8Array;turn=zf();get triangles(){return this.t}drop(){for(let e of[this.pos,this.nk,this.col,this.idx,this.cls,this.lod])of(e)}room(e,t){let n=(e,t)=>(t.set(e),of(e),t);if(this.n+e>this.cap){let t=this.cap=Math.max(2048,Math.ceil((this.n+e)*1.7));this.pos=n(this.pos,new Float32Array(t*3)),this.nk=n(this.nk,new Int16Array(t*4)),this.col=n(this.col,new Uint8Array(t*4))}if(this.t+t>this.capT){let e=this.capT=Math.max(1024,Math.ceil((this.t+t)*1.7));this.idx=n(this.idx,new Uint32Array(e*3)),this.cls=n(this.cls,new Uint8Array(e)),this.lod=n(this.lod,new Uint8Array(e))}}add(e,t,n,r=0,i=0,a=1,o=a,s=a,c=0,l=0,u=0){let d=e.face.length,f=this.n;this.room(e.n,d);let p=Math.cos(i),m=Math.sin(i),h=[null,Pf(c),Pf(l),Pf(u)],{pos:g,nk:_,col:v,idx:y,cls:b,turn:x}=this;for(let i=0,c=f;i<e.n;i++,c++){let l=e.pos[3*i]*a,u=-e.pos[3*i+2]*o;g[3*c]=t+l*p-u*m,g[3*c+1]=r+e.pos[3*i+1]*s,g[3*c+2]=-(n+l*m+u*p);let d=e.nor[3*i]/a,f=e.nor[3*i+1]/s,y=-e.nor[3*i+2]/o,b=127/(Math.sqrt(d*d+f*f+y*y)||1);_[4*c]=Math.trunc((d*p-y*m)*b)*258,_[4*c+1]=Math.trunc(f*b)*258,_[4*c+2]=Math.trunc(-(d*m+y*p)*b)*258,_[4*c+3]=e.kind[i];let x=h[e.slot[i]];x?(v[4*c]=x[0],v[4*c+1]=x[1],v[4*c+2]=x[2]):(v[4*c]=e.col[3*i],v[4*c+1]=e.col[3*i+1],v[4*c+2]=e.col[3*i+2])}for(let t=0,n=this.t;t<d;t++,n++){let r=f+e.idx[3*t];y[3*n]=r,y[3*n+1]=f+e.idx[3*t+1],y[3*n+2]=f+e.idx[3*t+2],b[n]=e.face[t]<Af?e.face[t]:2+x[_[4*r]&65280|_[4*r+2]>>8&255]}this.n+=e.n,this.t+=d}corner(e,t){this.room(1,0);let n=this.n++;for(let r=0;r<3;r++)this.pos[3*n+r]=e.pos[3*t+r],this.nk[4*n+r]=Math.round(e.nor[3*t+r]*32767),this.col[4*n+r]=Math.round(e.col[3*t+r]*255);return this.nk[4*n+3]=e.knd[t],n}triangle(e,t,n,r,i){this.room(0,1);let a=this.t++;this.lod[a]=i,this.idx[3*a]=e,this.idx[3*a+1]=t,this.idx[3*a+2]=n,this.cls[a]=r<Af?r:2+this.turn[this.nk[4*e]&65280|this.nk[4*e+2]>>8&255]}walled(){let{t:e,cls:t,idx:n}=this,r=new Uint32Array(35);for(let n=0;n<e;n++){let e=t[n];r[e+1]++,e>1&&r[e+1+Ff]++}for(let e=1;e<r.length;e++)r[e]+=r[e-1];let i=r.slice(),a=new Uint32Array(r[34]*3),o=(e,t)=>{let r=3*i[e]++;a[r]=n[3*t],a[r+1]=n[3*t+1],a[r+2]=n[3*t+2]};for(let n=0;n<e;n++){let e=t[n];o(e,n),e>1&&o(e+Ff,n)}return{all:a,at:r}}layered(){let{t:e,idx:t,pos:n,lod:r}=this,i=new Uint32Array(e*3),a=new Map,o=new Uint32Array(3);for(let i=0;i<e;i++){let e=[1,0,2][r[i]]*1e7+Math.round(Math.max(n[3*t[3*i]+1],n[3*t[3*i+1]+1],n[3*t[3*i+2]+1])*1e3),s=a.get(e);s?s.push(i):a.set(e,[i]),o[r[i]]++}let s=0;for(let e of[...a.keys()].sort((e,t)=>t-e))for(let n of a.get(e))i.set(t.subarray(3*n,3*n+3),s),s+=3;return{all:i,at:o}}},Vf=e=>{for(;;){let t=e.next();if(t.done)return t.value}};function*Hf(e,t,n,r){let i=[];for(let n of e)i.push(t(n)),yield;let a=0,o=0;for(let t=0;t<e.length;t++)a+=e[t].n,o+=i[t].all.length;let s=new Float32Array(a*3),c=new Int16Array(a*4),l=new Uint8Array(a*4),u=new Uint32Array(o),d=[],f=[];a=o=0;for(let t=0;t<e.length;t++){let n=e[t],{all:r}=i[t];s.set(n.pos.subarray(0,n.n*3),a*3),c.set(n.nk.subarray(0,n.n*4),a*4),l.set(n.col.subarray(0,n.n*4),a*4);for(let e of r)u[o++]=e+a;f.push(new zr().setFromArray(n.pos.subarray(0,n.n*3))),d.push(o-r.length),a+=n.n,n.drop(),of(r),e[t]=i[t].all=null,yield}let p=af(s,c,l);p.setIndex(cf(u,a)),p.index.array!==u&&of(u),Wu.small&&!Wu.light&&sf(p);let m=new Tf(p,n,2*e.length),h=i.map(e=>e.at);m.receiveShadow=!0;let g=(e,t)=>{let n=wf(e);m.reset(),h.forEach((i,a)=>{n.intersectsBox(f[a])&&r(e,i,(e,t)=>{t>e&&m.draw(d[a]+3*e,3*(t-e))},t)})};return m.onBeforeRender=(e,t,n)=>g(n,!1),m.onBeforeShadow=(e,t,n,r)=>g(r,!0),m}var Uf=-1150,Wf=-7550,Gf=11400,Kf=8700,qf=(e,t)=>Math.max(0,Math.min(t-1,Math.floor(e))),Jf=class{parts=[];nx;ny;constructor(e=1,t=1){this.nx=e,this.ny=t}cell(e,t){return qf((e-Uf)/Gf*this.nx,this.nx)+this.nx*qf((t-Wf)/Kf*this.ny,this.ny)}at(e,t){return this.parts[this.cell(e,t)]??=new Bf}get triangles(){return this.parts.reduce((e,t)=>e+t.triangles,0)}take(){let e=this.parts.filter(Boolean);return this.parts=[],e}add=(e,t,n,...r)=>this.at(t,n).add(e,t,n,...r);pour(e){let t=jf(e.pos,e.nor,e.idx),n=e.pos,{lods:r}=e,i=e.knd.length,a=new Uint16Array(i),o=new Int32Array(i),s=new Map,c=0,l=0;for(let u=0;u<t.length;u++){for(;l<r.length&&r[l]<=u;)c=r[l+1],l+=2;let[d,f,p]=[e.idx[3*u],e.idx[3*u+1],e.idx[3*u+2]],m=this.cell((n[3*d]+n[3*f]+n[3*p])/3,-(n[3*d+2]+n[3*f+2]+n[3*p+2])/3),h=this.parts[m]??=new Bf,g=t=>{if(!a[t])return a[t]=m+1,o[t]=h.corner(e,t);if(a[t]===m+1)return o[t];let n=s.get(m*i+t);return n===void 0&&s.set(m*i+t,n=h.corner(e,t)),n};h.triangle(g(d),g(f),g(p),t[u],c)}return of(a),of(o),this}build(e,t=!0){return Vf(this.slowly(e,t))}*slowly(e,t=!0){let n=this.take();if(!n.length)return[];let r=yield*Hf(n,e=>e.walled(),e,(e,t,n,r)=>{let i=e.matrixWorld.elements,a=(Lf(i[8]*(r?-1:1),i[10]*(r?-1:1))+Ff-Ff/4)%Ff;n(r?t[1]:0,t[2]),n(t[2+a],t[2+a+If])});return r.castShadow=t,[r]}ground(e,t){let n=this.take();return n.length?[Vf(Hf(n,e=>e.layered(),e,(e,[n,r,i],a)=>{t()?a(i,i+n+r):a(0,i+n)}))]:[]}},Yf=(e,t)=>t===2?e:t===1||e.wide===void 0?e.far===void 0?e:e.far:e.wide,Xf=class{kits=[];nums=[];fine=[];small;constructor(){let e=()=>{this.fine[this.fine.length-1]=!0};this.small={add:(...t)=>{this.add(...t),e()},draw:(t,n,r)=>{this.draw(t,n,r),e()}}}add=(e,t,n,r=0,i=0,a=1,o=a,s=a,c=0,l=0,u=0,d=!1)=>{this.kits.push(e),this.fine.push(!1),this.nums.push(t,n,r,i,a,o,s,c,l,u,+!!d)};draw(e,t,n){this.add(X(n),e,t,0,0,1,1,1,0,0,0,!0)}bake(e,t){let n=0,{kits:r,nums:i,fine:a}=this;return()=>{for(let o=Math.min(r.length,n+600);n<o;n++){let o=Yf(r[n],e),s=11*n;if(!o||e===0&&a[n])continue;let c=i[s],l=i[s+1];i[s+10]?t.at(c,l).add(o,0,0):t.at(c,l).add(o,c,l,i[s+2],i[s+3],i[s+4],i[s+5],i[s+6],i[s+7],i[s+8],i[s+9])}return n<r.length}}};function Z(e,t,n){let[r,i,a]=t,o=[i[0]-r[0],i[1]-r[1],i[2]-r[2]],s=[a[0]-r[0],a[1]-r[1],a[2]-r[2]],c=[o[1]*s[2]-o[2]*s[1],o[2]*s[0]-o[0]*s[2],o[0]*s[1]-o[1]*s[0]],l=Math.hypot(c[0],c[1],c[2])||1,u=c[0]*n[0]+c[1]*n[1]+c[2]*n[2]<0?-1/l:1/l,d=u<0?[...t].reverse():t,f=[c[0]*u,c[2]*u,-c[1]*u],p=d.map(([e,t,n])=>[e,n,-t]);for(let t=2;t<p.length;t++)e.tri(p[0],p[t-1],p[t],f)}function Zf(e,t,n,r,i,a,o,s=0,c=0){let l=[[-t/2,s-n/2,a],[t/2,s-n/2,a],[t/2,s+n/2,a],[-t/2,s+n/2,a]],u=[[-r/2,s+c-i/2,o],[r/2,s+c-i/2,o],[r/2,s+c+i/2,o],[-r/2,s+c+i/2,o]];[[0,-1,0],[1,0,0],[0,1,0],[-1,0,0]].forEach((t,n)=>{let r=(n+1)%4;Z(e,[l[n],l[r],u[r],u[n]],t)})}var Q=(e,t)=>t[Math.floor(e()*t.length)];function Qf(e,t,n){let r=(e,[t,r])=>{let i=e/n*Math.PI*2;return[t*Math.cos(i),r,t*Math.sin(i)]},i=(t[0][1]+t[t.length-1][1])/2-.6,a=e=>{let t=Math.hypot(e[0],e[1]-i,e[2])||1;return[e[0]/t,(e[1]-i)/t,e[2]/t]};for(let i=1;i<t.length;i++)for(let o=0;o<n;o++){let n=r(o,t[i-1]),s=r(o+1,t[i-1]),c=r(o+1,t[i]),l=r(o,t[i]);t[i-1][0]>0&&e.smooth([n,l,s],[n,l,s].map(a)),t[i][0]>0&&e.smooth([s,l,c],[s,l,c].map(a))}}var $f=(e,t)=>{e.color(9071178,8);for(let n=0;n<3;n++){let r=n/3*6.283,i=(n+1)/3*6.283;Z(e,[[.35*Math.cos(r),.35*Math.sin(r),0],[.35*Math.cos(i),.35*Math.sin(i),0],[0,0,t]],[Math.cos((r+i)/2),Math.sin((r+i)/2),0])}},ep=[X(e=>{$f(e,4),e.color(Y,8),Qf(e,[[1.7,1.7],[3,4],[0,7.4]],5)},e=>{e.color(Y,8),Qf(e,[[2.75,2.2],[0,7.4]],5)}),X(e=>{e.color(Y,8),Qf(e,[[2.5,.9],[2.7,3.6],[0,6.8]],4)},e=>{e.color(Y,8),Qf(e,[[2.8,1.4],[0,6.8]],4)}),X(e=>{e.color(Y,8),Qf(e,[[2.5,.7],[0,8.4]],5)},e=>{e.color(Y,8),Qf(e,[[2.5,.7],[0,8.4]],4)}),X(e=>{e.color(Y,8),Qf(e,[[1.1,.8],[1.6,4],[0,9.6]],4)},e=>{e.color(Y,8),Qf(e,[[1.55,1.2],[0,9.6]],4)})],tp=X(e=>{e.color(Y,8),Qf(e,[[1.6,.1],[0,2]],5)});X(e=>{e.color(Y,8),Qf(e,[[.9,0],[0,2.6]],3)});var np=[8365927,9418099,7314018,0x9cbb74,8825183,7905914,0xa9b86c],rp=[0xd9a253,0xcf7f4a,0xb9653f,0xe0b864],ip=4016724,ap=2829615,op=(e,t,n,r,i)=>{e.color(ap,8);for(let a of[-t,t])Z(e,[[a,n,0],[a,r,0],[a,r,i],[a,n,i]],[a,0,0])};function sp(e,t){op(e,.9,-1.95,1.95,.4),e.color(t,8).walls([[-.95,-2.3,.95,-2.3,.95,2.3,-.95,2.3]],.36,.95).flat([[-.95,-2.3,.95,-2.3,.95,2.3,-.95,2.3]],.95),e.color(ip,8),Zf(e,1.84,3,1.5,1.7,.95,1.55,-.45,-.1),e.color(t,8).flat([[-.75,-1.4,.75,-1.4,.75,.3,-.75,.3]],1.55)}var cp=X(e=>sp(e,Y));function lp(e,t){op(e,.95,-2.3,2.4,.46),e.color(t,8).box(0,-.5,2,4.6,.4,2.3).box(0,2.3,1.96,1.1,.4,1.15),e.color(ip,8),Z(e,[[-.9,1.8,2.2],[.9,1.8,2.2],[.9,2.45,1.15],[-.9,2.45,1.15]],[0,1,.5])}X(e=>lp(e,Y));function up(e,t,n){op(e,1.24,-7.9,-4.9,1),op(e,1.18,2.6,6.6,.95),e.color(4868165,8);for(let t of[-1,1])Z(e,[[t,-4.9,.7],[t,2.6,.7],[t,2.6,1.15],[t,-4.9,1.15]],[t,0,0]);e.color(t,8).box(0,-2.4,2.6,11.6,1.15,4),e.color(n,8).box(0,5.3,2.4,2.2,.6,3.2).box(0,6.75,2.2,.9,.6,1.8),e.color(ip,8),Z(e,[[-1,6.42,2.95],[1,6.42,2.95],[1,6.42,1.95],[-1,6.42,1.95]],[0,1,0])}var dp=X(e=>up(e,Y,Ef),e=>{e.color(Y,8).box(0,-2.4,2.6,11.6,.4,4).color(Ef,8).box(0,5.5,2.4,2.6,.4,3.2)});function fp(e,t){op(e,1.24,-4.9,4.9,.55),e.color(t,8).box(0,0,2.6,12,.5,3.2),e.color(ip,8).walls([[-1.34,-5.2,1.34,-5.2,1.34,6.04,-1.34,6.04]],1.6,2.6),e.color(0xf4f0e6,8).box(0,-2.5,1.6,3,3.2,3.6)}X(e=>fp(e,Y));var pp=X(e=>{e.color(4868165,8).walls([[-1.2,-6,1.2,-6,1.2,6,-1.2,6]],.3,1).color(Y,8).walls([[-1.3,-6.5,1.3,-6.5,1.3,6.5,-1.3,6.5]],1,4).flat([[-1.3,-6.5,1.3,-6.5,1.3,6.5,-1.3,6.5]],4)},void 0,e=>{e.color(Y,8).box(0,0,2.6,13,.3,4)}),mp=X(e=>{e.color(Y,8).flat([[-.5,-.5,.5,-.5,.5,.5,-.5,.5]],0)});X(e=>{e.color(Y,8),Z(e,[[-.5,0,0],[.5,0,0],[.5,0,1],[-.5,0,1]],[0,1,0])});var hp=X(e=>{e.color(Y,8).box(0,0,1,1,0,1)}),gp=X(e=>{e.color(Y,8).box(0,0,1,1,0,1)},void 0,null),_p=[0xf6f3ea,0xf6f3ea,0xdfe0dd,0xb9bec0,9278618,4936280,3356991,4155020,0xb5493c,8206902,5208680,0xd8cbb0,0xc9a24f],vp=[0xa45a4a,5205378,0xb7afa1,0xd5cfc2,7242096,9268312,6121843,0xb0925f],yp=4016724,bp=0xf7f1e3,xp=0xe4ddcc,Sp=9191222,Cp=1711135,wp=0xc9744a,Tp=[0xb98270,0xc9b9a0,9348014,0xd8d2c4,8822930,0xa8917f],Ep=(e,t,n,r,i,a,o)=>{let[s,c]=o>0?[n,r]:[r,n];e.quad([t,i,-s],[t,i,-c],[t,a,-c],[t,a,-s],[o,0,0])},Dp=(e,t,n,r,i,a,o)=>{let[s,c]=o>0?[r,n]:[n,r];e.quad([s,i,-t],[c,i,-t],[c,a,-t],[s,a,-t],[0,0,-o])},Op=(e,t,n,r,i,a)=>{let o=r/2,s=i/2;e.quad([t-o,a,-(n-s)],[t+o,a,-(n-s)],[t+o,a,-(n+s)],[t-o,a,-(n+s)],[0,1,0])},kp=(e,t,n,r)=>{let i=n[0]-t[0],a=n[1]-t[1],o=Math.hypot(i,a)||1,s=([e,t,n],r=0)=>[e,n+r,-t],c=[a/o,0,i/o];e.quad(s(t),s(n),s(n,r),s(t,r),c),e.quad(s(n),s(t),s(t,r),s(n,r),c.map(e=>-e))};function Ap(e,t,n,r,i,a,o,s=3.2){let c=0,l=()=>{let t=Math.sin(++c*12.9898)*43758.5453;e.color(yp,t-Math.floor(t)<.6?13:12)},u=r/2+.12,d=i/2+.12,f=e=>{let t=Math.max(1,Math.floor((e-1.4)/3.2));return Array.from({length:t},(e,n)=>(n-(t-1)/2)*3.2)};for(let c=a;c+s<=o+.01;c+=s)for(let a of[-1,1]){for(let i of f(r))l(),Dp(e,(n+a*d)*t,(i-1)*t,(i+1)*t,(c+1)*t,(c+2.3)*t,a);for(let r of f(i))l(),Ep(e,a*u*t,(n+r-1)*t,(n+r+1)*t,(c+1)*t,(c+2.3)*t,a)}}function jp(e,t,n){let r=(e,r,i)=>t.map((t,a)=>a%2?t*i:n?t*(t*n>0?r:e):t*((e+r)/2));e.color(6268323,8).flat([r(1.1,1.3,1.05)],.04).color(9421499,8).flat([r(1.08,1.19,1.034)],.07).color(1592152,8).flat([r(1.06,1.12,1.022)],.11)}function Mp(t){let n=e(t),r=[];for(let e=-54;e<84;e+=14.5){let t=e>66?3:5,i=1+n()*3.2,a=Q(n,Tp),o=Q(n,Tp);r.push({y:e,w:t,bay:a,alt:o,stacks:Array.from({length:t},()=>({h:Math.max(1,Math.round(i+n()*1.6-.5)),c:n()<.82?a:o}))})}return{hatches:r,stern:Array.from({length:4},()=>({c:Q(n,Tp),top:20+n()*8}))}}var Np=(e,t)=>[...e,...e.slice(1).reverse().map(([e,t])=>[-e,t])].flatMap(([e,n])=>[e*t,n*t]);function Pp(e,t,n,r=1,i=!1){let a=r,o=Np([[0,122],[13,100],[20,72],[20,-104],[16,-118]],a),{hatches:s,stern:c}=Mp(t);i&&jp(e,o,typeof i==`number`?i:0),e.color(Sp,12).walls([o],-.5,3.5*a).color(0xf2eee4,12).walls([o],3.5*a,4.3*a).color(n,12).walls([o],4.3*a,14.2*a).color(0xe9e4d8,12).walls([o],14.2*a,15*a).color(7764600,12).flat([o],15*a),e.color(bp,12).box(0,-74*a,36*a,11*a,15*a,52*a).box(0,-74*a,44*a,7*a,48*a,54*a).color(yp,12).box(0,-70.5*a,34*a,5*a,48.5*a,51.5*a),e.color(n,12).box(0,-90*a,10*a,9*a,15*a,46*a).color(0xe8a23c,12).box(0,-90*a,10.4*a,9.4*a,38*a,42*a);for(let{y:t,w:n,stacks:r}of s)r.forEach(({h:r,c:i},o)=>e.color(i,12).box((o-(n-1)/2)*7.2*a,t*a,6.8*a,13.4*a,15*a,(15+r*5.4)*a));c.forEach(({c:t,top:n},r)=>e.color(t,12).box((r-1.5)*7.2*a,-106*a,6.8*a,12*a,15*a,n*a)),e.color(5068120,12).box(0,-74*a,1.2*a,1.2*a,54*a,66*a).box(0,104*a,14*a,2*a,15*a,18*a),e.color(0xf2eee4,12).box(-18.6*a,-10*a,.8*a,214*a,15*a,16.6*a).box(18.6*a,-10*a,.8*a,214*a,15*a,16.6*a)}var Fp=12,Ip=2.9,Lp=9.6,Rp=2,zp=16.4,Bp=8,Vp=10.5,Hp=e=>Math.min(Bp,Math.max(2,Math.round((e*5.4-1.4)/Rp))),Up=e=>Math.max(2,Math.round((e-zp)/Rp)),Wp=e=>e<-100||e>58?e>74?8:10:Fp;function Gp(e,t,n){let r=Np([[0,122],[7,113],[13,100],[18,82],[20,68],[20,-104],[16,-118]],n),i=Np([[0,123],[7.3,113],[13.4,100],[14.6,95.5]],n),{hatches:a,stern:o}=Mp(t),s=(t,r,i,a,o,s)=>e.box(t*n,r*n,i*n,a*n,o*n,s*n);e.color(Cp,12).walls([r],-.5,15*n).walls([i],15*n,19.5*n),s(0,-74,34,11,15,47),s(0,-73.4,43,5.6,46.2,47),s(0,-73.4,30,8.4,47,51.4),s(0,-90.6,22,10,15,26),s(0,-90,10,9,26,46);for(let{y:e,w:t,stacks:n}of a){let r=Wp(e)*Ip/t;n.forEach(({h:n},i)=>s((i-(t-1)/2)*r,e,r,13.4,15,zp+Hp(n)*Rp))}o.forEach(({top:e},t)=>s((t-1.5)*7.2,-106.4,7.2,Lp,15,zp+Up(e)*Rp))}function Kp(t,n,r,i=1,a=!1){let o=i,s=Np([[0,122],[7,113],[13,100],[18,82],[20,68],[20,-104],[16,-118]],o),{hatches:c,stern:l}=Mp(n);a&&jp(t,s,typeof a==`number`?a:0);let u=(e,n,r,i,a,s)=>t.box(e*o,n*o,r*o,i*o,a*o,s*o),d=e=>t.color(e,12);d(Sp).walls([s],-.5,3.5*o).color(0xf2eee4,12).walls([s],3.5*o,4.3*o).color(r,12).walls([s],4.3*o,14.2*o).color(0xe9e4d8,12).walls([s],14.2*o,15*o).color(7764600,12).flat([s],15*o);let f=Np([[0,123],[7.3,113],[13.4,100],[14.6,95.5]],o),p=f.map((e,t)=>t%2?(e-105*o)*.9+104.6*o:e*.9);d(r).walls([f],15*o,19.5*o).color(bf(r,0xffffff,.3),12).flat([f],19.5*o).color(7764600,12).flat([p],19.6*o),d(0xc9c4b6);for(let e of[-4,4])u(e,105,3,3.4,19.6,21.6);d(0xe9e2d1),u(0,111,1.1,1.1,19.6,31),u(0,97,26,1,19.6,22.6),d(5068120);for(let e of[-1,1])u(e*10.9,105.6,1.6,1.8,9.4,12),u(e*9,-112,2.6,3,15,16.8);d(0xf2eee4);for(let e of[-1,1])u(e*18.8,-17,.5,170,15,16.4);let m=a?54.2:64;d(bp),u(0,-74,34,11,15,47),Ap(t,o,-74,34,11,16.6,46.6),d(xp),u(0,-73.4,43,5.6,46.2,47),d(bp),u(0,-73.4,30,8.4,47,51.4);for(let e of[-1,1])u(e*20.1,-73.4,2.8,5.6,47,49.4);d(yp).walls([[-15.12,-77.72,15.12,-77.72,15.12,-69.08,-15.12,-69.08].map(e=>e*o)],48.7*o,50.5*o),d(xp),u(0,-73.4,31.4,9.4,51.4,52),d(5068120),u(0,-74,1.1,1.1,52,m),u(0,-74,6.4,.7,m-1.6,m-.9);for(let e of[-1,1])d(wp),u(e*18.3,-74,2.6,8,21.6,24.2),d(xp),u(e*18,-74,3.2,9.4,18.8,19.4);d(0xe9e2d1),u(0,-90.6,22,10,15,26),d(r),u(0,-90,10,9,26,46),d(0xe8a23c),u(0,-90,10.4,9.4,38,42),d(3093816),u(0,-90,8.2,7.2,46,46.8);for(let e of[-2.4,.2,2.6])u(e,-90,1.2,1.5,46.8,49);let h=[...Array.from({length:15},(e,t)=>-61+t*Vp),-106.4],g=h.map(e=>{let t=e<-100,n=Wp(e),r=c.reduce((t,n)=>Math.abs(n.y-e)<Math.abs(t.y-e)?n:t);return Array.from({length:Fp},(e,i)=>{let a=i-5.5;if(Math.abs(a)>n/2)return null;let o=Math.min(.999,Math.max(0,a/n+.5)),s=l[Math.floor(o*4)],c=r.stacks[Math.floor(o*r.w)];return t?{n:Up(s.top),c:s.c}:{n:Hp(c.h),c:c.c}})}),_=e(n+400);h.forEach((e,n)=>{let r=g[n],i=r.filter(Boolean).length,a=e<-100,s=n&&!a?g[n-1]:null,c=n<14?g[n+1]:null;d(5657681),u(0,e,i*Ip+.6,9.9,15,zp),a||(d(6975086),u(0,e+Vp/2,i*Ip+1.2,.5,15,19.599999999999998)),r.forEach((n,i)=>{if(!n)return;let a=(i-5.5)*Ip,l=[r[i-1]?.n??0,r[i+1]?.n??0],u=[s?.[i]?.n??0,c?.[i]?.n??0],f=n.c;for(let r=0;r<n.n;r++){let i=zp+r*Rp,s=i+Rp;f=bf(n.c,_()<.5?1911352:0xfff3dc,_()*.12);for(let n of[0,1]){let c=n?1:-1;if(r>=l[n]){let n=(a+c*Ip/2)*o,r=(e-Lp/2)*o,l=(e+Lp/2)*o;d(f),Ep(t,n,r,l,i*o,(s-.2)*o,c),d(bf(f,Cp,.45)),Ep(t,n,r,l,(s-.2)*o,s*o,c)}r>=u[n]&&(d(f),Dp(t,(e+c*Lp/2)*o,(a-Ip/2+.12)*o,(a+Ip/2-.12)*o,i*o,(s-.2)*o,c))}}d(bf(f,Cp,.42)),Op(t,a*o,e*o,Ip*o,Lp*o,(zp+n.n*Rp)*o),d(f),Op(t,a*o,e*o,2.56*o,9.26*o,(zp+n.n*Rp)*o+.08)})})}function qp(e,t,n,r,i=15,a=!0){let o=-n,s=o*(r+4/t),c=1.4/t;for(let[n,r,a,l]of[[8,112,i+4,127],[11,105,i+4,116],[18.6,80,i,62],[15.5,-117,i,-130],[17.5,-112,i,-122],[19.6,-98,i,-78]])kp(e.color(0xd9ceb4,8),[o*n*t,r*t,a*t],[s*t,l*t,c*t],.3),e.color(4869456,8).box(s*t,l*t,1.5,1.5,0,c*t+.5);if(!a)return;let l=o*(r-1.5)*t,u=o*(r+.3)*t,d=[0,-62*t,14.6*t],f=[0,-38*t,c*t],p=[0,f[1]-d[1],d[2]-f[2]],m=Math.hypot(p[1],p[2]),h=Math.min(l,u),g=Math.max(l,u);e.color(0xb9b4a6,8).quad([h,d[2],-d[1]],[g,d[2],-d[1]],[g,f[2],-f[1]],[h,f[2],-f[1]],[0,p[1]/m,-p[2]/m]),e.color(0xf2eee4,8);for(let t of[h,g])kp(e,[t,d[1],d[2]],[t,f[1],f[2]],1.5)}var Jp=[[0,118],[12,104],[18,82],[19,-110],[17,-116]],Yp=[[0,108],[12,98],[18,78],[19,-110],[17,-116]];function Xp(e,t,n,r){let i=Np(Jp,n),a=Np(Yp,n);jp(e,i,r),e.color(Sp,12).walls([i],-.5,3*n).color(t,12).walls([i],3*n,13*n).flat([i],13*n),e.color(0xeee8da,12).walls([a],13*n,31*n).color(t,12).walls([a],27*n,28.4*n).color(0xd9d3c4,12).flat([a],31*n),e.color(0xc4bdac,12).box(0,-14*n,3*n,176*n,31*n,31.4*n);for(let t=-88;t<66;t+=22)for(let r of[-12,12])e.color(0xb3ada0,12).box(r*n,t*n,5*n,7*n,31*n,34*n);e.color(bp,12).box(0,78*n,34*n,13*n,31*n,39*n).color(yp,12).box(0,78*n,34.6*n,13.6*n,34.5*n,37*n).box(0,76*n,1.2*n,1.2*n,39*n,50*n),e.color(t,12).box(9*n,-98*n,8*n,11*n,31*n,43*n).color(0xe8a23c,12).box(9*n,-98*n,8.4*n,11.4*n,37*n,40*n),e.color(5989480,12).box(0,-117.5*n,20*n,2.4*n,6*n,29*n)}function Zp(e,t,n=1,r=1){Xp(e,t,n,r)}function Qp(e,t,n=1,r=1,i=0){Xp(e,t,n,r);let a=e=>19-(e+110)/188,o=(t,r,i,a,o,s)=>e.box(t*n,r*n,i*n,a*n,o*n,s*n),s=-r,c=(t,r,i,o,s,c)=>{let[l,u]=t>0?[r,i]:[i,r],d=e=>t*(a(e)*n+c);e.quad([d(l),o*n,-l*n],[d(u),o*n,-u*n],[d(u),s*n,-u*n],[d(l),s*n,-l*n],[t,0,0])};for(let t of[-1,1]){e.color(0xcfc8b8,12);for(let e=-100;e<76;e+=12.5)c(t,e-.2,e+.2,13,27,.08);for(let e of[17.6,22.2])c(t,-109,77,e,e+.3,.1);e.color(yp,12);for(let e=-102;e<74;e+=6.25)c(t,e-.9,e+.9,24.2,25.6,.12);e.color(0xf2eee4,12),o(t*17.4,-18,.4,176,31,32.6),e.color(wp,12),o(t*15,63,2.8,8.4,32.6,35.2),e.color(xp,12),o(t*15,63,3.4,10,31,31.8)}e.color(bp,12),o(0,79,42,5,35.4,38.4),e.color(xp,12),o(0,78,35.4,14.4,39,39.6),e.color(5068120,12),o(0,76,7,.8,47,47.8),e.color(3093816,12);for(let e of[7,9,11])o(e,-98,1.2,1.6,43,45.4);e.color(0xc9c4b6,12);for(let e=-76;e<60;e+=44)o(0,e,9,11,31.4,32.4);for(let t of[-7,7])e.color(4147019,12),o(t,-118.8,1,.5,7,28);if(!i)return;e.color(3093816,12),c(s,-14,-2,5.4,12.4,.15);let l=s*a(-8)*n,u=s*(i+6.5)*n,d=5.4*n,f=.25,p=-13*n,m=-3*n,h=Math.hypot(u-l,d-f),g=[s*(d-f)/h,Math.abs(u-l)/h,0];e.color(8225926,12),s>0?e.quad([l,d,-p],[u,f,-p],[u,f,-m],[l,d,-m],g):e.quad([u,f,-p],[l,d,-p],[l,d,-m],[u,f,-m],g),e.color(0xf2eee4,12);for(let t of[p,m])kp(e,[l,t,d],[u,t,f],1.4)}var $p=[.21,.978];function em(e,t=-38,n=!1,r=!1){let i=r?.82:1;e.color(Y,17);for(let t of[-11,11]){for(let n of[-13,13])e.box(t,n,3.8*i,3.8*i,0,64);e.box(t,0,2.8*i,26,22,26).box(t,0,2.8*i,26,59,64)}for(let t of[-13,13])e.box(0,t,22,2.8*i,40,44).box(0,t,22,2.8*i,59,63);for(let t of[-4.5,4.5])n?e.box(t,15.5,3*i,61,64,69):e.box(t,-18,3*i,128,64,69);if(!r){e.color(Y,18);for(let t=n?-8:-78;t<48;t+=14)e.box(0,t,9,1,66,67.5);e.color(Y,17)}if(n){let t=(e,t)=>[-15-e*$p[0]-t*$p[1],66.5+e*$p[1]-t*$p[0]],n=(n,r,i,a,o)=>{let s=[t(i,-o),t(a,-o),t(a,o),t(i,o)],c=e=>s.map(([t,i])=>[n+e*r/2,t,i]);for(let t of[-1,1])Z(e,c(t),[t,0,0]);for(let[t,n,r]of[[0,1,[0,$p[1],$p[0]]],[2,3,[0,-$p[1],-$p[0]]],[1,2,[0,-$p[0],$p[1]]]])Z(e,[c(-1)[t],c(1)[t],c(1)[n],c(-1)[n]],r)};for(let e of[-4.5,4.5])n(e,3*i,0,67,2.5);if(!r)for(let e=7;e<67;e+=14)n(0,9,e,e+1.5,.6)}for(let t of[-9,9])Z(e,[[t,-14,64],[t,-11,64],[t*.25,-8,98],[t*.25,-10,98]],[t,0,0]),Z(e,[[t,14,64],[t,11,64],[t*.25,-8,98],[t*.25,-6,98]],[t,0,0]),Z(e,[[t,-14,64],[t,-11,64],[t*.25,-8,98],[t*.25,-10,98]],[-t,0,0]),Z(e,[[t,14,64],[t,11,64],[t*.25,-8,98],[t*.25,-6,98]],[-t,0,0]);if(e.box(0,-8,6,2.4,96,99),e.color(7172210,18),!r)for(let[t,r]of n?[[-15-61*$p[0],66+61*$p[1]],[-15-29*$p[0],66+29*$p[1]],[42,66]]:[[-76,66],[-44,66],[42,66]])for(let n of[-3,3])for(let i of[-1,1])Z(e,[[n,-8,98],[n,-8,96.8],[n,t,r+.6],[n,t,r+1.8]],[i,0,0]);e.color(7172210,8);for(let t of[-11,11])for(let n of[-13,13])e.box(t,n,8,3.4,0,2.2);e.color(0xf2e8d6,8).box(0,24,12,16,67.5,76).color(4016724,n?8:13).box(0,t,5,5,58,63)}function tm(e,t){em(e,-38,t,!0);let n=(t,n,r,i,a)=>Z(e,[[t-r/2,n-i/2,a],[t+r/2,n-i/2,a],[t+r/2,n+i/2,a],[t-r/2,n+i/2,a]],[0,0,-1]);for(let e of[-4.5,4.5])t?n(e,15.5,2.5,61,64):n(e,-18,2.5,128,64);for(let e of[-11,11])for(let t of[22,59])n(e,0,2.3,26,t);for(let e of[-13,13])for(let t of[40,59])n(0,e,22,2.3,t);n(0,24,12,16,67.5)}var nm=(e,t=0,n=!1)=>X(r=>{em(r,e+8,!t),r.color(Y,18);for(let e of[-11,11])for(let t of[-1,1])Z(r,[[e+t*.8,-11.5,26],[e+t*.8,-9,26],[e+t*.8,11.5,59],[e+t*.8,9,59]],[t,0,0]);r.color(3817282,8);for(let e of[-11,11])for(let t of[-13,13])for(let n of[-5.2,5.2])r.box(e+n,t,2,2.6,0,1.7);r.color(0xe6e0d2,18);for(let e of[-7,7]){let[n,i]=t?[-80,44]:[-14,44];r.box(e,(n+i)/2,1.6,i-n,65.6,66.2),r.box(e*1.1,(n+i)/2,.3,i-n,68.5,68.9);for(let t=n+2;t<=42;t+=12)r.box(e*1.1,t,.3,.3,66.2,68.5)}r.color(0xc4c0b4,18);for(let e=0;e<8;e++){let t=3+e*7.3,[n,i]=e%2?[16.5,21.5]:[21.5,16.5];for(let e of[-1,1])Z(r,[[13.4+e*.6,n,t],[13.4+e*.6,n,t+1],[13.4+e*.6,i,t+8.3],[13.4+e*.6,i,t+7.3]],[e,0,0]);r.box(13.4,i,2.6,2.4,t+7.3,t+7.8)}r.color(0xcfc6b2,8).box(0,24,13,17,76,77).color(7172210,8);for(let e of[-6.1,6.1])r.box(e,24,.2,9,70,73.5);if(r.color(5922657,8).box(0,e,9,5.6,69,70.6),t){for(let n of[-2.6,2.6])for(let i of[e-1.2,e+1.2])r.box(n,i,.3,.3,t+1,69);r.color(0xcfa555,8).box(0,e,10.6,2.6,t,t+1.2),n&&r.color(Ef,8).box(0,e,10.5,2.8,t-2.3,t)}},e=>em(e,-38+(t?0:38),!t,!0)),rm=nm(-45,44,!0),im=nm(0,12,!0),am=nm(-28,62.4),om=nm(-8),sm=1.45,cm=.9,lm=e=>20*e+4;function um(e,t){let n=e.water.map(e=>e[0]).filter(e=>e.length>40),i=[];return t.forEach((e,t)=>{let a=Ud(e.x,e.y),o=a===2,s=o?cm:sm;if(a===1)return;let c=[];if(e.len<700)c.push(e.len/2);else for(let n=230+t%3*60;n<e.len-170;n+=470+t%2*130)c.push(n);for(let a of c){let c=lm(s),l=e.x+e.ux*a+e.uy*c,u=e.y+e.uy*a-e.ux*c,d=Math.atan2(e.uy,e.ux)-Math.PI/2,f=Math.cos(d)*s,p=Math.sin(d)*s;[[0,122],[20,72],[-20,72],[20,-118],[-20,-118],[0,-118]].every(([e,t])=>n.some(n=>r(l+e*f-t*p,u+e*p+t*f,n)))&&i.every(e=>Math.hypot(e.x-l,e.y-u)>125*(e.k+s))&&i.push({x:l,y:u,a:d+(t%2?Math.PI:0),waterSide:t%2?-1:1,k:s,roro:o})}}),i}var dm=e=>({...e,far:null,wide:null}),fm=e=>t=>{t.color(e,8).flat([[-.5,-.5,.5,-.5,.5,.5,-.5,.5]],0)},pm=X(fm(Y),fm(Ef),null),mm=X(fm(Y),null,null),hm=dm(dp),gm=dm(cp),_m=dm(hp),vm=X(e=>{e.color(4869456,8).prism(0,0,.9,0,1.5,6,.6).prism(0,0,1.1,1.5,2.1,6)},null,null);function ym(e,t,n){let r=b(e.water),i=b(e.buildings.map(e=>e.p));for(let e of t){let t=Math.atan2(e.uy,e.ux),a=(t,n)=>[e.x+e.ux*t-e.uy*n,e.y+e.uy*t+e.ux*n],o=Ud(e.x,e.y)===2;for(let s=14;s<e.len-12;s+=24){let c=e=>[-12,0,12].every(t=>e.every(e=>{let n=a(s+t,e);return!r(...n)&&!i(...n)})),l=(e,r,i,o,c,l=c,u=24.02)=>n.add(e,...a(s,r),o,t,u,i,1,c,l);if(c([4])&&(l(mm,2,1.1,.965,0xd2ab62),n.add(vm,...a(s,4),.9,t),!(o||s<36||s>e.len-36||!c([10,26,44])))){l(pm,26,38,.96,0xc3b8a2,0xcdbfa3),l(pm,21.6,16.6,.97,0xa39d93,0xc1b5a0);for(let e of[26-13*1.3,26+13*1.3])l(mm,e,3,.98,0xaaa294),l(mm,e,.8,.995,5657168);for(let e of[13.6,29.6])l(mm,e,.5,.99,0xf1e9d6);for(let e of[19,24.2])l(mm,e,.45,.99,0xf1e9d6,0,12)}}}}function bm(t,n,r,i){let a=e(21),o=e(58),s=[2379883,9059124,3104079,3819344],c=um(t,r);n.forEach((e,t)=>{let n=Math.atan2(e.uy,e.ux),r=(t,n)=>[e.x+e.ux*t-e.uy*n,e.y+e.uy*t+e.ux*n],s=t%3==0?7705250:t%7==4?0xe6e0d2:0xb98270;if(Ud(e.x,e.y)===1){i.add(om,e.x,e.y,0,n,1.3,1.3,1.25,s);return}let l=c.map(t=>({far:Math.hypot(t.x-e.x,t.y-e.y),y:((e.y-t.y)*Math.cos(t.a)-(e.x-t.x)*Math.sin(t.a))/1.45})).sort((e,t)=>e.far-t.far)[0]?.y??999;i.add(l>-56&&l<82?t%3==1?im:rm:am,e.x,e.y,0,n,1.3,1.3,1.25,s,Q(o,vp));for(let e of[-9.6,-4.4,.6])if(o()<.5){let a=e>0&&t%3==1?28+(o()-.5)*16:(o()-.5)*24;i.add(hm,...r(a,e),.97,n-Math.PI/2,1.4,1.4,1.4,Q(o,vp),Q(o,[0xf4f0e6,0xb98270,7705250]))}if(o()<.6)for(let e=0,t=1+Math.floor(o()*3);e<t;e++)i.add(_m,...r(36.5,8.6),.97+e*1.1,n,14-e*.3,8-e*.2,.9,9402988);for(let e=0;e<8;e++)if(a()<.6){let t=(e%4-1.5)*15+7,o=30+Math.floor(e/4)*5;i.add(hp,...r(t,o),.4,n,13.6,3.2,3.4*(1+Math.floor(a()*2)),Q(a,vp))}}),c.forEach((e,n)=>{let{roro:r,k:a,waterSide:c}=e,l=s[n%4],u=lm(a)/a;if(i.add(r?X(e=>{Qp(e,l,a,c,u),qp(e,a,c,u,13,!1)},e=>Zp(e,l,a,c)):X(e=>{Kp(e,11+n,l,a,c),qp(e,a,c,u)},e=>Pp(e,11+n,l,a,c)),e.x,e.y,.9,e.a),!r)return;let d=Math.cos(e.a),f=Math.sin(e.a),p=b([...t.buildings.map(e=>e.p),...t.water]);for(let t=0;t<18;t++){let r=-c*(lm(a)+12+t%2*4),s=(14+(t>>1)*8)*(n%2?1:-1)-8*a,l=e.x+r*d-s*f,u=e.y+r*f+s*d;o()<.85&&!p(l,u)&&i.add(gm,l,u,.96,e.a,1.35,1.35,1.35,Q(o,_p))}}),ym(t,r.filter((e,t)=>r.findIndex(t=>Math.abs(t.x-e.x)<1&&Math.abs(t.y-e.y)<1)===t),i);for(let e of r)for(let t=20;t<e.len-20;t+=26)i.add(hp,e.x+e.ux*t+e.uy*.6,e.y+e.uy*t-e.ux*.6,-1,Math.atan2(e.uy,e.ux),3,1.6,2.6,3816768)}var xm=[{x:-1350,y:-3750,a:330,b:520,t:.5,lap:300,kind:0},{x:1500,y:-4750,a:420,b:260,t:-.5,lap:-260,kind:0},{x:-300,y:-3900,a:260,b:420,t:.3,lap:420,kind:1},{x:600,y:-4350,a:200,b:360,t:.6,lap:-460,kind:1},{x:1950,y:-2750,a:230,b:150,t:-.5,lap:390,kind:1},{x:2900,y:-3500,a:330,b:150,t:-.5,lap:-340,kind:0},{x:-2250,y:-4200,a:240,b:200,t:.2,lap:360,kind:1}];function Sm(e,t){let n=t*Math.PI*2,r=e.a*Math.cos(n),i=e.b*Math.sin(n),a=Math.cos(e.t),o=Math.sin(e.t),s=Math.sign(e.lap),c=-e.a*Math.sin(n)*s,l=e.b*Math.cos(n)*s;return{x:e.x+r*a-i*o,y:e.y+r*o+i*a,a:Math.atan2(c*o+l*a,c*a-l*o)}}function Cm(e,t,n,r=-2){for(let[i,a,o,s]of[[3115656,1,.55,.2],[5020823,.55,.38,.3]])e.color(i,8),Z(e,[[-t*o,r,s],[t*o,r,s],[t*o*.35,r-n*a*.6,s],[0,r-n*a,s],[-t*o*.35,r-n*a*.6,s]],[0,0,1])}function wm(){let e=new lf,t=[0,17,5,11,6,-12,4,-15,-4,-15,-6,-12,-5,11];return e.color(0xb5493c,12).walls([t],0,3.6).color(3093816,12).walls([t.map(e=>e*1.03)],2.8,3.9).color(0xd9c7a8,12).flat([t],3.7),e.color(0xf7f1e3,12).box(0,1,7,11,3.6,7.6).box(0,3,5.4,5.4,7.6,11).color(4016724,12).box(0,3.1,5.6,5.4,8.6,10).color(0xe8a23c,12).prism(0,-5,1.5,7,13,7).color(3093816,12).prism(0,-5,1.55,12,13.4,7),e}function Tm(){let e=new lf,t=[0,11,3,4,3,-7,-3,-7,-3,4];return e.color(0xf7f1e3,8).walls([t],0,2.4).color(0xc9a277,8).flat([t],2.4).color(9278100,8).prism(0,1,.3,2,22,4),e.color(0xfffaf0,8),Z(e,[[.6,.4,4],[3.4,-8.5,4.4],[0,.6,22]],[1,.3,.4]),Z(e,[[.2,1.6,19],[2.2,1.4,4],[0,10.5,3]],[1,.2,.4]),Cm(e,3.5,16),e}function Em(){let e=new lf;e.color(0xfdfaf2,8);for(let t of[-1,1])Z(e,[[0,1.2,0],[0,-.8,0],[t*2.6,.4,1.5]],[0,0,1]),e.color(0xb9c0c4,8),Z(e,[[t*2.6,.4,1.5],[t*1.5,.1,.85],[t*4.6,-.7,1.1]],[0,0,1]),e.color(0xfdfaf2,8);return Z(e,[[-.45,0,.1],[.45,0,.1],[0,2,.1]],[0,0,1]),Z(e,[[-.45,0,.1],[.45,0,.1],[0,-1.7,.1]],[0,0,1]),e}function Dm(t){let n=matchMedia(`(prefers-reduced-motion: reduce)`).matches,r=e(9),i=fd(new bo({vertexColors:!0,side:2}),.06),a=(e,n,r)=>{let a=new ia(e.build(),i,n);return a.frustumCulled=!1,a.receiveShadow=r,t.scene.add(a),a},o=[0,1].map(e=>xm.filter(t=>t.kind===e)),s=wm();Cm(s,9,34);let c=[a(s,o[0].length,!0),a(Tm(),o[1].length,!0)],l=[[2735,-2389,60],[1982,-1781,45],[3262,-5318,70],[-194,-2690,55]],u=Array.from({length:22},(e,t)=>({f:l[t%4],rad:40+r()*110,ph:r()*6.28,sp:(.1+r()*.12)*(t%8<4?1:-1),h:r()*40,flap:5+r()*4})),d=a(Em(),u.length,!1),f=new Hn,p=new vn,m=new K,h=new K,g=new K(0,1,0),_=new K,v=(e,n,r)=>(_.set(e,r,-n).project(t.camera),Math.abs(_.x)<1.1&&Math.abs(_.y)<1.1);function y(e,n=!1){let r=!1;return o.forEach((t,n)=>{t.forEach((t,i)=>{let a=Sm(t,((e/1e3/t.lap+i*.37)%1+1)%1);r||=v(a.x,a.y,0),c[n].setMatrixAt(i,f.compose(m.set(a.x,.95,-a.y),p.setFromAxisAngle(g,a.a-Math.PI/2),h.setScalar(n?1.5:1.35)))}),c[n].instanceMatrix.needsUpdate=!0}),d.visible=t.camera.zoom>1.1,(d.visible||n)&&(u.forEach((t,n)=>{let i=t.ph+e/1e3*t.sp*2,a=t.f[0]+Math.cos(i)*t.rad,o=t.f[1]+Math.sin(i)*t.rad*.7,s=t.f[2]+t.h+Math.sin(i*2)*6,c=Math.sin(e/2300+t.ph)>.2?.5:Math.sin(e/1e3*t.flap+t.ph);r||=v(a,o,s),d.setMatrixAt(n,f.compose(m.set(a,s,-o),p.setFromAxisAngle(g,Math.atan2(Math.cos(i)*.7,-Math.sin(i))+(t.sp<0?Math.PI/2:-Math.PI/2)),h.set(1.7,.4+c*1.3,1.7)))}),d.instanceMatrix.needsUpdate=!0),r}if(y(4e4,!0),n){t.addMover(()=>{let e=t.camera.zoom>1.1,n=d.visible!==e;return d.visible=e,n});return}let b=0;t.addMover(e=>e-b<60?!1:(b=e,y(e)))}function Om(e,t){let n=atob(e),r=[],i=e=>n.charCodeAt(e);for(let e=0;e+8<=n.length;e+=8)r.push({x:t[0]+(i(e)+i(e+1)*256)/65535*(t[2]-t[0]),y:t[1]+(i(e+2)+i(e+3)*256)/65535*(t[3]-t[1]),w:i(e+4)/4,d:i(e+5)/4,a:i(e+6)/256*Math.PI,kind:i(e+7)});return r}var km=e=>[[-e,-e,e,-e,e,e,-e,e]],Am=(e,t,n=.57,r=.95,i=1.62)=>{e.color(Y,0).walls(km(.5),0,1);for(let t of[-1,1])Z(e,[[t*.5,-.5,1],[t*.5,.5,1],[t*.5,0,i-.06]],[t,0,0]);e.color(Ef,7);for(let t of[-1,1])Z(e,[[-.54,t*n,r],[.54,t*n,r],[.54,0,i],[-.54,0,i]],[0,t,1]);if(e.color(Df,8),t)for(let t of[-1,1])for(let a of[-1,1])Z(e,[[t*.54,a*n,r],[t*.54,0,i],[t*.54,0,i-.11],[t*.54,a*n,r-.11]],[t,0,0])},jm=X(e=>Am(e,!0),void 0,e=>Am(e,!1)),Mm=X(e=>Am(e,!1)),Nm=X(e=>{e.color(Y,0).walls(km(.5),0,1),e.color(Ef,7);for(let t of[-1,1])Z(e,[[-.56,t*.57,.95],[.56,t*.57,.95],[.22,0,1.56],[-.22,0,1.56]],[0,t,1]);for(let t of[-1,1])Z(e,[[t*.56,-.57,.95],[t*.56,.57,.95],[t*.22,0,1.56]],[t,0,1])}),Pm=X(e=>{e.color(Y,0).walls(km(.5),0,1),e.color(Df,8).walls(km(.53),.9,1.04).flat(km(.53),1.04),e.color(Ef,7).flat(km(.46),1.06)},void 0,e=>{e.color(Y,0).walls(km(.5),0,1).color(Df,8).flat(km(.53),1.04).color(Ef,7).flat(km(.46),1.06)}),Fm=e=>{e.color(Ef,7),Z(e,[[-.55,0,1.5],[.55,0,1.5],[.55,1.1,1],[-.55,1.1,1]],[0,1,1])},Im=X(e=>{e.color(Y,8).walls([[-.5,0,.5,0,.5,1,-.5,1]],0,1),Fm(e)},e=>Fm(e),null),Lm=X(e=>{e.color(Y,0).walls(km(.5),0,1),e.color(Ef,7);for(let[t,n]of[[1,0],[-1,0],[0,1],[0,-1]])Z(e,[[t*.58+n*.58,n*.58+t*.58,.98],[t*.58-n*.58,n*.58-t*.58,.98],[0,0,2.1]],[t,n,.4])}),Rm=X(e=>{e.color(Y,8);for(let t of[-.4,.4])for(let n of[-.4,.4])e.box(t,n,.03,.03,0,.8);e.color(Ef,8).box(0,0,1,1,.8,1)}),zm=X(e=>{e.color(Y,1).flat(km(.5),0)}),Bm=X(e=>{e.color(Y,2).flat(km(.5),0)}),Vm=X(e=>{e.color(Y,8).prism(0,0,1,0,.94,14).color(Ef,8).prism(0,0,1,.94,1,14,.94)},void 0,e=>{e.color(Y,8).prism(0,0,1,0,.94,8).color(Ef,8).prism(0,0,1,.94,1,8,.94)}),Hm=[0xf5ead2,0xfaf5ea,0xe9dcc0,0xdde3dc,0xcfdbe0,0xf0d9b8,0xe3c9a8,0xd9b79a,0xc98f75,0xb7c4b0,0xead2c4,0xf2e2a9],Um=[0xb8705a,0xc48368,0xa9614f,0xd1a184,0xe0cdb0,0xcbb59a],Wm=[0xa0705a,9072216,7766154,8419183,9921618,9731168,6714234,9211780,0xa8826a,7233366],Gm=[0xb4c795,0xa9c08a,0xbfcb9c],Km=822|n,qm=(e,t)=>(Math.imul(Math.floor(e/150)*73856093^Math.floor(t/150)*19349663,0x9e3779b1)>>>0)/4294967296;function Jm(e){return e()<.07?Q(e,rp):Q(e,np)}function Ym(e,t,n,r,i=1,a=3.2){let o=a>3.5&&t()<.3?2:Math.floor(t()*a),s=i*(.8+t()*1.1);e.add(ep[Math.min(3,o)],n,r,.5,t()*6,s,s,s*(.9+t()*.25),Jm(t))}function Xm(e,t){for(let n of Om(e.small??``,e.meta.box))t.box(n.x,n.y,n.w+2,n.d+2,n.a,512)}function*Zm(t,r,a,o){let s=e(41),c=Om(t.small??``,t.meta.box),{homes:l,ground:u,plant:d}=a;Xm(t,r);let f=0;for(let e of c){if(f++%400==399&&(yield),r.get(e.x,e.y)&4&&!t.islands.some(t=>i(e.x,e.y,t)))continue;let c=e.w*e.d,p=qm(e.x,e.y),m=Rd(e.x,e.y)&&e.kind!==5,h=0,g=99;for(let t=0;t<4;t++){let n=(t%2?e.d:e.w)/2,i=Math.cos(e.a+t*Math.PI/2),a=Math.sin(e.a+t*Math.PI/2);for(let o=2;o<30;o+=4)if(r.get(e.x+i*(n+o),e.y+a*(n+o))&1){o<g&&(g=o,h=t);break}}if(e.kind===5){l.add(Rm,e.x,e.y,.5,e.a,e.w,e.d,7,0xd9d3c6,Q(s,[0xfaf5ea,0xc8553d,4157327,6130278]));continue}if(e.kind===3){l.add(Vm,e.x,e.y,0,0,e.w/2,e.w/2,9,0xe9e4d8,0xd2ccbf);continue}if(e.kind===4){let t=Q(s,[0xf7f1e3,0xc48368,0xd9c7a8]),n=Q(s,[7306118,9071186]);l.add(jm,e.x,e.y,0,e.a,e.w,e.d,9.5,t,n,0xfaf5ea);let r=e.w/2-2,i=h===2?-1:1;l.add(Lm,e.x+Math.cos(e.a)*r*i,e.y+Math.sin(e.a)*r*i,0,e.a,5.2,5.2,19,t,n);continue}if(!r.free(e.x,e.y,e.w+2,e.d+2,e.a,2048))continue;let _=!m&&!(r.get(e.x,e.y)&296);if(_){let t=Math.floor(p*3),i=h%2?1:0,a=e.w+(i?9:24),o=e.d+(i?24:9),s=r.free(e.x,e.y,a,o,e.a,n);u.add(zm,e.x,e.y,.26+t*.05,e.a,s?a:e.w+2,s?o:e.d+2,1,Gm[t])}if(e.kind===1){s()<.5?l.add(Mm,e.x,e.y,0,e.a,e.w,e.d,3.4,Q(s,Hm),Q(s,Wm),0xf5ead2):l.add(Pm,e.x,e.y,0,e.a,e.w,e.d,3.6,Q(s,Hm),0xcfc7b8,0xe9dfca);continue}if(m||e.kind===2||e.w/e.d>2.7||c>215){let t=s()<.6,n=m?6+s()*4:7.5+s()*4.5;l.add(Pm,e.x,e.y,0,e.a,e.w,e.d,n,t?Q(s,Um):Q(s,Hm),Q(s,[0xd8d0c2,0xc9c2b6,0xe4dccb,0xb9b3aa]),0xf2e8d6);for(let t=0;t<2;t++)a.fine.add(hp,e.x+(s()-.5)*e.w*.6,e.y+(s()-.5)*e.d*.4,n+.3,e.a,2,1.6,1.5,0xdad7cf);continue}let v=5.2+(c>80?1.8:.4)+s()*1.8,y=Q(s,p<.25?Um:Hm),b=Wm[Math.floor(p*7.3%1*5+s()*6)%Wm.length],x=s(),S=e.w/e.d<1.25&&s()<.5?Math.PI/2:0,C=S?e.d:e.w,w=S?e.w:e.d;if(l.add(x<.36?jm:x<.66?Mm:x<.9?Nm:Pm,e.x,e.y,0,e.a+S,C,w,x<.9?v:v+1.5,y,b,0xfaf5ea),x<.5&&s()<.4){let t=(s()-.5)*C*.6,n=Math.cos(e.a+S),r=Math.sin(e.a+S);l.add(gp,e.x+n*t,e.y+r*t,v,e.a,1.1,1.1,v*.75,0xa9614f)}if(g<30){let t=e.a+h*Math.PI/2,n=(h%2?e.d:e.w)/2,i=h%2?e.w:e.d,a=Math.cos(t),c=Math.sin(t);if(s()<.45&&l.add(Im,e.x+a*n,e.y+c*n,0,t-Math.PI/2,i*(.4+s()*.45),2.2,2.6,0xf5ead2,b),_){let l=i/2+1.6,d=e.x+a*(n+g/2)-c*l,f=e.y+c*(n+g/2)+a*l;!(r.get(d,f)&514)&&r.free(d,f,g+n,3,t,2048)&&(u.add(Bm,d,f,.45,t,g+n,2.8,1,0xe2d8c6),s()<.3&&o.add(d,f,.5,t+1.571,1,.99,s()))}}if(!_)continue;let T=e.a+h*Math.PI/2+Math.PI,E=(h%2?e.d:e.w)/2;for(let t=0;t<2;t++){if(s()<.68)continue;let t=E+4+s()*7,n=(s()-.5)*14,i=e.x+Math.cos(T)*t-Math.sin(T)*n,a=e.y+Math.sin(T)*t+Math.cos(T)*n;r.get(i,a)&(Km|1)||(r.box(i,a,4,4,0,512),s()<.7?Ym(d,s,i,a,.85):d.add(tp,i,a,.3,s()*6,1.1,1.1,1,Jm(s)))}if(s()<.02)u.add(Bm,e.x+Math.cos(T)*(E+6),e.y+Math.sin(T)*(E+6),.5,e.a,7,4,1,8176852);else if(s()<.16){let t=E+5;d.add(gp,e.x+Math.cos(T)*t,e.y+Math.sin(T)*t,0,T+1.571,10,1.1,1.3,8363878)}}t.tanks?.forEach((e,t,n)=>{t%3==0&&l.add(Vm,n[t],n[t+1],0,0,n[t+2],n[t+2],11,0xe9e4d8,0xd2ccbf)})}function Qm(e,t,n,r,i,a,o){let{homes:s,ground:c,plant:l}=t,u=qm(n,r),d=Math.cos(i),f=Math.sin(i),p=(e,t)=>[n+e*d-t*f,r+e*f+t*d],m=Math.min(a-4,10+e()*5),h=8+e()*3,g=5.2+e()*1.8,_=Q(e,u<.25?Um:Hm),v=Wm[Math.floor(u*7.3%1*5+e()*6)%Wm.length],y=e();c.add(zm,n,r,.3+Math.floor(u*3)*.05,i,a,o,1,Gm[Math.floor(u*3)]);let[b,x]=p((e()-.5)*2,-o*.08);s.add(y<.45?jm:y<.75?Mm:Nm,b,x,0,i,m,h,g,_,v,0xfaf5ea),e()<.45&&s.add(Im,b+h/2*f,x-h/2*d,0,i,m*.6,2.2,2.6,0xf5ead2,v);for(let t of[o*.36,-o*.38])e()<.6&&Ym(l,e,...p((e()-.5)*(a-4),t),.85)}function $m(t,n,r,i,a){let o=e(77),{ground:s,plant:c}=r,l=(e,t,r)=>[14,20].some(i=>(n.get(e-Math.sin(r)*i,t+Math.cos(r)*i)|n.get(e+Math.sin(r)*i,t-Math.cos(r)*i))&514);for(let e of[`minor`,`mid`])for(let r of t.roads[e]){if(r.b||r.w<6)continue;let t=r.w*1.15/2;for(let d of[-1,1]){for(let e of u(r.p,20,d*(t+1.7)))n.get(e.x,e.y)&286||!n.free(e.x,e.y,21,3,e.a,2048)||!l(e.x,e.y,e.a)||s.add(Bm,e.x,e.y,.6,e.a,20.4,2.2,1,0xf1e8d6);for(let e of u(r.p,17,d*(t+3.4)))o()<.5&&o()<a&&!Rd(e.x,e.y)&&l(e.x,e.y,e.a)&&!(n.get(e.x,e.y)&(Km|9))&&(n.box(e.x,e.y,5,5,0,512),Ym(c,o,e.x,e.y,.95,2.1));if(r.w<9&&!(n.get(r.p[0],r.p[1])&8))for(let a of u(r.p,46,d*(t-1.35),34))l(a.x,a.y,a.a)&&n.free(a.x,a.y,40,3,a.a,2048)&&i.add(a.x,a.y,1.1,a.a,5,e===`mid`?.3:.55,o(),!0)}}}function eh(t,n,r){let a=e(64),{ground:o}=r,s=(e,t,n,r,i,a,s,c)=>o.add(e,t,n,.6+r*.06,i,a,s,1,c);for(let e of t.green){let t=Math.abs(c(e[0])),r=l(e[0]);if(t<5200||t>9e4||r.d<62||n.get(r.x,r.y)&8||![60,110,160].some(e=>[0,1.57,3.14,4.71].some(t=>n.get(r.x+Math.cos(t)*e,r.y+Math.sin(t)*e)&512))||!n.free(r.x,r.y,70,62,r.a,Km|129))continue;let o=Math.cos(r.a),u=Math.sin(r.a),d=(e,t)=>[r.x+e*o-t*u,r.y+e*u+t*o];if([[0,0],[28,24],[28,-40],[-42,24],[-42,-40]].every(([t,n])=>i(...d(t,n),e))){s(th,...d(-8,-8),1,0,34,34,0x9fb072),s(zm,...d(-16,-16),2,r.a,27,27,0xd9b98a),s(zm,...d(-13,-13),3,r.a,16,16,0x9fb072);for(let[e,t]of[[-5,-13],[-13,-5]])s(zm,...d(e*1.2-8,t*1.2-8),4,r.a,e>t?46:.5,e>t?.5:46,0xfdfaf2);if(n.box(r.x-8*o+8*u,r.y-8*u-8*o,72,72,r.a,512),r.w>130&&a()<.8)for(let e of[0,1]){let[t,i]=d(56+e*17,0);n.free(t,i,15,28,r.a,Km|1)&&(s(zm,t,i,1,r.a,15,28,0xb5795c),s(zm,t,i,2,r.a,11,24,7315376),s(zm,t,i,3,r.a,11,.4,0xfdfaf2),n.box(t,i,18,30,r.a,512))}}}}var th=X(e=>{e.color(Y,1).disc(0,0,1,0,24)});function nh(t,n,r,a,o){let s=e(5),{plant:c}=a,[u,d,f,p]=t.meta.box,m=(e,t)=>Math.sin(e/61+1.7*Math.sin(t/83))+Math.sin(t/47-1.3*Math.sin(e/71)),h=qd(t),g=(e,n)=>h(e,n)||(t.terminals??[]).some(t=>i(e,n,[t.p]));for(let e of t.islands)if(e[0][0]<1500&&e[0].length>200){let t=l(e[0]),r=Math.hypot(t.w,t.d)/2;for(let a=t.x-r;a<t.x+r;a+=22)for(let l=t.y-r;l<t.y+r;l+=22){let t=a+(s()-.5)*20,r=l+(s()-.5)*20,u=m(t*.5,r*.5);s()<(u>.5?.55:u>-.5?.16:.03)*o&&i(t,r,e)&&Math.hypot(t+100,r+2918)>40&&!(n.get(t,r)&3)&&Ym(c,s,t,r,1.15,4)}}for(let e=u+5;e<f;e+=13)for(let t=d+5;t<p;t+=13){if(n.get(e,t)&(Km|1))continue;let i=e+(s()-.5)*11,a=t+(s()-.5)*11,l=n.get(i,a),u=s();if(u>.7||!(l&200)&&g(i,a)||l&(Km|1)||r.get(i,a)&1024)continue;let d=m(i,a);if(!(l&128||g(i,a))){if(l&64){let e=m(i*.23+40,a*.23),t=d*.45+e*.75;u<(t>.3?.68:t>-.25?.22:.035)*o&&Ym(c,s,i,a,1.3,4)}else l&8?u<(d>.5?.5:d>-.6?.2:.07)*o&&Ym(c,s,i,a,1.15,4):u<(d>.9?.14:.02)*o&&Ym(c,s,i,a,.95,3.2)}}}var rh=2.95,ih=6.8,ah=5.6,oh=[[.12,0],[.8,1],[1.3,2],[1.7,3]],sh=[3,0,2,1],ch=class{spot=[];size=[];count=0;add(e,t,n,r,i,a,o,s=!1){this.count+=i*a,this.spot.push(e,t,n,r),this.size.push(i*(s?ih:rh)/2,(s?2.9:ah)/2,(Math.round(o*997)+1+a*.999)*(s?-1:1))}build(){let e=(e,t)=>new ri(new Float32Array(sh.map(e=>oh[e]).flatMap(e=>[[-1,-1],[1,-1],[1,1],[-1,1]].flatMap(([n,r])=>t(n,r,e)))),e),t={position:e(3,(e,t,n)=>[e,n[0],t]),normal:e(3,()=>[0,1,0]),color:e(3,()=>[1,1,1]),kind:e(1,()=>[8]),lay:e(1,(e,t,n)=>[n[1]])},n=new ri(new Uint16Array(oh.flatMap((e,t)=>[0,1,2,0,2,3].map(e=>e+4*t))),1),r=lh(),i=new Map,{spot:a,size:o}=this;for(let e=0;e<a.length/4;e++){let t=Math.floor(a[4*e]/1700)*8+Math.floor(a[4*e+1]/2e3),n=i.get(t);n||i.set(t,n=[]),n.push(e)}return[...i.values()].map(e=>{let i=new ss,s=new ui;for(let[e,n]of Object.entries(t))i.setAttribute(e,n);i.setIndex(n),i.setAttribute(`spot`,new Xi(new Float32Array(e.flatMap(e=>a.slice(4*e,4*e+4))),4)),i.setAttribute(`size`,new Xi(new Float32Array(e.flatMap(e=>o.slice(3*e,3*e+3))),3)),i.instanceCount=e.length,i.boundingSphere=s.setFromPoints(e.map(e=>new K(a[4*e],a[4*e+2],-a[4*e+1]))),s.radius+=60;let c=new Ki(i,r);return c.receiveShadow=!0,c})}};function lh(){let e=dd(!1),t=e.onBeforeCompile;return e.customProgramCacheKey=()=>`rows`,e.onBeforeCompile=(n,r)=>{t.call(e,n,r),n.vertexShader=n.vertexShader.replace(`#include <common>`,`#include <common>
attribute vec4 spot; attribute vec3 size; attribute float lay; varying vec3 vRow; varying float vLay;`).replace(`#include <begin_vertex>`,`float ca = cos(spot.w), sa = sin(spot.w); vec2 at = position.xz * size.xy;
vec3 here = vec3(spot.x + at.x * ca - at.y * sa, spot.z + position.y, -(spot.y + at.x * sa + at.y * ca));
vRow = vec3(at.x + size.x, at.y, size.z); vLay = lay;
#include <begin_vertex>
transformed = here;`).replace(`vec4(position, 1.0)`,`vec4(here, 1.0)`).replace(`? position.xz`,`? here.xz`),n.fragmentShader=n.fragmentShader.replace(`#include <common>`,`#include <common>
varying vec3 vRow; varying float vLay;
float carHash(vec2 p){ p = fract(p * vec2(0.1731, 0.3137)); p += dot(p, p.yx + 23.19); return fract((p.x + p.y) * p.x); }`).replace(`#include <map_fragment>`,`{
  // Far away, several stalls share one color, so the rows do not sparkle.
  bool curb = vRow.z < 0.0; float z = abs(vRow.z), pitch = curb ? ${ih.toFixed(2)} : ${rh.toFixed(2)};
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
}`)},e}function uh(e,t,n,r,i,a){let o=l(t[0]),s=Math.cos(o.a),c=Math.sin(o.a);for(let t=-o.d/2+ah/2+1,l=0;t<o.d/2-ah/2;t+=l%2?12:5.8999999999999995,l++){let l=0,u=0;for(let d=-o.w/2+1;d<o.w/2+rh;d+=rh){let f=e=>r(o.x+d*s-(t+e)*c,o.y+d*c+(t+e)*s);if(d<o.w/2-1&&f(-2.8)&&f(ah/2)&&l<34)l||(u=d),l++;else{if(l>2){let r=u+(l-1)*rh/2,d=Math.max(.12,Math.min(.97,a+(i()-.5)*.5));e.add(o.x+r*s-t*c,o.y+r*c+t*s,n,o.a,l,d,i())}l=0}}}}function dh(t,n,r){let a=e(13);for(let e of t.lots)Math.abs(c(e[0]))<500||uh(r,e,1,(e,t)=>{let r=n.get(e,t);return!!(r&32)&&!(r&263)},a,Rd(e[0][0],e[0][1],200)?.74:.35+a()*.45);for(let e of t.buildings)e.k===`parking`&&Math.abs(c(e.p[0]))>1500&&uh(r,e.p,e.h*1.5+.1,(t,n)=>i(t,n,e.p)&&s(t,n,e.p)>2.5,a,.6)}function fh(e){let t=e.buildings.filter(e=>e.k===`terminal`).map(e=>e.p),n=[],r=(e,n)=>Math.min(...t.map(t=>s(e,n,t)));for(let t of e.stands){let e=t.length;if(e<4||Math.hypot(t[0]-t[e-2],t[1]-t[e-1])<12)continue;let i=r(t[0],t[1]),a=r(t[e-2],t[e-1]),o=i<a,s=Math.min(i,a);if(s>62)continue;let[c,l,u,d]=o?[t[0],t[1],t[2],t[3]]:[t[e-2],t[e-1],t[e-4],t[e-3]],f=Math.hypot(c-u,l-d)||1;n.push({x:c,y:l,ux:(c-u)/f,uy:(l-d)/f,gap:s})}return n}function ph(e,t,n,r=0){let i=t-e.x,a=n-e.y,o=i*e.ux+a*e.uy,s=Math.abs(i*-e.uy+a*e.ux);return o<5+r&&o>-48-r&&s<(o>-9+r?3.4:19.5)+r}var mh=(e,t,n)=>{e.color(3092787,8).box(0,0,t,n,0,.6)},hh=4016724,gh=(e,t,n,r,i)=>{e.color(hh,8),Z(e,[[-t,n,r],[t,n,r],[t,n,i],[-t,n,i]],[0,1,0])},_h=X(e=>{mh(e,2,3.4),e.color(Y,8).box(0,0,1.9,3.8,.5,1.2),e.color(hh,8).walls([[-.8,-1.4,.8,-1.4,.8,-.2,-.8,-.2]],1.2,1.95),e.color(Y,8).flat([[-.86,-1.46,.86,-1.46,.86,-.14,-.86,-.14]],1.95)}),vh=X(e=>{mh(e,1.4,2.6),e.color(0xc9ccca,8).box(0,0,1.8,3.2,.6,1),e.color(Y,8).box(0,0,1.6,2.9,1,2.2)}),yh=X(e=>{e.color(7239031,8).box(0,0,2.6,3.6,.4,.8),e.color(Y,8).box(0,0,2.2,3,.8,2.5)}),bh=X(e=>{mh(e,1.8,4),e.color(Y,8).box(.1,0,2,5,.6,1.1),e.color(3816768,8),Z(e,[[-.7,-3.6,.9],[.5,-3.6,.9],[.5,4.2,3.2],[-.7,4.2,3.2]],[0,-1,2]),e.color(0xd9d3c6,8);for(let t of[-.72,.52])Z(e,[[t,-3.6,.5],[t,-3.6,1.1],[t,4.2,3.4],[t,4.2,2.8]],[Math.sign(t),0,0])}),xh=X(e=>{mh(e,2.2,8.4),e.color(0xeef0ec,8);for(let t=0;t<6;t++){let n=t/6*3.1416,r=(t+1)/6*3.1416;Z(e,[[1.3*Math.cos(n),-4.4,1.9+1.3*Math.sin(n)],[1.3*Math.cos(n),2.4,1.9+1.3*Math.sin(n)],[1.3*Math.cos(r),2.4,1.9+1.3*Math.sin(r)],[1.3*Math.cos(r),-4.4,1.9+1.3*Math.sin(r)]],[Math.cos((n+r)/2),0,Math.sin((n+r)/2)])}e.box(0,-1,2.5,6.8,.7,1.9).color(Y,8).box(0,3.6,2.4,2,.6,2.9),gh(e,1.05,4.62,1.8,2.7)}),Sh=X(e=>{mh(e,2.2,8),e.color(Y,8).box(0,3.3,2.4,1.8,.6,2.6),gh(e,1.05,4.22,1.6,2.4),e.color(0xf6f3ea,8).box(0,-1,2.6,6,2.4,5),e.color(9278100,8).box(0,-1,.4,5.4,.7,2.4).box(0,2.4,2,1.4,2.4,2.6)}),Ch=X(e=>lp(e,Y)),wh=X(e=>{e.color(0xe8641f,8).prism(0,0,.45,0,1.1,4,.08)},null),Th=X(e=>{mh(e,2.4,7.4),e.color(0xc8352b,8).box(0,0,2.6,8.6,.6,2.6),gh(e,1.15,4.32,1.6,2.45),e.color(0xf6f3ea,8).box(0,-.6,2.3,6.6,2.6,3).color(9278100,8).box(0,-.4,.9,8,3,3.5)}),Eh=X(e=>{e.color(Y,2).flat([[-.5,-.5,.5,-.5,.5,.5,-.5,.5]],0)}),Dh=X(e=>{e.color(0xb5b9b8,8).prism(0,0,.5,0,34,5,.25),e.color(0xe9e4d8,8).box(0,0,6,1.2,33,34.2).box(0,0,1.2,6,33.2,34)}),Oh=[0xf2c230,0xf6f3ea,4155020,0xe8a23c,0xdfe0dd];function kh(t,n,r,o){let l=e(505),{ground:d}=r,f=r.fine,p=fh(t),m=t.buildings.filter(e=>e.k===`terminal`).map(e=>e.p),h=[],g=Mh(t,n),_=(e,r,o)=>Ah(n,e,r)&&!p.some(t=>Math.abs(t.x-e)<60&&Math.abs(t.y-r)<60&&ph(t,e,r,o*.75))&&!t.bridges.some(t=>Math.abs(t[0]-e)<90&&Math.abs(t[1]-r)<90&&a(e,r,t).d<o+2.6)&&!g.some(t=>Math.abs(t[0]-e)<900&&a(e,r,t).d<o+2.4)&&!m.some(t=>i(e,r,t)||s(e,r,t)<o+.8)&&!h.some(t=>Math.hypot(t[0]-e,t[1]-r)<t[2]+o);for(let e of g)d.draw(e[0],e[1],t=>{let n=e.filter((t,n)=>n%6<2||n>e.length-3);t.color(0xc5beb1,2).ribbon(n,5.4,1.29).color(0xf6f1e6,8);for(let e of[-2.7,2.7])t.ribbon(mf(n,e),.45,1.3)});for(let e of p){let t=Math.atan2(e.uy,e.ux)-Math.PI/2,n=(t,n)=>[e.x+e.ux*t-e.uy*n,e.y+e.uy*t+e.ux*n],r=(e,r,i,a,s,c=0)=>{let[u,d]=n(r,i);return l()>o||!_(u,d,s)?!1:(h.push([u,d,s]),f.add(e,u,d,1.15,t+a,1.2,1.2,1.2,c),!0)};d.add(Eh,...n(1,0),1.34,t,5,.6,1,0xfaf5ea);for(let e of[-1,1])if(l()<.8){let[r,i]=n(-2,e*13);_(r,i,3)&&(d.add(Eh,r,i,1.31,t,7.4,10,1,0xf3efe4),d.add(Eh,r,i,1.35,t,6.8,9.4,1,0xb9b7b2))}let i=l()<.5?1:-1;if(l()<.8&&r(_h,10.5,0,Math.PI,2,0xf6f3ea),l()<.8&&r(bh,-1,i*10,-i*.15,3,Q(l,Oh)),l()<.75){let e=i*(13.6+l()*2),t=2+l()*2;if(r(_h,t+4.5,e,0,2,Q(l,Oh)))for(let n=0;n<3;n++)r(vh,t-n*4.2,e,0,1.7,Q(l,[5208680,4155020,0xb9bec0]))}if(l()<.5&&r(l()<.5?Sh:Ch,1,-i*(11+l()*3),l()<.3?1.571:0,3.2,Q(l,[0xf6f3ea,4155020,0xe8a23c])),l()<.4&&r(xh,5+l()*4,-i*(17+l()*3),1.571,4,Q(l,[0xc8553d,4155020,0xf2c230])),l()<.6)for(let e=0;e<3;e++)r(yh,14,-i*(6+e*4.4),0,1.6,Q(l,[0xdfe0dd,0xb9bec0,0xd8cbb0]));for(let e of[-4.4,4.4])r(wh,4,e,0,.5);for(let e of[-1,1])r(wh,-12,e*22,0,.5)}for(let e of m)for(let t of u([...e[0],e[0][0],e[0][1]],62,c(e[0])>0?-6:6))_(t.x,t.y,1.4)&&(f.add(Dh,t.x,t.y,.8,t.a,1),h.push([t.x,t.y,2]));for(let e of t.apron)for(let n of u(e[0],46,c(e[0])>0?9:-9)){if(l()>.5*o||!_(n.x,n.y,6)||t.stands.some(e=>Math.abs(e[0]-n.x)<120&&a(n.x,n.y,e).d<24)||t.taxi.some(e=>a(n.x,n.y,e).d<34))continue;let e=l();if(e<.4)for(let e=0;e<4;e++)f.add(yh,n.x+Math.cos(n.a)*e*4,n.y+Math.sin(n.a)*e*4,1.1,n.a,1.2,1.2,1.2,Q(l,[0xdfe0dd,0xb9bec0,4155020,0xd8cbb0]));else e<.55?f.add(Th,n.x,n.y,1.1,n.a,1.2):e<.8?f.add(Ch,n.x,n.y,1.1,n.a,1.2,1.2,1.2,Q(l,Oh)):f.add(xh,n.x,n.y,1.1,n.a,1.2,1.2,1.2,Q(l,[0xc8553d,0xf2c230]))}}var Ah=(e,t,n)=>!(e.get(t,n)&7)&&(!!(e.get(t,n)&256)||[[18,0],[-18,0],[0,18],[0,-18]].some(([r,i])=>e.get(t+r,n+i)&256)),jh=new WeakMap;function Mh(e,t){let n=jh.get(e);if(n)return n;let r=e.buildings.filter(e=>e.k===`terminal`).map(e=>e.p),a=fh(e),o=[],l=(e,n)=>Ah(t,e,n)&&!r.some(t=>i(e,n,t)||s(e,n,t)<5.8)&&!a.some(t=>Math.abs(t.x-e)<60&&Math.abs(t.y-n)<60&&ph(t,e,n,1.5));for(let e of r){let t=[...e[0],e[0][0],e[0][1]],n=[],r=()=>{if(n.length>18){let e=n;for(let t=0;t<3;t++)e=e.map((t,n)=>n<2||n>=e.length-2?t:(e[n-2]+2*t+e[n+2])/4);o.push(e)}n=[]};for(let i of u(t,5,c(e[0])>0?-8.5:8.5)){if(!l(i.x,i.y)){r();continue}let e=n.length;e&&Math.hypot(i.x-n[e-2],i.y-n[e-1])>16&&r(),n.push(i.x,i.y)}r()}return jh.set(e,o),o}var Nh={type:`change`},Ph={type:`start`},Fh={type:`end`},Ih=new Ni,Lh=new Ei,Rh=Math.cos(70*_n.DEG2RAD),zh=new K,Bh=2*Math.PI,Vh={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},Hh=1e-6,Uh=class extends ks{constructor(e,t=null){super(e,t),this.state=Vh.NONE,this.target=new K,this.cursor=new K,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.keyRotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:`ArrowLeft`,UP:`ArrowUp`,RIGHT:`ArrowRight`,BOTTOM:`ArrowDown`},this.mouseButtons={LEFT:L.ROTATE,MIDDLE:L.DOLLY,RIGHT:L.PAN},this.touches={ONE:oe.ROTATE,TWO:oe.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._cursorStyle=`auto`,this._domElementKeyEvents=null,this._lastPosition=new K,this._lastQuaternion=new vn,this._lastTargetPosition=new K,this._quat=new vn().setFromUnitVectors(e.up,new K(0,1,0)),this._quatInverse=this._quat.clone().invert(),this._spherical=new Os,this._sphericalDelta=new Os,this._scale=1,this._panOffset=new K,this._rotateStart=new G,this._rotateEnd=new G,this._rotateDelta=new G,this._panStart=new G,this._panEnd=new G,this._panDelta=new G,this._dollyStart=new G,this._dollyEnd=new G,this._dollyDelta=new G,this._dollyDirection=new K,this._mouse=new G,this._performCursorZoom=!1,this._pointers=[],this._pointerPositions={},this._controlActive=!1,this._onPointerMove=Gh.bind(this),this._onPointerDown=Wh.bind(this),this._onPointerUp=Kh.bind(this),this._onContextMenu=$h.bind(this),this._onMouseWheel=Yh.bind(this),this._onKeyDown=Xh.bind(this),this._onTouchStart=Zh.bind(this),this._onTouchMove=Qh.bind(this),this._onMouseDown=qh.bind(this),this._onMouseMove=Jh.bind(this),this._interceptControlDown=eg.bind(this),this._interceptControlUp=tg.bind(this),this.domElement!==null&&this.connect(this.domElement),this.update()}set cursorStyle(e){this._cursorStyle=e,e===`grab`?this.domElement.style.cursor=`grab`:this.domElement.style.cursor=`auto`}get cursorStyle(){return this._cursorStyle}connect(e){super.connect(e),this.domElement.addEventListener(`pointerdown`,this._onPointerDown),this.domElement.addEventListener(`pointercancel`,this._onPointerUp),this.domElement.addEventListener(`contextmenu`,this._onContextMenu),this.domElement.addEventListener(`wheel`,this._onMouseWheel,{passive:!1}),this.domElement.ownerDocument.addEventListener(`keydown`,this._interceptControlDown,{passive:!0,capture:!0}),this.domElement.style.touchAction=`none`}disconnect(){this.state=Vh.NONE,this.domElement.removeEventListener(`pointerdown`,this._onPointerDown),this.domElement.ownerDocument.removeEventListener(`pointermove`,this._onPointerMove),this.domElement.ownerDocument.removeEventListener(`pointerup`,this._onPointerUp),this.domElement.removeEventListener(`pointercancel`,this._onPointerUp),this.domElement.removeEventListener(`wheel`,this._onMouseWheel),this.domElement.removeEventListener(`contextmenu`,this._onContextMenu),this.stopListenToKeyEvents(),this.domElement.ownerDocument.removeEventListener(`keydown`,this._interceptControlDown,{capture:!0}),this.domElement.ownerDocument.removeEventListener(`keyup`,this._interceptControlUp,{capture:!0}),this._controlActive=!1,this._pointers.length=0,this._pointerPositions={},this.domElement.style.touchAction=``,this.domElement.style.cursor=`auto`}dispose(){this.disconnect()}getPolarAngle(){return this._spherical.phi}getAzimuthalAngle(){return this._spherical.theta}getDistance(){return this.object.position.distanceTo(this.target)}listenToKeyEvents(e){e.addEventListener(`keydown`,this._onKeyDown),this._domElementKeyEvents=e}stopListenToKeyEvents(){this._domElementKeyEvents!==null&&(this._domElementKeyEvents.removeEventListener(`keydown`,this._onKeyDown),this._domElementKeyEvents=null)}saveState(){this.target0.copy(this.target),this.position0.copy(this.object.position),this.zoom0=this.object.zoom}reset(){this.target.copy(this.target0),this.object.position.copy(this.position0),this.object.zoom=this.zoom0,this.object.updateProjectionMatrix(),this.dispatchEvent(Nh),this.update(),this.state=Vh.NONE}pan(e,t){this._pan(e,t),this.update()}dollyIn(e){this._dollyIn(e),this.update()}dollyOut(e){this._dollyOut(e),this.update()}rotateLeft(e){this._rotateLeft(e),this.update()}rotateUp(e){this._rotateUp(e),this.update()}update(e=null){let t=this.object.position;zh.copy(t).sub(this.target),zh.applyQuaternion(this._quat),this._spherical.setFromVector3(zh),this.autoRotate&&this.state===Vh.NONE&&this._rotateLeft(this._getAutoRotationAngle(e)),this.enableDamping?(this._spherical.theta+=this._sphericalDelta.theta*this.dampingFactor,this._spherical.phi+=this._sphericalDelta.phi*this.dampingFactor):(this._spherical.theta+=this._sphericalDelta.theta,this._spherical.phi+=this._sphericalDelta.phi);let n=this.minAzimuthAngle,r=this.maxAzimuthAngle;isFinite(n)&&isFinite(r)&&(n<-Math.PI?n+=Bh:n>Math.PI&&(n-=Bh),r<-Math.PI?r+=Bh:r>Math.PI&&(r-=Bh),n<=r?this._spherical.theta=Math.max(n,Math.min(r,this._spherical.theta)):this._spherical.theta=this._spherical.theta>(n+r)/2?Math.max(n,this._spherical.theta):Math.min(r,this._spherical.theta)),this._spherical.phi=Math.max(this.minPolarAngle,Math.min(this.maxPolarAngle,this._spherical.phi)),this._spherical.makeSafe(),this.enableDamping===!0?this.target.addScaledVector(this._panOffset,this.dampingFactor):this.target.add(this._panOffset),this.target.sub(this.cursor),this.target.clampLength(this.minTargetRadius,this.maxTargetRadius),this.target.add(this.cursor);let i=!1;if(this.zoomToCursor&&this._performCursorZoom||this.object.isOrthographicCamera)this._spherical.radius=this._clampDistance(this._spherical.radius);else{let e=this._spherical.radius;this._spherical.radius=this._clampDistance(this._spherical.radius*this._scale),i=e!=this._spherical.radius}if(zh.setFromSpherical(this._spherical),zh.applyQuaternion(this._quatInverse),t.copy(this.target).add(zh),this.object.lookAt(this.target),this.enableDamping===!0?(this._sphericalDelta.theta*=1-this.dampingFactor,this._sphericalDelta.phi*=1-this.dampingFactor,this._panOffset.multiplyScalar(1-this.dampingFactor)):(this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0)),this.zoomToCursor&&this._performCursorZoom){let e=null;if(this.object.isPerspectiveCamera){let t=zh.length();e=this._clampDistance(t*this._scale);let n=t-e;this.object.position.addScaledVector(this._dollyDirection,n),this.object.updateMatrixWorld(),i=!!n}else if(this.object.isOrthographicCamera){let t=new K(this._mouse.x,this._mouse.y,0);t.unproject(this.object);let n=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),this.object.updateProjectionMatrix(),i=n!==this.object.zoom;let r=new K(this._mouse.x,this._mouse.y,0);r.unproject(this.object),this.object.position.sub(r).add(t),this.object.updateMatrixWorld(),e=zh.length()}else console.warn(`WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled.`),this.zoomToCursor=!1;e!==null&&(this.screenSpacePanning?this.target.set(0,0,-1).transformDirection(this.object.matrix).multiplyScalar(e).add(this.object.position):(Ih.origin.copy(this.object.position),Ih.direction.set(0,0,-1).transformDirection(this.object.matrix),Math.abs(this.object.up.dot(Ih.direction))<Rh?this.object.lookAt(this.target):(Lh.setFromNormalAndCoplanarPoint(this.object.up,this.target),Ih.intersectPlane(Lh,this.target))))}else if(this.object.isOrthographicCamera){let e=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),e!==this.object.zoom&&(this.object.updateProjectionMatrix(),i=!0)}return this._scale=1,this._performCursorZoom=!1,i||this._lastPosition.distanceToSquared(this.object.position)>Hh||8*(1-this._lastQuaternion.dot(this.object.quaternion))>Hh||this._lastTargetPosition.distanceToSquared(this.target)>Hh?(this.dispatchEvent(Nh),this._lastPosition.copy(this.object.position),this._lastQuaternion.copy(this.object.quaternion),this._lastTargetPosition.copy(this.target),!0):!1}_getAutoRotationAngle(e){return e===null?Bh/60/60*this.autoRotateSpeed:Bh/60*this.autoRotateSpeed*e}_getZoomScale(e){let t=Math.abs(e*.01);return .95**(this.zoomSpeed*t)}_rotateLeft(e){this._sphericalDelta.theta-=e}_rotateUp(e){this._sphericalDelta.phi-=e}_panLeft(e,t){zh.setFromMatrixColumn(t,0),zh.multiplyScalar(-e),this._panOffset.add(zh)}_panUp(e,t){this.screenSpacePanning===!0?zh.setFromMatrixColumn(t,1):(zh.setFromMatrixColumn(t,0),zh.crossVectors(this.object.up,zh)),zh.multiplyScalar(e),this._panOffset.add(zh)}_pan(e,t){let n=this.domElement;if(this.object.isPerspectiveCamera){let r=this.object.position;zh.copy(r).sub(this.target);let i=zh.length();i*=Math.tan(this.object.fov/2*Math.PI/180),this._panLeft(2*e*i/n.clientHeight,this.object.matrix),this._panUp(2*t*i/n.clientHeight,this.object.matrix)}else this.object.isOrthographicCamera?(this._panLeft(e*(this.object.right-this.object.left)/this.object.zoom/n.clientWidth,this.object.matrix),this._panUp(t*(this.object.top-this.object.bottom)/this.object.zoom/n.clientHeight,this.object.matrix)):(console.warn(`WARNING: OrbitControls.js encountered an unknown camera type - pan disabled.`),this.enablePan=!1)}_dollyOut(e){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale/=e:(console.warn(`WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled.`),this.enableZoom=!1)}_dollyIn(e){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale*=e:(console.warn(`WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled.`),this.enableZoom=!1)}_updateZoomParameters(e,t){if(!this.zoomToCursor)return;this._performCursorZoom=!0;let n=this.domElement.getBoundingClientRect(),r=e-n.left,i=t-n.top,a=n.width,o=n.height;this._mouse.x=r/a*2-1,this._mouse.y=-(i/o)*2+1,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()}_clampDistance(e){return Math.max(this.minDistance,Math.min(this.maxDistance,e))}_handleMouseDownRotate(e){this._rotateStart.set(e.clientX,e.clientY)}_handleMouseDownDolly(e){this._updateZoomParameters(e.clientX,e.clientY),this._dollyStart.set(e.clientX,e.clientY)}_handleMouseDownPan(e){this._panStart.set(e.clientX,e.clientY)}_handleMouseMoveRotate(e){this._rotateEnd.set(e.clientX,e.clientY),this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let t=this.domElement;this._rotateLeft(Bh*this._rotateDelta.x/t.clientHeight),this._rotateUp(Bh*this._rotateDelta.y/t.clientHeight),this._rotateStart.copy(this._rotateEnd),this.update()}_handleMouseMoveDolly(e){this._dollyEnd.set(e.clientX,e.clientY),this._dollyDelta.subVectors(this._dollyEnd,this._dollyStart),this._dollyDelta.y>0?this._dollyOut(this._getZoomScale(this._dollyDelta.y)):this._dollyDelta.y<0&&this._dollyIn(this._getZoomScale(this._dollyDelta.y)),this._dollyStart.copy(this._dollyEnd),this.zoomToCursor&&(this._performCursorZoom=!0,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()),this.update()}_handleMouseMovePan(e){this._panEnd.set(e.clientX,e.clientY),this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd),this.update()}_handleMouseWheel(e){this._updateZoomParameters(e.clientX,e.clientY),e.deltaY<0?this._dollyIn(this._getZoomScale(e.deltaY)):e.deltaY>0&&this._dollyOut(this._getZoomScale(e.deltaY)),this.update()}_handleKeyDown(e){let t=!1;switch(e.code){case this.keys.UP:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateUp(Bh*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,this.keyPanSpeed),t=!0;break;case this.keys.BOTTOM:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateUp(-Bh*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,-this.keyPanSpeed),t=!0;break;case this.keys.LEFT:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateLeft(Bh*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(this.keyPanSpeed,0),t=!0;break;case this.keys.RIGHT:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateLeft(-Bh*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(-this.keyPanSpeed,0),t=!0}t&&(e.preventDefault(),this.update())}_handleTouchStartRotate(e){if(this._pointers.length===1)this._rotateStart.set(e.pageX,e.pageY);else{let t=this._getSecondPointerPosition(e),n=.5*(e.pageX+t.x),r=.5*(e.pageY+t.y);this._rotateStart.set(n,r)}}_handleTouchStartPan(e){if(this._pointers.length===1)this._panStart.set(e.pageX,e.pageY);else{let t=this._getSecondPointerPosition(e),n=.5*(e.pageX+t.x),r=.5*(e.pageY+t.y);this._panStart.set(n,r)}}_handleTouchStartDolly(e){let t=this._getSecondPointerPosition(e),n=e.pageX-t.x,r=e.pageY-t.y,i=Math.sqrt(n*n+r*r);this._dollyStart.set(0,i)}_handleTouchStartDollyPan(e){this.enableZoom&&this._handleTouchStartDolly(e),this.enablePan&&this._handleTouchStartPan(e)}_handleTouchStartDollyRotate(e){this.enableZoom&&this._handleTouchStartDolly(e),this.enableRotate&&this._handleTouchStartRotate(e)}_handleTouchMoveRotate(e){if(this._pointers.length==1)this._rotateEnd.set(e.pageX,e.pageY);else{let t=this._getSecondPointerPosition(e),n=.5*(e.pageX+t.x),r=.5*(e.pageY+t.y);this._rotateEnd.set(n,r)}this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let t=this.domElement;this._rotateLeft(Bh*this._rotateDelta.x/t.clientHeight),this._rotateUp(Bh*this._rotateDelta.y/t.clientHeight),this._rotateStart.copy(this._rotateEnd)}_handleTouchMovePan(e){if(this._pointers.length===1)this._panEnd.set(e.pageX,e.pageY);else{let t=this._getSecondPointerPosition(e),n=.5*(e.pageX+t.x),r=.5*(e.pageY+t.y);this._panEnd.set(n,r)}this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd)}_handleTouchMoveDolly(e){let t=this._getSecondPointerPosition(e),n=e.pageX-t.x,r=e.pageY-t.y,i=Math.sqrt(n*n+r*r);this._dollyEnd.set(0,i),this._dollyDelta.set(0,(this._dollyEnd.y/this._dollyStart.y)**+this.zoomSpeed),this._dollyOut(this._dollyDelta.y),this._dollyStart.copy(this._dollyEnd);let a=(e.pageX+t.x)*.5,o=(e.pageY+t.y)*.5;this._updateZoomParameters(a,o)}_handleTouchMoveDollyPan(e){this.enableZoom&&this._handleTouchMoveDolly(e),this.enablePan&&this._handleTouchMovePan(e)}_handleTouchMoveDollyRotate(e){this.enableZoom&&this._handleTouchMoveDolly(e),this.enableRotate&&this._handleTouchMoveRotate(e)}_addPointer(e){this._pointers.push(e.pointerId)}_removePointer(e){delete this._pointerPositions[e.pointerId];for(let t=0;t<this._pointers.length;t++)if(this._pointers[t]==e.pointerId){this._pointers.splice(t,1);return}}_isTrackingPointer(e){for(let t=0;t<this._pointers.length;t++)if(this._pointers[t]==e.pointerId)return!0;return!1}_trackPointer(e){let t=this._pointerPositions[e.pointerId];t===void 0&&(t=new G,this._pointerPositions[e.pointerId]=t),t.set(e.pageX,e.pageY)}_getSecondPointerPosition(e){let t=e.pointerId===this._pointers[0]?this._pointers[1]:this._pointers[0];return this._pointerPositions[t]}_customWheelEvent(e){let t=e.deltaMode,n={clientX:e.clientX,clientY:e.clientY,deltaY:e.deltaY};switch(t){case 1:n.deltaY*=16;break;case 2:n.deltaY*=100}return e.ctrlKey&&!this._controlActive&&(n.deltaY*=10),n}};function Wh(e){this.enabled!==!1&&(this._pointers.length===0&&(this.domElement.setPointerCapture(e.pointerId),this.domElement.ownerDocument.addEventListener(`pointermove`,this._onPointerMove),this.domElement.ownerDocument.addEventListener(`pointerup`,this._onPointerUp)),this._isTrackingPointer(e)||(this._addPointer(e),e.pointerType===`touch`?this._onTouchStart(e):this._onMouseDown(e),this._cursorStyle===`grab`&&(this.domElement.style.cursor=`grabbing`)))}function Gh(e){this.enabled!==!1&&(e.pointerType===`touch`?this._onTouchMove(e):this._onMouseMove(e))}function Kh(e){switch(this._removePointer(e),this._pointers.length){case 0:this.domElement.releasePointerCapture(e.pointerId),this.domElement.ownerDocument.removeEventListener(`pointermove`,this._onPointerMove),this.domElement.ownerDocument.removeEventListener(`pointerup`,this._onPointerUp),this.dispatchEvent(Fh),this.state=Vh.NONE,this._cursorStyle===`grab`&&(this.domElement.style.cursor=`grab`);break;case 1:let t=this._pointers[0],n=this._pointerPositions[t];this._onTouchStart({pointerId:t,pageX:n.x,pageY:n.y})}}function qh(e){let t;switch(e.button){case 0:t=this.mouseButtons.LEFT;break;case 1:t=this.mouseButtons.MIDDLE;break;case 2:t=this.mouseButtons.RIGHT;break;default:t=-1}switch(t){case L.DOLLY:if(this.enableZoom===!1)return;this._handleMouseDownDolly(e),this.state=Vh.DOLLY;break;case L.ROTATE:if(e.ctrlKey||e.metaKey||e.shiftKey){if(this.enablePan===!1)return;this._handleMouseDownPan(e),this.state=Vh.PAN}else{if(this.enableRotate===!1)return;this._handleMouseDownRotate(e),this.state=Vh.ROTATE}break;case L.PAN:if(e.ctrlKey||e.metaKey||e.shiftKey){if(this.enableRotate===!1)return;this._handleMouseDownRotate(e),this.state=Vh.ROTATE}else{if(this.enablePan===!1)return;this._handleMouseDownPan(e),this.state=Vh.PAN}break;default:this.state=Vh.NONE}this.state!==Vh.NONE&&this.dispatchEvent(Ph)}function Jh(e){switch(this.state){case Vh.ROTATE:if(this.enableRotate===!1)return;this._handleMouseMoveRotate(e);break;case Vh.DOLLY:if(this.enableZoom===!1)return;this._handleMouseMoveDolly(e);break;case Vh.PAN:if(this.enablePan===!1)return;this._handleMouseMovePan(e)}}function Yh(e){this.enabled!==!1&&this.enableZoom!==!1&&this.state===Vh.NONE&&(e.preventDefault(),this.dispatchEvent(Ph),this._handleMouseWheel(this._customWheelEvent(e)),this.dispatchEvent(Fh))}function Xh(e){this.enabled!==!1&&this._handleKeyDown(e)}function Zh(e){switch(this._trackPointer(e),this._pointers.length){case 1:switch(this.touches.ONE){case oe.ROTATE:if(this.enableRotate===!1){this.state=Vh.NONE;break}this._handleTouchStartRotate(e),this.state=Vh.TOUCH_ROTATE;break;case oe.PAN:if(this.enablePan===!1){this.state=Vh.NONE;break}this._handleTouchStartPan(e),this.state=Vh.TOUCH_PAN;break;default:this.state=Vh.NONE}break;case 2:switch(this.touches.TWO){case oe.DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchStartDollyPan(e),this.state=Vh.TOUCH_DOLLY_PAN;break;case oe.DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchStartDollyRotate(e),this.state=Vh.TOUCH_DOLLY_ROTATE;break;default:this.state=Vh.NONE}break;default:this.state=Vh.NONE}this.state!==Vh.NONE&&this.dispatchEvent(Ph)}function Qh(e){switch(this._trackPointer(e),this.state){case Vh.TOUCH_ROTATE:if(this.enableRotate===!1)return;this._handleTouchMoveRotate(e),this.update();break;case Vh.TOUCH_PAN:if(this.enablePan===!1)return;this._handleTouchMovePan(e),this.update();break;case Vh.TOUCH_DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchMoveDollyPan(e),this.update();break;case Vh.TOUCH_DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchMoveDollyRotate(e),this.update();break;default:this.state=Vh.NONE}}function $h(e){this.enabled!==!1&&e.preventDefault()}function eg(e){e.key===`Control`&&(this._controlActive=!0,this.domElement.ownerDocument.addEventListener(`keyup`,this._interceptControlUp,{passive:!0,capture:!0}))}function tg(e){e.key===`Control`&&(this._controlActive=!1,this.domElement.ownerDocument.removeEventListener(`keyup`,this._interceptControlUp,{passive:!0,capture:!0}))}var ng=new Ei,rg=new Ts,ig=new G,ag=new K,og=class extends Uh{constructor(e,t){super(e,t),this.screenSpacePanning=!1,this.mouseButtons={LEFT:L.PAN,MIDDLE:L.DOLLY,RIGHT:L.ROTATE},this.touches={ONE:oe.PAN,TWO:oe.DOLLY_ROTATE},this._panWorldStart=new K}_handleMouseDownPan(e){if(super._handleMouseDownPan(e),this._panOffset.set(0,0,0),this.screenSpacePanning===!0)return;ng.setFromNormalAndCoplanarPoint(this.object.up,this.target);let t=this.domElement.getBoundingClientRect();ig.x=(e.clientX-t.left)/t.width*2-1,ig.y=-((e.clientY-t.top)/t.height)*2+1,rg.setFromCamera(ig,this.object),rg.ray.intersectPlane(ng,this._panWorldStart)}_handleMouseMovePan(e){if(this.screenSpacePanning===!0){super._handleMouseMovePan(e);return}let t=this.domElement.getBoundingClientRect();ig.x=(e.clientX-t.left)/t.width*2-1,ig.y=-((e.clientY-t.top)/t.height)*2+1,rg.setFromCamera(ig,this.object),rg.ray.intersectPlane(ng,ag)&&(ag.sub(this._panWorldStart),this._panOffset.copy(ag).negate(),this.update())}};function sg(e,t){let n=new Jf(4,3),r=X(e=>tm(e,!0)),i=X(e=>tm(e,!1));for(let t of $d(e))n.add(Ud(t.x,t.y)===1?r:i,t.x,t.y,0,Math.atan2(t.uy,t.ux),1.3,1.3,1.25);um(e,Zd(e)).forEach((e,t)=>n.add(X(n=>{e.roro?Zp(n,0,e.k,e.waterSide):Gp(n,11+t,e.k)}),e.x,e.y,.9,e.a));let a=n.build(t);for(let e of a)e.onBeforeRender=()=>e.reset();return a}var cg=4672340,lg=9143930,ug=0xfbf7ea,dg=0xf4bd35,fg=3421757,pg=84,mg=1.4,hg=1.7;function gg(e,t){let n=Math.hypot(t.x-e.x,t.y-e.y),r=(t.x-e.x)/n,i=(t.y-e.y)/n;return{L:n,ux:r,uy:i,at:(t,n)=>[e.x+r*t+i*n,e.y+i*t-r*n]}}function _g(e,t,n,r,i,a,o){e.flat([[...t.at(n,i),...t.at(r,i),...t.at(r,a),...t.at(n,a)]],o)}function vg(e,t){let[n,r]=t.ends,i=t.widthM/2,a=gg(n,r),o=[];e.color(lg,3),_g(e,a,0,a.L,-i-10,i+10,1.21),e.color(cg,3),_g(e,a,0,a.L,-i,i,mg);for(let[t,i]of[[n,r],[r,n]])yg(e,gg(t,i),t.displacedM);e.color(ug,8);for(let t of[-i+1.5,i-1.5])_g(e,a,0,a.L,t-.9,t+.9,hg);for(let[t,a]of[[n,r],[r,n]]){let n=gg(t,a),r=t.displacedM;if(r>0){e.color(ug,8),_g(e,n,r-3,r,-i,i,hg);for(let t=25;t<r-40;t+=70)Sg(e,n,t,24)}e.color(ug,8);for(let t=0;t<6;t++)for(let i of[-1,1]){let a=i*(3+t*3.4);_g(e,n,r+6,r+52,a-1,a+1,hg)}for(let t of[-1,1])_g(e,n,r+305,r+350,t*11-3.5,t*11+3.5,hg);for(let t of[152,457,610])for(let i of[-1,1])_g(e,n,r+t,r+t+23,i*11-1.4,i*11+1.4,hg);o.push(Cg(t,n,r+88))}e.color(ug,8);for(let t=n.displacedM+125;t<a.L-r.displacedM-125;t+=61)_g(e,a,t,t+36.6,-.9,.9,hg);return o}function yg(e,t,n){let r=[[n+60,0],[n+230,.8],[n+520,1],[n+900,.35],[n+1350,0]],i=[[-12.5,0],[-7.5,.85],[-3,.5],[0,.22],[3,.5],[7.5,.85],[12.5,0]],a=e=>bf(cg,fg,e);e.color(cg,3);for(let n=1;n<r.length;n++)for(let o=1;o<i.length;o++){let[s,c]=r[n-1],[l,u]=r[n],[d,f]=i[o-1],[p,m]=i[o],h=([e,t])=>[e,1.46,-t];e.blend([h(t.at(s,p)),h(t.at(l,p)),h(t.at(l,d)),h(t.at(s,d))],[a(c*m),a(u*m),a(u*f),a(c*f)])}}function bg(e,t){let n=[];for(let r of t){let t=gg(r.ends[0],r.ends[1]),i=r.ends[0],a=(e,n)=>[(e-i.x)*t.ux+(n-i.y)*t.uy,(e-i.x)*t.uy-(n-i.y)*t.ux];for(let r of e)for(let e=2;e<r.length;e+=2){let[i,o]=a(r[e-2],r[e-1]),[s,c]=a(r[e],r[e+1]),l=Math.hypot(s-i,c-o);for(let a of[-84,pg]){if((o-a)*(c-a)>=0)continue;let u=(a-o)/(c-o),d=i+(s-i)*u;if(d<0||d>t.L||Math.abs(c-o)/l<.5)continue;let f=(c-o)*-a>0?1:-1,p={x:r[e-2]+(r[e]-r[e-2])*u,y:r[e-1]+(r[e+1]-r[e-1])*u,ux:f*(r[e]-r[e-2])/l,uy:f*(r[e+1]-r[e-1])/l};n.some(e=>Math.hypot(e.x-p.x,e.y-p.y)<30)||n.push(p)}}}return n}function xg(e,t,n,r){let i=(e,n)=>[t.x+t.ux*e-t.uy*n,t.y+t.uy*e+t.ux*n],a=(t,n,a)=>e.flat([[...i(t,n),...i(t+.75,n),...i(t+.75,a),...i(t,a)]],r);e.color(2895411,8).flat([[...i(-4.2,-n),...i(2.6,-n),...i(2.6,n),...i(-4.2,n)]],r-.05),e.color(dg,8),a(-3.6,-n,n),a(-2,-n,n);for(let e of[-.4,1.2])for(let t=-n;t<n;t+=3)a(e,t,Math.min(n,t+1.7))}function Sg(e,t,n,r){_g(e,t,n,n+r,-.8,.8,hg),e.flat([[...t.at(n+r,-4),...t.at(n+r+10,0),...t.at(n+r,4)]],hg)}function Cg(e,t,n){let r=e.id.replace(/\D/g,``),i=e.id.replace(/\d/g,``),a=document.createElement(`canvas`);a.width=128,a.height=i?256:150;let o=a.getContext(`2d`);o.fillStyle=`#fbf7ea`,o.textAlign=`center`,o.textBaseline=`middle`,o.font=`800 118px "Arial Narrow", Arial, sans-serif`,o.fillText(r,64,66,122),i&&o.fillText(i,64,192,122);let s=new ya(a);s.colorSpace=Et,s.anisotropy=4;let c=new Ki(new co(29,i?58:34),new bo({map:s,transparent:!0,depthWrite:!1})),[l,u]=t.at(n,0);return c.rotation.set(-Math.PI/2,0,Math.atan2(t.uy,t.ux)-Math.PI/2),c.position.set(l,1.75,-u),c}var wg=52*Math.PI/180,Tg=(e,t)=>e<t?2900/Math.max(.42,e/t):2900;function Eg(e,t,n,r,i=0,a=wg){let o=Math.sin(i),s=Math.cos(i),c=Math.cos(a),l=1/0,u=-1/0,d=1/0,f=-1/0;for(let[t,n]of e){let e=t*s+n*o,r=(-t*o+n*s)*c;l=Math.min(l,e),u=Math.max(u,e),d=Math.min(d,r),f=Math.max(f,r)}let p=t-r.left-r.right,m=n-r.top-r.bottom,h=Math.max((u-l)/p,(f-d)/m),g=(l+u)/2-(r.left-r.right)/2*h,_=((d+f)/2+(r.top-r.bottom)/2*h)/c;return{x:g*s-_*o,y:g*o+_*s,zoom:Tg(t,n)/n/h}}var Dg=[282,636];function Og(e,t,n){let r=Math.sin(0),i=Math.cos(0),a=Math.cos(wg),o=Eg(e,t,n,{left:Dg[0]+20,right:20,top:22,bottom:40});for(let s=1;s<=4;s++){let c=Eg(e,t,n,{left:20+Dg[0]*(1-s/8),right:20,top:22+Dg[1]*s/8,bottom:40}),l=Tg(t,n)/n/c.zoom,u=e.some(([e,o])=>t/2+((e-c.x)*i+(o-c.y)*r)/l<Dg[0]&&n/2-(-(e-c.x)*r+(o-c.y)*i)*a/l<Dg[1]);c.zoom>o.zoom&&!u&&(o=c)}return o}function kg(e,t=260){let n=[[-376,317],[-1390,909],[-1950,-450],[140,-1064],[-2500,-1300]];for(let r of $d(e))n.push([r.x-t,r.y-t],[r.x+t,r.y-t],[r.x-t,r.y+t],[r.x+t,r.y+t]);return n}function Ag(e){let t=[[-147,283],[-613,353],[140,-1064],[-1390,909]];for(let n of $d(e))n.x>0&&t.push([n.x-120,n.y],[n.x+160,n.y]);return t}var jg={x:-450,y:1850,zoom:.6},Mg=-36*Math.PI/180,Ng=40*Math.PI/180;function Pg(e,t,n,r,i){let a=Math.sin(r),o=Math.cos(r),s=Math.cos(i),c=Tg(t,n)/n/e.zoom,l=e.x*o+e.y*a,u=-e.x*a+e.y*o;return[[-1,-1],[1,-1],[1,1],[-1,1]].map(([e,r])=>{let i=l+e*t*c/2,d=u+r*n*c/2/s;return[i*o-d*a,i*a+d*o]})}function Fg(e,t,n,r,i,a,o=275){let s={...e},c=[a[0]+o,a[1]+o],l=[a[2]-o,a[3]-o];for(let e=0;e<200;e++){let e=Pg(s,t,n,r,i),a=[0,1].map(t=>{let n=Math.max(0,...e.map(e=>c[t]-e[t])),r=Math.max(0,...e.map(e=>e[t]-l[t])),i=e.map(e=>e[t]);return Math.max(...i)-Math.min(...i)>l[t]-c[t]+.5||n&&r?NaN:n-r});if(a.some(Number.isNaN))s.zoom*=1.02;else{if(Math.abs(a[0])<1&&Math.abs(a[1])<1)break;s.x+=a[0],s.y+=a[1]}}return s}function Ig(e,t,n){let r=e.meta.box;if(t<=640){let i=Eg(Ag(e),t,n,{left:8,right:8,top:120,bottom:150},Mg,Ng);return{...Fg({...i,zoom:+i.zoom},t,n,Mg,Ng,r),alt:0,az:Mg,pol:Ng}}return t<=n?{...Fg(Og(kg(e),t,n),t,n,0,wg,r),alt:0,az:0,pol:wg}:{...Fg(Eg(Pg(jg,1440,900,0,wg),t,n,{left:0,right:0,top:0,bottom:0},0,wg),t,n,0,wg,r),alt:0,az:0,pol:wg}}function Lg(e,t,n,r){let i=Math.min(340+820/Math.max(r,.3),1500);e=Math.min(n[2]-i,Math.max(n[0]+i,e)),t=Math.min(n[3]-i,Math.max(n[1]+i,t));let a=1700,o=Math.min(n[2]-a,Math.max(n[0]+a,e)),s=Math.min(n[3]-a,Math.max(n[1]+a,t)),c=Math.hypot(e-o,t-s);return c>a-i?[o+(e-o)*(a-i)/c,s+(t-s)*(a-i)/c]:[e,t]}function Rg(e,t,n,r,i,a,o,s){let c=Pg({x:e,y:t,zoom:n},r,i,a,o),l=[e,t],u=c.flatMap((n,r)=>{let i=c[(r+1)%4];return[[(n[0]+i[0])/2,(n[1]+i[1])/2],[e+(n[0]-e)*.7,t+(n[1]-t)*.7]]}),d=[0,1].map(e=>{let t=u.map(t=>t[e]);return[Math.min(...t),Math.max(...t)]}),f=Math.min(1,Math.max(0,(Math.max(...d.map(([e,t])=>t-e))-1500)/1800));return l.map((e,t)=>{let[n,r]=d[t],i=275*(1-f)-.18*(r-n)*f,a=s[t]+i,o=s[t+2]-i;return r-n>o-a?e+(a+o-n-r)/2:e+Math.max(0,a-n)-Math.max(0,r-o)})}var zg=(e,t)=>e[0]*t[0]+e[1]*t[1]+e[2]*t[2];function Bg(e){let t=Math.hypot(e[0],e[2])||1,n=[e[2]/t,0,-e[0]/t];return{x:n,y:[e[1]*n[2]-e[2]*n[1],e[2]*n[0]-e[0]*n[2],e[0]*n[1]-e[1]*n[0]]}}var Vg=250,Hg=e=>2**(Math.ceil(Math.log2(e)*3)/3);function Ug(e,t,n,r=1){let{x:i,y:a}=Bg(e),o=(e,t)=>{let n=e.map(e=>zg(e,t));return[Math.min(...n),Math.max(...n)]},s=e=>{let r=o(t,e),i=o(n,e),a=Math.max(r[0],i[0]),s=Math.min(r[1],i[1]);return s>a?[a,s]:r},c=e=>{let[t,n]=s(e),i=Hg((n-t)*1.12*r),a=i/16;return{lo:t,hi:n,size:i,mid:Math.round((t+n)/2/a)*a}},l=c(i),u=c(a),d=s(e),f=Math.floor(d[0]/400)*400-200,p=Math.ceil((d[1]+Vg/Math.max(.2,e[1]))/400)*400+200;return{near:[0,1,2].map(t=>i[t]*l.mid+a[t]*u.mid+e[t]*p),w:l.size,h:u.size,depth:p-f,key:[l.size,l.mid,u.size,u.mid,f,p].map(e=>e.toFixed(2)).join(),need:[l.lo,l.hi,u.lo,u.hi,f,p],box:[l.mid-l.size/2,l.mid+l.size/2,u.mid-u.size/2,u.mid+u.size/2,f,p]}}var Wg=[20,18,16],Gg=[7,9,19];function Kg(e){let t=Math.min(1,Math.max(0,e.night));return new q().setRGB(...Wg.map((e,n)=>(e+(Gg[n]-e)*t)/255),Et)}var $={land:0xe6d9ba,marsh:0xa3ad80,green:0x9fb072,airfield:9939800,lots:0x9c9a98,water:2786451,shallow:6269350,shore:0xe2d8c0,quayFace:6183765,apron:0xd3cbbd,apronEdge:0xf1e8d8,lane:0xbcb4a7,laneEdge:0xaba294,casing:9406329,lead:0xe9ab22,oil:0xa49a8a,quay:0xd3c4a5,taxi:6251114,worn:5198426,taxiEdge:0xbcb19d,minor:0xc3baab,mid:9277074,major:7040115,curb:0xe9dec8,dash:0xf6efdf,centre:0xe6c268,ballast:9732972,rail:5917762,guideway:0xe0583a,guideEdge:0xf4866a,pillar:0xd9cfbd},qg={terminal:0xf1eade,station:0xe0603f,parking:0xc9c2b6,hangar:9416898,tower:0xfffaf0},Jg={terminal:4165544,station:0xf4e6cf,parking:0xd6cbb9,hangar:0xdde3e4,tower:7312547},Yg={A:[0xf8f5ee,4885684],B:[0xeedfc4,4036758],C:[0xe4e6e1,3899046]},Xg=e=>e.p[0][1]>100?`C`:e.p[0][0]<-1300?`A`:`B`,Zg=[0xf6ecd9,0xe3dfd7,0xfaf4e6,0xb7aa9c,9280163,0xd98f6b,0xe6cf9f,0xc7cdb4,0xc77a5c],Qg=[0xe4cda9,0xd9d2c4,0xe9d9bd,0xcfc4b4,0xdcb995],$g=1.75,e_=.72,t_=.22,n_=1.65,r_=1.5,i_=[.55,1.6],a_=new K(0,1,0);function o_(e,t,n){let{small:r,light:i}=Wu;if(i){let t=e.getContext.bind(e);e.getContext=((e,n)=>{let r=t(e,n),i=r?.getExtension.bind(r);return r&&(r.getExtension=(e=>/multi_draw|parallel/.test(e)?null:i(e))),r}),Ps.batching_pars_vertex=Ps.batching_pars_vertex.replace(/!\s*defined\(\s*GL_ANGLE_multi_draw\s*\)/,`1`)}let a=new Hu({canvas:e,antialias:!i,stencil:!0,...!r&&{powerPreference:`low-power`}});a.setPixelRatio(i?Math.min(1.5,devicePixelRatio):Math.min(2,innerWidth<700?devicePixelRatio:Math.max(1.5,devicePixelRatio))),a.shadowMap.enabled=!i,a.shadowMap.type=1,a.shadowMap.autoUpdate=!1;let o=new wr;o.background=new q(0,0,0),td.uBox.value.set(...t.meta.box);let s=!1,c=d_(t,()=>s);o.add(c.all,f_(t));for(let e of s_)o.add(e);let l=new Wo(0xf4f5ff,0xc2ad92,1),u=new os(0xffffff,.2);o.add(l,u);let d=new as(0xfff0d6,2.75);d.castShadow=!i;let f=Math.min(a.capabilities.maxTextureSize,r?1536:4096);d.shadow.mapSize.set(f,f);let p=d.shadow.map=new zn(f,f,{format:Me}),m=p.depthTexture=new ba(f,f);m.compareFunction=515,m.minFilter=m.magFilter=pe,d.shadow.radius=innerWidth<700?1.4:2.2,o.add(d,d.target);for(let e of[l,u,d])e.layers.enableAll();let h=new rs(-1,1,1,-1,10,24e3),g=12e3,_=Ig(t,innerWidth,innerHeight);h.position.set(0,g,1);let v=()=>i?Promise.resolve():Promise.race([a.compileAsync(o,h),new Promise(e=>setTimeout(e,6e3))]),y=v(),b=new og(h,e);b.enableDamping=!0,b.dampingFactor=.12,b.zoomToCursor=!0,b.minPolarAngle=.02,b.maxPolarAngle=1.06,b.minZoom=_.zoom*.85,b.maxZoom=14,b.mouseButtons={LEFT:L.PAN,MIDDLE:L.DOLLY,RIGHT:L.ROTATE},b.touches={ONE:oe.PAN,TWO:oe.DOLLY_ROTATE};let x=[],S=!1,C=!1,w=0,T=0,E=!1,D=()=>{!S&&C&&!E&&(S=!0,requestAnimationFrame(z))},O=e=>{try{return e()}catch(e){console.error(e)}},k=matchMedia(`(prefers-reduced-motion: reduce)`).matches,A=t.meta.box,j=new K,M=new K,N=new K,P=[-40,90].flatMap(e=>[A[0],A[2]+1100].flatMap(t=>[-A[1],-A[3]].map(n=>[t,e,n]))),F=ae(40,220),I=``,ee=0,te=null,ne=!1,re=0,ie=0;function se(){h.matrix.extractBasis(j,M,N);let e=h.right/h.zoom,t=h.top/h.zoom,n=b.target,r=[];for(let i of[-5,90])for(let[a,o]of[[-e,-t],[e,-t],[e,t],[-e,t]]){let e=n.x+j.x*a+M.x*o,t=j.y*a+M.y*o,s=n.z+j.z*a+M.z*o,c=(i-t)/N.y;r.push([e+N.x*c,i,s+N.z*c])}let i=performance.now(),o=b.getAzimuthalAngle();Math.abs(o-re)>1e-4&&(re=o,ie=i);let s=Ug(F.dir,r,P);if(s.key===I)return;if(ne=i-w<250){let e=te&&s.need.every((e,t)=>t%2?e<=te.box[t]:e>=te.box[t]);if(e&&te.w<=s.w*1.3&&te.h<=s.h*1.3)return;let t=r,a=1.26;if(i-ie<250){let e=Math.max(...r.map(e=>Math.hypot(e[0]-n.x,e[2]-n.z)))*1.036;t=[-5,90].flatMap(t=>Array.from({length:12},(r,i)=>[n.x+e*Math.cos(i*Math.PI/6),t,n.z+e*Math.sin(i*Math.PI/6)])),a=1.1}if(s=Ug(F.dir,t,P,a),e&&te.w<=s.w&&te.h<=s.h)return}I=s.key,te=s;let c=d.shadow.camera,l=Math.max(s.w,s.h)/f;d.position.set(...s.near),d.target.position.set(s.near[0]-F.dir[0],s.near[1]-F.dir[1],s.near[2]-F.dir[2]),Object.assign(c,{left:-s.w/2,right:s.w/2,top:s.h/2,bottom:-s.h/2,near:0,far:s.depth}),c.updateProjectionMatrix(),d.shadow.bias=-l*.9/s.depth,d.shadow.normalBias=l*1.1,a.shadowMap.needsUpdate=!0}let ce=[e=>{s=e>1&&!i;for(let e of c.fine)e.visible=s},(e,t)=>{let n=Math.min(1,Math.max(0,(t-i_[0])/(i_[1]-i_[0])));c.docks.visible=n>0,c.docks.material.opacity=.94*n*n*(3-2*n)}],le=new Ln,ue=-1,de=(e,t)=>{let n=t*e.zoom/(e.top-e.bottom);return{ppm:n,level:n>e_?2:+(n/a.getPixelRatio()>t_)}};o.onBeforeRender=(e,t,n)=>{let{ppm:r,level:i}=de(n,a.getCurrentViewport(le).w);if(r!==ue){ue=r,td.uMpp.value=1/r;for(let e of ce)e(i,r)}};let fe=null,me=!1;function he(){if(i)return;let{ppm:e}=de(h,a.domElement.height),n=e>(me?r_:n_);if(n!==me){if(!fe){if(!o.children.some(e=>e.isBatchedMesh&&e.visible&&!e.castShadow&&e.scale.y>.99))return;fe=sg(t,c.mat),o.add(...fe)}for(let e of fe)e.visible=n;me=n,a.shadowMap.needsUpdate=!0}}let ge=a.getPixelRatio(),_e=Math.min(ge,r?1.25:1),ve=a.getContext(),ye=()=>ve.getExtension(`EXT_disjoint_timer_query_webgl2`),be=ye(),xe=!1,Se=0,Ce=0,we=0,Te=0,Ee=0,De=null,Oe=!1,R=1/0,ke=(e,t)=>{let n=a.getPixelRatio();e>t&&n>_e&&(a.setPixelRatio(Math.max(_e,n*.8)),D())};function Ae(e){let t=e-Se,n=xe;if(Se=e,xe=!1,e<R)Oe=!1;else if(be){if(!De||!Oe||!ve.getQueryParameter(De,ve.QUERY_RESULT_AVAILABLE)||(Oe=!1,ve.getParameter(be.GPU_DISJOINT_EXT))||(Ce+=ve.getQueryParameter(De,ve.QUERY_RESULT)/1e6,++we<40))return;ke(Ce/we,22),Ce=we=0}else t>1e3||t<4||(n?(Ce+=t,++we<60||(ke(Ce/we,Math.max(28,(Ee?Te/Ee:17)*1.5+4)),Ce=we=Te=Ee=0)):(Te+=t,Ee++))}function je(){let e=!Oe&&be;e&&(De??=ve.createQuery(),ve.beginQuery(e.TIME_ELAPSED_EXT,De)),a.render(o,h),e&&(ve.endQuery(e.TIME_ELAPSED_EXT),Oe=!0)}function z(e){if(S=!1,E)return;xe=!0,b.update();let t=b.target,[n,r]=Lg(t.x,-t.z,A,h.zoom),[i,a]=Rg(n,r,h.zoom,innerWidth,innerHeight,b.getAzimuthalAngle(),b.getPolarAngle(),A),o=-a;(i!==t.x||o!==t.z)&&(h.position.x+=i-t.x,h.position.z+=o-t.z,t.x=i,t.z=o),h.updateMatrixWorld(),O(he),se(),k||(td.uTime.value+=Math.min(.1,Math.max(0,(e-ee)/1e3))),ee=e,O(je),x.forEach(O),ne&&(clearTimeout(T),T=window.setTimeout(D,280))}b.addEventListener(`change`,()=>{w=performance.now(),D()});function Ne(e){let t=e.map(e=>e.visible),n=a.shadowMap.needsUpdate;for(let t of e)t.visible=!0,t.layers.set(1);h.layers.set(1),a.shadowMap.needsUpdate=!1,a.setScissor(0,0,1,1),a.setScissorTest(!0),O(()=>a.render(o,h)),h.layers.set(0),a.shadowMap.needsUpdate=n,a.setScissorTest(!1),e.forEach((e,n)=>{e.visible=t[n],e.layers.set(0)}),C&&O(je)}let B=!0,Pe=0,Fe=null;function Ie(t=!1){if(clearTimeout(Pe),t){let t=Fe?.contains(document.activeElement);Fe?.remove(),Fe=null,t&&e.focus({preventScroll:!0});return}if(Fe)return;Fe=document.createElement(`div`),Fe.id=`maplost`;let a=document.createElement(`p`),o=document.createElement(`button`);a.setAttribute(`role`,`alert`),a.textContent=`The map has stopped drawing.`,o.type=`button`,o.textContent=`Reload the map`,o.addEventListener(`click`,()=>{r&&!i&&n?n(B):location.reload()}),Fe.append(a,o),document.body.append(Fe)}e.addEventListener(`webglcontextlost`,e=>{e.preventDefault(),clearTimeout(Pe),Pe=window.setTimeout(Ie,5e3),E=!0,B=!document.hidden,S=!1,De=null,Oe=!1}),e.addEventListener(`webglcontextrestored`,()=>{Ie(!0),r&&!i&&n?n(B):(E=!1,be=ye(),De=null,Oe=!1,I=``,ue=-1,a.shadowMap.needsUpdate=!0,D())});let Le=new Set,Re=!1,ze=()=>Le.size>0||performance.now()-w<300;addEventListener(`pointerdown`,t=>{Re=!1,t.target===e&&Le.add(t.pointerId)},!0);for(let e of[`pointerup`,`pointercancel`])addEventListener(e,t=>{Le.delete(t.pointerId)&&(Re=e===`pointerup`&&t.pointerType!==`mouse`)},!0);addEventListener(`click`,t=>{Re&&t.detail&&t.target!==e&&(t.preventDefault(),t.stopPropagation()),Re=!1},!0);let Be=[],Ve=``;function He(){let e=innerWidth,n=innerHeight,r=Tg(e,n),i=Ve;a.setSize(e,n,!1),h.left=-r*e/n/2,h.right=-h.left,h.top=r/2,h.bottom=-r/2,h.updateProjectionMatrix(),i!==(Ve=`${e>n}${e>640}`)&&i&&(Object.assign(_,Ig(t,e,n)),b.minZoom=_.zoom*.85,Be.forEach(O)),D()}addEventListener(`resize`,He),He();let Ue=document.querySelector(`meta[name="theme-color"]`),We=[];function Ge(e){e.dir.some((e,t)=>Math.abs(e-F.dir[t])>1e-6)&&(I=``),F=e;let[t,n,r]=F.dir;d.color.setRGB(...F.key,Et),d.intensity=F.keyI*1.08,l.color.setRGB(...F.sky,Et),l.groundColor.setRGB(...F.ground,Et),l.intensity=F.skyI*.86,u.intensity=F.ambI*.55,td.uNight.value=F.night,td.uGlow.value=F.glow,td.uSunDir.value.set(t,n,r),td.uSunColor.value.copy(d.color),td.uSky.value.copy(l.color),td.uFog.value.copy(Kg(F)),o.background.copy(td.uFog.value);let i=`#${td.uFog.value.getHexString(Et)}`;document.documentElement.style.setProperty(`--edge`,i),Ue&&(Ue.content=i),We.forEach(O),D()}function Ke(e){td.uTide.value=e==null||!Number.isFinite(e)?.5:Math.max(0,Math.min(1,e/5.8)),D()}let qe=()=>b.getAzimuthalAngle()*-180/Math.PI,Je=()=>Math.abs(b.getAzimuthalAngle())<.02;function Ye(e){let t=b.getAzimuthalAngle(),n=Math.atan2(Math.sin(e-t),Math.cos(e-t)),r=performance.now(),i=new K,a=e=>{let o=Math.min(1,(e-r)/350),s=t+n*(1-(1-o)**3);i.copy(h.position).sub(b.target).applyAxisAngle(a_,s-b.getAzimuthalAngle()),h.position.copy(b.target).add(i),D(),o<1&&requestAnimationFrame(a)};requestAnimationFrame(a)}let Xe=()=>Ye(0),Ze=()=>Ye(Je()?_.az:0);function Qe(e,t,n=0){let r=b.target.clone(),i=performance.now(),a=new K().subVectors(h.position,b.target),o=Math.hypot(a.x,a.z)||1,s=n*o/a.y,c=new K(e-a.x/o*s,0,-t-a.z/o*s),l=e=>{let t=Math.min(1,(e-i)/500),n=1-(1-t)**3,a=new K().lerpVectors(r,c,n).sub(b.target);b.target.add(a),h.position.add(a),D(),t<1&&requestAnimationFrame(l)};requestAnimationFrame(l)}let $e=()=>({x:b.target.x,y:-b.target.z,alt:0,zoom:h.zoom,az:b.getAzimuthalAngle(),pol:b.getPolarAngle()});function et(e){b.enableDamping=!1,b.update();let t=Math.sin(e.az),n=Math.cos(e.az),r=e.alt*Math.tan(e.pol);b.target.set(e.x-t*r,0,-e.y-n*r),h.position.set(b.target.x+t*Math.sin(e.pol)*g,Math.cos(e.pol)*g,b.target.z+n*Math.sin(e.pol)*g),h.zoom=e.zoom,h.updateProjectionMatrix(),b.update(),b.enableDamping=!0}et(_);let tt=[],nt=0;(function e(t){if(requestAnimationFrame(e),Ae(t),document.hidden||E||t-nt<(s||t-w<400?31:43))return;nt=t;let n=!1;for(let e of tt)n=O(()=>e(t))||n;n&&D()})(0);async function rt(e){await Promise.all([y,v(),e]).then(v).catch(e=>console.error(e)),C=!0,R=performance.now()+3e3,D(),setTimeout(()=>ze()||s||Ne(c.fine),2500)}return{camera:h,controls:b,renderer:a,scene:o,heading:qe,faceNorth:Xe,toggleNorth:Ze,northUp:Je,home:_,panTo:Qe,getView:$e,setView:et,setAir:Ge,air:()=>F,onAir:e=>{We.push(e),e()},setTide:Ke,onShape:e=>{Be.push(e)},addMover:e=>{tt.push(e)},addLevel:e=>{ce.push(e),ue=-1},level:()=>de(h,a.domElement.height),open:rt,requestRender:D,onRender:e=>x.push(e),stats:()=>({calls:a.info.render.calls,triangles:a.info.render.triangles}),busy:ze,prime:Ne}}var s_=[];function c_(e,t,n,r,i,a,o){let s=hf(n)>0?1:-1,c=mf(n,-.5*s,!0),l=mf(n,a*s,!0),u=n.length/2,d=r+o;e.color(i,8),t.color(i,8);for(let i=0;i<u;i++){let a=(i+1)%u,o=s>0?[i,a]:[a,i],f=(e,t,n)=>[e[2*o[t]],n,-e[2*o[t]+1]],p=n[2*o[1]]-n[2*o[0]],m=n[2*o[1]+1]-n[2*o[0]+1],h=Math.hypot(p,m);h<.001||(e.quad(f(c,0,d),f(c,1,d),f(l,1,d),f(l,0,d),[0,1,0]),e.quad(f(c,0,r-1),f(c,1,r-1),f(c,1,d),f(c,0,d),[m/h,0,p/h]),t.quad(f(l,1,r),f(l,0,r),f(l,0,d),f(l,1,d),[-m/h,0,-p/h]))}}function l_(e,t,n,r){let i=n.h*$g,a=(n.m??0)*$g,o=Math.abs(hf(n.p[0]))/2,s=o>1100;if(n.k===`other`){let c=(e,t,n)=>e[Math.floor((r*7919+n*1049)%9973/9973*t)];e.color(c(Qg,5,1),i>9&&(o<6e3||i>40)?0:8).walls(n.p,a,i),e.color(c(Zg,s?5:9,2),7).flat(n.p,i),s&&c_(e,t,n.p[0],i,0xfbf5e8,1.5,1.1);return}let c=n.k===`terminal`?Yg[Xg(n)]:[qg[n.k],Jg[n.k]];e.color(c[1],{terminal:5,station:0,parking:11,hangar:8,tower:0}[n.k]).walls(n.p,a,i),e.color(c[0],n.k===`parking`?3:7).flat(n.p,i);for(let r of n.p)c_(e,t,r,i,n.k===`station`?0xf08a6c:0xffffff,n.k===`terminal`?1.8:1.4,n.k===`parking`?2.2:1.4)}function u_(e,t,n,r,i,a){let o=i/2;for(let s=2;s<t.length;s+=2){let c=t[s]-t[s-2],l=t[s+1]-t[s-1],u=Math.hypot(c,l);if(!(u<.001)){for(;o+r<=u;o+=r+i)e.ribbon([t[s-2]+c*o/u,t[s-1]+l*o/u,t[s-2]+c*(o+r)/u,t[s-1]+l*(o+r)/u],a,n);o=Math.max(0,o-u)}}}function d_(e,t){let[n,r,a,o]=e.meta.box,s=new lf,c=new lf,l=new lf;s.color($.land,10).flat([[n,r,a,r,a,o,n,o]],0),e.marsh.forEach(e=>s.color($.marsh,1).flat(e,.2)),e.airfield.forEach(e=>s.color($.airfield,1).flat(e,.4)),e.green.forEach(e=>s.color($.green,1).flat(e,.55)),e.lots.forEach(e=>{s.color($.lots,3).flat(e,.7),s.color($.curb,8).ribbon([...e[0],e[0][0],e[0][1]],1.6,.74)});let u=new Map;[...e.water,...e.islands].forEach((e,t)=>e.forEach(e=>{for(let n=0,r=e.length-2;n<e.length;r=n,n+=2)if(e[n+1]!==e[r+1])for(let i=Math.floor(Math.min(e[n+1],e[r+1])/20);i<=Math.floor(Math.max(e[n+1],e[r+1])/20);i++){let a=u.get(i)??[];a.length||u.set(i,a),a.push([t,e[n],e[n+1],e[r],e[r+1]])}}));let d=new Set,f=e.water.length,p=(e,t,n=!1)=>{d.clear();for(let[n,r,i,a,o]of u.get(Math.floor(t/20))??[])i>t!=o>t&&e<(a-r)*(t-i)/(o-i)+r&&(d.delete(n)||d.add(n));let r=!1;for(let e of d){if(e>=f){if(n)continue;return!1}r=!0}return r},m=.838,h=.803,g=(e,t,n,r,i,a=46,o=()=>$.shallow)=>{let c=[],l=(e,t,n)=>{if(!e)return[[],[]];if(e.sea)return[e.go.slice(0,2),[1]];let r=[],i=[],a=t,o=n,s=0;for(let t=0;t<e.go.length&&s<60;t+=2){let n=e.go[t]-a,c=e.go[t+1]-o,l=Math.hypot(n,c)||1,u=Math.ceil(Math.min(l,60-s)/15),d=Math.min(l,60-s)/l;for(let e=1;e<=u;e++)r.push(a+n*d*e/u,o+c*d*e/u),i.push(s+l*d*e/u);s+=l*d,a=e.go[t],o=e.go[t+1]}return[r,i.map(e=>1-e/s)]},[u,d]=l(r,e[0],e[1]),[f,g]=l(i,e[e.length-2],e[e.length-1]),_=[];for(let e=u.length-2;e>=0;e-=2)_.push(u[e],u[e+1]);_.push(...e,...f),c.push(...d.reverse(),...Array(e.length/2).fill(1),...g);let v=mf(_,a*t,n),y=_.length/2,b=[];for(let e=0;e<y;e++){let t=_[2*e],n=_[2*e+1],r=v[2*e]-t,i=v[2*e+1]-n,o=Math.min(1,a*54/46/(Math.hypot(r,i)||1)),s=r*o,l=i*o,u=2;for(let e of[.12,.25,.4,.6,.8,1,1.3,1.6,2])if(!p(t+s*e,n+l*e)){u=e;break}let d=Math.min(1,u*.42)*c[e];b.push(t+s*d,n+l*d)}let x=Array.from({length:y},(e,t)=>o(_[2*t],_[2*t+1]));for(let e=+!!r?.sea;e<(n?y:y-(i?.sea?2:1));e++){let n=(e+1)%y,r=e=>[_[2*e],m,-_[2*e+1]],i=e=>[b[2*e],h,-b[2*e+1]];t>0?s.blend([r(e),r(n),i(n),i(e)],[x[e],x[n],$.water,$.water]):s.blend([i(e),i(n),r(n),r(e)],[$.water,$.water,x[n],x[e]])}if(!n)for(let[e,n]of[[0,-1],[y-1,1]]){if(n<0?r:i)continue;let a=_[2*e],o=_[2*e+1],c=b[2*e]-a,l=b[2*e+1]-o,u=-n*t*.233,d=[a+c,o+l];for(let e=1;e<=3;e++){let t=Math.cos(u*e),n=Math.sin(u*e),r=[a+c*t-l*n,o+c*n+l*t];if(!p((a+r[0])/2,(o+r[1])/2)||!p(r[0],r[1]))break;let i=[a,m,-o],f=[d[0],h,-d[1]],g=[r[0],h,-r[1]];s.blend(u>0?[i,f,g,g]:[i,g,f,f],[$.shallow,$.water,$.water,$.water]),d=r}}},_=e=>{let t=e.length/2,n=[];for(let r=0;r<t;r++){let i=(r+1)%t,a=(e[2*r]+e[2*i])/2,o=(e[2*r+1]+e[2*i+1])/2,s=e[2*i]-e[2*r],c=e[2*i+1]-e[2*r+1],l=Math.hypot(s,c)||1;n.push(p(a+c/l*6,o-s/l*6)&&p(a-c/l*6,o+s/l*6))}if(!n.some(Boolean))return null;let r=n.indexOf(!0),i=[],a=[];for(let o=1;o<=t;o++){let s=(r+o)%t,c=(s+1)%t;n[s]?(a.length>=4&&i.push(a),a=[]):(a.length||a.push(e[2*s],e[2*s+1]),a.push(e[2*c],e[2*c+1]))}return a.length>=4&&i.push(a),i},v=e.water.map(e=>({p:e,sea:Math.abs(hf(e[0]))>4e5,rings:e.map((e,t)=>({r:e,into:hf(e)>0==(t===0)?1:-1,open:_(e)}))})),y=new Map,b=(e,t)=>`${e[t]},${e[t+1]}`,x=e=>{let t=[];for(let n=e.length-2;n>=0;n-=2)t.push(e[n],e[n+1]);return t};for(let{sea:e,rings:t}of v)for(let{into:n,open:r}of t)for(let t of r??[])for(let r of[!0,!1]){let i=b(t,r?0:t.length-2),a=y.get(i)??[];a.push({into:n,start:r,sea:e,go:(r?t:x(t)).slice(2)}),y.set(i,a)}let S=(e,t,n)=>y.get(b(e,n?0:e.length-2))?.filter(e=>e.start!==n==(e.into===t)).sort((e,t)=>+t.sea-e.sea)[0];v.forEach(({p:e,sea:t,rings:n})=>{s.color($.water,4).flat(e,.8),n.forEach(({r:e,into:n,open:r})=>{if(r)for(let e of r)t&&(s.color($.shallow,4),g(e,n,!1,S(e,n,!0),S(e,n,!1))),s.color($.shore,8).ribbon(e,t?2.6:2,.86);else t&&(s.color($.shallow,4),g(e,n,!0)),s.color($.shore,8).ribbon([...e,e[0],e[1]],t?2.6:2,.86);if(t)for(let t=0;t<e.length;t+=2){let n=(t+2)%e.length;if(Rd(e[t],e[t+1])&&Rd(e[n],e[n+1])&&(Xd(e[t],e[t+1])||Math.hypot(e[n]-e[t],e[n+1]-e[t+1])>150)){let r=[e[t],e[t+1],e[n],e[n+1]];s.color(0xe6f0ea,8).ribbon(r,9,.845),s.color(0xe3dac6,8).ribbon(r,15,.875),s.color($.quayFace,8).ribbon(r,2.2,.88)}}})});let C=(e,t,n)=>Math.min(Math.abs(e-t),Math.abs(e-n))<3;for(let[t]of e.water){if(Math.abs(hf(t))<4e5)continue;let e=hf(t)>0?-1:1;for(let i=0;i<t.length;i+=2){let c=(i+2)%t.length,l=t[i],u=t[i+1],d=t[c],f=t[c+1],p=Math.hypot(d-l,f-u);if(p<300||C(l,n,a)&&C(d,n,a)||C(u,r,o)&&C(f,r,o)||!Rd(l,u)||!Rd(d,f))continue;s.color($.quay,2);let m=[l,u,d,f];gf(s,m,0,250*e,.75,$.quay,$.quay),gf(s,m,250*e,330*e,.74,$.quay,$.land);let h=-(f-u)/p*e,g=(d-l)/p*e;for(let[e,t]of[[l,u],[d,f]]){let n=e===l&&t===u?-40:40;if(Rd(e+(d-l)/p*n+h*120,t+(f-u)/p*n+g*120))continue;let r=[e,t,e+h*318,t+g*318];s.color($.lots,3).ribbon(r,11,.78),s.color($.curb,8).ribbon(r.map((n,r)=>n+(r%2?(t===u&&e===l?-1:1)*((f-u)/p)*6:(t===u&&e===l?-1:1)*((d-l)/p)*6)),1.6,.79)}}}let w=qd(e),T=[...e.green,...e.marsh].filter(([e])=>e.some((t,n)=>n%2==0&&Rd(e[n],e[n+1],60))),E=(e,t)=>T.some(n=>i(e,t,n));for(let{p:t}of e.terminals??[]){let e=hf(t)>0?1:-1,n=t.length/2,r=[],i=0,a=()=>{i>120&&(s.color($.curb,8).ribbon(r,11.4,.77,!0),s.color($.lots,3).ribbon(r,9,.78,!0)),r=[],i=0};for(let o=0;o<n;o++){let s=(o+1)%n,c=t[2*o],l=t[2*o+1],u=t[2*s]-c,d=t[2*s+1]-l,f=Math.hypot(u,d),p=d/(f||1)*e,m=-u/(f||1)*e;if(!(f<1))for(let e=0,t=Math.ceil(f/12);e<t;e++){let n=c+u*(e+.5)/t,o=l+d*(e+.5)/t;[6,16,32].some(e=>E(n+p*e,o+m*e))&&!w(n-p*4,o-m*4)?(r.push(n-p*4,o-m*4),i+=f/t):a()}}a()}let D=(e,t)=>{let n=0;for(let r=0;r<24;r++){let i=199*Math.sqrt(-2*Math.log(1-(r+.5)/24)),a=r*2.39996;p(e+i*Math.cos(a),t+i*Math.sin(a),!0)&&n++}return n/24},O=(e,t,n)=>{let r=Math.min(1,Math.max(0,(n-e)/(t-e)));return r*r*(3-2*r)},k=e=>[[1.13,.74],[1.12,.84],[1.03,.95]].map(([t,n])=>(t+(n-t)*O(.42,.97,e))*(1-.14*O(.55,1,e))),A=k(.5),j=new q,M=(e,t)=>{let n=k(Math.max(.5,D(e,t)));return j.setHex($.shallow),j.setRGB(Math.min(1,j.r*A[0]/n[0]),Math.min(1,j.g*A[1]/n[1]),Math.min(1,j.b*A[2]/n[2])).getHex()},N=new Set(v.filter(e=>e.sea).flatMap(({p:e})=>e.slice(1).flatMap(e=>e.flatMap((t,n)=>n%2?[]:[b(e,n)]))));e.islands.forEach(e=>{let t=e[0];t.some((e,n)=>n%2==0&&N.has(b(t,n)))||(s.color($.shallow,4),g(t,hf(t)>0?-1:1,!0,void 0,void 0,Math.min(80,30+Math.sqrt(Math.abs(hf(t))/2)/3),M),s.color($.shore,8).ribbon([...t,t[0],t[1]],2.6,.86)),s.color($.land,10).flat(e,.9)});for(let t of e.piers??[])Rd(t[0][0],t[0][1])||c.color(9405040,8).walls(t,.4,2.2).color(0xcdbf9f,8).flat(t,2.2);let P=new lf,F=(e.pierLines??[]).filter(e=>!Rd(e[0],e[1]));P.color(6061948,8);for(let e of F)P.ribbon(e,2.5,1.7);P.color(0xb1b3a0,8);for(let e of F)P.ribbon(e,1.8,2.2);for(let{k:t,p:[n]}of e.buildings)(t===`terminal`||t===`hangar`||Math.abs(hf(n))>1600&&vf([n[0],n[1],n[0]+1,n[1]],e.airfield).length)&&s.color($.apron,2).ribbon([...n,n[0],n[1]],t===`terminal`?40:24,.9,!0);let I=new Map,ee=new Set,te=(e,t)=>Math.round(e[t])*9973+Math.round(e[t+1]),ne=e=>[[0,2],[e.length-2,e.length-4]].map(([t,n])=>[t,Math.atan2(e[t+1]-e[n+1],e[t]-e[n])]);for(let{p:t}of[...e.roads.minor,...e.roads.mid,...e.roads.major]){for(let e=2;e<t.length-2;e+=2)ee.add(te(t,e));for(let[e,n]of ne(t)){let r=te(t,e),i=I.get(r)??[];i.some(e=>Math.cos(n-e)<-.99)&&ee.add(r),I.set(r,[...i,n])}}let re=yf(e),ie=(e,t,n,r=[])=>{s.ribbon(e,t,n);for(let[i,a]of ne(e))if(!r[+!!i]&&!ee.has(te(e,i)))for(let r of[1,2])s.only(r,()=>s.disc(e[i],e[i+1],t/2,n,r>1?2:5,a-Math.PI/2,Math.PI))};s.color($.minor,3);for(let t of e.roads.minor)ie(t.p,t.w*1.15,.95);let ae=new Set(e.oneway?.mid);for(let t of[`mid`,`major`])e.roads[t].forEach((e,n)=>{let r=e.b*.1,i=e.w*1.15,a=(t===`major`?1.09:1.065)+r,o=re.get(e),c=o?{...e,p:o.p}:e,l=o?.square;c.b?s.color(6117456,8).ribbon(c.p,i+7.4,1.1).color($.curb,8).ribbon(c.p,i+3.8,1.02+r):(s.color($.curb,8),ie(c.p,i+(t===`major`?3.4:2.4),1.02+r,l));for(let e of o?.on??[])s.color($.curb,8).taper(e.p,i+(t===`major`?3.4:2.4),e.w*1.15+(e.k===`mid`?2.4:0),1.02+r,$.curb,$.curb),s.color($[t],3).taper(e.p,i,e.w*1.15,a-.02,$[t],$[e.k]);s.color($[t],3),ie(c.p,i,a-.02,l),s.color($.dash,8),t===`major`&&c.w>7?(s.only(2,()=>u_(s,c.p,a,11,17,.9)),s.only(1,()=>{for(let e of[-2.1,2.1])u_(s,mf(c.p,e),a,9,17,.8)})):t===`mid`&&s.only(1,()=>{ae.has(n)?u_(s,c.p,a,7,14,.7):s.color($.centre,8).ribbon(c.p,.7,a)})});e.rail.forEach(e=>{s.color($.ballast,8).ribbon(e,5.2,1.48),s.color($.rail,8).ribbon(e,1.7,1.5)});for(let t of e.taxi)s.color($.taxiEdge,3).ribbon(t,37,1.2,!0),s.color(dg,8).ribbon(t,25.4,1.225,!0),s.color($.taxi,3).ribbon(t,23.4,1.25,!0),gf(s,t,-8,0,1.262,$.taxi,$.worn),gf(s,t,0,8,1.262,$.worn,$.taxi),s.color(dg,8).ribbon(t,1.5,1.33);e.apron.forEach(e=>{e.forEach(e=>s.color($.apronEdge,8).ribbon([...e,e[0],e[1]],2.4,1.272,!0)),s.color($.apron,2).flat(e,1.28)});let L=e.taxi.flatMap(t=>vf(t,e.apron).map(n=>{let r=[];for(let[i,a]of[[0,2],[n.length-2,-2]]){let o=a>0?0:t.length-2,s=n[i]-n[i+a],c=n[i+1]-n[i+a+1],l=Math.hypot(s,c)||1;if(Math.hypot(n[i]-t[o],n[i+1]-t[o+1])<1){r.push([n[i],n[i+1]]);continue}let u=[n[i],n[i+1]];for(let t=1;t<12&&vf([...u,n[i]+s*t/l,n[i+1]+c*t/l],e.apron).length;t++)u[0]=n[i]+s*t/l,u[1]=n[i+1]+c*t/l;a>0?n.unshift(...u):n.push(...u)}return(e,t)=>{s.ribbon(n,e,t);for(let[n,i]of r)s.disc(n,i,e/2,t,16)}}));s.color($.laneEdge,8);for(let e of L)e(25.4,1.287);s.color($.lane,2);for(let e of L)e(24,1.294);s.color($.casing,8);for(let e of L)e(2.5,1.312);for(let t of e.stands){let n=t.length,r=t[n-2],i=t[n-1],a=t.slice(),o=r-t[n-4],c=i-t[n-3],l=Math.hypot(o,c)||1,u=o/l,d=c/l;if(!vf(a,e.apron).length||(s.color($.casing,8).ribbon(t,1.7,1.306),s.color($.lead,8).ribbon(t,.95,1.32),!e.gates.some(e=>Math.hypot(e.x-r,e.y-i)<60)))continue;let f=(e,t)=>[r-u*e-d*t,i-d*e+u*t],p=[...f(44,0),...f(34,0),...f(8,0),...f(0,0)],m=e=>bf($.apron,$.oil,[0,.8,1,.2][e]),h=()=>$.apron;s.color($.apron,2),_f(s,p,-5.5,0,1.283,h,m),_f(s,p,0,5.5,1.283,m,h),s.color($.lead,8).ribbon([...f(0,-4),...f(0,4)],1.1,1.321)}for(let t of bg(e.taxi,e.runways))xg(s,t,11.6,1.36);s_=e.runways.flatMap(e=>vg(s,e)),e.buildings.forEach((e,t)=>l_(c,l,e,t)),e.guideway.forEach(e=>{c.color($.guideway,8).beam(e,6.5,31,34),c.color($.guideEdge,8);for(let t of[-2.8,2.8])c.beam(mf(e,t),.9,34,34.8)});let oe=new gr,se=dd(),ce=new Jf(12,9).pour(s).ground(se,t),le=new Jf(12,9).pour(l).build(se);ce.forEach((e,t)=>{e.renderOrder=1+t*.01});let ue=new Ki(P.build(),fd(new bo({vertexColors:!0,transparent:!0,depthWrite:!1})));return ue.receiveShadow=!0,ue.renderOrder=-4,oe.add(...ce,...new Jf(12,9).pour(c).build(se),...le,ue),{all:oe,fine:le,docks:ue,mat:se}}function f_(e){let t=e.guideway.flatMap(e=>pf(e,38)),n=new ia(new wa(1.6,1.9,31,6,1,!0),new bo({color:$.pillar}),t.length),r=new Hn;return t.forEach((e,t)=>n.setMatrixAt(t,r.makeTranslation(e.x,15.5,-e.y))),n.castShadow=!0,n}var p_=1.5,m_=0xfdf8ec,h_=X(e=>{e.color(0xd9d7d0,8).box(0,0,3.6,2.4,0,1.9).color(8357770,8).flat([[-1.4,-.8,1.4,-.8,1.4,.8,-1.4,.8]],1.98)}),g_=X(e=>{e.color(0xe4e1d9,8).box(0,0,8,4.4,0,2.8).color(8357770,8);for(let t of[-2.4,0,2.4])e.flat([[t-.95,-1.4,t+.95,-1.4,t+.95,1.4,t-.95,1.4]],2.88)}),__=X(e=>{e.color(0xc2c6c6,8).box(0,0,1.4,1.4,0,1.5)}),v_=X(e=>{e.color(Y,5);for(let t of[-1,1])Z(e,[[-.5,t*.5,0],[.5,t*.5,0],[.5,0,1],[-.5,0,1]],[0,t,1]);for(let t of[-1,1])Z(e,[[t*.5,-.5,0],[t*.5,.5,0],[t*.5,0,1]],[t,0,0])}),y_=X(e=>{e.color(3559787,5),Z(e,[[-.5,-.5,.3],[.5,-.5,.3],[.5,.5,1.1],[-.5,.5,1.1]],[0,-1,1]),e.color(0xcfd2d0,8),Z(e,[[-.5,.5,0],[.5,.5,0],[.5,.5,1.1],[-.5,.5,1.1]],[0,1,0])}),b_=X(e=>{e.color(0xf7f3e8,8).prism(0,0,.3,0,1.5,4);for(let t=0;t<8;t++){let n=t/8*6.283,r=(t+1)/8*6.283;for(let t of[1,-1])Z(e,[[0,.1,1.8],[2*Math.cos(n),.9+Math.sin(n)*.9,2.6+Math.sin(n)*1.4],[2*Math.cos(r),.9+Math.sin(r)*.9,2.6+Math.sin(r)*1.4]],[0,t,t])}}),x_=X(e=>{e.color(Y,7).flat([[-.5,-.5,.5,-.5,.5,.5,-.5,.5]],0)});function S_(e,t){let n=e.length/2,r=c(e)>0?1:-1,i=[];for(let a=0;a<n;a++){let o=(a+n-1)%n,s=(a+1)%n,c=e[2*a]-e[2*o],l=e[2*a+1]-e[2*o+1],u=e[2*s]-e[2*a],d=e[2*s+1]-e[2*a+1],f=Math.hypot(c,l)||1,p=Math.hypot(u,d)||1;c/=f,l/=f,u/=p,d/=p;let m=-(l+d),h=c+u,g=Math.hypot(m,h);if(g<.3){i.push(e[2*a],e[2*a+1]);continue}let _=r*t/Math.max(.5,g/2)/g;i.push(e[2*a]+m*_,e[2*a+1]+h*_)}return i}function C_(t,n,r,a){let o=e(301),{tiny:s,homes:u,fine:d}=r;for(let e of t.buildings){let t=e.p,f=Math.abs(c(t[0])),p=e.h*p_;if(f<260||e.k===`station`||e.k===`tower`||e.k===`parking`&&f<1500)continue;let m=e.k===`terminal`;if(e.k===`parking`)continue;if(e.k===`hangar`){w_(e,n,r,p);continue}let h=l(t[0]),g=Math.cos(h.a),_=Math.sin(h.a),v=(e,t)=>[h.x+e*g-t*_,h.y+e*_+t*g];if(m){T_(e,p,r,o,a);continue}let y=f/(h.w*h.d)>.86,b=3.2,x=(e,n,r,a)=>[[-1,-1],[1,-1],[1,1],[-1,1]].every(([o,s])=>{let[c,l]=v(e+o*(r/2+b),n+s*(a/2+b));return i(c,l,t)});if(f>2400&&(y||f>6e3&&p<34)){let e=o(),t=Math.max(1,Math.floor(h.d/16));if(e<.2){for(let e=-h.d/2+5;e<h.d/2-5;e+=4.2)for(let t=-h.w/2+12;t<h.w/2-10;t+=16)if(Math.abs(t)<h.w*.36&&x(t,e,15,3)&&o()<a){let[n,r]=v(t,e);s.add(y_,n,r,p,h.a,15,3,1)}}else if(e<.85){let e=Math.max(11,Math.sqrt(f/50));for(let n=0;n<t;n++)for(let r=-h.w/2+8;r<h.w/2-6;r+=e){let e=(n+.5-t/2)*16;if(x(r,e,4,2)){let[t,n]=v(r,e);d.add(x_,t,n,p+.2,h.a,4.8,2.2,1,0xa9c9d4)}}}for(let e=y?0:-h.w*.43+7;e<(y?1:h.w*.43);e+=14)(y||x(e,h.d*.12,14,1.6))&&s.add(x_,...v(e,h.d*.12),p+.12,h.a,y?h.w*.86:14.1,1.6,1,0xfaf4e6)}let S=Math.min(f>6e3?18:8,Math.round(f/800)+1);for(let e=0,t=0;e<S&&t<S*2;t++){let t=(o()-.5)*(h.w-8),n=(o()-.5)*(h.d-8)*.8,r=f>1500&&o()<.35;if(o()>a||!x(t,n,r?8:3.6,r?4.4:2.4))continue;let[i,s]=v(t,n),c=o(),l=h.a+(o()<.25?Math.PI/2:0);e++,d.add(r?g_:c<.62?h_:c<.9?__:b_,i,s,p,l,1)}p>34&&u.add(hp,...v(0,0),p,h.a,13,9,5,0xd9c7ab)}}function w_(e,t,{tiny:n},r){let a=e.p,o=l(a[0]),u=Math.cos(o.a),d=Math.sin(o.a);for(let e=-o.w/2+6;e<o.w/2-4;e+=9){let t=o.x+e*u,c=o.y+e*d;if(i(t,c,a))for(let e=-o.d/2+4,l=e,f=!1;e<o.d/2+4;e+=8){let p=t-e*d,m=c+e*u,h=e<o.d/2-4&&i(p,m,a)&&s(p,m,a)>4,g=(l+e)/2-4;f&&!h&&n.add(hp,t-g*d,c+g*u,r,o.a,.9,e-l,.5,0xc9d8df),h&&!f&&(l=e),f=h}}let f=a[0];for(let e=0;e<f.length;e+=2){let i=(e+2)%f.length,a=f[i]-f[e],o=f[i+1]-f[e+1],s=Math.hypot(a,o),l=c(f)>0?1:-1,u=o/s*l,d=-a/s*l,p=(f[e]+f[i])/2,m=(f[e+1]+f[i+1])/2;if(s<34||!(t.get(p+u*22,m+d*22)&256))continue;let h=Math.atan2(o,a),g=Math.floor((s-8)/9);for(let e=0;e<g;e++){let t=(e-(g-1)/2)*9;n.add(hp,p+a/s*t+u*.4,m+o/s*t+d*.4,0,h,8.5,.8+e%2*.5,r*.74,e%2?0xe6edf0:0xd3dee3)}n.add(hp,p+u*.5,m+d*.5,r*.75,h,s-6,1.6,1.5,0xe0603f)}}function T_(e,t,{tiny:n,homes:r},a,o){let l=e.p,d=Xg(e),f=[...l[0],l[0][0],l[0][1]],p=c(l[0])>0?1:-1,m=[],h=(e,t,n)=>m.every(r=>Math.hypot(r[0]-e,r[1]-t)>r[2]+n);if(d===`B`)for(let[e,r,a]of E_)!i(e,r,l)||s(e,r,l)<a*.9||(m.push([e,r,a*.66]),n.draw(e,r,n=>{n.color(0xf7ecd6,7).prism(e,r,a*.66,t,t+1.2,20,a*.6).color(4889752,5).prism(e,r,a*.24,t+1.2,t+4.6,12),n.color(m_,8).prism(e,r,a*.28,t+4.6,t+5.3,12);for(let i=0;i<12;i++)n.obox(e+Math.cos(i*.5236)*a*.43,r+Math.sin(i*.5236)*a*.43,a*.34,.8,i*.5236,t+1.2,t+1.75)}));else for(let e of A_(l))m.push([e.x,e.y,3]),r.add(d===`A`?O_:k_,e.x,e.y,t,e.a,8.4,d===`A`?7:Math.min(11,e.d*.62),d===`A`?3.6:3.8,5083061);let g=(e,t,n)=>i(e,t,l)&&s(e,t,l)>n-.7,_=[[S_(l[0],12)[0],S_(l[0],12)[1]]],v=(e,t,n)=>_.every(r=>Math.hypot(r[0]-e,r[1]-t)>n)&&_.push([e,t])>0,y=0;for(let e of[42,29,17])for(let i of u(f,15,p*e,8))g(i.x,i.y,e)&&h(i.x,i.y,9)&&v(i.x,i.y,14.2)&&(y++%5<3?r.add(v_,i.x,i.y,t,i.a,11.5,4.2,1.7,0xa9cbd6):a()<o&&n.add(g_,i.x,i.y,t,i.a,1.1));y=0;for(let e of u(f,12.5,p*8.4,6))if(g(e.x,e.y,8)&&h(e.x,e.y,3)&&v(e.x,e.y,8.5)&&a()<o){let r=y++%6;r===2?n.add(hp,e.x,e.y,t+.4,e.a,11,.9,.9,0xcdd0cd):r===5?n.add(a()<.25?b_:__,e.x,e.y,t,e.a,1.1):n.add(h_,e.x,e.y,t,e.a,1.15)}n.draw(l[0][0],l[0][1],e=>{e.color(0xf0e6d2,7);let n=S_(l[0],4.4),r=n.length,a=S_(l[0],5.4);for(let o=0;o<r;o+=2){let s=(o+2)%r;i((n[o]+n[s])/2,(n[o+1]+n[s+1])/2,l)&&Math.hypot(n[s]-n[o],n[s+1]-n[o+1])>6&&Z(e,[[n[o],n[o+1],t+.15],[n[s],n[s+1],t+.15],[a[s],a[s+1],t+.15],[a[o],a[o+1],t+.15]],[0,0,1])}})}var E_=[[-471,-50,42.6],[-579,-284,32.4],[-696,-509,32.1]],D_=[-.5,-.5,.5,-.5,.5,.5,-.5,.5],O_=X(e=>{e.color(Y,5).walls([D_],0,.8).color(m_,8).box(0,0,1,1.1,.8,.96).color(0xa9cbd6,5).flat([[-.5,-.4,.5,-.4,.5,.4,-.5,.4]],.98)}),k_=X(e=>{let t=[[.5,0],[.46,.45],[.22,.92],[-.22,.92],[-.46,.45],[-.5,0]];for(let n=0;n<5;n++){let[r,i]=t[n],[a,o]=t[n+1],s=n%4==0;e.color(s?Y:0xf4f1ea,s?5:7),Z(e,[[-.5,r,i],[.5,r,i],[.5,a,o],[-.5,a,o]],[0,r+a,1])}e.color(m_,8);for(let n of[-.5,.5])Z(e,t.map(([e,t])=>[n,e,t]),[n,0,0])});function A_(e,t=8,n=9,r=30){let i=[];for(let a of e){let o=c(a)>0==(a===e[0])?1:-1;for(let c of u([...a,a[0],a[1]],t,o*.5)){let a=-Math.sin(c.a)*o,l=Math.cos(c.a)*o,u=99;for(let t of e)for(let e=0;e<t.length;e+=2){let n=(e+2)%t.length,r=t[n]-t[e],i=t[n+1]-t[e+1],o=a*i-l*r,s=t[e]-c.x,d=t[e+1]-c.y,f=(s*i-d*r)/o,p=(s*l-d*a)/o;f>1&&f<u&&p>=0&&p<=1&&(u=f)}let d=u/2,f=c.x+a*d,p=c.y+l*d;d>n&&d<r&&s(f,p,e)>d*.55&&i.every(e=>Math.hypot(e.x-f,e.y-p)>t*.9)&&i.push({x:f,y:p,a:c.a,d})}}let a=e=>i.filter(n=>Math.hypot(e.x-n.x,e.y-n.y)<t*3.2&&Math.abs(Math.sin(e.a-n.a))<.3);for(let e=0;e<3;e++)i=i.map(e=>{let t=a(e),n=Math.cos(e.a),r=Math.sin(e.a),i=t.reduce((t,i)=>t+(i.y-e.y)*n-(i.x-e.x)*r,0)/t.length;return{...e,x:e.x-r*i,y:e.y+n*i}});return i.filter(t=>a(t).length>3&&s(t.x,t.y,e)>t.d*.55)}var j_=X(e=>{e.color(0x9a9d9b,8).box(0,0,1.6,1.6,0,5),e.color(0xe8e4da,8).prism(0,0,3.1,5,10.2,8)},e=>{e.color(0xe8e4da,8).prism(0,0,3.1,5,10.2,6)}),M_=X(e=>{e.color(0xd0cec6,8).flat([[-.3,-.5,.3,-.5,.3,.5,-.3,.5]],1);for(let t of[-1,1])Z(e,[[-.3,t*.5,0],[.3,t*.5,0],[.3,t*.5,1],[-.3,t*.5,1]],[0,t,0])},null),N_=X(e=>{e.color(0xe3dfd5,8).box(0,.4,5.2,5,5.2,9.9).color(0xc9c8c1,8).box(0,.4,5.6,5.2,9.9,10.4),e.color(4935506,8).box(0,3.4,4.4,1.2,5.4,9.5),e.color(4016724,8),Z(e,[[2.64,-.8,7],[2.64,1.8,7],[2.64,1.8,8.9],[2.64,-.8,8.9]],[1,0,0]),Z(e,[[-2.64,-.8,7],[-2.64,1.8,7],[-2.64,1.8,8.9],[-2.64,-.8,8.9]],[-1,0,0])},e=>{e.color(0xd9d5cb,8).box(0,.4,5.4,5.1,5.2,10.4).color(4935506,8).box(0,3.4,4.4,1.2,5.4,9.5)}),P_=X(e=>{e.color(9278100,8).box(-2.5,0,.5,.6,.8,6.4).box(2.5,0,.5,.6,.8,6.4).box(0,0,5,.5,2.4,3.1),e.color(3487802,8).box(-2.5,0,.8,2.2,0,1).box(2.5,0,.8,2.2,0,1),e.color(0xe8a23c,8).box(0,0,4.6,.6,4.6,5)},null);function F_(e,t,n,r,i,a,o,s,c){let l=Math.hypot(r-t,i-n),u=Math.atan2(i-n,r-t);if(e(hp,(t+r)/2,(n+i)/2,o,u,l,a,s-o,0xf1ece0),!c)return;let d=Math.max(1,Math.floor(l/c));for(let c=0;c<=d;c++){let l=c/d;e(M_,t+(r-t)*l,n+(i-n)*l,o-.2,u,1,a+.5,s-o+.5,0)}}function I_(e,t){let n=(e,n)=>Math.min(...t.map(t=>i(e,n,t)?0:s(e,n,t))),r=(t,n,r)=>e.some((e,i)=>i!==r&&[0,e.length-2].some(r=>Math.hypot(e[r]-t,e[r+1]-n)<1.5));return e.map((e,t)=>{let i=e.length,a=[e[0],e[1]],o=[e[i-2],e[i-1]],s=r(...a,t),c=r(...o,t),l=n(...a),u=n(...o),d=Math.min(l,u)>5&&s!==c?c:u<l,f=[];for(let t=0;t<i;t+=2){let n=d?i-2-t:t;f.push(e[n],e[n+1])}return{p:f,free:!(d?s:c)}})}function L_(e,t){let{tiny:n}=t,r=(e,t,r,i,a,o,s,c,l)=>n.add(e,t,r,i,a,o,s,c,l);for(let{p:t,free:i}of I_(e.bridges,e.buildings.filter(e=>e.k===`terminal`).map(e=>e.p))){let e=t.length,a=e-2,o=i&&e>4&&Math.hypot(t[a]-t[a-2],t[a+1]-t[a-1])<5?a-2:a;for(let e=2;e<=o;e+=2){let a=t[e-2],s=t[e-1],c=t[e],l=t[e+1],u=Math.hypot(c-a,l-s);if(e===o&&i&&u>12){let e=.55,t=a+(c-a)*e,i=s+(l-s)*e,o=Math.atan2(l-s,c-a)-Math.PI/2;F_(r,a,s,t,i,4.3,5.6,9.6,4.2),F_(r,t,i,c,l,3.6,5.4,9.1,4.2),n.add(P_,a+(c-a)*.8,s+(l-s)*.8,0,o,1)}else F_(r,a,s,c,l,4.3,5.6,9.6,u>8?6:0);(e<o||!i)&&n.add(j_,c,l,0,0,1)}if((o>2||Math.hypot(t[2]-t[0],t[3]-t[1])>12)&&n.add(j_,t[0],t[1],0,0,.8,.8,1),i){let e=t[a]-t[a-2],r=t[a+1]-t[a-1];n.add(N_,t[o],t[o+1],0,Math.atan2(r,e)-Math.PI/2,1)}}}function R_(e,t,n){let{tiny:r,homes:i}=n;for(let n of e.buildings)if(n.k===`terminal`){let e=n.p[0],i=c(e)>0?1:-1;for(let n=0;n<e.length;n+=2){let a=(n+2)%e.length,o=e[a]-e[n],s=e[a+1]-e[n+1],c=Math.hypot(o,s),l=s/c*i,u=-o/c*i;if(c<22)continue;let d=(e[n]+e[a])/2,f=(e[n+1]+e[a+1])/2,p=Math.atan2(s,o);if([10,16,24,32].some(e=>t.get(d+l*e,f+u*e)&1)&&![10,20,30].some(e=>t.get(d+l*e,f+u*e)&256)){r.add(hp,d+l*4.4,f+u*4.4,9.4,p,c-2,8.8,.9,m_),r.add(hp,d+l*8.7,f+u*8.7,8.9,p,c-2,.5,1.9,0xe0603f);for(let e=-c/2+5;e<c/2-3;e+=11)r.add(hp,d+o/c*e+l*7.8,f+s/c*e+u*7.8,.5,p,.7,.7,9,0xcfcabf);r.add(hp,d+l*5,f+u*5,.5,p,c,9,.7,0xe6ded0)}}}for(let t of e.buildings)if(t.k===`station`){let e=l(t.p[0]);i.add(B_,e.x,e.y,t.h*p_,e.a,e.w*.96,e.d*.9,33-t.h*p_,0xf4e6cf),r.add(z_,e.x,e.y,33,e.a,e.w*1.04,e.d*1.06,1)}let o=e.stations.find(e=>e.name===`RailLink`);if(o)for(let n of e.rail)for(let i of u(n,14,6.5)){let s=Math.hypot(i.x-o.x+60,i.y-o.y+25);s>190||e.rail.some(e=>e!==n&&a(i.x,i.y,e).d<3.4)||t.get(i.x,i.y)&1||a(i.x,i.y,n).d<5||(r.add(hp,i.x,i.y,.6,i.a,14.2,4.6,2.2,0xe6ded0),s<120&&(r.add(hp,i.x,i.y,2.8,i.a,.6,.6,5,9411228),r.add(hp,i.x,i.y,7.8,i.a,14.2,5,.6,0xe0603f)),t.box(i.x,i.y,14,8,i.a,1))}V_(e,n)}var z_=X(e=>{for(let t of[-.46,-.15,.15,.46])for(let n of[-.46,.46])e.color(0xd9d3c6,8).box(t,n,.012,.03,0,8.4);e.color(0xe9e0cf,8).box(0,.36,.98,.24,0,1).box(0,-.36,.98,.24,0,1);let t=e=>{let t=e/8*Math.PI;return[.5*Math.cos(t),8+4.6*Math.sin(t)]};for(let n=0;n<8;n++){let[r,i]=t(n),[a,o]=t(n+1);e.color(n===3||n===4?0xbcd6dc:0xfaf1e0,n===3||n===4?5:7),Z(e,[[-.5,r,i],[.5,r,i],[.5,a,o],[-.5,a,o]],[0,(r+a)/2,.5]),e.color(0xfaf5ea,8);for(let t of[-1,1])Z(e,[[t*.5,r,i],[t*.5,a,o],[t*.5,a*.93,8+(o-8)*.8],[t*.5,r*.93,8+(i-8)*.8]],[t,0,0])}}),B_=X(e=>{e.color(Y,0).walls([[-.5,-.5,.5,-.5,.5,.5,-.5,.5]],0,1).flat([[-.5,-.5,.5,-.5,.5,.5,-.5,.5]],1)});function V_(e,{tiny:t}){let n=e.buildings.find(e=>e.k===`tower`);if(!n)return;let{x:r,y:i}=l(n.p[0]),a=n.h*p_+6;t.draw(r,i,e=>{let t=(t,n,a,o,s,c=s)=>{let l=Math.cos(t*.5236),u=Math.sin(t*.5236),d=(e,t,a)=>[r+l*e-u*n*t,i+u*e+l*n*t,a];Z(e,[d(s,1,a),d(s,-1,a),d(c,-1,o),d(c,1,o)],[l,u,0])};e.color(0xf3ece0,8).prism(r,i,8.15,0,64,12).prism(r,i,8.15,64,79,12,12.4);for(let n of[14,28,42,56]){e.color(6845040,6);for(let e=1.5;e<12;e+=3)t(e,.7,n-8,n-2,7.92);e.color(0xd9cfbd,8).prism(r,i,8.3,n,n+.8,12)}e.prism(r,i,13.4,79,80.2,12),e.color(9417389,6).prism(r,i,12,80.2,83.4,12,12.4).color(5210776,6).prism(r,i,12.4,83.4,a,12,14),e.color(0xf3ece0,8);for(let e=0;e<12;e++)t(e,.3,80.2,a,12.1,14.1),t(e,.13,80.2,82,13.2);e.color(0xfaf5ea,8).prism(r,i,14.8,a,a+1.4,12,13.8).prism(r,i,5,a+1.4,a+4,10,4.4),e.color(0x9a9d9b,8).prism(r,i,.5,a+4,a+25-7,5,.25).prism(r+3,i+1,.25,a+4,a+12,4,.1).prism(r-3,i-1.5,.25,a+4,a+11,4,.1),e.color(0xe0603f,8).prism(r,i,.7,a+25-7,a+25-6,5)})}var H_=791|n,U_=H_|232,W_=X(e=>{e.color(Y,2).flat([[-.5,-.5,.5,-.5,.5,.5,-.5,.5]],0)}),G_=e=>t=>{t.color(e,8).flat([[-.5,-.5,.5,-.5,.5,.5,-.5,.5]],0)},K_=X(G_(Y),G_(Ef),null),q_=X(G_(Y),null,null),J_=[1,2,3,4,5,6].map(e=>X(t=>{t.color(Y,8),Z(t,[[-.5,0,0],[.5,0,0],[.5,0,1],[-.5,0,1]],[0,1,0]),t.color(Ef,8);for(let n=1;n<e;n++)t.quad([.5,n/e-.09/e,-.05],[-.5,n/e-.09/e,-.05],[-.5,n/e,-.05],[.5,n/e,-.05],[0,0,-1])},e=>{e.color(Y,8),Z(e,[[-.5,0,0],[.5,0,0],[.5,0,1],[-.5,0,1]],[0,1,0])}));function Y_(t,n,r,i,a){let o=e(99),{ground:s,tiny:u}=r;for(let e of t.buildings){let t=Math.abs(c(e.p[0]));if(e.k!==`other`||t<900||e.m)continue;let r=l(e.p[0]),d=Math.cos(r.a),f=Math.sin(r.a);if(n.get(r.x,r.y)&256||t/(r.w*r.d)<.5)continue;!(n.get(r.x+d*(r.w/2+12),r.y+f*(r.w/2+12))&72)&&n.free(r.x,r.y,r.w+34,r.d+38,r.a,2048)&&s.add(W_,r.x,r.y,.42+r.w%1*.04,r.a,r.w+34,r.d+38,1,Q(o,[0xd9d2c4,0xd2cbbe,0xded7c8]));let p=t>2600,m=o()<.5?1:-1;for(let e of[m,-m]){let t=p&&e===m,s=t?15:5.6,c=e*(r.d/2+(t?8.4:5.5)),l=0,h=0,g=o()<.75,_=t?4.3:rh,v=r.w-8;for(let p=-v/2;p<v/2+_;p+=_){let m=r.x+p*d-c*f,y=r.y+p*f+c*d,b=p<v/2&&!(n.get(m,y)&H_)&&n.free(m,y,1,s,r.a,H_);if(t)o()<.16&&(g=!g),b&&g&&o()<.85*a&&u.add(o()<.8?pp:dp,m,y,.6,r.a+(e>0?Math.PI:0)+(o()<.2?Math.PI:0),1.12,1.12,1.12,Q(o,[0xf4f0e6,0xf4f0e6,0xe6e2d8,0xd5d2ca,0xc8553d,4157327,0xd9a441,6130278]),0xd8553d),b&&n.box(m,y,4,16,r.a,512);else{if(b&&l<30){l||(h=p),l++;continue}if(l>3){let e=h+(l-1)*_/2;i.add(r.x+e*d-c*f,r.y+e*f+c*d,.5,r.a,l,.35+o()*.5,o()),n.box(r.x+e*d-c*f,r.y+e*f+c*d,l*_,8,r.a,512)}l=0}}}}}function X_(t,n,r,a,o){let s=e(17),[c,l,u,d]=t.meta.box;for(let[e,f]of Vd.entries()){let[p,m,h,g]=Ld[e],_=t.terminals?.[e]?.p;Z_(t,n,r,a,o,s,f,e===1,(e,t)=>e>Math.max(c,p)&&e<Math.min(u,h)&&t>Math.max(l+20,m)&&t<Math.min(d-20,g)&&(!_||[[0,0],[45,0],[-45,0],[0,45],[0,-45]].every(([n,r])=>i(e+n,t+r,[_]))))}}function Z_(e,t,n,r,i,a,o,s,c){let{tiny:l,ground:u}=n,d=Math.cos(o),f=Math.sin(o),p=(e,t)=>Math.sin(e/190+Math.sin(t/130))+Math.sin(t/170-Math.sin(e/210)),m=Hd,h=[0xd3cbba,0xccc4b3,0xd6cfbf,0xc7bfae,0xcfc7b6],g=[0xa9665a,0xb9826a,0xc9a878,0xd9d0bc,9938831,7444896,5667474],_=0;for(let e=-12e3;e<12e3;e+=m)for(let n=-12e3;n<12e3;n+=40){let r=e*d-n*f,v=e*f+n*d;if(!c(r,v))continue;let y=7;for(;y>2&&!(c(r+d*7.2*y,v+f*7.2*y)&&c(r-d*7.2*y,v-f*7.2*y));)y--;if(y<3)continue;let b=y*14.4+5,x=(y-1)/2;if(!t.free(r,v,b-40,15,o,H_))continue;let S=(e,t)=>[r+e*d-t*f,v+e*f+t*d],C=[90,180,300,450,620].some(e=>(t.get(r-f*e,v+d*e)|t.get(r+f*e,v-d*e))&4),w=a(),T=!C&&[[m,0],[-m,0],[0,40],[0,-40]].some(([e,n])=>{let[r,i]=S(e,n);return!c(r,i)||!!(t.get(r,i)&17)});t.box(r,v,b,31,o,512);let E=h[Math.min(4,Math.max(0,Math.floor((p(r*2.3+400,v*2.3)+2)*1.25)))];{let e=m/2;if(c(...S(0,40))&&t.free(...S(0,20),b,6,o,22)){let t=c(...S(-m,0))?-e-3.7:-b/2,n=c(...S(m,0))?e+3.7:b/2;u.add(K_,...S((t+n)/2,20),.77,o,n-t,8.2,1,0xb0a99c,0xc6bba4);for(let e of[-3.7,3.7])u.add(q_,...S(0,20+e),.8,o,b-6,.35,1,0xf1e9d6);for(let e of[-36,0,36])u.add(q_,...S(e,20),.8,o,9,.35,1,0xf1e9d6)}c(...S(m,0))&&t.free(...S(e,0),6,31,o,22)&&u.add(K_,...S(e,0),.772,o,7.4,32,1,0xb0a99c,0xc6bba4)}if(T&&++_%3!=1){if(_%7==0){u.add(W_,r,v,.36,o,b+2,40,1,9341829);for(let e=-3;e<=3;e++)u.add(W_,...S(e*9.6,0),.38,o,.5,35,1,0xf1e9d6);for(let e=-3;e<3;e++)l.add(hp,...S(e*9.6+4.8,0),.4,o,1.8,2.6,2.8,0xeae5da);for(let e of[-30,0,30])l.add(hp,...S(e,0),.4,o,.6,.6,6,9277842);l.add(hp,...S(0,0),6,o,b-8,9,.7,0xe3e6e4)}else if(u.add(W_,r,v,.36,o,b+5,40,1,E),!s){for(let e=0;e<12;e++)if(a()<.7){let[t,n]=S((e-5.5)*5.6,0);l.add(pp,t,n,.4,o,1.08,1.08,1.08,0xe6e2d8)}}continue}let D=Math.round(n/40),O=Math.round(e/m);if(D%12==6&&O%5!=0){u.add(W_,r,v,.36,o,b+2,40,1,E),u.add(K_,r,v,.78,o,m+.1,4.2,1,9076078,0xb5a78f);for(let e of[-.75,.75])u.add(q_,...S(0,e),.8,o,m+.1,.24,1,4866104);if(!s&&a()<.6)for(let e=-2;e<=2;e++){let[t,n]=S(e*14.6,0);l.add(hp,t,n,1.6,o,13.8,2.8,.9,5919564),l.add(hp,t,n,2.5,o,12.2,2.5,a()<.5?5.4:2.7,Q(a,vp))}t.box(r,v,b,8,o,16);continue}if(D%15==0&&O%4!=0){u.add(W_,r,v,.36,o,b+5,40,1,E);continue}u.add(W_,r,v,.34,o,b+5,40,1,E),u.add(W_,...S(2.5,-2.5),.35,o,b+1,33,1,0xb5ac9b);let k=s&&((D*3+O*5)%7+7)%7==0;if(s&&!k){u.add(K_,r,v,.765,o,b-1,31.4,1,0xc3baa8,0xc9bea8);for(let e of[-15,0,15])u.add(q_,...S(0,e),.79,o,y*14.4,.4,1,0xf1e9d6);for(let e=0;e<=y;e++)u.add(q_,...S((e-y/2)*14.4,0),.79,o,.4,30,1,0xf1e9d6);continue}let A=p(r*.8-900,v*.8+300)+(C?1.1:0);if(!k&&(A<-1.7||A<-.9&&w>.85)){for(let e of[-17.5,17.5])u.add(W_,...S(0,e),.36,o,b-6,.35,1,0xe8dfc9);if(w<.18){let e=Q(a,[0xe6e2d8,0xd5d2ca]);for(let t=0;t<8;t++)if(a()<.8*i){let[n,r]=S((t-3.5)*4.6,0);l.add(pp,n,r,.4,o,1.08,1.08,1.08,e)}}continue}u.add(K_,r,v,.765,o,b-1,31.4,1,0xb9b1a2,0xc6bca7);let j=s||A<.4;if(k||w<.985){let e=j?a()<.35?2:3:C?a()<.4?3:a()<.8?4:5:a()<.3?3:a()<.8?4:5,t=Math.floor((p(r*.9+2100,v*.9-700)+2)*1.75+(a()-.5)*2.4),n=g[Math.min(g.length-1,Math.max(0,t))],i=g[Math.min(g.length-1,g.indexOf(n)+1)],s=a()<(j?.12:.05)?Math.floor(a()*y):-1,c=a()<(j?.22:.1)?1+Math.floor(a()*7):-9,u=Array.from({length:y},(t,n)=>n===s||k&&n>3?0:k?n===3?1:2:Math.max(1,e-+(n===0||n===y-1)-(a()<.1))).map(e=>Array.from({length:9},(t,n)=>!e||n===c||n===c+1||a()<.03?0:Math.max(1,e-+(a()<.1)))),d=[0,1,2,3,4].map(()=>a()<.9?n:i),f=(e,t)=>e<0||t<1||e>y-1||t>8?0:u[e][t]*2.9;for(let e=0;e<y;e++)for(let t=1;t<=8;t++){let n=f(e,t),r=a()<.985?d[t>>1]:Q(a,g),i=bf(r,1711135,.42);if(!n)continue;let s=(a,s,c,u,d)=>{if(d>=n)return;let[f,p]=S((e-x)*14.4+a,(t-4.5)*3.75+s);l.add(J_[Math.round((n-d)/2.9)-1],f,p,.4+d,o+c,u,1,n-d,r,i)};l.add(mp,...S((e-x)*14.4,(t-4.5)*3.75),.4+n,o,13.7,3.6,1,r),s(0,1.8,0,13.7,f(e,t+1)),s(0,-1.8,Math.PI,13.7,f(e,t-1)),s(6.85,0,-Math.PI/2,3.6,f(e+1,t)),s(-6.85,0,Math.PI/2,3.6,f(e-1,t))}if(!j&&a()<.2){let[e,t]=S((Math.floor(a()*(y-1))-x+.5)*14.4,0);l.add($_,e,t,.4,o,1,1,1)}else if(!j&&a()<.15){let[e,t]=S((a()-.5)*b*.8,19.9);l.add(e1,e,t,.4,o+(a()<.5?0:Math.PI),1,1,1)}}else if(w<.97){let e=Q(a,[0xf4f0e6,0xe6e2d8,0xd5d2ca]);for(let t=0;t<15;t++)if(a()<.85*i){let[n,r]=S((t-7)*4.6,0);l.add(pp,n,r,.4,o,1.08,1.08,1.08,a()<.8?e:4157327)}}}}function Q_(e){e.color(0xcfa555,8);for(let t of[-3.2,3.2])for(let n of[-17.6,17.6])e.box(t,n,1.3,1.3,0,20);for(let t of[-17.6,17.6])e.box(0,t,8,1.4,0,1.3);for(let t of[-3.2,3.2])e.box(t,0,1.6,37.5,19,21.2);e.color(0xf1ece0,8).box(0,6,5.6,4.6,18.4,22),e.color(4016724,8).box(-3.2,-15.5,1.8,2.6,15,18)}var $_=X(e=>{Q_(e),e.color(3093302,8);for(let t of[-4.4,-1.6,1.6,4.4])for(let n of[-17.6,17.6])e.box(t,n,1.5,1.8,0,1.6);for(let t of[-1.6,1.6])for(let n of[5,7])e.box(t,n,.16,.16,16.6,18.4);e.color(0xcfa555,8).box(0,6,6.4,2.4,16,16.6),e.color(0xe6e0d2,8);for(let t of[-19,19])e.box(-3.2,t,.7,.5,1.3,19)},Q_),e1=X(e=>{e.color(0xdcd5c3,8);for(let t of[-2.4,2.4])for(let n of[-4.6,4.6])e.box(t,n,.5,.6,0,11.5);e.box(0,0,5.4,10,11,12.2),e.color(0xb98270,8).box(2.6,4.2,1.6,1.8,9,11.5).color(3093302,8);for(let t of[-2.4,2.4])for(let n of[-4.6,-1.5,1.5,4.6])e.box(t,n,.7,1.4,0,1.4);e.color(0xcfa555,8).box(0,0,2.6,6.2,8.2,8.8)});function t1(e){let t=(e.industrial??[]).map(e=>{let t=e[0],n=1/0,r=1/0,i=-1/0,a=-1/0;for(let e=0;e<t.length;e+=2)n=Math.min(n,t[e]),i=Math.max(i,t[e]),r=Math.min(r,t[e+1]),a=Math.max(a,t[e+1]);return{p:e,a:n,b:r,c:i,d:a}});return(e,n)=>Rd(e,n,250)||t.some(t=>e>t.a&&e<t.c&&n>t.b&&n<t.d&&i(e,n,t.p))}function n1(t,n,r){let i=new Set;for(let e of[`minor`,`mid`,`major`])for(let n of t.roads[e])for(let e of u(n.p,40))for(let t=-2;t<=2;t++)for(let n=-2;n<=2;n++)t*t+n*n<6&&i.add(`${Math.floor(e.x/60)+t},${Math.floor(e.y/60)+n}`);let a=t1(t),o=e(404),{homes:s,ground:c,plant:l}=r,[d,f,p,m]=t.meta.box,h=-.55,g=Math.cos(h),_=Math.sin(h);for(let e=-14e3;e<14e3;e+=34)for(let t=-14e3;t<14e3;t+=34){let u=(d+p)/2+e*g-t*_,v=(f+m)/2+e*_+t*g;if(u<d+30||u>p-30||v<f+30||v>m-30||Rd(u,v,60))continue;if(!i.has(`${Math.floor(u/60)},${Math.floor(v/60)}`)){let e=Math.sin(u/210+Math.sin(v/160)*1.3)+Math.sin(v/185-Math.sin(u/240)*1.2),t=e>.5?3:e>-.3?1:+(o()<.12);for(let e=0;e<t;e++){let e=u+(o()-.5)*40,t=v+(o()-.5)*40;n.get(e,t)&U_||Ym(l,o,e,t,1.1,4)}continue}if(Math.round(e/34)%4==0||Math.round(t/34)%5==0||!n.free(u,v,30,30,h,U_))continue;n.box(u,v,28,28,h,512);let y=o();if(y<.1){for(let e=0;e<3;e++)Ym(l,o,u+(o()-.5)*20,v+(o()-.5)*20,1,4);continue}if(!a(u,v)){Qm(o,r,u,v,h,24,28);continue}c.add(W_,u,v,.3,h,32,32,1,Q(o,[0xd9d2c4,0xd2cbbe,0xded7c8,0xcfc8bc]));let b=12+o()*16,x=10+o()*12,S=y<.5?6+o()*6:10+o()*8;s.add(i1,u,v,0,h,b,x,S,Q(o,[0xe9dcc0,0xd8c5aa,0xc48368,0xcfdbe0,0xf0d9b8,0xb8705a,0xe4dfd4]),Q(o,[0xd8d0c2,0xc9c2b6,0xe4dccb,0xb9b3aa,0xa9bcc0,9411235]),Q(o,[0xf2e8d6,0xc8553d,4157327,6130278,0xd9a441]))}}function r1(t,n,r,i,a,o){let s=t1(t),c=e(230),{tiny:l,ground:d,homes:f,plant:p}=i;for(let[e,m]of[[44,34],[26,20]])for(let h of[`mid`,`minor`])for(let g of t.roads[h])if(!g.b)for(let t of[-1,1])for(let _ of u(g.p,e+5,t*(g.w*1.15/2+4+m/2))){if(!n.free(_.x,_.y,e+2,m,_.a,U_)||r.get(_.x,_.y)&1024)continue;let u=Math.cos(_.a),g=Math.sin(_.a),v=c(),y=!Rd(_.x,_.y),b=(e,n)=>[_.x+e*u-n*g*t,_.y+e*g+n*u*t],x=_.a+(t<0?Math.PI:0);if(!(v>.93||!y&&(c()<.9||Ud(_.x,_.y)===1))){if(n.box(_.x,_.y,e,m,_.a,512),v>.8){if(!y)continue;for(let t=0;t<e/7;t++){let[t,n]=b((c()-.5)*e,(c()-.5)*m);Ym(p,c,t,n,1.1,4)}d.add(W_,_.x,_.y,.3,_.a,e,m,1,0xb9c79b)}else if(h===`minor`&&!s(_.x,_.y)){let t=e>30?2:1;for(let n=0;n<t;n++){let[r,a]=b((n-(t-1)/2)*(e/t),0);Qm(c,i,r,a,x,e/t-1,m)}}else if(d.add(W_,_.x,_.y,.36,_.a,e+2,m+4,1,Q(c,[0xd9d2c4,0xd2cbbe,0xded7c8,0xcfc8bc])),v<(y?.5:.3)){let t=e*(.55+c()*.35),n=m*.42,r=5.5+c()*4,o=b((c()-.5)*(e-t)*.8,m*.22),s=Q(c,[0xd8d0c2,0xc9c2b6,0xe4dccb,0xb9b3aa,0xa9bcc0]);f.add(i1,o[0],o[1],0,x,t,n,r,Q(c,[0xe9dcc0,0xd8c5aa,0xc48368,0xcfdbe0,0xf0d9b8,0xb8705a]),s,Q(c,[0xf2e8d6,0xc8553d,4157327,6130278,0xd9a441])),i.fine.add(hp,o[0]+u*t*.2,o[1]+g*t*.2,r+.3,x,2.2,1.8,1.4,0xdad7cf);let l=b(0,-m*.26);a.add(l[0],l[1],.5,_.a,Math.floor((e-4)/rh),.35+c()*.5,c())}else if(v<.55)for(let t of m>30?[-10,.6,10.5]:[-5,5]){let n=b(0,t);a.add(n[0],n[1],.5,_.a,Math.floor((e-4)/rh),.4+c()*.55,c())}else for(let t=-e/2+4;t<e/2-2;t+=4.4)if(c()<.6*o){let e=b(t,m>30?4:0);l.add(pp,e[0],e[1],.5,x+(c()<.2?Math.PI:0),1.1,1.1,1.1,Q(c,[0xf4f0e6,0xf4f0e6,0xe6e2d8,0xd5d2ca,0xc8553d,4157327,0xd9a441]))}}}}var i1=X(e=>{let t=e=>[[-e,-e,e,-e,e,e,-e,e]];e.color(Y,0).walls(t(.5),0,1).color(Ef,7).flat(t(.5),1),e.color(Df,8).box(0,-.53,1,.1,.62,.8)});function a1(t,n,r,i){let a=e(61);for(let e of t.rail){let t=u(e,19.5),o=a()<.25,s=a(),c=Q(a,vp);for(let e of t){if(a()<.07&&(o=a()<.2,s=a(),c=Q(a,vp)),!o||a()>i||!Rd(e.x,e.y,400)||n.get(e.x,e.y)&5)continue;let t=e.a-Math.PI/2,l=r.tiny;s<.4?(l.add(hp,e.x,e.y,1.8,e.a,18,3,1.1,5919564),l.add(hp,e.x,e.y,2.9,e.a,14,2.9,a()<.6?6.6:3.3,Q(a,vp))):s<.7?l.add(hp,e.x,e.y,1.9,e.a,18,3.2,4.4,a()<.7?c:9071186):l.add(o1,e.x,e.y,1.8,t,1,1,1,a()<.6?4146248:0xe6e2d8)}}}var o1=X(e=>{e.color(Y,8);for(let t=0;t<6;t++){let n=t/6*3.1416-.2,r=(t+1)/6*3.1416+.2;Z(e,[[1.6*Math.cos(n),-8.5,2+1.6*Math.sin(n)],[1.6*Math.cos(n),8.5,2+1.6*Math.sin(n)],[1.6*Math.cos(r),8.5,2+1.6*Math.sin(r)],[1.6*Math.cos(r),-8.5,2+1.6*Math.sin(r)]],[Math.cos((n+r)/2),0,Math.sin((n+r)/2)])}e.box(0,0,1,1,3.4,4.2)}),s1=X(e=>{e.color(9277842,8);for(let[t,n]of[[1,0],[-1,0],[0,1]])Z(e,[[-.2*n,.2*t,0],[.2*n,-.2*t,0],[.2*n,-.2*t,9],[-.2*n,.2*t,9]],[t,n,0]);e.color(0xe9e4d8,8).flat([[0,-.35,2.8,-.35,2.8,.35,0,.35]],9.1)}),c1=X(e=>{e.color(9146514,8).box(-.5,0,.04,.6,0,9).box(.5,0,.04,.6,0,9).box(0,0,1,.5,8.3,9),e.color(3109719,8).box(-.2,-.5,.3,.3,6.6,10).box(.22,-.5,.32,.3,6.8,9.8),e.color(0xeef2ea,8);for(let[t,n]of[[-.2,8.9],[-.2,7.6],[.22,8.4]])Z(e,[[t-.1,-.68,n],[t+.1,-.68,n],[t+.1,-.68,n+.5],[t-.1,-.68,n+.5]],[0,-1,0])}),l1=X(e=>{e.color(8093568,8).prism(0,0,.7,0,15,6),e.color(0xfaf5ea,8).box(0,0,16,1,13,21),e.color(Y,8);for(let t of[-.55,.55])Z(e,[[-7.3,t,13.8],[7.3,t,13.8],[7.3,t,20.2],[-7.3,t,20.2]],[0,t,0])}),u1=X(e=>{e.color(0xd8d3c8,8).prism(0,0,.3,0,8,4,.2),e.color(0xe8772e,8),d1(e)});function d1(e){for(let t=0;t<4;t++){let n=7.5,r=.9-t*.14,i=.9-(t+1)*.14;e.color(t%2?0xfaf5ea:0xe8772e,8);for(let a of[-1,1])Z(e,[[t*1.3,a*r,n],[(t+1)*1.3,a*i,n],[(t+1)*1.3,0,n+i],[t*1.3,0,n+r]],[0,a,1])}}var f1=X(e=>{e.color(0xbfc4c0,8);for(let t of[-1,1])Z(e,[[-6,t*.12,0],[6,t*.12,0],[6,t*.12,2.3],[-6,t*.12,2.3]],[0,t,0])});function p1(t,n,r,a,o){let s=e(8),c=a.fine;for(let e of[`mid`,`major`])for(let i of t.roads[e]){if(s()>o)continue;let t=i.w/2+1,a=e===`major`?64:52;for(let o of[-1,1])for(let s of u(i.p,a*2,o*-t,o<0?a/2:a*1.5))e===`major`&&o>0||!(r.get(s.x,s.y)&1024)&&!(n.get(s.x,s.y)&2566)&&c.add(s1,s.x,s.y,.5,s.a+(o<0?-Math.PI/2:Math.PI/2));if(e===`major`&&i.w===13)for(let e of u(i.p,900,0,420))s()<.55&&!i.b&&c.add(c1,e.x,e.y,.6,e.a-Math.PI/2,i.w*1.15+4,1,1);if(e===`major`&&i.w===13)for(let e of u(i.p,1300,-22,700))n.free(e.x,e.y,14,8,e.a,2839)&&!(r.get(e.x,e.y)&1024)&&c.add(l1,e.x,e.y,0,e.a-1.2,1,1,1,Q(s,[0xd9a441,7315624,0xc8553d,6130278]))}for(let e of t.airfield){let t=[...e[0],e[0][0],e[0][1]];for(let e of u(t,12))n.get(e.x,e.y)&23||c.add(f1,e.x,e.y,.4,e.a)}for(let e of t.lots){let t=l(e[0]),n=Math.hypot(t.w,t.d)/2;for(let r=Math.ceil((t.x-n)/46)*46;r<t.x+n;r+=46)for(let a=Math.ceil((t.y-n)/46)*46;a<t.y+n;a+=46)i(r,a,e)&&s()<o&&c.add(s1,r,a,.5,t.a)}for(let e of t.runways)for(let[t,r]of[[e.ends[0],e.ends[1]],[e.ends[1],e.ends[0]]]){let e=Math.hypot(t.x-r.x,t.y-r.y),i=(t.x-r.x)/e,a=(t.y-r.y)/e,o=t.x+i*190,s=t.y+a*190,l=Math.atan2(a,i);if(n.free(o,s,8,44,l,2311))for(let e=-7;e<8;e++)c.add(hp,o-a*e*2.8,s+i*e*2.8,.4,l,2.2,.5,2.4,0xe8641f)}t.socks?.forEach((e,t,n)=>{t%2==0&&c.add(u1,n[t],n[t+1],.4,.6,1.5)})}var m1=class extends d{under;marks=[];constructor(e,t){super(e.meta.box),this.under=t}get(e,t){return super.get(e,t)|this.under.get(e,t)}box(...e){return this.marks.push(e),super.box(...e)}};function h1(e,t,n=()=>{}){let r=innerWidth<700?.45:1,i=new Xf,a=new Set,o=null,s=[],c,l,u=new Xf,d=new Xf,f=new ch,h=new ch;h.add(0,0,-60,0,1,0,0);let g=h.build();e.scene.add(...g);let _={homes:u,plant:u,tiny:u,ground:u,fine:u.small},v=[()=>{c=p(t)},()=>{l=m(t);for(let e of $d(t))c.box(e.x-e.uy*4,e.y+e.ux*4,250,62,Math.atan2(e.uy,e.ux),512)},()=>{let e=new m1(t,c),n=new Xf;Xm(t,e),Y_(t,e,{homes:n,plant:n,tiny:n,ground:n,fine:n.small},new ch,r);let a=e.marks.length;X_(t,e,{..._,tiny:i,ground:i},f,r),s=e.marks.slice(a)},function*(){let t=S(e.level().level),r=yield*P(t);o={level:t,meshes:r},w=r;for(let e of r)e.visible=!0;j(e=>{for(let t of r)t.scale.y=e},document.body.classList.contains(`held`)),n()},()=>Zm(t,c,_,f),()=>$m(t,c,_,f,r),()=>Y_(t,c,_,f,r),()=>{for(let e of s)c.box(...e);s=[]},()=>r1(t,c,l,_,f,r),()=>n1(t,c,_),()=>a1(t,c,_,r),()=>p1(t,c,l,_,r),()=>bm(t,$d(t),Zd(t),d),()=>dh(t,c,f),()=>C_(t,c,_,r),()=>L_(t,_),()=>R_(t,c,_),()=>kh(t,c,_,r),()=>eh(t,c,_),()=>nh(t,c,l,_,r)],y=dd(),b=[null,null,null],x=[[12,9],[12,9],[12,9]],S=e=>Wu.light?0:e,C=S(e.level().level),w=[],T=[],E=!1,D=null,O=1,k=!1,A=()=>{let e=[C,1,2,0].find(e=>b[e]);for(let e of w)e.visible=!1;w=e===void 0?[]:b[e];for(let e of w)e.visible=!0;w.length&&!k&&(k=!0,M())},j=(t,n=!1)=>{let r=performance.now(),i=n||matchMedia(`(prefers-reduced-motion: reduce)`).matches,a=n=>{let o=i?1:Math.min(1,(n-r)/550);t(.06+.94*(1-(1-o)**3)),e.renderer.shadowMap.needsUpdate=!0,e.requestRender(),o<1&&requestAnimationFrame(a)};a(r)},M=()=>j(e=>{O=e;for(let e of[...b.flat(),...T])e&&!a.has(e)&&(e.scale.y=O,e.visible||=T.includes(e))}),N=t=>{e.scene.remove(t),a.delete(t),t.geometry.dispose()};function*P(t){let n=new Jf(...x[t]),r=i.bake(t,n);for(;r();)yield;let o=yield*n.slowly(y);for(let t of o)t.visible=!1,a.add(t),e.scene.add(t);return o}let F=t=>{if(b[t]||E)return;E=!0;let n=new Jf(...x[t]),r=u.bake(t,n),i=new Jf(4,3),a=d.bake(t,i);v.push(r,a,function*(){let r=o?.level===t?o.meshes:yield*P(t),a=[...yield*n.slowly(y),...yield*i.slowly(y,!1)];for(let t of a)t.visible=!1,t.scale.y=O,e.scene.add(t);let s=b[t]=[...r,...a];o&&o.level!==t&&Wu.small&&(o.meshes.forEach(N),w===o.meshes&&(w=[]),o=null),o?.level===t&&(o=null),E=!1;let c=w;if(A(),D?.(),D=null,w===c?Wu.small||v.push(()=>{w!==s&&e.prime(s)}):(e.renderer.shadowMap.needsUpdate=!0,e.requestRender()),Wu.small){b.forEach((e,t)=>{e&&e!==w&&(e.forEach(N),b[t]=null)}),b[C]||F(C);return}let l=[C,1,2,0].find(e=>!b[e]);l!==void 0&&F(l)}),I||(I=!0,setTimeout(ne))},I=!1,ee=e=>console.error(e),te=0,ne=()=>{I=!0;let t=e.busy();if(t&&++te%20){setTimeout(ne,100);return}let n=performance.now();try{for(;v.length;){let e=v[0]();if(e!==!0&&(e&&e.next().done===!1?v[0]=()=>e:v.shift()),t||performance.now()-n>8){setTimeout(ne);return}}}catch(e){v.length=0,ee(e)}I=!1};return new Promise((t,n)=>{D=t,ee=n,v.push(()=>{T=f.build(),e.scene.remove(...g);for(let t of T)t.visible=!1,e.scene.add(t);e.addLevel((e,t)=>{C=S(e),b[C]?A():F(C);for(let e of T)e.geometry.setDrawRange(0,t<.58?12:1/0)}),F(C)});let r=!1;e.onRender(()=>{r||(r=I=!0,setTimeout(ne))})})}function g1(e,t){let[n,r,i,a]=t.meta.box,o=new vo({uniforms:td,transparent:!0,premultipliedAlpha:!0,depthWrite:!1,vertexShader:`varying vec2 vP; void main() { vec4 w = modelMatrix * vec4(position, 1.0); vP = w.xz; gl_Position = projectionMatrix * viewMatrix * w; }`,fragmentShader:`varying vec2 vP; uniform sampler2D uNoise; uniform vec4 uBox; uniform vec3 uFog;
${id}
void main() {
  // Dithered within the fade, so it does not band; flat beyond it, so the loading picture packs small.
  float a = edge(vP);
  if (a < 1.0) a = clamp(a + dither() / 255.0, 0.0, 1.0);
  if (a < 0.002) discard;
  gl_FragColor = vec4(uFog, 1.0);
  #include <colorspace_fragment>
  gl_FragColor *= a;
}`}),s=new Ki(new co(6e4,6e4),o);s.rotation.x=-Math.PI/2,s.position.set((n+i)/2,24,-(r+a)/2),s.renderOrder=5,e.scene.add(s)}function _1(e,t,n,r,i=r){let a=n[0]-t[0],o=n[1]-t[1],s=Math.hypot(a,o)||1,c=-o/s*(r/2),l=a/s*(r/2),u=(e,t)=>[e[0]+(t&1?c:-c),e[1]+(t&1?l:-l),e[2]+(t&2?i/2:-i/2)],d=[0,1,3,2].map(e=>u(t,e)),f=[0,1,3,2].map(e=>u(n,e)),p=[[0,0,-1],[c,l,0],[0,0,1],[-c,-l,0]];for(let t=0;t<4;t++){let n=(t+1)%4;Z(e,[d[t],d[n],f[n],f[t]],p[t])}}var v1=471,y1=60,b1=175,x1=18,S1=0xe2dbcd,C1=0xc9c1b2,w1=0xf6f3ec,T1=7829629,E1=0xe9dec8,D1=0xd8d0c2,O1=0xf6efdf;function k1(e,t){let n=t.water.filter(e=>Math.abs(L1(e[0]))>4e5).map(e=>e[0]),i=t.islands.map(e=>e[0]),a=(e,t)=>n.some(n=>r(e,t,n))&&!i.some(n=>r(e,t,n)),o=new lf,s=t.landmarks?.ravenel??[];s.length>4&&I1(o,s,a,t.landmarks?.pylons??[]);for(let e of t.landmarks?.viaducts??[])z1(o,e,a);(t.landmarks?.sumter?.length??0)>6&&B1(o,t.landmarks.sumter,t.landmarks.battery),t.islands.some(e=>r(V1[0],V1[1],e[0]))&&H1(o);for(let e of t.landmarks?.ships??[])e.len>200?W1(o,e):e.len>60&&G1(o,e);let c=new Ki(o.build(),fd(new bo({vertexColors:!0,side:2}),.05));c.castShadow=c.receiveShadow=!0,e.scene.add(c)}function A1(e,t){let n=[],r=0;for(let i=2;i<e.length;i+=2){let a=e[i-2],o=e[i-1],s=e[i],c=e[i+1],l=Math.hypot(s-a,c-o);for(let e=0;e<l;e+=t)n.push([a+(s-a)*e/l,o+(c-o)*e/l,r+e]);r+=l}return n.push([e.at(-2),e.at(-1),r]),n}function j1(e,t,n){let r=A1(e,10),i=r.at(-1)[2],a=t.length===2?t.map(e=>r.reduce((t,n)=>Math.hypot(n[0]-e[0],n[1]-e[1])<Math.hypot(t[0]-e[0],t[1]-e[1])?n:t)[2]).sort((e,t)=>e-t):null,o=a?(a[0]+a[1])/2:n??i/2,s=a?a[1]-a[0]:v1,c=s/2+40;return{pts:r,S:i,mid:o,span:s,height:e=>{let t=Math.abs(e-o);if(t<=c)return y1;let n=e<o?o-c:i-o-c,r=y1*Math.max(0,1-(t-c)/Math.max(n,1));return r-1.8*(1-Math.min(1,r/7))}}}function M1(e){let t=[],n=e.landmarks?.ravenel??[],r=(e,n,r,i)=>{for(let a=1,o=i/2,s=0;a<e.length;a++){let[c,l,u]=e[a],[d,f]=e[a-1],p=Math.hypot(c-d,l-f)||1,m=s%2?r:-r;u<o||(o+=i,s++,n(u)>3&&t.push({x:c-(l-f)/p*m,y:l+(c-d)/p*m,h:n(u)+9}))}};if(n.length>4){let{pts:t,height:i}=j1(n,e.landmarks?.pylons??[]);r(t,i,17,40)}for(let t of e.landmarks?.viaducts??[]){let e=A1(t,12);r(e,R1(e.at(-1)[2]),6,50)}return t}var N1=e=>(e.landmarks?.pylons??[]).map(([e,t])=>({x:e,y:t,h:177}));function P1(e){let t=[],n=e.landmarks?.ravenel??[];if(n.length>4){let{pts:r,height:i}=j1(n,e.landmarks?.pylons??[]);for(let[e,n,a]of r)i(a)>3&&t.push([e,n,26])}for(let n of e.landmarks?.viaducts??[]){let e=A1(n,12),r=R1(e.at(-1)[2]);for(let[n,i,a]of e)r(a)>3&&t.push([n,i,14])}return(e,n)=>t.some(([t,r,i])=>(e-t)**2+(n-r)**2<i*i)}var F1=e=>12+6*Math.min(1,Math.max(0,e+1.8)/14);function I1(e,t,n,r){let i=A1(t,10),a=[0,0],o=-1;i.forEach(([e,t,r],s)=>{n(e,t)?(o<0&&(o=s),r-i[o][2]>a[1]-a[0]&&(a=[i[o][2],r])):o=-1});let{S:s,mid:c,span:l,height:u}=j1(t,r,(a[0]+a[1])/2||void 0),d=e=>i.reduce((t,n)=>Math.abs(n[2]-e)<Math.abs(t[2]-e)?n:t),f=e=>{let t=d(e-20),n=d(e+20),r=Math.hypot(n[0]-t[0],n[1]-t[1])||1;return[(n[0]-t[0])/r,(n[1]-t[1])/r]};for(let t=1;t<i.length;t++){let[n,r,a]=i[t-1],[o,s,c]=i[t],l=u(a),d=u(c);if(l<-1.5&&d<-1.5)continue;let f=F1((l+d)/2);e.color(T1,16),_1(e,[n,r,l],[o,s,d],f*2,2.6);let p=o-n,m=s-r,h=Math.hypot(p,m)||1;e.color(E1,16);for(let t of[-1,1]){let i=-m/h*f*t,a=p/h*f*t;_1(e,[n+i,r+a,l+2],[o+i,s+a,d+2],1,1.4)}if(_1(e,[n,r,l+1.8],[o,s,d+1.8],.9,1.1),t%2){e.color(O1,16);for(let t of[-13,-9,-5,5,9,13])if(Math.abs(t)<f-1){let i=-m/h*t,a=p/h*t;_1(e,[n+i,r+a,l+1.34],[n+i+p*.6,r+a+m*.6,l+(d-l)*.6+1.34],.5,.12)}}}for(let t=25;t<s;t+=45){if(Math.abs(t-c)<l/2+20)continue;let[r,i]=d(t),a=u(t),[o,s]=f(t);a<4||e.color(D1,8).obox(r,i,5,x1*1.6,Math.atan2(s,o),n(r,i)?-.5:0,a-1.3)}for(let t of[-1,1]){let n=c+t*l/2,[r,i]=d(n),[a,o]=f(n),s=-o,p=a,m=Math.atan2(o,a);e.color(C1,14).obox(r,i,24,34,m,-1,6);let h=e=>e<58?6+17*(e-6)/52:23*(1-(e-58)/92)+2.5*((e-58)/92);for(let t=6;t<150;t+=3){let n=h(t+1.5),a=t<y1?7:6-3*(t-y1)/90;for(let o of[-1,1])e.color(S1,14).obox(r+s*n*o,i+p*n*o,a,a,m,t,t+3+.2)}e.color(S1,14).obox(r,i,6,44,m,52,57),e.color(S1,14).obox(r,i,7,8,m,148,b1),e.color(w1,15);for(let t of[-1,1])for(let a=0;a<12;a++){let o=n+t*(24+a*18.5),[c,l]=d(o),f=u(o)+2,m=169-(11-a)*4.2;for(let t of[-1,1])_1(e,[r+s*2.4*t,i+p*2.4*t,m],[c+s*17*t,l+p*17*t,f],1,1)}}}var L1=e=>{let t=0;for(let n=0,r=e.length-2;n<e.length;r=n,n+=2)t+=e[r]*e[n+1]-e[n]*e[r+1];return t/2},R1=e=>t=>Math.min(22,22*Math.min(t,e-t)/500);function z1(e,t,n){let r=A1(t,12),i=R1(r.at(-1)[2]);for(let t=1;t<r.length;t++){let[n,a,o]=r[t-1],[s,c,l]=r[t];e.color(T1,16),_1(e,[n,a,i(o)],[s,c,i(l)],13,2.2),e.color(E1,16);let u=s-n,d=c-a,f=Math.hypot(u,d)||1;for(let t of[-1,1]){let r=-d/f*6.8*t,p=u/f*6.8*t;_1(e,[n+r,a+p,i(o)+1.6],[s+r,c+p,i(l)+1.6],.8,1.2)}}for(let[t,a,o]of r.filter((e,t)=>t%4==2))i(o)>4&&e.color(D1,8).box(t,a,6,6,n(t,a)?.6:0,i(o)-1.1)}function B1(e,t,n){e.color(0xd9cfb4,8).flat([t.slice(0,18)],1.2),e.color(0x9c5f46,8).walls([t],0,9).color(0xb07a5d,8).flat([t],9),n&&e.color(3947839,8).walls([n],0,10.5).color(5921886,8).flat([n],10.5),e.color(0xf2efe8,8).box(3300,-5252,.6,.6,1.2,30),e.color(0xb8323a,8).box(3303,-5252,5.4,.3,25.5,29.5)}var V1=[-100,-2918];function H1(e){let[t,n]=V1,r=[],i=[];for(let e=0;e<=18;e++){let a=Math.PI+Math.PI*e/18;r.push(t+Math.cos(a)*27,n+Math.sin(a)*27),i.push(t+Math.cos(a)*21,n+Math.sin(a)*21)}r.push(t+27,n+16,t-27,n+16),i.push(t+27-6,n+11,t-27+6,n+11),e.color(0x9c5f46,8).walls([r],0,7),e.color(0xb07a5d,8).flat([r,i],7),e.color(9393727,8).walls([i],1.2,7),e.color(0xa9b27c,8).flat([i],2.4);for(let r of[-1,1])e.color(0xa5684d,8).box(t+r*26,n+16,9,9,0,7.8);e.color(0xf2efe8,8).box(t,n+4,.6,.6,2.4,22)}function U1(e){let t=Math.cos(e.a),n=Math.sin(e.a);return(r,i)=>[e.x+r*t+i*n,e.y+r*n-i*t]}function W1(e,t){let n=U1(t),r=t.len,i=Math.min(30,t.beam*.45),a=[[r/2,0],[r*.38,i/2],[-r*.46,i/2],[-r/2,i*.4],[-r/2,-i*.4],[-r*.46,-i/2],[r*.38,-i/2]].flatMap(([e,t])=>n(e,t));e.color(5595242,8).walls([a],-.5,3).color(9082011,8).walls([a],3,14);let o=Math.min(46,t.beam*.66),s=[[r*.49,0],[r*.42,o/2-4],[r*.1,o/2],[-r*.49,o/2],[-r*.49,-o/2+4],[-r*.05,-o/2-8],[r*.2,-o/2-2],[r*.42,-o/2+4]].flatMap(([e,t])=>n(e,t));e.color(8226702,8).walls([s],14,17.5).color(5593437,8).flat([s],17.5),e.color(0xf1ede2,8);for(let i=-r*.45;i<r*.42;i+=14){let[r,a]=n(i,0);e.obox(r,a,7,.9,t.a,17.5,17.65)}let c=t.a+.16;for(let t=0;t<9;t++){let[i,a]=n(-r*.42+t*15,-6-t*2.4);e.obox(i,a,7,.9,c,17.5,17.65)}let[l,u]=n(r*.08,o/2-5);e.color(9410975,8).obox(l,u,44,8,t.a,17.5,30).obox(l,u,28,7,t.a,30,37);let[d,f]=n(r*.04,o/2-5);e.color(5067864,8).obox(d,f,11,6.5,t.a,37,42);let[p,m]=n(r*.12,o/2-5);e.color(7041912,8).box(p,m,1.2,1.2,37,52),e.color(0xb9c0c4,8);for(let i=0;i<6;i++){let[a,o]=n(-r*.38+i*22,(i%2?1:-1)*9);e.obox(a,o,12,3,t.a,17.6,19.2).obox(a,o,2.5,12,t.a,18.4,18.9)}}function G1(e,t){let n=U1(t),r=t.len,i=Math.min(13,Math.max(10,t.beam)),a=[[r/2,0],[r*.3,i/2],[-r*.48,i/2-.6],[-r/2,0],[-r*.48,-i/2+.6],[r*.3,-i/2]].flatMap(([e,t])=>n(e,t));e.color(5068380,8).walls([a],-.5,2).color(9279389,8).walls([a],2,7).color(7239291,8).flat([a],7);let o=(r,i,a,o,s,c)=>{let[l,u]=n(r,0);e.color(c,8).obox(l,u,i,a,t.a,o,s)};o(r*.12,22,8,7,13,0x9aa3a8),o(r*.14,8,6,13,17,0x9aa3a8),o(-r*.02,5,4,7,16,5923174),o(-r*.14,5,4,7,15,5923174),o(r*.3,7,5,7,10,9279389),o(-r*.36,7,5,7,10,9279389),o(-r*.26,7,5,7,10,9279389),o(r*.16,1,1,17,26,7041912)}var K1=`attribute vec4 aLamp; attribute float aMin; varying vec3 vC; varying float vA; varying float vCore; varying float vW;
uniform float uGlow, uTime, uPx, uPpm, uCalm, uZoom; uniform sampler2D uNoise; uniform vec4 uBox;
${rd}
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
  // Lamps go out with the ground they stand on, into the dark at the edge of the map.
  if (vA >= 0.004) vA *= 1.0 - edge((modelMatrix * vec4(position, 1.0)).xz);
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
}`,q1=`varying vec3 vC; varying float vA; varying float vCore; varying float vW;
void main() {
  float d = length(gl_PointCoord * 2.0 - 1.0);
  if (d > 1.0) discard;
  float core = 1.0 - smoothstep(vCore * 0.55, vCore * 1.25, d), h = 1.0 - d;
  gl_FragColor = vec4((vC * (h * h * h * 0.62 + h * h * 0.1) + mix(vC, vec3(1.0), vW) * core) * vA, 1.0);
}`;function J1(e){let t=[],n=[],r=[],i=[],a=new q,o=matchMedia(`(prefers-reduced-motion: reduce)`).matches;return{put:(e,o,s,c,l,u,d={})=>{a.setHex(c,Dt),t.push(e,s,-o),n.push(a.r,a.g,a.b),r.push(l,u+i.length*.618%1*.14,d.kind??0,d.phase??0),i.push(d.zoom??0)},count:()=>i.length,build:()=>{let a=new vi,s=new oi(t,3);a.setAttribute(`position`,s),a.setAttribute(`color`,new oi(n,3)),a.setAttribute(`aLamp`,new oi(r,4)),a.setAttribute(`aMin`,new oi(i,1));let c={uGlow:{value:0},uTime:{value:0},uPx:{value:1},uPpm:{value:1},uCalm:{value:+!!o},uZoom:{value:1},uNoise:td.uNoise,uBox:td.uBox},l=new ga(a,new vo({uniforms:c,vertexShader:K1,fragmentShader:q1,vertexColors:!0,transparent:!0,depthWrite:!1,blending:2}));return l.frustumCulled=!1,l.visible=!1,l.renderOrder=-1,l.onBeforeRender=()=>{let t=e.camera;c.uPx.value=e.renderer.getPixelRatio();let n=innerHeight*t.zoom/(t.top-t.bottom);c.uPpm.value=n*c.uPx.value,c.uZoom.value=n/.31,o||(c.uTime.value=performance.now()/1250%2)},e.scene.add(l),{dim:()=>{let t=c.uGlow.value;return c.uGlow.value=e.air().glow,l.visible=c.uGlow.value>.02,t!==c.uGlow.value},move:(e,t,n)=>{s.array[3*e]=t,s.array[3*e+2]=-n},moved:()=>{s.setUsage(Mt),s.needsUpdate=!0}}}}}function Y1(e,t){let n=J1(e),r=t.map(e=>{let t=n.count();for(let t of e)n.put(0,0,t[2],t[3],t[4],.12);return{from:t,list:e}}),i=n.build();return{dim:i.dim,moved:i.moved,move:(e,t,n,a)=>{let o=Math.cos(a),s=Math.sin(a),{from:c,list:l}=r[e];l.forEach(([e,r],a)=>i.move(c+a,t+e*o-r*s,n+e*s+r*o))}}}var X1=1.5,Z1=4,Q1=.04,$1=.3,e0=(e,t)=>Rd(e,t)&&Ud(e,t)===1;function t0(e,t){let n=matchMedia(`(prefers-reduced-motion: reduce)`).matches,r=innerWidth<700,i=J1(e),a=[],o=P1(t),s=(e,t,n,r)=>{i.put(e,t,n,h,r,$1,{kind:Z1}),a.push(new K(e,n,-t))},c=$d(t).map(e=>({idle:e0(e.x,e.y),at:(t,n)=>[e.x+e.ux*t+e.uy*n,e.y+e.uy*t-e.ux*n]}));C(t).forEach((e,t)=>{o(e.x,e.y)||e0(e.x,e.y)||(e.kind===`major`?i.put(e.x,e.y,10,0xff9a42,.42,Q1,{zoom:t%2?.9:0}):e.kind===`mid`?i.put(e.x,e.y,8,0xffb86a,.34,Q1,{zoom:t%2?.8:0}):r&&t%3!=0||i.put(e.x,e.y,7,0xffb469,.28,Q1,{zoom:t%3==0?.55:r?9:1.5}))});for(let e of w(t))e0(e.x,e.y)||i.put(e.x,e.y,9,0xc4d4ff,.32,Q1,{zoom:2});for(let e of t.buildings){let t=e.h*X1+.6;if(e.k===`parking`)for(let n of g(_(e.p[0]),26))i.put(n.x,n.y,t,0xd6e2ff,.24,$1,{zoom:1.4});t>48&&s(e.p[0][0],e.p[0][1],t+2,.7)}for(let e of nf(t,70))i.put(e.x,e.y,26,0xffd8a4,.8,Q1);for(let e of tf(t))i.put(e.x,e.y,42,0xfff0d6,.62,Q1);c.forEach((e,t)=>{if(e.idle)t%2==0&&s(...e.at(0,38),166,.6);else{s(...e.at(0,10.4),126,.7);for(let t of[91,49,5,-39])i.put(...e.at(0,t),80,0xffc98a,.42,$1,{zoom:+(t===49||t===-39)})}});for(let e of rf(t))i.put(e.x,e.y,16,0xffd9ac,.5,Q1);M1(t).forEach((e,t)=>i.put(e.x,e.y,e.h,0xffc27a,.4,Q1,{zoom:t%2?.8:0}));for(let e of N1(t))s(e.x,e.y,e.h,.8);let l=i.build();e.onAir(()=>{l.dim()});let u=new K,d=0;n||e.addMover(t=>e.air().glow<$1||t-d<62?!1:(d=t,a.some(t=>(u.copy(t).project(e.camera),Math.abs(u.x)<1&&Math.abs(u.y)<1))))}var n0=[],r0=[],i0={w:innerWidth,h:innerHeight};addEventListener(`resize`,()=>{i0.w=innerWidth,i0.h=innerHeight});var a0=(e,t)=>{e.hidden!==t&&(e.hidden=t)},o0=[0,0,0,0],s0=(e,t)=>Math.min(i0.w-t/2-16-o0[1],Math.max(t/2+16+o0[3],e)),c0=(e,t)=>t.some(t=>e[0]<t[2]&&e[2]>t[0]&&e[1]<t[3]&&e[3]>t[1]),l0=new WeakMap,u0=devicePixelRatio;addEventListener(`resize`,()=>{l0=new WeakMap,u0=devicePixelRatio});function d0(e,t,n,r=!0){e.classList.contains(`ship`)&&m0?g0.set(e,[t,n]):p0(e,t,n,r)}function f0(e){let t=e.className.replace(/ (under|to-left|to-right)\b/g,``)+e.textContent,n=l0.get(e);if(n?.[0]!==t){let r=e.getBoundingClientRect();l0.set(e,n=[t,r.width/2,r.height,``])}return n}function p0(e,t,n,r=!0){let i=f0(e),a=`translate(${Math.round((t-i[1])*u0)/u0}px,${Math.round((n-(r?i[2]:0))*u0)/u0}px)`;i[3]!==a&&(e.style.transform=i[3]=a)}var m0=null,h0=e=>{m0=e},g0=new Map,_0=new K,v0=[``,`to-left`,`to-right`,`under`];function y0(e,t,n,r){let i=+!t,a=1/0,o=-1/0,s=e=>{a=Math.min(a,e),o=Math.max(o,e)};return e.forEach((a,o)=>{a[i]>=n&&a[i]<=r&&s(a[t]);for(let c=0;c<o;c++){let o=e[c];for(let e of[n,r])a[i]<e!=o[i]<e&&s(a[t]+(o[t]-a[t])*(e-a[i])/(o[i]-a[i]))}}),[a,o]}function b0(e,t){if(!g0.size||!m0)return;let n=(t,n,r)=>(_0.set(t,r,-n).project(e.camera),[(_0.x+1)*i0.w/2,(1-_0.y)*i0.h/2]),r=m0().map(e=>{let t=e.len/240,r=Math.cos(e.a),i=Math.sin(e.a),a=(a,o,s,c)=>[a,o].flatMap(a=>[-e.w/2,e.w/2].flatMap(o=>[s,c].map(s=>n(e.x+a*t*r-o*i,e.y+a*t*i+o*r,s*t)))),o=[a(-118,122,0,33),a(-96,-68,0,54)],s=o.flat(),c=s.map(e=>e[0]),l=s.map(e=>e[1]);return{name:e.name,blocks:o,bow:n(e.x+120*t*r,e.y+120*t*i,0),stern:n(e.x-120*t*r,e.y-120*t*i,0),mid:n(e.x,e.y,16*t),box:[Math.min(...c),Math.min(...l),Math.max(...c),Math.max(...l)]}}),i=[];for(let[e,[n,a]]of g0){let o=r.find(t=>t.name===e.textContent),[,s,c]=f0(e),l=null;if(o&&!e.hidden){let e=[o.bow[0]-o.stern[0],o.bow[1]-o.stern[1]],n=v0.map(t=>{let n=+(t===``||t===`under`),r=+!n,i=t===``||t===`to-left`?-1:1,a=r?c/2:s,l=Math.min(1,Math.max(0,(Math.abs(e[n]/(e[r]||.01))*a-6)/20)),u=o.mid[r]+l*.4*e[r]*Math.sign(e[n]*i),d=o.blocks.map(e=>y0(e,n,u-a-2,u+a+2)),f=i<0?Math.min(...d.map(e=>e[0]))-9:Math.max(...d.map(e=>e[1]))+9,p=n?u:f+i*s,m=n?i<0?f:f+c:u+c/2;return{side:t,x:p,y:m,box:[p-s-2,m-c-2,p+s+2,m+2]}}).filter(({box:e})=>e.every(Number.isFinite)&&e[0]>=8+o0[3]&&e[2]<=i0.w-8-o0[1]&&e[1]>=44+o0[0]&&e[3]<=i0.h-8-o0[2]&&!c0(e,t)&&!c0(e,i));l=n.find(e=>!r.some(t=>t!==o&&c0(e.box,[t.box])))??n[0]??null}for(let t of v0)if(t){let n=l?.side===t;e.classList.contains(t)!==n&&e.classList.toggle(t,n)}l?p0(e,l.x,l.y):p0(e,n,a),i.push(l?.box??[n-s-2,a-c-2,n+s+2,a+2])}g0.clear()}var x0,S0=()=>{};function C0(e,t){let n=[`#caption`,`.sf-camera-controls`,`.lm-zoom`,`#sf-osm-credit`,`#alert`,`#side`,`#compass`,`#full`].map(e=>document.querySelector(e)).filter(e=>!!e),r=[`#views`,`#chips`,`#dock`,`#maplegend`,`#shipcard`],i=()=>{for(let e of r){let t=document.querySelector(e);t&&!n.includes(t)&&(n.push(t),x0?.observe(t))}r0=n.filter(e=>e.offsetWidth).map(e=>{let t=e.getBoundingClientRect();return[t.left-4,t.top-4,t.right+4,t.bottom+4]});let i=getComputedStyle(t);o0=[i.paddingTop,i.paddingRight,i.paddingBottom,i.paddingLeft].map(e=>parseFloat(e)||0),o0[0]&&r0.push([0,0,innerWidth,o0[0]]),o0[2]&&r0.push([0,innerHeight-o0[2],innerWidth,innerHeight]),e.requestRender()};S0=i;let a=matchMedia(`(max-width: 640px), (max-height: 500px) and (pointer: coarse)`),o=0;x0=new ResizeObserver(()=>{clearTimeout(o),a.matches?i():o=window.setTimeout(i,90)});for(let e of n)x0.observe(e);addEventListener(`resize`,i),i()}var w0=[];function T0(e,t=40){let[n,r,i,a]=e.meta.box,o=Math.ceil((i-n)/t),s=Math.ceil((a-r)/t),c=new Uint8Array(o*s);for(let i of e.water)for(let e=0;e<s;e++){let a=r+(e+.5)*t,s=[];for(let e of i)for(let t=0,n=e.length-2;t<e.length;n=t,t+=2)e[t+1]>a!=e[n+1]>a&&s.push(e[t]+(a-e[t+1])*(e[n]-e[t])/(e[n+1]-e[t+1]));s.sort((e,t)=>e-t);for(let r=0;r+1<s.length;r+=2)for(let i=Math.max(0,Math.ceil((s[r]-n)/t-.5));i<o&&n+(i+.5)*t<s[r+1];i++)c[e*o+i]=1}return(e,i)=>{let a=Math.floor((e-n)/t),l=Math.floor((i-r)/t);return a>=0&&l>=0&&a<o&&l<s&&c[l*o+a]===1}}var E0={"Charleston Harbor":{box:[-200,-4600,3800,-2200],at:[1500,-3400]},"Cooper River":{box:[-2300,2400,-1400,4300],at:[-1850,3300]},"Wando River":{box:[300,2500,1500,3900],at:[1e3,3e3]},"Town Creek":{box:[-2200,700,-1500,2e3],at:[-1800,1300]}},D0=[[`Charleston Harbor`,1500,-3400,0,`water`],[`Cooper River`,-1850,3300,0,`water`],[`Wando River`,1e3,3e3,0,`water`],[`Town Creek`,-1800,1300,0,`water`],[`Wando Welch Terminal`,2450,3950,0,`area plate`],[`Leatherman Terminal`,-2850,4500,0,`area plate`],[`Columbus Street Terminal`,-2e3,-450,0,`area plate`],[`Downtown Charleston`,-2900,-2e3,0,`area`],[`Mount Pleasant`,2600,400,0,`area`],[`Daniel Island`,-300,4700,0,`area`],[`Drum Island`,-1390,909,0,`area`],[`Patriots Point`,700,-1300,0,`area`],[`Fort Sumter`,3310,-5420,0,`area`],[`Castle Pinckney`,-120,-2985,0,`area`],[`Ravenel Bridge`,-420,150,0,`area`],[`USS Yorktown`,139,-1064,45,`area`,1.2]];function O0(e,t,n){let r=[],i=[],a=(t,n,i,a,o,s=0,c=99)=>{let l=document.createElement(`span`);l.className=`label ${n}`,l.textContent=t,e.append(l);let u={el:l,at:new K(i,o,-a),minZoom:s,maxZoom:c,w:0,h:0,pill:n.startsWith(`flow`)};return r.push(u),u};for(let[e,t,n,r,i,o]of D0){let s=a(e,i,t,n,r,o??0,5),c=E0[e];if(!c)continue;let l=[];for(let e=c.box[0];e<=c.box[2];e+=150)for(let t=c.box[1];t<=c.box[3];t+=150)l.push(new K(e,0,-t));l.sort((e,t)=>Math.hypot(e.x-c.at[0],-e.z-c.at[1])-Math.hypot(t.x-c.at[0],-t.z-c.at[1])),s.spots=l}let o=T0(n),s=new Ts,c=new Ei(new K(0,1,0),-.8),l=new G,u=new K,d=(e,n)=>(l.set(e/i0.w*2-1,1-n/i0.h*2),s.setFromCamera(l,t.camera),!!s.ray.intersectPlane(c,u)&&o(u.x,-u.z)),f=new K,p=()=>w0.map(e=>{let n=Math.cos(e.a),r=Math.sin(e.a),i=[[e.len/2,e.w],[e.len/2,-e.w],[-e.len/2-e.back,e.w],[-e.len/2-e.back,-e.w]],a=1/0,o=1/0,s=-1/0,c=-1/0;for(let[l,u]of i){f.set(e.x+l*n-u*r,1,-(e.y+l*r+u*n)).project(t.camera);let i=(f.x+1)*i0.w/2,d=(1-f.y)*i0.h/2;a=Math.min(a,i),s=Math.max(s,i),o=Math.min(o,d),c=Math.max(c,d)}return[a-6,o-6,s+6,c+6]}).filter(e=>e[2]>0&&e[0]<i0.w&&e[3]>0&&e[1]<i0.h),m=(e,t)=>{if(e[0]<16||e[1]<16||e[2]>i0.w-16||e[3]>i0.h-16||c0(e,r0)||c0(e,t))return!1;let n=[e[0]-9,(e[0]+e[2])/2,e[2]+9],r=[e[1]-9,(e[1]+e[3])/2,e[3]+9];for(let e of n)for(let t of r)if(!d(e,t))return!1;for(let t of[e[0]+(e[2]-e[0])/4,e[2]-(e[2]-e[0])/4])for(let n of[e[1]-9,e[3]+9])if(!d(t,n))return!1;return!0};C0(t,e);let h=new K;return t.onRender(()=>{let{w:e,h:n}=i0,i=t.camera.zoom;n0=[...r0];let a=null;for(let o of r){if(o.spots){o.w||(o.el.hidden=!1,o.w=o.el.offsetWidth,o.h=o.el.offsetHeight),a??=p();let r=r=>{h.copy(o.spots[r]).project(t.camera);let i=(h.x+1)*e/2,a=(1-h.y)*n/2;return[i-o.w/2-2,a-o.h-2,i+o.w/2+2,a+2]},s=e=>{if(Math.abs(h.copy(o.spots[e]).project(t.camera).x)>1||Math.abs(h.y)>1)return null;let n=r(e);return m(n,a)&&!c0(n,n0)?n:null},c=i>=o.minZoom&&i<=o.maxZoom&&o.pick!==void 0?s(o.pick):null;if(!c&&i>=o.minZoom&&i<=o.maxZoom){o.pick=void 0;for(let e=0,n=0;e<o.spots.length&&!c&&n<80;e++)h.copy(o.spots[e]).project(t.camera),Math.abs(h.x)>.95||Math.abs(h.y)>.95||(n++,(c=s(e))&&(o.pick=e))}if(a0(o.el,!c),!c)continue;d0(o.el,(c[0]+c[2])/2,c[3]-2),n0.push(c);continue}h.copy(o.at).project(t.camera);let r=o.pill?1.1:1,s=i>=o.minZoom&&i<=o.maxZoom&&Math.abs(h.x)<r&&Math.abs(h.y)<r;s&&!o.w&&(o.el.hidden=!1,o.w=o.el.offsetWidth,o.h=o.el.offsetHeight);let c=s0((h.x+1)*e/2,o.w),l=Math.min(n-16-o0[2],Math.max(o.h+16+o0[0],(1-h.y)*n/2)),u=[c-o.w/2-2,l-o.h-2,c+o.w/2+2,l+2],d=s&&n0.find((e,t)=>t>=r0.length&&c0(u,[e]));d&&(l=l-o.h/2<(d[1]+d[3])/2?d[1]:d[3]+o.h,u=[u[0],l-o.h-2,u[2],l+2]),s&&c0(u,r0)&&(s=!1),a0(o.el,!s),s&&(d0(o.el,c,l),n0.push(u))}let o=[...n0];queueMicrotask(()=>b0(t,o))}),{set(e){for(let e of i)e.el.remove(),r.splice(r.indexOf(e),1);i=e.map(e=>a(e.text,e.cls,e.x,e.y,e.h))}}}function k0(e,t){let n=new vo({uniforms:td,transparent:!0,depthWrite:!1,blending:2,vertexShader:`varying vec2 vAt; varying vec2 vP; void main() { vec4 w = modelMatrix * instanceMatrix * vec4(position, 1.0); vAt = position.xz * 2.0; vP = w.xz; gl_Position = projectionMatrix * viewMatrix * w; }`,fragmentShader:`varying vec2 vAt, vP; uniform sampler2D uNoise; uniform vec4 uBox; uniform float uGlow, uTime;
${id}
void main() {
  float d = length(vAt), n = texture2D(uNoise, vP / 90.0 + uTime * 0.01).g, a = pow(max(1.0 - d, 0.0), 1.7) * (0.55 + 0.9 * n);
  gl_FragColor = vec4(vec3(0.34, 0.245, 0.14) * a * uGlow * (1.0 - edge(vP)), 1.0);
}`}),r=new ia(new co(1,1).rotateX(-Math.PI/2),n,t.length),i=new Hn,a=new vn,o=new K,s=new K,c=new K(0,1,0);return r.frustumCulled=!1,r.renderOrder=-2,e.onAir(()=>{r.visible=e.air().glow>.02}),e.scene.add(r),(e,n,l,u)=>{r.setMatrixAt(e,i.compose(o.set(n,1.05,-l),a.setFromAxisAngle(c,u-Math.PI/2),s.set(t[e][1],1,t[e][0]))),r.instanceMatrix.needsUpdate=!0}}var A0=28,j0=3,M0=400,N0=60,P0=(e,t,n)=>{if(t<=e)return n<t?0:1;let r=Math.max(0,Math.min(1,(n-e)/(t-e)));return r*r*(3-2*r)},F0=(e,t,n)=>e+(t-e)*n;function I0(e,t,n){let r=t.length*29*j0,i=new Float32Array(r*2),a=new Float32Array(r*4),o=[],s=t.map(e=>e.bow+e.stern+e.astern);t.forEach((e,t)=>{let n=e.half*1.1+s[t]*(e.open+.07);for(let r=0;r<=A0;r++)for(let c=0;c<j0;c++){let l=(t*29+r)*j0+c;i.set([(c-1)*n,s[t]*r/A0],l*2),a.set([e.half,e.bow+e.stern,s[t],e.open],l*4),r&&c&&o.push(l-j0-1,l-j0,l-1,l-j0,l,l-1)}});let c=new ri(new Float32Array(r*3),3).setUsage(Mt),l=new ri(new Float32Array(r*4),4).setUsage(Mt),u=new ri(new Float32Array(r),1).setUsage(Mt),d=new vi;d.setAttribute(`position`,c),d.setAttribute(`way`,l),d.setAttribute(`arms`,u),d.setAttribute(`at`,new ri(i,2)),d.setAttribute(`ship`,new ri(a,4)),d.setIndex(o);let f=new Ki(d,new vo({uniforms:td,transparent:!0,depthWrite:!1,side:2,vertexShader:`attribute vec2 at; attribute vec4 ship, way; attribute float arms; varying vec3 vAt; varying vec2 vP; varying vec4 vShip, vWay;
void main() {
  vec4 w = modelMatrix * vec4(position, 1.0);
  vAt = vec3(at, arms); vShip = ship; vWay = way; vP = w.xz;
  gl_Position = projectionMatrix * viewMatrix * w;
}`,fragmentShader:`varying vec3 vAt; varying vec2 vP; varying vec4 vShip, vWay; uniform sampler2D uNoise, uDepth; uniform vec4 uBox; uniform float uNight;
void main() {
  float beam = vShip.x, d = vAt.y, side = abs(vAt.x), px = max(fwidth(vAt.x), fwidth(vAt.y));
  // Foam lies still on the water while the ship moves on: its pattern is fixed to the course, not to the hull.
  float n = texture2D(uNoise, vec2(vAt.x / 70.0, vWay.x / 190.0)).g, f = texture2D(uNoise, vec2(vAt.x, vWay.x) / 48.0 + 0.37).g;
  // Arms: narrow by the bow, wider and fainter as they open, softer on the inside.
  float line = beam * 0.55 + d * vShip.w, thin = beam * 0.16 + d * 0.022, w = thin + px * 0.7, off = side - line;
  if (off < 0.0) w *= 1.8;
  float arm = exp(-off * off / (w * w)) * thin / (thin + px * 0.7) * smoothstep(0.0, beam * 3.0, d) * (1.0 - smoothstep(0.3, 1.0, d / vShip.z)) * (0.5 + 0.8 * n);
  // Another ship is close to one side: that arm fades out before it.
  float room = vAt.x < 0.0 ? vWay.z : vWay.w;
  arm *= vAt.z * (1.0 - smoothstep(room * 0.5, room, side));
  // Churn: close and pale at the stern, spreading a little and breaking into patches as it settles.
  float b = d - vShip.y, k = clamp(b / (vShip.z - vShip.y), 0.0, 1.0), broad = beam * (0.75 + 0.55 * k);
  float patches = mix(1.0, smoothstep(0.28, 0.72, n * 0.55 + f * 0.45), 0.3 + 0.6 * k);
  float churn = (1.0 - smoothstep(broad * 0.3, broad, side)) * smoothstep(-beam * 0.6, beam * 0.5, b) * pow(1.0 - k, 1.6) * patches;
  // Gone before the bank: uDepth's blue is clear water, and its red is nothing at all on land (glowmap.ts).
  vec2 uv = vec2((vP.x - uBox.x) / (uBox.z - uBox.x), (-vP.y - uBox.y) / (uBox.w - uBox.y));
  vec3 sea = texture2D(uDepth, uv).rgb;
  float a = (arm * 0.24 + churn * 0.42) * vWay.y * smoothstep(0.55, 0.8, sea.b) * smoothstep(0.05, 0.25, sea.r) * (1.0 - 0.6 * uNight);
  if (a < 0.003) discard;
  gl_FragColor = vec4(mix(vec3(0.60, 0.78, 0.80), vec3(0.055, 0.105, 0.19), uNight), min(a, 0.6));
  #include <colorspace_fragment>
}`})),p={x:0,y:0,a:0};f.frustumCulled=!1,f.renderOrder=-3,e.scene.add(f);let m=e=>{let t=e.back?e.total-e.d:e.d,n=Math.min(700,e.total*.3);return P0(0,n,t)*P0(0,n,e.total-t)};return e=>{let r=e.map(m);e.forEach((a,o)=>{let d=t[o],f=s[o],m=e=>Math.max(0,Math.min(a.total,e)),h=a.back?-1:1,g=a.back?a.total-a.d:a.d,_=d.foam*r[o],v=M0,y=M0,b=f*1.6,x=1;e.forEach((e,i)=>{if(i===o)return;let c=e.x-a.x,l=e.y-a.y,u=Math.hypot(c,l),g=f+s[i];if(u>g)return;let _=-c*Math.cos(a.a)-l*Math.sin(a.a);n(o,m(a.d-h*_),a.back,p);let S=Math.cos(p.a),C=Math.sin(p.a),w=e.x-p.x,T=e.y-p.y,E=_-w*S-T*C,D=w*C-T*S,O=e.a-p.a,k=t[i],A=Math.abs(Math.cos(O))*k.bow+Math.abs(Math.sin(O))*k.half,j=Math.abs(D)-Math.abs(Math.sin(O))*k.bow-k.half,M=P0(0,.6,-Math.cos(O))*r[i]*P0(-d.bow-k.bow-80,0,E)*(1-P0(g*.75,g,u))*(1-P0(220,360,Math.abs(D)));v=Math.min(v,F0(M0,N0,M));let N=P0(-d.bow-A-100,-d.bow-A,E)*(1-P0(d.stern+d.astern+A,d.stern+d.astern+A+100,E)),P=F0(M0,Math.max(10,j-10),N);D<0?v=Math.min(v,P):y=Math.min(y,P);let F=Math.max(0,E>0?E-A-20:2*(-E-A-d.bow));b=Math.min(b,F0(f*1.6,Math.min(d.bow+F,F*4),1-P0(15,45,j))),s[i]>f&&(x=Math.min(x,F0(.2,1,P0(g*.5,g,u))))});for(let e=0;e<=A0;e++){let t=f*e/A0,r=m(a.d+h*(d.bow-t)),s=(o*29+e)*j0;n(o,r,a.back,p);let S=Math.sin(p.a),C=-Math.cos(p.a),w=a.back?2*a.total-r:r,T=_*(1-P0(b*.55,b,t))*(1-P0(g*.5,g,t-d.bow));for(let e=0;e<j0;e++){let t=i[(s+e)*2];c.setXYZ(s+e,p.x+S*t,1.3,-(p.y+C*t)),l.setXYZW(s+e,w,T,v,y),u.setX(s+e,x)}}}),c.needsUpdate=l.needsUpdate=u.needsUpdate=!0}}var L0={main:[[4600,-5100],[3800,-4950],[2600,-4300],[1300,-3300],[120,-2400],[-470,-1500],[-620,-300],[-400,600],[-250,1700],[350,2300],[900,2900],[1300,3400],[1450,3750]],cooper:[[4600,-5100],[3800,-4950],[2600,-4300],[1300,-3300],[120,-2400],[-470,-1500],[-620,-300],[-400,600],[-740,1750],[-1650,2420],[-1850,3e3],[-1850,3600],[-1900,4150],[-1820,4700],[-1870,5250],[-2190,5650],[-2420,5880]],col:[[-620,-300],[-1e3,-500],[-1350,-300]],ferry:[[-190,-1600],[170,-1960],[800,-2550],[2e3,-3650],[2950,-4800],[3130,-5080]]},R0={box:{soup:()=>{let e=new lf;return Kp(e,5,2379883,.84),e},scale:1.73,float:.6,size:[470,47,110]},tug:{soup:wm,scale:1.6,float:.95,size:[44,10,50]},ferry:{soup:J0,scale:1.8,float:.9,size:[130,20,60]}},z0=[{kind:`box`,route:`main`,name:`Harbor Meridian`,speed:5.5,at:.42},{kind:`box`,route:`main`,name:`Willow Reach`,speed:5.5,at:1.62},{kind:`box`,route:`cooper`,name:`Lantern Hill`,speed:5,at:.261},{kind:`box`,route:`cooper`,name:`Silver Plover`,speed:5,at:1.347},{kind:`box`,route:`main`,name:`Tamsel Reach`,speed:5.5,at:1.05},{kind:`tug`,route:`main`,speed:7,at:.47},{kind:`tug`,route:`main`,speed:7,at:.5},{kind:`tug`,route:`cooper`,speed:7.5,at:1.391},{kind:`tug`,route:`col`,speed:4,at:.2},{kind:`tug`,route:`col`,speed:4,at:1.4},{kind:`ferry`,route:`ferry`,speed:7,at:.25},{kind:`ferry`,route:`ferry`,speed:7,at:1.3}],B0=[`Cobalt Wren`,`Linnet Quay`,`Pine Harbor`,`Atlas Bloom`,`Coral Ridge`,`Granite Sound`,`Larkspur Tide`,`Copper Gull`,`Northern Field`],V0={box:{bow:177,stern:166,half:25,astern:520,open:.15,foam:1},tug:{bow:27,stern:22,half:8,astern:130,open:.2,foam:.75},ferry:{bow:83,stern:80,half:17,astern:270,open:.17,foam:.8}},H0=0xffe9c4,U0=0xfff0d2,W0=0xffd9a0,G0=0xff4a3a,K0=5832602,q0={box:e=>{let t=-74*e;return[[111*e,0,32*e,U0,.5],[t,0,56*e,U0,.7],[t,21*e,48*e,G0,.42],[t,-21*e,48*e,K0,.42],[50*e,0,36*e,W0,.34],[-8*e,0,38*e,W0,.34]]},roro:e=>[[76*e,0,48.5*e,U0,.6],[-98*e,0,46*e,U0,.45],[34*e,0,35*e,W0,.32],[-32*e,0,35*e,W0,.32]],tug:e=>[[3*e,0,13*e,H0,.5],[9*e,4*e,7*e,G0,.26],[9*e,-4*e,7*e,K0,.26]],ferry:e=>[[22*e,0,19*e,H0,.5],[-22*e,0,19*e,H0,.45]]};function J0(){let e=new lf,t=[0,46,9,40,11,0,9,-40,0,-46,-9,-40,-11,0,-9,40];return e.color(2903918,12).walls([t],0,4).color(0xf3efe4,12).walls([t.map(e=>e*.97)],4,7).color(0xd8d4c8,12).flat([t.map(e=>e*.97)],7),e.color(0xfaf6ec,12).box(0,0,18,70,7,12).color(4016724,13).box(0,0,18.4,66,9,10.6),e.color(0xfaf6ec,12).box(0,0,12,40,12,16).color(4016724,13).box(0,0,12.3,30,13.5,15),e.color(0xf3efe4,12).box(0,18,6,5,16,19.5).box(0,-18,6,5,16,19.5),e}var Y0=(e,t)=>62*Math.min(1,e/700,(t-e)/700);function X0(e){let t=[0];for(let n=1;n<e.length;n++)t.push(t[n-1]+Math.hypot(e[n][0]-e[n-1][0],e[n][1]-e[n-1][1]));return t}function Z0(e,t,n){let r=n=>{n=Math.max(0,Math.min(t.at(-1),n));let r=1;for(;r<t.length-1&&t[r]<n;)r++;let i=(n-t[r-1])/(t[r]-t[r-1]||1);return[e[r-1][0]+(e[r][0]-e[r-1][0])*i,e[r-1][1]+(e[r][1]-e[r-1][1])*i]},i=0,a=0;for(let e of[-160,-80,0,80,160]){let t=r(n+e);i+=t[0]/5,a+=t[1]/5}let o=r(n+120),s=r(n-120);return{x:i,y:a,a:Math.atan2(o[1]-s[1],o[0]-s[0])}}var Q0={box:[354,58],tug:[52,19],ferry:[166,40]},$0={moving:[],docked:[],vessels:[]};function ev(e,t,n){let r=um(t,Zd(t));for(let e of r)w0.push({x:e.x,y:e.y,a:e.a,len:300*(e.k/sm),w:150*(e.k/sm),back:0});let i=z0.map(e=>{let[t,n,r]=R0[e.kind].size,i={x:0,y:0,a:0,len:t,w:n,back:r};return w0.push(i),i}),a=matchMedia(`(prefers-reduced-motion: reduce)`).matches,o=fd(new bo({vertexColors:!0,side:2})),s=new Map;for(let[t,n]of Object.entries(R0)){let r=new ia(n.soup().build(),o,z0.filter(e=>e.kind===t).length);r.castShadow=!1,r.receiveShadow=!0,r.frustumCulled=!1,e.scene.add(r),s.set(t,r)}let c=Y1(e,[...z0.map(e=>q0[e.kind](R0[e.kind].scale*(e.kind===`box`?.84:1))),...r.map(e=>e.roro?q0.roro(e.k):q0.box(e.k))]),l=k0(e,[...z0.map(e=>[Q0[e.kind][0]*1.4+10,Q0[e.kind][1]*2.6+20]),...r.map(e=>[245*e.k*1.25,40*e.k*3.4])]);r.forEach((e,t)=>{let n=z0.length+t,r=e.a+Math.PI/2;c.move(n,e.x,e.y,r),l(n,e.x,e.y,r)});let u=Object.fromEntries(Object.entries(L0).map(([e,t])=>[e,X0(t)])),d=Object.fromEntries(Object.entries(L0).map(([e,t])=>{let n=Math.ceil(u[e].at(-1)/20),r=Array.from({length:n+1},(r,i)=>Z0(t,u[e],u[e].at(-1)*i/n));for(let e=1;e<=n;e++)r[e].a-=Math.round((r[e].a-r[e-1].a)/(2*Math.PI))*2*Math.PI;return[e,r]})),f=I0(e,z0.map(e=>V0[e.kind]),(e,t,n,r)=>{let{route:i}=z0[e],a=u[i].at(-1),o=d[i],s=t/a*(o.length-1),c=Math.min(o.length-2,Math.floor(s)),l=s-c,f=o[c],p=o[c+1],m=f.a+(p.a-f.a)*l+(n?Math.PI:0),h=Y0(t,a);r.x=f.x+(p.x-f.x)*l+Math.sin(m)*h,r.y=f.y+(p.y-f.y)*l-Math.cos(m)*h,r.a=m}),p=z0.map(e=>({x:0,y:0,a:0,d:0,total:u[e.route].at(-1),back:!1})),m=document.querySelector(`#labels`),h=(e,t)=>{let n=document.createElement(`span`);return n.className=t,n.textContent=e,n.hidden=!0,m.append(n),n},g=z0.map(()=>null),_=z0.findIndex(e=>e.name===`Silver Plover`),v=z0.map(e=>e.name?h(e.name,`label plane ship`):null),y=r.slice(0,B0.length).map((e,t)=>({at:e,el:h(B0[t],`label plane parked ship`)}));$0.docked=y.map((e,t)=>({name:B0[t],...e.at}));let b=z0.map((e,t)=>[e,t]).filter(([e])=>e.name);$0.moving=b.map(([e])=>({name:e.name,x:0,y:0,a:0,route:e.route,eta:null,etd:null,d:0})),$0.vessels=z0.map(e=>({kind:e.kind,name:e.name,route:e.route,x:0,y:0,a:0,len:Q0[e.kind][0],w:Q0[e.kind][1],mins:0,back:!1}));let x=new Hn,S=new vn,C=new K,w=new K,T=new K(0,1,0),E=new K,D=z0.map(()=>({x:0,y:0,a:0})),O=performance.now(),k=z0.map(()=>0);function A(e){let t={};z0.forEach((n,r)=>{let a=u[n.route],o=a.at(-1),d=((n.at*o+(e-O)/1e3*n.speed)%(2*o)+2*o)%(2*o),f=d>o,m=f?2*o-d:d,h=Z0(L0[n.route],a,m),_=h.a+(f?Math.PI:0),v=Y0(m,o);h.x+=Math.sin(_)*v,h.y-=Math.cos(_)*v;let y=t[n.kind]=(t[n.kind]??-1)+1;s.get(n.kind).setMatrixAt(y,x.compose(C.set(h.x,R0[n.kind].float,-h.y),S.setFromAxisAngle(T,_-Math.PI/2),w.setScalar(R0[n.kind].scale))),Object.assign(p[r],{x:h.x,y:h.y,a:_,d:m,back:f}),c.move(r,h.x,h.y,_),l(r,h.x,h.y,_),D[r]={...h,a:_},g[r]=n.name&&!f?Math.max(1,Math.round((o-m)/n.speed/60)):null,Object.assign(i[r],{x:h.x,y:h.y,a:_}),Object.assign($0.vessels[r],{x:h.x,y:h.y,a:_,back:f,mins:Math.max(1,Math.round((f?m:o-m)/n.speed/60))});let E=b.findIndex(([,e])=>e===r);E>=0&&Object.assign($0.moving[E],{x:h.x,y:h.y,a:_,d:m,eta:f?null:Math.max(1,Math.round((o-m)/n.speed/60)),etd:f?Math.max(1,Math.round(m/n.speed/60)):null})});for(let e of s.values())e.instanceMatrix.needsUpdate=!0;f(p),c.moved()}A(O),e.onRender(()=>{let t=e.camera.zoom,n=innerWidth,r=innerHeight;z0.forEach((i,a)=>{let o=v[a];if(!o)return;if(E.set(D[a].x,60,-D[a].y).project(e.camera),!k[a]){let e=o.hidden;o.hidden=!1,k[a]=o.offsetWidth/2+4,o.hidden=e}let s=k[a],c=(E.x+1)*n/2,l=(1-E.y)*r/2,u=s0(c,s*2),d=[u-s,l-22,u+s,l+2],f=t>.55&&c>14&&c<n-14&&l>30&&l<r-60&&!c0(d,r0)&&!c0(d,n0);a0(o,!f),f&&(d0(o,u,l),n0.push(d))});for(let i of y){E.set(i.at.x,45,-i.at.y).project(e.camera);let a=i.el;if(!a.dataset.half){let e=a.hidden;a.hidden=!1,a.dataset.half=String(a.offsetWidth/2+3),a.hidden=e}let o=+a.dataset.half,s=(E.x+1)*n/2,c=(1-E.y)*r/2,l=[s-o,c-20,s+o,c+2],u=t>.55&&s>n*.12&&s<n*.88&&c>r*.12&&c<r*.88&&!c0(l,r0)&&!c0(l,n0);a0(a,!u),u&&(d0(a,s,c),n0.push(l))}});let j=()=>{let e=-1;return g.forEach((t,n)=>{t!=null&&(e<0||t<g[e])&&(e=n)}),e>=0&&e!==_&&(v[_]?.classList.remove(`focus`),_=e),v[_]?.classList.add(`focus`),{name:z0[_].name,route:z0[_].route,x:D[_].x,y:D[_].y,mins:g[_]}};if(e.onAir(()=>{c.dim()}),a)return j;let M=0;return e.addMover(e=>e-M<66?!1:(M=e,A(e),!0)),j}var tv=64,nv=[[0,1],[.15,.95],[.32,.76],[.5,.5],[.68,.26],[.85,.08],[1,0]];function rv(e,t,n){let[r,i,a,o]=e.meta.box,s=document.createElement(`canvas`),c=t/(a-r);s.width=t,s.height=Math.round(c*(o-i));let l=s.getContext(`2d`);l.setTransform(c,0,0,-s.height/(o-i),-r*c,o*s.height/(o-i)),l.lineJoin=l.lineCap=`round`,l.fillStyle=n,l.fillRect(r,i,a-r,o-i);let u=(e,t)=>{l.moveTo(e[0],e[1]);for(let t=2;t<e.length;t+=2)l.lineTo(e[t],e[t+1]);t&&l.closePath()};return{c:s,x:l,line:u,polys:e=>{l.beginPath();for(let t of e)for(let e of t)u(e,!0)}}}function iv(e,t){let n=new ya(e);return n.colorSpace=t,n.minFilter=he,n.anisotropy=4,Wu.small&&!Wu.light&&(n.onUpdate=()=>{e.width=0}),n}var av=e=>[...(e.terminals??[]).flatMap((e,t)=>t===1?[]:[e.p]),...Jd(e).filter(e=>!e0((e[0]+e[4])/2,(e[1]+e[5])/2))].map(e=>[e]);function ov(e,t){let{c:n,x:r,polys:i}=rv(e,t,`#000`),a=new Map,o=e=>{let t=document.createElement(`canvas`),n=tv/2;t.width=t.height=tv;let r=t.getContext(`2d`),i=r.createRadialGradient(n,n,0,n,n,n);for(let[t,n]of nv)i.addColorStop(t,`rgba(${e>>16},${e>>8&255},${e&255},${n})`);return r.fillStyle=i,r.fillRect(0,0,tv,tv),a.set(e,t),t},s=(e,t,n,i,s)=>{r.globalAlpha=s,r.drawImage(a.get(i)??o(i),e-n,t-n,2*n,2*n)},c=(e,t,n)=>{i(e),r.globalAlpha=n,r.fillStyle=t,r.fill(`evenodd`)};r.globalCompositeOperation=`screen`;let l=P1(e);for(let t of C(e))!l(t.x,t.y)&&!e0(t.x,t.y)&&(t.kind===`major`?s(t.x,t.y,46,0xf09648,.42):t.kind===`mid`?s(t.x,t.y,42,0xeca45c,.46):s(t.x,t.y,34,0xd89c5c,.42));for(let t of w(e))e0(t.x,t.y)||s(t.x,t.y,50,9413848,.17);for(let t of M1(e))s(t.x,t.y,44,0xffb870,.3);let u=av(e),d=rv(e,t,`#000`),f=rv(e,t,`#000`),p=d.x,m=f.x,h=(e,t,n,r,i)=>{p.globalAlpha=i,p.drawImage(a.get(r)??o(r),e-n,t-n,2*n,2*n)};p.globalCompositeOperation=`screen`,p.globalCompositeOperation=`source-over`,p.fillStyle=p.strokeStyle=`#6b5d50`,p.lineWidth=120;for(let e of u)d.polys([e]),p.fill(),p.stroke();p.globalCompositeOperation=`screen`;for(let t of $d(e))if(!e0(t.x,t.y))for(let e=0;e<8;e++){let n=e%2*92-46,r=-118-(e>>1)*62;h(t.x+t.ux*n+t.uy*r,t.y+t.uy*n-t.ux*r,110,0xffdcae,[.55,.5,.34,.18][e>>1])}let v=[0xffc07c,0xffd29c,0xffb46c,0xffe4bc,0xffca8c];tf(e).forEach((e,t)=>{h(e.x,e.y,170,0xffd0a0,.18),h(e.x,e.y,100+t*7%5*7,v[t*3%5],.42+t*11%7*.025)}),m.fillStyle=`#fff`;for(let e of u)f.polys([e]),m.fill();let[b,,x]=e.meta.box,S=document.createElement(`canvas`);S.width=t>>1,S.height=f.c.height>>1;let T=S.getContext(`2d`),E=45*S.width/(x-b);T.fillStyle=`#000`,T.fillRect(0,0,S.width,S.height),T.globalCompositeOperation=`lighter`,T.globalAlpha=1/51;for(let e=0;e<51;e++){let t=E*Math.sqrt((e+.5)/51),n=e*2.39996;T.drawImage(f.c,t*Math.cos(n),t*Math.sin(n),S.width,S.height)}let D=(e,t,n)=>{e.save(),e.setTransform(1,0,0,1,0,0),e.globalAlpha=1,e.globalCompositeOperation=n,e.drawImage(t,0,0,e.canvas.width,e.canvas.height),e.restore()};D(p,S,`multiply`),D(r,d.c,`screen`),d.c.width=f.c.width=S.width=0;for(let t of nf(e,58))s(t.x,t.y,80,0xffcf96,.7);for(let t of rf(e))s(t.x,t.y,56,0xffcf96,.4);for(let t of e.buildings)if(t.k===`parking`){let[e,n,r,i]=y(t.p[0]);for(let t=e+16;t<r;t+=34)for(let e=n+16;e<i;e+=34)s(t,e,34,0xa9b9e6,.24)}else if(t.h>14)for(let e of g(_(t.p[0]),46))s(e.x,e.y,34,0xffbe78,.16);r.globalCompositeOperation=`multiply`,c(e.water,`#4c5970`,1);for(let e of a.values())e.width=0;return n}function sv(e,t){let{c:n,x:r,line:i,polys:a}=rv(e,t,`#fff`),o=`#1c2036`,s=(e,t,n=5)=>{r.strokeStyle=o,r.globalAlpha=1-(1-t)**(1/n);for(let t=1;t<=n;t++)r.lineWidth=2*e*t/n,r.stroke()},c=[e.roads.major,e.roads.mid,e.roads.minor].flat().filter(e=>e.b);for(let e of c)r.beginPath(),i(e.p,!1),s(e.w*.6+8,.3,4);r.globalAlpha=1,r.strokeStyle=`#fff`;for(let e of c)r.lineWidth=e.w*1.15,r.beginPath(),i(e.p,!1),r.stroke();r.beginPath();for(let t of e.guideway)i(t,!1);s(9,.26,4);for(let[t,n,i,c]of[[0,8,6,.3],[8,14,10,.36],[14,30,15,.42],[30,999,24,.46]])a(e.buildings.filter(e=>e.h>=t&&e.h<n&&!e.m).map(e=>e.p)),s(i,c),r.fillStyle=o,r.globalAlpha=c,r.fill();return a(e.buildings.filter(e=>e.m).map(e=>e.p)),s(6,.24,3),n}function cv(e,t){let{c:n,x:r,line:i,polys:a}=rv(e,t,`#000`);r.fillStyle=`#fff`;for(let t of e.water)a([t]),r.fill(`evenodd`);let o=document.createElement(`canvas`);o.width=n.width,o.height=n.height;let s=o.getContext(`2d`);s.filter=`blur(${Math.round(t/46)}px)`,s.drawImage(n,0,0),s.filter=`none`,s.globalCompositeOperation=`multiply`,s.drawImage(n,0,0),s.fillStyle=`#f00`,s.fillRect(0,0,o.width,o.height),r.fillStyle=r.strokeStyle=`#000`;for(let t of[...e.islands,...e.piers??[]])a([t]),r.fill(`evenodd`);r.lineWidth=14,r.beginPath();for(let t of e.pierLines??[])i(t,!1);r.stroke();let[c,l,u,d]=e.meta.box,f=document.createElement(`canvas`);f.width=n.width>>1,f.height=n.height>>1;let p=f.getContext(`2d`),m=100*f.width/(u-c);p.fillStyle=`#000`,p.fillRect(0,0,f.width,f.height),p.globalCompositeOperation=`lighter`,p.globalAlpha=1/51;for(let e=0;e<51;e++){let t=m*Math.sqrt((e+.5)/51),r=e*2.39996;p.drawImage(n,t*Math.cos(r),t*Math.sin(r),f.width,f.height)}p.globalCompositeOperation=`multiply`,p.globalAlpha=1,p.fillStyle=`#00f`,p.fillRect(0,0,f.width,f.height),s.globalCompositeOperation=`lighter`,s.drawImage(f,0,0,o.width,o.height),r.fillStyle=`#000`,r.fillRect(c,l,u-c,d-l),r.globalCompositeOperation=`lighter`,r.strokeStyle=`#0f0`,r.globalAlpha=1/17,r.beginPath();for(let e of[L0.main,L0.cooper])i(e.flat(),!1);for(let e=0;e<17;e++)r.lineWidth=520-e*25,r.stroke();return s.drawImage(n,0,0),n.width=f.width=0,o}function lv(e){let{c:t,x:n,line:r,polys:i}=rv(e,512,`#000`);n.strokeStyle=n.fillStyle=`#f00`,n.lineWidth=230,n.beginPath();for(let t of[e.roads.major,e.roads.mid,e.roads.minor].flat())t.b||r(t.p,!1);n.stroke(),n.lineWidth=60;for(let t of[e.buildings.map(e=>e.p),(e.terminals??[]).map(e=>[e.p])])i(t),n.fill(),n.stroke();let a=document.createElement(`canvas`);a.width=t.width,a.height=t.height;let o=a.getContext(`2d`);o.filter=`blur(5px)`,o.drawImage(t,0,0),o.filter=`none`,n.globalCompositeOperation=`source-over`,n.fillStyle=`#000`,n.fillRect(e.meta.box[0],e.meta.box[1],e.meta.box[2]-e.meta.box[0],e.meta.box[3]-e.meta.box[1]),i(e.islands.filter(e=>e[0][0]>1500)),n.fillStyle=n.strokeStyle=`#0f0`,n.fill(),n.stroke(),o.globalCompositeOperation=`lighter`,o.drawImage(t,0,0),n.fillStyle=`#000`,n.fillRect(e.meta.box[0],e.meta.box[1],e.meta.box[2]-e.meta.box[0],e.meta.box[3]-e.meta.box[1]),n.fillStyle=n.strokeStyle=`#00f`,n.lineWidth=220;for(let t of av(e))i([t]),n.fill(),n.stroke();return o.drawImage(t,0,0),t.width=0,a}function uv(e){let t=Wu.light?512:Wu.small?1024:2048;td.uGlowMap.value=iv(ov(e,t),Et),td.uShade.value=iv(sv(e,t),``),td.uTown.value=iv(lv(e),``),td.uDepth.value=iv(cv(e,Math.min(t,1024)),``)}function dv(e,t){let n=e.controls,r=e.camera;t.tabIndex=0,n.keyPanSpeed=48,n.listenToKeyEvents(t),t.addEventListener(`keydown`,t=>{let i=t.ctrlKey||t.metaKey||t.altKey?0:`+=`.includes(t.key)?1.3:`-_`.includes(t.key)?1/1.3:0;i&&(r.zoom=Math.min(n.maxZoom,Math.max(n.minZoom,r.zoom*i)),r.updateProjectionMatrix(),e.requestRender())})}var fv=(e,t)=>e[0]<t[2]&&e[2]>t[0]&&e[1]<t[3]&&e[3]>t[1];function pv(e,t,n){let r=document.createElement(`section`),i=document.createElement(`p`);r.id=`shipcard`,r.hidden=!0,r.setAttribute(`aria-labelledby`,`shipname`),r.innerHTML=`<h2 id="shipname"></h2><p class="kind"><span class="what"></span> <span class="simulated">Simulated</span></p><dl></dl><small>Simulated ship, not a live position</small>
<button type="button" class="shut" aria-label="Close ship details"><svg viewBox="0 0 14 14" aria-hidden="true"><path d="M2 2l10 10M12 2L2 12"/></svg></button>`,i.id=`shipsaid`,i.setAttribute(`role`,`status`),n.after(r,i);let a=e=>r.querySelector(e),o=a(`h2`),s=a(`.what`),c=a(`dl`),l=a(`.shut`),u=matchMedia(`(max-width: 640px)`);h0(()=>[...$0.vessels.flatMap(e=>e.name?[{name:e.name,x:e.x,y:e.y,a:e.a,len:e.len,w:e.w}]:[]),...$0.docked.map(e=>({name:e.name,x:e.x,y:e.y,a:e.a+Math.PI/2,len:240*e.k,w:40*e.k}))]);let d=``,f=null,p=0,m=new K,h=(t,n,r)=>(m.set(t,r,-n).project(e.camera),[(m.x+1)*innerWidth/2,(1-m.y)*innerHeight/2]),g=(e,t)=>{let n=(e.len-e.w)/2,r=Math.cos(e.a)*n,i=Math.sin(e.a)*n;return[...h(e.x-r,e.y-i,t),...h(e.x+r,e.y+i,t)]},_=()=>innerHeight*e.camera.zoom/(e.camera.top-e.camera.bottom),v=()=>[...document.querySelectorAll(`#labels .label.ship:not([hidden]), #ops-tags [data-ship]:not([hidden])`)].map(e=>({id:e.dataset.ship??e.textContent??``,r:e.getBoundingClientRect()}));function y(e,n,r){let i=t.ships().sort((e,t)=>t.len-e.len),a=v(),o=t=>{let r=a.find(({r})=>e>=r.left&&e<=r.right&&Math.abs(n-(r.top+r.bottom)/2)<=Math.max(r.height/2,t));return r&&i.find(e=>e.id===r.id)},s=o(0);if(s)return s;let c=_(),l=null,u=r;for(let t of i)for(let r of[2,Math.min(34,t.len*.13)]){let[i,a,o,s]=g(t,r),d=o-i,f=s-a,p=Math.min(1,Math.max(0,((e-i)*d+(n-a)*f)/(d*d+f*f||1))),m=Math.max(0,Math.hypot(e-i-d*p,n-a-f*p)-t.w/2*c);(m<u||m===0&&u===0)&&(u=m,l=t)}return l??o(r)??null}function b(e){if(r.hidden)return;let t=e=>{let t=document.querySelector(e)?.getBoundingClientRect();return t&&t.width?[t.left,t.top,t.right,t.bottom]:null},n=r.offsetWidth,i=r.offsetHeight,a=t(`#caption`),o=t(`#alert`),s=t(`#dock`),c=a?.[0]??10,l=(a?.[3]??90)+8,d=innerWidth-c,f=[a,o,s,...[`.sf-camera-controls`,`.lm-zoom`,`#sf-osm-credit`,`#maplegend`].map(t)].filter(e=>!!e),m=e=>[e,Math.min(innerHeight-4,...f.filter(t=>t[0]<e+n&&t[2]>e&&t[1]>innerHeight/2).map(e=>e[1]))-8-i],h=o&&o[1]<innerHeight/2?o[3]+8:l,v=s&&s[1]<innerHeight/2?s[0]-8-n:d-n,y=(o?.[2]??c)+8,b=[u.matches?m(c):[c,h],u.matches?[c,l]:m(c),[v,l],m(v),[y,l],m(y)],x=b.map(([e,t])=>e>=0&&e+n<=innerWidth&&t>=l-1&&t+i<=innerHeight&&!f.some(r=>fv([e,t,e+n,t+i],r)));if(e){let[t,r,a,o]=g(e,10),s=e.w/2*_()+12,c=[Math.min(t,a)-s,Math.min(r,o)-s-38,Math.max(t,a)+s,Math.max(r,o)+s],l=b.findIndex(([e,t],r)=>x[r]&&!fv([e,t,e+n,t+i],c));p=l>=0?l:Math.max(0,x.indexOf(!0))}else x[p]||(p=Math.max(0,x.indexOf(!0)));r.style.left=`${Math.round(b[p][0])}px`,r.style.top=`${Math.round(Math.max(0,b[p][1]))}px`,S0()}let x=()=>{document.querySelector(`#caption.folded`)&&b(null)};addEventListener(`resize`,x);let S=new ResizeObserver(x);for(let e of[`#caption`,`#alert`,`#dock`,`#maplegend`]){let t=document.querySelector(e);t&&S.observe(t)}function C(e){o.textContent!==e.name&&(o.textContent=e.name),s.textContent!==e.kind&&(s.textContent=e.kind),c.dataset.now!==JSON.stringify(e.rows)&&(c.dataset.now=JSON.stringify(e.rows),c.replaceChildren(...e.rows.flatMap(([e,t])=>{let n=document.createElement(`dt`),r=document.createElement(`dd`);return n.textContent=e,r.textContent=t,[n,r]})))}let w=()=>{document.querySelectorAll(`#labels .label.ship`).forEach(e=>e.classList.toggle(`chosen`,!!d&&e.textContent===d)),e.requestRender()};function T(e,n=null,a=!0){u.matches&&t.panelOpen()&&t.closePanel(),d=e.id,f=n,r.hidden=!1,C(e),p=0,b(a?e:null),w(),i.textContent=[e.name,e.kind,`simulated`,...e.rows.map(e=>e.join(` `))].join(`, `),n&&l.focus({preventScroll:!0})}function E(e=!1){if(!d)return;let t=e?null:f?.();r.contains(document.activeElement)&&(t?.isConnected&&t.getClientRects().length?t:n).focus({preventScroll:!0}),d=``,f=null,r.hidden=!0,i.textContent=``,w(),S0()}let D=()=>{if(!d)return;let e=t.ships().find(e=>e.id===d);e?C(e):E()};setInterval(()=>{document.hidden||D()},4e3),t.onChange(D),l.addEventListener(`click`,e=>E(e.detail>0)),addEventListener(`keydown`,e=>{e.key===`Escape`&&d&&!document.body.classList.contains(`picking`)&&document.querySelector(`#caption.folded`)&&!document.querySelector(`.sf-layer-menu[open], .sf-move-control[open]`)&&(e.stopImmediatePropagation(),E())},!0),t.onShipTag((e,n,r,i)=>{if(u.matches&&i){E();return}let a=t.ships().find(t=>t.id===e);a&&T(a,r?()=>n:null,!i)}),t.onFindShip((e,n)=>{let r=t.ships().find(t=>t.id===e);r&&(T(r,n,!1),setTimeout(()=>{let n=d===e&&t.ships().find(t=>t.id===e);n&&b(n)},480))});let O=new Set,k=e=>e.pointerType===`mouse`?5:10,A=null,j=!1,M=null,N=e=>{M=e,j||(j=!0,requestAnimationFrame(()=>{j=!1,n.style.cursor=M&&y(M[0],M[1],6)?`pointer`:``}))};n.addEventListener(`pointerdown`,e=>{O.add(e.pointerId),A=O.size===1&&e.button===0?{id:e.pointerId,x:e.clientX,y:e.clientY,t:e.timeStamp}:null}),n.addEventListener(`pointermove`,e=>{A?.id===e.pointerId&&Math.hypot(e.clientX-A.x,e.clientY-A.y)>k(e)&&(A=null),e.pointerType===`mouse`&&N(e.buttons?null:[e.clientX,e.clientY])}),addEventListener(`pointerup`,e=>{O.delete(e.pointerId);let t=A;if(t?.id!==e.pointerId||(A=null,Math.hypot(e.clientX-t.x,e.clientY-t.y)>k(e)||e.pointerType!==`mouse`&&e.timeStamp-t.t>700))return;let n=y(e.clientX,e.clientY,e.pointerType===`mouse`?6:22);n?T(n):E()}),addEventListener(`pointercancel`,e=>{O.delete(e.pointerId),A?.id===e.pointerId&&(A=null)}),n.addEventListener(`pointerleave`,()=>N(null))}var mv=(e,t)=>{let n=t?e.length-4:0;return Math.atan2(e[n+3]-e[n+1],e[n+2]-e[n])},hv=(e,t)=>Math.abs(((t-e)%6.28319+9.42478)%6.28319-3.14159);function gv(e,t,n,r,i){let a=[0];for(let t=2;t<e.length;t+=2)a.push(a[a.length-1]+Math.hypot(e[t]-e[t-2],e[t+1]-e[t-1]));return{p:e,cum:a,len:a[a.length-1],h:t,speed:n,off:r,next:[],kind:i}}var _v=e=>{let t=[];for(let n=e.length-2;n>=0;n-=2)t.push(e[n],e[n+1]);return t};function vv(e){let t=[],n=(e,t)=>Array.from({length:e},(n,r)=>(r-(e-1)/2)*t),r=(e,r,i)=>{if(e.p.length<4)return;let a=1.2+e.b*.25,o=e.w===7;if(r)t.push(gv(e.p,a,i&&!o?24:o?15:12,o?[0]:n(e.w>11?3:2,e.w>11?4.2:3.6),i?o?`ramp`:`major`:`mid`));else for(let n of[e.p,_v(e.p)])t.push(gv(n,a,11,e.w>=11?[2,5]:[2.2],`mid`))};if(e.roads.major.forEach(e=>r(e,!0,!0)),(e.landmarks?.ravenel?.length??0)>4){let{pts:n,height:r}=j1(e.landmarks.ravenel,e.landmarks?.pylons??[]),i=n.filter(e=>r(e[2])>-1.2);for(let e of[i,[...i].reverse()])t.push({...gv(e.flatMap(e=>[e[0],e[1]]),1.4,22,[3,7,11,15],`major`),hs:e.map(e=>r(e[2])+1.4)})}let i=new Set(e.oneway?.mid);e.roads.mid.forEach((e,t)=>r(e,i.has(t),!1));let a=(e,t)=>`${Math.round(e/2)},${Math.round(t/2)}`,o=new Map,s=new Map,c=(e,t)=>`${Math.floor(e/60)},${Math.floor(t/60)}`;return t.forEach((e,t)=>{let n=a(e.p[0],e.p[1]);o.set(n,[...o.get(n)??[],t]);for(let n=2;n<e.p.length;n+=2){let r=new Set,i=Math.ceil((e.cum[n/2]-e.cum[n/2-1])/40)+1;for(let t=0;t<=i;t++)r.add(c(e.p[n-2]+(e.p[n]-e.p[n-2])*t/i,e.p[n-1]+(e.p[n+1]-e.p[n-1])*t/i));for(let e of r)s.set(e,[...s.get(e)??[],[t,n]])}}),t.forEach((e,n)=>{let r=e.p.length,i=e.p[r-2],a=e.p[r-1],l=mv(e.p,!0);for(let r=-1;r<2;r++)for(let s=-1;s<2;s++)for(let c of o.get(`${Math.round(i/2)+r},${Math.round(a/2)+s}`)??[])c!==n&&hv(l,mv(t[c].p,!1))<1.9&&Math.hypot(t[c].p[0]-i,t[c].p[1]-a)<1.5&&e.next.push({to:c,s:0});if(e.next.length)return;let u=7,d=null;for(let[e,r]of s.get(c(i,a))??[]){if(e===n)continue;let o=t[e],s=o.p[r]-o.p[r-2],c=o.p[r+1]-o.p[r-1],f=s*s+c*c||1,p=Math.max(0,Math.min(1,((i-o.p[r-2])*s+(a-o.p[r-1])*c)/f)),m=Math.hypot(i-o.p[r-2]-s*p,a-o.p[r-1]-c*p),h=o.cum[r/2-1]+p*Math.sqrt(f);m<u&&hv(l,Math.atan2(c,s))<.9&&h<o.len-4&&(u=m,d={to:e,s:h})}d&&e.next.push(d)}),t}var yv=[1.5,1.5,1.4,1.5,1.35];function bv(e,t){setTimeout(()=>xv(e,t),60)}function xv(t,n){let r=innerWidth<700,i=matchMedia(`(prefers-reduced-motion: reduce)`).matches,a=e(1234),o=n.meta.box,s=vv(n),c=s.length;for(let e of Mh(n,p(n))){let t=s.length;for(let t of[e,_v(e)])s.push(gv(t,1.2,6,[1.5],`apron`));s[t].next.push({to:t+1,s:0}),s[t+1].next.push({to:t,s:0})}let l=s.map(e=>e.len*{major:1,ramp:.5,mid:.6,apron:0}[e.kind]*(e.hs?1.5:1)),u=[];l.reduce((e,t,n)=>u[n]=e+t,0);let d=u[c-1],f=()=>{let e=a()*d,t=0,n=c-1;for(;t<n;){let r=t+n>>1;u[r]<e?t=r+1:n=r}return t},m=[e=>sp(e,0xffffff),e=>lp(e,0xffffff),e=>up(e,0xffffff,0xf4f0e6),e=>fp(e,0xffffff),e=>{e.color(0xffffff).box(0,3,1.8,3.4,.5,1.2).color(5595754).box(0,2.4,1.5,1.2,1.2,1.95).color(0xffffff).flat([[-.8,1.75,.8,1.75,.8,3.05,-.8,3.05]],1.96);for(let t=0;t<4;t++)e.color(7830912).box(0,-1.2-t*4,1.8,3.2,.5,.9),e.color([7312304,0xb9bec0,0xc9b38a][t%3]).box(0,-1.2-t*4,1.6,2.9,.9,2.1)}],h=r?420:1300,g=[],_=[0,0,0,0,0],v=[[],[],[],[],[]],y=(e,t,n,r)=>{let i=s[e],o=Math.floor(a()*i.off.length);v[n].push(r),g.push({lane:e,s:t,seg:1,li:o,off:i.off[o],v:i.speed,pace:.9+a()*.2-(n===2?.1:0),a:NaN,fade:1,kind:n,i:_[n]++,x:0,y:0,out:!1})};for(let e=0;e<h;e++){let e=f(),t=a(),n=t<.72?0:t<.84?1:t<.97?2:3;y(e,a()*s[e].len,n,n===3?Q(a,[0xf4f0e6,4155020,0xdfe0dd,0xc8553d]):n===2?Q(a,[0xf6f3ea,0xf6f3ea,0xe6e2d8,0xc8553d,4157327,0xd9a441,6130278]):Q(a,_p))}for(let e=c;e<s.length;e+=2)for(let t=0;t*260<s[e].len;t++)y(e+t%2,a()*s[e].len,4,Q(a,[0xf2c230,0xf6f3ea,4155020]));let b=new bo({vertexColors:!0}),x=new q;b.onBeforeCompile=e=>{e.uniforms.uNight=td.uNight,e.fragmentShader=e.fragmentShader.replace(`#include <common>`,`#include <common>
uniform float uNight;`).replace(`#include <emissivemap_fragment>`,`totalEmissiveRadiance += diffuseColor.rgb * uNight * 0.22;`)};let S=m.map((e,n)=>{let r=new lf;e(r);let i=new ia(r.build(),b,_[n]);return i.frustumCulled=!1,i.receiveShadow=!0,i.instanceMatrix.setUsage(Mt),v[n].forEach((e,t)=>i.setColorAt(t,x.setHex(e))),t.scene.add(i),i}),C=S.map(e=>e.instanceMatrix.array),w=Sv(t,g.length);function T(e,t,n){let r=s[e.lane],i=r.p;for(;e.seg<r.cum.length-1&&r.cum[e.seg]<e.s;)e.seg++;let a=e.seg*2,c=r.cum[e.seg]-r.cum[e.seg-1]||1,l=(e.s-r.cum[e.seg-1])/c,u=(i[a]-i[a-2])/c,d=(i[a+1]-i[a-1])/c,f=Math.atan2(d,u);Number.isNaN(e.a)&&(e.a=f);let p=((f-e.a)%6.28319+9.42478)%6.28319-3.14159;e.a+=p*Math.min(1,n*5);let m=r.off[Math.min(e.li,r.off.length-1)];e.off+=(m-e.off)*Math.min(1,n*.9);let h=Math.cos(e.a),g=Math.sin(e.a);e.x=i[a-2]+u*c*l+g*e.off,e.y=i[a-1]+d*c*l-h*e.off;let _=Math.min(e.x-o[0],o[2]-e.x,e.y-o[1],o[3]-e.y),v=yv[e.kind]*Math.max(.001,e.fade*Math.min(1,Math.max(0,_/60))),y=r.hs?r.hs[e.seg-1]+(r.hs[e.seg]-r.hs[e.seg-1])*l:r.h,b=C[e.kind],x=e.i*16;b[x]=g*v,b[x+1]=0,b[x+2]=h*v,b[x+4]=0,b[x+5]=v,b[x+6]=0,b[x+8]=-h*v,b[x+9]=0,b[x+10]=g*v,b[x+12]=e.x,b[x+13]=y,b[x+14]=-e.y,b[x+15]=1;let S=[2.4,2.8,7.4,6.1,4.8][e.kind]*v,T=w.pos,E=t*6,D=y+1.1*v;T[E]=e.x+h*S,T[E+1]=D,T[E+2]=-(e.y+g*S),T[E+3]=e.x-h*S,T[E+4]=D,T[E+5]=-(e.y-g*S),w.k[t*2]=w.k[t*2+1]=e.fade*+(v>.4),w.dir[E]=w.dir[E+3]=h,w.dir[E+2]=w.dir[E+5]=-g}function E(e){for(let t=0;t<g.length;t++){let n=g[t],r=s[n.lane];n.v+=(r.speed*n.pace-n.v)*Math.min(1,e*.7),n.s+=n.v*e,n.out?(n.fade-=e*2,n.fade<=0&&(n.lane=f(),n.s=0,n.seg=1,n.a=NaN,n.out=!1,n.fade=0,n.li=Math.floor(a()*s[n.lane].off.length),n.off=s[n.lane].off[n.li])):n.fade<1&&(n.fade=Math.min(1,n.fade+e*1.5));let i=s[n.lane];if(n.s>=i.len){if(i.next.length){let e=i.next.length===1?i.next[0]:i.next[Math.floor(a()*i.next.length)];n.s=Math.min(e.s+n.s-i.len,s[e.to].len-.01),n.lane=e.to,i=s[e.to],n.seg=1;let t=0;i.off.forEach((e,r)=>{Math.abs(e-n.off)<Math.abs(i.off[t]-n.off)&&(t=r)}),n.li=t}else n.s=i.len-.01,n.out=!0}}}let D=g.slice();function O(){for(let e=1;e<D.length;e++){let t=D[e],n=t.lane*1e5+t.s,r=e-1;for(;r>=0&&D[r].lane*1e5+D[r].s>n;)D[r+1]=D[r],r--;D[r+1]=t}for(let e=0;e<D.length-1;e++){let t=D[e];for(let n=e+1;n<Math.min(D.length,e+4);n++){let e=D[n];if(e.lane!==t.lane)break;let r=e.s-t.s;if(r>40)break;if(e.li===t.li){r<14+t.v*.7&&t.v>e.v*.97&&(t.v=Math.max(0,e.v*(r<12?.9:.98)));break}}}}let k=()=>{S.forEach(e=>{e.instanceMatrix.needsUpdate=!0}),w.flush()};if(g.forEach((e,t)=>T(e,t,1)),k(),D.sort((e,t)=>e.lane*1e5+e.s-t.lane*1e5-t.s),t.requestRender(),i){t.addMover(()=>w.fit());return}let A=0,j=0,M=0;t.addMover(e=>{let n=t.camera.zoom<1.6?62:30;if(e-A<n)return!1;let r=performance.now(),i=Math.min(.1,(e-A)/1e3);A=e,O(),E(i),g.forEach((e,t)=>T(e,t,i)),k(),j+=performance.now()-r,M++;let a=t.camera.matrixWorldInverse.elements,o=t.camera,s=o.zoom,c=(o.right-o.left)/2/s+20,l=(o.top-o.bottom)/2/s+20;return g.some(e=>{let t=a[0]*e.x-a[8]*e.y+a[12],n=a[1]*e.x-a[9]*e.y+a[13];return Math.abs(t)<c&&Math.abs(n)<l})})}function Sv(e,t){let n=new vi,r=new Float32Array(t*6),i=new Float32Array(t*6),a=new Float32Array(t*2),o=new Float32Array(t*2);for(let e=0;e<t;e++)o[2*e+1]=1;let s=new ri(r,3),c=new ri(i,3),l=new ri(a,1);for(let e of[s,c,l])e.setUsage(Mt);n.setAttribute(`position`,s),n.setAttribute(`dir`,c),n.setAttribute(`k`,l),n.setAttribute(`red`,new ri(o,1));let u={value:new G},d=new ga(n,new vo({transparent:!0,depthWrite:!1,blending:2,uniforms:{uGlow:td.uGlow,size:u},vertexShader:`attribute float k, red; attribute vec3 dir; uniform float uGlow; uniform vec2 size; varying vec3 vC;
void main() {
  vec4 mv = modelViewMatrix * vec4(position, 1.0);
  // Brighter when the lamp points at you.
  float face = dot(normalize((viewMatrix * vec4(dir, 0.0)).xyz), vec3(0.0, 0.0, 1.0)) * (red > 0.5 ? -1.0 : 1.0);
  float f = 0.55 + 0.45 * face;
  vC = (red > 0.5 ? vec3(1.0, 0.1, 0.05) * 0.9 : vec3(1.0, 0.9, 0.68)) * k * uGlow * f;
  gl_Position = projectionMatrix * mv;
  gl_PointSize = red > 0.5 ? size.y : size.x;
}`,fragmentShader:`varying vec3 vC;
void main() { float d = length(gl_PointCoord - 0.5) * 2.0; float a = smoothstep(1.0, 0.0, d); gl_FragColor = vec4(vC * (a * a * 0.8 + smoothstep(0.45, 0.2, d) * 0.6), 1.0); }`}));d.frustumCulled=!1,e.scene.add(d);let f=()=>{let t=innerHeight*e.camera.zoom/(e.camera.top-e.camera.bottom),n=e.renderer.getPixelRatio();u.value.set(Math.min(26,Math.max(3.4,t*8))*n,Math.min(16,Math.max(2.8,t*5))*n);let r=d.visible;return d.visible=td.uGlow.value>.02,d.visible&&!r&&(s.needsUpdate=c.needsUpdate=l.needsUpdate=!0),r!==d.visible};return f(),{pos:r,dir:i,k:a,fit:f,flush(){f(),d.visible&&(s.needsUpdate=c.needsUpdate=l.needsUpdate=!0)}}}var Cv=`./`;async function wv(e,t=8e3,n){let r=new AbortController,i=setTimeout(()=>r.abort(),t);try{let t=await fetch(e,{...n,signal:r.signal,cache:`no-store`});if(!t.ok)throw Error(`${t.status}`);return await t.json()}finally{clearTimeout(i)}}var Tv=[`N`,`NNE`,`NE`,`ENE`,`E`,`ESE`,`SE`,`SSE`,`S`,`SSW`,`SW`,`WSW`,`W`,`WNW`,`NW`,`NNW`],Ev=e=>e==null?null:Tv[Math.round(e/22.5)%16],Dv=`https://api.tidesandcurrents.noaa.gov/api/prod/datagetter`,Ov=e=>`${Dv}?${new URLSearchParams({units:`english`,time_zone:`lst_ldt`,format:`json`,application:`port_miniature`,...e})}`,kv=e=>`${e.getUTCFullYear()}${String(e.getUTCMonth()+1).padStart(2,`0`)}${String(e.getUTCDate()).padStart(2,`0`)}`,Av=36e5,jv=e=>`${e.replace(` `,`T`)}:00Z`,Mv=e=>Date.now()-Date.parse(e.at)>72e5;async function Nv(){let e=[],t=[],[n,r,i,a]=await Promise.allSettled([wv(`https://api.weather.gov/stations/KCHS/observations/latest`,8e3,{headers:{accept:`application/geo+json`}}),wv(Ov({station:`8665530`,product:`water_level`,datum:`MLLW`,time_zone:`gmt`,range:`2`})),wv(Ov({station:`8665530`,product:`wind`,time_zone:`gmt`,range:`2`})),wv(Ov({station:`8665530`,product:`predictions`,datum:`MLLW`,interval:`hilo`,time_zone:`gmt`,begin_date:kv(new Date),range:`48`}))]),o={kind:`live`,at:new Date().toISOString(),text:null,tempF:null,windDir:null,windKt:null,gustKt:null,visMi:null,tideFt:null,tideTrend:null,nextTide:null,sources:e},s=i.status===`fulfilled`?i.value.data?.filter(e=>e.s&&e.d).at(-1):void 0,c=!!s&&Date.now()-Date.parse(jv(s.t))<Av;if(s&&c){let n=Math.round(+s.s),r=s.g?Math.round(+s.g):0;Object.assign(o,{windKt:n,windDir:Ev(+s.d),gustKt:r>n?r:null}),e.push(`Wind: NOAA harbor gauge (8665530)`),t.push(jv(s.t))}if(n.status===`fulfilled`){let r=n.value.properties,i=e=>e==null?null:Math.round(e/1.852),a={text:r.textDescription||null,tempF:r.temperature.value==null?null:Math.round(r.temperature.value*9/5+32),visMi:r.visibility.value==null?null:Math.round(r.visibility.value/1609.34)},s=c?null:{windDir:Ev(r.windDirection.value),windKt:i(r.windSpeed.value),gustKt:i(r.windGust.value)},l=s?.windKt!=null;(l||Object.values(a).some(e=>e!=null))&&(Object.assign(o,a,s),e.push(`${l?`Wind and weather`:`Weather`}: NWS Charleston airport (KCHS)`),t.push(r.timestamp))}let l=r.status===`fulfilled`?r.value.data?.filter(e=>e.v):void 0;if(l?.length){let n=+l.at(-1).v,r=+l[Math.max(0,l.length-6)].v;o.tideFt=Math.round(n*10)/10,o.tideTrend=n>=r?`rising`:`falling`,e.push(`Water level: NOAA harbor gauge (8665530)`),t.push(jv(l.at(-1).t))}let u=a.status===`fulfilled`?a.value.predictions?.find(e=>new Date(jv(e.t))>new Date):void 0;if(u&&(o.nextTide={type:u.type===`H`?`High`:`Low`,t:jv(u.t),ft:Math.round(u.v*10)/10}),!t.length)throw Error(`no weather reading`);return o.at=new Date(Math.min(...t.map(e=>Date.parse(e)))).toISOString(),o}async function Pv(){return{...await wv(`${Cv}data/weather-snapshot.json`,6e3),kind:`snapshot`}}function Fv(t,n){let r=e(77),a=matchMedia(`(prefers-reduced-motion: reduce)`).matches,o=innerWidth<700?9:16,s=(e,t)=>!n.water.some(n=>i(e,t,n)),c=(e,t,r)=>{let a=n.terminals?.[e]?.p;return!a||i(t,r,[a])},l=[];for(let e=0;l.length<o&&e<4e3;e++){let[e,t,n,i]=Ld[0],a=Vd[0],o=Math.cos(a),u=Math.sin(a),d=e+250+r()*(n-e-500),f=t+250+r()*(i-t-500),p=d*o+f*u,m=Math.round((-d*u+f*o+12e3-20)/40)*40-12e3+20,h=240+r()*320,g=p*o-m*u,_=p*u+m*o;[-1,-.5,0,.5,1].every(e=>s(g+o*h*e/2,_+u*h*e/2)&&c(0,g+o*h*e/2,_+u*h*e/2))&&l.push({x:g,y:_,c:o,s:u,len:h,v:5+r()*4,ph:r()*1e3})}let u=new lf;up(u,0xffffff,0xf4f0e6);let d=new ia(u.build(),fd(new bo({vertexColors:!0}),.3),l.length);d.instanceMatrix.setUsage(Mt),d.frustumCulled=!1,d.castShadow=!0,d.receiveShadow=!0;let f=new q,p=[0xf6f3ea,0xc8553d,4157327,0xd9a441,6130278,0xe6e2d8];l.forEach((e,t)=>d.setColorAt(t,f.setHex(p[t%p.length]))),t.scene.add(d);let m=new Hn,h=new vn,g=new K,_=new K().setScalar(1.15),v=new K(0,1,0),y=e=>{l.forEach((t,n)=>{let r=2*t.len/t.v,i=((e/1e3+t.ph)%r+r)%r/r,a=i>.5,o=a?2-2*i:2*i,s=((1-Math.cos(o*Math.PI))/2-.5)*t.len,c=t.x+t.c*s,l=t.y+t.s*s,u=Math.atan2(t.s,t.c)+(a?Math.PI:0);d.setMatrixAt(n,m.compose(g.set(c,.8,-l),h.setFromAxisAngle(v,u-Math.PI/2),_))}),d.instanceMatrix.needsUpdate=!0};if(y(3e4),a)return;let b=0;t.addMover(e=>e-b<66?!1:(b=e,y(e),!0))}function Iv(t,n){let r=e(91),a=matchMedia(`(prefers-reduced-motion: reduce)`).matches,o=innerWidth<700,s=Zd(n),c=[];for(let e of[0,2]){let t=s.filter(t=>t.z===e).sort((e,t)=>t.len-e.len).filter((e,t,n)=>n.findIndex(t=>Math.abs(t.x-e.x)<1&&Math.abs(t.y-e.y)<1)===t)[+(e===2)];if(!t)continue;let n=-t.uy,i=t.ux,a=Math.atan2(t.uy,t.ux),l=Math.cos(a),u=Math.sin(a),d=e===0?o?[[58,0,3],[72,1,2]]:[[58,0,5],[72,1,4]]:o?[[26,1,2]]:[[26,1,3]];for(let[e,a,o]of d)for(let s=0;s<o;s++){let d=Math.min(t.len*.22,190+r()*120),f=t.len*(.1+.8*((s+.5+(r()-.5)*.6)/o));c.push({x:t.x+t.ux*f+n*e,y:t.y+t.uy*f+i*e,c:l,s:u,len:d,v:(a?4.5:3)+r()*1.5,ph:r()*1e3,kind:a})}}if(!c.length)return;let l=(e,t)=>!n.water.some(n=>i(e,t,n)),u=(e,t)=>l(e,t)&&!n.buildings.some(n=>n.p.some(n=>i(e,t,[n]))),d=c.filter(e=>[-1,-.5,0,.5,1].every(t=>u(e.x+e.c*e.len*t/2,e.y+e.s*e.len*t/2))),f=e=>{let n=new lf;if(e)up(n,0xffffff,4544098);else{n.color(0xffffff,8);for(let e of[-2.4,2.4])for(let t of[-4.6,4.6])n.box(e,t,1.4,1.5,0,11.6);n.box(0,0,6.6,11.8,10.6,12.8).color(3951446,8).box(0,0,3,9.2,7.6,8.4).box(2.8,4.4,1.9,2.1,9,11.8);for(let e of[-2.4,2.4])for(let t of[-4.7,-1.6,1.6,4.7])n.box(e,t,1.6,1.8,0,1.5);for(let e of[-1.2,1.2])for(let t of[-2.6,2.6])n.box(e,t,.2,.2,8.4,10.6);n.color(0xd9d0bc,8).box(0,0,2.5,6.4,5,7.6)}let r=d.filter(t=>t.kind===e),i=new ia(n.build(),fd(new bo({vertexColors:!0}),.3),Math.max(1,r.length));i.count=r.length,i.instanceMatrix.setUsage(Mt),i.frustumCulled=!1,i.castShadow=!0,i.receiveShadow=!0;let a=e?[0xf2e1be,6125191,0xd8a86a,7572118]:[0xdfa95f,6455184,0xc88464,0xe8d5b3],o=new q;return r.forEach((e,t)=>i.setColorAt(t,o.setHex(a[t%a.length]))),t.scene.add(i),{mesh:i,list:r}},p=[f(0),f(1)].filter(e=>e.list.length),m=new Hn,h=new vn,g=new K,_=new K,v=new K(0,1,0),y=e=>{let n=Math.min(1,Math.max(0,(t.level().ppm-.6)/1.1)),r=[2.9-1.35*n,2.25-.85*n];for(let{mesh:t,list:n}of p)n.forEach((n,i)=>{let a=2*n.len/n.v,o=((e/1e3+n.ph)%a+a)%a/a,s=o>.5,c=s?2-2*o:2*o,l=((1-Math.cos(c*Math.PI))/2-.5)*n.len,u=Math.atan2(n.s,n.c)+(s?Math.PI:0);t.setMatrixAt(i,m.compose(g.set(n.x+n.c*l,.97,-(n.y+n.s*l)),h.setFromAxisAngle(v,u-Math.PI/2),_.setScalar(r[n.kind])))}),t.instanceMatrix.needsUpdate=!0};if(y(2e4),a)return;let b=0;t.addMover(e=>e-b<66?!1:(b=e,y(e),!0))}function Lv(e){let t=e>>>0||1;return function(){t=t+0x6d2b79f5>>>0;let e=t;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}}var Rv=(e,t)=>t[Math.floor(e()*t.length)];function zv(e,t){let n=t.slice();for(let t=n.length-1;t>0;t--){let r=Math.floor(e()*(t+1));[n[t],n[r]]=[n[r],n[t]]}return n}var Bv=(()=>{let e={},t=10;for(let n of`ABCDEFGHIJKLMNOPQRSTUVWXYZ`)t%11==0&&t++,e[n]=t++;return e})();function Vv(e){let t=0;for(let n=0;n<10;n++){let r=e[n],i=/[0-9]/.test(r)?Number(r):Bv[r];t+=i*2**n}return t%11%10}var Hv=[`QZXU`,`ZRPU`,`ZKLU`,`ZWTU`];function Uv(e,t=Hv){let n=Rv(e,t),r=``;for(let t=0;t<6;t++)r+=Math.floor(e()*10);return n+r+Vv(n+r)}function Wv(e,t=Hv){let n=new Set;return()=>{let r;do r=Uv(e,t);while(n.has(r));return n.add(r),r}}function Gv(e){let t=String(e??``).replace(/\D/g,``);return t.length===6?`0`+t:t.length===7?t:t.padStart(7,`0`).slice(-7)}function Kv(e){let t=Gv(e);return{bay:Number(t.slice(0,3)),row:Number(t.slice(3,5)),tier:Number(t.slice(5,7))}}var qv=(e,t=2)=>String(e).padStart(t,`0`);function Jv(e){let t=new Date(e);return`${t.getUTCFullYear()}${qv(t.getUTCMonth()+1)}${qv(t.getUTCDate())}${qv(t.getUTCHours())}${qv(t.getUTCMinutes())}`}function Yv(e){let t=/^(\d{4})(\d\d)(\d\d)(\d\d)(\d\d)$/.exec(e||``);return t?`${t[1]}-${t[2]}-${t[3]}T${t[4]}:${t[5]}:00Z`:null}var Xv=e=>String(e).replace(/([?'+:])/g,`?$1`);function Zv(e,t,n,r,i){let a=Jv(i),o=[`UNA:+.? `,`UNB+UNOA:2+${Xv(n)}+${Xv(r)}+${a.slice(2,8)}:${a.slice(8,12)}+${t}`],s=e;return o.join(`'
`)+`'
`+s.map(e=>e+`'`).join(`
`)+`\nUNZ+1+${t}'`}function Qv(e,t,n,r){let i=[`UNH+${e}+${t}:D:95B:UN:${n}`,...r];return i.push(`UNT+${i.length+1}+${e}`),i}function $v(e,t,n,r,i){let a=[`BGM+${n===`DIS`?`98`:`270`}+${Xv(e.id)}${n}+9`,`TDT+20+${Xv(e.voyage||e.id)}+1++CARRIER:172:20+++SIM:103::${Xv(e.name)}`,`LOC+11+${r}:139:6`,`DTM+178:${Jv(e.berth[0])}:203`,`DTM+136:${Jv(e.berth[1])}:203`,`NAD+CF+CARRIER:160:20`];for(let e of t)a.push(`EQD+CN+${Xv(e.cntr)}+${Xv(e.iso)}:102:5++${n===`DIS`?`3`:`2`}+${e.full?`5`:`4`}`,`DTM+203:${Jv(e.time)}:203`,`LOC+147+${Gv(e.brt)}::5`,`MEA+AAE+VGM+KGM:${Math.round(e.kg)}`);return a.push(`CNT+16:${t.length}`),Zv(Qv(`1`,`COARRI`,`ITG14`,a),i,e.terminal||`TERMINAL`,`CARRIER`,e.berth[1])}function ey(e,t,n,r,i,a){let o=[`BGM+${t===`IN`?`34`:`36`}+${Xv(n)}${t}${i}+9`,`NAD+CF+CARRIER:160:20`];for(let i of e)o.push(`EQD+CN+${Xv(i.cntr)}+${Xv(i.iso||`45G1`)}:102:5++${t===`IN`?`2`:`3`}+${i.full===!1?`4`:`5`}`,`DTM+7:${Jv(i.time)}:203`,`LOC+165+${r}:139:6+${Xv(i.gate||n)}:TER:ZZZ`,`TDT+1++3`);return o.push(`CNT+16:${e.length}`),Zv(Qv(`1`,`CODECO`,`ITG14`,o),i,n,`CARRIER`,a)}function ty(e){let t=`:`,n=`+`,r=`?`,i=`'`,a=e.trim();a.startsWith(`UNA`)&&(t=a[3],n=a[4],a[5],r=a[6],i=a[8],a=a.slice(9));let o=[],s=``,c=[],l=[],u=()=>{l.push(s),s=``},d=()=>{u(),c.push(l),l=[]};for(let e=0;e<a.length;e++){let f=a[e];if(f===r)s+=a[++e]??``;else if(f===t)u();else if(f===n)d();else if(f===i){d();let e=(c[0]?.[0]||``).trim();e&&o.push({tag:e,el:c.slice(1)}),c=[],l=[],s=``}else f!==`
`&&f!==`\r`&&(s+=f)}return o}function ny(e){let t=ty(e),n=[],r=null,i=null,a=null,o=null,s=null;for(let e of t){let t=(t,n=0)=>e.el[t]?.[n]??``;switch(e.tag){case`UNB`:s=t(1);break;case`UNH`:r=t(1,0);break;case`BGM`:i=t(0);break;case`TDT`:t(0)===`20`&&(a=t(1));break;case`EQD`:o={msg:r,kind:r===`COARRI`?i===`98`?`DIS`:`LOA`:i===`34`?`IN`:`OUT`,cntr:t(1),iso:t(2,0),full:t(5)!==`4`,voyage:a,sender:s},n.push(o);break;case`DTM`:o&&(t(0,0)===`203`||t(0,0)===`7`)&&(o.time=Yv(t(0,1)));break;case`LOC`:o&&t(0)===`147`&&(o.brt=t(1,0)),o&&t(0)===`165`&&(o.gate=t(2,0));break;case`MEA`:o&&t(1)===`VGM`&&(o.kg=Number(t(2,1)))}}return n}var ry=[`DIS_MISSING`,`DIS_UNPLANNED`,`LOA_SHUTOUT`,`LOA_UNPLANNED`,`POSITION`,`WEIGHT`,`ISO`,`FULL_EMPTY`,`DUPLICATE`,`TIMING`,`GATE_OUT_GHOST`,`GATE_IN_NO_BOOKING`];function iy(e,t){let n=Date.parse(t[0]),r=Date.parse(t[1]);return new Date(n+(r-n)*(.05+.9*e())).toISOString()}function ay(e,t,n){let r=e.vessels.map(e=>({v:e,dis:e.discharge.map(n=>({...n,time:n.time||iy(t,e.berth)})),loa:e.load.map(n=>({...n,time:n.time||iy(t,e.berth)}))})),i=e.gate.map(e=>({...e})),a=[],o=zv(t,Array.from({length:n},(e,t)=>ry[t%ry.length])),s=new Set,c=new Set([...e.vessels.flatMap(e=>[...e.discharge,...e.load].map(e=>e.cntr)),...e.gate.map(e=>e.cntr),...e.yard.map(e=>e.cntr)]),l=()=>{let e;do e=Uv(t);while(c.has(e)||s.has(e));return e},u=e=>{let n=e.filter(e=>!s.has(e.cntr));if(!n.length)return null;let r=Rv(t,n);return s.add(r.cntr),r};for(let e of o){let n=Rv(t,r.filter(e=>e.dis.length&&e.loa.length))||r[0];if(!n)break;let o;switch(e){case`DIS_MISSING`:(o=u(n.dis))&&(n.dis=n.dis.filter(e=>e!==o),a.push({kind:e,cntr:o.cntr}));break;case`DIS_UNPLANNED`:{let r=Rv(t,n.dis),i=l();n.dis.push({...r,cntr:i,brt:Gv(r.brt).slice(0,5)+qv(Number(Gv(r.brt).slice(5))+2),time:iy(t,n.v.berth)}),s.add(i),a.push({kind:e,cntr:i});break}case`LOA_SHUTOUT`:(o=u(n.loa))&&(n.loa=n.loa.filter(e=>e!==o),a.push({kind:e,cntr:o.cntr}));break;case`LOA_UNPLANNED`:{let r=Rv(t,n.loa),i=l();n.loa.push({...r,cntr:i,time:iy(t,n.v.berth)}),s.add(i),a.push({kind:e,cntr:i});break}case`POSITION`:if(o=u(n.loa)){let t=Kv(o.brt);o.brt=qv(t.bay+(t.bay%2?2:4),3)+qv(t.row)+qv(t.tier),a.push({kind:e,cntr:o.cntr})}break;case`WEIGHT`:(o=u(n.loa))&&(o.kg=Math.round(o.kg*(1.12+t()*.2)),a.push({kind:e,cntr:o.cntr}));break;case`ISO`:(o=u(n.dis))&&(o.iso=o.iso===`45R1`?`45G1`:o.iso.startsWith(`45`)?`42G1`:`22R1`,a.push({kind:e,cntr:o.cntr}));break;case`FULL_EMPTY`:(o=u(n.dis))&&(o.full=!o.full,a.push({kind:e,cntr:o.cntr}));break;case`DUPLICATE`:(o=u(n.dis))&&(n.dis.push({...o,time:new Date(Date.parse(o.time)+54e4).toISOString()}),a.push({kind:e,cntr:o.cntr}));break;case`TIMING`:(o=u(n.loa))&&(o.time=new Date(Date.parse(n.v.berth[1])+(40+t()*80)*6e4).toISOString(),a.push({kind:e,cntr:o.cntr}));break;case`GATE_OUT_GHOST`:{let t=u(n.dis);t&&(n.dis=n.dis.filter(e=>e!==t),i.push({cntr:t.cntr,iso:t.iso,full:t.full,dir:`OUT`,time:new Date(Date.parse(n.v.berth[1])-18e5).toISOString(),gate:i[0]?.gate||`Main gate`}),a.push({kind:e,cntr:t.cntr}));break}case`GATE_IN_NO_BOOKING`:{let r=l();s.add(r),i.push({cntr:r,iso:`45G1`,full:!0,dir:`IN`,time:iy(t,n.v.berth),gate:i[0]?.gate||`Main gate`}),a.push({kind:e,cntr:r});break}}}return{vessels:r,gate:i,injected:a}}var oy={high:3,medium:2,low:1},sy={DIS_MISSING:e=>({title:`Discharge never reported`,carrier:`Plans ${e.cntr} off ${e.vessel} from bay ${e.at}.`,terminal:`No discharge report for this box.`,why:`Either it is still aboard and sails on, or it is on the quay and nobody can release it.`,next:`Ask the terminal to confirm the box on the quay or on board before the ship sails.`}),DIS_UNPLANNED:e=>({title:`Box came off that the carrier never planned`,carrier:`No record of ${e.cntr} on ${e.vessel}.`,terminal:`Reports ${e.cntr} discharged at ${e.when}.`,why:`An overlanded box: it may belong at another port, and nobody will bill or release it here.`,next:`Check the last ports' load lists for it and raise an overlanded-cargo case.`}),LOA_SHUTOUT:e=>({title:`Planned load left behind`,carrier:`Plans ${e.cntr} aboard ${e.vessel} in bay ${e.at}.`,terminal:`No loading report for this box.`,why:`Shut out: the customer thinks it sailed, and the next port's plan is wrong.`,next:`Rebook it on the next sailing and tell the customer before the cutoff passes.`}),LOA_UNPLANNED:e=>({title:`Loaded without a booking`,carrier:`No booking for ${e.cntr} on ${e.vessel}.`,terminal:`Reports ${e.cntr} loaded at ${e.when}.`,why:`A box aboard that nobody will bill, and a slot the plan thinks is empty.`,next:`Find the shipper through the gate-in record and add or correct the booking.`}),POSITION:e=>({title:`Stowed in a different slot`,carrier:`Plans ${e.cntr} in bay ${e.at}.`,terminal:`Reports it loaded in bay ${e.atTerminal}.`,why:`The next port discharges from the wrong slot, and stability and lashing figures drift.`,next:`Send the corrected position in the departure stowage plan (BAPLIE).`}),WEIGHT:e=>({title:`Weight does not match the VGM`,carrier:`Declared VGM ${e.kgCarrier.toLocaleString(`en-US`)} kg.`,terminal:`Weighed ${e.kgTerminal.toLocaleString(`en-US`)} kg.`,why:`A misdeclared weight affects the ship's stability plan and can mean a fine.`,next:`Ask the shipper to confirm the VGM and update the stowage plan.`}),ISO:e=>({title:`Container type differs`,carrier:`Records ${e.cntr} as ${e.isoCarrier}.`,terminal:`Reports it as ${e.isoTerminal}.`,why:e.isoCarrier.includes(`R`)||e.isoTerminal.includes(`R`)?`A reefer recorded as dry (or the reverse) can lose its power plug and the cargo.`:`A wrong size or type breaks yard planning and the bill.`,next:`Check the box at the yard and correct the master record.`}),FULL_EMPTY:e=>({title:`Full or empty disagrees`,carrier:`Records ${e.cntr} as ${e.fullCarrier?`full`:`empty`}.`,terminal:`Reports it ${e.fullTerminal?`full`:`empty`}.`,why:`Empties go to the depot and fulls to the customer: one of them is heading the wrong way.`,next:`Hold the release until the status is confirmed.`}),DUPLICATE:e=>({title:`Same move reported twice`,carrier:`One discharge of ${e.cntr} expected.`,terminal:`Two discharge reports, ${e.when} and ${e.when2}.`,why:`Double counting inflates the crane bill and the box counts.`,next:`Ask the terminal to cancel the second report.`}),TIMING:e=>({title:`Move reported after the ship left`,carrier:`${e.vessel} departs ${e.departs}.`,terminal:`Reports ${e.cntr} loaded at ${e.when}.`,why:`A time outside the berth window usually means a late or keyed-in report.`,next:`Confirm the actual load time with the terminal before the report goes to customs.`}),GATE_OUT_GHOST:e=>({title:`Left the gate without coming off the ship`,carrier:`Still shows ${e.cntr} aboard ${e.vessel}.`,terminal:`Gate-out at ${e.gate}, ${e.when}, with no discharge report.`,why:`A box out on the road that the carrier still thinks is on the ship: demurrage, release and customs all go wrong.`,next:`Ask the terminal for the missing discharge report and check the release.`}),GATE_IN_NO_BOOKING:e=>({title:`Gate-in with no booking`,carrier:`No booking for ${e.cntr}.`,terminal:`Gate-in at ${e.gate}, ${e.when}.`,why:`A box in the yard that no ship is planned to take.`,next:`Match it to a booking or return it before storage charges start.`})},cy={DIS_MISSING:`high`,DIS_UNPLANNED:`high`,LOA_SHUTOUT:`high`,LOA_UNPLANNED:`high`,GATE_OUT_GHOST:`high`,WEIGHT:`high`,POSITION:`medium`,ISO:`medium`,FULL_EMPTY:`medium`,GATE_IN_NO_BOOKING:`medium`,DUPLICATE:`low`,TIMING:`low`},ly=`America/New_York`,uy=e=>e?new Date(e).toLocaleTimeString(`en-US`,{hour:`numeric`,minute:`2-digit`,timeZone:ly}):``;function dy(e,t=7,n={}){let r=Lv((t^0x9e3779b9)>>>0);ly=n.timeZone||`America/New_York`;let i=e.port||`USCHS`,a=e.vessels.reduce((e,t)=>e+t.discharge.length+t.load.length,0),o=ay(e,r,n.ghosts??Math.max(6,Math.min(14,Math.round(a*.012)))),s={coarri:{},codeco:{}},c=1e3+Math.floor(r()*8e3);for(let e of o.vessels)s.coarri[e.v.id]={discharge:$v(e.v,e.dis,`DIS`,i,c++),load:$v(e.v,e.loa,`LOA`,i,c++)};let l=e.vessels[0]?.terminal||`TERMINAL`,u=o.gate.reduce((e,t)=>t.time>e?t.time:e,e.vessels[0]?.berth[1]||new Date().toISOString());s.codeco.in=ey(o.gate.filter(e=>e.dir===`IN`),`IN`,l,i,c++,u),s.codeco.out=ey(o.gate.filter(e=>e.dir===`OUT`),`OUT`,l,i,c++,u);let d=[];for(let e of Object.keys(s.coarri)){for(let t of ny(s.coarri[e].discharge))d.push({...t,vesselId:e});for(let t of ny(s.coarri[e].load))d.push({...t,vesselId:e})}let f=[...ny(s.codeco.in),...ny(s.codeco.out)],p=new Map(e.yard.map(e=>[e.cntr,e])),m=new Set(e.vessels.flatMap(e=>e.load.map(e=>e.cntr))),h=new Set([...e.vessels.flatMap(e=>[...e.discharge,...e.load].map(e=>e.cntr)),...e.gate.map(e=>e.cntr),...e.yard.map(e=>e.cntr)]),g=[],_=(e,t)=>{let n=sy[e](t);g.push({id:`G${String(g.length+1).padStart(2,`0`)}`,type:e,severity:cy[e],cntr:t.cntr,vessel:t.vesselId||null,where:t.where,time:t.time||null,title:n.title,carrierSays:n.carrier,terminalSays:n.terminal,why:n.why,next:n.next,label:`Simulated EDI`})},v=(e,t)=>({kind:`vessel`,vessel:e.id,terminal:e.terminal,...Kv(t)}),y=(e,t)=>{let n=p.get(e);return n?{kind:`yard`,terminal:t?.terminal,block:n.block,bay:n.bay,row:n.row,tier:n.tier}:null},b=0;for(let t of e.vessels)for(let e of[`DIS`,`LOA`]){let n=e===`DIS`?t.discharge:t.load,r=d.filter(n=>n.vesselId===t.id&&n.kind===e),i=new Map;for(let e of r)i.has(e.cntr)||i.set(e.cntr,[]),i.get(e.cntr).push(e);let a=new Map(n.map(e=>[e.cntr,e]));for(let r of n){let n=i.get(r.cntr),a=Gv(r.brt);if(!n){let n=f.find(e=>e.kind===`OUT`&&e.cntr===r.cntr);e===`DIS`&&n?_(`GATE_OUT_GHOST`,{cntr:r.cntr,vesselId:t.id,vessel:t.name,gate:n.gate,when:uy(n.time),time:n.time,where:{kind:`gate`,terminal:t.terminal,gate:n.gate}}):e===`DIS`?_(`DIS_MISSING`,{cntr:r.cntr,vesselId:t.id,vessel:t.name,at:a,where:v(t,a)}):_(`LOA_SHUTOUT`,{cntr:r.cntr,vesselId:t.id,vessel:t.name,at:a,where:y(r.cntr,t)||v(t,a)});continue}b++;let o=n[0];n.length>1&&_(`DUPLICATE`,{cntr:r.cntr,vesselId:t.id,when:uy(n[0].time),when2:uy(n[1].time),time:n[1].time,where:v(t,a)}),e===`LOA`&&Gv(o.brt)!==a&&_(`POSITION`,{cntr:r.cntr,vesselId:t.id,at:a,atTerminal:Gv(o.brt),time:o.time,where:v(t,o.brt)}),Math.abs(o.kg-r.kg)>Math.max(500,r.kg*.05)&&_(`WEIGHT`,{cntr:r.cntr,vesselId:t.id,kgCarrier:Math.round(r.kg),kgTerminal:Math.round(o.kg),time:o.time,where:v(t,o.brt)}),o.iso!==r.iso&&_(`ISO`,{cntr:r.cntr,vesselId:t.id,isoCarrier:r.iso,isoTerminal:o.iso,time:o.time,where:y(r.cntr,t)||v(t,a)}),o.full!==(r.full!==!1)&&_(`FULL_EMPTY`,{cntr:r.cntr,vesselId:t.id,fullCarrier:r.full!==!1,fullTerminal:o.full,time:o.time,where:y(r.cntr,t)||v(t,a)});let s=Date.parse(o.time);(s<Date.parse(t.berth[0])-18e5||s>Date.parse(t.berth[1])+18e5)&&_(`TIMING`,{cntr:r.cntr,vesselId:t.id,vessel:t.name,departs:uy(t.berth[1]),when:uy(o.time),time:o.time,where:v(t,o.brt)})}for(let[n,r]of i){if(a.has(n))continue;let i=r[0];_(e===`DIS`?`DIS_UNPLANNED`:`LOA_UNPLANNED`,{cntr:n,vesselId:t.id,vessel:t.name,when:uy(i.time),time:i.time,where:e===`DIS`&&y(n,t)||v(t,i.brt)})}}for(let e of f)e.kind===`IN`&&!m.has(e.cntr)&&!h.has(e.cntr)&&_(`GATE_IN_NO_BOOKING`,{cntr:e.cntr,gate:e.gate,when:uy(e.time),time:e.time,where:{kind:`gate`,terminal:l,gate:e.gate}});g.sort((e,t)=>oy[t.severity]-oy[e.severity]||String(e.time).localeCompare(String(t.time))),g.forEach((e,t)=>{e.id=`G${String(t+1).padStart(2,`0`)}`});let x={high:0,medium:0,low:0},S={};for(let e of g)x[e.severity]++,S[e.type]=(S[e.type]||0)+1;let C=d.length;return{label:`Simulated EDI`,edi:s,ghosts:g,injected:o.injected,summary:{plannedMoves:a,reportedMoves:C,gateReports:f.length,matched:b,matchRate:a?b/a:1,ghosts:{total:g.length,...x},byType:S,headline:g.length?`${g.length} ghosts in ${a.toLocaleString(`en-US`)} planned moves, ${x.high} need action today`:`All ${a.toLocaleString(`en-US`)} planned moves reconcile`}}}var fy=[`Wando Welch`,`Leatherman`,`Columbus Street`],py=[`45G1`,`45G1`,`45G1`,`22G1`,`22G1`,`45R1`,`42G1`],my=e=>String(e).padStart(2,`0`);function hy(e,t,n=Date.now()){let r=wy(`${e.day} edi`),i=Wv(Lv(Math.floor(r()*2**31))),a=e=>new Date(n+e*36e5).toISOString(),o=(e,t)=>{let n=py[Math.floor(r()*py.length)],a=r()<.55?82+2*Math.floor(r()*5):2+2*Math.floor(r()*8),o=t?Math.round((n.startsWith(`2`)?9e3+r()*17e3:11e3+r()*19e3)/10)*10:n.startsWith(`2`)?2200:3900;return{cntr:i(),iso:n,kg:o,full:t,brt:`${my(e)}${my(Math.floor(r()*13))}${my(a)}`}},s=e.blocks.filter(e=>e.kind!==`empty`),c=e=>{let t=s.filter(t=>t.t===e);return{block:t[Math.floor(r()*t.length)]?.id??`A1`,bay:1+Math.floor(r()*40),row:1+Math.floor(r()*7),tier:1+Math.floor(r()*5)}},l={date:e.day,port:`USCHS`,vessels:[],yard:[],gate:[]};return e.berthed.filter(e=>e.box).forEach((e,t)=>{let n=qy(e),i=Array.from({length:e.dis},()=>o(1+2*Math.floor(r()*20),r()>.18)),s=Array.from({length:e.load},()=>o(1+2*Math.floor(r()*20),r()>.12));l.vessels.push({id:`V${t+1}`,name:e.name,voyage:`${String.fromCharCode(65+Math.floor(r()*26))}${my(10+Math.floor(r()*80))}${r()<.5?`E`:`W`}`,terminal:fy[e.t],berth:[a(-e.since),a(n.finish)],discharge:i,load:s});let u=e.dis-n.disLeft;for(let t of i.slice(0,u))l.yard.push({cntr:t.cntr,...c(e.t)});for(let t of s.slice(0,n.loadLeft))l.yard.push({cntr:t.cntr,...c(e.t)})}),t.forEach((e,t)=>{let n=`${fy[t]} gate`,i=l.vessels.filter(e=>e.terminal===fy[t]),o=i.flatMap(e=>e.load),s=i.flatMap(e=>e.discharge.filter(e=>e.full)),c=(e,t)=>-((t-e)/Math.max(1,t))*12-r()*.2;for(let t=0;t<Math.min(e.inDay,o.length);t++)l.gate.push({cntr:o[t].cntr,dir:`IN`,time:a(c(t,e.inDay)),gate:n});for(let t=0;t<Math.min(e.outDay,s.length);t++)l.gate.push({cntr:s[t].cntr,dir:`OUT`,time:a(c(t,e.outDay)),gate:n})}),l.gate.sort((e,t)=>e.time.localeCompare(t.time)),l}var gy=36e5,_y=[[0,0],[5,17],[5,17],[5,17],[5,17],[5,17],[6,13]],vy=[`01-01`,`07-04`,`12-25`],yy=new Intl.DateTimeFormat(`en-CA`,{timeZone:`America/New_York`,year:`numeric`,month:`2-digit`,day:`2-digit`,hour:`2-digit`,minute:`2-digit`,hour12:!1}),by=(e=Date.now())=>{let t=Object.fromEntries(yy.formatToParts(e).map(e=>[e.type,e.value]));return{day:`${t.year}-${t.month}-${t.day}`,h:t.hour%24+t.minute/60}},xy=new Intl.DateTimeFormat(`en-US`,{timeZone:`America/New_York`,hour:`numeric`,minute:`2-digit`}),Sy=(e,t=Date.now())=>xy.format(t+e*gy).replace(/\s(?=[AP]M)/,`\xA0`),Cy=e=>{let t=Math.max(1,Math.round(e*60));return t<60?`${t} min`:`${Math.floor(t/60)} h ${String(t%60).padStart(2,`0`)} min`};function wy(e){let t=0x6a09e667^e.length;for(let n=0;n<e.length;n++)t=Math.imul(t^e.charCodeAt(n),0xcc9e2d51),t=t<<13|t>>>19;let n=t>>>0;return()=>{n|=0,n=n+0x6d2b79f5|0;let e=Math.imul(n^n>>>15,1|n);return e=e+Math.imul(e^e>>>7,61|e)^e,((e^e>>>14)>>>0)/4294967296}}var Ty=e=>vy.includes(e.slice(5))?[0,0]:_y[new Date(`${e}T12:00:00Z`).getUTCDay()];function Ey(e,t=Date.now()){let{day:n,h:r}=by(t),[i,a]=Ty(n),o=e!==1&&r>=i&&r<a,s=Math.floor(r),c=t=>{let r=wy(`${n} gate ${e} ${t}`),o=e===1||t<i||t>=a?0:.3+.7*Math.exp(-(((t+.5-12)/4.2)**2));return{r,inH:Math.round(220*o*(.9+r()*.2))}},{r:l,inH:u}=c(s),d=Math.round(u*(.9+l()*.12)),f=o?Math.round(u/12+l()*4):0,p=r%1*u;for(let e=0;e<s;e++)p+=c(e).inH;return{open:o,inH:u,outH:d,queue:f,turn:o?Math.round(20+f*1.1+l()*6):0,inDay:Math.round(p),outDay:Math.round(p*.96)}}var Dy=(e,t)=>t>0?e/t+1:0,Oy=(e,t,n,r=Date.now())=>{let i=Math.max(0,(r-e)/gy),a=Dy(t,n);return a?i%a:i};function ky(e,t,n,r){let i=e+t,a=Math.min(i,Math.round(n*r)),o=i-a;return{rate:n,total:i,done:a,left:o,disLeft:Math.max(0,e-a),loadLeft:Math.min(t,o),finish:n?i/n-r:0}}var Ay=(e,t,n=Date.now())=>{let r=(e-n)/gy;return r>0?r:r+t*(Math.floor(-r/t)+1)},jy=(e,t)=>e!==void 0&&Math.abs(e-t)<95e3?e:t,My=[{k:`ais`,name:`AIS vessel tracking`,chip:`AIS`},{k:`tos`,name:`Terminal operating system`,chip:`Terminal`},{k:`stow`,name:`Stowage plans`,chip:`Stowage`},{k:`gate`,name:`Gate moves`,chip:`Gate`},{k:`truck`,name:`Truck telematics`,chip:`Trucks`},{k:`edi`,name:`Carrier vs terminal EDI`,chip:`EDI`},{k:`equip`,name:`Equipment & M&R records`,chip:`Equipment`}],Ny=`chs-data-layers-v1`,Py=[`Wando Welch`,`Leatherman`,`Columbus Street`,`North Charleston`],Fy=`<p class="none">SC Ports paused work at Leatherman on August 1, 2026, and late October news reports still had it paused. It stands idle here.</p>`,Iy=(e,t)=>{try{localStorage.setItem(e,JSON.stringify(t))}catch{}},Ly=[{k:`marine`,name:`Marine ops`,layers:[`ais`,`tos`,`stow`]},{k:`recon`,name:`Vessel reconciliation`,layers:[`edi`,`stow`]},{k:`equip`,name:`Equipment`,layers:[`equip`,`tos`]},{k:`inter`,name:`Intermodal`,layers:[`gate`,`truck`]}],Ry=`chs-data-view-v1`,zy=[{id:`default`,label:`Default`,view:null},{id:`marine`,label:`Marine ops`,view:`marine`,slice:-1},{id:`wando`,label:`Wando Welch`,view:`marine`,slice:0},{id:`leatherman`,label:`Leatherman`,view:`marine`,slice:1},{id:`columbus`,label:`Columbus Street`,view:`marine`,slice:2},{id:`recon`,label:`Vessel recon`,view:`recon`},{id:`equip`,label:`Equipment`,view:`equip`},{id:`inter`,label:`Intermodal`,view:`inter`},{id:`all`,label:`All layers (Sim)`,view:null,all:!0}],By=e=>String(e).padStart(2,`0`),Vy=new Intl.DateTimeFormat(`en-US`,{timeZone:`America/New_York`,hour:`numeric`,minute:`2-digit`}),Hy=(e,t,n)=>Math.round(t+e()*(n-t)),Uy=e=>Math.round(e).toLocaleString(`en-US`),Wy=(e,t,n,r=200)=>t>e[0]-r&&t<e[2]+r&&n>e[1]-r&&n<e[3]+r;function Gy(e){let t=Date.now(),{day:n}=by(t),r=wy(`charleston ${n}`),a=(e.terminals??[]).map(e=>{let t=e.p.filter((e,t)=>t%2==0),n=e.p.filter((e,t)=>t%2);return[Math.min(...t),Math.min(...n),Math.max(...t),Math.max(...n)]}),o=(e,t)=>{let n=a.findIndex(n=>Wy(n,e,t));return n<0?2:n},s=$d(e),c=[0,0,0],l=s.map(e=>{let t=o(e.x,e.y);return c[t]++,{...e,t,no:c[t],rate:Hy(r,26,34),ship:-1}}),u=$0.docked.map(e=>{let r=o(e.x,e.y),i=r<2,a=wy(`${n} ${e.name}`),s=i?Hy(a,650,1500):0,c=i?Hy(a,600,1550):0,l=i?Hy(a,8,15)*1e3:0,u=t-(1.2+a()*4.5)*gy;return{...e,t:r,box:i,teu:l,dis:s,load:c,get since(){return Oy(u,s+c,Ky(this))},cranes:[],rob:i?Hy(a,1800,4200):0}});for(let e of l){let t=-1,n=1e9;u.forEach((r,i)=>{let a=Math.hypot(r.x-e.x,r.y-e.y);r.box&&r.t===e.t&&r.cranes.length<6&&a<n&&a<420&&(n=a,t=i)}),t>=0&&(e.ship=t,u[t].cranes.push(e))}for(let e of u)e.box&&!e.cranes.length&&(e.box=!1);let d=[{name:`Juniper Coast`,x:3400,y:-4340,a:2.5,t:0,berth:5+r()*3},{name:`Ivory Marsh`,x:2870,y:-4010,a:2.42,t:0,berth:8+r()*3},{name:`Saltmarsh Star`,x:2420,y:-3620,a:2.55,t:0,berth:12+r()*4}].map(({berth:e,...n})=>{let r=t+e*gy,i=t-(2+n.t)*gy;return{...n,get etb(){return Ay(r,12)},get since(){return(Date.now()-i)/gy}}}),f=Zd(e),p=[];return[zd,Bd].forEach((t,n)=>{let a=e.terminals?.[n]?.p;if(!a||n===1)return;let o=Math.cos(t),s=Math.sin(t),c=f.filter(e=>e.z===n).sort((e,t)=>t.len-e.len)[0],l=(e,t)=>c?Math.abs((e-c.x)*-c.uy+(t-c.y)*c.ux):1e9,u=a.filter((e,t)=>t%2==0),d=a.filter((e,t)=>t%2),m=(Math.min(...u)+Math.max(...u))/2,h=(Math.min(...d)+Math.max(...d))/2,g=0;for(let e=-1400;e<=1400;e+=74,g++){let c=0;for(let u=-1400;u<=1400;u+=168){let d=m+u*o-e*s,f=h+u*s+e*o;if(![[0,0],[75,28],[-75,28],[75,-28],[-75,-28]].every(([e,t])=>i(d+e*o-t*s,f+e*s+t*o,[a]))||l(d,f)<120)continue;c++;let _=r(),v=_<.09?`reefer`:_<.2?`empty`:`std`;p.push({x:d,y:f,a:t,t:n,kind:v,fill:Math.min(.97,Math.max(.28,.66+(r()-.5)*.5+(v===`empty`?.12:0))),id:`${String.fromCharCode(65+g%26)}${c}`})}}}),{day:n,cranes:l,berthed:u,anchored:d,blocks:p,transitsBefore:Hy(r,6,11)}}var Ky=e=>e.cranes.reduce((e,t)=>e+t.rate,0),qy=e=>ky(e.dis,e.load,Ky(e),e.since),Jy=(e,t=0)=>{let n=[0];for(let t=1;t<e.length;t++)n.push(n[t-1]+Math.hypot(e[t][0]-e[t-1][0],e[t][1]-e[t-1][1]));return{p:e,L:n,fast:t}},Yy=e=>{let t=[];for(let n=0;n<e.length;n+=2)t.push([e[n],e[n+1]]);return t};function Xy(e,t){let{p:n,L:r}=e;t=Math.max(0,Math.min(r.at(-1),t));let i=1;for(;i<r.length-1&&r[i]<t;)i++;let a=(t-r[i-1])/(r[i]-r[i-1]||1);return[n[i-1][0]+(n[i][0]-n[i-1][0])*a,n[i-1][1]+(n[i][1]-n[i-1][1])*a,Math.atan2(n[i][1]-n[i-1][1],n[i][0]-n[i-1][0])]}function Zy(e,t){let n=e.map(Yy).map(e=>{let t=e.findIndex((t,n)=>n>2&&Math.hypot(t[0]-e[0][0],t[1]-e[0][1])<1);return t>0?e.slice(t):e}),r=(e,t)=>Math.hypot(e[0]-t[0],e[1]-t[1]),i=0,a=1e9,o=!1;n.forEach((e,n)=>{for(let[s,c]of[[e.at(-1),!1],[e[0],!0]])r(s,t)<a&&(a=r(s,t),i=n,o=c)});let s=o?n[i].reverse():n[i];for(n.splice(i,1);;){let e=-1,t=350,i=!1;if(n.forEach((n,a)=>{for(let[o,c]of[[n.at(-1),!1],[n[0],!0]])r(o,s[0])<t&&(t=r(o,s[0]),e=a,i=c)}),e<0)break;s=[...i?n[e].reverse():n[e],...s],n.splice(e,1)}return s}function Qy(e){let t=e.approach,n=t=>e.terminals?.[t]?.p;if(!t||!n(0)||!n(1))return null;let r=e=>{let t=Yy(e);return[t.reduce((e,t)=>e+t[0],0)/t.length,t.reduce((e,t)=>e+t[1],0)/t.length]},a=(e,t)=>{let r=e.findIndex(([e,r])=>i(e,r,[n(t)]));return r>0?e.slice(0,r+1):e},o=(e,t)=>e.filter(e=>Yy(e).some(([e,r])=>!i(e,r,[n(t)]))),s=a(Zy(o(t.longPoint,0),r(n(0))),0),c=a(Zy(o(t.portAccess,1),r(n(1))),1),l=t.i526.map(Yy).map(e=>{let t=0,n=0,r=1e9;return e.forEach((e,i)=>s.forEach((a,o)=>{let s=Math.hypot(e[0]-a[0],e[1]-a[1]);s<r&&(r=s,t=i,n=o)})),{c:e,bi:t,bj:n,bd:r}}).filter(e=>e.bi>2&&e.bd<400),u=[{path:Jy(s),t:0,road:`Long Point Rd`},{path:Jy(c),t:1,road:`Port Access Rd`}];for(let e of l){let t=Jy([...e.c.slice(0,e.bi+1),...s.slice(e.bj)]);t.fast=t.L[e.bi],u.push({path:t,t:0,road:`I-526`})}return{paths:u,gates:[s.at(-1),c.at(-1)]}}function $y(e,t){let n=Gy(t),r=Qy(t),a=new Set,o=[],s=document.createElement(`div`);s.id=`ops-tags`,document.body.append(s);let c=new K,l=(t,n,r)=>(c.set(t,r,-n).project(e.camera),{x:(c.x+1)*innerWidth/2,y:(1-c.y)*innerHeight/2,in:Math.abs(c.x)<1.02&&Math.abs(c.y)<1.02}),u=new WeakMap,d=(e,t)=>{u.get(e)!==t&&(u.set(e,t),e.innerHTML=t)},f=(e,t=``)=>{let n=document.createElement(`span`);return n.className=`otag ${e}`,n.innerHTML=t,n.hidden=!0,s.append(n),n},p=()=>{let e=innerWidth<=640,t=H.hidden?null:H.getBoundingClientRect();return{top:(Vt?.getBoundingClientRect().bottom??90)+(e?60:8),bottom:e?t?t.top-8:innerHeight-70:innerHeight-56,right:!e&&t?t.left-8:innerWidth-8}},m={top:64,bottom:innerHeight,right:innerWidth},h=new WeakMap;addEventListener(`resize`,()=>{h=new WeakMap});let g=new WeakMap,_=[[0,0],[0,16],[0,-16],[24,0],[-24,0],[0,30],[0,-30],[36,0],[-36,0],[24,16],[-24,16],[24,-16],[-24,-16],[0,44],[48,0],[-48,0],[0,60],[0,-60],[64,0],[-64,0],[48,30],[-48,30],[0,80]],v=(e,t)=>e[0]<t[2]&&e[2]>t[0]&&e[1]<t[3]&&e[3]>t[1],y=(e,t,n,r,i=!0,a=0)=>{if(!i)return e.hidden||=!0,null;let o=e.textContent,s=h.get(e);s?.[0]!==o&&(e.hidden=!1,h.set(e,s=[o,e.offsetWidth]));let c=l(t,n,r),u=c.y+a,d=s[1]/2,f=e.offsetHeight||18,p=Math.min(Math.max(c.x,8+d),m.right-d),_=Math.abs(p-c.x)<=d?p:c.x,y=[_-d,u-f,_+d,u],b=c.in&&y[1]>m.top&&u<m.bottom&&y[0]>=7.5&&y[2]<=m.right+.5&&!r0.some(e=>v(y,e));return e.hidden===b&&(e.hidden=!b),b?(e.classList.toggle(`far`,a>0||Math.abs(_-c.x)>d*.6),e.style.transform=`translate(${_.toFixed(1)}px, ${u.toFixed(1)}px) translate(-50%, -100%)`,g.set(e,[_,u]),[_,u]):null},b=`<i class="sim">sim</i>`,x=new Map,S=e=>{let t=e.name+(e.eta!=null),n=Date.now(),r=jy(x.get(t),n+(e.eta??e.etd??0)*6e4);return x.set(t,r),Sy((r-n)/gy,n)},C=(e,t)=>(t.dataset.ship=e,t),w=$0.moving.map(e=>C(e.name,f(`ais`))),T=new lf;Kp(T,7,3104079,.84);let E=new ia(T.build(),fd(new bo({vertexColors:!0})),n.anchored.length),D=new Hn,O=new vn,k=new K(0,1,0),A=new K,j=new K;n.anchored.forEach((e,t)=>E.setMatrixAt(t,D.compose(A.set(e.x,.6,-e.y),O.setFromAxisAngle(k,e.a-Math.PI/2),j.setScalar(sm/.84)))),E.visible=!1,e.scene.add(E);let M=n.anchored.map(e=>C(e.name,f(`ais anchor`))),N=f(`area-note`,`Anchorage queue ${b}`),P=e=>e<.6?new q(8369096):e<.8?new q(0xe2b24c):new q(0xc8553d),F=(()=>{let t=[],r=[],i=[];for(let e of n.blocks){let n=Math.cos(e.a),a=Math.sin(e.a),o=e.kind===`reefer`?new q(5996502):e.kind===`empty`?new q(0xb7b0a3):P(e.fill),s=t.length/3;for(let[i,s]of[[-75,-28],[75,-28],[75,28],[-75,28]])t.push(e.x+i*n-s*a,17,-(e.y+i*a+s*n)),r.push(o.r,o.g,o.b,.26);i.push(s,s+1,s+2,s,s+2,s+3)}let a=new vi;a.setAttribute(`position`,new oi(t,3)),a.setAttribute(`color`,new oi(r,4)),a.setIndex(i);let o=new Ki(a,new Pi({vertexColors:!0,transparent:!0,depthWrite:!1,side:2}));return o.renderOrder=4,o.visible=!1,e.scene.add(o),o})(),I=n.blocks.map(e=>f(`block`,e.kind===`reefer`?`R`:e.kind===`empty`?`E`:`${Math.round(e.fill*100)}%`)),ee=n.cranes.map(e=>f(`mph`,e.ship<0?`idle <i class="sim">sim</i>`:`${e.rate}<small>/h</small> <i class="sim">sim</i>`)),te=[0,1].map(e=>n.cranes.filter(t=>t.t===e)).filter(e=>e.length),ne=te.map(e=>{let t=e.filter(e=>e.ship>=0);return e[0].t===1?f(`mph quay`,`<b>${Py[1]}</b> work paused, ${e.length} cranes idle`):f(`mph quay`,`<b>${Py[e[0].t]} cranes</b> ${t.length} of ${e.length} working · ${t.reduce((e,t)=>e+t.rate,0)}<small> moves/h</small> <i class="sim">sim</i>`)}),re=te.map(e=>{let t=e[Math.floor(e.length/2)];return[t.x-t.uy*560,t.y+t.ux*560]}),ie=te.map(e=>{let t=e[Math.floor(e.length/2)];return[t.x+t.uy*240,t.y-t.ux*240]}),ae=n.berthed.map(e=>[-1,1].map(t=>[e.x-Math.sin(e.a)*77*e.k*t,e.y+Math.cos(e.a)*77*e.k*t])),L=[[0,122],[13,100],[20,72],[20,-104],[16,-118],[-16,-118],[-20,-104],[-20,72],[-13,100]],oe=(()=>{let t=new vi,r=[];n.berthed.forEach((e,t)=>{let n=t*(L.length+1);for(let e=1;e<=L.length;e++)r.push(n,n+e,n+e%L.length+1)}),t.setAttribute(`position`,new oi(new Float32Array(n.berthed.length*(L.length+1)*3),3)),t.setIndex(r);let i=new Ki(t,new Pi({color:1193283,transparent:!0,opacity:.3,depthWrite:!1,side:2}));return i.renderOrder=1,i.visible=!0,i.frustumCulled=!1,e.scene.add(i),i})(),se=0;function ce(e){if(Math.abs(e/(se||1)-1)<.05)return;se=e;let t=oe.geometry.attributes.position,r=e=>e>0?1:e<0?-1:0;n.berthed.forEach((n,i)=>{let a=[-Math.sin(n.a),Math.cos(n.a)],o=[Math.cos(n.a),Math.sin(n.a)],s=i*(L.length+1);t.setXYZ(s,n.x,2,-n.y),L.forEach(([i,c],l)=>{let u=c*n.k+r(c)*e,d=i*n.k+r(i)*e;t.setXYZ(s+1+l,n.x+a[0]*u+o[0]*d+4,.35,-(n.y+a[1]*u+o[1]*d-4))})}),t.needsUpdate=!0}let le=()=>{},ue=()=>{},de=n.berthed.map((e,t)=>{let n=document.createElement(`button`);return n.type=`button`,n.className=`otag shipbtn${e.box?``:` roro`}`,n.dataset.name=e.name,n.innerHTML=`${e.name} · ${e.box?`bay plan`:`ro-ro`} ${b}`,n.hidden=!0,n.addEventListener(`click`,r=>{e.box&&Jt(t),ue(e.name,n,!r.detail,e.box)}),s.append(n),n}),fe=new lf;up(fe,0xffffff,0xf4f0e6);let pe=innerWidth<700?26:44,me=new ia(fe.build(),fd(new bo({vertexColors:!0}),.3),pe+48);me.instanceMatrix.setUsage(Mt),me.frustumCulled=!1,me.visible=!1,e.scene.add(me);let he=new ia(e2(1),new Pi({transparent:!0,opacity:.9,depthWrite:!1,depthTest:!1,side:2}),pe);he.instanceMatrix.setUsage(Mt),he.frustumCulled=!1,he.renderOrder=5,he.visible=!1,e.scene.add(he);let ge=wy(`${n.day} trucks`),_e=r?Array.from({length:pe},()=>{let e=r.paths.flatMap((e,t)=>e.t===1?[]:[t]),t=e[Math.floor(ge()*e.length)];return{i:t,s:ge()*r.paths[t].path.L.at(-1),v:.8+ge()*.4,eta:0}}):[],ve=r?[{i:2,s:0,name:`I-526 at Long Point Rd`},{i:0,s:0,name:`Long Point Rd near the Wando Welch gate`}].filter(e=>r.paths[e.i]):[];if(r)for(let e of ve){let t=r.paths[e.i].path;e.s=e.i===2?t.fast:t.L.at(-1)-420}let ye=ve.map(()=>f(`hot`,`Slow traffic <i class="sim">sim</i>`)),be=(e,t,n,r,i=0)=>{let a=[],o=[],s=Math.max(2,Math.ceil(Math.abs(n-t)/8));for(let c=0;c<=s;c++){let[l,u,d]=Xy(e,t+(n-t)*c/s),f=Math.sin(d),p=-Math.cos(d);for(let e of[i-r/2,i+r/2])a.push(l+f*e,0,-(u+p*e));if(c){let e=c*2;o.push(e-2,e-1,e,e-1,e+1,e)}}let c=new vi;return c.setAttribute(`position`,new oi(a,3)),c.setIndex(o),c},xe=(t,n,r,i)=>{let a=new Ki(t,new Pi({color:n,transparent:!0,opacity:r,depthWrite:!1,depthTest:!1,side:2}));return a.position.y=i,a.renderOrder=4,a.visible=!1,e.scene.add(a),a},Se=ve.map(e=>xe(be(r.paths[e.i].path,e.s-260,e.s+260,16,4),0xc8553d,.55,1.5)),Ce=[0,1].map(()=>xe(new vi,0xe2a43c,.75,1.4)),we=[-1,-1],Te=[-3880,2380,-3080,2990],Ee=t.rail.filter(e=>Yy(e).every(([e,t])=>e>Te[0]&&t>Te[1]&&e<Te[2]&&t<Te[3])&&e.length>=16),De=[-3420,2930],Oe=xe((()=>{let e=new lf;return Ee.forEach(t=>e.color(0xe2a43c).ribbon(t,9,0)),e.build()})(),0xe2a43c,.6,1.6),R=f(`gate ramp`,`Rail ramp`),ke=(r?.gates??[]).map((e,t)=>f(`gate`,`${Py[t]} gate`)),Ae=0,je=[];function z(e){let t=Date.now(),n=Math.floor(t/1e3);return n!==Ae&&(Ae=n,je=[]),je[e]??=Ey(e,t)}let Me=()=>z(0).open?_e:[],Ne=e=>e===1?`work paused`:`gate closed`,B=(e,t)=>{let n=t<r.paths[e].path.fast,i=1;for(let n of ve)n.i===e&&Math.abs(n.s-t)<260&&(i=.22);return(n?24:11)*i},Pe=e=>{let t=r.paths[e.i].path,n=t.L.at(-1)-e.s,i=Math.max(0,t.fast-e.s);return(i/24+(n-i)/9)/60+z(r.paths[e.i].t).queue*1.1},Fe=e=>new q(e<=10?4165466:e<=20?0xd9a441:0xc8553d);function Ie(e){if(!r)return;let t=z(0).open;_e.forEach((n,i)=>{let a=r.paths[n.i].path,o=a.L.at(-1);n.s+=B(n.i,n.s)*n.v*e,n.s>o-30&&(n.s=0);let[s,c,l]=Xy(a,n.s);n.eta=Pe(n),me.setMatrixAt(i,D.compose(A.set(s+Math.sin(l)*4,t?.6:-50,-(c-Math.cos(l)*4)),O.setFromAxisAngle(k,l-Math.PI/2),j.setScalar(Le===`inter`?1.25:1.15))),me.setColorAt(i,Fe(n.eta)),he.setMatrixAt(i,D.compose(A.set(s,3,-c),O.identity(),j.set(30,1,30))),he.setColorAt(i,Fe(n.eta))}),[0,1].forEach(e=>{let t=r.paths.find(t=>t.t===e).path,n=t.L.at(-1),i=Math.min(24,z(e).queue);we[e]!==i&&(we[e]=i,Ce[e].geometry.dispose(),Ce[e].geometry=i?be(t,n,Math.max(0,n-40-i*30),10,4):new vi);for(let r=0;r<24;r++){let a=pe+e*24+r,[o,s,c]=Xy(t,n-30-r*30);me.setMatrixAt(a,D.compose(A.set(o+Math.sin(c)*4,r<i?.6:-50,-(s-Math.cos(c)*4)),O.setFromAxisAngle(k,c-Math.PI/2),j.setScalar(Le===`inter`?1.25:1.15))),me.setColorAt(a,new q(0xe6e2d8))}}),me.instanceMatrix.needsUpdate=!0,me.instanceColor&&(me.instanceColor.needsUpdate=!0),he.instanceMatrix.needsUpdate=!0,he.instanceColor&&(he.instanceColor.needsUpdate=!0)}let Le=null,Re=-1,ze=``,Be=e=>Re<0||Re===e,Ve=e=>e===`cooper`?3:e===`col`?2:0,He=(t.terminals??[]).map(e=>{let t=e.p.filter((e,t)=>t%2==0),n=e.p.filter((e,t)=>t%2);return[(Math.min(...t)+Math.max(...t))/2,(Math.min(...n)+Math.max(...n))/2]}),Ue=n.berthed.filter(e=>e.box),We=null,Ge=null,Ke=!1;function qe(){if(Ke)return We;if(Ke=!0,!Ue.length)return null;try{Ge=hy(n,[0,1].map(z)),We=dy(Ge,Math.floor(wy(`${n.day} recon`)()*1e6))}catch(e){console.warn(`Ghost hunter`,e)}return We}let Je=e=>{let t=Py.findIndex(t=>e.startsWith(t));return t<0?0:t},Ye=e=>Ge?Ge.vessels.findIndex(t=>t.id===e||t.name===e):-1,Xe=e=>e.where.kind===`gate`?Je(e.where.gate):Je(e.where.terminal);function Ze(e,t){let i=e.where;if(i.kind===`vessel`){let e=Ue[Ye(i.vessel)];if(e){let t=(i.bay/80-.5)*250,n=(i.row-6)*2.4;return[e.x+Math.cos(e.a)*t-Math.sin(e.a)*n,e.y+Math.sin(e.a)*t+Math.cos(e.a)*n]}}if(i.kind===`yard`){let e=Je(i.terminal),t=n.blocks.find(t=>t.id===i.block&&t.t===e)??n.blocks.find(e=>e.id===i.block);if(t){let e=(i.bay/40-.5)*130,n=(i.row-4)*7;return[t.x+Math.cos(t.a)*e-Math.sin(t.a)*n,t.y+Math.sin(t.a)*e+Math.cos(t.a)*n]}}let a=i.kind===`gate`?Je(i.gate):Je(i.terminal),o=r?.gates[a]??He[a]??[0,0],s=t%5*18-36;return[o[0]+s,o[1]+s*.4]}let Qe={high:0,medium:1,low:2},$e=[],et=[],tt=[],nt=e=>{let t=e.where;return t.kind===`vessel`?`v ${t.vessel}`:t.kind===`yard`?`y ${t.terminal} ${t.block}`:t.kind===`gate`?`g ${t.gate}`:`t ${Xe(e)}`};function rt(){let e=qe();if(!e||$e.length)return;let t=new Map;for(let n of e.ghosts){let e=nt(n);t.set(e,[...t.get(e)??[],n])}tt=[...t.values()].map(e=>{let t=[...e].sort((e,t)=>Qe[e.severity]-Qe[t.severity])[0];return{ids:e.map(e=>e.id),t:Xe(t),h:t.where.kind===`vessel`?18:22,worst:t}}),et=tt.map((e,t)=>{let n=e.worst.where;if(n.kind===`vessel`){let e=Ue[Ye(n.vessel)];if(e)return[e.x,e.y]}return Ze(e.worst,t)}),$e=tt.map(e=>{let t=document.createElement(`button`);t.type=`button`,t.className=`otag ghost ${e.worst.severity}`,t.innerHTML=`<i aria-hidden="true"></i>${e.ids.length>1?`<b>${e.ids.length}</b>`:``}`;let n=st(e.worst).split(` · `)[0];return t.setAttribute(`aria-label`,`${e.ids.length} ghost${e.ids.length>1?`s`:``} at ${n} (simulated EDI)`),t.title=`${e.ids.length>1?`${e.ids.length} ghosts · `:``}${e.worst.title}`,t.hidden=!0,t.addEventListener(`click`,()=>it(e.worst.id)),s.append(t),t})}function it(t){ze=t,Yt.add(`edisec`),H.classList.add(`ghost`),H.classList.add(`open`),Kt.ariaExpanded=`true`,Zt(),H.querySelector(`#edisec`)?.scrollIntoView({block:`start`}),rt();let n=tt.findIndex(e=>e.ids.includes(t));n>=0&&et[n]&&at(et[n][0],et[n][1],tt[n].h,13,e.home.zoom*(innerWidth<=640?3.6:3.2)),e.requestRender()}function at(t,n,r,i=0,a=0){document.body.classList.contains(`ready`)?setTimeout(()=>{if(a){let t=e.getView();t.zoom<a&&e.setView({...t,zoom:Math.min(e.home.zoom*5,a)})}let o=l(t,n,r),s=l(t+100,n,r),c=l(t,n+100,r),u=innerWidth<=640,d=(Vt?Vt.getBoundingClientRect().bottom:90)+(u?56:0),f=u?H.getBoundingClientRect().top:innerHeight,p=u?innerWidth/2:(innerWidth-(H.offsetWidth||372)-32)/2,m=u?(d+f)/2:(Math.min(d,110)+f)/2,h=p-o.x,g=m+i-o.y,_=(s.x-o.x)/100,v=(c.x-o.x)/100,y=(s.y-o.y)/100,b=(c.y-o.y)/100,x=_*b-v*y;if(Math.abs(x)>1e-9){let t=(b*h-v*g)/x,n=(_*g-y*h)/x,r=e.getView();Number.isFinite(t)&&Number.isFinite(n)&&e.setView({...r,x:r.x-t,y:r.y-n})}e.requestRender()},450):setTimeout(()=>at(t,n,r,i,a),300)}let ot=e=>e.replace(/[&<>"]/g,e=>({"&":`&amp;`,"<":`&lt;`,">":`&gt;`,'"':`&quot;`})[e]),st=e=>{let t=e.where;return t.kind===`vessel`?`${Ge?.vessels[Ye(t.vessel)]?.name??`Ship`} · bay ${By(t.bay)} row ${By(t.row)} tier ${By(t.tier)}`:t.kind===`yard`?`${Py[Je(t.terminal)]} yard · block ${t.block}, bay ${t.bay}`:t.gate},ct=e=>`<div id="ghostcard" class="gcard ${e.severity}"><p class="gk">${e.severity} · ${e.id} · ${e.cntr}</p><h4>${ot(e.title)}</h4>
    <dl><dt>Carrier says</dt><dd>${ot(e.carrierSays)}</dd><dt>Terminal says (EDI)</dt><dd>${ot(e.terminalSays)}</dd><dt>Why it matters</dt><dd>${ot(e.why)}</dd><dt>Next step</dt><dd>${ot(e.next)}</dd></dl>
    <p class="none">${ot(st(e))}${e.time?` · ${Vy.format(Date.parse(e.time))}`:``}</p></div>`,lt=()=>(qe()?.ghosts??[]).filter(e=>Be(Xe(e))),ut=e=>`${e.length} · ${e.filter(e=>e.severity===`high`).length} high · ${e.filter(e=>e.severity===`medium`).length} med · ${e.filter(e=>e.severity===`low`).length} low`,dt=`Years ago I worked in equipment, alongside marine operations and vessel reconciliation, at an ocean carrier. A carrier's plan and a terminal's EDI rarely match perfectly, and finding the gaps by hand took hours of spreadsheets, so I built my team a reconciliation tool. Ghost hunter is my own independent take on that problem, built from scratch on simulated data with no employer's code or data: it reads both sides, flags the ghosts and puts them on the map.`,ft=innerWidth>640,pt=()=>`<details class="why"${ft?` open`:``}><summary><b>Why this exists</b><span>${dt}</span></summary><p>${dt}</p><p class="sig">Justin</p></details>`;function mt(){let e=pt(),t=qe();if(!t)return U(`edisec`,`Carrier vs terminal EDI`,`<p class="none">No container ships at berth on this simulated day.</p>`,`Simulated EDI`);let n=lt(),r=t.ghosts.find(e=>e.id===ze),i=n.map(e=>`<button type="button" data-g="${e.id}" aria-pressed="${e.id===ze}"><i class="sev ${e.severity}"></i><b>${e.cntr}</b><span>${ot(e.title)}</span><small>${e.severity} · ${ot(st(e))}</small></button>`).join(``);return U(`edisec`,`Carrier vs terminal EDI`,`${r?ct(r):``}<p class="none">${Re>=0?`${n.length} of the ${t.summary.ghosts.total} ghosts today are at ${Py[Re]}`:ot(t.summary.headline)}. The terminal's COARRI and CODECO messages are written, read back and compared with the carrier's plan.</p>
      ${e}
      ${r?``:`<p class="none">Tap a pulsing marker or an exception to see both sides.</p>`}<h4>Exceptions <small>${n.length}</small></h4><div class="exc">${i||`<p class="none">None at this terminal.</p>`}</div>`,`Simulated EDI`)}let ht=[[`22G1`,`20 ft dry`],[`42G1`,`40 ft dry`],[`45G1`,`40 ft high cube`],[`45R1`,`40 ft reefer`]],gt=(()=>{let e=wy(`${n.day} equipment`),r=[0,1].map(t=>{let r=n.blocks.filter(e=>e.t===t),i=r.filter(e=>e.kind===`std`),a=r.filter(e=>e.kind===`reefer`),o=r.filter(e=>e.kind===`empty`),s=i.reduce((e,t)=>e+t.fill*600,0);return{full:[.34,.19,.47].map((e,t)=>Math.round(s*e/(t?2:1))).concat(a.length*96),empty:[.4,.15,.37,.08].map((e,t)=>Math.round(o.length*260*e/(t?2:1))),plugs:a.length*120,plugsUsed:a.length*96,damaged:ht.map(()=>r.length?Hy(e,4,28):0)}}),a=[1,2,3].map(t=>({name:`Depot ${t}`,empty:[0,1,2,3].map(t=>Hy(e,[140,60,220,30][t],[420,190,610,110][t])),damaged:ht.map(()=>Hy(e,6,48)),repaired:Hy(e,18,64)})),o=[0,1,2,3].map(t=>Hy(e,[2600,600,2500,300][t],[3600,1100,3400,520][t])),s={imp:3+e()*1.6,exp:3.4+e()*1.8,emp:7+e()*5},c=t.buildings.map(e=>e.p);return{term:r,depots:a,demand:o,dwell:s,rtg:n.blocks.filter(e=>e.kind!==`empty`).filter((e,t)=>t%2==0).map(t=>{let n=e(),r=(e()-.5)*110;return{x:t.x+Math.cos(t.a)*r,y:t.y+Math.sin(t.a)*r,t:t.t,st:n<.68?`working`:n<.92?`idle`:`repair`}}).filter(e=>!c.some(t=>i(e.x,e.y,t))),tractors:n.cranes.filter(e=>e.ship>=0).flatMap(t=>{let r=n.blocks.filter(e=>e.t===t.t).sort((e,n)=>Math.hypot(e.x-t.x,e.y-t.y)-Math.hypot(n.x-t.x,n.y-t.y)).slice(0,4);return r.length?Array.from({length:Hy(e,3,5)},(n,i)=>({c:{x:t.x-t.uy*40,y:t.y+t.ux*40},b:r[i%r.length],ph:e()*6.28,sp:.35+e()*.3,t:t.t,st:e()<.55?`loaded`:`empty`})):[]})}})(),_t={working:4165466,idle:0x9a8c78,repair:0xc8553d,loaded:3108751,empty:0x9bb8c7},vt=new Pi({transparent:!0,opacity:.95,depthWrite:!1,depthTest:!1,side:2}),yt=new Pi({color:0xffffff,transparent:!0,opacity:.95,depthWrite:!1,depthTest:!1,side:2}),bt=(t,n,r)=>{let i=new ia(e2(1),n,Math.max(1,t));return i.instanceMatrix.setUsage(Mt),i.frustumCulled=!1,i.visible=!1,i.renderOrder=r,e.scene.add(i),i},xt=bt(gt.rtg.length,yt,6),St=bt(gt.rtg.length,vt,7),Ct=bt(gt.tractors.length,yt,6),wt=bt(gt.tractors.length,vt,7),Tt=()=>Tg(innerWidth,innerHeight)/innerHeight/e.camera.zoom,Et=0;function Dt(){let e=Math.max(.7,3.6*Tt()/14);Math.abs(e-Et)<.02||(Et=e,gt.rtg.forEach((t,n)=>{xt.setMatrixAt(n,D.compose(A.set(t.x,24,-t.y),O.identity(),j.set(19*e,1,19*e))),St.setMatrixAt(n,D.compose(A.set(t.x,24,-t.y),O.identity(),j.set(14*e,1,14*e))),St.setColorAt(n,new q(_t[t.st]))}),xt.instanceMatrix.needsUpdate=!0,St.instanceMatrix.needsUpdate=!0,St.instanceColor&&(St.instanceColor.needsUpdate=!0))}Dt(),gt.tractors.forEach((e,t)=>wt.setColorAt(t,new q(_t[e.st])));function Ot(e){let t=Math.max(.7,2.6*Tt()/8.5);gt.tractors.forEach((n,r)=>{let i=(Math.sin(e/1e3*n.sp+n.ph)+1)/2;A.set(n.c.x+(n.b.x-n.c.x)*i,38,-(n.c.y+(n.b.y-n.c.y)*i)),Ct.setMatrixAt(r,D.compose(A,O.identity(),j.set(12*t,1,12*t))),wt.setMatrixAt(r,D.compose(A,O.identity(),j.set(8.5*t,1,8.5*t)))}),wt.instanceMatrix.needsUpdate=!0,Ct.instanceMatrix.needsUpdate=!0}let kt=document.createElement(`div`);kt.id=`maplegend`,kt.hidden=!0,kt.setAttribute(`role`,`note`),kt.setAttribute(`aria-label`,`Equipment map key`),kt.innerHTML=`<button type="button" aria-expanded="false"><b>Equipment key</b></button><span><i class="big" style="background:#3f8f5a"></i>RTG crane working</span><span><i class="big" style="background:#9a8c78"></i>RTG idle</span><span><i class="big" style="background:#c8553d"></i>RTG in repair</span><span><i style="background:#2f6f8f"></i>Yard tractor, loaded</span><span><i style="background:#9bb8c7"></i>Yard tractor, empty</span>`,document.body.append(kt),kt.querySelector(`button`).addEventListener(`click`,e=>{let t=kt.classList.toggle(`open`);e.currentTarget.ariaExpanded=String(t)});let At=e=>ht.map((t,n)=>[0,1].filter(Be).reduce((t,r)=>t+e(r)[n],0)),jt=e=>e.reduce((e,t)=>e+t,0);function Nt(){let e=At(e=>gt.term[e].full),t=At(e=>gt.term[e].empty),r=At(e=>gt.term[e].damaged),i=ht.map((e,t)=>gt.depots.reduce((e,n)=>e+n.empty[t],0)),a=ht.map((e,t)=>gt.depots.reduce((e,n)=>e+n.damaged[t],0)),o=ht.map((e,n)=>t[n]+i[n]-gt.demand[n]),s=[0,1].filter(Be);return{full:e,empty:t,dmg:r,depE:i,depD:a,bal:o,rtg:gt.rtg.filter(e=>Be(e.t)),trac:gt.tractors.filter(e=>Be(e.t)),sts:n.cranes.filter(e=>Be(e.t)),plugs:s.reduce((e,t)=>e+gt.term[t].plugs,0),used:s.reduce((e,t)=>e+gt.term[t].plugsUsed,0)}}function Pt(){let e=Nt(),t=e=>`<span class="${e<0?`neg`:`pos`}">${e<0?`−`:`+`}${Uy(Math.abs(e))}</span>`,n=`<table class="tb"><tr><th>Type</th><th>Full</th><th>Empty</th><th>Depots</th><th>72 h balance</th></tr>${ht.map(([n,r],i)=>`<tr><td title="${r}">${n} <small>${r}</small></td><td>${Uy(e.full[i])}</td><td>${Uy(e.empty[i])}</td><td>${Uy(e.depE[i])}</td><td>${t(e.bal[i])}</td></tr>`).join(``)}</table>`,r=(e,t)=>e.filter(e=>e.st===t).length;return U(`equipsec`,`Equipment and M&R`,`<h4>Container inventory by type</h4>${n}<p class="none">Balance: empties on terminal and at depots, less empties needed for export bookings in the next 72 h.</p>
      <h4>Off-terminal M&R depots <small>unnamed, not drawn</small></h4><table class="tb"><tr><th>Depot</th><th>Empties</th><th>Damaged</th><th>Repaired today</th></tr>${gt.depots.map(e=>`<tr><td>${e.name}</td><td>${Uy(jt(e.empty))}</td><td>${jt(e.damaged)}</td><td>${e.repaired}</td></tr>`).join(``)}</table>
      ${W(`Damaged awaiting repair`,`${jt(e.dmg)} on terminal · ${jt(e.depD)} at depots`)}${W(`Reefer plugs`,`${Uy(e.used)} of ${Uy(e.plugs)} in use`)}
      ${W(`Dwell`,`import ${gt.dwell.imp.toFixed(1)} d · export ${gt.dwell.exp.toFixed(1)} d · empty ${gt.dwell.emp.toFixed(1)} d`)}
      <h4>Machines</h4>${W(`Ship-to-shore cranes`,`${e.sts.filter(e=>e.ship>=0).length} working · ${e.sts.filter(e=>e.ship<0).length} idle`)}${W(`RTG cranes`,`${r(e.rtg,`working`)} working · ${r(e.rtg,`idle`)} idle · ${r(e.rtg,`repair`)} in repair`)}${W(`Yard tractors`,`${r(e.trac,`loaded`)} loaded · ${r(e.trac,`empty`)} empty`)}
      <p class="none">Map key: bottom left of the map.</p>`)}let Ft=(()=>{let e=wy(`${n.day} intermodal`);return{own:.3+e()*.12,miss:[.03+e()*.03,.03+e()*.03],ramp:Hy(e,120,260),rail:[{to:`Inland Port Greer`,trains:Hy(e,2,3),boxes:Hy(e,150,210),next:1+e()*5},{to:`Inland Port Dillon`,trains:1,boxes:Hy(e,90,140),next:2+e()*8}].map(({next:e,...t})=>{let n=Date.now()+e*gy;return{...t,get next(){return Ay(n,12)}}})}})(),It=(()=>{let e=wy(`${n.day} marine`);return{late:n.berthed.map(()=>-1.2+e()*4.6),tugs:n.berthed.map(()=>Hy(e,2,3)),calls:[[`Copper Sound`,0,30],[`Linnet Shoal`,0,41],[`Saltgrass Bay`,0,55]].map(([t,n,r])=>({name:t,t:n,berth:r+e()*6})).map(({berth:e,...t})=>{let n=Date.now()+e*gy;return{...t,get berth(){return Ay(n,72)}}})}})(),Lt=new Intl.DateTimeFormat(`en-US`,{timeZone:`America/New_York`,weekday:`short`,hour:`numeric`,minute:`2-digit`}),Rt=e=>Lt.format(Date.now()+e*36e5).replace(/\s(?=[AP]M)/,`\xA0`),zt=e=>Math.abs(e)<.5?`on schedule`:e>0?`${Cy(e)} late`:`${Cy(-e)} early`,Bt=(e,t,n=`S`)=>`<div class="kv k"><span>${e}${n===`P`?`<em class="src P">Public data</em>`:``}</span><b>${t.split(` · `).map(e=>`<span class="nw">${e}</span>`).join(` · `)}</b></div>`,V=e=>e<Math.round(_e.length*Ft.own),H=document.createElement(`aside`);H.id=`dock`,H.className=`sheet`,H.hidden=!0,H.setAttribute(`aria-label`,`Simulated data`),H.innerHTML=`<button id="dockbar" type="button" aria-expanded="false" aria-label="Show the numbers"><i aria-hidden="true"></i><span id="dockline"></span></button><div id="dockhead"></div><div id="dockbody"></div>`;let Vt=document.querySelector(`#caption`),Ht=()=>{let e=document.body.style;Vt&&e.setProperty(`--sideB`,`${Math.round(Vt.getBoundingClientRect().bottom)}px`),e.setProperty(`--dockH`,`${H.hidden?0:Math.round(H.offsetHeight)}px`),innerWidth<=640&&S0()},Ut=new ResizeObserver(Ht);addEventListener(`resize`,Ht),document.body.append(H),Vt&&Ut.observe(Vt),Ut.observe(H);let Wt=H.querySelector(`#dockbody`),Gt=H.querySelector(`#dockline`),Kt=H.querySelector(`#dockbar`);Kt.addEventListener(`click`,()=>{let e=!H.classList.contains(`open`);H.classList.toggle(`open`,e),e||H.classList.remove(`ghost`),Kt.ariaExpanded=String(e)});let qt=-1;function Jt(t){qt=t,Yt.add(`stowsec`),a.has(`stow`)||xn(`stow`,!0),H.classList.add(`open`),Kt.ariaExpanded=`true`,Zt(),H.querySelector(`#stowsec`)?.scrollIntoView({block:`start`});let r=n.berthed[t],i=r?.cranes[0],o=innerWidth<=640?90:150;r&&at(r.x-(i?.uy??0)*o,r.y+(i?.ux??0)*o,20,0,e.home.zoom*(innerWidth<=640?3.6:4))}let Yt=new Set,U=(e,t,n,r=``)=>`<details class="sec" id="${e}"${Yt.has(e)?` open`:``}><summary><h3>${t}</h3></summary>${n}</details>`,Xt=()=>`<span class="simtag">Simulated${a.has(`edi`)?` · EDI`:``}</span>`,W=(e,t)=>`<div class="kv k"><span>${e}</span><b>${t.split(` · `).map(e=>`<span class="nw">${e}</span>`).join(` · `)}</b></div>`;function Zt(){let e=document.activeElement,t=e&&Wt.contains(e)?[`plan`,`g`,`t`].find(t=>e.dataset[t]!=null):void 0,n=t&&e.dataset[t];Qt(),t&&Wt.querySelector(`[data-${t}="${n}"]`)?.focus({preventScroll:!0})}function Qt(){if(Le){tn();return}let e=n.berthed.map(qy),t=n.berthed.map((t,n)=>[t,e[n]]).filter(([e])=>e.box),i=$0.moving.filter(e=>e.eta!=null).sort((e,t)=>e.eta-t.eta),o=$0.moving.filter(e=>e.etd!=null),s=Ve,c=[],l=[];if(a.has(`ais`)&&(l.push(W(`Vessels`,`${n.berthed.length} at berth · ${i.length} inbound · ${n.anchored.length} at anchor`),W(`Channel transits today`,String(n.transitsBefore+o.length))),c.push(U(`aissec`,`AIS vessel tracking`,`<h4>Next arrivals</h4>${i.map(e=>W(e.name,`${Py[s(e.route)]} · ETA ${S(e)}`)).join(``)}${n.anchored.map(e=>W(e.name,`${Py[e.t]} · berth ${Sy(e.etb)}`)).join(``)}
        <h4>At berth</h4>${n.berthed.map((t,n)=>W(t.name,`${Py[t.t]}${t.box?` · ETD ${Sy(e[n].finish+1)}`:``}`)).join(``)}
        <h4>At anchor</h4>${n.anchored.map(e=>W(e.name,`since ${Sy(-e.since)}`)).join(``)}
        <h4>Outbound</h4>${o.length?o.map(e=>W(e.name,`past Fort Sumter in ${e.etd} min`)).join(``):`<p class="none">None in the channel now.</p>`}`))),a.has(`tos`)){let e=[0,1].map(e=>{let t=n.blocks.filter(t=>t.t===e);return t.reduce((e,t)=>e+t.fill,0)/(t.length||1)}),t=n.cranes.filter(e=>e.ship>=0),r=t.reduce((e,t)=>e+t.rate,0);l.push(W(`Crane moves per hour`,`${r} on ${t.length} cranes`),W(`Yard fill`,`Wando Welch ${Math.round(e[0]*100)}% · Leatherman paused`));let a=e=>`${((Math.max(-6,Math.min(24,e))- -6)/30*100).toFixed(1)}%`,o=new Set,u=n.berthed.filter(e=>e.box).map(e=>{let t=qy(e),n=i.find(t=>s(t.route)===e.t&&!o.has(t.name));n&&o.add(n.name);let r=Math.max(t.finish+1.5,n?n.eta/60+.75:99);return`<div class="bw"><span>${Py[e.t]} · ${e.name}</span><div class="lane"><i class="now" style="left:${a(0)}"></i><b style="left:${a(-e.since)};width:calc(${a(t.finish)} - ${a(-e.since)})" title="${e.name}">${e.name}</b>${n&&r<24?`<b class="next" style="left:${a(r)};width:calc(${a(r+14)} - ${a(r)})">${n.name}</b>`:``}</div></div>`}).join(``),d=n.blocks.filter(e=>e.kind===`reefer`),f=n.blocks.filter(e=>e.kind===`empty`);c.push(U(`tossec`,`Terminal operating system`,`<h4>Berth window <small>6 h ago to 24 h ahead</small></h4>${u}<div class="axis"><span>${Sy(-6)}</span><span>now</span><span>${Sy(24)}</span></div>
        <h4>Yard</h4>${W(`Wando Welch blocks`,`${n.blocks.filter(e=>e.t===0).length}, ${Math.round(e[0]*100)}% full`)}${W(`Leatherman`,`work paused`)}
        ${W(`Reefer stacks`,`${d.length} blocks · ${Uy(d.length*96)} plugs in use`)}${W(`Empty stacks`,`${f.length} blocks · ${Uy(f.length*260)} TEU`)}
        <div class="legend"><span><i style="background:#7fb3c8"></i>under 60%</span><span><i style="background:#e2b24c"></i>60–80%</span><span><i style="background:#c8553d"></i>over 80%</span><span><i style="background:#5b7fd6"></i>reefer</span><span><i style="background:#b7b0a3"></i>empties</span></div>
        <h4>Ship-to-shore cranes</h4>${W(`Working`,`${t.length} of ${n.cranes.length} · ${r} moves/h`)}`))}if(a.has(`stow`)){let r=t.reduce((e,[,t])=>e+t.left,0);l.push(W(`Moves left at berth`,`${Uy(r)} (${Uy(t.reduce((e,[,t])=>e+t.disLeft,0))} off, ${Uy(t.reduce((e,[,t])=>e+t.loadLeft,0))} on)`));let i=qt>=0&&n.berthed[qt]?.box?qt:n.berthed.findIndex(e=>e.box);c.push(U(`stowsec`,`Stowage plans`,`<div class="ships">${n.berthed.map((e,t)=>`<button type="button" data-plan="${t}" ${e.box?``:`disabled`} aria-pressed="${t===i}">${e.name}</button>`).join(``)}</div>${i>=0?$t(n.berthed[i],e[i]):``}`))}if(a.has(`gate`)){let e=[0,1].map(z);l.push(W(`Gate moves today`,`${Uy(e[0].inDay+e[1].inDay)} in · ${Uy(e[0].outDay+e[1].outDay)} out`),W(`Average turn time`,e[0].open?`${e[0].turn} min`:`gates closed`)),c.push(U(`gatesec`,`Gate moves`,[0,1].map(t=>e[t].open?`<h4>${Py[t]} gate</h4>${W(`In / out this hour`,`${e[t].inH} / ${e[t].outH}`)}${W(`Queued at the gate`,`${e[t].queue} trucks`)}${W(`Average turn time`,`${e[t].turn} min`)}${W(`Today so far`,`${Uy(e[t].inDay)} in · ${Uy(e[t].outDay)} out`)}`:`<h4>${Py[t]} gate</h4>${W(`Now`,Ne(t))}${e[t].inDay?W(`Today so far`,`${Uy(e[t].inDay)} in · ${Uy(e[t].outDay)} out`):``}`).join(``)))}if(a.has(`truck`)&&r){let e=Me(),t=[0,0,0];for(let n of e)t[n.eta<=10?0:n.eta<=20?1:2]++;let n=e.reduce((e,t)=>e+t.eta,0)/(e.length||1),r=Math.round(z(0).turn*.8+6),i=e.length>0;l.push(W(`Trucks on approach`,i?`${e.length} · average ${Math.round(n)} min to the gate`:`none, gates closed`)),c.push(U(`trucksec`,`Truck telematics`,`${W(`On the approach roads`,`${e.length} trucks`)}<div class="legend"><span><i style="background:#3f8f5a"></i>≤10 min · ${t[0]}</span><span><i style="background:#d9a441"></i>10–20 min · ${t[1]}</span><span><i style="background:#c8553d"></i>over 20 · ${t[2]}</span></div>
        ${i?`${W(`Average ETA to the gate`,`${Math.round(n)} min`)}<h4>Congestion</h4>${ve.map(e=>W(e.name,`${Math.round(B(e.i,e.s)*2.237)} mph`)).join(``)}`:``}
        <h4>Dwell inside the terminal</h4>${W(`Wando Welch`,i?`${r} min`:`gate closed`)}${W(`Leatherman`,`work paused`)}<p class="none">Roads: I-526, Long Point Rd (OpenStreetMap).</p>`))}if(a.has(`edi`)&&(qe()&&l.push(W(`Ghosts`,ut(lt()))),c.push(mt())),a.has(`equip`)){let e=Nt();l.push(W(`Containers on terminal`,Uy(jt(e.full)+jt(e.empty))),W(`Damaged awaiting repair`,String(jt(e.dmg)+jt(e.depD)))),c.push(Pt())}Wt.innerHTML=(l.length?`<section id="today"><h3>Today ${Xt()}</h3>${l.join(``)}<p class="none">Simulated day ${n.day}. Map: OpenStreetMap. Weather and tides: NWS, NOAA.</p></section>`:``)+c.join(``),Gt.textContent=l.length?`${a.size} simulated source${a.size>1?`s`:``}`:``,nn()}function $t(e,t){let r=wy(`${n.day} ${e.name} plan`),i=t.disLeft+t.loadLeft+e.rob+t.done,a=e=>Math.round(e/i*240),o=[...Array(a(t.disLeft)).fill(`dis`),...Array(a(t.loadLeft)).fill(`load`),...Array(a(t.done)).fill(`done`)];for(;o.length<240;)o.push(`rob`);o.length=240;for(let e=239;e>0;e--){let t=Math.floor(r()*(e+1));[o[e],o[t]]=[o[t],o[e]]}let s=12.4,c=8.6,l={dis:`#e08a3c`,load:`#4f9a6a`,rob:`#93a5b1`,done:`#ece6da`},u=e=>34+e*s+(e>=15?s:0),d=``;for(let e=0;e<12;e++)for(let t=0;t<20;t++){let n=e<6,i=n?5-e:e-6,a=o[e*20+t],s=Math.min(t,19-t);if(!n&&i>=(s<1?3:s<3?5:6)||n&&i>=5&&r()<.5||n&&i>=4&&s<1)continue;let f=n?62-(i+1)*c:68+i*c;d+=`<rect x="${u(t).toFixed(1)}" y="${f.toFixed(1)}" width="${11 .toFixed(1)}" height="${7.3999999999999995.toFixed(1)}" fill="${l[a]}"/>`}let f=`<rect x="${220 .toFixed(1)}" y="12" width="${11.4.toFixed(1)}" height="52" fill="#f4efe4" stroke="#3a4750" stroke-width=".8"/><rect x="${217 .toFixed(1)}" y="8" width="${17.4.toFixed(1)}" height="5" fill="#f4efe4" stroke="#3a4750" stroke-width=".8"/>`,p=[0,5,10,15,19].map(e=>`<text x="${(u(e)+s/2).toFixed(1)}" y="134" text-anchor="middle">${String(e*4+2).padStart(2,`0`)}</text>`).join(``),m=`<svg class="bayplan" viewBox="0 0 340 138" role="img" aria-label="Bay plan of ${e.name}, side view, stern left, bow right"><path d="M6,64 L318,64 Q338,64 336,74 L310,122 L20,122 Q8,116 6,98 Z" fill="#3a4750"/><line x1="8" x2="322" y1="65" y2="65" stroke="#c9b89a" stroke-width="2"/>${d}${f}${p}<text x="334" y="58" text-anchor="end" class="bow">bow</text></svg>`,h=e.cranes.map((t,n)=>W(`Crane ${t.no} · bays ${String(Math.floor(n*20/e.cranes.length)*4+2).padStart(2,`0`)}–${String((Math.floor((n+1)*20/e.cranes.length)-1)*4+2).padStart(2,`0`)}`,`${t.rate} moves/h`)).join(``);return`<div class="plan"><p class="none">${e.name} · ${Py[e.t]} · ${Uy(e.teu)} TEU class · side view, stern to bow, deck stacks over the hatch covers</p>${m}
      <div class="legend"><span><i class="dis"></i>discharge</span><span><i class="load"></i>load</span><span><i class="rob"></i>remain on board</span><span><i class="done"></i>worked</span></div>
      ${W(`Discharge`,`${Uy(e.dis-t.disLeft)} of ${Uy(e.dis)} done`)}${W(`Load`,`${Uy(e.load-t.loadLeft)} of ${Uy(e.load)} done`)}${W(`Moves left`,Uy(t.left))}${W(`Cranes`,`${e.cranes.length} · ${t.rate} moves/h together`)}${t.finish>0?W(`Estimated finish`,`${Sy(t.finish)} (${Cy(t.finish)})`):W(`Finished`,Sy(t.finish))}${h}</div>`}function en(e){let t=qt>=0&&n.berthed[qt]?.box?qt:n.berthed.findIndex(e=>e.box);return U(`stowsec`,`Stowage plans`,`<div class="ships">${n.berthed.map((e,n)=>`<button type="button" data-plan="${n}" ${e.box?``:`disabled`} aria-pressed="${n===t}">${e.name}</button>`).join(``)}</div>${t>=0?$t(n.berthed[t],e[t]):``}`)}function tn(){let e=Ly.find(e=>e.k===Le),t=n.berthed.map(qy),i=[],o=n.berthed.map((e,n)=>({b:e,p:t[n],i:n})).filter(e=>Be(e.b.t)),s=o.filter(e=>e.b.box),c=$0.moving.filter(e=>e.eta!=null&&Be(Ve(e.route))).sort((e,t)=>e.eta-t.eta),l=n.anchored.filter(e=>Be(e.t)),u=`${Be(0)?`15 Wando Welch`:``}${Be(0)&&Be(1)?` · `:``}${Be(1)?`5 Leatherman`:``}`||`none (ro-ro)`,d=`<p class="none">None.</p>`,f=``;if(Le===`marine`){let e=s.reduce((e,t)=>e+t.p.rate,0),t=s.filter(e=>It.late[e.i]>.5).length,r=It.calls.filter(e=>Be(e.t)),a=[...l.map(e=>({n:e.name,t:e.t,berth:e.etb})),...c.filter(e=>Ve(e.route)<2).map(e=>({n:e.name,t:Ve(e.route),berth:e.eta/60+.75})),...r.map(e=>({n:e.name,t:e.t,berth:e.berth}))].sort((e,t)=>e.berth-t.berth),p=a.find(e=>e.berth-24>0),m=[...c.map(e=>({when:e.eta/60,what:`Inbound`,t:Ve(e.route),tugs:2})),...s.map(e=>({when:e.p.finish+1,what:`Sailing`,t:e.b.t,tugs:It.tugs[e.i]})),...l.map(e=>({when:e.etb-1.2,what:`Anchorage to berth`,t:e.t,tugs:2}))].filter(e=>e.when>0).sort((e,t)=>e.when-t.when);i.push(Bt(`Line-up`,`${o.length} at berth · ${c.length} inbound · ${l.length} waiting`),Bt(`Crane moves per hour`,`${e} on ${s.reduce((e,t)=>e+t.b.cranes.length,0)} cranes`),Bt(`Berth productivity`,`${s.length?Math.round(e/s.length):0} moves/h per ship`),Bt(`Behind schedule`,`${t} of ${s.length} ships`),Bt(`Pilot jobs today`,`${n.transitsBefore} done · ${m.length} to come`),Bt(`Tug jobs today`,`${n.transitsBefore*2} done · ${m.reduce((e,t)=>e+t.tugs,0)} to come`),Bt(`Next export cutoff`,p?`${p.n} · ${Rt(p.berth-24)}`:`none open`),Bt(`Ship-to-shore cranes installed`,u,`P`));let h=e=>`${((Math.max(-8,Math.min(24,e))- -8)/32*100).toFixed(1)}%`,g=s.map(({b:e,p:t,i:n})=>{let r=It.late[n];return`<div class="bw"><span>${e.name} · ${Py[e.t]} · ${zt(r)}</span><div class="lane two"><i class="now" style="left:${h(0)}"></i><b class="sched" style="left:${h(-e.since-r)};width:calc(${h(t.finish-r)} - ${h(-e.since-r)})"></b><b style="left:${h(-e.since)};width:calc(${h(t.finish)} - ${h(-e.since)})">${e.name}</b></div></div>`}).join(``);f=U(`marinesec`,`Marine operations`,`<h4>Vessel line-up</h4>${o.map(({b:e,p:t})=>W(e.name,`${Py[e.t]}${e.box?` · ${t.rate} moves/h · ETD ${Sy(t.finish+1)}`:` · ro-ro`}`)).join(``)||d}
        <h4>Inbound</h4>${c.map(e=>W(e.name,`${Py[Ve(e.route)]} · ETA ${S(e)}`)).join(``)||d}<h4>Waiting at anchor</h4>${l.map(e=>W(e.name,`${Py[e.t]} · berth ${Sy(e.etb)}`)).join(``)||d}
        <h4>Berth window vs schedule <small>8 h ago to 24 h ahead</small></h4>${g||d}<div class="axis"><span>${Sy(-8)}</span><span>now</span><span>${Sy(24)}</span></div><div class="legend"><span><i style="background:#c9b89a"></i>scheduled</span><span><i style="background:#2f6f8f"></i>actual and planned</span></div>
        <h4>Pilot and tug jobs <small>unnamed</small></h4>${m.slice(0,6).map((e,t)=>W(`${t+1}. ${e.what}`,`${Py[e.t]} · ${Sy(e.when)} · pilot, ${e.tugs} tugs`)).join(``)||d}
        <h4>Berth productivity</h4>${s.map(({b:e,p:t})=>W(e.name,`${t.rate} moves/h now · ${Math.round(t.done/Math.max(.5,e.since))} gross`)).join(``)||d}
        <h4>Cutoffs</h4>${a.slice(0,6).map(e=>W(e.n,e.berth-24>0?`export ${Rt(e.berth-24)} · reefer ${Rt(e.berth-30>0?e.berth-30:e.berth-24)}`:`closed`)).join(``)||d}`)}else if(Le===`recon`){let e=qe(),t=lt(),n=[0,1].filter(Be),r=s.reduce((e,t)=>e+t.b.rob+t.p.disLeft+(t.b.load-t.p.loadLeft),0),a=n.reduce((e,t)=>e+jt(gt.term[t].full),0),o=a+n.reduce((e,t)=>e+jt(gt.term[t].empty),0),c=n.reduce((e,t)=>e+z(t).queue,0),l=Math.round(a*.45*.012),u=Be(0)?Ft.ramp:0;i.push(Bt(`Ghosts`,ut(t)),Bt(`Need action today`,String(t.filter(e=>e.severity===`high`).length)),Bt(`Match rate`,e?`${(e.summary.matchRate*100).toFixed(1)}% · ${Uy(e.summary.plannedMoves)} moves`:`no ships`),Bt(`On ships at berth`,Uy(r)),Bt(`In the yard`,Uy(o)),Bt(`At the gates`,`${c} queued`),Bt(`Customs hold`,Uy(l)),Bt(`On the rail ramp`,Uy(u))),f=mt()+U(`wheresec`,`Containers by where they are`,`${W(`On ships at berth`,Uy(r))}${W(`In the yard`,Uy(o))}${W(`At the gates`,Uy(c))}${W(`Customs hold`,Uy(l))}${W(`On the rail ramp`,Uy(u))}<p class="none">Same simulated day as the ships, yard and gates on the map.</p>`)}else if(Le===`equip`){let e=Nt(),t=e.bal.map((e,t)=>[e,t]).sort((e,t)=>e[0]-t[0])[0];i.push(Bt(`Containers on terminal`,Uy(jt(e.full)+jt(e.empty))),Bt(`Damaged awaiting repair`,`${jt(e.dmg)+jt(e.depD)}`),Bt(`Empty balance, 72 h`,t[0]<0?`${ht[t[1]][0]} short ${Uy(-t[0])}`:`no type short`),Bt(`Reefer plugs in use`,`${Uy(e.used)} of ${Uy(e.plugs)}`),Bt(`Import dwell`,`${gt.dwell.imp.toFixed(1)} days`),Bt(`RTG cranes working`,`${e.rtg.filter(e=>e.st===`working`).length} of ${e.rtg.length}`),Bt(`Yard tractors on the move`,String(e.trac.length)),Bt(`Ship-to-shore cranes installed`,u,`P`)),f=Pt()}else if(Le===`inter`){let e=[0,1].filter(Be),t=[0,1].map(z),n=e.reduce((e,n)=>e+t[n].queue,0),a=Me().filter(e=>Be(r.paths[e.i].t)),o=Me().filter((e,t)=>Be(r.paths[e.i].t)&&V(t)).length,s=Math.round(e.reduce((e,n)=>e+t[n].turn*t[n].inH,0)/(e.reduce((e,n)=>e+t[n].inH,0)||1)),c=e.reduce((e,n)=>e+Math.round(t[n].inDay*Ft.miss[n]),0),l=Re===2||Re===1?[]:Ft.rail;i.push(Bt(`Trucks queued at gates`,String(n)),Bt(`On the access roads`,String(a.length)),Bt(`Own fleet · vendor drayage`,`${o} · ${a.length-o}`),Bt(`Average turn time`,s?`${s} min`:`gates closed`),Bt(`Missed appointments today`,String(c)),Bt(`Rail boxes to Greer · Dillon today`,l.length?`${Uy(Ft.rail[0].trains*Ft.rail[0].boxes)} · ${Uy(Ft.rail[1].trains*Ft.rail[1].boxes)}`:`none`),Bt(`Access roads`,Re===1?`Port Access Rd`:`I-526 · Long Point Rd`,`P`),Bt(`Inland ports by rail`,`Greer · Dillon`,`P`)),f=U(`intersec`,`Intermodal`,`${e.map(e=>t[e].open?`<h4>${Py[e]} gate</h4>${W(`Queued now`,`${t[e].queue} trucks`)}${W(`In / out this hour`,`${t[e].inH} / ${t[e].outH}`)}${W(`Turn time`,`${t[e].turn} min`)}${W(`Appointments today`,`${Uy(Math.round(t[e].inDay*1.06))} booked · ${Math.round(t[e].inDay*Ft.miss[e])} missed`)}`:`<h4>${Py[e]} gate</h4>${W(`Now`,Ne(e))}`).join(``)||d}
        <h4>Trucks on the approach roads</h4>${W(`Own fleet`,`${o} trucks`)}${W(`Vendor drayage (unnamed)`,`${a.length-o} trucks`)}${a.length?W(`Average ETA to the gate`,`${Math.round(a.reduce((e,t)=>e+t.eta,0)/a.length)} min`):``}
        ${ve.filter(e=>a.length&&Be(r.paths[e.i].t)).map(e=>W(e.name,`${Math.round(B(e.i,e.s)*2.237)} mph`)).join(``)}
        <h4>Rail to the inland ports</h4>${l.map(e=>W(e.to,`${e.trains} train${e.trains>1?`s`:``} · ${e.boxes} boxes each · next ${Sy(e.next)}`)).join(``)||d}${l.length?W(`Waiting on the rail ramp`,`${Uy(Ft.ramp)} boxes`):``}
        <p class="none">Inland Port Greer and Inland Port Dillon are SC Ports' rail-served inland terminals (public). Train counts, times and boxes are simulated.</p>`)}let p=`<div class="slicer" role="group" aria-label="Terminal">${[`All`,...Py.slice(0,3)].map((e,t)=>`<button type="button" data-t="${t-1}" aria-pressed="${Re===t-1}">${e}</button>`).join(``)}</div>`,m=qt>=0&&a.has(`stow`)?en(t):``;Wt.innerHTML=`${m}<section id="today" class="v"><h3>${e.name} ${Xt()}</h3>${p}${Re===1?Fy:``}${i.join(``)}<p class="none">Simulated day ${n.day}. Public data: map from OpenStreetMap, crane counts from SC Ports' public pages, weather and tides from NWS and NOAA.</p></section>${f}`,Gt.textContent=`${e.name}${Re>=0?` · ${Py[Re]}`:``}`,nn()}function nn(){Wt.querySelectorAll(`[data-plan]`).forEach(e=>e.addEventListener(`click`,()=>{qt=+e.dataset.plan,Zt()})),Wt.querySelectorAll(`details.sec`).forEach(e=>e.addEventListener(`toggle`,()=>{e.open?Yt.add(e.id):Yt.delete(e.id)})),Wt.querySelector(`details.why`)?.addEventListener(`toggle`,e=>{ft=e.target.open}),Wt.querySelectorAll(`[data-g]`).forEach(e=>e.addEventListener(`click`,()=>it(e.dataset.g))),Wt.querySelectorAll(`[data-t]`).forEach(e=>e.addEventListener(`click`,()=>yn(+e.dataset.t)))}function rn(e,t){let i=t<0?0:t,[a,o,s,c]=Ld[i],l=[[a,o],[s,o],[s,c],[a,c]],u=innerWidth<=640,d=n.blocks.filter(e=>e.t===i),f=d.length?d.flatMap(e=>[[e.x-80,e.y-80],[e.x+80,e.y+80]]):l,p=n.berthed.filter(e=>e.t===i).flatMap(e=>[[e.x-Math.sin(e.a)*190,e.y+Math.cos(e.a)*190],[e.x+Math.sin(e.a)*190,e.y-Math.cos(e.a)*190]]),m=n.cranes.filter(e=>e.t===i),h=m.map(e=>[e.x,e.y]);if(e===`inter`&&r&&i<2){let e=r.paths.find(e=>e.t===i).path,t=e.L.at(-1),n=r.gates[i],a=Math.min(t,i===0?300:u?350:700);return[...Array.from({length:11},(n,r)=>Xy(e,t-r*a/10).slice(0,2)),[n[0]+150,n[1]+150],[n[0]-150,n[1]-150],...i===1&&!u?[De]:[],...u?[]:[He[i]]]}if(e===`equip`){let e=d.filter(e=>m.some(t=>Math.hypot(t.x-e.x,t.y-e.y)<(u?700:380))).flatMap(e=>[[e.x-60,e.y-60],[e.x+60,e.y+60]]);return[...p,...h,...e.length?e:f,...m.length?[ie[te.findIndex(e=>e[0].t===i)]??h[0]]:[]]}if(e===`recon`)return rt(),[...p,...h,...tt.flatMap((e,t)=>e.t===i&&et[t]?[et[t]]:[])];let g=d.filter(e=>m.some(t=>Math.hypot(t.x-e.x,t.y-e.y)<(u?380:480))).map(e=>[e.x,e.y]);return!e&&!u?[...f,...p,...h]:[...p,...h,...g]}let an=44*Math.PI/180,on=50*Math.PI/180,sn={wide:340,phone:120},cn=()=>!H.hidden&&H.classList.contains(`open`),ln=()=>cn()?Math.round(H.getBoundingClientRect().width):0;function un(r,i,a=!1,o=0){let s=e.home,c=innerWidth<=640,l=Vt?.getBoundingClientRect().bottom??90,u=an,d=te.find(e=>e[0].t===(i<0?0:i)),f=d?.[Math.floor(d.length/2)],p=!c&&r!==`inter`&&f?Math.atan2(f.uy,f.ux):s.az,m=c&&!H.hidden?innerHeight-H.getBoundingClientRect().top:0,h=c?{left:r===`recon`?34:10,right:r===`recon`?20:10,top:l+8,bottom:Math.max(o?190:70,m)+8}:{left:24,top:Math.min(l,110)+8,right:a?24:ln()+32,bottom:a?24:84},g=o||(c?70:95),_=rn(r,i).flatMap(([e,t])=>[[e-g,t-g],[e+g,t+g]]),v=Eg(_,innerWidth,innerHeight,h,p,u),y=Math.sin(p),b=Math.cos(p),x=Math.cos(u),S=Tg(innerWidth,innerHeight)/innerHeight/v.zoom,C=(e,t)=>(-e*y+t*b)*x,w=_.map(([e,t])=>C(e,t)),T=Math.min(...w),E=Math.max(...w),D=(innerHeight-h.top-h.bottom)*S-(E-T),O=v.x,k=v.y;if(D>1&&r!==`inter`){let e=i<0?0:i,t=n.cranes.filter(t=>t.t===e),r=n.berthed.filter(t=>t.t===e),a=t.reduce((e,t)=>e+C(t.x,t.y),0)/(t.length||1),o=r.length?r.reduce((e,t)=>e+C(t.x,t.y),0)/r.length:C(...ie[te.findIndex(t=>t[0].t===e)]??[0,0]),s=(t.length?o<a?1:-1:0)*D/2/x;O+=-y*s,k+=b*s}if(o&&c){let e=46*S,t=68*S/x;O-=b*e,k-=y*e,O+=y*t,k-=b*t}let A=Fg({x:O,y:k,zoom:Math.min(s.zoom*6,Math.max(s.zoom*(o&&!c?.88:c&&r===`recon`?.85:1),v.zoom))},innerWidth,innerHeight,p,u,t.meta.box,120);return{...s,pol:u,az:p,...A}}let dn=null,fn=null;function pn(t){fn={make:t,at:null};let n=t();dn=t===Rn?null:n,e.setView(n),e.requestRender()}let mn=()=>{if(!fn?.at)return!!fn;let t=e.getView(),n=fn.at;return Math.hypot(t.x-n.x,t.y-n.y)<2&&Math.abs(t.zoom/n.zoom-1)+Math.abs(t.az-n.az)+Math.abs(t.pol-n.pol)<.01};e.onRender(()=>{fn&&!fn.at&&(fn.at=e.getView())}),e.controls.addEventListener(`start`,()=>{fn&&!fn.at&&(fn.at=e.getView())}),e.onShape(()=>{Ht(),fn&&mn()&&pn(fn.make)}),addEventListener(`resize`,()=>{fn&&mn()&&(fn.at=null,e.requestRender())});let hn=()=>un(Le,Re),gn=()=>un(null,-1);function _n(){Le&&pn(hn)}function G(e){Le=e,e&&(a.clear(),Ly.find(t=>t.k===e).layers.forEach(e=>a.add(e))),Iy(Ry,{view:Le,slice:Re}),bn(),_n()}function yn(e){Re=e,Iy(Ry,{view:Le,slice:Re}),Zt(),_n(),o.forEach(e=>e())}function bn(){let t=a.size>0;H.hidden=!t,document.body.classList.toggle(`ops`,t),E.visible=a.has(`ais`),F.visible=!1,oe.visible=!0,ce(7),St.visible=wt.visible=xt.visible=Ct.visible=a.has(`equip`),kt.hidden=!a.has(`equip`),document.body.classList.toggle(`equipview`,Le===`equip`),me.visible=a.has(`truck`)||a.has(`gate`),he.visible=!1,Se.forEach(e=>e.visible=a.has(`truck`)&&z(0).open),Ce.forEach(e=>e.visible=a.has(`gate`)),Oe.visible=Le===`inter`;{let n=e.home,r=e.getView(),i=e=>Math.hypot(r.x-e.x,r.y-e.y)<30&&Math.abs(r.zoom/e.zoom-1)<.02;t&&!Le&&i(n)?pn(gn):!t&&dn&&i(dn)&&pn(Rn)}Iy(Ny,[...a]),Zt(),e.requestRender(),o.forEach(e=>e())}function xn(e,t){t??!a.has(e)?a.add(e):a.delete(e),bn()}function Sn(){let e=document.createElement(`div`);e.id=`picker`,e.setAttribute(`role`,`dialog`),e.setAttribute(`aria-modal`,`true`),e.setAttribute(`aria-labelledby`,`pickh`),e.innerHTML=`<div class="sheet card"><h2 id="pickh">Choose data layers</h2><p>Pick any, and the map lights up those layers. Every layer is <b>simulated</b>: invented ships and numbers from one made-up day. Only the map (OpenStreetMap), the crane counts (15 Wando Welch, 5 Leatherman, from SC Ports' public pages) and the weather and tides (NWS, NOAA) are real.</p>
      <div class="opts">${My.map(e=>`<label><input type="checkbox" value="${e.k}" ${a.has(e.k)?`checked`:``}><span class="sw" aria-hidden="true"></span>${e.name}</label>`).join(``)}</div>
      <div class="acts"><button type="button" data-a="all">Show all</button><button type="button" data-a="none">Just the map</button><button type="button" data-a="ok" class="go">Show my layers</button></div>
      <p class="by">Created by Justin Terranova</p><p class="by">Simulated data only. Not affiliated with or endorsed by SC Ports, any terminal operator or any carrier.</p></div>`,document.body.append(e),document.body.classList.add(`picking`);let t=[...e.querySelectorAll(`input`)],n=t=>{Le=null,Re=-1,Iy(Ry,{view:Le,slice:Re}),a.clear(),t.forEach(e=>a.add(e)),e.remove(),document.body.classList.remove(`picking`),bn()};e.addEventListener(`click`,e=>{let r=e.target.closest(`[data-a]`)?.dataset.a;r===`all`?n(My.map(e=>e.k)):r===`none`?n([]):r===`ok`&&n(t.filter(e=>e.checked).map(e=>e.value))}),e.addEventListener(`keydown`,e=>{e.key===`Escape`&&n([...a])});let r=e.querySelector(`.card`);r.tabIndex=-1,r.focus({preventScroll:!0})}let Cn=-1;addEventListener(`pointermove`,t=>{if(t.pointerType!==`mouse`||!a.has(`tos`))return;let r=-1,i=46;n.cranes.forEach((e,n)=>{let a=l(e.x,e.y,60),o=Math.hypot(a.x-t.clientX,a.y-t.clientY);o<i&&(i=o,r=n)}),r!==Cn&&(Cn=r,e.requestRender())});let wn=!1;e.onRender(()=>{if(wn&&!a.size)return;wn=!a.size,m=p();let t=e.camera.zoom,i=a.has(`ais`),o=a.has(`tos`),s=a.has(`stow`);$0.moving.forEach((e,t)=>{i&&d(w[t],`${e.eta==null?`Past Fort Sumter`:`ETA`} ${S(e)} ${b}`),y(w[t],e.x,e.y,40,i,26)}),n.anchored.forEach((e,t)=>{i&&d(M[t],`<b>${e.name}</b> ${innerWidth<=640?``:`At anchor · `}berth ${Sy(e.etb)} ${b}`),y(M[t],e.x,e.y,40,i)}),y(N,3150,-3780,0,i&&t>.5),n.blocks.forEach((e,t)=>y(I[t],e.x,e.y,18,!1,8)),a.has(`equip`)&&Dt();let c=Math.max(e.home.zoom*4.2,(dn?.zoom??0)*1.35);n.cranes.forEach((e,n)=>y(ee[n],e.x,e.y,82,o&&!a.has(`equip`)&&innerWidth>640&&(t>c||Cn===n))),ne.forEach((e,n)=>{let r=re[n];y(e,r[0],r[1],30,o&&t>.95&&(t<=c||innerWidth<=640)&&Be(te[n][0].t)&&Le!==`equip`)}),n.berthed.forEach((e,n)=>{let[r,i]=ae[n],a=l(r[0],r[1],16).y<l(i[0],i[1],16).y?r:i;y(de[n],a[0],a[1],16,s&&t>.5,2)}),ve.forEach((e,n)=>{let[i,o]=Xy(r.paths[e.i].path,e.s);y(ye[n],i,o,20,a.has(`truck`)&&t>.5&&z(0).open,Le===`inter`?44:30)}),Le===`inter`&&d(R,`<b>Rail ramp</b> ${Uy(Ft.ramp)} boxes waiting · ${Ft.rail.reduce((e,t)=>e+t.trains,0)} trains today ${b}`),y(R,De[0],De[1],10,Le===`inter`&&t>.5),a.has(`edi`)&&rt(),(r?.gates??[]).forEach((e,n)=>{if(a.has(`gate`)){let e=z(n);d(ke[n],e.open?innerWidth<=640?`<b>${Py[n]} gate</b> ${e.queue} queued · ${e.turn} min <i class="sim">sim</i>`:`<b>${Py[n]} gate</b> ${e.inH} in/h · ${e.queue} queued · ${e.turn} min turn <i class="sim">sim</i>`:`<b>${Py[n]} gate</b> ${n===1?`work paused`:`closed`}${n===1?``:` <i class="sim">sim</i>`}`)}y(ke[n],e[0],e[1],20,a.has(`gate`)&&t>.5,Le===`inter`?innerWidth<=640?34:-40:0)});let u=$e.map((e,t)=>{let n=tt[t];return e.classList.toggle(`sel`,n.ids.includes(ze)),y(e,et[t][0],et[t][1],n.h,a.has(`edi`)&&Be(n.t),13)});queueMicrotask(()=>{let e=e=>{let t=e.getBoundingClientRect();return[t.left-4,t.top-4,t.right+4,t.bottom+4]},t=[...document.querySelectorAll(`#labels .label.ship:not([hidden])`)],n=(t,n,r,i=!1,a,o=[])=>{let s=g.get(t);if(t.hidden||!s)return;let c=e(t),l=e=>{let t=[c[0],c[1]+e,c[2],c[3]+e];return!n.some(e=>e!==a&&v(t,e))&&(!e||t[1]>m.top-4&&t[3]<m.bottom+4&&!r0.some(e=>v(t,e)))},u=(o.length?r.find(e=>l(e)&&!c0([c[0],c[1]+e,c[2],c[3]+e],o)):void 0)??r.find(l),d=u??0;u===void 0&&!i?t.hidden=!0:(d&&(t.classList.add(`far`),t.style.transform=`translate(${s[0].toFixed(1)}px, ${(s[1]+d).toFixed(1)}px) translate(-50%, -100%)`),n.push([c[0],c[1]+d,c[2],c[3]+d]))},r=[];for(let e of de)n(e,r,[0,-34,34,-68,68],!0);let i=new Set(de.filter(e=>!e.hidden).map(e=>e.dataset.name));r.length&&t.forEach(t=>{let n=e(t);(i.has(t.textContent??``)||r.some(e=>v(n,e)))&&(t.hidden=!0)});let o=[],s=new Map;document.querySelectorAll(`#labels .label:not([hidden])`).forEach(t=>{let n=e(t);o.push(n),t.classList.contains(`ship`)&&s.set(t.textContent??``,n)}),o.push(...r);for(let e of[...w,...M])n(e,o,[0,-30,30,-60,60],!1,s.get(e.dataset.ship??``));u.forEach((e,t)=>{e&&!$e[t].hidden&&o.push([e[0]-12,e[1]-26,e[0]+12,e[1]-2])});let c=19*Et/Tt(),d=a.has(`equip`)?gt.rtg.map(e=>{let t=l(e.x,e.y,24);return[t.x-c,t.y-c,t.x+c,t.y+c]}):[];for(let e of[...ke,...ne,...ye])n(e,o,d.length?[0,-15,15,-30,30,-45,45,-60,60,-75,75,-90,90]:[0,-30,30,-60,60,-90,90],!1,void 0,d);let f=[...document.querySelectorAll(`#labels .label:not([hidden])`),...[...w,...M,...de,...ke,...ye,...ne].filter(e=>!e.hidden)].map(e).filter(e=>e[2]>e[0]),p=[];for(let t of[...ee,...I]){if(t.hidden)continue;let n=e(t);f.some(e=>v(n,e))||p.some(e=>v(n,e))?t.hidden=!0:p.push(n)}let h=[...f,...p];$e.forEach((e,t)=>{let n=u[t];if(!n)return;let r=tt[t].ids.length>1,i=([e,t])=>[n[0]+e-13,n[1]+t-(r?34:27),n[0]+e+(r?23:13),n[1]+t],a=(e,t)=>!t.some(t=>v(i(e),t)),o=e.classList.contains(`sel`)?[0,0]:_.find(e=>a(e,h))??_.find(e=>a(e,f))??[0,0];e.classList.contains(`sel`)?h.push(i([0,0])):((o[0]||o[1])&&(e.style.transform=`translate(${(n[0]+o[0]).toFixed(1)}px, ${(n[1]+o[1]).toFixed(1)}px) translate(-50%, -100%)`),h.push(i(o)))})})});let Tn=0,En=0,Dn=matchMedia(`(prefers-reduced-motion: reduce)`).matches;e.addMover(e=>{if(!a.size||e-Tn<66)return!1;let t=Math.min(.5,(e-Tn)/1e3);return Tn=e,me.visible&&Ie(Dn?0:t),a.has(`equip`)&&Ot(Dn?0:e),a.has(`truck`)&&!Dn&&Se.forEach(t=>{t.material.opacity=.45+.2*Math.sin(e/380)}),e-En>4e3&&(En=e,(H.classList.contains(`open`)?!Wt.contains(document.activeElement)&&getSelection()?.isCollapsed!==!1:innerWidth>640)&&Zt()),!0});let On=(()=>{try{let e=JSON.parse(localStorage.getItem(Ny)??`null`);return Array.isArray(e)?e:null}catch{return null}})(),kn=new URLSearchParams(location.search).get(`data`);if(new URLSearchParams(location.search).has(`ask`)){bn();let e=()=>document.body.classList.contains(`ready`)?Sn():setTimeout(e,300);setTimeout(e,900)}else kn?((kn===`all`?My.map(e=>e.k):kn===`none`?[]:kn.split(`,`)).forEach(e=>a.add(e)),bn()):(On&&On.forEach(e=>My.some(t=>t.k===e)&&a.add(e)),bn());let An=new URLSearchParams(location.search),jn=An.get(`view`),Mn=(()=>{try{return JSON.parse(localStorage.getItem(Ry)??`null`)}catch{return null}})();An.has(`slice`)&&(Re=Math.max(-1,Math.min(2,Math.round(+An.get(`slice`))||0))),jn&&Ly.some(e=>e.k===jn)?G(jn):!kn&&!An.has(`ask`)&&Mn?.view&&Ly.some(e=>e.k===Mn.view)&&On&&(Re=An.has(`slice`)?Re:Mn.slice??-1,G(Mn.view));let Nn=An.get(`ghost`);Nn&&a.has(`edi`)&&(qe(),it(Nn)),gt.tractors.length&&Ot(0);let Pn={x:1760,y:3680,zoom:2.1},Fn=(e,n,r)=>{let i=t.landmarks?.ships?.find(e=>e.len>200),a=Math.sin(n),o=Math.cos(n),s=Math.cos(r),c=innerWidth,l=innerHeight;if(!i)return e;let u=e;for(let e=0;e<8;e++){let d=Tg(c,l)/l/u.zoom,f=Math.abs(Math.sin(i.a-n))*i.len/2,p=-(i.x-u.x)*a+(i.y-u.y)*o,m=l/2-((p+f)*s+30*Math.sin(r))/d,h=l/2-(p-f)*s/d;if(m>=l||h<l-56)return u;let g=(l+3-m)*d/s;u=Fg({x:u.x-a*g,y:u.y+o*g,zoom:u.zoom*(e?1.012:1)},c,l,n,r,t.meta.box,60)}return e},In=()=>{let n=25*Math.PI/180,r=on,i=Eg(Pg(Pn,1440,900,n,r),innerWidth,innerHeight,{left:0,right:0,top:0,bottom:0},n,r);return{...e.home,az:n,pol:r,...Fn(Fg({x:i.x,y:i.y,zoom:i.zoom},innerWidth,innerHeight,n,r,t.meta.box,60),n,r)}},Ln=()=>innerWidth>900&&innerHeight>560&&innerWidth>innerHeight&&!new URLSearchParams(location.search).has(`tight`);function Rn(){return Ln()&&!a.size?In():un(`marine`,0,!a.size,new URLSearchParams(location.search).has(`tight`)?0:innerWidth>640?sn.wide:sn.phone)}!Le&&!An.has(`v`)&&pn(Rn);{let t=()=>document.body.classList.contains(`ready`)?setTimeout(()=>e.requestRender(),900):setTimeout(t,300);t()}$0.moving.length&&Ie(0);let zn=()=>Le===null?a.size===My.length?`all`:a.size?``:`default`:Le===`marine`?[`marine`,`wando`,`leatherman`,`columbus`][Re+1]??`marine`:Le,Bn=`The sea, past Fort Sumter`,Vn={main:[Bn,`${Py[0]} Terminal`],cooper:[Bn,`${Py[3]} Terminal, upriver`],ferry:[`Patriots Point`,`Fort Sumter`],"tug main":[`Harbor entrance`,`Wando River`],"tug cooper":[`Harbor entrance`,`Cooper River`],"tug col":[`Cooper River`,`${Py[2]} Terminal`]},Un={box:[`Container ship`,`Container ship`],tug:[`Harbor tug`,`Tug, unnamed in this simulation`],ferry:[`Harbor tour boat`,`Tour boat, unnamed in this simulation`]},Wn=()=>[...$0.vessels.map((e,t)=>{let n=Vn[e.kind===`tug`?`tug ${e.route}`:e.route],[r,i]=e.back?[n[1],n[0]]:n;return{id:e.name??`${e.kind} ${t}`,name:e.name??Un[e.kind][0],kind:Un[e.kind][1],rows:[[`From`,r],[`To`,i],[`Due`,`in about ${e.mins} min`]],x:e.x,y:e.y,a:e.a,len:e.len,w:e.w}}),...n.berthed.map((e,t)=>({id:e.name,name:e.name,kind:e.t===2?`Roll-on/roll-off ship`:`Container ship`,rows:[[`At berth`,`${Py[e.t]} Terminal`],[`Alongside`,`about ${Cy(e.since)}`],...e.box?[[`Departs`,`about ${Sy(qy(e).finish+1)}`]]:[]],x:e.x,y:e.y,a:e.a+Math.PI/2,len:240*e.k,w:40*e.k})),...a.has(`ais`)?n.anchored.map(e=>({id:e.name,name:e.name,kind:`Container ship`,rows:[[`At anchor`,`In the harbor`],[`To`,`${Py[e.t]} Terminal`],[`Berth free`,`about ${Sy(e.etb)}`]],x:e.x,y:e.y,a:e.a,len:240*sm,w:40*sm})):[]],Gn=()=>Iy(Ry,{view:Le,slice:Re});return{layers:My.map(e=>({k:e.k,name:e.name})),state:()=>({useCase:zn(),on:[...a]}),toggleLayer:(e,t)=>{Le&&(Le=null,Re=-1,Gn()),xn(e,t)},clearLayers:()=>{Le=null,Re=-1,Gn(),a.clear(),bn()},useCase:e=>{let t=zy.find(t=>t.id===e)??zy[0];Re=t.slice??-1,t.all?(Le=null,Gn(),My.forEach(e=>a.add(e.k)),bn(),pn(gn)):t.view===null?(Le=null,Gn(),a.clear(),bn(),pn(Rn)):G(t.view)},resetView:()=>pn(Le?hn:a.size?gn:Rn),onChange:e=>{o.push(e)},ships:Wn,onShipTag:e=>{ue=e},findShip:(e,t)=>le(e,t),onFindShip:e=>{le=e},panelOpen:cn,closePanel:()=>{H.contains(document.activeElement)&&Kt.focus({preventScroll:!0}),H.classList.remove(`open`,`ghost`),Kt.ariaExpanded=`false`}}}function e2(e){let t=[0,0,0],n=[];for(let r=0;r<=28;r++){let i=r/28*Math.PI*2;t.push(Math.cos(i)*e,0,Math.sin(i)*e),r&&n.push(0,r,r+1)}let r=new vi;return r.setAttribute(`position`,new oi(t,3)),r.setIndex(n),r}var t2=e=>document.querySelector(e),n2=Math.PI*2;function r2(e,t,n,r){let i=t2(`#caption`),a=t2(`#more`),o=t2(`#alert`),s=t2(`#sf-use-case`),c=t2(`.sf-layer-menu`),l=c.querySelector(`summary`),u=t2(`.sf-layer-choices`),d=t2(`.sf-move-control`),f=t2(`#gesture`),p=t2(`#sf-search-form`),m=t2(`#sf-search`),h=t2(`#sf-search-list`),g=t2(`#sf-search-clear`),_=t2(`#sf-search-note`),v=t2(`[data-sf-camera="tilted"]`),y=t2(`[data-sf-camera="top"]`),b=e.controls,x=e.camera,S=matchMedia(`(max-width: 579px)`),C=matchMedia(`(prefers-reduced-motion: reduce)`),w=e=>e.getClientRects().length>0,T=()=>{let e=i.classList.contains(`folded`);a.setAttribute(`aria-label`,S.matches?e?`Menu`:`Close`:e?`Show details`:`Hide details`)},E=e=>{let t=document.activeElement;i.classList.toggle(`folded`,e),a.setAttribute(`aria-expanded`,String(!e)),T(),e&&t&&i.contains(t)&&!w(t)&&a.focus({preventScroll:!0})};T(),S.addEventListener(`change`,T),a.addEventListener(`click`,()=>E(!i.classList.contains(`folded`))),s.innerHTML=zy.map(e=>`<option value="${e.id}">${e.label}</option>`).join(``),s.addEventListener(`change`,()=>{t.useCase(s.value),S.matches&&E(!0)});let D=t.layers;u.innerHTML=`<legend>Show on map</legend>${D.map(e=>`<label><input type="checkbox" value="${e.k}"><span>${e.name}</span></label>`).join(``)}<button type="button" class="clear">Clear layers</button><p class="fine">Every layer is simulated: invented ships and numbers from one made-up day.</p>`;let O=[...u.querySelectorAll(`input`)],k=u.querySelector(`.clear`);O.forEach(e=>e.addEventListener(`change`,()=>t.toggleLayer(e.value,e.checked))),k.addEventListener(`click`,()=>t.clearLayers());let A=()=>{let e=t.state();s.value!==e.useCase&&(s.value=e.useCase);let n=e.useCase===``;s.title=n?`Your own set of layers. Choose Default to clear it.`:``,s.setAttribute(`aria-label`,n?`Use case: none, your own set of layers. Choose Default to clear it.`:`Use case`),O.forEach(t=>{t.checked=e.on.includes(t.value)});let r=e.on.length,i=`Layers · ${r===0?`Off`:r===D.length?`All`:`${r} on`}`;l.textContent!==i&&(l.textContent=i),l.setAttribute(`aria-label`,`${i} (simulated)`),k.disabled=r===0};t.onChange(A),A();let j=0,M=0,N=()=>{cancelAnimationFrame(j),cancelAnimationFrame(M)};n.addEventListener(`pointerdown`,N),n.addEventListener(`wheel`,N,{passive:!0});function P(t,n=320){N();let r=e.getView(),i=performance.now(),a=t.az===void 0?0:((t.az-r.az+Math.PI)%n2+n2)%n2-Math.PI,o=r.zoom,s=t.zoom===void 0?o:Math.min(b.maxZoom,Math.max(b.minZoom,t.zoom)),c=l=>{let u=Math.min(1,(l-i)/n),d=u<.5?2*u*u:1-(-2*u+2)**2/2,f=e.getView();e.setView({...f,x:t.x===void 0?f.x:r.x+(t.x-r.x)*d,y:t.y===void 0?f.y:r.y+(t.y-r.y)*d,zoom:t.zoom===void 0?f.zoom:o*(s/o)**d,az:r.az+a*d,pol:t.pol===void 0?f.pol:r.pol+(t.pol-r.pol)*d}),e.requestRender(),u<1&&(j=requestAnimationFrame(c))};C.matches?c(1/0):j=requestAnimationFrame(c)}let F=.02,I=()=>(innerWidth>900&&innerHeight>560&&innerWidth>innerHeight?50:44)*Math.PI/180;v.addEventListener(`click`,()=>P({pol:I()})),y.addEventListener(`click`,()=>P({pol:F})),e.onRender(()=>{let t=e.getView().pol>.4;v.ariaPressed!==String(t)&&(v.ariaPressed=String(t),y.ariaPressed=String(!t))});let ee=(t,n)=>{let r=e.getView(),i=Math.sin(r.az),a=Math.cos(r.az),o=Math.max(.2,Math.cos(r.pol)),s=Tg(innerWidth,innerHeight)/innerHeight/r.zoom,c=t*innerHeight*.25*s,l=n*innerHeight*.25*s/o;P({x:r.x+a*c-i*l,y:r.y+i*c+a*l},260)},te=null,ne={up:()=>ee(0,1),down:()=>ee(0,-1),left:()=>ee(-1,0),right:()=>ee(1,0),"turn-left":()=>P({az:e.getView().az+.4}),"turn-right":()=>P({az:e.getView().az-.4}),"tilt-up":()=>P({pol:Math.max(F,e.getView().pol-.2)}),"tilt-down":()=>P({pol:Math.min(1.06,e.getView().pol+.2)}),north:()=>{e.northUp()?te!==null&&P({az:te}):(te=e.getView().az,P({az:0}))}};d.querySelectorAll(`[data-sf-move-action]`).forEach(e=>e.addEventListener(`click`,()=>ne[e.dataset.sfMoveAction]?.()));let re=d.querySelector(`[data-sf-move-action="north"]`);e.onRender(()=>{let t=e.northUp(),n=t&&te!==null?`Turn back`:`North up`,r=t&&te===null;re.textContent!==n&&(re.textContent=n),re.disabled!==r&&(re.disabled=r)}),t2(`#home`).addEventListener(`click`,()=>{N(),t.resetView()});let ie=t=>{N();let n=x.zoom,r=Math.min(b.maxZoom,Math.max(b.minZoom,n*t)),i=performance.now(),a=t=>{let o=Math.min(1,(t-i)/200);x.zoom=n*(r/n)**(1-(1-o)**2),x.updateProjectionMatrix(),e.requestRender(),o<1&&(M=requestAnimationFrame(a))};C.matches?a(1/0):M=requestAnimationFrame(a)};t2(`#zoom-in`).addEventListener(`click`,()=>ie(1.4)),t2(`#zoom-out`).addEventListener(`click`,()=>ie(1/1.4));let ae=r.landmarks?.pylons,L=ae&&ae.length===2?[(ae[0][0]+ae[1][0])/2,(ae[0][1]+ae[1][1])/2]:[-376,317],oe=r.landmarks?.ships?.find(e=>e.len>200),se=oe?[oe.x,oe.y]:[140,-1064],ce=[{label:`Wando Welch Terminal`,option:`Wando Welch Terminal`,aliases:[`wando`,`wando welch`,`wwt`],zoom:1.45,at:()=>[2050,3850]},{label:`Leatherman Terminal`,option:`Leatherman Terminal`,aliases:[`leatherman`,`hugh leatherman`,`hugh k leatherman`,`hlt`],zoom:2.05,at:()=>[-2480,4480]},{label:`Columbus Street Terminal`,option:`Columbus Street Terminal`,aliases:[`columbus`,`columbus street`,`cst`,`ro-ro`],zoom:1.65,at:()=>[-1900,-450]},{label:`Arthur Ravenel Jr. Bridge`,option:`Arthur Ravenel Jr. Bridge`,aliases:[`ravenel`,`ravenel bridge`,`cooper river bridge`,`bridge`],zoom:1.75,at:()=>L},{label:`Wando River`,option:`Wando River`,aliases:[`wando river`],zoom:1.15,at:()=>[1e3,3e3]},{label:`Cooper River`,option:`Cooper River`,aliases:[`cooper river`],zoom:1.15,at:()=>[-1850,3300]},{label:`Charleston Harbor`,option:`Charleston Harbor`,aliases:[`charleston harbor`,`harbor`],zoom:.95,at:()=>[1500,-3400]},{label:`Town Creek`,option:`Town Creek`,aliases:[`town creek`],zoom:1.4,at:()=>[-1800,1300]},{label:`Mount Pleasant`,option:`Mount Pleasant`,aliases:[`mount pleasant`,`mt pleasant`],zoom:1.15,at:()=>[2600,400]},{label:`Daniel Island`,option:`Daniel Island`,aliases:[`daniel island`],zoom:1.35,at:()=>[-150,4050]},{label:`Downtown Charleston`,option:`Downtown Charleston`,aliases:[`downtown`,`peninsula`,`charleston peninsula`],zoom:innerWidth<=640?1.8:1.25,at:()=>[-2900,-2e3]},{label:`Drum Island`,option:`Drum Island`,aliases:[`drum island`],zoom:1.55,at:()=>[-1390,909]},{label:`Patriots Point`,option:`Patriots Point`,aliases:[`patriots point`],zoom:1.65,at:()=>se},{label:`USS Yorktown`,option:`USS Yorktown`,aliases:[`uss yorktown`,`yorktown`,`carrier`,`aircraft carrier`],zoom:2.6,at:()=>se},{label:`Fort Sumter`,option:`Fort Sumter`,aliases:[`fort sumter`,`sumter`],zoom:7.5,at:()=>[3292,-5268]},{label:`Castle Pinckney`,option:`Castle Pinckney`,aliases:[`castle pinckney`,`pinckney`],zoom:3.2,at:()=>[-120,-2880]}],le=[],ue=()=>{let e=t.ships(),n=new Set($0.docked.map(e=>e.name)),r=new Map;le=[...ce,...e.map(e=>{let i=e.id===e.name,a=i?0:(r.get(e.name)??0)+1,o=i?e.name:`${e.name} ${a}`,s=n.has(e.id)?`berth`:`ship`;return a&&r.set(e.name,a),{label:`${o} (simulated ${s})`,option:`${o} (Simulated ${s})`,aliases:[o.toLowerCase()],zoom:i?s===`berth`?2:1.9:3,ship:e.id,at:()=>{let n=t.ships().find(t=>t.id===e.id)??e;return[n.x,n.y]}}})];let i=le.map(e=>`<option value="${e.option}"></option>`).join(``);h.innerHTML!==i&&(h.innerHTML=i)};t.onChange(ue),ue();let de=0,fe=e=>{clearTimeout(de),_.textContent=e,_.hidden=!e,e&&(de=window.setTimeout(()=>{_.hidden=!0},3500))},pe=e=>e.trim().toLowerCase().replace(/\s*\(simulated[^)]*\)\s*$/i,``).replace(/\s+/g,` `),me=e=>{let t=pe(e);if(!t)return null;let n=e=>[pe(e.option),pe(e.label),...e.aliases];return le.find(e=>n(e).some(e=>e===t))??le.find(e=>n(e).some(e=>e.startsWith(t)))??(t.length>1?le.find(e=>n(e).some(e=>e.includes(t))):null)??null},he=e=>{let n=me(e);if(!n){e.trim()&&fe(`No match for "${e.trim()}" on this map.`);return}let[i,o]=n.at(),s=Math.min(b.maxZoom,Math.max(b.minZoom,n.zoom)),[l,u]=Lg(i,o,r.meta.box,s),f=s,p=b.getAzimuthalAngle(),h=b.getPolarAngle(),g=Fg({x:l,y:u,zoom:s},innerWidth,innerHeight,p,h,r.meta.box),_=Tg(innerWidth,innerHeight)/innerHeight/g.zoom,v=i-g.x,y=o-g.y;g.zoom<s*(innerWidth<=640?1.5:1.25)&&Math.abs(v*Math.cos(p)+y*Math.sin(p))/_<innerWidth*(innerWidth<=640?.4:.32)&&Math.abs(y*Math.cos(p)-v*Math.sin(p))*Math.cos(h)/_<innerHeight*.26&&(l=g.x,u=g.y,f=g.zoom),matchMedia(`(max-width: 640px), (max-height: 500px)`).matches&&t.closePanel(),S.matches&&(E(!0),m.blur()),P({x:l,y:u,zoom:f},420),n.ship?(c.open=!1,d.open=!1,E(!0),fe(``),t.findShip(n.ship,()=>w(m)?m:a)):fe(`Focused on ${n.label}`)},ge=()=>{g.hidden=!m.value};p.addEventListener(`submit`,e=>{e.preventDefault(),he(m.value)}),m.addEventListener(`input`,()=>{if(ge(),!m.value){fe(``);return}let e=le.find(e=>e.option.toLowerCase()===m.value.trim().toLowerCase());e&&he(e.option)}),g.addEventListener(`click`,()=>{m.value=``,ge(),fe(``),m.focus()}),ge();let _e=m.placeholder;new ResizeObserver(()=>{let e=m.clientWidth>=190?_e:`Search`;m.placeholder!==e&&(m.placeholder=e)}).observe(m),c.addEventListener(`toggle`,()=>{c.open&&(d.open=!1)}),d.addEventListener(`toggle`,()=>{d.open&&(c.open=!1)}),addEventListener(`pointerdown`,e=>{let t=e.target;c.open&&!c.contains(t)&&(c.open=!1),d.open&&!d.contains(t)&&(d.open=!1),i.classList.contains(`folded`)||i.contains(t)||o.contains(t)||E(!0)},!0),addEventListener(`keydown`,e=>{if(e.key!==`Escape`)return;!c.open&&!d.open&&i.classList.contains(`folded`)&&t.panelOpen()&&t.closePanel();let n=document.activeElement,r=[c,d].find(e=>e.open&&(e.contains(n)||n===document.body))?.querySelector(`summary`);c.open=!1,d.open=!1,E(!0),fe(``),r&&(w(r)?r:a).focus({preventScroll:!0})});let ve=t2(`.sf-camera-controls`);new ResizeObserver(()=>document.documentElement.style.setProperty(`--camH`,`${Math.ceil(ve.getBoundingClientRect().height)}px`)).observe(ve);let ye=()=>f.classList.add(`gone`);return n.addEventListener(`pointerdown`,ye,{once:!0}),n.addEventListener(`wheel`,ye,{once:!0,passive:!0}),setTimeout(ye,9e3),{fold:E,picked:()=>{S.matches&&E(!0)}}}var i2=`modulepreload`,a2=function(e,t){return new URL(e,t).href},o2={},s2={},c2=function(e){return e.pathname.endsWith(`.css`)},l2=function(e,t,n){if(t in e)return e[t];let r=n();if(!r){e[t]=void 0;return}let i=r.then(()=>{e[t]=void 0},n=>{throw delete e[t],n});return e[t]=i,i},u2=function(e,t,n){let r=Promise.resolve();if(t&&t.length>0){let e,i=document.querySelector(`meta[property=csp-nonce]`),a=i?.nonce||i?.getAttribute(`nonce`);function o(e){return Promise.all(e.map(e=>Promise.resolve(e).then(e=>({status:`fulfilled`,value:e}),e=>({status:`rejected`,reason:e}))))}function s(e){return import.meta.resolve?new URL(import.meta.resolve(e)):new URL(e,import.meta.url)}r=o(t.map(t=>{t=a2(t,n);let r=s(t),i=c2(r);return l2(o2,r.href,()=>{if(e===void 0){e={all:new Set,styles:new Set};let t=document.getElementsByTagName(`link`);for(let n=t.length-1;n>=0;n--){let r=t[n];e.all.add(r.href),r.rel===`stylesheet`&&e.styles.add(r.href)}}let t=i?e.styles:e.all,n=i?s2[r.href]:void 0;if(!n&&t.has(r.href))return;let o=document.createElement(`link`);if(o.rel=i?`stylesheet`:i2,i||(o.as=`script`),o.crossOrigin=``,o.href=r.href,a&&o.setAttribute(`nonce`,a),n&&delete s2[r.href],n?.isConnected?n.replaceWith(o):document.head.appendChild(o),i)return new Promise((e,t)=>{let n=i=>{o.removeEventListener(`load`,n),o.removeEventListener(`error`,n),i.type===`error`?(s2[r.href]=o,t(Error(`Unable to preload CSS for ${r}`))):e(i)};o.addEventListener(`load`,n),o.addEventListener(`error`,n)})})}).filter(e=>e!==void 0))}function i(e){let t=new Event(`vite:preloadError`,{cancelable:!0});if(t.payload=e,window.dispatchEvent(t),!t.defaultPrevented)throw e}return r.then(t=>{for(let e of t||[])e.status===`rejected`&&i(e.reason);return e().catch(i)})};async function d2(e){for(let t=0;;t++)try{let t=await fetch(`./data/${e}`);if(!t.ok)throw Error(`${e} ${t.status}`);return await t.json()}catch(e){if(t)throw e;await new Promise(e=>setTimeout(e,1200))}}var f2=e=>[e.windKt===0?`Wind calm`:e.windDir&&e.windKt!=null?`Wind ${e.windDir} ${e.windKt} kn`:null,e.tempF==null?null:`${e.tempF}°F`].filter(Boolean).join(` · `),p2=new Intl.DateTimeFormat(`en-US`,{hour:`numeric`,minute:`2-digit`,timeZone:`America/New_York`}),m2=new Intl.DateTimeFormat(`en-US`,{month:`short`,day:`numeric`,hour:`numeric`,minute:`2-digit`,timeZone:`America/New_York`}),h2=new Intl.DateTimeFormat(`en-US`,{month:`short`,day:`numeric`,timeZone:`America/New_York`}),g2=e=>e?`${Math.abs(e)} ft ${e<0?`below`:`above`} average low water`:`at average low water`,_2=(e,t)=>{e.textContent!==t&&(e.textContent=t)};async function v2(){let e=await Xu(),t=await d2(`map.json`);t.rail=o(t.rail,t.water);{let e=(e,n)=>t.water.some(t=>i(e,n,t))&&!t.islands.some(t=>i(e,n,t));t.buildings=t.buildings.filter(t=>{let n=t.p[0],r=n.length/2,i=0,a=0;for(let e=0;e<r;e++)i+=n[2*e],a+=n[2*e+1];return!e(i/r,a/r)})}let n=t.landmarks?.ravenel??[],r=(e,n)=>t.water.some(t=>i(e,n,t))&&!t.islands.some(t=>i(e,n,t));for(let e of t.roads.major)if(e.w===7&&e.b){let t=t=>{for(let r=2;r<n.length;r+=2){let i=n[r-2],a=n[r-1],o=n[r]-i,s=n[r+1]-a,c=Math.max(0,Math.min(1,((e.p[t]-i)*o+(e.p[t+1]-a)*s)/(o*o+s*s||1)));if(Math.hypot(e.p[t]-i-o*c,e.p[t+1]-a-s*c)<25)return!0}return!1};if(t(e.p.length-2))for(;e.p.length>4&&r(e.p[e.p.length-2],e.p[e.p.length-1]);)e.p=e.p.slice(0,-2);if(t(0))for(;e.p.length>4&&r(e.p[0],e.p[1]);)e.p=e.p.slice(2)}let a=t.landmarks?.sumter;if(a){let e=t.buildings.findIndex(e=>Math.hypot(e.p[0][0]-a[0],e.p[0][1]-a[1])<150);e>=0&&(t.landmarks.battery=t.buildings.splice(e,1)[0].p[0])}new URLSearchParams(location.search).has(`sitebar`)&&u2(()=>import(`./sitebar-BC5A45qq.js`),[],import.meta.url);let s=document.querySelector(`#scene`),c=document.querySelector(`#labels`),l=o_(s,t,t=>{t?e.restart():location.reload()}),u=new URLSearchParams(location.search).get(`v`)?.split(`,`).map(Number);u&&u.length>=3&&u.every(Number.isFinite)&&l.setView({...l.home,x:u[0],y:u[1],zoom:Math.min(14,Math.max(.3,u[2])),...u.length>3?{az:-u[3]*Math.PI/180}:{},...u.length>4?{pol:Math.min(60,Math.max(2,u[4]))*Math.PI/180}:{}});let d=O0(c,l,t);dv(l,s),uv(t);let f=Fd(l,t.meta.origin);t0(l,t);let p=!1,m=!1,h=document.querySelector(`#poster`),g=()=>{p&&document.body.classList.contains(`held`)&&(document.body.classList.remove(`held`),setTimeout(()=>h.remove(),900))};for(let e of[`pointerdown`,`wheel`,`keydown`])addEventListener(e,g,{capture:!0,passive:!0});let _=h1(l,t,()=>{m=!0});Wu.light||bv(l,t),g1(l,t),Dm(l),k1(l,t);let v=ev(l,t,d.set);Fv(l,t),Iv(l,t);let y=$y(l,t),b=r2(l,y,s,t);f.menu(document.querySelector(`#sf-light`),b.picked),pv(l,y,s);let x=document.querySelector(`#alert`),S=document.querySelector(`#nowline`),C=()=>{let e=v(),t=innerWidth<=640;_2(S,e.mins==null?`${e.name}, in the channel`:e.route===`cooper`?t?`${e.name}, off the map in ${e.mins} min`:`${e.name}, bound upriver, off the map in about ${e.mins} min`:t?`${e.name}, inbound, about ${e.mins} min`:`${e.name}, inbound to its berth in about ${e.mins} min`)};C(),setInterval(C,4e3),x.hidden=!1,document.querySelector(`#nowgo`).addEventListener(`click`,()=>{let e=v();matchMedia(`(prefers-reduced-motion: reduce)`).matches?(l.setView({...l.getView(),x:e.x,y:e.y}),l.requestRender()):l.panTo(e.x,e.y)});let w=document.querySelector(`#wxchip`),T=document.querySelector(`#wxsummary`),E=document.querySelector(`#wxtide`),D=null,O=e=>[e.tempF==null?null:`${e.tempF}°F`,e.windKt===0?`calm`:e.windDir&&e.windKt!=null?`${e.windDir} ${e.windKt} kn`:null,e.tideFt==null?null:`tide ${e.tideFt<0?`−`:``}${Math.abs(e.tideFt)} ft`].filter(Boolean).join(` · `),k=e=>{D=e;let t=new Date(e.at),n=e.kind===`snapshot`,r=Mv(e),i=n?`Stored ${h2.format(t)}`:r?m2.format(t):``;_2(w,[i,O(e)||`Weather unavailable`].filter(Boolean).join(` · `)),w.title=`Charleston weather and water: ${[f2(e),e.tideFt==null?``:`water ${g2(e.tideFt)}`].filter(Boolean).join(`, `)||`no reading`}${n?`, stored ${h2.format(t)}`:r?`, read ${m2.format(t)} ET`:``} (NWS, NOAA)`,_2(T,`${n?`Stored reading, ${m2.format(t)}`:r?`Reading from ${m2.format(t)}`:`Observed ${p2.format(t)}`} ET · ${f2(e)||`no reading`}${e.text?`, ${e.text.toLowerCase()}`:``}`);let a=e.nextTide&&Date.parse(e.nextTide.t)>Date.now()?e.nextTide:null,o=[e.gustKt?`Gusts to ${e.gustKt} kn`:``,e.visMi==null?``:`visibility ${e.visMi} mi`,e.tideFt==null?``:`water ${g2(e.tideFt)}${e.tideTrend?`, ${e.tideTrend}`:``}`,a?`next ${a.type.toLowerCase()} tide ${p2.format(new Date(a.t))} ET, ${g2(a.ft)}`:``].filter(Boolean).join(` · `);_2(E,`${o?`${o[0].toUpperCase()}${o.slice(1)}. `:``}${e.sources.join(`; `)}.`),l.setTide(e.tideFt),f.weather(hd(e,r))},A=()=>{D||(_2(w,`Weather unavailable`),_2(T,`Weather unavailable right now`),_2(E,``),l.setTide(null))},j=()=>Pv().then(e=>{D||k(e)},A),M=0,N=()=>(M=Date.now(),Nv().then(k,()=>{if(D)k(D);else return j()}));N(),setTimeout(()=>{D||j()},12e3);let P=()=>{!document.hidden&&Date.now()-M>=6e5&&N()};setInterval(P,6e4),document.addEventListener(`visibilitychange`,()=>{!document.hidden&&D&&k(D),P()}),l.onRender(()=>{m&&g(),p||(p=!0,document.body.classList.add(`ready`),document.body.classList.contains(`posted`)?setTimeout(g,2500):h.remove(),e.shown())}),l.open(Promise.resolve()),_.catch(e=>{console.error(e),g()})}v2().catch(e=>{console.error(e),/webgl/i.test(String(e?.message??e))&&(document.querySelector(`#status .bad`).textContent=`This browser could not start 3D graphics. Restart the browser, then try again.`),document.body.classList.add(`failed`)});