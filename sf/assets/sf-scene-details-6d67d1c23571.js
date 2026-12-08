

export function installSfSceneDetails(scene               ,invalidate         ) {
  const slot=document.getElementById('sf-scene-slot') ;
  const panel=document.createElement('details');panel.className='sf-scene-details';
  panel.innerHTML='<summary aria-label="Scene details">Scene</summary><div class="sf-scene-options"><strong>Scene details</strong><label><input type="checkbox" value="buildings" checked> Buildings &amp; landmarks</label><label><input type="checkbox" value="trees" checked> Trees</label><label><input type="checkbox" value="weather" checked> Rain &amp; fog</label><small>Streets, ground and data layers stay visible.</small></div>';
  slot.append(panel);
  const state                    ={buildings:true,trees:true,weather:true};
  const toggles=[...(panel.querySelectorAll('input')                                )];
  const bar=document.querySelector('#sf-date-slot summary');
  if(bar?.firstChild?.nodeType===3){
    const label=document.createElement('span');label.className='sf-date-label';label.textContent=bar.firstChild.textContent;
    bar.setAttribute('aria-label','Date slider');bar.firstChild.replaceWith(label);
  }
  document.querySelector('.sf-address-add')?.setAttribute('aria-label','Add address list');
  const address=document.querySelector                  ('#sf-search-host input');
  const compact=matchMedia('(max-width:579px)');
  const shrink=()=>{if(address)address.placeholder=compact.matches?'Address':'Search an address';};
  shrink();compact.addEventListener('change',shrink);
  panel.addEventListener('change',e=>{
    const target=e.target;if(!(target instanceof HTMLInputElement))return;
    const k=target.value       ;if(!toggles.includes(target))return;
    state[k]=target.checked;
    if(k!=='weather')for(const m of scene.children)if(m.userData.sfAsset===k)m.visible=state[k];
    invalidate();
  });
  document.addEventListener('pointerdown',e=>{if(panel.open&&e.target instanceof Node&&!panel.contains(e.target))panel.open=false;});
  panel.addEventListener('keydown',e=>{if(e.key==='Escape'){panel.open=false;panel.querySelector('summary')?.focus();e.stopPropagation();}});
  return {weather:()=>state.weather};
}
