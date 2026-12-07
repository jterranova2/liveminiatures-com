import { O as Vector3 } from "./scene-Ded9f4HW.js";
const source = new URL('./street-names-2dbb8031fcf3.json', import.meta.url);
                                                                     

export function streetNames(stage             , height                                , redraw            ) {
  let data                        , started = false, last = -Infinity, retryAt = 0;
  let root                         , pool                = [];
  const p = new Vector3();
  return (camera                    , target         , top         , blocked            ) => {
    const w=innerWidth, h=innerHeight, px=w*camera.zoom/(camera.right-camera.left);
    const enabled = px >= (top ? 155 : 205);
    if(!enabled){if(root)root.hidden=true;last=-Infinity;return;}
    if(!started && performance.now()>=retryAt){
      started=true;
      fetch(source).then(r=>{if(!r.ok)throw new Error('Street names unavailable');return r.json()                       })
        .then(d=>{data=d;redraw()}).catch(()=>{started=false;retryAt=performance.now()+5000});
    }
    if(!data)return;
    if(!root){
      root=document.createElement('div');root.className='sf-street-overlay';root.setAttribute('aria-hidden','true');
      Object.assign(root.style,{position:'absolute',inset:'0',pointerEvents:'none',zIndex:'2',overflow:'hidden'});
      stage.append(root);
      pool=Array.from({length:28},()=>{
        const el=document.createElement('span');el.className='tag sf-street-tag sf-street-osm';
        Object.assign(el.style,{position:'absolute',left:'0',top:'0',pointerEvents:'none',willChange:'transform'});root .append(el);return el;
      });
    }
    root.hidden=false;
    const now=performance.now(); if(now-last<55)return;last=now;
    const depth=px >= (top ? 350 : 300);
    const width=w/px, range=Math.min(10,Math.max(width,h/px)*.9+1);
    const cx=target.x,cy=-target.z, found                                               =[];
    for(let x=Math.floor(cx-range);x<=Math.floor(cx+range);x++)for(let y=Math.floor(cy-range);y<=Math.floor(cy+range);y++){
      const cell=data.cells[x+','+y];if(!cell)continue;
      for(let j=0;j<cell.length;j+=4){
        const cls=cell[j+3];if(!depth&&cls>2)continue;
        const a=cell[j+1]/1000,b=cell[j+2]/1000;
        p.set(a,height([a,b])+.018,-b).project(camera);
        const sx=(p.x+1)*w*.5,sy=(1-p.y)*h*.5;
        if(p.z< -1||p.z>1||sx<26||sx>w-26||sy<20||sy>h-20)continue;
        found.push({name:data.names[cell[j]],x:sx,y:sy,score:(depth?cls*10:cls*45)+Math.hypot(sx-w*.5,sy-h*.52)});
      }
    }
    const taken=[...blocked], names=new Set        ();
    let used=0;
    for(const a of found.sort((a,b)=>a.score-b.score)){
      if(names.has(a.name))continue;
      const half=12+a.name.length*3.65, box=[a.x-half,a.y-13,a.x+half,a.y+13];
      if(box[0]<6||box[2]>w-6||taken.some(b=>box[0]<b[2]&&box[2]>b[0]&&box[1]<b[3]&&box[3]>b[1]))continue;
      const el=pool[used++];el.textContent=a.name;
      el.style.transform='translate(-50%,-50%) translate('+a.x.toFixed(1)+'px,'+a.y.toFixed(1)+'px)';
      el.hidden=false;taken.push(box);names.add(a.name);if(used>=(w<=640?12:26))break;
    }
    for(let i=used;i<pool.length;i++)pool[i].hidden=true;
  };
}
