// Prueba cada armadillo (su habilidad) y cada mapache/jefe (vida, golpes, escudo, vuelo)
global.planck=require(__dirname+'/../www/js/planck.min.js');var RS=require(__dirname+'/../www/js/data.js');global.RS=RS;require(__dirname+'/../www/js/phys.js');
var I=RS.SHAPE_IDX,V=planck.Vec2,bad=0,ok=0;function chk(n,c,i){console.log((c?'OK   ':'FALLO ')+n+(i?' · '+i:''));c?ok++:bad++;}
function fin(P){var r=true;P.blocks.concat(P.racs).concat(P.balls).forEach(function(u){var q=u.body.getPosition();if(!isFinite(q.x)||!isFinite(q.y))r=false;});return r;}
function fort(){var ps=[],M=[0,1,2,3,4,0];for(var i=0;i<6;i++)ps.push({s:I.bloque,m:M[i],x:20,y:0.5+i});ps.push({s:I.tablon,m:0,x:20,y:6.25});
 [[0,1,2],[3,3,2]].forEach(function(){});for(var j=0;j<4;j++)ps.push({s:I.cubo,m:j%2?2:4,x:23,y:0.5+j});
 return {pieces:ps,gems:[{x:23,y:4+RS.GEM_R,c:0}],racs:[{t:0,x:17.5,y:0},{t:0,x:20,y:6.5},{t:1,x:25,y:0},{t:2,x:23,y:4.5}]};}
var NEAR={boom:1,magma:1,shard:1,freeze:1,tornado:1,vine:1,astral:1,lead:1,slam:1,royal:1,magnet:1,stick:1};
function shot(arm,useAb,trig){trig=trig||(NEAR[RS.ARMS[arm].abil]?17.2:11.5);var P=new RS.Phys(fort());for(var i=0;i<90;i++)P.step(1/60);P.time=2;var u=P.launch(arm,V(3,2),0.42,0.78),fired=false,kind=null,err=null,maxBalls=1,r0=u.r;
 try{for(var i=0;i<480;i++){P.step(1/60);maxBalls=Math.max(maxBalls,P.balls.filter(function(b){return !b.dead}).length);
  if(useAb&&!fired&&u.body.getPosition().x>trig){fired=true;kind=P.ability(u,{x:20,y:2});var rAfter=u.r;}}}catch(e){err=e.message;}
 var dmg=P.blocks.reduce(function(a,b){return a+(b.hp0-Math.max(0,b.hp))},0),rd=P.racs.reduce(function(a,r){return a+(r.hp0-Math.max(0,r.hp))},0);
 return {P:P,kind:kind,err:err,dmg:dmg,rd:rd,ko:P.racs.filter(function(r){return r.ko}).length,maxBalls:maxBalls,fin:fin(P),gems:P.gems.filter(function(g){return g.freed}).length,u:u,r0:r0};}
console.log('== ARMADILLOS ==');
var base=shot(0,false);console.log('referencia sin habilidad: daño '+base.dmg.toFixed(0)+' a mapaches '+base.rd.toFixed(0));
var expect={split:function(r){return r.maxBalls>=3},mirror:function(r){return r.maxBalls>=2},royal:function(r){return r.maxBalls>=6},boom:function(r){return r.u.dead},magma:function(r){return r.u.dead},shard:function(r){return r.u.dead},grow:function(r){return r.u.r>r.r0*2}};
RS.ARMS.forEach(function(a,i){var r=null,best=-1,bt=0;for(var tx=8;tx<=19.5;tx+=1.5){var q=shot(i,true,tx),v=q.dmg+q.rd*3+q.ko*40;if(!r||v>best){r=q;best=v;bt=tx;}}var pl=shot(i,false),sc=r.dmg+r.rd*2,sp=pl.dmg+pl.rd*2;
 var sc=r.dmg+r.rd*3+r.ko*40,sp=pl.dmg+pl.rd*3+pl.ko*40;var e=expect[r.kind],good=!r.err&&r.fin&&r.kind===a.abil&&(!e||e(r));
 chk((i+1)+' '+a.name+' ('+a.abil+')',good,'daño '+r.dmg.toFixed(0)+' mapaches '+r.rd.toFixed(0)+' KO '+r.ko+' (mejor momento x='+bt+')'+' · sin habilidad '+pl.dmg.toFixed(0)+'/'+pl.rd.toFixed(0)+(r.err?' ERROR '+r.err:'')+(sc<sp*0.5?'  ⚠ la habilidad rinde menos que no usarla':''));});
console.log('== MAPACHES ==');
RS.RACS.forEach(function(T,k){var P=new RS.Phys({pieces:[{s:I.bloque,m:1,x:14,y:0.5}],gems:[],racs:[{t:k,x:14,y:1}]});for(var i=0;i<120;i++)P.step(1/60);P.time=2;var r=P.racs[0],q=r.body.getPosition(),err=null;
 var stand=Math.abs(q.x-14)<0.3&&(T.fly?q.y>1.3:Math.abs(q.y-(1+r.h/2))<0.15);
 P.hurtRac(r,10,true);var front=r.hp0-r.hp;var expF=T.shieldFront?3.5:10;
 try{var u=P.launch(0,V(6,1.6),0,0.9);for(var i=0;i<240;i++)P.step(1/60);}catch(e){err=e.message;}
 chk((k+1)+' '+T.name,!err&&fin(P)&&stand&&Math.abs(front-expF)<0.6&&(r.ko||r.hp<r.hp0-10),'vida '+r.hp0+' · golpe de frente quita '+front.toFixed(1)+(T.shieldFront?' (escudo)':'')+(T.fly?' · vuela':'')+' · tras el armadillo: '+(r.ko?'K.O.':'vida '+Math.max(0,r.hp).toFixed(0))+(stand?'':' ⚠ no se queda quieto'));});
console.log('== JEFES ==');
RS.BOSSES.forEach(function(B,k){var P=new RS.Phys({pieces:[],gems:[],racs:[{t:0,x:14,y:0,boss:true,bi:k,w:1}]});for(var i=0;i<120;i++)P.step(1/60);P.time=2;var r=P.racs[0],err=null;
 try{for(var n=0;n<6&&!r.ko;n++){var u=P.launch(0,V(6,1.8),0.05,1);for(var i=0;i<200;i++)P.step(1/60);}}catch(e){err=e.message;}
 chk('jefe '+(k+1)+' '+B.name+' ('+B.act+')',!err&&fin(P)&&r.hp<r.hp0,'vida '+r.hp0+' → '+Math.max(0,r.hp).toFixed(0)+(r.ko?' K.O.':''));});
console.log(ok+' bien, '+bad+' fallos');process.exit(bad?1:0);
