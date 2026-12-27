'use strict';
const assert=require('node:assert/strict');
global.planck=require('../www/js/planck.min.js');const RS=require('../www/js/data');global.RS=RS;require('../www/js/phys');require('../www/js/levels');
const shots=require('./normal_difficulty_witness.json');
function verify(L,a,p){let P=new RS.Phys(L),x=Math.cos(a),y=Math.sin(a);P.launch(L.arms[0],{x:.1+x*1.62,y:1.2+y*1.62},a,p);for(let t=0;t<420;t++){P.step(1/60);P.drain();if(t>90&&P.settled())break;}return P.racsLeft()===0;}
for(let k of Object.keys(shots)){let [w,n]=k.split('-').map(Number),L=RS.makeLevel(w,n);assert.equal(L.par,1);assert.ok(verify(L,...shots[k]),k+' no tiene tiro ganador');}
for(let n=1;n<=5;n++){assert.equal(RS.NORMAL_HP['1-'+n],undefined);assert.equal(RS.NORMAL_GUARD['1-'+n],undefined);}
console.log('OK '+Object.keys(shots).length+' niveles reforzados: conservan tiro ganador y par; tutorial intacto.');
