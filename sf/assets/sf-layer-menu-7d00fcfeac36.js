export const sfLayerNames={construction:'Nearby construction',excavation:'Excavation Restrictions',traffic:'Traffic',cameras:'Traffic cameras',aerial:'Aerial',curb:'Curb & Staging',permits:'Public street permits'}         ;

const keys=Object.keys(sfLayerNames)             ;

export const sfUseCaseLayers                             = {
  default: ['aerial'],
  permitting: ['aerial','permits'],
  construction: ['construction','excavation','traffic','cameras','aerial','curb'],
};
export function installSfLayers(native                       ,onChange                         ){
  if(!native)throw Error('Missing layer control');
  const old=native.closest('.map-layer-picker')                    ;
  const menu=document.createElement('details');menu.className='sf-layer-menu';menu.setAttribute('name','sf-map-tools');
  const toggle=document.createElement('summary');toggle.textContent='Layers · Default';
  const options=document.createElement('fieldset');options.className='sf-layer-choices';
  const legend=document.createElement('legend');legend.textContent='Show on map';
  options.append(legend);menu.append(toggle,options);
  (old??native).before(menu);(old??native).hidden=true;
  const boxes=keys.map(key=>{
    const label=document.createElement('label'),input=document.createElement('input');
    input.type='checkbox';input.value=key;
    label.append(input,document.createTextNode(sfLayerNames[key]));options.append(label);
    return input;
  });
  const clear=document.createElement('button');clear.type='button';clear.textContent='Clear layers';
  options.append(clear);
  let allowed=new Set        (sfUseCaseLayers.default);
  const update=()=>{
    const picked=keys.filter((key,i)=>allowed.has(key)&&boxes[i].checked);
    toggle.textContent=picked.length ? 'Layers · '+picked.length+' on' : 'Layers · Default';
    clear.disabled=!picked.length;onChange(picked);
  };
  function set(raw       ){
    const picked=new Set(raw.split(',').map(value=>value.trim()==="conflicts"?"construction":value.trim()));
    boxes.forEach(box=>{box.checked=allowed.has(box.value)&&picked.has(box.value);});update();
  }
  for(const box of boxes)box.onchange=update;
  clear.onclick=()=>{set('');menu.open=false;toggle.focus();};
  native.addEventListener('change',()=>set(native.value));
  document.addEventListener('pointerdown',e=>{if(menu.open&&!menu.contains(e.target        ))menu.open=false;});
  menu.addEventListener('keydown',e=>{if(e.key==='Escape'&&menu.open){e.preventDefault();e.stopPropagation();menu.open=false;toggle.focus();}});
  return {set,setUseCase(useCase          ,raw       ){
    allowed=new Set(sfUseCaseLayers[useCase]);
    boxes.forEach(box=>{box.closest('label') .hidden=!allowed.has(box.value);box.disabled=!allowed.has(box.value);});
    set(raw);
  },clearLayer(key       ){const i=keys.indexOf(key           );if(i>=0&&boxes[i].checked){boxes[i].checked=false;update();}}};
}
export function dockSfLayerCards(construction        ,permit            ,main            ,extra             ){
  if(construction){if(main.parentElement!==permit)permit.append(main);}
  else if(main.parentElement===permit)permit.before(main);
  main.classList.toggle('sf-docked-view',construction);
  if(extra){
    const parent=construction?permit:main;
    if(extra.parentElement!==parent)parent.append(extra);
    extra.classList.add('sf-docked-view');
  }
}
