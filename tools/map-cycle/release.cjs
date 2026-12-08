const fs=require('node:fs'),path=require('node:path'),crypto=require('node:crypto');
const [gallery,portfolio]=process.argv.slice(2);
if(!gallery||!portfolio)throw Error('Pass both release roots');
const read=f=>fs.readFileSync(f,'utf8').replace(/\r\n/g,'\n');
const css=read(path.join(__dirname,'map-cycle.css'));
const name='map-cycle-'+crypto.createHash('sha256').update(css).digest('hex').slice(0,12)+'.css';
const maps={
  ewr:['Newark Liberty · EWR','Newark · EWR','Newark Airport'],
  sf:['San Francisco','San Francisco','The City of San Francisco'],
  sjc:['San José · SJC','San José · SJC','San Jose Airport'],
  port:['New York Harbor','New York Harbor','New York Harbor']
};
const order=[...read(path.join(gallery,'index.html')).matchAll(/class="tile [^"]*" href="([a-z]+)\/" data-key=/g)].map(m=>m[1]).filter(slug=>slug in maps);
if(order.length!==4||new Set(order).size!==4)throw Error('Expected four collection exhibits');
function arrow(dir,slug,base){
  const d=dir<0?'Previous':'Next',svg=dir<0?'M11 4 6 8l5 4':'m6 4 5 4-5 4';
  return '<a class="lm-cycle-step" href="'+base+slug+'/" aria-label="'+d+' miniature: '+maps[slug][2]+'" title="'+d+': '+maps[slug][2]+'"><svg width="17" height="17" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="'+svg+'"/></svg></a>';
}
const home=base=>'<a class="lm-cycle-home" href="'+base+'" aria-label="Live Miniatures home"><span class="lm-cycle-icon" aria-hidden="true">◆</span><span class="lm-cycle-brand" aria-hidden="true">Live Miniatures</span><strong>Home</strong></a>';
function create(slug,base,full,standalone){
  const i=order.indexOf(slug),[label,short]=maps[slug],tag=slug==='ewr'&&!standalone||slug==='sjc'?'h1':'p';
  const open=standalone?'<nav id="ewr-site-head" class="lm-cycle-header" aria-label="Live Miniatures site">':'<nav class="'+(slug==='ewr'||slug==='sjc'?'bar':'lm-bar')+' lm-cycle-header" aria-label="Live Miniatures site">';
  const title='<'+tag+' class="lm-cycle-title" aria-current="page" aria-label="'+label+'"><span class="lm-cycle-long" aria-hidden="true">'+label+'</span><span class="lm-cycle-short" aria-hidden="true">'+short+'</span></'+tag+'>';
  return open+home(base)+'<div class="lm-cycle-middle">'+arrow(-1,order[(i+3)%4],base)+title+arrow(1,order[(i+1)%4],base)+'</div>'+full+'</nav>';
}
function patch(f,rx,nav,href){
  let html=read(f);
  if([...html.matchAll(new RegExp(rx.source,'g'))].length!==1||html.split('</head>').length!==2)throw Error('Unexpected nav anchor '+f);
  html=html.replace(rx,()=>nav).replace('</head>','  <link rel="stylesheet" href="'+href+'">\n</head>');
  fs.writeFileSync(f,html);
}
fs.writeFileSync(path.join(gallery,'assets',name),css);fs.writeFileSync(path.join(portfolio,'ewr/assets',name),css);
for(const slug of order){
  const full=slug==='sjc'||slug==='ewr'?'<a class="lm-cycle-full" href="https://www.justinterranova.com/'+slug+'/" target="_top">Full screen</a>':'<button class="lm-fs lm-cycle-full" type="button" hidden>Full screen</button>';
  patch(path.join(gallery,slug,'index.html'),/<nav class="(?:lm-bar|bar)" aria-label="Site">[\s\S]*?<\/nav>/,create(slug,'/',full,false),'../assets/'+name);
}
patch(path.join(portfolio,'ewr/index.html'),/<nav id="ewr-site-head" aria-label="Live Miniatures site">[\s\S]*?<\/nav>/,create('ewr','https://liveminiatures.com/','',true),'./assets/'+name);
console.log(name,order.join(' > '));