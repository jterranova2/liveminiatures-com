"""Turn the staged single-select SF bundle into one-canvas, stacked layers."""
from pathlib import Path

def patch_script(script):
    def sub(old,new):
        nonlocal script
        assert script.count(old)==1,(old,script.count(old))
        script=script.replace(old,new)
    fixture=Path(__file__).with_name("operations.js").read_text()
    sub("function fe(t,r,i,a,o){", fixture+"\nfunction fe(t,r,i,a,o){")
    start=script.index("function fe(t,r,i,a,o){")
    stop=script.index("var P=e=>document",start)
    original=block=script[start:stop]
    block=block.replace("l=`none`,u=null", "active=new Set(),u=null")
    # Only the canvas/refresh logic before the original legend uses active.has().
    render_at=block.index("function P(){")
    before,legend=block[:render_at],block[render_at:]
    for key in ("construction","traffic","outage"):
        before=before.replace(f"l===`{key}`", f"active.has(`{key}`)")
    before=before.replace("l===`none`||!u","!active.size||(!u&&!active.has(`jobs`))")
    before=before.replace("active.has(`construction`)&&f","active.has(`construction`)&&u&&f")
    before=before.replace("active.has(`traffic`)&&p&&m","active.has(`traffic`)&&u&&p&&m")
    before=before.replace("active.has(`outage`)&&h","active.has(`outage`)&&u&&h")
    # Background first, closures/permits later, sample paving on top.
    start_road=before.index("if(active.has(`construction`)&&u&&f)")
    start_risk=before.index("if(active.has(`outage`)&&u&&h)")
    end=before.index("function re(){",start_risk)
    risk=before[start_risk:end][:-1]
    before=before[:start_road]+risk+before[start_road:start_risk]+'''
    if (active.has("jobs")) {
      for (const [index, job] of samplePaving.entries()) {
        const line = new Float32Array(job.path.flatMap(point=>g(point,.022)));
        const x0 = D(0,line), y0 = O(0,line), x1 = D(3,line), y1 = O(3,line);
        c.lineCap = "round";
        c.setLineDash([]);
        c.beginPath(); c.moveTo(x0,y0);c.lineTo(x1,y1);
        c.strokeStyle="#192423";c.lineWidth=9;c.stroke();
        c.strokeStyle=job.color;c.lineWidth=4;c.stroke();
        c.fillStyle=job.color;c.beginPath();c.arc((x0+x1)/2,(y0+y1)/2,9,0,Math.PI*2);c.fill();
        c.font="bold 10px system-ui";c.textAlign="center";c.textBaseline="middle";
        c.fillStyle="#142021";c.fillText(String(index+1),(x0+x1)/2,(y0+y1)/2);
      }
      c.textAlign="start";c.textBaseline="alphabetic";
    }
}'''+before[end:]
    p0=legend.index("let e=fe(u.asOf)")
    p1=legend.index("return{el:s,card:j")
    legend='''function layerLegend(l){
const j={innerHTML:""};
if (!u) return d ? "<p>City data is loading or unavailable.</p>" : "<p>Loading city data…</p>";
'''+legend[p0:p1][:-1]+'''
return j.innerHTML;
}
const layerNames={jobs:"Paving jobs · Sample",construction:"Nearby construction · Permits",traffic:"Traffic · Closures",outage:"Outage risk · Illustrative"};
const jobsLegend = "<p>Fictional jobs, not utility records.</p>"+samplePaving.map(job=>`<p><b>${job.name}</b> · ${job.state}<br>${job.note}</p>`).join("");
function P(){
  j.hidden=!active.size;
  document.body.classList.toggle("viewing",!!active.size);
  const open = new Set([...j.querySelectorAll(":scope > details[open]")].map(el=>el.dataset.layer));
  j.innerHTML = Object.keys(layerNames).filter(l=>active.has(l)).map(l=>
    `<details class="stack-legend" data-layer="${l}" ${open.has(l)?"open":""}><summary>${layerNames[l]}</summary><div>${l==="jobs"?jobsLegend:layerLegend(l)}</div></details>`
  ).join("");
}
return{el:s,card:j,get layers(){return new Set(active)},async setLayers(items){
  active=new Set(items);P();
  if([...active].some(l=>l!=="jobs")) {
    try {await te()} catch {d=null;P();return;}
    P();
    if(active.has("traffic"))x();
  }
},setSky(e){k=e;if(active.has("outage"))P()},setClock(e){A=e},refresh(){if(active.has("traffic")){P();x()}},onUpdate(e){ee=e},draw:ne}}'''
    sub(original,before+legend)
    start=script.index("Se=[...document.querySelectorAll(")
    stop=script.index("var we=O(",start)
    sub(script[start:stop],'''Se=[...document.querySelectorAll(".viewbtns button")];
const layerKeys = new Set(["jobs","construction","traffic","outage"]);
let sfCameraMode="tilted";
const sfLayerPane=document.querySelector(".sf-layers-pane");
const sfLayerCount=document.querySelector(".sf-layer-count");
sfLayerPane.open=!pe()||F.has("demo")||F.has("layer");
function setSfLayers(items){
  const next = new Set([...items].filter(item=>layerKeys.has(item)));
  for(const button of Se)button.setAttribute("aria-pressed",String(button.dataset.view==="none"?!next.size:next.has(button.dataset.view)));
  sfLayerCount.textContent=next.size?next.size+" on":"";
  H.setLayers(next).then(()=>{L=true});
  L=true;
}
H.onUpdate(()=>{L=true});
for(const button of Se)button.onclick=()=>{
  const key=button.dataset.view;
  if(key==="none"){setSfLayers([]);resetSfCamera();return}
  const next=H.layers;
  next.has(key)?next.delete(key):next.add(key);
  setSfLayers(next);
};
''')
    start=script.index("function resetSfCamera(")
    stop=script.index("var U=/",start)
    sub(script[start:stop],'''const cameraButtons=[...document.querySelectorAll("[data-sf-camera]")];
function showCameraMode(mode){
  sfCameraMode=mode;
  document.body.dataset.sfCamera=mode;
  for(const button of cameraButtons)button.setAttribute("aria-pressed",String(button.dataset.sfCamera===mode));
}
function setSfCamera(mode){
  cancelOpening?.();
  if(mode===sfCameraMode)return;
  sfUserMoved=true;
  showCameraMode(mode);
  const delta=X.position.clone().sub(Y.target), dist=delta.length();
  const az=mode==="top"?0:(pe()?62:40)*Math.PI/180;
  const el=(mode==="top"?87:pe()?41:32)*Math.PI/180;
  const damping=Y.enableDamping;
  Y.enableDamping=false;Y.update();
  X.position.set(
    Y.target.x + dist*Math.sin(az)*Math.cos(el),
    Y.target.y + dist*Math.sin(el),
    Y.target.z + dist*Math.cos(az)*Math.cos(el)
  );
  X.lookAt(Y.target);
  Y.update();Y.enableDamping=damping;
  sfCameraEnvelope={...He(),centerX:Y.target.x,centerZ:Y.target.z};
  L=true;
}
function resetSfCamera(){
  cancelOpening?.();
  sfUserMoved=false;
  showCameraMode("tilted");
  fitSfPreset("none");
}
for(const button of cameraButtons)button.onclick=()=>setSfCamera(button.dataset.sfCamera);
const De=resetSfCamera;
P("home").onclick=resetSfCamera;
''')
    sub('fitSfPreset(H.kind,Te&&H.kind===`none`),Te||H.kind!==`none`||Ze()', '''fitSfPreset("none",Te&&!H.layers.size),F.get("demo")==="jobs"?(showCameraMode("top"),fitSfPreset("construction")):!Te&&Ze()''')
    sub('resetSfCamera(H.kind);Ge()', 'resetSfCamera();Ge()')
    sub('F.get(`layer`)&&Ce(F.get(`layer`))', '''F.get("demo")==="jobs"?setSfLayers(["jobs"]):F.get("layer")&&setSfLayers(F.get("layer").split(","))''')
    return script

