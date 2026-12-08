




export function polishSfSurfaces({water,terrain}        ) {
  for (const [mat, kind] of [[water,'water'],[terrain,'land']]         ) {
    const prior=mat.onBeforeCompile;
    mat.onBeforeCompile=function(shader,renderer) {
      prior.call(this,shader,renderer);
      // Use geographic model coordinates. No screenspace overlay, animated redraw, or texture fetch.
      shader.vertexShader='varying vec3 vSfSurface;\n'+shader.vertexShader.replace(
        '#include <begin_vertex>','#include <begin_vertex>\nvSfSurface=position;');
      const effect=kind==='water' ? `
        vec2 sea=vSfSurface.xz;
        float drift=sin(dot(sea,vec2(2.1,1.9)));
        float broad=sin(dot(sea,vec2(4.6,7.0))+1.8*drift);
        float phase=dot(sea,vec2(28.0,123.0))+2.6*broad+1.3*sin(sea.x*17.0);
        float fade=1.0-smoothstep(.24,1.32,fwidth(phase));
        float ripple=0.5+0.5*sin(phase);
        float breakup=0.5+0.5*sin(dot(sea,vec2(26.0,-9.0))+2.0*drift);
        float gleam=(ripple*ripple*ripple-.30)*breakup*breakup;
        diffuseColor.rgb*=1.0+.024*broad+.065*gleam*fade;
        diffuseColor.rgb+=diffuseColor.rgb*vec3(.045,.17,.20)*max(0.0,gleam)*fade;
      ` : `
        vec2 p=vSfSurface.xz;
        float ridge=sin(dot(p,vec2(4.2,3.9)))*
          sin(dot(p,vec2(2.7,-3.2))+.65*sin(p.x*7.0));
        float high=smoothstep(.32,.53,vSfSurface.y);
        float small=sin(dot(p,vec2(17.0,14.0)))*sin(dot(p,vec2(-22.0,8.0)));
        float grain=(1.0-smoothstep(.02,.13,length(fwidth(p))))*small;
        diffuseColor.rgb*=1.0+high*(.05*ridge+.024*grain);
      `;
      shader.fragmentShader='varying vec3 vSfSurface;\n'+shader.fragmentShader.replace(
        '#include <color_fragment>','#include <color_fragment>\n'+effect);
    };
    mat.customProgramCacheKey=()=>`sf-scenery-v1-${kind}`;
  }
}





// Endpoints join the existing suspension decks exactly. Intermediate points are simplified
// from the public road alignments already in the map, not newly traced coast/land fill.
export const SF_BRIDGE_APPROACHES                  =[
  {name:'Golden Gate · San Francisco approach',points:[[37.8105,-122.4775],[37.80955,-122.47736],[37.80911,-122.47725],[37.80876,-122.47709],[37.8081,-122.47653]],mode:'slope',width:.058},
  {name:'Golden Gate · Marin approach',points:[[37.8265,-122.479],[37.8278,-122.47943],[37.82855,-122.47959],[37.82951,-122.47971],[37.83074,-122.47985]],mode:'slope',width:.058},
  {name:'Bay Bridge · Yerba Buena tunnel approach',points:[[37.814,-122.362],[37.81367,-122.36203],[37.81306,-122.36255],[37.81248,-122.36310],[37.81128,-122.36469]],mode:'tunnel',width:.074},
  {name:'Bay Bridge · Oakland approach',points:[[37.824,-122.315],[37.82417,-122.31414],[37.82431,-122.31305],[37.82449,-122.31136],[37.82462,-122.3100]],mode:'slope',width:.073},
];

export function buildSfBridgeApproaches(
  scene       ,
  ground                             ,
  onLand                              ,
  project                          ,
  makePoint                           ,
  box                                               ,
  road         , concrete         , deckY       , waterY       ,
) {
  for(const {name,points,mode,width} of SF_BRIDGE_APPROACHES) {
    const pts=points.map((ll,i)=> {
      const g=ground(project(ll)), last=i===points.length-1;
      const fraction=i/(points.length-1);
      const y=i===0?deckY:mode==='tunnel'?deckY-.035*fraction:
        last?g+.018:Math.max(g+.025,deckY+(g+.018-deckY)*fraction*fraction);
      return makePoint(ll,y);
    });
    for(let i=1;i<pts.length;i++){
      const a=pts[i-1],b=pts[i],len=a.distanceTo(b);
      const deck=box(width,.036,len+.012,road);
      deck.name=name;deck.position.copy(a).lerp(b,.5);deck.lookAt(b);
      deck.receiveShadow=true;scene.add(deck);
      const [x,n]=project(points[i]), level=onLand([x,n])?ground([x,n])-.012:waterY-.025;
      if(i<pts.length-1&&b.y-level>.048){
        const h=b.y-level+.004, p=box(width*.72,h,.023,concrete);
        p.name=name+' support';p.position.copy(b).setY(level+h/2);
        p.rotation.y=Math.atan2(b.x-a.x,b.z-a.z);p.receiveShadow=true;scene.add(p);
      }
    }
  }
}
