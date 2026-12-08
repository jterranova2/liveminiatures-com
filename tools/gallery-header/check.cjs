const assert=require('node:assert/strict'),fs=require('node:fs'),path=require('node:path'),http=require('node:http');
const pp=require(process.env.PUPPETEER||'C:/Users/jterr/Projects/Peaxy-EWR/node_modules/puppeteer-core');
const root=path.resolve(process.argv[2]||process.cwd()), shots=process.argv[3];
const mime={'.html':'text/html','.js':'text/javascript','.css':'text/css','.json':'application/json','.png':'image/png','.webp':'image/webp','.woff2':'font/woff2'};
const serve=http.createServer((q,s)=>{
 const f=path.join(root,new URL(q.url,'http://localhost').pathname.replace(/\/$/,'/index.html'));
 if(!fs.statSync(f,{throwIfNoEntry:false})?.isFile())return s.writeHead(404).end();
 s.setHeader('content-type',mime[path.extname(f)]||'application/octet-stream');
 fs.createReadStream(f).pipe(s);
});
(async()=>{
 await new Promise(r=>serve.listen(0,'127.0.0.1',r));
 const base='http://127.0.0.1:'+serve.address().port;
 const browser=await pp.launch({executablePath:process.env.CHROME||'C:/Program Files/Google/Chrome/Application/chrome.exe',args:['--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist']});
 try{
  for(const auth of ['visitor','not-admin','admin']){
   const page=await browser.newPage();
   let loads=0,apiCalls=0;
   await page.setRequestInterception(true);
   page.on('request',req=>{
    if(req.url().endsWith('/admin/supabase-2.118.0.js')){
     loads++;return req.respond({contentType:'text/javascript',body:'window.supabase={createClient(){return{auth:{getSession:async()=>({data:{session:{user:{is_anonymous:false}}}})},rpc:async name=>{window.adminChecks??=[]; window.adminChecks.push(name);return{data:'+(auth==='admin')+'}}}}};'});
    }
    if(req.url().includes('supabase.co'))apiCalls++;
    if(req.url().includes('justinterranova.com/sjc/'))return req.respond({contentType:'text/html',body:'<!doctype html><title>Airport embed test</title>'});
    return req.continue();
   });
   await page.setViewport({width:320,height:740,isMobile:true,hasTouch:true});
   await page.evaluateOnNewDocument(auth=>{if(auth==='visitor')localStorage.removeItem('lm-admin-auth');else localStorage.setItem('lm-admin-auth','{"test":true}');},auth);
   await page.goto(base+'/sjc/',{waitUntil:'domcontentloaded'});
   await page.waitForSelector('.lm-cycle-full',{visible:true});
   if(auth!=='visitor')await page.waitForFunction(()=>window.adminChecks?.length===1);
   assert.equal(await page.$eval('.lm-header-creator',e=>e.hidden),auth!=='admin');
   assert.equal(loads,auth==='visitor'?0:1);
   assert.deepEqual(await page.evaluate(()=>window.adminChecks||[]),auth==='visitor'?[]:['am_i_admin']);
   // Counting telemetry is unrelated; no private/dashboard API requests are sent by the header.
   assert.ok(apiCalls<=1);
   if(auth==='admin'){
    const edges=await page.$eval('.lm-cycle-header',e=>[...e.querySelectorAll('a,button,.lm-cycle-title')].filter(x=>!x.hidden).map(x=>{const r=x.getBoundingClientRect();return [r.left,r.right,r.width]}));
    assert.ok(edges.every(([l,r,w])=>l>=0&&r<=320&&w>0),JSON.stringify(edges));
    assert.equal(await page.$eval('.lm-header-creator',e=>e.getAttribute('href')),'/creator/#traffic');
    await page.evaluate(()=>{localStorage.removeItem('lm-admin-auth');dispatchEvent(new StorageEvent('storage',{key:'lm-admin-auth'}));});
    assert.equal(await page.$eval('.lm-header-creator',e=>e.hidden),true);
   }
   await page.close();
  }
  for(const [slug,w] of [['sjc',320],['ewr',390],['sf',390],['port',1440],['sjc',1440]]){
   const page=await browser.newPage();
   await page.setViewport({width:w,height:w<600?844:900,isMobile:w<600,hasTouch:w<600});
   await page.emulateMediaFeatures([{name:'prefers-reduced-motion',value:'reduce'}]);
   await page.goto(base+'/'+slug+'/',{waitUntil:'domcontentloaded'});
   await page.waitForSelector('.lm-cycle-full',{visible:true});
   if(slug==='ewr'||slug==='sjc'){
    const frame=await page.waitForFrame(frame=>frame.url().startsWith('https://www.justinterranova.com/'+slug+'/'));
    await frame.waitForSelector('body.ready',{timeout:45000});
   }else if(slug==='sf')await page.waitForFunction(()=>document.body.dataset.zoom,{timeout:45000});
   else await page.waitForSelector('body.ready',{timeout:45000});
   const stats=await page.$eval('.lm-cycle-header',e=>{
    const nav=e.getBoundingClientRect();
    return {nav:nav.height,edges:[...e.querySelectorAll('a,button')].filter(x=>!x.hidden).map(x=>[x.getBoundingClientRect().left,x.getBoundingClientRect().right]),icons:e.querySelectorAll('.lm-cycle-home svg').length};
   });
   assert.equal(stats.nav,40);
   assert.equal(stats.icons,2);
   assert.ok(stats.edges.every(([l,r])=>l>=0&&r<=w));
   assert.equal(await page.$eval('.lm-cycle-home',e=>e.getAttribute('href')),'/');
   assert.equal(await page.$$eval('.lm-cycle-step',es=>es.length),2);
   if(w<600){
    await page.evaluate(()=>{document.documentElement.requestFullscreen=()=>Promise.reject(Error('test fallback'));});
    const before=await page.$eval('.lm-cycle-full',e=>e.getAttribute('aria-pressed'));
    assert.equal(before,'false');
    const map=await page.$('.lm-embedded-map');
    const original=map?await map.evaluate(e=>[e.src,e.getBoundingClientRect().height]):null;
    await page.tap('.lm-cycle-full');
    await page.waitForFunction(()=>document.documentElement.classList.contains('lm-map-expanded'));
    assert.equal(page.url(),base+'/'+slug+'/');
    assert.equal(await page.$eval('.lm-cycle-full',e=>e.getAttribute('aria-label')),'Exit full screen');
    if(original){const after=await map.evaluate(e=>[e.src,e.getBoundingClientRect().height]);assert.equal(after[0],original[0]);assert.ok(after[1]>=original[1]+42);}
    if(shots){fs.mkdirSync(shots,{recursive:true});await page.screenshot({path:path.join(shots,slug+'-'+w+'.png')});}
    await page.keyboard.press('Escape');
    await page.waitForFunction(()=>!document.documentElement.classList.contains('lm-map-expanded'));
    assert.equal(await page.$eval('.lm-cycle-full',e=>e.getAttribute('aria-pressed')),'false');
   }else{
    await page.click('.lm-cycle-full');
    await page.waitForFunction(()=>document.fullscreenElement===document.documentElement);
    assert.equal(page.url(),base+'/'+slug+'/');
    await page.click('.lm-cycle-full');
    await page.waitForFunction(()=>!document.fullscreenElement);
    assert.equal(await page.$eval('.lm-cycle-full',e=>e.getAttribute('aria-pressed')),'false');
    if(shots){fs.mkdirSync(shots,{recursive:true});await page.screenshot({path:path.join(shots,slug+'-'+w+'.png')});}
   }
   console.log(slug,w,'header and same-page fullscreen OK');
   await page.close();
  }
 }finally{await browser.close();serve.close()}
})().catch(error=>{console.error(error);serve.close();process.exitCode=1});