'use strict';
const assert=require('node:assert/strict');
global.planck=require('../www/js/planck.min.js');const RS=require('../www/js/data');global.RS=RS;require('../www/js/phys');
const V=planck.Vec2;
const arm=k=>RS.ARMS.findIndex(a=>a.abil===k);
function settle(P,n){for(let i=0;i<n;i++){P.step(1/60);P.drain();}}
function ghost(use){
 const P=new RS.Phys({pieces:[{s:RS.SHAPE_IDX.cimiento,m:5,x:12,y:.5}],gems:[],racs:[{t:0,x:15,y:0}]});
 settle(P,90);const u=P.launch(arm('ghost'),V(8,.8),0,.8);if(use)assert.equal(P.ability(u),'ghost');settle(P,120);
 return {hp:P.racs[0].hp,wall:P.blocks[0].hp};
}
function boomerang(use){
 const P=new RS.Phys({pieces:[],gems:[],racs:[{t:0,x:15,y:0}]});
 settle(P,90);const u=P.launch(arm('boomerang'),V(18,.8),0,.65);
 if(use)assert.equal(P.ability(u),'boomerang');settle(P,100);
 return P.racs[0].hp;
}
const a=ghost(false),b=ghost(true),c=boomerang(false),d=boomerang(true);
console.log({ghost:{without:a,with:b},boomerang:{without:c,with:d}});
assert.ok(b.hp<a.hp,'Fantasma must bypass the wall and hit the guard');
assert.ok(b.wall>=a.wall,'Fantasma should avoid damaging the wall');
assert.ok(d<c,'Bumerán must be able to hit a guard from behind');
console.log('OK: both abilities useful in their intended tactical situations.');
