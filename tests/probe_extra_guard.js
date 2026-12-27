'use strict';
global.planck=require('../www/js/planck.min.js');const RS=require('../www/js/data');global.RS=RS;require('../www/js/phys');require('../www/js/levels');
const cand=[];for(let a of [.15,.35,.55,.75,.95])for(let p=.45;p<1.01;p+=.05)cand.push([a,p]);
function simulate(L,ss){let P=new RS.Phys(L);for(let k=0;k<ss.length;k++){let [a,p]=ss[k],x=Math.cos(a),y=Math.sin(a);P.launch(L.arms[k],{x:.1+x*1.62,y:1.2+y*1.62},a,p);for(let t=0;t<420;t++){P.step(1/60);P.drain();if(t>90&&P.settled())break;}P.balls.forEach(u=>{u.dead=true;P.dead.push(u.body);});P.step(1/60);P.drain();if(!P.racsLeft())return {win:true,score:P.score,used:k+1,left:0};}return {win:false,score:P.score,left:P.racsLeft(),used:ss.length};}
for(const [w,n] of [[11,1],[15,17],[16,13],[17,7]]){if(process.argv[2]&&+process.argv[2]!==w)continue;
 let L=RS.makeLevel(w,n);L.racs.push({x:L.end+.2,y:0,t:2,hpMul:1.15});L.end+=1.5;let S=new RS.Phys(L);
 for(let t=0;t<300;t++){S.step(1/60);S.drain();}if(S.racsLeft()!==S.racs.length||S.destroyed){console.log(JSON.stringify({w,n,fail:'unstable'}));continue;}
 let first=cand.map(c=>({c,r:simulate(L,[c])})),one=first.filter(q=>q.r.win);if(one.length){console.log(JSON.stringify({w,n,one:one.length,shots:[one[0].c]}));continue;}
 first.sort((a,b)=>a.r.left-b.r.left||b.r.score-a.r.score);
 let solution=null;for(let q of first.slice(0,4)){for(let c of cand){let r=simulate(L,[q.c,c]);if(r.win){solution=[q.c,c];break;}}if(solution)break;}
 console.log(JSON.stringify({w,n,one:0,shots:solution}));
}
