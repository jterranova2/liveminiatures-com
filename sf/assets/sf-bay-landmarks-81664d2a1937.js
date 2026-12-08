











export const SF_BAY_WEST   =[37.808065,-122.367275];
export const SF_BAY_EAST   =[37.81383,-122.36155];
const WEST_PORTAL   =[37.80897675,-122.3663126], EAST_PORTAL   =[37.81014865,-122.3650612];
// Portal centers: public OSM way 1011831667. Approaches follow the I-80 alignment in the baked road geometry.
export const SF_YERBA_TUNNEL     =[
  SF_BAY_WEST,WEST_PORTAL,EAST_PORTAL,[37.81071,-122.36447],
  [37.81151,-122.36365],[37.81248,-122.36294],SF_BAY_EAST
];
const CELLHOUSE   =[37.82664,-122.42294], LIGHTHOUSE   =[37.826254,-122.422295], WATER_TOWER   =[37.827573,-122.423931];
export function sfAlcatrazKeep(project        )                         {
  return [[...project(CELLHOUSE),.031],[...project(LIGHTHOUSE),.009],[...project(WATER_TOWER),.011]];
}
const lerpLL=(a   ,b   ,t       )   =>[a[0]+(b[0]-a[0])*t,a[1]+(b[1]-a[1])*t];

export function buildSfYerbaTunnel(scene      ,ground       ,project        ,point      ,kit            ,deckY       ){
  const deckMat=kit.paper('#81868a'), concrete=kit.paper('#b4aea0'), recess=kit.paper('#22292c');
  const named=(mesh     ,n       )=>{mesh.name=n;mesh.receiveShadow=true;scene.add(mesh);return mesh;};
  // The underlying route is continuous. Keep the real tunnel under the hill, never paint I-80 over the summit.
  const width=.077;
  const pts=SF_YERBA_TUNNEL.map(ll=>point(ll,deckY));
  const segment=(a        ,b        ,w       ,h       ,m         ,name       )=>{
    const mesh=kit.box(w,h,a.distanceTo(b)+.006,m);
    mesh.position.copy(a).lerp(b,.5);mesh.lookAt(b);named(mesh,name);
  };
  for(let i=1;i<pts.length;i++){
    const a=pts[i-1],b=pts[i];
    segment(a,b,width,.031,deckMat,'Yerba Buena Tunnel route');
    const center=a.clone().lerp(b,.5);
    const ll=lerpLL(SF_YERBA_TUNNEL[i-1],SF_YERBA_TUNNEL[i],.5);
    const floor=ground(project(ll))-.006;
    if(center.y-floor>.048){
      const h=center.y-floor,pi=kit.box(width*.68,h,.026,concrete);
      pi.position.copy(center).setY(floor+h/2);pi.rotation.y=Math.atan2(b.x-a.x,b.z-a.z);
      named(pi,'Yerba Buena viaduct pier');
    }
  }
  // The elevation grid is deliberately exaggerated. Seat each visible facade against the rendered
  // slope it meets, while the below-ground segment still uses the OSM portal centers.
  for(const [side,len] of [['west',2],['east',5]]         ){
    const path=side==='west'?SF_YERBA_TUNNEL.slice(0,len):SF_YERBA_TUNNEL.slice(-len).reverse();
    let mouth             =null, dir             =null;
    for(let q=1;q<path.length&&!mouth;q++){
      const a=path[q-1],b=path[q];
      const n=Math.max(4,Math.ceil(point(a,0).distanceTo(point(b,0))/.005));
      for(let j=1;j<=n;j++){
        const ll=lerpLL(a,b,j/n);
        if(ground(project(ll))<deckY+.022)continue;
        mouth=point(ll,deckY);
        dir=point(b,0).sub(point(a,0)).normalize();
        break;
      }
    }
    if(!mouth||!dir)continue;
    const edge=mouth.clone().addScaledVector(dir,-.016);
    const across=dir.clone().set(-dir.z,0,dir.x);
    const yaw=Math.atan2(dir.x,dir.z);
    const piece=(w       ,h       ,d       ,x       ,y       ,m         ,tag       )=>{
      const mesh=kit.box(w,h,d,m);mesh.position.copy(edge).addScaledVector(across,x);mesh.position.y+=y;
      mesh.rotation.y=yaw;return named(mesh,'Yerba Buena '+side+' portal '+tag);
    };
    // Stepped arch silhouette and darker inset read as a tunnel mouth at miniature scale.
    piece(.074,.048,.008,0,.041,recess,'inset');
    piece(.052,.020,.008,0,.068,recess,'arch inset');
    piece(.014,.070,.045,-.044,.045,concrete,'left abutment');
    piece(.014,.070,.045,.044,.045,concrete,'right abutment');
    piece(.024,.016,.040,-.036,.065,concrete,'left shoulder');
    piece(.024,.016,.040,.036,.065,concrete,'right shoulder');
    piece(.066,.014,.050,0,.082,concrete,'keystone');
  }
}

export function buildSfAlcatraz(scene      ,ground       ,project        ,point      ,kit            ) {
  // Scale silhouettes reflect the NPS island map. Positions are centered on existing OSM footprints.
  const wall=kit.paper('#dcd7c6'), pale=kit.paper('#f1ebd8'), ceramic=kit.paper('#83796e');
  const stone=kit.paper('#a9a391'), metal=kit.paper('#67685e'), dark=kit.paper('#424744');
  const c=point(CELLHOUSE,ground(project(CELLHOUSE)));
  const place=(name       ,mesh     ,p        ,delta       )=>{mesh.name='Alcatraz '+name;mesh.position.copy(p);mesh.position.y+=delta;mesh.castShadow=mesh.receiveShadow=true;scene.add(mesh);return mesh;};
  const cell=(name       ,w       ,h       ,d       ,y       ,m         )=>{
    const mesh=place(name,kit.box(w,h,d,m),c,y);mesh.rotation.y=-.79;return mesh;
  };
  cell('cellhouse stone foundation',.040,.027,.097,.002,stone);
  cell('cellhouse concrete walls',.039,.034,.096,.028,wall);
  cell('cellhouse roof parapet',.040,.005,.097,.047,pale);
  cell('cellhouse raised roof',.025,.009,.077,.051,ceramic);
  cell('cellhouse clerestory',.016,.010,.065,.056,pale);
  const p=point(LIGHTHOUSE,ground(project(LIGHTHOUSE))-.007);
  const cyl=(name       ,top       ,bottom       ,h       ,y       ,m         )=>place(name,kit.cylinder(top,bottom,h,8,m),p,y);
  cyl('lighthouse plinth',.009,.010,.013,.006,stone);
  cyl('lighthouse tapered shaft',.0042,.0075,.084,.052,pale);
  cyl('lighthouse gallery',.007,.007,.004,.096,metal);
  cyl('lighthouse lantern',.0045,.0045,.009,.101,dark);
  cyl('lighthouse cap',.0015,.006,.007,.109,metal);
  const tower=point(WATER_TOWER,ground(project(WATER_TOWER))-.008);
  for(const i of [0,1,2,3]){
    const a=Math.PI/2*i+Math.PI/4, o=tower.clone().addScaledVector(tower.clone().set(Math.cos(a),0,Math.sin(a)),.0085);
    place('water tower legs',kit.box(.0018,.077,.0018,metal),o,.036);
  }
  place('water tower barrel',kit.cylinder(.012,.011,.021,10,wall),tower,.079);
  place('water tower conical roof',kit.cylinder(.002,.012,.008,10,metal),tower,.093);
}
