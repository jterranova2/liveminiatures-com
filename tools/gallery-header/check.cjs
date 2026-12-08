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
  {
   const p=await browser.newPage(), requests=[];
   p.on('request', r=>requests.push(r.url()));
   await p.setViewport({width:320,height:740,isMobile:true,hasTouch:true});
   await p.goto(base+'/',{waitUntil:'domcontentloaded'});
   await p.waitForSelector('.top .lm-header-creator',{visible:true});
   assert.equal(await p.$eval('.top .lm-header-creator',e=>e.getAttribute('href')),'/creator/#traffic');
   const home=await p.$eval('.top .bar',e=>{
    const a=e.querySelector('.brand').getBoundingClientRect(),n=e.querySelector('nav').getBoundingClientRect();
    return [a.right,n.left,n.right,e.getBoundingClientRect().right,e.scrollWidth,e.clientWidth];
   });
   assert.ok(home[0]<=home[1]&&home[2]<=home[3]&&home[4]<=home[5],JSON.stringify(home));
   assert.ok(!requests.some(u=>u.includes('/admin/supabase-')));
   await p.tap('.top .lm-header-creator');
   await p.waitForFunction(()=>location.pathname==='/admin/'&&location.hash==='#traffic');
   await p.waitForSelector('#google',{visible:true,timeout:20000});
   console.log('Homepage Creator is visible signed out at 320px and leads to the protected Traffic sign-in');
   await p.close();
  }
  if(process.argv.includes('--entry-only'))return;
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
   assert.equal(await page.$eval('.lm-header-creator',e=>!e.hidden&&e.getAttribute('href')==='/creator/#traffic'),true);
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