// Only data overlays are switched. Display preferences, date, camera, and addresses persist.
export function installSfUseCase(layers) {
  const caption=document.querySelector('#caption'),select=document.querySelector('#sf-use-case');
  const menu=caption?.querySelector('.sf-layer-menu');
  const summary=caption?.querySelector('.sf-work-ahead summary'),dateLabel=summary?.firstChild;
  if(!caption||!select||!menu||dateLabel?.nodeType!==Node.TEXT_NODE)return;
  const originalDate=dateLabel.nodeValue;
  const picked=()=>[...menu.querySelectorAll('.sf-layer-choices > label > input:checked')].map(x=>x.value);
  let saved=null,on=false;
  select.value='';select.disabled=false;caption.dataset.useCase='default';
  select.addEventListener('change',()=>{
    const construction=select.value==='construction';
    if(construction===on)return;
    menu.open=false;if(summary.parentElement instanceof HTMLDetailsElement)summary.parentElement.open=false;
    on=construction;caption.dataset.useCase=on?'construction':'default';
    if(on){
      saved=picked();
      layers.set([...saved.filter(x=>x==='aerial'),'construction'].join(','));
    }else if(saved){
      layers.set(saved.join(','));saved=null;
    }
    dateLabel.nodeValue=on?'Work date ':originalDate;
  });
}