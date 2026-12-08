const fs=require('node:fs'),path=require('node:path'),assert=require('node:assert/strict');
const read=p=>fs.readFileSync(p,'utf8').replace(/\r\n/g,'\n'), write=(p,s)=>fs.writeFileSync(p,s);
const build=process.argv[2], shot=process.argv[3], jpg=process.argv[4];
const mode=process.argv[5];
const route='sacramento', title='Sacramento', name='Sacramento Miniature';
const url='https://liveminiatures.com/sacramento/';
const desc='Explore downtown Sacramento in 3D, with a Construction view for scheduled Caltrans highway closures and city excavation restrictions.';
const alt='Downtown Sacramento in miniature, with the State Capitol, skyline and river.';
const old=read('sf/index.html'),header=old.match(/<nav class="lm-bar lm-cycle-header"[\s\S]*?<\/nav>/)[0];
function step(html,kind,slug,label){
 const re=new RegExp('<a class="lm-cycle-step" href="/[^"]+/" aria-label="'+kind+' miniature: [^"]+" title="'+kind+': [^"]+">');
 assert.match(html,re);return html.replace(re,()=>'<a class="lm-cycle-step" href="/'+slug+'/" aria-label="'+kind+' miniature: '+label+'" title="'+kind+': '+label+'">');
}
fs.mkdirSync(route,{recursive:true});
for(const p of ['assets','index.html'])fs.cpSync(path.join(build,p),path.join(route,p),{recursive:true,force:true});
const shared=old.split('\n').filter(l=>/\/assets\/(map-cycle|gallery-header|creator-menu)-/.test(l)).join('\n');
const nav=step(step(header.replaceAll('San Francisco',title),'Previous','port','New York Harbor'),'Next','ewr','Newark Airport');
const img='https://liveminiatures.com/media/og-sacramento.jpg';
const pageTitle='Sacramento 3D Miniature Map | Live Miniatures';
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
 '<style>.lm-cycle-header{position:fixed;inset:0 0 auto;z-index:50;height:40px;margin:0}.lm-sac-page .lm-intro{position:absolute;width:1px;height:1px;clip-path:inset(50%);overflow:hidden;white-space:nowrap}.lm-map-expanded .lm-cycle-header{position:fixed}</style>',
 shared,'<script src="/t.js" defer></script>'].join('\n');
let app=read(route+'/index.html').replace(/<title>[^<]*<\/title>/,'<title>'+pageTitle+'</title>')
 .replace(/<meta name="description"[^>]*>/,'<meta name="description" content="'+desc+'">')
 .replace(/\s*<link rel="icon" href="data:," \/>/,'')
 .replace('</head>',tags+'\n</head>')
 .replace('<body class="exhibit">','<body class="exhibit lm-sac-page">\n'+nav+'\n<p class="lm-intro">'+desc+'</p>')
 .replace(/<a id="lm-way-home"[^>]*>[\s\S]*?<\/a>/,'');
write(route+'/index.html',app.replaceAll('\r','').replace(/[ \t]+$/gm,'').trimEnd()+'\n');
if(mode==='route-only')process.exit(0);
assert.ok(fs.statSync(shot).size>1000&&fs.statSync(jpg).size>1000,'Actual review screenshots needed');
fs.copyFileSync(shot,'media/sacramento.webp');fs.copyFileSync(jpg,'media/og-sacramento.jpg');
const tile='<li><a class="tile city" href="sacramento/" data-key="sacramento" data-name="'+name+'" data-short="'+title+'" data-kind="City · California" data-tz="America/Los_Angeles" data-px="50"><div class="thumb"><img src="media/sacramento.webp" alt="'+alt+'" width="960" height="600" loading="lazy"></div><div class="cap"><div><div class="meta"><span>City · California</span><span class="live sim">City model</span></div><h3>'+name+'</h3><p>'+desc+'</p></div><span class="go">Open the model</span></div></a></li>';
let home=read('index.html');
const sec=home.match(/<section id="collection"[\s\S]*?<\/section>/)[0];
assert.ok(!sec.includes('href="sacramento/"'));
home=home.replace(sec,()=>sec.replace(/<\/ul>(?=[\s\S]*<\/section>$)/,tile+'\n</ul>'));
assert.ok(home.includes(tile));write('index.html',home);
write('port/index.html',step(read('port/index.html'),'Next',route,title));
write('ewr/index.html',step(read('ewr/index.html'),'Previous',route,title));
let lab=read('lab/index.html');assert.ok(!lab.includes('id="sacramento"'));const close=lab.lastIndexOf('</article>')+10;
lab=lab.slice(0,close)+'\n<article class="card" id="sacramento"><div class="shot"><img src="../media/sacramento.webp" alt="'+alt+'" loading="lazy"></div><div class="body"><span class="st">City model</span><h2>'+name+'</h2><p>'+desc+'</p><div class="meta"><span>Updated Dec 8, 2026</span><a href="../sacramento/">Open</a></div></div></article>'+lab.slice(close);
write('lab/index.html',lab);
const xml=read('sitemap.xml');write('sitemap.xml',xml.replace('</urlset>','  <url><loc>'+url+'</loc><lastmod>2026-12-08</lastmod><image:image><image:loc>'+img+'</image:loc></image:image></url>\n</urlset>'));
