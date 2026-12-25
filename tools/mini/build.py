"""Copy the turntable, mini-model and recorded-ships sources into assets/ under their content hashes and point index.html
at the turntable. Run after editing a *.src.js in tools/mini:  python -I tools/mini/build.py
Old hashed copies stay, so a release can be undone by pointing index.html back; clear out stale ones by hand."""
import hashlib, os, re
ROOT = os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
A = os.path.join(ROOT, 'assets')
rd = lambda n: open(os.path.join(ROOT, 'tools', 'mini', n), encoding='utf-8').read()
def put(stem, s):
    name = f'{stem}-{hashlib.md5(s.encode()).hexdigest()[:8]}.js'
    open(os.path.join(A, name), 'w', encoding='utf-8', newline='\n').write(s)
    return name
ships = put('mini-ships', rd('ships.src.js'))
mini = put('mini', rd('mini.src.js').replace('__SHIPS__', ships))
tt = put('turntable', rd('turntable.src.js').replace('__MINI__', mini))
html = open(os.path.join(ROOT, 'index.html'), encoding='utf-8', newline='').read()
html, n = re.subn(r'(?<=assets/)turntable-[-0-9a-z]+\.js', tt, html)
assert n == 2, f'expected the turntable twice in index.html, found {n}'
html, n = re.subn(r'(?<=assets/)mini-[0-9a-f]{8}\.js', mini, html)      # its preload
assert n == 1, f'expected the mini script once in index.html, found {n}'
open(os.path.join(ROOT, 'index.html'), 'w', encoding='utf-8', newline='').write(html)
print(ships, mini, tt)
