const fs=require('node:fs'),path=require('node:path'),crypto=require('node:crypto');
const root=process.argv[2]||process.cwd();
const read=f=>fs.readFileSync(f,'utf8').replace(/\r\n/g,'\n');
const replace=(source,rx,text)=>{if([...source.matchAll(new RegExp(rx.source,'g'))].length!==1)throw Error('Unknown header anchor '+rx);return source.replace(rx,()=>text)};
const svg=(cls,body)=>'<svg class="'+cls+'" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.55" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false">'+body+'</svg>';
const stand=svg('lm-stand','<path d="m3 9 9-4 9 4-9 4-9-4Zm0 0v3l9 4 9-4V9M12 16v4m-4 1h8"/><path d="m7.5 8.8 4.5-2 4.5 2-4.5 2z" fill="#e7bc7d33" stroke-width=".8"/>');
const home=svg('lm-home-glyph','<path d="m3.5 11 8.5-7 8.5 7M6.3 9.3v10h11.4v-10M10 19.3v-5h4v5"/>');
const creator=svg('lm-creator-icon','<path d="M4 18h16M6 14v-3m4 3V6m4 8V9m4 5V4"/>');
const expand=svg('lm-expand-icon','<path class="lm-enter" d="M9 5H5v4m10-4h4v4M5 15v4h4m10-4v4h-4"/><path class="lm-exit" d="M5 9h4V5m10 4h-4V5M5 15h4v4m10-4h-4v4"/>');
const creatorLink='<a class="lm-header-creator" href="/creator/#traffic" rel="nofollow" title="Creator menu" aria-label="Creator menu" hidden>'+creator+'<span class="lm-action-text">Creator</span></a>';
const fullButton='<button class="lm-fs lm-cycle-full" type="button" aria-label="Full screen" aria-pressed="false" title="Full screen" hidden>'+expand+'<span class="lm-action-text">Full screen</span></button>';
const styled=ext=>{
  const data=read(path.join(__dirname,'gallery-header.'+ext));
  const name='gallery-header-'+crypto.createHash('sha256').update(data).digest('hex').slice(0,12)+'.'+ext;
  fs.writeFileSync(path.join(root,'assets',name),data);
  return '/assets/'+name;
};
const tags='  <link rel="stylesheet" href="'+styled('css')+'">\n  <script defer src="'+styled('js')+'"></script>\n</head>';
const patch=(name,f)=>{
  const file=path.join(root,name,'index.html');
  fs.writeFileSync(file,replace(f(read(file)),/<\/head>/,tags));
};
for (const slug of ['ewr','sjc','sf','port']) patch(slug,html=>{
  html=replace(html,/<a class="lm-cycle-home"[^>]*>[^]*?<\/a>/,'<a class="lm-cycle-home" href="/" aria-label="Live Miniatures home" title="Home">'+stand+'<span class="lm-cycle-brand" aria-hidden="true">Live Miniatures</span><span class="lm-cycle-split" aria-hidden="true"></span>'+home+'</a>');
  html=replace(html,/<(?:a|button) class="(?:lm-fs )?lm-cycle-full"[^>]*>Full screen<\/(?:a|button)>/,'<div class="lm-cycle-actions">'+creatorLink+fullButton+'</div>');
  if(slug==='ewr'||slug==='sjc')html=replace(html,/<iframe /,'<iframe class="lm-embedded-map" ');
  else html=replace(html,/<script>\(function\(\)\{var b=document\.querySelector\("\.lm-fs"\)[^]*?<\/script>\n/,'');
  return html;
});
patch('.',html=>{
  html=replace(html,/<span class="mark" aria-hidden="true"><\/span>/,stand);
  html=replace(html,/<nav aria-label="Site">/, '<nav aria-label="Site">'+creatorLink);
  return html;
});