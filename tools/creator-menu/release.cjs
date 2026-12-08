const fs=require('node:fs'),path=require('node:path'),crypto=require('node:crypto');
const root=path.resolve(process.argv[2]||'.');
function asset(ext){
 const data=fs.readFileSync(path.join(__dirname,'creator-menu.'+ext));
 const name='creator-menu-'+crypto.createHash('sha256').update(data).digest('hex').slice(0,12)+'.'+ext;
 fs.writeFileSync(path.join(root,'assets',name),data);
 return '/assets/'+name;
}
const css=asset('css'),js=asset('js');
for(const file of ['index.html','ewr/index.html','sf/index.html','sjc/index.html','port/index.html']){
 const p=path.join(root,file);
 let html=fs.readFileSync(p,'utf8').replace(/\r\n/g,'\n');
 const creator=/<a class="lm-header-creator"[^>]*>(.*?)<\/a>/g;
 if([...html.matchAll(creator)].length!==1)throw Error('Unexpected Creator heading: '+file);
 html=html.replace(creator,(_,inner)=>'<details class="lm-creator-menu"><summary class="lm-header-creator" aria-label="Creator menu" title="Creator menu">'+inner+'<span class="lm-creator-caret" aria-hidden="true"></span></summary><div class="lm-creator-panel"><a href="/creator/#traffic" rel="nofollow">Traffic</a></div></details>');
 if(file==='index.html')html=html.replace('rel="nofollow">Creator menu</a>','rel="nofollow">Creator Traffic</a>');
 html=html.replace('</head>','<link rel="stylesheet" href="'+css+'">\n<script src="'+js+'" defer></script>\n</head>');
 fs.writeFileSync(p,html);
}
console.log(css,js);