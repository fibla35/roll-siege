'use strict';
// Browser interaction with real original resources when present. --synthetic explicitly uses test fixtures.
const {chromium}=require('playwright'),fs=require('fs'),path=require('path'),assert=require('node:assert/strict');
const root=path.resolve(__dirname,'../www'),synthetic=process.argv.includes('--synthetic');
(async()=>{
 const browser=await chromium.launch({executablePath:process.env.CHROMIUM||'/usr/bin/chromium',headless:true,args:['--no-sandbox']});
 try{
 const page=await browser.newPage({viewport:{width:Number(process.env.UI_WIDTH)||960,height:Number(process.env.UI_HEIGHT)||540},hasTouch:true,isMobile:true});
 const snap=async n=>{if(process.env.QA_SCREENSHOTS)await page.screenshot({path:path.join(process.env.QA_SCREENSHOTS,n+'.png')});};
 const problems=[];page.on('pageerror',e=>problems.push(e.message));
 const pix=Buffer.from('iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAQAAAC1HAwCAAAAC0lEQVR42mP8/x8AAwMCAO+jf5sAAAAASUVORK5CYII=','base64');
 const sheets=['items','fx','pow','traps','siege','clouds','arm_master','arm_abil','arm2_master','arm2_abil','blk_bandido0','blk_bandido1','blk_bandido2','blk_bandido3','blk_new','shield','traps2','refs2','pendulum','can_japon','deco_japon','blk_japon0','blk_japon1','blk_japon2','blk_japon3','rac1','boss1'];
 const atlas=Object.fromEntries(sheets.map(s=>[s,Array.from({length:96},()=>[0,0,1,1])]));
 await page.route('http://rollsiege.test/**',async route=>{
  const u=new URL(route.request().url()),p=path.join(root,u.pathname==='/'?'index.html':u.pathname),ext=path.extname(p);
  if(synthetic&&u.pathname==='/img/atlas.json')return route.fulfill({json:atlas});
  if(synthetic&&/\.(webp|png|jpg)$/.test(ext))return route.fulfill({body:pix,contentType:'image/png'});
  if(fs.existsSync(p)&&fs.statSync(p).isFile())return route.fulfill({body:fs.readFileSync(p),contentType:({'.js':'application/javascript','.css':'text/css','.html':'text/html','.json':'application/json','.webp':'image/webp','.png':'image/png','.jpg':'image/jpeg','.mp3':'audio/mpeg','.ogg':'audio/ogg','.wav':'audio/wav','.ttf':'font/ttf','.woff2':'font/woff2'})[ext]||'application/octet-stream'});
  return route.fulfill({status:404,body:''});
 });
 await page.addInitScript(()=>{if(!localStorage.getItem('rollsiege_v1'))localStorage.setItem('rollsiege_v1',JSON.stringify({lang:'es',clan:'japon',name:'Mi taller',stars:{},coins:300,vol:{music:0,sfx:0},layout:{pieces:[],gems:[],deco:[],sign:null},stable:false}));});
 await page.goto('http://rollsiege.test/');await page.waitForFunction(()=>window.RS&&RS.curScreen()==='title');
 await page.evaluate(()=>{RS.Audio.play=RS.Audio.sfx=RS.Audio.amb=()=>{};RS._dbg.show('resistance');});
 await snap('resistencia');await page.locator('#res_new').click();await page.waitForFunction(()=>RS._dbg.builder);
 await snap('constructor');await page.locator('#b_test').click();
 await page.evaluate(()=>{let b=RS._dbg.builder;for(let i=0;i<130;i++)b.update(1/60);});
 await page.locator('#b_res_attack').click();
 await page.waitForFunction(()=>RS.curScreen()==='hud'&&RS._dbg.game);
 await page.evaluate(()=>{let g=RS._dbg.game;let seen=-1;for(let n=0;n<24000&&!g.ended;n++){g.update(1/60);if(g.state==='flight'&&g.dShots!==seen){seen=g.dShots;if(g.intercepts){let u=g.phys.activeBall();if(u){let p=u.body.getPosition();g.onDown({pointerId:1,clientX:g.sx(p.x)/g.dpr+RS.stage.x,clientY:g.sy(p.y)/g.dpr+RS.stage.y});g.ptrs={};}}}}});
 await page.waitForSelector('#result.show');await snap('resultado');assert.equal(await page.evaluate(()=>RS.save.resistance.wave),2);
 await page.locator('#r_next').click();await page.locator('#res_rewards button').first().click();await page.waitForFunction(()=>RS._dbg.builder);
 assert.equal(await page.evaluate(()=>RS.save.resistance.pending),false);
 assert.equal(await page.evaluate(()=>RS.save.layout.pieces.length),0);
 await page.reload();await page.waitForFunction(()=>window.RS&&RS.curScreen()==='title');assert.equal(await page.evaluate(()=>RS.save.resistance.wave),2);assert.equal(await page.evaluate(()=>RS.save.resistance.pending),false);
 await page.evaluate(()=>{RS.Audio.play=RS.Audio.sfx=RS.Audio.amb=()=>{};RS.Extras.wheelDue=()=>false;RS._dbg.show('home');});
 await snap('inicio');await page.locator('#h_continue').click();
 await page.waitForFunction(()=>RS.curScreen()==='hud'&&RS._dbg.game);
 assert.equal(await page.evaluate(()=>RS._dbg.game.level.w),1);
 assert.equal(await page.evaluate(()=>RS._dbg.game.level.n),1);
 assert.deepEqual(problems,[]);
 console.log('OK: browser startup, new run, gravity test, defense, result, reward, workshop isolation, reload and continue campaign. Assets: '+(synthetic?'synthetic':'original'));
 }finally{await browser.close();}
})().catch(e=>{console.error(e);process.exit(1);});
