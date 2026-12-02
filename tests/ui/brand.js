const puppeteer=require('puppeteer-core');(async()=>{const b=await puppeteer.launch({executablePath:'/usr/bin/google-chrome',args:['--no-sandbox']});const p=await b.newPage();
await p.setViewport({width:891,height:411,deviceScaleFactor:2.625,isMobile:true,hasTouch:true});const t0=Date.now();await p.goto('http://localhost:8123/index.html');
await new Promise(r=>setTimeout(r,1500));await p.screenshot({path:'shots/brand1.png'});
await p.waitForFunction(()=>document.getElementById('title').classList.contains('show'),{timeout:90000});console.log('título a los',Date.now()-t0,'ms');await b.close();})();
