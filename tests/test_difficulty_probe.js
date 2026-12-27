'use strict';
// Diagnóstico reproducible en la copia recuperada; no cambia ninguna versión publicada.
global.planck=require('../www/js/planck.min.js');const RS=require('../www/js/data');global.RS=RS;require('../www/js/phys');require('../www/js/levels');
function one(L,a,p){let P=new RS.Phys(L),x=Math.cos(a),y=Math.sin(a);P.launch(L.arms[0],{x:.1+x*1.62,y:1.2+y*1.62},a,p);
for(let t=0;t<420;t++){P.step(1/60);P.drain();if(t>90&&P.settled())break;}
return !P.racsLeft();}
const candidates=[];for(let a of [.15,.35,.55,.75,.95])for(let pow of [.45,.55,.65,.75,.85,.95,1])candidates.push([a,pow]);
const out=[];for(let w=+process.argv[2];w<=+process.argv[3];w++){
 const levels=[];for(let n=5;n<=19;n++)if(RS.makeLevel(w,n).par===1)levels.push(n);
 if(!levels.length)continue;
 let ns=[levels[0],levels.at(-1)].filter((n,i,a)=>a.indexOf(n)===i);
 for(let n of ns){let L=RS.makeLevel(w,n),base=candidates.filter(([a,p])=>one(L,a,p)).length;let clone=JSON.parse(JSON.stringify(L));let mul=1.14+(w-1)*.008;clone.racs.forEach(r=>r.hpMul=mul);let tuned=candidates.filter(([a,p])=>one(clone,a,p)).length;
  let o={w,n,base,tuned,candidates:candidates.length,mul:+mul.toFixed(2)};out.push(o);console.log(JSON.stringify(o));}
}
