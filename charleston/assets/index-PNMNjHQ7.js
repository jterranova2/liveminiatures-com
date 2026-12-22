(function(){let e=document.createElement(`link`).relList;if(e&&e.supports&&e.supports(`modulepreload`))return;for(let e of document.querySelectorAll(`link[rel="modulepreload"]`))n(e);new MutationObserver(e=>{for(let t of e)if(t.type===`childList`)for(let e of t.addedNodes)e.tagName===`LINK`&&e.rel===`modulepreload`&&n(e)}).observe(document,{childList:!0,subtree:!0});function t(e){let t={};return e.integrity&&(t.integrity=e.integrity),e.referrerPolicy&&(t.referrerPolicy=e.referrerPolicy),t.credentials=e.crossOrigin===`use-credentials`?`include`:e.crossOrigin===`anonymous`?`omit`:`same-origin`,t}function n(e){if(e.ep)return;e.ep=!0;let n=t(e);fetch(e.href,n)}})();var e=e=>()=>(e=Math.imul(e,1664525)+0x3c6ef35f>>>0,e/4294967296),t=1024,n=2048;function r(e,t,n){let r=!1;for(let i=0,a=n.length-2;i<n.length;a=i,i+=2)n[i+1]>t!=n[a+1]>t&&e<(n[a]-n[i])*(t-n[i+1])/(n[a+1]-n[i+1])+n[i]&&(r=!r);return r}var i=(e,t,n)=>r(e,t,n[0])&&!n.slice(1).some(n=>r(e,t,n));function a(e,t,n,r=!1){let i=1/0,a=0,o=0,s=0,c=n.length;for(let l=0;l<(r?c:c-2);l+=2){let r=(l+2)%c,u=n[r]-n[l],d=n[r+1]-n[l+1],f=Math.max(0,Math.min(1,((e-n[l])*u+(t-n[l+1])*d)/(u*u+d*d||1))),p=e-n[l]-u*f,m=t-n[l+1]-d*f,h=p*p+m*m;h<i&&(i=h,a=l,o=n[l]+u*f,s=n[l+1]+d*f)}let l=(a+2)%c;return{d:Math.sqrt(i),i:a,a:Math.atan2(n[l+1]-n[a+1],n[l]-n[a]),x:o,y:s}}function o(e,t,n=12,r=45){let a=t.map(e=>{let t=1/0,n=1/0,r=-1/0,i=-1/0;for(let a=0;a<e[0].length;a+=2)t=Math.min(t,e[0][a]),r=Math.max(r,e[0][a]),n=Math.min(n,e[0][a+1]),i=Math.max(i,e[0][a+1]);return[t,n,r,i]}),o=(e,n)=>t.some((t,r)=>{let o=a[r];return e>o[0]&&e<o[2]&&n>o[1]&&n<o[3]&&i(e,n,t)}),s=[];for(let t of e){let e=[];for(let r=0;r<t.length-2;r+=2){let i=t[r+2]-t[r],a=t[r+3]-t[r+1],o=Math.max(1,Math.ceil(Math.hypot(i,a)/n));for(let n=0;n<o;n++)e.push([t[r]+i*n/o,t[r+1]+a*n/o,!n])}e.push([t.at(-2),t.at(-1),!0]);let i=e.map(([e,t])=>o(e,t));for(let e=0;e<i.length;){if(!i[e]){e++;continue}let t=e;for(;t<i.length&&i[t];)t++;(t-e)*n<=r&&i.fill(!1,e,t),e=t}let a=[];e.forEach(([t,n,r],o)=>{i[o]?(a.length>=4&&s.push(a),a=[]):(r||!a.length||o===e.length-1||i[o+1])&&a.push(t,n)}),a.length>=4&&s.push(a)}return s}var s=(e,t,n)=>Math.min(...n.map(n=>a(e,t,n,!0).d));function c(e){let t=0;for(let n=0;n<e.length;n+=2){let r=(n+2)%e.length;t+=e[n]*e[r+1]-e[r]*e[n+1]}return t/2}function l(e){let t=null,n=1/0;for(let r=0;r<e.length;r+=2){let i=(r+2)%e.length,a=Math.atan2(e[i+1]-e[r+1],e[i]-e[r]),o=Math.cos(a),s=Math.sin(a),c=1/0,l=-1/0,u=1/0,d=-1/0;for(let t=0;t<e.length;t+=2){let n=e[t]*o+e[t+1]*s,r=e[t+1]*o-e[t]*s;c=Math.min(c,n),l=Math.max(l,n),u=Math.min(u,r),d=Math.max(d,r)}let f=l-c,p=d-u,m=(c+l)/2,h=(u+d)/2;f*p<n-1e-6&&(n=f*p,t={x:m*o-h*s,y:m*s+h*o,a:f>=p?a:a+Math.PI/2,w:Math.max(f,p),d:Math.min(f,p)})}return t}function u(e,t,n=0,r=t/2){let i=[],a=r;for(let r=2;r<e.length;r+=2){let o=e[r]-e[r-2],s=e[r+1]-e[r-1],c=Math.hypot(o,s);if(c===0)continue;let l=o/c,u=s/c;for(;a<=c;a+=t)i.push({x:e[r-2]+l*a-u*n,y:e[r-1]+u*a+l*n,a:Math.atan2(s,o)});a-=c}return i}var d=class{cell;w;h;x0;y0;bits;constructor(e,t=4){this.cell=t,this.x0=e[0],this.y0=e[1],this.w=Math.ceil((e[2]-e[0])/t),this.h=Math.ceil((e[3]-e[1])/t),this.bits=new Uint16Array(this.w*this.h)}get(e,t){let r=Math.floor((e-this.x0)/this.cell),i=Math.floor((t-this.y0)/this.cell);return r<0||i<0||r>=this.w||i>=this.h?n:this.bits[i*this.w+r]}poly(e,t){let n=1/0,r=-1/0;for(let t=1;t<e[0].length;t+=2)n=Math.min(n,e[0][t]),r=Math.max(r,e[0][t]);let i=Math.max(0,Math.round((n-this.y0)/this.cell)),a=Math.min(this.h,Math.round((r-this.y0)/this.cell)),o=[];for(let n=i;n<a;n++){let r=this.y0+(n+.5)*this.cell;o.length=0;for(let t of e)for(let e=0,n=t.length-2;e<t.length;n=e,e+=2)t[e+1]>r!=t[n+1]>r&&o.push((t[n]-t[e])*(r-t[e+1])/(t[n+1]-t[e+1])+t[e]);o.sort((e,t)=>e-t);for(let e=0;e+1<o.length;e+=2){let r=Math.max(0,Math.round((o[e]-this.x0)/this.cell)),i=Math.min(this.w,Math.round((o[e+1]-this.x0)/this.cell));for(let e=r;e<i;e++)this.bits[n*this.w+e]|=t}}return this}line(e,t,n){let r=t/2;for(let t=2;t<e.length;t+=2){let i=e[t]-e[t-2],a=e[t+1]-e[t-1],o=Math.hypot(i,a)||1,s=i/o*r,c=a/o*r,l=e[t-2]-s,u=e[t-1]-c,d=e[t]+s,f=e[t+1]+c;this.poly([[l-c,u+s,d-c,f+s,d+c,f-s,l+c,u-s]],n)}return this}box(e,t,n,r,i,a){let o=Math.cos(i),s=Math.sin(i),c=[];for(let[i,a]of[[-n,-r],[n,-r],[n,r],[-n,r]])c.push(e+(i*o-a*s)/2,t+(i*s+a*o)/2);return this.poly([c],a)}free(e,t,n,r,i,a){let o=Math.cos(i),s=Math.sin(i),c=Math.max(1,Math.ceil(n/this.cell)),l=Math.max(1,Math.ceil(r/this.cell));for(let i=0;i<=c;i++)for(let u=0;u<=l;u++){let d=(i/c-.5)*n,f=(u/l-.5)*r;if(this.get(e+d*o-f*s,t+d*s+f*o)&a)return!1}return!0}},f=new WeakMap;function p(e){let t=f.get(e);if(t)return t;let n=new d(e.meta.box);f.set(e,n),e.airfield.forEach(e=>n.poly(e,8)),e.green.forEach(e=>n.poly(e,64)),e.marsh.forEach(e=>n.poly(e,128)),e.lots.forEach(e=>n.poly(e,32)),e.water.forEach(e=>n.poly(e,4)),e.apron.forEach(e=>n.poly(e,256)),e.buildings.forEach(e=>n.poly(e.p,2));for(let t of[`major`,`mid`,`minor`])for(let r of e.roads[t])n.line(r.p,r.w*1.15+2,1);e.rail.forEach(e=>n.line(e,7,16)),e.guideway.forEach(e=>n.line(e,8,16)),e.taxi.forEach(e=>n.line(e,60,256));for(let t of e.runways)n.line([t.ends[0].x,t.ends[0].y,t.ends[1].x,t.ends[1].y],t.widthM+30,256);return n}function m(e){let n=new d(e.meta.box,16);e.taxi.forEach(e=>n.line(e,240,t));for(let r of e.runways)n.line([r.ends[0].x,r.ends[0].y,r.ends[1].x,r.ends[1].y],r.widthM+300,t);return n}var h=0xff4a3a,g=5832602,_=0xffa63d;function v(e,t,n=t/2){let r=[],i=n;for(let n=2;n<e.length;n+=2){let a=e[n]-e[n-2],o=e[n+1]-e[n-1],s=Math.hypot(a,o);if(s){for(;i<=s;i+=t)r.push({x:e[n-2]+a*i/s,y:e[n-1]+o*i/s,ux:a/s,uy:o/s});i-=s}}return r}var y=e=>[...e,e[0],e[1]];function b(e,t,n){let r=!1;for(let i of n)for(let n=0,a=i.length-2;n<i.length;a=n,n+=2)i[n+1]>t!=i[a+1]>t&&e<(i[a]-i[n])*(t-i[n+1])/(i[a+1]-i[n+1])+i[n]&&(r=!r);return r}function x(e){let t=[1/0,1/0,-1/0,-1/0];for(let n=0;n<e.length;n+=2)t[0]=Math.min(t[0],e[n]),t[2]=Math.max(t[2],e[n]),t[1]=Math.min(t[1],e[n+1]),t[3]=Math.max(t[3],e[n+1]);return t}function S(e){let t=e.map(e=>({p:e,b:x(e[0])}));return(e,n)=>t.some(({p:t,b:r})=>e>=r[0]&&e<=r[2]&&n>=r[1]&&n<=r[3]&&b(e,n,t))}function C(e){let t=new Map,n=(e,t)=>(e+5e4)*1e5+t+5e4;return{add(r,i){let a=n(Math.floor(r/e),Math.floor(i/e)),o=t.get(a);o?o.push(r,i):t.set(a,[r,i])},near(r,i,a){let o=Math.floor(r/e),s=Math.floor(i/e);for(let e=-1;e<=1;e++)for(let c=-1;c<=1;c++){let l=t.get(n(o+e,s+c));if(l){for(let e=0;e<l.length;e+=2)if((l[e]-r)**2+(l[e+1]-i)**2<a*a)return!0}}return!1}}}function w(e,t){let n=C(t);return e.filter(e=>!n.near(e.x,e.y,t)&&(n.add(e.x,e.y),!0))}function T(e,t,n){let[r,i]=e.ends,a=Math.hypot(i.x-r.x,i.y-r.y),o=(i.x-r.x)/a,s=(i.y-r.y)/a;return{L:a,t:(t-r.x)*o+(n-r.y)*s,s:(t-r.x)*s-(n-r.y)*o}}var E=(e,t,n,r)=>e.runways.some(e=>{let i=T(e,t,n);return Math.abs(i.s)<e.widthM/2+r&&i.t>-20&&i.t<i.L+20});function D(e){let t=C(14),n=S(e.apron),r=[];for(let n of e.taxi)for(let e of v(n,7,0))t.add(e.x,e.y);for(let i of e.taxi)for(let a of v(i,42))for(let i of[-13.5,13.5]){let o=a.x+a.uy*i,s=a.y-a.ux*i;t.near(o,s,11.5)||E(e,o,s,4)||n(o,s)||r.push({...a,x:o,y:s})}return{edge:w(r,20),center:w(e.taxi.flatMap(e=>v(e,30)),15).filter(t=>!E(e,t.x,t.y,2)&&!n(t.x,t.y))}}function O(e){let t=[];for(let n of e.runways)for(let r of e.taxi){let e=null;for(let i of v(r,6,0)){let r=T(n,i.x,i.y),a=Math.abs(r.s);e!==null&&(e-78)*(a-78)<0&&r.t>-10&&r.t<r.L+10&&t.push(i),e=a}}return w(t,30).filter(t=>!E(e,t.x,t.y,16)).flatMap(e=>[-15,15].map(t=>({...e,x:e.x+e.uy*t,y:e.y-e.ux*t})))}function k(e){let t=[];for(let[n,r]of[[`major`,64],[`mid`,52],[`minor`,50]])for(let i of e.roads[n])v(i.p,r).forEach((e,r)=>{let a=(r%2?1:-1)*(i.w/2+1);t.push({...e,x:e.x+e.uy*a,y:e.y-e.ux*a,kind:n})});return w(t,24)}var A=e=>{let t=0,n=0;for(let r=0;r<e.length;r+=2)t+=e[r],n+=e[r+1];return{x:t/(e.length/2),y:n/(e.length/2)}},j=e=>w([...e.gates.map(({x:e,y:t})=>({x:e,y:t})),...e.buildings.filter(e=>e.k===`hangar`).map(e=>({x:e.p[0][0],y:e.p[0][1]}))],78),ee=e=>w(e.stands.map(A),22);function M(e){let t=[];for(let n of e.lots){let[e,r,i,a]=x(n[0]);for(let o=Math.ceil(e/46)*46;o<i;o+=46)for(let e=Math.ceil(r/46)*46;e<a;e+=46)b(o,e,n)&&t.push({x:o,y:e})}return t}var te=(e,t,n)=>{let r=Math.max(0,Math.min(1,(n-e)/(t-e)));return r*r*(3-2*r)},N=e=>1-te(-7,3,e),ne=Math.PI/180,re=e=>[(e>>16)/255,(e>>8&255)/255,(e&255)/255],ie=(e,t,n)=>Math.min(n,Math.max(t,e)),ae=(e,t,n)=>{let r=ie((n-e)/(t-e),0,1);return r*r*(3-2*r)},oe=(e,t,n)=>e+(t-e)*n,se=(e,t,n)=>e.map((e,r)=>oe(e,t[r],n)),ce=[-15,0xa3b8ff,.42,2373246,658720,.72,.012,790304,1382968],le=[[22,0xffeecf,4.4,0xa6c8ff,0x9a8c7c,.72,.1,0xcfa878,0xf3ebdf],[45,0xfff6e2,4.1,0xb0d0ff,0x9c9284,.78,.12,0xcba678,0xf4efe6]],ue=[ce,[-9,0xa8a8cc,.3,2771112,1186360,.92,.02,1712192,2502751],[-5,0xe0a4b4,.5,3960024,1977436,1.22,.03,3817840,4872862],[-3.6,0xff9e8c,1.1,5669088,3686508,1.26,.04,5920892,8026286],[-2,0xffa47c,2.5,8427748,6444654,1.2,.05,8417422,0xb296c4],[.5,0xffb060,5,0x9a9cee,9464420,1.15,.07,0xb4897f,0xeab4ac],[4,0xffcc6c,8,0xa4a6f2,0xaa8468,1,.09,0xcb9a68,0xf6cfae],[10,0xffe0a4,6.3,0xa4b6f6,0xa0866a,.72,.08,0xd0a26c,0xf6dfc4],...le],de=[ce,[-9,9414894,.38,3101334,1186872,.95,.02,1582144,2373726],[-5,0x9fb4e8,.36,4881604,2766938,1.15,.04,3821170,5798566],[-2,0xffb8a8,1.6,8431856,5659264,1.3,.06,7895188,0xa8b2d0],[.5,0xffc4a0,4,9220858,7499912,1.12,.06,0xae9690,0xe4c6c2],[4,0xffd8ac,5.6,9354495,8682628,.92,.06,0xc9a580,0xf1ddcd],[10,0xffe8c8,5.4,0x9cc6ff,9471616,.78,.07,0xcfa97a,0xf3e8da],...le];function fe(e,t){let n=ie(t,e[0][0],e[e.length-1][0]),r=1;for(;r<e.length-1&&n>e[r][0];)r++;let i=e[r-1],a=e[r],o=(n-i[0])/(a[0]-i[0]),s=e=>oe(i[e],a[e],o),c=e=>se(re(i[e]),re(a[e]),o);return{key:c(1),keyI:s(2),sky:c(3),ground:c(4),skyI:s(5),ambI:s(6),table:c(7),fog:c(8)}}function pe(e,t){let n=ie(((t-160)%360+540)%360-180,-120,150);return{alt:ie(e*.8+17.5,16.5,50),az:152+70*Math.tanh(n/15)+.35*n}}function me(e){let t=((e-50)%360+540)%360-180;return{alt:44,az:157-98*Math.tanh(t/12)}}var he=({alt:e,az:t})=>[Math.sin(t*ne)*Math.cos(e*ne),Math.sin(e*ne),-Math.cos(t*ne)*Math.cos(e*ne)];function ge(e,t){let n=fe(ue,e),r=fe(de,e),i=1-ae(168,196,t),a=se(he(pe(e,t)),he(me(t)),1-ae(-7,-3,e)),o=Math.hypot(...a)||1;return{night:N(e),glow:1-ae(-6,3.5,e),dir:a.map(e=>e/o),key:se(n.key,r.key,i),keyI:oe(n.keyI,r.keyI,i),sky:se(n.sky,r.sky,i),ground:se(n.ground,r.ground,i),skyI:oe(n.skyI,r.skyI,i),ambI:oe(n.ambI,r.ambI,i),table:se(n.table,r.table,i),fog:se(n.fog,r.fog,i)}}var _e=420,ve=[[1523,3145,3380,4723],[-3495,3979,-2139,5128],[-2355,-1016,-1453,225]],ye=(e,t,n=0)=>ve.some(([r,i,a,o])=>e>r-n&&e<a+n&&t>i-n&&t<o+n),be=[[1400,3100,2100,4350],[-2300,3950,-2100,4440],[-2100,-900,-1400,300]],xe=[15,5,0],Se=(e,t,n)=>t>e[0]&&t<e[2]&&n>e[1]&&n<e[3];function Ce(e){let[t,n,r,i]=e.meta.box,a=(e,t,n)=>Math.min(Math.abs(e-t),Math.abs(e-n))<3,o=[];for(let[s]of e.water){if(Math.abs(Te(s))<4e5)continue;let e=Te(s)>0?-1:1;for(let c=0;c<s.length;c+=2){let l=(c+2)%s.length,[u,d,f,p]=[s[c],s[c+1],s[l],s[l+1]],m=Math.hypot(f-u,p-d);m<300||a(u,t,r)&&a(f,t,r)||a(d,n,i)&&a(p,n,i)||!ye(u,d)||!ye(f,p)||o.push([u,d,(f-u)/m,(p-d)/m,m,e])}}return(e,t)=>o.some(([n,r,i,a,o,s])=>{let c=(e-n)*i+(t-r)*a,l=(-(e-n)*a+(t-r)*i)*s;return c>-14&&c<o+14&&l>-5&&l<338})}var we=(e,t)=>be.some(n=>Se(n,e,t));function P(e){let[t,n,r,i]=e.meta.box,a=[];for(let[o]of e.water)if(!(Math.abs(Te(o))<4e5))for(let e=0;e<o.length;e+=2){let s=(e+2)%o.length,c=o[s]-o[e],l=o[s+1]-o[e+1],u=Math.hypot(c,l),d=(e,a)=>Math.min(Math.abs(e-t),Math.abs(e-r),Math.abs(a-n),Math.abs(a-i))<3;if(u<_e||d(o[e],o[e+1])&&d(o[s],o[s+1]))continue;let f=be.findIndex(t=>Se(t,o[e],o[e+1])&&Se(t,o[s],o[s+1]));f>=0&&a.push({x:o[e],y:o[e+1],ux:c/u,uy:l/u,len:u,z:f})}return a}var Te=e=>{let t=0;for(let n=0,r=e.length-2;n<e.length;r=n,n+=2)t+=e[r]*e[n+1]-e[n]*e[r+1];return t/2};function Ee(e){let t=P(e);return xe.flatMap((e,n)=>{let r=t.filter(e=>e.z===n).sort((e,t)=>t.len-e.len)[0];if(!r||!e)return[];let i=r.len*.06,a=r.len*.94;return Array.from({length:e},(t,n)=>{let o=e>1?i+(a-i)*n/(e-1):r.len/2;return{x:r.x+r.ux*o-r.uy*26,y:r.y+r.uy*o+r.ux*26,ux:r.ux,uy:r.uy}})})}var De={LEFT:0,MIDDLE:1,RIGHT:2,ROTATE:0,DOLLY:1,PAN:2},F={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},Oe=1e3,I=1001,L=1002,ke=1003,Ae=1004,R=1005,z=1006,je=1007,Me=1008,Ne=1009,Pe=1010,Fe=1011,Ie=1012,Le=1013,Re=1014,ze=1015,Be=1016,Ve=1017,He=1018,Ue=1020,We=35902,Ge=35899,Ke=1021,qe=1022,Je=1023,Ye=1026,Xe=1027,Ze=1028,Qe=1029,$e=1030,et=1031,tt=1033,nt=33776,rt=33777,it=33778,at=33779,ot=35840,st=35841,ct=35842,lt=35843,ut=36196,dt=37492,ft=37496,pt=37488,mt=37489,ht=37490,gt=37491,_t=37808,vt=37809,yt=37810,bt=37811,xt=37812,St=37813,Ct=37814,wt=37815,Tt=37816,Et=37817,Dt=37818,Ot=37819,kt=37820,At=37821,jt=36492,Mt=36494,Nt=36495,Pt=36283,Ft=36284,It=36285,Lt=36286,Rt=2300,zt=2301,Bt=2302,Vt=2303,Ht=2400,Ut=2401,Wt=2402,B=3200,Gt=`srgb`,Kt=`srgb-linear`,qt=`linear`,Jt=`srgb`,Yt=7680,Xt=35044,Zt=35048,Qt=2e3;function $t(e){for(let t=e.length-1;t>=0;--t)if(e[t]>=65535)return!0;return!1}function en(e){return ArrayBuffer.isView(e)&&!(e instanceof DataView)}function tn(e){return document.createElementNS(`http://www.w3.org/1999/xhtml`,e)}function nn(){let e=tn(`canvas`);return e.style.display=`block`,e}var rn={};function an(...e){let t=`THREE.`+e.shift();console.log(t,...e)}function on(e){let t=e[0];if(typeof t==`string`&&t.startsWith(`TSL:`)){let t=e[1];t&&t.isStackTrace?e[0]+=` `+t.getLocation():e[1]=`Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.`}return e}function V(...e){e=on(e);let t=`THREE.`+e.shift();{let n=e[0];n&&n.isStackTrace?console.warn(n.getError(t)):console.warn(t,...e)}}function H(...e){e=on(e);let t=`THREE.`+e.shift();{let n=e[0];n&&n.isStackTrace?console.error(n.getError(t)):console.error(t,...e)}}function sn(...e){let t=e.join(` `);t in rn||(rn[t]=!0,V(...e))}function cn(e,t,n){return new Promise(function(r,i){function a(){switch(e.clientWaitSync(t,e.SYNC_FLUSH_COMMANDS_BIT,0)){case e.WAIT_FAILED:i();break;case e.TIMEOUT_EXPIRED:setTimeout(a,n);break;default:r()}}setTimeout(a,n)})}var ln={0:0,2:6,4:4,3:5,1:1,6:2,7:7,5:3},un=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n!==void 0&&n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let r=n[e];if(r!==void 0){let e=r.indexOf(t);e!==-1&&r.splice(e,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let t=n.slice(0);for(let n=0,r=t.length;n<r;n++)t[n].call(this,e);e.target=null}}},dn=`00.01.02.03.04.05.06.07.08.09.0a.0b.0c.0d.0e.0f.10.11.12.13.14.15.16.17.18.19.1a.1b.1c.1d.1e.1f.20.21.22.23.24.25.26.27.28.29.2a.2b.2c.2d.2e.2f.30.31.32.33.34.35.36.37.38.39.3a.3b.3c.3d.3e.3f.40.41.42.43.44.45.46.47.48.49.4a.4b.4c.4d.4e.4f.50.51.52.53.54.55.56.57.58.59.5a.5b.5c.5d.5e.5f.60.61.62.63.64.65.66.67.68.69.6a.6b.6c.6d.6e.6f.70.71.72.73.74.75.76.77.78.79.7a.7b.7c.7d.7e.7f.80.81.82.83.84.85.86.87.88.89.8a.8b.8c.8d.8e.8f.90.91.92.93.94.95.96.97.98.99.9a.9b.9c.9d.9e.9f.a0.a1.a2.a3.a4.a5.a6.a7.a8.a9.aa.ab.ac.ad.ae.af.b0.b1.b2.b3.b4.b5.b6.b7.b8.b9.ba.bb.bc.bd.be.bf.c0.c1.c2.c3.c4.c5.c6.c7.c8.c9.ca.cb.cc.cd.ce.cf.d0.d1.d2.d3.d4.d5.d6.d7.d8.d9.da.db.dc.dd.de.df.e0.e1.e2.e3.e4.e5.e6.e7.e8.e9.ea.eb.ec.ed.ee.ef.f0.f1.f2.f3.f4.f5.f6.f7.f8.f9.fa.fb.fc.fd.fe.ff`.split(`.`),fn=1234567,pn=Math.PI/180,mn=180/Math.PI;function hn(){let e=Math.random()*0xffffffff|0,t=Math.random()*0xffffffff|0,n=Math.random()*0xffffffff|0,r=Math.random()*0xffffffff|0;return(dn[e&255]+dn[e>>8&255]+dn[e>>16&255]+dn[e>>24&255]+`-`+dn[t&255]+dn[t>>8&255]+`-`+dn[t>>16&15|64]+dn[t>>24&255]+`-`+dn[n&63|128]+dn[n>>8&255]+`-`+dn[n>>16&255]+dn[n>>24&255]+dn[r&255]+dn[r>>8&255]+dn[r>>16&255]+dn[r>>24&255]).toLowerCase()}function U(e,t,n){return Math.max(t,Math.min(n,e))}function gn(e,t){return(e%t+t)%t}function _n(e,t,n,r,i){return r+(e-t)*(i-r)/(n-t)}function vn(e,t,n){return e===t?0:(n-e)/(t-e)}function yn(e,t,n){return(1-n)*e+n*t}function bn(e,t,n,r){return yn(e,t,1-Math.exp(-n*r))}function xn(e,t=1){return t-Math.abs(gn(e,t*2)-t)}function Sn(e,t,n){return e<=t?0:e>=n?1:(e=(e-t)/(n-t),e*e*(3-2*e))}function Cn(e,t,n){return e<=t?0:e>=n?1:(e=(e-t)/(n-t),e*e*e*(e*(e*6-15)+10))}function wn(e,t){return e+Math.floor(Math.random()*(t-e+1))}function Tn(e,t){return e+Math.random()*(t-e)}function En(e){return e*(.5-Math.random())}function Dn(e){e!==void 0&&(fn=e);let t=fn+=0x6d2b79f5;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function On(e){return e*pn}function kn(e){return e*mn}function An(e){return e>0&&Number.isInteger(e)&&2**Math.round(Math.log2(e))===e}function jn(e){return 2**Math.ceil(Math.log(e)/Math.LN2)}function Mn(e){return 2**Math.floor(Math.log(e)/Math.LN2)}function Nn(e,t,n,r,i){let a=Math.cos,o=Math.sin,s=a(n/2),c=o(n/2),l=a((t+r)/2),u=o((t+r)/2),d=a((t-r)/2),f=o((t-r)/2),p=a((r-t)/2),m=o((r-t)/2);switch(i){case`XYX`:e.set(s*u,c*d,c*f,s*l);break;case`YZY`:e.set(c*f,s*u,c*d,s*l);break;case`ZXZ`:e.set(c*d,c*f,s*u,s*l);break;case`XZX`:e.set(s*u,c*m,c*p,s*l);break;case`YXY`:e.set(c*p,s*u,c*m,s*l);break;case`ZYZ`:e.set(c*m,c*p,s*u,s*l);break;default:V(`MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: `+i)}}function Pn(e){switch(e.constructor){case Uint32Array:return 0xffffffff;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 0x7fffffff;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Fn(e,t){if(t.constructor===Float32Array)return e;let n=Pn(t);if(n===void 0)throw Error(`THREE.MathUtils: Invalid component type.`);return Math.max(e/n,-1)}function In(e,t){if(t.constructor===Float32Array)return e;let n=Pn(t);if(n===void 0)throw Error(`THREE.MathUtils: Invalid component type.`);return Math.round(e*n)}var Ln={DEG2RAD:pn,RAD2DEG:mn,generateUUID:hn,clamp:U,euclideanModulo:gn,mapLinear:_n,inverseLerp:vn,lerp:yn,damp:bn,pingpong:xn,smoothstep:Sn,smootherstep:Cn,randInt:wn,randFloat:Tn,randFloatSpread:En,seededRandom:Dn,degToRad:On,radToDeg:kn,isPowerOfTwo:An,ceilPowerOfTwo:jn,floorPowerOfTwo:Mn,setQuaternionFromProperEuler:Nn,normalize:In,denormalize:Fn},W=class{static{this.prototype.isVector2=!0}constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw Error(`THREE.Vector2: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw Error(`THREE.Vector2: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6],this.y=r[1]*t+r[4]*n+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=U(this.x,e.x,t.x),this.y=U(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=U(this.x,e,t),this.y=U(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(U(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(U(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),r=Math.sin(t),i=this.x-e.x,a=this.y-e.y;return this.x=i*n-a*r+e.x,this.y=i*r+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Rn=class{constructor(e=0,t=0,n=0,r=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=r}static slerpFlat(e,t,n,r,i,a,o){let s=n[r+0],c=n[r+1],l=n[r+2],u=n[r+3],d=i[a+0],f=i[a+1],p=i[a+2],m=i[a+3];if(u!==m||s!==d||c!==f||l!==p){let e=s*d+c*f+l*p+u*m;e<0&&(d=-d,f=-f,p=-p,m=-m,e=-e);let t=1-o;if(e<.9995){let n=Math.acos(e),r=Math.sin(n);t=Math.sin(t*n)/r,o=Math.sin(o*n)/r,s=s*t+d*o,c=c*t+f*o,l=l*t+p*o,u=u*t+m*o}else{s=s*t+d*o,c=c*t+f*o,l=l*t+p*o,u=u*t+m*o;let e=1/Math.sqrt(s*s+c*c+l*l+u*u);s*=e,c*=e,l*=e,u*=e}}e[t]=s,e[t+1]=c,e[t+2]=l,e[t+3]=u}static multiplyQuaternionsFlat(e,t,n,r,i,a){let o=n[r],s=n[r+1],c=n[r+2],l=n[r+3],u=i[a],d=i[a+1],f=i[a+2],p=i[a+3];return e[t]=o*p+l*u+s*f-c*d,e[t+1]=s*p+l*d+c*u-o*f,e[t+2]=c*p+l*f+o*d-s*u,e[t+3]=l*p-o*u-s*d-c*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,r){return this._x=e,this._y=t,this._z=n,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,r=e._y,i=e._z,a=e._order,o=Math.cos,s=Math.sin,c=o(n/2),l=o(r/2),u=o(i/2),d=s(n/2),f=s(r/2),p=s(i/2);switch(a){case`XYZ`:this._x=d*l*u+c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u-d*f*p;break;case`YXZ`:this._x=d*l*u+c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u+d*f*p;break;case`ZXY`:this._x=d*l*u-c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u-d*f*p;break;case`ZYX`:this._x=d*l*u-c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u+d*f*p;break;case`YZX`:this._x=d*l*u+c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u-d*f*p;break;case`XZY`:this._x=d*l*u-c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u+d*f*p;break;default:V(`Quaternion: .setFromEuler() encountered an unknown order: `+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,r=Math.sin(n);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],r=t[4],i=t[8],a=t[1],o=t[5],s=t[9],c=t[2],l=t[6],u=t[10],d=n+o+u;if(d>0){let e=.5/Math.sqrt(d+1);this._w=.25/e,this._x=(l-s)*e,this._y=(i-c)*e,this._z=(a-r)*e}else if(n>o&&n>u){let e=2*Math.sqrt(1+n-o-u);this._w=(l-s)/e,this._x=.25*e,this._y=(r+a)/e,this._z=(i+c)/e}else if(o>u){let e=2*Math.sqrt(1+o-n-u);this._w=(i-c)/e,this._x=(r+a)/e,this._y=.25*e,this._z=(s+l)/e}else{let e=2*Math.sqrt(1+u-n-o);this._w=(a-r)/e,this._x=(i+c)/e,this._y=(s+l)/e,this._z=.25*e}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(U(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let r=Math.min(1,t/n);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x*=e,this._y*=e,this._z*=e,this._w*=e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,r=e._y,i=e._z,a=e._w,o=t._x,s=t._y,c=t._z,l=t._w;return this._x=n*l+a*o+r*c-i*s,this._y=r*l+a*s+i*o-n*c,this._z=i*l+a*c+n*s-r*o,this._w=a*l-n*o-r*s-i*c,this._onChangeCallback(),this}slerp(e,t){let n=e._x,r=e._y,i=e._z,a=e._w,o=this.dot(e);o<0&&(n=-n,r=-r,i=-i,a=-a,o=-o);let s=1-t;if(o<.9995){let e=Math.acos(o),c=Math.sin(e);s=Math.sin(s*e)/c,t=Math.sin(t*e)/c,this._x=this._x*s+n*t,this._y=this._y*s+r*t,this._z=this._z*s+i*t,this._w=this._w*s+a*t,this._onChangeCallback()}else this._x=this._x*s+n*t,this._y=this._y*s+r*t,this._z=this._z*s+i*t,this._w=this._w*s+a*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),r=Math.sqrt(1-n),i=Math.sqrt(n);return this.set(r*Math.sin(e),r*Math.cos(e),i*Math.sin(t),i*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},G=class{static{this.prototype.isVector3=!0}constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw Error(`THREE.Vector3: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw Error(`THREE.Vector3: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Bn.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Bn.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,r=this.z,i=e.elements;return this.x=i[0]*t+i[3]*n+i[6]*r,this.y=i[1]*t+i[4]*n+i[7]*r,this.z=i[2]*t+i[5]*n+i[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,i=e.elements,a=1/(i[3]*t+i[7]*n+i[11]*r+i[15]);return this.x=(i[0]*t+i[4]*n+i[8]*r+i[12])*a,this.y=(i[1]*t+i[5]*n+i[9]*r+i[13])*a,this.z=(i[2]*t+i[6]*n+i[10]*r+i[14])*a,this}applyQuaternion(e){let t=this.x,n=this.y,r=this.z,i=e.x,a=e.y,o=e.z,s=e.w,c=2*(a*r-o*n),l=2*(o*t-i*r),u=2*(i*n-a*t);return this.x=t+s*c+a*u-o*l,this.y=n+s*l+o*c-i*u,this.z=r+s*u+i*l-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,r=this.z,i=e.elements;return this.x=i[0]*t+i[4]*n+i[8]*r,this.y=i[1]*t+i[5]*n+i[9]*r,this.z=i[2]*t+i[6]*n+i[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=U(this.x,e.x,t.x),this.y=U(this.y,e.y,t.y),this.z=U(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=U(this.x,e,t),this.y=U(this.y,e,t),this.z=U(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(U(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,r=e.y,i=e.z,a=t.x,o=t.y,s=t.z;return this.x=r*s-i*o,this.y=i*a-n*s,this.z=n*o-r*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return zn.copy(this).projectOnVector(e),this.sub(zn)}reflect(e){return this.sub(zn.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(U(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,r=this.z-e.z;return t*t+n*n+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let r=Math.sin(t)*e;return this.x=r*Math.sin(n),this.y=Math.cos(t)*e,this.z=r*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=r,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},zn=new G,Bn=new Rn,K=class{static{this.prototype.isMatrix3=!0}constructor(e,t,n,r,i,a,o,s,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,r,i,a,o,s,c)}set(e,t,n,r,i,a,o,s,c){let l=this.elements;return l[0]=e,l[1]=r,l[2]=o,l[3]=t,l[4]=i,l[5]=s,l[6]=n,l[7]=a,l[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,i=this.elements,a=n[0],o=n[3],s=n[6],c=n[1],l=n[4],u=n[7],d=n[2],f=n[5],p=n[8],m=r[0],h=r[3],g=r[6],_=r[1],v=r[4],y=r[7],b=r[2],x=r[5],S=r[8];return i[0]=a*m+o*_+s*b,i[3]=a*h+o*v+s*x,i[6]=a*g+o*y+s*S,i[1]=c*m+l*_+u*b,i[4]=c*h+l*v+u*x,i[7]=c*g+l*y+u*S,i[2]=d*m+f*_+p*b,i[5]=d*h+f*v+p*x,i[8]=d*g+f*y+p*S,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8];return t*a*l-t*o*c-n*i*l+n*o*s+r*i*c-r*a*s}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8],u=l*a-o*c,d=o*s-l*i,f=c*i-a*s,p=t*u+n*d+r*f;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let m=1/p;return e[0]=u*m,e[1]=(r*c-l*n)*m,e[2]=(o*n-r*a)*m,e[3]=d*m,e[4]=(l*t-r*s)*m,e[5]=(r*i-o*t)*m,e[6]=f*m,e[7]=(n*s-c*t)*m,e[8]=(a*t-n*i)*m,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,r,i,a,o){let s=Math.cos(i),c=Math.sin(i);return this.set(n*s,n*c,-n*(s*a+c*o)+a+e,-r*c,r*s,-r*(-c*a+s*o)+o+t,0,0,1),this}scale(e,t){return sn(`Matrix3: .scale() is deprecated. Use .makeScale() instead.`),this.premultiply(Vn.makeScale(e,t)),this}rotate(e){return sn(`Matrix3: .rotate() is deprecated. Use .makeRotation() instead.`),this.premultiply(Vn.makeRotation(-e)),this}translate(e,t){return sn(`Matrix3: .translate() is deprecated. Use .makeTranslation() instead.`),this.premultiply(Vn.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let e=0;e<9;e++)if(t[e]!==n[e])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},Vn=new K,Hn=new K().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Un=new K().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Wn(){let e={enabled:!0,workingColorSpace:Kt,spaces:{},convert:function(e,t,n){return this.enabled===!1||t===n||!t||!n||(this.spaces[t].transfer===`srgb`&&(e.r=Kn(e.r),e.g=Kn(e.g),e.b=Kn(e.b)),this.spaces[t].primaries!==this.spaces[n].primaries&&(e.applyMatrix3(this.spaces[t].toXYZ),e.applyMatrix3(this.spaces[n].fromXYZ)),this.spaces[n].transfer===`srgb`&&(e.r=qn(e.r),e.g=qn(e.g),e.b=qn(e.b))),e},workingToColorSpace:function(e,t){return this.convert(e,this.workingColorSpace,t)},colorSpaceToWorking:function(e,t){return this.convert(e,t,this.workingColorSpace)},getPrimaries:function(e){return this.spaces[e].primaries},getTransfer:function(e){return e===``?qt:this.spaces[e].transfer},getToneMappingMode:function(e){return this.spaces[e].outputColorSpaceConfig.toneMappingMode||`standard`},getLuminanceCoefficients:function(e,t=this.workingColorSpace){return e.fromArray(this.spaces[t].luminanceCoefficients)},define:function(e){Object.assign(this.spaces,e)},_getMatrix:function(e,t,n){return e.copy(this.spaces[n].fromXYZ).multiply(this.spaces[t].toXYZ)},_getDrawingBufferColorSpace:function(e){return this.spaces[e].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(e=this.workingColorSpace){return this.spaces[e].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],n=[.2126,.7152,.0722],r=[.3127,.329];return e.define({[Kt]:{primaries:t,whitePoint:r,transfer:qt,toXYZ:Hn,fromXYZ:Un,luminanceCoefficients:n,workingColorSpaceConfig:{unpackColorSpace:Gt},outputColorSpaceConfig:{drawingBufferColorSpace:Gt}},[Gt]:{primaries:t,whitePoint:r,transfer:Jt,toXYZ:Hn,fromXYZ:Un,luminanceCoefficients:n,outputColorSpaceConfig:{drawingBufferColorSpace:Gt}}}),e}var Gn=Wn();function Kn(e){return e<.04045?e*.0773993808:(e*.9478672986+.0521327014)**2.4}function qn(e){return e<.0031308?e*12.92:1.055*e**.41666-.055}var Jn,Yn=class{static getDataURL(e,t=`image/png`){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>`u`)return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{Jn===void 0&&(Jn=tn(`canvas`)),Jn.width=e.width,Jn.height=e.height;let t=Jn.getContext(`2d`);e instanceof ImageData?t.putImageData(e,0,0):t.drawImage(e,0,0,e.width,e.height),n=Jn}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap){let t=tn(`canvas`);t.width=e.width,t.height=e.height;let n=t.getContext(`2d`);n.drawImage(e,0,0,e.width,e.height);let r=n.getImageData(0,0,e.width,e.height),i=r.data;for(let e=0;e<i.length;e++)i[e]=Kn(i[e]/255)*255;return n.putImageData(r,0,0),t}if(e.data){let t=e.data.slice(0);for(let e=0;e<t.length;e++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[e]=Math.floor(Kn(t[e]/255)*255):t[e]=Kn(t[e]);return{data:t,width:e.width,height:e.height}}return V(`ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied.`),e}},Xn=0,Zn=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Xn++}),this.uuid=hn(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<`u`&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<`u`&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t===null?e.set(0,0,0):e.set(t.width||0,t.height||0,t.depth||0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e==`string`;if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:``},r=this.data;if(r!==null){let e;if(Array.isArray(r)){e=[];for(let t=0,n=r.length;t<n;t++)r[t].isDataTexture?e.push(Qn(r[t].image)):e.push(Qn(r[t]))}else e=Qn(r);n.url=e}return t||(e.images[this.uuid]=n),n}};function Qn(e){return typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap?Yn.getDataURL(e):e.data?{data:Array.from(e.data),width:e.width,height:e.height,type:e.data.constructor.name}:(V(`Texture: Unable to serialize Texture.`),{})}var $n=0,er=new G,tr=class e extends un{constructor(t=e.DEFAULT_IMAGE,n=e.DEFAULT_MAPPING,r=I,i=I,a=z,o=Me,s=Je,c=Ne,l=e.DEFAULT_ANISOTROPY,u=``){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:$n++}),this.uuid=hn(),this.name=``,this.source=new Zn(t),this.mipmaps=[],this.mapping=n,this.channel=0,this.wrapS=r,this.wrapT=i,this.magFilter=a,this.minFilter=o,this.anisotropy=l,this.format=s,this.internalFormat=null,this.type=c,this.offset=new W(0,0),this.repeat=new W(1,1),this.center=new W(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new K,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(er).x}get height(){return this.source.getSize(er).y}get depth(){return this.source.getSize(er).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){V(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let r=this[t];r===void 0?V(`Texture.setValues(): property '${t}' does not exist.`):r&&n&&r.isVector2&&n.isVector2||r&&n&&r.isVector3&&n.isVector3||r&&n&&r.isMatrix3&&n.isMatrix3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e==`string`;if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:`Texture`,generator:`Texture.toJSON`},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:`dispose`})}transformUv(e){if(this.mapping!==300)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Oe:e.x-=Math.floor(e.x);break;case I:e.x=e.x<0?0:1;break;case L:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x-=Math.floor(e.x)}if(e.y<0||e.y>1)switch(this.wrapT){case Oe:e.y-=Math.floor(e.y);break;case I:e.y=e.y<0?0:1;break;case L:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y-=Math.floor(e.y)}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};tr.DEFAULT_IMAGE=null,tr.DEFAULT_MAPPING=300,tr.DEFAULT_ANISOTROPY=1;var nr=class{static{this.prototype.isVector4=!0}constructor(e=0,t=0,n=0,r=1){this.x=e,this.y=t,this.z=n,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,r){return this.x=e,this.y=t,this.z=n,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw Error(`THREE.Vector4: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw Error(`THREE.Vector4: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w===void 0?1:e.w,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,i=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*r+a[12]*i,this.y=a[1]*t+a[5]*n+a[9]*r+a[13]*i,this.z=a[2]*t+a[6]*n+a[10]*r+a[14]*i,this.w=a[3]*t+a[7]*n+a[11]*r+a[15]*i,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,r,i,a=.01,o=.1,s=e.elements,c=s[0],l=s[4],u=s[8],d=s[1],f=s[5],p=s[9],m=s[2],h=s[6],g=s[10];if(Math.abs(l-d)<a&&Math.abs(u-m)<a&&Math.abs(p-h)<a){if(Math.abs(l+d)<o&&Math.abs(u+m)<o&&Math.abs(p+h)<o&&Math.abs(c+f+g-3)<o)return this.set(1,0,0,0),this;t=Math.PI;let e=(c+1)/2,s=(f+1)/2,_=(g+1)/2,v=(l+d)/4,y=(u+m)/4,b=(p+h)/4;return e>s&&e>_?e<a?(n=0,r=.707106781,i=.707106781):(n=Math.sqrt(e),r=v/n,i=y/n):s>_?s<a?(n=.707106781,r=0,i=.707106781):(r=Math.sqrt(s),n=v/r,i=b/r):_<a?(n=.707106781,r=.707106781,i=0):(i=Math.sqrt(_),n=y/i,r=b/i),this.set(n,r,i,t),this}let _=Math.sqrt((h-p)*(h-p)+(u-m)*(u-m)+(d-l)*(d-l));return Math.abs(_)<.001&&(_=1),this.x=(h-p)/_,this.y=(u-m)/_,this.z=(d-l)/_,this.w=Math.acos((c+f+g-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=U(this.x,e.x,t.x),this.y=U(this.y,e.y,t.y),this.z=U(this.z,e.z,t.z),this.w=U(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=U(this.x,e,t),this.y=U(this.y,e,t),this.z=U(this.z,e,t),this.w=U(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(U(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},rr=class extends un{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:z,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new nr(0,0,e,t),this.scissorTest=!1,this.viewport=new nr(0,0,e,t),this.textures=[];let r=n.count;for(let i=0;i<r;i++)this.textures[i]=new tr({width:e,height:t,depth:n.depth}),this.textures[i].isRenderTargetTexture=!0,this.textures[i].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:z,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let e=0;e<this.textures.length;e++)this.textures[e].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let r=0,i=this.textures.length;r<i;r++)this.textures[r].image.width=e,this.textures[r].image.height=t,this.textures[r].image.depth=n,this.textures[r].isData3DTexture!==!0&&(this.textures[r].isArrayTexture=this.textures[r].image.depth>1);this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let n=Object.assign({},e.textures[t].image);this.textures[t].source=new Zn(n)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null){if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture}else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:`dispose`})}},ir=class extends rr{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},ar=class extends tr{constructor(e=null,t=1,n=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=ke,this.minFilter=ke,this.wrapR=I,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}},or=class extends tr{constructor(e=null,t=1,n=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=ke,this.minFilter=ke,this.wrapR=I,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}},sr=class e{static{this.prototype.isMatrix4=!0}constructor(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h)}set(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h){let g=this.elements;return g[0]=e,g[4]=t,g[8]=n,g[12]=r,g[1]=i,g[5]=a,g[9]=o,g[13]=s,g[2]=c,g[6]=l,g[10]=u,g[14]=d,g[3]=f,g[7]=p,g[11]=m,g[15]=h,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new e().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,n=e.elements,r=1/cr.setFromMatrixColumn(e,0).length(),i=1/cr.setFromMatrixColumn(e,1).length(),a=1/cr.setFromMatrixColumn(e,2).length();return t[0]=n[0]*r,t[1]=n[1]*r,t[2]=n[2]*r,t[3]=0,t[4]=n[4]*i,t[5]=n[5]*i,t[6]=n[6]*i,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,r=e.y,i=e.z,a=Math.cos(n),o=Math.sin(n),s=Math.cos(r),c=Math.sin(r),l=Math.cos(i),u=Math.sin(i);if(e.order===`XYZ`){let e=a*l,n=a*u,r=o*l,i=o*u;t[0]=s*l,t[4]=-s*u,t[8]=c,t[1]=n+r*c,t[5]=e-i*c,t[9]=-o*s,t[2]=i-e*c,t[6]=r+n*c,t[10]=a*s}else if(e.order===`YXZ`){let e=s*l,n=s*u,r=c*l,i=c*u;t[0]=e+i*o,t[4]=r*o-n,t[8]=a*c,t[1]=a*u,t[5]=a*l,t[9]=-o,t[2]=n*o-r,t[6]=i+e*o,t[10]=a*s}else if(e.order===`ZXY`){let e=s*l,n=s*u,r=c*l,i=c*u;t[0]=e-i*o,t[4]=-a*u,t[8]=r+n*o,t[1]=n+r*o,t[5]=a*l,t[9]=i-e*o,t[2]=-a*c,t[6]=o,t[10]=a*s}else if(e.order===`ZYX`){let e=a*l,n=a*u,r=o*l,i=o*u;t[0]=s*l,t[4]=r*c-n,t[8]=e*c+i,t[1]=s*u,t[5]=i*c+e,t[9]=n*c-r,t[2]=-c,t[6]=o*s,t[10]=a*s}else if(e.order===`YZX`){let e=a*s,n=a*c,r=o*s,i=o*c;t[0]=s*l,t[4]=i-e*u,t[8]=r*u+n,t[1]=u,t[5]=a*l,t[9]=-o*l,t[2]=-c*l,t[6]=n*u+r,t[10]=e-i*u}else if(e.order===`XZY`){let e=a*s,n=a*c,r=o*s,i=o*c;t[0]=s*l,t[4]=-u,t[8]=c*l,t[1]=e*u+i,t[5]=a*l,t[9]=n*u-r,t[2]=r*u-n,t[6]=o*l,t[10]=i*u+e}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(ur,e,dr)}lookAt(e,t,n){let r=this.elements;return mr.subVectors(e,t),mr.lengthSq()===0&&(mr.z=1),mr.normalize(),fr.crossVectors(n,mr),fr.lengthSq()===0&&(Math.abs(n.z)===1?mr.x+=1e-4:mr.z+=1e-4,mr.normalize(),fr.crossVectors(n,mr)),fr.normalize(),pr.crossVectors(mr,fr),r[0]=fr.x,r[4]=pr.x,r[8]=mr.x,r[1]=fr.y,r[5]=pr.y,r[9]=mr.y,r[2]=fr.z,r[6]=pr.z,r[10]=mr.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,i=this.elements,a=n[0],o=n[4],s=n[8],c=n[12],l=n[1],u=n[5],d=n[9],f=n[13],p=n[2],m=n[6],h=n[10],g=n[14],_=n[3],v=n[7],y=n[11],b=n[15],x=r[0],S=r[4],C=r[8],w=r[12],T=r[1],E=r[5],D=r[9],O=r[13],k=r[2],A=r[6],j=r[10],ee=r[14],M=r[3],te=r[7],N=r[11],ne=r[15];return i[0]=a*x+o*T+s*k+c*M,i[4]=a*S+o*E+s*A+c*te,i[8]=a*C+o*D+s*j+c*N,i[12]=a*w+o*O+s*ee+c*ne,i[1]=l*x+u*T+d*k+f*M,i[5]=l*S+u*E+d*A+f*te,i[9]=l*C+u*D+d*j+f*N,i[13]=l*w+u*O+d*ee+f*ne,i[2]=p*x+m*T+h*k+g*M,i[6]=p*S+m*E+h*A+g*te,i[10]=p*C+m*D+h*j+g*N,i[14]=p*w+m*O+h*ee+g*ne,i[3]=_*x+v*T+y*k+b*M,i[7]=_*S+v*E+y*A+b*te,i[11]=_*C+v*D+y*j+b*N,i[15]=_*w+v*O+y*ee+b*ne,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],r=e[8],i=e[12],a=e[1],o=e[5],s=e[9],c=e[13],l=e[2],u=e[6],d=e[10],f=e[14],p=e[3],m=e[7],h=e[11],g=e[15],_=s*f-c*d,v=o*f-c*u,y=o*d-s*u,b=a*f-c*l,x=a*d-s*l,S=a*u-o*l;return t*(m*_-h*v+g*y)-n*(p*_-h*b+g*x)+r*(p*v-m*b+g*S)-i*(p*y-m*x+h*S)}determinantAffine(){let e=this.elements,t=e[0],n=e[4],r=e[8],i=e[1],a=e[5],o=e[9],s=e[2],c=e[6],l=e[10];return t*(a*l-o*c)-n*(i*l-o*s)+r*(i*c-a*s)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=t,r[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8],u=e[9],d=e[10],f=e[11],p=e[12],m=e[13],h=e[14],g=e[15],_=t*o-n*a,v=t*s-r*a,y=t*c-i*a,b=n*s-r*o,x=n*c-i*o,S=r*c-i*s,C=l*m-u*p,w=l*h-d*p,T=l*g-f*p,E=u*h-d*m,D=u*g-f*m,O=d*g-f*h,k=_*O-v*D+y*E+b*T-x*w+S*C;if(k===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let A=1/k;return e[0]=(o*O-s*D+c*E)*A,e[1]=(r*D-n*O-i*E)*A,e[2]=(m*S-h*x+g*b)*A,e[3]=(d*x-u*S-f*b)*A,e[4]=(s*T-a*O-c*w)*A,e[5]=(t*O-r*T+i*w)*A,e[6]=(h*y-p*S-g*v)*A,e[7]=(l*S-d*y+f*v)*A,e[8]=(a*D-o*T+c*C)*A,e[9]=(n*T-t*D-i*C)*A,e[10]=(p*x-m*y+g*_)*A,e[11]=(u*y-l*x-f*_)*A,e[12]=(o*w-a*E-s*C)*A,e[13]=(t*E-n*w+r*C)*A,e[14]=(m*v-p*b-h*_)*A,e[15]=(l*b-u*v+d*_)*A,this}scale(e){let t=this.elements,n=e.x,r=e.y,i=e.z;return t[0]*=n,t[4]*=r,t[8]*=i,t[1]*=n,t[5]*=r,t[9]*=i,t[2]*=n,t[6]*=r,t[10]*=i,t[3]*=n,t[7]*=r,t[11]*=i,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,r))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),r=Math.sin(t),i=1-n,a=e.x,o=e.y,s=e.z,c=i*a,l=i*o;return this.set(c*a+n,c*o-r*s,c*s+r*o,0,c*o+r*s,l*o+n,l*s-r*a,0,c*s-r*o,l*s+r*a,i*s*s+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,r,i,a){return this.set(1,n,i,0,e,1,a,0,t,r,1,0,0,0,0,1),this}compose(e,t,n){let r=this.elements,i=t._x,a=t._y,o=t._z,s=t._w,c=i+i,l=a+a,u=o+o,d=i*c,f=i*l,p=i*u,m=a*l,h=a*u,g=o*u,_=s*c,v=s*l,y=s*u,b=n.x,x=n.y,S=n.z;return r[0]=(1-(m+g))*b,r[1]=(f+y)*b,r[2]=(p-v)*b,r[3]=0,r[4]=(f-y)*x,r[5]=(1-(d+g))*x,r[6]=(h+_)*x,r[7]=0,r[8]=(p+v)*S,r[9]=(h-_)*S,r[10]=(1-(d+m))*S,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,t,n){let r=this.elements;e.x=r[12],e.y=r[13],e.z=r[14];let i=this.determinantAffine();if(i===0)return n.set(1,1,1),t.identity(),this;let a=cr.set(r[0],r[1],r[2]).length(),o=cr.set(r[4],r[5],r[6]).length(),s=cr.set(r[8],r[9],r[10]).length();i<0&&(a=-a),lr.copy(this);let c=1/a,l=1/o,u=1/s;return lr.elements[0]*=c,lr.elements[1]*=c,lr.elements[2]*=c,lr.elements[4]*=l,lr.elements[5]*=l,lr.elements[6]*=l,lr.elements[8]*=u,lr.elements[9]*=u,lr.elements[10]*=u,t.setFromRotationMatrix(lr),n.x=a,n.y=o,n.z=s,this}makePerspective(e,t,n,r,i,a,o=Qt,s=!1){let c=this.elements,l=2*i/(t-e),u=2*i/(n-r),d=(t+e)/(t-e),f=(n+r)/(n-r),p,m;if(s)p=i/(a-i),m=a*i/(a-i);else if(o===2e3)p=-(a+i)/(a-i),m=-2*a*i/(a-i);else if(o===2001)p=-a/(a-i),m=-a*i/(a-i);else throw Error(`THREE.Matrix4.makePerspective(): Invalid coordinate system: `+o);return c[0]=l,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=u,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=m,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,r,i,a,o=Qt,s=!1){let c=this.elements,l=2/(t-e),u=2/(n-r),d=-(t+e)/(t-e),f=-(n+r)/(n-r),p,m;if(s)p=1/(a-i),m=a/(a-i);else if(o===2e3)p=-2/(a-i),m=-(a+i)/(a-i);else if(o===2001)p=-1/(a-i),m=-i/(a-i);else throw Error(`THREE.Matrix4.makeOrthographic(): Invalid coordinate system: `+o);return c[0]=l,c[4]=0,c[8]=0,c[12]=d,c[1]=0,c[5]=u,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=p,c[14]=m,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let e=0;e<16;e++)if(t[e]!==n[e])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},cr=new G,lr=new sr,ur=new G(0,0,0),dr=new G(1,1,1),fr=new G,pr=new G,mr=new G,hr=new sr,gr=new Rn,_r=class e{constructor(t=0,n=0,r=0,i=e.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=n,this._z=r,this._order=i}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,r=this._order){return this._x=e,this._y=t,this._z=n,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let r=e.elements,i=r[0],a=r[4],o=r[8],s=r[1],c=r[5],l=r[9],u=r[2],d=r[6],f=r[10];switch(t){case`XYZ`:this._y=Math.asin(U(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-l,f),this._z=Math.atan2(-a,i)):(this._x=Math.atan2(d,c),this._z=0);break;case`YXZ`:this._x=Math.asin(-U(l,-1,1)),Math.abs(l)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(s,c)):(this._y=Math.atan2(-u,i),this._z=0);break;case`ZXY`:this._x=Math.asin(U(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(s,i));break;case`ZYX`:this._y=Math.asin(-U(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(s,i)):(this._x=0,this._z=Math.atan2(-a,c));break;case`YZX`:this._z=Math.asin(U(s,-1,1)),Math.abs(s)<.9999999?(this._x=Math.atan2(-l,c),this._y=Math.atan2(-u,i)):(this._x=0,this._y=Math.atan2(o,f));break;case`XZY`:this._z=Math.asin(-U(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(o,i)):(this._x=Math.atan2(-l,f),this._y=0);break;default:V(`Euler: .setFromRotationMatrix() encountered an unknown order: `+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return hr.makeRotationFromQuaternion(e),this.setFromRotationMatrix(hr,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return gr.setFromEuler(this),this.setFromQuaternion(gr,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};_r.DEFAULT_ORDER=`XYZ`;var vr=class{constructor(){this.mask=1}set(e){this.mask=1<<e>>>0}enable(e){this.mask|=1<<e}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e}disable(e){this.mask&=~(1<<e)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return!!(this.mask&1<<e)}},yr=0,br=new G,xr=new Rn,Sr=new sr,Cr=new G,wr=new G,Tr=new G,Er=new Rn,Dr=new G(1,0,0),Or=new G(0,1,0),kr=new G(0,0,1),Ar={type:`added`},jr={type:`removed`},Mr={type:`childadded`,child:null},Nr={type:`childremoved`,child:null},Pr=class e extends un{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:yr++}),this.uuid=hn(),this.name=``,this.type=`Object3D`,this.parent=null,this.children=[],this.up=e.DEFAULT_UP.clone();let t=new G,n=new _r,r=new Rn,i=new G(1,1,1);function a(){r.setFromEuler(n,!1)}function o(){n.setFromQuaternion(r,void 0,!1)}n._onChange(a),r._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:n},quaternion:{configurable:!0,enumerable:!0,value:r},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new sr},normalMatrix:{value:new K}}),this.matrix=new sr,this.matrixWorld=new sr,this.matrixAutoUpdate=e.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=e.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new vr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return xr.setFromAxisAngle(e,t),this.quaternion.multiply(xr),this}rotateOnWorldAxis(e,t){return xr.setFromAxisAngle(e,t),this.quaternion.premultiply(xr),this}rotateX(e){return this.rotateOnAxis(Dr,e)}rotateY(e){return this.rotateOnAxis(Or,e)}rotateZ(e){return this.rotateOnAxis(kr,e)}translateOnAxis(e,t){return br.copy(e).applyQuaternion(this.quaternion),this.position.add(br.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Dr,e)}translateY(e){return this.translateOnAxis(Or,e)}translateZ(e){return this.translateOnAxis(kr,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Sr.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?Cr.copy(e):Cr.set(e,t,n);let r=this.parent;this.updateWorldMatrix(!0,!1),wr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Sr.lookAt(wr,Cr,this.up):Sr.lookAt(Cr,wr,this.up),this.quaternion.setFromRotationMatrix(Sr),r&&(Sr.extractRotation(r.matrixWorld),xr.setFromRotationMatrix(Sr),this.quaternion.premultiply(xr.invert()))}add(e){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return e===this?(H(`Object3D.add: object can't be added as a child of itself.`,e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Ar),Mr.child=e,this.dispatchEvent(Mr),Mr.child=null):H(`Object3D.add: object not an instance of THREE.Object3D.`,e),this)}remove(e){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.remove(arguments[e]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(jr),Nr.child=e,this.dispatchEvent(Nr),Nr.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Sr.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Sr.multiply(e.parent.matrixWorld)),e.applyMatrix4(Sr),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Ar),Mr.child=e,this.dispatchEvent(Mr),Mr.child=null,this}getObjectById(e){return this.getObjectByProperty(`id`,e)}getObjectByName(e){return this.getObjectByProperty(`name`,e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,r=this.children.length;n<r;n++){let r=this.children[n].getObjectByProperty(e,t);if(r!==void 0)return r}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let r=this.children;for(let i=0,a=r.length;i<a;i++)r[i].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(wr,e,Tr),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(wr,Er,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,n=e.y,r=e.z,i=this.matrix.elements;i[12]+=t-i[0]*t-i[4]*n-i[8]*r,i[13]+=n-i[1]*t-i[5]*n-i[9]*r,i[14]+=r-i[2]*t-i[6]*n-i[10]*r}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){let r=this.parent;if(e===!0&&r!==null&&r.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){let e=this.children;for(let t=0,r=e.length;t<r;t++)e[t].updateWorldMatrix(!1,!0,n)}}toJSON(e){let t=e===void 0||typeof e==`string`,n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:`Object`,generator:`Object3D.toJSON`});let r={};r.uuid=this.uuid,r.type=this.type,r.name=this.name,r.castShadow=this.castShadow,r.receiveShadow=this.receiveShadow,r.visible=this.visible,r.frustumCulled=this.frustumCulled,r.renderOrder=this.renderOrder,r.static=this.static,r.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.pivot!==null&&(r.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(r.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(r.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(r.type=`InstancedMesh`,r.count=this.count,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(r.type=`BatchedMesh`,r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.geometryInfo=this._geometryInfo.map(e=>({...e,boundingBox:e.boundingBox?e.boundingBox.toJSON():void 0,boundingSphere:e.boundingSphere?e.boundingSphere.toJSON():void 0})),r.instanceInfo=this._instanceInfo.map(e=>({...e})),r.availableInstanceIds=this._availableInstanceIds.slice(),r.availableGeometryIds=this._availableGeometryIds.slice(),r.nextIndexStart=this._nextIndexStart,r.nextVertexStart=this._nextVertexStart,r.geometryCount=this._geometryCount,r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.matricesTexture=this._matricesTexture.toJSON(e),r.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(r.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(r.boundingBox=this.boundingBox.toJSON()));function i(t,n){return t[n.uuid]===void 0&&(t[n.uuid]=n.toJSON(e)),n.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=i(e.geometries,this.geometry);let t=this.geometry.parameters;if(t!==void 0&&t.shapes!==void 0){let n=t.shapes;if(Array.isArray(n))for(let t=0,r=n.length;t<r;t++){let r=n[t];i(e.shapes,r)}else i(e.shapes,n)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(i(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0){if(Array.isArray(this.material)){let t=[];for(let n=0,r=this.material.length;n<r;n++)t.push(i(e.materials,this.material[n]));r.material=t}else r.material=i(e.materials,this.material)}if(this.children.length>0){r.children=[];for(let t=0;t<this.children.length;t++)r.children.push(this.children[t].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let t=0;t<this.animations.length;t++){let n=this.animations[t];r.animations.push(i(e.animations,n))}}if(t){let t=a(e.geometries),r=a(e.materials),i=a(e.textures),o=a(e.images),s=a(e.shapes),c=a(e.skeletons),l=a(e.animations),u=a(e.nodes);t.length>0&&(n.geometries=t),r.length>0&&(n.materials=r),i.length>0&&(n.textures=i),o.length>0&&(n.images=o),s.length>0&&(n.shapes=s),c.length>0&&(n.skeletons=c),l.length>0&&(n.animations=l),u.length>0&&(n.nodes=u)}return n.object=r,n;function a(e){let t=[];for(let n in e){let r=e[n];delete r.metadata,t.push(r)}return t}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot===null?null:e.pivot.clone(),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let t=0;t<e.children.length;t++){let n=e.children[t];this.add(n.clone())}return this}dispose(){this.dispatchEvent({type:`dispose`})}};Pr.DEFAULT_UP=new G(0,1,0),Pr.DEFAULT_MATRIX_AUTO_UPDATE=!0,Pr.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Fr=class extends Pr{constructor(){super(),this.isGroup=!0,this.type=`Group`}},Ir={type:`move`},Lr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Fr,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Fr,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new G,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new G),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Fr,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new G,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new G,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:`connected`,data:e}),this}disconnect(e){return this.dispatchEvent({type:`disconnected`,data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let r=null,i=null,a=null,o=this._targetRay,s=this._grip,c=this._hand;if(e&&t.session.visibilityState!==`visible-blurred`){if(c&&e.hand){a=!0;for(let r of e.hand.values()){let e=t.getJointPose(r,n),i=this._getHandJoint(c,r);e!==null&&(i.matrix.fromArray(e.transform.matrix),i.matrix.decompose(i.position,i.quaternion,i.scale),i.matrixWorldNeedsUpdate=!0,i.jointRadius=e.radius),i.visible=e!==null}let r=c.joints[`index-finger-tip`],i=c.joints[`thumb-tip`],o=r.position.distanceTo(i.position);c.inputState.pinching&&o>.025?(c.inputState.pinching=!1,this.dispatchEvent({type:`pinchend`,handedness:e.handedness,target:this})):!c.inputState.pinching&&o<=.015&&(c.inputState.pinching=!0,this.dispatchEvent({type:`pinchstart`,handedness:e.handedness,target:this}))}else s!==null&&e.gripSpace&&(i=t.getPose(e.gripSpace,n),i!==null&&(s.matrix.fromArray(i.transform.matrix),s.matrix.decompose(s.position,s.quaternion,s.scale),s.matrixWorldNeedsUpdate=!0,i.linearVelocity?(s.hasLinearVelocity=!0,s.linearVelocity.copy(i.linearVelocity)):s.hasLinearVelocity=!1,i.angularVelocity?(s.hasAngularVelocity=!0,s.angularVelocity.copy(i.angularVelocity)):s.hasAngularVelocity=!1,s.eventsEnabled&&s.dispatchEvent({type:`gripUpdated`,data:e,target:this})));o!==null&&(r=t.getPose(e.targetRaySpace,n),r===null&&i!==null&&(r=i),r!==null&&(o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,r.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(r.linearVelocity)):o.hasLinearVelocity=!1,r.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(r.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(Ir)))}return o!==null&&(o.visible=r!==null),s!==null&&(s.visible=i!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new Fr;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},Rr={aliceblue:0xf0f8ff,antiquewhite:0xfaebd7,aqua:65535,aquamarine:8388564,azure:0xf0ffff,beige:0xf5f5dc,bisque:0xffe4c4,black:0,blanchedalmond:0xffebcd,blue:255,blueviolet:9055202,brown:0xa52a2a,burlywood:0xdeb887,cadetblue:6266528,chartreuse:8388352,chocolate:0xd2691e,coral:0xff7f50,cornflowerblue:6591981,cornsilk:0xfff8dc,crimson:0xdc143c,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:0xb8860b,darkgray:0xa9a9a9,darkgreen:25600,darkgrey:0xa9a9a9,darkkhaki:0xbdb76b,darkmagenta:9109643,darkolivegreen:5597999,darkorange:0xff8c00,darkorchid:0x9932cc,darkred:9109504,darksalmon:0xe9967a,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:0xff1493,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:0xb22222,floralwhite:0xfffaf0,forestgreen:2263842,fuchsia:0xff00ff,gainsboro:0xdcdcdc,ghostwhite:0xf8f8ff,gold:0xffd700,goldenrod:0xdaa520,gray:8421504,green:32768,greenyellow:0xadff2f,grey:8421504,honeydew:0xf0fff0,hotpink:0xff69b4,indianred:0xcd5c5c,indigo:4915330,ivory:0xfffff0,khaki:0xf0e68c,lavender:0xe6e6fa,lavenderblush:0xfff0f5,lawngreen:8190976,lemonchiffon:0xfffacd,lightblue:0xadd8e6,lightcoral:0xf08080,lightcyan:0xe0ffff,lightgoldenrodyellow:0xfafad2,lightgray:0xd3d3d3,lightgreen:9498256,lightgrey:0xd3d3d3,lightpink:0xffb6c1,lightsalmon:0xffa07a,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:0xb0c4de,lightyellow:0xffffe0,lime:65280,limegreen:3329330,linen:0xfaf0e6,magenta:0xff00ff,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:0xba55d3,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:0xc71585,midnightblue:1644912,mintcream:0xf5fffa,mistyrose:0xffe4e1,moccasin:0xffe4b5,navajowhite:0xffdead,navy:128,oldlace:0xfdf5e6,olive:8421376,olivedrab:7048739,orange:0xffa500,orangered:0xff4500,orchid:0xda70d6,palegoldenrod:0xeee8aa,palegreen:0x98fb98,paleturquoise:0xafeeee,palevioletred:0xdb7093,papayawhip:0xffefd5,peachpuff:0xffdab9,peru:0xcd853f,pink:0xffc0cb,plum:0xdda0dd,powderblue:0xb0e0e6,purple:8388736,rebeccapurple:6697881,red:0xff0000,rosybrown:0xbc8f8f,royalblue:4286945,saddlebrown:9127187,salmon:0xfa8072,sandybrown:0xf4a460,seagreen:3050327,seashell:0xfff5ee,sienna:0xa0522d,silver:0xc0c0c0,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:0xfffafa,springgreen:65407,steelblue:4620980,tan:0xd2b48c,teal:32896,thistle:0xd8bfd8,tomato:0xff6347,turquoise:4251856,violet:0xee82ee,wheat:0xf5deb3,white:0xffffff,whitesmoke:0xf5f5f5,yellow:0xffff00,yellowgreen:0x9acd32},zr={h:0,s:0,l:0},Br={h:0,s:0,l:0};function Vr(e,t,n){return n<0&&(n+=1),n>1&&--n,n<1/6?e+(t-e)*6*n:n<.5?t:n<2/3?e+(t-e)*6*(2/3-n):e}var q=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let t=e;t&&t.isColor?this.copy(t):typeof t==`number`?this.setHex(t):typeof t==`string`&&this.setStyle(t)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Gt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,Gn.colorSpaceToWorking(this,t),this}setRGB(e,t,n,r=Gn.workingColorSpace){return this.r=e,this.g=t,this.b=n,Gn.colorSpaceToWorking(this,r),this}setHSL(e,t,n,r=Gn.workingColorSpace){if(e=gn(e,1),t=U(t,0,1),n=U(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,i=2*n-r;this.r=Vr(i,r,e+1/3),this.g=Vr(i,r,e),this.b=Vr(i,r,e-1/3)}return Gn.colorSpaceToWorking(this,r),this}setStyle(e,t=Gt){function n(t){t!==void 0&&parseFloat(t)<1&&V(`Color: Alpha component of `+e+` will be ignored.`)}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let i,a=r[1],o=r[2];switch(a){case`rgb`:case`rgba`:if(i=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(i[4]),this.setRGB(Math.min(255,parseInt(i[1],10))/255,Math.min(255,parseInt(i[2],10))/255,Math.min(255,parseInt(i[3],10))/255,t);if(i=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(i[4]),this.setRGB(Math.min(100,parseFloat(i[1]))/100,Math.min(100,parseFloat(i[2]))/100,Math.min(100,parseFloat(i[3]))/100,t);break;case`hsl`:case`hsla`:if(i=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(i[4]),this.setHSL(parseFloat(i[1])/360,parseFloat(i[2])/100,parseFloat(i[3])/100,t);break;default:V(`Color: Unknown color model `+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){let n=r[1],i=n.length;if(i===3)return this.setRGB(parseInt(n.charAt(0),16)/15,parseInt(n.charAt(1),16)/15,parseInt(n.charAt(2),16)/15,t);if(i===6)return this.setHex(parseInt(n,16),t);V(`Color: Invalid hex color `+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Gt){let n=Rr[e.toLowerCase()];return n===void 0?V(`Color: Unknown color `+e):this.setHex(n,t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Kn(e.r),this.g=Kn(e.g),this.b=Kn(e.b),this}copyLinearToSRGB(e){return this.r=qn(e.r),this.g=qn(e.g),this.b=qn(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Gt){return Gn.workingToColorSpace(Hr.copy(this),e),Math.round(U(Hr.r*255,0,255))*65536+Math.round(U(Hr.g*255,0,255))*256+Math.round(U(Hr.b*255,0,255))}getHexString(e=Gt){return(`000000`+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=Gn.workingColorSpace){Gn.workingToColorSpace(Hr.copy(this),t);let n=Hr.r,r=Hr.g,i=Hr.b,a=Math.max(n,r,i),o=Math.min(n,r,i),s,c,l=(o+a)/2;if(o===a)s=0,c=0;else{let e=a-o;switch(c=l<=.5?e/(a+o):e/(2-a-o),a){case n:s=(r-i)/e+(r<i?6:0);break;case r:s=(i-n)/e+2;break;case i:s=(n-r)/e+4}s/=6}return e.h=s,e.s=c,e.l=l,e}getRGB(e,t=Gn.workingColorSpace){return Gn.workingToColorSpace(Hr.copy(this),t),e.r=Hr.r,e.g=Hr.g,e.b=Hr.b,e}getStyle(e=Gt){Gn.workingToColorSpace(Hr.copy(this),e);let t=Hr.r,n=Hr.g,r=Hr.b;return e===`srgb`?`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(r*255)})`:`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${r.toFixed(3)})`}offsetHSL(e,t,n){return this.getHSL(zr),this.setHSL(zr.h+e,zr.s+t,zr.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(zr),e.getHSL(Br);let n=yn(zr.h,Br.h,t),r=yn(zr.s,Br.s,t),i=yn(zr.l,Br.l,t);return this.setHSL(n,r,i),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,r=this.b,i=e.elements;return this.r=i[0]*t+i[3]*n+i[6]*r,this.g=i[1]*t+i[4]*n+i[7]*r,this.b=i[2]*t+i[5]*n+i[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Hr=new q;q.NAMES=Rr;var Ur=class extends Pr{constructor(){super(),this.isScene=!0,this.type=`Scene`,this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new _r,this.environmentIntensity=1,this.environmentRotation=new _r,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`,{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background===null?null:e.background.clone(),this.environment=e.environment===null?null:e.environment.clone(),this.fog=e.fog===null?null:e.fog.clone(),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial===null?null:e.overrideMaterial.clone(),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},Wr=new G,Gr=new G,Kr=new G,qr=new G,Jr=new G,Yr=new G,Xr=new G,Zr=new G,Qr=new G,$r=new G,ei=new nr,ti=new nr,ni=new nr,ri=class e{constructor(e=new G,t=new G,n=new G){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,r){r.subVectors(n,t),Wr.subVectors(e,t),r.cross(Wr);let i=r.lengthSq();return i>0?r.multiplyScalar(1/Math.sqrt(i)):r.set(0,0,0)}static getBarycoord(e,t,n,r,i){Wr.subVectors(r,t),Gr.subVectors(n,t),Kr.subVectors(e,t);let a=Wr.dot(Wr),o=Wr.dot(Gr),s=Wr.dot(Kr),c=Gr.dot(Gr),l=Gr.dot(Kr),u=a*c-o*o;if(u===0)return i.set(0,0,0),null;let d=1/u,f=(c*s-o*l)*d,p=(a*l-o*s)*d;return i.set(1-f-p,p,f)}static containsPoint(e,t,n,r){return this.getBarycoord(e,t,n,r,qr)!==null&&qr.x>=0&&qr.y>=0&&qr.x+qr.y<=1}static getInterpolation(e,t,n,r,i,a,o,s){return this.getBarycoord(e,t,n,r,qr)===null?(s.x=0,s.y=0,`z`in s&&(s.z=0),`w`in s&&(s.w=0),null):(s.setScalar(0),s.addScaledVector(i,qr.x),s.addScaledVector(a,qr.y),s.addScaledVector(o,qr.z),s)}static getInterpolatedAttribute(e,t,n,r,i,a){return ei.setScalar(0),ti.setScalar(0),ni.setScalar(0),ei.fromBufferAttribute(e,t),ti.fromBufferAttribute(e,n),ni.fromBufferAttribute(e,r),a.setScalar(0),a.addScaledVector(ei,i.x),a.addScaledVector(ti,i.y),a.addScaledVector(ni,i.z),a}static isFrontFacing(e,t,n,r){return Wr.subVectors(n,t),Gr.subVectors(e,t),Wr.cross(Gr).dot(r)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,r){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,t,n,r){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Wr.subVectors(this.c,this.b),Gr.subVectors(this.a,this.b),Wr.cross(Gr).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return e.getNormal(this.a,this.b,this.c,t)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,n){return e.getBarycoord(t,this.a,this.b,this.c,n)}getInterpolation(t,n,r,i,a){return e.getInterpolation(t,this.a,this.b,this.c,n,r,i,a)}containsPoint(t){return e.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return e.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,r=this.b,i=this.c,a,o;Jr.subVectors(r,n),Yr.subVectors(i,n),Zr.subVectors(e,n);let s=Jr.dot(Zr),c=Yr.dot(Zr);if(s<=0&&c<=0)return t.copy(n);Qr.subVectors(e,r);let l=Jr.dot(Qr),u=Yr.dot(Qr);if(l>=0&&u<=l)return t.copy(r);let d=s*u-l*c;if(d<=0&&s>=0&&l<=0&&s-l>0)return a=s/(s-l),t.copy(n).addScaledVector(Jr,a);$r.subVectors(e,i);let f=Jr.dot($r),p=Yr.dot($r);if(p>=0&&f<=p)return t.copy(i);let m=f*c-s*p;if(m<=0&&c>=0&&p<=0)return o=c/(c-p),t.copy(n).addScaledVector(Yr,o);let h=l*p-f*u;if(h<=0&&u-l>=0&&f-p>=0)return Xr.subVectors(i,r),o=(u-l)/(u-l+(f-p)),t.copy(r).addScaledVector(Xr,o);let g=1/(h+m+d);return a=m*g,o=d*g,t.copy(n).addScaledVector(Jr,a).addScaledVector(Yr,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},ii=class{constructor(e=new G(1/0,1/0,1/0),t=new G(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(oi.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(oi.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=oi.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute(`position`);if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let t=0,n=r.count;t<n;t++)e.isMesh===!0?e.getVertexPosition(t,oi):oi.fromBufferAttribute(r,t),oi.applyMatrix4(e.matrixWorld),this.expandByPoint(oi);else e.boundingBox===void 0?(n.boundingBox===null&&n.computeBoundingBox(),si.copy(n.boundingBox)):(e.boundingBox===null&&e.computeBoundingBox(),si.copy(e.boundingBox)),si.applyMatrix4(e.matrixWorld),this.union(si)}let r=e.children;for(let e=0,n=r.length;e<n;e++)this.expandByObject(r[e],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,oi),oi.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(mi),hi.subVectors(this.max,mi),ci.subVectors(e.a,mi),li.subVectors(e.b,mi),ui.subVectors(e.c,mi),di.subVectors(li,ci),fi.subVectors(ui,li),pi.subVectors(ci,ui);let t=[0,-di.z,di.y,0,-fi.z,fi.y,0,-pi.z,pi.y,di.z,0,-di.x,fi.z,0,-fi.x,pi.z,0,-pi.x,-di.y,di.x,0,-fi.y,fi.x,0,-pi.y,pi.x,0];return!vi(t,ci,li,ui,hi)||(t=[1,0,0,0,1,0,0,0,1],!vi(t,ci,li,ui,hi))?!1:(gi.crossVectors(di,fi),t=[gi.x,gi.y,gi.z],vi(t,ci,li,ui,hi))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,oi).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(oi).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()||(ai[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),ai[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),ai[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),ai[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),ai[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),ai[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),ai[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),ai[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(ai)),this}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},ai=[new G,new G,new G,new G,new G,new G,new G,new G],oi=new G,si=new ii,ci=new G,li=new G,ui=new G,di=new G,fi=new G,pi=new G,mi=new G,hi=new G,gi=new G,_i=new G;function vi(e,t,n,r,i){for(let a=0,o=e.length-3;a<=o;a+=3){_i.fromArray(e,a);let o=i.x*Math.abs(_i.x)+i.y*Math.abs(_i.y)+i.z*Math.abs(_i.z),s=t.dot(_i),c=n.dot(_i),l=r.dot(_i);if(Math.max(-Math.max(s,c,l),Math.min(s,c,l))>o)return!1}return!0}var yi=new G,bi=new W,xi=0,Si=class extends un{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw TypeError(`THREE.BufferAttribute: array should be a Typed Array.`);this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:xi++}),this.name=``,this.array=e,this.itemSize=t,this.count=e===void 0?0:e.length/t,this.normalized=n,this.usage=Xt,this.updateRanges=[],this.gpuType=ze,this.version=0,this._normalizationScale=e===void 0?void 0:Pn(e)}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let r=0,i=this.itemSize;r<i;r++)this.array[e+r]=t.array[n+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)bi.fromBufferAttribute(this,t),bi.applyMatrix3(e),this.setXY(t,bi.x,bi.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)yi.fromBufferAttribute(this,t),yi.applyMatrix3(e),this.setXYZ(t,yi.x,yi.y,yi.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)yi.fromBufferAttribute(this,t),yi.applyMatrix4(e),this.setXYZ(t,yi.x,yi.y,yi.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)yi.fromBufferAttribute(this,t),yi.applyNormalMatrix(e),this.setXYZ(t,yi.x,yi.y,yi.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)yi.fromBufferAttribute(this,t),yi.transformDirection(e),this.setXYZ(t,yi.x,yi.y,yi.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this}setXYZW(e,t,n,r,i){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r),i=this._normalize(i)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this.array[e+3]=i,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:`dispose`})}_denormalize(e){let t=this._normalizationScale;return t===void 0?Fn(e,this.array):Math.max(e/t,-1)}_normalize(e){let t=this._normalizationScale;return t===void 0?In(e,this.array):Math.round(e*t)}},Ci=class extends Si{constructor(e,t,n){super(new Uint16Array(e),t,n)}},wi=class extends Si{constructor(e,t,n){super(new Uint32Array(e),t,n)}},Ti=class extends Si{constructor(e,t,n){super(new Float32Array(e),t,n)}},Ei=new ii,Di=new G,Oi=new G,ki=class{constructor(e=new G,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t===void 0?Ei.setFromPoints(e).getCenter(n):n.copy(t);let r=0;for(let t=0,i=e.length;t<i;t++)r=Math.max(r,n.distanceToSquared(e[t]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius*=e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Di.subVectors(e,this.center);let t=Di.lengthSq();if(t>this.radius*this.radius){let e=Math.sqrt(t),n=(e-this.radius)*.5;this.center.addScaledVector(Di,n/e),this.radius+=n}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Oi.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Di.copy(e.center).add(Oi)),this.expandByPoint(Di.copy(e.center).sub(Oi))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},Ai=0,ji=new sr,Mi=new Pr,Ni=new G,Pi=new ii,Fi=new ii,Ii=new G,Li=class e extends un{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Ai++}),this.uuid=hn(),this.name=``,this.type=`BufferGeometry`,this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return this.index=Array.isArray(e)?new($t(e)?wi:Ci)(e,1):e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let t=new K().getNormalMatrix(e);n.applyNormalMatrix(t),n.needsUpdate=!0}let r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return ji.makeRotationFromQuaternion(e),this.applyMatrix4(ji),this}rotateX(e){return ji.makeRotationX(e),this.applyMatrix4(ji),this}rotateY(e){return ji.makeRotationY(e),this.applyMatrix4(ji),this}rotateZ(e){return ji.makeRotationZ(e),this.applyMatrix4(ji),this}translate(e,t,n){return ji.makeTranslation(e,t,n),this.applyMatrix4(ji),this}scale(e,t,n){return ji.makeScale(e,t,n),this.applyMatrix4(ji),this}lookAt(e){return Mi.lookAt(e),Mi.updateMatrix(),this.applyMatrix4(Mi.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Ni).negate(),this.translate(Ni.x,Ni.y,Ni.z),this}setFromPoints(e){let t=this.getAttribute(`position`);if(t===void 0){let t=[];for(let n=0,r=e.length;n<r;n++){let r=e[n];t.push(r.x,r.y,r.z||0)}this.setAttribute(`position`,new Ti(t,3))}else{let n=Math.min(e.length,t.count);for(let r=0;r<n;r++){let n=e[r];t.setXYZ(r,n.x,n.y,n.z||0)}e.length>t.count&&V(`BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry.`),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new ii);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute)H(`BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.`,this),this.boundingBox.set(new G(-1/0,-1/0,-1/0),new G(1/0,1/0,1/0));else{if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let e=0,n=t.length;e<n;e++){let n=t[e];Pi.setFromBufferAttribute(n),this.morphTargetsRelative?(Ii.addVectors(this.boundingBox.min,Pi.min),this.boundingBox.expandByPoint(Ii),Ii.addVectors(this.boundingBox.max,Pi.max),this.boundingBox.expandByPoint(Ii)):(this.boundingBox.expandByPoint(Pi.min),this.boundingBox.expandByPoint(Pi.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&H(`BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.`,this)}}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new ki);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute)H(`BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.`,this),this.boundingSphere.set(new G,1/0);else if(e){let n=this.boundingSphere.center;if(Pi.setFromBufferAttribute(e),t)for(let e=0,n=t.length;e<n;e++){let n=t[e];Fi.setFromBufferAttribute(n),this.morphTargetsRelative?(Ii.addVectors(Pi.min,Fi.min),Pi.expandByPoint(Ii),Ii.addVectors(Pi.max,Fi.max),Pi.expandByPoint(Ii)):(Pi.expandByPoint(Fi.min),Pi.expandByPoint(Fi.max))}Pi.getCenter(n);let r=0;for(let t=0,i=e.count;t<i;t++)Ii.fromBufferAttribute(e,t),r=Math.max(r,n.distanceToSquared(Ii));if(t)for(let i=0,a=t.length;i<a;i++){let a=t[i],o=this.morphTargetsRelative;for(let t=0,i=a.count;t<i;t++)Ii.fromBufferAttribute(a,t),o&&(Ni.fromBufferAttribute(e,t),Ii.add(Ni)),r=Math.max(r,n.distanceToSquared(Ii))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&H(`BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.`,this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){H(`BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)`);return}let n=t.position,r=t.normal,i=t.uv,a=this.getAttribute(`tangent`);(a===void 0||a.count!==n.count)&&(a=new Si(new Float32Array(4*n.count),4),this.setAttribute(`tangent`,a));let o=[],s=[],c=new Uint8Array(n.count);for(let e=0;e<n.count;e++)o[e]=new G,s[e]=new G;let l=new G,u=new G,d=new G,f=new W,p=new W,m=new W,h=new G,g=new G;function _(e,t,r){c[e]=c[t]=c[r]=1,l.fromBufferAttribute(n,e),u.fromBufferAttribute(n,t),d.fromBufferAttribute(n,r),f.fromBufferAttribute(i,e),p.fromBufferAttribute(i,t),m.fromBufferAttribute(i,r),u.sub(l),d.sub(l),p.sub(f),m.sub(f);let a=1/(p.x*m.y-m.x*p.y);isFinite(a)&&(h.copy(u).multiplyScalar(m.y).addScaledVector(d,-p.y).multiplyScalar(a),g.copy(d).multiplyScalar(p.x).addScaledVector(u,-m.x).multiplyScalar(a),o[e].add(h),o[t].add(h),o[r].add(h),s[e].add(g),s[t].add(g),s[r].add(g))}let v=this.groups;v.length===0&&(v=[{start:0,count:e.count}]);for(let t=0,n=v.length;t<n;++t){let n=v[t],r=n.start,i=n.count;for(let t=r,n=r+i;t<n;t+=3)_(e.getX(t+0),e.getX(t+1),e.getX(t+2))}let y=new G,b=new G,x=new G,S=new G;function C(e){x.fromBufferAttribute(r,e),S.copy(x);let t=o[e];y.copy(t),y.sub(x.multiplyScalar(x.dot(t))).normalize(),b.crossVectors(S,t);let n=b.dot(s[e])<0?-1:1;a.setXYZW(e,y.x,y.y,y.z,n)}for(let e=0,t=n.count;e<t;++e)c[e]&&C(e);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute(`position`);if(t!==void 0){let n=this.getAttribute(`normal`);if(n===void 0||n.count!==t.count)n=new Si(new Float32Array(t.count*3),3),this.setAttribute(`normal`,n);else for(let e=0,t=n.count;e<t;e++)n.setXYZ(e,0,0,0);let r=new G,i=new G,a=new G,o=new G,s=new G,c=new G,l=new G,u=new G;if(e)for(let d=0,f=e.count;d<f;d+=3){let f=e.getX(d+0),p=e.getX(d+1),m=e.getX(d+2);r.fromBufferAttribute(t,f),i.fromBufferAttribute(t,p),a.fromBufferAttribute(t,m),l.subVectors(a,i),u.subVectors(r,i),l.cross(u),o.fromBufferAttribute(n,f),s.fromBufferAttribute(n,p),c.fromBufferAttribute(n,m),o.add(l),s.add(l),c.add(l),n.setXYZ(f,o.x,o.y,o.z),n.setXYZ(p,s.x,s.y,s.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let e=0,o=t.count;e<o;e+=3)r.fromBufferAttribute(t,e+0),i.fromBufferAttribute(t,e+1),a.fromBufferAttribute(t,e+2),l.subVectors(a,i),u.subVectors(r,i),l.cross(u),n.setXYZ(e+0,l.x,l.y,l.z),n.setXYZ(e+1,l.x,l.y,l.z),n.setXYZ(e+2,l.x,l.y,l.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)Ii.fromBufferAttribute(e,t),Ii.normalize(),e.setXYZ(t,Ii.x,Ii.y,Ii.z)}toNonIndexed(){function t(e,t){let n=e.array,r=e.itemSize,i=e.normalized,a=new n.constructor(t.length*r),o=0,s=0;for(let i=0,c=t.length;i<c;i++){o=e.isInterleavedBufferAttribute?t[i]*e.data.stride+e.offset:t[i]*r;for(let e=0;e<r;e++)a[s++]=n[o++]}return new Si(a,r,i)}if(this.index===null)return V(`BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed.`),this;let n=new e,r=this.index.array,i=this.attributes;for(let e in i){let a=t(i[e],r);n.setAttribute(e,a)}let a=this.morphAttributes;for(let e in a){let i=[],o=a[e];for(let e=0,n=o.length;e<n;e++){let n=t(o[e],r);i.push(n)}n.morphAttributes[e]=i}n.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let e=0,t=o.length;e<t;e++){let t=o[e];n.addGroup(t.start,t.count,t.materialIndex)}return n}toJSON(){let e={metadata:{version:4.7,type:`BufferGeometry`,generator:`BufferGeometry.toJSON`}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?`BufferGeometry`:this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let t=this.parameters;for(let n in t)t[n]!==void 0&&(e[n]=t[n]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let t in n){let r=n[t];e.data.attributes[t]=r.toJSON(e.data)}let r={},i=!1;for(let t in this.morphAttributes){let n=this.morphAttributes[t],a=[];for(let t=0,r=n.length;t<r;t++){let r=n[t];a.push(r.toJSON(e.data))}a.length>0&&(r[t]=a,i=!0)}i&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let r=e.attributes;for(let e in r){let n=r[e];this.setAttribute(e,n.clone(t))}let i=e.morphAttributes;for(let e in i){let n=[],r=i[e];for(let e=0,i=r.length;e<i;e++)n.push(r[e].clone(t));this.morphAttributes[e]=n}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let e=0,t=a.length;e<t;e++){let t=a[e];this.addGroup(t.start,t.count,t.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let s=e.boundingSphere;return s!==null&&(this.boundingSphere=s.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:`dispose`})}},Ri=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e===void 0?0:e.length/t,this.usage=Xt,this.updateRanges=[],this.version=0,this.uuid=hn()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let r=0,i=this.stride;r<i;r++)this.array[e+r]=t.array[n+r];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=zi(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=this.array.slice(0).buffer);let n=new this.array.constructor(e.arrayBuffers[t]),r=new this.constructor(n,this.stride);return r.setUsage(this.usage),r}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=zi(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let n={uuid:this.uuid,buffer:t,type:this.array.constructor.name,stride:this.stride};return n.usage=this.usage,n}};function zi(e){return e.buffer._uuid===void 0&&(e.buffer._uuid=hn()),e.byteOffset===0&&e.byteLength===e.buffer.byteLength?e.buffer._uuid:e.buffer._uuid+`:`+e.byteOffset+`:`+e.byteLength}var Bi=new G,Vi=class e{constructor(e,t,n,r=!1){this.isInterleavedBufferAttribute=!0,this.name=``,this.data=e,this.itemSize=t,this.offset=n,this.normalized=r,this._normalizationScale=e===void 0?void 0:Pn(e.array)}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)Bi.fromBufferAttribute(this,t),Bi.applyMatrix4(e),this.setXYZ(t,Bi.x,Bi.y,Bi.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Bi.fromBufferAttribute(this,t),Bi.applyNormalMatrix(e),this.setXYZ(t,Bi.x,Bi.y,Bi.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Bi.fromBufferAttribute(this,t),Bi.transformDirection(e),this.setXYZ(t,Bi.x,Bi.y,Bi.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=this._denormalize(t)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=this._denormalize(t)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=this._denormalize(t)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=this._denormalize(t)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=r,this}setXYZW(e,t,n,r,i){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r),i=this._normalize(i)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=r,this.data.array[e+3]=i,this}clone(t){if(t===void 0){an(`InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.`);let e=[];for(let t=0;t<this.count;t++){let n=t*this.data.stride+this.offset;for(let t=0;t<this.itemSize;t++)e.push(this.data.array[n+t])}return new Si(new this.array.constructor(e),this.itemSize,this.normalized)}return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new e(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){an(`InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.`);let e=[];for(let t=0;t<this.count;t++){let n=t*this.data.stride+this.offset;for(let t=0;t<this.itemSize;t++)e.push(this.data.array[n+t])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(e){let t=this._normalizationScale;return t===void 0?Fn(e,this.data.array):Math.max(e/t,-1)}_normalize(e){let t=this._normalizationScale;return t===void 0?In(e,this.data.array):Math.round(e*t)}},Hi=new G,Ui=new G,Wi=new K,Gi=class{constructor(e=new G(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,r){return this.normal.set(e,t,n),this.constant=r,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let r=Hi.subVectors(n,t).cross(Ui.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){let r=e.delta(Hi),i=this.normal.dot(r);if(i===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let a=-(e.start.dot(this.normal)+this.constant)/i;return n===!0&&(a<0||a>1)?null:t.copy(e.start).addScaledVector(r,a)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||Wi.getNormalMatrix(e),r=this.coplanarPoint(Hi).applyMatrix4(e),i=this.normal.applyMatrix3(n).normalize();return this.constant=-r.dot(i),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},Ki=0,qi=class extends un{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Ki++}),this.uuid=hn(),this.name=``,this.type=`Material`,this.blending=1,this.side=0,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=204,this.blendDst=205,this.blendEquation=100,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new q(0,0,0),this.blendAlpha=0,this.depthFunc=3,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=519,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Yt,this.stencilZFail=Yt,this.stencilZPass=Yt,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){V(`Material: parameter '${t}' has value of undefined.`);continue}let r=this[t];r===void 0?V(`Material: '${t}' is not a property of THREE.${this.type}.`):r&&r.isColor?r.set(n):r&&r.isVector2&&n&&n.isVector2||r&&r.isEuler&&n&&n.isEuler||r&&r.isVector3&&n&&n.isVector3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e==`string`;t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:`Material`,generator:`Material.toJSON`}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(e=>e.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function r(e){let t=[];for(let n in e){let r=e[n];delete r.metadata,t.push(r)}return t}if(t){let t=r(e.textures),i=r(e.images);t.length>0&&(n.textures=t),i.length>0&&(n.images=i)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new q().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(e=>new Gi().fromJSON(e))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(this.vertexColors=typeof e.vertexColors==`number`?e.vertexColors>0:e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let t=e.normalScale;Array.isArray(t)===!1&&(t=[t,t]),this.normalScale=new W().fromArray(t)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new W().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let e=t.length;n=Array(e);for(let r=0;r!==e;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:`dispose`})}set needsUpdate(e){e===!0&&this.version++}},Ji=new G,Yi=new G,Xi=new G,Zi=new G,Qi=class{constructor(e=new G,t=new G(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Ji)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Ji.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Ji.copy(this.origin).addScaledVector(this.direction,t),Ji.distanceToSquared(e))}distanceSqToSegment(e,t,n,r){Yi.copy(e).add(t).multiplyScalar(.5),Xi.copy(t).sub(e).normalize(),Zi.copy(this.origin).sub(Yi);let i=e.distanceTo(t)*.5,a=-this.direction.dot(Xi),o=Zi.dot(this.direction),s=-Zi.dot(Xi),c=Zi.lengthSq(),l=Math.abs(1-a*a),u,d,f,p;if(l>0){if(u=a*s-o,d=a*o-s,p=i*l,u>=0){if(d>=-p){if(d<=p){let e=1/l;u*=e,d*=e,f=u*(u+a*d+2*o)+d*(a*u+d+2*s)+c}else d=i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c}else d=-i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c}else d<=-p?(u=Math.max(0,-(-a*i+o)),d=u>0?-i:Math.min(Math.max(-i,-s),i),f=-u*u+d*(d+2*s)+c):d<=p?(u=0,d=Math.min(Math.max(-i,-s),i),f=d*(d+2*s)+c):(u=Math.max(0,-(a*i+o)),d=u>0?i:Math.min(Math.max(-i,-s),i),f=-u*u+d*(d+2*s)+c)}else d=a>0?-i:i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),r&&r.copy(Yi).addScaledVector(Xi,d),f}intersectSphere(e,t){if(e.radius<0)return null;Ji.subVectors(e.center,this.origin);let n=Ji.dot(this.direction),r=Ji.dot(Ji)-n*n,i=e.radius*e.radius;if(r>i)return null;let a=Math.sqrt(i-r),o=n-a,s=n+a;return s<0?null:o<0?this.at(s,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,r,i,a,o,s,c=1/this.direction.x,l=1/this.direction.y,u=1/this.direction.z,d=this.origin;return c>=0?(n=(e.min.x-d.x)*c,r=(e.max.x-d.x)*c):(n=(e.max.x-d.x)*c,r=(e.min.x-d.x)*c),l>=0?(i=(e.min.y-d.y)*l,a=(e.max.y-d.y)*l):(i=(e.max.y-d.y)*l,a=(e.min.y-d.y)*l),n>a||i>r||((i>n||isNaN(n))&&(n=i),(a<r||isNaN(r))&&(r=a),u>=0?(o=(e.min.z-d.z)*u,s=(e.max.z-d.z)*u):(o=(e.max.z-d.z)*u,s=(e.min.z-d.z)*u),n>s||o>r)||((o>n||n!==n)&&(n=o),(s<r||r!==r)&&(r=s),r<0)?null:this.at(n>=0?n:r,t)}intersectsBox(e){return this.intersectBox(e,Ji)!==null}intersectTriangle(e,t,n,r,i){let a=this.origin,o=this.direction,s=o.x,c=o.y,l=o.z,u=e.x-a.x,d=e.y-a.y,f=e.z-a.z,p=t.x-a.x,m=t.y-a.y,h=t.z-a.z,g=n.x-a.x,_=n.y-a.y,v=n.z-a.z,y=Math.abs(s),b=Math.abs(c),x=Math.abs(l),S,C,w,T,E,D,O,k,A,j,ee,M;if(y>=b&&y>=x?(w=s,D=u,A=p,M=g,s>=0?(S=c,C=l,T=d,E=f,O=m,k=h,j=_,ee=v):(S=l,C=c,T=f,E=d,O=h,k=m,j=v,ee=_)):b>=x?(w=c,D=d,A=m,M=_,c>=0?(S=l,C=s,T=f,E=u,O=h,k=p,j=v,ee=g):(S=s,C=l,T=u,E=f,O=p,k=h,j=g,ee=v)):(w=l,D=f,A=h,M=v,l>=0?(S=s,C=c,T=u,E=d,O=p,k=m,j=g,ee=_):(S=c,C=s,T=d,E=u,O=m,k=p,j=_,ee=g)),w===0)return null;let te=S/w,N=C/w,ne=1/w,re=T-te*D,ie=E-N*D,ae=O-te*A,oe=k-N*A,se=j-te*M,ce=ee-N*M,le=se*oe-ce*ae,ue=re*ce-ie*se,de=ae*ie-oe*re;if(r){if(le<0||ue<0||de<0)return null}else if((le<0||ue<0||de<0)&&(le>0||ue>0||de>0))return null;let fe=le+ue+de;if(fe===0)return null;let pe=ne*(le*D+ue*A+de*M);return(fe>0?pe<0:pe>0)?null:this.at(pe/fe,i)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},$i=class extends qi{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type=`MeshBasicMaterial`,this.color=new q(0xffffff),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new _r,this.combine=0,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap=`round`,this.wireframeLinejoin=`round`,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},ea=new sr,ta=new Qi,na=new ki,ra=new G,ia=new G,aa=new G,oa=new G,sa=new G,ca=new G,la=new G,ua=new G,da=class extends Pr{constructor(e=new Li,t=new $i){super(),this.isMesh=!0,this.type=`Mesh`,this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.morphTargetInfluences=e.morphTargetInfluences===void 0?void 0:e.morphTargetInfluences.slice(),this.morphTargetDictionary=e.morphTargetDictionary===void 0?void 0:Object.assign({},e.morphTargetDictionary),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let n=e[t[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let e=0,t=n.length;e<t;e++){let t=n[e].name||String(e);this.morphTargetInfluences.push(0),this.morphTargetDictionary[t]=e}}}}getVertexPosition(e,t){let n=this.geometry,r=n.attributes.position,i=n.morphAttributes.position,a=n.morphTargetsRelative;t.fromBufferAttribute(r,e);let o=this.morphTargetInfluences;if(i&&o){ca.set(0,0,0);for(let n=0,r=i.length;n<r;n++){let r=o[n],s=i[n];r!==0&&(sa.fromBufferAttribute(s,e),a?ca.addScaledVector(sa,r):ca.addScaledVector(sa.sub(t),r))}t.add(ca)}return t}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,r=this.material,i=this.matrixWorld;r!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),na.copy(n.boundingSphere),na.applyMatrix4(i),ta.copy(e.ray).recast(e.near),na.containsPoint(ta.origin)===!1&&(ta.intersectSphere(na,ra)===null||ta.origin.distanceToSquared(ra)>(e.far-e.near)**2)||(ea.copy(i).invert(),ta.copy(e.ray).applyMatrix4(ea),(n.boundingBox===null||ta.intersectsBox(n.boundingBox)!==!1)&&this._computeIntersections(e,t,ta)))}_computeIntersections(e,t,n){let r,i=this.geometry,a=this.material,o=i.index,s=i.attributes.position,c=i.attributes.uv,l=i.attributes.uv1,u=i.attributes.normal,d=i.groups,f=i.drawRange;if(o!==null){if(Array.isArray(a))for(let i=0,s=d.length;i<s;i++){let s=d[i],p=a[s.materialIndex],m=Math.max(s.start,f.start),h=Math.min(o.count,Math.min(s.start+s.count,f.start+f.count));for(let i=m,a=h;i<a;i+=3){let a=o.getX(i),d=o.getX(i+1),f=o.getX(i+2);r=pa(this,p,e,n,c,l,u,a,d,f),r&&(r.faceIndex=Math.floor(i/3),r.face.materialIndex=s.materialIndex,t.push(r))}}else{let i=Math.max(0,f.start),s=Math.min(o.count,f.start+f.count);for(let d=i,f=s;d<f;d+=3){let i=o.getX(d),s=o.getX(d+1),f=o.getX(d+2);r=pa(this,a,e,n,c,l,u,i,s,f),r&&(r.faceIndex=Math.floor(d/3),t.push(r))}}}else if(s!==void 0){if(Array.isArray(a))for(let i=0,o=d.length;i<o;i++){let o=d[i],p=a[o.materialIndex],m=Math.max(o.start,f.start),h=Math.min(s.count,Math.min(o.start+o.count,f.start+f.count));for(let i=m,a=h;i<a;i+=3){let a=i,s=i+1,d=i+2;r=pa(this,p,e,n,c,l,u,a,s,d),r&&(r.faceIndex=Math.floor(i/3),r.face.materialIndex=o.materialIndex,t.push(r))}}else{let i=Math.max(0,f.start),o=Math.min(s.count,f.start+f.count);for(let s=i,d=o;s<d;s+=3){let i=s,o=s+1,d=s+2;r=pa(this,a,e,n,c,l,u,i,o,d),r&&(r.faceIndex=Math.floor(s/3),t.push(r))}}}}};function fa(e,t,n,r,i,a,o,s){let c;if(c=t.side===1?r.intersectTriangle(o,a,i,!0,s):r.intersectTriangle(i,a,o,t.side===0,s),c===null)return null;ua.copy(s),ua.applyMatrix4(e.matrixWorld);let l=n.ray.origin.distanceTo(ua);return l<n.near||l>n.far?null:{distance:l,point:ua.clone(),object:e}}function pa(e,t,n,r,i,a,o,s,c,l){e.getVertexPosition(s,ia),e.getVertexPosition(c,aa),e.getVertexPosition(l,oa);let u=fa(e,t,n,r,ia,aa,oa,la);if(u){let e=new G;ri.getBarycoord(la,ia,aa,oa,e),i&&(u.uv=ri.getInterpolatedAttribute(i,s,c,l,e,new W)),a&&(u.uv1=ri.getInterpolatedAttribute(a,s,c,l,e,new W)),o&&(u.normal=ri.getInterpolatedAttribute(o,s,c,l,e,new G),u.normal.dot(r.direction)>0&&u.normal.multiplyScalar(-1));let t={a:s,b:c,c:l,normal:new G,materialIndex:0};ri.getNormal(ia,aa,oa,t.normal),u.face=t,u.barycoord=e}return u}var ma=class extends tr{constructor(e=null,t=1,n=1,r,i,a,o,s,c=ke,l=ke,u,d){super(null,a,o,s,c,l,r,i,u,d),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},ha=class extends Si{constructor(e,t,n,r=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=r}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},ga=new sr,_a=new sr,va=[],ya=new ii,ba=new sr,xa=new da,Sa=new ki,Ca=class extends da{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new ha(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let e=0;e<n;e++)this.setMatrixAt(e,ba)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new ii),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,ga),ya.copy(e.boundingBox).applyMatrix4(ga),this.boundingBox.union(ya)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new ki),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,ga),Sa.copy(e.boundingSphere).applyMatrix4(ga),this.boundingSphere.union(Sa)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture===null?null:e.morphTexture.clone(),this.instanceColor=e.instanceColor===null?null:e.instanceColor.clone(),this.count=e.count,this.boundingBox=e.boundingBox===null?null:e.boundingBox.clone(),this.boundingSphere=e.boundingSphere===null?null:e.boundingSphere.clone(),this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,r=this.morphTexture.source.data.data,i=e*(n.length+1)+1;for(let e=0;e<n.length;e++)n[e]=r[i+e]}raycast(e,t){let n=this.matrixWorld,r=this.count;if(xa.geometry=this.geometry,xa.material=this.material,xa.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Sa.copy(this.boundingSphere),Sa.applyMatrix4(n),e.ray.intersectsSphere(Sa)!==!1))for(let i=0;i<r;i++){this.getMatrixAt(i,ga),_a.multiplyMatrices(n,ga),xa.matrixWorld=_a,xa.raycast(e,va);for(let e=0,n=va.length;e<n;e++){let n=va[e];n.instanceId=i,n.object=this,t.push(n)}va.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new ha(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let n=t.morphTargetInfluences,r=n.length+1;this.morphTexture===null&&(this.morphTexture=new ma(new Float32Array(r*this.count),r,this.count,Ze,ze));let i=this.morphTexture.source.data.data,a=0;for(let e=0;e<n.length;e++)a+=n[e];let o=this.geometry.morphTargetsRelative?1:1-a,s=r*e;return i[s]=o,i.set(n,s+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},wa=new ki,Ta=new W(.5,.5),Ea=new G,Da=class{constructor(e=new Gi,t=new Gi,n=new Gi,r=new Gi,i=new Gi,a=new Gi){this.planes=[e,t,n,r,i,a]}set(e,t,n,r,i,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(r),o[4].copy(i),o[5].copy(a),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=Qt,n=!1){let r=this.planes,i=e.elements,a=i[0],o=i[1],s=i[2],c=i[3],l=i[4],u=i[5],d=i[6],f=i[7],p=i[8],m=i[9],h=i[10],g=i[11],_=i[12],v=i[13],y=i[14],b=i[15];if(r[0].setComponents(c-a,f-l,g-p,b-_).normalize(),r[1].setComponents(c+a,f+l,g+p,b+_).normalize(),r[2].setComponents(c+o,f+u,g+m,b+v).normalize(),r[3].setComponents(c-o,f-u,g-m,b-v).normalize(),n)r[4].setComponents(s,d,h,y).normalize(),r[5].setComponents(c-s,f-d,g-h,b-y).normalize();else if(r[4].setComponents(c-s,f-d,g-h,b-y).normalize(),t===2e3)r[5].setComponents(c+s,f+d,g+h,b+y).normalize();else if(t===2001)r[5].setComponents(s,d,h,y).normalize();else throw Error(`THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: `+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),wa.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),wa.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(wa)}intersectsSprite(e){return wa.center.set(0,0,0),wa.radius=.7071067811865476+Ta.distanceTo(e.center),wa.applyMatrix4(e.matrixWorld),this.intersectsSphere(wa)}intersectsSphere(e){let t=this.planes,n=e.center,r=-e.radius;for(let e=0;e<6;e++)if(t[e].distanceToPoint(n)<r)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let r=t[n];if(Ea.x=r.normal.x>0?e.max.x:e.min.x,Ea.y=r.normal.y>0?e.max.y:e.min.y,Ea.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(Ea)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},Oa=new sr,ka=class e{constructor(){this.coordinateSystem=Qt,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,n=this._frustums;for(let e=0;e<t.length;e++){let r=t[e];Oa.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[e]===void 0&&(n[e]=new Da),n[e].setFromProjectionMatrix(Oa,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,n=e._frustums;for(let r=0;r<e._count;r++)t[r]===void 0&&(t[r]=new Da),t[r].copy(n[r]);return this._count=e._count,this}clone(){return new e().copy(this)}},Aa=class extends qi{constructor(e){super(),this.isPointsMaterial=!0,this.type=`PointsMaterial`,this.color=new q(0xffffff),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},ja=new sr,Ma=new Qi,Na=new ki,Pa=new G,Fa=class extends Pr{constructor(e=new Li,t=new Aa){super(),this.isPoints=!0,this.type=`Points`,this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.morphTargetInfluences=e.morphTargetInfluences===void 0?void 0:e.morphTargetInfluences.slice(),this.morphTargetDictionary=e.morphTargetDictionary===void 0?void 0:Object.assign({},e.morphTargetDictionary),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,r=this.matrixWorld,i=e.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Na.copy(n.boundingSphere),Na.applyMatrix4(r),Na.radius+=i,e.ray.intersectsSphere(Na)===!1)return;ja.copy(r).invert(),Ma.copy(e.ray).applyMatrix4(ja);let o=i/((this.scale.x+this.scale.y+this.scale.z)/3),s=o*o,c=n.index,l=n.attributes.position;if(c!==null){let n=Math.max(0,a.start),i=Math.min(c.count,a.start+a.count);for(let a=n,o=i;a<o;a++){let n=c.getX(a);Pa.fromBufferAttribute(l,n),Ia(Pa,n,s,r,e,t,this)}}else{let n=Math.max(0,a.start),i=Math.min(l.count,a.start+a.count);for(let a=n,o=i;a<o;a++)Pa.fromBufferAttribute(l,a),Ia(Pa,a,s,r,e,t,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let n=e[t[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let e=0,t=n.length;e<t;e++){let t=n[e].name||String(e);this.morphTargetInfluences.push(0),this.morphTargetDictionary[t]=e}}}}};function Ia(e,t,n,r,i,a,o){let s=Ma.distanceSqToPoint(e);if(s<n){let n=new G;Ma.closestPointToPoint(e,n),n.applyMatrix4(r);let c=i.ray.origin.distanceTo(n);if(c<i.near||c>i.far)return;a.push({distance:c,distanceToRay:Math.sqrt(s),point:n,index:t,face:null,faceIndex:null,barycoord:null,object:o})}}var La=class extends tr{constructor(e=[],t=301,n,r,i,a,o,s,c,l){super(e,t,n,r,i,a,o,s,c,l),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},Ra=class extends tr{constructor(e,t,n,r,i,a,o,s,c){super(e,t,n,r,i,a,o,s,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},za=class extends tr{constructor(e,t,n=Re,r,i,a,o=ke,s=ke,c,l=Ye,u=1){if(l!==1026&&l!==1027)throw Error(`THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat`);super({width:e,height:t,depth:u},r,i,a,o,s,l,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Zn(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},Ba=class extends za{constructor(e,t=Re,n=301,r,i,a=ke,o=ke,s,c=Ye){let l={width:e,height:e,depth:1},u=[l,l,l,l,l,l];super(e,e,t,n,r,i,a,o,s,c),this.image=u,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},Va=class extends tr{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},Ha=class e extends Li{constructor(e=1,t=1,n=1,r=1,i=1,a=1){super(),this.type=`BoxGeometry`,this.parameters={width:e,height:t,depth:n,widthSegments:r,heightSegments:i,depthSegments:a};let o=this;r=Math.floor(r),i=Math.floor(i),a=Math.floor(a);let s=[],c=[],l=[],u=[],d=0,f=0;p(`z`,`y`,`x`,-1,-1,n,t,e,a,i,0),p(`z`,`y`,`x`,1,-1,n,t,-e,a,i,1),p(`x`,`z`,`y`,1,1,e,n,t,r,a,2),p(`x`,`z`,`y`,1,-1,e,n,-t,r,a,3),p(`x`,`y`,`z`,1,-1,e,t,n,r,i,4),p(`x`,`y`,`z`,-1,-1,e,t,-n,r,i,5),this.setIndex(s),this.setAttribute(`position`,new Ti(c,3)),this.setAttribute(`normal`,new Ti(l,3)),this.setAttribute(`uv`,new Ti(u,2));function p(e,t,n,r,i,a,p,m,h,g,_){let v=a/h,y=p/g,b=a/2,x=p/2,S=m/2,C=h+1,w=g+1,T=0,E=0,D=new G;for(let a=0;a<w;a++){let o=a*y-x;for(let s=0;s<C;s++)D[e]=(s*v-b)*r,D[t]=o*i,D[n]=S,c.push(D.x,D.y,D.z),D[e]=0,D[t]=0,D[n]=m>0?1:-1,l.push(D.x,D.y,D.z),u.push(s/h),u.push(1-a/g),T+=1}for(let e=0;e<g;e++)for(let t=0;t<h;t++){let n=d+t+C*e,r=d+t+C*(e+1),i=d+(t+1)+C*(e+1),a=d+(t+1)+C*e;s.push(n,r,a),s.push(r,i,a),E+=6}o.addGroup(f,E,_),f+=E,d+=T}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}},Ua=class e extends Li{constructor(e=1,t=1,n=1,r=32,i=1,a=!1,o=0,s=Math.PI*2){super(),this.type=`CylinderGeometry`,this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:r,heightSegments:i,openEnded:a,thetaStart:o,thetaLength:s};let c=this;r=Math.floor(r),i=Math.floor(i);let l=[],u=[],d=[],f=[],p=0,m=[],h=n/2,g=0;_(),a===!1&&(e>0&&v(!0),t>0&&v(!1)),this.setIndex(l),this.setAttribute(`position`,new Ti(u,3)),this.setAttribute(`normal`,new Ti(d,3)),this.setAttribute(`uv`,new Ti(f,2));function _(){let a=new G,_=new G,v=0,y=(t-e)/n;for(let c=0;c<=i;c++){let l=[],g=c/i,v=g*(t-e)+e;for(let e=0;e<=r;e++){let t=e/r,i=t*s+o,c=Math.sin(i),m=Math.cos(i);_.x=v*c,_.y=-g*n+h,_.z=v*m,u.push(_.x,_.y,_.z),a.set(c,y,m).normalize(),d.push(a.x,a.y,a.z),f.push(t,1-g),l.push(p++)}m.push(l)}for(let n=0;n<r;n++)for(let r=0;r<i;r++){let a=m[r][n],o=m[r+1][n],s=m[r+1][n+1],c=m[r][n+1];(e>0||r!==0)&&(l.push(a,o,c),v+=3),(t>0||r!==i-1)&&(l.push(o,s,c),v+=3)}c.addGroup(g,v,0),g+=v}function v(n){let i=p,a=new W,m=new G,_=0,v=n===!0?e:t,y=n===!0?1:-1;for(let e=1;e<=r;e++)u.push(0,h*y,0),d.push(0,y,0),f.push(.5,.5),p++;let b=p;for(let e=0;e<=r;e++){let t=e/r*s+o,n=Math.cos(t),i=Math.sin(t);m.x=v*i,m.y=h*y,m.z=v*n,u.push(m.x,m.y,m.z),d.push(0,y,0),a.x=n*.5+.5,a.y=i*.5*y+.5,f.push(a.x,a.y),p++}for(let e=0;e<r;e++){let t=i+e,r=b+e;n===!0?l.push(r,r+1,t):l.push(r+1,r,t),_+=3}c.addGroup(g,_,n===!0?1:2),g+=_}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}};function Wa(e,t,n=2){let r=t&&t.length,i=r?t[0]*n:e.length,a=Ga(e,0,i,n,!0),o=[];if(!a||a.next===a.prev)return o;let s,c,l;if(r&&(a=Qa(e,t,a,n)),e.length>80*n){s=e[0],c=e[1];let t=s,r=c;for(let a=n;a<i;a+=n){let n=e[a],i=e[a+1];n<s&&(s=n),i<c&&(c=i),n>t&&(t=n),i>r&&(r=i)}l=Math.max(t-s,r-c),l=l===0?0:32767/l}return qa(a,o,n,s,c,l,0),o}function Ga(e,t,n,r,i){let a;if(i===Co(e,t,n,r)>0)for(let i=t;i<n;i+=r)a=bo(i/r|0,e[i],e[i+1],a);else for(let i=n-r;i>=t;i-=r)a=bo(i/r|0,e[i],e[i+1],a);return a&&fo(a,a.next)&&(xo(a),a=a.next),a}function Ka(e,t){if(!e)return e;t||=e;let n=e,r;do if(r=!1,!n.steiner&&(fo(n,n.next)||uo(n.prev,n,n.next)===0)){if(xo(n),n=t=n.prev,n===n.next)break;r=!0}else n=n.next;while(r||n!==t);return t}function qa(e,t,n,r,i,a,o){if(!e)return;!o&&a&&ro(e,r,i,a);let s=e;for(;e.prev!==e.next;){let c=e.prev,l=e.next;if(a?Ya(e,r,i,a):Ja(e))t.push(c.i,e.i,l.i),xo(e),e=l.next,s=l.next;else if(e=l,e===s){o?o===1?(e=Xa(Ka(e),t),qa(e,t,n,r,i,a,2)):o===2&&Za(e,t,n,r,i,a):qa(Ka(e),t,n,r,i,a,1);break}}}function Ja(e){let t=e.prev,n=e,r=e.next;if(uo(t,n,r)>=0)return!1;let i=t.x,a=n.x,o=r.x,s=t.y,c=n.y,l=r.y,u=Math.min(i,a,o),d=Math.min(s,c,l),f=Math.max(i,a,o),p=Math.max(s,c,l),m=r.next;for(;m!==t;){if(m.x>=u&&m.x<=f&&m.y>=d&&m.y<=p&&co(i,s,a,c,o,l,m.x,m.y)&&uo(m.prev,m,m.next)>=0)return!1;m=m.next}return!0}function Ya(e,t,n,r){let i=e.prev,a=e,o=e.next;if(uo(i,a,o)>=0)return!1;let s=i.x,c=a.x,l=o.x,u=i.y,d=a.y,f=o.y,p=Math.min(s,c,l),m=Math.min(u,d,f),h=Math.max(s,c,l),g=Math.max(u,d,f),_=ao(p,m,t,n,r),v=ao(h,g,t,n,r),y=e.prevZ,b=e.nextZ;for(;y&&y.z>=_&&b&&b.z<=v;){if(y.x>=p&&y.x<=h&&y.y>=m&&y.y<=g&&y!==i&&y!==o&&co(s,u,c,d,l,f,y.x,y.y)&&uo(y.prev,y,y.next)>=0||(y=y.prevZ,b.x>=p&&b.x<=h&&b.y>=m&&b.y<=g&&b!==i&&b!==o&&co(s,u,c,d,l,f,b.x,b.y)&&uo(b.prev,b,b.next)>=0))return!1;b=b.nextZ}for(;y&&y.z>=_;){if(y.x>=p&&y.x<=h&&y.y>=m&&y.y<=g&&y!==i&&y!==o&&co(s,u,c,d,l,f,y.x,y.y)&&uo(y.prev,y,y.next)>=0)return!1;y=y.prevZ}for(;b&&b.z<=v;){if(b.x>=p&&b.x<=h&&b.y>=m&&b.y<=g&&b!==i&&b!==o&&co(s,u,c,d,l,f,b.x,b.y)&&uo(b.prev,b,b.next)>=0)return!1;b=b.nextZ}return!0}function Xa(e,t){let n=e;do{let r=n.prev,i=n.next.next;!fo(r,i)&&po(r,n,n.next,i)&&_o(r,i)&&_o(i,r)&&(t.push(r.i,n.i,i.i),xo(n),xo(n.next),n=e=i),n=n.next}while(n!==e);return Ka(n)}function Za(e,t,n,r,i,a){let o=e;do{let e=o.next.next;for(;e!==o.prev;){if(o.i!==e.i&&lo(o,e)){let s=yo(o,e);o=Ka(o,o.next),s=Ka(s,s.next),qa(o,t,n,r,i,a,0),qa(s,t,n,r,i,a,0);return}e=e.next}o=o.next}while(o!==e)}function Qa(e,t,n,r){let i=[];for(let n=0,a=t.length;n<a;n++){let o=Ga(e,t[n]*r,n<a-1?t[n+1]*r:e.length,r,!1);o===o.next&&(o.steiner=!0),i.push(oo(o))}i.sort($a);for(let e=0;e<i.length;e++)n=eo(i[e],n);return n}function $a(e,t){let n=e.x-t.x;return n===0&&(n=e.y-t.y,n===0&&(n=(e.next.y-e.y)/(e.next.x-e.x)-(t.next.y-t.y)/(t.next.x-t.x))),n}function eo(e,t){let n=to(e,t);if(!n)return t;let r=yo(n,e);return Ka(r,r.next),Ka(n,n.next)}function to(e,t){let n=t,r=e.x,i=e.y,a=-1/0,o;if(fo(e,n))return n;do{if(fo(e,n.next))return n.next;if(i<=n.y&&i>=n.next.y&&n.next.y!==n.y){let e=n.x+(i-n.y)*(n.next.x-n.x)/(n.next.y-n.y);if(e<=r&&e>a&&(a=e,o=n.x<n.next.x?n:n.next,e===r))return o}n=n.next}while(n!==t);if(!o)return null;let s=o,c=o.x,l=o.y,u=1/0;n=o;do{if(r>=n.x&&n.x>=c&&r!==n.x&&so(i<l?r:a,i,c,l,i<l?a:r,i,n.x,n.y)){let t=Math.abs(i-n.y)/(r-n.x);_o(n,e)&&(t<u||t===u&&(n.x>o.x||n.x===o.x&&no(o,n)))&&(o=n,u=t)}n=n.next}while(n!==s);return o}function no(e,t){return uo(e.prev,e,t.prev)<0&&uo(t.next,e,e.next)<0}function ro(e,t,n,r){let i=e;do i.z===0&&(i.z=ao(i.x,i.y,t,n,r)),i.prevZ=i.prev,i.nextZ=i.next,i=i.next;while(i!==e);i.prevZ.nextZ=null,i.prevZ=null,io(i)}function io(e){let t,n=1;do{let r=e,i;e=null;let a=null;for(t=0;r;){t++;let o=r,s=0;for(let e=0;e<n&&(s++,o=o.nextZ,o);e++);let c=n;for(;s>0||c>0&&o;)s!==0&&(c===0||!o||r.z<=o.z)?(i=r,r=r.nextZ,s--):(i=o,o=o.nextZ,c--),a?a.nextZ=i:e=i,i.prevZ=a,a=i;r=o}a.nextZ=null,n*=2}while(t>1);return e}function ao(e,t,n,r,i){return e=(e-n)*i|0,t=(t-r)*i|0,e=(e|e<<8)&0xff00ff,e=(e|e<<4)&0xf0f0f0f,e=(e|e<<2)&858993459,e=(e|e<<1)&0x55555555,t=(t|t<<8)&0xff00ff,t=(t|t<<4)&0xf0f0f0f,t=(t|t<<2)&858993459,t=(t|t<<1)&0x55555555,e|t<<1}function oo(e){let t=e,n=e;do(t.x<n.x||t.x===n.x&&t.y<n.y)&&(n=t),t=t.next;while(t!==e);return n}function so(e,t,n,r,i,a,o,s){return(i-o)*(t-s)>=(e-o)*(a-s)&&(e-o)*(r-s)>=(n-o)*(t-s)&&(n-o)*(a-s)>=(i-o)*(r-s)}function co(e,t,n,r,i,a,o,s){return(e!==o||t!==s)&&so(e,t,n,r,i,a,o,s)}function lo(e,t){return e.next.i!==t.i&&e.prev.i!==t.i&&!go(e,t)&&(_o(e,t)&&_o(t,e)&&vo(e,t)&&(uo(e.prev,e,t.prev)||uo(e,t.prev,t))||fo(e,t)&&uo(e.prev,e,e.next)>0&&uo(t.prev,t,t.next)>0)}function uo(e,t,n){return(t.y-e.y)*(n.x-t.x)-(t.x-e.x)*(n.y-t.y)}function fo(e,t){return e.x===t.x&&e.y===t.y}function po(e,t,n,r){let i=ho(uo(e,t,n)),a=ho(uo(e,t,r)),o=ho(uo(n,r,e)),s=ho(uo(n,r,t));return!!(i!==a&&o!==s||i===0&&mo(e,n,t)||a===0&&mo(e,r,t)||o===0&&mo(n,e,r)||s===0&&mo(n,t,r))}function mo(e,t,n){return t.x<=Math.max(e.x,n.x)&&t.x>=Math.min(e.x,n.x)&&t.y<=Math.max(e.y,n.y)&&t.y>=Math.min(e.y,n.y)}function ho(e){return e>0?1:e<0?-1:0}function go(e,t){let n=e;do{if(n.i!==e.i&&n.next.i!==e.i&&n.i!==t.i&&n.next.i!==t.i&&po(n,n.next,e,t))return!0;n=n.next}while(n!==e);return!1}function _o(e,t){return uo(e.prev,e,e.next)<0?uo(e,t,e.next)>=0&&uo(e,e.prev,t)>=0:uo(e,t,e.prev)<0||uo(e,e.next,t)<0}function vo(e,t){let n=e,r=!1,i=(e.x+t.x)/2,a=(e.y+t.y)/2;do n.y>a!=n.next.y>a&&n.next.y!==n.y&&i<(n.next.x-n.x)*(a-n.y)/(n.next.y-n.y)+n.x&&(r=!r),n=n.next;while(n!==e);return r}function yo(e,t){let n=So(e.i,e.x,e.y),r=So(t.i,t.x,t.y),i=e.next,a=t.prev;return e.next=t,t.prev=e,n.next=i,i.prev=n,r.next=n,n.prev=r,a.next=r,r.prev=a,r}function bo(e,t,n,r){let i=So(e,t,n);return r?(i.next=r.next,i.prev=r,r.next.prev=i,r.next=i):(i.prev=i,i.next=i),i}function xo(e){e.next.prev=e.prev,e.prev.next=e.next,e.prevZ&&(e.prevZ.nextZ=e.nextZ),e.nextZ&&(e.nextZ.prevZ=e.prevZ)}function So(e,t,n){return{i:e,x:t,y:n,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function Co(e,t,n,r){let i=0;for(let a=t,o=n-r;a<n;a+=r)i+=(e[o]-e[a])*(e[a+1]+e[o+1]),o=a;return i}var wo=class{static triangulate(e,t,n=2){return Wa(e,t,n)}},To=class e{static area(e){let t=e.length,n=0;for(let r=t-1,i=0;i<t;r=i++)n+=e[r].x*e[i].y-e[i].x*e[r].y;return n*.5}static isClockWise(t){return e.area(t)<0}static triangulateShape(e,t){let n=[],r=[],i=[];Eo(e),Do(n,e);let a=e.length;t.forEach(Eo);for(let e=0;e<t.length;e++)r.push(a),a+=t[e].length,Do(n,t[e]);let o=wo.triangulate(n,r);for(let e=0;e<o.length;e+=3)i.push(o.slice(e,e+3));return i}};function Eo(e){let t=e.length;t>2&&e[t-1].equals(e[0])&&e.pop()}function Do(e,t){for(let n=0;n<t.length;n++)e.push(t[n].x),e.push(t[n].y)}var Oo=class e extends Li{constructor(e=1,t=1,n=1,r=1){super(),this.type=`PlaneGeometry`,this.parameters={width:e,height:t,widthSegments:n,heightSegments:r};let i=e/2,a=t/2,o=Math.floor(n),s=Math.floor(r),c=o+1,l=s+1,u=e/o,d=t/s,f=[],p=[],m=[],h=[];for(let e=0;e<l;e++){let t=e*d-a;for(let n=0;n<c;n++){let r=n*u-i;p.push(r,-t,0),m.push(0,0,1),h.push(n/o),h.push(1-e/s)}}for(let e=0;e<s;e++)for(let t=0;t<o;t++){let n=t+c*e,r=t+c*(e+1),i=t+1+c*(e+1),a=t+1+c*e;f.push(n,r,a),f.push(r,i,a)}this.setIndex(f),this.setAttribute(`position`,new Ti(p,3)),this.setAttribute(`normal`,new Ti(m,3)),this.setAttribute(`uv`,new Ti(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.width,t.height,t.widthSegments,t.heightSegments)}};function ko(e){let t={};for(let n in e){t[n]={};for(let r in e[n]){let i=e[n][r];if(jo(i))i.isRenderTargetTexture?(V(`UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms().`),t[n][r]=null):t[n][r]=i.clone();else if(Array.isArray(i)){if(jo(i[0])){let e=[];for(let t=0,n=i.length;t<n;t++)e[t]=i[t].clone();t[n][r]=e}else t[n][r]=i.slice()}else t[n][r]=i}}return t}function Ao(e){let t={};for(let n=0;n<e.length;n++){let r=ko(e[n]);for(let e in r)t[e]=r[e]}return t}function jo(e){return e&&(e.isColor||e.isMatrix3||e.isMatrix4||e.isVector2||e.isVector3||e.isVector4||e.isTexture||e.isQuaternion)}function Mo(e){let t=[];for(let n=0;n<e.length;n++)t.push(e[n].clone());return t}function No(e){let t=e.getRenderTarget();return t===null?e.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:Gn.workingColorSpace}var Po={clone:ko,merge:Ao},Fo=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Io=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Lo=class extends qi{constructor(e){super(),this.isShaderMaterial=!0,this.type=`ShaderMaterial`,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Fo,this.fragmentShader=Io,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=ko(e.uniforms),this.uniformsGroups=Mo(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let n in this.uniforms){let r=this.uniforms[n].value;r&&r.isTexture?t.uniforms[n]={type:`t`,value:r.toJSON(e).uuid}:r&&r.isColor?t.uniforms[n]={type:`c`,value:r.getHex()}:r&&r.isVector2?t.uniforms[n]={type:`v2`,value:r.toArray()}:r&&r.isVector3?t.uniforms[n]={type:`v3`,value:r.toArray()}:r&&r.isVector4?t.uniforms[n]={type:`v4`,value:r.toArray()}:r&&r.isMatrix3?t.uniforms[n]={type:`m3`,value:r.toArray()}:r&&r.isMatrix4?t.uniforms[n]={type:`m4`,value:r.toArray()}:t.uniforms[n]={value:r}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let e in this.extensions)this.extensions[e]===!0&&(n[e]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let n in e.uniforms){let r=e.uniforms[n];switch(this.uniforms[n]={},r.type){case`t`:this.uniforms[n].value=t[r.value]||null;break;case`c`:this.uniforms[n].value=new q().setHex(r.value);break;case`v2`:this.uniforms[n].value=new W().fromArray(r.value);break;case`v3`:this.uniforms[n].value=new G().fromArray(r.value);break;case`v4`:this.uniforms[n].value=new nr().fromArray(r.value);break;case`m3`:this.uniforms[n].value=new K().fromArray(r.value);break;case`m4`:this.uniforms[n].value=new sr().fromArray(r.value);break;default:this.uniforms[n].value=r.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let t in e.extensions)this.extensions[t]=e.extensions[t];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},Ro=class extends Lo{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type=`RawShaderMaterial`}},zo=class extends qi{constructor(e){super(),this.isMeshLambertMaterial=!0,this.type=`MeshLambertMaterial`,this.color=new q(0xffffff),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new q(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new W(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new _r,this.combine=0,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap=`round`,this.wireframeLinejoin=`round`,this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.envMapIntensity=e.envMapIntensity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},Bo=class extends qi{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type=`MeshDepthMaterial`,this.depthPacking=B,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},Vo=class extends qi{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type=`MeshDistanceMaterial`,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function Ho(e,t){return!e||e.constructor===t?e:typeof t.BYTES_PER_ELEMENT==`number`?new t(e):Array.prototype.slice.call(e)}function Uo(e){return e!==void 0&&e.inTangents!==void 0&&e.outTangents!==void 0}var Wo=class{constructor(e,t,n,r){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=r===void 0?new t.constructor(n):r,this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,r=t[n],i=t[n-1];e:{t:{let a;n:{r:if(!(e<r)){for(let a=n+2;;){if(r===void 0){if(e<i)break r;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(i=r,r=t[++n],e<r)break t}a=t.length;break n}if(!(e>=i)){let o=t[1];e<o&&(n=2,i=o);for(let a=n-2;;){if(i===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===a)break;if(r=i,i=t[--n-1],e>=i)break t}a=n,n=0;break n}break e}for(;n<a;){let r=n+a>>>1;e<t[r]?a=r:n=r+1}if(r=t[n],i=t[n-1],i===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(r===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,i,r)}return this.interpolate_(n,i,e,r)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,r=this.valueSize,i=e*r;for(let e=0;e!==r;++e)t[e]=n[i+e];return t}interpolate_(){throw Error(`THREE.Interpolant: Call to abstract method.`)}intervalChanged_(){}},Go=class extends Wo{constructor(e,t,n,r){super(e,t,n,r),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Ht,endingEnd:Ht}}intervalChanged_(e,t,n){let r=this.parameterPositions,i=e-2,a=e+1,o=r[i],s=r[a];if(o===void 0)switch(this.getSettings_().endingStart){case Ut:i=e,o=2*t-n;break;case Wt:i=r.length-2,o=t+r[i]-r[i+1];break;default:i=e,o=n}if(s===void 0)switch(this.getSettings_().endingEnd){case Ut:a=e,s=2*n-t;break;case Wt:a=1,s=n+r[1]-r[0];break;default:a=e-1,s=t}let c=(n-t)*.5,l=this.valueSize;this._weightPrev=c/(t-o),this._weightNext=c/(s-n),this._offsetPrev=i*l,this._offsetNext=a*l}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,f=this._weightNext,p=(n-t)/(r-t),m=p*p,h=m*p,g=-d*h+2*d*m-d*p,_=(1+d)*h+(-1.5-2*d)*m+(-.5+d)*p+1,v=(-1-f)*h+(1.5+f)*m+.5*p,y=f*h-f*m;for(let e=0;e!==o;++e)i[e]=g*a[l+e]+_*a[c+e]+v*a[s+e]+y*a[u+e];return i}},Ko=class extends Wo{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=(n-t)/(r-t),u=1-l;for(let e=0;e!==o;++e)i[e]=a[c+e]*u+a[s+e]*l;return i}},qo=class extends Wo{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e){return this.copySampleValue_(e-1)}},Jo=class extends Wo{interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=this.inTangents,u=this.outTangents;if(!l||!u){let e=(n-t)/(r-t),l=1-e;for(let t=0;t!==o;++t)i[t]=a[c+t]*l+a[s+t]*e;return i}let d=o*2,f=e-1;for(let p=0;p!==o;++p){let o=a[c+p],m=a[s+p],h=f*d+p*2,g=u[h],_=u[h+1],v=e*d+p*2,y=l[v],b=l[v+1],x=Zo(n,t,g,y,r);i[p]=Yo(x,o,_,b,m)}return i}};function Yo(e,t,n,r,i){let a=1-e;return a*a*a*t+3*a*a*e*n+3*a*e*e*r+e*e*e*i}function Xo(e,t,n,r,i){let a=1-e;return 3*a*a*(n-t)+6*a*e*(r-n)+3*e*e*(i-r)}function Zo(e,t,n,r,i){let a=(e-t)/(i-t);for(let o=0;o<8;o++){let o=Yo(a,t,n,r,i)-e;if(Math.abs(o)<1e-10)break;let s=Xo(a,t,n,r,i);if(Math.abs(s)<1e-10)break;a=Math.max(0,Math.min(1,a-o/s))}return a}var Qo=class{constructor(e,t,n,r){if(e===void 0)throw Error(`THREE.KeyframeTrack: track name is undefined`);if(t===void 0||t.length===0)throw Error(`THREE.KeyframeTrack: no keyframes in track named `+e);this.name=e,this.times=Ho(t,this.TimeBufferType),this.values=Ho(n,this.ValueBufferType),this.setInterpolation(r||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:Ho(e.times,Array),values:Ho(e.values,Array)};let t=e.getInterpolation();t!==e.DefaultInterpolation&&(n.interpolation=t),Uo(e.settings)&&(n.settings={inTangents:Ho(e.settings.inTangents,Array),outTangents:Ho(e.settings.outTangents,Array)})}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new qo(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Ko(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Go(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new Jo(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case Rt:t=this.InterpolantFactoryMethodDiscrete;break;case zt:t=this.InterpolantFactoryMethodLinear;break;case Bt:t=this.InterpolantFactoryMethodSmooth;break;case Vt:t=this.InterpolantFactoryMethodBezier}if(t===void 0){let t=`unsupported interpolation for `+this.ValueTypeName+` keyframe track named `+this.name;if(this.createInterpolant===void 0){if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw Error(t)}return V(`KeyframeTrack:`,t),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Rt;case this.InterpolantFactoryMethodLinear:return zt;case this.InterpolantFactoryMethodSmooth:return Bt;case this.InterpolantFactoryMethodBezier:return Vt}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]+=e;Uo(this.settings)&&($o(this.settings.inTangents,e),$o(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]*=e;Uo(this.settings)&&(es(this.settings.inTangents,e),es(this.settings.outTangents,e))}return this}trim(e,t){let n=this.times,r=n.length,i=0,a=r-1;for(;i!==r&&n[i]<e;)++i;for(;a!==-1&&n[a]>t;)--a;if(++a,i!==0||a!==r){i>=a&&(a=Math.max(a,1),i=a-1);let e=this.getValueSize();this.times=n.slice(i,a),this.values=this.values.slice(i*e,a*e)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(H(`KeyframeTrack: Invalid value size in track.`,this),e=!1);let n=this.times,r=this.values,i=n.length;i===0&&(H(`KeyframeTrack: Track is empty.`,this),e=!1);let a=null;for(let t=0;t!==i;t++){let r=n[t];if(typeof r==`number`&&isNaN(r)){H(`KeyframeTrack: Time is not a valid number.`,this,t,r),e=!1;break}if(a!==null&&a>r){H(`KeyframeTrack: Out of order keys.`,this,t,r,a),e=!1;break}a=r}if(r!==void 0&&en(r))for(let t=0,n=r.length;t!==n;++t){let n=r[t];if(isNaN(n)){H(`KeyframeTrack: Value is not a valid number.`,this,t,n),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),r=this.getInterpolation()===Bt,i=e.length-1,a=1;for(let o=1;o<i;++o){let i=!1,s=e[o];if(s!==e[o+1]&&(o!==1||s!==e[0])){if(r)i=!0;else{let e=o*n,r=e-n,a=e+n;for(let o=0;o!==n;++o){let n=t[e+o];if(n!==t[r+o]||n!==t[a+o]){i=!0;break}}}}if(i){if(o!==a){e[a]=e[o];let r=o*n,i=a*n;for(let e=0;e!==n;++e)t[i+e]=t[r+e]}++a}}if(i>0){e[a]=e[i];for(let e=i*n,r=a*n,o=0;o!==n;++o)t[r+o]=t[e+o];++a}return a===e.length?(this.times=e,this.values=t):(this.times=e.slice(0,a),this.values=t.slice(0,a*n)),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=new this.constructor(this.name,e,t);return n.createInterpolant=this.createInterpolant,Uo(this.settings)&&(n.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),n}};function $o(e,t){for(let n=0,r=e.length;n!==r;n+=2)e[n]+=t}function es(e,t){for(let n=0,r=e.length;n!==r;n+=2)e[n]*=t}Qo.prototype.ValueTypeName=``,Qo.prototype.TimeBufferType=Float32Array,Qo.prototype.ValueBufferType=Float32Array,Qo.prototype.DefaultInterpolation=zt;var ts=class extends Qo{constructor(e,t,n){super(e,t,n)}};ts.prototype.ValueTypeName=`bool`,ts.prototype.ValueBufferType=Array,ts.prototype.DefaultInterpolation=Rt,ts.prototype.InterpolantFactoryMethodLinear=void 0,ts.prototype.InterpolantFactoryMethodSmooth=void 0;var ns=class extends Qo{constructor(e,t,n,r){super(e,t,n,r)}};ns.prototype.ValueTypeName=`color`;var rs=class extends Qo{constructor(e,t,n,r){super(e,t,n,r)}};rs.prototype.ValueTypeName=`number`;var is=class extends Wo{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=(n-t)/(r-t),c=e*o;for(let e=c+o;c!==e;c+=4)Rn.slerpFlat(i,0,a,c-o,a,c,s);return i}},as=class extends Qo{constructor(e,t,n,r){super(e,t,n,r)}InterpolantFactoryMethodLinear(e){return new is(this.times,this.values,this.getValueSize(),e)}};as.prototype.ValueTypeName=`quaternion`,as.prototype.InterpolantFactoryMethodSmooth=void 0;var os=class extends Qo{constructor(e,t,n){super(e,t,n)}};os.prototype.ValueTypeName=`string`,os.prototype.ValueBufferType=Array,os.prototype.DefaultInterpolation=Rt,os.prototype.InterpolantFactoryMethodLinear=void 0,os.prototype.InterpolantFactoryMethodSmooth=void 0;var ss=class extends Qo{constructor(e,t,n,r){super(e,t,n,r)}};ss.prototype.ValueTypeName=`vector`;var cs=class extends Pr{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type=`Light`,this.color=new q(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}},ls=class extends cs{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type=`HemisphereLight`,this.position.copy(Pr.DEFAULT_UP),this.updateMatrix(),this.groundColor=new q(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){let t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}},us=new sr,ds=new G,fs=new G,ps=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new W(512,512),this.mapType=Ne,this.map=null,this.mapPass=null,this.matrix=new sr,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Da,this._frameExtents=new W(1,1),this._viewportCount=1,this._viewports=[new nr(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;ds.setFromMatrixPosition(e.matrixWorld),t.position.copy(ds),fs.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(fs),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,n,r){us.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),n.setFromProjectionMatrix(us,e.coordinateSystem,e.reversedDepth);let i=this._frameExtents,a=r?r.z/i.x:1,o=r?r.w/i.y:1,s=r?r.x/i.x:0,c=r?r.y/i.y:0;e.coordinateSystem===2001||e.reversedDepth?t.set(.5*a,0,0,.5*a+s,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):t.set(.5*a,0,0,.5*a+s,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),t.multiply(us)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},ms=new G,hs=new Rn,gs=new G,_s=class extends Pr{constructor(){super(),this.isCamera=!0,this.type=`Camera`,this.matrixWorldInverse=new sr,this.projectionMatrix=new sr,this.projectionMatrixInverse=new sr,this.coordinateSystem=Qt,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(ms,hs,gs),gs.x===1&&gs.y===1&&gs.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(ms,hs,gs.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){super.updateWorldMatrix(e,t,n),this.matrixWorld.decompose(ms,hs,gs),gs.x===1&&gs.y===1&&gs.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(ms,hs,gs.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},vs=new G,ys=new W,bs=new W,xs=class extends _s{constructor(e=50,t=1,n=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type=`PerspectiveCamera`,this.fov=e,this.zoom=1,this.near=n,this.far=r,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=mn*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(pn*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return mn*2*Math.atan(Math.tan(pn*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){vs.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(vs.x,vs.y).multiplyScalar(-e/vs.z),vs.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(vs.x,vs.y).multiplyScalar(-e/vs.z)}getViewSize(e,t){return this.getViewBounds(e,ys,bs),t.subVectors(bs,ys)}setViewOffset(e,t,n,r,i,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=i,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(pn*.5*this.fov)/this.zoom,n=2*t,r=this.aspect*n,i=-.5*r,a=this.view;if(this.view!==null&&this.view.enabled){let e=a.fullWidth,o=a.fullHeight;i+=a.offsetX*r/e,t-=a.offsetY*n/o,r*=a.width/e,n*=a.height/o}let o=this.filmOffset;o!==0&&(i+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(i,i+r,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},Ss=class extends _s{constructor(e=-1,t=1,n=1,r=-1,i=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type=`OrthographicCamera`,this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=r,this.near=i,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,r,i,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=i,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,r=(this.top+this.bottom)/2,i=n-e,a=n+e,o=r+t,s=r-t;if(this.view!==null&&this.view.enabled){let e=(this.right-this.left)/this.view.fullWidth/this.zoom,t=(this.top-this.bottom)/this.view.fullHeight/this.zoom;i+=e*this.view.offsetX,a=i+e*this.view.width,o-=t*this.view.offsetY,s=o-t*this.view.height}this.projectionMatrix.makeOrthographic(i,a,o,s,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},Cs=class extends ps{constructor(){super(new Ss(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},ws=class extends cs{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type=`DirectionalLight`,this.position.copy(Pr.DEFAULT_UP),this.updateMatrix(),this.target=new Pr,this.shadow=new Cs}dispose(){super.dispose(),this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}},Ts=class extends cs{constructor(e,t){super(e,t),this.isAmbientLight=!0,this.type=`AmbientLight`}},Es=class extends Li{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type=`InstancedBufferGeometry`,this.instanceCount=1/0}copy(e){return super.copy(e),this.instanceCount=e.instanceCount,this}toJSON(){let e=super.toJSON();return e.instanceCount=this.instanceCount,e.isInstancedBufferGeometry=!0,e}},Ds=-90,Os=1,ks=class extends Pr{constructor(e,t,n){super(),this.type=`CubeCamera`,this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let r=new xs(Ds,Os,e,t);r.layers=this.layers,this.add(r);let i=new xs(Ds,Os,e,t);i.layers=this.layers,this.add(i);let a=new xs(Ds,Os,e,t);a.layers=this.layers,this.add(a);let o=new xs(Ds,Os,e,t);o.layers=this.layers,this.add(o);let s=new xs(Ds,Os,e,t);s.layers=this.layers,this.add(s);let c=new xs(Ds,Os,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,r,i,a,o,s]=t;for(let e of t)this.remove(e);if(e===2e3)n.up.set(0,1,0),n.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),i.up.set(0,0,-1),i.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),s.up.set(0,1,0),s.lookAt(0,0,-1);else if(e===2001)n.up.set(0,-1,0),n.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),i.up.set(0,0,1),i.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),s.up.set(0,-1,0),s.lookAt(0,0,-1);else throw Error(`THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: `+e);for(let e of t)this.add(e),e.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[i,a,o,s,c,l]=this.children,u=e.getRenderTarget(),d=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),p=e.xr.enabled;e.xr.enabled=!1;let m=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let h=!1;h=e.isWebGLRenderer===!0?e.state.buffers.depth.getReversed():e.reversedDepthBuffer,e.setRenderTarget(n,0,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,i),e.setRenderTarget(n,1,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,2,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,3,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,s),e.setRenderTarget(n,4,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),n.texture.mipmapsAutoUpdate=m,e.setRenderTarget(n,5,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(u,d,f),e.xr.enabled=p,n.texture.needsPMREMUpdate=!0}},As=class extends xs{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}},js=`\\[\\]\\.:\\/`,Ms=RegExp(`[\\[\\]\\.:\\/]`,`g`),Ns=`[^\\[\\]\\.:\\/]`,Ps=`[^`+js.replace(`\\.`,``)+`]`,Fs=`((?:WC+[\\/:])*)`.replace(`WC`,Ns),Is=`(WCOD+)?`.replace(`WCOD`,Ps),Ls=`(?:\\.(WC+)(?:\\[(.+)\\])?)?`.replace(`WC`,Ns),Rs=`\\.(WC+)(?:\\[(.+)\\])?`.replace(`WC`,Ns),zs=RegExp(`^`+Fs+Is+Ls+Rs+`$`),Bs=[`material`,`materials`,`bones`,`map`],Vs=class{constructor(e,t,n){let r=n||Hs.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,r)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,r=this._bindings[n];r!==void 0&&r.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let r=this._targetGroup.nCachedObjects_,i=n.length;r!==i;++r)n[r].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},Hs=class e{constructor(t,n,r){this.path=n,this.parsedPath=r||e.parseTrackName(n),this.node=e.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,n,r){return t&&t.isAnimationObjectGroup?new e.Composite(t,n,r):new e(t,n,r)}static sanitizeNodeName(e){return e.replace(/\s/g,`_`).replace(Ms,``)}static parseTrackName(e){let t=zs.exec(e);if(t===null)throw Error(`THREE.PropertyBinding: Cannot parse trackName: `+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},r=n.nodeName&&n.nodeName.lastIndexOf(`.`);if(r!==void 0&&r!==-1){let e=n.nodeName.substring(r+1);Bs.indexOf(e)!==-1&&(n.nodeName=n.nodeName.substring(0,r),n.objectName=e)}if(n.propertyName===null||n.propertyName.length===0)throw Error(`THREE.PropertyBinding: can not parse propertyName from trackName: `+e);return n}static findNode(e,t){if(t===void 0||t===``||t===`.`||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(e){for(let r=0;r<e.length;r++){let i=e[r];if(i.name===t||i.uuid===t)return i;let a=n(i.children);if(a)return a}return null},r=n(e.children);if(r)return r}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)e[t++]=n[r]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let t=this.node,n=this.parsedPath,r=n.objectName,i=n.propertyName,a=n.propertyIndex;if(t||(t=e.findNode(this.rootNode,n.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){V(`PropertyBinding: No target node found for track: `+this.path+`.`);return}if(r){let e=n.objectIndex;switch(r){case`materials`:if(!t.material){H(`PropertyBinding: Can not bind to material as node does not have a material.`,this);return}if(!t.material.materials){H(`PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.`,this);return}t=t.material.materials;break;case`bones`:if(!t.skeleton){H(`PropertyBinding: Can not bind to bones as node does not have a skeleton.`,this);return}t=t.skeleton.bones;for(let n=0;n<t.length;n++)if(t[n].name===e){e=n;break}break;case`map`:if(`map`in t){t=t.map;break}if(!t.material){H(`PropertyBinding: Can not bind to material as node does not have a material.`,this);return}if(!t.material.map){H(`PropertyBinding: Can not bind to material.map as node.material does not have a map.`,this);return}t=t.material.map;break;default:if(t[r]===void 0){H(`PropertyBinding: Can not bind to objectName of node undefined.`,this);return}t=t[r]}if(e!==void 0){if(t[e]===void 0){H(`PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.`,this,t);return}t=t[e]}}let o=t[i];if(o===void 0){H(`PropertyBinding: Trying to update property for track: `+n.nodeName+`.`+i+` but it wasn't found.`,t);return}let s=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?s=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(s=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(a!==void 0){if(i===`morphTargetInfluences`){if(!t.geometry){H(`PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.`,this);return}if(!t.geometry.morphAttributes){H(`PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.`,this);return}t.morphTargetDictionary[a]!==void 0&&(a=t.morphTargetDictionary[a])}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=a}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=i;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][s]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Hs.Composite=Vs,Hs.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3},Hs.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2},Hs.prototype.GetterByBindingType=[Hs.prototype._getValue_direct,Hs.prototype._getValue_array,Hs.prototype._getValue_arrayElement,Hs.prototype._getValue_toArray],Hs.prototype.SetterByBindingTypeAndVersioning=[[Hs.prototype._setValue_direct,Hs.prototype._setValue_direct_setNeedsUpdate,Hs.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Hs.prototype._setValue_array,Hs.prototype._setValue_array_setNeedsUpdate,Hs.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Hs.prototype._setValue_arrayElement,Hs.prototype._setValue_arrayElement_setNeedsUpdate,Hs.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Hs.prototype._setValue_fromArray,Hs.prototype._setValue_fromArray_setNeedsUpdate,Hs.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Us=new sr,Ws=class{constructor(e,t,n=0,r=1/0){this.ray=new Qi(e,t),this.near=n,this.far=r,this.camera=null,this.layers=new vr,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,t.projectionMatrix.elements[14]).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):H(`Raycaster: Unsupported camera type: `+t.type)}setFromXRController(e){return Us.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Us),this}intersectObject(e,t=!0,n=[]){return Ks(e,this,n,t),n.sort(Gs),n}intersectObjects(e,t=!0,n=[]){for(let r=0,i=e.length;r<i;r++)Ks(e[r],this,n,t);return n.sort(Gs),n}};function Gs(e,t){return e.distance-t.distance}function Ks(e,t,n,r){let i=!0;if(e.layers.test(t.layers)&&e.raycast(t,n)===!1&&(i=!1),i===!0&&r===!0){let r=e.children;for(let e=0,i=r.length;e<i;e++)Ks(r[e],t,n,!0)}}var qs=class{constructor(e=1,t=0,n=0){this.radius=e,this.phi=t,this.theta=n}set(e,t,n){return this.radius=e,this.phi=t,this.theta=n,this}copy(e){return this.radius=e.radius,this.phi=e.phi,this.theta=e.theta,this}makeSafe(){let e=1e-6;return this.phi=U(this.phi,e,Math.PI-e),this}setFromVector3(e){return this.setFromCartesianCoords(e.x,e.y,e.z)}setFromCartesianCoords(e,t,n){return this.radius=Math.sqrt(e*e+t*t+n*n),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(e,n),this.phi=Math.acos(U(t/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}};(class{static{this.prototype.isMatrix2=!0}constructor(e,t,n,r){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,r)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,r){let i=this.elements;return i[0]=e,i[2]=t,i[1]=n,i[3]=r,this}});var Js=class extends un{constructor(e,t=null){super(),this.object=e,this.domElement=t,this.enabled=!0,this.state=-1,this.keys={},this.mouseButtons={LEFT:null,MIDDLE:null,RIGHT:null},this.touches={ONE:null,TWO:null}}connect(e){this.domElement!==null&&this.disconnect(),this.domElement=e}disconnect(){}dispose(){}update(){}};function Ys(e,t,n,r){let i=Xs(r);switch(n){case Ke:return e*t;case Ze:case Qe:return e*t/i.components*i.byteLength;case $e:case et:return e*t*2/i.components*i.byteLength;case qe:return e*t*3/i.components*i.byteLength;case Je:case tt:return e*t*4/i.components*i.byteLength;case nt:case rt:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case it:case at:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case st:case lt:return Math.max(e,16)*Math.max(t,8)/4;case ot:case ct:return Math.max(e,8)*Math.max(t,8)/2;case ut:case dt:case pt:case mt:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case ft:case ht:case gt:case _t:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case vt:return Math.floor((e+4)/5)*Math.floor((t+3)/4)*16;case yt:return Math.floor((e+4)/5)*Math.floor((t+4)/5)*16;case bt:return Math.floor((e+5)/6)*Math.floor((t+4)/5)*16;case xt:return Math.floor((e+5)/6)*Math.floor((t+5)/6)*16;case St:return Math.floor((e+7)/8)*Math.floor((t+4)/5)*16;case Ct:return Math.floor((e+7)/8)*Math.floor((t+5)/6)*16;case wt:return Math.floor((e+7)/8)*Math.floor((t+7)/8)*16;case Tt:return Math.floor((e+9)/10)*Math.floor((t+4)/5)*16;case Et:return Math.floor((e+9)/10)*Math.floor((t+5)/6)*16;case Dt:return Math.floor((e+9)/10)*Math.floor((t+7)/8)*16;case Ot:return Math.floor((e+9)/10)*Math.floor((t+9)/10)*16;case kt:return Math.floor((e+11)/12)*Math.floor((t+9)/10)*16;case At:return Math.floor((e+11)/12)*Math.floor((t+11)/12)*16;case jt:case Mt:case Nt:return Math.ceil(e/4)*Math.ceil(t/4)*16;case Pt:case Ft:return Math.ceil(e/4)*Math.ceil(t/4)*8;case It:case Lt:return Math.ceil(e/4)*Math.ceil(t/4)*16}throw Error(`Unable to determine texture byte length for ${n} format.`)}function Xs(e){switch(e){case Ne:case Pe:return{byteLength:1,components:1};case Ie:case Fe:case Be:return{byteLength:2,components:1};case Ve:case He:return{byteLength:2,components:4};case Re:case Le:case ze:return{byteLength:4,components:1};case We:case Ge:return{byteLength:4,components:3}}throw Error(`THREE.TextureUtils: Unknown texture type ${e}.`)}typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`register`,{detail:{revision:`187`}})),typeof window<`u`&&(window.__THREE__?V(`WARNING: Multiple instances of Three.js being imported.`):window.__THREE__=`187`);function Zs(){let e=null,t=!1,n=null,r=null;function i(t,a){r=e.requestAnimationFrame(i),n(t,a)}return{start:function(){t!==!0&&n!==null&&e!==null&&(r=e.requestAnimationFrame(i),t=!0)},stop:function(){e!==null&&e.cancelAnimationFrame(r),t=!1},setAnimationLoop:function(e){n=e},setContext:function(t){e=t}}}function Qs(e){let t=new WeakMap;function n(t,n){let r=t.array,i=t.usage,a=r.byteLength,o=e.createBuffer();e.bindBuffer(n,o),e.bufferData(n,r,i),t.onUploadCallback();let s;if(r instanceof Float32Array)s=e.FLOAT;else if(typeof Float16Array<`u`&&r instanceof Float16Array)s=e.HALF_FLOAT;else if(r instanceof Uint16Array)s=t.isFloat16BufferAttribute?e.HALF_FLOAT:e.UNSIGNED_SHORT;else if(r instanceof Int16Array)s=e.SHORT;else if(r instanceof Uint32Array)s=e.UNSIGNED_INT;else if(r instanceof Int32Array)s=e.INT;else if(r instanceof Int8Array)s=e.BYTE;else if(r instanceof Uint8Array)s=e.UNSIGNED_BYTE;else if(r instanceof Uint8ClampedArray)s=e.UNSIGNED_BYTE;else throw Error(`THREE.WebGLAttributes: Unsupported buffer data format: `+r);return{buffer:o,type:s,bytesPerElement:r.BYTES_PER_ELEMENT,version:t.version,size:a}}function r(t,n,r){let i=n.array,a=n.updateRanges;if(e.bindBuffer(r,t),a.length===0)e.bufferSubData(r,0,i);else{a.sort((e,t)=>e.start-t.start);let t=0;for(let e=1;e<a.length;e++){let n=a[t],r=a[e];r.start<=n.start+n.count+1?n.count=Math.max(n.count,r.start+r.count-n.start):(++t,a[t]=r)}a.length=t+1;for(let t=0,n=a.length;t<n;t++){let n=a[t];e.bufferSubData(r,n.start*i.BYTES_PER_ELEMENT,i,n.start,n.count)}n.clearUpdateRanges()}n.onUploadCallback()}function i(e){return e.isInterleavedBufferAttribute&&(e=e.data),t.get(e)}function a(n){n.isInterleavedBufferAttribute&&(n=n.data);let r=t.get(n);r&&(e.deleteBuffer(r.buffer),t.delete(n))}function o(e,i){if(e.isInterleavedBufferAttribute&&(e=e.data),e.isGLBufferAttribute){let n=t.get(e);(!n||n.version<e.version)&&t.set(e,{buffer:e.buffer,type:e.type,bytesPerElement:e.elementSize,version:e.version});return}let a=t.get(e);if(a===void 0)t.set(e,n(e,i));else if(a.version<e.version){if(a.size!==e.array.byteLength)throw Error(`THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.`);r(a.buffer,e,i),a.version=e.version}}return{get:i,remove:a,update:o}}var $s={alphahash_fragment:`#ifdef USE_ALPHAHASH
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
}`},J={common:{diffuse:{value:new q(0xffffff)},opacity:{value:1},map:{value:null},mapTransform:{value:new K},alphaMap:{value:null},alphaMapTransform:{value:new K},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new K}},envmap:{envMap:{value:null},envMapRotation:{value:new K},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new K}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new K}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new K},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new K},normalScale:{value:new W(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new K},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new K}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new K}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new K}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new q(0xffffff)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new q(0xffffff)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new K},alphaTest:{value:0},uvTransform:{value:new K}},sprite:{diffuse:{value:new q(0xffffff)},opacity:{value:1},center:{value:new W(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new K},alphaMap:{value:null},alphaMapTransform:{value:new K},alphaTest:{value:0}}},ec={basic:{uniforms:Ao([J.common,J.specularmap,J.envmap,J.aomap,J.lightmap,J.fog]),vertexShader:$s.meshbasic_vert,fragmentShader:$s.meshbasic_frag},lambert:{uniforms:Ao([J.common,J.specularmap,J.envmap,J.aomap,J.lightmap,J.emissivemap,J.bumpmap,J.normalmap,J.displacementmap,J.fog,J.lights,{emissive:{value:new q(0)},envMapIntensity:{value:1}}]),vertexShader:$s.meshlambert_vert,fragmentShader:$s.meshlambert_frag},phong:{uniforms:Ao([J.common,J.specularmap,J.envmap,J.aomap,J.lightmap,J.emissivemap,J.bumpmap,J.normalmap,J.displacementmap,J.fog,J.lights,{emissive:{value:new q(0)},specular:{value:new q(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:$s.meshphong_vert,fragmentShader:$s.meshphong_frag},standard:{uniforms:Ao([J.common,J.envmap,J.aomap,J.lightmap,J.emissivemap,J.bumpmap,J.normalmap,J.displacementmap,J.roughnessmap,J.metalnessmap,J.fog,J.lights,{emissive:{value:new q(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:$s.meshphysical_vert,fragmentShader:$s.meshphysical_frag},toon:{uniforms:Ao([J.common,J.aomap,J.lightmap,J.emissivemap,J.bumpmap,J.normalmap,J.displacementmap,J.gradientmap,J.fog,J.lights,{emissive:{value:new q(0)}}]),vertexShader:$s.meshtoon_vert,fragmentShader:$s.meshtoon_frag},matcap:{uniforms:Ao([J.common,J.bumpmap,J.normalmap,J.displacementmap,J.fog,{matcap:{value:null}}]),vertexShader:$s.meshmatcap_vert,fragmentShader:$s.meshmatcap_frag},points:{uniforms:Ao([J.points,J.fog]),vertexShader:$s.points_vert,fragmentShader:$s.points_frag},dashed:{uniforms:Ao([J.common,J.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:$s.linedashed_vert,fragmentShader:$s.linedashed_frag},depth:{uniforms:Ao([J.common,J.displacementmap]),vertexShader:$s.depth_vert,fragmentShader:$s.depth_frag},normal:{uniforms:Ao([J.common,J.bumpmap,J.normalmap,J.displacementmap,{opacity:{value:1}}]),vertexShader:$s.meshnormal_vert,fragmentShader:$s.meshnormal_frag},sprite:{uniforms:Ao([J.sprite,J.fog]),vertexShader:$s.sprite_vert,fragmentShader:$s.sprite_frag},background:{uniforms:{uvTransform:{value:new K},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:$s.background_vert,fragmentShader:$s.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new K}},vertexShader:$s.backgroundCube_vert,fragmentShader:$s.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:$s.cube_vert,fragmentShader:$s.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:$s.equirect_vert,fragmentShader:$s.equirect_frag},distance:{uniforms:Ao([J.common,J.displacementmap,{referencePosition:{value:new G},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:$s.distance_vert,fragmentShader:$s.distance_frag},shadow:{uniforms:Ao([J.lights,J.fog,{color:{value:new q(0)},opacity:{value:1}}]),vertexShader:$s.shadow_vert,fragmentShader:$s.shadow_frag}};ec.physical={uniforms:Ao([ec.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new K},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new K},clearcoatNormalScale:{value:new W(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new K},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new K},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new K},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new K},sheen:{value:0},sheenColor:{value:new q(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new K},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new K},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new K},transmissionSamplerSize:{value:new W},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new K},attenuationDistance:{value:0},attenuationColor:{value:new q(0)},specularColor:{value:new q(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new K},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new K},anisotropyVector:{value:new W},anisotropyMap:{value:null},anisotropyMapTransform:{value:new K}}]),vertexShader:$s.meshphysical_vert,fragmentShader:$s.meshphysical_frag};var tc={r:0,b:0,g:0},nc=new sr,rc=new K;rc.set(-1,0,0,0,1,0,0,0,1);function ic(e,t,n,r,i,a){let o=new q(0),s=i===!0?0:1,c,l,u=null,d=0,f=null;function p(e){let n=e.isScene===!0?e.background:null;if(n&&n.isTexture){let r=e.backgroundBlurriness>0;n=t.get(n,r)}return n}function m(t){let r=!1,i=p(t);i===null?g(o,s):i&&i.isColor&&(g(i,1),r=!0);let c=e.xr.getEnvironmentBlendMode();c===`additive`?n.buffers.color.setClear(0,0,0,1,a):c===`alpha-blend`&&n.buffers.color.setClear(0,0,0,0,a),(e.autoClear||r)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil))}function h(t,n){let i=p(n);i&&i.isCubeTexture?(l===void 0&&(l=new da(new Ha(1,1,1),new Lo({name:`BackgroundCubeMaterial`,uniforms:ko(ec.backgroundCube.uniforms),vertexShader:ec.backgroundCube.vertexShader,fragmentShader:ec.backgroundCube.fragmentShader,side:1,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute(`normal`),l.geometry.deleteAttribute(`uv`),l.onBeforeRender=function(e,t,n){this.matrixWorld.copyPosition(n.matrixWorld)},Object.defineProperty(l.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),r.update(l)),l.material.uniforms.envMap.value=i,l.material.uniforms.backgroundBlurriness.value=n.backgroundBlurriness,l.material.uniforms.backgroundIntensity.value=n.backgroundIntensity,l.material.uniforms.backgroundRotation.value.setFromMatrix4(nc.makeRotationFromEuler(n.backgroundRotation)).transpose(),i.isRenderTargetTexture===!1&&l.material.uniforms.backgroundRotation.value.premultiply(rc),l.material.toneMapped=Gn.getTransfer(i.colorSpace)!==Jt,(u!==i||d!==i.version||f!==e.toneMapping)&&(l.material.needsUpdate=!0,u=i,d=i.version,f=e.toneMapping),l.layers.enableAll(),t.unshift(l,l.geometry,l.material,0,0,null)):i&&i.isTexture&&(c===void 0&&(c=new da(new Oo(2,2),new Lo({name:`BackgroundMaterial`,uniforms:ko(ec.background.uniforms),vertexShader:ec.background.vertexShader,fragmentShader:ec.background.fragmentShader,side:0,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute(`normal`),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),r.update(c)),c.material.uniforms.t2D.value=i,c.material.uniforms.backgroundIntensity.value=n.backgroundIntensity,c.material.toneMapped=Gn.getTransfer(i.colorSpace)!==Jt,i.matrixAutoUpdate===!0&&i.updateMatrix(),c.material.uniforms.uvTransform.value.copy(i.matrix),(u!==i||d!==i.version||f!==e.toneMapping)&&(c.material.needsUpdate=!0,u=i,d=i.version,f=e.toneMapping),c.layers.enableAll(),t.unshift(c,c.geometry,c.material,0,0,null))}function g(t,r){t.getRGB(tc,No(e)),n.buffers.color.setClear(tc.r,tc.g,tc.b,r,a)}function _(){l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return o},setClearColor:function(e,t=1){o.set(e),s=t,g(o,s)},getClearAlpha:function(){return s},setClearAlpha:function(e){s=e,g(o,s)},render:m,addToRenderList:h,dispose:_}}function ac(e,t){let n=e.getParameter(e.MAX_VERTEX_ATTRIBS),r={},i=f(null),a=i,o=!1;function s(n,r,i,s,c){let u=!1,f=d(n,s,i,r);a!==f&&(a=f,l(a.object)),u=p(n,s,i,c),u&&m(n,s,i,c),c!==null&&t.update(c,e.ELEMENT_ARRAY_BUFFER),(u||o)&&(o=!1,b(n,r,i,s),c!==null&&e.bindBuffer(e.ELEMENT_ARRAY_BUFFER,t.get(c).buffer))}function c(){return e.createVertexArray()}function l(t){return e.bindVertexArray(t)}function u(t){return e.deleteVertexArray(t)}function d(e,t,n,i){let a=i.wireframe===!0,o=r[t.id];o===void 0&&(o={},r[t.id]=o);let s=e.isInstancedMesh===!0?e.id:0,l=o[s];l===void 0&&(l={},o[s]=l);let u=l[n.id];u===void 0&&(u={},l[n.id]=u);let d=u[a];return d===void 0&&(d=f(c()),u[a]=d),d}function f(e){let t=[],r=[],i=[];for(let e=0;e<n;e++)t[e]=0,r[e]=0,i[e]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:t,enabledAttributes:r,attributeDivisors:i,object:e,attributes:{},index:null}}function p(e,t,n,r){let i=a.attributes,o=t.attributes,s=0,c=n.getAttributes();for(let t in c)if(c[t].location>=0){let n=i[t],r=o[t];if(r===void 0&&(t===`instanceMatrix`&&e.instanceMatrix&&(r=e.instanceMatrix),t===`instanceColor`&&e.instanceColor&&(r=e.instanceColor)),n===void 0||n.attribute!==r||r&&n.data!==r.data)return!0;s++}return a.attributesNum!==s||a.index!==r}function m(e,t,n,r){let i={},o=t.attributes,s=0,c=n.getAttributes();for(let t in c)if(c[t].location>=0){let n=o[t];n===void 0&&(t===`instanceMatrix`&&e.instanceMatrix&&(n=e.instanceMatrix),t===`instanceColor`&&e.instanceColor&&(n=e.instanceColor));let r={};r.attribute=n,n&&n.data&&(r.data=n.data),i[t]=r,s++}a.attributes=i,a.attributesNum=s,a.index=r}function h(){let e=a.newAttributes;for(let t=0,n=e.length;t<n;t++)e[t]=0}function g(e){_(e,0)}function _(t,n){let r=a.newAttributes,i=a.enabledAttributes,o=a.attributeDivisors;r[t]=1,i[t]===0&&(e.enableVertexAttribArray(t),i[t]=1),o[t]!==n&&(e.vertexAttribDivisor(t,n),o[t]=n)}function v(){let t=a.newAttributes,n=a.enabledAttributes;for(let r=0,i=n.length;r<i;r++)n[r]!==t[r]&&(e.disableVertexAttribArray(r),n[r]=0)}function y(t,n,r,i,a,o,s){s===!0?e.vertexAttribIPointer(t,n,r,a,o):e.vertexAttribPointer(t,n,r,i,a,o)}function b(n,r,i,a){h();let o=a.attributes,s=i.getAttributes(),c=r.defaultAttributeValues;for(let r in s){let i=s[r];if(i.location>=0){let s=o[r];if(s===void 0&&(r===`instanceMatrix`&&n.instanceMatrix&&(s=n.instanceMatrix),r===`instanceColor`&&n.instanceColor&&(s=n.instanceColor)),s!==void 0){let r=s.normalized,o=s.itemSize,c=t.get(s);if(c===void 0)continue;let l=c.buffer,u=c.type,d=c.bytesPerElement,f=u===e.INT||u===e.UNSIGNED_INT||s.gpuType===1013;if(s.isInterleavedBufferAttribute){let t=s.data,c=t.isInterleavedBuffer===!0?t.stride:t.itemSize,p=s.offset;if(t.isInstancedInterleavedBuffer||t.isInstancedBufferAttribute){for(let e=0;e<i.locationSize;e++)_(i.location+e,t.meshPerAttribute);n.isInstancedMesh!==!0&&a._maxInstanceCount===void 0&&(a._maxInstanceCount=t.meshPerAttribute*t.count)}else for(let e=0;e<i.locationSize;e++)g(i.location+e);e.bindBuffer(e.ARRAY_BUFFER,l);for(let e=0;e<i.locationSize;e++)y(i.location+e,o/i.locationSize,u,r,c*d,(p+o/i.locationSize*e)*d,f)}else{if(s.isInstancedBufferAttribute){for(let e=0;e<i.locationSize;e++)_(i.location+e,s.meshPerAttribute);n.isInstancedMesh!==!0&&a._maxInstanceCount===void 0&&(a._maxInstanceCount=s.meshPerAttribute*s.count)}else for(let e=0;e<i.locationSize;e++)g(i.location+e);e.bindBuffer(e.ARRAY_BUFFER,l);for(let e=0;e<i.locationSize;e++)y(i.location+e,o/i.locationSize,u,r,o*d,o/i.locationSize*e*d,f)}}else if(c!==void 0){let t=c[r];if(t!==void 0)switch(t.length){case 2:e.vertexAttrib2fv(i.location,t);break;case 3:e.vertexAttrib3fv(i.location,t);break;case 4:e.vertexAttrib4fv(i.location,t);break;default:e.vertexAttrib1fv(i.location,t)}}}}v()}function x(){T();for(let e in r){let t=r[e];for(let e in t){let n=t[e];for(let e in n){let t=n[e];for(let e in t)u(t[e].object),delete t[e];delete n[e]}}delete r[e]}}function S(e){if(r[e.id]===void 0)return;let t=r[e.id];for(let e in t){let n=t[e];for(let e in n){let t=n[e];for(let e in t)u(t[e].object),delete t[e];delete n[e]}}delete r[e.id]}function C(e){for(let t in r){let n=r[t];for(let t in n){let r=n[t];if(r[e.id]===void 0)continue;let i=r[e.id];for(let e in i)u(i[e].object),delete i[e];delete r[e.id]}}}function w(e){for(let t in r){let n=r[t],i=e.isInstancedMesh===!0?e.id:0,a=n[i];if(a!==void 0){for(let e in a){let t=a[e];for(let e in t)u(t[e].object),delete t[e];delete a[e]}delete n[i],Object.keys(n).length===0&&delete r[t]}}}function T(){E(),o=!0,a!==i&&(a=i,l(a.object))}function E(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:s,reset:T,resetDefaultState:E,dispose:x,releaseStatesOfGeometry:S,releaseStatesOfObject:w,releaseStatesOfProgram:C,initAttributes:h,enableAttribute:g,disableUnusedAttributes:v}}function oc(e,t,n){let r;this.setMode=function(e){r=e},this.render=function(t,i){e.drawArrays(r,t,i),n.update(i,r,1)},this.renderInstances=function(t,i,a){a!==0&&(e.drawArraysInstanced(r,t,i,a),n.update(i,r,a))},this.renderMultiDraw=function(e,i,a){if(a===0)return;t.get(`WEBGL_multi_draw`).multiDrawArraysWEBGL(r,e,0,i,0,a);let o=0;for(let e=0;e<a;e++)o+=i[e];n.update(o,r,1)}}function sc(e,t,n,r){let i;function a(){if(i!==void 0)return i;if(t.has(`EXT_texture_filter_anisotropic`)===!0){let n=t.get(`EXT_texture_filter_anisotropic`);i=e.getParameter(n.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i}function o(t){return t===1023||r.convert(t)===e.getParameter(e.IMPLEMENTATION_COLOR_READ_FORMAT)}function s(n){let i=n===1016&&(t.has(`EXT_color_buffer_half_float`)||t.has(`EXT_color_buffer_float`));return!(n!==1009&&n!==1015&&!i&&r.convert(n)!==e.getParameter(e.IMPLEMENTATION_COLOR_READ_TYPE))}function c(t){if(t===`highp`){if(e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.HIGH_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.HIGH_FLOAT).precision>0)return`highp`;t=`mediump`}return t===`mediump`&&e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.MEDIUM_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.MEDIUM_FLOAT).precision>0?`mediump`:`lowp`}let l=n.precision===void 0?`highp`:n.precision,u=c(l);u!==l&&(V(`WebGLRenderer:`,l,`not supported, using`,u,`instead.`),l=u);let d=n.reversedDepthBuffer===!0&&t.has(`EXT_clip_control`),f=n.logarithmicDepthBuffer===!0&&d===!1;n.reversedDepthBuffer===!0&&d===!1&&V(`WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer.`),n.logarithmicDepthBuffer===!0&&d===!0&&V(`WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.`);let p=e.getParameter(e.MAX_TEXTURE_IMAGE_UNITS),m=e.getParameter(e.MAX_VERTEX_TEXTURE_IMAGE_UNITS),h=e.getParameter(e.MAX_TEXTURE_SIZE),g=e.getParameter(e.MAX_CUBE_MAP_TEXTURE_SIZE),_=e.getParameter(e.MAX_VERTEX_ATTRIBS),v=e.getParameter(e.MAX_VERTEX_UNIFORM_VECTORS),y=e.getParameter(e.MAX_VARYING_VECTORS),b=e.getParameter(e.MAX_FRAGMENT_UNIFORM_VECTORS),x=e.getParameter(e.MAX_SAMPLES),S=e.getParameter(e.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:a,getMaxPrecision:c,textureFormatReadable:o,textureTypeReadable:s,precision:l,logarithmicDepthBuffer:f,reversedDepthBuffer:d,maxTextures:p,maxVertexTextures:m,maxTextureSize:h,maxCubemapSize:g,maxAttributes:_,maxVertexUniforms:v,maxVaryings:y,maxFragmentUniforms:b,maxSamples:x,samples:S}}function cc(e){let t=this,n=null,r=0,i=!1,a=!1,o=new Gi,s=new K,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(e,t){let n=e.length!==0||t||r!==0||i;return i=t,r=e.length,n},this.beginShadows=function(){a=!0,u(null)},this.endShadows=function(){a=!1},this.setGlobalState=function(e,t){n=u(e,t,0)},this.setState=function(t,o,s){let d=t.clippingPlanes,f=t.clipIntersection,p=t.clipShadows,m=e.get(t);if(!i||d===null||d.length===0||a&&!p)a?u(null):l();else{let e=a?0:r,t=e*4,i=m.clippingState||null;c.value=i,i=u(d,o,t,s);for(let e=0;e!==t;++e)i[e]=n[e];m.clippingState=i,this.numIntersection=f?this.numPlanes:0,this.numPlanes+=e}};function l(){c.value!==n&&(c.value=n,c.needsUpdate=r>0),t.numPlanes=r,t.numIntersection=0}function u(e,n,r,i){let a=e===null?0:e.length,l=null;if(a!==0){if(l=c.value,i!==!0||l===null){let t=r+a*4,i=n.matrixWorldInverse;s.getNormalMatrix(i),(l===null||l.length<t)&&(l=new Float32Array(t));for(let t=0,n=r;t!==a;++t,n+=4)o.copy(e[t]).applyMatrix4(i,s),o.normal.toArray(l,n),l[n+3]=o.constant}c.value=l,c.needsUpdate=!0}return t.numPlanes=a,t.numIntersection=0,l}}var lc=class extends ir{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},r=[n,n,n,n,n,n];this.texture=new La(r),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},r=new Ha(5,5,5),i=new Lo({name:`CubemapFromEquirect`,uniforms:ko(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:1,blending:0});i.uniforms.tEquirect.value=t;let a=new da(r,i),o=t.minFilter;return t.minFilter===1008&&(t.minFilter=z),new ks(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,n=!0,r=!0){let i=e.getRenderTarget();for(let i=0;i<6;i++)e.setRenderTarget(this,i),e.clear(t,n,r);e.setRenderTarget(i)}},uc=256,dc=3,fc=20,pc=256,mc=16,hc=3,gc=new G,_c=new q,vc=class e{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new ks(1,10,null),this._boxMesh=new da(new Ha(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,r=100,i={}){let{size:a=256,position:o=gc}=i,s=this._renderer;this._setSize(a);let c=this._allocateTarget(),l=this._getSourceTarget(!0);t>0&&(l.texture.mipmapsAutoUpdate=!1);let u=s.autoClear,d=s.autoClearColor,f=s.autoClearDepth,p=s.autoClearStencil,m=e.background;s.autoClear=!0,s.autoClearColor=!0,s.autoClearDepth=!0,s.autoClearStencil=!0,m===null&&(e.background=s.getClearColor(_c));let h=new ks(n,r,l);return h.position.copy(o),h.update(s,e),s.autoClear=u,s.autoClearColor=d,s.autoClearDepth=f,s.autoClearStencil=p,e.background=m,t>0&&(l.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Tc(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=wc(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(uc,Mn(e))}_fromTexture(e,t){e.mapping===301||e.mapping===302?this._setSize(e.image.length===0?uc:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let n=t||this._allocateTarget();return this._textureToCubemap(e),this._applyPMREM(n),n}_allocateTarget(){let e=this._cubeSize,t=yc(e,!1,!1),n=Math.log2(e)-dc;for(let r=0;r<=n;r++)t.texture.mipmaps.push({width:e>>r,height:e>>r});return t.texture.name=`PMREM`,t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=yc(t,!0,e)),this._sourceTarget}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(e,t,n){let r=this._boxMesh,i=this._cubeCamera;r.material=n,i.renderTarget=e,i.activeMipmapLevel=t;let a=e.width>>t;e.viewport.set(0,0,a,a),i.update(this._renderer,r),e.viewport.set(0,0,e.width,e.height)}_textureToCubemap(e){let t;e.mapping===301||e.mapping===302?(this._cubemapMaterial===null&&(this._cubemapMaterial=Tc()),t=this._cubemapMaterial,t.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=wc()),t=this._equirectMaterial),t.uniforms.envMap.value=e,this._renderCube(this._getSourceTarget(),0,t)}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=xc(),this._integrationMaterial=Sc());let n=this._cubeSize,r=t.texture.mipmaps.length-1,i=this._ggxMaterial.uniforms;i.envMap.value=this._sourceTarget.texture;let a=this._integrationMaterial.uniforms;a.envMap.value=this._sourceTarget.texture,a.sourceLod.value=Math.log2(n/mc);for(let o=0;o<=r;o++){let s=e.lodToRoughness(o,r);if(o>r-hc)a.roughness.value=s,this._renderCube(t,o,this._integrationMaterial);else{let e=s>0?Math.log2(n)+.5*Math.log2(6/(pc*s**4))+.5:0;i.roughness.value=s,i.lodBias.value=e,this._renderCube(t,o,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=Cc());let n=this._blurMaterial,r=n.uniforms,i=this._sourceTarget;r.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,r.envMap.value=i.texture,this._renderCube(e,0,n),r.envMap.value=e.texture,this._renderCube(i,0,n)}};function yc(e,t,n){return new lc(e,{minFilter:Me,generateMipmaps:t,type:Be,colorSpace:Kt,depthBuffer:n})}function bc(e,t,n){return new Lo({name:e,uniforms:t,vertexShader:$s.cube_vert,fragmentShader:n,side:1,blending:0,depthTest:!1,depthWrite:!1})}function xc(){return bc(`PMREMGGXConvolution`,{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${pc}u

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
	`)}function Sc(){return bc(`PMREMGGXIntegration`,{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:mc}},`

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
	`)}function Cc(){return bc(`PMREMSphericalGaussianBlur`,{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${fc}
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
	`)}function wc(){return bc(`PMREMEquirectangularToCubemap`,{envMap:{value:null}},`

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
	`)}function Tc(){return bc(`PMREMCubemapToCubemap`,{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function Ec(e){let t=new WeakMap,n=new WeakMap,r=null;function i(e,t=!1){return e==null?null:t?o(e):a(e)}function a(n){if(n&&n.isTexture){let r=n.mapping;if(r===303||r===304){if(t.has(n))return s(t.get(n).texture,n.mapping);{let r=n.image;if(r&&r.height>0){let i=new lc(r.height);return i.fromEquirectangularTexture(e,n),t.set(n,i),n.addEventListener(`dispose`,l),s(i.texture,n.mapping)}return null}}}return n}function o(t){if(t&&t.isTexture&&t.isPMREMTexture!==!0){let i=t.mapping,a=i===303||i===304,o=i===301||i===302;if(a||o){let i=n.get(t),s=i===void 0?0:i.texture.pmremVersion;if(t.isRenderTargetTexture&&t.pmremVersion!==s)return r===null&&(r=new vc(e)),i=a?r.fromEquirectangular(t,i):r.fromCubemap(t,i),i.texture.pmremVersion=t.pmremVersion,n.set(t,i),i.texture;if(i!==void 0)return i.texture;{let s=t.image;return a&&s&&s.height>0||o&&s&&c(s)?(r===null&&(r=new vc(e)),i=a?r.fromEquirectangular(t):r.fromCubemap(t),i.texture.pmremVersion=t.pmremVersion,n.set(t,i),t.addEventListener(`dispose`,u),i.texture):null}}}return t}function s(e,t){return t===303?e.mapping=301:t===304&&(e.mapping=302),e}function c(e){let t=0;for(let n=0;n<6;n++)e[n]!==void 0&&t++;return t===6}function l(e){let n=e.target;n.removeEventListener(`dispose`,l);let r=t.get(n);r!==void 0&&(t.delete(n),r.dispose())}function u(e){let t=e.target;t.removeEventListener(`dispose`,u);let r=n.get(t);r!==void 0&&(n.delete(t),r.dispose())}function d(){t=new WeakMap,n=new WeakMap,r!==null&&(r.dispose(),r=null)}return{get:i,dispose:d}}function Dc(e){let t={};function n(n){if(t[n]!==void 0)return t[n];let r=e.getExtension(n);return t[n]=r,r}return{has:function(e){return n(e)!==null},init:function(){n(`EXT_color_buffer_float`),n(`WEBGL_clip_cull_distance`),n(`OES_texture_float_linear`),n(`EXT_color_buffer_half_float`),n(`WEBGL_multisampled_render_to_texture`),n(`WEBGL_render_shared_exponent`)},get:function(e){let t=n(e);return t===null&&sn(`WebGLRenderer: `+e+` extension not supported.`),t}}}function Oc(e,t,n,r){let i={},a=new WeakMap,o=new FinalizationRegistry(e=>delete i[e]);function s(e){c(e.target)}function c(e){e.index!==null&&t.remove(e.index);for(let n in e.attributes)t.remove(e.attributes[n]);e.removeEventListener(`dispose`,s),delete i[e.id],o.unregister(e);let c=a.get(e);c&&(t.remove(c),a.delete(e)),r.releaseStatesOfGeometry(e),e.isInstancedBufferGeometry===!0&&delete e._maxInstanceCount,n.memory.geometries--}function l(e,t){return i[t.id]===void 0&&(t.addEventListener(`dispose`,s),i[t.id]=new WeakRef(t),o.register(t,t.id,t),n.memory.geometries++),t}function u(n){let r=n.attributes;for(let n in r)t.update(r[n],e.ARRAY_BUFFER)}function d(e){let n=e.index,r=e.attributes.position,i=0;if(r===void 0)return;let o=n===null?r.array.length/3-1:n.array.length,s=new(r.count>=65535?wi:Ci)(Math.ceil(o/3)*6,1),c=s.array;if(n!==null){let e=n.array;i=n.version;for(let t=0,n=0;t<o;t+=3){let r=e[t+0],i=e[t+1],a=e[t+2];c[n++]=r,c[n++]=i,c[n++]=i,c[n++]=a,c[n++]=a,c[n++]=r}}else{i=r.version;for(let e=0,t=0;e<o;e+=3){let n=e+0,r=e+1,i=e+2;c[t++]=n,c[t++]=r,c[t++]=r,c[t++]=i,c[t++]=i,c[t++]=n}}s.version=i;let l=a.get(e);l&&t.remove(l),a.set(e,s)}function f(e){let t=a.get(e);if(t){let n=e.index;n!==null&&t.version<n.version&&d(e)}else d(e);return a.get(e)}function p(){for(let e in i){let t=i[e].deref();t!==void 0&&c(t)}}return{get:l,update:u,getWireframeAttribute:f,dispose:p}}function kc(e,t,n){let r,i,a;this.setMode=function(e){r=e},this.setIndex=function(e){i=e.type,a=e.bytesPerElement},this.render=function(t,o){e.drawElements(r,o,i,t*a),n.update(o,r,1)},this.renderInstances=function(t,o,s){s!==0&&(e.drawElementsInstanced(r,o,i,t*a,s),n.update(o,r,s))},this.renderMultiDraw=function(e,a,o){if(o===0)return;t.get(`WEBGL_multi_draw`).multiDrawElementsWEBGL(r,a,0,i,e,0,o);let s=0;for(let e=0;e<o;e++)s+=a[e];n.update(s,r,1)}}function Ac(e){let t={geometries:0,textures:0},n={frame:0,calls:0,triangles:0,points:0,lines:0};function r(t,r,i){switch(n.calls++,r){case e.TRIANGLES:n.triangles+=t/3*i;break;case e.LINES:n.lines+=t/2*i;break;case e.LINE_STRIP:n.lines+=i*(t-1);break;case e.LINE_LOOP:n.lines+=i*t;break;case e.POINTS:n.points+=i*t;break;default:H(`WebGLInfo: Unknown draw mode:`,r)}}function i(){n.calls=0,n.triangles=0,n.points=0,n.lines=0}return{memory:t,render:n,programs:null,autoReset:!0,reset:i,update:r}}function jc(e,t,n){let r=new WeakMap,i=new nr;function a(a,o,s){let c=a.morphTargetInfluences,l=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=l===void 0?0:l.length,d=r.get(o);if(d===void 0||d.count!==u){d!==void 0&&d.texture.dispose();let e=o.morphAttributes.position!==void 0,n=o.morphAttributes.normal!==void 0,a=o.morphAttributes.color!==void 0,s=o.morphAttributes.position||[],c=o.morphAttributes.normal||[],l=o.morphAttributes.color||[],f=0;e===!0&&(f=1),n===!0&&(f=2),a===!0&&(f=3);let p=o.attributes.position.count*f,m=1;p>t.maxTextureSize&&(m=Math.ceil(p/t.maxTextureSize),p=t.maxTextureSize);let h=new Float32Array(p*m*4*u),g=new ar(h,p,m,u);g.type=ze,g.needsUpdate=!0;let _=f*4;for(let t=0;t<u;t++){let r=s[t],o=c[t],u=l[t],d=p*m*4*t;for(let t=0;t<r.count;t++){let s=t*_;e===!0&&(i.fromBufferAttribute(r,t),h[d+s+0]=i.x,h[d+s+1]=i.y,h[d+s+2]=i.z,h[d+s+3]=0),n===!0&&(i.fromBufferAttribute(o,t),h[d+s+4]=i.x,h[d+s+5]=i.y,h[d+s+6]=i.z,h[d+s+7]=0),a===!0&&(i.fromBufferAttribute(u,t),h[d+s+8]=i.x,h[d+s+9]=i.y,h[d+s+10]=i.z,h[d+s+11]=u.itemSize===4?i.w:1)}}d={count:u,texture:g,size:new W(p,m)},r.set(o,d);function v(){g.dispose(),r.delete(o),o.removeEventListener(`dispose`,v)}o.addEventListener(`dispose`,v)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)s.getUniforms().setValue(e,`morphTexture`,a.morphTexture,n);else{let t=0;for(let e=0;e<c.length;e++)t+=c[e];let n=o.morphTargetsRelative?1:1-t;s.getUniforms().setValue(e,`morphTargetBaseInfluence`,n),s.getUniforms().setValue(e,`morphTargetInfluences`,c)}s.getUniforms().setValue(e,`morphTargetsTexture`,d.texture,n),s.getUniforms().setValue(e,`morphTargetsTextureSize`,d.size)}return{update:a}}function Mc(e,t,n,r,i){let a=new WeakMap;function o(r){let o=i.render.frame,s=r.geometry,l=t.get(r,s);if(a.get(l)!==o&&(t.update(l),a.set(l,o)),r.isInstancedMesh&&(r.hasEventListener(`dispose`,c)===!1&&r.addEventListener(`dispose`,c),a.get(r)!==o&&(n.update(r.instanceMatrix,e.ARRAY_BUFFER),r.instanceColor!==null&&n.update(r.instanceColor,e.ARRAY_BUFFER),a.set(r,o))),r.isSkinnedMesh){let e=r.skeleton;a.get(e)!==o&&(e.update(),a.set(e,o))}return l}function s(){a=new WeakMap}function c(e){let t=e.target;t.removeEventListener(`dispose`,c),r.releaseStatesOfObject(t),n.remove(t.instanceMatrix),t.instanceColor!==null&&n.remove(t.instanceColor)}return{update:o,dispose:s}}var Nc={1:`LINEAR_TONE_MAPPING`,2:`REINHARD_TONE_MAPPING`,3:`CINEON_TONE_MAPPING`,4:`ACES_FILMIC_TONE_MAPPING`,6:`AGX_TONE_MAPPING`,7:`NEUTRAL_TONE_MAPPING`,5:`CUSTOM_TONE_MAPPING`};function Pc(e,t,n,r,i,a){let o=new ir(t,n,{type:e,depthBuffer:i,stencilBuffer:a,samples:r?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),s=null,c=null,l=null,u=new Li;u.setAttribute(`position`,new Ti([-1,3,0,-1,-1,0,3,-1,0],3)),u.setAttribute(`uv`,new Ti([0,2,0,0,2,0],2));let d=new Ro({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),f=new da(u,d),p=new Ss(-1,1,1,-1,0,1),m=null,h=null,g=!1,_,v=null,y=[],b=!1;this.setSize=function(e,t){o.setSize(e,t),s!==null&&s.setSize(e,t),c!==null&&c.setSize(e,t);for(let n=0;n<y.length;n++){let r=y[n];r.setSize&&r.setSize(e,t)}},this.setEffects=function(e){y=e,b=y.length>0&&y[0].isRenderPass===!0;let t=o.width,n=o.height;y.length>0&&s===null&&(s=new ir(t,n,{type:Be,depthBuffer:!1,stencilBuffer:!1}),c=new ir(t,n,{type:Be,depthBuffer:!1,stencilBuffer:!1}));let r=i===!0&&y.some(e=>e.needsDepthTexture===!0);r!==(o.depthTexture!==null)&&(r===!0&&l===null&&(l=new za(t,n),a===!0&&(l.format=Xe,l.type=Ue)),o.dispose(),o.depthTexture=r?l:null,o.resolveDepthBuffer=r,o.storeMultisampledDepthBuffer=r);for(let e=0;e<y.length;e++){let i=y[e];i.setSize&&i.setSize(t,n),r&&i.needsDepthTexture===!0&&i.setDepthTexture&&i.setDepthTexture(l)}},this.begin=function(e,t){if(g||e.toneMapping===0&&y.length===0)return!1;if(v=t,t!==null){let e=t.width,n=t.height;(o.width!==e||o.height!==n)&&this.setSize(e,n)}return b===!1&&e.setRenderTarget(o),_=e.toneMapping,e.toneMapping=0,!0},this.hasRenderPass=function(){return b},this.end=function(e,t){e.toneMapping=_,g=!0;let n=o,r=s;for(let i=0;i<y.length;i++){let a=y[i];a.enabled!==!1&&(a.render(e,r,n,t),a.needsSwap!==!1&&(n=r,r=r===s?c:s))}if(m!==e.outputColorSpace||h!==e.toneMapping){m=e.outputColorSpace,h=e.toneMapping,d.defines={},Gn.getTransfer(m)===`srgb`&&(d.defines.SRGB_TRANSFER=``);let t=Nc[h];t&&(d.defines[t]=``),d.needsUpdate=!0}d.uniforms.tDiffuse.value=n.texture,e.setRenderTarget(v),e.render(f,p),v=null,g=!1},this.isCompositing=function(){return g},this.dispose=function(){o.dispose(),s!==null&&s.dispose(),c!==null&&c.dispose(),u.dispose(),d.dispose()}}var Fc=new tr,Ic=new za(1,1),Lc=new Ba(1),Rc=new ar,zc=new or,Bc=new La,Vc=[],Hc=[],Uc=new Float32Array(16),Wc=new Float32Array(9),Gc=new Float32Array(4);function Kc(e,t,n){let r=e[0];if(r<=0||r>0)return e;let i=t*n,a=Vc[i];if(a===void 0&&(a=new Float32Array(i),Vc[i]=a),t!==0){r.toArray(a,0);for(let r=1,i=0;r!==t;++r)i+=n,e[r].toArray(a,i)}return a}function qc(e,t){if(e.length!==t.length)return!1;for(let n=0,r=e.length;n<r;n++)if(e[n]!==t[n])return!1;return!0}function Jc(e,t){for(let n=0,r=t.length;n<r;n++)e[n]=t[n]}function Yc(e,t){let n=Hc[t];n===void 0&&(n=new Int32Array(t),Hc[t]=n);for(let r=0;r!==t;++r)n[r]=e.allocateTextureUnit();return n}function Xc(e,t){let n=this.cache;n[0]!==t&&(e.uniform1f(this.addr,t),n[0]=t)}function Zc(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2f(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(qc(n,t))return;e.uniform2fv(this.addr,t),Jc(n,t)}}function Qc(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3f(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else if(t.r!==void 0)(n[0]!==t.r||n[1]!==t.g||n[2]!==t.b)&&(e.uniform3f(this.addr,t.r,t.g,t.b),n[0]=t.r,n[1]=t.g,n[2]=t.b);else{if(qc(n,t))return;e.uniform3fv(this.addr,t),Jc(n,t)}}function $c(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4f(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(qc(n,t))return;e.uniform4fv(this.addr,t),Jc(n,t)}}function el(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(qc(n,t))return;e.uniformMatrix2fv(this.addr,!1,t),Jc(n,t)}else{if(qc(n,r))return;Gc.set(r),e.uniformMatrix2fv(this.addr,!1,Gc),Jc(n,r)}}function tl(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(qc(n,t))return;e.uniformMatrix3fv(this.addr,!1,t),Jc(n,t)}else{if(qc(n,r))return;Wc.set(r),e.uniformMatrix3fv(this.addr,!1,Wc),Jc(n,r)}}function nl(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(qc(n,t))return;e.uniformMatrix4fv(this.addr,!1,t),Jc(n,t)}else{if(qc(n,r))return;Uc.set(r),e.uniformMatrix4fv(this.addr,!1,Uc),Jc(n,r)}}function rl(e,t){let n=this.cache;n[0]!==t&&(e.uniform1i(this.addr,t),n[0]=t)}function il(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2i(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(qc(n,t))return;e.uniform2iv(this.addr,t),Jc(n,t)}}function al(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3i(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(qc(n,t))return;e.uniform3iv(this.addr,t),Jc(n,t)}}function ol(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4i(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(qc(n,t))return;e.uniform4iv(this.addr,t),Jc(n,t)}}function sl(e,t){let n=this.cache;n[0]!==t&&(e.uniform1ui(this.addr,t),n[0]=t)}function cl(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2ui(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(qc(n,t))return;e.uniform2uiv(this.addr,t),Jc(n,t)}}function ll(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3ui(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(qc(n,t))return;e.uniform3uiv(this.addr,t),Jc(n,t)}}function ul(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4ui(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(qc(n,t))return;e.uniform4uiv(this.addr,t),Jc(n,t)}}function dl(e){return e.version===0&&(e.compareFunction=519,e.needsUpdate=!0),e}function fl(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i);let a;a=this.type===e.SAMPLER_2D_SHADOW?dl(Ic):Fc,n.setTexture2D(t||a,i)}function pl(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),n.setTexture3D(t||zc,i)}function ml(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i);let a;a=this.type===e.SAMPLER_CUBE_SHADOW?dl(Lc):Bc,n.setTextureCube(t||a,i)}function hl(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),n.setTexture2DArray(t||Rc,i)}function gl(e){switch(e){case 5126:return Xc;case 35664:return Zc;case 35665:return Qc;case 35666:return $c;case 35674:return el;case 35675:return tl;case 35676:return nl;case 5124:case 35670:return rl;case 35667:case 35671:return il;case 35668:case 35672:return al;case 35669:case 35673:return ol;case 5125:return sl;case 36294:return cl;case 36295:return ll;case 36296:return ul;case 35678:case 36198:case 36298:case 36306:case 35682:return fl;case 35679:case 36299:case 36307:return pl;case 35680:case 36300:case 36308:case 36293:return ml;case 36289:case 36303:case 36311:case 36292:return hl}}function _l(e,t){e.uniform1fv(this.addr,t)}function vl(e,t){let n=Kc(t,this.size,2);e.uniform2fv(this.addr,n)}function yl(e,t){let n=Kc(t,this.size,3);e.uniform3fv(this.addr,n)}function bl(e,t){let n=Kc(t,this.size,4);e.uniform4fv(this.addr,n)}function xl(e,t){let n=Kc(t,this.size,4);e.uniformMatrix2fv(this.addr,!1,n)}function Sl(e,t){let n=Kc(t,this.size,9);e.uniformMatrix3fv(this.addr,!1,n)}function Cl(e,t){let n=Kc(t,this.size,16);e.uniformMatrix4fv(this.addr,!1,n)}function wl(e,t){e.uniform1iv(this.addr,t)}function Tl(e,t){e.uniform2iv(this.addr,t)}function El(e,t){e.uniform3iv(this.addr,t)}function Dl(e,t){e.uniform4iv(this.addr,t)}function Ol(e,t){e.uniform1uiv(this.addr,t)}function kl(e,t){e.uniform2uiv(this.addr,t)}function Al(e,t){e.uniform3uiv(this.addr,t)}function jl(e,t){e.uniform4uiv(this.addr,t)}function Ml(e,t,n){let r=this.cache,i=t.length,a=Yc(n,i);qc(r,a)||(e.uniform1iv(this.addr,a),Jc(r,a));let o;o=this.type===e.SAMPLER_2D_SHADOW?dl(Ic):Fc;for(let e=0;e!==i;++e)n.setTexture2D(t[e]||o,a[e])}function Nl(e,t,n){let r=this.cache,i=t.length,a=Yc(n,i);qc(r,a)||(e.uniform1iv(this.addr,a),Jc(r,a));for(let e=0;e!==i;++e)n.setTexture3D(t[e]||zc,a[e])}function Pl(e,t,n){let r=this.cache,i=t.length,a=Yc(n,i);qc(r,a)||(e.uniform1iv(this.addr,a),Jc(r,a));let o;o=this.type===e.SAMPLER_CUBE_SHADOW?dl(Lc):Bc;for(let e=0;e!==i;++e)n.setTextureCube(t[e]||o,a[e])}function Fl(e,t,n){let r=this.cache,i=t.length,a=Yc(n,i);qc(r,a)||(e.uniform1iv(this.addr,a),Jc(r,a));for(let e=0;e!==i;++e)n.setTexture2DArray(t[e]||Rc,a[e])}function Il(e){switch(e){case 5126:return _l;case 35664:return vl;case 35665:return yl;case 35666:return bl;case 35674:return xl;case 35675:return Sl;case 35676:return Cl;case 5124:case 35670:return wl;case 35667:case 35671:return Tl;case 35668:case 35672:return El;case 35669:case 35673:return Dl;case 5125:return Ol;case 36294:return kl;case 36295:return Al;case 36296:return jl;case 35678:case 36198:case 36298:case 36306:case 35682:return Ml;case 35679:case 36299:case 36307:return Nl;case 35680:case 36300:case 36308:case 36293:return Pl;case 36289:case 36303:case 36311:case 36292:return Fl}}var Ll=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=gl(t.type)}},Rl=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=Il(t.type)}},zl=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let r=this.seq;for(let i=0,a=r.length;i!==a;++i){let a=r[i];a.setValue(e,t[a.id],n)}}},Bl=/(\w+)(\])?(\[|\.)?/g;function Vl(e,t){e.seq.push(t),e.map[t.id]=t}function Hl(e,t,n){let r=e.name,i=r.length;for(Bl.lastIndex=0;;){let a=Bl.exec(r),o=Bl.lastIndex,s=a[1],c=a[2]===`]`,l=a[3];if(c&&(s|=0),l===void 0||l===`[`&&o+2===i){Vl(n,l===void 0?new Ll(s,e,t):new Rl(s,e,t));break}{let e=n.map[s];e===void 0&&(e=new zl(s),Vl(n,e)),n=e}}}var Ul=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let r=0;r<n;++r){let n=e.getActiveUniform(t,r);Hl(n,e.getUniformLocation(t,n.name),this)}let r=[],i=[];for(let t of this.seq)t.type===e.SAMPLER_2D_SHADOW||t.type===e.SAMPLER_CUBE_SHADOW||t.type===e.SAMPLER_2D_ARRAY_SHADOW?r.push(t):i.push(t);r.length>0&&(this.seq=r.concat(i))}setValue(e,t,n,r){let i=this.map[t];i!==void 0&&i.setValue(e,n,r)}setOptional(e,t,n){let r=t[n];r!==void 0&&this.setValue(e,n,r)}static upload(e,t,n,r){for(let i=0,a=t.length;i!==a;++i){let a=t[i],o=n[a.id];o.needsUpdate!==!1&&a.setValue(e,o.value,r)}}static seqWithValue(e,t){let n=[];for(let r=0,i=e.length;r!==i;++r){let i=e[r];i.id in t&&n.push(i)}return n}};function Wl(e,t,n){let r=e.createShader(t);return e.shaderSource(r,n),e.compileShader(r),r}var Gl=37297,Kl=0;function ql(e,t){let n=e.split(`
`),r=[],i=Math.max(t-6,0),a=Math.min(t+6,n.length);for(let e=i;e<a;e++){let i=e+1;r.push(`${i===t?`>`:` `} ${i}: ${n[e]}`)}return r.join(`
`)}var Jl=new K;function Yl(e){Gn._getMatrix(Jl,Gn.workingColorSpace,e);let t=`mat3( ${Jl.elements.map(e=>e.toFixed(4))} )`;switch(Gn.getTransfer(e)){case qt:return[t,`LinearTransferOETF`];case Jt:return[t,`sRGBTransferOETF`];default:return V(`WebGLProgram: Unsupported color space: `,e),[t,`LinearTransferOETF`]}}function Xl(e,t,n){let r=e.getShaderParameter(t,e.COMPILE_STATUS),i=(e.getShaderInfoLog(t)||``).trim();if(r&&i===``)return``;let a=/ERROR: 0:(\d+)/.exec(i);if(a){let r=parseInt(a[1]);return n.toUpperCase()+`

`+i+`

`+ql(e.getShaderSource(t),r)}return i}function Zl(e,t){let n=Yl(t);return[`vec4 ${e}( vec4 value ) {`,`	return ${n[1]}( vec4( ${n[0]} * value.rgb, value.a ) );`,`}`].join(`
`)}var Ql={1:`Linear`,2:`Reinhard`,3:`Cineon`,4:`ACESFilmic`,6:`AgX`,7:`Neutral`,5:`Custom`};function $l(e,t){let n=Ql[t];return n===void 0?(V(`WebGLProgram: Unsupported toneMapping:`,t),`vec3 `+e+`( vec3 color ) { return LinearToneMapping( color ); }`):`vec3 `+e+`( vec3 color ) { return `+n+`ToneMapping( color ); }`}var eu=new G;function tu(){return Gn.getLuminanceCoefficients(eu),[`float luminance( const in vec3 rgb ) {`,`	const vec3 weights = vec3( ${eu.x.toFixed(4)}, ${eu.y.toFixed(4)}, ${eu.z.toFixed(4)} );`,`	return dot( weights, rgb );`,`}`].join(`
`)}function nu(e){return[e.extensionClipCullDistance?`#extension GL_ANGLE_clip_cull_distance : require`:``,e.extensionMultiDraw?`#extension GL_ANGLE_multi_draw : require`:``].filter(au).join(`
`)}function ru(e){let t=[];for(let n in e){let r=e[n];r!==!1&&t.push(`#define `+n+` `+r)}return t.join(`
`)}function iu(e,t){let n={},r=e.getProgramParameter(t,e.ACTIVE_ATTRIBUTES);for(let i=0;i<r;i++){let r=e.getActiveAttrib(t,i),a=r.name,o=1;r.type===e.FLOAT_MAT2&&(o=2),r.type===e.FLOAT_MAT3&&(o=3),r.type===e.FLOAT_MAT4&&(o=4),n[a]={type:r.type,location:e.getAttribLocation(t,a),locationSize:o}}return n}function au(e){return e!==``}function ou(e,t){let n=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return e.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,n).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function su(e,t){return e.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var cu=/^[ \t]*#include +<([\w\d./]+)>/gm;function lu(e){return e.replace(cu,uu)}function uu(e,t){let n=$s[t];if(n===void 0)throw Error(`THREE.WebGLProgram: Can not resolve #include <`+t+`>`);return lu(n)}var du=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function fu(e){return e.replace(du,pu)}function pu(e,t,n,r){let i=``;for(let e=parseInt(t);e<parseInt(n);e++)i+=r.replace(/\[\s*i\s*\]/g,`[ `+e+` ]`).replace(/UNROLLED_LOOP_INDEX/g,e);return i}function mu(e){let t=`precision ${e.precision} float;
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
#define LOW_PRECISION`),t}var hu={1:`SHADOWMAP_TYPE_PCF`,3:`SHADOWMAP_TYPE_VSM`};function gu(e){return hu[e.shadowMapType]||`SHADOWMAP_TYPE_BASIC`}var _u={302:`ENVMAP_MODE_REFRACTION`};function vu(e){return e.envMap===!1?`ENVMAP_MODE_REFLECTION`:_u[e.envMapMode]||`ENVMAP_MODE_REFLECTION`}var yu={0:`ENVMAP_BLENDING_MULTIPLY`,1:`ENVMAP_BLENDING_MIX`,2:`ENVMAP_BLENDING_ADD`};function bu(e){return e.envMap===!1?`ENVMAP_BLENDING_NONE`:yu[e.combine]||`ENVMAP_BLENDING_NONE`}function xu(e,t,n,r){let i=e.getContext(),a=n.defines,o=n.vertexShader,s=n.fragmentShader,c=gu(n),l=n.envMapPMREM===!0?`ENVMAP_TYPE_PMREM`:`ENVMAP_TYPE_CUBE`,u=vu(n),d=bu(n),f=nu(n),p=ru(a),m=i.createProgram(),h,g,_=n.glslVersion?`#version `+n.glslVersion+`
`:``;n.isRawShaderMaterial?(h=[`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p].filter(au).join(`
`),h.length>0&&(h+=`
`),g=[`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p].filter(au).join(`
`),g.length>0&&(g+=`
`)):(h=[mu(n),`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p,n.extensionClipCullDistance?`#define USE_CLIP_DISTANCE`:``,n.batching?`#define USE_BATCHING`:``,n.batchingColor?`#define USE_BATCHING_COLOR`:``,n.instancing?`#define USE_INSTANCING`:``,n.instancingColor?`#define USE_INSTANCING_COLOR`:``,n.instancingMorph?`#define USE_INSTANCING_MORPH`:``,n.useFog&&n.fog?`#define USE_FOG`:``,n.useFog&&n.fogExp2?`#define FOG_EXP2`:``,n.map?`#define USE_MAP`:``,n.envMap?`#define USE_ENVMAP`:``,n.envMap?`#define `+u:``,n.lightMap?`#define USE_LIGHTMAP`:``,n.aoMap?`#define USE_AOMAP`:``,n.bumpMap?`#define USE_BUMPMAP`:``,n.normalMap?`#define USE_NORMALMAP`:``,n.normalMapObjectSpace?`#define USE_NORMALMAP_OBJECTSPACE`:``,n.normalMapTangentSpace?`#define USE_NORMALMAP_TANGENTSPACE`:``,n.displacementMap?`#define USE_DISPLACEMENTMAP`:``,n.emissiveMap?`#define USE_EMISSIVEMAP`:``,n.anisotropy?`#define USE_ANISOTROPY`:``,n.anisotropyMap?`#define USE_ANISOTROPYMAP`:``,n.clearcoatMap?`#define USE_CLEARCOATMAP`:``,n.clearcoatRoughnessMap?`#define USE_CLEARCOAT_ROUGHNESSMAP`:``,n.clearcoatNormalMap?`#define USE_CLEARCOAT_NORMALMAP`:``,n.diffuseRoughnessMap?`#define USE_DIFFUSE_ROUGHNESSMAP`:``,n.iridescenceMap?`#define USE_IRIDESCENCEMAP`:``,n.iridescenceThicknessMap?`#define USE_IRIDESCENCE_THICKNESSMAP`:``,n.specularMap?`#define USE_SPECULARMAP`:``,n.specularColorMap?`#define USE_SPECULAR_COLORMAP`:``,n.specularIntensityMap?`#define USE_SPECULAR_INTENSITYMAP`:``,n.roughnessMap?`#define USE_ROUGHNESSMAP`:``,n.metalnessMap?`#define USE_METALNESSMAP`:``,n.alphaMap?`#define USE_ALPHAMAP`:``,n.alphaHash?`#define USE_ALPHAHASH`:``,n.transmission?`#define USE_TRANSMISSION`:``,n.transmissionMap?`#define USE_TRANSMISSIONMAP`:``,n.thicknessMap?`#define USE_THICKNESSMAP`:``,n.sheenColorMap?`#define USE_SHEEN_COLORMAP`:``,n.sheenRoughnessMap?`#define USE_SHEEN_ROUGHNESSMAP`:``,n.mapUv?`#define MAP_UV `+n.mapUv:``,n.alphaMapUv?`#define ALPHAMAP_UV `+n.alphaMapUv:``,n.lightMapUv?`#define LIGHTMAP_UV `+n.lightMapUv:``,n.aoMapUv?`#define AOMAP_UV `+n.aoMapUv:``,n.emissiveMapUv?`#define EMISSIVEMAP_UV `+n.emissiveMapUv:``,n.bumpMapUv?`#define BUMPMAP_UV `+n.bumpMapUv:``,n.normalMapUv?`#define NORMALMAP_UV `+n.normalMapUv:``,n.displacementMapUv?`#define DISPLACEMENTMAP_UV `+n.displacementMapUv:``,n.metalnessMapUv?`#define METALNESSMAP_UV `+n.metalnessMapUv:``,n.roughnessMapUv?`#define ROUGHNESSMAP_UV `+n.roughnessMapUv:``,n.anisotropyMapUv?`#define ANISOTROPYMAP_UV `+n.anisotropyMapUv:``,n.clearcoatMapUv?`#define CLEARCOATMAP_UV `+n.clearcoatMapUv:``,n.clearcoatNormalMapUv?`#define CLEARCOAT_NORMALMAP_UV `+n.clearcoatNormalMapUv:``,n.clearcoatRoughnessMapUv?`#define CLEARCOAT_ROUGHNESSMAP_UV `+n.clearcoatRoughnessMapUv:``,n.diffuseRoughnessMapUv?`#define DIFFUSE_ROUGHNESSMAP_UV `+n.diffuseRoughnessMapUv:``,n.iridescenceMapUv?`#define IRIDESCENCEMAP_UV `+n.iridescenceMapUv:``,n.iridescenceThicknessMapUv?`#define IRIDESCENCE_THICKNESSMAP_UV `+n.iridescenceThicknessMapUv:``,n.sheenColorMapUv?`#define SHEEN_COLORMAP_UV `+n.sheenColorMapUv:``,n.sheenRoughnessMapUv?`#define SHEEN_ROUGHNESSMAP_UV `+n.sheenRoughnessMapUv:``,n.specularMapUv?`#define SPECULARMAP_UV `+n.specularMapUv:``,n.specularColorMapUv?`#define SPECULAR_COLORMAP_UV `+n.specularColorMapUv:``,n.specularIntensityMapUv?`#define SPECULAR_INTENSITYMAP_UV `+n.specularIntensityMapUv:``,n.transmissionMapUv?`#define TRANSMISSIONMAP_UV `+n.transmissionMapUv:``,n.thicknessMapUv?`#define THICKNESSMAP_UV `+n.thicknessMapUv:``,n.vertexTangents&&n.flatShading===!1?`#define USE_TANGENT`:``,n.vertexNormals?`#define HAS_NORMAL`:``,n.vertexColors?`#define USE_COLOR`:``,n.vertexAlphas?`#define USE_COLOR_ALPHA`:``,n.vertexUv1s?`#define USE_UV1`:``,n.vertexUv2s?`#define USE_UV2`:``,n.vertexUv3s?`#define USE_UV3`:``,n.pointsUvs?`#define USE_POINTS_UV`:``,n.flatShading?`#define FLAT_SHADED`:``,n.skinning?`#define USE_SKINNING`:``,n.morphTargets?`#define USE_MORPHTARGETS`:``,n.morphNormals&&n.flatShading===!1?`#define USE_MORPHNORMALS`:``,n.morphColors?`#define USE_MORPHCOLORS`:``,n.morphTargetsCount>0?`#define MORPHTARGETS_TEXTURE_STRIDE `+n.morphTextureStride:``,n.morphTargetsCount>0?`#define MORPHTARGETS_COUNT `+n.morphTargetsCount:``,n.doubleSided?`#define DOUBLE_SIDED`:``,n.flipSided?`#define FLIP_SIDED`:``,n.shadowMapEnabled?`#define USE_SHADOWMAP`:``,n.shadowMapEnabled?`#define `+c:``,n.sizeAttenuation?`#define USE_SIZEATTENUATION`:``,n.numLightProbes>0?`#define USE_LIGHT_PROBES`:``,n.logarithmicDepthBuffer?`#define USE_LOGARITHMIC_DEPTH_BUFFER`:``,n.reversedDepthBuffer?`#define USE_REVERSED_DEPTH_BUFFER`:``,`uniform mat4 modelMatrix;`,`uniform mat4 modelViewMatrix;`,`uniform mat4 projectionMatrix;`,`uniform mat4 viewMatrix;`,`uniform mat3 normalMatrix;`,`uniform vec3 cameraPosition;`,`uniform bool isOrthographic;`,`#ifdef USE_INSTANCING`,`	attribute mat4 instanceMatrix;`,`#endif`,`#ifdef USE_INSTANCING_COLOR`,`	attribute vec3 instanceColor;`,`#endif`,`#ifdef USE_INSTANCING_MORPH`,`	uniform sampler2D morphTexture;`,`#endif`,`attribute vec3 position;`,`attribute vec3 normal;`,`attribute vec2 uv;`,`#ifdef USE_UV1`,`	attribute vec2 uv1;`,`#endif`,`#ifdef USE_UV2`,`	attribute vec2 uv2;`,`#endif`,`#ifdef USE_UV3`,`	attribute vec2 uv3;`,`#endif`,`#ifdef USE_TANGENT`,`	attribute vec4 tangent;`,`#endif`,`#if defined( USE_COLOR_ALPHA )`,`	attribute vec4 color;`,`#elif defined( USE_COLOR )`,`	attribute vec3 color;`,`#endif`,`#ifdef USE_SKINNING`,`	attribute vec4 skinIndex;`,`	attribute vec4 skinWeight;`,`#endif`,`
`].filter(au).join(`
`),g=[mu(n),`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p,n.useFog&&n.fog?`#define USE_FOG`:``,n.useFog&&n.fogExp2?`#define FOG_EXP2`:``,n.alphaToCoverage?`#define ALPHA_TO_COVERAGE`:``,n.map?`#define USE_MAP`:``,n.matcap?`#define USE_MATCAP`:``,n.envMap?`#define USE_ENVMAP`:``,n.envMap?`#define `+l:``,n.envMap?`#define `+u:``,n.envMap?`#define `+d:``,n.envMapPMREM?`#define ENVMAP_MAX_LOD `+n.envMapMaxLod+`.0`:``,n.envMapPMREM?`#define ENVMAP_SIZE `+n.envMapSize+`.0`:``,n.lightMap?`#define USE_LIGHTMAP`:``,n.aoMap?`#define USE_AOMAP`:``,n.bumpMap?`#define USE_BUMPMAP`:``,n.normalMap?`#define USE_NORMALMAP`:``,n.normalMapObjectSpace?`#define USE_NORMALMAP_OBJECTSPACE`:``,n.normalMapTangentSpace?`#define USE_NORMALMAP_TANGENTSPACE`:``,n.packedNormalMap?`#define USE_PACKED_NORMALMAP`:``,n.emissiveMap?`#define USE_EMISSIVEMAP`:``,n.anisotropy?`#define USE_ANISOTROPY`:``,n.anisotropyMap?`#define USE_ANISOTROPYMAP`:``,n.clearcoat?`#define USE_CLEARCOAT`:``,n.clearcoatMap?`#define USE_CLEARCOATMAP`:``,n.clearcoatRoughnessMap?`#define USE_CLEARCOAT_ROUGHNESSMAP`:``,n.clearcoatNormalMap?`#define USE_CLEARCOAT_NORMALMAP`:``,n.diffuseRoughness?`#define USE_DIFFUSE_ROUGHNESS`:``,n.diffuseRoughnessMap?`#define USE_DIFFUSE_ROUGHNESSMAP`:``,n.dispersion?`#define USE_DISPERSION`:``,n.retroreflection?`#define USE_RETROREFLECTION`:``,n.iridescence?`#define USE_IRIDESCENCE`:``,n.iridescenceMap?`#define USE_IRIDESCENCEMAP`:``,n.iridescenceThicknessMap?`#define USE_IRIDESCENCE_THICKNESSMAP`:``,n.specularMap?`#define USE_SPECULARMAP`:``,n.specularColorMap?`#define USE_SPECULAR_COLORMAP`:``,n.specularIntensityMap?`#define USE_SPECULAR_INTENSITYMAP`:``,n.roughnessMap?`#define USE_ROUGHNESSMAP`:``,n.metalnessMap?`#define USE_METALNESSMAP`:``,n.alphaMap?`#define USE_ALPHAMAP`:``,n.alphaTest?`#define USE_ALPHATEST`:``,n.alphaHash?`#define USE_ALPHAHASH`:``,n.sheen?`#define USE_SHEEN`:``,n.sheenColorMap?`#define USE_SHEEN_COLORMAP`:``,n.sheenRoughnessMap?`#define USE_SHEEN_ROUGHNESSMAP`:``,n.transmission?`#define USE_TRANSMISSION`:``,n.transmissionMap?`#define USE_TRANSMISSIONMAP`:``,n.thicknessMap?`#define USE_THICKNESSMAP`:``,n.vertexTangents&&n.flatShading===!1?`#define USE_TANGENT`:``,n.vertexColors||n.instancingColor?`#define USE_COLOR`:``,n.vertexAlphas||n.batchingColor?`#define USE_COLOR_ALPHA`:``,n.vertexUv1s?`#define USE_UV1`:``,n.vertexUv2s?`#define USE_UV2`:``,n.vertexUv3s?`#define USE_UV3`:``,n.pointsUvs?`#define USE_POINTS_UV`:``,n.gradientMap?`#define USE_GRADIENTMAP`:``,n.flatShading?`#define FLAT_SHADED`:``,n.doubleSided?`#define DOUBLE_SIDED`:``,n.flipSided?`#define FLIP_SIDED`:``,n.shadowMapEnabled?`#define USE_SHADOWMAP`:``,n.shadowMapEnabled?`#define `+c:``,n.premultipliedAlpha?`#define PREMULTIPLIED_ALPHA`:``,n.numLightProbes>0?`#define USE_LIGHT_PROBES`:``,n.decodeVideoTexture?`#define DECODE_VIDEO_TEXTURE`:``,n.decodeVideoTextureEmissive?`#define DECODE_VIDEO_TEXTURE_EMISSIVE`:``,n.logarithmicDepthBuffer?`#define USE_LOGARITHMIC_DEPTH_BUFFER`:``,n.reversedDepthBuffer?`#define USE_REVERSED_DEPTH_BUFFER`:``,`uniform mat4 viewMatrix;`,`uniform vec3 cameraPosition;`,`uniform bool isOrthographic;`,n.toneMapping===0?``:`#define TONE_MAPPING`,n.toneMapping===0?``:$s.tonemapping_pars_fragment,n.toneMapping===0?``:$l(`toneMapping`,n.toneMapping),n.dithering?`#define DITHERING`:``,n.opaque?`#define OPAQUE`:``,$s.colorspace_pars_fragment,Zl(`linearToOutputTexel`,n.outputColorSpace),tu(),n.useDepthPacking?`#define DEPTH_PACKING `+n.depthPacking:``,`
`].filter(au).join(`
`)),o=lu(o),o=ou(o,n),o=su(o,n),s=lu(s),s=ou(s,n),s=su(s,n),o=fu(o),s=fu(s),n.isRawShaderMaterial!==!0&&(_=`#version 300 es
`,h=[f,`#define attribute in`,`#define varying out`,`#define texture2D texture`].join(`
`)+`
`+h,g=[`#define varying in`,n.glslVersion===`300 es`?``:`layout(location = 0) out highp vec4 pc_fragColor;`,n.glslVersion===`300 es`?``:`#define gl_FragColor pc_fragColor`,`#define gl_FragDepthEXT gl_FragDepth`,`#define texture2D texture`,`#define textureCube texture`,`#define texture2DProj textureProj`,`#define texture2DLodEXT textureLod`,`#define texture2DProjLodEXT textureProjLod`,`#define textureCubeLodEXT textureLod`,`#define texture2DGradEXT textureGrad`,`#define texture2DProjGradEXT textureProjGrad`,`#define textureCubeGradEXT textureGrad`].join(`
`)+`
`+g);let v=_+h+o,y=_+g+s,b=Wl(i,i.VERTEX_SHADER,v),x=Wl(i,i.FRAGMENT_SHADER,y);i.attachShader(m,b),i.attachShader(m,x),n.index0AttributeName===void 0?n.hasPositionAttribute===!0&&i.bindAttribLocation(m,0,`position`):i.bindAttribLocation(m,0,n.index0AttributeName),i.linkProgram(m);function S(t){if(e.debug.checkShaderErrors){let n=i.getProgramInfoLog(m)||``,r=i.getShaderInfoLog(b)||``,a=i.getShaderInfoLog(x)||``,o=n.trim(),s=r.trim(),c=a.trim(),l=!0,u=!0;if(i.getProgramParameter(m,i.LINK_STATUS)===!1){if(l=!1,typeof e.debug.onShaderError==`function`)e.debug.onShaderError(i,m,b,x);else{let e=Xl(i,b,`vertex`),n=Xl(i,x,`fragment`);H(`WebGLProgram: Shader Error `+i.getError()+` - VALIDATE_STATUS `+i.getProgramParameter(m,i.VALIDATE_STATUS)+`

Material Name: `+t.name+`
Material Type: `+t.type+`

Program Info Log: `+o+`
`+e+`
`+n)}}else o===``?(s===``||c===``)&&(u=!1):V(`WebGLProgram: Program Info Log:`,o);u&&(t.diagnostics={runnable:l,programLog:o,vertexShader:{log:s,prefix:h},fragmentShader:{log:c,prefix:g}})}i.deleteShader(b),i.deleteShader(x),C=new Ul(i,m),w=iu(i,m)}let C;this.getUniforms=function(){return C===void 0&&S(this),C};let w;this.getAttributes=function(){return w===void 0&&S(this),w};let T=n.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return T===!1&&(T=i.getProgramParameter(m,Gl)),T},this.destroy=function(){r.releaseStatesOfProgram(this),i.deleteProgram(m),this.program=void 0},this.type=n.shaderType,this.name=n.shaderName,this.id=Kl++,this.cacheKey=t,this.usedTimes=1,this.program=m,this.vertexShader=b,this.fragmentShader=x,this}var Su=0,Cu=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let r=this._getShaderCacheForMaterial(e);return r.has(t)===!1&&(r.add(t),t.usedTimes++),r.has(n)===!1&&(r.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let e of t)e.usedTimes--,e.usedTimes===0&&this.shaderCache.delete(e.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new wu(e),t.set(e,n)),n}},wu=class{constructor(e){this.id=Su++,this.code=e,this.usedTimes=0}};function Tu(e){return e===1030||e===37490||e===36285}function Eu(e,t,n,r,i,a){let o=new vr,s=new Cu,c=new Set,l=[],u=new Map,d=r.logarithmicDepthBuffer,f={MeshDepthMaterial:`depth`,MeshDistanceMaterial:`distance`,MeshNormalMaterial:`normal`,MeshBasicMaterial:`basic`,MeshLambertMaterial:`lambert`,MeshPhongMaterial:`phong`,MeshToonMaterial:`toon`,MeshStandardMaterial:`physical`,MeshPhysicalMaterial:`physical`,MeshMatcapMaterial:`matcap`,LineBasicMaterial:`basic`,LineDashedMaterial:`dashed`,PointsMaterial:`points`,ShadowMaterial:`shadow`,SpriteMaterial:`sprite`};function p(e){return c.add(e),e===0?`uv`:`uv${e}`}function m(i,o,l,u,m,h){let g=u.fog,_=m.geometry,v=i.isMeshStandardMaterial||i.isMeshLambertMaterial||i.isMeshPhongMaterial?u.environment:null,y=i.isMeshStandardMaterial||i.isMeshLambertMaterial&&!i.envMap||i.isMeshPhongMaterial&&!i.envMap,b=t.get(i.envMap||v,y),x=f[i.type],S=r.precision;i.precision!==null&&(S=r.getMaxPrecision(i.precision),S!==i.precision&&V(`WebGLProgram.getParameters:`,i.precision,`not supported, using`,S,`instead.`));let C=_.morphAttributes.position||_.morphAttributes.normal||_.morphAttributes.color,w=C===void 0?0:C.length,T=0;_.morphAttributes.position!==void 0&&(T=1),_.morphAttributes.normal!==void 0&&(T=2),_.morphAttributes.color!==void 0&&(T=3);let E,D,O,k;if(x){let e=ec[x];E=e.vertexShader,D=e.fragmentShader}else{E=i.vertexShader,D=i.fragmentShader;let e=s.getVertexShaderStage(i),t=s.getFragmentShaderStage(i);s.update(i,e,t),O=e.id,k=t.id}let A=e.getRenderTarget(),j=e.state.buffers.depth.getReversed(),ee=m.isInstancedMesh===!0,M=m.isBatchedMesh===!0,te=!!i.map,N=!!i.matcap,ne=!!b,re=ne&&b.isPMREMTexture===!0,ie=!!i.aoMap,ae=!!i.lightMap,oe=!!i.bumpMap&&i.wireframe===!1,se=!!i.normalMap,ce=!!i.displacementMap,le=!!i.emissiveMap,ue=!!i.metalnessMap,de=!!i.roughnessMap,fe=i.anisotropy>0,pe=i.clearcoat>0,me=i.diffuseRoughness>0,he=i.dispersion>0,ge=i.retroreflectivity>0,_e=i.iridescence>0,ve=i.sheen>0,ye=i.transmission>0,be=fe&&!!i.anisotropyMap,xe=pe&&!!i.clearcoatMap,Se=pe&&!!i.clearcoatNormalMap,Ce=pe&&!!i.clearcoatRoughnessMap,we=me&&!!i.diffuseRoughnessMap,P=_e&&!!i.iridescenceMap,Te=_e&&!!i.iridescenceThicknessMap,Ee=ve&&!!i.sheenColorMap,De=ve&&!!i.sheenRoughnessMap,F=!!i.specularMap,Oe=!!i.specularColorMap,I=!!i.specularIntensityMap,L=ye&&!!i.transmissionMap,ke=ye&&!!i.thicknessMap,Ae=!!i.gradientMap,R=!!i.alphaMap,z=i.alphaTest>0,je=!!i.alphaHash,Me=!!i.extensions,Ne=0;i.toneMapped&&(A===null||A.isXRRenderTarget===!0)&&(Ne=e.toneMapping);let Pe=re?b.isCompressedCubeTexture?b.image[0].mipmaps:b.mipmaps:null,Fe={shaderID:x,shaderType:i.type,shaderName:i.name,vertexShader:E,fragmentShader:D,defines:i.defines,customVertexShaderID:O,customFragmentShaderID:k,isRawShaderMaterial:i.isRawShaderMaterial===!0,glslVersion:i.glslVersion,precision:S,batching:M,batchingColor:M&&m._colorsTexture!==null,instancing:ee,instancingColor:ee&&m.instanceColor!==null,instancingMorph:ee&&m.morphTexture!==null,outputColorSpace:A===null?e.outputColorSpace:A.isXRRenderTarget===!0?A.texture.colorSpace:Gn.workingColorSpace,alphaToCoverage:!!i.alphaToCoverage,map:te,matcap:N,envMap:ne,envMapMode:ne&&b.mapping,envMapPMREM:re,envMapMaxLod:re?Pe.length-1:null,envMapSize:re?Pe[0].width:null,aoMap:ie,lightMap:ae,bumpMap:oe,normalMap:se,displacementMap:ce,emissiveMap:le,normalMapObjectSpace:se&&i.normalMapType===1,normalMapTangentSpace:se&&i.normalMapType===0,packedNormalMap:se&&i.normalMapType===0&&Tu(i.normalMap.format),metalnessMap:ue,roughnessMap:de,anisotropy:fe,anisotropyMap:be,clearcoat:pe,clearcoatMap:xe,clearcoatNormalMap:Se,clearcoatRoughnessMap:Ce,diffuseRoughness:me,diffuseRoughnessMap:we,dispersion:he,retroreflection:ge,iridescence:_e,iridescenceMap:P,iridescenceThicknessMap:Te,sheen:ve,sheenColorMap:Ee,sheenRoughnessMap:De,specularMap:F,specularColorMap:Oe,specularIntensityMap:I,transmission:ye,transmissionMap:L,thicknessMap:ke,gradientMap:Ae,opaque:i.transparent===!1&&i.blending===1&&i.alphaToCoverage===!1,alphaMap:R,alphaTest:z,alphaHash:je,combine:i.combine,mapUv:te&&p(i.map.channel),aoMapUv:ie&&p(i.aoMap.channel),lightMapUv:ae&&p(i.lightMap.channel),bumpMapUv:oe&&p(i.bumpMap.channel),normalMapUv:se&&p(i.normalMap.channel),displacementMapUv:ce&&p(i.displacementMap.channel),emissiveMapUv:le&&p(i.emissiveMap.channel),metalnessMapUv:ue&&p(i.metalnessMap.channel),roughnessMapUv:de&&p(i.roughnessMap.channel),anisotropyMapUv:be&&p(i.anisotropyMap.channel),clearcoatMapUv:xe&&p(i.clearcoatMap.channel),clearcoatNormalMapUv:Se&&p(i.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Ce&&p(i.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:we&&p(i.diffuseRoughnessMap.channel),iridescenceMapUv:P&&p(i.iridescenceMap.channel),iridescenceThicknessMapUv:Te&&p(i.iridescenceThicknessMap.channel),sheenColorMapUv:Ee&&p(i.sheenColorMap.channel),sheenRoughnessMapUv:De&&p(i.sheenRoughnessMap.channel),specularMapUv:F&&p(i.specularMap.channel),specularColorMapUv:Oe&&p(i.specularColorMap.channel),specularIntensityMapUv:I&&p(i.specularIntensityMap.channel),transmissionMapUv:L&&p(i.transmissionMap.channel),thicknessMapUv:ke&&p(i.thicknessMap.channel),alphaMapUv:R&&p(i.alphaMap.channel),vertexTangents:!!_.attributes.tangent&&(se||fe),vertexNormals:!!_.attributes.normal,vertexColors:i.vertexColors,vertexAlphas:i.vertexColors===!0&&!!_.attributes.color&&_.attributes.color.itemSize===4,pointsUvs:m.isPoints===!0&&!!_.attributes.uv&&(te||R),fog:!!g,useFog:i.fog===!0,fogExp2:!!g&&g.isFogExp2,flatShading:i.wireframe===!1&&(i.flatShading===!0||_.attributes.normal===void 0&&se===!1&&(i.isMeshLambertMaterial||i.isMeshPhongMaterial||i.isMeshStandardMaterial||i.isMeshPhysicalMaterial)),sizeAttenuation:i.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:j,skinning:m.isSkinnedMesh===!0,hasPositionAttribute:_.attributes.position!==void 0,morphTargets:_.morphAttributes.position!==void 0,morphNormals:_.morphAttributes.normal!==void 0,morphColors:_.morphAttributes.color!==void 0,morphTargetsCount:w,morphTextureStride:T,numSunLights:o.sun.length,numDirLights:o.directional.length,numPointLights:o.point.length,numSpotLights:o.spot.length,numSpotLightMaps:o.spotLightMap.length,numRectAreaLights:o.rectArea.length,numHemiLights:o.hemi.length,numSunLightShadows:o.sunShadowMap.length,numDirLightShadows:o.directionalShadowMap.length,numPointLightShadows:o.pointShadowMap.length,numSpotLightShadows:o.spotShadowMap.length,numSpotLightShadowsWithMaps:o.numSpotLightShadowsWithMaps,numLightProbes:o.numLightProbes,numLightProbeGrids:h.filter(e=>e.texture!==null).length,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:i.dithering,shadowMapEnabled:e.shadowMap.enabled&&l.length>0,shadowMapType:e.shadowMap.type,toneMapping:Ne,decodeVideoTexture:te&&i.map.isVideoTexture===!0&&Gn.getTransfer(i.map.colorSpace)===`srgb`,decodeVideoTextureEmissive:le&&i.emissiveMap.isVideoTexture===!0&&Gn.getTransfer(i.emissiveMap.colorSpace)===`srgb`,premultipliedAlpha:i.premultipliedAlpha,doubleSided:i.side===2,flipSided:i.side===1,useDepthPacking:i.depthPacking>=0,depthPacking:i.depthPacking||0,index0AttributeName:i.index0AttributeName,extensionClipCullDistance:Me&&i.extensions.clipCullDistance===!0&&n.has(`WEBGL_clip_cull_distance`),extensionMultiDraw:(Me&&i.extensions.multiDraw===!0||M)&&n.has(`WEBGL_multi_draw`),rendererExtensionParallelShaderCompile:n.has(`KHR_parallel_shader_compile`),customProgramCacheKey:i.customProgramCacheKey()};return Fe.vertexUv1s=c.has(1),Fe.vertexUv2s=c.has(2),Fe.vertexUv3s=c.has(3),c.clear(),Fe}function h(t){let n=[];if(t.shaderID?n.push(t.shaderID):(n.push(t.customVertexShaderID),n.push(t.customFragmentShaderID)),t.defines!==void 0)for(let e in t.defines)n.push(e),n.push(t.defines[e]);return t.isRawShaderMaterial===!1&&(g(n,t),_(n,t),n.push(e.outputColorSpace)),n.push(t.customProgramCacheKey),n.join()}function g(e,t){e.push(t.precision),e.push(t.outputColorSpace),e.push(t.envMapMode),e.push(t.envMapPMREM),e.push(t.envMapMaxLod),e.push(t.envMapSize),e.push(t.mapUv),e.push(t.alphaMapUv),e.push(t.lightMapUv),e.push(t.aoMapUv),e.push(t.bumpMapUv),e.push(t.normalMapUv),e.push(t.displacementMapUv),e.push(t.emissiveMapUv),e.push(t.metalnessMapUv),e.push(t.roughnessMapUv),e.push(t.anisotropyMapUv),e.push(t.clearcoatMapUv),e.push(t.clearcoatNormalMapUv),e.push(t.clearcoatRoughnessMapUv),e.push(t.diffuseRoughnessMapUv),e.push(t.iridescenceMapUv),e.push(t.iridescenceThicknessMapUv),e.push(t.sheenColorMapUv),e.push(t.sheenRoughnessMapUv),e.push(t.specularMapUv),e.push(t.specularColorMapUv),e.push(t.specularIntensityMapUv),e.push(t.transmissionMapUv),e.push(t.thicknessMapUv),e.push(t.combine),e.push(t.fogExp2),e.push(t.sizeAttenuation),e.push(t.morphTargetsCount),e.push(t.numSunLights),e.push(t.numDirLights),e.push(t.numPointLights),e.push(t.numSpotLights),e.push(t.numSpotLightMaps),e.push(t.numHemiLights),e.push(t.numRectAreaLights),e.push(t.numSunLightShadows),e.push(t.numDirLightShadows),e.push(t.numPointLightShadows),e.push(t.numSpotLightShadows),e.push(t.numSpotLightShadowsWithMaps),e.push(t.numLightProbes),e.push(t.numLightProbeGrids),e.push(t.shadowMapType),e.push(t.toneMapping),e.push(t.numClippingPlanes),e.push(t.numClipIntersection),e.push(t.depthPacking)}function _(e,t){o.disableAll(),t.instancing&&o.enable(0),t.instancingColor&&o.enable(1),t.instancingMorph&&o.enable(2),t.matcap&&o.enable(3),t.envMap&&o.enable(4),t.normalMapObjectSpace&&o.enable(5),t.normalMapTangentSpace&&o.enable(6),t.clearcoat&&o.enable(7),t.iridescence&&o.enable(8),t.alphaTest&&o.enable(9),t.vertexColors&&o.enable(10),t.vertexAlphas&&o.enable(11),t.vertexUv1s&&o.enable(12),t.vertexUv2s&&o.enable(13),t.vertexUv3s&&o.enable(14),t.vertexTangents&&o.enable(15),t.anisotropy&&o.enable(16),t.alphaHash&&o.enable(17),t.batching&&o.enable(18),t.dispersion&&o.enable(19),t.retroreflection&&o.enable(24),t.diffuseRoughness&&o.enable(25),t.batchingColor&&o.enable(20),t.gradientMap&&o.enable(21),t.packedNormalMap&&o.enable(22),t.vertexNormals&&o.enable(23),e.push(o.mask),o.disableAll(),t.fog&&o.enable(0),t.useFog&&o.enable(1),t.flatShading&&o.enable(2),t.logarithmicDepthBuffer&&o.enable(3),t.reversedDepthBuffer&&o.enable(4),t.skinning&&o.enable(5),t.morphTargets&&o.enable(6),t.morphNormals&&o.enable(7),t.morphColors&&o.enable(8),t.premultipliedAlpha&&o.enable(9),t.shadowMapEnabled&&o.enable(10),t.doubleSided&&o.enable(11),t.flipSided&&o.enable(12),t.useDepthPacking&&o.enable(13),t.dithering&&o.enable(14),t.transmission&&o.enable(15),t.sheen&&o.enable(16),t.opaque&&o.enable(17),t.pointsUvs&&o.enable(18),t.decodeVideoTexture&&o.enable(19),t.decodeVideoTextureEmissive&&o.enable(20),t.alphaToCoverage&&o.enable(21),t.numLightProbeGrids>0&&o.enable(22),t.hasPositionAttribute&&o.enable(23),e.push(o.mask)}function v(e){let t=f[e.type],n;if(t){let e=ec[t];n=Po.clone(e.uniforms)}else n=e.uniforms;return n}function y(t,n){let r=u.get(n);return r===void 0?(r=new xu(e,n,t,i),l.push(r),u.set(n,r)):++r.usedTimes,r}function b(e){if(--e.usedTimes===0){let t=l.indexOf(e);l[t]=l[l.length-1],l.pop(),u.delete(e.cacheKey),e.destroy()}}function x(e){s.remove(e)}function S(){s.dispose()}return{getParameters:m,getProgramCacheKey:h,getUniforms:v,acquireProgram:y,releaseProgram:b,releaseShaderCache:x,programs:l,dispose:S}}function Du(){let e=new WeakMap;function t(t){return e.has(t)}function n(t){let n=e.get(t);return n===void 0&&(n={},e.set(t,n)),n}function r(t){e.delete(t)}function i(t,n,r){e.get(t)[n]=r}function a(){e=new WeakMap}return{has:t,get:n,remove:r,update:i,dispose:a}}function Ou(e,t){return e.groupOrder===t.groupOrder?e.renderOrder===t.renderOrder?e.material.id===t.material.id?e.materialVariant===t.materialVariant?e.z===t.z?e.id-t.id:e.z-t.z:e.materialVariant-t.materialVariant:e.material.id-t.material.id:e.renderOrder-t.renderOrder:e.groupOrder-t.groupOrder}function ku(e,t){return e.groupOrder===t.groupOrder?e.renderOrder===t.renderOrder?e.z===t.z?e.id-t.id:t.z-e.z:e.renderOrder-t.renderOrder:e.groupOrder-t.groupOrder}function Au(){let e=[],t=0,n=[],r=[],i=[];function a(){t=0,n.length=0,r.length=0,i.length=0}function o(e){let t=0;return e.isInstancedMesh&&(t+=2),e.isSkinnedMesh&&(t+=1),t}function s(n,r,i,a,s,c){let l=e[t];return l===void 0?(l={id:n.id,object:n,geometry:r,material:i,materialVariant:o(n),groupOrder:a,renderOrder:n.renderOrder,z:s,group:c},e[t]=l):(l.id=n.id,l.object=n,l.geometry=r,l.material=i,l.materialVariant=o(n),l.groupOrder=a,l.renderOrder=n.renderOrder,l.z=s,l.group=c),t++,l}function c(e,t,a,o,c,l,u){u.reversedDepth===!0&&(c=-c);let d=s(e,t,a,o,c,l);a.transmission>0?r.push(d):a.transparent===!0?i.push(d):n.push(d)}function l(e,t,a,o,c,l){let u=s(e,t,a,o,c,l);a.transmission>0?r.unshift(u):a.transparent===!0?i.unshift(u):n.unshift(u)}function u(e,t){n.length>1&&n.sort(e||Ou),r.length>1&&r.sort(t||ku),i.length>1&&i.sort(t||ku)}function d(){for(let n=t,r=e.length;n<r;n++){let t=e[n];if(t.id===null)break;t.id=null,t.object=null,t.geometry=null,t.material=null,t.group=null}}return{opaque:n,transmissive:r,transparent:i,init:a,push:c,unshift:l,finish:d,sort:u}}function ju(){let e=new WeakMap;function t(t,n){let r=e.get(t),i;return r===void 0?(i=new Au,e.set(t,[i])):n>=r.length?(i=new Au,r.push(i)):i=r[n],i}function n(){e=new WeakMap}return{get:t,dispose:n}}function Mu(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case`SunLight`:case`DirectionalLight`:n={direction:new G,color:new q};break;case`SpotLight`:n={position:new G,direction:new G,color:new q,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case`PointLight`:n={position:new G,color:new q,distance:0,decay:0};break;case`HemisphereLight`:n={direction:new G,skyColor:new q,groundColor:new q};break;case`RectAreaLight`:n={color:new q,position:new G,halfWidth:new G,halfHeight:new G}}return e[t.id]=n,n}}}function Nu(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case`SunLight`:case`DirectionalLight`:case`SpotLight`:n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new W};break;case`PointLight`:n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new W,shadowCameraNear:1,shadowCameraFar:1e3}}return e[t.id]=n,n}}}var Pu=0;function Fu(e,t){return(t.castShadow?2:0)-(e.castShadow?2:0)+ +!!t.map-!!e.map}function Iu(e){let t=new Mu,n=Nu(),r={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let e=0;e<9;e++)r.probe.push(new G);let i=new G,a=new sr,o=new sr;function s(i){let a=0,o=0,s=0;for(let e=0;e<9;e++)r.probe[e].set(0,0,0);let c=0,l=0,u=0,d=0,f=0,p=0,m=0,h=0,g=0,_=0,v=0,y=0,b=0,x=0;i.sort(Fu);for(let e=0,S=i.length;e<S;e++){let S=i[e],C=S.color,w=S.intensity,T=S.distance,E=null;if(S.shadow&&S.shadow.map&&(E=S.shadow.map.texture.format===1030?S.shadow.map.texture:S.shadow.map.depthTexture||S.shadow.map.texture),S.isAmbientLight)a+=C.r*w,o+=C.g*w,s+=C.b*w;else if(S.isLightProbe){for(let e=0;e<9;e++)r.probe[e].addScaledVector(S.sh.coefficients[e],w);x++}else if(S.isSunLight){let e=t.get(S);if(e.color.copy(S.color).multiplyScalar(S.intensity),S.castShadow){let e=S.shadow,t=n.get(S);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize.copy(e.mapSize).multiply(e.getFrameExtents()),r.sunShadow[l]=t,r.sunShadowMap[l]=E;let i=e.getViewportCount();for(let t=0;t<i;t++)r.sunShadowMatrix[u+t]=e.getMatrix(t),r.sunShadowCascade[u+t]=e._cascadeData[t];u+=i,l++}r.sun[c]=e,c++}else if(S.isDirectionalLight){let e=t.get(S);if(e.color.copy(S.color).multiplyScalar(S.intensity),S.castShadow){let e=S.shadow,t=n.get(S);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize=e.mapSize,r.directionalShadow[d]=t,r.directionalShadowMap[d]=E,r.directionalShadowMatrix[d]=S.shadow.matrix,g++}r.directional[d]=e,d++}else if(S.isSpotLight){let e=t.get(S);e.position.setFromMatrixPosition(S.matrixWorld),e.color.copy(C).multiplyScalar(w),e.distance=T,e.coneCos=Math.cos(S.angle),e.penumbraCos=Math.cos(S.angle*(1-S.penumbra)),e.decay=S.decay,r.spot[p]=e;let i=S.shadow;if(S.map&&(r.spotLightMap[y]=S.map,y++,i.updateMatrices(S),S.castShadow&&b++),r.spotLightMatrix[p]=i.matrix,S.castShadow){let e=n.get(S);e.shadowIntensity=i.intensity,e.shadowBias=i.bias,e.shadowNormalBias=i.normalBias,e.shadowRadius=i.radius,e.shadowMapSize=i.mapSize,r.spotShadow[p]=e,r.spotShadowMap[p]=E,v++}p++}else if(S.isRectAreaLight){let e=t.get(S);e.color.copy(C).multiplyScalar(w),e.halfWidth.set(S.width*.5,0,0),e.halfHeight.set(0,S.height*.5,0),r.rectArea[m]=e,m++}else if(S.isPointLight){let e=t.get(S);if(e.color.copy(S.color).multiplyScalar(S.intensity),e.distance=S.distance,e.decay=S.decay,S.castShadow){let e=S.shadow,t=n.get(S);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize=e.mapSize,t.shadowCameraNear=e.camera.near,t.shadowCameraFar=e.camera.far,r.pointShadow[f]=t,r.pointShadowMap[f]=E,r.pointShadowMatrix[f]=S.shadow.matrix,_++}r.point[f]=e,f++}else if(S.isHemisphereLight){let e=t.get(S);e.skyColor.copy(S.color).multiplyScalar(w),e.groundColor.copy(S.groundColor).multiplyScalar(w),r.hemi[h]=e,h++}}m>0&&(e.has(`OES_texture_float_linear`)===!0?(r.rectAreaLTC1=J.LTC_FLOAT_1,r.rectAreaLTC2=J.LTC_FLOAT_2):(r.rectAreaLTC1=J.LTC_HALF_1,r.rectAreaLTC2=J.LTC_HALF_2)),r.ambient[0]=a,r.ambient[1]=o,r.ambient[2]=s;let S=r.hash;(S.sunLength!==c||S.directionalLength!==d||S.pointLength!==f||S.spotLength!==p||S.rectAreaLength!==m||S.hemiLength!==h||S.numSunShadows!==l||S.numDirectionalShadows!==g||S.numPointShadows!==_||S.numSpotShadows!==v||S.numSpotMaps!==y||S.numLightProbes!==x)&&(r.sun.length=c,r.directional.length=d,r.spot.length=p,r.rectArea.length=m,r.point.length=f,r.hemi.length=h,r.sunShadow.length=l,r.sunShadowMap.length=l,r.sunShadowMatrix.length=u,r.sunShadowCascade.length=u,r.directionalShadow.length=g,r.directionalShadowMap.length=g,r.directionalShadowMatrix.length=g,r.pointShadow.length=_,r.pointShadowMap.length=_,r.pointShadowMatrix.length=_,r.spotShadow.length=v,r.spotShadowMap.length=v,r.spotLightMatrix.length=v+y-b,r.spotLightMap.length=y,r.numSpotLightShadowsWithMaps=b,r.numLightProbes=x,S.sunLength=c,S.directionalLength=d,S.pointLength=f,S.spotLength=p,S.rectAreaLength=m,S.hemiLength=h,S.numSunShadows=l,S.numDirectionalShadows=g,S.numPointShadows=_,S.numSpotShadows=v,S.numSpotMaps=y,S.numLightProbes=x,r.version=Pu++)}function c(e,t){let n=0,s=0,c=0,l=0,u=0,d=0,f=t.matrixWorldInverse;for(let t=0,p=e.length;t<p;t++){let p=e[t];if(p.isSunLight){let e=r.sun[n];e.direction.setFromMatrixPosition(p.matrixWorld),e.direction.transformDirection(f),n++}else if(p.isDirectionalLight){let e=r.directional[s];e.direction.setFromMatrixPosition(p.matrixWorld),i.setFromMatrixPosition(p.target.matrixWorld),e.direction.sub(i),e.direction.transformDirection(f),s++}else if(p.isSpotLight){let e=r.spot[l];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),e.direction.setFromMatrixPosition(p.matrixWorld),i.setFromMatrixPosition(p.target.matrixWorld),e.direction.sub(i),e.direction.transformDirection(f),l++}else if(p.isRectAreaLight){let e=r.rectArea[u];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),o.identity(),a.copy(p.matrixWorld),a.premultiply(f),o.extractRotation(a),e.halfWidth.set(p.width*.5,0,0),e.halfHeight.set(0,p.height*.5,0),e.halfWidth.applyMatrix4(o),e.halfHeight.applyMatrix4(o),u++}else if(p.isPointLight){let e=r.point[c];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),c++}else if(p.isHemisphereLight){let e=r.hemi[d];e.direction.setFromMatrixPosition(p.matrixWorld),e.direction.transformDirection(f),d++}}}return{setup:s,setupView:c,state:r}}function Lu(e){let t=new Iu(e),n=[],r=[],i=[];function a(e){u.camera=e,n.length=0,r.length=0,i.length=0}function o(e){e.isLightProbeGrid?i.push(e):n.push(e)}function s(e){r.push(e)}function c(){t.setup(n),i.sort((e,t)=>e.priority-t.priority||e.id-t.id)}function l(e){t.setupView(n,e)}let u={lightsArray:n,shadowsArray:r,lightProbeGridArray:i,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:a,state:u,setupLights:c,setupLightsView:l,pushLight:o,pushShadow:s}}function Ru(e){let t=new WeakMap;function n(n,r=0){let i=t.get(n),a;return i===void 0?(a=new Lu(e),t.set(n,[a])):r>=i.length?(a=new Lu(e),i.push(a)):a=i[r],a}function r(){t=new WeakMap}return{get:n,dispose:r}}var zu=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Bu=`uniform sampler2D shadow_pass;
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
}`,Vu=[new G(1,0,0),new G(-1,0,0),new G(0,1,0),new G(0,-1,0),new G(0,0,1),new G(0,0,-1)],Hu=[new G(0,-1,0),new G(0,-1,0),new G(0,0,1),new G(0,0,-1),new G(0,-1,0),new G(0,-1,0)],Uu=new sr,Wu=new G,Gu=new G;function Ku(e,t,n){let r=new Da,i=new W,a=new W,o=new nr,s=new Bo,c=new Vo,l={},u=n.maxTextureSize,d={0:1,1:0,2:2},f=new Lo({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new W},radius:{value:4}},vertexShader:zu,fragmentShader:Bu}),p=f.clone();p.defines.HORIZONTAL_PASS=1;let m=new Li;m.setAttribute(`position`,new Si(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let h=new da(m,f),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=1;let _=this.type;this.render=function(t,n,s){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||t.length===0)return;this.type===2&&(V(`WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead.`),this.type=1);let c=e.getRenderTarget(),l=e.getActiveCubeFace(),d=e.getActiveMipmapLevel(),f=e.state;f.setBlending(0),f.buffers.depth.getReversed()===!0?f.buffers.color.setClear(0,0,0,0):f.buffers.color.setClear(1,1,1,1),f.buffers.depth.setTest(!0),f.setScissorTest(!1);let p=_!==this.type;p&&n.traverse(function(e){e.material&&(Array.isArray(e.material)?e.material.forEach(e=>e.needsUpdate=!0):e.material.needsUpdate=!0)});for(let c=0,l=t.length;c<l;c++){let l=t[c],d=l.shadow;if(d===void 0){V(`WebGLShadowMap:`,l,`has no shadow.`);continue}if(d.autoUpdate===!1&&d.needsUpdate===!1)continue;i.copy(d.mapSize);let m=d.getFrameExtents();i.multiply(m),a.copy(d.mapSize),(i.x>u||i.y>u)&&(i.x>u&&(a.x=Math.floor(u/m.x),i.x=a.x*m.x,d.mapSize.x=a.x),i.y>u&&(a.y=Math.floor(u/m.y),i.y=a.y*m.y,d.mapSize.y=a.y));let h=e.state.buffers.depth.getReversed();if(d.camera._reversedDepth=h,d.map===null||p===!0){if(d.map!==null&&(d.map.depthTexture!==null&&(d.map.depthTexture.dispose(),d.map.depthTexture=null),d.map.dispose()),this.type===3){if(l.isPointLight){V(`WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.`);continue}d.map=new ir(i.x,i.y,{format:$e,type:Be,minFilter:z,magFilter:z,generateMipmaps:!1}),d.map.texture.name=l.name+`.shadowMap`,d.map.depthTexture=new za(i.x,i.y,ze),d.map.depthTexture.name=l.name+`.shadowMapDepth`,d.map.depthTexture.format=Ye,d.map.depthTexture.compareFunction=null,d.map.depthTexture.minFilter=ke,d.map.depthTexture.magFilter=ke}else l.isPointLight?(d.map=new lc(i.x),d.map.depthTexture=new Ba(i.x,Re)):(d.map=new ir(i.x,i.y),d.map.depthTexture=new za(i.x,i.y,Re)),d.map.depthTexture.name=l.name+`.shadowMap`,d.map.depthTexture.format=Ye,this.type===1?(d.map.depthTexture.compareFunction=h?518:515,d.map.depthTexture.minFilter=z,d.map.depthTexture.magFilter=z):(d.map.depthTexture.compareFunction=null,d.map.depthTexture.minFilter=ke,d.map.depthTexture.magFilter=ke);d.camera.updateProjectionMatrix()}d.map.isWebGLCubeRenderTarget!==!0&&(d.map.width!==i.x||d.map.height!==i.y)&&d.map.setSize(i.x,i.y);let g=d.map.isWebGLCubeRenderTarget?6:d.getViewportCount();l.isPointLight!==!0&&d.updateMatrices(l,s);let _=d.camera.layers.mask&0xfffffffe?d.camera.layers:s.layers;for(let t=0;t<g;t++){let i=d.getCamera(t);if(l.isPointLight){let e=d.camera,n=d.matrix,r=l.distance||e.far;r!==e.far&&(e.far=r,e.updateProjectionMatrix()),Wu.setFromMatrixPosition(l.matrixWorld),e.position.copy(Wu),Gu.copy(e.position),Gu.add(Vu[t]),e.up.copy(Hu[t]),e.lookAt(Gu),e.updateMatrixWorld(),n.makeTranslation(-Wu.x,-Wu.y,-Wu.z),Uu.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),d._frustum.setFromProjectionMatrix(Uu,e.coordinateSystem,e.reversedDepth)}if(d.map.isWebGLCubeRenderTarget)e.setRenderTarget(d.map,t),e.clear();else{t===0&&(e.setRenderTarget(d.map),e.clear());let n=d.getViewport(t);o.set(a.x*n.x,a.y*n.y,a.x*n.z,a.y*n.w),f.viewport(o)}r=d.getFrustum(t),b(n,s,i,l,_,this.type)}d.isPointLightShadow!==!0&&this.type===3&&v(d,s),d.needsUpdate=!1}_=this.type,g.needsUpdate=!1,e.setRenderTarget(c,l,d)};function v(n,r){let a=t.update(h);f.defines.VSM_SAMPLES!==n.blurSamples&&(f.defines.VSM_SAMPLES=n.blurSamples,p.defines.VSM_SAMPLES=n.blurSamples,f.needsUpdate=!0,p.needsUpdate=!0),n.mapPass===null?n.mapPass=new ir(i.x,i.y,{format:$e,type:Be}):(n.mapPass.width!==n.map.width||n.mapPass.height!==n.map.height)&&n.mapPass.setSize(n.map.width,n.map.height),f.uniforms.shadow_pass.value=n.map.depthTexture,f.uniforms.resolution.value.set(n.map.width,n.map.height),f.uniforms.radius.value=n.radius,e.setRenderTarget(n.mapPass),e.clear(),e.renderBufferDirect(r,null,a,f,h,null),p.uniforms.shadow_pass.value=n.mapPass.texture,p.uniforms.resolution.value.set(n.map.width,n.map.height),p.uniforms.radius.value=n.radius,e.setRenderTarget(n.map),e.clear(),e.renderBufferDirect(r,null,a,p,h,null)}function y(t,n,r,i){let a=null,o=r.isPointLight===!0?t.customDistanceMaterial:t.customDepthMaterial;if(o!==void 0)a=o;else if(a=r.isPointLight===!0?c:s,e.localClippingEnabled&&n.clipShadows===!0&&Array.isArray(n.clippingPlanes)&&n.clippingPlanes.length!==0||n.displacementMap&&n.displacementScale!==0||n.alphaMap&&n.alphaTest>0||n.map&&n.alphaTest>0||n.alphaToCoverage===!0){let e=a.uuid,t=n.uuid,r=l[e];r===void 0&&(r={},l[e]=r);let i=r[t];i===void 0&&(i=a.clone(),r[t]=i,n.addEventListener(`dispose`,x)),a=i}if(a.visible=n.visible,a.wireframe=n.wireframe,i===3?a.side=n.shadowSide===null?n.side:n.shadowSide:a.side=n.shadowSide===null?d[n.side]:n.shadowSide,a.alphaMap=n.alphaMap,a.alphaTest=n.alphaToCoverage===!0?.5:n.alphaTest,a.map=n.map,a.clipShadows=n.clipShadows,a.clippingPlanes=n.clippingPlanes,a.clipIntersection=n.clipIntersection,a.displacementMap=n.displacementMap,a.displacementScale=n.displacementScale,a.displacementBias=n.displacementBias,a.wireframeLinewidth=n.wireframeLinewidth,a.linewidth=n.linewidth,r.isPointLight===!0&&a.isMeshDistanceMaterial===!0){let t=e.properties.get(a);t.light=r}return a}function b(n,i,a,o,s,c){if(n.visible===!1)return;if(n.layers.test(s)&&(n.isMesh||n.isLine||n.isPoints)&&(n.castShadow||n.receiveShadow&&c===3)&&(!n.frustumCulled||n.intersectsFrustum(r))){n.modelViewMatrix.multiplyMatrices(a.matrixWorldInverse,n.matrixWorld);let r=t.update(n),s=n.material;if(Array.isArray(s)){let t=r.groups;for(let l=0,u=t.length;l<u;l++){let u=t[l],d=s[u.materialIndex];if(d&&d.visible){let t=y(n,d,o,c);n.onBeforeShadow(e,n,i,a,r,t,u),e.renderBufferDirect(a,null,r,t,n,u),n.onAfterShadow(e,n,i,a,r,t,u)}}}else if(s.visible){let t=y(n,s,o,c);n.onBeforeShadow(e,n,i,a,r,t,null),e.renderBufferDirect(a,null,r,t,n,null),n.onAfterShadow(e,n,i,a,r,t,null)}}let l=n.children;for(let e=0,t=l.length;e<t;e++)b(l[e],i,a,o,s,c)}function x(e){e.target.removeEventListener(`dispose`,x);for(let t in l){let n=l[t],r=e.target.uuid;r in n&&(n[r].dispose(),delete n[r])}}}function qu(e,t){function n(){let t=!1,n=new nr,r=null,i=new nr(0,0,0,0);return{setMask:function(n){r!==n&&!t&&(e.colorMask(n,n,n,n),r=n)},setLocked:function(e){t=e},setClear:function(t,r,a,o,s){s===!0&&(t*=o,r*=o,a*=o),n.set(t,r,a,o),i.equals(n)===!1&&(e.clearColor(t,r,a,o),i.copy(n))},reset:function(){t=!1,r=null,i.set(-1,0,0,0)}}}function r(){let n=!1,r=!1,i=null,a=null,o=null;return{setReversed:function(e){if(r!==e){let n=t.get(`EXT_clip_control`);e?n.clipControlEXT(n.LOWER_LEFT_EXT,n.ZERO_TO_ONE_EXT):n.clipControlEXT(n.LOWER_LEFT_EXT,n.NEGATIVE_ONE_TO_ONE_EXT),r=e;let i=o;o=null,this.setClear(i)}},getReversed:function(){return r},setTest:function(t){t?ue(e.DEPTH_TEST):de(e.DEPTH_TEST)},setMask:function(t){i!==t&&!n&&(e.depthMask(t),i=t)},setFunc:function(t){if(r&&(t=ln[t]),a!==t){switch(t){case 0:e.depthFunc(e.NEVER);break;case 1:e.depthFunc(e.ALWAYS);break;case 2:e.depthFunc(e.LESS);break;case 3:e.depthFunc(e.LEQUAL);break;case 4:e.depthFunc(e.EQUAL);break;case 5:e.depthFunc(e.GEQUAL);break;case 6:e.depthFunc(e.GREATER);break;case 7:e.depthFunc(e.NOTEQUAL);break;default:e.depthFunc(e.LEQUAL)}a=t}},setLocked:function(e){n=e},setClear:function(t){o!==t&&(o=t,r&&(t=1-t),e.clearDepth(t))},reset:function(){n=!1,i=null,a=null,o=null,r=!1}}}function i(){let t=!1,n=null,r=null,i=null,a=null,o=null,s=null,c=null,l=null;return{setTest:function(n){t||(n?ue(e.STENCIL_TEST):de(e.STENCIL_TEST))},setMask:function(r){n!==r&&!t&&(e.stencilMask(r),n=r)},setFunc:function(t,n,o){(r!==t||i!==n||a!==o)&&(e.stencilFunc(t,n,o),r=t,i=n,a=o)},setOp:function(t,n,r){(o!==t||s!==n||c!==r)&&(e.stencilOp(t,n,r),o=t,s=n,c=r)},setLocked:function(e){t=e},setClear:function(t){l!==t&&(e.clearStencil(t),l=t)},reset:function(){t=!1,n=null,r=null,i=null,a=null,o=null,s=null,c=null,l=null}}}let a=new n,o=new r,s=new i,c={},l=new WeakMap,u={},d={},f={},p=new WeakMap,m=[],h=null,g=!1,_=null,v=null,y=null,b=null,x=null,S=null,C=null,w=new q(0,0,0),T=0,E=!1,D=null,O=null,k=null,A=null,j=null,ee=e.getParameter(e.MAX_COMBINED_TEXTURE_IMAGE_UNITS),M=!1,te=0,N=e.getParameter(e.VERSION);N.indexOf(`WebGL`)===-1?N.indexOf(`OpenGL ES`)!==-1&&(te=parseFloat(/^OpenGL ES (\d)/.exec(N)[1]),M=te>=2):(te=parseFloat(/^WebGL (\d)/.exec(N)[1]),M=te>=1);let ne=null,re={},ie=e.getParameter(e.SCISSOR_BOX),ae=e.getParameter(e.VIEWPORT),oe=new nr().fromArray(ie),se=new nr().fromArray(ae);function ce(t,n,r,i){let a=new Uint8Array(4),o=e.createTexture();e.bindTexture(t,o),e.texParameteri(t,e.TEXTURE_MIN_FILTER,e.NEAREST),e.texParameteri(t,e.TEXTURE_MAG_FILTER,e.NEAREST);for(let o=0;o<r;o++)t===e.TEXTURE_3D||t===e.TEXTURE_2D_ARRAY?e.texImage3D(n,0,e.RGBA,1,1,i,0,e.RGBA,e.UNSIGNED_BYTE,a):e.texImage2D(n+o,0,e.RGBA,1,1,0,e.RGBA,e.UNSIGNED_BYTE,a);return o}let le={};le[e.TEXTURE_2D]=ce(e.TEXTURE_2D,e.TEXTURE_2D,1),le[e.TEXTURE_CUBE_MAP]=ce(e.TEXTURE_CUBE_MAP,e.TEXTURE_CUBE_MAP_POSITIVE_X,6),le[e.TEXTURE_2D_ARRAY]=ce(e.TEXTURE_2D_ARRAY,e.TEXTURE_2D_ARRAY,1,1),le[e.TEXTURE_3D]=ce(e.TEXTURE_3D,e.TEXTURE_3D,1,1),a.setClear(0,0,0,1),o.setClear(1),s.setClear(0),ue(e.DEPTH_TEST),o.setFunc(3),ye(!1),be(1),ue(e.CULL_FACE),_e(0);function ue(t){u[t]!==!0&&(e.enable(t),u[t]=!0)}function de(t){u[t]!==!1&&(e.disable(t),u[t]=!1)}function fe(t,n){return f[t]!==n&&(e.bindFramebuffer(t,n),f[t]=n,t===e.DRAW_FRAMEBUFFER&&(f[e.FRAMEBUFFER]=n),t===e.FRAMEBUFFER&&(f[e.DRAW_FRAMEBUFFER]=n),!0)}function pe(t,n){let r=m,i=!1;if(t){r=p.get(n),r===void 0&&(r=[],p.set(n,r));let a=t.textures;if(r.length!==a.length||r[0]!==e.COLOR_ATTACHMENT0){for(let t=0,n=a.length;t<n;t++)r[t]=e.COLOR_ATTACHMENT0+t;r.length=a.length,i=!0}}else r[0]!==e.BACK&&(r[0]=e.BACK,i=!0);i&&e.drawBuffers(r)}function me(t){return h!==t&&(e.useProgram(t),h=t,!0)}let he={100:e.FUNC_ADD,101:e.FUNC_SUBTRACT,102:e.FUNC_REVERSE_SUBTRACT};he[103]=e.MIN,he[104]=e.MAX;let ge={200:e.ZERO,201:e.ONE,202:e.SRC_COLOR,204:e.SRC_ALPHA,210:e.SRC_ALPHA_SATURATE,208:e.DST_COLOR,206:e.DST_ALPHA,203:e.ONE_MINUS_SRC_COLOR,205:e.ONE_MINUS_SRC_ALPHA,209:e.ONE_MINUS_DST_COLOR,207:e.ONE_MINUS_DST_ALPHA,211:e.CONSTANT_COLOR,212:e.ONE_MINUS_CONSTANT_COLOR,213:e.CONSTANT_ALPHA,214:e.ONE_MINUS_CONSTANT_ALPHA};function _e(t,n,r,i,a,o,s,c,l,u){if(t===0)g===!0&&(de(e.BLEND),g=!1);else if(g===!1&&(ue(e.BLEND),g=!0),t!==5){if(t!==_||u!==E){if((v!==100||x!==100)&&(e.blendEquation(e.FUNC_ADD),v=100,x=100),u)switch(t){case 1:e.blendFuncSeparate(e.ONE,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case 2:e.blendFunc(e.ONE,e.ONE);break;case 3:e.blendFuncSeparate(e.ZERO,e.ONE_MINUS_SRC_COLOR,e.ZERO,e.ONE);break;case 4:e.blendFuncSeparate(e.DST_COLOR,e.ONE_MINUS_SRC_ALPHA,e.ZERO,e.ONE);break;default:H(`WebGLState: Invalid blending: `,t)}else switch(t){case 1:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case 2:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE,e.ONE,e.ONE);break;case 3:H(`WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true`);break;case 4:H(`WebGLState: MultiplyBlending requires material.premultipliedAlpha = true`);break;default:H(`WebGLState: Invalid blending: `,t)}y=null,b=null,S=null,C=null,w.set(0,0,0),T=0,_=t,E=u}}else a||=n,o||=r,s||=i,(n!==v||a!==x)&&(e.blendEquationSeparate(he[n],he[a]),v=n,x=a),(r!==y||i!==b||o!==S||s!==C)&&(e.blendFuncSeparate(ge[r],ge[i],ge[o],ge[s]),y=r,b=i,S=o,C=s),(c.equals(w)===!1||l!==T)&&(e.blendColor(c.r,c.g,c.b,l),w.copy(c),T=l),_=t,E=!1}function ve(t,n){t.side===2?de(e.CULL_FACE):ue(e.CULL_FACE);let r=t.side===1;n&&(r=!r),ye(r),t.blending===1&&t.transparent===!1?_e(0):_e(t.blending,t.blendEquation,t.blendSrc,t.blendDst,t.blendEquationAlpha,t.blendSrcAlpha,t.blendDstAlpha,t.blendColor,t.blendAlpha,t.premultipliedAlpha),o.setFunc(t.depthFunc),o.setTest(t.depthTest),o.setMask(t.depthWrite),a.setMask(t.colorWrite);let i=t.stencilWrite;s.setTest(i),i&&(s.setMask(t.stencilWriteMask),s.setFunc(t.stencilFunc,t.stencilRef,t.stencilFuncMask),s.setOp(t.stencilFail,t.stencilZFail,t.stencilZPass)),Se(t.polygonOffset,t.polygonOffsetFactor,t.polygonOffsetUnits),t.alphaToCoverage===!0?ue(e.SAMPLE_ALPHA_TO_COVERAGE):de(e.SAMPLE_ALPHA_TO_COVERAGE)}function ye(t){D!==t&&(t?e.frontFace(e.CW):e.frontFace(e.CCW),D=t)}function be(t){t===0?de(e.CULL_FACE):(ue(e.CULL_FACE),t!==O&&(t===1?e.cullFace(e.BACK):t===2?e.cullFace(e.FRONT):e.cullFace(e.FRONT_AND_BACK))),O=t}function xe(t){t!==k&&(M&&e.lineWidth(t),k=t)}function Se(t,n,r){t?(ue(e.POLYGON_OFFSET_FILL),(A!==n||j!==r)&&(A=n,j=r,o.getReversed()&&(n=-n,r=-r),e.polygonOffset(n,r))):de(e.POLYGON_OFFSET_FILL)}function Ce(t){t?ue(e.SCISSOR_TEST):de(e.SCISSOR_TEST)}function we(t){t===void 0&&(t=e.TEXTURE0+ee-1),ne!==t&&(e.activeTexture(t),ne=t)}function P(t,n,r){r===void 0&&(r=ne===null?e.TEXTURE0+ee-1:ne);let i=re[r];i===void 0&&(i={type:void 0,texture:void 0},re[r]=i),(i.type!==t||i.texture!==n)&&(ne!==r&&(e.activeTexture(r),ne=r),e.bindTexture(t,n||le[t]),i.type=t,i.texture=n)}function Te(){let t=re[ne];t!==void 0&&t.type!==void 0&&(e.bindTexture(t.type,null),t.type=void 0,t.texture=void 0)}function Ee(){try{e.compressedTexImage2D(...arguments)}catch(e){H(`WebGLState:`,e)}}function De(){try{e.compressedTexImage3D(...arguments)}catch(e){H(`WebGLState:`,e)}}function F(){try{e.texSubImage2D(...arguments)}catch(e){H(`WebGLState:`,e)}}function Oe(){try{e.texSubImage3D(...arguments)}catch(e){H(`WebGLState:`,e)}}function I(){try{e.compressedTexSubImage2D(...arguments)}catch(e){H(`WebGLState:`,e)}}function L(){try{e.compressedTexSubImage3D(...arguments)}catch(e){H(`WebGLState:`,e)}}function ke(){try{e.texStorage2D(...arguments)}catch(e){H(`WebGLState:`,e)}}function Ae(){try{e.texStorage3D(...arguments)}catch(e){H(`WebGLState:`,e)}}function R(){try{e.texImage2D(...arguments)}catch(e){H(`WebGLState:`,e)}}function z(){try{e.texImage3D(...arguments)}catch(e){H(`WebGLState:`,e)}}function je(t){return d[t]===void 0?e.getParameter(t):d[t]}function Me(t,n){d[t]!==n&&(e.pixelStorei(t,n),d[t]=n)}function Ne(t){oe.equals(t)===!1&&(e.scissor(t.x,t.y,t.z,t.w),oe.copy(t))}function Pe(t){se.equals(t)===!1&&(e.viewport(t.x,t.y,t.z,t.w),se.copy(t))}function Fe(t,n){let r=l.get(n);r===void 0&&(r=new WeakMap,l.set(n,r));let i=r.get(t);i===void 0&&(i=e.getUniformBlockIndex(n,t.name),e.uniformBlockBinding(n,i,i),r.set(t,i))}function Ie(t,n,r){let i=l.get(n).get(t);c[i]!==r&&(e.bindBufferBase(e.UNIFORM_BUFFER,i,r),c[i]=r)}function Le(){e.disable(e.BLEND),e.disable(e.CULL_FACE),e.disable(e.DEPTH_TEST),e.disable(e.POLYGON_OFFSET_FILL),e.disable(e.SCISSOR_TEST),e.disable(e.STENCIL_TEST),e.disable(e.SAMPLE_ALPHA_TO_COVERAGE),e.blendEquation(e.FUNC_ADD),e.blendFunc(e.ONE,e.ZERO),e.blendFuncSeparate(e.ONE,e.ZERO,e.ONE,e.ZERO),e.blendColor(0,0,0,0),e.colorMask(!0,!0,!0,!0),e.clearColor(0,0,0,0),e.depthMask(!0),e.depthFunc(e.LESS),o.setReversed(!1),e.clearDepth(1),e.stencilMask(0xffffffff),e.stencilFunc(e.ALWAYS,0,0xffffffff),e.stencilOp(e.KEEP,e.KEEP,e.KEEP),e.clearStencil(0),e.cullFace(e.BACK),e.frontFace(e.CCW),e.polygonOffset(0,0),e.activeTexture(e.TEXTURE0),e.bindFramebuffer(e.FRAMEBUFFER,null),e.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),e.bindFramebuffer(e.READ_FRAMEBUFFER,null),e.useProgram(null),e.lineWidth(1),e.scissor(0,0,e.canvas.width,e.canvas.height),e.viewport(0,0,e.canvas.width,e.canvas.height),e.pixelStorei(e.PACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,!1),e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),e.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,e.BROWSER_DEFAULT_WEBGL),e.pixelStorei(e.PACK_ROW_LENGTH,0),e.pixelStorei(e.PACK_SKIP_PIXELS,0),e.pixelStorei(e.PACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_ROW_LENGTH,0),e.pixelStorei(e.UNPACK_IMAGE_HEIGHT,0),e.pixelStorei(e.UNPACK_SKIP_PIXELS,0),e.pixelStorei(e.UNPACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_SKIP_IMAGES,0),u={},d={},ne=null,re={},f={},c={},p=new WeakMap,m=[],h=null,g=!1,_=null,v=null,y=null,b=null,x=null,S=null,C=null,w=new q(0,0,0),T=0,E=!1,D=null,O=null,k=null,A=null,j=null,oe.set(0,0,e.canvas.width,e.canvas.height),se.set(0,0,e.canvas.width,e.canvas.height),a.reset(),o.reset(),s.reset()}return{buffers:{color:a,depth:o,stencil:s},enable:ue,disable:de,bindFramebuffer:fe,drawBuffers:pe,useProgram:me,setBlending:_e,setMaterial:ve,setFlipSided:ye,setCullFace:be,setLineWidth:xe,setPolygonOffset:Se,setScissorTest:Ce,activeTexture:we,bindTexture:P,unbindTexture:Te,compressedTexImage2D:Ee,compressedTexImage3D:De,texImage2D:R,texImage3D:z,pixelStorei:Me,getParameter:je,updateUBOMapping:Fe,uniformBlockBinding:Ie,texStorage2D:ke,texStorage3D:Ae,texSubImage2D:F,texSubImage3D:Oe,compressedTexSubImage2D:I,compressedTexSubImage3D:L,scissor:Ne,viewport:Pe,reset:Le}}function Ju(e,t,n,r,i,a,o){let s=t.has(`WEBGL_multisampled_render_to_texture`)?t.get(`WEBGL_multisampled_render_to_texture`):null,c=typeof navigator>`u`?!1:/OculusBrowser/g.test(navigator.userAgent),l=new W,u=new WeakMap,d=new Set,f,p=new WeakMap,m=new Set,h=new FinalizationRegistry(e=>m.delete(e)),g=!1;try{g=typeof OffscreenCanvas<`u`&&new OffscreenCanvas(1,1).getContext(`2d`)!==null}catch{}function _(e,t){return g?new OffscreenCanvas(e,t):tn(`canvas`)}function v(e,t,n){let r=1,i=Se(e);if((i.width>n||i.height>n)&&(r=n/Math.max(i.width,i.height)),r<1){if(typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap||typeof VideoFrame<`u`&&e instanceof VideoFrame){let n=Math.floor(r*i.width),a=Math.floor(r*i.height);f===void 0&&(f=_(n,a));let o=t?_(n,a):f;return o.width=n,o.height=a,o.getContext(`2d`).drawImage(e,0,0,n,a),V(`WebGLRenderer: Texture has been resized from (`+i.width+`x`+i.height+`) to (`+n+`x`+a+`).`),o}return`data`in e&&V(`WebGLRenderer: Image in DataTexture is too big (`+i.width+`x`+i.height+`).`),e}return e}function y(e){return e.generateMipmaps}function b(t){e.generateMipmap(t)}function x(t){return t.isWebGLCubeRenderTarget?e.TEXTURE_CUBE_MAP:t.isWebGL3DRenderTarget?e.TEXTURE_3D:t.isWebGLArrayRenderTarget||t.isCompressedArrayTexture?e.TEXTURE_2D_ARRAY:e.TEXTURE_2D}function S(n,r,i,a,o,s=!1){if(n!==null){if(e[n]!==void 0)return e[n];V(`WebGLRenderer: Attempt to use non-existing WebGL internal format '`+n+`'`)}let c;a&&(c=t.get(`EXT_texture_norm16`),c||V(`WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension`));let l=r;if(r===e.RED&&(i===e.FLOAT&&(l=e.R32F),i===e.HALF_FLOAT&&(l=e.R16F),i===e.UNSIGNED_BYTE&&(l=e.R8),i===e.UNSIGNED_SHORT&&c&&(l=c.R16_EXT),i===e.SHORT&&c&&(l=c.R16_SNORM_EXT)),r===e.RED_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.R8UI),i===e.UNSIGNED_SHORT&&(l=e.R16UI),i===e.UNSIGNED_INT&&(l=e.R32UI),i===e.BYTE&&(l=e.R8I),i===e.SHORT&&(l=e.R16I),i===e.INT&&(l=e.R32I)),r===e.RG&&(i===e.FLOAT&&(l=e.RG32F),i===e.HALF_FLOAT&&(l=e.RG16F),i===e.UNSIGNED_BYTE&&(l=e.RG8),i===e.UNSIGNED_SHORT&&c&&(l=c.RG16_EXT),i===e.SHORT&&c&&(l=c.RG16_SNORM_EXT)),r===e.RG_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.RG8UI),i===e.UNSIGNED_SHORT&&(l=e.RG16UI),i===e.UNSIGNED_INT&&(l=e.RG32UI),i===e.BYTE&&(l=e.RG8I),i===e.SHORT&&(l=e.RG16I),i===e.INT&&(l=e.RG32I)),r===e.RGB_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.RGB8UI),i===e.UNSIGNED_SHORT&&(l=e.RGB16UI),i===e.UNSIGNED_INT&&(l=e.RGB32UI),i===e.BYTE&&(l=e.RGB8I),i===e.SHORT&&(l=e.RGB16I),i===e.INT&&(l=e.RGB32I)),r===e.RGBA_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.RGBA8UI),i===e.UNSIGNED_SHORT&&(l=e.RGBA16UI),i===e.UNSIGNED_INT&&(l=e.RGBA32UI),i===e.BYTE&&(l=e.RGBA8I),i===e.SHORT&&(l=e.RGBA16I),i===e.INT&&(l=e.RGBA32I)),r===e.RGB&&(i===e.UNSIGNED_SHORT&&c&&(l=c.RGB16_EXT),i===e.SHORT&&c&&(l=c.RGB16_SNORM_EXT),i===e.UNSIGNED_INT_5_9_9_9_REV&&(l=e.RGB9_E5),i===e.UNSIGNED_INT_10F_11F_11F_REV&&(l=e.R11F_G11F_B10F)),r===e.RGBA){let t=s?qt:Gn.getTransfer(o);i===e.FLOAT&&(l=e.RGBA32F),i===e.HALF_FLOAT&&(l=e.RGBA16F),i===e.UNSIGNED_BYTE&&(l=t===`srgb`?e.SRGB8_ALPHA8:e.RGBA8),i===e.UNSIGNED_SHORT&&c&&(l=c.RGBA16_EXT),i===e.SHORT&&c&&(l=c.RGBA16_SNORM_EXT),i===e.UNSIGNED_SHORT_4_4_4_4&&(l=e.RGBA4),i===e.UNSIGNED_SHORT_5_5_5_1&&(l=e.RGB5_A1)}return(l===e.R16F||l===e.R32F||l===e.RG16F||l===e.RG32F||l===e.RGBA16F||l===e.RGBA32F)&&t.get(`EXT_color_buffer_float`),l}function C(t,n){let r;return t?n===null||n===1014||n===1020?r=e.DEPTH24_STENCIL8:n===1015?r=e.DEPTH32F_STENCIL8:n===1012&&(r=e.DEPTH24_STENCIL8,V(`DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.`)):n===null||n===1014||n===1020?r=e.DEPTH_COMPONENT24:n===1015?r=e.DEPTH_COMPONENT32F:n===1012&&(r=e.DEPTH_COMPONENT16),r}function w(e,t){return y(e)===!0||e.isFramebufferTexture&&e.minFilter!==1003&&e.minFilter!==1006?Math.log2(Math.max(t.width,t.height))+1:e.mipmaps.length>0?e.mipmaps.length:e.isCompressedTexture&&Array.isArray(e.image)?t.mipmaps.length:1}function T(e){let t=new WeakRef(e);r.get(e).__ref=t,m.add(t),h.register(e,t,t)}function E(e){let t=r.get(e).__ref;t!==void 0&&(m.delete(t),h.unregister(t))}function D(e){k(e.target)}function O(e){A(e.target)}function k(e){e.removeEventListener(`dispose`,D),E(e),j(e),e.isVideoTexture&&u.delete(e),e.isHTMLTexture&&d.delete(e)}function A(e){e.removeEventListener(`dispose`,O),E(e),M(e)}function j(e){let t=r.get(e);if(t.__webglInit===void 0)return;let n=e.source,i=p.get(n);if(i){let r=i[t.__cacheKey];r.usedTimes--,r.usedTimes===0&&ee(e),Object.keys(i).length===0&&p.delete(n)}r.remove(e)}function ee(t){let n=r.get(t);e.deleteTexture(n.__webglTexture);let i=t.source,a=p.get(i);delete a[n.__cacheKey],o.memory.textures--}function M(t){let n=r.get(t);n.__depthDisposeCallback&&n.__depthDisposeCallback();let i=t.depthTexture;if(i&&i.renderTarget===t&&k(i),t.isWebGLCubeRenderTarget)for(let t=0;t<6;t++){if(Array.isArray(n.__webglFramebuffer[t]))for(let r=0;r<n.__webglFramebuffer[t].length;r++)e.deleteFramebuffer(n.__webglFramebuffer[t][r]);else e.deleteFramebuffer(n.__webglFramebuffer[t]);n.__webglDepthbuffer&&e.deleteRenderbuffer(n.__webglDepthbuffer[t])}else{if(Array.isArray(n.__webglFramebuffer))for(let t=0;t<n.__webglFramebuffer.length;t++)e.deleteFramebuffer(n.__webglFramebuffer[t]);else e.deleteFramebuffer(n.__webglFramebuffer);if(n.__webglDepthbuffer&&e.deleteRenderbuffer(n.__webglDepthbuffer),n.__webglMultisampledFramebuffer&&e.deleteFramebuffer(n.__webglMultisampledFramebuffer),n.__webglColorRenderbuffer)for(let t=0;t<n.__webglColorRenderbuffer.length;t++)n.__webglColorRenderbuffer[t]&&e.deleteRenderbuffer(n.__webglColorRenderbuffer[t]);n.__webglDepthRenderbuffer&&e.deleteRenderbuffer(n.__webglDepthRenderbuffer)}let a=t.textures;for(let t=0,n=a.length;t<n;t++){let n=r.get(a[t]);n.__webglTexture&&(e.deleteTexture(n.__webglTexture),o.memory.textures--),r.remove(a[t])}r.remove(t)}let te=0;function N(e){let t=[];return t.push(e.wrapS),t.push(e.wrapT),t.push(e.wrapR||0),t.push(e.magFilter),t.push(e.minFilter),t.push(e.anisotropy),t.push(e.internalFormat),t.push(e.format),t.push(e.type),t.push(e.generateMipmaps),t.push(e.mipmapsAutoUpdate),t.push(e.premultiplyAlpha),t.push(e.flipY),t.push(e.unpackAlignment),t.push(e.colorSpace),t.join()}function ne(t,i){let a=r.get(t);if(t.isVideoTexture&&be(t),t.isRenderTargetTexture===!1&&t.isExternalTexture!==!0&&t.version>0&&a.__version!==t.version){let e=t.image;if(e===null)V(`WebGLRenderer: Texture marked for update but no image data found.`);else if(e.complete===!1)V(`WebGLRenderer: Texture marked for update but image is incomplete`);else{de(a,t,i);return}}else t.isExternalTexture&&(a.__webglTexture=t.sourceTexture?t.sourceTexture:null);n.bindTexture(e.TEXTURE_2D,a.__webglTexture,e.TEXTURE0+i)}function re(t,i){let a=r.get(t);t.version>0&&a.__version!==t.version?fe(a,t,i):n.bindTexture(e.TEXTURE_CUBE_MAP,a.__webglTexture,e.TEXTURE0+i)}let ie={[Oe]:e.REPEAT,[I]:e.CLAMP_TO_EDGE,[L]:e.MIRRORED_REPEAT},ae={[ke]:e.NEAREST,[Ae]:e.NEAREST_MIPMAP_NEAREST,[R]:e.NEAREST_MIPMAP_LINEAR,[z]:e.LINEAR,[je]:e.LINEAR_MIPMAP_NEAREST,[Me]:e.LINEAR_MIPMAP_LINEAR},oe={512:e.NEVER,519:e.ALWAYS,513:e.LESS,515:e.LEQUAL,514:e.EQUAL,518:e.GEQUAL,516:e.GREATER,517:e.NOTEQUAL};function se(n,a){if(a.type===1015&&t.has(`OES_texture_float_linear`)===!1&&(a.magFilter===1006||a.magFilter===1007||a.magFilter===1005||a.magFilter===1008||a.minFilter===1006||a.minFilter===1007||a.minFilter===1005||a.minFilter===1008)&&V(`WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device.`),e.texParameteri(n,e.TEXTURE_WRAP_S,ie[a.wrapS]),e.texParameteri(n,e.TEXTURE_WRAP_T,ie[a.wrapT]),(n===e.TEXTURE_3D||n===e.TEXTURE_2D_ARRAY)&&e.texParameteri(n,e.TEXTURE_WRAP_R,ie[a.wrapR]),e.texParameteri(n,e.TEXTURE_MAG_FILTER,ae[a.magFilter]),e.texParameteri(n,e.TEXTURE_MIN_FILTER,ae[a.minFilter]),a.compareFunction&&(e.texParameteri(n,e.TEXTURE_COMPARE_MODE,e.COMPARE_REF_TO_TEXTURE),e.texParameteri(n,e.TEXTURE_COMPARE_FUNC,oe[a.compareFunction])),t.has(`EXT_texture_filter_anisotropic`)===!0){if(a.magFilter===1003||a.minFilter!==1005&&a.minFilter!==1008||a.type===1015&&t.has(`OES_texture_float_linear`)===!1)return;if(a.anisotropy>1||r.get(a).__currentAnisotropy){let o=t.get(`EXT_texture_filter_anisotropic`);e.texParameterf(n,o.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(a.anisotropy,i.getMaxAnisotropy())),r.get(a).__currentAnisotropy=a.anisotropy}}}function ce(t,n){let r=!1;t.__webglInit===void 0&&(t.__webglInit=!0,n.addEventListener(`dispose`,D),T(n));let i=n.source,a=p.get(i);a===void 0&&(a={},p.set(i,a));let s=N(n);if(s!==t.__cacheKey){a[s]===void 0&&(a[s]={texture:e.createTexture(),usedTimes:0},o.memory.textures++,r=!0),a[s].usedTimes++;let i=a[t.__cacheKey];i!==void 0&&(a[t.__cacheKey].usedTimes--,i.usedTimes===0&&ee(n)),t.__cacheKey=s,t.__webglTexture=a[s].texture}return r}function le(e,t,n){return Math.floor(Math.floor(e/n)/t)}function ue(t,r,i,a){let o=t.updateRanges;if(o.length===0)n.texSubImage2D(e.TEXTURE_2D,0,0,0,r.width,r.height,i,a,r.data);else{o.sort((e,t)=>e.start-t.start);let s=0;for(let e=1;e<o.length;e++){let t=o[s],n=o[e],i=t.start+t.count,a=le(n.start,r.width,4),c=le(t.start,r.width,4);n.start<=i+1&&a===c&&le(n.start+n.count-1,r.width,4)===a?t.count=Math.max(t.count,n.start+n.count-t.start):(++s,o[s]=n)}o.length=s+1;let c=n.getParameter(e.UNPACK_ROW_LENGTH),l=n.getParameter(e.UNPACK_SKIP_PIXELS),u=n.getParameter(e.UNPACK_SKIP_ROWS);n.pixelStorei(e.UNPACK_ROW_LENGTH,r.width);for(let t=0,s=o.length;t<s;t++){let s=o[t],c=Math.floor(s.start/4),l=Math.ceil(s.count/4),u=c%r.width,d=Math.floor(c/r.width),f=l;n.pixelStorei(e.UNPACK_SKIP_PIXELS,u),n.pixelStorei(e.UNPACK_SKIP_ROWS,d),n.texSubImage2D(e.TEXTURE_2D,0,u,d,f,1,i,a,r.data)}t.clearUpdateRanges(),n.pixelStorei(e.UNPACK_ROW_LENGTH,c),n.pixelStorei(e.UNPACK_SKIP_PIXELS,l),n.pixelStorei(e.UNPACK_SKIP_ROWS,u)}}function de(t,o,s){let c=e.TEXTURE_2D;(o.isDataArrayTexture||o.isCompressedArrayTexture)&&(c=e.TEXTURE_2D_ARRAY),o.isData3DTexture&&(c=e.TEXTURE_3D);let l=ce(t,o),u=o.source;n.bindTexture(c,t.__webglTexture,e.TEXTURE0+s);let f=r.get(u);if(u.version!==f.__version||l===!0){if(n.activeTexture(e.TEXTURE0+s),!(typeof ImageBitmap<`u`&&o.image instanceof ImageBitmap)){let t=Gn.getPrimaries(Gn.workingColorSpace),r=o.colorSpace===``?null:Gn.getPrimaries(o.colorSpace),i=o.colorSpace===``||t===r?e.NONE:e.BROWSER_DEFAULT_WEBGL;n.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,o.flipY),n.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,o.premultiplyAlpha),n.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,i)}n.pixelStorei(e.UNPACK_ALIGNMENT,o.unpackAlignment);let t=v(o.image,!1,i.maxTextureSize);t=xe(o,t);let r=a.convert(o.format,o.colorSpace),p=a.convert(o.type),m=S(o.internalFormat,r,p,o.normalized,o.colorSpace,o.isVideoTexture);se(c,o);let h,g=o.mipmaps,_=o.isVideoTexture!==!0,x=f.__version===void 0||l===!0,T=u.dataReady,E=w(o,t);if(o.isDepthTexture)m=C(o.format===Xe,o.type),x&&(_?n.texStorage2D(e.TEXTURE_2D,1,m,t.width,t.height):n.texImage2D(e.TEXTURE_2D,0,m,t.width,t.height,0,r,p,null));else if(o.isDataTexture){if(g.length>0){_&&x&&n.texStorage2D(e.TEXTURE_2D,E,m,g[0].width,g[0].height);for(let t=0,i=g.length;t<i;t++)h=g[t],_?T&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,h.width,h.height,r,p,h.data):n.texImage2D(e.TEXTURE_2D,t,m,h.width,h.height,0,r,p,h.data);o.generateMipmaps=!1}else _?(x&&n.texStorage2D(e.TEXTURE_2D,E,m,t.width,t.height),T&&ue(o,t,r,p)):n.texImage2D(e.TEXTURE_2D,0,m,t.width,t.height,0,r,p,t.data)}else if(o.isCompressedTexture){if(o.isCompressedArrayTexture){_&&x&&n.texStorage3D(e.TEXTURE_2D_ARRAY,E,m,g[0].width,g[0].height,t.depth);for(let i=0,a=g.length;i<a;i++)if(h=g[i],o.format!==1023){if(r!==null){if(_){if(T){if(o.layerUpdates.size>0){let t=Ys(h.width,h.height,o.format,o.type);for(let a of o.layerUpdates){let o=h.data.subarray(a*t/h.data.BYTES_PER_ELEMENT,(a+1)*t/h.data.BYTES_PER_ELEMENT);n.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,i,0,0,a,h.width,h.height,1,r,o)}}else n.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,i,0,0,0,h.width,h.height,t.depth,r,h.data)}}else n.compressedTexImage3D(e.TEXTURE_2D_ARRAY,i,m,h.width,h.height,t.depth,0,h.data,0,0)}else V(`WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()`)}else _?T&&n.texSubImage3D(e.TEXTURE_2D_ARRAY,i,0,0,0,h.width,h.height,t.depth,r,p,h.data):n.texImage3D(e.TEXTURE_2D_ARRAY,i,m,h.width,h.height,t.depth,0,r,p,h.data);o.layerUpdates.size>0&&o.clearLayerUpdates()}else{_&&x&&n.texStorage2D(e.TEXTURE_2D,E,m,g[0].width,g[0].height);for(let t=0,i=g.length;t<i;t++)h=g[t],o.format===1023?_?T&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,h.width,h.height,r,p,h.data):n.texImage2D(e.TEXTURE_2D,t,m,h.width,h.height,0,r,p,h.data):r===null?V(`WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()`):_?T&&n.compressedTexSubImage2D(e.TEXTURE_2D,t,0,0,h.width,h.height,r,h.data):n.compressedTexImage2D(e.TEXTURE_2D,t,m,h.width,h.height,0,h.data)}}else if(o.isDataArrayTexture){if(_){if(x&&n.texStorage3D(e.TEXTURE_2D_ARRAY,E,m,t.width,t.height,t.depth),T){if(o.layerUpdates.size>0){let i=Ys(t.width,t.height,o.format,o.type);for(let a of o.layerUpdates){let o=t.data.subarray(a*i/t.data.BYTES_PER_ELEMENT,(a+1)*i/t.data.BYTES_PER_ELEMENT);n.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,a,t.width,t.height,1,r,p,o)}o.clearLayerUpdates()}else n.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,0,t.width,t.height,t.depth,r,p,t.data)}}else n.texImage3D(e.TEXTURE_2D_ARRAY,0,m,t.width,t.height,t.depth,0,r,p,t.data)}else if(o.isData3DTexture)_?(x&&n.texStorage3D(e.TEXTURE_3D,E,m,t.width,t.height,t.depth),T&&n.texSubImage3D(e.TEXTURE_3D,0,0,0,0,t.width,t.height,t.depth,r,p,t.data)):n.texImage3D(e.TEXTURE_3D,0,m,t.width,t.height,t.depth,0,r,p,t.data);else if(o.isFramebufferTexture){if(x){if(_)n.texStorage2D(e.TEXTURE_2D,E,m,t.width,t.height);else{let i=t.width,a=t.height;for(let t=0;t<E;t++)n.texImage2D(e.TEXTURE_2D,t,m,i,a,0,r,p,null),i>>=1,a>>=1}}}else if(o.isHTMLTexture){if(`texElementImage2D`in e){let n=e.canvas;if(n.hasAttribute(`layoutsubtree`)||n.setAttribute(`layoutsubtree`,`true`),t.parentNode!==n){n.appendChild(t),d.add(o),n.onpaint=e=>{let t=e.changedElements;for(let e of d)t.includes(e.image)&&(e.needsUpdate=!0)},n.requestPaint();return}if(e.texElementImage2D.length===3)e.texElementImage2D(e.TEXTURE_2D,e.RGBA8,t);else{let n=e.RGBA,r=e.RGBA,i=e.UNSIGNED_BYTE;e.texElementImage2D(e.TEXTURE_2D,0,n,r,i,t)}e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE)}}else if(g.length>0){if(_&&x){let t=Se(g[0]);n.texStorage2D(e.TEXTURE_2D,E,m,t.width,t.height)}for(let t=0,i=g.length;t<i;t++)h=g[t],_?T&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,r,p,h):n.texImage2D(e.TEXTURE_2D,t,m,r,p,h);o.generateMipmaps=!1}else if(_){if(x){let r=Se(t);n.texStorage2D(e.TEXTURE_2D,E,m,r.width,r.height)}T&&n.texSubImage2D(e.TEXTURE_2D,0,0,0,r,p,t)}else n.texImage2D(e.TEXTURE_2D,0,m,r,p,t);y(o)&&o.mipmapsAutoUpdate===!0&&b(c),f.__version=u.version,o.onUpdate&&o.onUpdate(o)}t.__version=o.version}function fe(t,o,s){if(o.image.length!==6)return;let c=ce(t,o),l=o.source;n.bindTexture(e.TEXTURE_CUBE_MAP,t.__webglTexture,e.TEXTURE0+s);let u=r.get(l);if(l.version!==u.__version||c===!0){n.activeTexture(e.TEXTURE0+s);let t=Gn.getPrimaries(Gn.workingColorSpace),r=o.colorSpace===``?null:Gn.getPrimaries(o.colorSpace),d=o.colorSpace===``||t===r?e.NONE:e.BROWSER_DEFAULT_WEBGL;n.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,o.flipY),n.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,o.premultiplyAlpha),n.pixelStorei(e.UNPACK_ALIGNMENT,o.unpackAlignment),n.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,d);let f=o.isCompressedTexture||o.image[0].isCompressedTexture,p=o.image[0]&&o.image[0].isDataTexture,m=[];for(let e=0;e<6;e++)!f&&!p?m[e]=v(o.image[e],!0,i.maxCubemapSize):m[e]=p?o.image[e].image:o.image[e],m[e]=xe(o,m[e]);let h=m[0],g=a.convert(o.format,o.colorSpace),_=a.convert(o.type),x=S(o.internalFormat,g,_,o.normalized,o.colorSpace),T=o.isVideoTexture!==!0,E=u.__version===void 0||c===!0,D=l.dataReady,O=w(o,h);se(e.TEXTURE_CUBE_MAP,o);let k;if(o.isDepthTexture){if(x=C(o.format===Xe,o.type),E){if(T)n.texStorage2D(e.TEXTURE_CUBE_MAP,1,x,h.width,h.height);else for(let t=0;t<6;t++)n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,x,h.width,h.height,0,g,_,null)}}else if(f){T&&E&&n.texStorage2D(e.TEXTURE_CUBE_MAP,O,x,h.width,h.height);for(let t=0;t<6;t++){k=m[t].mipmaps;for(let r=0;r<k.length;r++){let i=k[r];o.format===1023?T?D&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,0,0,i.width,i.height,g,_,i.data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,x,i.width,i.height,0,g,_,i.data):g===null?V(`WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()`):T?D&&n.compressedTexSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,0,0,i.width,i.height,g,i.data):n.compressedTexImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,x,i.width,i.height,0,i.data)}}}else{if(k=o.mipmaps,T&&E){k.length>0&&O++;let t=Se(m[0]);n.texStorage2D(e.TEXTURE_CUBE_MAP,O,x,t.width,t.height)}for(let t=0;t<6;t++)if(p){T?D&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,0,0,m[t].width,m[t].height,g,_,m[t].data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,x,m[t].width,m[t].height,0,g,_,m[t].data);for(let r=0;r<k.length;r++){let i=k[r].image[t].image;T?D&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,0,0,i.width,i.height,g,_,i.data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,x,i.width,i.height,0,g,_,i.data)}}else{T?D&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,0,0,g,_,m[t]):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,x,g,_,m[t]);for(let r=0;r<k.length;r++){let i=k[r];T?D&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,0,0,g,_,i.image[t]):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,x,g,_,i.image[t])}}}y(o)&&o.mipmapsAutoUpdate===!0&&b(e.TEXTURE_CUBE_MAP),u.__version=l.version,o.onUpdate&&o.onUpdate(o)}t.__version=o.version}function pe(t,i,o,c,l,u){let d=a.convert(o.format,o.colorSpace),f=a.convert(o.type),p=S(o.internalFormat,d,f,o.normalized,o.colorSpace),m=r.get(i),h=r.get(o);if(h.__renderTarget=i,!m.__hasExternalTextures){let t=Math.max(1,i.width>>u),r=Math.max(1,i.height>>u);l===e.TEXTURE_3D||l===e.TEXTURE_2D_ARRAY?n.texImage3D(l,u,p,t,r,i.depth,0,d,f,null):n.texImage2D(l,u,p,t,r,0,d,f,null)}n.bindFramebuffer(e.FRAMEBUFFER,t),ye(i)?s.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,c,l,h.__webglTexture,0,ve(i)):(l===e.TEXTURE_2D||l>=e.TEXTURE_CUBE_MAP_POSITIVE_X&&l<=e.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&e.framebufferTexture2D(e.FRAMEBUFFER,c,l,h.__webglTexture,u),n.bindFramebuffer(e.FRAMEBUFFER,null)}function me(t,n,r){if(e.bindRenderbuffer(e.RENDERBUFFER,t),n.depthBuffer){let i=n.depthTexture,a=i&&i.isDepthTexture?i.type:null,o=C(n.stencilBuffer,a),c=n.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;ye(n)?s.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,ve(n),o,n.width,n.height):r?e.renderbufferStorageMultisample(e.RENDERBUFFER,ve(n),o,n.width,n.height):e.renderbufferStorage(e.RENDERBUFFER,o,n.width,n.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,c,e.RENDERBUFFER,t)}else{let t=n.textures;for(let i=0;i<t.length;i++){let o=t[i],c=a.convert(o.format,o.colorSpace),l=a.convert(o.type),u=S(o.internalFormat,c,l,o.normalized,o.colorSpace);ye(n)?s.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,ve(n),u,n.width,n.height):r?e.renderbufferStorageMultisample(e.RENDERBUFFER,ve(n),u,n.width,n.height):e.renderbufferStorage(e.RENDERBUFFER,u,n.width,n.height)}}e.bindRenderbuffer(e.RENDERBUFFER,null)}function he(t,i,a){let o=i.isWebGLCubeRenderTarget===!0;if(n.bindFramebuffer(e.FRAMEBUFFER,t),!(i.depthTexture&&i.depthTexture.isDepthTexture))throw Error(`THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.`);let c=r.get(i.depthTexture);c.__renderTarget=i;let l=o?i.depthTexture.image[0]:i.depthTexture.image;c.__webglTexture&&l.width===i.width&&l.height===i.height||(l.width=i.width,l.height=i.height,i.depthTexture.needsUpdate=!0),o?re(i.depthTexture,0):ne(i.depthTexture,0);let u=c.__webglTexture,d=ve(i),f=o?e.TEXTURE_CUBE_MAP_POSITIVE_X+a:e.TEXTURE_2D,p=i.depthTexture.format===1027?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;if(i.depthTexture.format===1026)ye(i)?s.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,p,f,u,0,d):e.framebufferTexture2D(e.FRAMEBUFFER,p,f,u,0);else if(i.depthTexture.format===1027)ye(i)?s.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,p,f,u,0,d):e.framebufferTexture2D(e.FRAMEBUFFER,p,f,u,0);else throw Error(`THREE.WebGLTextures: Unknown depthTexture format.`)}function ge(t){let i=r.get(t),a=t.isWebGLCubeRenderTarget===!0;if(i.__boundDepthTexture!==t.depthTexture){let e=t.depthTexture;if(i.__depthDisposeCallback&&i.__depthDisposeCallback(),e){let t=()=>{delete i.__boundDepthTexture,delete i.__depthDisposeCallback,e.removeEventListener(`dispose`,t)};e.addEventListener(`dispose`,t),i.__depthDisposeCallback=t}i.__boundDepthTexture=e}if(t.depthTexture&&!i.__autoAllocateDepthBuffer){if(a)for(let e=0;e<6;e++)he(i.__webglFramebuffer[e],t,e);else t.texture.mipmaps.length>0?he(i.__webglFramebuffer[0],t,0):he(i.__webglFramebuffer,t,0)}else if(a){i.__webglDepthbuffer=[];for(let r=0;r<6;r++)if(n.bindFramebuffer(e.FRAMEBUFFER,i.__webglFramebuffer[r]),i.__webglDepthbuffer[r]===void 0)i.__webglDepthbuffer[r]=e.createRenderbuffer(),me(i.__webglDepthbuffer[r],t,!1);else{let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,a=i.__webglDepthbuffer[r];e.bindRenderbuffer(e.RENDERBUFFER,a),e.framebufferRenderbuffer(e.FRAMEBUFFER,n,e.RENDERBUFFER,a)}}else if(t.texture.mipmaps.length>0?n.bindFramebuffer(e.FRAMEBUFFER,i.__webglFramebuffer[0]):n.bindFramebuffer(e.FRAMEBUFFER,i.__webglFramebuffer),i.__webglDepthbuffer===void 0)i.__webglDepthbuffer=e.createRenderbuffer(),me(i.__webglDepthbuffer,t,!1);else{let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,r=i.__webglDepthbuffer;e.bindRenderbuffer(e.RENDERBUFFER,r),e.framebufferRenderbuffer(e.FRAMEBUFFER,n,e.RENDERBUFFER,r)}n.bindFramebuffer(e.FRAMEBUFFER,null)}let _e=[];function ve(e){return Math.min(i.maxSamples,e.samples)}function ye(e){let n=r.get(e);return e.samples>0&&t.has(`WEBGL_multisampled_render_to_texture`)===!0&&n.__useRenderToTexture!==!1}function be(e){let t=o.render.frame;u.get(e)!==t&&(u.set(e,t),e.update())}function xe(e,t){let n=e.colorSpace,r=e.format,i=e.type;return e.isCompressedTexture===!0||e.isVideoTexture===!0||n!==`srgb-linear`&&n!==``&&(Gn.getTransfer(n)===`srgb`?(r!==1023||i!==1009)&&V(`WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType.`):H(`WebGLTextures: Unsupported texture color space:`,n)),t}function Se(e){return typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement?(l.width=e.naturalWidth||e.width,l.height=e.naturalHeight||e.height):typeof VideoFrame<`u`&&e instanceof VideoFrame?(l.width=e.displayWidth,l.height=e.displayHeight):(l.width=e.width,l.height=e.height),l}this.allocateTextureUnit=function(){let e=te;return e>=i.maxTextures&&V(`WebGLTextures: Trying to use `+(e+1)+` texture units while this GPU supports only `+i.maxTextures),te+=1,e},this.resetTextureUnits=function(){te=0},this.getTextureUnits=function(){return te},this.setTextureUnits=function(e){te=e},this.setTexture2D=ne,this.setTexture2DArray=function(t,i){let a=r.get(t);t.isRenderTargetTexture===!1&&t.version>0&&a.__version!==t.version?de(a,t,i):(t.isExternalTexture&&(a.__webglTexture=t.sourceTexture?t.sourceTexture:null),n.bindTexture(e.TEXTURE_2D_ARRAY,a.__webglTexture,e.TEXTURE0+i))},this.setTexture3D=function(t,i){let a=r.get(t);t.isRenderTargetTexture===!1&&t.version>0&&a.__version!==t.version?de(a,t,i):n.bindTexture(e.TEXTURE_3D,a.__webglTexture,e.TEXTURE0+i)},this.setTextureCube=re,this.rebindTextures=function(t,n,i){let a=r.get(t);n!==void 0&&pe(a.__webglFramebuffer,t,t.texture,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,0),i!==void 0&&ge(t)},this.setupRenderTarget=function(t){let i=t.texture,s=r.get(t),c=r.get(i);t.addEventListener(`dispose`,O),T(t);let l=t.textures,u=t.isWebGLCubeRenderTarget===!0,d=l.length>1;if(d||(c.__webglTexture===void 0&&(c.__webglTexture=e.createTexture()),c.__version=i.version,o.memory.textures++),u){s.__webglFramebuffer=[];for(let t=0;t<6;t++)if(i.mipmaps.length>0){s.__webglFramebuffer[t]=[];for(let n=0;n<i.mipmaps.length;n++)s.__webglFramebuffer[t][n]=e.createFramebuffer()}else s.__webglFramebuffer[t]=e.createFramebuffer()}else{if(i.mipmaps.length>0){s.__webglFramebuffer=[];for(let t=0;t<i.mipmaps.length;t++)s.__webglFramebuffer[t]=e.createFramebuffer()}else s.__webglFramebuffer=e.createFramebuffer();if(d)for(let t=0,n=l.length;t<n;t++){let n=r.get(l[t]);n.__webglTexture===void 0&&(n.__webglTexture=e.createTexture(),o.memory.textures++)}if(t.samples>0&&ye(t)===!1){s.__webglMultisampledFramebuffer=e.createFramebuffer(),s.__webglColorRenderbuffer=[],n.bindFramebuffer(e.FRAMEBUFFER,s.__webglMultisampledFramebuffer);for(let n=0;n<l.length;n++){let r=l[n];s.__webglColorRenderbuffer[n]=e.createRenderbuffer(),e.bindRenderbuffer(e.RENDERBUFFER,s.__webglColorRenderbuffer[n]);let i=a.convert(r.format,r.colorSpace),o=a.convert(r.type),c=S(r.internalFormat,i,o,r.normalized,r.colorSpace,t.isXRRenderTarget===!0),u=ve(t);e.renderbufferStorageMultisample(e.RENDERBUFFER,u,c,t.width,t.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+n,e.RENDERBUFFER,s.__webglColorRenderbuffer[n])}e.bindRenderbuffer(e.RENDERBUFFER,null),t.depthBuffer&&(s.__webglDepthRenderbuffer=e.createRenderbuffer(),me(s.__webglDepthRenderbuffer,t,!0)),n.bindFramebuffer(e.FRAMEBUFFER,null)}}if(u){n.bindTexture(e.TEXTURE_CUBE_MAP,c.__webglTexture),se(e.TEXTURE_CUBE_MAP,i);for(let n=0;n<6;n++)if(i.mipmaps.length>0)for(let r=0;r<i.mipmaps.length;r++)pe(s.__webglFramebuffer[n][r],t,i,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+n,r);else pe(s.__webglFramebuffer[n],t,i,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+n,0);y(i)?b(e.TEXTURE_CUBE_MAP):i.mipmaps.length>0&&e.texParameteri(e.TEXTURE_CUBE_MAP,e.TEXTURE_MAX_LEVEL,i.mipmaps.length-1),n.unbindTexture()}else if(d){for(let i=0,a=l.length;i<a;i++){let a=l[i],o=r.get(a),c=e.TEXTURE_2D;(t.isWebGL3DRenderTarget||t.isWebGLArrayRenderTarget)&&(c=t.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),n.bindTexture(c,o.__webglTexture),se(c,a),pe(s.__webglFramebuffer,t,a,e.COLOR_ATTACHMENT0+i,c,0),y(a)&&b(c)}n.unbindTexture()}else{let r=e.TEXTURE_2D;if((t.isWebGL3DRenderTarget||t.isWebGLArrayRenderTarget)&&(r=t.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),n.bindTexture(r,c.__webglTexture),se(r,i),i.mipmaps.length>0)for(let n=0;n<i.mipmaps.length;n++)pe(s.__webglFramebuffer[n],t,i,e.COLOR_ATTACHMENT0,r,n);else pe(s.__webglFramebuffer,t,i,e.COLOR_ATTACHMENT0,r,0);y(i)?b(r):i.mipmaps.length>0&&e.texParameteri(r,e.TEXTURE_MAX_LEVEL,i.mipmaps.length-1),n.unbindTexture()}t.depthBuffer&&ge(t)},this.updateRenderTargetMipmap=function(e){let t=e.textures;for(let i=0,a=t.length;i<a;i++){let a=t[i];if(y(a)&&a.mipmapsAutoUpdate===!0){let t=x(e),i=r.get(a).__webglTexture;n.bindTexture(t,i),b(t),n.unbindTexture()}}},this.updateMultisampleRenderTarget=function(t){if(t.samples>0){if(ye(t)===!1){let i=t.textures,a=t.width,o=t.height,s=e.COLOR_BUFFER_BIT,l=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,u=r.get(t),d=i.length>1;if(d)for(let t=0;t<i.length;t++)n.bindFramebuffer(e.FRAMEBUFFER,u.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.RENDERBUFFER,null),n.bindFramebuffer(e.FRAMEBUFFER,u.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.TEXTURE_2D,null,0);n.bindFramebuffer(e.READ_FRAMEBUFFER,u.__webglMultisampledFramebuffer),t.texture.mipmaps.length>0?n.bindFramebuffer(e.DRAW_FRAMEBUFFER,u.__webglFramebuffer[0]):n.bindFramebuffer(e.DRAW_FRAMEBUFFER,u.__webglFramebuffer);for(let n=0;n<i.length;n++){if(t.resolveDepthBuffer&&(t.depthBuffer&&(s|=e.DEPTH_BUFFER_BIT),t.stencilBuffer&&t.resolveStencilBuffer&&(s|=e.STENCIL_BUFFER_BIT)),d){e.framebufferRenderbuffer(e.READ_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.RENDERBUFFER,u.__webglColorRenderbuffer[n]);let t=r.get(i[n]).__webglTexture;e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,t,0)}e.blitFramebuffer(0,0,a,o,0,0,a,o,s,e.NEAREST),c===!0&&(_e.length=0,_e.push(e.COLOR_ATTACHMENT0+n),t.depthBuffer&&t.storeMultisampledDepthBuffer===!1&&_e.push(l),e.invalidateFramebuffer(e.READ_FRAMEBUFFER,_e))}if(n.bindFramebuffer(e.READ_FRAMEBUFFER,null),n.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),d)for(let t=0;t<i.length;t++){n.bindFramebuffer(e.FRAMEBUFFER,u.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.RENDERBUFFER,u.__webglColorRenderbuffer[t]);let a=r.get(i[t]).__webglTexture;n.bindFramebuffer(e.FRAMEBUFFER,u.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.TEXTURE_2D,a,0)}n.bindFramebuffer(e.DRAW_FRAMEBUFFER,u.__webglMultisampledFramebuffer)}else if(t.depthBuffer&&t.storeMultisampledDepthBuffer===!1&&c){let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;e.invalidateFramebuffer(e.DRAW_FRAMEBUFFER,[n])}}},this.setupDepthRenderbuffer=ge,this.setupFrameBufferTexture=pe,this.useMultisampledRTT=ye,this.dispose=function(){for(let e of m){let t=e.deref();t!==void 0&&(t.isRenderTarget===!0?A(t):k(t))}m.clear(),d.clear()}}function Yu(e,t){function n(n,r=``){let i,a=Gn.getTransfer(r);if(n===1009)return e.UNSIGNED_BYTE;if(n===1017)return e.UNSIGNED_SHORT_4_4_4_4;if(n===1018)return e.UNSIGNED_SHORT_5_5_5_1;if(n===35902)return e.UNSIGNED_INT_5_9_9_9_REV;if(n===35899)return e.UNSIGNED_INT_10F_11F_11F_REV;if(n===1010)return e.BYTE;if(n===1011)return e.SHORT;if(n===1012)return e.UNSIGNED_SHORT;if(n===1013)return e.INT;if(n===1014)return e.UNSIGNED_INT;if(n===1015)return e.FLOAT;if(n===1016)return e.HALF_FLOAT;if(n===1021)return e.ALPHA;if(n===1022)return e.RGB;if(n===1023)return e.RGBA;if(n===1026)return e.DEPTH_COMPONENT;if(n===1027)return e.DEPTH_STENCIL;if(n===1028)return e.RED;if(n===1029)return e.RED_INTEGER;if(n===1030)return e.RG;if(n===1031)return e.RG_INTEGER;if(n===1033)return e.RGBA_INTEGER;if(n===33776||n===33777||n===33778||n===33779){if(a===`srgb`){if(i=t.get(`WEBGL_compressed_texture_s3tc_srgb`),i!==null){if(n===33776)return i.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===33777)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===33778)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===33779)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null}else if(i=t.get(`WEBGL_compressed_texture_s3tc`),i!==null){if(n===33776)return i.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===33777)return i.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===33778)return i.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===33779)return i.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null}if(n===35840||n===35841||n===35842||n===35843){if(i=t.get(`WEBGL_compressed_texture_pvrtc`),i!==null){if(n===35840)return i.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===35841)return i.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===35842)return i.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===35843)return i.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null}if(n===36196||n===37492||n===37496||n===37488||n===37489||n===37490||n===37491){if(i=t.get(`WEBGL_compressed_texture_etc`),i!==null){if(n===36196||n===37492)return a===`srgb`?i.COMPRESSED_SRGB8_ETC2:i.COMPRESSED_RGB8_ETC2;if(n===37496)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:i.COMPRESSED_RGBA8_ETC2_EAC;if(n===37488)return i.COMPRESSED_R11_EAC;if(n===37489)return i.COMPRESSED_SIGNED_R11_EAC;if(n===37490)return i.COMPRESSED_RG11_EAC;if(n===37491)return i.COMPRESSED_SIGNED_RG11_EAC}else return null}if(n===37808||n===37809||n===37810||n===37811||n===37812||n===37813||n===37814||n===37815||n===37816||n===37817||n===37818||n===37819||n===37820||n===37821){if(i=t.get(`WEBGL_compressed_texture_astc`),i!==null){if(n===37808)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:i.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===37809)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:i.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===37810)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:i.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===37811)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:i.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===37812)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:i.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===37813)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:i.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===37814)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:i.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===37815)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:i.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===37816)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:i.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===37817)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:i.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===37818)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:i.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===37819)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:i.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===37820)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:i.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===37821)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:i.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null}if(n===36492||n===36494||n===36495){if(i=t.get(`EXT_texture_compression_bptc`),i!==null){if(n===36492)return a===`srgb`?i.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:i.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===36494)return i.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===36495)return i.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null}if(n===36283||n===36284||n===36285||n===36286){if(i=t.get(`EXT_texture_compression_rgtc`),i!==null){if(n===36283)return i.COMPRESSED_RED_RGTC1_EXT;if(n===36284)return i.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===36285)return i.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===36286)return i.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null}return n===1020?e.UNSIGNED_INT_24_8:e[n]===void 0?null:e[n]}return{convert:n}}var Xu=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Zu=`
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

}`,Qu=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new Va(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new Lo({vertexShader:Xu,fragmentShader:Zu,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new da(new Oo(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},$u=class extends un{constructor(e,t){super();let n=this,r=null,i=1,a=null,o=`local-floor`,s=1,c=null,l=null,u=null,d=null,f=null,p=null,m=typeof XRWebGLBinding<`u`,h=new Qu,g={},_=t.getContextAttributes(),v=null,y=null,b=[],x=[],S=new W,C=null,w=null,T=new xs;T.viewport=new nr;let E=new xs;E.viewport=new nr;let D=[T,E],O=new As,k=null,A=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(e){let t=b[e];return t===void 0&&(t=new Lr,b[e]=t),t.getTargetRaySpace()},this.getControllerGrip=function(e){let t=b[e];return t===void 0&&(t=new Lr,b[e]=t),t.getGripSpace()},this.getHand=function(e){let t=b[e];return t===void 0&&(t=new Lr,b[e]=t),t.getHandSpace()};function j(e){let t=x.indexOf(e.inputSource);if(t===-1)return;let n=b[t];n!==void 0&&(n.update(e.inputSource,e.frame,c||a),n.dispatchEvent({type:e.type,data:e.inputSource}))}function ee(){r.removeEventListener(`select`,j),r.removeEventListener(`selectstart`,j),r.removeEventListener(`selectend`,j),r.removeEventListener(`squeeze`,j),r.removeEventListener(`squeezestart`,j),r.removeEventListener(`squeezeend`,j),r.removeEventListener(`end`,ee),r.removeEventListener(`inputsourceschange`,M);for(let e=0;e<b.length;e++){let t=x[e];t!==null&&(x[e]=null,b[e].disconnect(t))}k=null,A=null,h.reset();for(let e in g)delete g[e];if(e.setRenderTarget(v),f=null,d=null,u=null,r=null,y=null,ie.stop(),n.isPresenting=!1,e.setPixelRatio(C),e.setSize(S.width,S.height,!1),w!==null){let e=w.camera;e.fov=w.fov,e.zoom=w.zoom,e.updateProjectionMatrix(),w=null}n.dispatchEvent({type:`sessionend`})}this.setFramebufferScaleFactor=function(e){i=e,n.isPresenting===!0&&V(`WebXRManager: Cannot change framebuffer scale while presenting.`)},this.setReferenceSpaceType=function(e){o=e,n.isPresenting===!0&&V(`WebXRManager: Cannot change reference space type while presenting.`)},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(e){c=e},this.getBaseLayer=function(){return d===null?f:d},this.getBinding=function(){return u===null&&m&&(u=new XRWebGLBinding(r,t)),u},this.getFrame=function(){return p},this.getSession=function(){return r},this.setSession=async function(l){if(r=l,r!==null){if(v=e.getRenderTarget(),r.addEventListener(`select`,j),r.addEventListener(`selectstart`,j),r.addEventListener(`selectend`,j),r.addEventListener(`squeeze`,j),r.addEventListener(`squeezestart`,j),r.addEventListener(`squeezeend`,j),r.addEventListener(`end`,ee),r.addEventListener(`inputsourceschange`,M),_.xrCompatible!==!0&&await t.makeXRCompatible(),C=e.getPixelRatio(),e.getSize(S),m&&`createProjectionLayer`in XRWebGLBinding.prototype){let n=null,a=null,o=null;_.depth&&(o=_.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,n=_.stencil?Xe:Ye,a=_.stencil?Ue:Re);let s={colorFormat:t.RGBA8,depthFormat:o,scaleFactor:i};u=this.getBinding(),d=u.createProjectionLayer(s),r.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),y=new ir(d.textureWidth,d.textureHeight,{format:Je,type:Ne,depthTexture:new za(d.textureWidth,d.textureHeight,a,void 0,void 0,void 0,void 0,void 0,void 0,n),stencilBuffer:_.stencil,colorSpace:e.outputColorSpace,samples:_.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}else{let n={antialias:_.antialias,alpha:!0,depth:_.depth,stencil:_.stencil,framebufferScaleFactor:i};f=new XRWebGLLayer(r,t,n),r.updateRenderState({baseLayer:f}),e.setPixelRatio(1),e.setSize(f.framebufferWidth,f.framebufferHeight,!1),y=new ir(f.framebufferWidth,f.framebufferHeight,{format:Je,type:Ne,colorSpace:e.outputColorSpace,stencilBuffer:_.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}y.isXRRenderTarget=!0,this.setFoveation(s),c=null,a=await r.requestReferenceSpace(o),ie.setContext(r),ie.start(),n.isPresenting=!0,n.dispatchEvent({type:`sessionstart`})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return h.getDepthTexture()};function M(e){for(let t=0;t<e.removed.length;t++){let n=e.removed[t],r=x.indexOf(n);r>=0&&(x[r]=null,b[r].disconnect(n))}for(let t=0;t<e.added.length;t++){let n=e.added[t],r=x.indexOf(n);if(r===-1){for(let e=0;e<b.length;e++)if(e>=x.length){x.push(n),r=e;break}else if(x[e]===null){x[e]=n,r=e;break}if(r===-1)break}let i=b[r];i&&i.connect(n)}}function te(e,t){t===null?e.matrixWorld.copy(e.matrix):e.matrixWorld.multiplyMatrices(t.matrixWorld,e.matrix),e.matrixWorldInverse.copy(e.matrixWorld).invert()}this.updateCamera=function(e){if(r===null)return;let t=e.near,n=e.far;h.texture!==null&&(h.depthNear>0&&(t=h.depthNear),h.depthFar>0&&(n=h.depthFar)),O.near=E.near=T.near=t,O.far=E.far=T.far=n,(k!==O.near||A!==O.far)&&(r.updateRenderState({depthNear:O.near,depthFar:O.far}),k=O.near,A=O.far),O.layers.mask=e.layers.mask|6,T.layers.mask=O.layers.mask&-5,E.layers.mask=O.layers.mask&-3;let i=e.parent,a=O.cameras;te(O,i);for(let e=0;e<a.length;e++)te(a[e],i);O.projectionMatrix.copy(T.projectionMatrix),O.projectionMatrixInverse.copy(T.projectionMatrixInverse),w===null&&e.isPerspectiveCamera&&(w={camera:e,fov:e.fov,zoom:e.zoom}),N(e,O,i)};function N(e,t,n){n===null?e.matrix.copy(t.matrixWorld):(e.matrix.copy(n.matrixWorld),e.matrix.invert(),e.matrix.multiply(t.matrixWorld)),e.matrix.decompose(e.position,e.quaternion,e.scale),e.updateMatrixWorld(!0),e.projectionMatrix.copy(t.projectionMatrix),e.projectionMatrixInverse.copy(t.projectionMatrixInverse),e.isPerspectiveCamera&&(e.fov=mn*2*Math.atan(1/e.projectionMatrix.elements[5]),e.zoom=1)}this.getCamera=function(){return O},this.getFoveation=function(){if(d!==null||f!==null)return s},this.setFoveation=function(e){s=e,d!==null&&(d.fixedFoveation=e),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=e)},this.hasDepthSensing=function(){return h.texture!==null},this.getDepthSensingMesh=function(){return h.getMesh(O)},this.getCameraTexture=function(e){return g[e]};let ne=null;function re(t,i){if(l=i.getViewerPose(c||a),p=i,l!==null){let t=l.views;f!==null&&(e.setRenderTargetFramebuffer(y,f.framebuffer),e.setRenderTarget(y));let i=!1;t.length!==O.cameras.length&&(O.cameras.length=0,i=!0);for(let n=0;n<t.length;n++){let r=t[n],a=null;if(f!==null)a=f.getViewport(r);else{let t=u.getViewSubImage(d,r);a=t.viewport,n===0&&(e.setRenderTargetTextures(y,t.colorTexture,t.depthStencilTexture),e.setRenderTarget(y))}let o=D[n];o===void 0&&(o=new xs,o.layers.enable(n),o.viewport=new nr,D[n]=o),o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.projectionMatrix.fromArray(r.projectionMatrix),o.projectionMatrixInverse.copy(o.projectionMatrix).invert(),o.viewport.set(a.x,a.y,a.width,a.height),n===0&&(O.matrix.copy(o.matrix),O.matrix.decompose(O.position,O.quaternion,O.scale)),i===!0&&O.cameras.push(o)}let a=r.enabledFeatures;if(a&&a.includes(`depth-sensing`)&&r.depthUsage==`gpu-optimized`&&m){u=n.getBinding();let e=u.getDepthInformation(t[0]);e&&e.isValid&&e.texture&&h.init(e,r.renderState)}if(a&&a.includes(`camera-access`)&&m){e.state.unbindTexture(),u=n.getBinding();for(let e=0;e<t.length;e++){let n=t[e].camera;if(n){let e=g[n];e||(e=new Va,g[n]=e);let t=u.getCameraImage(n);e.sourceTexture=t}}}}for(let e=0;e<b.length;e++){let t=x[e],n=b[e];t!==null&&n!==void 0&&n.update(t,i,c||a)}ne&&ne(t,i),i.detectedPlanes&&n.dispatchEvent({type:`planesdetected`,data:i}),p=null}let ie=new Zs;ie.setAnimationLoop(re),this.setAnimationLoop=function(e){ne=e},this.dispose=function(){}}},ed=new sr,td=new K;td.set(-1,0,0,0,1,0,0,0,1);function nd(e,t){function n(e,t){e.matrixAutoUpdate===!0&&e.updateMatrix(),t.value.copy(e.matrix)}function r(t,n){n.color.getRGB(t.fogColor.value,No(e)),n.isFog?(t.fogNear.value=n.near,t.fogFar.value=n.far):n.isFogExp2&&(t.fogDensity.value=n.density)}function i(e,t,n,r,i){t.isNodeMaterial?t.uniformsNeedUpdate=!1:t.isMeshBasicMaterial?a(e,t):t.isMeshLambertMaterial?(a(e,t),t.envMap&&(e.envMapIntensity.value=t.envMapIntensity)):t.isMeshToonMaterial?(a(e,t),d(e,t)):t.isMeshPhongMaterial?(a(e,t),u(e,t),t.envMap&&(e.envMapIntensity.value=t.envMapIntensity)):t.isMeshStandardMaterial?(a(e,t),f(e,t),t.isMeshPhysicalMaterial&&p(e,t,i)):t.isMeshMatcapMaterial?(a(e,t),m(e,t)):t.isMeshDepthMaterial?a(e,t):t.isMeshDistanceMaterial?(a(e,t),h(e,t)):t.isMeshNormalMaterial?a(e,t):t.isLineBasicMaterial?(o(e,t),t.isLineDashedMaterial&&s(e,t)):t.isPointsMaterial?c(e,t,n,r):t.isSpriteMaterial?l(e,t):t.isShadowMaterial?(e.color.value.copy(t.color),e.opacity.value=t.opacity):t.isShaderMaterial&&(t.uniformsNeedUpdate=!1)}function a(e,r){e.opacity.value=r.opacity,r.color&&e.diffuse.value.copy(r.color),r.emissive&&e.emissive.value.copy(r.emissive).multiplyScalar(r.emissiveIntensity),r.map&&(e.map.value=r.map,n(r.map,e.mapTransform)),r.alphaMap&&(e.alphaMap.value=r.alphaMap,n(r.alphaMap,e.alphaMapTransform)),r.bumpMap&&(e.bumpMap.value=r.bumpMap,n(r.bumpMap,e.bumpMapTransform),e.bumpScale.value=r.bumpScale,r.side===1&&(e.bumpScale.value*=-1)),r.normalMap&&(e.normalMap.value=r.normalMap,n(r.normalMap,e.normalMapTransform),e.normalScale.value.copy(r.normalScale),r.side===1&&e.normalScale.value.negate()),r.displacementMap&&(e.displacementMap.value=r.displacementMap,n(r.displacementMap,e.displacementMapTransform),e.displacementScale.value=r.displacementScale,e.displacementBias.value=r.displacementBias),r.emissiveMap&&(e.emissiveMap.value=r.emissiveMap,n(r.emissiveMap,e.emissiveMapTransform)),r.specularMap&&(e.specularMap.value=r.specularMap,n(r.specularMap,e.specularMapTransform)),r.alphaTest>0&&(e.alphaTest.value=r.alphaTest);let i=t.get(r),a=i.envMap,o=i.envMapRotation;a&&(e.envMap.value=a,e.envMapRotation.value.setFromMatrix4(ed.makeRotationFromEuler(o)).transpose(),a.isCubeTexture&&a.isRenderTargetTexture===!1&&e.envMapRotation.value.premultiply(td),e.reflectivity.value=r.reflectivity,e.ior.value=r.ior,e.refractionRatio.value=r.refractionRatio),r.lightMap&&(e.lightMap.value=r.lightMap,e.lightMapIntensity.value=r.lightMapIntensity,n(r.lightMap,e.lightMapTransform)),r.aoMap&&(e.aoMap.value=r.aoMap,e.aoMapIntensity.value=r.aoMapIntensity,n(r.aoMap,e.aoMapTransform))}function o(e,t){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,t.map&&(e.map.value=t.map,n(t.map,e.mapTransform))}function s(e,t){e.dashSize.value=t.dashSize,e.totalSize.value=t.dashSize+t.gapSize,e.scale.value=t.scale}function c(e,t,r,i){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,e.size.value=t.size*r,e.scale.value=i*.5,t.map&&(e.map.value=t.map,n(t.map,e.uvTransform)),t.alphaMap&&(e.alphaMap.value=t.alphaMap,n(t.alphaMap,e.alphaMapTransform)),t.alphaTest>0&&(e.alphaTest.value=t.alphaTest)}function l(e,t){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,e.rotation.value=t.rotation,t.map&&(e.map.value=t.map,n(t.map,e.mapTransform)),t.alphaMap&&(e.alphaMap.value=t.alphaMap,n(t.alphaMap,e.alphaMapTransform)),t.alphaTest>0&&(e.alphaTest.value=t.alphaTest)}function u(e,t){e.specular.value.copy(t.specular),e.shininess.value=Math.max(t.shininess,1e-4)}function d(e,t){t.gradientMap&&(e.gradientMap.value=t.gradientMap)}function f(e,t){e.metalness.value=t.metalness,t.metalnessMap&&(e.metalnessMap.value=t.metalnessMap,n(t.metalnessMap,e.metalnessMapTransform)),e.roughness.value=t.roughness,t.roughnessMap&&(e.roughnessMap.value=t.roughnessMap,n(t.roughnessMap,e.roughnessMapTransform)),t.envMap&&(e.envMapIntensity.value=t.envMapIntensity)}function p(e,t,r){e.ior.value=t.ior,t.diffuseRoughness>0&&(e.diffuseRoughness.value=t.diffuseRoughness,t.diffuseRoughnessMap&&(e.diffuseRoughnessMap.value=t.diffuseRoughnessMap,n(t.diffuseRoughnessMap,e.diffuseRoughnessMapTransform))),t.sheen>0&&(e.sheenColor.value.copy(t.sheenColor).multiplyScalar(t.sheen),e.sheenRoughness.value=t.sheenRoughness,t.sheenColorMap&&(e.sheenColorMap.value=t.sheenColorMap,n(t.sheenColorMap,e.sheenColorMapTransform)),t.sheenRoughnessMap&&(e.sheenRoughnessMap.value=t.sheenRoughnessMap,n(t.sheenRoughnessMap,e.sheenRoughnessMapTransform))),t.clearcoat>0&&(e.clearcoat.value=t.clearcoat,e.clearcoatRoughness.value=t.clearcoatRoughness,t.clearcoatMap&&(e.clearcoatMap.value=t.clearcoatMap,n(t.clearcoatMap,e.clearcoatMapTransform)),t.clearcoatRoughnessMap&&(e.clearcoatRoughnessMap.value=t.clearcoatRoughnessMap,n(t.clearcoatRoughnessMap,e.clearcoatRoughnessMapTransform)),t.clearcoatNormalMap&&(e.clearcoatNormalMap.value=t.clearcoatNormalMap,n(t.clearcoatNormalMap,e.clearcoatNormalMapTransform),e.clearcoatNormalScale.value.copy(t.clearcoatNormalScale),t.side===1&&e.clearcoatNormalScale.value.negate())),t.dispersion>0&&(e.dispersion.value=t.dispersion),t.retroreflectivity>0&&(e.retroreflectivity.value=t.retroreflectivity),t.iridescence>0&&(e.iridescence.value=t.iridescence,e.iridescenceIOR.value=t.iridescenceIOR,e.iridescenceThicknessMinimum.value=t.iridescenceThicknessMinimum,e.iridescenceThicknessMaximum.value=t.iridescenceThicknessMaximum,t.iridescenceMap&&(e.iridescenceMap.value=t.iridescenceMap,n(t.iridescenceMap,e.iridescenceMapTransform)),t.iridescenceThicknessMap&&(e.iridescenceThicknessMap.value=t.iridescenceThicknessMap,n(t.iridescenceThicknessMap,e.iridescenceThicknessMapTransform))),t.transmission>0&&(e.transmission.value=t.transmission,e.transmissionSamplerMap.value=r.texture,e.transmissionSamplerSize.value.set(r.width,r.height),t.transmissionMap&&(e.transmissionMap.value=t.transmissionMap,n(t.transmissionMap,e.transmissionMapTransform)),e.thickness.value=t.thickness,t.thicknessMap&&(e.thicknessMap.value=t.thicknessMap,n(t.thicknessMap,e.thicknessMapTransform)),e.attenuationDistance.value=t.attenuationDistance,e.attenuationColor.value.copy(t.attenuationColor)),t.anisotropy>0&&(e.anisotropyVector.value.set(t.anisotropy*Math.cos(t.anisotropyRotation),t.anisotropy*Math.sin(t.anisotropyRotation)),t.anisotropyMap&&(e.anisotropyMap.value=t.anisotropyMap,n(t.anisotropyMap,e.anisotropyMapTransform))),e.specularIntensity.value=t.specularIntensity,e.specularColor.value.copy(t.specularColor),t.specularColorMap&&(e.specularColorMap.value=t.specularColorMap,n(t.specularColorMap,e.specularColorMapTransform)),t.specularIntensityMap&&(e.specularIntensityMap.value=t.specularIntensityMap,n(t.specularIntensityMap,e.specularIntensityMapTransform))}function m(e,t){t.matcap&&(e.matcap.value=t.matcap)}function h(e,n){let r=t.get(n).light;e.referencePosition.value.setFromMatrixPosition(r.matrixWorld),e.nearDistance.value=r.shadow.camera.near,e.farDistance.value=r.shadow.camera.far}return{refreshFogUniforms:r,refreshMaterialUniforms:i}}function rd(e,t,n,r){let i={},a={};function o(e,t){let n=t.program;r.uniformBlockBinding(e,n,i[e.id])}function s(e,n){let o=i[e.id];o===void 0&&(m(e),o=c(e),i[e.id]=o,e.addEventListener(`dispose`,g));let s=n.program;r.updateUBOMapping(e,s);let u=t.render.frame;a[e.id]!==u&&(l(e),a[e.id]=u)}function c(t){let n=e.createBuffer(),r=t.__size,i=t.usage;return e.bindBuffer(e.UNIFORM_BUFFER,n),e.bufferData(e.UNIFORM_BUFFER,r,i),e.bindBuffer(e.UNIFORM_BUFFER,null),n}function l(t){let n=i[t.id],r=t.uniforms,a=t.__cache;e.bindBuffer(e.UNIFORM_BUFFER,n);for(let e=0,t=r.length;e<t;e++){let t=r[e];if(Array.isArray(t))for(let n=0,r=t.length;n<r;n++)u(t[n],e,n,a);else u(t,e,0,a)}e.bindBuffer(e.UNIFORM_BUFFER,null)}function u(t,n,r,i){if(f(t,n,r,i)===!0){let n=t.__offset,r=t.value;if(Array.isArray(r)){let e=0;for(let n=0;n<r.length;n++){let i=r[n],a=h(i,!0);d(i,t.__data,e),e+=a.storage/Float32Array.BYTES_PER_ELEMENT}}else d(r,t.__data,0);e.bufferSubData(e.UNIFORM_BUFFER,n,t.__data)}}function d(e,t,n){typeof e==`number`||typeof e==`boolean`?t[n]=e:e.isMatrix3?(t[n]=e.elements[0],t[n+1]=e.elements[1],t[n+2]=e.elements[2],t[n+3]=0,t[n+4]=e.elements[3],t[n+5]=e.elements[4],t[n+6]=e.elements[5],t[n+7]=0,t[n+8]=e.elements[6],t[n+9]=e.elements[7],t[n+10]=e.elements[8],t[n+11]=0):ArrayBuffer.isView(e)?t.set(e.subarray(0,t.length-n),n):e.toArray(t,n)}function f(e,t,n,r){let i=e.value,a=t+`_`+n;if(Array.isArray(i)){r[a]===void 0&&(r[a]=[]);let e=r[a],t=!1;for(let n=0;n<i.length;n++)p(i[n],e,n)===!0&&(t=!0);return t}return p(i,r,a)}function p(e,t,n){if(t[n]===void 0)return t[n]=typeof e==`number`||typeof e==`boolean`?e:ArrayBuffer.isView(e)?e.slice():e.clone(),!0;{let r=t[n];if(typeof e==`number`||typeof e==`boolean`){if(r!==e)return t[n]=e,!0}else if(ArrayBuffer.isView(e))return!0;else if(r.equals(e)===!1)return r.copy(e),!0}return!1}function m(e){let t=e.uniforms,n=0;for(let e=0,r=t.length;e<r;e++){let r=Array.isArray(t[e])?t[e]:[t[e]];for(let i=0,a=r.length;i<a;i++){let a=r[i],o=Array.isArray(a.value)?a.value:[a.value],s=Array.isArray(t[e])||Array.isArray(a.value),c=n;for(let e=0,t=o.length;e<t;e++){let t=h(o[e],s),r=n%16,i=r%t.boundary,a=r+i;n+=i,a!==0&&16-a<t.storage&&(n+=16-a),e===0&&(c=n),n+=t.storage}a.__data=new(a.type===`int`?Int32Array:a.type===`uint`?Uint32Array:Float32Array)((n-c)/Float32Array.BYTES_PER_ELEMENT),a.__offset=c}}let r=n%16;return r>0&&(n+=16-r),e.__size=n,e.__cache={},this}function h(e,t){let n={boundary:0,storage:0};return typeof e==`number`||typeof e==`boolean`?(n.boundary=4,n.storage=4):e.isVector2?(n.boundary=8,n.storage=8):e.isVector3||e.isColor?(n.boundary=16,n.storage=12):e.isVector4?(n.boundary=16,n.storage=16):e.isMatrix3?(n.boundary=16,n.storage=48):e.isMatrix4?(n.boundary=16,n.storage=64):e.isTexture?V(`WebGLRenderer: Texture samplers can not be part of an uniforms group.`):ArrayBuffer.isView(e)?(n.boundary=16,n.storage=e.byteLength):V(`WebGLRenderer: Unsupported uniform value type.`,e),t===!0&&(n.boundary=16,n.storage=Math.ceil(n.storage/16)*16),n}function g(t){let n=t.target;n.removeEventListener(`dispose`,g),e.deleteBuffer(i[n.id]),delete i[n.id],delete a[n.id]}function _(){for(let t in i)e.deleteBuffer(i[t]);i={},a={}}return{bind:o,update:s,dispose:_}}var id=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),ad=null;function od(){return ad===null&&(ad=new ma(id,16,16,$e,Be),ad.name=`DFG_LUT`,ad.minFilter=z,ad.magFilter=z,ad.wrapS=I,ad.wrapT=I,ad.generateMipmaps=!1,ad.needsUpdate=!0),ad}var sd=class{constructor(e={}){let{canvas:t=nn(),context:n=null,depth:r=!0,stencil:i=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:s=!0,preserveDrawingBuffer:c=!1,powerPreference:l=`default`,failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:d=!1,outputBufferType:f=Ne}=e;this.isWebGLRenderer=!0;let p;if(n!==null){if(typeof WebGLRenderingContext<`u`&&n instanceof WebGLRenderingContext)throw Error(`THREE.WebGLRenderer: WebGL 1 is not supported since r163.`);p=n.getContextAttributes().alpha}else p=a;let m=f,h=new Set([tt,et,Qe]),g=new Set([Ne,Re,Ie,Ue,Ve,He]),_=new Uint32Array(4),v=new Int32Array(4),y={textures:[],min:[],max:[],resolution:[]},b=null,x=null,S=[],C=[],w=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=0,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let T=this,E=!1,D=null,O=null,k=null,A=null;this._outputColorSpace=Gt;let j=0,ee=0,M=null,te=-1,N=null,ne=new nr,re=new nr,ie=null,ae=new q(0),oe=0,se=t.width,ce=t.height,le=1,ue=null,de=null,fe=new nr(0,0,se,ce),pe=new nr(0,0,se,ce),me=!1,he=new Da,ge=new ka,_e=!1,ve=!1,ye=new sr,be=new G,xe=new nr,Se={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Ce=!1;function we(){return M===null?le:1}let P=n;function Te(e,n){return t.getContext(e,n)}let Ee,De,F,Oe,I,L,ke,Ae,R,z,je,Pe,Fe,Le,ze,We,Ge,Ke,qe,Je,Ye,Xe,Ze;try{let e={alpha:!0,depth:r,stencil:i,antialias:o,premultipliedAlpha:s,preserveDrawingBuffer:c,powerPreference:l,failIfMajorPerformanceCaveat:u};if(`setAttribute`in t&&t.setAttribute(`data-engine`,`three.js r187`),t.addEventListener(`webglcontextlost`,rt,!1),t.addEventListener(`webglcontextrestored`,it,!1),t.addEventListener(`webglcontextcreationerror`,at,!1),P===null){let t=`webgl2`;if(P=Te(t,e),P===null)throw Te(t)?Error(`THREE.WebGLRenderer: Error creating WebGL context with your selected attributes.`):Error(`THREE.WebGLRenderer: Error creating WebGL context.`)}$e()}catch(e){throw t.removeEventListener(`webglcontextlost`,rt,!1),t.removeEventListener(`webglcontextrestored`,it,!1),t.removeEventListener(`webglcontextcreationerror`,at,!1),H(`WebGLRenderer: `+e.message),e}function $e(){Ee=new Dc(P),Ee.init(),Ye=new Yu(P,Ee),De=new sc(P,Ee,e,Ye),F=new qu(P,Ee),De.reversedDepthBuffer&&d&&F.buffers.depth.setReversed(!0),O=P.createFramebuffer(),k=P.createFramebuffer(),A=P.createFramebuffer(),Oe=new Ac(P),I=new Du,L=new Ju(P,Ee,F,I,De,Ye,Oe),ke=new Ec(T),Ae=new Qs(P),Xe=new ac(P,Ae),R=new Oc(P,Ae,Oe,Xe),z=new Mc(P,R,Ae,Xe,Oe),Ke=new jc(P,De,L),ze=new cc(I),je=new Eu(T,ke,Ee,De,Xe,ze),Pe=new nd(T,I),Fe=new ju,Le=new Ru(Ee),Ge=new ic(T,ke,F,z,p,s),We=new Ku(T,z,De),Ze=new rd(P,Oe,De,F),qe=new oc(P,Ee,Oe),Je=new kc(P,Ee,Oe),Oe.programs=je.programs,T.capabilities=De,T.extensions=Ee,T.properties=I,T.renderLists=Fe,T.shadowMap=We,T.state=F,T.info=Oe}m!==1009&&(w=new Pc(m,t.width,t.height,o,r,i));let nt=new $u(T,P);this.xr=nt,this.getContext=function(){return P},this.getContextAttributes=function(){return P.getContextAttributes()},this.forceContextLoss=function(){let e=Ee.get(`WEBGL_lose_context`);e&&e.loseContext()},this.forceContextRestore=function(){let e=Ee.get(`WEBGL_lose_context`);e&&e.restoreContext()},this.getPixelRatio=function(){return le},this.setPixelRatio=function(e){e!==void 0&&(le=e,this.setSize(se,ce,!1))},this.getSize=function(e){return e.set(se,ce)},this.setSize=function(e,n,r=!0){nt.isPresenting?V(`WebGLRenderer: Can't change size while VR device is presenting.`):(se=e,ce=n,t.width=Math.floor(e*le),t.height=Math.floor(n*le),r===!0&&(t.style.width=e+`px`,t.style.height=n+`px`),w!==null&&w.setSize(t.width,t.height),this.setViewport(0,0,e,n))},this.getDrawingBufferSize=function(e){return e.set(se*le,ce*le).floor()},this.setDrawingBufferSize=function(e,n,r){se=e,ce=n,le=r,t.width=Math.floor(e*r),t.height=Math.floor(n*r),this.setViewport(0,0,e,n)},this.setEffects=function(e){if(m===1009)H(`WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.`);else{if(e){for(let t=0;t<e.length;t++)if(e[t].isOutputPass===!0){V(`WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.`);break}}w.setEffects(e||[])}},this.getCurrentViewport=function(e){return e.copy(ne)},this.getViewport=function(e){return e.copy(fe)},this.setViewport=function(e,t,n,r){e.isVector4?fe.set(e.x,e.y,e.z,e.w):fe.set(e,t,n,r),F.viewport(ne.copy(fe).multiplyScalar(we()).round())},this.getScissor=function(e){return e.copy(pe)},this.setScissor=function(e,t,n,r){e.isVector4?pe.set(e.x,e.y,e.z,e.w):pe.set(e,t,n,r),F.scissor(re.copy(pe).multiplyScalar(we()).round())},this.getScissorTest=function(){return me},this.setScissorTest=function(e){F.setScissorTest(me=e)},this.setOpaqueSort=function(e){ue=e},this.setTransparentSort=function(e){de=e},this.getClearColor=function(e){return e.copy(Ge.getClearColor())},this.setClearColor=function(){Ge.setClearColor(...arguments)},this.getClearAlpha=function(){return Ge.getClearAlpha()},this.setClearAlpha=function(){Ge.setClearAlpha(...arguments)},this.clear=function(e=!0,t=!0,n=!0){let r=0;if(e){let e=!1;if(M!==null){let t=M.texture.format;e=h.has(t)}if(e){let e=M.texture.type,t=g.has(e),n=Ge.getClearColor(),r=Ge.getClearAlpha(),i=n.r,a=n.g,o=n.b;t?(_[0]=i,_[1]=a,_[2]=o,_[3]=r,P.clearBufferuiv(P.COLOR,0,_)):(v[0]=i,v[1]=a,v[2]=o,v[3]=r,P.clearBufferiv(P.COLOR,0,v))}else r|=P.COLOR_BUFFER_BIT}t&&(r|=P.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),n&&(r|=P.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(0xffffffff)),r!==0&&P.clear(r)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(e){e.setRenderer(this),D=e},this.dispose=function(){t.removeEventListener(`webglcontextlost`,rt,!1),t.removeEventListener(`webglcontextrestored`,it,!1),t.removeEventListener(`webglcontextcreationerror`,at,!1),Ge.dispose(),Fe.dispose(),Le.dispose(),L.dispose(),I.dispose(),ke.dispose(),z.dispose(),R.dispose(),Xe.dispose(),Ze.dispose(),je.dispose(),nt.dispose(),nt.removeEventListener(`sessionstart`,ft),nt.removeEventListener(`sessionend`,pt),mt.stop()};function rt(e){e.preventDefault(),an(`WebGLRenderer: Context Lost.`),E=!0}function it(){an(`WebGLRenderer: Context Restored.`),E=!1;let e=Oe.autoReset,t=We.enabled,n=We.autoUpdate,r=We.needsUpdate,i=We.type;$e(),Oe.autoReset=e,We.enabled=t,We.autoUpdate=n,We.needsUpdate=r,We.type=i}function at(e){H(`WebGLRenderer: A WebGL context could not be created. Reason: `,e.statusMessage)}function ot(e){let t=e.target;t.removeEventListener(`dispose`,ot),st(t)}function st(e){ct(e),I.remove(e)}function ct(e){let t=I.get(e).programs;t!==void 0&&(t.forEach(function(e){je.releaseProgram(e)}),e.isShaderMaterial&&je.releaseShaderCache(e))}this.renderBufferDirect=function(e,t,n,r,i,a){t===null&&(t=Se);let o=i.isMesh&&i.matrixWorld.determinantAffine()<0,s=Tt(e,t,n,r,i);F.setMaterial(r,o);let c=n.index,l=1;if(r.wireframe===!0){if(c=R.getWireframeAttribute(n),c===void 0)return;l=2}let u=n.drawRange,d=n.attributes.position,f=u.start*l,p=(u.start+u.count)*l;a!==null&&(f=Math.max(f,a.start*l),p=Math.min(p,(a.start+a.count)*l)),c===null?d!=null&&(f=Math.max(f,0),p=Math.min(p,d.count)):(f=Math.max(f,0),p=Math.min(p,c.count));let m=p-f;if(m<0||m===1/0)return;Xe.setup(i,r,s,n,c);let h,g=qe;if(c!==null&&(h=Ae.get(c),g=Je,g.setIndex(h)),i.isMesh)r.wireframe===!0?(F.setLineWidth(r.wireframeLinewidth*we()),g.setMode(P.LINES)):g.setMode(P.TRIANGLES);else if(i.isLine){let e=r.linewidth;e===void 0&&(e=1),F.setLineWidth(e*we()),i.isLineSegments?g.setMode(P.LINES):i.isLineLoop?g.setMode(P.LINE_LOOP):g.setMode(P.LINE_STRIP)}else i.isPoints?g.setMode(P.POINTS):i.isSprite&&g.setMode(P.TRIANGLES);if(i.isBatchedMesh){if(Ee.get(`WEBGL_multi_draw`))g.renderMultiDraw(i._multiDrawStarts,i._multiDrawCounts,i._multiDrawCount);else{let e=i._multiDrawStarts,t=i._multiDrawCounts,n=i._multiDrawCount,a=c?Ae.get(c).bytesPerElement:1,o=I.get(r).currentProgram.getUniforms();for(let r=0;r<n;r++)o.setValue(P,`_gl_DrawID`,r),g.render(e[r]/a,t[r])}}else if(i.isInstancedMesh)g.renderInstances(f,m,i.count);else if(n.isInstancedBufferGeometry){let e=n._maxInstanceCount===void 0?1/0:n._maxInstanceCount,t=Math.min(n.instanceCount,e);g.renderInstances(f,m,t)}else g.render(f,m)};function lt(e,t,n,r){D!==null&&e.isNodeMaterial&&D.setObject(r,e),_e===!0&&ze.setState(e,n,!1),e.transparent===!0&&e.side===2&&e.forceSinglePass===!1?(e.side=1,e.needsUpdate=!0,xt(e,t,r),e.side=0,e.needsUpdate=!0,xt(e,t,r),e.side=2):xt(e,t,r)}this.compile=function(e,t,n=null){n===null&&(n=e),D!==null&&D.renderStart(e,t,n),x=Le.get(n),x.init(t),C.push(x),n.traverseVisible(function(e){e.isLight&&e.layers.test(t.layers)&&(x.pushLight(e),e.castShadow&&x.pushShadow(e))}),e!==n&&e.traverseVisible(function(e){e.isLight&&e.layers.test(t.layers)&&(x.pushLight(e),e.castShadow&&x.pushShadow(e))}),x.setupLights(),D!==null&&D.updateLights(x.state.lightsArray),ve=this.localClippingEnabled,_e=ze.init(this.clippingPlanes,ve),_e===!0&&ze.setGlobalState(this.clippingPlanes,t),D!==null&&We.render(x.state.shadowsArray,n,t);let r=new Set;return e.traverse(function(e){if(!(e.isMesh||e.isPoints||e.isLine||e.isSprite))return;let i=e.material;if(i){if(Array.isArray(i))for(let a=0;a<i.length;a++){let o=i[a];lt(o,n,t,e),r.add(o)}else lt(i,n,t,e),r.add(i)}}),x=C.pop(),D!==null&&D.renderEnd(),r},this.compileAsync=function(e,t,n=null){let r=this.compile(e,t,n);return new Promise(t=>{function n(){r.forEach(function(e){let t=I.get(e).currentProgram;(t===void 0||t.isReady())&&r.delete(e)}),r.size===0?t(e):setTimeout(n,10)}Ee.get(`KHR_parallel_shader_compile`)===null?setTimeout(n,10):n()})};let ut=null;function dt(e){ut&&ut(e)}function ft(){mt.stop()}function pt(){mt.start()}let mt=new Zs;mt.setAnimationLoop(dt),typeof self<`u`&&mt.setContext(self),this.setAnimationLoop=function(e){ut=e,nt.setAnimationLoop(e),e===null?mt.stop():mt.start()},nt.addEventListener(`sessionstart`,ft),nt.addEventListener(`sessionend`,pt),this.render=function(e,t){if(t!==void 0&&t.isCamera!==!0){H(`WebGLRenderer.render: camera is not an instance of THREE.Camera.`);return}if(E===!0)return;D!==null&&D.renderStart(e,t);let n=nt.enabled===!0&&nt.isPresenting===!0,r=w!==null&&(M===null||n)&&w.begin(T,M);if(e.matrixWorldAutoUpdate===!0&&e.updateMatrixWorld(),t.parent===null&&t.matrixWorldAutoUpdate===!0&&t.updateMatrixWorld(),nt.enabled===!0&&nt.isPresenting===!0&&(w===null||w.isCompositing()===!1)&&(nt.cameraAutoUpdate===!0&&nt.updateCamera(t),t=nt.getCamera()),e.isScene===!0&&e.onBeforeRender(T,e,t,M),x=Le.get(e,C.length),x.init(t),x.state.textureUnits=L.getTextureUnits(),C.push(x),ye.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),t.isArrayCamera?ge.setFromArrayCamera(t):he.setFromProjectionMatrix(ye,Qt,t.reversedDepth),ve=this.localClippingEnabled,_e=ze.init(this.clippingPlanes,ve),b=Fe.get(e,S.length),b.init(),S.push(b),this.info.render.frame++,nt.enabled===!0&&nt.isPresenting===!0){let e=T.xr.getDepthSensingMesh();e!==null&&ht(e,t,-1/0,T.sortObjects)}ht(e,t,0,T.sortObjects),b.finish(),D!==null&&D.updateLights(x.state.lightsArray),T.sortObjects===!0&&b.sort(ue,de),Ce=nt.enabled===!1||nt.isPresenting===!1||nt.hasDepthSensing()===!1,Ce&&Ge.addToRenderList(b,e),this.info.autoReset===!0&&this.info.reset(),_e===!0&&ze.beginShadows();let i=x.state.shadowsArray;if(We.render(i,e,t),_e===!0&&ze.endShadows(),(r&&w.hasRenderPass())===!1){let n=b.opaque,r=b.transmissive;if(x.setupLights(),t.isArrayCamera){let i=t.cameras;if(r.length>0)for(let t=0,a=i.length;t<a;t++)_t(n,r,e,i[t]);Ce&&Ge.render(e);for(let t=0,n=i.length;t<n;t++){let n=i[t];gt(b,e,n,n.viewport)}}else r.length>0&&_t(n,r,e,t),Ce&&Ge.render(e),gt(b,e,t)}M!==null&&ee===0&&(L.updateMultisampleRenderTarget(M),L.updateRenderTargetMipmap(M)),r&&w.end(T),e.isScene===!0&&e.onAfterRender(T,e,t),Xe.resetDefaultState(),te=-1,N=null,C.pop(),C.length>0?(x=C[C.length-1],L.setTextureUnits(x.state.textureUnits),_e===!0&&ze.setGlobalState(T.clippingPlanes,x.state.camera)):x=null,S.pop(),b=S.length>0?S[S.length-1]:null,D!==null&&D.renderEnd()};function ht(e,t,n,r){if(e.visible===!1)return;if(e.layers.test(t.layers)){if(e.isGroup)n=e.renderOrder;else if(e.isLOD)e.autoUpdate===!0&&e.update(t);else if(e.isLight)x.pushLight(e),e.castShadow&&x.pushShadow(e);else if(e.isSprite){let i=t.isArrayCamera?ge:he;if(!e.frustumCulled||e.intersectsFrustum(i)){r&&xe.setFromMatrixPosition(e.matrixWorld).applyMatrix4(ye);let i=z.update(e),a=e.material;a.visible&&b.push(e,i,a,n,xe.z,null,t)}}else if(e.isMesh||e.isLine||e.isPoints){let i=t.isArrayCamera?ge:he;if(!e.frustumCulled||e.intersectsFrustum(i)){let i=z.update(e),a=e.material;if(r&&(e.boundingSphere===void 0?(i.boundingSphere===null&&i.computeBoundingSphere(),xe.copy(i.boundingSphere.center)):(e.boundingSphere===null&&e.computeBoundingSphere(),xe.copy(e.boundingSphere.center)),xe.applyMatrix4(e.matrixWorld).applyMatrix4(ye)),Array.isArray(a)){let r=i.groups;for(let o=0,s=r.length;o<s;o++){let s=r[o],c=a[s.materialIndex];c&&c.visible&&b.push(e,i,c,n,xe.z,s,t)}}else a.visible&&b.push(e,i,a,n,xe.z,null,t)}}}let i=e.children;for(let e=0,a=i.length;e<a;e++)ht(i[e],t,n,r)}function gt(e,t,n,r){let{opaque:i,transmissive:a,transparent:o}=e;x.setupLightsView(n),_e===!0&&ze.setGlobalState(T.clippingPlanes,n),r&&F.viewport(ne.copy(r)),i.length>0&&vt(i,t,n),a.length>0&&vt(a,t,n),o.length>0&&vt(o,t,n),F.buffers.depth.setTest(!0),F.buffers.depth.setMask(!0),F.buffers.color.setMask(!0),F.setPolygonOffset(!1)}function _t(e,t,n,r){if((n.isScene===!0?n.overrideMaterial:null)!==null)return;if(x.state.transmissionRenderTarget[r.id]===void 0){let e=Ee.has(`EXT_color_buffer_half_float`)||Ee.has(`EXT_color_buffer_float`);x.state.transmissionRenderTarget[r.id]=new ir(1,1,{generateMipmaps:!0,type:e?Be:Ne,minFilter:Me,samples:Math.max(4,De.samples),stencilBuffer:i,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:Gn.workingColorSpace})}let a=x.state.transmissionRenderTarget[r.id],o=r.viewport||ne;a.setSize(o.z*T.transmissionResolutionScale,o.w*T.transmissionResolutionScale);let s=T.getRenderTarget(),c=T.getActiveCubeFace(),l=T.getActiveMipmapLevel();T.setRenderTarget(a),T.getClearColor(ae),oe=T.getClearAlpha(),oe<1&&T.setClearColor(0xffffff,.5),T.clear(),Ce&&Ge.render(n);let u=T.toneMapping;T.toneMapping=0;let d=r.viewport;if(r.viewport!==void 0&&(r.viewport=void 0),x.setupLightsView(r),_e===!0&&ze.setGlobalState(T.clippingPlanes,r),vt(e,n,r),L.updateMultisampleRenderTarget(a),L.updateRenderTargetMipmap(a),Ee.has(`WEBGL_multisampled_render_to_texture`)===!1){let e=!1;for(let i=0,a=t.length;i<a;i++){let{object:a,geometry:o,material:s,group:c}=t[i];if(s.side===2&&a.layers.test(r.layers)){let t=s.side;s.side=1,s.needsUpdate=!0,yt(a,n,r,o,s,c),s.side=t,s.needsUpdate=!0,e=!0}}e===!0&&(L.updateMultisampleRenderTarget(a),L.updateRenderTargetMipmap(a))}T.setRenderTarget(s,c,l),T.setClearColor(ae,oe),d!==void 0&&(r.viewport=d),T.toneMapping=u}function vt(e,t,n){let r=t.isScene===!0?t.overrideMaterial:null;for(let i=0,a=e.length;i<a;i++){let a=e[i],{object:o,geometry:s,group:c}=a,l=a.material;l.allowOverride===!0&&r!==null&&(l=r),o.layers.test(n.layers)&&yt(o,t,n,s,l,c)}}function yt(e,t,n,r,i,a){D!==null&&i.isNodeMaterial&&D.setObject(e,i),e.onBeforeRender(T,t,n,r,i,a),e.modelViewMatrix.multiplyMatrices(n.matrixWorldInverse,e.matrixWorld),e.normalMatrix.getNormalMatrix(e.modelViewMatrix),i.onBeforeRender(T,t,n,r,e,a),i.transparent===!0&&i.side===2&&i.forceSinglePass===!1?(i.side=1,i.needsUpdate=!0,T.renderBufferDirect(n,t,r,i,e,a),i.side=0,i.needsUpdate=!0,T.renderBufferDirect(n,t,r,i,e,a),i.side=2):T.renderBufferDirect(n,t,r,i,e,a),e.onAfterRender(T,t,n,r,i,a)}function bt(e){let t=0;for(let n of e)n.texture!==null&&t++;return t}function xt(e,t,n){t.isScene!==!0&&(t=Se);let r=I.get(e),i=x.state.lights,a=x.state.shadowsArray,o=i.state.version,s=je.getParameters(e,i.state,a,t,n,x.state.lightProbeGridArray),c=je.getProgramCacheKey(s),l=r.programs;r.environment=e.isMeshStandardMaterial||e.isMeshLambertMaterial||e.isMeshPhongMaterial?t.environment:null,r.fog=t.fog;let u=e.isMeshStandardMaterial||e.isMeshLambertMaterial&&!e.envMap||e.isMeshPhongMaterial&&!e.envMap;r.envMap=ke.get(e.envMap||r.environment,u),r.envMapRotation=r.environment!==null&&e.envMap===null?t.environmentRotation:e.envMapRotation,l===void 0&&(e.addEventListener(`dispose`,ot),l=new Map,r.programs=l,r.programVariants=new Map);let d=l.get(c);if(d!==void 0){if(r.currentProgram===d&&r.lightsStateVersion===o)return wt(e,s),d}else s.uniforms=je.getUniforms(e),D!==null&&e.isNodeMaterial&&D.build(e,n,s),e.onBeforeCompile(s,T),d=je.acquireProgram(s,c),l.set(c,d),r.uniforms=s.uniforms;let f=r.uniforms;return(!e.isShaderMaterial&&!e.isRawShaderMaterial||e.clipping===!0)&&(f.clippingPlanes=ze.uniform),wt(e,s),r.needsLights=Dt(e),r.lightsStateVersion=o,r.needsLights&&(f.ambientLightColor.value=i.state.ambient,f.lightProbe.value=i.state.probe,f.sunLights.value=i.state.sun,f.sunLightShadows.value=i.state.sunShadow,f.directionalLights.value=i.state.directional,f.directionalLightShadows.value=i.state.directionalShadow,f.spotLights.value=i.state.spot,f.spotLightShadows.value=i.state.spotShadow,f.rectAreaLights.value=i.state.rectArea,f.ltc_1.value=i.state.rectAreaLTC1,f.ltc_2.value=i.state.rectAreaLTC2,f.pointLights.value=i.state.point,f.pointLightShadows.value=i.state.pointShadow,f.hemisphereLights.value=i.state.hemi,f.sunShadowMatrix.value=i.state.sunShadowMatrix,f.sunShadowCascade.value=i.state.sunShadowCascade,f.directionalShadowMatrix.value=i.state.directionalShadowMatrix,f.spotLightMatrix.value=i.state.spotLightMatrix,f.spotLightMap.value=i.state.spotLightMap,f.pointShadowMatrix.value=i.state.pointShadowMatrix),r.numLightProbeGrids=bt(x.state.lightProbeGridArray),r.currentProgram=d,r.uniformsList=null,d}function St(e,t,n,r,i){let a=I.get(e),o=a.currentProgram.id+`,`+r+`,`+i,s=a.programVariants.get(o);return s===void 0?(s=xt(e,t,n),a.programVariants.set(o,s)):(a.currentProgram=s,a.uniformsList=null,a.outputColorSpace=r,a.toneMapping=i),s}function Ct(e){if(e.uniformsList===null){let t=e.currentProgram.getUniforms();e.uniformsList=Ul.seqWithValue(t.seq,e.uniforms)}return e.uniformsList}function wt(e,t){let n=I.get(e);n.outputColorSpace=t.outputColorSpace,n.batching=t.batching,n.batchingColor=t.batchingColor,n.instancing=t.instancing,n.instancingColor=t.instancingColor,n.instancingMorph=t.instancingMorph,n.skinning=t.skinning,n.morphTargets=t.morphTargets,n.morphNormals=t.morphNormals,n.morphColors=t.morphColors,n.morphTargetsCount=t.morphTargetsCount,n.numClippingPlanes=t.numClippingPlanes,n.numIntersection=t.numClipIntersection,n.vertexAlphas=t.vertexAlphas,n.vertexTangents=t.vertexTangents,n.toneMapping=t.toneMapping}function Tt(e,t,n,r,i){t.isScene!==!0&&(t=Se),L.resetTextureUnits();let a=t.fog,o=r.isMeshStandardMaterial||r.isMeshLambertMaterial||r.isMeshPhongMaterial?t.environment:null,s=M===null?T.outputColorSpace:M.isXRRenderTarget===!0?M.texture.colorSpace:Gn.workingColorSpace,c=r.isMeshStandardMaterial||r.isMeshLambertMaterial&&!r.envMap||r.isMeshPhongMaterial&&!r.envMap,l=ke.get(r.envMap||o,c),u=r.vertexColors===!0&&!!n.attributes.color&&n.attributes.color.itemSize===4,d=!!n.attributes.tangent&&(!!r.normalMap||r.anisotropy>0),f=!!n.morphAttributes.position,p=!!n.morphAttributes.normal,m=!!n.morphAttributes.color,h=0;r.toneMapped&&(M===null||M.isXRRenderTarget===!0)&&(h=T.toneMapping);let g=n.morphAttributes.position||n.morphAttributes.normal||n.morphAttributes.color,_=g===void 0?0:g.length,v=I.get(r),b=x.state.lights;if(_e===!0&&(ve===!0||e!==N)){let t=e===N&&r.id===te;ze.setState(r,e,t)}let S=!1,C=!1;r.version===v.__version?v.needsLights&&v.lightsStateVersion!==b.state.version||i.isBatchedMesh&&v.batching===!1||!i.isBatchedMesh&&v.batching===!0||i.isBatchedMesh&&v.batchingColor===!0&&i._colorsTexture===null||i.isBatchedMesh&&v.batchingColor===!1&&i._colorsTexture!==null||i.isInstancedMesh&&v.instancing===!1||!i.isInstancedMesh&&v.instancing===!0||i.isSkinnedMesh&&v.skinning===!1||!i.isSkinnedMesh&&v.skinning===!0||i.isInstancedMesh&&v.instancingColor===!0&&i.instanceColor===null||i.isInstancedMesh&&v.instancingColor===!1&&i.instanceColor!==null||i.isInstancedMesh&&v.instancingMorph===!0&&i.morphTexture===null||i.isInstancedMesh&&v.instancingMorph===!1&&i.morphTexture!==null?S=!0:v.envMap===l?r.fog===!0&&v.fog!==a||v.numClippingPlanes!==void 0&&(v.numClippingPlanes!==ze.numPlanes||v.numIntersection!==ze.numIntersection)?S=!0:v.vertexAlphas===u&&v.vertexTangents===d&&v.morphTargets===f&&v.morphNormals===p&&v.morphColors===m&&v.morphTargetsCount===_&&v.numLightProbeGrids===bt(x.state.lightProbeGridArray)?(v.outputColorSpace!==s||v.toneMapping!==h)&&(C=!0):S=!0:S=!0:(S=!0,v.__version=r.version);let w=v.currentProgram;(S===!0||C===!0)&&(w=C===!0?St(r,t,i,s,h):xt(r,t,i),D&&r.isNodeMaterial&&D.onUpdateProgram(r,w,v));let E=!1,O=!1,k=!1,A=w.getUniforms(),j=v.uniforms;if(F.useProgram(w.program)&&(E=!0,O=!0,k=!0),r.id!==te&&(te=r.id,O=!0),E||N!==e){F.buffers.depth.getReversed()&&e.reversedDepth!==!0&&(e._reversedDepth=!0,e.updateProjectionMatrix()),A.setValue(P,`projectionMatrix`,e.projectionMatrix),A.setValue(P,`viewMatrix`,e.matrixWorldInverse);let t=A.map.cameraPosition;t!==void 0&&t.setValue(P,be.setFromMatrixPosition(e.matrixWorld)),De.logarithmicDepthBuffer&&A.setValue(P,`logDepthBufFC`,2/(Math.log(e.far+1)/Math.LN2)),(r.isMeshPhongMaterial||r.isMeshToonMaterial||r.isMeshLambertMaterial||r.isMeshBasicMaterial||r.isMeshStandardMaterial||r.isShaderMaterial)&&A.setValue(P,`isOrthographic`,e.isOrthographicCamera===!0),N!==e&&(N=e,O=!0,k=!0)}if(v.needsLights&&(b.state.sunShadowMap.length>0&&A.setValue(P,`sunShadowMap`,b.state.sunShadowMap,L),b.state.directionalShadowMap.length>0&&A.setValue(P,`directionalShadowMap`,b.state.directionalShadowMap,L),b.state.spotShadowMap.length>0&&A.setValue(P,`spotShadowMap`,b.state.spotShadowMap,L),b.state.pointShadowMap.length>0&&A.setValue(P,`pointShadowMap`,b.state.pointShadowMap,L)),i.isSkinnedMesh){A.setOptional(P,i,`bindMatrix`),A.setOptional(P,i,`bindMatrixInverse`);let e=i.skeleton;e&&(e.boneTexture===null&&e.computeBoneTexture(),A.setValue(P,`boneTexture`,e.boneTexture,L))}i.isBatchedMesh&&(A.setOptional(P,i,`batchingTexture`),A.setValue(P,`batchingTexture`,i._matricesTexture,L),A.setOptional(P,i,`batchingIdTexture`),A.setValue(P,`batchingIdTexture`,i._indirectTexture,L),A.setOptional(P,i,`batchingColorTexture`),i._colorsTexture!==null&&A.setValue(P,`batchingColorTexture`,i._colorsTexture,L));let ee=n.morphAttributes;if((ee.position!==void 0||ee.normal!==void 0||ee.color!==void 0)&&Ke.update(i,n,w),(O||v.receiveShadow!==i.receiveShadow)&&(v.receiveShadow=i.receiveShadow,A.setValue(P,`receiveShadow`,i.receiveShadow)),(r.isMeshStandardMaterial||r.isMeshLambertMaterial||r.isMeshPhongMaterial)&&r.envMap===null&&t.environment!==null&&(j.envMapIntensity.value=t.environmentIntensity),j.dfgLUT!==void 0&&(j.dfgLUT.value=od()),O){if(A.setValue(P,`toneMappingExposure`,T.toneMappingExposure),v.needsLights&&Et(j,k),a&&r.fog===!0&&Pe.refreshFogUniforms(j,a),Pe.refreshMaterialUniforms(j,r,le,ce,x.state.transmissionRenderTarget[e.id]),v.needsLights&&v.numLightProbeGrids>0){let e=y,t=0;for(let n of x.state.lightProbeGridArray)n.texture!==null&&(e.textures[t]=n.texture,e.min[t]=n.boundingBox.min,e.max[t]=n.boundingBox.max,e.resolution[t]=n.resolution,t++);for(let n in e)e[n].length=t;j.probesSH.value=e.textures,j.probesMin.value=e.min,j.probesMax.value=e.max,j.probesResolution.value=e.resolution}Ul.upload(P,Ct(v),j,L)}if(r.isShaderMaterial&&r.uniformsNeedUpdate===!0&&(Ul.upload(P,Ct(v),j,L),r.uniformsNeedUpdate=!1),r.isSpriteMaterial&&A.setValue(P,`center`,i.center),A.setValue(P,`modelViewMatrix`,i.modelViewMatrix),A.setValue(P,`normalMatrix`,i.normalMatrix),A.setValue(P,`modelMatrix`,i.matrixWorld),r.uniformsGroups!==void 0){let e=r.uniformsGroups;for(let t=0,n=e.length;t<n;t++){let n=e[t];Ze.update(n,w),Ze.bind(n,w)}}return w}function Et(e,t){e.ambientLightColor.needsUpdate=t,e.lightProbe.needsUpdate=t,e.sunLights.needsUpdate=t,e.sunLightShadows.needsUpdate=t,e.directionalLights.needsUpdate=t,e.directionalLightShadows.needsUpdate=t,e.pointLights.needsUpdate=t,e.pointLightShadows.needsUpdate=t,e.spotLights.needsUpdate=t,e.spotLightShadows.needsUpdate=t,e.rectAreaLights.needsUpdate=t,e.hemisphereLights.needsUpdate=t}function Dt(e){return e.isMeshLambertMaterial||e.isMeshToonMaterial||e.isMeshPhongMaterial||e.isMeshStandardMaterial||e.isShadowMaterial||e.isShaderMaterial&&e.lights===!0}this.getActiveCubeFace=function(){return j},this.getActiveMipmapLevel=function(){return ee},this.getRenderTarget=function(){return M},this.setRenderTargetTextures=function(e,t,n){let r=I.get(e);r.__autoAllocateDepthBuffer=e.resolveDepthBuffer===!1,r.__autoAllocateDepthBuffer===!1&&(r.__useRenderToTexture=!1),I.get(e.texture).__webglTexture=t,I.get(e.depthTexture).__webglTexture=r.__autoAllocateDepthBuffer?void 0:n,r.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(e,t){let n=I.get(e);n.__webglFramebuffer=t,n.__useDefaultFramebuffer=t===void 0},this.setRenderTarget=function(e,t=0,n=0){M=e,j=t,ee=n;let r=null,i=!1,a=!1;if(e){let o=I.get(e);if(o.__useDefaultFramebuffer!==void 0){F.bindFramebuffer(P.FRAMEBUFFER,o.__webglFramebuffer),ne.copy(e.viewport),re.copy(e.scissor),ie=e.scissorTest,F.viewport(ne),F.scissor(re),F.setScissorTest(ie),te=-1;return}if(o.__webglFramebuffer===void 0)L.setupRenderTarget(e);else if(o.__hasExternalTextures)L.rebindTextures(e,I.get(e.texture).__webglTexture,I.get(e.depthTexture).__webglTexture);else if(e.depthBuffer){let t=e.depthTexture;if(o.__boundDepthTexture!==t){if(t!==null&&I.has(t)&&(e.width!==t.image.width||e.height!==t.image.height))throw Error(`THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.`);L.setupDepthRenderbuffer(e)}}let s=e.texture;(s.isData3DTexture||s.isDataArrayTexture||s.isCompressedArrayTexture)&&(a=!0);let c=I.get(e).__webglFramebuffer;e.isWebGLCubeRenderTarget?(r=Array.isArray(c[t])?c[t][n]:c[t],i=!0):r=e.samples>0&&L.useMultisampledRTT(e)===!1?I.get(e).__webglMultisampledFramebuffer:Array.isArray(c)?c[n]:c,ne.copy(e.viewport),re.copy(e.scissor),ie=e.scissorTest}else ne.copy(fe).multiplyScalar(le).floor(),re.copy(pe).multiplyScalar(le).floor(),ie=me;if(n!==0&&(r=O),F.bindFramebuffer(P.FRAMEBUFFER,r)&&F.drawBuffers(e,r),F.viewport(ne),F.scissor(re),F.setScissorTest(ie),i){let r=I.get(e.texture);P.framebufferTexture2D(P.FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_CUBE_MAP_POSITIVE_X+t,r.__webglTexture,n)}else if(a){let r=t;for(let t=0;t<e.textures.length;t++){let i=I.get(e.textures[t]);P.framebufferTextureLayer(P.FRAMEBUFFER,P.COLOR_ATTACHMENT0+t,i.__webglTexture,n,r)}}else if(e!==null&&n!==0){let t=I.get(e.texture);P.framebufferTexture2D(P.FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_2D,t.__webglTexture,n)}te=-1};function Ot(e){let t=I.get(e);return(t.__readFormat!==e.format||t.__readType!==e.type)&&(t.__readFormat=e.format,t.__readType=e.type,t.__formatReadable=De.textureFormatReadable(e.format),t.__typeReadable=De.textureTypeReadable(e.type)),t}this.readRenderTargetPixels=function(e,t,n,r,i,a,o,s=0){if(!(e&&e.isWebGLRenderTarget)){H(`WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.`);return}let c=I.get(e).__webglFramebuffer;if(e.isWebGLCubeRenderTarget&&o!==void 0&&(c=c[o],Array.isArray(c)&&(c=c[0])),c){F.bindFramebuffer(P.FRAMEBUFFER,c);try{let o=e.textures[s],c=o.format,l=o.type;e.textures.length>1&&P.readBuffer(P.COLOR_ATTACHMENT0+s);let u=Ot(o);if(u.__formatReadable===!1){H(`WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.`);return}if(u.__typeReadable===!1){H(`WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.`);return}t>=0&&t<=e.width-r&&n>=0&&n<=e.height-i&&P.readPixels(t,n,r,i,Ye.convert(c),Ye.convert(l),a)}finally{let e=M===null?null:I.get(M).__webglFramebuffer;F.bindFramebuffer(P.FRAMEBUFFER,e)}}},this.readRenderTargetPixelsAsync=async function(e,t,n,r,i,a,o,s=0){if(!(e&&e.isWebGLRenderTarget))throw Error(`THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.`);let c=I.get(e).__webglFramebuffer;if(e.isWebGLCubeRenderTarget&&o!==void 0&&(c=c[o],Array.isArray(c)&&(c=c[0])),c){if(t>=0&&t<=e.width-r&&n>=0&&n<=e.height-i){F.bindFramebuffer(P.FRAMEBUFFER,c);let o=e.textures[s],l=o.format,u=o.type;e.textures.length>1&&P.readBuffer(P.COLOR_ATTACHMENT0+s);let d=Ot(o);if(d.__formatReadable===!1)throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.`);if(d.__typeReadable===!1)throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.`);let f=P.createBuffer();P.bindBuffer(P.PIXEL_PACK_BUFFER,f),P.bufferData(P.PIXEL_PACK_BUFFER,a.byteLength,P.STREAM_READ),P.readPixels(t,n,r,i,Ye.convert(l),Ye.convert(u),0),P.bindBuffer(P.PIXEL_PACK_BUFFER,null);let p=M===null?null:I.get(M).__webglFramebuffer;F.bindFramebuffer(P.FRAMEBUFFER,p);let m=P.fenceSync(P.SYNC_GPU_COMMANDS_COMPLETE,0);return P.flush(),await cn(P,m,4),P.bindBuffer(P.PIXEL_PACK_BUFFER,f),P.getBufferSubData(P.PIXEL_PACK_BUFFER,0,a),P.bindBuffer(P.PIXEL_PACK_BUFFER,null),P.deleteBuffer(f),P.deleteSync(m),a}throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.`)}},this.copyFramebufferToTexture=function(e,t=null,n=0){let r=2**-n,i=Math.floor(e.image.width*r),a=Math.floor(e.image.height*r),o=t===null?0:t.x,s=t===null?0:t.y;L.setTexture2D(e,0),P.copyTexSubImage2D(P.TEXTURE_2D,n,0,0,o,s,i,a),F.unbindTexture()},this.copyTextureToTexture=function(e,t,n=null,r=null,i=0,a=0){let o,s,c,l,u,d,f,p,m,h=e.isCompressedTexture?e.mipmaps[a]:e.image;if(n!==null)o=n.max.x-n.min.x,s=n.max.y-n.min.y,c=n.isBox3?n.max.z-n.min.z:1,l=n.min.x,u=n.min.y,d=n.isBox3?n.min.z:0;else{let t=2**-i;o=Math.floor(h.width*t),s=Math.floor(h.height*t),c=e.isDataArrayTexture?h.depth:e.isData3DTexture?Math.floor(h.depth*t):1,l=0,u=0,d=0}r===null?(f=0,p=0,m=0):(f=r.x,p=r.y,m=r.z);let g=Ye.convert(t.format),_=Ye.convert(t.type),v;t.isData3DTexture?(L.setTexture3D(t,0),v=P.TEXTURE_3D):t.isDataArrayTexture||t.isCompressedArrayTexture?(L.setTexture2DArray(t,0),v=P.TEXTURE_2D_ARRAY):(L.setTexture2D(t,0),v=P.TEXTURE_2D),F.activeTexture(P.TEXTURE0),F.pixelStorei(P.UNPACK_FLIP_Y_WEBGL,t.flipY),F.pixelStorei(P.UNPACK_PREMULTIPLY_ALPHA_WEBGL,t.premultiplyAlpha),F.pixelStorei(P.UNPACK_ALIGNMENT,t.unpackAlignment);let y=F.getParameter(P.UNPACK_ROW_LENGTH),b=F.getParameter(P.UNPACK_IMAGE_HEIGHT),x=F.getParameter(P.UNPACK_SKIP_PIXELS),S=F.getParameter(P.UNPACK_SKIP_ROWS),C=F.getParameter(P.UNPACK_SKIP_IMAGES);F.pixelStorei(P.UNPACK_ROW_LENGTH,h.width),F.pixelStorei(P.UNPACK_IMAGE_HEIGHT,h.height),F.pixelStorei(P.UNPACK_SKIP_PIXELS,l),F.pixelStorei(P.UNPACK_SKIP_ROWS,u),F.pixelStorei(P.UNPACK_SKIP_IMAGES,d);let w=e.isDataArrayTexture||e.isData3DTexture,T=t.isDataArrayTexture||t.isData3DTexture;if(e.isDepthTexture){let n=I.get(e),r=I.get(t),h=I.get(n.__renderTarget),g=I.get(r.__renderTarget);F.bindFramebuffer(P.READ_FRAMEBUFFER,h.__webglFramebuffer),F.bindFramebuffer(P.DRAW_FRAMEBUFFER,g.__webglFramebuffer);for(let n=0;n<c;n++)w&&(P.framebufferTextureLayer(P.READ_FRAMEBUFFER,P.COLOR_ATTACHMENT0,I.get(e).__webglTexture,i,d+n),P.framebufferTextureLayer(P.DRAW_FRAMEBUFFER,P.COLOR_ATTACHMENT0,I.get(t).__webglTexture,a,m+n)),P.blitFramebuffer(l,u,l+o,u+s,f,p,f+o,p+s,P.DEPTH_BUFFER_BIT,P.NEAREST);F.bindFramebuffer(P.READ_FRAMEBUFFER,null),F.bindFramebuffer(P.DRAW_FRAMEBUFFER,null)}else if(i!==0||e.isRenderTargetTexture||I.has(e)){let n=I.get(e),r=I.get(t);F.bindFramebuffer(P.READ_FRAMEBUFFER,k),F.bindFramebuffer(P.DRAW_FRAMEBUFFER,A);for(let e=0;e<c;e++)w?P.framebufferTextureLayer(P.READ_FRAMEBUFFER,P.COLOR_ATTACHMENT0,n.__webglTexture,i,d+e):P.framebufferTexture2D(P.READ_FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_2D,n.__webglTexture,i),T?P.framebufferTextureLayer(P.DRAW_FRAMEBUFFER,P.COLOR_ATTACHMENT0,r.__webglTexture,a,m+e):P.framebufferTexture2D(P.DRAW_FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_2D,r.__webglTexture,a),i===0?T?P.copyTexSubImage3D(v,a,f,p,m+e,l,u,o,s):P.copyTexSubImage2D(v,a,f,p,l,u,o,s):P.blitFramebuffer(l,u,l+o,u+s,f,p,f+o,p+s,P.COLOR_BUFFER_BIT,P.NEAREST);F.bindFramebuffer(P.READ_FRAMEBUFFER,null),F.bindFramebuffer(P.DRAW_FRAMEBUFFER,null)}else T?e.isDataTexture||e.isData3DTexture?P.texSubImage3D(v,a,f,p,m,o,s,c,g,_,h.data):t.isCompressedArrayTexture?P.compressedTexSubImage3D(v,a,f,p,m,o,s,c,g,h.data):P.texSubImage3D(v,a,f,p,m,o,s,c,g,_,h):e.isDataTexture?P.texSubImage2D(P.TEXTURE_2D,a,f,p,o,s,g,_,h.data):e.isCompressedTexture?P.compressedTexSubImage2D(P.TEXTURE_2D,a,f,p,h.width,h.height,g,h.data):P.texSubImage2D(P.TEXTURE_2D,a,f,p,o,s,g,_,h);F.pixelStorei(P.UNPACK_ROW_LENGTH,y),F.pixelStorei(P.UNPACK_IMAGE_HEIGHT,b),F.pixelStorei(P.UNPACK_SKIP_PIXELS,x),F.pixelStorei(P.UNPACK_SKIP_ROWS,S),F.pixelStorei(P.UNPACK_SKIP_IMAGES,C),a===0&&t.generateMipmaps===!0&&t.mipmapsAutoUpdate===!0&&P.generateMipmap(v),F.unbindTexture()},this.initRenderTarget=function(e){I.get(e).__webglFramebuffer===void 0&&L.setupRenderTarget(e)},this.initTexture=function(e){e.isCubeTexture?L.setTextureCube(e,0):e.isData3DTexture?L.setTexture3D(e,0):e.isDataArrayTexture||e.isCompressedArrayTexture?L.setTexture2DArray(e,0):L.setTexture2D(e,0),F.unbindTexture()},this.resetState=function(){j=0,ee=0,M=null,F.reset(),Xe.reset()},typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`,{detail:this}))}get coordinateSystem(){return Qt}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=Gn._getDrawingBufferColorSpace(e),t.unpackColorSpace=Gn._getUnpackColorSpace()}};function cd(e,t,n){let r=new Li,i=new Ri(t,4),a=new Ri(n,4);return r.setAttribute(`position`,new Si(e,3)),r.setAttribute(`normal`,new Vi(i,4,0,!0)),r.setAttribute(`kind`,new Vi(i,1,3,!1)),r.setAttribute(`color`,new Vi(a,3,0,!0)),r}var ld=e=>{try{(e?.buffer)?.transfer?.(0)}catch{}};function ud(e){e.computeBoundingSphere();let t=function(){let e=this.array;this.array=null,ld(e)};for(let n of[e.index,e.getAttribute(`position`),e.getAttribute(`normal`).data,e.getAttribute(`color`).data])n?.onUpload(t);return e}var dd=(e,t)=>t<65536?new Ci(e,1):new Si(e instanceof Uint32Array?e:new Uint32Array(e),1),fd=class{pos=[];nor=[];col=[];knd=[];idx=[];c=new q(1,1,1);k=0;lods=[0,0];only(e,t){this.lods.push(this.idx.length/3,e),t(),this.lods.push(this.idx.length/3,0)}color(e,t=0){return this.c.setHex(e),this.k=t,this}at(e,t){return this.pos.push(e[0],e[1],e[2]),this.nor.push(t[0],t[1],t[2]),this.col.push(this.c.r,this.c.g,this.c.b),this.knd.push(this.k)-1}tri(e,t,n,r){let i=this.at(e,r);this.at(t,r),this.at(n,r),this.idx.push(i,i+1,i+2)}smooth(e,t){let n=this.at(e[0],t[0]);this.at(e[1],t[1]),this.at(e[2],t[2]),this.idx.push(n,n+1,n+2)}quad(e,t,n,r,i){let a=this.at(e,i);this.at(t,i),this.at(n,i),this.at(r,i),this.idx.push(a,a+1,a+2,a,a+2,a+3)}flat(e,t){let[n,...r]=e.map(md);if(n.length<3)return this;To.isClockWise(n)&&n.reverse(),r.forEach(e=>{To.isClockWise(e)||e.reverse()});let i=this.knd.length;for(let e of[n,...r].flat())this.at([e.x,t,-e.y],pd);for(let[e,t,a]of To.triangulateShape(n,r))this.idx.push(i+e,i+t,i+a);return this}walls(e,t,n){return e.forEach((e,r)=>{let i=md(e);To.isClockWise(i)===(r===0)&&i.reverse(),i.forEach((e,r)=>{let a=i[(r+1)%i.length],o=a.x-e.x,s=a.y-e.y,c=Math.hypot(o,s);c<.001||this.quad([e.x,t,-e.y],[a.x,t,-a.y],[a.x,n,-a.y],[e.x,n,-e.y],[s/c,0,o/c])})}),this}ribbon(e,t,n,r=!1){let i=hd(e,t/2);for(let e=1;e<i.length;e++){let[t,r]=i[e-1],[a,o]=i[e];this.quad([r[0],n,-r[1]],[o[0],n,-o[1]],[a[0],n,-a[1]],[t[0],n,-t[1]],pd)}if(r)for(let[r,i]of[[0,2],[e.length-2,e.length-4]]){let a=e[r]-e[i],o=e[r+1]-e[i+1];if(Math.hypot(a,o)<t*.1){this.disc(e[r],e[r+1],t/2,n);continue}let s=Math.atan2(o,a)-Math.PI/2;this.only(1,()=>this.disc(e[r],e[r+1],t/2,n,5,s,Math.PI)),this.only(2,()=>this.disc(e[r],e[r+1],t/2,n,2,s,Math.PI))}return this}disc(e,t,n,r,i=10,a=0,o=Math.PI*2){let s=this.at([e,r,-t],pd);for(let c=0;c<=i;c++){let l=a+c/i*o;this.at([e+n*Math.cos(l),r,-(t+n*Math.sin(l))],pd),c&&this.idx.push(s,s+c,s+c+1)}}beam(e,t,n,r){this.ribbon(e,t,r);let i=hd(e,t/2);for(let e=1;e<i.length;e++){let[t,a]=i[e-1],[o,s]=i[e],c=s[0]-a[0],l=s[1]-a[1],u=Math.hypot(c,l)||1;this.quad([a[0],n,-a[1]],[s[0],n,-s[1]],[s[0],r,-s[1]],[a[0],r,-a[1]],[l/u,0,c/u]),this.quad([o[0],n,-o[1]],[t[0],n,-t[1]],[t[0],r,-t[1]],[o[0],r,-o[1]],[-l/u,0,-c/u])}return this}box(e,t,n,r,i,a){let o=[e-n/2,t-r/2,e+n/2,t-r/2,e+n/2,t+r/2,e-n/2,t+r/2];return this.walls([o],i,a).flat([o],a)}obox(e,t,n,r,i,a,o){let s=Math.cos(i),c=Math.sin(i),l=[];for(let[i,a]of[[-n/2,-r/2],[n/2,-r/2],[n/2,r/2],[-n/2,r/2]])l.push(e+i*s-a*c,t+i*c+a*s);return this.walls([l],a,o).flat([l],o)}prism(e,t,n,r,i,a=8,o=n){for(let s=0;s<a;s++){let c=s/a*Math.PI*2,l=(s+1)/a*Math.PI*2,u=(c+l)/2,d=(n,r,i)=>[e+r*Math.cos(n),i,-(t+r*Math.sin(n))];this.quad(d(c,n,r),d(l,n,r),d(l,o,i),d(c,o,i),[Math.cos(u),0,-Math.sin(u)])}return this.disc(e,t,o,i,a),this}blend(e,t,n=pd){let r=this.c.clone(),i=this.knd.length;e.forEach((e,r)=>{this.c.setHex(t[r]),this.at(e,n)}),this.idx.push(i,i+1,i+2,i,i+2,i+3),this.c.copy(r)}get triangles(){return this.idx.length/3}build(){let{pos:e,nor:t,col:n,knd:r,idx:i}=this,a=r.length,o=new Int16Array(a*4),s=new Uint8Array(a*4);for(let e=0;e<a;e++){for(let r=0;r<3;r++)o[4*e+r]=Math.round(t[3*e+r]*32767),s[4*e+r]=Math.round(n[3*e+r]*255);o[4*e+3]=r[e]}let c=cd(new Float32Array(e),o,s),{lods:l}=this,u=l.length>2?i.filter((e,t)=>{let n=0;for(let e=0;e<l.length&&l[e]<=t/3;e+=2)n=l[e+1];return n!==2}):i;return c.setIndex(dd(u,a)),c}},pd=[0,1,0];function md(e){let t=[];for(let n=0;n<e.length;n+=2)t.push(new W(e[n],e[n+1]));return t}function hd(e,t){let n=md(e),r=[];for(let e=0;e<n.length;e++){let i=n[Math.max(0,e-1)],a=n[Math.min(n.length-1,e+1)],o=n[e],s=o.clone().sub(i).normalize(),c=a.clone().sub(o).normalize(),l=s.clone().add(c).normalize();l.lengthSq()<.5&&l.copy(c.lengthSq()>.5?c:s);let u=c.lengthSq()>.5?c:s,d=t*Math.min(2,1/Math.max(.2,l.dot(u)));r.push([[o.x-l.y*d,o.y+l.x*d],[o.x+l.y*d,o.y-l.x*d]])}return r}function gd(e,t,n=t/2){let r=[],i=n;for(let n=2;n<e.length;n+=2){let a=e[n]-e[n-2],o=e[n+1]-e[n-1],s=Math.hypot(a,o);for(;i<=s&&s>0;)r.push({x:e[n-2]+a*i/s,y:e[n-1]+o*i/s}),i+=t;i-=s}return r}function _d(e,t,n=!1){let r=e.length/2,i=[];for(let a=0;a<r;a++){let o=n?(a+r-1)%r:Math.max(0,a-1),s=n?(a+1)%r:Math.min(r-1,a+1),c=e[2*a]-e[2*o],l=e[2*a+1]-e[2*o+1],u=e[2*s]-e[2*a],d=e[2*s+1]-e[2*a+1],f=Math.hypot(c,l),p=Math.hypot(u,d);f>0?(c/=f,l/=f):(c=u/(p||1),l=d/(p||1)),p>0?(u/=p,d/=p):(u=c,d=l);let m=-(l+d),h=c+u,g=Math.hypot(m,h);g<.2?(m=-d,h=u):(m/=g,h/=g);let _=t/Math.max(.45,-m*d+h*u);i.push(e[2*a]+m*_,e[2*a+1]+h*_)}return i}function vd(e){let t=0;for(let n=0;n<e.length;n+=2){let r=(n+2)%e.length;t+=e[n]*e[r+1]-e[r]*e[n+1]}return t}function yd(e,t,n,r,i,a,o,s=!1){bd(e,t,n,r,i,()=>a,()=>o,s)}function bd(e,t,n,r,i,a,o,s=!1){let c=_d(t,n,s),l=_d(t,r,s),u=t.length/2;for(let t=0;t<(s?u:u-1);t++){let s=(t+1)%u,d=[c[2*t],i,-c[2*t+1]],f=[c[2*s],i,-c[2*s+1]],p=[l[2*s],i,-l[2*s+1]],m=[l[2*t],i,-l[2*t+1]];r>n?e.blend([d,f,p,m],[a(t),a(s),o(s),o(t)]):e.blend([m,p,f,d],[o(t),o(s),a(s),a(t)])}}function xd(e,t){let n=t.map(([e])=>{let t=1/0,n=1/0,r=-1/0,i=-1/0;for(let a=0;a<e.length;a+=2)t=Math.min(t,e[a]),r=Math.max(r,e[a]),n=Math.min(n,e[a+1]),i=Math.max(i,e[a+1]);return[t,n,r,i]}),r=(e,t,n)=>{let r=!1;for(let i=0,a=n.length-2;i<n.length;a=i,i+=2)n[i+1]>t!=n[a+1]>t&&e<(n[a]-n[i])*(t-n[i+1])/(n[a+1]-n[i+1])+n[i]&&(r=!r);return r},i=(e,i)=>t.some((t,a)=>e>=n[a][0]&&i>=n[a][1]&&e<=n[a][2]&&i<=n[a][3]&&t.reduce((t,n)=>t!==r(e,i,n),!1)),a=[],o=[],s=(e,t)=>{i(e,t)?o.push(e,t):(o.length>3&&a.push(o),o=[])};s(e[0],e[1]);for(let t=2;t<e.length;t+=2){let n=e[t]-e[t-2],r=e[t+1]-e[t-1],i=Math.ceil(Math.hypot(n,r)/10);for(let a=1;a<i;a++)s(e[t-2]+n*a/i,e[t-1]+r*a/i);s(e[t],e[t+1])}return o.length>3&&a.push(o),a}function Sd(e,t,n){return[16,8,0].reduce((r,i)=>r|Math.round((e>>i&255)*(1-n)+(t>>i&255)*n)<<i,0)}function Cd(e){if(e.session&&!e.sessionAlive)return!0;let t=e.now-e.local;return e.local>0&&t>=0&&t<864e5&&(e.localAlive===null?t>25e3:!e.localAlive)}var wd={small:!1,light:!1},Td=`chs-run`,Ed=`chs-light`,Dd=`sessionStorage`,Od=`localStorage`;function kd(e,t,n){try{if(n===void 0)return window[e].getItem(t)||``;n===null?window[e].removeItem(t):window[e].setItem(t,n)}catch{}return``}async function Ad(){let e=new URLSearchParams(location.search),t=Date.now(),n=`${t}:${Math.random().toString(36).slice(2,8)}`,r=`#${Td}`,i=kd(Dd,Td)||(location.hash===r?Td:``),a=kd(Od,Td),o=await navigator.locks?.query().then(e=>(e.held??[]).map(e=>e.name),()=>null)??null,s=Cd({session:!!i,sessionAlive:o&&o.includes(i),local:parseInt(a)||0,localAlive:o&&o.includes(a),now:t});wd.small=innerWidth<700||matchMedia(`(pointer: coarse)`).matches;let c=()=>kd(Od,Ed,`${Date.now()}`);e.has(`full`)?kd(Od,Ed,null):s&&wd.small&&c(),wd.light=!e.has(`full`)&&(e.has(`light`)||s||t-(parseInt(kd(Od,Ed))||0)<6048e5);let l=e=>{if(kd(Dd,Td,e?n:null),e?kd(Dd,Td)!==n:location.hash===r)try{history.replaceState(history.state,``,e?r:location.pathname+location.search)}catch{}},u=()=>{kd(Od,Td)===n&&kd(Od,Td,null)};return navigator.locks?.request(n,()=>new Promise(()=>{})).catch(()=>{}),l(!0),kd(Od,Td,n),addEventListener(`pagehide`,()=>{l(!1),u()}),document.addEventListener(`visibilitychange`,()=>{document.hidden?(l(!1),u()):l(!0)}),{shown:()=>setTimeout(u,1e4),restart:()=>{c(),l(!1),u(),e.delete(`full`),e.set(`light`,`1`),location.replace(`?${e}`)}}}var jd=e=>new ma(new Float32Array(e*16),e*4,1,Je,ze),Md=new Da,Nd=new sr,Pd=e=>Md.setFromProjectionMatrix(Nd.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse)),Fd=class extends da{isBatchedMesh=!0;_colorsTexture=null;_multiDrawStarts;_multiDrawCounts;_multiDrawCount=0;_indirectTexture;_matricesTexture;ids;wide=4;constructor(e,t,n,r){super(e,t),this.frustumCulled=!1,this._multiDrawStarts=new Int32Array(n),this._multiDrawCounts=new Int32Array(n),this._indirectTexture=new ma(this.ids=new Uint32Array(n),n,1,Qe,Re),this._indirectTexture.needsUpdate=!0,r||(r=jd(1),r.image.data.set([1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1]),r.needsUpdate=!0),this._matricesTexture=r,this.wide=e.index?.array.BYTES_PER_ELEMENT??4}reset(){this._multiDrawCount=0}draw(e,t,n=0){let r=this.wide=this.geometry.index?.array?.BYTES_PER_ELEMENT??this.wide,i=this._multiDrawStarts,a=this._multiDrawCounts,o=this._multiDrawCount;o&&this.ids[o-1]===n&&i[o-1]+a[o-1]*r===e*r?a[o-1]+=t:(o=this._multiDrawCount++,i[o]=e*r,a[o]=t,this.ids[o]!==n&&(this.ids[o]=n,this._indirectTexture.needsUpdate=!0))}},Y=0xff00ff,Id=65535,Ld=0xffff00,Rd=0,zd=1,Bd=2;function Vd(e,t,n){let r=new Uint8Array(n.length/3);for(let i=0;i<r.length;i++){let a=3*n[3*i],o=3*n[3*i+1],s=3*n[3*i+2],c=e[o]-e[a],l=e[o+1]-e[a+1],u=e[o+2]-e[a+2],d=e[s]-e[a],f=e[s+1]-e[a+1],p=e[s+2]-e[a+2],m=l*p-u*f,h=u*d-c*p,g=c*f-l*d,_=Math.sqrt(m*m+h*h+g*g)||1,v=(m*t[a]+h*t[a+1]+g*t[a+2])/_;r[i]=v<.99?zd:h/_>.999?Rd:Math.abs(h/_)<.004?Bd:zd}return r}function X(e,t,n){let r=new fd;e(r);let{pos:i,nor:a,col:o,knd:s}=r,c=s.length,l=new Uint8Array(c*3),u=new Uint8Array(c);for(let e=0;e<c;e++){let t=o[3*e],n=o[3*e+1],r=o[3*e+2];u[e]=t===1&&n===0&&r===1?1:t===0&&n===1&&r===1?2:t===1&&n===1&&r===0?3:0;for(let t=0;t<3;t++)l[3*e+t]=Math.round(o[3*e+t]*255)}return{n:c,pos:Float32Array.from(i),nor:Float32Array.from(a),col:l,slot:u,kind:Uint8Array.from(s),idx:Uint16Array.from(r.idx),face:Vd(i,a,r.idx),...t!==void 0&&{far:t&&X(t)},...n!==void 0&&{wide:n&&X(n)}}}var Hd=new Map,Ud=new q,Wd=e=>{let t=Hd.get(e);return t||(Ud.setHex(e),Hd.set(e,t=[Ud.r,Ud.g,Ud.b].map(e=>Math.round(e*255)))),t},Gd=16,Kd=9,qd=(e,t)=>Math.floor((Math.atan2(t,e)/Math.PI+1)*(Gd/2))%Gd,Jd=null,Yd=()=>Jd??=Uint8Array.from({length:65536},(e,t)=>qd((t>>8)-(t>>15)*256,(t&255)-(t>>7&1)*256)),Xd=class{n=0;t=0;cap=0;capT=0;pos=new Float32Array;nk=new Int16Array;col=new Uint8Array;idx=new Uint32Array;cls=new Uint8Array;lod=new Uint8Array;turn=Yd();get triangles(){return this.t}drop(){for(let e of[this.pos,this.nk,this.col,this.idx,this.cls,this.lod])ld(e)}room(e,t){let n=(e,t)=>(t.set(e),ld(e),t);if(this.n+e>this.cap){let t=this.cap=Math.max(2048,Math.ceil((this.n+e)*1.7));this.pos=n(this.pos,new Float32Array(t*3)),this.nk=n(this.nk,new Int16Array(t*4)),this.col=n(this.col,new Uint8Array(t*4))}if(this.t+t>this.capT){let e=this.capT=Math.max(1024,Math.ceil((this.t+t)*1.7));this.idx=n(this.idx,new Uint32Array(e*3)),this.cls=n(this.cls,new Uint8Array(e)),this.lod=n(this.lod,new Uint8Array(e))}}add(e,t,n,r=0,i=0,a=1,o=a,s=a,c=0,l=0,u=0){let d=e.face.length,f=this.n;this.room(e.n,d);let p=Math.cos(i),m=Math.sin(i),h=[null,Wd(c),Wd(l),Wd(u)],{pos:g,nk:_,col:v,idx:y,cls:b,turn:x}=this;for(let i=0,c=f;i<e.n;i++,c++){let l=e.pos[3*i]*a,u=-e.pos[3*i+2]*o;g[3*c]=t+l*p-u*m,g[3*c+1]=r+e.pos[3*i+1]*s,g[3*c+2]=-(n+l*m+u*p);let d=e.nor[3*i]/a,f=e.nor[3*i+1]/s,y=-e.nor[3*i+2]/o,b=127/(Math.sqrt(d*d+f*f+y*y)||1);_[4*c]=Math.trunc((d*p-y*m)*b)*258,_[4*c+1]=Math.trunc(f*b)*258,_[4*c+2]=Math.trunc(-(d*m+y*p)*b)*258,_[4*c+3]=e.kind[i];let x=h[e.slot[i]];x?(v[4*c]=x[0],v[4*c+1]=x[1],v[4*c+2]=x[2]):(v[4*c]=e.col[3*i],v[4*c+1]=e.col[3*i+1],v[4*c+2]=e.col[3*i+2])}for(let t=0,n=this.t;t<d;t++,n++){let r=f+e.idx[3*t];y[3*n]=r,y[3*n+1]=f+e.idx[3*t+1],y[3*n+2]=f+e.idx[3*t+2],b[n]=e.face[t]<Bd?e.face[t]:2+x[_[4*r]&65280|_[4*r+2]>>8&255]}this.n+=e.n,this.t+=d}corner(e,t){this.room(1,0);let n=this.n++;for(let r=0;r<3;r++)this.pos[3*n+r]=e.pos[3*t+r],this.nk[4*n+r]=Math.round(e.nor[3*t+r]*32767),this.col[4*n+r]=Math.round(e.col[3*t+r]*255);return this.nk[4*n+3]=e.knd[t],n}triangle(e,t,n,r,i){this.room(0,1);let a=this.t++;this.lod[a]=i,this.idx[3*a]=e,this.idx[3*a+1]=t,this.idx[3*a+2]=n,this.cls[a]=r<Bd?r:2+this.turn[this.nk[4*e]&65280|this.nk[4*e+2]>>8&255]}walled(){let{t:e,cls:t,idx:n}=this,r=new Uint32Array(35);for(let n=0;n<e;n++){let e=t[n];r[e+1]++,e>1&&r[e+1+Gd]++}for(let e=1;e<r.length;e++)r[e]+=r[e-1];let i=r.slice(),a=new Uint32Array(r[34]*3),o=(e,t)=>{let r=3*i[e]++;a[r]=n[3*t],a[r+1]=n[3*t+1],a[r+2]=n[3*t+2]};for(let n=0;n<e;n++){let e=t[n];o(e,n),e>1&&o(e+Gd,n)}return{all:a,at:r}}layered(){let{t:e,idx:t,pos:n,lod:r}=this,i=new Uint32Array(e*3),a=new Map,o=new Uint32Array(3);for(let i=0;i<e;i++){let e=[1,0,2][r[i]]*1e7+Math.round(Math.max(n[3*t[3*i]+1],n[3*t[3*i+1]+1],n[3*t[3*i+2]+1])*1e3),s=a.get(e);s?s.push(i):a.set(e,[i]),o[r[i]]++}let s=0;for(let e of[...a.keys()].sort((e,t)=>t-e))for(let n of a.get(e))i.set(t.subarray(3*n,3*n+3),s),s+=3;return{all:i,at:o}}},Zd=e=>{for(;;){let t=e.next();if(t.done)return t.value}};function*Qd(e,t,n,r){let i=[];for(let n of e)i.push(t(n)),yield;let a=0,o=0;for(let t=0;t<e.length;t++)a+=e[t].n,o+=i[t].all.length;let s=new Float32Array(a*3),c=new Int16Array(a*4),l=new Uint8Array(a*4),u=new Uint32Array(o),d=[],f=[];a=o=0;for(let t=0;t<e.length;t++){let n=e[t],{all:r}=i[t];s.set(n.pos.subarray(0,n.n*3),a*3),c.set(n.nk.subarray(0,n.n*4),a*4),l.set(n.col.subarray(0,n.n*4),a*4);for(let e of r)u[o++]=e+a;f.push(new ii().setFromArray(n.pos.subarray(0,n.n*3))),d.push(o-r.length),a+=n.n,n.drop(),ld(r),e[t]=i[t].all=null,yield}let p=cd(s,c,l);p.setIndex(dd(u,a)),p.index.array!==u&&ld(u),wd.small&&!wd.light&&ud(p);let m=new Fd(p,n,2*e.length),h=i.map(e=>e.at);m.receiveShadow=!0;let g=(e,t)=>{let n=Pd(e);m.reset(),h.forEach((i,a)=>{n.intersectsBox(f[a])&&r(e,i,(e,t)=>{t>e&&m.draw(d[a]+3*e,3*(t-e))},t)})};return m.onBeforeRender=(e,t,n)=>g(n,!1),m.onBeforeShadow=(e,t,n,r)=>g(r,!0),m}var $d=-1150,ef=-7550,tf=11400,nf=8700,rf=(e,t)=>Math.max(0,Math.min(t-1,Math.floor(e))),af=class{parts=[];nx;ny;constructor(e=1,t=1){this.nx=e,this.ny=t}cell(e,t){return rf((e-$d)/tf*this.nx,this.nx)+this.nx*rf((t-ef)/nf*this.ny,this.ny)}at(e,t){return this.parts[this.cell(e,t)]??=new Xd}get triangles(){return this.parts.reduce((e,t)=>e+t.triangles,0)}take(){let e=this.parts.filter(Boolean);return this.parts=[],e}add=(e,t,n,...r)=>this.at(t,n).add(e,t,n,...r);pour(e){let t=Vd(e.pos,e.nor,e.idx),n=e.pos,{lods:r}=e,i=e.knd.length,a=new Uint16Array(i),o=new Int32Array(i),s=new Map,c=0,l=0;for(let u=0;u<t.length;u++){for(;l<r.length&&r[l]<=u;)c=r[l+1],l+=2;let[d,f,p]=[e.idx[3*u],e.idx[3*u+1],e.idx[3*u+2]],m=this.cell((n[3*d]+n[3*f]+n[3*p])/3,-(n[3*d+2]+n[3*f+2]+n[3*p+2])/3),h=this.parts[m]??=new Xd,g=t=>{if(!a[t])return a[t]=m+1,o[t]=h.corner(e,t);if(a[t]===m+1)return o[t];let n=s.get(m*i+t);return n===void 0&&s.set(m*i+t,n=h.corner(e,t)),n};h.triangle(g(d),g(f),g(p),t[u],c)}return ld(a),ld(o),this}build(e,t=!0){return Zd(this.slowly(e,t))}*slowly(e,t=!0){let n=this.take();if(!n.length)return[];let r=yield*Qd(n,e=>e.walled(),e,(e,t,n,r)=>{let i=e.matrixWorld.elements,a=(qd(i[8]*(r?-1:1),i[10]*(r?-1:1))+Gd-Gd/4)%Gd;n(r?t[1]:0,t[2]),n(t[2+a],t[2+a+Kd])});return r.castShadow=t,[r]}ground(e,t){let n=this.take();return n.length?[Zd(Qd(n,e=>e.layered(),e,(e,[n,r,i],a)=>{t()?a(i,i+n+r):a(0,i+n)}))]:[]}},of=(e,t)=>t===2?e:t===1||e.wide===void 0?e.far===void 0?e:e.far:e.wide,sf=class{kits=[];nums=[];fine=[];small;constructor(){let e=()=>{this.fine[this.fine.length-1]=!0};this.small={add:(...t)=>{this.add(...t),e()},draw:(t,n,r)=>{this.draw(t,n,r),e()}}}add=(e,t,n,r=0,i=0,a=1,o=a,s=a,c=0,l=0,u=0,d=!1)=>{this.kits.push(e),this.fine.push(!1),this.nums.push(t,n,r,i,a,o,s,c,l,u,+!!d)};draw(e,t,n){this.add(X(n),e,t,0,0,1,1,1,0,0,0,!0)}bake(e,t){let n=0,{kits:r,nums:i,fine:a}=this;return()=>{for(let o=Math.min(r.length,n+600);n<o;n++){let o=of(r[n],e),s=11*n;if(!o||e===0&&a[n])continue;let c=i[s],l=i[s+1];i[s+10]?t.at(c,l).add(o,0,0):t.at(c,l).add(o,c,l,i[s+2],i[s+3],i[s+4],i[s+5],i[s+6],i[s+7],i[s+8],i[s+9])}return n<r.length}}};function Z(e,t,n){let[r,i,a]=t,o=[i[0]-r[0],i[1]-r[1],i[2]-r[2]],s=[a[0]-r[0],a[1]-r[1],a[2]-r[2]],c=[o[1]*s[2]-o[2]*s[1],o[2]*s[0]-o[0]*s[2],o[0]*s[1]-o[1]*s[0]],l=Math.hypot(c[0],c[1],c[2])||1,u=c[0]*n[0]+c[1]*n[1]+c[2]*n[2]<0?-1/l:1/l,d=u<0?[...t].reverse():t,f=[c[0]*u,c[2]*u,-c[1]*u],p=d.map(([e,t,n])=>[e,n,-t]);for(let t=2;t<p.length;t++)e.tri(p[0],p[t-1],p[t],f)}function cf(e,t,n,r,i,a,o,s=0,c=0){let l=[[-t/2,s-n/2,a],[t/2,s-n/2,a],[t/2,s+n/2,a],[-t/2,s+n/2,a]],u=[[-r/2,s+c-i/2,o],[r/2,s+c-i/2,o],[r/2,s+c+i/2,o],[-r/2,s+c+i/2,o]];[[0,-1,0],[1,0,0],[0,1,0],[-1,0,0]].forEach((t,n)=>{let r=(n+1)%4;Z(e,[l[n],l[r],u[r],u[n]],t)})}var Q=(e,t)=>t[Math.floor(e()*t.length)];function lf(e,t,n){let r=(e,[t,r])=>{let i=e/n*Math.PI*2;return[t*Math.cos(i),r,t*Math.sin(i)]},i=(t[0][1]+t[t.length-1][1])/2-.6,a=e=>{let t=Math.hypot(e[0],e[1]-i,e[2])||1;return[e[0]/t,(e[1]-i)/t,e[2]/t]};for(let i=1;i<t.length;i++)for(let o=0;o<n;o++){let n=r(o,t[i-1]),s=r(o+1,t[i-1]),c=r(o+1,t[i]),l=r(o,t[i]);t[i-1][0]>0&&e.smooth([n,l,s],[n,l,s].map(a)),t[i][0]>0&&e.smooth([s,l,c],[s,l,c].map(a))}}var uf=(e,t)=>{e.color(9071178,8);for(let n=0;n<3;n++){let r=n/3*6.283,i=(n+1)/3*6.283;Z(e,[[.35*Math.cos(r),.35*Math.sin(r),0],[.35*Math.cos(i),.35*Math.sin(i),0],[0,0,t]],[Math.cos((r+i)/2),Math.sin((r+i)/2),0])}},df=[X(e=>{uf(e,4),e.color(Y,8),lf(e,[[1.7,1.7],[3,4],[0,7.4]],5)},e=>{e.color(Y,8),lf(e,[[2.75,2.2],[0,7.4]],5)}),X(e=>{e.color(Y,8),lf(e,[[2.5,.9],[2.7,3.6],[0,6.8]],4)},e=>{e.color(Y,8),lf(e,[[2.8,1.4],[0,6.8]],4)}),X(e=>{e.color(Y,8),lf(e,[[2.5,.7],[0,8.4]],5)},e=>{e.color(Y,8),lf(e,[[2.5,.7],[0,8.4]],4)}),X(e=>{e.color(Y,8),lf(e,[[1.1,.8],[1.6,4],[0,9.6]],4)},e=>{e.color(Y,8),lf(e,[[1.55,1.2],[0,9.6]],4)})],ff=X(e=>{e.color(Y,8),lf(e,[[1.6,.1],[0,2]],5)});X(e=>{e.color(Y,8),lf(e,[[.9,0],[0,2.6]],3)});var pf=[8365927,9418099,7314018,0x9cbb74,8825183,7905914,0xa9b86c],mf=[0xd9a253,0xcf7f4a,0xb9653f,0xe0b864],hf=4016724,gf=2829615,_f=(e,t,n,r,i)=>{e.color(gf,8);for(let a of[-t,t])Z(e,[[a,n,0],[a,r,0],[a,r,i],[a,n,i]],[a,0,0])};function vf(e,t){_f(e,.9,-1.95,1.95,.4),e.color(t,8).walls([[-.95,-2.3,.95,-2.3,.95,2.3,-.95,2.3]],.36,.95).flat([[-.95,-2.3,.95,-2.3,.95,2.3,-.95,2.3]],.95),e.color(hf,8),cf(e,1.84,3,1.5,1.7,.95,1.55,-.45,-.1),e.color(t,8).flat([[-.75,-1.4,.75,-1.4,.75,.3,-.75,.3]],1.55)}X(e=>vf(e,Y));function yf(e,t){_f(e,.95,-2.3,2.4,.46),e.color(t,8).box(0,-.5,2,4.6,.4,2.3).box(0,2.3,1.96,1.1,.4,1.15),e.color(hf,8),Z(e,[[-.9,1.8,2.2],[.9,1.8,2.2],[.9,2.45,1.15],[-.9,2.45,1.15]],[0,1,.5])}X(e=>yf(e,Y));function bf(e,t,n){_f(e,1.24,-7.9,-4.9,1),_f(e,1.18,2.6,6.6,.95),e.color(4868165,8);for(let t of[-1,1])Z(e,[[t,-4.9,.7],[t,2.6,.7],[t,2.6,1.15],[t,-4.9,1.15]],[t,0,0]);e.color(t,8).box(0,-2.4,2.6,11.6,1.15,4),e.color(n,8).box(0,5.3,2.4,2.2,.6,3.2).box(0,6.75,2.2,.9,.6,1.8),e.color(hf,8),Z(e,[[-1,6.42,2.95],[1,6.42,2.95],[1,6.42,1.95],[-1,6.42,1.95]],[0,1,0])}var xf=X(e=>bf(e,Y,Id),e=>{e.color(Y,8).box(0,-2.4,2.6,11.6,.4,4).color(Id,8).box(0,5.5,2.4,2.6,.4,3.2)});function Sf(e,t){_f(e,1.24,-4.9,4.9,.55),e.color(t,8).box(0,0,2.6,12,.5,3.2),e.color(hf,8).walls([[-1.34,-5.2,1.34,-5.2,1.34,6.04,-1.34,6.04]],1.6,2.6),e.color(0xf4f0e6,8).box(0,-2.5,1.6,3,3.2,3.6)}X(e=>Sf(e,Y));var Cf=X(e=>{e.color(4868165,8).walls([[-1.2,-6,1.2,-6,1.2,6,-1.2,6]],.3,1).color(Y,8).walls([[-1.3,-6.5,1.3,-6.5,1.3,6.5,-1.3,6.5]],1,4).flat([[-1.3,-6.5,1.3,-6.5,1.3,6.5,-1.3,6.5]],4)},void 0,e=>{e.color(Y,8).box(0,0,2.6,13,.3,4)}),wf=X(e=>{e.color(Y,8).flat([[-.5,-.5,.5,-.5,.5,.5,-.5,.5]],0)}),Tf=X(e=>{e.color(Y,8),Z(e,[[-.5,0,0],[.5,0,0],[.5,0,1],[-.5,0,1]],[0,1,0])}),Ef=X(e=>{e.color(Y,8).box(0,0,1,1,0,1)}),Df=X(e=>{e.color(Y,8).box(0,0,1,1,0,1)},void 0,null),Of=[0xf6f3ea,0xf6f3ea,0xdfe0dd,0xb9bec0,9278618,4936280,3356991,4155020,0xb5493c,8206902,5208680,0xd8cbb0,0xc9a24f],kf=[0xa45a4a,5205378,0xb7afa1,0xd5cfc2,7242096,9268312,6121843,0xb0925f],Af=X(e=>{e.color(Y,8);for(let t of[-11,11]){for(let n of[-13,13])e.box(t,n,3.8,3.8,0,64);e.box(t,0,2.8,26,22,26).box(t,0,2.8,26,59,64)}for(let t of[-13,13])e.box(0,t,22,2.8,40,44).box(0,t,22,2.8,59,63);for(let t of[-4.5,4.5])e.box(t,-18,3,128,64,69);for(let t=-78;t<48;t+=14)e.box(0,t,9,1,66,67.5);for(let t of[-9,9])Z(e,[[t,-14,64],[t,-11,64],[t*.25,-8,98],[t*.25,-10,98]],[t,0,0]),Z(e,[[t,14,64],[t,11,64],[t*.25,-8,98],[t*.25,-6,98]],[t,0,0]),Z(e,[[t,-14,64],[t,-11,64],[t*.25,-8,98],[t*.25,-10,98]],[-t,0,0]),Z(e,[[t,14,64],[t,11,64],[t*.25,-8,98],[t*.25,-6,98]],[-t,0,0]);e.box(0,-8,6,2.4,96,99),e.color(7172210,8);for(let[t,n]of[[-76,66],[-44,66],[42,66]])for(let r of[-3,3])for(let i of[-1,1])Z(e,[[r,-8,98],[r,-8,96.8],[r,t,n+.6],[r,t,n+1.8]],[i,0,0]);for(let t of[-11,11])for(let n of[-13,13])e.box(t,n,8,3.4,0,2.2);e.color(0xf2e8d6,8).box(0,24,12,16,67.5,76).color(4016724,8).box(0,-38,5,5,58,63)});function jf(t,n,r,i=1,a=!1){let o=e(n),s=i,c=[[0,122],[13,100],[20,72],[20,-104],[16,-118],[-16,-118],[-20,-104],[-20,72],[-13,100]].flatMap(([e,t])=>[e*s,t*s]);if(a){let e=typeof a==`number`?a:0,n=(t,n,r)=>c.map((i,a)=>a%2?i*r:e?i*(i*e>0?n:t):i*((t+n)/2));t.color(6268323,8).flat([n(1.1,1.3,1.05)],.04).color(9421499,8).flat([n(1.08,1.19,1.034)],.07).color(1592152,8).flat([n(1.06,1.12,1.022)],.11)}t.color(9191222,8).walls([c],-.5,3.5*s).color(0xf2eee4,8).walls([c],3.5*s,4.3*s).color(r,8).walls([c],4.3*s,14.2*s).color(0xe9e4d8,8).walls([c],14.2*s,15*s).color(7764600,8).flat([c],15*s),t.color(0xf7f1e3,8).box(0,-74*s,36*s,11*s,15*s,52*s).box(0,-74*s,44*s,7*s,48*s,54*s).color(4016724,8).box(0,-70.5*s,34*s,5*s,48.5*s,51.5*s),t.color(r,8).box(0,-90*s,10*s,9*s,15*s,46*s).color(0xe8a23c,8).box(0,-90*s,10.4*s,9.4*s,38*s,42*s);let l=[0xb98270,0xc9b9a0,9348014,0xd8d2c4,8822930,0xa8917f];for(let e=-54;e<84;e+=14.5){let n=e>66?3:5,r=1+o()*3.2,i=Q(o,l),a=Q(o,l);for(let c=0;c<n;c++){let l=Math.max(1,Math.round(r+o()*1.6-.5));t.color(o()<.82?i:a,8).box((c-(n-1)/2)*7.2*s,e*s,6.8*s,13.4*s,15*s,(15+l*5.4)*s)}}for(let e=0;e<4;e++)t.color(Q(o,l),8).box((e-1.5)*7.2*s,-106*s,6.8*s,12*s,15*s,(20+o()*8)*s);t.color(5068120,8).box(0,-74*s,1.2*s,1.2*s,54*s,66*s).box(0,104*s,14*s,2*s,15*s,18*s),t.color(0xf2eee4,8).box(-18.6*s,-10*s,.8*s,214*s,15*s,16.6*s).box(18.6*s,-10*s,.8*s,214*s,15*s,16.6*s)}function Mf(e,t,n=1,r=1){let i=e=>e.map(e=>e*n),a=i([0,118,12,104,18,82,19,-110,17,-116,-17,-116,-19,-110,-18,82,-12,104]),o=i([0,108,12,98,18,78,19,-110,17,-116,-17,-116,-19,-110,-18,78,-12,98]),s=(e,t,n)=>a.map((i,a)=>a%2?i*n:i*(i*r>0?t:e));e.color(6268323,8).flat([s(1.1,1.3,1.05)],.04).color(9421499,8).flat([s(1.08,1.19,1.034)],.07).color(1592152,8).flat([s(1.06,1.12,1.022)],.11),e.color(9191222,8).walls([a],-.5,3*n).color(t,8).walls([a],3*n,13*n).flat([a],13*n),e.color(0xeee8da,8).walls([o],13*n,31*n).color(t,8).walls([o],27*n,28.4*n).color(0xd9d3c4,8).flat([o],31*n),e.color(0xc4bdac,8).box(0,-14*n,3*n,176*n,31*n,31.4*n);for(let t=-88;t<66;t+=22)for(let r of[-12,12])e.color(0xb3ada0,8).box(r*n,t*n,5*n,7*n,31*n,34*n);e.color(0xf7f1e3,8).box(0,78*n,34*n,13*n,31*n,39*n).color(4016724,8).box(0,78*n,34.6*n,13.6*n,34.5*n,37*n).box(0,76*n,1.2*n,1.2*n,39*n,50*n),e.color(t,8).box(9*n,-98*n,8*n,11*n,31*n,43*n).color(0xe8a23c,8).box(9*n,-98*n,8.4*n,11.4*n,37*n,40*n),e.color(5989480,8).box(0,-117.5*n,20*n,2.4*n,6*n,29*n)}var Nf=1.45;function Pf(e,t){let n=e.water.map(e=>e[0]).filter(e=>e.length>40),i=[];return t.forEach((e,t)=>{let a=[];if(e.len<700)a.push(e.len/2);else for(let n=230+t%3*60;n<e.len-170;n+=470+t%2*130)a.push(n);for(let o of a){let a=e.x+e.ux*o+e.uy*33,s=e.y+e.uy*o-e.ux*33,c=Math.atan2(e.uy,e.ux)-Math.PI/2,l=Math.cos(c),u=Math.sin(c);[[0,118],[20,72],[-20,72],[20,-118],[-20,-118],[0,-118]].every(([e,t])=>n.some(n=>r(a+e*l-t*u,s+e*u+t*l,n)))&&i.every(e=>Math.hypot(e.x-a,e.y-s)>362.5)&&i.push({x:a,y:s,a:c+(t%2?Math.PI:0),waterSide:t%2?-1:1})}}),i}function Ff(t,n,r,i){let a=e(21),o=[2379883,9059124,3104079,3819344];n.forEach((e,t)=>{let n=Math.atan2(e.uy,e.ux);i.add(Af,e.x,e.y,0,n,1.3,1.3,1.25,t%3==0?7705250:t%7==4?0xe6e0d2:0xb98270);for(let t=0;t<8;t++)if(a()<.6){let r=(t%4-1.5)*15+7,o=30+Math.floor(t/4)*5;i.add(Ef,e.x+e.ux*r-e.uy*o,e.y+e.uy*r+e.ux*o,.4,n,13.6,3.2,3.4*(1+Math.floor(a()*2)),Q(a,kf))}}),Pf(t,r).forEach((e,t)=>{let[n,r,a,s]=ve[2],c=e.x>n-300&&e.x<a+300&&e.y>r-300&&e.y<s+300,l=X(n=>c?Mf(n,o[t%4],Nf,e.waterSide):jf(n,11+t,o[t%4],Nf,e.waterSide));i.add(l,e.x,e.y,.9,e.a)});for(let e of r)for(let t=20;t<e.len-20;t+=26)i.add(Ef,e.x+e.ux*t+e.uy*.6,e.y+e.uy*t-e.ux*.6,-1,Math.atan2(e.uy,e.ux),3,1.6,2.6,3816768)}var If=[{x:-1350,y:-3750,a:330,b:520,t:.5,lap:300,kind:0},{x:1500,y:-4750,a:420,b:260,t:-.5,lap:-260,kind:0},{x:-300,y:-3900,a:260,b:420,t:.3,lap:420,kind:1},{x:600,y:-4350,a:200,b:360,t:.6,lap:-460,kind:1},{x:1950,y:-2750,a:230,b:150,t:-.5,lap:390,kind:1},{x:2900,y:-3500,a:330,b:150,t:-.5,lap:-340,kind:0},{x:-2250,y:-4200,a:240,b:200,t:.2,lap:360,kind:1}];function Lf(e,t){let n=t*Math.PI*2,r=e.a*Math.cos(n),i=e.b*Math.sin(n),a=Math.cos(e.t),o=Math.sin(e.t),s=Math.sign(e.lap),c=-e.a*Math.sin(n)*s,l=e.b*Math.cos(n)*s;return{x:e.x+r*a-i*o,y:e.y+r*o+i*a,a:Math.atan2(c*o+l*a,c*a-l*o)}}function Rf(e,t,n,r=-2){for(let[i,a,o,s]of[[3115656,1,.55,.2],[5020823,.55,.38,.3]])e.color(i,8),Z(e,[[-t*o,r,s],[t*o,r,s],[t*o*.35,r-n*a*.6,s],[0,r-n*a,s],[-t*o*.35,r-n*a*.6,s]],[0,0,1])}function zf(){let e=new fd,t=[0,17,5,11,6,-12,4,-15,-4,-15,-6,-12,-5,11];return e.color(0xb5493c,8).walls([t],0,3.6).color(3093816,8).walls([t.map(e=>e*1.03)],2.8,3.9).color(0xd9c7a8,8).flat([t],3.7),e.color(0xf7f1e3,8).box(0,1,7,11,3.6,7.6).box(0,3,5.4,5.4,7.6,11).color(4016724,8).box(0,3.1,5.6,5.4,8.6,10).color(0xe8a23c,8).prism(0,-5,1.5,7,13,7).color(3093816,8).prism(0,-5,1.55,12,13.4,7),e}function Bf(){let e=new fd,t=[0,11,3,4,3,-7,-3,-7,-3,4];return e.color(0xf7f1e3,8).walls([t],0,2.4).color(0xc9a277,8).flat([t],2.4).color(9278100,8).prism(0,1,.3,2,22,4),e.color(0xfffaf0,8),Z(e,[[.6,.4,4],[3.4,-8.5,4.4],[0,.6,22]],[1,.3,.4]),Z(e,[[.2,1.6,19],[2.2,1.4,4],[0,10.5,3]],[1,.2,.4]),Rf(e,3.5,16),e}function Vf(){let e=new fd;e.color(0xfdfaf2,8);for(let t of[-1,1])Z(e,[[0,1.2,0],[0,-.8,0],[t*2.6,.4,1.5]],[0,0,1]),e.color(0xb9c0c4,8),Z(e,[[t*2.6,.4,1.5],[t*1.5,.1,.85],[t*4.6,-.7,1.1]],[0,0,1]),e.color(0xfdfaf2,8);return Z(e,[[-.45,0,.1],[.45,0,.1],[0,2,.1]],[0,0,1]),Z(e,[[-.45,0,.1],[.45,0,.1],[0,-1.7,.1]],[0,0,1]),e}function Hf(t){let n=matchMedia(`(prefers-reduced-motion: reduce)`).matches,r=e(9),i=new zo({vertexColors:!0,side:2}),a=(e,n,r)=>{let a=new Ca(e.build(),i,n);return a.frustumCulled=!1,a.receiveShadow=r,t.scene.add(a),a},o=[0,1].map(e=>If.filter(t=>t.kind===e)),s=zf();Rf(s,9,34);let c=[a(s,o[0].length,!0),a(Bf(),o[1].length,!0)],l=[[2735,-2389,60],[1982,-1781,45],[3262,-5318,70],[-194,-2690,55]],u=Array.from({length:22},(e,t)=>({f:l[t%4],rad:40+r()*110,ph:r()*6.28,sp:(.1+r()*.12)*(t%8<4?1:-1),h:r()*40,flap:5+r()*4})),d=a(Vf(),u.length,!1),f=new sr,p=new Rn,m=new G,h=new G,g=new G(0,1,0),_=new G,v=(e,n,r)=>(_.set(e,r,-n).project(t.camera),Math.abs(_.x)<1.1&&Math.abs(_.y)<1.1);function y(e,n=!1){let r=!1;return o.forEach((t,n)=>{t.forEach((t,i)=>{let a=Lf(t,((e/1e3/t.lap+i*.37)%1+1)%1);r||=v(a.x,a.y,0),c[n].setMatrixAt(i,f.compose(m.set(a.x,.95,-a.y),p.setFromAxisAngle(g,a.a-Math.PI/2),h.setScalar(n?1.5:1.35)))}),c[n].instanceMatrix.needsUpdate=!0}),d.visible=t.camera.zoom>1.1,(d.visible||n)&&(u.forEach((t,n)=>{let i=t.ph+e/1e3*t.sp*2,a=t.f[0]+Math.cos(i)*t.rad,o=t.f[1]+Math.sin(i)*t.rad*.7,s=t.f[2]+t.h+Math.sin(i*2)*6,c=Math.sin(e/2300+t.ph)>.2?.5:Math.sin(e/1e3*t.flap+t.ph);r||=v(a,o,s),d.setMatrixAt(n,f.compose(m.set(a,s,-o),p.setFromAxisAngle(g,Math.atan2(Math.cos(i)*.7,-Math.sin(i))+(t.sp<0?Math.PI/2:-Math.PI/2)),h.set(1.7,.4+c*1.3,1.7)))}),d.instanceMatrix.needsUpdate=!0),r}if(y(4e4,!0),n){t.addMover(()=>{let e=t.camera.zoom>1.1,n=d.visible!==e;return d.visible=e,n});return}let b=0;t.addMover(e=>e-b<60?!1:(b=e,y(e)))}function Uf(e,t){let n=atob(e),r=[],i=e=>n.charCodeAt(e);for(let e=0;e+8<=n.length;e+=8)r.push({x:t[0]+(i(e)+i(e+1)*256)/65535*(t[2]-t[0]),y:t[1]+(i(e+2)+i(e+3)*256)/65535*(t[3]-t[1]),w:i(e+4)/4,d:i(e+5)/4,a:i(e+6)/256*Math.PI,kind:i(e+7)});return r}var Wf=e=>[[-e,-e,e,-e,e,e,-e,e]],Gf=(e,t,n=.57,r=.95,i=1.62)=>{e.color(Y,0).walls(Wf(.5),0,1);for(let t of[-1,1])Z(e,[[t*.5,-.5,1],[t*.5,.5,1],[t*.5,0,i-.06]],[t,0,0]);e.color(Id,7);for(let t of[-1,1])Z(e,[[-.54,t*n,r],[.54,t*n,r],[.54,0,i],[-.54,0,i]],[0,t,1]);if(e.color(Ld,8),t)for(let t of[-1,1])for(let a of[-1,1])Z(e,[[t*.54,a*n,r],[t*.54,0,i],[t*.54,0,i-.11],[t*.54,a*n,r-.11]],[t,0,0])},Kf=X(e=>Gf(e,!0),void 0,e=>Gf(e,!1)),qf=X(e=>Gf(e,!1)),Jf=X(e=>{e.color(Y,0).walls(Wf(.5),0,1),e.color(Id,7);for(let t of[-1,1])Z(e,[[-.56,t*.57,.95],[.56,t*.57,.95],[.22,0,1.56],[-.22,0,1.56]],[0,t,1]);for(let t of[-1,1])Z(e,[[t*.56,-.57,.95],[t*.56,.57,.95],[t*.22,0,1.56]],[t,0,1])}),Yf=X(e=>{e.color(Y,0).walls(Wf(.5),0,1),e.color(Ld,8).walls(Wf(.53),.9,1.04).flat(Wf(.53),1.04),e.color(Id,7).flat(Wf(.46),1.06)},void 0,e=>{e.color(Y,0).walls(Wf(.5),0,1).color(Ld,8).flat(Wf(.53),1.04).color(Id,7).flat(Wf(.46),1.06)}),Xf=e=>{e.color(Id,7),Z(e,[[-.55,0,1.5],[.55,0,1.5],[.55,1.1,1],[-.55,1.1,1]],[0,1,1])},Zf=X(e=>{e.color(Y,8).walls([[-.5,0,.5,0,.5,1,-.5,1]],0,1),Xf(e)},e=>Xf(e),null),Qf=X(e=>{e.color(Y,0).walls(Wf(.5),0,1),e.color(Id,7);for(let[t,n]of[[1,0],[-1,0],[0,1],[0,-1]])Z(e,[[t*.58+n*.58,n*.58+t*.58,.98],[t*.58-n*.58,n*.58-t*.58,.98],[0,0,2.1]],[t,n,.4])}),$f=X(e=>{e.color(Y,8);for(let t of[-.4,.4])for(let n of[-.4,.4])e.box(t,n,.03,.03,0,.8);e.color(Id,8).box(0,0,1,1,.8,1)}),ep=X(e=>{e.color(Y,1).flat(Wf(.5),0)}),tp=X(e=>{e.color(Y,2).flat(Wf(.5),0)}),np=X(e=>{e.color(Y,8).prism(0,0,1,0,.94,14).color(Id,8).prism(0,0,1,.94,1,14,.94)},void 0,e=>{e.color(Y,8).prism(0,0,1,0,.94,8).color(Id,8).prism(0,0,1,.94,1,8,.94)}),rp=[0xf5ead2,0xfaf5ea,0xe9dcc0,0xdde3dc,0xcfdbe0,0xf0d9b8,0xe3c9a8,0xd9b79a,0xc98f75,0xb7c4b0,0xead2c4,0xf2e2a9],ip=[0xb8705a,0xc48368,0xa9614f,0xd1a184,0xe0cdb0,0xcbb59a],ap=[0xa0705a,9072216,7766154,8419183,9921618,9731168,6714234,9211780,0xa8826a,7233366],op=[0xb4c795,0xa9c08a,0xbfcb9c],sp=822|n,cp=(e,t)=>(Math.imul(Math.floor(e/150)*73856093^Math.floor(t/150)*19349663,0x9e3779b1)>>>0)/4294967296;function lp(e){return e()<.07?Q(e,mf):Q(e,pf)}function up(e,t,n,r,i=1,a=3.2){let o=a>3.5&&t()<.3?2:Math.floor(t()*a),s=i*(.8+t()*1.1);e.add(df[Math.min(3,o)],n,r,.5,t()*6,s,s,s*(.9+t()*.25),lp(t))}function*dp(t,r,a,o){let s=e(41),c=Uf(t.small??``,t.meta.box),{homes:l,ground:u,plant:d}=a;for(let e of c)r.box(e.x,e.y,e.w+2,e.d+2,e.a,512);let f=0;for(let e of c){if(f++%400==399&&(yield),r.get(e.x,e.y)&4&&!t.islands.some(t=>i(e.x,e.y,t)))continue;let c=e.w*e.d,p=cp(e.x,e.y),m=ye(e.x,e.y)&&e.kind!==5,h=0,g=99;for(let t=0;t<4;t++){let n=(t%2?e.d:e.w)/2,i=Math.cos(e.a+t*Math.PI/2),a=Math.sin(e.a+t*Math.PI/2);for(let o=2;o<30;o+=4)if(r.get(e.x+i*(n+o),e.y+a*(n+o))&1){o<g&&(g=o,h=t);break}}if(e.kind===5){l.add($f,e.x,e.y,.5,e.a,e.w,e.d,7,0xd9d3c6,Q(s,[0xfaf5ea,0xc8553d,4157327,6130278]));continue}if(e.kind===3){l.add(np,e.x,e.y,0,0,e.w/2,e.w/2,9,0xe9e4d8,0xd2ccbf);continue}if(e.kind===4){let t=Q(s,[0xf7f1e3,0xc48368,0xd9c7a8]),n=Q(s,[7306118,9071186]);l.add(Kf,e.x,e.y,0,e.a,e.w,e.d,9.5,t,n,0xfaf5ea);let r=e.w/2-2,i=h===2?-1:1;l.add(Qf,e.x+Math.cos(e.a)*r*i,e.y+Math.sin(e.a)*r*i,0,e.a,5.2,5.2,19,t,n);continue}if(!r.free(e.x,e.y,e.w+2,e.d+2,e.a,2048))continue;let _=!m&&!(r.get(e.x,e.y)&296);if(_){let t=Math.floor(p*3),i=h%2?1:0,a=e.w+(i?9:24),o=e.d+(i?24:9),s=r.free(e.x,e.y,a,o,e.a,n);u.add(ep,e.x,e.y,.26+t*.05,e.a,s?a:e.w+2,s?o:e.d+2,1,op[t])}if(e.kind===1){s()<.5?l.add(qf,e.x,e.y,0,e.a,e.w,e.d,3.4,Q(s,rp),Q(s,ap),0xf5ead2):l.add(Yf,e.x,e.y,0,e.a,e.w,e.d,3.6,Q(s,rp),0xcfc7b8,0xe9dfca);continue}if(m||e.kind===2||e.w/e.d>2.7||c>215){let t=s()<.6,n=m?6+s()*4:7.5+s()*4.5;l.add(Yf,e.x,e.y,0,e.a,e.w,e.d,n,t?Q(s,ip):Q(s,rp),Q(s,[0xd8d0c2,0xc9c2b6,0xe4dccb,0xb9b3aa]),0xf2e8d6);for(let t=0;t<2;t++)a.fine.add(Ef,e.x+(s()-.5)*e.w*.6,e.y+(s()-.5)*e.d*.4,n+.3,e.a,2,1.6,1.5,0xdad7cf);continue}let v=5.2+(c>80?1.8:.4)+s()*1.8,y=Q(s,p<.25?ip:rp),b=ap[Math.floor(p*7.3%1*5+s()*6)%ap.length],x=s(),S=e.w/e.d<1.25&&s()<.5?Math.PI/2:0,C=S?e.d:e.w,w=S?e.w:e.d;if(l.add(x<.36?Kf:x<.66?qf:x<.9?Jf:Yf,e.x,e.y,0,e.a+S,C,w,x<.9?v:v+1.5,y,b,0xfaf5ea),x<.5&&s()<.4){let t=(s()-.5)*C*.6,n=Math.cos(e.a+S),r=Math.sin(e.a+S);l.add(Df,e.x+n*t,e.y+r*t,v,e.a,1.1,1.1,v*.75,0xa9614f)}if(g<30){let t=e.a+h*Math.PI/2,n=(h%2?e.d:e.w)/2,i=h%2?e.w:e.d,a=Math.cos(t),c=Math.sin(t);if(s()<.45&&l.add(Zf,e.x+a*n,e.y+c*n,0,t-Math.PI/2,i*(.4+s()*.45),2.2,2.6,0xf5ead2,b),_){let l=i/2+1.6,d=e.x+a*(n+g/2)-c*l,f=e.y+c*(n+g/2)+a*l;!(r.get(d,f)&514)&&r.free(d,f,g+n,3,t,2048)&&(u.add(tp,d,f,.45,t,g+n,2.8,1,0xe2d8c6),s()<.3&&o.add(d,f,.5,t+1.571,1,.99,s()))}}if(!_)continue;let T=e.a+h*Math.PI/2+Math.PI,E=(h%2?e.d:e.w)/2;for(let t=0;t<2;t++){if(s()<.68)continue;let t=E+4+s()*7,n=(s()-.5)*14,i=e.x+Math.cos(T)*t-Math.sin(T)*n,a=e.y+Math.sin(T)*t+Math.cos(T)*n;r.get(i,a)&(sp|1)||(r.box(i,a,4,4,0,512),s()<.7?up(d,s,i,a,.85):d.add(ff,i,a,.3,s()*6,1.1,1.1,1,lp(s)))}if(s()<.02)u.add(tp,e.x+Math.cos(T)*(E+6),e.y+Math.sin(T)*(E+6),.5,e.a,7,4,1,8176852);else if(s()<.16){let t=E+5;d.add(Df,e.x+Math.cos(T)*t,e.y+Math.sin(T)*t,0,T+1.571,10,1.1,1.3,8363878)}}t.tanks?.forEach((e,t,n)=>{t%3==0&&l.add(np,n[t],n[t+1],0,0,n[t+2],n[t+2],11,0xe9e4d8,0xd2ccbf)})}function fp(e,t,n,r,i,a,o){let{homes:s,ground:c,plant:l}=t,u=cp(n,r),d=Math.cos(i),f=Math.sin(i),p=(e,t)=>[n+e*d-t*f,r+e*f+t*d],m=Math.min(a-4,10+e()*5),h=8+e()*3,g=5.2+e()*1.8,_=Q(e,u<.25?ip:rp),v=ap[Math.floor(u*7.3%1*5+e()*6)%ap.length],y=e();c.add(ep,n,r,.3+Math.floor(u*3)*.05,i,a,o,1,op[Math.floor(u*3)]);let[b,x]=p((e()-.5)*2,-o*.08);s.add(y<.45?Kf:y<.75?qf:Jf,b,x,0,i,m,h,g,_,v,0xfaf5ea),e()<.45&&s.add(Zf,b+h/2*f,x-h/2*d,0,i,m*.6,2.2,2.6,0xf5ead2,v);for(let t of[o*.36,-o*.38])e()<.6&&up(l,e,...p((e()-.5)*(a-4),t),.85)}function pp(t,n,r,i,a){let o=e(77),{ground:s,plant:c}=r,l=(e,t,r)=>[14,20].some(i=>(n.get(e-Math.sin(r)*i,t+Math.cos(r)*i)|n.get(e+Math.sin(r)*i,t-Math.cos(r)*i))&514);for(let e of[`minor`,`mid`])for(let r of t.roads[e]){if(r.b||r.w<6)continue;let t=r.w*1.15/2;for(let d of[-1,1]){for(let e of u(r.p,20,d*(t+1.7)))n.get(e.x,e.y)&286||!n.free(e.x,e.y,21,3,e.a,2048)||!l(e.x,e.y,e.a)||s.add(tp,e.x,e.y,.6,e.a,20.4,2.2,1,0xf1e8d6);for(let e of u(r.p,17,d*(t+3.4)))o()<.5&&o()<a&&!ye(e.x,e.y)&&l(e.x,e.y,e.a)&&!(n.get(e.x,e.y)&(sp|9))&&(n.box(e.x,e.y,5,5,0,512),up(c,o,e.x,e.y,.95,2.1));if(r.w<9&&!(n.get(r.p[0],r.p[1])&8))for(let a of u(r.p,46,d*(t-1.35),34))l(a.x,a.y,a.a)&&n.free(a.x,a.y,40,3,a.a,2048)&&i.add(a.x,a.y,1.1,a.a,5,e===`mid`?.3:.55,o(),!0)}}}function mp(t,n,r){let a=e(64),{ground:o}=r,s=(e,t,n,r,i,a,s,c)=>o.add(e,t,n,.6+r*.06,i,a,s,1,c);for(let e of t.green){let t=Math.abs(c(e[0])),r=l(e[0]);if(t<5200||t>9e4||r.d<62||n.get(r.x,r.y)&8||![60,110,160].some(e=>[0,1.57,3.14,4.71].some(t=>n.get(r.x+Math.cos(t)*e,r.y+Math.sin(t)*e)&512))||!n.free(r.x,r.y,70,62,r.a,sp|129))continue;let o=Math.cos(r.a),u=Math.sin(r.a),d=(e,t)=>[r.x+e*o-t*u,r.y+e*u+t*o];if([[0,0],[28,24],[28,-40],[-42,24],[-42,-40]].every(([t,n])=>i(...d(t,n),e))){s(hp,...d(-8,-8),1,0,34,34,0x9fb072),s(ep,...d(-16,-16),2,r.a,27,27,0xd9b98a),s(ep,...d(-13,-13),3,r.a,16,16,0x9fb072);for(let[e,t]of[[-5,-13],[-13,-5]])s(ep,...d(e*1.2-8,t*1.2-8),4,r.a,e>t?46:.5,e>t?.5:46,0xfdfaf2);if(n.box(r.x-8*o+8*u,r.y-8*u-8*o,72,72,r.a,512),r.w>130&&a()<.8)for(let e of[0,1]){let[t,i]=d(56+e*17,0);n.free(t,i,15,28,r.a,sp|1)&&(s(ep,t,i,1,r.a,15,28,0xb5795c),s(ep,t,i,2,r.a,11,24,7315376),s(ep,t,i,3,r.a,11,.4,0xfdfaf2),n.box(t,i,18,30,r.a,512))}}}}var hp=X(e=>{e.color(Y,1).disc(0,0,1,0,24)});function gp(t,n,r,a,o){let s=e(5),{plant:c}=a,[u,d,f,p]=t.meta.box,m=(e,t)=>Math.sin(e/61+1.7*Math.sin(t/83))+Math.sin(t/47-1.3*Math.sin(e/71)),h=Ce(t),g=(e,n)=>h(e,n)||(t.terminals??[]).some(t=>i(e,n,[t.p]));for(let e of t.islands)if(e[0][0]<1500&&e[0].length>200){let t=l(e[0]),r=Math.hypot(t.w,t.d)/2;for(let a=t.x-r;a<t.x+r;a+=22)for(let l=t.y-r;l<t.y+r;l+=22){let t=a+(s()-.5)*20,r=l+(s()-.5)*20,u=m(t*.5,r*.5);s()<(u>.5?.55:u>-.5?.16:.03)*o&&i(t,r,e)&&Math.hypot(t+100,r+2918)>40&&!(n.get(t,r)&3)&&up(c,s,t,r,1.15,4)}}for(let e=u+5;e<f;e+=13)for(let t=d+5;t<p;t+=13){if(n.get(e,t)&(sp|1))continue;let i=e+(s()-.5)*11,a=t+(s()-.5)*11,l=n.get(i,a),u=s();if(u>.7||!(l&200)&&g(i,a)||l&(sp|1)||r.get(i,a)&1024)continue;let d=m(i,a);if(!(l&128||g(i,a))){if(l&64){let e=m(i*.23+40,a*.23),t=d*.45+e*.75;u<(t>.3?.68:t>-.25?.22:.035)*o&&up(c,s,i,a,1.3,4)}else l&8?u<(d>.5?.5:d>-.6?.2:.07)*o&&up(c,s,i,a,1.15,4):u<(d>.9?.14:.02)*o&&up(c,s,i,a,.95,3.2)}}}var _p=(e,t,n)=>{let r=new ma(new Uint8Array([e,t,n,255]),1,1);return r.needsUpdate=!0,r},vp=256;function yp(e,t,n){let r=new Float32Array(vp*vp),i=()=>(n=n*1664525+0x3c6ef35f>>>0,n/4294967296);for(let n=0,a=e,o=1;n<t;n++,a*=2,o*=.55){let e=Float32Array.from({length:a*a},i),t=a/vp;for(let n=0;n<vp;n++){let i=n*t,s=Math.floor(i),c=i-s,l=c*c*(3-2*c),u=s%a*a,d=(s+1)%a*a;for(let i=0;i<vp;i++){let s=i*t,c=Math.floor(s),f=s-c,p=f*f*(3-2*f),m=(c+1)%a,h=e[u+c]+(e[u+m]-e[u+c])*p,g=e[d+c]+(e[d+m]-e[d+c])*p;r[n*vp+i]+=(h+(g-h)*l)*o}}}let a=1/0,o=-1/0;for(let e of r)e<a&&(a=e),e>o&&(o=e);for(let e=0;e<r.length;e++)r[e]=(r[e]-a)/(o-a);return r}function bp(){let e=[yp(4,6,11),yp(12,4,29),yp(64,2,47)],t=new Uint8Array(vp*vp*4).fill(255);for(let n=0;n<vp*vp;n++)for(let r=0;r<3;r++)t[4*n+r]=Math.round(e[r][n]*255);let n=new ma(t,vp,vp);return n.wrapS=n.wrapT=Oe,n.magFilter=z,n.minFilter=Me,n.generateMipmaps=!0,n.anisotropy=4,n.needsUpdate=!0,n}var xp={uNight:{value:0},uGlow:{value:0},uGlowMap:{value:_p(0,0,0)},uShade:{value:_p(255,255,255)},uTown:{value:_p(255,0,0)},uDepth:{value:_p(255,255,255)},uBox:{value:new nr(0,0,1,1)},uTime:{value:0},uTide:{value:.5},uSunDir:{value:new G(0,1,0)},uSunColor:{value:new q(1,1,1)},uSky:{value:new q(1,1,1)},uFog:{value:new q(0,0,0)},uNoise:{value:bp()}},Sp=24 .toFixed(1),Cp=`
float inside(vec2 p) {
  vec2 h = (uBox.zw - uBox.xy) * 0.5, q = abs(vec2(p.x, -p.y) - (uBox.xy + uBox.zw) * 0.5) - h + 600.0;
  return 600.0 - length(max(q, 0.0)) - min(max(q.x, q.y), 0.0);
}
float dither() { return fract(52.9829189 * fract(dot(gl_FragCoord.xy, vec2(0.06711056, 0.00583715)))) - 0.5; }
float edge(vec2 p) {
  // A slow wobble, so the rim does not look ruled.
  float d = inside(p) + (textureLod(uNoise, p / 4300.0, 0.0).r - 0.5) * 120.0;
  return 1.0 - smoothstep(10.0, 200.0, d);
}
float dark(vec2 p) { return 1.0 - pow(1.0 - edge(p), 2.2); }`,wp=`
// vK is the same at all three corners of a triangle, so it needs no "flat": with that word a phone's graphics layer rewrites every index buffer drawn.
varying vec3 vW; varying vec3 vN; varying vec2 vG; varying float vK;
uniform float uNight, uGlow, uTime, uTide; uniform sampler2D uGlowMap, uShade, uTown, uNoise, uDepth; uniform vec4 uBox;
uniform vec3 uSunDir, uSunColor, uSky, uFog;
// On open water a shadow keeps only a fifth of its depth, so hulls and cranes leave a faint, soft shade, not a dark smudge.
float waterShade(float s) { return abs(vK - 4.0) < 0.5 ? mix(1.0, s, 0.2) : s; }
float h21(vec2 p){ p = fract(p * vec2(0.1031, 0.1237)); p += dot(p, p.yx + 33.33); return fract((p.x + p.y) * p.x); }
// Cover of lines w wide every p along u. Melts to its average once finer than a pixel.
float rule(float u, float p, float w) {
  float f = fwidth(u) + 1e-4, d = abs(fract(u / p + 0.5) - 0.5) * p;
  return mix(clamp((w * 0.5 + f * 0.5 - d) / f, 0.0, 1.0), w / p, smoothstep(0.2, 0.55, f / p));
}
// Cover of the span a..b within each unit cell of u, smoothed by f.
float pane(float u, float a, float b, float f) { float x = fract(u); return smoothstep(a - f, a + f, x) * (1.0 - smoothstep(b - f, b + f, x)); }
vec2 mapUv(vec2 p) { return vec2((p.x - uBox.x) / (uBox.z - uBox.x), (-p.y - uBox.y) / (uBox.w - uBox.y)); }
${Cp}`,Tp=`
int K = int(vK + 0.5);
vec2 P = vW.xz, uvMap = mapUv(P);
vec3 V = vec3(viewMatrix[0][2], viewMatrix[1][2], viewMatrix[2][2]);
bool up = vN.y > 0.5, wall = abs(vN.y) < 0.4;
// Along and across the main runways.
vec2 A = vec2(dot(P, vec2(0.4384, -0.8988)), dot(P, vec2(0.8988, 0.4384)));
float px = max(fwidth(vG.x), fwidth(vG.y));
vec3 broad = texture2D(uNoise, P / 1500.0).rgb, fine = texture2D(uNoise, vG / 46.0).rgb;
vec3 col = diffuseColor.rgb, extra = vec3(0.0);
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
  float depthVal = texture2D(uDepth, uvMap).r;
  // Subtle NOAA tide-driven water tint: low tide warms sandy-teal shallows; high tide deepens harbor blue-teal.
  float tide = clamp(uTide, 0.0, 1.0) - 0.5;
  float deep = smoothstep(0.42 - tide * 0.14, 0.97 - tide * 0.08, depthVal);
  vec3 shallowTint = mix(vec3(1.13, 1.12, 1.03), tide < 0.0 ? vec3(1.24, 1.19, 0.95) : vec3(1.03, 1.09, 1.08), abs(tide) * 2.0);
  vec3 deepTint = mix(vec3(0.74, 0.84, 0.95), tide < 0.0 ? vec3(0.82, 0.88, 0.91) : vec3(0.65, 0.79, 0.98), abs(tide) * 2.0);
  col *= mix(shallowTint, deepTint, deep);
  col *= 0.84 + 0.26 * texture2D(uNoise, P / 2900.0 + 0.2).r;
  // Deeper tone out in the channels, a soft swell of long ripples that fades out before it would shimmer.
  col *= mix(1.0, 0.86, smoothstep(0.55, 1.0, texture2D(uDepth, uvMap).r));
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
diffuseColor.rgb = col;`,Ep=`
if (uGlow > 0.004) {
  // Lamps light the ground, and the lower part of whatever stands in their pool.
  vec3 lamp = textureLod(uGlowMap, mapUv(P + (wall ? vN.xz * 7.0 : vec2(0.0))), 0.0).rgb * step(0.0, inside(P));
  float y = max(vW.y - 1.5, 0.0);
  vec3 lit = diffuseColor.rgb * lamp * uGlow * (up ? exp(-y / 14.0) : 0.85 * exp(-y / 22.0));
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
}
totalEmissiveRadiance += extra;`,Dp=`
vec3 lightSum = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;
reflectedLight.indirectDiffuse += (dot(lightSum, vec3(0.25, 0.6, 0.15)) * vec3(0.66, 0.86, 1.5) - lightSum) * 0.38 * uNight;`,Op=`
float seam = fwidth(vW.y) * 1.5 + 0.5;
if (vW.y > ${Sp} - seam) gl_FragColor.rgb = mix(gl_FragColor.rgb, uFog, dark(P) * (1.0 - 0.8 * smoothstep(0.0, 560.0, vW.y - ${Sp})));
gl_FragColor.rgb += dither() / 255.0;`;function kp(e=!0){let t=new zo({vertexColors:!0});return t.customProgramCacheKey=()=>`paper${e}`,t.onBeforeCompile=t=>{Object.assign(t.uniforms,xp),t.vertexShader=`#undef USE_BATCHING
`+t.vertexShader.replace(`#include <common>`,`#include <common>
attribute float kind; varying vec3 vW; varying vec3 vN; varying vec2 vG; varying float vK;`).replace(`#include <begin_vertex>`,`#include <begin_vertex>
vec4 wp = vec4(position, 1.0); vec3 wn = normal;
#ifdef USE_INSTANCING
wp = instanceMatrix * wp; wn = mat3(instanceMatrix) * wn;
#endif
vW = (modelMatrix * wp).xyz; vN = normalize(mat3(modelMatrix) * wn); vK = kind;
// Pattern coordinates: flat on tops, along and up on walls. Local, so grain travels with moving things.
vG = abs(normal.y) > 0.5 ? position.xz : vec2(dot(position.xz, vec2(-normal.z, normal.x)), position.y);`),t.fragmentShader=t.fragmentShader.replace(`#include <common>`,`#include <common>\n#define WINDOWS ${+!!e}\n${wp}`).replace(`#include <color_fragment>`,`#include <color_fragment>\n${Tp}`).replace(`#include <emissivemap_fragment>`,`#include <emissivemap_fragment>\n${Ep}`).replace(`#include <lights_fragment_begin>`,$s.lights_fragment_begin.replace(`directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ]`,`directLight.color *= ( directLight.visible && receiveShadow ) ? waterShade( getShadow( directionalShadowMap[ i ]`).replace(`vDirectionalShadowCoord[ i ] ) : 1.0;`,`vDirectionalShadowCoord[ i ] ) ) : 1.0;`)).replace(`#include <lights_fragment_end>`,`#include <lights_fragment_end>\n${Dp}`).replace(`#include <opaque_fragment>`,`#include <opaque_fragment>\n${Op}`)},t}var Ap=2.95,jp=6.8,Mp=5.6,Np=[[.12,0],[.8,1],[1.3,2],[1.7,3]],Pp=[3,0,2,1],Fp=class{spot=[];size=[];count=0;add(e,t,n,r,i,a,o,s=!1){this.count+=i*a,this.spot.push(e,t,n,r),this.size.push(i*(s?jp:Ap)/2,(s?2.9:Mp)/2,(Math.round(o*997)+1+a*.999)*(s?-1:1))}build(){let e=(e,t)=>new Si(new Float32Array(Pp.map(e=>Np[e]).flatMap(e=>[[-1,-1],[1,-1],[1,1],[-1,1]].flatMap(([n,r])=>t(n,r,e)))),e),t={position:e(3,(e,t,n)=>[e,n[0],t]),normal:e(3,()=>[0,1,0]),color:e(3,()=>[1,1,1]),kind:e(1,()=>[8]),lay:e(1,(e,t,n)=>[n[1]])},n=new Si(new Uint16Array(Np.flatMap((e,t)=>[0,1,2,0,2,3].map(e=>e+4*t))),1),r=Ip(),i=new Map,{spot:a,size:o}=this;for(let e=0;e<a.length/4;e++){let t=Math.floor(a[4*e]/1700)*8+Math.floor(a[4*e+1]/2e3),n=i.get(t);n||i.set(t,n=[]),n.push(e)}return[...i.values()].map(e=>{let i=new Es,s=new ki;for(let[e,n]of Object.entries(t))i.setAttribute(e,n);i.setIndex(n),i.setAttribute(`spot`,new ha(new Float32Array(e.flatMap(e=>a.slice(4*e,4*e+4))),4)),i.setAttribute(`size`,new ha(new Float32Array(e.flatMap(e=>o.slice(3*e,3*e+3))),3)),i.instanceCount=e.length,i.boundingSphere=s.setFromPoints(e.map(e=>new G(a[4*e],a[4*e+2],-a[4*e+1]))),s.radius+=60;let c=new da(i,r);return c.receiveShadow=!0,c})}};function Ip(){let e=kp(!1),t=e.onBeforeCompile;return e.customProgramCacheKey=()=>`rows`,e.onBeforeCompile=(n,r)=>{t.call(e,n,r),n.vertexShader=n.vertexShader.replace(`#include <common>`,`#include <common>
attribute vec4 spot; attribute vec3 size; attribute float lay; varying vec3 vRow; varying float vLay;`).replace(`#include <begin_vertex>`,`float ca = cos(spot.w), sa = sin(spot.w); vec2 at = position.xz * size.xy;
vec3 here = vec3(spot.x + at.x * ca - at.y * sa, spot.z + position.y, -(spot.y + at.x * sa + at.y * ca));
vRow = vec3(at.x + size.x, at.y, size.z); vLay = lay;
#include <begin_vertex>
transformed = here;`).replace(`vec4(position, 1.0)`,`vec4(here, 1.0)`).replace(`? position.xz`,`? here.xz`),n.fragmentShader=n.fragmentShader.replace(`#include <common>`,`#include <common>
varying vec3 vRow; varying float vLay;
float carHash(vec2 p){ p = fract(p * vec2(0.1731, 0.3137)); p += dot(p, p.yx + 23.19); return fract((p.x + p.y) * p.x); }`).replace(`#include <map_fragment>`,`{
  // Far away, several stalls share one color, so the rows do not sparkle.
  bool curb = vRow.z < 0.0; float z = abs(vRow.z), pitch = curb ? ${jp.toFixed(2)} : ${Ap.toFixed(2)};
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
}`)},e}function Lp(e,t,n,r,i,a){let o=l(t[0]),s=Math.cos(o.a),c=Math.sin(o.a);for(let t=-o.d/2+Mp/2+1,l=0;t<o.d/2-Mp/2;t+=l%2?12:5.8999999999999995,l++){let l=0,u=0;for(let d=-o.w/2+1;d<o.w/2+Ap;d+=Ap){let f=e=>r(o.x+d*s-(t+e)*c,o.y+d*c+(t+e)*s);if(d<o.w/2-1&&f(-2.8)&&f(Mp/2)&&l<34)l||(u=d),l++;else{if(l>2){let r=u+(l-1)*Ap/2,d=Math.max(.12,Math.min(.97,a+(i()-.5)*.5));e.add(o.x+r*s-t*c,o.y+r*c+t*s,n,o.a,l,d,i())}l=0}}}}function Rp(t,n,r){let a=e(13);for(let e of t.lots)Math.abs(c(e[0]))<500||Lp(r,e,1,(e,t)=>{let r=n.get(e,t);return!!(r&32)&&!(r&263)},a,ye(e[0][0],e[0][1],200)?.74:.35+a()*.45);for(let e of t.buildings)e.k===`parking`&&Math.abs(c(e.p[0]))>1500&&Lp(r,e.p,e.h*1.5+.1,(t,n)=>i(t,n,e.p)&&s(t,n,e.p)>2.5,a,.6)}function zp(e){let t=e.buildings.filter(e=>e.k===`terminal`).map(e=>e.p),n=[],r=(e,n)=>Math.min(...t.map(t=>s(e,n,t)));for(let t of e.stands){let e=t.length;if(e<4||Math.hypot(t[0]-t[e-2],t[1]-t[e-1])<12)continue;let i=r(t[0],t[1]),a=r(t[e-2],t[e-1]),o=i<a,s=Math.min(i,a);if(s>62)continue;let[c,l,u,d]=o?[t[0],t[1],t[2],t[3]]:[t[e-2],t[e-1],t[e-4],t[e-3]],f=Math.hypot(c-u,l-d)||1;n.push({x:c,y:l,ux:(c-u)/f,uy:(l-d)/f,gap:s})}return n}function Bp(e,t,n,r=0){let i=t-e.x,a=n-e.y,o=i*e.ux+a*e.uy,s=Math.abs(i*-e.uy+a*e.ux);return o<5+r&&o>-48-r&&s<(o>-9+r?3.4:19.5)+r}var Vp=(e,t,n)=>{e.color(3092787,8).box(0,0,t,n,0,.6)},Hp=4016724,Up=(e,t,n,r,i)=>{e.color(Hp,8),Z(e,[[-t,n,r],[t,n,r],[t,n,i],[-t,n,i]],[0,1,0])},Wp=X(e=>{Vp(e,2,3.4),e.color(Y,8).box(0,0,1.9,3.8,.5,1.2),e.color(Hp,8).walls([[-.8,-1.4,.8,-1.4,.8,-.2,-.8,-.2]],1.2,1.95),e.color(Y,8).flat([[-.86,-1.46,.86,-1.46,.86,-.14,-.86,-.14]],1.95)}),Gp=X(e=>{Vp(e,1.4,2.6),e.color(0xc9ccca,8).box(0,0,1.8,3.2,.6,1),e.color(Y,8).box(0,0,1.6,2.9,1,2.2)}),Kp=X(e=>{e.color(7239031,8).box(0,0,2.6,3.6,.4,.8),e.color(Y,8).box(0,0,2.2,3,.8,2.5)}),qp=X(e=>{Vp(e,1.8,4),e.color(Y,8).box(.1,0,2,5,.6,1.1),e.color(3816768,8),Z(e,[[-.7,-3.6,.9],[.5,-3.6,.9],[.5,4.2,3.2],[-.7,4.2,3.2]],[0,-1,2]),e.color(0xd9d3c6,8);for(let t of[-.72,.52])Z(e,[[t,-3.6,.5],[t,-3.6,1.1],[t,4.2,3.4],[t,4.2,2.8]],[Math.sign(t),0,0])}),Jp=X(e=>{Vp(e,2.2,8.4),e.color(0xeef0ec,8);for(let t=0;t<6;t++){let n=t/6*3.1416,r=(t+1)/6*3.1416;Z(e,[[1.3*Math.cos(n),-4.4,1.9+1.3*Math.sin(n)],[1.3*Math.cos(n),2.4,1.9+1.3*Math.sin(n)],[1.3*Math.cos(r),2.4,1.9+1.3*Math.sin(r)],[1.3*Math.cos(r),-4.4,1.9+1.3*Math.sin(r)]],[Math.cos((n+r)/2),0,Math.sin((n+r)/2)])}e.box(0,-1,2.5,6.8,.7,1.9).color(Y,8).box(0,3.6,2.4,2,.6,2.9),Up(e,1.05,4.62,1.8,2.7)}),Yp=X(e=>{Vp(e,2.2,8),e.color(Y,8).box(0,3.3,2.4,1.8,.6,2.6),Up(e,1.05,4.22,1.6,2.4),e.color(0xf6f3ea,8).box(0,-1,2.6,6,2.4,5),e.color(9278100,8).box(0,-1,.4,5.4,.7,2.4).box(0,2.4,2,1.4,2.4,2.6)}),Xp=X(e=>yf(e,Y)),Zp=X(e=>{e.color(0xe8641f,8).prism(0,0,.45,0,1.1,4,.08)},null),Qp=X(e=>{Vp(e,2.4,7.4),e.color(0xc8352b,8).box(0,0,2.6,8.6,.6,2.6),Up(e,1.15,4.32,1.6,2.45),e.color(0xf6f3ea,8).box(0,-.6,2.3,6.6,2.6,3).color(9278100,8).box(0,-.4,.9,8,3,3.5)}),$p=X(e=>{e.color(Y,2).flat([[-.5,-.5,.5,-.5,.5,.5,-.5,.5]],0)}),em=X(e=>{e.color(0xb5b9b8,8).prism(0,0,.5,0,34,5,.25),e.color(0xe9e4d8,8).box(0,0,6,1.2,33,34.2).box(0,0,1.2,6,33.2,34)}),tm=[0xf2c230,0xf6f3ea,4155020,0xe8a23c,0xdfe0dd];function nm(t,n,r,o){let l=e(505),{ground:d}=r,f=r.fine,p=zp(t),m=t.buildings.filter(e=>e.k===`terminal`).map(e=>e.p),h=[],g=am(t,n),_=(e,r,o)=>rm(n,e,r)&&!p.some(t=>Math.abs(t.x-e)<60&&Math.abs(t.y-r)<60&&Bp(t,e,r,o*.75))&&!t.bridges.some(t=>Math.abs(t[0]-e)<90&&Math.abs(t[1]-r)<90&&a(e,r,t).d<o+2.6)&&!g.some(t=>Math.abs(t[0]-e)<900&&a(e,r,t).d<o+2.4)&&!m.some(t=>i(e,r,t)||s(e,r,t)<o+.8)&&!h.some(t=>Math.hypot(t[0]-e,t[1]-r)<t[2]+o);for(let e of g)d.draw(e[0],e[1],t=>{let n=e.filter((t,n)=>n%6<2||n>e.length-3);t.color(0xc5beb1,2).ribbon(n,5.4,1.29).color(0xf6f1e6,8);for(let e of[-2.7,2.7])t.ribbon(_d(n,e),.45,1.3)});for(let e of p){let t=Math.atan2(e.uy,e.ux)-Math.PI/2,n=(t,n)=>[e.x+e.ux*t-e.uy*n,e.y+e.uy*t+e.ux*n],r=(e,r,i,a,s,c=0)=>{let[u,d]=n(r,i);return l()>o||!_(u,d,s)?!1:(h.push([u,d,s]),f.add(e,u,d,1.15,t+a,1.2,1.2,1.2,c),!0)};d.add($p,...n(1,0),1.34,t,5,.6,1,0xfaf5ea);for(let e of[-1,1])if(l()<.8){let[r,i]=n(-2,e*13);_(r,i,3)&&(d.add($p,r,i,1.31,t,7.4,10,1,0xf3efe4),d.add($p,r,i,1.35,t,6.8,9.4,1,0xb9b7b2))}let i=l()<.5?1:-1;if(l()<.8&&r(Wp,10.5,0,Math.PI,2,0xf6f3ea),l()<.8&&r(qp,-1,i*10,-i*.15,3,Q(l,tm)),l()<.75){let e=i*(13.6+l()*2),t=2+l()*2;if(r(Wp,t+4.5,e,0,2,Q(l,tm)))for(let n=0;n<3;n++)r(Gp,t-n*4.2,e,0,1.7,Q(l,[5208680,4155020,0xb9bec0]))}if(l()<.5&&r(l()<.5?Yp:Xp,1,-i*(11+l()*3),l()<.3?1.571:0,3.2,Q(l,[0xf6f3ea,4155020,0xe8a23c])),l()<.4&&r(Jp,5+l()*4,-i*(17+l()*3),1.571,4,Q(l,[0xc8553d,4155020,0xf2c230])),l()<.6)for(let e=0;e<3;e++)r(Kp,14,-i*(6+e*4.4),0,1.6,Q(l,[0xdfe0dd,0xb9bec0,0xd8cbb0]));for(let e of[-4.4,4.4])r(Zp,4,e,0,.5);for(let e of[-1,1])r(Zp,-12,e*22,0,.5)}for(let e of m)for(let t of u([...e[0],e[0][0],e[0][1]],62,c(e[0])>0?-6:6))_(t.x,t.y,1.4)&&(f.add(em,t.x,t.y,.8,t.a,1),h.push([t.x,t.y,2]));for(let e of t.apron)for(let n of u(e[0],46,c(e[0])>0?9:-9)){if(l()>.5*o||!_(n.x,n.y,6)||t.stands.some(e=>Math.abs(e[0]-n.x)<120&&a(n.x,n.y,e).d<24)||t.taxi.some(e=>a(n.x,n.y,e).d<34))continue;let e=l();if(e<.4)for(let e=0;e<4;e++)f.add(Kp,n.x+Math.cos(n.a)*e*4,n.y+Math.sin(n.a)*e*4,1.1,n.a,1.2,1.2,1.2,Q(l,[0xdfe0dd,0xb9bec0,4155020,0xd8cbb0]));else e<.55?f.add(Qp,n.x,n.y,1.1,n.a,1.2):e<.8?f.add(Xp,n.x,n.y,1.1,n.a,1.2,1.2,1.2,Q(l,tm)):f.add(Jp,n.x,n.y,1.1,n.a,1.2,1.2,1.2,Q(l,[0xc8553d,0xf2c230]))}}var rm=(e,t,n)=>!(e.get(t,n)&7)&&(!!(e.get(t,n)&256)||[[18,0],[-18,0],[0,18],[0,-18]].some(([r,i])=>e.get(t+r,n+i)&256)),im=new WeakMap;function am(e,t){let n=im.get(e);if(n)return n;let r=e.buildings.filter(e=>e.k===`terminal`).map(e=>e.p),a=zp(e),o=[],l=(e,n)=>rm(t,e,n)&&!r.some(t=>i(e,n,t)||s(e,n,t)<5.8)&&!a.some(t=>Math.abs(t.x-e)<60&&Math.abs(t.y-n)<60&&Bp(t,e,n,1.5));for(let e of r){let t=[...e[0],e[0][0],e[0][1]],n=[],r=()=>{if(n.length>18){let e=n;for(let t=0;t<3;t++)e=e.map((t,n)=>n<2||n>=e.length-2?t:(e[n-2]+2*t+e[n+2])/4);o.push(e)}n=[]};for(let i of u(t,5,c(e[0])>0?-8.5:8.5)){if(!l(i.x,i.y)){r();continue}let e=n.length;e&&Math.hypot(i.x-n[e-2],i.y-n[e-1])>16&&r(),n.push(i.x,i.y)}r()}return im.set(e,o),o}var om={type:`change`},sm={type:`start`},cm={type:`end`},lm=new Qi,um=new Gi,dm=Math.cos(70*Ln.DEG2RAD),fm=new G,pm=2*Math.PI,mm={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},hm=1e-6,gm=class extends Js{constructor(e,t=null){super(e,t),this.state=mm.NONE,this.target=new G,this.cursor=new G,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.keyRotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:`ArrowLeft`,UP:`ArrowUp`,RIGHT:`ArrowRight`,BOTTOM:`ArrowDown`},this.mouseButtons={LEFT:De.ROTATE,MIDDLE:De.DOLLY,RIGHT:De.PAN},this.touches={ONE:F.ROTATE,TWO:F.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._cursorStyle=`auto`,this._domElementKeyEvents=null,this._lastPosition=new G,this._lastQuaternion=new Rn,this._lastTargetPosition=new G,this._quat=new Rn().setFromUnitVectors(e.up,new G(0,1,0)),this._quatInverse=this._quat.clone().invert(),this._spherical=new qs,this._sphericalDelta=new qs,this._scale=1,this._panOffset=new G,this._rotateStart=new W,this._rotateEnd=new W,this._rotateDelta=new W,this._panStart=new W,this._panEnd=new W,this._panDelta=new W,this._dollyStart=new W,this._dollyEnd=new W,this._dollyDelta=new W,this._dollyDirection=new G,this._mouse=new W,this._performCursorZoom=!1,this._pointers=[],this._pointerPositions={},this._controlActive=!1,this._onPointerMove=vm.bind(this),this._onPointerDown=_m.bind(this),this._onPointerUp=ym.bind(this),this._onContextMenu=Em.bind(this),this._onMouseWheel=Sm.bind(this),this._onKeyDown=Cm.bind(this),this._onTouchStart=wm.bind(this),this._onTouchMove=Tm.bind(this),this._onMouseDown=bm.bind(this),this._onMouseMove=xm.bind(this),this._interceptControlDown=Dm.bind(this),this._interceptControlUp=Om.bind(this),this.domElement!==null&&this.connect(this.domElement),this.update()}set cursorStyle(e){this._cursorStyle=e,e===`grab`?this.domElement.style.cursor=`grab`:this.domElement.style.cursor=`auto`}get cursorStyle(){return this._cursorStyle}connect(e){super.connect(e),this.domElement.addEventListener(`pointerdown`,this._onPointerDown),this.domElement.addEventListener(`pointercancel`,this._onPointerUp),this.domElement.addEventListener(`contextmenu`,this._onContextMenu),this.domElement.addEventListener(`wheel`,this._onMouseWheel,{passive:!1}),this.domElement.ownerDocument.addEventListener(`keydown`,this._interceptControlDown,{passive:!0,capture:!0}),this.domElement.style.touchAction=`none`}disconnect(){this.state=mm.NONE,this.domElement.removeEventListener(`pointerdown`,this._onPointerDown),this.domElement.ownerDocument.removeEventListener(`pointermove`,this._onPointerMove),this.domElement.ownerDocument.removeEventListener(`pointerup`,this._onPointerUp),this.domElement.removeEventListener(`pointercancel`,this._onPointerUp),this.domElement.removeEventListener(`wheel`,this._onMouseWheel),this.domElement.removeEventListener(`contextmenu`,this._onContextMenu),this.stopListenToKeyEvents(),this.domElement.ownerDocument.removeEventListener(`keydown`,this._interceptControlDown,{capture:!0}),this.domElement.ownerDocument.removeEventListener(`keyup`,this._interceptControlUp,{capture:!0}),this._controlActive=!1,this._pointers.length=0,this._pointerPositions={},this.domElement.style.touchAction=``,this.domElement.style.cursor=`auto`}dispose(){this.disconnect()}getPolarAngle(){return this._spherical.phi}getAzimuthalAngle(){return this._spherical.theta}getDistance(){return this.object.position.distanceTo(this.target)}listenToKeyEvents(e){e.addEventListener(`keydown`,this._onKeyDown),this._domElementKeyEvents=e}stopListenToKeyEvents(){this._domElementKeyEvents!==null&&(this._domElementKeyEvents.removeEventListener(`keydown`,this._onKeyDown),this._domElementKeyEvents=null)}saveState(){this.target0.copy(this.target),this.position0.copy(this.object.position),this.zoom0=this.object.zoom}reset(){this.target.copy(this.target0),this.object.position.copy(this.position0),this.object.zoom=this.zoom0,this.object.updateProjectionMatrix(),this.dispatchEvent(om),this.update(),this.state=mm.NONE}pan(e,t){this._pan(e,t),this.update()}dollyIn(e){this._dollyIn(e),this.update()}dollyOut(e){this._dollyOut(e),this.update()}rotateLeft(e){this._rotateLeft(e),this.update()}rotateUp(e){this._rotateUp(e),this.update()}update(e=null){let t=this.object.position;fm.copy(t).sub(this.target),fm.applyQuaternion(this._quat),this._spherical.setFromVector3(fm),this.autoRotate&&this.state===mm.NONE&&this._rotateLeft(this._getAutoRotationAngle(e)),this.enableDamping?(this._spherical.theta+=this._sphericalDelta.theta*this.dampingFactor,this._spherical.phi+=this._sphericalDelta.phi*this.dampingFactor):(this._spherical.theta+=this._sphericalDelta.theta,this._spherical.phi+=this._sphericalDelta.phi);let n=this.minAzimuthAngle,r=this.maxAzimuthAngle;isFinite(n)&&isFinite(r)&&(n<-Math.PI?n+=pm:n>Math.PI&&(n-=pm),r<-Math.PI?r+=pm:r>Math.PI&&(r-=pm),n<=r?this._spherical.theta=Math.max(n,Math.min(r,this._spherical.theta)):this._spherical.theta=this._spherical.theta>(n+r)/2?Math.max(n,this._spherical.theta):Math.min(r,this._spherical.theta)),this._spherical.phi=Math.max(this.minPolarAngle,Math.min(this.maxPolarAngle,this._spherical.phi)),this._spherical.makeSafe(),this.enableDamping===!0?this.target.addScaledVector(this._panOffset,this.dampingFactor):this.target.add(this._panOffset),this.target.sub(this.cursor),this.target.clampLength(this.minTargetRadius,this.maxTargetRadius),this.target.add(this.cursor);let i=!1;if(this.zoomToCursor&&this._performCursorZoom||this.object.isOrthographicCamera)this._spherical.radius=this._clampDistance(this._spherical.radius);else{let e=this._spherical.radius;this._spherical.radius=this._clampDistance(this._spherical.radius*this._scale),i=e!=this._spherical.radius}if(fm.setFromSpherical(this._spherical),fm.applyQuaternion(this._quatInverse),t.copy(this.target).add(fm),this.object.lookAt(this.target),this.enableDamping===!0?(this._sphericalDelta.theta*=1-this.dampingFactor,this._sphericalDelta.phi*=1-this.dampingFactor,this._panOffset.multiplyScalar(1-this.dampingFactor)):(this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0)),this.zoomToCursor&&this._performCursorZoom){let e=null;if(this.object.isPerspectiveCamera){let t=fm.length();e=this._clampDistance(t*this._scale);let n=t-e;this.object.position.addScaledVector(this._dollyDirection,n),this.object.updateMatrixWorld(),i=!!n}else if(this.object.isOrthographicCamera){let t=new G(this._mouse.x,this._mouse.y,0);t.unproject(this.object);let n=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),this.object.updateProjectionMatrix(),i=n!==this.object.zoom;let r=new G(this._mouse.x,this._mouse.y,0);r.unproject(this.object),this.object.position.sub(r).add(t),this.object.updateMatrixWorld(),e=fm.length()}else console.warn(`WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled.`),this.zoomToCursor=!1;e!==null&&(this.screenSpacePanning?this.target.set(0,0,-1).transformDirection(this.object.matrix).multiplyScalar(e).add(this.object.position):(lm.origin.copy(this.object.position),lm.direction.set(0,0,-1).transformDirection(this.object.matrix),Math.abs(this.object.up.dot(lm.direction))<dm?this.object.lookAt(this.target):(um.setFromNormalAndCoplanarPoint(this.object.up,this.target),lm.intersectPlane(um,this.target))))}else if(this.object.isOrthographicCamera){let e=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),e!==this.object.zoom&&(this.object.updateProjectionMatrix(),i=!0)}return this._scale=1,this._performCursorZoom=!1,i||this._lastPosition.distanceToSquared(this.object.position)>hm||8*(1-this._lastQuaternion.dot(this.object.quaternion))>hm||this._lastTargetPosition.distanceToSquared(this.target)>hm?(this.dispatchEvent(om),this._lastPosition.copy(this.object.position),this._lastQuaternion.copy(this.object.quaternion),this._lastTargetPosition.copy(this.target),!0):!1}_getAutoRotationAngle(e){return e===null?pm/60/60*this.autoRotateSpeed:pm/60*this.autoRotateSpeed*e}_getZoomScale(e){let t=Math.abs(e*.01);return .95**(this.zoomSpeed*t)}_rotateLeft(e){this._sphericalDelta.theta-=e}_rotateUp(e){this._sphericalDelta.phi-=e}_panLeft(e,t){fm.setFromMatrixColumn(t,0),fm.multiplyScalar(-e),this._panOffset.add(fm)}_panUp(e,t){this.screenSpacePanning===!0?fm.setFromMatrixColumn(t,1):(fm.setFromMatrixColumn(t,0),fm.crossVectors(this.object.up,fm)),fm.multiplyScalar(e),this._panOffset.add(fm)}_pan(e,t){let n=this.domElement;if(this.object.isPerspectiveCamera){let r=this.object.position;fm.copy(r).sub(this.target);let i=fm.length();i*=Math.tan(this.object.fov/2*Math.PI/180),this._panLeft(2*e*i/n.clientHeight,this.object.matrix),this._panUp(2*t*i/n.clientHeight,this.object.matrix)}else this.object.isOrthographicCamera?(this._panLeft(e*(this.object.right-this.object.left)/this.object.zoom/n.clientWidth,this.object.matrix),this._panUp(t*(this.object.top-this.object.bottom)/this.object.zoom/n.clientHeight,this.object.matrix)):(console.warn(`WARNING: OrbitControls.js encountered an unknown camera type - pan disabled.`),this.enablePan=!1)}_dollyOut(e){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale/=e:(console.warn(`WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled.`),this.enableZoom=!1)}_dollyIn(e){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale*=e:(console.warn(`WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled.`),this.enableZoom=!1)}_updateZoomParameters(e,t){if(!this.zoomToCursor)return;this._performCursorZoom=!0;let n=this.domElement.getBoundingClientRect(),r=e-n.left,i=t-n.top,a=n.width,o=n.height;this._mouse.x=r/a*2-1,this._mouse.y=-(i/o)*2+1,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()}_clampDistance(e){return Math.max(this.minDistance,Math.min(this.maxDistance,e))}_handleMouseDownRotate(e){this._rotateStart.set(e.clientX,e.clientY)}_handleMouseDownDolly(e){this._updateZoomParameters(e.clientX,e.clientY),this._dollyStart.set(e.clientX,e.clientY)}_handleMouseDownPan(e){this._panStart.set(e.clientX,e.clientY)}_handleMouseMoveRotate(e){this._rotateEnd.set(e.clientX,e.clientY),this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let t=this.domElement;this._rotateLeft(pm*this._rotateDelta.x/t.clientHeight),this._rotateUp(pm*this._rotateDelta.y/t.clientHeight),this._rotateStart.copy(this._rotateEnd),this.update()}_handleMouseMoveDolly(e){this._dollyEnd.set(e.clientX,e.clientY),this._dollyDelta.subVectors(this._dollyEnd,this._dollyStart),this._dollyDelta.y>0?this._dollyOut(this._getZoomScale(this._dollyDelta.y)):this._dollyDelta.y<0&&this._dollyIn(this._getZoomScale(this._dollyDelta.y)),this._dollyStart.copy(this._dollyEnd),this.zoomToCursor&&(this._performCursorZoom=!0,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()),this.update()}_handleMouseMovePan(e){this._panEnd.set(e.clientX,e.clientY),this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd),this.update()}_handleMouseWheel(e){this._updateZoomParameters(e.clientX,e.clientY),e.deltaY<0?this._dollyIn(this._getZoomScale(e.deltaY)):e.deltaY>0&&this._dollyOut(this._getZoomScale(e.deltaY)),this.update()}_handleKeyDown(e){let t=!1;switch(e.code){case this.keys.UP:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateUp(pm*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,this.keyPanSpeed),t=!0;break;case this.keys.BOTTOM:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateUp(-pm*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,-this.keyPanSpeed),t=!0;break;case this.keys.LEFT:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateLeft(pm*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(this.keyPanSpeed,0),t=!0;break;case this.keys.RIGHT:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateLeft(-pm*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(-this.keyPanSpeed,0),t=!0}t&&(e.preventDefault(),this.update())}_handleTouchStartRotate(e){if(this._pointers.length===1)this._rotateStart.set(e.pageX,e.pageY);else{let t=this._getSecondPointerPosition(e),n=.5*(e.pageX+t.x),r=.5*(e.pageY+t.y);this._rotateStart.set(n,r)}}_handleTouchStartPan(e){if(this._pointers.length===1)this._panStart.set(e.pageX,e.pageY);else{let t=this._getSecondPointerPosition(e),n=.5*(e.pageX+t.x),r=.5*(e.pageY+t.y);this._panStart.set(n,r)}}_handleTouchStartDolly(e){let t=this._getSecondPointerPosition(e),n=e.pageX-t.x,r=e.pageY-t.y,i=Math.sqrt(n*n+r*r);this._dollyStart.set(0,i)}_handleTouchStartDollyPan(e){this.enableZoom&&this._handleTouchStartDolly(e),this.enablePan&&this._handleTouchStartPan(e)}_handleTouchStartDollyRotate(e){this.enableZoom&&this._handleTouchStartDolly(e),this.enableRotate&&this._handleTouchStartRotate(e)}_handleTouchMoveRotate(e){if(this._pointers.length==1)this._rotateEnd.set(e.pageX,e.pageY);else{let t=this._getSecondPointerPosition(e),n=.5*(e.pageX+t.x),r=.5*(e.pageY+t.y);this._rotateEnd.set(n,r)}this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let t=this.domElement;this._rotateLeft(pm*this._rotateDelta.x/t.clientHeight),this._rotateUp(pm*this._rotateDelta.y/t.clientHeight),this._rotateStart.copy(this._rotateEnd)}_handleTouchMovePan(e){if(this._pointers.length===1)this._panEnd.set(e.pageX,e.pageY);else{let t=this._getSecondPointerPosition(e),n=.5*(e.pageX+t.x),r=.5*(e.pageY+t.y);this._panEnd.set(n,r)}this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd)}_handleTouchMoveDolly(e){let t=this._getSecondPointerPosition(e),n=e.pageX-t.x,r=e.pageY-t.y,i=Math.sqrt(n*n+r*r);this._dollyEnd.set(0,i),this._dollyDelta.set(0,(this._dollyEnd.y/this._dollyStart.y)**+this.zoomSpeed),this._dollyOut(this._dollyDelta.y),this._dollyStart.copy(this._dollyEnd);let a=(e.pageX+t.x)*.5,o=(e.pageY+t.y)*.5;this._updateZoomParameters(a,o)}_handleTouchMoveDollyPan(e){this.enableZoom&&this._handleTouchMoveDolly(e),this.enablePan&&this._handleTouchMovePan(e)}_handleTouchMoveDollyRotate(e){this.enableZoom&&this._handleTouchMoveDolly(e),this.enableRotate&&this._handleTouchMoveRotate(e)}_addPointer(e){this._pointers.push(e.pointerId)}_removePointer(e){delete this._pointerPositions[e.pointerId];for(let t=0;t<this._pointers.length;t++)if(this._pointers[t]==e.pointerId){this._pointers.splice(t,1);return}}_isTrackingPointer(e){for(let t=0;t<this._pointers.length;t++)if(this._pointers[t]==e.pointerId)return!0;return!1}_trackPointer(e){let t=this._pointerPositions[e.pointerId];t===void 0&&(t=new W,this._pointerPositions[e.pointerId]=t),t.set(e.pageX,e.pageY)}_getSecondPointerPosition(e){let t=e.pointerId===this._pointers[0]?this._pointers[1]:this._pointers[0];return this._pointerPositions[t]}_customWheelEvent(e){let t=e.deltaMode,n={clientX:e.clientX,clientY:e.clientY,deltaY:e.deltaY};switch(t){case 1:n.deltaY*=16;break;case 2:n.deltaY*=100}return e.ctrlKey&&!this._controlActive&&(n.deltaY*=10),n}};function _m(e){this.enabled!==!1&&(this._pointers.length===0&&(this.domElement.setPointerCapture(e.pointerId),this.domElement.ownerDocument.addEventListener(`pointermove`,this._onPointerMove),this.domElement.ownerDocument.addEventListener(`pointerup`,this._onPointerUp)),this._isTrackingPointer(e)||(this._addPointer(e),e.pointerType===`touch`?this._onTouchStart(e):this._onMouseDown(e),this._cursorStyle===`grab`&&(this.domElement.style.cursor=`grabbing`)))}function vm(e){this.enabled!==!1&&(e.pointerType===`touch`?this._onTouchMove(e):this._onMouseMove(e))}function ym(e){switch(this._removePointer(e),this._pointers.length){case 0:this.domElement.releasePointerCapture(e.pointerId),this.domElement.ownerDocument.removeEventListener(`pointermove`,this._onPointerMove),this.domElement.ownerDocument.removeEventListener(`pointerup`,this._onPointerUp),this.dispatchEvent(cm),this.state=mm.NONE,this._cursorStyle===`grab`&&(this.domElement.style.cursor=`grab`);break;case 1:let t=this._pointers[0],n=this._pointerPositions[t];this._onTouchStart({pointerId:t,pageX:n.x,pageY:n.y})}}function bm(e){let t;switch(e.button){case 0:t=this.mouseButtons.LEFT;break;case 1:t=this.mouseButtons.MIDDLE;break;case 2:t=this.mouseButtons.RIGHT;break;default:t=-1}switch(t){case De.DOLLY:if(this.enableZoom===!1)return;this._handleMouseDownDolly(e),this.state=mm.DOLLY;break;case De.ROTATE:if(e.ctrlKey||e.metaKey||e.shiftKey){if(this.enablePan===!1)return;this._handleMouseDownPan(e),this.state=mm.PAN}else{if(this.enableRotate===!1)return;this._handleMouseDownRotate(e),this.state=mm.ROTATE}break;case De.PAN:if(e.ctrlKey||e.metaKey||e.shiftKey){if(this.enableRotate===!1)return;this._handleMouseDownRotate(e),this.state=mm.ROTATE}else{if(this.enablePan===!1)return;this._handleMouseDownPan(e),this.state=mm.PAN}break;default:this.state=mm.NONE}this.state!==mm.NONE&&this.dispatchEvent(sm)}function xm(e){switch(this.state){case mm.ROTATE:if(this.enableRotate===!1)return;this._handleMouseMoveRotate(e);break;case mm.DOLLY:if(this.enableZoom===!1)return;this._handleMouseMoveDolly(e);break;case mm.PAN:if(this.enablePan===!1)return;this._handleMouseMovePan(e)}}function Sm(e){this.enabled!==!1&&this.enableZoom!==!1&&this.state===mm.NONE&&(e.preventDefault(),this.dispatchEvent(sm),this._handleMouseWheel(this._customWheelEvent(e)),this.dispatchEvent(cm))}function Cm(e){this.enabled!==!1&&this._handleKeyDown(e)}function wm(e){switch(this._trackPointer(e),this._pointers.length){case 1:switch(this.touches.ONE){case F.ROTATE:if(this.enableRotate===!1){this.state=mm.NONE;break}this._handleTouchStartRotate(e),this.state=mm.TOUCH_ROTATE;break;case F.PAN:if(this.enablePan===!1){this.state=mm.NONE;break}this._handleTouchStartPan(e),this.state=mm.TOUCH_PAN;break;default:this.state=mm.NONE}break;case 2:switch(this.touches.TWO){case F.DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchStartDollyPan(e),this.state=mm.TOUCH_DOLLY_PAN;break;case F.DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchStartDollyRotate(e),this.state=mm.TOUCH_DOLLY_ROTATE;break;default:this.state=mm.NONE}break;default:this.state=mm.NONE}this.state!==mm.NONE&&this.dispatchEvent(sm)}function Tm(e){switch(this._trackPointer(e),this.state){case mm.TOUCH_ROTATE:if(this.enableRotate===!1)return;this._handleTouchMoveRotate(e),this.update();break;case mm.TOUCH_PAN:if(this.enablePan===!1)return;this._handleTouchMovePan(e),this.update();break;case mm.TOUCH_DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchMoveDollyPan(e),this.update();break;case mm.TOUCH_DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchMoveDollyRotate(e),this.update();break;default:this.state=mm.NONE}}function Em(e){this.enabled!==!1&&e.preventDefault()}function Dm(e){e.key===`Control`&&(this._controlActive=!0,this.domElement.ownerDocument.addEventListener(`keyup`,this._interceptControlUp,{passive:!0,capture:!0}))}function Om(e){e.key===`Control`&&(this._controlActive=!1,this.domElement.ownerDocument.removeEventListener(`keyup`,this._interceptControlUp,{passive:!0,capture:!0}))}var km=new Gi,Am=new Ws,jm=new W,Mm=new G,Nm=class extends gm{constructor(e,t){super(e,t),this.screenSpacePanning=!1,this.mouseButtons={LEFT:De.PAN,MIDDLE:De.DOLLY,RIGHT:De.ROTATE},this.touches={ONE:F.PAN,TWO:F.DOLLY_ROTATE},this._panWorldStart=new G}_handleMouseDownPan(e){if(super._handleMouseDownPan(e),this._panOffset.set(0,0,0),this.screenSpacePanning===!0)return;km.setFromNormalAndCoplanarPoint(this.object.up,this.target);let t=this.domElement.getBoundingClientRect();jm.x=(e.clientX-t.left)/t.width*2-1,jm.y=-((e.clientY-t.top)/t.height)*2+1,Am.setFromCamera(jm,this.object),Am.ray.intersectPlane(km,this._panWorldStart)}_handleMouseMovePan(e){if(this.screenSpacePanning===!0){super._handleMouseMovePan(e);return}let t=this.domElement.getBoundingClientRect();jm.x=(e.clientX-t.left)/t.width*2-1,jm.y=-((e.clientY-t.top)/t.height)*2+1,Am.setFromCamera(jm,this.object),Am.ray.intersectPlane(km,Mm)&&(Mm.sub(this._panWorldStart),this._panOffset.copy(Mm).negate(),this.update())}},Pm=4672340,Fm=9143930,Im=0xfbf7ea,Lm=0xf4bd35,Rm=3421757,zm=84,Bm=1.4,Vm=1.7;function Hm(e,t){let n=Math.hypot(t.x-e.x,t.y-e.y),r=(t.x-e.x)/n,i=(t.y-e.y)/n;return{L:n,ux:r,uy:i,at:(t,n)=>[e.x+r*t+i*n,e.y+i*t-r*n]}}function Um(e,t,n,r,i,a,o){e.flat([[...t.at(n,i),...t.at(r,i),...t.at(r,a),...t.at(n,a)]],o)}function Wm(e,t){let[n,r]=t.ends,i=t.widthM/2,a=Hm(n,r),o=[];e.color(Fm,3),Um(e,a,0,a.L,-i-10,i+10,1.21),e.color(Pm,3),Um(e,a,0,a.L,-i,i,Bm);for(let[t,i]of[[n,r],[r,n]])Gm(e,Hm(t,i),t.displacedM);e.color(Im,8);for(let t of[-i+1.5,i-1.5])Um(e,a,0,a.L,t-.9,t+.9,Vm);for(let[t,a]of[[n,r],[r,n]]){let n=Hm(t,a),r=t.displacedM;if(r>0){e.color(Im,8),Um(e,n,r-3,r,-i,i,Vm);for(let t=25;t<r-40;t+=70)Jm(e,n,t,24)}e.color(Im,8);for(let t=0;t<6;t++)for(let i of[-1,1]){let a=i*(3+t*3.4);Um(e,n,r+6,r+52,a-1,a+1,Vm)}for(let t of[-1,1])Um(e,n,r+305,r+350,t*11-3.5,t*11+3.5,Vm);for(let t of[152,457,610])for(let i of[-1,1])Um(e,n,r+t,r+t+23,i*11-1.4,i*11+1.4,Vm);o.push(Ym(t,n,r+88))}e.color(Im,8);for(let t=n.displacedM+125;t<a.L-r.displacedM-125;t+=61)Um(e,a,t,t+36.6,-.9,.9,Vm);return o}function Gm(e,t,n){let r=[[n+60,0],[n+230,.8],[n+520,1],[n+900,.35],[n+1350,0]],i=[[-12.5,0],[-7.5,.85],[-3,.5],[0,.22],[3,.5],[7.5,.85],[12.5,0]],a=e=>Sd(Pm,Rm,e);e.color(Pm,3);for(let n=1;n<r.length;n++)for(let o=1;o<i.length;o++){let[s,c]=r[n-1],[l,u]=r[n],[d,f]=i[o-1],[p,m]=i[o],h=([e,t])=>[e,1.46,-t];e.blend([h(t.at(s,p)),h(t.at(l,p)),h(t.at(l,d)),h(t.at(s,d))],[a(c*m),a(u*m),a(u*f),a(c*f)])}}function Km(e,t){let n=[];for(let r of t){let t=Hm(r.ends[0],r.ends[1]),i=r.ends[0],a=(e,n)=>[(e-i.x)*t.ux+(n-i.y)*t.uy,(e-i.x)*t.uy-(n-i.y)*t.ux];for(let r of e)for(let e=2;e<r.length;e+=2){let[i,o]=a(r[e-2],r[e-1]),[s,c]=a(r[e],r[e+1]),l=Math.hypot(s-i,c-o);for(let a of[-84,zm]){if((o-a)*(c-a)>=0)continue;let u=(a-o)/(c-o),d=i+(s-i)*u;if(d<0||d>t.L||Math.abs(c-o)/l<.5)continue;let f=(c-o)*-a>0?1:-1,p={x:r[e-2]+(r[e]-r[e-2])*u,y:r[e-1]+(r[e+1]-r[e-1])*u,ux:f*(r[e]-r[e-2])/l,uy:f*(r[e+1]-r[e-1])/l};n.some(e=>Math.hypot(e.x-p.x,e.y-p.y)<30)||n.push(p)}}}return n}function qm(e,t,n,r){let i=(e,n)=>[t.x+t.ux*e-t.uy*n,t.y+t.uy*e+t.ux*n],a=(t,n,a)=>e.flat([[...i(t,n),...i(t+.75,n),...i(t+.75,a),...i(t,a)]],r);e.color(2895411,8).flat([[...i(-4.2,-n),...i(2.6,-n),...i(2.6,n),...i(-4.2,n)]],r-.05),e.color(Lm,8),a(-3.6,-n,n),a(-2,-n,n);for(let e of[-.4,1.2])for(let t=-n;t<n;t+=3)a(e,t,Math.min(n,t+1.7))}function Jm(e,t,n,r){Um(e,t,n,n+r,-.8,.8,Vm),e.flat([[...t.at(n+r,-4),...t.at(n+r+10,0),...t.at(n+r,4)]],Vm)}function Ym(e,t,n){let r=e.id.replace(/\D/g,``),i=e.id.replace(/\d/g,``),a=document.createElement(`canvas`);a.width=128,a.height=i?256:150;let o=a.getContext(`2d`);o.fillStyle=`#fbf7ea`,o.textAlign=`center`,o.textBaseline=`middle`,o.font=`800 118px "Arial Narrow", Arial, sans-serif`,o.fillText(r,64,66,122),i&&o.fillText(i,64,192,122);let s=new Ra(a);s.colorSpace=Gt,s.anisotropy=4;let c=new da(new Oo(29,i?58:34),new zo({map:s,transparent:!0,depthWrite:!1})),[l,u]=t.at(n,0);return c.rotation.set(-Math.PI/2,0,Math.atan2(t.uy,t.ux)-Math.PI/2),c.position.set(l,1.75,-u),c}var Xm=52*Math.PI/180,Zm=(e,t)=>e<t?2900/Math.max(.42,e/t):2900;function Qm(e,t,n,r,i=0,a=Xm){let o=Math.sin(i),s=Math.cos(i),c=Math.cos(a),l=1/0,u=-1/0,d=1/0,f=-1/0;for(let[t,n]of e){let e=t*s+n*o,r=(-t*o+n*s)*c;l=Math.min(l,e),u=Math.max(u,e),d=Math.min(d,r),f=Math.max(f,r)}let p=t-r.left-r.right,m=n-r.top-r.bottom,h=Math.max((u-l)/p,(f-d)/m),g=(l+u)/2-(r.left-r.right)/2*h,_=((d+f)/2+(r.top-r.bottom)/2*h)/c;return{x:g*s-_*o,y:g*o+_*s,zoom:Zm(t,n)/n/h}}var $m=[282,636];function eh(e,t,n){let r=Math.sin(0),i=Math.cos(0),a=Math.cos(Xm),o=Qm(e,t,n,{left:$m[0]+20,right:20,top:22,bottom:40});for(let s=1;s<=4;s++){let c=Qm(e,t,n,{left:20+$m[0]*(1-s/8),right:20,top:22+$m[1]*s/8,bottom:40}),l=Zm(t,n)/n/c.zoom,u=e.some(([e,o])=>t/2+((e-c.x)*i+(o-c.y)*r)/l<$m[0]&&n/2-(-(e-c.x)*r+(o-c.y)*i)*a/l<$m[1]);c.zoom>o.zoom&&!u&&(o=c)}return o}function th(e,t=260){let n=[[-376,317],[-1390,909],[-1950,-450],[140,-1064],[-2500,-1300]];for(let r of Ee(e))n.push([r.x-t,r.y-t],[r.x+t,r.y-t],[r.x-t,r.y+t],[r.x+t,r.y+t]);return n}function nh(e){let t=[[-147,283],[-613,353],[140,-1064],[-1390,909]];for(let n of Ee(e))n.x>0&&t.push([n.x-120,n.y],[n.x+160,n.y]);return t}var rh={x:-450,y:1850,zoom:.6},ih=-36*Math.PI/180,ah=40*Math.PI/180;function oh(e,t,n,r,i){let a=Math.sin(r),o=Math.cos(r),s=Math.cos(i),c=Zm(t,n)/n/e.zoom,l=e.x*o+e.y*a,u=-e.x*a+e.y*o;return[[-1,-1],[1,-1],[1,1],[-1,1]].map(([e,r])=>{let i=l+e*t*c/2,d=u+r*n*c/2/s;return[i*o-d*a,i*a+d*o]})}function sh(e,t,n,r,i,a,o=275){let s={...e},c=[a[0]+o,a[1]+o],l=[a[2]-o,a[3]-o];for(let e=0;e<200;e++){let e=oh(s,t,n,r,i),a=[0,1].map(t=>{let n=Math.max(0,...e.map(e=>c[t]-e[t])),r=Math.max(0,...e.map(e=>e[t]-l[t]));return n&&r?NaN:n-r});if(a.some(Number.isNaN))s.zoom*=1.02;else{if(Math.abs(a[0])<1&&Math.abs(a[1])<1)break;s.x+=a[0],s.y+=a[1]}}return s}function ch(e,t,n){let r=e.meta.box;if(t<=640){let i=Qm(nh(e),t,n,{left:8,right:8,top:120,bottom:150},ih,ah);return{...sh({...i,zoom:+i.zoom},t,n,ih,ah,r),alt:0,az:ih,pol:ah}}return t<=n?{...sh(eh(th(e),t,n),t,n,0,Xm,r),alt:0,az:0,pol:Xm}:{...sh(Qm(oh(rh,1440,900,0,Xm),t,n,{left:0,right:0,top:0,bottom:0},0,Xm),t,n,0,Xm,r),alt:0,az:0,pol:Xm}}function lh(e,t,n,r){let i=Math.min(340+820/Math.max(r,.3),1500);e=Math.min(n[2]-i,Math.max(n[0]+i,e)),t=Math.min(n[3]-i,Math.max(n[1]+i,t));let a=1700,o=Math.min(n[2]-a,Math.max(n[0]+a,e)),s=Math.min(n[3]-a,Math.max(n[1]+a,t)),c=Math.hypot(e-o,t-s);return c>a-i?[o+(e-o)*(a-i)/c,s+(t-s)*(a-i)/c]:[e,t]}var uh=(e,t)=>e[0]*t[0]+e[1]*t[1]+e[2]*t[2];function dh(e){let t=Math.hypot(e[0],e[2])||1,n=[e[2]/t,0,-e[0]/t];return{x:n,y:[e[1]*n[2]-e[2]*n[1],e[2]*n[0]-e[0]*n[2],e[0]*n[1]-e[1]*n[0]]}}var fh=250,ph=e=>2**(Math.ceil(Math.log2(e)*3)/3);function mh(e,t,n,r=1){let{x:i,y:a}=dh(e),o=(e,t)=>{let n=e.map(e=>uh(e,t));return[Math.min(...n),Math.max(...n)]},s=e=>{let r=o(t,e),i=o(n,e),a=Math.max(r[0],i[0]),s=Math.min(r[1],i[1]);return s>a?[a,s]:r},c=e=>{let[t,n]=s(e),i=ph((n-t)*1.12*r),a=i/16;return{lo:t,hi:n,size:i,mid:Math.round((t+n)/2/a)*a}},l=c(i),u=c(a),d=s(e),f=Math.floor(d[0]/400)*400-200,p=Math.ceil((d[1]+fh/Math.max(.2,e[1]))/400)*400+200;return{near:[0,1,2].map(t=>i[t]*l.mid+a[t]*u.mid+e[t]*p),w:l.size,h:u.size,depth:p-f,key:[l.size,l.mid,u.size,u.mid,f,p].map(e=>e.toFixed(2)).join(),need:[l.lo,l.hi,u.lo,u.hi,f,p],box:[l.mid-l.size/2,l.mid+l.size/2,u.mid-u.size/2,u.mid+u.size/2,f,p]}}var hh=[20,18,16],gh=[7,9,19];function _h(e){let t=Math.min(1,Math.max(0,e.night));return new q().setRGB(...hh.map((e,n)=>(e+(gh[n]-e)*t)/255),Gt)}var $={land:0xe6d9ba,marsh:0xa3ad80,green:0x9fb072,airfield:9939800,lots:0x9c9a98,water:2786451,shallow:6269350,shore:0xe2d8c0,quayFace:6183765,apron:0xd3cbbd,apronEdge:0xf1e8d8,lane:0xbcb4a7,laneEdge:0xaba294,casing:9406329,lead:0xe9ab22,oil:0xa49a8a,quay:0xd3c4a5,taxi:6251114,worn:5198426,taxiEdge:0xbcb19d,minor:0xc3baab,mid:9277074,major:7040115,curb:0xe9dec8,dash:0xf6efdf,centre:0xe6c268,ballast:9732972,rail:5917762,guideway:0xe0583a,guideEdge:0xf4866a,pillar:0xd9cfbd},vh={terminal:0xf1eade,station:0xe0603f,parking:0xc9c2b6,hangar:9416898,tower:0xfffaf0},yh={terminal:4165544,station:0xf4e6cf,parking:0xd6cbb9,hangar:0xdde3e4,tower:7312547},bh={A:[0xf8f5ee,4885684],B:[0xeedfc4,4036758],C:[0xe4e6e1,3899046]},xh=e=>e.p[0][1]>100?`C`:e.p[0][0]<-1300?`A`:`B`,Sh=[0xf6ecd9,0xe3dfd7,0xfaf4e6,0xb7aa9c,9280163,0xd98f6b,0xe6cf9f,0xc7cdb4,0xc77a5c],Ch=[0xe4cda9,0xd9d2c4,0xe9d9bd,0xcfc4b4,0xdcb995],wh=1.75,Th=.72,Eh=.22,Dh=new G(0,1,0);function Oh(e,t,n){let{small:r,light:i}=wd;if(i){let t=e.getContext.bind(e);e.getContext=((e,n)=>{let r=t(e,n),i=r?.getExtension.bind(r);return r&&(r.getExtension=(e=>/multi_draw|parallel/.test(e)?null:i(e))),r}),$s.batching_pars_vertex=$s.batching_pars_vertex.replace(/!\s*defined\(\s*GL_ANGLE_multi_draw\s*\)/,`1`)}let a=new sd({canvas:e,antialias:!i,stencil:!0,...!r&&{powerPreference:`low-power`}});a.setPixelRatio(i?Math.min(1.5,devicePixelRatio):Math.min(2,innerWidth<700?devicePixelRatio:Math.max(1.5,devicePixelRatio))),a.shadowMap.enabled=!i,a.shadowMap.type=1,a.shadowMap.autoUpdate=!1;let o=new Ur;o.background=new q(0,0,0),xp.uBox.value.set(...t.meta.box);let s=!1,c=Nh(t,()=>s);o.add(c.all,Ph(t));for(let e of kh)o.add(e);let l=new ls(0xf4f5ff,0xc2ad92,1),u=new Ts(0xffffff,.2);o.add(l,u);let d=new ws(0xfff0d6,2.75);d.castShadow=!i;let f=Math.min(a.capabilities.maxTextureSize,r?1536:4096);d.shadow.mapSize.set(f,f);let p=d.shadow.map=new ir(f,f,{format:Ze}),m=p.depthTexture=new za(f,f);m.compareFunction=515,m.minFilter=m.magFilter=z,d.shadow.radius=innerWidth<700?1.4:2.2,o.add(d,d.target);for(let e of[l,u,d])e.layers.enableAll();let h=new Ss(-1,1,1,-1,10,24e3),g=12e3,_=ch(t,innerWidth,innerHeight);h.position.set(0,g,1);let v=()=>i?Promise.resolve():Promise.race([a.compileAsync(o,h),new Promise(e=>setTimeout(e,6e3))]),y=v(),b=new Nm(h,e);b.enableDamping=!0,b.dampingFactor=.12,b.zoomToCursor=!0,b.minPolarAngle=.3,b.maxPolarAngle=1.06,b.minZoom=Math.min(.62,_.zoom*.72),b.maxZoom=14,b.mouseButtons={LEFT:De.PAN,MIDDLE:De.DOLLY,RIGHT:De.ROTATE},b.touches={ONE:F.PAN,TWO:F.DOLLY_ROTATE};let x=[],S=!1,C=!1,w=0,T=0,E=!1,D=()=>{!S&&C&&!E&&(S=!0,requestAnimationFrame(ke))},O=e=>{try{return e()}catch(e){console.error(e)}},k=matchMedia(`(prefers-reduced-motion: reduce)`).matches,A=t.meta.box,j=new G,ee=new G,M=new G,te=[-40,90].flatMap(e=>[A[0],A[2]+1100].flatMap(t=>[-A[1],-A[3]].map(n=>[t,e,n]))),N=ge(40,220),ne=``,re=0,ie=null,ae=!1,oe=0,se=0;function ce(){h.matrix.extractBasis(j,ee,M);let e=h.right/h.zoom,t=h.top/h.zoom,n=b.target,r=[];for(let i of[-5,90])for(let[a,o]of[[-e,-t],[e,-t],[e,t],[-e,t]]){let e=n.x+j.x*a+ee.x*o,t=j.y*a+ee.y*o,s=n.z+j.z*a+ee.z*o,c=(i-t)/M.y;r.push([e+M.x*c,i,s+M.z*c])}let i=performance.now(),o=b.getAzimuthalAngle();Math.abs(o-oe)>1e-4&&(oe=o,se=i);let s=mh(N.dir,r,te);if(s.key===ne)return;if(ae=i-w<250){let e=ie&&s.need.every((e,t)=>t%2?e<=ie.box[t]:e>=ie.box[t]);if(e&&ie.w<=s.w*1.3&&ie.h<=s.h*1.3)return;let t=r,a=1.26;if(i-se<250){let e=Math.max(...r.map(e=>Math.hypot(e[0]-n.x,e[2]-n.z)))*1.036;t=[-5,90].flatMap(t=>Array.from({length:12},(r,i)=>[n.x+e*Math.cos(i*Math.PI/6),t,n.z+e*Math.sin(i*Math.PI/6)])),a=1.1}if(s=mh(N.dir,t,te,a),e&&ie.w<=s.w&&ie.h<=s.h)return}ne=s.key,ie=s;let c=d.shadow.camera,l=Math.max(s.w,s.h)/f;d.position.set(...s.near),d.target.position.set(s.near[0]-N.dir[0],s.near[1]-N.dir[1],s.near[2]-N.dir[2]),Object.assign(c,{left:-s.w/2,right:s.w/2,top:s.h/2,bottom:-s.h/2,near:0,far:s.depth}),c.updateProjectionMatrix(),d.shadow.bias=-l*.9/s.depth,d.shadow.normalBias=l*1.1,a.shadowMap.needsUpdate=!0}let le=[e=>{s=e>1&&!i;for(let e of c.fine)e.visible=s}],ue=new nr,de=-1,fe=(e,t)=>{let n=t*e.zoom/(e.top-e.bottom);return{ppm:n,level:n>Th?2:+(n/a.getPixelRatio()>Eh)}};o.onBeforeRender=(e,t,n)=>{let{ppm:r,level:i}=fe(n,a.getCurrentViewport(ue).w);if(r!==de){de=r;for(let e of le)e(i,r)}};let pe=a.getPixelRatio(),me=Math.min(pe,r?1.25:1),he=a.getContext(),_e=()=>he.getExtension(`EXT_disjoint_timer_query_webgl2`),ve=_e(),ye=!1,be=0,xe=0,Se=0,Ce=0,we=0,P=null,Te=!1,Ee=1/0,Oe=(e,t)=>{let n=a.getPixelRatio();e>t&&n>me&&(a.setPixelRatio(Math.max(me,n*.8)),D())};function I(e){let t=e-be,n=ye;if(be=e,ye=!1,e<Ee)Te=!1;else if(ve){if(!P||!Te||!he.getQueryParameter(P,he.QUERY_RESULT_AVAILABLE)||(Te=!1,he.getParameter(ve.GPU_DISJOINT_EXT))||(xe+=he.getQueryParameter(P,he.QUERY_RESULT)/1e6,++Se<40))return;Oe(xe/Se,22),xe=Se=0}else t>1e3||t<4||(n?(xe+=t,++Se<60||(Oe(xe/Se,Math.max(28,(we?Ce/we:17)*1.5+4)),xe=Se=Ce=we=0)):(Ce+=t,we++))}function L(){let e=!Te&&ve;e&&(P??=he.createQuery(),he.beginQuery(e.TIME_ELAPSED_EXT,P)),a.render(o,h),e&&(he.endQuery(e.TIME_ELAPSED_EXT),Te=!0)}function ke(e){if(S=!1,E)return;ye=!0,b.update();let t=b.target,[n,r]=lh(t.x,-t.z,A,h.zoom),i=-r;(n!==t.x||i!==t.z)&&(h.position.x+=n-t.x,h.position.z+=i-t.z,t.x=n,t.z=i),h.updateMatrixWorld(),ce(),k||(xp.uTime.value+=Math.min(.1,Math.max(0,(e-re)/1e3))),re=e,O(L),x.forEach(O),ae&&(clearTimeout(T),T=window.setTimeout(D,280)),Pe??=Ke()}b.addEventListener(`change`,()=>{w=performance.now(),D()});function Ae(e){let t=e.map(e=>e.visible),n=a.shadowMap.needsUpdate;for(let t of e)t.visible=!0,t.layers.set(1);h.layers.set(1),a.shadowMap.needsUpdate=!1,a.setScissor(0,0,1,1),a.setScissorTest(!0),O(()=>a.render(o,h)),h.layers.set(0),a.shadowMap.needsUpdate=n,a.setScissorTest(!1),e.forEach((e,n)=>{e.visible=t[n],e.layers.set(0)}),C&&O(L)}let R=!0;e.addEventListener(`webglcontextlost`,e=>{e.preventDefault(),E=!0,R=!document.hidden,S=!1,P=null,Te=!1}),e.addEventListener(`webglcontextrestored`,()=>{r&&!i&&n?n(R):(E=!1,ve=_e(),P=null,Te=!1,ne=``,de=-1,a.shadowMap.needsUpdate=!0,D())});let je=new Set,Me=!1,Ne=()=>je.size>0||performance.now()-w<300;addEventListener(`pointerdown`,t=>{Me=!1,t.target===e&&je.add(t.pointerId)},!0);for(let e of[`pointerup`,`pointercancel`])addEventListener(e,t=>{je.delete(t.pointerId)&&(Me=e===`pointerup`&&t.pointerType!==`mouse`)},!0);addEventListener(`click`,t=>{Me&&t.detail&&t.target!==e&&(t.preventDefault(),t.stopPropagation()),Me=!1},!0);let Pe=null,Fe=``;function Ie(){let e=innerWidth,n=innerHeight,r=Zm(e,n),i=Fe;if(a.setSize(e,n,!1),h.left=-r*e/n/2,h.right=-h.left,h.top=r/2,h.bottom=-r/2,h.updateProjectionMatrix(),i!==(Fe=`${e>n}${e>640}`)&&i){let r=Ke(),i=!Pe||Math.hypot(r.x-Pe.x,r.y-Pe.y)<2&&Math.abs(r.zoom/Pe.zoom-1)+Math.abs(r.az-Pe.az)+Math.abs(r.pol-Pe.pol)<.01;Object.assign(_,ch(t,e,n)),b.minZoom=Math.min(.62,_.zoom*.72),i&&(qe(_),Pe=null)}D()}addEventListener(`resize`,Ie),Ie();let Le=document.querySelector(`meta[name="theme-color"]`);function Re(e){N=e;let[t,n,r]=N.dir;d.color.setRGB(...N.key,Gt),d.intensity=N.keyI*1.08,l.color.setRGB(...N.sky,Gt),l.groundColor.setRGB(...N.ground,Gt),l.intensity=N.skyI*.86,u.intensity=N.ambI*.55,xp.uNight.value=N.night,xp.uGlow.value=N.glow,xp.uSunDir.value.set(t,n,r),xp.uSunColor.value.copy(d.color),xp.uSky.value.copy(l.color),xp.uFog.value.copy(_h(N)),o.background.copy(xp.uFog.value);let i=`#${xp.uFog.value.getHexString(Gt)}`;document.documentElement.style.setProperty(`--edge`,i),Le&&(Le.content=i),ne=``,D()}function ze(e){xp.uTide.value=e==null||!Number.isFinite(e)?.5:Math.max(0,Math.min(1,e/5.8)),D()}let Be=()=>b.getAzimuthalAngle()*-180/Math.PI,Ve=()=>Math.abs(b.getAzimuthalAngle())<.02;function He(e){let t=b.getAzimuthalAngle(),n=Math.atan2(Math.sin(e-t),Math.cos(e-t)),r=performance.now(),i=new G,a=e=>{let o=Math.min(1,(e-r)/350),s=t+n*(1-(1-o)**3);i.copy(h.position).sub(b.target).applyAxisAngle(Dh,s-b.getAzimuthalAngle()),h.position.copy(b.target).add(i),D(),o<1&&requestAnimationFrame(a)};requestAnimationFrame(a)}let Ue=()=>He(0),We=()=>He(Ve()?_.az:0);function Ge(e,t,n=0){let r=b.target.clone(),i=performance.now(),a=new G().subVectors(h.position,b.target),o=Math.hypot(a.x,a.z)||1,s=n*o/a.y,c=new G(e-a.x/o*s,0,-t-a.z/o*s),l=e=>{let t=Math.min(1,(e-i)/500),n=1-(1-t)**3,a=new G().lerpVectors(r,c,n).sub(b.target);b.target.add(a),h.position.add(a),D(),t<1&&requestAnimationFrame(l)};requestAnimationFrame(l)}let Ke=()=>({x:b.target.x,y:-b.target.z,alt:0,zoom:h.zoom,az:b.getAzimuthalAngle(),pol:b.getPolarAngle()});function qe(e){let t=Math.sin(e.az),n=Math.cos(e.az),r=e.alt*Math.tan(e.pol);b.target.set(e.x-t*r,0,-e.y-n*r),h.position.set(b.target.x+t*Math.sin(e.pol)*g,Math.cos(e.pol)*g,b.target.z+n*Math.sin(e.pol)*g),h.zoom=e.zoom,h.updateProjectionMatrix()}qe(_);let Je=[],Ye=0;(function e(t){if(requestAnimationFrame(e),I(t),document.hidden||E||t-Ye<(s||t-w<400?31:43))return;Ye=t;let n=!1;for(let e of Je)n=O(()=>e(t))||n;n&&D()})(0);async function Xe(e){await Promise.all([y,v(),e]).then(v).catch(e=>console.error(e)),C=!0,Ee=performance.now()+3e3,D(),setTimeout(()=>Ne()||s||Ae(c.fine),2500)}return{camera:h,controls:b,renderer:a,scene:o,heading:Be,faceNorth:Ue,toggleNorth:We,northUp:Ve,home:_,panTo:Ge,getView:Ke,setView:qe,setAir:Re,air:()=>N,setTide:ze,addMover:e=>{Je.push(e)},addLevel:e=>{le.push(e),de=-1},level:()=>fe(h,a.domElement.height),open:Xe,requestRender:D,onRender:e=>x.push(e),stats:()=>({calls:a.info.render.calls,triangles:a.info.render.triangles}),busy:Ne,prime:Ae}}var kh=[];function Ah(e,t,n,r,i,a,o){let s=vd(n)>0?1:-1,c=_d(n,-.5*s,!0),l=_d(n,a*s,!0),u=n.length/2,d=r+o;e.color(i,8),t.color(i,8);for(let i=0;i<u;i++){let a=(i+1)%u,o=s>0?[i,a]:[a,i],f=(e,t,n)=>[e[2*o[t]],n,-e[2*o[t]+1]],p=n[2*o[1]]-n[2*o[0]],m=n[2*o[1]+1]-n[2*o[0]+1],h=Math.hypot(p,m);h<.001||(e.quad(f(c,0,d),f(c,1,d),f(l,1,d),f(l,0,d),[0,1,0]),e.quad(f(c,0,r-1),f(c,1,r-1),f(c,1,d),f(c,0,d),[m/h,0,p/h]),t.quad(f(l,1,r),f(l,0,r),f(l,0,d),f(l,1,d),[-m/h,0,-p/h]))}}function jh(e,t,n,r){let i=n.h*wh,a=(n.m??0)*wh,o=Math.abs(vd(n.p[0]))/2,s=o>1100;if(n.k===`other`){let c=(e,t,n)=>e[Math.floor((r*7919+n*1049)%9973/9973*t)];e.color(c(Ch,5,1),i>9&&(o<6e3||i>40)?0:8).walls(n.p,a,i),e.color(c(Sh,s?5:9,2),7).flat(n.p,i),s&&Ah(e,t,n.p[0],i,0xfbf5e8,1.5,1.1);return}let c=n.k===`terminal`?bh[xh(n)]:[vh[n.k],yh[n.k]];e.color(c[1],{terminal:5,station:0,parking:11,hangar:8,tower:0}[n.k]).walls(n.p,a,i),e.color(c[0],n.k===`parking`?3:7).flat(n.p,i);for(let r of n.p)Ah(e,t,r,i,n.k===`station`?0xf08a6c:0xffffff,n.k===`terminal`?1.8:1.4,n.k===`parking`?2.2:1.4)}function Mh(e,t,n,r,i,a){let o=i/2;for(let s=2;s<t.length;s+=2){let c=t[s]-t[s-2],l=t[s+1]-t[s-1],u=Math.hypot(c,l);if(!(u<.001)){for(;o+r<=u;o+=r+i)e.ribbon([t[s-2]+c*o/u,t[s-1]+l*o/u,t[s-2]+c*(o+r)/u,t[s-1]+l*(o+r)/u],a,n);o=Math.max(0,o-u)}}}function Nh(e,t){let[n,r,i,a]=e.meta.box,o=new fd,s=new fd,c=new fd;o.color($.land,10).flat([[n,r,i,r,i,a,n,a]],0),e.marsh.forEach(e=>o.color($.marsh,1).flat(e,.2)),e.airfield.forEach(e=>o.color($.airfield,1).flat(e,.4)),e.green.forEach(e=>o.color($.green,1).flat(e,.55)),e.lots.forEach(e=>{o.color($.lots,3).flat(e,.7),o.color($.curb,8).ribbon([...e[0],e[0][0],e[0][1]],1.6,.74)});let l=new Map;[...e.water,...e.islands].forEach((e,t)=>e.forEach(e=>{for(let n=0,r=e.length-2;n<e.length;r=n,n+=2)if(e[n+1]!==e[r+1])for(let i=Math.floor(Math.min(e[n+1],e[r+1])/20);i<=Math.floor(Math.max(e[n+1],e[r+1])/20);i++){let a=l.get(i)??[];a.length||l.set(i,a),a.push([t,e[n],e[n+1],e[r],e[r+1]])}}));let u=new Set,d=e.water.length,f=(e,t)=>{u.clear();for(let[n,r,i,a,o]of l.get(Math.floor(t/20))??[])i>t!=o>t&&e<(a-r)*(t-i)/(o-i)+r&&(u.delete(n)||u.add(n));let n=!1;for(let e of u){if(e>=d)return!1;n=!0}return n},p=(e,t,n)=>{let r=_d(e,46*t,n),i=e.length/2,a=[];for(let t=0;t<i;t++){let n=e[2*t],i=e[2*t+1],o=r[2*t]-n,s=r[2*t+1]-i,c=2;for(let e of[.12,.25,.4,.6,.8,1,1.3,1.6,2])if(!f(n+o*e,i+s*e)){c=e;break}let l=Math.min(1,c*.42);a.push(n+o*l,i+s*l)}for(let r=0;r<(n?i:i-1);r++){let n=(r+1)%i,s=(e,t)=>[e[2*t],.83,-e[2*t+1]];t>0?o.blend([s(e,r),s(e,n),s(a,n),s(a,r)],[$.shallow,$.shallow,$.water,$.water]):o.blend([s(a,r),s(a,n),s(e,n),s(e,r)],[$.water,$.water,$.shallow,$.shallow])}if(!n)for(let[n,r]of[[0,-1],[i-1,1]]){let i=e[2*n],s=e[2*n+1],c=a[2*n]-i,l=a[2*n+1]-s,u=-r*t*.233,d=r>0?.82:.811,p=[i+c,s+l];for(let e=1;e<=3;e++){let t=Math.cos(u*e),n=Math.sin(u*e),r=[i+c*t-l*n,s+c*n+l*t];if(!f((i+r[0])/2,(s+r[1])/2)||!f(r[0],r[1]))break;let a=[i,d,-s],m=[p[0],d,-p[1]],h=[r[0],d,-r[1]];o.blend(u>0?[a,m,h,h]:[a,h,m,m],[$.shallow,$.water,$.water,$.water]),p=r}}},m=e=>{let t=e.length/2,n=[];for(let r=0;r<t;r++){let i=(r+1)%t,a=(e[2*r]+e[2*i])/2,o=(e[2*r+1]+e[2*i+1])/2,s=e[2*i]-e[2*r],c=e[2*i+1]-e[2*r+1],l=Math.hypot(s,c)||1;n.push(f(a+c/l*6,o-s/l*6)&&f(a-c/l*6,o+s/l*6))}if(!n.some(Boolean))return null;let r=n.indexOf(!0),i=[],a=[];for(let o=1;o<=t;o++){let s=(r+o)%t,c=(s+1)%t;n[s]?(a.length>=4&&i.push(a),a=[]):(a.length||a.push(e[2*s],e[2*s+1]),a.push(e[2*c],e[2*c+1]))}return a.length>=4&&i.push(a),i};e.water.forEach(e=>{o.color($.water,4).flat(e,.8);let t=Math.abs(vd(e[0]))>4e5;e.forEach((e,n)=>{let r=vd(e)>0==(n===0)?1:-1,i=m(e);if(i)for(let e of i)t&&(o.color($.shallow,4),p(e,r,!1)),o.color($.shore,8).ribbon(e,t?2.6:2,.86);else t&&(o.color($.shallow,4),p(e,r,!0)),o.color($.shore,8).ribbon([...e,e[0],e[1]],t?2.6:2,.86);if(t)for(let t=0;t<e.length;t+=2){let n=(t+2)%e.length;if(ye(e[t],e[t+1])&&ye(e[n],e[n+1])&&(we(e[t],e[t+1])||Math.hypot(e[n]-e[t],e[n+1]-e[t+1])>150)){let r=[e[t],e[t+1],e[n],e[n+1]];o.color(0xe6f0ea,8).ribbon(r,9,.845),o.color(0xe3dac6,8).ribbon(r,15,.875),o.color($.quayFace,8).ribbon(r,2.2,.88)}}})});let h=(e,t,n)=>Math.min(Math.abs(e-t),Math.abs(e-n))<3;for(let[t]of e.water){if(Math.abs(vd(t))<4e5)continue;let e=vd(t)>0?-1:1;for(let s=0;s<t.length;s+=2){let c=(s+2)%t.length,l=t[s],u=t[s+1],d=t[c],f=t[c+1],p=Math.hypot(d-l,f-u);if(p<300||h(l,n,i)&&h(d,n,i)||h(u,r,a)&&h(f,r,a)||!ye(l,u)||!ye(d,f))continue;o.color($.quay,2);let m=[l,u,d,f];yd(o,m,0,250*e,.75,$.quay,$.quay),yd(o,m,250*e,330*e,.74,$.quay,$.land);let g=-(f-u)/p*e,_=(d-l)/p*e;for(let[e,t]of[[l,u],[d,f]]){let n=e===l&&t===u?-40:40;if(ye(e+(d-l)/p*n+g*120,t+(f-u)/p*n+_*120))continue;let r=[e,t,e+g*318,t+_*318];o.color($.lots,3).ribbon(r,11,.78),o.color($.curb,8).ribbon(r.map((n,r)=>n+(r%2?(t===u&&e===l?-1:1)*((f-u)/p)*6:(t===u&&e===l?-1:1)*((d-l)/p)*6)),1.6,.79)}}}e.islands.forEach(e=>o.color($.land,10).flat(e,.9));for(let t of e.piers??[])ye(t[0][0],t[0][1])||s.color(9405040,8).walls(t,.4,2.2).color(0xcdbf9f,8).flat(t,2.2);for(let t of e.pierLines??[])ye(t[0],t[1])||s.color(9405040,8).ribbon(t,3.6,1.7).color(0xcdbf9f,8).ribbon(t,2.8,2.2);for(let{k:t,p:[n]}of e.buildings)(t===`terminal`||t===`hangar`||Math.abs(vd(n))>1600&&xd([n[0],n[1],n[0]+1,n[1]],e.airfield).length)&&o.color($.apron,2).ribbon([...n,n[0],n[1]],t===`terminal`?40:24,.9,!0);let g=new Map,_=new Set,v=(e,t)=>Math.round(e[t])*9973+Math.round(e[t+1]),y=e=>[[0,2],[e.length-2,e.length-4]].map(([t,n])=>[t,Math.atan2(e[t+1]-e[n+1],e[t]-e[n])]);for(let{p:t}of[...e.roads.minor,...e.roads.mid,...e.roads.major]){for(let e=2;e<t.length-2;e+=2)_.add(v(t,e));for(let[e,n]of y(t)){let r=v(t,e),i=g.get(r)??[];i.some(e=>Math.cos(n-e)<-.99)&&_.add(r),g.set(r,[...i,n])}}let b=(e,t,n)=>{o.ribbon(e,t,n);for(let[r,i]of y(e))if(!_.has(v(e,r)))for(let a of[1,2])o.only(a,()=>o.disc(e[r],e[r+1],t/2,n,a>1?2:5,i-Math.PI/2,Math.PI))};o.color($.minor,3);for(let t of e.roads.minor)b(t.p,t.w*1.15,.95);let x=new Set(e.oneway?.mid);for(let t of[`mid`,`major`])e.roads[t].forEach((e,n)=>{let r=e.b*.1,i=e.w*1.15,a=(t===`major`?1.09:1.065)+r;e.b?o.color(6117456,8).ribbon(e.p,i+7.4,1.1).color($.curb,8).ribbon(e.p,i+3.8,1.02+r):(o.color($.curb,8),b(e.p,i+(t===`major`?3.4:2.4),1.02+r)),o.color($[t],3),b(e.p,i,a-.02),o.color($.dash,8),t===`major`&&e.w>7?(o.only(2,()=>Mh(o,e.p,a,11,17,.9)),o.only(1,()=>{for(let t of[-2.1,2.1])Mh(o,_d(e.p,t),a,9,17,.8)})):t===`mid`&&o.only(1,()=>{x.has(n)?Mh(o,e.p,a,7,14,.7):o.color($.centre,8).ribbon(e.p,.7,a)})});e.rail.forEach(e=>{o.color($.ballast,8).ribbon(e,5.2,1.48),o.color($.rail,8).ribbon(e,1.7,1.5)});for(let t of e.taxi)o.color($.taxiEdge,3).ribbon(t,37,1.2,!0),o.color(Lm,8).ribbon(t,25.4,1.225,!0),o.color($.taxi,3).ribbon(t,23.4,1.25,!0),yd(o,t,-8,0,1.262,$.taxi,$.worn),yd(o,t,0,8,1.262,$.worn,$.taxi),o.color(Lm,8).ribbon(t,1.5,1.33);e.apron.forEach(e=>{e.forEach(e=>o.color($.apronEdge,8).ribbon([...e,e[0],e[1]],2.4,1.272,!0)),o.color($.apron,2).flat(e,1.28)});let S=e.taxi.flatMap(t=>xd(t,e.apron).map(n=>{let r=[];for(let[i,a]of[[0,2],[n.length-2,-2]]){let o=a>0?0:t.length-2,s=n[i]-n[i+a],c=n[i+1]-n[i+a+1],l=Math.hypot(s,c)||1;if(Math.hypot(n[i]-t[o],n[i+1]-t[o+1])<1){r.push([n[i],n[i+1]]);continue}let u=[n[i],n[i+1]];for(let t=1;t<12&&xd([...u,n[i]+s*t/l,n[i+1]+c*t/l],e.apron).length;t++)u[0]=n[i]+s*t/l,u[1]=n[i+1]+c*t/l;a>0?n.unshift(...u):n.push(...u)}return(e,t)=>{o.ribbon(n,e,t);for(let[n,i]of r)o.disc(n,i,e/2,t,16)}}));o.color($.laneEdge,8);for(let e of S)e(25.4,1.287);o.color($.lane,2);for(let e of S)e(24,1.294);o.color($.casing,8);for(let e of S)e(2.5,1.312);for(let t of e.stands){let n=t.length,r=t[n-2],i=t[n-1],a=t.slice(),s=r-t[n-4],c=i-t[n-3],l=Math.hypot(s,c)||1,u=s/l,d=c/l;if(!xd(a,e.apron).length||(o.color($.casing,8).ribbon(t,1.7,1.306),o.color($.lead,8).ribbon(t,.95,1.32),!e.gates.some(e=>Math.hypot(e.x-r,e.y-i)<60)))continue;let f=(e,t)=>[r-u*e-d*t,i-d*e+u*t],p=[...f(44,0),...f(34,0),...f(8,0),...f(0,0)],m=e=>Sd($.apron,$.oil,[0,.8,1,.2][e]),h=()=>$.apron;o.color($.apron,2),bd(o,p,-5.5,0,1.283,h,m),bd(o,p,0,5.5,1.283,m,h),o.color($.lead,8).ribbon([...f(0,-4),...f(0,4)],1.1,1.321)}for(let t of Km(e.taxi,e.runways))qm(o,t,11.6,1.36);kh=e.runways.flatMap(e=>Wm(o,e)),e.buildings.forEach((e,t)=>jh(s,c,e,t)),e.guideway.forEach(e=>{s.color($.guideway,8).beam(e,6.5,31,34),s.color($.guideEdge,8);for(let t of[-2.8,2.8])s.beam(_d(e,t),.9,34,34.8)});let C=new Fr,w=kp(),T=new af(12,9).pour(o).ground(w,t),E=new af(12,9).pour(c).build(w);return T.forEach((e,t)=>{e.renderOrder=1+t*.01}),C.add(...T,...new af(12,9).pour(s).build(w),...E),{all:C,fine:E}}function Ph(e){let t=e.guideway.flatMap(e=>gd(e,38)),n=new Ca(new Ua(1.6,1.9,31,6,1,!0),new zo({color:$.pillar}),t.length),r=new sr;return t.forEach((e,t)=>n.setMatrixAt(t,r.makeTranslation(e.x,15.5,-e.y))),n.castShadow=!0,n}var Fh=1.5,Ih=0xfdf8ec,Lh=X(e=>{e.color(0xd9d7d0,8).box(0,0,3.6,2.4,0,1.9).color(8357770,8).flat([[-1.4,-.8,1.4,-.8,1.4,.8,-1.4,.8]],1.98)}),Rh=X(e=>{e.color(0xe4e1d9,8).box(0,0,8,4.4,0,2.8).color(8357770,8);for(let t of[-2.4,0,2.4])e.flat([[t-.95,-1.4,t+.95,-1.4,t+.95,1.4,t-.95,1.4]],2.88)}),zh=X(e=>{e.color(0xc2c6c6,8).box(0,0,1.4,1.4,0,1.5)}),Bh=X(e=>{e.color(Y,5);for(let t of[-1,1])Z(e,[[-.5,t*.5,0],[.5,t*.5,0],[.5,0,1],[-.5,0,1]],[0,t,1]);for(let t of[-1,1])Z(e,[[t*.5,-.5,0],[t*.5,.5,0],[t*.5,0,1]],[t,0,0])}),Vh=X(e=>{e.color(3559787,5),Z(e,[[-.5,-.5,.3],[.5,-.5,.3],[.5,.5,1.1],[-.5,.5,1.1]],[0,-1,1]),e.color(0xcfd2d0,8),Z(e,[[-.5,.5,0],[.5,.5,0],[.5,.5,1.1],[-.5,.5,1.1]],[0,1,0])}),Hh=X(e=>{e.color(0xf7f3e8,8).prism(0,0,.3,0,1.5,4);for(let t=0;t<8;t++){let n=t/8*6.283,r=(t+1)/8*6.283;for(let t of[1,-1])Z(e,[[0,.1,1.8],[2*Math.cos(n),.9+Math.sin(n)*.9,2.6+Math.sin(n)*1.4],[2*Math.cos(r),.9+Math.sin(r)*.9,2.6+Math.sin(r)*1.4]],[0,t,t])}}),Uh=X(e=>{e.color(Y,7).flat([[-.5,-.5,.5,-.5,.5,.5,-.5,.5]],0)});function Wh(e,t){let n=e.length/2,r=c(e)>0?1:-1,i=[];for(let a=0;a<n;a++){let o=(a+n-1)%n,s=(a+1)%n,c=e[2*a]-e[2*o],l=e[2*a+1]-e[2*o+1],u=e[2*s]-e[2*a],d=e[2*s+1]-e[2*a+1],f=Math.hypot(c,l)||1,p=Math.hypot(u,d)||1;c/=f,l/=f,u/=p,d/=p;let m=-(l+d),h=c+u,g=Math.hypot(m,h);if(g<.3){i.push(e[2*a],e[2*a+1]);continue}let _=r*t/Math.max(.5,g/2)/g;i.push(e[2*a]+m*_,e[2*a+1]+h*_)}return i}function Gh(t,n,r,a){let o=e(301),{tiny:s,homes:u,fine:d}=r;for(let e of t.buildings){let t=e.p,f=Math.abs(c(t[0])),p=e.h*Fh;if(f<260||e.k===`station`||e.k===`tower`||e.k===`parking`&&f<1500)continue;let m=e.k===`terminal`;if(e.k===`parking`)continue;if(e.k===`hangar`){Kh(e,n,r,p);continue}let h=l(t[0]),g=Math.cos(h.a),_=Math.sin(h.a),v=(e,t)=>[h.x+e*g-t*_,h.y+e*_+t*g];if(m){qh(e,p,r,o,a);continue}let y=f/(h.w*h.d)>.86,b=3.2,x=(e,n,r,a)=>[[-1,-1],[1,-1],[1,1],[-1,1]].every(([o,s])=>{let[c,l]=v(e+o*(r/2+b),n+s*(a/2+b));return i(c,l,t)});if(f>2400&&(y||f>6e3&&p<34)){let e=o(),t=Math.max(1,Math.floor(h.d/16));if(e<.2){for(let e=-h.d/2+5;e<h.d/2-5;e+=4.2)for(let t=-h.w/2+12;t<h.w/2-10;t+=16)if(Math.abs(t)<h.w*.36&&x(t,e,15,3)&&o()<a){let[n,r]=v(t,e);s.add(Vh,n,r,p,h.a,15,3,1)}}else if(e<.85){let e=Math.max(11,Math.sqrt(f/50));for(let n=0;n<t;n++)for(let r=-h.w/2+8;r<h.w/2-6;r+=e){let e=(n+.5-t/2)*16;if(x(r,e,4,2)){let[t,n]=v(r,e);d.add(Uh,t,n,p+.2,h.a,4.8,2.2,1,0xa9c9d4)}}}for(let e=y?0:-h.w*.43+7;e<(y?1:h.w*.43);e+=14)(y||x(e,h.d*.12,14,1.6))&&s.add(Uh,...v(e,h.d*.12),p+.12,h.a,y?h.w*.86:14.1,1.6,1,0xfaf4e6)}let S=Math.min(f>6e3?18:8,Math.round(f/800)+1);for(let e=0,t=0;e<S&&t<S*2;t++){let t=(o()-.5)*(h.w-8),n=(o()-.5)*(h.d-8)*.8,r=f>1500&&o()<.35;if(o()>a||!x(t,n,r?8:3.6,r?4.4:2.4))continue;let[i,s]=v(t,n),c=o(),l=h.a+(o()<.25?Math.PI/2:0);e++,d.add(r?Rh:c<.62?Lh:c<.9?zh:Hh,i,s,p,l,1)}p>34&&u.add(Ef,...v(0,0),p,h.a,13,9,5,0xd9c7ab)}}function Kh(e,t,{tiny:n},r){let a=e.p,o=l(a[0]),u=Math.cos(o.a),d=Math.sin(o.a);for(let e=-o.w/2+6;e<o.w/2-4;e+=9){let t=o.x+e*u,c=o.y+e*d;if(i(t,c,a))for(let e=-o.d/2+4,l=e,f=!1;e<o.d/2+4;e+=8){let p=t-e*d,m=c+e*u,h=e<o.d/2-4&&i(p,m,a)&&s(p,m,a)>4,g=(l+e)/2-4;f&&!h&&n.add(Ef,t-g*d,c+g*u,r,o.a,.9,e-l,.5,0xc9d8df),h&&!f&&(l=e),f=h}}let f=a[0];for(let e=0;e<f.length;e+=2){let i=(e+2)%f.length,a=f[i]-f[e],o=f[i+1]-f[e+1],s=Math.hypot(a,o),l=c(f)>0?1:-1,u=o/s*l,d=-a/s*l,p=(f[e]+f[i])/2,m=(f[e+1]+f[i+1])/2;if(s<34||!(t.get(p+u*22,m+d*22)&256))continue;let h=Math.atan2(o,a),g=Math.floor((s-8)/9);for(let e=0;e<g;e++){let t=(e-(g-1)/2)*9;n.add(Ef,p+a/s*t+u*.4,m+o/s*t+d*.4,0,h,8.5,.8+e%2*.5,r*.74,e%2?0xe6edf0:0xd3dee3)}n.add(Ef,p+u*.5,m+d*.5,r*.75,h,s-6,1.6,1.5,0xe0603f)}}function qh(e,t,{tiny:n,homes:r},a,o){let l=e.p,d=xh(e),f=[...l[0],l[0][0],l[0][1]],p=c(l[0])>0?1:-1,m=[],h=(e,t,n)=>m.every(r=>Math.hypot(r[0]-e,r[1]-t)>r[2]+n);if(d===`B`)for(let[e,r,a]of Jh)!i(e,r,l)||s(e,r,l)<a*.9||(m.push([e,r,a*.66]),n.draw(e,r,n=>{n.color(0xf7ecd6,7).prism(e,r,a*.66,t,t+1.2,20,a*.6).color(4889752,5).prism(e,r,a*.24,t+1.2,t+4.6,12),n.color(Ih,8).prism(e,r,a*.28,t+4.6,t+5.3,12);for(let i=0;i<12;i++)n.obox(e+Math.cos(i*.5236)*a*.43,r+Math.sin(i*.5236)*a*.43,a*.34,.8,i*.5236,t+1.2,t+1.75)}));else for(let e of Qh(l))m.push([e.x,e.y,3]),r.add(d===`A`?Xh:Zh,e.x,e.y,t,e.a,8.4,d===`A`?7:Math.min(11,e.d*.62),d===`A`?3.6:3.8,5083061);let g=(e,t,n)=>i(e,t,l)&&s(e,t,l)>n-.7,_=[[Wh(l[0],12)[0],Wh(l[0],12)[1]]],v=(e,t,n)=>_.every(r=>Math.hypot(r[0]-e,r[1]-t)>n)&&_.push([e,t])>0,y=0;for(let e of[42,29,17])for(let i of u(f,15,p*e,8))g(i.x,i.y,e)&&h(i.x,i.y,9)&&v(i.x,i.y,14.2)&&(y++%5<3?r.add(Bh,i.x,i.y,t,i.a,11.5,4.2,1.7,0xa9cbd6):a()<o&&n.add(Rh,i.x,i.y,t,i.a,1.1));y=0;for(let e of u(f,12.5,p*8.4,6))if(g(e.x,e.y,8)&&h(e.x,e.y,3)&&v(e.x,e.y,8.5)&&a()<o){let r=y++%6;r===2?n.add(Ef,e.x,e.y,t+.4,e.a,11,.9,.9,0xcdd0cd):r===5?n.add(a()<.25?Hh:zh,e.x,e.y,t,e.a,1.1):n.add(Lh,e.x,e.y,t,e.a,1.15)}n.draw(l[0][0],l[0][1],e=>{e.color(0xf0e6d2,7);let n=Wh(l[0],4.4),r=n.length,a=Wh(l[0],5.4);for(let o=0;o<r;o+=2){let s=(o+2)%r;i((n[o]+n[s])/2,(n[o+1]+n[s+1])/2,l)&&Math.hypot(n[s]-n[o],n[s+1]-n[o+1])>6&&Z(e,[[n[o],n[o+1],t+.15],[n[s],n[s+1],t+.15],[a[s],a[s+1],t+.15],[a[o],a[o+1],t+.15]],[0,0,1])}})}var Jh=[[-471,-50,42.6],[-579,-284,32.4],[-696,-509,32.1]],Yh=[-.5,-.5,.5,-.5,.5,.5,-.5,.5],Xh=X(e=>{e.color(Y,5).walls([Yh],0,.8).color(Ih,8).box(0,0,1,1.1,.8,.96).color(0xa9cbd6,5).flat([[-.5,-.4,.5,-.4,.5,.4,-.5,.4]],.98)}),Zh=X(e=>{let t=[[.5,0],[.46,.45],[.22,.92],[-.22,.92],[-.46,.45],[-.5,0]];for(let n=0;n<5;n++){let[r,i]=t[n],[a,o]=t[n+1],s=n%4==0;e.color(s?Y:0xf4f1ea,s?5:7),Z(e,[[-.5,r,i],[.5,r,i],[.5,a,o],[-.5,a,o]],[0,r+a,1])}e.color(Ih,8);for(let n of[-.5,.5])Z(e,t.map(([e,t])=>[n,e,t]),[n,0,0])});function Qh(e,t=8,n=9,r=30){let i=[];for(let a of e){let o=c(a)>0==(a===e[0])?1:-1;for(let c of u([...a,a[0],a[1]],t,o*.5)){let a=-Math.sin(c.a)*o,l=Math.cos(c.a)*o,u=99;for(let t of e)for(let e=0;e<t.length;e+=2){let n=(e+2)%t.length,r=t[n]-t[e],i=t[n+1]-t[e+1],o=a*i-l*r,s=t[e]-c.x,d=t[e+1]-c.y,f=(s*i-d*r)/o,p=(s*l-d*a)/o;f>1&&f<u&&p>=0&&p<=1&&(u=f)}let d=u/2,f=c.x+a*d,p=c.y+l*d;d>n&&d<r&&s(f,p,e)>d*.55&&i.every(e=>Math.hypot(e.x-f,e.y-p)>t*.9)&&i.push({x:f,y:p,a:c.a,d})}}let a=e=>i.filter(n=>Math.hypot(e.x-n.x,e.y-n.y)<t*3.2&&Math.abs(Math.sin(e.a-n.a))<.3);for(let e=0;e<3;e++)i=i.map(e=>{let t=a(e),n=Math.cos(e.a),r=Math.sin(e.a),i=t.reduce((t,i)=>t+(i.y-e.y)*n-(i.x-e.x)*r,0)/t.length;return{...e,x:e.x-r*i,y:e.y+n*i}});return i.filter(t=>a(t).length>3&&s(t.x,t.y,e)>t.d*.55)}var $h=X(e=>{e.color(0x9a9d9b,8).box(0,0,1.6,1.6,0,5),e.color(0xe8e4da,8).prism(0,0,3.1,5,10.2,8)},e=>{e.color(0xe8e4da,8).prism(0,0,3.1,5,10.2,6)}),eg=X(e=>{e.color(0xd0cec6,8).flat([[-.3,-.5,.3,-.5,.3,.5,-.3,.5]],1);for(let t of[-1,1])Z(e,[[-.3,t*.5,0],[.3,t*.5,0],[.3,t*.5,1],[-.3,t*.5,1]],[0,t,0])},null),tg=X(e=>{e.color(0xe3dfd5,8).box(0,.4,5.2,5,5.2,9.9).color(0xc9c8c1,8).box(0,.4,5.6,5.2,9.9,10.4),e.color(4935506,8).box(0,3.4,4.4,1.2,5.4,9.5),e.color(4016724,8),Z(e,[[2.64,-.8,7],[2.64,1.8,7],[2.64,1.8,8.9],[2.64,-.8,8.9]],[1,0,0]),Z(e,[[-2.64,-.8,7],[-2.64,1.8,7],[-2.64,1.8,8.9],[-2.64,-.8,8.9]],[-1,0,0])},e=>{e.color(0xd9d5cb,8).box(0,.4,5.4,5.1,5.2,10.4).color(4935506,8).box(0,3.4,4.4,1.2,5.4,9.5)}),ng=X(e=>{e.color(9278100,8).box(-2.5,0,.5,.6,.8,6.4).box(2.5,0,.5,.6,.8,6.4).box(0,0,5,.5,2.4,3.1),e.color(3487802,8).box(-2.5,0,.8,2.2,0,1).box(2.5,0,.8,2.2,0,1),e.color(0xe8a23c,8).box(0,0,4.6,.6,4.6,5)},null);function rg(e,t,n,r,i,a,o,s,c){let l=Math.hypot(r-t,i-n),u=Math.atan2(i-n,r-t);if(e(Ef,(t+r)/2,(n+i)/2,o,u,l,a,s-o,0xf1ece0),!c)return;let d=Math.max(1,Math.floor(l/c));for(let c=0;c<=d;c++){let l=c/d;e(eg,t+(r-t)*l,n+(i-n)*l,o-.2,u,1,a+.5,s-o+.5,0)}}function ig(e,t){let n=(e,n)=>Math.min(...t.map(t=>i(e,n,t)?0:s(e,n,t))),r=(t,n,r)=>e.some((e,i)=>i!==r&&[0,e.length-2].some(r=>Math.hypot(e[r]-t,e[r+1]-n)<1.5));return e.map((e,t)=>{let i=e.length,a=[e[0],e[1]],o=[e[i-2],e[i-1]],s=r(...a,t),c=r(...o,t),l=n(...a),u=n(...o),d=Math.min(l,u)>5&&s!==c?c:u<l,f=[];for(let t=0;t<i;t+=2){let n=d?i-2-t:t;f.push(e[n],e[n+1])}return{p:f,free:!(d?s:c)}})}function ag(e,t){let{tiny:n}=t,r=(e,t,r,i,a,o,s,c,l)=>n.add(e,t,r,i,a,o,s,c,l);for(let{p:t,free:i}of ig(e.bridges,e.buildings.filter(e=>e.k===`terminal`).map(e=>e.p))){let e=t.length,a=e-2,o=i&&e>4&&Math.hypot(t[a]-t[a-2],t[a+1]-t[a-1])<5?a-2:a;for(let e=2;e<=o;e+=2){let a=t[e-2],s=t[e-1],c=t[e],l=t[e+1],u=Math.hypot(c-a,l-s);if(e===o&&i&&u>12){let e=.55,t=a+(c-a)*e,i=s+(l-s)*e,o=Math.atan2(l-s,c-a)-Math.PI/2;rg(r,a,s,t,i,4.3,5.6,9.6,4.2),rg(r,t,i,c,l,3.6,5.4,9.1,4.2),n.add(ng,a+(c-a)*.8,s+(l-s)*.8,0,o,1)}else rg(r,a,s,c,l,4.3,5.6,9.6,u>8?6:0);(e<o||!i)&&n.add($h,c,l,0,0,1)}if((o>2||Math.hypot(t[2]-t[0],t[3]-t[1])>12)&&n.add($h,t[0],t[1],0,0,.8,.8,1),i){let e=t[a]-t[a-2],r=t[a+1]-t[a-1];n.add(tg,t[o],t[o+1],0,Math.atan2(r,e)-Math.PI/2,1)}}}function og(e,t,n){let{tiny:r,homes:i}=n;for(let n of e.buildings)if(n.k===`terminal`){let e=n.p[0],i=c(e)>0?1:-1;for(let n=0;n<e.length;n+=2){let a=(n+2)%e.length,o=e[a]-e[n],s=e[a+1]-e[n+1],c=Math.hypot(o,s),l=s/c*i,u=-o/c*i;if(c<22)continue;let d=(e[n]+e[a])/2,f=(e[n+1]+e[a+1])/2,p=Math.atan2(s,o);if([10,16,24,32].some(e=>t.get(d+l*e,f+u*e)&1)&&![10,20,30].some(e=>t.get(d+l*e,f+u*e)&256)){r.add(Ef,d+l*4.4,f+u*4.4,9.4,p,c-2,8.8,.9,Ih),r.add(Ef,d+l*8.7,f+u*8.7,8.9,p,c-2,.5,1.9,0xe0603f);for(let e=-c/2+5;e<c/2-3;e+=11)r.add(Ef,d+o/c*e+l*7.8,f+s/c*e+u*7.8,.5,p,.7,.7,9,0xcfcabf);r.add(Ef,d+l*5,f+u*5,.5,p,c,9,.7,0xe6ded0)}}}for(let t of e.buildings)if(t.k===`station`){let e=l(t.p[0]);i.add(cg,e.x,e.y,t.h*Fh,e.a,e.w*.96,e.d*.9,33-t.h*Fh,0xf4e6cf),r.add(sg,e.x,e.y,33,e.a,e.w*1.04,e.d*1.06,1)}let o=e.stations.find(e=>e.name===`RailLink`);if(o)for(let n of e.rail)for(let i of u(n,14,6.5)){let s=Math.hypot(i.x-o.x+60,i.y-o.y+25);s>190||e.rail.some(e=>e!==n&&a(i.x,i.y,e).d<3.4)||t.get(i.x,i.y)&1||a(i.x,i.y,n).d<5||(r.add(Ef,i.x,i.y,.6,i.a,14.2,4.6,2.2,0xe6ded0),s<120&&(r.add(Ef,i.x,i.y,2.8,i.a,.6,.6,5,9411228),r.add(Ef,i.x,i.y,7.8,i.a,14.2,5,.6,0xe0603f)),t.box(i.x,i.y,14,8,i.a,1))}lg(e,n)}var sg=X(e=>{for(let t of[-.46,-.15,.15,.46])for(let n of[-.46,.46])e.color(0xd9d3c6,8).box(t,n,.012,.03,0,8.4);e.color(0xe9e0cf,8).box(0,.36,.98,.24,0,1).box(0,-.36,.98,.24,0,1);let t=e=>{let t=e/8*Math.PI;return[.5*Math.cos(t),8+4.6*Math.sin(t)]};for(let n=0;n<8;n++){let[r,i]=t(n),[a,o]=t(n+1);e.color(n===3||n===4?0xbcd6dc:0xfaf1e0,n===3||n===4?5:7),Z(e,[[-.5,r,i],[.5,r,i],[.5,a,o],[-.5,a,o]],[0,(r+a)/2,.5]),e.color(0xfaf5ea,8);for(let t of[-1,1])Z(e,[[t*.5,r,i],[t*.5,a,o],[t*.5,a*.93,8+(o-8)*.8],[t*.5,r*.93,8+(i-8)*.8]],[t,0,0])}}),cg=X(e=>{e.color(Y,0).walls([[-.5,-.5,.5,-.5,.5,.5,-.5,.5]],0,1).flat([[-.5,-.5,.5,-.5,.5,.5,-.5,.5]],1)});function lg(e,{tiny:t}){let n=e.buildings.find(e=>e.k===`tower`);if(!n)return;let{x:r,y:i}=l(n.p[0]),a=n.h*Fh+6;t.draw(r,i,e=>{let t=(t,n,a,o,s,c=s)=>{let l=Math.cos(t*.5236),u=Math.sin(t*.5236),d=(e,t,a)=>[r+l*e-u*n*t,i+u*e+l*n*t,a];Z(e,[d(s,1,a),d(s,-1,a),d(c,-1,o),d(c,1,o)],[l,u,0])};e.color(0xf3ece0,8).prism(r,i,8.15,0,64,12).prism(r,i,8.15,64,79,12,12.4);for(let n of[14,28,42,56]){e.color(6845040,6);for(let e=1.5;e<12;e+=3)t(e,.7,n-8,n-2,7.92);e.color(0xd9cfbd,8).prism(r,i,8.3,n,n+.8,12)}e.prism(r,i,13.4,79,80.2,12),e.color(9417389,6).prism(r,i,12,80.2,83.4,12,12.4).color(5210776,6).prism(r,i,12.4,83.4,a,12,14),e.color(0xf3ece0,8);for(let e=0;e<12;e++)t(e,.3,80.2,a,12.1,14.1),t(e,.13,80.2,82,13.2);e.color(0xfaf5ea,8).prism(r,i,14.8,a,a+1.4,12,13.8).prism(r,i,5,a+1.4,a+4,10,4.4),e.color(0x9a9d9b,8).prism(r,i,.5,a+4,a+25-7,5,.25).prism(r+3,i+1,.25,a+4,a+12,4,.1).prism(r-3,i-1.5,.25,a+4,a+11,4,.1),e.color(0xe0603f,8).prism(r,i,.7,a+25-7,a+25-6,5)})}var ug=791|n,dg=ug|232,fg=X(e=>{e.color(Y,2).flat([[-.5,-.5,.5,-.5,.5,.5,-.5,.5]],0)}),pg=1.203,mg=1.512;function hg(t,n,r,i,a){let o=e(99),{ground:s,tiny:u}=r;for(let e of t.buildings){let t=Math.abs(c(e.p[0]));if(e.k!==`other`||t<900||e.m)continue;let r=l(e.p[0]),d=Math.cos(r.a),f=Math.sin(r.a);if(n.get(r.x,r.y)&256||t/(r.w*r.d)<.5)continue;!(n.get(r.x+d*(r.w/2+12),r.y+f*(r.w/2+12))&72)&&n.free(r.x,r.y,r.w+34,r.d+38,r.a,2048)&&s.add(fg,r.x,r.y,.42+r.w%1*.04,r.a,r.w+34,r.d+38,1,Q(o,[0xd9d2c4,0xd2cbbe,0xded7c8]));let p=t>2600,m=o()<.5?1:-1;for(let e of[m,-m]){let t=p&&e===m,s=t?15:5.6,c=e*(r.d/2+(t?8.4:5.5)),l=0,h=0,g=o()<.75,_=t?4.3:Ap,v=r.w-8;for(let p=-v/2;p<v/2+_;p+=_){let m=r.x+p*d-c*f,y=r.y+p*f+c*d,b=p<v/2&&!(n.get(m,y)&ug)&&n.free(m,y,1,s,r.a,ug);if(t)o()<.16&&(g=!g),b&&g&&o()<.85*a&&u.add(o()<.8?Cf:xf,m,y,.6,r.a+(e>0?Math.PI:0)+(o()<.2?Math.PI:0),1.12,1.12,1.12,Q(o,[0xf4f0e6,0xf4f0e6,0xe6e2d8,0xd5d2ca,0xc8553d,4157327,0xd9a441,6130278]),0xd8553d),b&&n.box(m,y,4,16,r.a,512);else{if(b&&l<30){l||(h=p),l++;continue}if(l>3){let e=h+(l-1)*_/2;i.add(r.x+e*d-c*f,r.y+e*f+c*d,.5,r.a,l,.35+o()*.5,o()),n.box(r.x+e*d-c*f,r.y+e*f+c*d,l*_,8,r.a,512)}l=0}}}}}function gg(t,n,r,a,o){let s=e(17),[c,l,u,d]=t.meta.box;for(let[e,f]of _g.entries()){let[p,m,h,g]=ve[e],_=t.terminals?.[e]?.p;vg(t,n,r,a,o,s,f,(e,t)=>e>Math.max(c,p)&&e<Math.min(u,h)&&t>Math.max(l+20,m)&&t<Math.min(d-20,g)&&(!_||[[0,0],[45,0],[-45,0],[0,45],[0,-45]].every(([n,r])=>i(e+n,t+r,[_]))))}}var _g=[pg,mg];function vg(e,t,n,r,i,a,o,s){let{tiny:c,ground:l}=n,u=Math.cos(o),d=Math.sin(o),f=(e,t)=>Math.sin(e/190+Math.sin(t/130))+Math.sin(t/170-Math.sin(e/210)),p=110.8,m=[0xd3cbba,0xccc4b3,0xd6cfbf,0xc7bfae,0xcfc7b6],h=[0xa9665a,0xb9826a,0xc9a878,0xd9d0bc,9938831,7444896,5667474],g=0;for(let e=-12e3;e<12e3;e+=p)for(let n=-12e3;n<12e3;n+=40){let r=e*u-n*d,_=e*d+n*u;if(!s(r,_))continue;let v=7;for(;v>2&&!(s(r+u*7.2*v,_+d*7.2*v)&&s(r-u*7.2*v,_-d*7.2*v));)v--;if(v<3)continue;let y=v*14.4+5,b=(v-1)/2;if(!t.free(r,_,y-40,15,o,ug))continue;let x=(e,t)=>[r+e*u-t*d,_+e*d+t*u],S=[90,180,300,450,620].some(e=>(t.get(r-d*e,_+u*e)|t.get(r+d*e,_-u*e))&4),C=a(),w=!S&&[[p,0],[-110.8,0],[0,40],[0,-40]].some(([e,n])=>{let[r,i]=x(e,n);return!s(r,i)||!!(t.get(r,i)&17)});t.box(r,_,y,31,o,512);let T=m[Math.min(4,Math.max(0,Math.floor((f(r*2.3+400,_*2.3)+2)*1.25)))];if(w&&++g%3!=1){if(g%7==0){l.add(fg,r,_,.36,o,y+2,40,1,9341829);for(let e=-3;e<=3;e++)l.add(fg,...x(e*9.6,0),.38,o,.5,35,1,0xf1e9d6);for(let e=-3;e<3;e++)c.add(Ef,...x(e*9.6+4.8,0),.4,o,1.8,2.6,2.8,0xeae5da);for(let e of[-30,0,30])c.add(Ef,...x(e,0),.4,o,.6,.6,6,9277842);c.add(Ef,...x(0,0),6,o,y-8,9,.7,0xe3e6e4)}else{l.add(fg,r,_,.36,o,y+5,40,1,T);for(let e=0;e<12;e++)if(a()<.7){let[t,n]=x((e-5.5)*5.6,0);c.add(Cf,t,n,.4,o,1.08,1.08,1.08,0xe6e2d8)}}continue}let E=Math.round(n/40),D=Math.round(e/p);if(E%12==6&&D%5!=0){l.add(fg,r,_,.36,o,y+2,40,1,T),l.add(fg,r,_,.38,o,y+2,4.2,1,8221027);for(let e of[-.75,.75])l.add(fg,...x(0,e),.4,o,y+2,.22,1,4866104);if(a()<.6)for(let e=-2;e<=2;e++){let[t,n]=x(e*14.6,0);c.add(Ef,t,n,1.6,o,13.8,2.8,.9,5919564),c.add(Ef,t,n,2.5,o,12.2,2.5,a()<.5?5.4:2.7,Q(a,kf))}t.box(r,_,y,8,o,16);continue}if(E%15==0&&D%4!=0){l.add(fg,r,_,.36,o,y+5,40,1,T);continue}l.add(fg,r,_,.34,o,y+5,40,1,T),l.add(fg,...x(2.5,-2.5),.35,o,y+1,33,1,0xb5ac9b);let O=f(r*.8-900,_*.8+300)+(S?1.1:0);if(O<-1.7||O<-.9&&C>.85){for(let e of[-17.5,17.5])l.add(fg,...x(0,e),.36,o,y-6,.35,1,0xe8dfc9);if(C<.18){let e=Q(a,[0xe6e2d8,0xd5d2ca]);for(let t=0;t<8;t++)if(a()<.8*i){let[n,r]=x((t-3.5)*4.6,0);c.add(Cf,n,r,.4,o,1.08,1.08,1.08,e)}}continue}let k=O<.4;if(C<.985){let e=k?a()<.35?2:3:S?a()<.4?3:a()<.8?4:5:a()<.3?3:a()<.8?4:5,t=Math.floor((f(r*.9+2100,_*.9-700)+2)*1.75+(a()-.5)*2.4),n=h[Math.min(h.length-1,Math.max(0,t))],i=h[Math.min(h.length-1,h.indexOf(n)+1)],s=a()<(k?.12:.05)?Math.floor(a()*v):-1,l=a()<(k?.22:.1)?1+Math.floor(a()*7):-9,u=Array.from({length:v},(t,n)=>n===s?0:Math.max(1,e-+(n===0||n===v-1)-(a()<.1))).map(e=>Array.from({length:9},(t,n)=>!e||n===l||n===l+1||a()<.03?0:Math.max(1,e-+(a()<.1)))),d=[0,1,2,3,4].map(()=>a()<.9?n:i),p=(e,t)=>e<0||t<1||e>v-1||t>8?0:u[e][t]*2.9;for(let e=0;e<v;e++)for(let t=1;t<=8;t++){let n=p(e,t),r=a()<.985?d[t>>1]:Q(a,h);if(!n)continue;let i=(i,a,s,l,u)=>{if(u>=n)return;let[d,f]=x((e-b)*14.4+i,(t-4.5)*3.75+a);c.add(Tf,d,f,.4+u,o+s,l,1,n-u,r)};c.add(wf,...x((e-b)*14.4,(t-4.5)*3.75),.4+n,o,13.7,3.6,1,r),i(0,1.8,0,13.7,p(e,t+1)),i(0,-1.8,Math.PI,13.7,p(e,t-1)),i(6.85,0,-Math.PI/2,3.6,p(e+1,t)),i(-6.85,0,Math.PI/2,3.6,p(e-1,t))}if(!k&&a()<.2){let[e,t]=x((Math.floor(a()*(v-1))-b+.5)*14.4,0);c.add(yg,e,t,.4,o,1,1,1)}else if(!k&&a()<.15){let[e,t]=x((a()-.5)*y*.8,19.9);c.add(bg,e,t,.4,o+(a()<.5?0:Math.PI),1,1,1)}}else if(C<.97){let e=Q(a,[0xf4f0e6,0xe6e2d8,0xd5d2ca]);for(let t=0;t<15;t++)if(a()<.85*i){let[n,r]=x((t-7)*4.6,0);c.add(Cf,n,r,.4,o,1.08,1.08,1.08,a()<.8?e:4157327)}}}}var yg=X(e=>{e.color(0xcfa555,8);for(let t of[-3.2,3.2])for(let n of[-17.6,17.6])e.box(t,n,1.3,1.3,0,20);for(let t of[-17.6,17.6])e.box(0,t,8,1.4,0,1.3);for(let t of[-3.2,3.2])e.box(t,0,1.6,37.5,19,21.2);e.color(0xf1ece0,8).box(0,6,5.6,4.6,18.4,22),e.color(4016724,8).box(-3.2,-15.5,1.8,2.6,15,18)}),bg=X(e=>{e.color(0xdcd5c3,8);for(let t of[-2.4,2.4])for(let n of[-4.6,4.6])e.box(t,n,.5,.6,0,11.5);e.box(0,0,5.4,10,11,12.2),e.color(0xc8553d,8).box(2.6,4.2,1.6,1.8,9,11.5)});function xg(e){let t=(e.industrial??[]).map(e=>{let t=e[0],n=1/0,r=1/0,i=-1/0,a=-1/0;for(let e=0;e<t.length;e+=2)n=Math.min(n,t[e]),i=Math.max(i,t[e]),r=Math.min(r,t[e+1]),a=Math.max(a,t[e+1]);return{p:e,a:n,b:r,c:i,d:a}});return(e,n)=>ye(e,n,250)||t.some(t=>e>t.a&&e<t.c&&n>t.b&&n<t.d&&i(e,n,t.p))}function Sg(t,n,r){let i=new Set;for(let e of[`minor`,`mid`,`major`])for(let n of t.roads[e])for(let e of u(n.p,40))for(let t=-2;t<=2;t++)for(let n=-2;n<=2;n++)t*t+n*n<6&&i.add(`${Math.floor(e.x/60)+t},${Math.floor(e.y/60)+n}`);let a=xg(t),o=e(404),{homes:s,ground:c,plant:l}=r,[d,f,p,m]=t.meta.box,h=-.55,g=Math.cos(h),_=Math.sin(h);for(let e=-14e3;e<14e3;e+=34)for(let t=-14e3;t<14e3;t+=34){let u=(d+p)/2+e*g-t*_,v=(f+m)/2+e*_+t*g;if(u<d+30||u>p-30||v<f+30||v>m-30||ye(u,v,60))continue;if(!i.has(`${Math.floor(u/60)},${Math.floor(v/60)}`)){let e=Math.sin(u/210+Math.sin(v/160)*1.3)+Math.sin(v/185-Math.sin(u/240)*1.2),t=e>.5?3:e>-.3?1:+(o()<.12);for(let e=0;e<t;e++){let e=u+(o()-.5)*40,t=v+(o()-.5)*40;n.get(e,t)&dg||up(l,o,e,t,1.1,4)}continue}if(Math.round(e/34)%4==0||Math.round(t/34)%5==0||!n.free(u,v,30,30,h,dg))continue;n.box(u,v,28,28,h,512);let y=o();if(y<.1){for(let e=0;e<3;e++)up(l,o,u+(o()-.5)*20,v+(o()-.5)*20,1,4);continue}if(!a(u,v)){fp(o,r,u,v,h,24,28);continue}c.add(fg,u,v,.3,h,32,32,1,Q(o,[0xd9d2c4,0xd2cbbe,0xded7c8,0xcfc8bc]));let b=12+o()*16,x=10+o()*12,S=y<.5?6+o()*6:10+o()*8;s.add(wg,u,v,0,h,b,x,S,Q(o,[0xe9dcc0,0xd8c5aa,0xc48368,0xcfdbe0,0xf0d9b8,0xb8705a,0xe4dfd4]),Q(o,[0xd8d0c2,0xc9c2b6,0xe4dccb,0xb9b3aa,0xa9bcc0,9411235]),Q(o,[0xf2e8d6,0xc8553d,4157327,6130278,0xd9a441]))}}function Cg(t,n,r,i,a,o){let s=xg(t),c=e(230),{tiny:l,ground:d,homes:f,plant:p}=i;for(let[e,m]of[[44,34],[26,20]])for(let h of[`mid`,`minor`])for(let g of t.roads[h])if(!g.b)for(let t of[-1,1])for(let _ of u(g.p,e+5,t*(g.w*1.15/2+4+m/2))){if(!n.free(_.x,_.y,e+2,m,_.a,dg)||r.get(_.x,_.y)&1024)continue;let u=Math.cos(_.a),g=Math.sin(_.a),v=c(),y=!ye(_.x,_.y),b=(e,n)=>[_.x+e*u-n*g*t,_.y+e*g+n*u*t],x=_.a+(t<0?Math.PI:0);if(!(v>.93||!y&&c()<.9)){if(n.box(_.x,_.y,e,m,_.a,512),v>.8){if(!y)continue;for(let t=0;t<e/7;t++){let[t,n]=b((c()-.5)*e,(c()-.5)*m);up(p,c,t,n,1.1,4)}d.add(fg,_.x,_.y,.3,_.a,e,m,1,0xb9c79b)}else if(h===`minor`&&!s(_.x,_.y)){let t=e>30?2:1;for(let n=0;n<t;n++){let[r,a]=b((n-(t-1)/2)*(e/t),0);fp(c,i,r,a,x,e/t-1,m)}}else if(d.add(fg,_.x,_.y,.36,_.a,e+2,m+4,1,Q(c,[0xd9d2c4,0xd2cbbe,0xded7c8,0xcfc8bc])),v<(y?.5:.3)){let t=e*(.55+c()*.35),n=m*.42,r=5.5+c()*4,o=b((c()-.5)*(e-t)*.8,m*.22),s=Q(c,[0xd8d0c2,0xc9c2b6,0xe4dccb,0xb9b3aa,0xa9bcc0]);f.add(wg,o[0],o[1],0,x,t,n,r,Q(c,[0xe9dcc0,0xd8c5aa,0xc48368,0xcfdbe0,0xf0d9b8,0xb8705a]),s,Q(c,[0xf2e8d6,0xc8553d,4157327,6130278,0xd9a441])),i.fine.add(Ef,o[0]+u*t*.2,o[1]+g*t*.2,r+.3,x,2.2,1.8,1.4,0xdad7cf);let l=b(0,-m*.26);a.add(l[0],l[1],.5,_.a,Math.floor((e-4)/Ap),.35+c()*.5,c())}else if(v<.55)for(let t of m>30?[-10,.6,10.5]:[-5,5]){let n=b(0,t);a.add(n[0],n[1],.5,_.a,Math.floor((e-4)/Ap),.4+c()*.55,c())}else for(let t=-e/2+4;t<e/2-2;t+=4.4)if(c()<.6*o){let e=b(t,m>30?4:0);l.add(Cf,e[0],e[1],.5,x+(c()<.2?Math.PI:0),1.1,1.1,1.1,Q(c,[0xf4f0e6,0xf4f0e6,0xe6e2d8,0xd5d2ca,0xc8553d,4157327,0xd9a441]))}}}}var wg=X(e=>{let t=e=>[[-e,-e,e,-e,e,e,-e,e]];e.color(Y,0).walls(t(.5),0,1).color(Id,7).flat(t(.5),1),e.color(Ld,8).box(0,-.53,1,.1,.62,.8)});function Tg(t,n,r,i){let a=e(61);for(let e of t.rail){let t=u(e,19.5),o=a()<.25,s=a(),c=Q(a,kf);for(let e of t){if(a()<.07&&(o=a()<.2,s=a(),c=Q(a,kf)),!o||a()>i||!ye(e.x,e.y,400)||n.get(e.x,e.y)&5)continue;let t=e.a-Math.PI/2,l=r.tiny;s<.4?(l.add(Ef,e.x,e.y,1.8,e.a,18,3,1.1,5919564),l.add(Ef,e.x,e.y,2.9,e.a,14,2.9,a()<.6?6.6:3.3,Q(a,kf))):s<.7?l.add(Ef,e.x,e.y,1.9,e.a,18,3.2,4.4,a()<.7?c:9071186):l.add(Eg,e.x,e.y,1.8,t,1,1,1,a()<.6?4146248:0xe6e2d8)}}}var Eg=X(e=>{e.color(Y,8);for(let t=0;t<6;t++){let n=t/6*3.1416-.2,r=(t+1)/6*3.1416+.2;Z(e,[[1.6*Math.cos(n),-8.5,2+1.6*Math.sin(n)],[1.6*Math.cos(n),8.5,2+1.6*Math.sin(n)],[1.6*Math.cos(r),8.5,2+1.6*Math.sin(r)],[1.6*Math.cos(r),-8.5,2+1.6*Math.sin(r)]],[Math.cos((n+r)/2),0,Math.sin((n+r)/2)])}e.box(0,0,1,1,3.4,4.2)}),Dg=X(e=>{e.color(9277842,8);for(let[t,n]of[[1,0],[-1,0],[0,1]])Z(e,[[-.2*n,.2*t,0],[.2*n,-.2*t,0],[.2*n,-.2*t,9],[-.2*n,.2*t,9]],[t,n,0]);e.color(0xe9e4d8,8).flat([[0,-.35,2.8,-.35,2.8,.35,0,.35]],9.1)}),Og=X(e=>{e.color(9146514,8).box(-.5,0,.04,.6,0,9).box(.5,0,.04,.6,0,9).box(0,0,1,.5,8.3,9),e.color(3109719,8).box(-.2,-.5,.3,.3,6.6,10).box(.22,-.5,.32,.3,6.8,9.8),e.color(0xeef2ea,8);for(let[t,n]of[[-.2,8.9],[-.2,7.6],[.22,8.4]])Z(e,[[t-.1,-.68,n],[t+.1,-.68,n],[t+.1,-.68,n+.5],[t-.1,-.68,n+.5]],[0,-1,0])}),kg=X(e=>{e.color(8093568,8).prism(0,0,.7,0,15,6),e.color(0xfaf5ea,8).box(0,0,16,1,13,21),e.color(Y,8);for(let t of[-.55,.55])Z(e,[[-7.3,t,13.8],[7.3,t,13.8],[7.3,t,20.2],[-7.3,t,20.2]],[0,t,0])}),Ag=X(e=>{e.color(0xd8d3c8,8).prism(0,0,.3,0,8,4,.2),e.color(0xe8772e,8),jg(e)});function jg(e){for(let t=0;t<4;t++){let n=7.5,r=.9-t*.14,i=.9-(t+1)*.14;e.color(t%2?0xfaf5ea:0xe8772e,8);for(let a of[-1,1])Z(e,[[t*1.3,a*r,n],[(t+1)*1.3,a*i,n],[(t+1)*1.3,0,n+i],[t*1.3,0,n+r]],[0,a,1])}}var Mg=X(e=>{e.color(0xbfc4c0,8);for(let t of[-1,1])Z(e,[[-6,t*.12,0],[6,t*.12,0],[6,t*.12,2.3],[-6,t*.12,2.3]],[0,t,0])});function Ng(t,n,r,a,o){let s=e(8),c=a.fine;for(let e of[`mid`,`major`])for(let i of t.roads[e]){if(s()>o)continue;let t=i.w/2+1,a=e===`major`?64:52;for(let o of[-1,1])for(let s of u(i.p,a*2,o*-t,o<0?a/2:a*1.5))e===`major`&&o>0||!(r.get(s.x,s.y)&1024)&&!(n.get(s.x,s.y)&2566)&&c.add(Dg,s.x,s.y,.5,s.a+(o<0?-Math.PI/2:Math.PI/2));if(e===`major`&&i.w===13)for(let e of u(i.p,900,0,420))s()<.55&&!i.b&&c.add(Og,e.x,e.y,.6,e.a-Math.PI/2,i.w*1.15+4,1,1);if(e===`major`&&i.w===13)for(let e of u(i.p,1300,-22,700))n.free(e.x,e.y,14,8,e.a,2839)&&!(r.get(e.x,e.y)&1024)&&c.add(kg,e.x,e.y,0,e.a-1.2,1,1,1,Q(s,[0xd9a441,7315624,0xc8553d,6130278]))}for(let e of t.airfield){let t=[...e[0],e[0][0],e[0][1]];for(let e of u(t,12))n.get(e.x,e.y)&23||c.add(Mg,e.x,e.y,.4,e.a)}for(let e of t.lots){let t=l(e[0]),n=Math.hypot(t.w,t.d)/2;for(let r=Math.ceil((t.x-n)/46)*46;r<t.x+n;r+=46)for(let a=Math.ceil((t.y-n)/46)*46;a<t.y+n;a+=46)i(r,a,e)&&s()<o&&c.add(Dg,r,a,.5,t.a)}for(let e of t.runways)for(let[t,r]of[[e.ends[0],e.ends[1]],[e.ends[1],e.ends[0]]]){let e=Math.hypot(t.x-r.x,t.y-r.y),i=(t.x-r.x)/e,a=(t.y-r.y)/e,o=t.x+i*190,s=t.y+a*190,l=Math.atan2(a,i);if(n.free(o,s,8,44,l,2311))for(let e=-7;e<8;e++)c.add(Ef,o-a*e*2.8,s+i*e*2.8,.4,l,2.2,.5,2.4,0xe8641f)}t.socks?.forEach((e,t,n)=>{t%2==0&&c.add(Ag,n[t],n[t+1],.4,.6,1.5)})}function Pg(e,t){let n=innerWidth<700?.45:1,r,i,a=new sf,o=new sf,s=new Fp,c=new Fp;c.add(0,0,-60,0,1,0,0);let l=c.build();e.scene.add(...l);let u={homes:a,plant:a,tiny:a,ground:a,fine:a.small},d=[()=>{r=p(t)},()=>{i=m(t);for(let e of Ee(t))r.box(e.x-e.uy*4,e.y+e.ux*4,250,62,Math.atan2(e.uy,e.ux),512)},()=>dp(t,r,u,s),()=>pp(t,r,u,s,n),()=>hg(t,r,u,s,n),()=>gg(t,r,u,s,n),()=>Cg(t,r,i,u,s,n),()=>Sg(t,r,u),()=>Tg(t,r,u,n),()=>Ng(t,r,i,u,n),()=>Ff(t,Ee(t),P(t),o),()=>Rp(t,r,s),()=>Gh(t,r,u,n),()=>ag(t,u),()=>og(t,r,u),()=>nm(t,r,u,n),()=>mp(t,r,u),()=>gp(t,r,i,u,n)],f=kp(),h=[null,null,null],g=[[12,9],[12,9],[12,9]],_=e=>wd.light?0:e,v=_(e.level().level),y=[],b=[],x=!1,S=null,C=1,w=!1,T=()=>{let e=[v,1,2,0].find(e=>h[e]);for(let e of y)e.visible=!1;y=e===void 0?[]:h[e];for(let e of y)e.visible=!0;y.length&&!w&&(w=!0,E())},E=()=>{let t=performance.now(),n=matchMedia(`(prefers-reduced-motion: reduce)`).matches,r=i=>{let a=n?1:Math.min(1,(i-t)/550);C=.06+.94*(1-(1-a)**3);for(let e of[...h.flat(),...b])e&&(e.scale.y=C,e.visible||=b.includes(e));e.renderer.shadowMap.needsUpdate=!0,e.requestRender(),a<1&&requestAnimationFrame(r)};r(t)},D=t=>{if(h[t]||x)return;x=!0;let n=new af(...g[t]),r=a.bake(t,n),i=new af(4,3),s=o.bake(t,i);d.push(r,s,function*(){let r=h[t]=[...yield*n.slowly(f),...yield*i.slowly(f,!1)];for(let t of r)t.visible=!1,t.scale.y=C,e.scene.add(t);x=!1;let a=y;if(T(),S?.(),S=null,y===a?wd.small||d.push(()=>{y!==r&&e.prime(r)}):(e.renderer.shadowMap.needsUpdate=!0,e.requestRender()),wd.small){h.forEach((t,n)=>{if(t&&t!==y){for(let n of t)e.scene.remove(n),n.geometry.dispose();h[n]=null}}),h[v]||D(v);return}let o=[v,1,2,0].find(e=>!h[e]);o!==void 0&&D(o)}),O||(O=!0,setTimeout(j))},O=!1,k=e=>console.error(e),A=0,j=()=>{O=!0;let t=e.busy();if(t&&++A%20){setTimeout(j,100);return}let n=performance.now();try{for(;d.length;){let e=d[0]();if(e!==!0&&(e&&e.next().done===!1?d[0]=()=>e:d.shift()),t||performance.now()-n>8){setTimeout(j);return}}}catch(e){d.length=0,k(e)}O=!1};return new Promise((t,n)=>{S=t,k=n,d.push(()=>{b=s.build(),e.scene.remove(...l);for(let t of b)t.visible=!1,e.scene.add(t);e.addLevel((e,t)=>{v=_(e),h[v]?T():D(v);for(let e of b)e.geometry.setDrawRange(0,t<.58?12:1/0)}),D(v)});let r=!1;e.onRender(()=>{r||(r=O=!0,setTimeout(j))})})}function Fg(e,t){let[n,r,i,a]=t.meta.box,o=new Lo({uniforms:xp,transparent:!0,premultipliedAlpha:!0,depthWrite:!1,vertexShader:`varying vec2 vP; void main() { vec4 w = modelMatrix * vec4(position, 1.0); vP = w.xz; gl_Position = projectionMatrix * viewMatrix * w; }`,fragmentShader:`varying vec2 vP; uniform sampler2D uNoise; uniform vec4 uBox; uniform vec3 uFog;
${Cp}
void main() {
  // Dithered within the fade, so it does not band; flat beyond it, so the loading picture packs small.
  float a = edge(vP);
  if (a < 1.0) a = clamp(a + dither() / 255.0, 0.0, 1.0);
  if (a < 0.002) discard;
  gl_FragColor = vec4(uFog, 1.0);
  #include <colorspace_fragment>
  gl_FragColor *= a;
}`}),s=new da(new Oo(6e4,6e4),o);s.rotation.x=-Math.PI/2,s.position.set((n+i)/2,24,-(r+a)/2),s.renderOrder=5,e.scene.add(s)}var Ig=64,Lg=[[0,1],[.15,.95],[.32,.76],[.5,.5],[.68,.26],[.85,.08],[1,0]];function Rg(e,t,n){let[r,i,a,o]=e.meta.box,s=document.createElement(`canvas`),c=t/(a-r);s.width=t,s.height=Math.round(c*(o-i));let l=s.getContext(`2d`);l.setTransform(c,0,0,-s.height/(o-i),-r*c,o*s.height/(o-i)),l.lineJoin=l.lineCap=`round`,l.fillStyle=n,l.fillRect(r,i,a-r,o-i);let u=(e,t)=>{l.moveTo(e[0],e[1]);for(let t=2;t<e.length;t+=2)l.lineTo(e[t],e[t+1]);t&&l.closePath()};return{c:s,x:l,line:u,polys:e=>{l.beginPath();for(let t of e)for(let e of t)u(e,!0)}}}function zg(e,t){let n=new Ra(e);return n.colorSpace=t,n.minFilter=Me,n.anisotropy=4,wd.small&&!wd.light&&(n.onUpdate=()=>{e.width=0}),n}function Bg(e,t){let{c:n,x:r,polys:i}=Rg(e,t,`#000`),a=new Map,o=e=>{let t=document.createElement(`canvas`),n=Ig/2;t.width=t.height=Ig;let r=t.getContext(`2d`),i=r.createRadialGradient(n,n,0,n,n,n);for(let[t,n]of Lg)i.addColorStop(t,`rgba(${e>>16},${e>>8&255},${e&255},${n})`);return r.fillStyle=i,r.fillRect(0,0,Ig,Ig),a.set(e,t),t},s=(e,t,n,i,s)=>{r.globalAlpha=s,r.drawImage(a.get(i)??o(i),e-n,t-n,2*n,2*n)},c=(e,t,n)=>{i(e),r.globalAlpha=n,r.fillStyle=t,r.fill(`evenodd`)};r.globalCompositeOperation=`screen`;for(let t of k(e))t.kind===`major`?s(t.x,t.y,46,0xf09648,.52):t.kind===`mid`?s(t.x,t.y,36,0xeca45c,.56):s(t.x,t.y,25,0xd89c5c,.48);for(let t of M(e))s(t.x,t.y,50,9413848,.17);for(let t of P(e))for(let e of v([t.x,t.y,t.x+t.ux*t.len,t.y+t.uy*t.len],58))s(e.x-t.uy*12,e.y+t.ux*12,62,0xffa04a,.58);for(let t of Ee(e))for(let e=0;e<4;e++){let n=e%2*92-46,r=-118-(e>>1)*62;s(t.x+t.ux*n+t.uy*r,t.y+t.uy*n-t.ux*r,96,0xf09a4c,.48)}c(e.apron,`#3a3c4c`,.62);for(let t of ee(e))s(t.x,t.y,54,0xe8c698,.42);for(let t of j(e))s(t.x,t.y,96,0xffd296,.8);for(let t of e.buildings){let e=(e,n,r,i)=>{for(let a of v(y(t.p[0]),e))s(a.x,a.y,n,r,i)};if(t.k===`terminal`)e(20,48,0xffb468,.27);else if(t.k===`station`||t.k===`tower`)e(22,46,0xffb46c,.24);else if(t.k===`hangar`)e(40,70,0xe8c48c,.27);else if(t.k===`parking`){let[e,n,r,i]=x(t.p[0]);for(let t=e+16;t<r;t+=34)for(let e=n+16;e<i;e+=34)s(t,e,34,0xa9b9e6,.24)}else t.h>14&&e(46,34,0xffbe78,.2)}let l=D(e);for(let e of l.edge)s(e.x,e.y,20,3103999,.34);for(let e of l.center)s(e.x,e.y,12,g,.2);for(let t of O(e))s(t.x,t.y,20,_,.6);for(let t of e.runways){let[e,n]=t.ends,r=t.widthM/2+2;for(let t of v([e.x,e.y,n.x,n.y],30,0)){for(let e of[-r,r])s(t.x+t.uy*e,t.y-t.ux*e,32,0xe6d8c0,.27);s(t.x,t.y,44,0xc8c0b4,.1)}for(let[r,i]of[[e,n],[n,e]]){let e=Math.hypot(i.x-r.x,i.y-r.y),n=(i.x-r.x)/e,a=(i.y-r.y)/e,o=t.widthM/2,c=(e,t,i,o,c)=>s(r.x+n*e+a*t,r.y+a*e-n*t,i,o,c);for(let e=-o;e<=o;e+=o/2)c(r.displacedM-3,e,34,g,.2),c(-2,e,28,h,.22);if(r.tdz)for(let e=40;e<900;e+=60)c(r.displacedM+e,0,30,0xfff0d4,.2);if(r.als)for(let e=30;e<=730;e+=61)c(r.displacedM-e,0,e>270?22:30,0xfff2da,.45)}}r.globalCompositeOperation=`multiply`,c(e.buildings.filter(e=>e.k===`terminal`||e.k===`hangar`).map(e=>e.p),`#8a8694`,1),c(e.water,`#3a4658`,1);for(let e of a.values())e.width=0;return n}function Vg(e,t){let{c:n,x:r,line:i,polys:a}=Rg(e,t,`#fff`),o=`#1c2036`,s=(e,t,n=5)=>{r.strokeStyle=o,r.globalAlpha=1-(1-t)**(1/n);for(let t=1;t<=n;t++)r.lineWidth=2*e*t/n,r.stroke()},c=[e.roads.major,e.roads.mid,e.roads.minor].flat().filter(e=>e.b);for(let e of c)r.beginPath(),i(e.p,!1),s(e.w*.6+8,.3,4);r.globalAlpha=1,r.strokeStyle=`#fff`;for(let e of c)r.lineWidth=e.w*1.15,r.beginPath(),i(e.p,!1),r.stroke();r.beginPath();for(let t of e.guideway)i(t,!1);s(9,.26,4);for(let[t,n,i,c]of[[0,8,6,.3],[8,14,10,.36],[14,30,15,.42],[30,999,24,.46]])a(e.buildings.filter(e=>e.h>=t&&e.h<n&&!e.m).map(e=>e.p)),s(i,c),r.fillStyle=o,r.globalAlpha=c,r.fill();return a(e.buildings.filter(e=>e.m).map(e=>e.p)),s(6,.24,3),n}function Hg(e,t){let{c:n,x:r,polys:i}=Rg(e,t,`#000`);r.fillStyle=`#fff`;for(let t of e.water)i([t]),r.fill(`evenodd`);let a=document.createElement(`canvas`);a.width=n.width,a.height=n.height;let o=a.getContext(`2d`);return o.filter=`blur(${Math.round(t/46)}px)`,o.drawImage(n,0,0),o.filter=`none`,o.globalCompositeOperation=`multiply`,o.drawImage(n,0,0),n.width=0,a}function Ug(e){let{c:t,x:n,line:r,polys:i}=Rg(e,512,`#000`);n.strokeStyle=n.fillStyle=`#f00`,n.lineWidth=230,n.beginPath();for(let t of[e.roads.major,e.roads.mid,e.roads.minor].flat())t.b||r(t.p,!1);n.stroke(),n.lineWidth=60;for(let t of[e.buildings.map(e=>e.p),(e.terminals??[]).map(e=>[e.p])])i(t),n.fill(),n.stroke();let a=document.createElement(`canvas`);a.width=t.width,a.height=t.height;let o=a.getContext(`2d`);return o.filter=`blur(5px)`,o.drawImage(t,0,0),o.filter=`none`,n.globalCompositeOperation=`source-over`,n.fillStyle=`#000`,n.fillRect(e.meta.box[0],e.meta.box[1],e.meta.box[2]-e.meta.box[0],e.meta.box[3]-e.meta.box[1]),i(e.islands.filter(e=>e[0][0]>1500)),n.fillStyle=n.strokeStyle=`#0f0`,n.fill(),n.stroke(),o.globalCompositeOperation=`lighter`,o.drawImage(t,0,0),t.width=0,a}function Wg(e){let t=wd.light?512:wd.small?1024:2048;xp.uGlowMap.value=zg(Bg(e,t),Gt),xp.uShade.value=zg(Vg(e,t),``),xp.uTown.value=zg(Ug(e),``),xp.uDepth.value=zg(Hg(e,Math.min(t,1024)),``)}function Gg(e,t){let n=e.controls,r=e.camera;t.tabIndex=0,n.keyPanSpeed=48,n.listenToKeyEvents(t),t.addEventListener(`keydown`,t=>{let i=t.ctrlKey||t.metaKey||t.altKey?0:`+=`.includes(t.key)?1.3:`-_`.includes(t.key)?1/1.3:0;i&&(r.zoom=Math.min(n.maxZoom,Math.max(n.minZoom,r.zoom*i)),r.updateProjectionMatrix(),e.requestRender())})}var Kg=[],qg=[],Jg={w:innerWidth,h:innerHeight};addEventListener(`resize`,()=>{Jg.w=innerWidth,Jg.h=innerHeight});var Yg=(e,t)=>{e.hidden!==t&&(e.hidden=t)},Xg=[0,0,0,0],Zg=(e,t)=>Math.min(Jg.w-t/2-16-Xg[1],Math.max(t/2+16+Xg[3],e)),Qg=(e,t)=>t.some(t=>e[0]<t[2]&&e[2]>t[0]&&e[1]<t[3]&&e[3]>t[1]),$g=new WeakMap,e_=devicePixelRatio;addEventListener(`resize`,()=>{$g=new WeakMap,e_=devicePixelRatio});function t_(e,t,n,r=!0){let i=e.className.replace(` under`,``)+e.textContent,a=$g.get(e);if(a?.[0]!==i){let t=e.getBoundingClientRect();$g.set(e,a=[i,t.width/2,t.height,``])}let o=`translate(${Math.round((t-a[1])*e_)/e_}px,${Math.round((n-(r?a[2]:0))*e_)/e_}px)`;a[3]!==o&&(e.style.transform=a[3]=o)}var n_;function r_(e,t){let n=[`#caption`,`.sf-camera-controls`,`.lm-zoom`,`#sf-osm-credit`,`#alert`,`#side`,`#compass`,`#full`].map(e=>document.querySelector(e)).filter(e=>!!e),r=[`#views`,`#chips`,`#dock`,`#maplegend`],i=()=>{for(let e of r){let t=document.querySelector(e);t&&!n.includes(t)&&(n.push(t),n_?.observe(t))}qg=n.filter(e=>e.offsetWidth).map(e=>{let t=e.getBoundingClientRect();return[t.left-4,t.top-4,t.right+4,t.bottom+4]});let i=getComputedStyle(t);Xg=[i.paddingTop,i.paddingRight,i.paddingBottom,i.paddingLeft].map(e=>parseFloat(e)||0),Xg[0]&&qg.push([0,0,innerWidth,Xg[0]]),Xg[2]&&qg.push([0,innerHeight-Xg[2],innerWidth,innerHeight]),e.requestRender()},a=matchMedia(`(max-width: 640px), (max-height: 500px) and (pointer: coarse)`),o=0;n_=new ResizeObserver(()=>{clearTimeout(o),a.matches?i():o=window.setTimeout(i,90)});for(let e of n)n_.observe(e);addEventListener(`resize`,i),i()}var i_=[];function a_(e,t=40){let[n,r,i,a]=e.meta.box,o=Math.ceil((i-n)/t),s=Math.ceil((a-r)/t),c=new Uint8Array(o*s);for(let i of e.water)for(let e=0;e<s;e++){let a=r+(e+.5)*t,s=[];for(let e of i)for(let t=0,n=e.length-2;t<e.length;n=t,t+=2)e[t+1]>a!=e[n+1]>a&&s.push(e[t]+(a-e[t+1])*(e[n]-e[t])/(e[n+1]-e[t+1]));s.sort((e,t)=>e-t);for(let r=0;r+1<s.length;r+=2)for(let i=Math.max(0,Math.ceil((s[r]-n)/t-.5));i<o&&n+(i+.5)*t<s[r+1];i++)c[e*o+i]=1}return(e,i)=>{let a=Math.floor((e-n)/t),l=Math.floor((i-r)/t);return a>=0&&l>=0&&a<o&&l<s&&c[l*o+a]===1}}var o_={"Charleston Harbor":{box:[-200,-4600,3800,-2200],at:[1500,-3400]},"Cooper River":{box:[-2300,2400,-1400,4300],at:[-1850,3300]},"Wando River":{box:[300,2500,1500,3900],at:[1e3,3e3]},"Town Creek":{box:[-2200,700,-1500,2e3],at:[-1800,1300]}},s_=[[`Charleston Harbor`,1500,-3400,0,`water`],[`Cooper River`,-1850,3300,0,`water`],[`Wando River`,1e3,3e3,0,`water`],[`Town Creek`,-1800,1300,0,`water`],[`Wando Welch Terminal`,2450,3950,0,`area plate`],[`Leatherman Terminal`,-2850,4500,0,`area plate`],[`Columbus Street Terminal`,-2e3,-450,0,`area plate`],[`Downtown Charleston`,-2900,-2e3,0,`area`],[`Mount Pleasant`,2600,400,0,`area`],[`Daniel Island`,-300,4700,0,`area`],[`Drum Island`,-1390,909,0,`area`],[`Patriots Point`,700,-1300,0,`area`],[`Fort Sumter`,3310,-5420,0,`area`],[`Castle Pinckney`,-120,-2985,0,`area`],[`Ravenel Bridge`,-420,150,0,`area`],[`USS Yorktown`,139,-1064,45,`area`,1.2]];function c_(e,t,n){let r=[],i=[],a=(t,n,i,a,o,s=0,c=99)=>{let l=document.createElement(`span`);l.className=`label ${n}`,l.textContent=t,e.append(l);let u={el:l,at:new G(i,o,-a),minZoom:s,maxZoom:c,w:0,h:0,pill:n.startsWith(`flow`)};return r.push(u),u};for(let[e,t,n,r,i,o]of s_){let s=a(e,i,t,n,r,o??0,5),c=o_[e];if(!c)continue;let l=[];for(let e=c.box[0];e<=c.box[2];e+=150)for(let t=c.box[1];t<=c.box[3];t+=150)l.push(new G(e,0,-t));l.sort((e,t)=>Math.hypot(e.x-c.at[0],-e.z-c.at[1])-Math.hypot(t.x-c.at[0],-t.z-c.at[1])),s.spots=l}let o=a_(n),s=new Ws,c=new Gi(new G(0,1,0),-.8),l=new W,u=new G,d=(e,n)=>(l.set(e/Jg.w*2-1,1-n/Jg.h*2),s.setFromCamera(l,t.camera),!!s.ray.intersectPlane(c,u)&&o(u.x,-u.z)),f=new G,p=()=>i_.map(e=>{let n=Math.cos(e.a),r=Math.sin(e.a),i=[[e.len/2,e.w],[e.len/2,-e.w],[-e.len/2-e.back,e.w],[-e.len/2-e.back,-e.w]],a=1/0,o=1/0,s=-1/0,c=-1/0;for(let[l,u]of i){f.set(e.x+l*n-u*r,1,-(e.y+l*r+u*n)).project(t.camera);let i=(f.x+1)*Jg.w/2,d=(1-f.y)*Jg.h/2;a=Math.min(a,i),s=Math.max(s,i),o=Math.min(o,d),c=Math.max(c,d)}return[a-6,o-6,s+6,c+6]}).filter(e=>e[2]>0&&e[0]<Jg.w&&e[3]>0&&e[1]<Jg.h),m=(e,t)=>{if(e[0]<16||e[1]<16||e[2]>Jg.w-16||e[3]>Jg.h-16||Qg(e,qg)||Qg(e,t))return!1;let n=[e[0]-9,(e[0]+e[2])/2,e[2]+9],r=[e[1]-9,(e[1]+e[3])/2,e[3]+9];for(let e of n)for(let t of r)if(!d(e,t))return!1;for(let t of[e[0]+(e[2]-e[0])/4,e[2]-(e[2]-e[0])/4])for(let n of[e[1]-9,e[3]+9])if(!d(t,n))return!1;return!0};r_(t,e);let h=new G;return t.onRender(()=>{let{w:e,h:n}=Jg,i=t.camera.zoom;Kg=[...qg];let a=null;for(let o of r){if(o.spots){o.w||(o.el.hidden=!1,o.w=o.el.offsetWidth,o.h=o.el.offsetHeight),a??=p();let r=r=>{h.copy(o.spots[r]).project(t.camera);let i=(h.x+1)*e/2,a=(1-h.y)*n/2;return[i-o.w/2-2,a-o.h-2,i+o.w/2+2,a+2]},s=e=>{if(Math.abs(h.copy(o.spots[e]).project(t.camera).x)>1||Math.abs(h.y)>1)return null;let n=r(e);return m(n,a)&&!Qg(n,Kg)?n:null},c=i>=o.minZoom&&i<=o.maxZoom&&o.pick!==void 0?s(o.pick):null;if(!c&&i>=o.minZoom&&i<=o.maxZoom){o.pick=void 0;for(let e=0,n=0;e<o.spots.length&&!c&&n<80;e++)h.copy(o.spots[e]).project(t.camera),Math.abs(h.x)>.95||Math.abs(h.y)>.95||(n++,(c=s(e))&&(o.pick=e))}if(Yg(o.el,!c),!c)continue;t_(o.el,(c[0]+c[2])/2,c[3]-2),Kg.push(c);continue}h.copy(o.at).project(t.camera);let r=o.pill?1.1:1,s=i>=o.minZoom&&i<=o.maxZoom&&Math.abs(h.x)<r&&Math.abs(h.y)<r;s&&!o.w&&(o.el.hidden=!1,o.w=o.el.offsetWidth,o.h=o.el.offsetHeight);let c=Zg((h.x+1)*e/2,o.w),l=Math.min(n-16-Xg[2],Math.max(o.h+16+Xg[0],(1-h.y)*n/2)),u=[c-o.w/2-2,l-o.h-2,c+o.w/2+2,l+2],d=s&&Kg.find((e,t)=>t>=qg.length&&Qg(u,[e]));d&&(l=l-o.h/2<(d[1]+d[3])/2?d[1]:d[3]+o.h,u=[u[0],l-o.h-2,u[2],l+2]),s&&Qg(u,qg)&&(s=!1),Yg(o.el,!s),s&&(t_(o.el,c,l),Kg.push(u))}}),{set(e){for(let e of i)e.el.remove(),r.splice(r.indexOf(e),1);i=e.map(e=>a(e.text,e.cls,e.x,e.y,e.h))}}}function l_(e,t,n,r,i=r){let a=n[0]-t[0],o=n[1]-t[1],s=Math.hypot(a,o)||1,c=-o/s*(r/2),l=a/s*(r/2),u=(e,t)=>[e[0]+(t&1?c:-c),e[1]+(t&1?l:-l),e[2]+(t&2?i/2:-i/2)],d=[0,1,3,2].map(e=>u(t,e)),f=[0,1,3,2].map(e=>u(n,e)),p=[[0,0,-1],[c,l,0],[0,0,1],[-c,-l,0]];for(let t=0;t<4;t++){let n=(t+1)%4;Z(e,[d[t],d[n],f[n],f[t]],p[t])}}var u_=471,d_=60,f_=175,p_=18,m_=0xe2dbcd,h_=0xc9c1b2,g_=0xf6f3ec,__=7829629,v_=0xe9dec8,y_=0xd8d0c2,b_=0xf6efdf;function x_(e,t){let n=t.water.filter(e=>Math.abs(T_(e[0]))>4e5).map(e=>e[0]),i=t.islands.map(e=>e[0]),a=(e,t)=>n.some(n=>r(e,t,n))&&!i.some(n=>r(e,t,n)),o=new fd,s=t.landmarks?.ravenel??[];s.length>4&&w_(o,s,a,t.landmarks?.pylons??[]);for(let e of t.landmarks?.viaducts??[])E_(o,e,a);(t.landmarks?.sumter?.length??0)>6&&D_(o,t.landmarks.sumter,t.landmarks.battery),t.islands.some(e=>r(O_[0],O_[1],e[0]))&&k_(o);for(let e of t.landmarks?.ships??[])e.len>200?j_(o,e):e.len>60&&M_(o,e);let c=new da(o.build(),new zo({vertexColors:!0,side:2}));c.castShadow=c.receiveShadow=!0,e.scene.add(c)}function S_(e,t){let n=[],r=0;for(let i=2;i<e.length;i+=2){let a=e[i-2],o=e[i-1],s=e[i],c=e[i+1],l=Math.hypot(s-a,c-o);for(let e=0;e<l;e+=t)n.push([a+(s-a)*e/l,o+(c-o)*e/l,r+e]);r+=l}return n.push([e.at(-2),e.at(-1),r]),n}function C_(e,t,n){let r=S_(e,10),i=r.at(-1)[2],a=t.length===2?t.map(e=>r.reduce((t,n)=>Math.hypot(n[0]-e[0],n[1]-e[1])<Math.hypot(t[0]-e[0],t[1]-e[1])?n:t)[2]).sort((e,t)=>e-t):null,o=a?(a[0]+a[1])/2:n??i/2,s=a?a[1]-a[0]:u_,c=s/2+40;return{pts:r,S:i,mid:o,span:s,height:e=>{let t=Math.abs(e-o);if(t<=c)return d_;let n=e<o?o-c:i-o-c;return d_*Math.max(0,1-(t-c)/Math.max(n,1))}}}function w_(e,t,n,r){let i=S_(t,10),a=[0,0],o=-1;i.forEach(([e,t,r],s)=>{n(e,t)?(o<0&&(o=s),r-i[o][2]>a[1]-a[0]&&(a=[i[o][2],r])):o=-1});let{S:s,mid:c,span:l,height:u}=C_(t,r,(a[0]+a[1])/2||void 0),d=e=>i.reduce((t,n)=>Math.abs(n[2]-e)<Math.abs(t[2]-e)?n:t),f=e=>{let t=d(e-20),n=d(e+20),r=Math.hypot(n[0]-t[0],n[1]-t[1])||1;return[(n[0]-t[0])/r,(n[1]-t[1])/r]};for(let t=1;t<i.length;t++){let[n,r,a]=i[t-1],[o,s,c]=i[t],l=u(a),d=u(c);if(l<.8&&d<.8)continue;e.color(__,8),l_(e,[n,r,l],[o,s,d],36,2.6);let f=o-n,p=s-r,m=Math.hypot(f,p)||1;e.color(v_,8);for(let t of[-1,1]){let i=-p/m*p_*t,a=f/m*p_*t;l_(e,[n+i,r+a,l+2],[o+i,s+a,d+2],1,1.4)}if(l_(e,[n,r,l+1.8],[o,s,d+1.8],.9,1.1),t%2){e.color(b_,8);for(let t of[-13,-9,-5,5,9,13]){let i=-p/m*t,a=f/m*t;l_(e,[n+i,r+a,l+1.34],[n+i+f*.6,r+a+p*.6,l+(d-l)*.6+1.34],.5,.12)}}}for(let t=25;t<s;t+=45){if(Math.abs(t-c)<l/2+20)continue;let[r,i]=d(t),a=u(t),[o,s]=f(t);a<4||e.color(y_,8).obox(r,i,5,p_*1.6,Math.atan2(s,o),n(r,i)?-.5:0,a-1.3)}for(let t of[-1,1]){let n=c+t*l/2,[r,i]=d(n),[a,o]=f(n),s=-o,p=a,m=Math.atan2(o,a);e.color(h_,8).obox(r,i,24,34,m,-1,6);let h=e=>e<58?6+17*(e-6)/52:23*(1-(e-58)/92)+2.5*((e-58)/92);for(let t=6;t<150;t+=3){let n=h(t+1.5),a=t<d_?7:6-3*(t-d_)/90;for(let o of[-1,1])e.color(m_,8).obox(r+s*n*o,i+p*n*o,a,a,m,t,t+3+.2)}e.color(m_,8).obox(r,i,6,44,m,52,57),e.color(m_,8).obox(r,i,7,8,m,148,f_),e.color(g_,8);for(let t of[-1,1])for(let a=0;a<12;a++){let o=n+t*(24+a*18.5),[c,l]=d(o),f=u(o)+2,m=169-(11-a)*4.2;for(let t of[-1,1])l_(e,[r+s*2.4*t,i+p*2.4*t,m],[c+s*17*t,l+p*17*t,f],1,1)}}}var T_=e=>{let t=0;for(let n=0,r=e.length-2;n<e.length;r=n,n+=2)t+=e[r]*e[n+1]-e[n]*e[r+1];return t/2};function E_(e,t,n){let r=S_(t,12),i=r.at(-1)[2],a=e=>Math.min(22,22*Math.min(e,i-e)/500);for(let t=1;t<r.length;t++){let[n,i,o]=r[t-1],[s,c,l]=r[t];e.color(__,8),l_(e,[n,i,a(o)],[s,c,a(l)],13,2.2),e.color(v_,8);let u=s-n,d=c-i,f=Math.hypot(u,d)||1;for(let t of[-1,1]){let r=-d/f*6.8*t,p=u/f*6.8*t;l_(e,[n+r,i+p,a(o)+1.6],[s+r,c+p,a(l)+1.6],.8,1.2)}}for(let[t,i,o]of r.filter((e,t)=>t%4==2))a(o)>4&&e.color(y_,8).box(t,i,6,6,n(t,i)?.6:0,a(o)-1.1)}function D_(e,t,n){e.color(0xd9cfb4,8).flat([t.slice(0,18)],1.2),e.color(0x9c5f46,8).walls([t],0,9).color(0xb07a5d,8).flat([t],9),n&&e.color(3947839,8).walls([n],0,10.5).color(5921886,8).flat([n],10.5),e.color(0xf2efe8,8).box(3300,-5252,.6,.6,1.2,30),e.color(0xb8323a,8).box(3303,-5252,5.4,.3,25.5,29.5)}var O_=[-100,-2918];function k_(e){let[t,n]=O_,r=[],i=[];for(let e=0;e<=18;e++){let a=Math.PI+Math.PI*e/18;r.push(t+Math.cos(a)*27,n+Math.sin(a)*27),i.push(t+Math.cos(a)*21,n+Math.sin(a)*21)}r.push(t+27,n+16,t-27,n+16),i.push(t+27-6,n+11,t-27+6,n+11),e.color(0x9c5f46,8).walls([r],0,7),e.color(0xb07a5d,8).flat([r,i],7),e.color(9393727,8).walls([i],1.2,7),e.color(0xa9b27c,8).flat([i],2.4);for(let r of[-1,1])e.color(0xa5684d,8).box(t+r*26,n+16,9,9,0,7.8);e.color(0xf2efe8,8).box(t,n+4,.6,.6,2.4,22)}function A_(e){let t=Math.cos(e.a),n=Math.sin(e.a);return(r,i)=>[e.x+r*t+i*n,e.y+r*n-i*t]}function j_(e,t){let n=A_(t),r=t.len,i=Math.min(30,t.beam*.45),a=[[r/2,0],[r*.38,i/2],[-r*.46,i/2],[-r/2,i*.4],[-r/2,-i*.4],[-r*.46,-i/2],[r*.38,-i/2]].flatMap(([e,t])=>n(e,t));e.color(5595242,8).walls([a],-.5,3).color(9082011,8).walls([a],3,14);let o=Math.min(46,t.beam*.66),s=[[r*.49,0],[r*.42,o/2-4],[r*.1,o/2],[-r*.49,o/2],[-r*.49,-o/2+4],[-r*.05,-o/2-8],[r*.2,-o/2-2],[r*.42,-o/2+4]].flatMap(([e,t])=>n(e,t));e.color(8226702,8).walls([s],14,17.5).color(5593437,8).flat([s],17.5),e.color(0xf1ede2,8);for(let i=-r*.45;i<r*.42;i+=14){let[r,a]=n(i,0);e.obox(r,a,7,.9,t.a,17.5,17.65)}let c=t.a+.16;for(let t=0;t<9;t++){let[i,a]=n(-r*.42+t*15,-6-t*2.4);e.obox(i,a,7,.9,c,17.5,17.65)}let[l,u]=n(r*.08,o/2-5);e.color(9410975,8).obox(l,u,44,8,t.a,17.5,30).obox(l,u,28,7,t.a,30,37);let[d,f]=n(r*.04,o/2-5);e.color(5067864,8).obox(d,f,11,6.5,t.a,37,42);let[p,m]=n(r*.12,o/2-5);e.color(7041912,8).box(p,m,1.2,1.2,37,52),e.color(0xb9c0c4,8);for(let i=0;i<6;i++){let[a,o]=n(-r*.38+i*22,(i%2?1:-1)*9);e.obox(a,o,12,3,t.a,17.6,19.2).obox(a,o,2.5,12,t.a,18.4,18.9)}}function M_(e,t){let n=A_(t),r=t.len,i=Math.min(13,Math.max(10,t.beam)),a=[[r/2,0],[r*.3,i/2],[-r*.48,i/2-.6],[-r/2,0],[-r*.48,-i/2+.6],[r*.3,-i/2]].flatMap(([e,t])=>n(e,t));e.color(5068380,8).walls([a],-.5,2).color(9279389,8).walls([a],2,7).color(7239291,8).flat([a],7);let o=(r,i,a,o,s,c)=>{let[l,u]=n(r,0);e.color(c,8).obox(l,u,i,a,t.a,o,s)};o(r*.12,22,8,7,13,0x9aa3a8),o(r*.14,8,6,13,17,0x9aa3a8),o(-r*.02,5,4,7,16,5923174),o(-r*.14,5,4,7,15,5923174),o(r*.3,7,5,7,10,9279389),o(-r*.36,7,5,7,10,9279389),o(-r*.26,7,5,7,10,9279389),o(r*.16,1,1,17,26,7041912)}var N_={main:[[4600,-5100],[3800,-4950],[2600,-4300],[1300,-3300],[120,-2400],[-470,-1500],[-620,-300],[-400,600],[-250,1700],[350,2300],[900,2900],[1300,3400],[1450,3750]],cooper:[[4600,-5100],[3800,-4950],[2600,-4300],[1300,-3300],[120,-2400],[-470,-1500],[-620,-300],[-400,600],[-740,1750],[-1650,2420],[-1850,3e3],[-1850,3600],[-1900,4150]],col:[[-620,-300],[-1e3,-500],[-1350,-300]],ferry:[[-190,-1600],[170,-1960],[800,-2550],[2e3,-3650],[2950,-4800],[3130,-5080]]},P_={box:{soup:()=>{let e=new fd;return jf(e,5,2379883,.84),e},scale:1.73,float:.6,size:[470,47,110]},tug:{soup:zf,scale:1.6,float:.95,size:[44,10,50]},ferry:{soup:z_,scale:1.8,float:.9,size:[130,20,60]}},F_=[{kind:`box`,route:`main`,name:`Harbor Meridian`,speed:5.5,at:.42},{kind:`box`,route:`main`,name:`Willow Reach`,speed:5.5,at:1.62},{kind:`box`,route:`cooper`,name:`Lantern Hill`,speed:5,at:.3},{kind:`box`,route:`cooper`,name:`Silver Plover`,speed:5,at:1.25},{kind:`box`,route:`main`,name:`Tamsel Reach`,speed:5.5,at:1.05},{kind:`tug`,route:`main`,speed:7,at:.47},{kind:`tug`,route:`main`,speed:7,at:.5},{kind:`tug`,route:`cooper`,speed:7.5,at:1.3},{kind:`tug`,route:`col`,speed:4,at:.2},{kind:`tug`,route:`col`,speed:4,at:1.4},{kind:`ferry`,route:`ferry`,speed:7,at:.25},{kind:`ferry`,route:`ferry`,speed:7,at:1.3}],I_=[`Cobalt Wren`,`Linnet Quay`,`Pine Harbor`,`Atlas Bloom`,`Coral Ridge`,`Granite Sound`,`Larkspur Tide`,`Copper Gull`,`Northern Field`];function L_(){let e=[],t=[],n=[],r=[-1.25,-1,-.72,-.4,0,.4,.72,1,1.25],i=[0,1,.25,0,0,0,.25,1,0],a=[0,0,.1,.55,1,.55,.1,0,0],o=r.length;for(let s=0;s<=14;s++){let c=s/14,l=.5+1.1*c,u=.8*(1-c)**3.2,d=.34*Math.sin(Math.PI*Math.min(1,c*1.15+.1))**2*(1-c);if(r.forEach((n,r)=>{e.push(n*l,0,c);let o=a[r]*u+i[r]*d;t.push(o,o,o)}),s)for(let e=0;e<o-1;e++){let t=(s-1)*o+e;n.push(t,t+1,t+o,t+1,t+o+1,t+o)}}let s=new Li;return s.setAttribute(`position`,new Ti(e,3)),s.setAttribute(`color`,new Ti(t,3)),s.setIndex(n),s}var R_={box:[166,25,360],tug:[22,8,95],ferry:[80,17,210]};function z_(){let e=new fd,t=[0,46,9,40,11,0,9,-40,0,-46,-9,-40,-11,0,-9,40];return e.color(2903918,8).walls([t],0,4).color(0xf3efe4,8).walls([t.map(e=>e*.97)],4,7).color(0xd8d4c8,8).flat([t.map(e=>e*.97)],7),e.color(0xfaf6ec,8).box(0,0,18,70,7,12).color(4016724,8).box(0,0,18.4,66,9,10.6),e.color(0xfaf6ec,8).box(0,0,12,40,12,16).color(4016724,8).box(0,0,12.3,30,13.5,15),e.color(0xf3efe4,8).box(0,18,6,5,16,19.5).box(0,-18,6,5,16,19.5),e}var B_=62;function V_(e){let t=[0];for(let n=1;n<e.length;n++)t.push(t[n-1]+Math.hypot(e[n][0]-e[n-1][0],e[n][1]-e[n-1][1]));return t}function H_(e,t,n){let r=n=>{n=Math.max(0,Math.min(t.at(-1),n));let r=1;for(;r<t.length-1&&t[r]<n;)r++;let i=(n-t[r-1])/(t[r]-t[r-1]||1);return[e[r-1][0]+(e[r][0]-e[r-1][0])*i,e[r-1][1]+(e[r][1]-e[r-1][1])*i]},i=0,a=0;for(let e of[-160,-80,0,80,160]){let t=r(n+e);i+=t[0]/5,a+=t[1]/5}let o=r(n+120),s=r(n-120);return{x:i,y:a,a:Math.atan2(o[1]-s[1],o[0]-s[0])}}var U_={moving:[],docked:[]};function W_(e,t,n){let r=Pf(t,P(t));for(let e of r)i_.push({x:e.x,y:e.y,a:e.a,len:300,w:150,back:0});let i=F_.map(e=>{let[t,n,r]=P_[e.kind].size,i={x:0,y:0,a:0,len:t,w:n,back:r};return i_.push(i),i}),a=matchMedia(`(prefers-reduced-motion: reduce)`).matches,o=new zo({vertexColors:!0,side:2}),s=new Map;for(let[t,n]of Object.entries(P_)){let r=new Ca(n.soup().build(),o,F_.filter(e=>e.kind===t).length);r.castShadow=!1,r.receiveShadow=!0,r.frustumCulled=!1,e.scene.add(r),s.set(t,r)}let c=new Ca(L_(),new $i({vertexColors:!0,side:2,transparent:!0,depthWrite:!1,blending:2}),F_.length);c.frustumCulled=!1,c.instanceMatrix.setUsage(Zt),e.scene.add(c);let l=new q().setRGB(.052,.056,.053),u=new q,d=Object.fromEntries(Object.entries(N_).map(([e,t])=>[e,V_(t)])),f=document.querySelector(`#labels`),p=(e,t)=>{let n=document.createElement(`span`);return n.className=t,n.textContent=e,n.hidden=!0,f.append(n),n},m=F_.map(()=>null),h=F_.findIndex(e=>e.name===`Silver Plover`),g=F_.map(e=>e.name?p(e.name,`label plane ship`):null),_=r.slice(0,I_.length).map((e,t)=>({at:e,el:p(I_[t],`label plane parked ship`)}));U_.docked=_.map((e,t)=>({name:I_[t],...e.at}));let v=F_.map((e,t)=>[e,t]).filter(([e])=>e.name);U_.moving=v.map(([e])=>({name:e.name,x:0,y:0,a:0,route:e.route,eta:null,etd:null,d:0}));let y=new sr,b=new Rn,x=new G,S=new G,C=new G(0,1,0),w=new G,T=F_.map(()=>({x:0,y:0,a:0})),E=performance.now(),D=F_.map(()=>0);function O(e){let t={};F_.forEach((n,r)=>{let o=d[n.route],f=o.at(-1),p=((n.at*f+(e-E)/1e3*n.speed)%(2*f)+2*f)%(2*f),h=p>f,g=h?2*f-p:p,_=H_(N_[n.route],o,g),w=_.a+(h?Math.PI:0),D=B_*Math.min(1,g/700,(f-g)/700);_.x+=Math.sin(w)*D,_.y-=Math.cos(w)*D;let O=t[n.kind]=(t[n.kind]??-1)+1;s.get(n.kind).setMatrixAt(O,y.compose(x.set(_.x,P_[n.kind].float,-_.y),b.setFromAxisAngle(C,w-Math.PI/2),S.setScalar(P_[n.kind].scale)));let[k,A,j]=R_[n.kind],ee=a?0:Math.sin((e-E)/1900+r*2.1);c.setMatrixAt(r,y.compose(x.set(_.x-Math.cos(w)*k,1.3,-(_.y-Math.sin(w)*k)),b.setFromAxisAngle(C,w-Math.PI/2),S.set(A*(1+ee*.04),1,j*(1+ee*.03)))),c.setColorAt(r,u.copy(l).multiplyScalar((1+ee*.12)*(1-.8*xp.uNight.value))),T[r]={..._,a:w},m[r]=n.name&&!h?Math.max(1,Math.round((f-g)/n.speed/60)):null,Object.assign(i[r],{x:_.x,y:_.y,a:w});let M=v.findIndex(([,e])=>e===r);M>=0&&Object.assign(U_.moving[M],{x:_.x,y:_.y,a:w,d:g,eta:h?null:Math.max(1,Math.round((f-g)/n.speed/60)),etd:h?Math.max(1,Math.round(g/n.speed/60)):null})});for(let e of s.values())e.instanceMatrix.needsUpdate=!0;c.instanceMatrix.needsUpdate=!0,c.instanceColor&&(c.instanceColor.needsUpdate=!0)}O(E),e.onRender(()=>{let t=e.camera.zoom,n=innerWidth,r=innerHeight;F_.forEach((i,a)=>{let o=g[a];if(!o)return;if(w.set(T[a].x,60,-T[a].y).project(e.camera),!D[a]){let e=o.hidden;o.hidden=!1,D[a]=o.offsetWidth/2+4,o.hidden=e}let s=D[a],c=(w.x+1)*n/2,l=(1-w.y)*r/2,u=[c-s,l-22,c+s,l+2],d=t>.55&&c>66&&c<n-66&&l>30&&l<r-60&&!Qg(u,qg)&&!Qg(u,Kg);Yg(o,!d),d&&(t_(o,c,l),Kg.push(u))});for(let i of _){w.set(i.at.x,45,-i.at.y).project(e.camera);let a=i.el;if(!a.dataset.half){let e=a.hidden;a.hidden=!1,a.dataset.half=String(a.offsetWidth/2+3),a.hidden=e}let o=+a.dataset.half,s=(w.x+1)*n/2,c=(1-w.y)*r/2,l=[s-o,c-20,s+o,c+2],u=t>.55&&s>n*.12&&s<n*.88&&c>r*.12&&c<r*.88&&!Qg(l,qg)&&!Qg(l,Kg);Yg(a,!u),u&&(t_(a,s,c),Kg.push(l))}});let k=()=>{let t=-1,n=t=>(w.set(T[t].x,30,-T[t].y).project(e.camera),Math.abs(w.x)<.8&&Math.abs(w.y)<.8);for(let e of[n,e=>F_[e].route===`cooper`||F_[e].route===`main`])t<0&&m.forEach((n,r)=>{n!=null&&e(r)&&(t<0||n<m[t])&&(t=r)});return t>=0&&t!==h&&(g[h]?.classList.remove(`focus`),h=t),g[h]?.classList.add(`focus`),{name:F_[h].name,x:T[h].x,y:T[h].y,mins:m[h]}};if(a)return k;let A=0;return e.addMover(e=>e-A<66?!1:(A=e,O(e),!0)),k}var G_=Math.PI/180;function K_(e){let t=(e/864e5+2440587.5-2451545)/36525,n=(280.46646+t*(36000.76983+t*3032e-7))%360,r=357.52911+t*(35999.05029-1537e-7*t),i=.016708634-t*(42037e-9+1.267e-7*t),a=Math.sin(r*G_)*(1.914602-t*(.004817+14e-6*t))+Math.sin(2*r*G_)*(.019993-101e-6*t)+Math.sin(3*r*G_)*289e-6,o=(125.04-1934.136*t)*G_,s=n+a-.00569-.00478*Math.sin(o),c=23+(26+(21.448-t*(46.815+t*(59e-5-t*.001813)))/60)/60+.00256*Math.cos(o),l=Math.asin(Math.sin(c*G_)*Math.sin(s*G_))/G_,u=Math.tan(c/2*G_)**2;return{decl:l,eqTime:4/G_*(u*Math.sin(2*n*G_)-2*i*Math.sin(r*G_)+4*i*u*Math.sin(r*G_)*Math.cos(2*n*G_)-.5*u*u*Math.sin(4*n*G_)-1.25*i*i*Math.sin(2*r*G_))}}function q_(e,t,n){let{decl:r,eqTime:i}=K_(e),a=((e/6e4%1440+i+4*n)/4-180)*G_,o=t*G_,s=r*G_;return{alt:Math.asin(Math.sin(o)*Math.sin(s)+Math.cos(o)*Math.cos(s)*Math.cos(a))/G_,az:(Math.atan2(Math.sin(a),Math.cos(a)*Math.sin(o)-Math.tan(s)*Math.cos(o))/G_+180+360)%360}}var J_=(e,t)=>{let n=t?e.length-4:0;return Math.atan2(e[n+3]-e[n+1],e[n+2]-e[n])},Y_=(e,t)=>Math.abs(((t-e)%6.28319+9.42478)%6.28319-3.14159);function X_(e,t,n,r,i){let a=[0];for(let t=2;t<e.length;t+=2)a.push(a[a.length-1]+Math.hypot(e[t]-e[t-2],e[t+1]-e[t-1]));return{p:e,cum:a,len:a[a.length-1],h:t,speed:n,off:r,next:[],kind:i}}var Z_=e=>{let t=[];for(let n=e.length-2;n>=0;n-=2)t.push(e[n],e[n+1]);return t};function Q_(e){let t=[],n=(e,t)=>Array.from({length:e},(n,r)=>(r-(e-1)/2)*t),r=(e,r,i)=>{if(e.p.length<4)return;let a=1.2+e.b*.25,o=e.w===7;if(r)t.push(X_(e.p,a,i&&!o?24:o?15:12,o?[0]:n(e.w>11?3:2,e.w>11?4.2:3.6),i?o?`ramp`:`major`:`mid`));else for(let n of[e.p,Z_(e.p)])t.push(X_(n,a,11,e.w>=11?[2,5]:[2.2],`mid`))};if(e.roads.major.forEach(e=>r(e,!0,!0)),(e.landmarks?.ravenel?.length??0)>4){let{pts:n,height:r}=C_(e.landmarks.ravenel,e.landmarks?.pylons??[]),i=n.filter(e=>r(e[2])>.8);for(let e of[i,[...i].reverse()])t.push({...X_(e.flatMap(e=>[e[0],e[1]]),1.4,22,[3,7,11,15],`major`),hs:e.map(e=>r(e[2])+1.4)})}let i=new Set(e.oneway?.mid);e.roads.mid.forEach((e,t)=>r(e,i.has(t),!1));let a=(e,t)=>`${Math.round(e/2)},${Math.round(t/2)}`,o=new Map,s=new Map,c=(e,t)=>`${Math.floor(e/60)},${Math.floor(t/60)}`;return t.forEach((e,t)=>{let n=a(e.p[0],e.p[1]);o.set(n,[...o.get(n)??[],t]);for(let n=2;n<e.p.length;n+=2){let r=new Set,i=Math.ceil((e.cum[n/2]-e.cum[n/2-1])/40)+1;for(let t=0;t<=i;t++)r.add(c(e.p[n-2]+(e.p[n]-e.p[n-2])*t/i,e.p[n-1]+(e.p[n+1]-e.p[n-1])*t/i));for(let e of r)s.set(e,[...s.get(e)??[],[t,n]])}}),t.forEach((e,n)=>{let r=e.p.length,i=e.p[r-2],a=e.p[r-1],l=J_(e.p,!0);for(let r=-1;r<2;r++)for(let s=-1;s<2;s++)for(let c of o.get(`${Math.round(i/2)+r},${Math.round(a/2)+s}`)??[])c!==n&&Y_(l,J_(t[c].p,!1))<1.9&&Math.hypot(t[c].p[0]-i,t[c].p[1]-a)<1.5&&e.next.push({to:c,s:0});if(e.next.length)return;let u=7,d=null;for(let[e,r]of s.get(c(i,a))??[]){if(e===n)continue;let o=t[e],s=o.p[r]-o.p[r-2],c=o.p[r+1]-o.p[r-1],f=s*s+c*c||1,p=Math.max(0,Math.min(1,((i-o.p[r-2])*s+(a-o.p[r-1])*c)/f)),m=Math.hypot(i-o.p[r-2]-s*p,a-o.p[r-1]-c*p),h=o.cum[r/2-1]+p*Math.sqrt(f);m<u&&Y_(l,Math.atan2(c,s))<.9&&h<o.len-4&&(u=m,d={to:e,s:h})}d&&e.next.push(d)}),t}var $_=[1.5,1.5,1.4,1.5,1.35];function e1(e,t){setTimeout(()=>t1(e,t),60)}function t1(t,n){let r=innerWidth<700,i=matchMedia(`(prefers-reduced-motion: reduce)`).matches,a=e(1234),o=n.meta.box,s=Q_(n),c=s.length;for(let e of am(n,p(n))){let t=s.length;for(let t of[e,Z_(e)])s.push(X_(t,1.2,6,[1.5],`apron`));s[t].next.push({to:t+1,s:0}),s[t+1].next.push({to:t,s:0})}let l=s.map(e=>e.len*{major:1,ramp:.5,mid:.6,apron:0}[e.kind]*(e.hs?1.5:1)),u=[];l.reduce((e,t,n)=>u[n]=e+t,0);let d=u[c-1],f=()=>{let e=a()*d,t=0,n=c-1;for(;t<n;){let r=t+n>>1;u[r]<e?t=r+1:n=r}return t},m=[e=>vf(e,0xffffff),e=>yf(e,0xffffff),e=>bf(e,0xffffff,0xf4f0e6),e=>Sf(e,0xffffff),e=>{e.color(0xffffff).box(0,3,1.8,3.4,.5,1.2).color(5595754).box(0,2.4,1.5,1.2,1.2,1.95).color(0xffffff).flat([[-.8,1.75,.8,1.75,.8,3.05,-.8,3.05]],1.96);for(let t=0;t<4;t++)e.color(7830912).box(0,-1.2-t*4,1.8,3.2,.5,.9),e.color([7312304,0xb9bec0,0xc9b38a][t%3]).box(0,-1.2-t*4,1.6,2.9,.9,2.1)}],h=r?420:1300,g=[],_=[0,0,0,0,0],v=[[],[],[],[],[]],y=(e,t,n,r)=>{let i=s[e],o=Math.floor(a()*i.off.length);v[n].push(r),g.push({lane:e,s:t,seg:1,li:o,off:i.off[o],v:i.speed,pace:.9+a()*.2-(n===2?.1:0),a:NaN,fade:1,kind:n,i:_[n]++,x:0,y:0,out:!1})};for(let e=0;e<h;e++){let e=f(),t=a(),n=t<.72?0:t<.84?1:t<.97?2:3;y(e,a()*s[e].len,n,n===3?Q(a,[0xf4f0e6,4155020,0xdfe0dd,0xc8553d]):n===2?Q(a,[0xf6f3ea,0xf6f3ea,0xe6e2d8,0xc8553d,4157327,0xd9a441,6130278]):Q(a,Of))}for(let e=c;e<s.length;e+=2)for(let t=0;t*260<s[e].len;t++)y(e+t%2,a()*s[e].len,4,Q(a,[0xf2c230,0xf6f3ea,4155020]));let b=new zo({vertexColors:!0}),x=new q;b.onBeforeCompile=e=>{e.uniforms.uNight=xp.uNight,e.fragmentShader=e.fragmentShader.replace(`#include <common>`,`#include <common>
uniform float uNight;`).replace(`#include <emissivemap_fragment>`,`totalEmissiveRadiance += diffuseColor.rgb * uNight * 0.22;`)};let S=m.map((e,n)=>{let r=new fd;e(r);let i=new Ca(r.build(),b,_[n]);return i.frustumCulled=!1,i.receiveShadow=!0,i.instanceMatrix.setUsage(Zt),v[n].forEach((e,t)=>i.setColorAt(t,x.setHex(e))),t.scene.add(i),i}),C=S.map(e=>e.instanceMatrix.array),w=n1(t,g.length);function T(e,t,n){let r=s[e.lane],i=r.p;for(;e.seg<r.cum.length-1&&r.cum[e.seg]<e.s;)e.seg++;let a=e.seg*2,c=r.cum[e.seg]-r.cum[e.seg-1]||1,l=(e.s-r.cum[e.seg-1])/c,u=(i[a]-i[a-2])/c,d=(i[a+1]-i[a-1])/c,f=Math.atan2(d,u);Number.isNaN(e.a)&&(e.a=f);let p=((f-e.a)%6.28319+9.42478)%6.28319-3.14159;e.a+=p*Math.min(1,n*5);let m=r.off[Math.min(e.li,r.off.length-1)];e.off+=(m-e.off)*Math.min(1,n*.9);let h=Math.cos(e.a),g=Math.sin(e.a);e.x=i[a-2]+u*c*l+g*e.off,e.y=i[a-1]+d*c*l-h*e.off;let _=Math.min(e.x-o[0],o[2]-e.x,e.y-o[1],o[3]-e.y),v=$_[e.kind]*Math.max(.001,e.fade*Math.min(1,Math.max(0,_/60))),y=r.hs?r.hs[e.seg-1]+(r.hs[e.seg]-r.hs[e.seg-1])*l:r.h,b=C[e.kind],x=e.i*16;b[x]=g*v,b[x+1]=0,b[x+2]=h*v,b[x+4]=0,b[x+5]=v,b[x+6]=0,b[x+8]=-h*v,b[x+9]=0,b[x+10]=g*v,b[x+12]=e.x,b[x+13]=y,b[x+14]=-e.y,b[x+15]=1;let S=[2.4,2.8,7.4,6.1,4.8][e.kind]*v,T=w.pos,E=t*6,D=y+1.1*v;T[E]=e.x+h*S,T[E+1]=D,T[E+2]=-(e.y+g*S),T[E+3]=e.x-h*S,T[E+4]=D,T[E+5]=-(e.y-g*S),w.k[t*2]=w.k[t*2+1]=e.fade*+(v>.4),w.dir[E]=w.dir[E+3]=h,w.dir[E+2]=w.dir[E+5]=-g}function E(e){for(let t=0;t<g.length;t++){let n=g[t],r=s[n.lane];n.v+=(r.speed*n.pace-n.v)*Math.min(1,e*.7),n.s+=n.v*e,n.out?(n.fade-=e*2,n.fade<=0&&(n.lane=f(),n.s=0,n.seg=1,n.a=NaN,n.out=!1,n.fade=0,n.li=Math.floor(a()*s[n.lane].off.length),n.off=s[n.lane].off[n.li])):n.fade<1&&(n.fade=Math.min(1,n.fade+e*1.5));let i=s[n.lane];if(n.s>=i.len){if(i.next.length){let e=i.next.length===1?i.next[0]:i.next[Math.floor(a()*i.next.length)];n.s=Math.min(e.s+n.s-i.len,s[e.to].len-.01),n.lane=e.to,i=s[e.to],n.seg=1;let t=0;i.off.forEach((e,r)=>{Math.abs(e-n.off)<Math.abs(i.off[t]-n.off)&&(t=r)}),n.li=t}else n.s=i.len-.01,n.out=!0}}}let D=g.slice();function O(){for(let e=1;e<D.length;e++){let t=D[e],n=t.lane*1e5+t.s,r=e-1;for(;r>=0&&D[r].lane*1e5+D[r].s>n;)D[r+1]=D[r],r--;D[r+1]=t}for(let e=0;e<D.length-1;e++){let t=D[e];for(let n=e+1;n<Math.min(D.length,e+4);n++){let e=D[n];if(e.lane!==t.lane)break;let r=e.s-t.s;if(r>40)break;if(e.li===t.li){r<14+t.v*.7&&t.v>e.v*.97&&(t.v=Math.max(0,e.v*(r<12?.9:.98)));break}}}}let k=()=>{S.forEach(e=>{e.instanceMatrix.needsUpdate=!0}),w.flush()};if(g.forEach((e,t)=>T(e,t,1)),k(),D.sort((e,t)=>e.lane*1e5+e.s-t.lane*1e5-t.s),t.requestRender(),i){t.addMover(()=>w.fit());return}let A=0,j=0,ee=0;t.addMover(e=>{let n=t.camera.zoom<1.6?62:30;if(e-A<n)return!1;let r=performance.now(),i=Math.min(.1,(e-A)/1e3);A=e,O(),E(i),g.forEach((e,t)=>T(e,t,i)),k(),j+=performance.now()-r,ee++;let a=t.camera.matrixWorldInverse.elements,o=t.camera,s=o.zoom,c=(o.right-o.left)/2/s+20,l=(o.top-o.bottom)/2/s+20;return g.some(e=>{let t=a[0]*e.x-a[8]*e.y+a[12],n=a[1]*e.x-a[9]*e.y+a[13];return Math.abs(t)<c&&Math.abs(n)<l})})}function n1(e,t){let n=new Li,r=new Float32Array(t*6),i=new Float32Array(t*6),a=new Float32Array(t*2),o=new Float32Array(t*2);for(let e=0;e<t;e++)o[2*e+1]=1;let s=new Si(r,3),c=new Si(i,3),l=new Si(a,1);for(let e of[s,c,l])e.setUsage(Zt);n.setAttribute(`position`,s),n.setAttribute(`dir`,c),n.setAttribute(`k`,l),n.setAttribute(`red`,new Si(o,1));let u={value:new W},d=new Fa(n,new Lo({transparent:!0,depthWrite:!1,blending:2,uniforms:{uGlow:xp.uGlow,size:u},vertexShader:`attribute float k, red; attribute vec3 dir; uniform float uGlow; uniform vec2 size; varying vec3 vC;
void main() {
  vec4 mv = modelViewMatrix * vec4(position, 1.0);
  // Brighter when the lamp points at you.
  float face = dot(normalize((viewMatrix * vec4(dir, 0.0)).xyz), vec3(0.0, 0.0, 1.0)) * (red > 0.5 ? -1.0 : 1.0);
  float f = 0.55 + 0.45 * face;
  vC = (red > 0.5 ? vec3(1.0, 0.1, 0.05) * 0.9 : vec3(1.0, 0.9, 0.68)) * k * uGlow * f;
  gl_Position = projectionMatrix * mv;
  gl_PointSize = red > 0.5 ? size.y : size.x;
}`,fragmentShader:`varying vec3 vC;
void main() { float d = length(gl_PointCoord - 0.5) * 2.0; float a = smoothstep(1.0, 0.0, d); gl_FragColor = vec4(vC * (a * a * 0.8 + smoothstep(0.45, 0.2, d) * 0.6), 1.0); }`}));d.frustumCulled=!1,e.scene.add(d);let f=()=>{let t=innerHeight*e.camera.zoom/(e.camera.top-e.camera.bottom),n=e.renderer.getPixelRatio();u.value.set(Math.min(26,Math.max(3.4,t*8))*n,Math.min(16,Math.max(2.8,t*5))*n);let r=d.visible;return d.visible=xp.uGlow.value>.02,d.visible&&!r&&(s.needsUpdate=c.needsUpdate=l.needsUpdate=!0),r!==d.visible};return f(),{pos:r,dir:i,k:a,fit:f,flush(){f(),d.visible&&(s.needsUpdate=c.needsUpdate=l.needsUpdate=!0)}}}var r1=`./`;async function i1(e,t=8e3,n){let r=new AbortController,i=setTimeout(()=>r.abort(),t);try{let t=await fetch(e,{...n,signal:r.signal,cache:`no-store`});if(!t.ok)throw Error(`${t.status}`);return await t.json()}finally{clearTimeout(i)}}var a1=[`N`,`NNE`,`NE`,`ENE`,`E`,`ESE`,`SE`,`SSE`,`S`,`SSW`,`SW`,`WSW`,`W`,`WNW`,`NW`,`NNW`],o1=e=>e==null?null:a1[Math.round(e/22.5)%16],s1=`https://api.tidesandcurrents.noaa.gov/api/prod/datagetter`,c1=e=>`${s1}?${new URLSearchParams({units:`english`,time_zone:`lst_ldt`,format:`json`,application:`port_miniature`,...e})}`,l1=e=>`${e.getUTCFullYear()}${String(e.getUTCMonth()+1).padStart(2,`0`)}${String(e.getUTCDate()).padStart(2,`0`)}`;async function u1(){let e=[],[t,n,r,i]=await Promise.allSettled([i1(`https://api.weather.gov/stations/KCHS/observations/latest`,8e3,{headers:{accept:`application/geo+json`}}),i1(c1({station:`8665530`,product:`water_level`,datum:`MLLW`,range:`2`})),i1(c1({station:`8665530`,product:`wind`,range:`2`})),i1(c1({station:`8665530`,product:`predictions`,datum:`MLLW`,interval:`hilo`,time_zone:`gmt`,begin_date:l1(new Date),range:`48`}))]),a={kind:`live`,at:new Date().toISOString(),text:null,tempF:null,windDir:null,windKt:null,gustKt:null,visMi:null,tideFt:null,tideTrend:null,nextTide:null,sources:e};if(t.status===`fulfilled`){let n=t.value.properties,r=e=>e==null?null:Math.round(e/1.852);Object.assign(a,{at:n.timestamp,text:n.textDescription||null,tempF:n.temperature.value==null?null:Math.round(n.temperature.value*9/5+32),windDir:o1(n.windDirection.value),windKt:r(n.windSpeed.value),gustKt:r(n.windGust.value),visMi:n.visibility.value==null?null:Math.round(n.visibility.value/1609.34)}),e.push(`NWS Charleston (KCHS)`)}let o=r.status===`fulfilled`?r.value.data?.at(-1):void 0;o&&a.windKt==null&&(a.windKt=Math.round(+(o.s??0)),a.windDir=o.d?o1(+o.d):null,a.gustKt=o.g?Math.round(+o.g):null,e.push(`NOAA Charleston wind (8665530)`));let s=n.status===`fulfilled`?n.value.data?.filter(e=>e.v):void 0;if(s?.length){let t=+s.at(-1).v,n=+s[Math.max(0,s.length-6)].v;a.tideFt=Math.round(t*10)/10,a.tideTrend=t>=n?`rising`:`falling`,e.push(`NOAA Charleston (8665530)`)}let c=e=>`${e.replace(` `,`T`)}:00Z`,l=i.status===`fulfilled`?i.value.predictions?.find(e=>new Date(c(e.t))>new Date):void 0;return l&&(a.nextTide={type:l.type===`H`?`High`:`Low`,t:c(l.t),ft:Math.round(l.v*10)/10}),e.length?a:d1()}async function d1(){return{...await i1(`${r1}data/weather-snapshot.json`,6e3),kind:`snapshot`}}function f1(t,n){let r=e(77),a=matchMedia(`(prefers-reduced-motion: reduce)`).matches,o=innerWidth<700?14:26,s=(e,t)=>!n.water.some(n=>i(e,t,n)),c=(e,t,r)=>{let a=n.terminals?.[e]?.p;return!a||i(t,r,[a])},l=[];for(let e=0;l.length<o&&e<4e3;e++){let e=r()<.6?0:1,[t,n,i,a]=ve[e],o=_g[e],u=Math.cos(o),d=Math.sin(o),f=t+250+r()*(i-t-500),p=n+250+r()*(a-n-500),m=f*u+p*d,h=Math.round((-f*d+p*u+12e3-20)/40)*40-12e3+20,g=240+r()*320,_=m*u-h*d,v=m*d+h*u;[-1,-.5,0,.5,1].every(t=>s(_+u*g*t/2,v+d*g*t/2)&&c(e,_+u*g*t/2,v+d*g*t/2))&&l.push({x:_,y:v,c:u,s:d,len:g,v:5+r()*4,ph:r()*1e3})}let u=new fd;bf(u,0xffffff,0xf4f0e6);let d=new Ca(u.build(),new zo({vertexColors:!0}),l.length);d.instanceMatrix.setUsage(Zt),d.frustumCulled=!1,d.castShadow=!0,d.receiveShadow=!0;let f=new q,p=[0xf6f3ea,0xc8553d,4157327,0xd9a441,6130278,0xe6e2d8];l.forEach((e,t)=>d.setColorAt(t,f.setHex(p[t%p.length]))),t.scene.add(d);let m=new sr,h=new Rn,g=new G,_=new G().setScalar(1.15),v=new G(0,1,0),y=e=>{l.forEach((t,n)=>{let r=2*t.len/t.v,i=((e/1e3+t.ph)%r+r)%r/r,a=i>.5,o=a?2-2*i:2*i,s=((1-Math.cos(o*Math.PI))/2-.5)*t.len,c=t.x+t.c*s,l=t.y+t.s*s,u=Math.atan2(t.s,t.c)+(a?Math.PI:0);d.setMatrixAt(n,m.compose(g.set(c,.45,-l),h.setFromAxisAngle(v,u-Math.PI/2),_))}),d.instanceMatrix.needsUpdate=!0};if(y(3e4),a)return;let b=0;t.addMover(e=>e-b<66?!1:(b=e,y(e),!0))}function p1(t,n){let r=e(91),a=matchMedia(`(prefers-reduced-motion: reduce)`).matches,o=innerWidth<700,s=P(n),c=[];for(let e of[0,1,2]){let t=s.filter(t=>t.z===e).sort((e,t)=>t.len-e.len).filter((e,t,n)=>n.findIndex(t=>Math.abs(t.x-e.x)<1&&Math.abs(t.y-e.y)<1)===t)[+(e===2)];if(!t)continue;let n=-t.uy,i=t.ux,a=Math.atan2(t.uy,t.ux),l=Math.cos(a),u=Math.sin(a),d=e===0?o?[[58,0,3],[72,1,2]]:[[58,0,5],[72,1,4]]:e===1?o?[[58,0,2],[72,1,2]]:[[58,0,3],[72,1,3]]:o?[[26,1,2]]:[[26,1,3]];for(let[e,a,o]of d)for(let s=0;s<o;s++){let d=Math.min(t.len*.22,190+r()*120),f=t.len*(.1+.8*((s+.5+(r()-.5)*.6)/o));c.push({x:t.x+t.ux*f+n*e,y:t.y+t.uy*f+i*e,c:l,s:u,len:d,v:(a?4.5:3)+r()*1.5,ph:r()*1e3,kind:a})}}if(!c.length)return;let l=(e,t)=>!n.water.some(n=>i(e,t,n)),u=(e,t)=>l(e,t)&&!n.buildings.some(n=>n.p.some(n=>i(e,t,[n]))),d=c.filter(e=>[-1,-.5,0,.5,1].every(t=>u(e.x+e.c*e.len*t/2,e.y+e.s*e.len*t/2))),f=e=>{let n=new fd;if(e)bf(n,0xffffff,4544098);else{n.color(0xffffff,8);for(let e of[-2.4,2.4])for(let t of[-4.6,4.6])n.box(e,t,1.4,1.5,0,11.6);n.box(0,0,6.6,11.8,10.6,12.8).color(3951446,8).box(0,0,4.4,9.2,7.6,8.8).box(2.8,4.4,1.9,2.1,9,11.8)}let r=d.filter(t=>t.kind===e),i=new Ca(n.build(),new zo({vertexColors:!0}),Math.max(1,r.length));i.count=r.length,i.instanceMatrix.setUsage(Zt),i.frustumCulled=!1,i.castShadow=!0,i.receiveShadow=!0;let a=e?[0xf2e1be,6125191,0xd8a86a,7572118]:[0xdfa95f,6455184,0xc88464,0xe8d5b3],o=new q;return r.forEach((e,t)=>i.setColorAt(t,o.setHex(a[t%a.length]))),t.scene.add(i),{mesh:i,list:r}},p=[f(0),f(1)].filter(e=>e.list.length),m=new sr,h=new Rn,g=new G,_=new G,v=new G(0,1,0),y=e=>{for(let{mesh:t,list:n}of p)n.forEach((n,r)=>{let i=2*n.len/n.v,a=((e/1e3+n.ph)%i+i)%i/i,o=a>.5,s=o?2-2*a:2*a,c=((1-Math.cos(s*Math.PI))/2-.5)*n.len,l=Math.atan2(n.s,n.c)+(o?Math.PI:0);t.setMatrixAt(r,m.compose(g.set(n.x+n.c*c,.5,-(n.y+n.s*c)),h.setFromAxisAngle(v,l-Math.PI/2),_.setScalar(n.kind?2.25:2.9)))}),t.instanceMatrix.needsUpdate=!0};if(y(2e4),a)return;let b=0;t.addMover(e=>e-b<66?!1:(b=e,y(e),!0))}function m1(e){let t=e>>>0||1;return function(){t=t+0x6d2b79f5>>>0;let e=t;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}}var h1=(e,t)=>t[Math.floor(e()*t.length)];function g1(e,t){let n=t.slice();for(let t=n.length-1;t>0;t--){let r=Math.floor(e()*(t+1));[n[t],n[r]]=[n[r],n[t]]}return n}var _1=(()=>{let e={},t=10;for(let n of`ABCDEFGHIJKLMNOPQRSTUVWXYZ`)t%11==0&&t++,e[n]=t++;return e})();function v1(e){let t=0;for(let n=0;n<10;n++){let r=e[n],i=/[0-9]/.test(r)?Number(r):_1[r];t+=i*2**n}return t%11%10}var y1=[`QZXU`,`ZRPU`,`ZKLU`,`ZWTU`];function b1(e,t=y1){let n=h1(e,t),r=``;for(let t=0;t<6;t++)r+=Math.floor(e()*10);return n+r+v1(n+r)}function x1(e,t=y1){let n=new Set;return()=>{let r;do r=b1(e,t);while(n.has(r));return n.add(r),r}}function S1(e){let t=String(e??``).replace(/\D/g,``);return t.length===6?`0`+t:t.length===7?t:t.padStart(7,`0`).slice(-7)}function C1(e){let t=S1(e);return{bay:Number(t.slice(0,3)),row:Number(t.slice(3,5)),tier:Number(t.slice(5,7))}}var w1=(e,t=2)=>String(e).padStart(t,`0`);function T1(e){let t=new Date(e);return`${t.getUTCFullYear()}${w1(t.getUTCMonth()+1)}${w1(t.getUTCDate())}${w1(t.getUTCHours())}${w1(t.getUTCMinutes())}`}function E1(e){let t=/^(\d{4})(\d\d)(\d\d)(\d\d)(\d\d)$/.exec(e||``);return t?`${t[1]}-${t[2]}-${t[3]}T${t[4]}:${t[5]}:00Z`:null}var D1=e=>String(e).replace(/([?'+:])/g,`?$1`);function O1(e,t,n,r,i){let a=T1(i),o=[`UNA:+.? `,`UNB+UNOA:2+${D1(n)}+${D1(r)}+${a.slice(2,8)}:${a.slice(8,12)}+${t}`],s=e;return o.join(`'
`)+`'
`+s.map(e=>e+`'`).join(`
`)+`\nUNZ+1+${t}'`}function k1(e,t,n,r){let i=[`UNH+${e}+${t}:D:95B:UN:${n}`,...r];return i.push(`UNT+${i.length+1}+${e}`),i}function A1(e,t,n,r,i){let a=[`BGM+${n===`DIS`?`98`:`270`}+${D1(e.id)}${n}+9`,`TDT+20+${D1(e.voyage||e.id)}+1++CARRIER:172:20+++SIM:103::${D1(e.name)}`,`LOC+11+${r}:139:6`,`DTM+178:${T1(e.berth[0])}:203`,`DTM+136:${T1(e.berth[1])}:203`,`NAD+CF+CARRIER:160:20`];for(let e of t)a.push(`EQD+CN+${D1(e.cntr)}+${D1(e.iso)}:102:5++${n===`DIS`?`3`:`2`}+${e.full?`5`:`4`}`,`DTM+203:${T1(e.time)}:203`,`LOC+147+${S1(e.brt)}::5`,`MEA+AAE+VGM+KGM:${Math.round(e.kg)}`);return a.push(`CNT+16:${t.length}`),O1(k1(`1`,`COARRI`,`ITG14`,a),i,e.terminal||`TERMINAL`,`CARRIER`,e.berth[1])}function j1(e,t,n,r,i,a){let o=[`BGM+${t===`IN`?`34`:`36`}+${D1(n)}${t}${i}+9`,`NAD+CF+CARRIER:160:20`];for(let i of e)o.push(`EQD+CN+${D1(i.cntr)}+${D1(i.iso||`45G1`)}:102:5++${t===`IN`?`2`:`3`}+${i.full===!1?`4`:`5`}`,`DTM+7:${T1(i.time)}:203`,`LOC+165+${r}:139:6+${D1(i.gate||n)}:TER:ZZZ`,`TDT+1++3`);return o.push(`CNT+16:${e.length}`),O1(k1(`1`,`CODECO`,`ITG14`,o),i,n,`CARRIER`,a)}function M1(e){let t=`:`,n=`+`,r=`?`,i=`'`,a=e.trim();a.startsWith(`UNA`)&&(t=a[3],n=a[4],a[5],r=a[6],i=a[8],a=a.slice(9));let o=[],s=``,c=[],l=[],u=()=>{l.push(s),s=``},d=()=>{u(),c.push(l),l=[]};for(let e=0;e<a.length;e++){let f=a[e];if(f===r)s+=a[++e]??``;else if(f===t)u();else if(f===n)d();else if(f===i){d();let e=(c[0]?.[0]||``).trim();e&&o.push({tag:e,el:c.slice(1)}),c=[],l=[],s=``}else f!==`
`&&f!==`\r`&&(s+=f)}return o}function N1(e){let t=M1(e),n=[],r=null,i=null,a=null,o=null,s=null;for(let e of t){let t=(t,n=0)=>e.el[t]?.[n]??``;switch(e.tag){case`UNB`:s=t(1);break;case`UNH`:r=t(1,0);break;case`BGM`:i=t(0);break;case`TDT`:t(0)===`20`&&(a=t(1));break;case`EQD`:o={msg:r,kind:r===`COARRI`?i===`98`?`DIS`:`LOA`:i===`34`?`IN`:`OUT`,cntr:t(1),iso:t(2,0),full:t(5)!==`4`,voyage:a,sender:s},n.push(o);break;case`DTM`:o&&(t(0,0)===`203`||t(0,0)===`7`)&&(o.time=E1(t(0,1)));break;case`LOC`:o&&t(0)===`147`&&(o.brt=t(1,0)),o&&t(0)===`165`&&(o.gate=t(2,0));break;case`MEA`:o&&t(1)===`VGM`&&(o.kg=Number(t(2,1)))}}return n}var P1=[`DIS_MISSING`,`DIS_UNPLANNED`,`LOA_SHUTOUT`,`LOA_UNPLANNED`,`POSITION`,`WEIGHT`,`ISO`,`FULL_EMPTY`,`DUPLICATE`,`TIMING`,`GATE_OUT_GHOST`,`GATE_IN_NO_BOOKING`];function F1(e,t){let n=Date.parse(t[0]),r=Date.parse(t[1]);return new Date(n+(r-n)*(.05+.9*e())).toISOString()}function I1(e,t,n){let r=e.vessels.map(e=>({v:e,dis:e.discharge.map(n=>({...n,time:n.time||F1(t,e.berth)})),loa:e.load.map(n=>({...n,time:n.time||F1(t,e.berth)}))})),i=e.gate.map(e=>({...e})),a=[],o=g1(t,Array.from({length:n},(e,t)=>P1[t%P1.length])),s=new Set,c=new Set([...e.vessels.flatMap(e=>[...e.discharge,...e.load].map(e=>e.cntr)),...e.gate.map(e=>e.cntr),...e.yard.map(e=>e.cntr)]),l=()=>{let e;do e=b1(t);while(c.has(e)||s.has(e));return e},u=e=>{let n=e.filter(e=>!s.has(e.cntr));if(!n.length)return null;let r=h1(t,n);return s.add(r.cntr),r};for(let e of o){let n=h1(t,r.filter(e=>e.dis.length&&e.loa.length))||r[0];if(!n)break;let o;switch(e){case`DIS_MISSING`:(o=u(n.dis))&&(n.dis=n.dis.filter(e=>e!==o),a.push({kind:e,cntr:o.cntr}));break;case`DIS_UNPLANNED`:{let r=h1(t,n.dis),i=l();n.dis.push({...r,cntr:i,brt:S1(r.brt).slice(0,5)+w1(Number(S1(r.brt).slice(5))+2),time:F1(t,n.v.berth)}),s.add(i),a.push({kind:e,cntr:i});break}case`LOA_SHUTOUT`:(o=u(n.loa))&&(n.loa=n.loa.filter(e=>e!==o),a.push({kind:e,cntr:o.cntr}));break;case`LOA_UNPLANNED`:{let r=h1(t,n.loa),i=l();n.loa.push({...r,cntr:i,time:F1(t,n.v.berth)}),s.add(i),a.push({kind:e,cntr:i});break}case`POSITION`:if(o=u(n.loa)){let t=C1(o.brt);o.brt=w1(t.bay+(t.bay%2?2:4),3)+w1(t.row)+w1(t.tier),a.push({kind:e,cntr:o.cntr})}break;case`WEIGHT`:(o=u(n.loa))&&(o.kg=Math.round(o.kg*(1.12+t()*.2)),a.push({kind:e,cntr:o.cntr}));break;case`ISO`:(o=u(n.dis))&&(o.iso=o.iso===`45R1`?`45G1`:o.iso.startsWith(`45`)?`42G1`:`22R1`,a.push({kind:e,cntr:o.cntr}));break;case`FULL_EMPTY`:(o=u(n.dis))&&(o.full=!o.full,a.push({kind:e,cntr:o.cntr}));break;case`DUPLICATE`:(o=u(n.dis))&&(n.dis.push({...o,time:new Date(Date.parse(o.time)+54e4).toISOString()}),a.push({kind:e,cntr:o.cntr}));break;case`TIMING`:(o=u(n.loa))&&(o.time=new Date(Date.parse(n.v.berth[1])+(40+t()*80)*6e4).toISOString(),a.push({kind:e,cntr:o.cntr}));break;case`GATE_OUT_GHOST`:{let t=u(n.dis);t&&(n.dis=n.dis.filter(e=>e!==t),i.push({cntr:t.cntr,iso:t.iso,full:t.full,dir:`OUT`,time:new Date(Date.parse(n.v.berth[1])-18e5).toISOString(),gate:i[0]?.gate||`Main gate`}),a.push({kind:e,cntr:t.cntr}));break}case`GATE_IN_NO_BOOKING`:{let r=l();s.add(r),i.push({cntr:r,iso:`45G1`,full:!0,dir:`IN`,time:F1(t,n.v.berth),gate:i[0]?.gate||`Main gate`}),a.push({kind:e,cntr:r});break}}}return{vessels:r,gate:i,injected:a}}var L1={high:3,medium:2,low:1},R1={DIS_MISSING:e=>({title:`Discharge never reported`,carrier:`Plans ${e.cntr} off ${e.vessel} from bay ${e.at}.`,terminal:`No discharge report for this box.`,why:`Either it is still aboard and sails on, or it is on the quay and nobody can release it.`,next:`Ask the terminal to confirm the box on the quay or on board before the ship sails.`}),DIS_UNPLANNED:e=>({title:`Box came off that the carrier never planned`,carrier:`No record of ${e.cntr} on ${e.vessel}.`,terminal:`Reports ${e.cntr} discharged at ${e.when}.`,why:`An overlanded box: it may belong at another port, and nobody will bill or release it here.`,next:`Check the last ports' load lists for it and raise an overlanded-cargo case.`}),LOA_SHUTOUT:e=>({title:`Planned load left behind`,carrier:`Plans ${e.cntr} aboard ${e.vessel} in bay ${e.at}.`,terminal:`No loading report for this box.`,why:`Shut out: the customer thinks it sailed, and the next port's plan is wrong.`,next:`Rebook it on the next sailing and tell the customer before the cutoff passes.`}),LOA_UNPLANNED:e=>({title:`Loaded without a booking`,carrier:`No booking for ${e.cntr} on ${e.vessel}.`,terminal:`Reports ${e.cntr} loaded at ${e.when}.`,why:`A box aboard that nobody will bill, and a slot the plan thinks is empty.`,next:`Find the shipper through the gate-in record and add or correct the booking.`}),POSITION:e=>({title:`Stowed in a different slot`,carrier:`Plans ${e.cntr} in bay ${e.at}.`,terminal:`Reports it loaded in bay ${e.atTerminal}.`,why:`The next port discharges from the wrong slot, and stability and lashing figures drift.`,next:`Send the corrected position in the departure stowage plan (BAPLIE).`}),WEIGHT:e=>({title:`Weight does not match the VGM`,carrier:`Declared VGM ${e.kgCarrier.toLocaleString(`en-US`)} kg.`,terminal:`Weighed ${e.kgTerminal.toLocaleString(`en-US`)} kg.`,why:`A misdeclared weight affects the ship's stability plan and can mean a fine.`,next:`Ask the shipper to confirm the VGM and update the stowage plan.`}),ISO:e=>({title:`Container type differs`,carrier:`Records ${e.cntr} as ${e.isoCarrier}.`,terminal:`Reports it as ${e.isoTerminal}.`,why:e.isoCarrier.includes(`R`)||e.isoTerminal.includes(`R`)?`A reefer recorded as dry (or the reverse) can lose its power plug and the cargo.`:`A wrong size or type breaks yard planning and the bill.`,next:`Check the box at the yard and correct the master record.`}),FULL_EMPTY:e=>({title:`Full or empty disagrees`,carrier:`Records ${e.cntr} as ${e.fullCarrier?`full`:`empty`}.`,terminal:`Reports it ${e.fullTerminal?`full`:`empty`}.`,why:`Empties go to the depot and fulls to the customer: one of them is heading the wrong way.`,next:`Hold the release until the status is confirmed.`}),DUPLICATE:e=>({title:`Same move reported twice`,carrier:`One discharge of ${e.cntr} expected.`,terminal:`Two discharge reports, ${e.when} and ${e.when2}.`,why:`Double counting inflates the crane bill and the box counts.`,next:`Ask the terminal to cancel the second report.`}),TIMING:e=>({title:`Move reported after the ship left`,carrier:`${e.vessel} departs ${e.departs}.`,terminal:`Reports ${e.cntr} loaded at ${e.when}.`,why:`A time outside the berth window usually means a late or keyed-in report.`,next:`Confirm the actual load time with the terminal before the report goes to customs.`}),GATE_OUT_GHOST:e=>({title:`Left the gate without coming off the ship`,carrier:`Still shows ${e.cntr} aboard ${e.vessel}.`,terminal:`Gate-out at ${e.gate}, ${e.when}, with no discharge report.`,why:`A box out on the road that the carrier still thinks is on the ship: demurrage, release and customs all go wrong.`,next:`Ask the terminal for the missing discharge report and check the release.`}),GATE_IN_NO_BOOKING:e=>({title:`Gate-in with no booking`,carrier:`No booking for ${e.cntr}.`,terminal:`Gate-in at ${e.gate}, ${e.when}.`,why:`A box in the yard that no ship is planned to take.`,next:`Match it to a booking or return it before storage charges start.`})},z1={DIS_MISSING:`high`,DIS_UNPLANNED:`high`,LOA_SHUTOUT:`high`,LOA_UNPLANNED:`high`,GATE_OUT_GHOST:`high`,WEIGHT:`high`,POSITION:`medium`,ISO:`medium`,FULL_EMPTY:`medium`,GATE_IN_NO_BOOKING:`medium`,DUPLICATE:`low`,TIMING:`low`},B1=`America/New_York`,V1=e=>e?new Date(e).toLocaleTimeString(`en-US`,{hour:`numeric`,minute:`2-digit`,timeZone:B1}):``;function H1(e,t=7,n={}){let r=m1((t^0x9e3779b9)>>>0);B1=n.timeZone||`America/New_York`;let i=e.port||`USCHS`,a=e.vessels.reduce((e,t)=>e+t.discharge.length+t.load.length,0),o=I1(e,r,n.ghosts??Math.max(6,Math.min(14,Math.round(a*.012)))),s={coarri:{},codeco:{}},c=1e3+Math.floor(r()*8e3);for(let e of o.vessels)s.coarri[e.v.id]={discharge:A1(e.v,e.dis,`DIS`,i,c++),load:A1(e.v,e.loa,`LOA`,i,c++)};let l=e.vessels[0]?.terminal||`TERMINAL`,u=o.gate.reduce((e,t)=>t.time>e?t.time:e,e.vessels[0]?.berth[1]||new Date().toISOString());s.codeco.in=j1(o.gate.filter(e=>e.dir===`IN`),`IN`,l,i,c++,u),s.codeco.out=j1(o.gate.filter(e=>e.dir===`OUT`),`OUT`,l,i,c++,u);let d=[];for(let e of Object.keys(s.coarri)){for(let t of N1(s.coarri[e].discharge))d.push({...t,vesselId:e});for(let t of N1(s.coarri[e].load))d.push({...t,vesselId:e})}let f=[...N1(s.codeco.in),...N1(s.codeco.out)],p=new Map(e.yard.map(e=>[e.cntr,e])),m=new Set(e.vessels.flatMap(e=>e.load.map(e=>e.cntr))),h=new Set([...e.vessels.flatMap(e=>[...e.discharge,...e.load].map(e=>e.cntr)),...e.gate.map(e=>e.cntr),...e.yard.map(e=>e.cntr)]),g=[],_=(e,t)=>{let n=R1[e](t);g.push({id:`G${String(g.length+1).padStart(2,`0`)}`,type:e,severity:z1[e],cntr:t.cntr,vessel:t.vesselId||null,where:t.where,time:t.time||null,title:n.title,carrierSays:n.carrier,terminalSays:n.terminal,why:n.why,next:n.next,label:`Simulated EDI`})},v=(e,t)=>({kind:`vessel`,vessel:e.id,terminal:e.terminal,...C1(t)}),y=(e,t)=>{let n=p.get(e);return n?{kind:`yard`,terminal:t?.terminal,block:n.block,bay:n.bay,row:n.row,tier:n.tier}:null},b=0;for(let t of e.vessels)for(let e of[`DIS`,`LOA`]){let n=e===`DIS`?t.discharge:t.load,r=d.filter(n=>n.vesselId===t.id&&n.kind===e),i=new Map;for(let e of r)i.has(e.cntr)||i.set(e.cntr,[]),i.get(e.cntr).push(e);let a=new Map(n.map(e=>[e.cntr,e]));for(let r of n){let n=i.get(r.cntr),a=S1(r.brt);if(!n){let n=f.find(e=>e.kind===`OUT`&&e.cntr===r.cntr);e===`DIS`&&n?_(`GATE_OUT_GHOST`,{cntr:r.cntr,vesselId:t.id,vessel:t.name,gate:n.gate,when:V1(n.time),time:n.time,where:{kind:`gate`,terminal:t.terminal,gate:n.gate}}):e===`DIS`?_(`DIS_MISSING`,{cntr:r.cntr,vesselId:t.id,vessel:t.name,at:a,where:v(t,a)}):_(`LOA_SHUTOUT`,{cntr:r.cntr,vesselId:t.id,vessel:t.name,at:a,where:y(r.cntr,t)||v(t,a)});continue}b++;let o=n[0];n.length>1&&_(`DUPLICATE`,{cntr:r.cntr,vesselId:t.id,when:V1(n[0].time),when2:V1(n[1].time),time:n[1].time,where:v(t,a)}),e===`LOA`&&S1(o.brt)!==a&&_(`POSITION`,{cntr:r.cntr,vesselId:t.id,at:a,atTerminal:S1(o.brt),time:o.time,where:v(t,o.brt)}),Math.abs(o.kg-r.kg)>Math.max(500,r.kg*.05)&&_(`WEIGHT`,{cntr:r.cntr,vesselId:t.id,kgCarrier:Math.round(r.kg),kgTerminal:Math.round(o.kg),time:o.time,where:v(t,o.brt)}),o.iso!==r.iso&&_(`ISO`,{cntr:r.cntr,vesselId:t.id,isoCarrier:r.iso,isoTerminal:o.iso,time:o.time,where:y(r.cntr,t)||v(t,a)}),o.full!==(r.full!==!1)&&_(`FULL_EMPTY`,{cntr:r.cntr,vesselId:t.id,fullCarrier:r.full!==!1,fullTerminal:o.full,time:o.time,where:y(r.cntr,t)||v(t,a)});let s=Date.parse(o.time);(s<Date.parse(t.berth[0])-18e5||s>Date.parse(t.berth[1])+18e5)&&_(`TIMING`,{cntr:r.cntr,vesselId:t.id,vessel:t.name,departs:V1(t.berth[1]),when:V1(o.time),time:o.time,where:v(t,o.brt)})}for(let[n,r]of i){if(a.has(n))continue;let i=r[0];_(e===`DIS`?`DIS_UNPLANNED`:`LOA_UNPLANNED`,{cntr:n,vesselId:t.id,vessel:t.name,when:V1(i.time),time:i.time,where:e===`DIS`&&y(n,t)||v(t,i.brt)})}}for(let e of f)e.kind===`IN`&&!m.has(e.cntr)&&!h.has(e.cntr)&&_(`GATE_IN_NO_BOOKING`,{cntr:e.cntr,gate:e.gate,when:V1(e.time),time:e.time,where:{kind:`gate`,terminal:l,gate:e.gate}});g.sort((e,t)=>L1[t.severity]-L1[e.severity]||String(e.time).localeCompare(String(t.time))),g.forEach((e,t)=>{e.id=`G${String(t+1).padStart(2,`0`)}`});let x={high:0,medium:0,low:0},S={};for(let e of g)x[e.severity]++,S[e.type]=(S[e.type]||0)+1;let C=d.length;return{label:`Simulated EDI`,edi:s,ghosts:g,injected:o.injected,summary:{plannedMoves:a,reportedMoves:C,gateReports:f.length,matched:b,matchRate:a?b/a:1,ghosts:{total:g.length,...x},byType:S,headline:g.length?`${g.length} ghosts in ${a.toLocaleString(`en-US`)} planned moves, ${x.high} need action today`:`All ${a.toLocaleString(`en-US`)} planned moves reconcile`}}}var U1=[`Wando Welch`,`Leatherman`,`Columbus Street`],W1=[`45G1`,`45G1`,`45G1`,`22G1`,`22G1`,`45R1`,`42G1`],G1=e=>String(e).padStart(2,`0`);function K1(e,t,n=Date.now()){let r=i0(`${e.day} edi`),i=x1(m1(Math.floor(r()*2**31))),a=e=>new Date(n+e*36e5).toISOString(),o=(e,t)=>{let n=W1[Math.floor(r()*W1.length)],a=r()<.55?82+2*Math.floor(r()*5):2+2*Math.floor(r()*8),o=t?Math.round((n.startsWith(`2`)?9e3+r()*17e3:11e3+r()*19e3)/10)*10:n.startsWith(`2`)?2200:3900;return{cntr:i(),iso:n,kg:o,full:t,brt:`${G1(e)}${G1(Math.floor(r()*13))}${G1(a)}`}},s=e.blocks.filter(e=>e.kind!==`empty`),c=e=>{let t=s.filter(t=>t.t===e);return{block:t[Math.floor(r()*t.length)]?.id??`A1`,bay:1+Math.floor(r()*40),row:1+Math.floor(r()*7),tier:1+Math.floor(r()*5)}},l={date:e.day,port:`USCHS`,vessels:[],yard:[],gate:[]};return e.berthed.filter(e=>e.box).forEach((e,t)=>{let n=u0(e),i=Array.from({length:e.dis},()=>o(1+2*Math.floor(r()*20),r()>.18)),s=Array.from({length:e.load},()=>o(1+2*Math.floor(r()*20),r()>.12));l.vessels.push({id:`V${t+1}`,name:e.name,voyage:`${String.fromCharCode(65+Math.floor(r()*26))}${G1(10+Math.floor(r()*80))}${r()<.5?`E`:`W`}`,terminal:U1[e.t],berth:[a(-e.since),a(n.finish)],discharge:i,load:s});let u=e.dis-n.disLeft;for(let t of i.slice(0,u))l.yard.push({cntr:t.cntr,...c(e.t)});for(let t of s.slice(0,n.loadLeft))l.yard.push({cntr:t.cntr,...c(e.t)})}),t.forEach((e,t)=>{let n=`${U1[t]} gate`,i=l.vessels.filter(e=>e.terminal===U1[t]),o=i.flatMap(e=>e.load),s=i.flatMap(e=>e.discharge.filter(e=>e.full)),c=(e,t)=>-((t-e)/Math.max(1,t))*12-r()*.2;for(let t=0;t<Math.min(e.inDay,o.length);t++)l.gate.push({cntr:o[t].cntr,dir:`IN`,time:a(c(t,e.inDay)),gate:n});for(let t=0;t<Math.min(e.outDay,s.length);t++)l.gate.push({cntr:s[t].cntr,dir:`OUT`,time:a(c(t,e.outDay)),gate:n})}),l.gate.sort((e,t)=>e.time.localeCompare(t.time)),l}var q1=[{k:`ais`,name:`AIS vessel tracking`,chip:`AIS`},{k:`tos`,name:`Terminal operating system`,chip:`Terminal`},{k:`stow`,name:`Stowage plans`,chip:`Stowage`},{k:`gate`,name:`Gate moves`,chip:`Gate`},{k:`truck`,name:`Truck telematics`,chip:`Trucks`},{k:`edi`,name:`Carrier vs terminal EDI`,chip:`EDI`},{k:`equip`,name:`Equipment & M&R records`,chip:`Equipment`}],J1=`chs-data-layers-v1`,Y1=[`Wando Welch`,`Leatherman`,`Columbus Street`],X1=[{k:`marine`,name:`Marine ops`,layers:[`ais`,`tos`,`stow`]},{k:`recon`,name:`Vessel reconciliation`,layers:[`edi`,`stow`]},{k:`equip`,name:`Equipment`,layers:[`equip`,`tos`]},{k:`inter`,name:`Intermodal`,layers:[`gate`,`truck`]}],Z1=`chs-data-view-v1`,Q1=[{id:`default`,label:`Default`,view:null},{id:`marine`,label:`Marine ops`,view:`marine`,slice:-1},{id:`wando`,label:`Wando Welch`,view:`marine`,slice:0},{id:`leatherman`,label:`Leatherman`,view:`marine`,slice:1},{id:`columbus`,label:`Columbus Street`,view:`marine`,slice:2},{id:`recon`,label:`Vessel recon`,view:`recon`},{id:`equip`,label:`Equipment`,view:`equip`},{id:`inter`,label:`Intermodal`,view:`inter`},{id:`all`,label:`All layers (Sim)`,view:null,all:!0}],$1=e=>String(e).padStart(2,`0`),e0=new Intl.DateTimeFormat(`en-CA`,{timeZone:`America/New_York`,year:`numeric`,month:`2-digit`,day:`2-digit`,hour:`2-digit`,minute:`2-digit`,hour12:!1}),t0=(e=Date.now())=>{let t=Object.fromEntries(e0.formatToParts(e).map(e=>[e.type,e.value]));return{day:`${t.year}-${t.month}-${t.day}`,h:t.hour%24+t.minute/60}},n0=new Intl.DateTimeFormat(`en-US`,{timeZone:`America/New_York`,hour:`numeric`,minute:`2-digit`}),r0=e=>n0.format(Date.now()+e*36e5).replace(/\s(?=[AP]M)/,`\xA0`);function i0(e){let t=0x6a09e667^e.length;for(let n=0;n<e.length;n++)t=Math.imul(t^e.charCodeAt(n),0xcc9e2d51),t=t<<13|t>>>19;let n=t>>>0;return()=>{n|=0,n=n+0x6d2b79f5|0;let e=Math.imul(n^n>>>15,1|n);return e=e+Math.imul(e^e>>>7,61|e)^e,((e^e>>>14)>>>0)/4294967296}}var a0=(e,t,n)=>Math.round(t+e()*(n-t)),o0=e=>Math.round(e).toLocaleString(`en-US`),s0=e=>e<1?`${Math.max(1,Math.round(e*60))} min`:`${Math.floor(e)} h ${String(Math.round(e%1*60)).padStart(2,`0`)} min`,c0=(e,t,n,r=200)=>t>e[0]-r&&t<e[2]+r&&n>e[1]-r&&n<e[3]+r;function l0(e){let{day:t}=t0(),n=i0(`charleston ${t}`),r=(e.terminals??[]).map(e=>{let t=e.p.filter((e,t)=>t%2==0),n=e.p.filter((e,t)=>t%2);return[Math.min(...t),Math.min(...n),Math.max(...t),Math.max(...n)]}),a=(e,t)=>{let n=r.findIndex(n=>c0(n,e,t));return n<0?2:n},o=Ee(e),s=[0,0,0],c=o.map(e=>{let t=a(e.x,e.y);return s[t]++,{...e,t,no:s[t],rate:a0(n,26,34),ship:-1}}),l=U_.docked.map(e=>{let n=a(e.x,e.y),r=n<2,i=i0(`${t} ${e.name}`),o=r?a0(i,650,1500):0,s=r?a0(i,600,1550):0;return{...e,t:n,box:r,teu:r?a0(i,8,15)*1e3:0,dis:o,load:s,since:1.2+i()*4.5,cranes:[],rob:r?a0(i,1800,4200):0}});for(let e of c){let t=-1,n=1e9;l.forEach((r,i)=>{let a=Math.hypot(r.x-e.x,r.y-e.y);r.box&&r.t===e.t&&r.cranes.length<6&&a<n&&a<420&&(n=a,t=i)}),t>=0&&(e.ship=t,l[t].cranes.push(e))}for(let e of l)e.box&&!e.cranes.length&&(e.box=!1);let u=[{name:`Juniper Coast`,x:4330,y:-4300,a:2.4,t:0,etb:5+n()*3},{name:`Ivory Marsh`,x:4170,y:-3780,a:2.2,t:1,etb:8+n()*3},{name:`Saltmarsh Star`,x:3880,y:-4120,a:2.5,t:0,etb:12+n()*4}],d=P(e),f=[];return[pg,mg].forEach((t,r)=>{let a=e.terminals?.[r]?.p;if(!a)return;let o=Math.cos(t),s=Math.sin(t),c=d.filter(e=>e.z===r).sort((e,t)=>t.len-e.len)[0],l=(e,t)=>c?Math.abs((e-c.x)*-c.uy+(t-c.y)*c.ux):1e9,u=a.filter((e,t)=>t%2==0),p=a.filter((e,t)=>t%2),m=(Math.min(...u)+Math.max(...u))/2,h=(Math.min(...p)+Math.max(...p))/2,g=0;for(let e=-1400;e<=1400;e+=74,g++){let c=0;for(let u=-1400;u<=1400;u+=168){let d=m+u*o-e*s,p=h+u*s+e*o;if(![[0,0],[75,28],[-75,28],[75,-28],[-75,-28]].every(([e,t])=>i(d+e*o-t*s,p+e*s+t*o,[a]))||l(d,p)<120)continue;c++;let _=n(),v=_<.09?`reefer`:_<.2?`empty`:`std`;f.push({x:d,y:p,a:t,t:r,kind:v,fill:Math.min(.97,Math.max(.28,.66+(n()-.5)*.5+(v===`empty`?.12:0))),id:`${String.fromCharCode(65+g%26)}${c}`})}}}),{day:t,cranes:c,berthed:l,anchored:u,blocks:f,transitsBefore:a0(n,6,11)}}function u0(e){let t=e.cranes.reduce((e,t)=>e+t.rate,0),n=e.dis+e.load,r=Math.min(n-Math.round(n*.12),Math.round(t*e.since)),i=n-r;return{rate:t,total:n,done:r,left:i,disLeft:Math.max(0,e.dis-r),loadLeft:Math.min(e.load,i),finish:t?i/t:0}}var d0=(e,t=0)=>{let n=[0];for(let t=1;t<e.length;t++)n.push(n[t-1]+Math.hypot(e[t][0]-e[t-1][0],e[t][1]-e[t-1][1]));return{p:e,L:n,fast:t}},f0=e=>{let t=[];for(let n=0;n<e.length;n+=2)t.push([e[n],e[n+1]]);return t};function p0(e,t){let{p:n,L:r}=e;t=Math.max(0,Math.min(r.at(-1),t));let i=1;for(;i<r.length-1&&r[i]<t;)i++;let a=(t-r[i-1])/(r[i]-r[i-1]||1);return[n[i-1][0]+(n[i][0]-n[i-1][0])*a,n[i-1][1]+(n[i][1]-n[i-1][1])*a,Math.atan2(n[i][1]-n[i-1][1],n[i][0]-n[i-1][0])]}function m0(e,t){let n=e.map(f0).map(e=>{let t=e.findIndex((t,n)=>n>2&&Math.hypot(t[0]-e[0][0],t[1]-e[0][1])<1);return t>0?e.slice(t):e}),r=(e,t)=>Math.hypot(e[0]-t[0],e[1]-t[1]),i=0,a=1e9,o=!1;n.forEach((e,n)=>{for(let[s,c]of[[e.at(-1),!1],[e[0],!0]])r(s,t)<a&&(a=r(s,t),i=n,o=c)});let s=o?n[i].reverse():n[i];for(n.splice(i,1);;){let e=-1,t=350,i=!1;if(n.forEach((n,a)=>{for(let[o,c]of[[n.at(-1),!1],[n[0],!0]])r(o,s[0])<t&&(t=r(o,s[0]),e=a,i=c)}),e<0)break;s=[...i?n[e].reverse():n[e],...s],n.splice(e,1)}return s}function h0(e){let t=e.approach,n=t=>e.terminals?.[t]?.p;if(!t||!n(0)||!n(1))return null;let r=e=>{let t=f0(e);return[t.reduce((e,t)=>e+t[0],0)/t.length,t.reduce((e,t)=>e+t[1],0)/t.length]},a=(e,t)=>{let r=e.findIndex(([e,r])=>i(e,r,[n(t)]));return r>0?e.slice(0,r+1):e},o=(e,t)=>e.filter(e=>f0(e).some(([e,r])=>!i(e,r,[n(t)]))),s=a(m0(o(t.longPoint,0),r(n(0))),0),c=a(m0(o(t.portAccess,1),r(n(1))),1),l=t.i526.map(f0).map(e=>{let t=0,n=0,r=1e9;return e.forEach((e,i)=>s.forEach((a,o)=>{let s=Math.hypot(e[0]-a[0],e[1]-a[1]);s<r&&(r=s,t=i,n=o)})),{c:e,bi:t,bj:n,bd:r}}).filter(e=>e.bi>2&&e.bd<400),u=[{path:d0(s),t:0,road:`Long Point Rd`},{path:d0(c),t:1,road:`Port Access Rd`}];for(let e of l){let t=d0([...e.c.slice(0,e.bi+1),...s.slice(e.bj)]);t.fast=t.L[e.bi],u.push({path:t,t:0,road:`I-526`})}return{paths:u,gates:[s.at(-1),c.at(-1)]}}function g0(e,t){let n=l0(t),r=h0(t),i=new Set,a=[],o=document.createElement(`div`);o.id=`ops-tags`,document.body.append(o);let s=new G,c=(t,n,r)=>(s.set(t,r,-n).project(e.camera),{x:(s.x+1)*innerWidth/2,y:(1-s.y)*innerHeight/2,in:Math.abs(s.x)<1.02&&Math.abs(s.y)<1.02}),l=(e,t=``)=>{let n=document.createElement(`span`);return n.className=`otag ${e}`,n.innerHTML=t,n.hidden=!0,o.append(n),n},u=()=>{let e=innerWidth<=640,t=Nt.hidden?null:Nt.getBoundingClientRect();return{top:(Pt?.getBoundingClientRect().bottom??90)+(e?60:8),bottom:e?t?t.top-8:innerHeight-70:innerHeight-56,right:!e&&t?t.left-8:innerWidth-8}},d={top:64,bottom:innerHeight,right:innerWidth},f=new WeakMap,p=new WeakMap,m=[[0,0],[0,16],[0,-16],[24,0],[-24,0],[0,30],[0,-30],[36,0],[-36,0],[24,16],[-24,16],[24,-16],[-24,-16],[0,44],[48,0],[-48,0],[0,60],[0,-60],[64,0],[-64,0],[48,30],[-48,30],[0,80]],h=(e,t)=>e[0]<t[2]&&e[2]>t[0]&&e[1]<t[3]&&e[3]>t[1],g=(e,t,n,r,i=!0,a=0)=>{let o=c(t,n,r),s=o.y+a,l=e.textContent.length,u=f.get(e),m=u&&u[0]===l?u[1]/2:40,g=e.offsetHeight||18,_=Math.min(Math.max(o.x,8+m),d.right-m),v=Math.abs(_-o.x)<=m?_:o.x,y=[v-m,s-g,v+m,s],b=i&&o.in&&y[1]>d.top&&s<d.bottom&&y[0]>=7.5&&y[2]<=d.right+.5&&!qg.some(e=>h(y,e));return e.hidden===b&&(e.hidden=!b),b?(e.classList.toggle(`far`,a>0||Math.abs(v-o.x)>m*.6),e.style.transform=`translate(${v.toFixed(1)}px, ${s.toFixed(1)}px) translate(-50%, -100%)`,u&&u[0]===l||f.set(e,[l,e.offsetWidth]),p.set(e,[v,s]),[v,s]):null},_=new $i({vertexColors:!0,transparent:!0,depthWrite:!1,side:2}),v=U_.moving.map(()=>{let t=new da(new Li,_);return t.renderOrder=3,t.frustumCulled=!1,t.visible=!1,e.scene.add(t),t}),y=U_.moving.map(()=>l(`ais`)),b=new fd;jf(b,7,3104079,.84);let x=new Ca(b.build(),new zo({vertexColors:!0}),n.anchored.length),S=new sr,C=new Rn,w=new G(0,1,0),T=new G,E=new G;n.anchored.forEach((e,t)=>x.setMatrixAt(t,S.compose(T.set(e.x,.6,-e.y),C.setFromAxisAngle(w,e.a-Math.PI/2),E.setScalar(Nf/.84)))),x.visible=!1,e.scene.add(x);let D=n.anchored.map(e=>l(`ais anchor`,`<b>${e.name}</b> At anchor · berth ${r0(e.etb)}`)),O=l(`area-note`,`Anchorage queue`);function k(e){let t=U_.moving[e],n=d0(N_[t.route]),r=t.eta==null?1:-1,i=t.d+r*165,a=i+r*520,o=[],s=[];for(let e=0;e<=28;e++){let[t,r,c]=p0(n,a+(i-a)*e/28),l=(e/28)**1.3,u=-Math.sin(c)*(2+22*l),d=Math.cos(c)*(2+22*l),f=(e/28)**2.2*.5;o.push(t+u,1.4,-(r+d),t-u,1.4,-(r-d)),s.push(.93,.97,.98,f,.93,.97,.98,f)}let c=[];for(let e=0;e<28;e++){let t=e*2;c.push(t,t+1,t+2,t+1,t+3,t+2)}let l=v[e].geometry;l.setAttribute(`position`,new Ti(o,3)),l.setAttribute(`color`,new Ti(s,4)),l.setIndex(c),l.attributes.position.needsUpdate=!0}let A=e=>e<.6?new q(8369096):e<.8?new q(0xe2b24c):new q(0xc8553d),j=(()=>{let t=[],r=[],i=[];for(let e of n.blocks){let n=Math.cos(e.a),a=Math.sin(e.a),o=e.kind===`reefer`?new q(5996502):e.kind===`empty`?new q(0xb7b0a3):A(e.fill),s=t.length/3;for(let[i,s]of[[-75,-28],[75,-28],[75,28],[-75,28]])t.push(e.x+i*n-s*a,17,-(e.y+i*a+s*n)),r.push(o.r,o.g,o.b,.26);i.push(s,s+1,s+2,s,s+2,s+3)}let a=new Li;a.setAttribute(`position`,new Ti(t,3)),a.setAttribute(`color`,new Ti(r,4)),a.setIndex(i);let o=new da(a,new $i({vertexColors:!0,transparent:!0,depthWrite:!1,side:2}));return o.renderOrder=4,o.visible=!1,e.scene.add(o),o})(),ee=n.blocks.map(e=>l(`block`,e.kind===`reefer`?`R`:e.kind===`empty`?`E`:`${Math.round(e.fill*100)}%`)),M=n.cranes.map(e=>l(`mph`,e.ship<0?`idle <i class="sim">sim</i>`:`${e.rate}<small>/h</small> <i class="sim">sim</i>`)),te=[0,1].map(e=>n.cranes.filter(t=>t.t===e)).filter(e=>e.length),N=te.map(e=>{let t=e.filter(e=>e.ship>=0);return l(`mph quay`,`<b>${Y1[e[0].t]} cranes</b> ${t.length} of ${e.length} working · ${t.reduce((e,t)=>e+t.rate,0)}<small> moves/h</small> <i class="sim">sim</i>`)}),ne=te.map(e=>{let t=e[Math.floor(e.length/2)];return[t.x-t.uy*560,t.y+t.ux*560]}),re=te.map(e=>{let t=e[Math.floor(e.length/2)];return[t.x+t.uy*240,t.y-t.ux*240]}),ie=n.berthed.map(e=>[-1,1].map(t=>[e.x-Math.sin(e.a)*112*t,e.y+Math.cos(e.a)*112*t])),ae=[[0,122],[13,100],[20,72],[20,-104],[16,-118],[-16,-118],[-20,-104],[-20,72],[-13,100]],oe=(()=>{let t=new Li,r=[];n.berthed.forEach((e,t)=>{let n=t*(ae.length+1);for(let e=1;e<=ae.length;e++)r.push(n,n+e,n+e%ae.length+1)}),t.setAttribute(`position`,new Ti(new Float32Array(n.berthed.length*(ae.length+1)*3),3)),t.setIndex(r);let i=new da(t,new $i({color:1193283,transparent:!0,opacity:.3,depthWrite:!1,side:2}));return i.renderOrder=1,i.visible=!0,i.frustumCulled=!1,e.scene.add(i),i})(),se=0;function ce(e){if(Math.abs(e/(se||1)-1)<.05)return;se=e;let t=oe.geometry.attributes.position,r=e=>e>0?1:e<0?-1:0;n.berthed.forEach((n,i)=>{let a=[-Math.sin(n.a),Math.cos(n.a)],o=[Math.cos(n.a),Math.sin(n.a)],s=i*(ae.length+1);t.setXYZ(s,n.x,2,-n.y),ae.forEach(([i,c],l)=>{let u=c*Nf+r(c)*e,d=i*Nf+r(i)*e;t.setXYZ(s+1+l,n.x+a[0]*u+o[0]*d+4,.35,-(n.y+a[1]*u+o[1]*d-4))})}),t.needsUpdate=!0}let le=n.berthed.map((e,t)=>{let n=document.createElement(`button`);return n.type=`button`,n.className=`otag shipbtn`,n.dataset.name=e.name,n.textContent=e.box?`${e.name} · bay plan`:`${e.name} · ro-ro`,n.hidden=!0,n.disabled=!e.box,n.addEventListener(`click`,()=>Vt(t)),o.append(n),n}),ue=new fd;bf(ue,0xffffff,0xf4f0e6);let de=innerWidth<700?26:44,fe=new Ca(ue.build(),new zo({vertexColors:!0}),de+48);fe.instanceMatrix.setUsage(Zt),fe.frustumCulled=!1,fe.visible=!1,e.scene.add(fe);let pe=new Ca(_0(1),new $i({transparent:!0,opacity:.9,depthWrite:!1,depthTest:!1,side:2}),de);pe.instanceMatrix.setUsage(Zt),pe.frustumCulled=!1,pe.renderOrder=5,pe.visible=!1,e.scene.add(pe);let me=i0(`${n.day} trucks`),he=r?Array.from({length:de},()=>{let e=Math.floor(me()*r.paths.length);return{i:e,s:me()*r.paths[e].path.L.at(-1),v:.8+me()*.4,eta:0}}):[],ge=r?[{i:2,s:0,name:`I-526 at Long Point Rd`},{i:0,s:0,name:`Long Point Rd near the Wando Welch gate`},{i:1,s:0,name:`Port Access Rd near the Leatherman gate`}].filter(e=>r.paths[e.i]):[];if(r)for(let e of ge){let t=r.paths[e.i].path;e.s=e.i===2?t.fast:t.L.at(-1)-420}let _e=ge.map(()=>l(`hot`,`Slow traffic <i class="sim">sim</i>`)),ye=(e,t,n,r,i=0)=>{let a=[],o=[],s=Math.max(2,Math.ceil(Math.abs(n-t)/8));for(let c=0;c<=s;c++){let[l,u,d]=p0(e,t+(n-t)*c/s),f=Math.sin(d),p=-Math.cos(d);for(let e of[i-r/2,i+r/2])a.push(l+f*e,0,-(u+p*e));if(c){let e=c*2;o.push(e-2,e-1,e,e-1,e+1,e)}}let c=new Li;return c.setAttribute(`position`,new Ti(a,3)),c.setIndex(o),c},be=(t,n,r,i)=>{let a=new da(t,new $i({color:n,transparent:!0,opacity:r,depthWrite:!1,depthTest:!1,side:2}));return a.position.y=i,a.renderOrder=4,a.visible=!1,e.scene.add(a),a},xe=ge.map(e=>be(ye(r.paths[e.i].path,e.s-260,e.s+260,16,4),0xc8553d,.55,1.5)),Se=[0,1].map(()=>be(new Li,0xe2a43c,.75,1.4)),Ce=[-1,-1],we=[-3880,2380,-3080,2990],P=t.rail.filter(e=>f0(e).every(([e,t])=>e>we[0]&&t>we[1]&&e<we[2]&&t<we[3])&&e.length>=16),Te=[-3420,2930],Ee=be((()=>{let e=new fd;return P.forEach(t=>e.color(0xe2a43c).ribbon(t,9,0)),e.build()})(),0xe2a43c,.6,1.6),De=l(`gate ramp`,`Rail ramp`),F=(r?.gates??[]).map((e,t)=>l(`gate`,`${Y1[t]} gate`));function Oe(e){let{h:t}=t0(),r=i0(`${n.day} gate ${e} ${Math.floor(t)}`),i=e?120:220,a=e=>.3+.7*Math.exp(-(((e-12)/4.2)**2)),o=Math.round(i*a(t)*(.9+r()*.2)),s=Math.round(o*(.9+r()*.12)),c=Math.round(o/12+r()*4),l=0;for(let e=0;e<Math.floor(t);e++)l+=i*a(e+.5);return l+=t%1*o,{inH:o,outH:s,queue:c,turn:Math.round(34+c*1.1+r()*6),inDay:Math.round(l),outDay:Math.round(l*.96)}}let I=(e,t)=>{let n=t<r.paths[e].path.fast,i=1;for(let n of ge)n.i===e&&Math.abs(n.s-t)<260&&(i=.22);return(n?24:11)*i},L=e=>{let t=r.paths[e.i].path,n=t.L.at(-1)-e.s,i=Math.max(0,t.fast-e.s);return(i/24+(n-i)/9)/60+Oe(r.paths[e.i].t).queue*1.1},ke=e=>new q(e<=10?4165466:e<=20?0xd9a441:0xc8553d);function Ae(e){r&&(he.forEach((t,n)=>{let i=r.paths[t.i].path,a=i.L.at(-1);t.s+=I(t.i,t.s)*t.v*e,t.s>a-30&&(t.s=0);let[o,s,c]=p0(i,t.s);t.eta=L(t),fe.setMatrixAt(n,S.compose(T.set(o+Math.sin(c)*4,.6,-(s-Math.cos(c)*4)),C.setFromAxisAngle(w,c-Math.PI/2),E.setScalar(R===`inter`?1.25:1.15))),fe.setColorAt(n,ke(t.eta)),pe.setMatrixAt(n,S.compose(T.set(o,3,-s),C.identity(),E.set(30,1,30))),pe.setColorAt(n,ke(t.eta))}),[0,1].forEach(e=>{let t=r.paths.find(t=>t.t===e).path,n=t.L.at(-1),i=Math.min(24,Oe(e).queue);Ce[e]!==i&&(Ce[e]=i,Se[e].geometry.dispose(),Se[e].geometry=ye(t,n,Math.max(0,n-40-i*30),10,4));for(let r=0;r<24;r++){let a=de+e*24+r,[o,s,c]=p0(t,n-30-r*30);fe.setMatrixAt(a,S.compose(T.set(o+Math.sin(c)*4,r<i?.6:-50,-(s-Math.cos(c)*4)),C.setFromAxisAngle(w,c-Math.PI/2),E.setScalar(R===`inter`?1.25:1.15))),fe.setColorAt(a,new q(0xe6e2d8))}}),fe.instanceMatrix.needsUpdate=!0,fe.instanceColor&&(fe.instanceColor.needsUpdate=!0),pe.instanceMatrix.needsUpdate=!0,pe.instanceColor&&(pe.instanceColor.needsUpdate=!0))}let R=null,z=-1,je=``,Me=e=>z<0||z===e,Ne=e=>e===`cooper`?1:e===`col`?2:0,Pe=(t.terminals??[]).map(e=>{let t=e.p.filter((e,t)=>t%2==0),n=e.p.filter((e,t)=>t%2);return[(Math.min(...t)+Math.max(...t))/2,(Math.min(...n)+Math.max(...n))/2]}),Fe=n.berthed.filter(e=>e.box),Ie=null,Le=null,Re=!1;function ze(){if(Re)return Ie;if(Re=!0,!Fe.length)return null;try{Le=K1(n,[0,1].map(Oe)),Ie=H1(Le,Math.floor(i0(`${n.day} recon`)()*1e6))}catch(e){console.warn(`Ghost hunter`,e)}return Ie}let Be=e=>{let t=Y1.findIndex(t=>e.startsWith(t));return t<0?0:t},Ve=e=>Le?Le.vessels.findIndex(t=>t.id===e||t.name===e):-1,He=e=>e.where.kind===`gate`?Be(e.where.gate):Be(e.where.terminal);function Ue(e,t){let i=e.where;if(i.kind===`vessel`){let e=Fe[Ve(i.vessel)];if(e){let t=(i.bay/80-.5)*250,n=(i.row-6)*2.4;return[e.x+Math.cos(e.a)*t-Math.sin(e.a)*n,e.y+Math.sin(e.a)*t+Math.cos(e.a)*n]}}if(i.kind===`yard`){let e=Be(i.terminal),t=n.blocks.find(t=>t.id===i.block&&t.t===e)??n.blocks.find(e=>e.id===i.block);if(t){let e=(i.bay/40-.5)*130,n=(i.row-4)*7;return[t.x+Math.cos(t.a)*e-Math.sin(t.a)*n,t.y+Math.sin(t.a)*e+Math.cos(t.a)*n]}}let a=i.kind===`gate`?Be(i.gate):Be(i.terminal),o=r?.gates[a]??Pe[a]??[0,0],s=t%5*18-36;return[o[0]+s,o[1]+s*.4]}let We={high:0,medium:1,low:2},Ge=[],Ke=[],qe=[],Je=e=>{let t=e.where;return t.kind===`vessel`?`v ${t.vessel}`:t.kind===`yard`?`y ${t.terminal} ${t.block}`:t.kind===`gate`?`g ${t.gate}`:`t ${He(e)}`};function Ye(){let e=ze();if(!e||Ge.length)return;let t=new Map;for(let n of e.ghosts){let e=Je(n);t.set(e,[...t.get(e)??[],n])}qe=[...t.values()].map(e=>{let t=[...e].sort((e,t)=>We[e.severity]-We[t.severity])[0];return{ids:e.map(e=>e.id),t:He(t),h:t.where.kind===`vessel`?18:22,worst:t}}),Ke=qe.map((e,t)=>{let n=e.worst.where;if(n.kind===`vessel`){let e=Fe[Ve(n.vessel)];if(e)return[e.x,e.y]}return Ue(e.worst,t)}),Ge=qe.map(e=>{let t=document.createElement(`button`);t.type=`button`,t.className=`otag ghost ${e.worst.severity}`,t.innerHTML=`<i aria-hidden="true"></i>${e.ids.length>1?`<b>${e.ids.length}</b>`:``}`;let n=$e(e.worst).split(` · `)[0];return t.setAttribute(`aria-label`,`${e.ids.length} ghost${e.ids.length>1?`s`:``} at ${n} (simulated EDI)`),t.title=`${e.ids.length>1?`${e.ids.length} ghosts · `:``}${e.worst.title}`,t.hidden=!0,t.addEventListener(`click`,()=>Xe(e.worst.id)),o.append(t),t})}function Xe(t){je=t,Ht.add(`edisec`),Nt.classList.add(`ghost`),Nt.classList.add(`open`),zt.ariaExpanded=`true`,Gt(),Nt.querySelector(`#edisec`)?.scrollIntoView({block:`start`}),Ye();let n=qe.findIndex(e=>e.ids.includes(t));n>=0&&Ke[n]&&Ze(Ke[n][0],Ke[n][1],qe[n].h,13,e.home.zoom*(innerWidth<=640?3.6:3.2)),e.requestRender()}function Ze(t,n,r,i=0,a=0){document.body.classList.contains(`ready`)?setTimeout(()=>{if(a){let t=e.getView();t.zoom<a&&e.setView({...t,zoom:Math.min(e.home.zoom*5,a)})}let o=c(t,n,r),s=c(t+100,n,r),l=c(t,n+100,r),u=innerWidth<=640,d=(Pt?Pt.getBoundingClientRect().bottom:90)+(u?56:0),f=u?Nt.getBoundingClientRect().top:innerHeight,p=u?innerWidth/2:(innerWidth-(Nt.offsetWidth||372)-32)/2,m=u?(d+f)/2:(Math.min(d,110)+f)/2,h=p-o.x,g=m+i-o.y,_=(s.x-o.x)/100,v=(l.x-o.x)/100,y=(s.y-o.y)/100,b=(l.y-o.y)/100,x=_*b-v*y;if(Math.abs(x)>1e-9){let t=(b*h-v*g)/x,n=(_*g-y*h)/x,r=e.getView();Number.isFinite(t)&&Number.isFinite(n)&&e.setView({...r,x:r.x-t,y:r.y-n})}e.requestRender()},450):setTimeout(()=>Ze(t,n,r,i,a),300)}let Qe=e=>e.replace(/[&<>"]/g,e=>({"&":`&amp;`,"<":`&lt;`,">":`&gt;`,'"':`&quot;`})[e]),$e=e=>{let t=e.where;return t.kind===`vessel`?`${Le?.vessels[Ve(t.vessel)]?.name??`Ship`} · bay ${$1(t.bay)} row ${$1(t.row)} tier ${$1(t.tier)}`:t.kind===`yard`?`${Y1[Be(t.terminal)]} yard · block ${t.block}, bay ${t.bay}`:t.gate},et=e=>`<div id="ghostcard" class="gcard ${e.severity}"><p class="gk">${e.severity} · ${e.id} · ${e.cntr}</p><h4>${Qe(e.title)}</h4>
    <dl><dt>Carrier says</dt><dd>${Qe(e.carrierSays)}</dd><dt>Terminal says (EDI)</dt><dd>${Qe(e.terminalSays)}</dd><dt>Why it matters</dt><dd>${Qe(e.why)}</dd><dt>Next step</dt><dd>${Qe(e.next)}</dd></dl>
    <p class="none">${Qe($e(e))}${e.time?` · ${n0.format(Date.parse(e.time))}`:``}</p></div>`,tt=()=>(ze()?.ghosts??[]).filter(e=>Me(He(e))),nt=e=>`${e.length} · ${e.filter(e=>e.severity===`high`).length} high · ${e.filter(e=>e.severity===`medium`).length} med · ${e.filter(e=>e.severity===`low`).length} low`,rt=`Years ago I worked in equipment, alongside marine operations and vessel reconciliation, at an ocean carrier. A carrier's plan and a terminal's EDI rarely match perfectly, and finding the gaps by hand took hours of spreadsheets, so I built my team a reconciliation tool. Ghost hunter is my own independent take on that problem, built from scratch on simulated data with no employer's code or data: it reads both sides, flags the ghosts and puts them on the map.`,it=innerWidth>640,at=()=>`<details class="why"${it?` open`:``}><summary><b>Why this exists</b><span>${rt}</span></summary><p>${rt}</p><p class="sig">Justin</p></details>`;function ot(){let e=at(),t=ze();if(!t)return Ut(`edisec`,`Carrier vs terminal EDI`,`<p class="none">No container ships at berth on this simulated day.</p>`,`Simulated EDI`);let n=tt(),r=t.ghosts.find(e=>e.id===je),i=n.map(e=>`<button type="button" data-g="${e.id}" aria-pressed="${e.id===je}"><i class="sev ${e.severity}"></i><b>${e.cntr}</b><span>${Qe(e.title)}</span><small>${e.severity} · ${Qe($e(e))}</small></button>`).join(``);return Ut(`edisec`,`Carrier vs terminal EDI`,`${r?et(r):``}<p class="none">${z>=0?`${n.length} of the ${t.summary.ghosts.total} ghosts today are at ${Y1[z]}`:Qe(t.summary.headline)}. The terminal's COARRI and CODECO messages are written, read back and compared with the carrier's plan.</p>
      ${e}
      ${r?``:`<p class="none">Tap a pulsing marker or an exception to see both sides.</p>`}<h4>Exceptions <small>${n.length}</small></h4><div class="exc">${i||`<p class="none">None at this terminal.</p>`}</div>`,`Simulated EDI`)}let st=[[`22G1`,`20 ft dry`],[`42G1`,`40 ft dry`],[`45G1`,`40 ft high cube`],[`45R1`,`40 ft reefer`]],ct=(()=>{let e=i0(`${n.day} equipment`);return{term:[0,1].map(t=>{let r=n.blocks.filter(e=>e.t===t),i=r.filter(e=>e.kind===`std`),a=r.filter(e=>e.kind===`reefer`),o=r.filter(e=>e.kind===`empty`),s=i.reduce((e,t)=>e+t.fill*600,0);return{full:[.34,.19,.47].map((e,t)=>Math.round(s*e/(t?2:1))).concat(a.length*96),empty:[.4,.15,.37,.08].map((e,t)=>Math.round(o.length*260*e/(t?2:1))),plugs:a.length*120,plugsUsed:a.length*96,damaged:st.map(()=>a0(e,4,28))}}),depots:[1,2,3].map(t=>({name:`Depot ${t}`,empty:[0,1,2,3].map(t=>a0(e,[140,60,220,30][t],[420,190,610,110][t])),damaged:st.map(()=>a0(e,6,48)),repaired:a0(e,18,64)})),demand:[0,1,2,3].map(t=>a0(e,[2600,600,2500,300][t],[3600,1100,3400,520][t])),dwell:{imp:3+e()*1.6,exp:3.4+e()*1.8,emp:7+e()*5},rtg:n.blocks.filter(e=>e.kind!==`empty`).filter((e,t)=>t%2==0).map(t=>{let n=e(),r=(e()-.5)*110;return{x:t.x+Math.cos(t.a)*r,y:t.y+Math.sin(t.a)*r,t:t.t,st:n<.68?`working`:n<.92?`idle`:`repair`}}),tractors:n.cranes.filter(e=>e.ship>=0).flatMap(t=>{let r=n.blocks.filter(e=>e.t===t.t).sort((e,n)=>Math.hypot(e.x-t.x,e.y-t.y)-Math.hypot(n.x-t.x,n.y-t.y)).slice(0,4);return r.length?Array.from({length:a0(e,3,5)},(n,i)=>({c:{x:t.x-t.uy*40,y:t.y+t.ux*40},b:r[i%r.length],ph:e()*6.28,sp:.35+e()*.3,t:t.t,st:e()<.55?`loaded`:`empty`})):[]})}})(),lt={working:4165466,idle:0x9a8c78,repair:0xc8553d,loaded:3108751,empty:0x9bb8c7},ut=new $i({transparent:!0,opacity:.95,depthWrite:!1,depthTest:!1,side:2}),dt=new $i({color:0xffffff,transparent:!0,opacity:.95,depthWrite:!1,depthTest:!1,side:2}),ft=(t,n,r)=>{let i=new Ca(_0(1),n,Math.max(1,t));return i.instanceMatrix.setUsage(Zt),i.frustumCulled=!1,i.visible=!1,i.renderOrder=r,e.scene.add(i),i},pt=ft(ct.rtg.length,dt,6),mt=ft(ct.rtg.length,ut,7),ht=ft(ct.tractors.length,dt,6),gt=ft(ct.tractors.length,ut,7),_t=()=>Zm(innerWidth,innerHeight)/innerHeight/e.camera.zoom,vt=0;function yt(){let e=Math.max(.7,3.6*_t()/14);Math.abs(e-vt)<.02||(vt=e,ct.rtg.forEach((t,n)=>{pt.setMatrixAt(n,S.compose(T.set(t.x,40,-t.y),C.identity(),E.set(19*e,1,19*e))),mt.setMatrixAt(n,S.compose(T.set(t.x,40,-t.y),C.identity(),E.set(14*e,1,14*e))),mt.setColorAt(n,new q(lt[t.st]))}),pt.instanceMatrix.needsUpdate=!0,mt.instanceMatrix.needsUpdate=!0,mt.instanceColor&&(mt.instanceColor.needsUpdate=!0))}yt(),ct.tractors.forEach((e,t)=>gt.setColorAt(t,new q(lt[e.st])));function bt(e){let t=Math.max(.7,2.6*_t()/8.5);ct.tractors.forEach((n,r)=>{let i=(Math.sin(e/1e3*n.sp+n.ph)+1)/2;T.set(n.c.x+(n.b.x-n.c.x)*i,38,-(n.c.y+(n.b.y-n.c.y)*i)),ht.setMatrixAt(r,S.compose(T,C.identity(),E.set(12*t,1,12*t))),gt.setMatrixAt(r,S.compose(T,C.identity(),E.set(8.5*t,1,8.5*t)))}),gt.instanceMatrix.needsUpdate=!0,ht.instanceMatrix.needsUpdate=!0}let xt=document.createElement(`div`);xt.id=`maplegend`,xt.hidden=!0,xt.setAttribute(`role`,`note`),xt.setAttribute(`aria-label`,`Equipment map key`),xt.innerHTML=`<button type="button" aria-expanded="false"><b>Equipment key</b></button><span><i class="big" style="background:#3f8f5a"></i>RTG crane working</span><span><i class="big" style="background:#9a8c78"></i>RTG idle</span><span><i class="big" style="background:#c8553d"></i>RTG in repair</span><span><i style="background:#2f6f8f"></i>Yard tractor, loaded</span><span><i style="background:#9bb8c7"></i>Yard tractor, empty</span>`,document.body.append(xt),xt.querySelector(`button`).addEventListener(`click`,e=>{let t=xt.classList.toggle(`open`);e.currentTarget.ariaExpanded=String(t)});let St=e=>st.map((t,n)=>[0,1].filter(Me).reduce((t,r)=>t+e(r)[n],0)),Ct=e=>e.reduce((e,t)=>e+t,0);function wt(){let e=St(e=>ct.term[e].full),t=St(e=>ct.term[e].empty),r=St(e=>ct.term[e].damaged),i=st.map((e,t)=>ct.depots.reduce((e,n)=>e+n.empty[t],0)),a=st.map((e,t)=>ct.depots.reduce((e,n)=>e+n.damaged[t],0)),o=st.map((e,n)=>t[n]+i[n]-ct.demand[n]),s=[0,1].filter(Me);return{full:e,empty:t,dmg:r,depE:i,depD:a,bal:o,rtg:ct.rtg.filter(e=>Me(e.t)),trac:ct.tractors.filter(e=>Me(e.t)),sts:n.cranes.filter(e=>Me(e.t)),plugs:s.reduce((e,t)=>e+ct.term[t].plugs,0),used:s.reduce((e,t)=>e+ct.term[t].plugsUsed,0)}}function Tt(){let e=wt(),t=e=>`<span class="${e<0?`neg`:`pos`}">${e<0?`−`:`+`}${o0(Math.abs(e))}</span>`,n=`<table class="tb"><tr><th>Type</th><th>Full</th><th>Empty</th><th>Depots</th><th>72 h balance</th></tr>${st.map(([n,r],i)=>`<tr><td title="${r}">${n} <small>${r}</small></td><td>${o0(e.full[i])}</td><td>${o0(e.empty[i])}</td><td>${o0(e.depE[i])}</td><td>${t(e.bal[i])}</td></tr>`).join(``)}</table>`,r=(e,t)=>e.filter(e=>e.st===t).length;return Ut(`equipsec`,`Equipment and M&R`,`<h4>Container inventory by type</h4>${n}<p class="none">Balance: empties on terminal and at depots, less empties needed for export bookings in the next 72 h.</p>
      <h4>Off-terminal M&R depots <small>unnamed, not drawn</small></h4><table class="tb"><tr><th>Depot</th><th>Empties</th><th>Damaged</th><th>Repaired today</th></tr>${ct.depots.map(e=>`<tr><td>${e.name}</td><td>${o0(Ct(e.empty))}</td><td>${Ct(e.damaged)}</td><td>${e.repaired}</td></tr>`).join(``)}</table>
      ${B(`Damaged awaiting repair`,`${Ct(e.dmg)} on terminal · ${Ct(e.depD)} at depots`)}${B(`Reefer plugs`,`${o0(e.used)} of ${o0(e.plugs)} in use`)}
      ${B(`Dwell`,`import ${ct.dwell.imp.toFixed(1)} d · export ${ct.dwell.exp.toFixed(1)} d · empty ${ct.dwell.emp.toFixed(1)} d`)}
      <h4>Machines</h4>${B(`Ship-to-shore cranes`,`${e.sts.filter(e=>e.ship>=0).length} working · ${e.sts.filter(e=>e.ship<0).length} idle`)}${B(`RTG cranes`,`${r(e.rtg,`working`)} working · ${r(e.rtg,`idle`)} idle · ${r(e.rtg,`repair`)} in repair`)}${B(`Yard tractors`,`${r(e.trac,`loaded`)} loaded · ${r(e.trac,`empty`)} empty`)}
      <p class="none">Map key: bottom left of the map.</p>`)}let Et=(()=>{let e=i0(`${n.day} intermodal`);return{own:.3+e()*.12,miss:[.03+e()*.03,.03+e()*.03],ramp:a0(e,120,260),rail:[{to:`Inland Port Greer`,trains:a0(e,2,3),boxes:a0(e,150,210),next:1+e()*5},{to:`Inland Port Dillon`,trains:a0(e,1,2),boxes:a0(e,90,140),next:2+e()*8}]}})(),Dt=(()=>{let e=i0(`${n.day} marine`);return{late:n.berthed.map(()=>-1.2+e()*4.6),tugs:n.berthed.map(()=>a0(e,2,3)),calls:[[`Copper Sound`,0,30],[`Linnet Shoal`,1,41],[`Saltgrass Bay`,0,55]].map(([t,n,r])=>({name:t,t:n,berth:r+e()*6}))}})(),Ot=new Intl.DateTimeFormat(`en-US`,{timeZone:`America/New_York`,weekday:`short`,hour:`numeric`,minute:`2-digit`}),kt=e=>Ot.format(Date.now()+e*36e5).replace(/\s(?=[AP]M)/,`\xA0`),At=e=>Math.abs(e)<.5?`on schedule`:e>0?`${s0(e)} late`:`${s0(-e)} early`,jt=(e,t,n=`S`)=>`<div class="kv k"><span>${e}${n===`P`?`<em class="src P">Public data</em>`:``}</span><b>${t.split(` · `).map(e=>`<span class="nw">${e}</span>`).join(` · `)}</b></div>`,Mt=e=>e<Math.round(he.length*Et.own),Nt=document.createElement(`aside`);Nt.id=`dock`,Nt.className=`sheet`,Nt.hidden=!0,Nt.setAttribute(`aria-label`,`Simulated data`),Nt.innerHTML=`<button id="dockbar" type="button" aria-expanded="false" aria-label="Show the numbers"><i aria-hidden="true"></i><span id="dockline"></span></button><div id="dockhead"></div><div id="dockbody"></div>`;let Pt=document.querySelector(`#caption`),Ft=()=>{let e=document.body.style;Pt&&e.setProperty(`--sideB`,`${Math.round(Pt.getBoundingClientRect().bottom)}px`),e.setProperty(`--dockH`,`${Nt.hidden?0:Math.round(Nt.offsetHeight)}px`)},It=new ResizeObserver(Ft);addEventListener(`resize`,Ft),document.body.append(Nt),Pt&&It.observe(Pt),It.observe(Nt);let Lt=Nt.querySelector(`#dockbody`),Rt=Nt.querySelector(`#dockline`),zt=Nt.querySelector(`#dockbar`);zt.addEventListener(`click`,()=>{let e=!Nt.classList.contains(`open`);Nt.classList.toggle(`open`,e),e||Nt.classList.remove(`ghost`),zt.ariaExpanded=String(e)});let Bt=-1;function Vt(t){Bt=t,Ht.add(`stowsec`),i.has(`stow`)||cn(`stow`,!0),Nt.classList.add(`open`),zt.ariaExpanded=`true`,Gt(),Nt.querySelector(`#stowsec`)?.scrollIntoView({block:`start`});let r=n.berthed[t],a=r?.cranes[0],o=innerWidth<=640?90:150;r&&Ze(r.x-(a?.uy??0)*o,r.y+(a?.ux??0)*o,20,0,e.home.zoom*(innerWidth<=640?3.6:4))}let Ht=new Set,Ut=(e,t,n,r=``)=>`<details class="sec" id="${e}"${Ht.has(e)?` open`:``}><summary><h3>${t}</h3></summary>${n}</details>`,Wt=()=>`<span class="simtag">Simulated${i.has(`edi`)?` · EDI`:``}</span>`,B=(e,t)=>`<div class="kv k"><span>${e}</span><b>${t.split(` · `).map(e=>`<span class="nw">${e}</span>`).join(` · `)}</b></div>`;function Gt(){if(R){Jt();return}let e=n.berthed.map(u0),t=n.berthed.map((t,n)=>[t,e[n]]).filter(([e])=>e.box),a=U_.moving.filter(e=>e.eta!=null).sort((e,t)=>e.eta-t.eta),o=U_.moving.filter(e=>e.etd!=null),s=e=>+(e===`cooper`),c=[],l=[];if(i.has(`ais`)&&(l.push(B(`Vessels`,`${n.berthed.length} at berth · ${a.length} inbound · ${n.anchored.length} at anchor`),B(`Channel transits today`,String(n.transitsBefore+o.length))),c.push(Ut(`aissec`,`AIS vessel tracking`,`<h4>Next arrivals</h4>${a.map(e=>B(e.name,`${Y1[s(e.route)]} · ETA ${r0(e.eta/60)}`)).join(``)}${n.anchored.map(e=>B(e.name,`${Y1[e.t]} · berth ${r0(e.etb)}`)).join(``)}
        <h4>At berth</h4>${n.berthed.map((t,n)=>B(t.name,`${Y1[t.t]}${t.box?` · ETD ${r0(e[n].finish+1)}`:``}`)).join(``)}
        <h4>At anchor</h4>${n.anchored.map(e=>B(e.name,`since ${r0(-(2+e.t))}`)).join(``)}
        <h4>Outbound</h4>${o.length?o.map(e=>B(e.name,`sea buoy in ${e.etd} min`)).join(``):`<p class="none">None in the channel now.</p>`}`))),i.has(`tos`)){let e=[0,1].map(e=>{let t=n.blocks.filter(t=>t.t===e);return t.reduce((e,t)=>e+t.fill,0)/(t.length||1)}),t=n.cranes.filter(e=>e.ship>=0),r=t.reduce((e,t)=>e+t.rate,0);l.push(B(`Crane moves per hour`,`${r} on ${t.length} cranes`),B(`Yard fill`,`Wando Welch ${Math.round(e[0]*100)}% · Leatherman ${Math.round(e[1]*100)}%`));let i=e=>`${((Math.max(-6,Math.min(24,e))- -6)/30*100).toFixed(1)}%`,o=new Set,u=n.berthed.filter(e=>e.box).map(e=>{let t=u0(e),n=a.find(t=>s(t.route)===e.t&&!o.has(t.name));n&&o.add(n.name);let r=Math.max(t.finish+1.5,n?n.eta/60+.75:99);return`<div class="bw"><span>${Y1[e.t]} · ${e.name}</span><div class="lane"><i class="now" style="left:${i(0)}"></i><b style="left:${i(-e.since)};width:calc(${i(t.finish)} - ${i(-e.since)})" title="${e.name}">${e.name}</b>${n&&r<24?`<b class="next" style="left:${i(r)};width:calc(${i(r+14)} - ${i(r)})">${n.name}</b>`:``}</div></div>`}).join(``),d=n.blocks.filter(e=>e.kind===`reefer`),f=n.blocks.filter(e=>e.kind===`empty`);c.push(Ut(`tossec`,`Terminal operating system`,`<h4>Berth window <small>6 h ago to 24 h ahead</small></h4>${u}<div class="axis"><span>${r0(-6)}</span><span>now</span><span>${r0(24)}</span></div>
        <h4>Yard</h4>${B(`Wando Welch blocks`,`${n.blocks.filter(e=>e.t===0).length}, ${Math.round(e[0]*100)}% full`)}${B(`Leatherman blocks`,`${n.blocks.filter(e=>e.t===1).length}, ${Math.round(e[1]*100)}% full`)}
        ${B(`Reefer stacks`,`${d.length} blocks · ${o0(d.length*96)} plugs in use`)}${B(`Empty stacks`,`${f.length} blocks · ${o0(f.length*260)} TEU`)}
        <div class="legend"><span><i style="background:#7fb3c8"></i>under 60%</span><span><i style="background:#e2b24c"></i>60–80%</span><span><i style="background:#c8553d"></i>over 80%</span><span><i style="background:#5b7fd6"></i>reefer</span><span><i style="background:#b7b0a3"></i>empties</span></div>
        <h4>Ship-to-shore cranes</h4>${B(`Working`,`${t.length} of ${n.cranes.length} · ${r} moves/h`)}`))}if(i.has(`stow`)){let r=t.reduce((e,[,t])=>e+t.left,0);l.push(B(`Moves left at berth`,`${o0(r)} (${o0(t.reduce((e,[,t])=>e+t.disLeft,0))} off, ${o0(t.reduce((e,[,t])=>e+t.loadLeft,0))} on)`));let i=Bt>=0&&n.berthed[Bt]?.box?Bt:n.berthed.findIndex(e=>e.box);c.push(Ut(`stowsec`,`Stowage plans`,`<div class="ships">${n.berthed.map((e,t)=>`<button type="button" data-plan="${t}" ${e.box?``:`disabled`} aria-pressed="${t===i}">${e.name}</button>`).join(``)}</div>${i>=0?Kt(n.berthed[i],e[i]):``}`))}if(i.has(`gate`)){let e=[0,1].map(Oe);l.push(B(`Gate moves today`,`${o0(e[0].inDay+e[1].inDay)} in · ${o0(e[0].outDay+e[1].outDay)} out`),B(`Average turn time`,`${Math.round((e[0].turn*e[0].inH+e[1].turn*e[1].inH)/(e[0].inH+e[1].inH||1))} min`)),c.push(Ut(`gatesec`,`Gate moves`,[0,1].map(t=>`<h4>${Y1[t]} gate</h4>${B(`In / out this hour`,`${e[t].inH} / ${e[t].outH}`)}${B(`Queued at the gate`,`${e[t].queue} trucks`)}${B(`Average turn time`,`${e[t].turn} min`)}${B(`Today so far`,`${o0(e[t].inDay)} in · ${o0(e[t].outDay)} out`)}`).join(``)))}if(i.has(`truck`)&&r){let e=[0,0,0];for(let t of he)e[t.eta<=10?0:t.eta<=20?1:2]++;let t=he.reduce((e,t)=>e+t.eta,0)/(he.length||1),n=[0,1].map(e=>Math.round(Oe(e).turn*.8+6));l.push(B(`Trucks on approach`,`${he.length} · average ${Math.round(t)} min to the gate`)),c.push(Ut(`trucksec`,`Truck telematics`,`${B(`On the approach roads`,`${he.length} trucks`)}<div class="legend"><span><i style="background:#3f8f5a"></i>≤10 min · ${e[0]}</span><span><i style="background:#d9a441"></i>10–20 min · ${e[1]}</span><span><i style="background:#c8553d"></i>over 20 · ${e[2]}</span></div>
        ${B(`Average ETA to the gate`,`${Math.round(t)} min`)}<h4>Congestion</h4>${ge.map(e=>B(e.name,`${Math.round(I(e.i,e.s)*2.237)} mph`)).join(``)}
        <h4>Dwell inside the terminal</h4>${B(`Wando Welch`,`${n[0]} min`)}${B(`Leatherman`,`${n[1]} min`)}<p class="none">Roads: I-526, Long Point Rd, Port Access Rd (OpenStreetMap).</p>`))}if(i.has(`edi`)&&(ze()&&l.push(B(`Ghosts`,nt(tt()))),c.push(ot())),i.has(`equip`)){let e=wt();l.push(B(`Containers on terminal`,o0(Ct(e.full)+Ct(e.empty))),B(`Damaged awaiting repair`,String(Ct(e.dmg)+Ct(e.depD)))),c.push(Tt())}Lt.innerHTML=(l.length?`<section id="today"><h3>Today ${Wt()}</h3>${l.join(``)}<p class="none">Simulated day ${n.day}. Map: OpenStreetMap. Weather and tides: NWS, NOAA.</p></section>`:``)+c.join(``),Rt.textContent=l.length?`${i.size} simulated source${i.size>1?`s`:``}`:``,Yt()}function Kt(e,t){let r=i0(`${n.day} ${e.name} plan`),i=t.disLeft+t.loadLeft+e.rob+t.done,a=e=>Math.round(e/i*240),o=[...Array(a(t.disLeft)).fill(`dis`),...Array(a(t.loadLeft)).fill(`load`),...Array(a(t.done)).fill(`done`)];for(;o.length<240;)o.push(`rob`);o.length=240;for(let e=239;e>0;e--){let t=Math.floor(r()*(e+1));[o[e],o[t]]=[o[t],o[e]]}let s=12.4,c=8.6,l={dis:`#e08a3c`,load:`#4f9a6a`,rob:`#93a5b1`,done:`#ece6da`},u=e=>34+e*s+(e>=15?s:0),d=``;for(let e=0;e<12;e++)for(let t=0;t<20;t++){let n=e<6,i=n?5-e:e-6,a=o[e*20+t],s=Math.min(t,19-t);if(!n&&i>=(s<1?3:s<3?5:6)||n&&i>=5&&r()<.5||n&&i>=4&&s<1)continue;let f=n?62-(i+1)*c:68+i*c;d+=`<rect x="${u(t).toFixed(1)}" y="${f.toFixed(1)}" width="${11 .toFixed(1)}" height="${7.3999999999999995.toFixed(1)}" fill="${l[a]}"/>`}let f=`<rect x="${220 .toFixed(1)}" y="12" width="${11.4.toFixed(1)}" height="52" fill="#f4efe4" stroke="#3a4750" stroke-width=".8"/><rect x="${217 .toFixed(1)}" y="8" width="${17.4.toFixed(1)}" height="5" fill="#f4efe4" stroke="#3a4750" stroke-width=".8"/>`,p=[0,5,10,15,19].map(e=>`<text x="${(u(e)+s/2).toFixed(1)}" y="134" text-anchor="middle">${String(e*4+2).padStart(2,`0`)}</text>`).join(``),m=`<svg class="bayplan" viewBox="0 0 340 138" role="img" aria-label="Bay plan of ${e.name}, side view, stern left, bow right"><path d="M6,64 L318,64 Q338,64 336,74 L310,122 L20,122 Q8,116 6,98 Z" fill="#3a4750"/><line x1="8" x2="322" y1="65" y2="65" stroke="#c9b89a" stroke-width="2"/>${d}${f}${p}<text x="334" y="58" text-anchor="end" class="bow">bow</text></svg>`,h=e.cranes.map((t,n)=>B(`Crane ${t.no} · bays ${String(Math.floor(n*20/e.cranes.length)*4+2).padStart(2,`0`)}–${String((Math.floor((n+1)*20/e.cranes.length)-1)*4+2).padStart(2,`0`)}`,`${t.rate} moves/h`)).join(``);return`<div class="plan"><p class="none">${e.name} · ${Y1[e.t]} · ${o0(e.teu)} TEU class · side view, stern to bow, deck stacks over the hatch covers</p>${m}
      <div class="legend"><span><i class="dis"></i>discharge</span><span><i class="load"></i>load</span><span><i class="rob"></i>remain on board</span><span><i class="done"></i>worked</span></div>
      ${B(`Discharge`,`${o0(e.dis-t.disLeft)} of ${o0(e.dis)} done`)}${B(`Load`,`${o0(e.load-t.loadLeft)} of ${o0(e.load)} done`)}${B(`Moves left`,o0(t.left))}${B(`Cranes`,`${e.cranes.length} · ${t.rate} moves/h together`)}${B(`Estimated finish`,`${r0(t.finish)} (${s0(t.finish)})`)}${h}</div>`}function qt(e){let t=Bt>=0&&n.berthed[Bt]?.box?Bt:n.berthed.findIndex(e=>e.box);return Ut(`stowsec`,`Stowage plans`,`<div class="ships">${n.berthed.map((e,n)=>`<button type="button" data-plan="${n}" ${e.box?``:`disabled`} aria-pressed="${n===t}">${e.name}</button>`).join(``)}</div>${t>=0?Kt(n.berthed[t],e[t]):``}`)}function Jt(){let e=X1.find(e=>e.k===R),t=n.berthed.map(u0),a=[],o=n.berthed.map((e,n)=>({b:e,p:t[n],i:n})).filter(e=>Me(e.b.t)),s=o.filter(e=>e.b.box),c=U_.moving.filter(e=>e.eta!=null&&Me(Ne(e.route))).sort((e,t)=>e.eta-t.eta),l=n.anchored.filter(e=>Me(e.t)),u=`${Me(0)?`15 Wando Welch`:``}${Me(0)&&Me(1)?` · `:``}${Me(1)?`5 Leatherman`:``}`||`none (ro-ro)`,d=`<p class="none">None.</p>`,f=``;if(R===`marine`){let e=s.reduce((e,t)=>e+t.p.rate,0),t=s.filter(e=>Dt.late[e.i]>.5).length,r=Dt.calls.filter(e=>Me(e.t)),i=[...l.map(e=>({n:e.name,t:e.t,berth:e.etb})),...c.filter(e=>Ne(e.route)<2).map(e=>({n:e.name,t:Ne(e.route),berth:e.eta/60+.75})),...r.map(e=>({n:e.name,t:e.t,berth:e.berth}))].sort((e,t)=>e.berth-t.berth),p=i.find(e=>e.berth-24>0),m=[...c.map(e=>({when:e.eta/60,what:`Inbound`,t:Ne(e.route),tugs:2})),...s.map(e=>({when:e.p.finish+1,what:`Sailing`,t:e.b.t,tugs:Dt.tugs[e.i]})),...l.map(e=>({when:e.etb-1.2,what:`Anchorage to berth`,t:e.t,tugs:2}))].sort((e,t)=>e.when-t.when);a.push(jt(`Line-up`,`${o.length} at berth · ${c.length} inbound · ${l.length} waiting`),jt(`Crane moves per hour`,`${e} on ${s.reduce((e,t)=>e+t.b.cranes.length,0)} cranes`),jt(`Berth productivity`,`${s.length?Math.round(e/s.length):0} moves/h per ship`),jt(`Behind schedule`,`${t} of ${s.length} ships`),jt(`Pilot jobs today`,`${n.transitsBefore} done · ${m.length} to come`),jt(`Tug jobs today`,`${n.transitsBefore*2} done · ${m.reduce((e,t)=>e+t.tugs,0)} to come`),jt(`Next export cutoff`,p?`${p.n} · ${kt(p.berth-24)}`:`none open`),jt(`Ship-to-shore cranes installed`,u,`P`));let h=e=>`${((Math.max(-8,Math.min(24,e))- -8)/32*100).toFixed(1)}%`,g=s.map(({b:e,p:t,i:n})=>{let r=Dt.late[n];return`<div class="bw"><span>${e.name} · ${Y1[e.t]} · ${At(r)}</span><div class="lane two"><i class="now" style="left:${h(0)}"></i><b class="sched" style="left:${h(-e.since-r)};width:calc(${h(t.finish-r)} - ${h(-e.since-r)})"></b><b style="left:${h(-e.since)};width:calc(${h(t.finish)} - ${h(-e.since)})">${e.name}</b></div></div>`}).join(``);f=Ut(`marinesec`,`Marine operations`,`<h4>Vessel line-up</h4>${o.map(({b:e,p:t})=>B(e.name,`${Y1[e.t]}${e.box?` · ${t.rate} moves/h · ETD ${r0(t.finish+1)}`:` · ro-ro`}`)).join(``)||d}
        <h4>Inbound</h4>${c.map(e=>B(e.name,`${Y1[Ne(e.route)]} · ETA ${r0(e.eta/60)}`)).join(``)||d}<h4>Waiting at anchor</h4>${l.map(e=>B(e.name,`${Y1[e.t]} · berth ${r0(e.etb)}`)).join(``)||d}
        <h4>Berth window vs schedule <small>8 h ago to 24 h ahead</small></h4>${g||d}<div class="axis"><span>${r0(-8)}</span><span>now</span><span>${r0(24)}</span></div><div class="legend"><span><i style="background:#c9b89a"></i>scheduled</span><span><i style="background:#2f6f8f"></i>actual and planned</span></div>
        <h4>Pilot and tug jobs <small>unnamed</small></h4>${m.slice(0,6).map((e,t)=>B(`${t+1}. ${e.what}`,`${Y1[e.t]} · ${r0(e.when)} · pilot, ${e.tugs} tugs`)).join(``)||d}
        <h4>Berth productivity</h4>${s.map(({b:e,p:t})=>B(e.name,`${t.rate} moves/h now · ${Math.round(t.done/Math.max(.5,e.since))} gross`)).join(``)||d}
        <h4>Cutoffs</h4>${i.slice(0,6).map(e=>B(e.n,e.berth-24>0?`export ${kt(e.berth-24)} · reefer ${kt(e.berth-30>0?e.berth-30:e.berth-24)}`:`closed`)).join(``)||d}`)}else if(R===`recon`){let e=ze(),t=tt(),n=[0,1].filter(Me),r=s.reduce((e,t)=>e+t.b.rob+t.p.disLeft+(t.b.load-t.p.loadLeft),0),i=n.reduce((e,t)=>e+Ct(ct.term[t].full),0),o=i+n.reduce((e,t)=>e+Ct(ct.term[t].empty),0),c=n.reduce((e,t)=>e+Oe(t).queue,0),l=Math.round(i*.45*.012),u=Math.round(Et.ramp*n.length/2);a.push(jt(`Ghosts`,nt(t)),jt(`Need action today`,String(t.filter(e=>e.severity===`high`).length)),jt(`Match rate`,e?`${(e.summary.matchRate*100).toFixed(1)}% · ${o0(e.summary.plannedMoves)} moves`:`no ships`),jt(`On ships at berth`,o0(r)),jt(`In the yard`,o0(o)),jt(`At the gates`,`${c} queued`),jt(`Customs hold`,o0(l)),jt(`On the rail ramp`,o0(u))),f=ot()+Ut(`wheresec`,`Containers by where they are`,`${B(`On ships at berth`,o0(r))}${B(`In the yard`,o0(o))}${B(`At the gates`,o0(c))}${B(`Customs hold`,o0(l))}${B(`On the rail ramp`,o0(u))}<p class="none">Same simulated day as the ships, yard and gates on the map.</p>`)}else if(R===`equip`){let e=wt(),t=e.bal.map((e,t)=>[e,t]).sort((e,t)=>e[0]-t[0])[0];a.push(jt(`Containers on terminal`,o0(Ct(e.full)+Ct(e.empty))),jt(`Damaged awaiting repair`,`${Ct(e.dmg)+Ct(e.depD)}`),jt(`Empty balance, 72 h`,t[0]<0?`${st[t[1]][0]} short ${o0(-t[0])}`:`no type short`),jt(`Reefer plugs in use`,`${o0(e.used)} of ${o0(e.plugs)}`),jt(`Import dwell`,`${ct.dwell.imp.toFixed(1)} days`),jt(`RTG cranes working`,`${e.rtg.filter(e=>e.st===`working`).length} of ${e.rtg.length}`),jt(`Yard tractors on the move`,String(e.trac.length)),jt(`Ship-to-shore cranes installed`,u,`P`)),f=Tt()}else if(R===`inter`){let e=[0,1].filter(Me),t=[0,1].map(Oe),n=e.reduce((e,n)=>e+t[n].queue,0),i=he.filter(e=>Me(r.paths[e.i].t)),o=he.filter((e,t)=>Me(r.paths[e.i].t)&&Mt(t)).length,s=Math.round(e.reduce((e,n)=>e+t[n].turn*t[n].inH,0)/(e.reduce((e,n)=>e+t[n].inH,0)||1)),c=e.reduce((e,n)=>e+Math.round(t[n].inDay*Et.miss[n]),0),l=z===2?[]:Et.rail;a.push(jt(`Trucks queued at gates`,String(n)),jt(`On the access roads`,String(i.length)),jt(`Own fleet · vendor drayage`,`${o} · ${i.length-o}`),jt(`Average turn time`,`${s} min`),jt(`Missed appointments today`,String(c)),jt(`Rail boxes to Greer · Dillon today`,l.length?`${o0(Et.rail[0].trains*Et.rail[0].boxes)} · ${o0(Et.rail[1].trains*Et.rail[1].boxes)}`:`none`),jt(`Access roads`,`I-526 · Long Point Rd · Port Access Rd`,`P`),jt(`Inland ports by rail`,`Greer · Dillon`,`P`)),f=Ut(`intersec`,`Intermodal`,`${e.map(e=>`<h4>${Y1[e]} gate</h4>${B(`Queued now`,`${t[e].queue} trucks`)}${B(`In / out this hour`,`${t[e].inH} / ${t[e].outH}`)}${B(`Turn time`,`${t[e].turn} min`)}${B(`Appointments today`,`${o0(Math.round(t[e].inDay*1.06))} booked · ${Math.round(t[e].inDay*Et.miss[e])} missed`)}`).join(``)||d}
        <h4>Trucks on the approach roads</h4>${B(`Own fleet`,`${o} trucks`)}${B(`Vendor drayage (unnamed)`,`${i.length-o} trucks`)}${B(`Average ETA to the gate`,`${Math.round(i.reduce((e,t)=>e+t.eta,0)/(i.length||1))} min`)}
        ${ge.filter(e=>Me(r.paths[e.i].t)).map(e=>B(e.name,`${Math.round(I(e.i,e.s)*2.237)} mph`)).join(``)}
        <h4>Rail to the inland ports</h4>${l.map(e=>B(e.to,`${e.trains} trains · ${e.boxes} boxes each · next ${r0(e.next)}`)).join(``)||d}${l.length?B(`Waiting on the rail ramp`,`${o0(Et.ramp)} boxes`):``}
        <p class="none">Inland Port Greer and Inland Port Dillon are SC Ports' rail-served inland terminals (public). Train counts, times and boxes are simulated.</p>`)}let p=`<div class="slicer" role="group" aria-label="Terminal">${[`All`,...Y1].map((e,t)=>`<button type="button" data-t="${t-1}" aria-pressed="${z===t-1}">${e}</button>`).join(``)}</div>`,m=Bt>=0&&i.has(`stow`)?qt(t):``;Lt.innerHTML=`${m}<section id="today" class="v"><h3>${e.name} ${Wt()}</h3>${p}${a.join(``)}<p class="none">Simulated day ${n.day}. Public data: map from OpenStreetMap, crane counts from SC Ports' public pages, weather and tides from NWS and NOAA.</p></section>${f}`,Rt.textContent=`${e.name}${z>=0?` · ${Y1[z]}`:``}`,Yt()}function Yt(){Lt.querySelectorAll(`[data-plan]`).forEach(e=>e.addEventListener(`click`,()=>{Bt=+e.dataset.plan,Gt()})),Lt.querySelectorAll(`details.sec`).forEach(e=>e.addEventListener(`toggle`,()=>{e.open?Ht.add(e.id):Ht.delete(e.id)})),Lt.querySelector(`details.why`)?.addEventListener(`toggle`,e=>{it=e.target.open}),Lt.querySelectorAll(`[data-g]`).forEach(e=>e.addEventListener(`click`,()=>Xe(e.dataset.g))),Lt.querySelectorAll(`[data-t]`).forEach(e=>e.addEventListener(`click`,()=>H(+e.dataset.t)))}function Xt(e,t){let i=t<0?0:t,[a,o,s,c]=ve[i],l=[[a,o],[s,o],[s,c],[a,c]],u=innerWidth<=640,d=n.blocks.filter(e=>e.t===i),f=d.length?d.flatMap(e=>[[e.x-80,e.y-80],[e.x+80,e.y+80]]):l,p=n.berthed.filter(e=>e.t===i).flatMap(e=>[[e.x-Math.sin(e.a)*190,e.y+Math.cos(e.a)*190],[e.x+Math.sin(e.a)*190,e.y-Math.cos(e.a)*190]]),m=n.cranes.filter(e=>e.t===i),h=m.map(e=>[e.x,e.y]);if(e===`inter`&&r&&i<2){let e=r.paths.find(e=>e.t===i).path,t=e.L.at(-1),n=r.gates[i],a=Math.min(t,i===0?300:u?350:700);return[...Array.from({length:11},(n,r)=>p0(e,t-r*a/10).slice(0,2)),[n[0]+150,n[1]+150],[n[0]-150,n[1]-150],...i===1&&!u?[Te]:[],...u?[]:[Pe[i]]]}if(e===`equip`){let e=d.filter(e=>m.some(t=>Math.hypot(t.x-e.x,t.y-e.y)<(u?700:380))).flatMap(e=>[[e.x-60,e.y-60],[e.x+60,e.y+60]]);return[...p,...h,...e.length?e:f,...m.length?[re[te.findIndex(e=>e[0].t===i)]??h[0]]:[]]}if(e===`recon`)return Ye(),[...p,...h,...qe.flatMap((e,t)=>e.t===i&&Ke[t]?[Ke[t]]:[])];let g=d.filter(e=>m.some(t=>Math.hypot(t.x-e.x,t.y-e.y)<(u?380:480))).map(e=>[e.x,e.y]);return!e&&!u?[...f,...p,...h]:[...p,...h,...g]}let Qt=44*Math.PI/180,$t=50*Math.PI/180,en={wide:340,phone:120},tn=()=>!Nt.hidden&&Nt.classList.contains(`open`),nn=()=>tn()?Math.round(Nt.getBoundingClientRect().width):0;function rn(r,i,a=!1,o=0){let s=e.home,c=innerWidth<=640,l=Pt?.getBoundingClientRect().bottom??90,u=Qt,d=te.find(e=>e[0].t===(i<0?0:i)),f=d?.[Math.floor(d.length/2)],p=!c&&r!==`inter`&&f?Math.atan2(f.uy,f.ux):s.az,m=c&&!Nt.hidden?innerHeight-Nt.getBoundingClientRect().top:0,h=c?{left:r===`recon`?34:10,right:r===`recon`?20:10,top:l+8,bottom:Math.max(o?190:70,m)+8}:{left:24,top:Math.min(l,110)+8,right:a?24:nn()+32,bottom:a?24:84},g=o||(c?70:95),_=Xt(r,i).flatMap(([e,t])=>[[e-g,t-g],[e+g,t+g]]),v=Qm(_,innerWidth,innerHeight,h,p,u),y=Math.sin(p),b=Math.cos(p),x=Math.cos(u),S=Zm(innerWidth,innerHeight)/innerHeight/v.zoom,C=(e,t)=>(-e*y+t*b)*x,w=_.map(([e,t])=>C(e,t)),T=Math.min(...w),E=Math.max(...w),D=(innerHeight-h.top-h.bottom)*S-(E-T),O=v.x,k=v.y;if(D>1&&r!==`inter`){let e=i<0?0:i,t=n.cranes.filter(t=>t.t===e),r=n.berthed.filter(t=>t.t===e),a=t.reduce((e,t)=>e+C(t.x,t.y),0)/(t.length||1),o=r.reduce((e,t)=>e+C(t.x,t.y),0)/(r.length||1),s=(t.length&&r.length?o<a?1:-1:0)*D/2/x;O+=-y*s,k+=b*s}if(o&&c){let e=46*S;O-=b*e,k-=y*e}let A=sh({x:O,y:k,zoom:Math.min(s.zoom*6,Math.max(s.zoom*(o&&!c?.88:c&&r===`recon`?.85:1),v.zoom))},innerWidth,innerHeight,p,u,t.meta.box,120);return{...s,pol:u,az:p,...A}}let an=null;function on(){R&&(e.setView(an=rn(R,z)),e.requestRender())}function V(e){R=e,e&&(i.clear(),X1.find(t=>t.k===e).layers.forEach(e=>i.add(e))),localStorage.setItem(Z1,JSON.stringify({view:R,slice:z})),sn(),on()}function H(e){z=e,localStorage.setItem(Z1,JSON.stringify({view:R,slice:z})),Gt(),on(),a.forEach(e=>e())}function sn(){let t=i.size>0;Nt.hidden=!t,document.body.classList.toggle(`ops`,t),x.visible=i.has(`ais`),v.forEach(e=>e.visible=i.has(`ais`)),j.visible=!1,oe.visible=!0,ce(7),mt.visible=gt.visible=pt.visible=ht.visible=i.has(`equip`),xt.hidden=!i.has(`equip`),document.body.classList.toggle(`equipview`,R===`equip`),fe.visible=i.has(`truck`)||i.has(`gate`),pe.visible=!1,xe.forEach(e=>e.visible=i.has(`truck`)),Se.forEach(e=>e.visible=i.has(`gate`)),Ee.visible=R===`inter`;{let n=e.home,r=e.getView(),i=e=>Math.hypot(r.x-e.x,r.y-e.y)<30&&Math.abs(r.zoom/e.zoom-1)<.02;t&&!R&&i(n)?e.setView(an=rn(null,-1)):!t&&an&&i(an)&&(e.setView(n),an=null)}localStorage.setItem(J1,JSON.stringify([...i])),Gt(),e.requestRender(),a.forEach(e=>e())}function cn(e,t){t??!i.has(e)?i.add(e):i.delete(e),sn()}function ln(){let e=document.createElement(`div`);e.id=`picker`,e.setAttribute(`role`,`dialog`),e.setAttribute(`aria-modal`,`true`),e.setAttribute(`aria-labelledby`,`pickh`),e.innerHTML=`<div class="sheet card"><h2 id="pickh">Choose data layers</h2><p>Pick any, and the map lights up those layers. Every layer is <b>simulated</b>: invented ships and numbers from one made-up day. Only the map (OpenStreetMap), the crane counts (15 Wando Welch, 5 Leatherman, from SC Ports' public pages) and the weather and tides (NWS, NOAA) are real.</p>
      <div class="opts">${q1.map(e=>`<label><input type="checkbox" value="${e.k}" ${i.has(e.k)?`checked`:``}><span class="sw" aria-hidden="true"></span>${e.name}</label>`).join(``)}</div>
      <div class="acts"><button type="button" data-a="all">Show all</button><button type="button" data-a="none">Just the map</button><button type="button" data-a="ok" class="go">Show my layers</button></div>
      <p class="by">Created by Justin Terranova</p><p class="by">Simulated data only. Not affiliated with or endorsed by SC Ports, any terminal operator or any carrier.</p></div>`,document.body.append(e),document.body.classList.add(`picking`);let t=[...e.querySelectorAll(`input`)],n=t=>{R=null,z=-1,localStorage.setItem(Z1,JSON.stringify({view:R,slice:z})),i.clear(),t.forEach(e=>i.add(e)),e.remove(),document.body.classList.remove(`picking`),sn()};e.addEventListener(`click`,e=>{let r=e.target.closest(`[data-a]`)?.dataset.a;r===`all`?n(q1.map(e=>e.k)):r===`none`?n([]):r===`ok`&&n(t.filter(e=>e.checked).map(e=>e.value))}),e.addEventListener(`keydown`,e=>{e.key===`Escape`&&n([...i])});let r=e.querySelector(`.card`);r.tabIndex=-1,r.focus({preventScroll:!0})}let un=-1;addEventListener(`pointermove`,t=>{if(t.pointerType!==`mouse`||!i.has(`tos`))return;let r=-1,a=46;n.cranes.forEach((e,n)=>{let i=c(e.x,e.y,60),o=Math.hypot(i.x-t.clientX,i.y-t.clientY);o<a&&(a=o,r=n)}),r!==un&&(un=r,e.requestRender())}),e.onRender(()=>{d=u();let t=e.camera.zoom,a=i.has(`ais`),o=i.has(`tos`),s=i.has(`stow`);U_.moving.forEach((e,t)=>{y[t].innerHTML=`${e.eta==null?`ETD sea ${r0((e.etd??0)/60)}`:`ETA ${r0(e.eta/60)}`}`,g(y[t],e.x,e.y,40,a,26)}),n.anchored.forEach((e,t)=>g(D[t],e.x,e.y,40,a)),g(O,4150,-4650,0,a&&t>.5),n.blocks.forEach((e,t)=>g(ee[t],e.x,e.y,18,!1,8)),i.has(`equip`)&&yt();let l=Math.max(e.home.zoom*4.2,(an?.zoom??0)*1.35);n.cranes.forEach((e,n)=>g(M[n],e.x,e.y,82,o&&!i.has(`equip`)&&innerWidth>640&&(t>l||un===n))),N.forEach((e,n)=>{let r=ne[n];g(e,r[0],r[1],30,o&&t>.95&&(t<=l||innerWidth<=640)&&Me(te[n][0].t)&&R!==`equip`)}),n.berthed.forEach((e,n)=>{let[r,i]=ie[n],a=c(r[0],r[1],16).y<c(i[0],i[1],16).y?r:i;g(le[n],a[0],a[1],16,s&&t>.5,2)}),ge.forEach((e,n)=>{let[a,o]=p0(r.paths[e.i].path,e.s);g(_e[n],a,o,20,i.has(`truck`)&&t>.5,R===`inter`?44:30)}),De.innerHTML=`<b>Rail ramp</b> ${o0(Et.ramp)} boxes waiting · ${Et.rail.reduce((e,t)=>e+t.trains,0)} trains today`,g(De,Te[0],Te[1],10,R===`inter`&&t>.5),i.has(`edi`)&&Ye(),(r?.gates??[]).forEach((e,n)=>{let r=Oe(n);F[n].innerHTML=innerWidth<=640?`<b>${Y1[n]} gate</b> ${r.queue} queued · ${r.turn} min <i class="sim">sim</i>`:`<b>${Y1[n]} gate</b> ${r.inH} in/h · ${r.queue} queued · ${r.turn} min turn <i class="sim">sim</i>`,g(F[n],e[0],e[1],20,i.has(`gate`)&&t>.5,R===`inter`?innerWidth<=640?34:-40:0)});let f=Ge.map((e,t)=>{let n=qe[t];return e.classList.toggle(`sel`,n.ids.includes(je)),g(e,Ke[t][0],Ke[t][1],n.h,i.has(`edi`)&&Me(n.t),13)});queueMicrotask(()=>{let e=e=>{let t=e.getBoundingClientRect();return[t.left-4,t.top-4,t.right+4,t.bottom+4]},t=le.filter(e=>!e.hidden).map(e),n=new Set(le.filter(e=>!e.hidden).map(e=>e.dataset.name));t.length&&document.querySelectorAll(`#labels .label.ship:not([hidden])`).forEach(r=>{let i=e(r);(n.has(r.textContent??``)||t.some(e=>h(i,e)))&&(r.hidden=!0)});let r=[...document.querySelectorAll(`#labels .label:not([hidden])`),...[...le,...y,...D].filter(e=>!e.hidden)].map(e);f.forEach((e,t)=>{e&&!Ge[t].hidden&&r.push([e[0]-12,e[1]-26,e[0]+12,e[1]-2])});for(let t of[...F,...N,..._e]){let n=p.get(t);if(t.hidden||!n)continue;let i=e(t),a=[0,-30,30,-60,60,-90,90].find(e=>!r.some(t=>h([i[0],i[1]+e,i[2],i[3]+e],t)));a===void 0?t.hidden=!0:(t.classList.toggle(`far`,!!a||t.classList.contains(`far`)),a&&(t.style.transform=`translate(${n[0].toFixed(1)}px, ${(n[1]+a).toFixed(1)}px) translate(-50%, -100%)`),r.push([i[0],i[1]+a,i[2],i[3]+a]))}let i=[...document.querySelectorAll(`#labels .label:not([hidden])`),...[...y,...D,...le,...F,..._e,...N].filter(e=>!e.hidden)].map(e).filter(e=>e[2]>e[0]),a=[];for(let t of[...M,...ee]){if(t.hidden)continue;let n=e(t);i.some(e=>h(n,e))||a.some(e=>h(n,e))?t.hidden=!0:a.push(n)}let o=[...i,...a];Ge.forEach((e,t)=>{let n=f[t];if(!n)return;let r=qe[t].ids.length>1,a=([e,t])=>[n[0]+e-13,n[1]+t-(r?34:27),n[0]+e+(r?23:13),n[1]+t],s=(e,t)=>!t.some(t=>h(a(e),t)),c=e.classList.contains(`sel`)?[0,0]:m.find(e=>s(e,o))??m.find(e=>s(e,i))??[0,0];e.classList.contains(`sel`)?o.push(a([0,0])):((c[0]||c[1])&&(e.style.transform=`translate(${(n[0]+c[0]).toFixed(1)}px, ${(n[1]+c[1]).toFixed(1)}px) translate(-50%, -100%)`),o.push(a(c)))})})});let dn=0,fn=0,pn=0;e.addMover(e=>{if(!i.size||e-dn<66)return!1;let t=Math.min(.5,(e-dn)/1e3);return dn=e,fe.visible&&Ae(t),i.has(`equip`)&&bt(e),i.has(`ais`)&&e-pn>500&&(pn=e,U_.moving.forEach((e,t)=>k(t))),i.has(`truck`)&&xe.forEach(t=>{t.material.opacity=.45+.2*Math.sin(e/380)}),e-fn>4e3&&(fn=e,Gt()),!0});let mn=(()=>{try{return JSON.parse(localStorage.getItem(J1)??`null`)}catch{return null}})(),hn=new URLSearchParams(location.search).get(`data`);if(new URLSearchParams(location.search).has(`ask`)){sn();let e=()=>document.body.classList.contains(`ready`)?ln():setTimeout(e,300);setTimeout(e,900)}else hn?((hn===`all`?q1.map(e=>e.k):hn===`none`?[]:hn.split(`,`)).forEach(e=>i.add(e)),sn()):(mn&&mn.forEach(e=>q1.some(t=>t.k===e)&&i.add(e)),sn());let U=new URLSearchParams(location.search),gn=U.get(`view`),_n=(()=>{try{return JSON.parse(localStorage.getItem(Z1)??`null`)}catch{return null}})();U.has(`slice`)&&(z=Math.max(-1,Math.min(2,+U.get(`slice`)))),gn&&X1.some(e=>e.k===gn)?V(gn):!hn&&!U.has(`ask`)&&_n?.view&&X1.some(e=>e.k===_n.view)&&mn&&(z=U.has(`slice`)?z:_n.slice??-1,V(_n.view));let vn=U.get(`ghost`);vn&&i.has(`edi`)&&(ze(),Xe(vn)),ct.tractors.length&&bt(0);let yn=()=>{let n=25*Math.PI/180,r=$t,[i,a]=ve[0],o=[[-900,200],[250,330],[i,a],[3150,3500],[2350,4350],[-700,1700],[900,-250]],s={left:40,right:60,top:Math.min(Pt?.getBoundingClientRect().bottom??96,110)+30,bottom:70},c=Qm(o,innerWidth,innerHeight,s,n,r);return{...e.home,az:n,pol:r,...sh({x:c.x,y:c.y,zoom:c.zoom},innerWidth,innerHeight,n,r,t.meta.box,60)}},bn=()=>innerWidth>900&&innerHeight>560&&innerWidth>innerHeight&&!new URLSearchParams(location.search).has(`tight`),xn=()=>bn()&&!i.size?yn():rn(`marine`,0,!i.size,new URLSearchParams(location.search).has(`tight`)?0:innerWidth>640?en.wide:en.phone);!R&&!U.has(`v`)&&e.setView(xn());{let t=()=>document.body.classList.contains(`ready`)?setTimeout(()=>e.requestRender(),900):setTimeout(t,300);t()}U_.moving.length&&(Ae(0),U_.moving.forEach((e,t)=>k(t)));let Sn=()=>R===null?i.size===q1.length?`all`:i.size?``:`default`:R===`marine`?[`marine`,`wando`,`leatherman`,`columbus`][z+1]??`marine`:R,Cn=()=>localStorage.setItem(Z1,JSON.stringify({view:R,slice:z}));return{layers:q1.map(e=>({k:e.k,name:e.name})),state:()=>({useCase:Sn(),on:[...i]}),toggleLayer:(e,t)=>{R&&(R=null,z=-1,Cn()),cn(e,t)},clearLayers:()=>{R=null,z=-1,Cn(),i.clear(),sn()},useCase:t=>{let n=Q1.find(e=>e.id===t)??Q1[0];z=n.slice??-1,n.all?(R=null,Cn(),q1.forEach(e=>i.add(e.k)),sn(),e.setView(an=rn(null,-1)),e.requestRender()):n.view===null?(R=null,Cn(),i.clear(),sn(),e.setView(xn()),e.requestRender()):V(n.view)},resetView:()=>{e.setView(R?an=rn(R,z):i.size?an=rn(null,-1):xn()),e.requestRender()},onChange:e=>{a.push(e)},panelOpen:tn,closePanel:()=>{Nt.contains(document.activeElement)&&zt.focus({preventScroll:!0}),Nt.classList.remove(`open`,`ghost`),zt.ariaExpanded=`false`}}}function _0(e){let t=[0,0,0],n=[];for(let r=0;r<=28;r++){let i=r/28*Math.PI*2;t.push(Math.cos(i)*e,0,Math.sin(i)*e),r&&n.push(0,r,r+1)}let r=new Li;return r.setAttribute(`position`,new Ti(t,3)),r.setIndex(n),r}var v0=e=>document.querySelector(e),y0=Math.PI*2;function b0(e,t,n,r){let i=v0(`#caption`),a=v0(`#more`),o=v0(`#alert`),s=v0(`#sf-use-case`),c=v0(`.sf-layer-menu`),l=c.querySelector(`summary`),u=v0(`.sf-layer-choices`),d=v0(`.sf-move-control`),f=v0(`#gesture`),p=v0(`#sf-search-form`),m=v0(`#sf-search`),h=v0(`#sf-search-list`),g=v0(`#sf-search-clear`),_=v0(`#sf-search-note`),v=v0(`[data-sf-camera="tilted"]`),y=v0(`[data-sf-camera="top"]`),b=e.controls,x=e.camera;b.minPolarAngle=.02;let S=e=>{i.classList.toggle(`folded`,e),a.setAttribute(`aria-expanded`,String(!e)),a.setAttribute(`aria-label`,e?`Show details`:`Hide details`)};a.addEventListener(`click`,()=>S(!i.classList.contains(`folded`))),s.innerHTML=Q1.map(e=>`<option value="${e.id}">${e.label}</option>`).join(``);let C=matchMedia(`(max-width: 579px)`);s.addEventListener(`change`,()=>{t.useCase(s.value),C.matches&&S(!0)});let w=t.layers;u.innerHTML=`<legend>Show on map</legend>${w.map(e=>`<label><input type="checkbox" value="${e.k}"><span>${e.name}</span></label>`).join(``)}<button type="button" class="clear">Clear layers</button><p class="fine">Every layer is simulated: invented ships and numbers from one made-up day.</p>`;let T=[...u.querySelectorAll(`input`)],E=u.querySelector(`.clear`);T.forEach(e=>e.addEventListener(`change`,()=>t.toggleLayer(e.value,e.checked))),E.addEventListener(`click`,()=>t.clearLayers());let D=()=>{let e=t.state();s.value!==e.useCase&&(s.value=e.useCase);let n=e.useCase===``;s.title=n?`Your own set of layers. Choose Default to clear it.`:``,s.setAttribute(`aria-label`,n?`Use case: none, your own set of layers. Choose Default to clear it.`:`Use case`),T.forEach(t=>{t.checked=e.on.includes(t.value)});let r=e.on.length;l.textContent=`Layers · ${r===0?`Off`:r===w.length?`All`:`${r} on`}`,E.disabled=r===0};t.onChange(D),D();let O=0,k=0,A=()=>{cancelAnimationFrame(O),cancelAnimationFrame(k)};n.addEventListener(`pointerdown`,A),n.addEventListener(`wheel`,A,{passive:!0});function j(t,n=320){A();let r=e.getView(),i=performance.now(),a=t.az===void 0?0:((t.az-r.az+Math.PI)%y0+y0)%y0-Math.PI,o=r.zoom,s=t.zoom===void 0?o:Math.min(b.maxZoom,Math.max(b.minZoom,t.zoom)),c=l=>{let u=Math.min(1,(l-i)/n),d=u<.5?2*u*u:1-(-2*u+2)**2/2,f=e.getView();e.setView({...f,x:t.x===void 0?f.x:r.x+(t.x-r.x)*d,y:t.y===void 0?f.y:r.y+(t.y-r.y)*d,zoom:t.zoom===void 0?f.zoom:o*(s/o)**d,az:r.az+a*d,pol:t.pol===void 0?f.pol:r.pol+(t.pol-r.pol)*d}),e.requestRender(),u<1&&(O=requestAnimationFrame(c))};O=requestAnimationFrame(c)}let ee=.02,M=(innerWidth>900&&innerHeight>560&&innerWidth>innerHeight?50:44)*Math.PI/180;v.addEventListener(`click`,()=>j({pol:M})),y.addEventListener(`click`,()=>j({pol:ee})),e.onRender(()=>{let t=e.getView().pol>.4;v.ariaPressed!==String(t)&&(v.ariaPressed=String(t),y.ariaPressed=String(!t))});let te=(t,n)=>{let r=e.getView(),i=Math.sin(r.az),a=Math.cos(r.az),o=Math.max(.2,Math.cos(r.pol)),s=Zm(innerWidth,innerHeight)/innerHeight/r.zoom,c=t*innerHeight*.25*s,l=n*innerHeight*.25*s/o;j({x:r.x+a*c-i*l,y:r.y+i*c+a*l},260)},N=null,ne={up:()=>te(0,1),down:()=>te(0,-1),left:()=>te(-1,0),right:()=>te(1,0),"turn-left":()=>j({az:e.getView().az+.4}),"turn-right":()=>j({az:e.getView().az-.4}),"tilt-up":()=>j({pol:Math.max(ee,e.getView().pol-.2)}),"tilt-down":()=>j({pol:Math.min(1.06,e.getView().pol+.2)}),north:()=>{e.northUp()?N!==null&&j({az:N}):(N=e.getView().az,j({az:0}))}};d.querySelectorAll(`[data-sf-move-action]`).forEach(e=>e.addEventListener(`click`,()=>ne[e.dataset.sfMoveAction]?.()));let re=d.querySelector(`[data-sf-move-action="north"]`);e.onRender(()=>{let t=e.northUp(),n=t&&N!==null?`Turn back`:`North up`,r=t&&N===null;re.textContent!==n&&(re.textContent=n),re.disabled!==r&&(re.disabled=r)}),v0(`#home`).addEventListener(`click`,()=>{A(),t.resetView()});let ie=t=>{A();let n=x.zoom,r=Math.min(b.maxZoom,Math.max(b.minZoom,n*t)),i=performance.now(),a=t=>{let o=Math.min(1,(t-i)/200);x.zoom=n*(r/n)**(1-(1-o)**2),x.updateProjectionMatrix(),e.requestRender(),o<1&&(k=requestAnimationFrame(a))};k=requestAnimationFrame(a)};v0(`#zoom-in`).addEventListener(`click`,()=>ie(1.4)),v0(`#zoom-out`).addEventListener(`click`,()=>ie(1/1.4));let ae=r.landmarks?.pylons,oe=ae&&ae.length===2?[(ae[0][0]+ae[1][0])/2,(ae[0][1]+ae[1][1])/2]:[-376,317],se=r.landmarks?.ships?.find(e=>e.len>200),ce=se?[se.x,se.y]:[140,-1064],le=[{label:`Wando Welch Terminal`,option:`Wando Welch Terminal`,aliases:[`wando`,`wando welch`,`wwt`],zoom:1.45,at:()=>[2050,3850]},{label:`Leatherman Terminal`,option:`Leatherman Terminal`,aliases:[`leatherman`,`hugh leatherman`,`hugh k leatherman`,`hlt`,`north charleston`,`north charleston terminal`],zoom:1.55,at:()=>[-2550,4350]},{label:`Columbus Street Terminal`,option:`Columbus Street Terminal`,aliases:[`columbus`,`columbus street`,`cst`,`ro-ro`],zoom:1.65,at:()=>[-1900,-450]},{label:`Arthur Ravenel Jr. Bridge`,option:`Arthur Ravenel Jr. Bridge`,aliases:[`ravenel`,`ravenel bridge`,`cooper river bridge`,`bridge`],zoom:1.75,at:()=>oe},{label:`Wando River`,option:`Wando River`,aliases:[`wando river`],zoom:1.15,at:()=>[1e3,3e3]},{label:`Cooper River`,option:`Cooper River`,aliases:[`cooper river`],zoom:1.15,at:()=>[-1850,3300]},{label:`Charleston Harbor`,option:`Charleston Harbor`,aliases:[`charleston harbor`,`harbor`],zoom:.95,at:()=>[1500,-3400]},{label:`Town Creek`,option:`Town Creek`,aliases:[`town creek`],zoom:1.4,at:()=>[-1800,1300]},{label:`Mount Pleasant`,option:`Mount Pleasant`,aliases:[`mount pleasant`,`mt pleasant`],zoom:1.15,at:()=>[2600,400]},{label:`Daniel Island`,option:`Daniel Island`,aliases:[`daniel island`],zoom:1.15,at:()=>[-300,4700]},{label:`Downtown Charleston`,option:`Downtown Charleston`,aliases:[`downtown`,`peninsula`,`charleston peninsula`],zoom:1.25,at:()=>[-2900,-2e3]},{label:`Drum Island`,option:`Drum Island`,aliases:[`drum island`],zoom:1.55,at:()=>[-1390,909]},{label:`Patriots Point`,option:`Patriots Point`,aliases:[`patriots point`],zoom:1.65,at:()=>ce},{label:`USS Yorktown`,option:`USS Yorktown`,aliases:[`uss yorktown`,`yorktown`,`carrier`,`aircraft carrier`],zoom:2.6,at:()=>ce},{label:`Fort Sumter`,option:`Fort Sumter`,aliases:[`fort sumter`,`sumter`],zoom:3.4,at:()=>[3290,-5190]},{label:`Castle Pinckney`,option:`Castle Pinckney`,aliases:[`castle pinckney`,`pinckney`],zoom:3.2,at:()=>[-120,-2880]},...U_.moving.map(e=>({label:`${e.name} (simulated ship)`,option:`${e.name} (Simulated ship)`,aliases:[e.name.toLowerCase()],zoom:1.9,at:()=>[e.x,e.y]})),...U_.docked.map(e=>({label:`${e.name} (simulated berth)`,option:`${e.name} (Simulated berth)`,aliases:[e.name.toLowerCase()],zoom:2,at:()=>[e.x,e.y]}))];h.innerHTML=le.map(e=>`<option value="${e.option}"></option>`).join(``);let ue=0,de=e=>{clearTimeout(ue),_.textContent=e,_.hidden=!e,e&&(ue=window.setTimeout(()=>{_.hidden=!0},3500))},fe=e=>e.trim().toLowerCase().replace(/\s*\(simulated[^)]*\)\s*$/i,``).replace(/\s+/g,` `),pe=e=>{let t=fe(e);if(!t)return null;let n=e=>[fe(e.option),fe(e.label),...e.aliases];return le.find(e=>n(e).some(e=>e===t))??le.find(e=>n(e).some(e=>e.startsWith(t)))??(t.length>1?le.find(e=>n(e).some(e=>e.includes(t))):null)??null},me=e=>{let n=pe(e);if(!n){e.trim()&&de(`No match for "${e.trim()}" on this map.`);return}let[i,a]=n.at(),o=Math.min(b.maxZoom,Math.max(b.minZoom,n.zoom)),[s,c]=lh(i,a,r.meta.box,o);matchMedia(`(max-width: 640px), (max-height: 500px)`).matches&&t.closePanel(),C.matches&&(S(!0),m.blur()),j({x:s,y:c,zoom:o},420),de(`Focused on ${n.label}`)},he=()=>{g.hidden=!m.value};p.addEventListener(`submit`,e=>{e.preventDefault(),me(m.value)}),m.addEventListener(`input`,()=>{if(he(),!m.value){de(``);return}let e=le.find(e=>e.option.toLowerCase()===m.value.trim().toLowerCase());e&&me(e.option)}),g.addEventListener(`click`,()=>{m.value=``,he(),de(``),m.focus()}),he(),c.addEventListener(`toggle`,()=>{c.open&&(d.open=!1)}),d.addEventListener(`toggle`,()=>{d.open&&(c.open=!1)}),addEventListener(`pointerdown`,e=>{let t=e.target;c.open&&!c.contains(t)&&(c.open=!1),d.open&&!d.contains(t)&&(d.open=!1),i.classList.contains(`folded`)||i.contains(t)||o.contains(t)||S(!0)},!0),addEventListener(`keydown`,e=>{e.key===`Escape`&&(!c.open&&!d.open&&i.classList.contains(`folded`)&&t.panelOpen()&&t.closePanel(),c.open=!1,d.open=!1,S(!0),de(``),document.activeElement===m&&m.blur())});let ge=()=>f.classList.add(`gone`);return n.addEventListener(`pointerdown`,ge,{once:!0}),n.addEventListener(`wheel`,ge,{once:!0,passive:!0}),setTimeout(ge,9e3),{fold:S}}var x0=`modulepreload`,S0=function(e,t){return new URL(e,t).href},C0={},w0={},T0=function(e){return e.pathname.endsWith(`.css`)},E0=function(e,t,n){if(t in e)return e[t];let r=n();if(!r){e[t]=void 0;return}let i=r.then(()=>{e[t]=void 0},n=>{throw delete e[t],n});return e[t]=i,i},D0=function(e,t,n){let r=Promise.resolve();if(t&&t.length>0){let e,i=document.querySelector(`meta[property=csp-nonce]`),a=i?.nonce||i?.getAttribute(`nonce`);function o(e){return Promise.all(e.map(e=>Promise.resolve(e).then(e=>({status:`fulfilled`,value:e}),e=>({status:`rejected`,reason:e}))))}function s(e){return import.meta.resolve?new URL(import.meta.resolve(e)):new URL(e,import.meta.url)}r=o(t.map(t=>{t=S0(t,n);let r=s(t),i=T0(r);return E0(C0,r.href,()=>{if(e===void 0){e={all:new Set,styles:new Set};let t=document.getElementsByTagName(`link`);for(let n=t.length-1;n>=0;n--){let r=t[n];e.all.add(r.href),r.rel===`stylesheet`&&e.styles.add(r.href)}}let t=i?e.styles:e.all,n=i?w0[r.href]:void 0;if(!n&&t.has(r.href))return;let o=document.createElement(`link`);if(o.rel=i?`stylesheet`:x0,i||(o.as=`script`),o.crossOrigin=``,o.href=r.href,a&&o.setAttribute(`nonce`,a),n&&delete w0[r.href],n?.isConnected?n.replaceWith(o):document.head.appendChild(o),i)return new Promise((e,t)=>{let n=i=>{o.removeEventListener(`load`,n),o.removeEventListener(`error`,n),i.type===`error`?(w0[r.href]=o,t(Error(`Unable to preload CSS for ${r}`))):e(i)};o.addEventListener(`load`,n),o.addEventListener(`error`,n)})})}).filter(e=>e!==void 0))}function i(e){let t=new Event(`vite:preloadError`,{cancelable:!0});if(t.payload=e,window.dispatchEvent(t),!t.defaultPrevented)throw e}return r.then(t=>{for(let e of t||[])e.status===`rejected`&&i(e.reason);return e().catch(i)})};async function O0(e){for(let t=0;;t++)try{let t=await fetch(`./data/${e}`);if(!t.ok)throw Error(`${e} ${t.status}`);return await t.json()}catch(e){if(t)throw e;await new Promise(e=>setTimeout(e,1200))}}function k0(){let e=new URLSearchParams(location.search).get(`at`);if(e&&/^\d{1,2}:\d{2}$/.test(e)){let[t,n]=e.split(`:`);return Date.parse(`2026-09-02T${t.padStart(2,`0`)}:${n}:00-04:00`)}return e&&!Number.isNaN(Date.parse(e))?Date.parse(e):Date.parse(`2026-09-02T10:40:00-04:00`)}var A0=e=>[e.windDir&&e.windKt!=null?e.windKt?`Wind ${e.windDir} ${e.windKt} kn`:`Wind calm`:null,e.tempF==null?null:`${e.tempF}°F`].filter(Boolean).join(` · `),j0=new Intl.DateTimeFormat(`en-US`,{hour:`numeric`,minute:`2-digit`,timeZone:`America/New_York`}),M0=new Intl.DateTimeFormat(`en-US`,{month:`short`,day:`numeric`,hour:`numeric`,minute:`2-digit`,timeZone:`America/New_York`}),N0=new Intl.DateTimeFormat(`en-US`,{month:`short`,day:`numeric`,timeZone:`America/New_York`});async function P0(){let e=await Ad(),t=await O0(`map.json`);t.rail=o(t.rail,t.water);{let e=(e,n)=>t.water.some(t=>i(e,n,t))&&!t.islands.some(t=>i(e,n,t));t.buildings=t.buildings.filter(t=>{let n=t.p[0],r=n.length/2,i=0,a=0;for(let e=0;e<r;e++)i+=n[2*e],a+=n[2*e+1];return!e(i/r,a/r)})}let n=t.landmarks?.ravenel??[],r=(e,n)=>t.water.some(t=>i(e,n,t))&&!t.islands.some(t=>i(e,n,t));for(let e of t.roads.major)if(e.w===7&&e.b){let t=t=>{for(let r=2;r<n.length;r+=2){let i=n[r-2],a=n[r-1],o=n[r]-i,s=n[r+1]-a,c=Math.max(0,Math.min(1,((e.p[t]-i)*o+(e.p[t+1]-a)*s)/(o*o+s*s||1)));if(Math.hypot(e.p[t]-i-o*c,e.p[t+1]-a-s*c)<25)return!0}return!1};if(t(e.p.length-2))for(;e.p.length>4&&r(e.p[e.p.length-2],e.p[e.p.length-1]);)e.p=e.p.slice(0,-2);if(t(0))for(;e.p.length>4&&r(e.p[0],e.p[1]);)e.p=e.p.slice(2)}let a=t.landmarks?.sumter;if(a){let e=t.buildings.findIndex(e=>Math.hypot(e.p[0][0]-a[0],e.p[0][1]-a[1])<150);e>=0&&(t.landmarks.battery=t.buildings.splice(e,1)[0].p[0])}new URLSearchParams(location.search).has(`sitebar`)&&D0(()=>import(`./sitebar-BC5A45qq.js`),[],import.meta.url);let s=document.querySelector(`#scene`),c=document.querySelector(`#labels`),l=Oh(s,t,t=>{t?e.restart():location.reload()}),u=new URLSearchParams(location.search).get(`v`)?.split(`,`).map(Number);u&&u.length>=3&&u.every(Number.isFinite)&&l.setView({...l.home,x:u[0],y:u[1],zoom:u[2],...u.length>3?{az:-u[3]*Math.PI/180}:{},...u.length>4?{pol:Math.min(60,Math.max(2,u[4]))*Math.PI/180}:{}});let d=c_(c,l,t);Gg(l,s),Wg(t);let f=q_(k0(),t.meta.origin.lat,t.meta.origin.lon),p=ge(f.alt,f.az);l.setAir(p),document.body.classList.toggle(`night`,p.night>.5);let m=Pg(l,t);wd.light||e1(l,t),Fg(l,t),Hf(l),x_(l,t);let h=W_(l,t,d.set);f1(l,t),p1(l,t),b0(l,g0(l,t),s,t);let g=document.querySelector(`#alert`),_=document.querySelector(`#nowline`),v=()=>{let e=h();_.textContent=e.mins==null?`${e.name}, in the channel`:innerWidth<=640?`${e.name}, inbound, about ${e.mins} min`:`${e.name}, inbound to its berth in about ${e.mins} min`};v(),setInterval(v,4e3),g.hidden=!1,document.querySelector(`#nowgo`).addEventListener(`click`,()=>{let e=h();l.panTo(e.x,e.y)});let y=document.querySelector(`#wxchip`),b=document.querySelector(`#wxsummary`),x=document.querySelector(`#wxtide`),S=null,C=e=>[e.tempF==null?null:`${e.tempF}°F`,e.windDir&&e.windKt!=null?e.windKt?`${e.windDir} ${e.windKt} kn`:`calm`:null,e.tideFt==null?null:`tide ${e.tideFt} ft`].filter(Boolean).join(` · `),w=e=>{S=e;let t=e.kind===`snapshot`;y.textContent=`${C(e)||`Weather unavailable`}${t?` · stored`:``}`,y.title=`Charleston weather and water: ${A0(e)||`no reading`}${t?`, stored ${N0.format(new Date(e.at))}`:``} (NWS, NOAA)`,b.textContent=`${t?`Stored reading, ${M0.format(new Date(e.at))}`:j0.format(new Date(e.at))} ET · ${A0(e)||`no reading`}${e.text?`, ${e.text.toLowerCase()}`:``}`;let n=[e.gustKt?`Gusts to ${e.gustKt} kn`:``,e.visMi==null?``:`visibility ${e.visMi} mi`,e.tideFt==null?``:`water ${e.tideFt} ft above low water, ${e.tideTrend}`,e.nextTide?`next ${e.nextTide.type.toLowerCase()} tide ${j0.format(new Date(e.nextTide.t))} ET, ${e.nextTide.ft} ft`:``].filter(Boolean).join(` · `);x.textContent=`${n?`${n[0].toUpperCase()}${n.slice(1)}. `:``}${e.sources.join(`, `)}.`,l.setTide(e.tideFt)},T=()=>{S||(y.textContent=`Weather unavailable`,b.textContent=`Weather unavailable right now`,x.textContent=``,l.setTide(null))},E=()=>u1().then(w,()=>d1().then(w,T));E(),setTimeout(()=>{S||d1().then(e=>{S||w(e)},T)},12e3),setInterval(()=>{document.hidden||E()},6e5);let D=!1;l.onRender(()=>{D||(D=!0,document.body.classList.add(`ready`),e.shown())}),l.open(Promise.resolve()),m.catch(e=>console.error(e))}P0().catch(e=>{console.error(e),/webgl/i.test(String(e?.message??e))&&(document.querySelector(`#status .bad`).textContent=`This browser could not start 3D graphics. Restart the browser, then try again.`),document.body.classList.add(`failed`)});