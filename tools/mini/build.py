"""Copy the turntable and mini-model sources into assets/ under their content hashes and point index.html at them.
Run after editing tools/mini/mini.src.js or tools/mini/turntable.src.js:  python -I tools/mini/build.py
Old hashed copies are removed, except turntable-427078fc.js and turntable-09af862b.js (kept for rollback)."""
import glob, hashlib, os, re
ROOT = os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
A = os.path.join(ROOT, 'assets'); KEEP = {'turntable-427078fc.js', 'turntable-09af862b.js'}
rd = lambda p: open(p, encoding='utf-8').read()
h8 = lambda s: hashlib.md5(s.encode()).hexdigest()[:8]
mini = rd(os.path.join(ROOT, 'tools', 'mini', 'mini.src.js')); mh = f'mini-{h8(mini)}.js'
tt = rd(os.path.join(ROOT, 'tools', 'mini', 'turntable.src.js')).replace('__MINI__', mh); th = f'turntable-{h8(tt)}.js'
html = open(os.path.join(ROOT, 'index.html'), encoding='utf-8', newline='').read()
old = re.findall(r'turntable-[0-9a-f]{8}\.js', html)
for f in glob.glob(os.path.join(A, 'mini-[0-9a-f]*.js')):
    if os.path.basename(f) != mh: os.remove(f)
for f in set(old):
    if f != th and f not in KEEP and os.path.exists(os.path.join(A, f)) and f.startswith('turntable-'):
        os.remove(os.path.join(A, f))
open(os.path.join(A, mh), 'w', encoding='utf-8', newline='\n').write(mini)
open(os.path.join(A, th), 'w', encoding='utf-8', newline='\n').write(tt)
html = re.sub(r'turntable-[0-9a-f]{8}\.js', th, html)
open(os.path.join(ROOT, 'index.html'), 'w', encoding='utf-8', newline='').write(html)
print(mh, th)
