const assert=require('node:assert/strict'),fs=require('node:fs'),path=require('node:path'),http=require('node:http');
const pp=require(process.env.PUPPETEER||'C:/Users/jterr/Projects/Peaxy-EWR/node_modules/puppeteer-core');
const src=process.argv[2]||'.',live=src.startsWith('https:'),root=path.resolve(src);
const mime={'.html':'text/html','.js':'text/javascript','.css':'text/css','.webp':'image/webp','.svg':'image/svg+xml'};
const server=http.createServer((req,res)=>{const u=new URL(req.url,'http://localhost'),file=path.join(root,u.pathname.replace(/\/$/,'/index.html'));res.setHeader('content-type',mime[path.extname(file)]||'application/octet-stream');fs.createReadStream(file).on('error',()=>{res.statusCode=404;res.end()}).pipe(res)});
(async()=>{
if(!live)await new Promise(r=>server.listen(0,'127.0.0.1',r));
const base=live?src.replace(/\/$/,''):'http://127.0.0.1:'+server.address().port;
const b=await pp.launch({executablePath:process.env.CHROME||'C:/Program Files/Google/Chrome/Application/chrome.exe',args:['--disable-webgl']});
try{
 for(const [slug,w] of [['',320],['',960],['ewr/',390],['sjc/',320],['sf/',390],['port/',1440]]){
 const p=await b.newPage();
 await p.setViewport({width:w,height:850,hasTouch:w<=400,isMobile:w<=400});
 await p.setRequestInterception(true);p.on('request',r=>r.isNavigationRequest()&&r.frame()!==p.mainFrame()?r.abort():r.continue());
 const url=base+'/'+slug+(live?'?creatorcheck='+Date.now():'');
 await p.goto(url,{waitUntil:'domcontentloaded'});await p.waitForSelector('.lm-creator-menu summary',{visible:true});
 assert.equal(await p.$eval('.lm-creator-menu',e=>e.open),false);
 const activate=s=>w<=400?p.tap(s):p.click(s);
 await activate('.lm-creator-menu summary');
 assert.equal(p.url(),url);
 const visible=await p.$eval('.lm-creator-panel a',e=>{const r=e.getBoundingClientRect(),hit=document.elementFromPoint(r.x+r.width/2,r.y+r.height/2);return {label:e.textContent,href:e.getAttribute('href'),left:r.left,right:r.right,tap:r.height,hit:hit===e||e.contains(hit)}});
 assert.equal(visible.label,'Traffic');assert.equal(visible.href,'/creator/#traffic');assert.ok(visible.left>=0&&visible.right<=w&&visible.tap>=44&&visible.hit,JSON.stringify(visible));
 await p.keyboard.press('Escape');
 assert.equal(await p.$eval('.lm-creator-menu',e=>!e.open&&e.querySelector('summary')===document.activeElement),true);
 await p.keyboard.press('Enter');await p.keyboard.press('Tab');
 assert.equal(await p.$eval('.lm-creator-panel a',e=>e===document.activeElement),true);
 await p.$eval(slug?'.lm-cycle-home':'.top .brand',e=>e.dispatchEvent(new PointerEvent('pointerdown',{bubbles:true})));
 assert.equal(await p.$eval('.lm-creator-menu',e=>e.open),false);
 await activate('.lm-creator-menu summary');
 if(!slug&&w===960){await p.click('.lm-creator-panel a');await p.waitForFunction(()=>location.pathname==='/admin/'&&location.hash==='#traffic');await p.waitForSelector('#google',{visible:true,timeout:15000});}
 console.log(slug||'home',w,'dropdown verified');await p.close();
 }
}finally{await b.close();if(!live)server.close();}
})().catch(e=>{console.error(e);server.close();process.exitCode=1;});