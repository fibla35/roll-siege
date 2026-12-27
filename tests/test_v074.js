// Regresión de 0.7.4: cola, economía y persistencia de premios.
'use strict';
const assert = require('node:assert/strict');
const vm = require('node:vm');
const fs = require('node:fs');
global.planck = require('../www/js/planck.min.js');
const RS = require('../www/js/data.js'); require('../www/js/phys.js'); require('../www/js/levels.js');
let count = 0;
for (let w=1;w<=18;w++) for(let n=1;n<=20;n++){
  const L=RS.makeLevel(w,n), again=RS.makeLevel(w,n);
  assert.deepEqual(L,again);
  if(L.par) assert.ok(L.arms.length>=L.par+(w<=2?2:1)+(L.boss?1:0),w+'-'+n);
  assert.ok(L.arms.every(i=>RS.ARMS[i].world<=w));
  count++;
}
console.log('OK: '+count+' colas normales deterministas, con el margen previsto.');
const el=()=>({style:{},classList:{add(){},remove(){},contains(){return true;}}});
let snapshot, calls=0;
RS.save={coins:300,stars:{},cards:{},armLv:{},skins:[],chests:[],ach:{},st:{},boosts:{}};
RS.persist=()=>{snapshot=JSON.parse(JSON.stringify(RS.save));calls++;return true;};
RS.toast=()=>{}; RS.Audio={sfx(){}};
vm.runInNewContext(fs.readFileSync(require.resolve('../www/js/extras.js'),'utf8'),{RS,document:{getElementById:el},setTimeout(){}});
const E=RS.Extras;
E.armOpen=i=>i===0; E.canCollectCampaignGems=()=>false;
E.init();
assert.equal(E.campaignCoins(0,3,true,false),215);
assert.equal(E.campaignCoins(3,3,true,false),20);
assert.equal(E.campaignCoins(2,3,true,false),35);
assert.equal(E.campaignCoins(0,3,true,true),430);
assert.equal(E.campaignCoins(3,3,true,true),40);
const r={win:true,stars:3,used:1};
E.levelEnd({kind:'camp',n:20,w:1,firstClear:true,level:{}},r);
E.levelEnd({kind:'camp',n:20,w:1,firstClear:false,level:{}},r);
assert.equal(RS.save.chests.length,1);
console.log('OK: jefe normal/difícil, recompensa inicial y repetición.');
for(let i=0;i<30;i++){delete RS.save.daily; assert.ok(!E.daily().list.some(m=>m.id==='gem'));}
let d=E.daily();d.list=[{id:'gem',goal:3,prog:0,claimed:false,rw:50,txt:'Recupera 3 gemas'}, {id:'win',goal:4,prog:0},{id:'ko',goal:25,prog:0}];
E.daily();assert.ok(!d.list.some(m=>m.id==='gem'));assert.equal(new Set(d.list.map(m=>m.id)).size,3);
d.list[0]={id:'gem',goal:3,prog:1,claimed:false,rw:50};E.daily();assert.equal(d.list[0].prog,1);assert.equal(d.list[0].id,'gem');
console.log('OK: misiones accesibles y migración sin borrar progreso.');
let before=RS.save.coins, n0=calls;
assert.equal(E.claimWheelPrize(0),'+50 monedas');
assert.equal(snapshot.coins,before+50);assert.equal(calls,n0+1);assert.ok(snapshot.wheelDay);
assert.equal(E.claimWheelPrize(0),null);assert.equal(RS.save.coins,before+50);
RS.save=JSON.parse(JSON.stringify(snapshot));assert.equal(E.claimWheelPrize(0),null);
delete RS.save.wheelDay;E.claimWheelPrize(8);assert.equal(RS.save.cards[0],4);
console.log('OK: ruleta guardada de forma atómica, no duplicable tras reinicio; cartas disponibles.');
