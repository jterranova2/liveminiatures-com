export const sfStreetLabelWidth = (top, phone) => (top ? 1.08 : .85) * (phone ? 1.23 : 1);

import { O as Vector3 } from "./scene-Ded9f4HW.js";
const source = new URL('./street-names-485f0d6a0b51.json', import.meta.url);



export function streetNames(stage             , height                                , redraw            ) {
  let data                        , started = false, last = -Infinity, retryAt = 0;
  let root                         , pool                = [];
  const p = new Vector3(), p1 = new Vector3(), p2 = new Vector3();
  const ctx = document.createElement('canvas').getContext('2d');
  const widths = new Map               ();
  const boxOverlap = (a         , b         ) => a[0]<b[2] && a[2]>b[0] && a[1]<b[3] && a[3]>b[1];
  return (camera                    , target         , top         , blocked            ) => {
    const w=innerWidth, h=innerHeight, viewWidth=(camera.right-camera.left)/camera.zoom, px=w/viewWidth;
    const enabled = viewWidth <= sfStreetLabelWidth(top,w<=640);
    if(!enabled){if(root)root.hidden=true;last=-Infinity;return;}
    if(!started && performance.now()>=retryAt){
      started=true;
      fetch(source).then(r=>{if(!r.ok)throw new Error('Street names unavailable');return r.json()                       })
        .then(d=>{data=d;redraw()}).catch(()=>{started=false;retryAt=performance.now()+5000});
    }
    if(!data)return;
    if(!root){
      root=document.createElement('div');root.className='sf-street-overlay';root.setAttribute('aria-hidden','true');
      stage.append(root);
      pool=Array.from({length:32},()=>{
        const el=document.createElement('span');el.className='sf-street-osm';
        root .append(el);return el;
      });
    }
    root.hidden=false;
    const now=performance.now(); if(now-last<33)return;last=now;
    const locals = viewWidth <= (top ? .86 : .62);
    const earlyPhone = w<=640 && viewWidth>sfStreetLabelWidth(top,false);
    const range=Math.min(5,Math.max(viewWidth,h/px)*(top?1:1.9)+.6);
    const cx=target.x,cy=-target.z, found            =[];
    const screen=(v        ,x       ,y       )=>v.set(x,height([x,y])+.006,-y).project(camera);
    const fontSize = w<=640?11:12;
    if (ctx) ctx.font = `650 ${fontSize}px system-ui, sans-serif`;
    for(let x=Math.floor(cx-range);x<=Math.floor(cx+range);x++)for(let y=Math.floor(cy-range);y<=Math.floor(cy+range);y++){
      const cell=data.cells[x+','+y];if(!cell)continue;
      for(let j=0;j<cell.length;j+=6){
        const cls=cell[j+3];if(!locals&&!earlyPhone&&cls>2)continue;
        const a=cell[j+1]/1000,b=cell[j+2]/1000;
        screen(p,a,b);
        const sx=(p.x+1)*w*.5,sy=(1-p.y)*h*.5;
        if(p.z< -1||p.z>1||sx<12||sx>w-12||sy<12||sy>h-12)continue;
        const dx=cell[j+4]/1000,dy=cell[j+5]/1000;
        screen(p1,a-dx,b-dy);screen(p2,a+dx,b+dy);
        const tx=(p2.x-p1.x)*w*.5,ty=(p1.y-p2.y)*h*.5, len=Math.hypot(tx,ty);
        if(len<24)continue;
        const name=data.names[cell[j]], display=earlyPhone?name.replace(/\b(Street|Avenue|Boulevard|Road|Drive|Place|Lane|Court)$/, tail=>({Street:'St',Avenue:'Ave',Boulevard:'Blvd',Road:'Rd',Drive:'Dr',Place:'Pl',Lane:'Ln',Court:'Ct'})[tail]):name, key=fontSize+':'+display;
        let labelWidth=widths.get(key);
        if(labelWidth===undefined){labelWidth=ctx?.measureText(display).width??display.length*6.3;widths.set(key,labelWidth);}
        if(earlyPhone?len*1.9<labelWidth+4:len<labelWidth+12)continue;
        let angle=Math.atan2(ty,tx);
        if(angle>Math.PI/2)angle-=Math.PI;
        if(angle< -Math.PI/2)angle+=Math.PI;
        const score=cls*(earlyPhone?1000:15)+Math.hypot(sx-w*.5,sy-h*.5)-Math.min(22,len*.12);
        found.push({name,display,x:sx,y:sy,angle,w:labelWidth,score});
      }
    }
    const taken=[...blocked], names=new Set        ();
    let used=0;
    for(const a of found.sort((a,b)=>a.score-b.score)){
      const key=a.name.toLowerCase();if(names.has(key))continue;
      const c=Math.abs(Math.cos(a.angle)), s=Math.abs(Math.sin(a.angle)), half=a.w*.5+5;
      const rx=c*half+s*9, ry=s*half+c*9, box=[a.x-rx,a.y-ry,a.x+rx,a.y+ry];
      if(box[0]<6||box[1]<6||box[2]>w-6||box[3]>h-6||taken.some(b=>boxOverlap(box,b)))continue;
      const el=pool[used++];el.textContent=a.display;
      el.style.transform='translate('+a.x.toFixed(1)+'px,'+a.y.toFixed(1)+'px) translate(-50%,-50%) rotate('+a.angle.toFixed(4)+'rad)';
      el.hidden=false;taken.push(box);names.add(key);if(used>=(earlyPhone?6:w<=640?12:28))break;
    }
    for(let i=used;i<pool.length;i++)pool[i].hidden=true;
    root.hidden=used===0;
  };
}
