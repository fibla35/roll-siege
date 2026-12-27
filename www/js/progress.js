// Progresión independiente de Resistencia; lógica sin DOM para pruebas y guardado.
(function(RS){
  var P=RS.Progress={}, copy=function(x){return JSON.parse(JSON.stringify(x));};
  function num(x,lo,hi,d){return Number.isFinite(x)?Math.max(lo,Math.min(hi,Math.floor(x))):d;}
  P.spec=function(w){w=num(w,1,100000,1);var boss=w%10===0,mini=w%5===0&&!boss;
    return {wave:w,boss:boss,mini:mini,shots:Math.min(16,3+Math.floor((w-1)/3)+(boss?2:mini?1:0)),damage:Math.min(2.8,.95+w*.045+(boss?.22:mini?.10:0)),intercepts:2,width:Math.min(30,18+Math.floor((w-1)/10)*4),height:Math.min(16,9+Math.floor((w-1)/10)*2),material:Math.min(8,1+Math.floor((w-1)/3)),rear:w>=11};};
  var traps={spring:3,wall:3,spikes:5,turret:5,fan:7,tar:7,shield:10,decoy:10,magnet:12,net:12,pendulum:15};
  P.allowed=function(p,w){if(!p||!RS.MATS[p.m])return false;var sh=RS.SHAPES[p.s], sp=P.spec(w);return !!sh&&!sh.hidden&&sh.cat!=='boom'&&sh.cat!=='cage'&&(sh.trap?(w>=(traps[sh.trap]||15)):RS.MATS[RS.pieceMat(p)].lvl<=sp.material);};
  P.cost=function(L){return L.pieces.reduce(function(n,p){return n+RS.pieceCost(p);},0);};
  P.layout=function(L){if(!L||!Array.isArray(L.pieces)||!Array.isArray(L.gems))return null;
    var o={pieces:[],gems:[],deco:[],sign:null};
    L.pieces.slice(0,600).forEach(function(p){if(!p||!Number.isInteger(p.s)||!Number.isInteger(p.m)||!RS.SHAPES[p.s]||!RS.MATS[p.m]||!Number.isFinite(p.x)||!Number.isFinite(p.y))return;
      var q=Object.assign({},p);q.rot=num(q.rot,0,5,0);if(q.len!=null)q.len=num(q.len,1,6,1);['treasure','arm','hp','static','orig','bad','noTie'].forEach(function(k){delete q[k];});var b=RS.pieceAABB(q);if(b.x0>=-.02&&b.x1<=30.02&&b.y0>=-.02&&b.y1<=16.02)o.pieces.push(q);});
    L.gems.slice(0,3).forEach(function(g){if(g&&Number.isFinite(g.x)&&Number.isFinite(g.y)&&g.x>=.3&&g.x<=29.7&&g.y>=0&&g.y<=16)o.gems.push({x:g.x,y:g.y,c:num(g.c,0,2,o.gems.length)});});
    if(Array.isArray(L.deco))o.deco=L.deco.slice(0,60).filter(function(d){return d&&Number.isFinite(d.x)&&Number.isFinite(d.y)&&Number.isInteger(d.d)&&d.d>=0&&d.d<100;});
    return o;};
  P.newRun=function(seed){var pieces=[];[8,12].forEach(function(x){for(var j=0;j<3;j++)pieces.push({s:RS.SHAPE_IDX.cubo,m:j===0?1:0,x:x,y:j+.5,rot:0});});pieces.push({s:RS.SHAPE_IDX.viga,m:0,x:10,y:3.25,rot:0});
    return {seed:seed>>>0,wave:1,budget:28,gemCap:3,charge:0,score:0,stable:true,pending:false,ended:false,layout:{pieces:pieces,gems:[9,10,11].map(function(x,i){return{x:x,y:RS.GEM_R,c:i};}),deco:[],sign:null},repair:null,lost:0};};
  P.cleanRun=function(r){if(!r||!Number.isFinite(r.seed))return null;var L=P.layout(r.layout);if(!L)return null;
    var out={seed:r.seed>>>0,wave:num(r.wave,1,100000,1),budget:num(r.budget,28,480,28),gemCap:num(r.gemCap,0,3,3),charge:num(r.charge,0,2,0),score:num(r.score,0,1e12,0),stable:r.stable===true,pending:r.pending===true&&!r.ended,ended:r.ended===true,layout:L,repair:P.layout(r.repair),lost:num(r.lost,0,600,0)};if(JSON.stringify(L.pieces)!==JSON.stringify(r.layout.pieces)||JSON.stringify(L.gems)!==JSON.stringify(r.layout.gems)||!P.valid(L,out))out.stable=false;return out;};
  P.valid=function(L,r){if(!L||!L.pieces.length||!L.gems.length||L.gems.length>r.gemCap||P.cost(L)>r.budget||L.pieces.length>600||L.pieces.filter(function(p){return RS.SHAPES[p.s].trap;}).length>RS.MAX_TRAPS)return false;var s=P.spec(r.wave);return L.pieces.every(function(p){var b=RS.pieceAABB(p);return P.allowed(p,r.wave)&&b.x0>=-.02&&b.y0>=-.02&&b.x1<=s.width+.02&&b.y1<=s.height+.02;})&&L.gems.every(function(g){return g.x>=.3&&g.x<=s.width-.3&&g.y>=0&&g.y<=s.height-.3;});};
  P.resolve=function(S,wave,result){var r=S.resistance;if(!r||r.ended||r.pending||r.wave!==wave)return false;
    var old=copy(r.layout), ps=new Set(result.lostPieces||[]), gs=new Set(result.lostGems||[]);
    r.layout.pieces=r.layout.pieces.filter(function(p,i){return !ps.has(i);});r.layout.gems=r.layout.gems.filter(function(g,i){return !gs.has(i);});r.lost=old.pieces.length-r.layout.pieces.length;r.gemCap=r.layout.gems.length;r.stable=false;r.charge=0;
    if(!result.win||!r.gemCap){r.ended=true;return {win:false,gained:0};}
    r.score+=Math.max(0,Math.floor(result.score||0));r.repair=old;r.budget=Math.min(480,r.budget+Math.max(3,8-r.lost)+(wave%5===0?6:0));r.wave++;r.pending=true;
    var best=S.resistanceBest||0,gain=wave>best?(wave%10===0?45:wave%5===0?25:10):0;S.resistanceBest=Math.max(best,wave);S.coins+=gain;return {win:true,gained:gain};};
  P.choose=function(r,k){if(!r||!r.pending||r.ended)return false;
    if(k==='build')r.budget=Math.min(480,r.budget+12);
    else if(k==='repair'){if(r.lost&&r.repair){r.layout.pieces=copy(r.repair.pieces);}else r.budget=Math.min(480,r.budget+8);}
    else if(k==='gem'){if(r.gemCap>=3)return false;r.gemCap++;}
    else if(k==='guard')r.charge=2;else return false;
    r.pending=false;r.repair=null;r.stable=false;return true;};
  // Conserva el progreso antiguo; normaliza los campos críticos para evitar pantallas bloqueadas.
  function isMap(x){return !!x&&typeof x==='object'&&!Array.isArray(x);}
  function mapNum(x,hi){var out={};if(isMap(x))Object.keys(x).forEach(function(k){if(/^(?:[HM]?[0-9]+-[0-9]+|(?:ev:)?[A-Za-z0-9_-]+)$/.test(k)&&Number.isFinite(x[k])&&k!=='__proto__'&&k!=='constructor'&&k!=='prototype')out[k]=num(x[k],0,hi,0);});return out;}
  P.clean=function(S){S.stars=mapNum(S.stars,3);S.best=mapNum(S.best,1e12);S.coins=num(S.coins,0,1e9,300);S.trophies=num(S.trophies,0,1e9,0);
    if(S.clan&&!RS.CLANS[S.clan])S.clan=null;S.name=typeof S.name==='string'?S.name.slice(0,20):'';S.cannon=num(S.cannon,0,3,0);
    var v=isMap(S.vol)?S.vol:{};S.vol={music:Number.isFinite(v.music)?Math.max(0,Math.min(1,v.music)):.6,sfx:Number.isFinite(v.sfx)?Math.max(0,Math.min(1,v.sfx)):.8};
    ['cards','armLv','ach','st','defLoss'].forEach(function(k){if(!isMap(S[k]))S[k]={};});['skins','chests','defLog'].forEach(function(k){if(!Array.isArray(S[k]))S[k]=[];});
    if(S.layout&&(!Array.isArray(S.layout.pieces)||!Array.isArray(S.layout.gems))){S.layout=null;S.stable=false;}
    S.resistance=P.cleanRun(S.resistance);S.resistanceBest=num(S.resistanceBest,0,100000,0);if(S.resistanceBest)S.st.def=Math.max(Number(S.st.def)||0,1);return S;};
  P.nextCampaign=function(S){for(var w=1;w<=RS.WORLDS.length;w++)for(var n=1;n<=20;n++)if(!(S.stars[w+'-'+n]>0))return {w:w,n:n};return null;};
})(typeof window==='undefined'?global.RS:window.RS);
