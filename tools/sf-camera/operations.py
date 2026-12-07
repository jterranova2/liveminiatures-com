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
    before=before.replace("l===`none`||!u","!active.size||(!u&&!active.has(`jobs`))").replace("if((s.width","addressHits.length=0;if((s.width")
    before=before.replace("active.has(`construction`)&&f","active.has(`construction`)&&u&&f")
    before=before.replace("active.has(`traffic`)&&p&&m","active.has(`traffic`)&&u&&p&&m")
    before=before.replace("active.has(`outage`)&&h","active.has(`outage`)&&u&&h")
    # Background first, closures/permits later, sample paving on top.
    start_road=before.index("if(active.has(`construction`)&&u&&f)")
    start_risk=before.index("if(active.has(`outage`)&&u&&h)")
    end=before.index("function re(){",start_risk)
    risk=before[start_risk:end][:-1]
    before=before[:start_road]+risk+before[start_road:start_risk]+'''
    addressHits.length=0;
    if(active.has("jobs")){
      if(!addressPoints)addressPoints=new Float32Array(sampleAddresses.flatMap(item=>g([item.lat,item.lon],.022)));
      const buckets=new Map(), cell=i.zoom<14?44:26;
      for (const [index,item] of sampleAddresses.entries()){
        const x=D(index*3,addressPoints),y=O(index*3,addressPoints);
        if(x<10||y<10||x>n-10||y>r-10)continue;
        const key=Math.floor(x/cell)+":"+Math.floor(y/cell);
        const bucket=buckets.get(key)||{items:[],x:0,y:0};
        bucket.items.push(item);bucket.x+=x;bucket.y+=y;buckets.set(key,bucket);
      }
      for(const group of buckets.values()){
        const count=group.items.length,x=group.x/count,y=group.y/count,item=group.items[0],cluster=count>1;
        addressHits.push({x,y,items:group.items});
        c.fillStyle="#111d1e";
        c.beginPath();c.arc(x,y,cluster?12:8.5,0,Math.PI*2);c.fill();
        if(cluster){
          c.strokeStyle="#e6ce96";c.lineWidth=1.6;c.stroke();
          c.fillStyle="#fff4d8";c.font="bold 10px system-ui";c.textAlign="center";c.textBaseline="middle";c.fillText(String(count),x,y);
        }else{
          c.strokeStyle="#273b3c";c.lineWidth=2;c.stroke();
          c.strokeStyle="#ffdb89";c.lineWidth=2;c.beginPath();c.arc(x,y,8,-Math.PI/2,-Math.PI/2+Math.PI*2*valueArc(item.value));c.stroke();
          c.fillStyle=item.color;c.beginPath();c.arc(x,y,4,0,Math.PI*2);c.fill();
        }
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
const layerNames={jobs:"User address list · Sample",construction:"Nearby construction · Permits",traffic:"Traffic · Closures",outage:"Outage risk · Illustrative"};
const addressHits=[];
let addressPoints=null,addressSelection=[],press=null;
t.addEventListener("pointerdown",ev=>{press=[ev.clientX,ev.clientY]},true);
t.addEventListener("click",ev=>{
  if(!active.has("jobs")||!press||Math.hypot(ev.clientX-press[0],ev.clientY-press[1])>8)return;
  const box=t.getBoundingClientRect(),x=ev.clientX-box.left,y=ev.clientY-box.top;
  let closest=null,best=17;
  for(const point of addressHits){
    const distance=Math.hypot(x-point.x,y-point.y);
    if(distance<best){closest=point;best=distance}
  }
  if(!closest)return;
  addressSelection=closest.items;P();
  const section=j.querySelector('[data-layer="jobs"]');
  if(section)section.open=true;
},true);
const jobsLegend=()=>{
  const intro=`<p><b>${sampleAddresses.length} fictional addresses.</b> This shows how your own address list could look. Import is not enabled in this demo.</p><p><b>Gold rim:</b> under $25k · $25k to under $75k · $75k+. Center color shows status. Numbered circles group nearby addresses.</p>`;
  const details=addressSelection.length?addressSelection.map(item=>`<p><b>Sample address ${item.id} · ${item.area}</b><br>${item.state} · ${samplePrice.format(item.value)} sample value</p>`).join(""):"<p>Tap a pin or numbered group for sample values.</p>";
  return intro+details;
};
function P(){
  j.hidden=!active.size;
  document.body.classList.toggle("viewing",!!active.size);
  const open = new Set([...j.querySelectorAll(":scope > details[open]")].map(el=>el.dataset.layer));
  j.innerHTML = Object.keys(layerNames).filter(l=>active.has(l)).map(l=>
    `<details class="stack-legend" data-layer="${l}" ${open.has(l)?"open":""}><summary>${layerNames[l]}</summary><div>${l==="jobs"?jobsLegend():layerLegend(l)}</div></details>`
  ).join("");
}
return{el:s,card:j,get layers(){return new Set(active)},async setLayers(items){
  active=new Set(items);if(!active.has("jobs"))addressSelection=[];P();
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
const addressDemo=["addresses","jobs"].includes(F.get("demo"));
sfLayerPane.open=!pe();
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
    sub('fitSfPreset(H.kind,Te&&H.kind===`none`),Te||H.kind!==`none`||Ze()', '''fitSfPreset("none",Te&&!H.layers.size),addressDemo?(showCameraMode("top"),fitSfPreset("addresses")):!Te&&Ze()''')
    sub('resetSfCamera(H.kind);Ge()', 'resetSfCamera();Ge()')
    sub('F.get(`layer`)&&Ce(F.get(`layer`))', '''addressDemo?setSfLayers(["jobs"]):F.get("layer")&&setSfLayers(F.get("layer").split(","))''')
    return script

def patch_html(html):
    if "data-sf-camera=" in html:
        import re
        html=re.sub(r'<button type="button" data-view="jobs"[^>]*>.*?</button>', '<button type="button" data-view="jobs" aria-pressed="false" title="See what a connected address list could look like using sample data.">User address list <small>Sample</small></button>', html, count=1)
        css=Path(__file__).with_name("operations.css").read_text()
        return re.sub(r"<style>\.viewbtns \{display:flex!important;.*?</style>",lambda _:f"<style>{css}</style>",html,count=1,flags=re.S)
    html=html.replace('<div class="viewbtns" role="group" aria-label="Show public data on the map">','<details class="sf-layers-pane"><summary>Layers <span class="sf-layer-count"></span></summary><div class="viewbtns" role="group" aria-label="Map layers">')
    html=html.replace('\n      <p class="disclose">','</details>\n      <p class="disclose">')
    html=html.replace('title="The plain city map, as it opens: no data shown."','title="Clear layers and return to the opening skyline."')
    html=html.replace('>Map</button>','>Map</button>\n        <button type="button" data-view="jobs" aria-pressed="false" title="See what a connected address list could look like using sample data.">User address list <small>Sample</small></button>')
    html=html.replace('>Construction</button>','>Nearby construction</button>')
    html=html.replace('<button id="home"', '''<div class="sf-camera-controls" role="group" aria-label="Camera angle">
<button type="button" data-sf-camera="tilted" aria-pressed="true">Tilted</button>
<button type="button" data-sf-camera="top" aria-pressed="false">Top-down</button>
</div><button id="home"''')
    assert 'data-sf-camera="top"' in html
    style=Path(__file__).with_name("operations.css").read_text()
    return html.replace("</head>",f"<style>{style}</style>\n</head>")
