const fs=require('node:fs'),path=require('node:path'),crypto=require('node:crypto'),assert=require('node:assert/strict');
const root=path.resolve(process.argv[2]||'.');
const read=p=>fs.readFileSync(path.join(root,p),'utf8').replace(/\r\n/g,'\n'), put=(p,s)=>fs.writeFileSync(path.join(root,p),s);
function one(s,a,b){assert.equal(s.split(a).length,2,'Patch anchor: '+a);return s.replace(a,()=>b)}
const base='turntable-split-4caad0bbf095.js';
const opened='if (Math.hypot(dx, dy) < 10 && dt < 700 && !sw && hit(e)) enter();';
let src=read('assets/'+base);
src=one(src,"r.left - h.left + 29","r.left - h.left + 32");
src=one(src,"r.right - h.left - 29","r.right - h.left - 32");
src=one(src,"if (!down) return;\n    const dx = e.clientX - down.x, dy = e.clientY - down.y, dt = performance.now() - down.t;\n    down = null;","if (!down) return;\n    const startX = down.x;\n    const dx = e.clientX - startX, dy = e.clientY - down.y, dt = performance.now() - down.t;\n    down = null;");
src=one(src,opened,["/* A near miss beside an arrow is never a model open. Swipes still work in the gutter. */",
"    if (phone) {",
"      const r = stage.getBoundingClientRect(), safe = x => x >= r.left + 72 && x <= r.right - 72;",
"      if (!safe(startX) || !safe(e.clientX)) return;",
"    }","    "+opened].join('\n'));
const file='turntable-phone-arrows-'+crypto.createHash('sha256').update(src).digest('hex').slice(0,12)+'.js';put('assets/'+file,src);
let h=read('index.html');assert.equal(h.split(base).length-1,2);h=h.replaceAll(base,file);
h=one(h,'  .tt-arr{width:42px;height:42px;margin:-21px 0 0 -21px;', '  .tt-on .tt-arrows{z-index:3}\n  .tt-arr{width:60px;height:60px;margin:-30px 0 0 -30px;touch-action:manipulation;');
put('index.html',h);
console.log(file);
