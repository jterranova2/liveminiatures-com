



export const SF_BAY_SAS_WEST   =[37.81446,-122.36018];
export const SF_BAY_SAS_EAST   =[37.81726,-122.35501];
// Centerline simplified between both carriageways of OSM 236348361 and 237731428.
const OAKLAND   =[37.824,-122.315];
const SHORE_DECK     =[SF_BAY_SAS_EAST,[37.81803,-122.35350],[37.81868,-122.35175],
  [37.819,-122.34989],[37.82021,-122.34151],[37.82136,-122.33365],[37.82201,-122.32773],
  [37.82245,-122.32312],[37.82343,-122.31868],OAKLAND];

export function buildSfEastDeck(
  scene      , point                          , box                                              ,
  road         , concrete         ,start   ,deckY       ,waterY       ,lights          ,
){
  const width=.087;
  const named=(mesh     ,n       )=>{mesh.name=n;mesh.receiveShadow=true;scene.add(mesh);return mesh;};
  for(const [lls,name] of [[[start,[37.81412,-122.36073]      ,SF_BAY_SAS_WEST],'Bay Bridge Yerba Buena transition'],[SHORE_DECK,'Bay Bridge Oakland skyway']]         ){
    let carry=.028;
    for(let i=1;i<lls.length;i++){
      const a=point(lls[i-1],deckY),b=point(lls[i],deckY);
      const len=a.distanceTo(b), dir=b.clone().sub(a).normalize(),yaw=Math.atan2(dir.x,dir.z);
      const lateral=dir.clone().set(-dir.z,0,dir.x);
      const mesh=box(width,.031,len+.009,road);mesh.position.copy(a).lerp(b,.5);mesh.rotation.y=yaw;
      mesh.castShadow=true;named(mesh,name+' deck');
      const n=Math.max(1,Math.round(len/.16));
      for(let j=0;j<n;j++){
        const p=a.clone().lerp(b,(j+.5)/n),h=deckY-waterY-.008;
        const pier=box(.060,h,.026,concrete);pier.position.copy(p).setY(waterY+h*.5-.009);pier.rotation.y=yaw;
        named(pier,name+' pier');
      }
      for(let j=carry;j<len;j+=.077)for(const side of [-1,1]){
        lights.push(a.clone().addScaledVector(dir,j).addScaledVector(lateral,side*width*.43).setY(deckY+.022));
      }
      carry=(carry-len%.077+.077)%.077;
    }
  }
}
