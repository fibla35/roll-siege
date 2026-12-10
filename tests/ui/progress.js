// Progresión real desde una partida nueva: niveles, desbloqueos, modos, eventos, liga, tienda, cartas, misiones, logros, ruleta
const puppeteer=require('puppeteer-core');const sleep=m=>new Promise(r=>setTimeout(r,m));
(async()=>{const b=await puppeteer.launch({executablePath:'/usr/bin/google-chrome',args:['--no-sandbox','--lang=es-ES']});const p=await b.newPage();const errs=[];p.on('pageerror',e=>errs.push(e.message));p.on('dialog',d=>d.accept());
await p.setViewport({width:891,height:411,deviceScaleFactor:2.625,isMobile:true,hasTouch:true});await p.goto('http://localhost:8123/index.html');
await p.evaluate(()=>localStorage.clear());await p.reload();await p.waitForFunction(()=>document.getElementById('title').classList.contains('show'),{timeout:90000});
const log=[];const ok=(n,c,i)=>log.push((c?'OK   ':'FALLO ')+n+(i!==undefined?' · '+i:''));
const S=()=>p.evaluate(()=>JSON.parse(JSON.stringify(RS.save)));
const clean=()=>p.evaluate(()=>{document.querySelectorAll('.modal.show').forEach(m=>{if(m.id!=='result')m.classList.remove('show')});});
// partida nueva: título → clan → inicio
await p.evaluate(()=>document.querySelector('#title [data-go="start"]').click());await sleep(1200);
let scr=await p.evaluate(()=>[...document.querySelectorAll('.screen.show')].map(s=>s.id).pop());ok('¡Jugar! en partida nueva lleva a elegir clan',scr==='clan',scr);
await p.evaluate(()=>document.querySelector('#clanlist button').click());await sleep(400);
await p.evaluate(()=>document.getElementById('clanok').click());await sleep(1500);await clean();
scr=await p.evaluate(()=>[...document.querySelectorAll('.screen.show')].map(s=>s.id).pop());ok('tras el clan, pantalla de inicio',scr==='home'||scr==='hud',scr);
await p.evaluate(()=>{if(RS.save.clan==null)RS.save.clan='japon';RS.save.seenHint=9;RS.save.seenRacs=1;});
// jugar un nivel: dispara de verdad y luego termina ganando
async function play(fn,win=true,arg=null){await clean();await p.evaluate(fn,arg);await sleep(2200);await clean();
  const r=await p.evaluate(async(win)=>{const G=RS._dbg.game;if(!G)return 'sin partida';G.fire&&G.fire();await new Promise(r=>setTimeout(r,2500));G.finish(win);return 'ok';},win);
  await sleep(1600);const res=await p.evaluate(()=>({show:document.getElementById('result').classList.contains('show'),txt:document.getElementById('r_text').innerText,next:getComputedStyle(document.getElementById('r_next')).display!=='none'}));return res;}
let c0=(await S()).coins||0;
let r=await play(()=>RS._dbg.startLevel(1,1,true));let s=await S();
ok('ganar 1-1: pantalla de resultado, estrellas y monedas',r.show&&s.stars['1-1']>0&&s.coins>c0,'estrellas '+s.stars['1-1']+' monedas +'+(s.coins-c0));
ok('botón «Siguiente» visible',r.next);
await p.evaluate(()=>document.getElementById('r_next').click());await sleep(2500);
let lv=await p.evaluate(()=>RS._dbg.game&&RS._dbg.game.level&&RS._dbg.game.level.id);ok('«Siguiente» abre el 1-2',await p.evaluate(()=>!!RS._dbg.game&&document.getElementById('hud').classList.contains('show')),lv);
await p.evaluate(()=>{document.getElementById('result').classList.remove('show');});
// mundo 2 cerrado antes del jefe
await clean();await p.evaluate(()=>RS._dbg.show('map'));await sleep(800);
let locked=await p.evaluate(()=>[...document.querySelectorAll('#worldnodes .wnode')].map(b=>b.classList.contains('locked')));ok('mundo 2 cerrado al empezar',locked[0]===false&&locked[1]===true,JSON.stringify(locked.slice(0,3)));
await p.evaluate(()=>{for(let n=1;n<=19;n++)RS.save.stars['1-'+n]=RS.save.stars['1-'+n]||2;});
const ch0=(await S()).chests.length;r=await play(()=>RS._dbg.startLevel(1,20,true));s=await S();
ok('vencer al jefe del mundo 1 desbloquea el mundo 2',/Mundo 2 desbloqueado|World 2 unlocked/i.test(r.txt)&&s.stars['1-20']>0);
await p.evaluate(()=>document.getElementById('result').classList.remove('show'));await p.evaluate(()=>RS._dbg.show('map'));await sleep(800);
locked=await p.evaluate(()=>[...document.querySelectorAll('#worldnodes .wnode')].map(b=>b.classList.contains('locked')));ok('en el mapa el mundo 2 ya está abierto',locked[1]===false);
await sleep(2500);s=await S();ok('el jefe da un cofre gratis',s.chests.length>ch0,'cofres '+s.chests.length);
// modos: montaña (tras 1-10) y difícil (tras el jefe)
await p.evaluate(()=>{RS._dbg.show('map')});await sleep(400);await p.evaluate(()=>document.querySelector('#worldnodes .wnode').click());await sleep(900);
const tabs=await p.evaluate(()=>[...document.querySelectorAll('#lv_modes button')].map(b=>b.textContent+(b.classList.contains('lockedtab')?' (cerrado)':'')));ok('pestañas Montaña y Difícil abiertas en el mundo 1',tabs.every(t=>!/cerrado/.test(t)),tabs.join(', '));
r=await play(()=>RS._dbg.startMount(1,1,true));s=await S();ok('ganar Montaña 1',s.stars['M1-1']>0&&r.show);await p.evaluate(()=>document.getElementById('result').classList.remove('show'));
r=await play(()=>RS._dbg.startHard(1,1,true));s=await S();ok('ganar Difícil 1 (monedas dobles)',s.stars['H1-1']>0&&/dobles|double/i.test(r.txt));await p.evaluate(()=>document.getElementById('result').classList.remove('show'));
// perder: botón de vídeo +1 armadillo
r=await play(()=>RS._dbg.startLevel(1,3,true),false);const ad=await p.evaluate(()=>getComputedStyle(document.getElementById('r_ad')).display!=='none');ok('al perder sale «Ver vídeo: +1 armadillo»',!r.next&&ad);
await p.evaluate(()=>document.getElementById('r_ad').click());await sleep(4500);ok('el vídeo devuelve a la partida con un armadillo más',await p.evaluate(()=>!document.getElementById('result').classList.contains('show')&&RS._dbg.game.state==='aim'));
// evento activo
const ev=await p.evaluate(()=>Object.keys(RS.EVENTS).find(e=>RS.eventActive(e))||null);
if(ev){await p.evaluate(()=>document.getElementById('result').classList.remove('show'));await p.evaluate(e=>{RS.save.stars['ev:'+e+'-1']=1},ev);const sk0=(await S()).skins.length;r=await play(e=>RS._dbg.startEvent(e,2,true),true,ev);s=await S();
  ok('evento «'+ev+'»: ganar el nivel 2 da su premio',s.stars['ev:'+ev+'-2']>0&&(s.skins.length>sk0||s.chests.length>0),r.txt.split('\n').slice(-2).join(' | '));}
else ok('hay algún evento activo hoy',false);
// liga
await p.evaluate(()=>document.getElementById('result').classList.remove('show'));const t0=(await S()).trophies||0;
await p.evaluate(()=>RS._dbg.show('league'));await sleep(800);await p.evaluate(()=>document.getElementById('l_go').click());await sleep(900);
await p.evaluate(()=>document.getElementById('prep_no').click());await sleep(2500);
await p.evaluate(async()=>{const G=RS._dbg.game;G.fire();await new Promise(r=>setTimeout(r,2000));G.finish(true);});await sleep(1600);s=await S();ok('ganar en Liga sube trofeos y da botín',s.trophies>t0,'trofeos '+t0+' → '+s.trophies);
// tienda: abrir un cofre gratis, cartas, mejorar
await p.evaluate(()=>document.getElementById('result').classList.remove('show'));await p.evaluate(()=>{RS.save.coins+=5000;RS._dbg.show('shop')});await sleep(800);
const cards0=JSON.stringify((await S()).cards);await p.evaluate(()=>{const b=document.querySelector('#shop .shopc.free button')||document.querySelector('#shop .shopc button');b.click();});await sleep(3500);
s=await S();ok('abrir un cofre da cartas',JSON.stringify(s.cards)!==cards0);await clean();
await p.evaluate(()=>{RS.save.cards[0]=(RS.save.cards[0]||0)+10;RS._dbg.show('arms')});await sleep(700);
await p.evaluate(()=>{RS.Extras.upgrade(0);});await sleep(500);s=await S();ok('mejorar un armadillo con cartas y monedas',Object.values(s.armLv||{}).some(v=>v>=2),JSON.stringify(s.armLv));
// misiones y logros
await p.evaluate(()=>{RS._dbg.show('missions')});await sleep(600);const ms=await p.evaluate(()=>RS.save.daily.list.map(m=>m.txt+' '+m.prog+'/'+m.goal));ok('misiones del día con progreso',ms.length===3,ms.join(' · '));
await p.evaluate(()=>RS._dbg.show('achievements'));await sleep(600);const ach=await p.evaluate(()=>document.getElementById('ach_count').textContent);
const c1=(await S()).coins;await p.evaluate(()=>{const b=document.querySelector('#achlist .ach button');b&&b.click();});s=await S();ok('recoger un logro da monedas',s.coins>c1,'logros '+ach);
// ruleta
await p.evaluate(()=>{RS.save.wheelDay='0';RS._dbg.show('home')});await sleep(1200);const wh=await p.evaluate(()=>document.getElementById('wheelm').classList.contains('show'));ok('la ruleta diaria aparece',wh);
if(wh){const c2=(await S()).coins;await p.evaluate(()=>document.getElementById('wheel_spin').click());await sleep(6500);await p.evaluate(()=>document.getElementById('wheel_ok').click());await sleep(500);s=await S();ok('girar la ruleta da premio',s.coins!==c2||s.chests.length>0||Object.keys(s.boosts||{}).length>0);}
console.log(log.join('\n'));console.log('ERR',errs.join(' | ')||'ninguno');await b.close();})();
