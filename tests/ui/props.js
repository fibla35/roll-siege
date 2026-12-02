// auditoría de proporciones: cada pieza dibujada con su física encima
const puppeteer=require('puppeteer-core');(async()=>{const b=await puppeteer.launch({executablePath:'/usr/bin/google-chrome',args:['--no-sandbox']});const p=await b.newPage();
await p.setViewport({width:1600,height:1200});await p.goto('http://localhost:8123/index.html');await p.waitForFunction(()=>document.getElementById('title').classList.contains('show'),{timeout:90000});
const rep=await p.evaluate(async()=>{
  await RS.need(['traps','traps2','refs','refs2','shield','pendulum','blk_new','blk_bandido0','blk_bandido1','blk_bandido2','blk_bandido3','arm_master','rac1']);
  const cv=document.createElement('canvas');cv.width=1600;cv.height=1200;cv.style='position:fixed;left:0;top:0;z-index:999;background:#7ab';document.body.appendChild(cv);const ctx=cv.getContext('2d');
  const SC=46,list=RS.SHAPES.map((s,i)=>[s,i]).filter(([s])=>!s.hidden&&!s.cage&&(s.cat||true)),out=[];let x=10,y=10,rowH=0;
  ctx.font='11px sans-serif';
  for(const [s,i] of list){
    const w=(s.w||1)*SC,h=(s.h||1)*SC;if(x+w+20>1590){x=10;y+=rowH+28;rowH=0;}
    const cx=x+w/2,cy=y+h/2,pc={s:i,m:s.mat!=null?s.mat:1,x:0,y:s.h/2,rot:0,flip:false};
    if(s.tie)pc.len=s.w;
    ctx.strokeStyle='#ff0';ctx.setLineDash([3,3]);ctx.strokeRect(x,y,w,h);ctx.setLineDash([]);
    RS.drawBlock(ctx,'bandido',pc,false,cx,cy,0,SC,null,null,null);
    // física
    let fx=null;
    if(!s.tie){const P=new RS.Phys({pieces:[pc],gems:[]},{noWeld:true,noDamage:true});const bd=(P.blocks[0]||{}).body;
      if(bd){let a=null;for(let f=bd.getFixtureList();f;f=f.getNext()){const sh=f.getShape(),t=sh.getType();ctx.strokeStyle=f.isSensor()?'#0ff':'#f00';ctx.lineWidth=2;ctx.beginPath();
        if(t==='circle'){const c=sh.getCenter();ctx.arc(cx+c.x*SC,cy-(c.y)*SC,sh.getRadius()*SC,0,7);var bb=[c.x-sh.getRadius(),c.y-sh.getRadius(),c.x+sh.getRadius(),c.y+sh.getRadius()];}
        else{const vs=sh.m_vertices;vs.forEach((v,k)=>k?ctx.lineTo(cx+v.x*SC,cy-v.y*SC):ctx.moveTo(cx+v.x*SC,cy-v.y*SC));ctx.closePath();var bb=[Math.min(...vs.map(v=>v.x)),Math.min(...vs.map(v=>v.y)),Math.max(...vs.map(v=>v.x)),Math.max(...vs.map(v=>v.y))];}
        ctx.stroke();ctx.lineWidth=1;if(!f.isSensor())a=a?[Math.min(a[0],bb[0]),Math.min(a[1],bb[1]),Math.max(a[2],bb[2]),Math.max(a[3],bb[3])]:bb;}
        fx=a;}}
    // rectángulo dibujado del sprite
    let dr=null;if(s.sprite){const asp=RS.spAspect(s.sprite[0],s.sprite[1]);let dw=s.w,dh=dw/asp;if(dh>s.h){dh=s.h;dw=dh*asp;}if(s.kind==='brace'||s.kind==='poly'||s.stretch){dw=s.w;dh=s.h;}dr=[-dw/2,-s.h/2,dw/2,-s.h/2+dh];}
    ctx.fillStyle='#000';ctx.fillText(s.id,x,y+h+12);
    out.push({id:s.id,cat:s.cat||'est',w:s.w,h:s.h,fx:fx&&fx.map(v=>+v.toFixed(2)),dr:dr&&dr.map(v=>+v.toFixed(2))});
    x+=w+22;rowH=Math.max(rowH,h);
  }
  // referencia: armadillo y mapache
  x=10;y+=rowH+40;const r=RS.PHYS.ballR*SC;RS.drawSp(ctx,'arm_master',12,x+r,y+r,2*r,2*r);ctx.strokeStyle='#f00';ctx.beginPath();ctx.arc(x+r,y+r,r,0,7);ctx.stroke();ctx.fillText('armadillo r='+RS.PHYS.ballR,x,y+2*r+12);
  return {out,ballR:RS.PHYS.ballR};
});
await p.screenshot({path:'shots/props.png'});console.log(JSON.stringify(rep));await b.close();})();
