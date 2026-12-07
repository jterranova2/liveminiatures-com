"""Apply the SF camera integration to Claude's deployed Map-button build.
Run from repository root: python3 tools/sf-camera/build.py
On the next full source rebuild, port the preset and these integration points
to its SF entrypoint rather than running a patch against a different bundle.
"""
from pathlib import Path
from operations import patch_html, patch_script
import hashlib

root = Path(__file__).resolve().parents[2]
page = root / "sf/index.html"
src = "sf-DFsP06rI.js"
script = (root / "sf/assets" / src).read_text()
preset = Path(__file__).with_name("presets.js").read_text()

def swap(before, after):
    global script
    assert script.count(before) == 1, before
    script = script.replace(before, after)

swap('H.set(t).then(()=>{L=!0}),L=!0};H.onUpdate', 'H.set(t).then(()=>{L=!0}),he||resetSfCamera(t),L=!0};H.onUpdate')
a = script.index('Te=F.get(')
b = script.index('var U=/', a)
swap(script[a:b], '''Te=F.get(`view`)===`close`&&!!l.close,Ee=0;
let sfCameraEnvelope = null, cancelOpening = null, sfUserMoved = false;
''' + preset + '''
function resetSfCamera(view = H.kind, close = false) {
  cancelOpening?.();
  sfUserMoved = false;
  fitSfPreset(view, close);
}
const De = () => fitSfPreset(H.kind);
P(`home`).onclick = () => resetSfCamera();
''')
swap('let e=R.x0+Z,t=R.x1-Z,n=R.z0+Z,r=R.z1-Z,i=He()', '''const fov = sfCameraEnvelope;
let e=Math.min(R.x0+Z,(fov?.x0??Infinity)-.25),t=Math.max(R.x1-Z,(fov?.x1??-Infinity)+.25),n=Math.min(R.z0+Z,(fov?.z0??Infinity)-.25),r=Math.max(R.z1-Z,(fov?.z1??-Infinity)+.25),i=He()''')
swap('Math.max(0,Re.x0-s.x)-Math.max(0,s.x-Re.x1),u=Math.max(0,Re.z0-s.z)-Math.max(0,s.z-Re.z1)', 'Math.max(0,Math.min(Re.x0,fov?.centerX??Infinity)-s.x)-Math.max(0,s.x-Math.max(Re.x1,fov?.centerX??-Infinity)),u=Math.max(0,Math.min(Re.z0,fov?.centerZ??Infinity)-s.z)-Math.max(0,s.z-Math.max(Re.z1,fov?.centerZ??-Infinity))')
swap('V.hooks.beforeDraw=()=>{Ue(),we.fit()}', 'V.hooks.beforeDraw=()=>{Xe||Ue(),we.fit()}')
swap('he&&(he=!1,De(),Ze())','he&&(he=!1,fitSfPreset(H.kind,Te&&H.kind===`none`),Te||H.kind!==`none`||Ze())')
swap('m=()=>{Xe=!1,Y.removeEventListener(`start`,u),l||De(),L=!0},h=performance.now()+120;d(o);let g=e=>{if(l)return m();', 'm=()=>{cancelOpening=null,Xe=!1,Y.removeEventListener(`start`,u),l||De(),L=!0},h=performance.now()+120;cancelOpening=()=>{l=!0,m()};d(o);let g=e=>{if(l){if(Xe)m();return}')
swap('addEventListener(`resize`,Ge)', '''Y.addEventListener("start",()=>{sfUserMoved=true;cancelOpening?.()});
addEventListener("resize",()=>{if(!he&&!sfUserMoved)resetSfCamera(H.kind);Ge()})''')
script = patch_script(script)
digest = hashlib.sha256(script.encode()).hexdigest()[:12]
name = f"sf-camera-{digest}.js"
html = page.read_text()
if f"./assets/{src}" in html:
    html = html.replace(f"./assets/{src}", f"./assets/{name}")
else:
    import re
    html, n = re.subn(r"\./assets/sf-camera-[a-f0-9]+\.js", f"./assets/{name}", html)
    assert n == 1
(root / "sf/assets" / name).write_text(script)
page.write_text(patch_html(html))
print(name)
