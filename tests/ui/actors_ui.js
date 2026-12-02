const puppeteer=require('puppeteer-core');(async()=>{const b=await puppeteer.launch({executablePath:'/usr/bin/google-chrome',args:['--no-sandbox']});const p=await b.newPage();const errs=[];p.on('pageerror',e=>errs.push(e.message));
await p.setViewport({width:1600,height:1000});await p.goto('http://localhost:8123/index.html');await p.waitForFunction(()=>document.getElementById('title').classList.contains('show'),{timeout:90000});
const res=await p.evaluate(async()=>{
  const sh=[];for(let i=1;i<=10;i++)sh.push('rac'+i);for(let i=1;i<=7;i++)sh.push('boss'+i);sh.push('arm_master','arm2_master','blk_bandido0');await RS.need(sh.filter(n=>RS.atlas[n]));
  const cv=document.createElement('canvas');cv.width=1600;cv.height=1000;cv.style='position:fixed;left:0;top:0;z-index:999;background:#8bc';document.body.appendChild(cv);const ctx=cv.getContext('2d');ctx.font='10px sans-serif';
  const SC=52,miss=[];let x=40,y=80;
  const box=(cx,cy,w,h)=>{ctx.strokeStyle='#f00';ctx.strokeRect(cx-w*SC/2,cy-h*SC/2,w*SC,h*SC);};
  // un cubo de referencia
  RS.drawBlock(ctx,'bandido',{s:0,m:1},false,20,y,0,SC);
  RS.RACS.forEach((T,i)=>{const r={T:T,w:T.w,h:T.h,idx:i,ko:false,boss:false};const cy=y;RS.drawRac(ctx,r,x+20,cy,0,SC,0);box(x+20,cy,T.w,T.h);ctx.fillStyle='#000';ctx.fillText(T.id,x,cy+40);
    const shn='rac'+(Math.floor(i/3)+1);if(!RS.atlas[shn])miss.push(shn);x+=52;if(x>1560){x=40;y+=110;}});
  x=60;y+=160;
  RS.BOSSES.forEach((B,i)=>{const k=1.9,r={T:RS.RACS[0],w:0.7*k,h:0.9*k,idx:i,ko:false,boss:true,bi:i};RS.drawRac(ctx,r,x+20,y,0,SC,0);box(x+20,y,r.w,r.h);ctx.fillStyle='#000';ctx.fillText(B.name.slice(0,12),x-10,y+60);
    const shn='boss'+(Math.floor(i/3)+1);if(!RS.atlas[shn])miss.push(shn);x+=78;if(x>1540){x=60;y+=150;}});
  x=40;y+=130;
  RS.ARMS.forEach((A,i)=>{const s=RS.armSprite(i,'ball'),rr=RS.PHYS.ballR*SC;if(!RS.atlas[s[0]])miss.push(s[0]);RS.drawSp(ctx,s[0],s[1],x+rr,y,2*rr,2*rr);ctx.strokeStyle='#f00';ctx.beginPath();ctx.arc(x+rr,y,rr,0,7);ctx.stroke();ctx.fillStyle='#000';ctx.fillText(A.id,x,y+34);x+=62;});
  return {miss:[...new Set(miss)]};
});
await p.screenshot({path:'shots/actors.png'});
// acciones de los mapaches en una partida de verdad
const acts=await p.evaluate(async()=>{
  const sleep=m=>new Promise(r=>setTimeout(r,m));const out={};
  for(const a of ['sling','bomb','freezeCannon','pie','repair','repairAll','steal','alarm','ward','wardAll']){
    document.querySelectorAll('.modal.show').forEach(m=>m.classList.remove('show'));
    RS._dbg.startLevel(1,2,true);await sleep(1800);const G=RS._dbg.game,P=G.phys;
    P.racs.forEach(r=>{r.T=Object.assign({},r.T,{act:a==='repairAll'||a==='wardAll'?null:a});});
    if(a==='repairAll'||a==='wardAll'){P.racs[0].boss=true;P.racs[0].bi=RS.BOSSES.findIndex(B=>B.act===a);}
    P.blocks.forEach(b=>{b.hp=b.hp0*0.5;});P.score=2000;G.cap=1;G.jitter=0;
    let splat=false;const o=G.o.onSplat;G.o.onSplat=()=>{splat=true;};
    G.level.enemyActs=3;const ok=G.enemyTurn();await sleep(2600);
    out[a]={turn:ok,cap:G.cap,jitter:G.jitter,score:P.score,helmets:P.racs.filter(r=>r.helmet).length,shields:P.racs.filter(r=>r.shield).length,repaired:P.blocks.filter(b=>b.hp>=b.hp0).length,splat};
    G.o.onSplat=o;
  }
  return out;
});
console.log(JSON.stringify(res));for(const k in acts)console.log(k,JSON.stringify(acts[k]));console.log('ERR',errs.join(' | ')||'ninguno');await b.close();})();
