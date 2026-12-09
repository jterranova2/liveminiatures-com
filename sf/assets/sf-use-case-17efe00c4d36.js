import { sfUseCaseLayers } from './sf-layer-menu-4308d8a224d9.js';

// Remember each mode's overlays. Aerial and display preferences are shared.
export function installSfUseCase(layers, initialLayers='', onConstructionChange=()=>{}) {
  const caption=document.querySelector('#caption'),select=document.querySelector('#sf-use-case');
  const menu=caption?.querySelector('.sf-layer-menu');
  const summary=caption?.querySelector('.sf-work-ahead summary'),dateLabel=summary?.firstChild;
  if(!caption||!select||!menu||dateLabel?.nodeType!==Node.TEXT_NODE)return;
  const picked=()=>[...menu.querySelectorAll('.sf-layer-choices > label > input:checked')].map(x=>x.value);
  const only=(values,mode)=>values.filter(x=>x!=='aerial'&&sfUseCaseLayers[mode].includes(x));
  const initial=initialLayers.split(',').map(x=>x.trim()).map(x=>x==='conflicts'?'construction':x);
  const saved={default:only(initial,'default'),construction:only(initial,'construction')};
  let mode=saved.construction.length?'construction':'default';
  if(!saved.construction.length)saved.construction=['construction'];
  const apply=(aerial)=>{
    select.value=mode==='construction'?mode:'';
    caption.dataset.useCase=mode;
    const construction=mode==='construction';
    if(!construction)onConstructionChange(false);
    layers.setUseCase(mode,[...saved[mode],...(aerial?['aerial']:[])].join(','));
    if(construction)onConstructionChange(true);
  };
  apply(false);
  select.disabled=false;
  select.addEventListener('change',()=>{
    const next=select.value==='construction'?'construction':'default';
    if(next===mode)return;
    menu.open=false;if(summary.parentElement instanceof HTMLDetailsElement)summary.parentElement.open=false;
    const active=picked();
    saved[mode]=only(active,mode);
    mode=next;
    apply(active.includes('aerial'));
  });
}
