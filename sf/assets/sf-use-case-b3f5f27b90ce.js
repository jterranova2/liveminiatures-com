// This changes the toolbar and selected overlays, not the camera or address-list engine.
export function installSfUseCase(layers) {
  const caption=document.querySelector('#caption'),select=document.querySelector('#sf-use-case'),quick=document.querySelector('#sf-construction-quick');
  const menu=caption?.querySelector('.sf-layer-menu'),scene=caption?.querySelector('#sf-scene-slot details');
  const summary=caption?.querySelector('.sf-work-ahead summary'),dateLabel=summary?.firstChild;
  if(!caption||!select||!quick||!menu||dateLabel?.nodeType!==Node.TEXT_NODE)return;
  const originalDate=dateLabel.nodeValue;
  const picked=()=>[...menu.querySelectorAll('input[type=checkbox]:checked')].map(x=>x.value);
  let saved=null,on=false;
  const refresh=()=>quick.setAttribute('aria-pressed',String(picked().includes('construction')));
  function closePopovers(){for(const panel of [menu,scene,summary?.parentElement])if(panel instanceof HTMLDetailsElement)panel.open=false;}
  select.value='';select.disabled=false;
  caption.dataset.useCase='default';
  select.addEventListener('change',()=>{
    const construction=select.value==='construction';
    if(construction===on)return;
    closePopovers();
    on=construction;caption.dataset.useCase=on?'construction':'default';quick.hidden=!on;
    if(on){
      saved=picked();
      // Aerial is the base view, so keep it if already active.
      layers.set([...saved.filter(x=>x==='aerial'),'construction'].join(','));
    }else if(saved){
      layers.set(saved.join(','));saved=null;
    }
    dateLabel.nodeValue=on?'Work date ':originalDate;
    refresh();
  });
  quick.addEventListener('click',()=>{
    if(!on)return;
    const state=picked(),keys=state.includes('construction')?state.filter(x=>x!=='construction'):[...state,'construction'];
    layers.set(keys.join(','));refresh();
  });
  refresh();
}