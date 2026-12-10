export function installSfLayerAppearance(scene,invalidate) {
  const group=document.querySelector('.sf-layer-choices');
  if(!group)throw Error('Missing SF data layers');
  const appearance=document.createElement('div');appearance.className='sf-layer-appearance';
  appearance.innerHTML='<label><input type="checkbox" data-sf-appearance value="buildings" checked> Buildings &amp; landmarks</label><label><input type="checkbox" data-sf-appearance value="weather" checked> Weather <small>(rain &amp; fog)</small></label><details class="sf-display-options"><summary>Display options</summary><label><input type="checkbox" data-sf-appearance value="trees" checked> Trees</label></details>';
  group.append(appearance);
  const state={buildings:true,trees:true,weather:true};
  appearance.addEventListener('change',e=>{
    const el=e.target;
    if(!(el instanceof HTMLInputElement)||!el.hasAttribute('data-sf-appearance'))return;
    const key=el.value;if(!(key in state))return;
    state[key]=el.checked;
    appearance.dataset[key]=String(el.checked);
    if(key!=='weather')for(const mesh of scene.children)if(mesh.userData.sfAsset===key)mesh.visible=state[key];
    invalidate();
  });
  return {weather:()=>state.weather};
}