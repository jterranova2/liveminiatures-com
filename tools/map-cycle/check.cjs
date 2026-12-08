const pp=require('C:/Users/jterr/Projects/Peaxy-EWR/node_modules/puppeteer-core');
const assert=require('node:assert/strict'),fs=require('node:fs'),path=require('node:path'),{createServer}=require('node:http');
const [gallery,portfolio]=process.argv.slice(2),live=process.argv.includes('--live');
const srv=createServer((q,res)=>{
 const u=new URL(q.url,'http://local'),raw=u.pathname,m=raw.startsWith('/portfolio/'),leaf=(m?raw.slice('/portfolio'.length):raw).replace(/\/$/,'/index.html');
 const f=path.join(m?portfolio:gallery,leaf);
 res.setHeader('content-type',f.endsWith('.html')?'text/html':f.endsWith('.css')?'text/css':'application/octet-stream');
 if(f.endsWith('.html')&&fs.existsSync(f)){res.end(fs.readFileSync(f,'utf8').replace(/https:\/\/www\.justinterranova\.com\//g,'/portfolio/').replace(/https:\/\/liveminiatures\.com\//g,'/'));return;}
 fs.createReadStream(f).on('error',()=>{res.statusCode=404;res.end()}).pipe(res);
});
(async()=>{if(!live)await new Promise(r=>srv.listen(0,'127.0.0.1',r));const base=live?'https://liveminiatures.com':'http://127.0.0.1:'+srv.address().port;
const b=await pp.launch({executablePath:'C:/Program Files/Google/Chrome/Application/chrome.exe',headless:true});
try{for(const w of [1440,390,320]){
 const p=await b.newPage();await p.setViewport({width:w,height:800,isMobile:w<600,hasTouch:w<600});
 await p.setRequestInterception(true);p.on('request',r=>['stylesheet','document'].includes(r.resourceType())?r.continue():r.abort());
 const checks=async(pathname)=>{
   assert.equal(new URL(p.url()).pathname,pathname);
   const nav=await p.$eval('nav.lm-cycle-header',n=>{
     const b=n.getBoundingClientRect(),rs=[...n.querySelectorAll('a,button,.lm-cycle-title')].filter(e=>e.checkVisibility()).map(e=>[e.textContent.trim(),e.getBoundingClientRect().toJSON()]);return {b:b.toJSON(),rs,home:n.querySelector('.lm-cycle-home strong').textContent,viewport:innerWidth,title:n.querySelector('.lm-cycle-title').getAttribute('aria-label')};
   });
   assert.equal(nav.home,'Home');assert.ok(nav.b.height>=39);assert.ok(nav.rs.every(([,r])=>r.width>0&&r.left>=0&&r.right<=nav.viewport+1),JSON.stringify(nav));
   const hit=await p.$$eval('.lm-cycle-step',es=>es.every(e=>{const r=e.getBoundingClientRect(),a=document.elementFromPoint(r.x+r.width/2,r.y+r.height/2);return e===a||e.contains(a);}));
   assert.ok(hit);return nav.title;
 };
 const start=live?'https://www.justinterranova.com/ewr/':base+'/portfolio/ewr/';
 const go=async(selector)=>{await Promise.all([p.waitForNavigation({waitUntil:'domcontentloaded'}),p.click(selector)]);};
 await p.goto(base+'/ewr/?cycle='+Date.now(),{waitUntil:'domcontentloaded'});await checks('/ewr/');
 for(const path of ['/sf/','/sjc/','/port/','/ewr/']){await go('.lm-cycle-step:last-child');await checks(path);}
 await go('.lm-cycle-step:first-child');await checks('/port/');
 await p.goto(start+'?cycle='+Date.now(),{waitUntil:'domcontentloaded'});await checks(live?'/ewr/':'/portfolio/ewr/');
 await go('.lm-cycle-home');assert.equal(new URL(p.url()).pathname,'/');
 console.log(w,'Home, wrap-around arrows, all four maps and standalone Newark verified');await p.close();
}}finally{await b.close();if(!live)srv.close()}})().catch(e=>{console.error(e);srv.close();process.exitCode=1;});