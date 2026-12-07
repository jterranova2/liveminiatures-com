// Fictional demonstration records, not imported or tied to any utility.
// Coordinates are illustrative locations within the named neighborhoods.
const addressAreas = [
 ["Richmond",37.7792,-122.4721],["Inner Sunset",37.7620,-122.4682],
 ["Sunset",37.7541,-122.4915],["Haight",37.7690,-122.4452],
 ["Hayes Valley",37.7762,-122.4262],["Mission",37.7600,-122.4192],
 ["Bernal Heights",37.7405,-122.4148],["Potrero Hill",37.7570,-122.3978],
 ["Western Addition",37.7824,-122.4334],["SoMa",37.7752,-122.4038],
 ["Noe Valley",37.7503,-122.4337],["Excelsior",37.7239,-122.4330],
];
const addressStates = [["Ready","#6ce6c9"],["Waiting","#ffd178"],["Scheduled","#a0bcff"]];
const sampleAddresses = addressAreas.flatMap(([area,lat,lon],group)=>
 Array.from({length:5},(_,index)=>{
   const id=group*5+index+1, [state,color]=addressStates[(group+index)%3];
   return {id,area,state,color,
     lat:lat+[-.0027,-.0011,.0006,.0015,.0025][index],
     lon:lon+[-.0029,.0027,-.0009,.0013,-.0017][(index+group)%5],
     value:Math.round((5200+((id*7919+index*5947)%126000))/100)*100};
 }));
const samplePrice = new Intl.NumberFormat("en-US",{style:"currency",currency:"USD",maximumFractionDigits:0});
const valueArc = value => value<25000 ? .28 : value<75000 ? .58 : .92;
