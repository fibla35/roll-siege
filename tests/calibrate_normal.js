'use strict';
// Ajuste selectivo en v0.7.4 recuperada. Conservar al menos un tiro ganador
// en la malla de prueba y evitar tocar estructuras, tutorial y modos especiales.
global.planck=require('../www/js/planck.min.js');const RS=require('../www/js/data');global.RS=RS;require('../www/js/phys');require('../www/js/levels');
function one(L,a,p){let P=new RS.Phys(L),x=Math.cos(a),y=Math.sin(a);P.launch(L.arms[0],{x:.1+x*1.62,y:1.2+y*1.62},a,p);
for(let t=0;t<420;t++){P.step(1/60);P.drain();if(t>90&&P.settled())break;}
return !P.racsLeft();}
const candidates=[];for(let a of [.15,.35,.55,.75,.95])for(let pow of [.45,.50,.55,.60,.65,.70,.75,.80,.85,.90,.95,1])candidates.push([a,pow]);
for(let w=+process.argv[2];w<=+process.argv[3];w++)for(let n=1;n<20;n++){
 let L=RS.makeLevel(w,n);if(L.par!==1||(w===1&&n<=5))continue;
 let wins=candidates.filter(([a,p])=>one(L,a,p)),chosen=null;
 // Un tiro de precisión con hasta cuatro soluciones de 60 ya es exigente.
 if(wins.length>=5){
  const max=w<=2?1.18:w<=6?1.25:w<=12?1.33:1.38;
  for(let mult of [1.12,1.18,1.25,1.33,1.38].filter(x=>x<=max)){
   let T=JSON.parse(JSON.stringify(L));T.racs.forEach(r=>r.hpMul=mult);
   // Test all candidates, not just old winning ones: stronger targets can fall differently.
   let found=candidates.filter(([a,p])=>one(T,a,p));
   if(found.length>0&&found.length<wins.length&&(!chosen||found.length<chosen.wins)){
    chosen={mult,wins:found.length,shot:found[0]};
    if(found.length<=3)break;
   }
  }
 }
 console.log(JSON.stringify({w,n,base:wins.length,chosen}));
}
