const fs=require('node:fs'),path=require('node:path'),http=require('node:http'),assert=require('node:assert/strict');
const pp=require(process.env.PUPPETEER_CORE || 'puppeteer-core');
const root=path.resolve(process.argv[2]||'.');
const stub = (admin) => {
  let buckets=0;
  window.supabase={createClient(){return {
    auth:{getSession:async()=>({data:{session:{user:{id:'fixture'}}}})},
    rpc:async(name)=>{if(name!=='am_i_admin')throw Error('unexpected rpc');return {data:admin}},
    storage:{from(){ buckets++; window.fixtureBuckets=buckets; return {
      list:async()=>({data:['early-test','polish-test','above-test','not-rated'].map(name=>({name}))}),
      download:async(name)=>({data:new Blob([JSON.stringify({
        '_status.json':{drafts:{'early-test':{stage:'Early'},'polish-test':{stage:'Polishing',status:"Scored 6 of 10 vs Newark's 9."},'above-test':{progress:82}}},
        'above-test/draft.json':{title:'Closest first'},'early-test/draft.json':{title:'Early example'},
        'polish-test/draft.json':{title:'Reviewed example'},'not-rated/draft.json':{title:'Unrated example'}
      }[name]||{})])}),
      createSignedUrls:async()=>{ throw Error('submenu must not fetch signed thumbnails'); }
    }}}
  }}};
};
const server=http.createServer((q,r)=>{
  const url=new URL(q.url,'http://local');
  const name=url.pathname.replace(/\/$/,'/index.html');
  const f=path.join(root,name);
  try{
    if(!f.startsWith(root+path.sep))throw Error('outside');
    r.setHeader('Content-Type',({'.html':'text/html','.js':'application/javascript','.css':'text/css'})[path.extname(f)]||'application/octet-stream');
    r.end(fs.readFileSync(f));
  }catch{r.statusCode=404;r.end();}
});
(async()=>{
 await new Promise(resolve=>server.listen(0,'127.0.0.1',resolve));
 const base='http://127.0.0.1:'+server.address().port;
 const browser=await pp.launch({executablePath:process.env.CHROME_PATH||undefined,args:['--disable-webgl']});
 try {
  for (const [route,width,role] of [['/',1440,'admin'],['/',320,'admin'],['/ewr/',390,'admin'],['/sf/',960,'admin'],['/sjc/',390,'admin'],['/port/',390,'admin'],['/',390,'visitor'],['/',390,'nonadmin']]) {
   const ctx=await browser.createBrowserContext(), page=await ctx.newPage();
   await page.setViewport({width,height:690,isMobile:width<=390,hasTouch:width<=390,deviceScaleFactor:1});
   await page.setRequestInterception(true);page.on('request',r=>r.url().startsWith(base)&&(!r.isNavigationRequest()||r.frame()===page.mainFrame())?r.continue():r.abort());
   if(role!=='visitor'){
    await page.evaluateOnNewDocument(()=>localStorage.setItem('lm-admin-auth','fixture'));
    await page.evaluateOnNewDocument(stub,role==='admin');
   }
   const script=page.waitForResponse(r=>/creator-menu-[a-f0-9]+\.js$/.test(r.url())&&r.ok());
   await page.goto(base+route,{waitUntil:'domcontentloaded'});
   await script;
   const trigger='.lm-creator-menu > summary', child='.lm-in-progress > summary';
   assert.equal(await page.$eval('.lm-creator-panel > a',a=>a.textContent),'Traffic');
   assert.equal(await page.$('#drafts'),null);
   const activate = selector => width <= 390 ? page.tap(selector) : page.click(selector);
   await activate(trigger); await page.waitForSelector(child,{visible:true}); await activate(child);
   if(role==='admin'){
    await page.waitForSelector('.lm-progress-row');
    const rows=await page.$$eval('.lm-progress-row',a=>a.map(e=>[e.firstElementChild.textContent,e.lastElementChild.textContent,e.getAttribute('href')]));
    assert.deepEqual(rows,[['Closest first','82%','/drafts/?open=above-test'],['Reviewed example','67%','/drafts/?open=polish-test'],['Early example','20%','/drafts/?open=early-test'],['Unrated example','Not rated','/drafts/?open=not-rated']]);
    const box=await page.$eval('.lm-creator-panel',e=>{const r=e.getBoundingClientRect();return [r.left,r.right,innerWidth]});
    assert.ok(box[0]>=0 && box[1]<=box[2]+1,'panel clips: '+box);
    await page.keyboard.press('Escape');
    assert.equal(await page.$eval('.lm-in-progress',e=>e.open),false);
    assert.equal(await page.$eval('.lm-creator-menu',e=>e.open),true);
    await page.keyboard.press('Escape');
    assert.equal(await page.$eval('.lm-creator-menu',e=>e.open),false);
   }else{
    await page.waitForFunction(()=>document.querySelector('.lm-progress-note')?.textContent.includes('Sign in'));
    assert.equal(await page.$('.lm-progress-row'),null);
    assert.equal(await page.evaluate(()=>window.fixtureBuckets),undefined);
   }
   console.log('pass',route,width,role);
   await ctx.close();
  }
 }finally{await browser.close();}
})().catch(e=>{console.error(e);process.exitCode=1}).finally(()=>server.close());
