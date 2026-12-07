const manifest=[[-122.436,37.765,-122.427,37.771,"0-0.webp",0.11108],[-122.427,37.765,-122.418,37.771,"0-1.webp",0.99543],[-122.418,37.765,-122.409,37.771,"0-2.webp",1],[-122.409,37.765,-122.4,37.771,"0-3.webp",1],[-122.4,37.765,-122.391,37.771,"0-4.webp",1],[-122.436,37.771,-122.427,37.777,"1-0.webp",0.42683],[-122.427,37.771,-122.418,37.777,"1-1.webp",1],[-122.418,37.771,-122.409,37.777,"1-2.webp",1],[-122.409,37.771,-122.4,37.777,"1-3.webp",1],[-122.4,37.771,-122.391,37.777,"1-4.webp",1],[-122.436,37.777,-122.427,37.783,"2-0.webp",0.81616],[-122.427,37.777,-122.418,37.783,"2-1.webp",1],[-122.418,37.777,-122.409,37.783,"2-2.webp",1],[-122.409,37.777,-122.4,37.783,"2-3.webp",1],[-122.4,37.777,-122.391,37.783,"2-4.webp",1],[-122.436,37.783,-122.427,37.789,"3-0.webp",1],[-122.427,37.783,-122.418,37.789,"3-1.webp",1],[-122.418,37.783,-122.409,37.789,"3-2.webp",1],[-122.409,37.783,-122.4,37.789,"3-3.webp",1],[-122.4,37.783,-122.391,37.789,"3-4.webp",1],[-122.436,37.789,-122.427,37.795,"4-0.webp",1],[-122.427,37.789,-122.418,37.795,"4-1.webp",1],[-122.418,37.789,-122.409,37.795,"4-2.webp",1],[-122.409,37.789,-122.4,37.795,"4-3.webp",1],[-122.4,37.789,-122.391,37.795,"4-4.webp",1],[-122.436,37.795,-122.427,37.801,"5-0.webp",1],[-122.427,37.795,-122.418,37.801,"5-1.webp",1],[-122.418,37.795,-122.409,37.801,"5-2.webp",1],[-122.409,37.795,-122.4,37.801,"5-3.webp",1],[-122.4,37.795,-122.391,37.801,"5-4.webp",1],[-122.436,37.801,-122.427,37.807,"6-0.webp",1],[-122.427,37.801,-122.418,37.807,"6-1.webp",1],[-122.418,37.801,-122.409,37.807,"6-2.webp",1],[-122.409,37.801,-122.4,37.807,"6-3.webp",1],[-122.4,37.801,-122.391,37.807,"6-4.webp",1]];

const size = 1024;
const photos = Object.fromEntries(Object.entries({"./sf-data/central-aerial/0-0.webp":"./sf-aerial-central-0-0-11e0c9b745ca.webp","./sf-data/central-aerial/0-1.webp":"./sf-aerial-central-0-1-dab45121a04f.webp","./sf-data/central-aerial/0-2.webp":"./sf-aerial-central-0-2-943f6fe1ea3f.webp","./sf-data/central-aerial/0-3.webp":"./sf-aerial-central-0-3-421e422e71e5.webp","./sf-data/central-aerial/0-4.webp":"./sf-aerial-central-0-4-48c0e4053417.webp","./sf-data/central-aerial/1-0.webp":"./sf-aerial-central-1-0-8a011706b2f3.webp","./sf-data/central-aerial/1-1.webp":"./sf-aerial-central-1-1-f6dc549f9489.webp","./sf-data/central-aerial/1-2.webp":"./sf-aerial-central-1-2-1efa3813a322.webp","./sf-data/central-aerial/1-3.webp":"./sf-aerial-central-1-3-3913e83ecf91.webp","./sf-data/central-aerial/1-4.webp":"./sf-aerial-central-1-4-2daffe8b4783.webp","./sf-data/central-aerial/2-0.webp":"./sf-aerial-central-2-0-5c1b4b84ee37.webp","./sf-data/central-aerial/2-1.webp":"./sf-aerial-central-2-1-7cd892cf66ea.webp","./sf-data/central-aerial/2-2.webp":"./sf-aerial-central-2-2-f7b56d9bf3dc.webp","./sf-data/central-aerial/2-3.webp":"./sf-aerial-central-2-3-8c2ee0a131a4.webp","./sf-data/central-aerial/2-4.webp":"./sf-aerial-central-2-4-e3201cfed5ff.webp","./sf-data/central-aerial/3-0.webp":"./sf-aerial-central-3-0-8aa92743924a.webp","./sf-data/central-aerial/3-1.webp":"./sf-aerial-central-3-1-ee7c24b82b5a.webp","./sf-data/central-aerial/3-2.webp":"./sf-aerial-central-3-2-98837e2fbd62.webp","./sf-data/central-aerial/3-3.webp":"./sf-aerial-central-3-3-36d8c1ed65eb.webp","./sf-data/central-aerial/3-4.webp":"./sf-aerial-central-3-4-b7552ffe59a3.webp","./sf-data/central-aerial/4-0.webp":"./sf-aerial-central-4-0-ef362cb235b8.webp","./sf-data/central-aerial/4-1.webp":"./sf-aerial-central-4-1-3dd6a58cd4c8.webp","./sf-data/central-aerial/4-2.webp":"./sf-aerial-central-4-2-ae2dca4f4d20.webp","./sf-data/central-aerial/4-3.webp":"./sf-aerial-central-4-3-4311a7480e8a.webp","./sf-data/central-aerial/4-4.webp":"./sf-aerial-central-4-4-9773c167966c.webp","./sf-data/central-aerial/5-0.webp":"./sf-aerial-central-5-0-480b9448fba9.webp","./sf-data/central-aerial/5-1.webp":"./sf-aerial-central-5-1-5adca5d46a57.webp","./sf-data/central-aerial/5-2.webp":"./sf-aerial-central-5-2-a591e4260fc1.webp","./sf-data/central-aerial/5-3.webp":"./sf-aerial-central-5-3-98e86d21bda9.webp","./sf-data/central-aerial/5-4.webp":"./sf-aerial-central-5-4-4a9c9f1d29ce.webp","./sf-data/central-aerial/6-0.webp":"./sf-aerial-central-6-0-cf5292b5a6f0.webp","./sf-data/central-aerial/6-1.webp":"./sf-aerial-central-6-1-14530bf5b7c5.webp","./sf-data/central-aerial/6-2.webp":"./sf-aerial-central-6-2-f27e925267a4.webp","./sf-data/central-aerial/6-3.webp":"./sf-aerial-central-6-3-af7d1594406b.webp","./sf-data/central-aerial/6-4.webp":"./sf-aerial-central-6-4-dce07076aaf8.webp"}).map(([key,url])=>[key,new URL(url,import.meta.url).href]));

