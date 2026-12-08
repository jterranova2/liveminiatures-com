const fs=require('node:fs'), path=require('node:path'), {createServer}=require('node:http'),assert=require('node:assert/strict');
const pp=require('C:/Users/jterr/Projects/Peaxy-EWR/node_modules/puppeteer-core');
const mime={'.js':'text/javascript','.css':'text/css','.html':'text/html','.webp':'image/webp','.png':'image/png','.woff2':'font/woff2'};
const root=path.resolve(process.argv[2]||'.'), baseline=path.resolve(process.argv[3]), out=process.argv[4];
const srv=createServer((q,r)=>{const u=new URL(q.url,'http://local'),file=path.join(u.searchParams.has('baseline')?baseline:root,u.pathname.replace(/\/$/,'/index.html'));r.setHeader('content-type',mime[path.extname(file)]||'application/octet-stream');fs.createReadStream(file).on('error',()=>{r.statusCode=404;r.end()}).pipe(r);});
(async()=>{
 await new Promise(r=>srv.listen(0,'127.0.0.1',r));const url='http://127.0.0.1:'+srv.address().port+'/';
 const b=await pp.launch({executablePath:'C:/Program Files/Google/Chrome/Application/chrome.exe',headless:true,args:['--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist']});
 try{
 let before;
 for(const [w,old] of [[960,true],[960,false],[1199,false],[390,false],[1440,false]]){
 const p=await b.newPage();await p.setViewport({width:w,height:911,hasTouch:w===390,isMobile:w===390});await p.emulateMediaFeatures([{name:'prefers-reduced-motion',value:'reduce'}]);
 await p.goto(url+(old?'?baseline':''),{waitUntil:'domcontentloaded'});await p.waitForSelector('#tt-c.on',{timeout:50000});
 const v=await p.evaluate(()=>{const r=s=>document.querySelector(s).getBoundingClientRect();const a=r('#tt-prev'),b=r('#tt-next'),rail=r('#tt-rail');return {excess:document.documentElement.scrollWidth-innerWidth,arrows:[a.left,b.right],arrowSpan:b.left-a.right,rows:[...document.querySelectorAll('#tt-rail .tt-thumb')].map(e=>e.getBoundingClientRect().top),railBottom:rail.bottom,creator:document.querySelector('.top a[href*=creator]')?.checkVisibility()};});
 console.log(w,old?'before':'after',JSON.stringify(v));
 assert.equal(v.excess,0);assert.ok(v.arrows[0]>=0&&v.arrows[1]<=w,'arrows clipped');
 if(old)before=v;
 else {
  assert.equal(v.creator,true);
  if(w===960){assert.equal(new Set(v.rows).size,2);assert.ok(v.railBottom<=before.railBottom-65);assert.ok(v.arrowSpan>before.arrowSpan+25);}
  if(w===1199)assert.equal(new Set(v.rows).size,2);
 }
 if(out&&(w===960))await p.screenshot({path:path.join(out,old?'split-before.png':'split-after.png')});
 if(!old&&w===960){await p.click('#tt-rail .tt-thumb:nth-child(4)');await p.waitForFunction(()=>document.querySelector('#tt-info h2')?.textContent==='New York Harbor');assert.match(await p.$eval('#tt-go',e=>e.href),/\/port\/$/);}
 await p.close();
 }
 }finally{await b.close();srv.close();}
})().catch(e=>{console.error(e);srv.close();process.exitCode=1});