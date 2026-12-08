const fs=require('node:fs'),path=require('node:path'),http=require('node:http'),assert=require('node:assert/strict');
const pp=require(process.env.PUPPETEER_CORE||'puppeteer-core');
const root=path.resolve(process.argv[2]||'.');
const mime={'.js':'text/javascript','.css':'text/css','.html':'text/html','.webp':'image/webp','.png':'image/png','.json':'application/json'};
const srv=http.createServer((q,r)=>{const p=path.join(root,new URL(q.url,'http://localhost').pathname.replace(/\/$/,'/index.html'));try{if(!p.startsWith(root+path.sep))throw Error();r.setHeader('content-type',mime[path.extname(p)]||'application/octet-stream');r.end(fs.readFileSync(p));}catch{r.statusCode=404;r.end();}});
(async()=>{
 await new Promise(r=>srv.listen(0,'127.0.0.1',r));const url='http://127.0.0.1:'+srv.address().port+'/';
 const b=await pp.launch({executablePath:process.env.CHROME_PATH||undefined,args:['--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist']});
 try{for(const w of [320,390,430,1440]){
  const p=await b.newPage(),phone=w<640;await p.setViewport({width:w,height:844,isMobile:phone,hasTouch:phone});
  await p.emulateMediaFeatures([{name:'prefers-reduced-motion',value:'reduce'}]);await p.setRequestInterception(true);p.on('request',r=>r.url().startsWith(url)&&!r.url().includes('/t.js')?r.continue():r.abort());
  await p.goto(url,{waitUntil:'load'});await p.waitForSelector('#tt-c.on',{timeout:60000});
  const title=()=>p.$eval('#tt-info h2',e=>e.textContent);
  const box=await p.evaluate(()=>['prev','next'].map(n=>{let r=document.getElementById('tt-'+n).getBoundingClientRect();return {n,x:r.x,y:r.y,w:r.width,h:r.height}}));
  const tap=async (n,inner)=>{const {x,y,w:W,h}=box.find(r=>r.n===n);const X=inner?(n==='next'?x+5:x+W-5):x+W/2,Y=y+h/2;
    assert.ok(await p.evaluate(({X,Y,n})=>document.elementFromPoint(X,Y)?.closest('#tt-'+n)!=null,{X,Y,n}));
    await (phone?p.touchscreen.tap(X,Y):p.mouse.click(X,Y));};
  assert.equal(await title(),'Newark Airport');
  if(phone){assert.ok(box.every(r=>r.w>=59&&r.h>=59)); assert.ok(box[0].x>=0&&box[1].x+box[1].w<=w);}
  await tap('next',true);await p.waitForFunction(()=>document.querySelector('#tt-info h2').textContent==='The City of San Francisco');
  await tap('prev',true);await p.waitForFunction(()=>document.querySelector('#tt-info h2').textContent==='Newark Airport');
  if(phone){
   await p.touchscreen.tap(67,box[0].y+30);await p.touchscreen.tap(w-67,box[1].y+30);
   assert.equal(p.url(),url);
   const beforeSwipe=await title();
   const c=await p.createCDPSession(),y=Math.round(box[0].y+45);
   await c.send('Input.dispatchTouchEvent',{type:'touchStart',touchPoints:[{x:w/2+40,y}]});await c.send('Input.dispatchTouchEvent',{type:'touchMove',touchPoints:[{x:w/2-42,y}]});await c.send('Input.dispatchTouchEvent',{type:'touchEnd',touchPoints:[]});
   await p.waitForFunction(old=>document.querySelector('#tt-info h2').textContent!==old,{},beforeSwipe);
  }
  const expected=await p.$eval('#tt-go',e=>e.href);await p.click('#tt-go');await p.waitForFunction(v=>location.href.startsWith(v+'#tt='),{},expected);
  console.log('pass',w);await p.close();
 }}finally{await b.close();srv.close();}
})().catch(e=>{console.error(e);srv.close();process.exitCode=1});