export function installAerial(
  stage             , project                                       , redraw            ,
  enterTopDown                                  , restoreTopDown            ,
) {
  const button = document.querySelector                   ('#sf-aerial-toggle') ;
  const note = document.querySelector             ('#sf-aerial-credit') ;
  const status = document.querySelector             ('#sf-aerial-status') ;
  const topButton = document.querySelector                   ('[data-sf-camera="top"]') ;
  const center = project(37.7838, -122.4105);
  const p = center.clone();
  const tiles = manifest.map(row => {
    const [w,s,e,n,name] = row                                               ;
    return { name, nw: project(n,w), ne: project(n,e), sw: project(s,w),
      photo: undefined                                , last: 0, ready: false, failed: false };
  });
  let active = false, eligible = false, tick = 0;

  const message = (text        ) => { if (status.textContent !== text) status.textContent = text; };
  const show = (value         ) => {
    note.hidden = !value;
    document.body.classList.toggle('sf-aerial-active', value);
  };
  function exit() {
    if (!active) return;
    active = false;
    button.setAttribute('aria-pressed','false');
    topButton.setAttribute('aria-pressed','true');
    for (const t of tiles) if (t.photo) t.photo.hidden = true;
    show(false); message(''); redraw();
  }
  button.addEventListener('click', () => {
    if (active) { exit(); restoreTopDown(); return; }
    enterTopDown(eligible ? null : center);
    for (const t of tiles) t.failed = false;
    active = true;
    button.setAttribute('aria-pressed','true');
    message('Loading aerial imagery…');
    redraw();
  });

  return { exit, draw(cam                    , target         , top         ) {
    const close = (cam.right-cam.left)/cam.zoom <= 1.45;
    eligible = close && tiles.some(t => target.x>=t.nw.x && target.x<=t.ne.x && target.z>=t.nw.z && target.z<=t.sw.z);
    if (!active) return;
    if (!top) { exit(); topButton.setAttribute('aria-pressed','false'); return; }

    const screen = (v         ) => {
      p.copy(v).project(cam);
      return [(p.x+1)*innerWidth/2,(1-p.y)*innerHeight/2];
    };
    let showing = 0, visible = 0, loading = 0;
    tick++;
    for (const t of tiles) {
      let x=0,y=0,rx=0,ry=0,sx=0,sy=0;
      if (close) {
        [x,y]=screen(t.nw); [rx,ry]=screen(t.ne); [sx,sy]=screen(t.sw);
      }
      const ex=rx+sx-x, ey=ry+sy-y;
      const inFrame=close && Math.max(x,rx,sx,ex)>0 && Math.min(x,rx,sx,ex)<innerWidth
        && Math.max(y,ry,sy,ey)>0 && Math.min(y,ry,sy,ey)<innerHeight;
      if (!inFrame) { if (t.photo) t.photo.hidden=true; continue; }
      visible++; t.last=tick;
      if (!t.photo && !t.failed) {
        const img=new Image(size,size);
        img.className='sf-aerial-photo'; img.alt=''; img.setAttribute('aria-hidden','true'); img.hidden=true;
        t.photo=img;
        img.onload=()=>{t.ready=true; redraw();};
        img.onerror=()=>{img.remove();t.photo=undefined;t.failed=true;redraw();};
        stage.insertBefore(img,stage.querySelector('.viewfx, .labels'));
        img.src=photos['./sf-data/central-aerial/'+t.name];
      }
      if (!t.photo) continue;
      if (!t.ready) { loading++; continue; }
      t.photo.style.transform='matrix('+[(rx-x)/size,(ry-y)/size,(sx-x)/size,(sy-y)/size,x,y].join(',')+')';
      t.photo.hidden=false; showing++;
    }
    const cached=tiles.filter(t=>t.photo).sort((a,b)=>b.last-a.last);
    for (const t of cached.slice(12)) {
      if (t.last===tick || !t.ready) continue;
      t.photo .remove(); t.photo=undefined; t.ready=false;
    }
    show(showing>0);
    message(showing ? '' : loading ? 'Loading aerial imagery…' : visible ? 'Aerial imagery unavailable. Toggle Aerial to retry.' :
      close ? 'Aerial imagery covers central San Francisco.' : 'Zoom in over central San Francisco to see aerial imagery.');
  } };
}
