import { sfUseCaseLayers } from './sf-layer-menu-7d00fcfeac36.js';

export function installSfUseCase(layers, initialLayers='') {
  const caption=document.querySelector('#caption'), select=document.querySelector('#sf-use-case');
  const menu=caption?.querySelector('.sf-layer-menu'), date=caption?.querySelector('.sf-work-ahead');
  if(!caption||!select||!menu||!date)return;
  const initial=initialLayers.split(',').map(x=>x.trim()).map(x=>x==='conflicts'?'construction':x);
  // /sf/permitting/ sets data-sf-use-case="permitting" on <html>; ?use=permitting does the same on /sf/.
  const start=document.documentElement.dataset.sfUseCase||new URLSearchParams(location.search).get('use')||'';
  const saved={default:[],construction:initial.filter(x=>x!=='aerial'&&sfUseCaseLayers.construction.includes(x)),
    permitting:start==='permitting'?['aerial','permits']:['aerial']};
  let mode=start==='permitting'?'permitting':saved.construction.length?'construction':'default';
  if(!saved.construction.length)saved.construction=['construction'];
  let sharedAerial=false;
  const picked=()=>[...menu.querySelectorAll('.sf-layer-choices > label > input:checked')].map(x=>x.value);
  const apply=()=>{
    select.value=mode==='default'?'':mode;
    caption.dataset.useCase=mode;
    layers.setUseCase(mode,[...saved[mode],...(mode!=='permitting'&&sharedAerial?['aerial']:[])].join(','));
  };
  apply();
  select.disabled=false;
  select.addEventListener('change',()=>{
    const next=select.value||'default';
    if(next===mode||!Object.hasOwn(saved,next))return;
    menu.open=false; date.open=false;
    const active=picked();
    if(mode!=='permitting')sharedAerial=active.includes('aerial');
    saved[mode]=active.filter(x=>sfUseCaseLayers[mode].includes(x)&&(mode==='permitting'||x!=='aerial'));
    mode=next;
    apply();
  });
}
