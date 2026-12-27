'use strict';
const assert=require('node:assert/strict');
global.planck=require('../www/js/planck.min.js');const RS=require('../www/js/data');global.RS=RS;require('../www/js/phys');require('../www/js/levels');
let counts={normal:0,hard:0,mount:0,event:0},problems=[];
function check(mode,key,L){counts[mode]++;let P=new RS.Phys(L);for(let t=0;t<300;t++){P.step(1/60);P.drain();}let moved=P.blocks.filter(b=>!b.dead&&Math.hypot(b.body.getPosition().x-b.p.x,b.body.getPosition().y-b.p.y)>.25).length;if(moved||P.destroyed||P.gemsLeft()<P.gems.length||P.racsLeft()<P.racs.length)problems.push({mode,key,moved,destroyed:P.destroyed,gems:P.gems.length-P.gemsLeft(),ko:P.racs.length-P.racsLeft()});}
for(let w=1;w<=18;w++){for(let n=1;n<=20;n++){check('normal',w+'-'+n,RS.makeLevel(w,n));check('hard',w+'-'+n,RS.makeHardLevel(w,n));}for(let n=1;n<=10;n++)check('mount',w+'-'+n,RS.makeMountainLevel(w,n));}
for(let e of Object.keys(RS.EVENTS))for(let n=1;n<=10;n++)check('event',e+'-'+n,RS.makeEventLevel(e,n));
console.log(JSON.stringify({counts,problems},null,2));assert.equal(problems.length,0);
