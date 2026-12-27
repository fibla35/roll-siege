// Recorre todas las pantallas y pulsa cada botón visible; apunta errores y botones que no hacen nada
const puppeteer=require('puppeteer-core');const sleep=m=>new Promise(r=>setTimeout(r,m));
(async()=>{const b=await puppeteer.launch({executablePath:'/usr/bin/google-chrome',args:['--no-sandbox','--lang=es-ES']});const p=await b.newPage();let errs=[];p.on('pageerror',e=>errs.push(e.message));p.on('dialog',d=>d.dismiss());
await p.setViewport({width:891,height:411,deviceScaleFactor:2.625,isMobile:true,hasTouch:true});await p.goto('http://localhost:8123/index.html?debug=1');
await p.evaluate(()=>{localStorage.setItem('rollsiege_v1',JSON.stringify({lang:'es',clan:'japon',name:'Prueba',coins:99999,gems:999,seenHint:5,seenRacs:1,wheelDay:'0',unlockAll:true,seenNew:[],seenMats:[0,1,2,3,4,5,6,7],stars:{'1-1':3,'1-2':3,'2-1':2},layout:{pieces:[{s:0,m:1,x:12,y:0.5}],gems:[{x:14,y:0.27,c:0}],deco:[],sign:null}}))});await p.reload();
await p.waitForFunction(()=>document.getElementById('title').classList.contains('show'),{timeout:90000});
const SCR=['title','clan','home','events','shop','missions','achievements','map','levels','league','arms','settings','build','resistance'];const SKIP=/borrar|reiniciar|restaurar|restore|reset|eliminar|pegar|vaciar|limpiar|salir del|abandonar/i;
const report=[];
for(const sc of SCR){
  await p.evaluate(s=>{document.querySelectorAll('.modal.show').forEach(m=>m.classList.remove('show'));RS._dbg.show(s)},sc);await sleep(900);
  const btns=await p.evaluate(s=>{const root=document.getElementById(s);const L=[...root.querySelectorAll('button,.btn,[onclick],.tile,.card')].filter(e=>{const r=e.getBoundingClientRect();return r.width>4&&r.height>4&&getComputedStyle(e).visibility!=='hidden'});L.forEach((e,i)=>e.setAttribute('data-crawl',s+'-'+i));return L.map((e,i)=>({k:s+'-'+i,t:(e.textContent||e.title||e.id||e.className).trim().replace(/\s+/g,' ').slice(0,30),id:e.id}));},sc);
  for(const bt of btns.slice(0,40)){
    if(SKIP.test(bt.t))continue;
    await p.evaluate(s=>{document.querySelectorAll('.modal.show').forEach(m=>m.classList.remove('show'));if(!document.getElementById(s).classList.contains('show'))RS._dbg.show(s)},sc);await sleep(250);
    const before=await p.evaluate(()=>[...document.querySelectorAll('.screen.show')].map(s=>s.id).join('+')+'|'+[...document.querySelectorAll('.modal.show')].map(m=>m.id).join(',')+'|'+JSON.stringify(RS.save.coins)+'|'+document.querySelectorAll('.toast,.tst').length+'|'+document.getElementById(document.querySelector('.screen.show').id).innerHTML.length);
    const e0=errs.length;let clicked=true;
    try{await p.evaluate(k=>{const e=document.querySelector('[data-crawl="'+k+'"]');if(!e)throw new Error('x');e.click();},bt.k);}catch(e){clicked=false;}
    await sleep(500);
    await sleep(700);const after=await p.evaluate(()=>[...document.querySelectorAll('.screen.show')].map(s=>s.id).join('+')+'|'+[...document.querySelectorAll('.modal.show')].map(m=>m.id).join(',')+'|'+JSON.stringify(RS.save.coins)+'|'+document.querySelectorAll('.toast,.tst').length+'|'+document.getElementById(document.querySelector('.screen.show').id).innerHTML.length);
    report.push({sc,btn:bt.t||bt.id,ok:errs.length===e0,changed:before!==after,after,err:errs.slice(e0).join(' / ')});
    if(after.startsWith('hud')){await p.evaluate(()=>{try{RS._dbg.game&&RS._dbg.game.stop&&RS._dbg.game.stop()}catch(e){}});}
  }
}
report.forEach(r=>{if(!r.ok)console.log('ERROR ',r.sc,'«'+r.btn+'»',r.err)});
console.log('--- sin efecto visible (revisar a mano):');report.filter(r=>r.ok&&!r.changed).forEach(r=>console.log('  ',r.sc,'«'+r.btn+'»'));
console.log('botones pulsados',report.length,'errores',report.filter(r=>!r.ok).length);await b.close();})();