def patch_html(html):
    if "data-sf-camera=" in html:
        return html
    html=html.replace('<div class="viewbtns" role="group" aria-label="Show public data on the map">','<details class="sf-layers-pane"><summary>Layers <span class="sf-layer-count"></span></summary><div class="viewbtns" role="group" aria-label="Map layers">')
    html=html.replace('\n      <p class="disclose">','</details>\n      <p class="disclose">')
    html=html.replace('title="The plain city map, as it opens: no data shown."','title="Clear layers and return to the opening skyline."')
    html=html.replace('>Map</button>','>Map</button>\n        <button type="button" data-view="jobs" aria-pressed="false" title="Fictional paving jobs, not utility records.">Paving jobs <small>Sample</small></button>')
    html=html.replace('>Construction</button>','>Nearby construction</button>')
    html=html.replace('<button id="home"', '''<div class="sf-camera-controls" role="group" aria-label="Camera angle">
<button type="button" data-sf-camera="tilted" aria-pressed="true">Tilted</button>
<button type="button" data-sf-camera="top" aria-pressed="false">Top-down</button>
</div><button id="home"''')
    assert 'data-sf-camera="top"' in html
    style=Path(__file__).with_name("operations.css").read_text()
    return html.replace("</head>",f"<style>{style}</style>\n</head>")
