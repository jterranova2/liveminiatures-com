/* Keyboard access to marks that are drawn on a canvas: one tab stop per layer, never one per mark. The tab stop is
   itself the ring, so focus sits on the current mark. It takes no pointer events, so mouse and touch are unchanged. */









const arrows                                        ={ArrowUp:[0,-1],ArrowDown:[0,1],ArrowLeft:[-1,0],ArrowRight:[1,0]};

/** Nearest first in that direction: marks within 45 degrees of the arrow, then the rest of that side. */
export function marksToward              (marks    ,from   ,[ux,uy]                         )    {
  return marks.flatMap(mark=>{
    const dx=mark.x-from.x,dy=mark.y-from.y,ahead=dx*ux+dy*uy,aside=Math.abs(dx*uy-dy*ux);
    return ahead>1?[{mark,side:aside>ahead,far:Math.hypot(dx,dy)}]:[];
  }).sort((a,b)=>Number(a.side)-Number(b.side)||a.far-b.far).map(item=>item.mark);
}

/** Records often share one spot. Keep the last drawn, the one a tap opens, and say how many are there. */
export function topMarks(marks          )          {
  const spots=new Map                                    ();
  for(const mark of marks){const spot=mark.x.toFixed(1)+','+mark.y.toFixed(1);spots.set(spot,{mark,count:(spots.get(spot)?.count??0)+1});}
  return [...spots.values()].map(({mark,count})=>count>1?{...mark,name:mark.name+' Top of '+count+' records at this spot.'}:mark);
}

let count=0;
export function installMarkKeys(stage            ,layer          ){
  const ring=document.createElement('div'),hint=document.createElement('p'),live=document.createElement('p');
  ring.className='sf-mark-focus';ring.tabIndex=0;ring.hidden=true;
  // "application" lets a screen reader pass the arrow keys through instead of reading the page with them.
  ring.setAttribute('role','application');ring.setAttribute('aria-roledescription','map marks');
  hint.id='sf-mark-hint-'+(++count);hint.hidden=true;
  hint.textContent='Arrow keys move to the nearest mark on screen. Enter opens its details. Escape leaves.';
  ring.setAttribute('aria-describedby',hint.id);
  live.className='sf-mark-live';live.setAttribute('role','status');
  // First in the map: Curb & Staging has a tab stop for each segment, and nobody should have to pass them all.
  stage.prepend(ring,hint,live);
  let current                  ,last             ,timer=0;
  const onScreen=()=>topMarks(layer.marks());
  const focused=()=>document.activeElement===ring;
  // A short wait lets the label be read first, and a held arrow key announce only where it stops.
  const say=(text       )=>{clearTimeout(timer);timer=window.setTimeout(()=>{live.textContent=text;},180);};
  // Skip marks under a card or menu: a tap could not reach them there either.
  const clear=(mark   )=>{
    const top=document.elementFromPoint(mark.x,mark.y);
    return Boolean(top&&(stage.contains(top)||top.closest('.sf-address-pin')));
  };
  const place=(mark                  ,note='')=>{
    current=mark;
    if(mark)last={x:mark.x,y:mark.y};
    const at=mark??{x:innerWidth/2,y:innerHeight/2};
    ring.style.transform='translate('+at.x.toFixed(1)+'px,'+at.y.toFixed(1)+'px) translate(-50%,-50%)';
    ring.classList.toggle('sf-mark-none',!mark);
    if(ring.textContent!==note)ring.textContent=note;
  };
  const nearest=(marks          ,to   )=>marks.map(mark=>({mark,far:Math.hypot(mark.x-to.x,mark.y-to.y)}))
    .sort((a,b)=>a.far-b.far).find(item=>clear(item.mark))?.mark;
  const pick=(marks          )=>{
    const mark=nearest(marks,last??{x:innerWidth/2,y:innerHeight/2}),
      // Marks hidden by a card are still listed: never say there are none.
      note=mark?'':marks.length?'Marks here are under a card or menu. Move the map or close it to reach them.':layer.empty();
    place(mark,note);say(mark?mark.name:note);
  };
  const lost=()=>onScreen().length?'Press an arrow key to pick a mark.':layer.empty();
  ring.addEventListener('focus',()=>{
    const marks=onScreen(),same=current&&marks.find(mark=>mark.key===current .key);
    if(same&&clear(same)){place(same);say(same.name);}else pick(marks);
  });
  ring.addEventListener('blur',()=>{clearTimeout(timer);live.textContent='';});
  ring.addEventListener('keydown',e=>{
    if(e.altKey||e.ctrlKey||e.metaKey||e.shiftKey)return;
    const way=arrows[e.key];
    if(!way&&e.key!=='Enter'&&e.key!==' '&&e.key!=='Escape')return;
    e.preventDefault();e.stopPropagation(); // the map, the page and open menus must not act on the same key
    if(e.key==='Escape'){
      if(layer.close())say('Details closed.');else ring.blur();
    }else if(way){
      const marks=onScreen();
      if(!current){pick(marks);return;}
      const next=marksToward(marks,current,way).find(clear);
      if(next){place(next);say(next.name);}else say('No more marks that way on screen.');
    }else if(!e.repeat){
      if(current)say(current.open());else pick(onScreen());
    }
  });
  return {draw(){
    const on=layer.on();
    if(ring.hidden===on)ring.hidden=!on;
    if(!on){current=last=undefined;return;}
    const label=layer.label();
    if(ring.getAttribute('aria-label')!==label)ring.setAttribute('aria-label',label);
    if(!focused())return;
    // Follow the mark as the map moves. If it left the screen or was filtered out, wait for the next arrow key.
    const same=current&&onScreen().find(mark=>mark.key===current .key);
    if(same){place(same);return;}
    const note=lost();
    if(current||ring.textContent!==note){place(undefined,note);say(note);}
  }};
}
