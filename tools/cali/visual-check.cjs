/* Fixed California visual checks. Run with node tools/cali/visual-check.cjs [checkout] [output].
   Set PUPPETEER_CORE and CHROME_PATH if your checkout does not include Chromium. */
const fs=require('node:fs'),path=require('node:path'),http=require('node:http'),assert=require('node:assert/strict');
const pp=require(process.env.PUPPETEER_CORE||'puppeteer-core');
const root=path.resolve(process.argv[2]||'.'),out=path.resolve(process.argv[3]||'cali-visual-check');
fs.mkdirSync(out,{recursive:true});
const types={'.html':'text/html','.js':'application/javascript','.css':'text/css','.json':'application/json','.webp':'image/webp','.png':'image/png','.jpg':'image/jpeg','.bin':'application/octet-stream'};
const server=http.createServer((q,r)=>{try{const url=new URL(q.url,'http://localhost');const p=path.resolve(root,'.'+url.pathname);if(!p.startsWith(root+path.sep))throw Error('path');const f=fs.statSync(p).isDirectory()?path.join(p,'index.html'):p;r.setHeader('Content-Type',types[path.extname(f)]||'application/octet-stream');fs.createReadStream(f).pipe(r);}catch{r.writeHead(404).end();}});
const weather=(cloud=false)=>Array.from({length:24},(_,i)=>({current:{temperature_2m:i<5?56:61,cloud_cover:cloud?(i<17?90:35):0,precipitation:0,snowfall:0,wind_speed_10m:8,wind_direction_10m:285,time:'2026-12-10T12:00'}}));
const date='2026-12-10T20:00:00Z';
(async()=>{
 await new Promise(r=>server.listen(0,'127.0.0.1',r));const base='http://127.0.0.1:'+server.address().port;
 const cfg={headless:true,args:['--mute-audio','--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist']};
 if(process.env.CHROME_PATH)cfg.executablePath=process.env.CHROME_PATH;
 const browser=await pp.launch(cfg);
 try {
  for(const [w,h] of [[1440,900],[390,844]]){
   const p=await browser.newPage(), errors=[];
   p.on('pageerror',e=>errors.push(e.message));
   await p.setViewport({width:w,height:h,deviceScaleFactor:1,isMobile:w===390,hasTouch:w===390});
   await p.emulateMediaFeatures([{name:'prefers-reduced-motion',value:'reduce'}]);
   await p.evaluateOnNewDocument(when=>{const R=window.Date;window.Date=class extends R{constructor(...a){super(...(a.length?a:[when]));}static now(){return new R(when).valueOf();}}},date);
   let fixture='clear';
   await p.setRequestInterception(true);
   p.on('request',r=>{
     const u=r.url();
     if(u.includes('api.open-meteo.com')) return r.respond({status:200,contentType:'application/json',headers:{'access-control-allow-origin':'*'},body:JSON.stringify(weather(fixture==='cloud'))});
     if(u.startsWith(base))return r.continue();
     return r.abort();
   });
   for(const [region,time,sky,wx] of [['state','1200','day','clear'],['state','2100','night','cloud'],['norcal','1200','day','clear'],['norcal','2100','night','cloud'],['bay','1200','day','clear'],['sacramento','1200','day','clear']]){
     if(region==='sacramento'&&process.env.CALI_BASELINE==='1')continue;
     await p.evaluate(()=>sessionStorage.clear()).catch(()=>{});
     fixture=wx;
     await p.goto(base+'/cali/?preset='+region+'&time='+time,{waitUntil:'domcontentloaded',timeout:45000});
     await p.waitForFunction(()=>window.__calUnified&&document.querySelector('#cal-weather-badge')?.textContent.includes('Open-Meteo'),{timeout:40000});
     assert.equal(await p.evaluate(()=>document.body.dataset.sky),sky);
     assert.equal(await p.evaluate(()=>window.__calUnified.preset()),region);
     assert.equal(await p.$eval('#cal-layers [data-layer=alertCameras]',e=>e.checked),false);
     const toolbar=await p.$eval('#cal-tools',e=>[e.getBoundingClientRect().left,e.getBoundingClientRect().right,innerWidth]);
     assert.ok(toolbar[0]>=-1&&toolbar[1]<=toolbar[2]+1,'toolbar overflow '+toolbar);
     if(region==='sacramento'){await p.waitForFunction(()=>window.__calUnified.statewideCitiesMetrics?.()?.sacVisible??window.__calUnified.cityMetrics?.()?.sacVisible??Boolean(document.querySelector('[data-cal=sacramento][aria-pressed=true]')),{timeout:10000});}
     await p.evaluate(()=>new Promise(r=>requestAnimationFrame(()=>requestAnimationFrame(r))));
     await p.screenshot({path:path.join(out,w+'-'+region+'-'+time+'-'+wx+'.png')});
     console.log(w+' '+region+' '+time+' '+wx);
   }
   assert.deepEqual(errors,[]);
   await p.close();
  }
 }finally{await browser.close();server.close();}
})().catch(e=>{console.error(e);server.close();process.exitCode=1;});
