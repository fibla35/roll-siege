'use strict';
const assert=require('node:assert/strict'), vm=require('node:vm'), fs=require('node:fs');
global.planck=require('../www/js/planck.min.js');const RS=require('../www/js/data');global.RS=RS;require('../www/js/phys');require('../www/js/levels');
global.window=global;global.devicePixelRatio=1;global.addEventListener=global.removeEventListener=global.requestAnimationFrame=global.cancelAnimationFrame=()=>{};
global.document={hidden:false,querySelector:()=>null};RS.save={gfx:'low',fx:false};RS.stage={x:0,y:0,w:960,h:540};RS.Audio=new Proxy({},{get:()=>()=>{}});
for(const f of ['game','builder','progress'])vm.runInThisContext(fs.readFileSync(__dirname+'/../www/js/'+f+'.js','utf8'));
const P=RS.Progress, clone=x=>JSON.parse(JSON.stringify(x));
const ctx=new Proxy({measureText:s=>({width:s.length*10}),createLinearGradient:()=>({addColorStop(){}}),createRadialGradient:()=>({addColorStop(){}})},{get:(o,k)=>k in o?o[k]:()=>{},set:(o,k,v)=>(o[k]=v,true)});
const canvas={getContext:()=>ctx,addEventListener(){},removeEventListener(){},setPointerCapture(){}};
let S={coins:300,resistance:P.newRun(125),resistanceBest:0,layout:{sentinel:1}};
assert.ok(P.valid(S.resistance.layout,S.resistance));assert.equal(P.cleanRun(S.resistance).wave,1);
for(let wave=1;wave<=150;wave++){
 const r=S.resistance,spec=P.spec(wave);assert.equal(r.wave,wave);assert.ok(spec.shots<=16&&spec.damage<=2.8);
 assert.ok(P.resolve(S,wave,{win:true,score:4000,lostPieces:[],lostGems:[]}));
 assert.equal(P.resolve(S,wave,{win:true}),false);assert.ok(P.choose(r,'build'));assert.equal(P.choose(r,'build'),false);
 assert.ok(r.budget<=480);assert.equal(P.cleanRun(r).wave,wave+1);
}
assert.equal(S.resistanceBest,150);assert.ok(P.resolve(S,151,{win:false,lostGems:[0,1,2],lostPieces:[0]}));assert.ok(S.resistance.ended);assert.deepEqual(S.layout,{sentinel:1});
assert.ok(!P.allowed({s:RS.SHAPE_IDX.torreta,m:3},1));assert.ok(P.allowed({s:RS.SHAPE_IDX.torreta,m:3},5));
const B=new RS.Builder(canvas,{clan:'japon',layout:{pieces:[],gems:[],deco:[]},wave:1,limitW:18,limitH:9,gemCap:2,budget:28});
assert.ok(B.why({s:0,m:0,x:19,y:.5},1));assert.ok(B.why({s:0,m:7,x:4,y:.5},1));B.destroy();
function gravity(r){let b=new RS.Builder(canvas,{clan:'japon',layout:r.layout,wave:r.wave,budget:r.budget});b.testGravity();for(let i=0;i<130;i++)b.update(1/60);assert.ok(b.stable,'unstable reference wave '+r.wave);b.destroy();}
gravity(P.newRun(125));
function level(r){
 const sp=P.spec(r.wave);sp.intercepts+=r.charge;
 return {pieces:r.layout.pieces.map(p=>({...p,x:p.x+16})),gems:r.layout.gems.map(g=>({...g,x:g.x+16})),arms:[],racs:[],end:31,stars:[1,2,3],resistance:sp,challengeSeed:(r.seed+r.wave*1337)>>>0};
}
function play(r,intercept,mask){
 const g=new RS.Game(canvas,level(r),{defense:true,clan:'japon'});let last=-1,heavy=false,rear=false,used=0;
 for(let t=0;t<24000&&!g.ended;t++){g.update(1/60);
  if(g.state==='flight'&&g.dShots!==last){last=g.dShots;let u=g.phys.activeBall();if(u){heavy ||= u.heavy;rear ||= g.enemySide===-1;if(intercept&&g.intercepts&&(mask!=null?((mask>>g.dShots)&1):(g.dShots<g.intercepts||g.dShots%2===0))){const p=u.body.getPosition(),before=g.intercepts;g.onDown({pointerId:1,clientX:g.sx(p.x)/g.dpr,clientY:g.sy(p.y)/g.dpr});g.ptrs={};used+=before-g.intercepts;}}}
 }
 assert.ok(g.ended,'wave did not end '+r.wave);let out={...g.result,heavy,rear,used};g.destroy();return out;
}
S={coins:300,resistance:P.newRun(125),resistanceBest:0,layout:{sentinel:1}};
for(let w=1;w<=10;w++){
 let r=S.resistance,m=w>=7?3:1,ps=[];
 for(let x of [8,12,7,13,6,14]){let add=[0,1,2].map(j=>({s:RS.SHAPE_IDX.cubo,m,x,y:j+.5,rot:0})); if(P.cost({pieces:ps.concat(add)})+6<=r.budget)ps.push(...add);}
 ps.push({s:RS.SHAPE_IDX.viga,m,x:10,y:3.25,rot:0});
 if(w>=5)for(let x of [8,12]){let add={s:0,m,x,y:4,rot:0};if(P.cost({pieces:ps.concat(add)})<=r.budget)ps.push(add);}
 if(w===10){ps=[]; for(let x of [4,10,16]){ps.push({s:RS.SHAPE_IDX.escudo,m:4,x,y:1,rot:0});for(let j=0;j<3;j++)ps.push({s:0,m:3,x:x-1.6,y:j+.5,rot:0});}}
 r.layout={pieces:ps,gems:Array.from({length:r.gemCap},(_,i)=>({x:w===10?[4,10,16][i]:9+i,y:RS.GEM_R,c:i})),deco:[],sign:null};
 assert.ok(P.valid(r.layout,r),'valid '+w);gravity(r);let result=play(r,true);if(w===10&&!result.win){for(let mask=0;mask<256;mask++)if(mask.toString(2).replace(/0/g,'').length===4){let a=play(r,true,mask);if(a.win){console.log('boss mask',mask);result=a;break;}}}console.log('Wave',w,result.win,'gems',result.gems-result.gemsGot,'deflections',result.used,'heavy',result.heavy);assert.ok(result.win,'reference strategy lost '+w);assert.ok(P.resolve(S,w,result));assert.ok(P.choose(r,r.gemCap<3?'gem':'guard'));
}
for(let w of [11,20,50]){let r=P.newRun(125);r.wave=w;let a=play(r,false),b=play(r,false);assert.deepEqual(a,b);console.log('Stress',w,a.win,'heavy',a.heavy,'rear',a.rear);if(w===11)assert.ok(a.rear);}
console.log('OK: 150 progression transitions, isolation, limits, 10 actual consecutive wins, deterministic late waves.');
