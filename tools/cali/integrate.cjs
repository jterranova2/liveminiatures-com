const fs=require('node:fs'),path=require('node:path'),assert=require('node:assert/strict');
const read=p=>fs.readFileSync(p,'utf8').replace(/\r\n/g,'\n'), write=(p,s)=>fs.writeFileSync(p,s);
const build=process.argv[2], shot=process.argv[3], jpg=process.argv[4];
const mode=process.argv[5];
const route='cali', title='California', name='California Miniature';
const url='https://liveminiatures.com/cali/';
const desc='Explore California as a 3D terrain miniature, with a closer Bay Area view and links to the city miniatures.';
const alt='California’s coastline and mountains in a 3D terrain miniature.';
const old=read('sf/index.html'),header=old.match(/<nav class="lm-bar lm-cycle-header"[\s\S]*?<\/nav>/)[0];
function step(html,kind,slug,label){
 const re=new RegExp('<a class="lm-cycle-step" href="/[^"]+/" aria-label="'+kind+' miniature: [^"]+" title="'+kind+': [^"]+">');
 assert.match(html,re);return html.replace(re,()=>'<a class="lm-cycle-step" href="/'+slug+'/" aria-label="'+kind+' miniature: '+label+'" title="'+kind+': '+label+'">');
}
fs.mkdirSync(route,{recursive:true});
fs.mkdirSync('cali/vendor',{recursive:true});
const files=['index.html','model.js','model.css','height.bin','land.webp','vendor/three.module.js','vendor/three.core.js','vendor/OrbitControls.js','vendor/LICENSE.txt'];
for(const p of files)fs.copyFileSync(path.join(build,p),path.join(route,p));
const shared=old.split('\n').filter(l=>/\/assets\/(map-cycle|gallery-header|creator-menu)-/.test(l)).join('\n');
const nav=step(step(header.replaceAll('San Francisco',title),'Previous','bay-area','Bay Area'),'Next','ewr','Newark Airport');
const img='https://liveminiatures.com/media/og-cali.jpg';
const pageTitle='California 3D Miniature Map | Live Miniatures';
const tags=[
 '<link rel="canonical" href="'+url+'">',
 '<link rel="icon" href="/favicon.svg" type="image/svg+xml">',
 '<link rel="apple-touch-icon" href="/apple-touch-icon.png">',
 '<meta property="og:type" content="website"><meta property="og:site_name" content="Live Miniatures">',
 '<meta property="og:url" content="'+url+'"><meta property="og:title" content="'+pageTitle+'">',
 '<meta property="og:description" content="'+desc+'"><meta property="og:image" content="'+img+'">',
 '<meta property="og:image:width" content="1200"><meta property="og:image:height" content="630">',
 '<meta property="og:image:alt" content="'+alt+'">',
 '<meta name="twitter:card" content="summary_large_image"><meta name="twitter:image" content="'+img+'">',
 '<script type="application/ld+json">'+JSON.stringify({'@context':'https://schema.org','@type':'WebPage',url,name:pageTitle,description:desc,author:{'@type':'Person',name:'Justin Terranova'}})+'</script>',
 '<style>.lm-cycle-header{position:fixed;inset:0 0 auto;z-index:50;height:40px;margin:0}.lm-cali-page .lm-intro{position:absolute;width:1px;height:1px;clip-path:inset(50%);overflow:hidden;white-space:nowrap}.lm-map-expanded .lm-cycle-header{position:fixed}@media(min-width:641px){body.lm-cali-page #caption{top:48px}}</style>',
 shared,'<script src="/t.js" defer></script>'].join('\n');
let app=read(route+'/index.html').replace(/<meta name="robots"[^>]*>/,'').replace(/<title>[^<]*<\/title>/,'<title>'+pageTitle+'</title>')

 .replace(/\s*<link rel="icon" href="data:," \/>/,'')
 .replace('</head>',tags+'\n</head>')
 .replace('<body class="exhibit lm-cali-page">','<body class="exhibit lm-cali-page">\n'+nav+'\n<p class="lm-intro">'+desc+'</p>')
 .replace(/<a class="lm-home"[^>]*>[\s\S]*?<\/a>/,'').replace('San Francisco · what is being built','San Francisco permit snapshot; not a work schedule').replace('Construction permits</b><em class="tg pub">Public data','Construction permits</b><em class="tg pub">Public snapshot');
write(route+'/index.html',app.replaceAll('\r','').replace(/[ \t]+$/gm,'').trimEnd()+'\n');
if(mode==='route-only')process.exit(0);
assert.ok(fs.statSync(shot).size>1000&&fs.statSync(jpg).size>1000,'Actual review screenshots needed');
fs.copyFileSync(shot,'media/cali.webp');fs.copyFileSync(jpg,'media/og-cali.jpg');
const tile='<li><a class="tile city" href="cali/" data-key="cali" data-name="'+name+'" data-short="'+title+'" data-kind="State · California" data-tz="America/Los_Angeles" data-px="50"><div class="thumb"><img src="media/cali.webp" alt="'+alt+'" width="960" height="600" loading="lazy"></div><div class="cap"><div><div class="meta"><span>State · California</span><span class="live sim">Public preview</span></div><h3>'+name+'</h3><p>'+desc+'</p></div><span class="go">Open the model</span></div></a></li>';
let home=read('index.html');
const sec=home.match(/<section id="collection"[\s\S]*?<\/section>/)[0];
assert.ok(!sec.includes('href="cali/"'));
home=home.replace(sec,()=>sec.replace(/<\/ul>(?=[\s\S]*<\/section>$)/,tile+'\n</ul>'));
assert.ok(home.includes(tile));write('index.html',home);
write('bay-area/index.html',step(read('bay-area/index.html'),'Next',route,title));
write('ewr/index.html',step(read('ewr/index.html'),'Previous',route,title));
let lab=read('lab/index.html');assert.ok(!lab.includes('id="cali"'));const close=lab.lastIndexOf('</article>')+10;
lab=lab.slice(0,close)+'\n<article class="card" id="cali"><div class="shot"><img src="../media/cali.webp" alt="'+alt+'" loading="lazy"></div><div class="body"><span class="st">Public preview</span><h2>'+name+'</h2><p>'+desc+'</p><div class="meta"><span>Updated Dec 8, 2026</span><a href="../cali/">Open</a></div></div></article>'+lab.slice(close);
write('lab/index.html',lab);
const xml=read('sitemap.xml');write('sitemap.xml',xml.replace('</urlset>','  <url><loc>'+url+'</loc><lastmod>2026-12-08</lastmod><image:image><image:loc>'+img+'</image:loc></image:image></url>\n</urlset>'));
