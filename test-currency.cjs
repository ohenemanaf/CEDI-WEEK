const fs=require('node:fs/promises'),path=require('node:path'),http=require('node:http'),assert=require('node:assert/strict');
const {chromium}=require(process.env.PLAYWRIGHT_MODULE||'playwright-core');
const root=process.cwd();
const types={'.html':'text/html','.js':'text/javascript','.css':'text/css','.ttf':'font/ttf','.svg':'image/svg+xml','.png':'image/png','.webp':'image/webp','.webmanifest':'application/manifest+json'};
const server=http.createServer(async(req,res)=>{
 try{const name=decodeURIComponent(new URL(req.url,'http://localhost').pathname);const file=path.resolve(root,'.'+(name==='/'?'/index.html':name));if(!file.startsWith(root+path.sep))throw Error('Invalid path');res.setHeader('Content-Type',types[path.extname(file)]||'application/octet-stream');res.end(await fs.readFile(file));}
 catch{res.writeHead(404);res.end();}
});
(async()=>{
 await new Promise(r=>server.listen(0,'127.0.0.1',r));let browser;
 try{
  browser=await chromium.launch({channel:'chrome',headless:true});
  const context=await browser.newContext({viewport:{width:390,height:844},timezoneId:'Africa/Accra',reducedMotion:'no-preference'});
  const page=await context.newPage(),errors=[];page.on('pageerror',e=>errors.push(e.message));
  await page.clock.install({time:new Date('2026-12-05T12:00:00Z')});
  await page.clock.pauseAt(new Date('2026-12-05T12:00:01Z'));
  await page.goto('http://127.0.0.1:'+server.address().port);await page.waitForSelector('.hero');
  await page.evaluate(()=>navigator.serviceWorker.ready);await page.waitForFunction(()=>!!navigator.serviceWorker.controller);
  assert.equal(await page.locator('.cash-note-stack img').count(),0);
  await page.evaluate(()=>record(newTx({type:'income',name:'Cash received',amount:38987,wallet:'cash'})));
  await page.waitForFunction(()=>[...document.querySelectorAll('.cash-note-stack img')].every(img=>img.complete&&img.naturalWidth>0));
  assert.equal(await page.locator('.cash-note-stack img').count(),4);
  assert.match(await page.locator('.cash-note-caption').textContent(),/87p in change/);
  assert.equal(await page.locator('.money-effect.in img').count(),3);
  const caption=await page.locator('.cash-note-caption').textContent();
  await page.evaluate(()=>record(newTx({type:'income',name:'MoMo received',amount:20000,wallet:'momo'})));
  assert.equal(await page.locator('.cash-note-caption').textContent(),caption);
  await page.locator('.quick[data-id=rice]').click();await page.waitForFunction(()=>s.transactions.length===3);
  assert.equal(await page.evaluate(()=>E.balances(s,today()).cash),35987);
  assert.equal(await page.locator('.money-effect.out img').count(),2);
  assert.match(await page.locator('.money-effect.out').textContent(),/Spent.*30\.00/);
  // Hiding balances removes denomination clues and any in-flight amount overlay.
  await page.locator('#privacy').click();await page.waitForFunction(()=>s.settings.hide);
  assert.equal(await page.locator('.currency-note').count(),0);
  assert.equal(await page.locator('.money-effect').count(),0);
  await context.setOffline(true);await page.reload();await page.waitForSelector('.hero');
  await page.locator('#privacy').click();await page.waitForFunction(()=>!s.settings.hide);
  await page.waitForFunction(()=>[...document.querySelectorAll('.cash-note-stack img')].every(img=>img.complete&&img.naturalWidth>0));
  assert.equal(await page.locator('.cash-note-stack img').count(),4);
  const cached=await page.evaluate(()=>Promise.all([1,2,5,10,20,50,100,200].map(async n=>(await fetch('currency/'+n+'%20cedis.webp')).ok)));
  assert(cached.every(Boolean),'All eight currency assets must work offline');
  await page.emulateMedia({reducedMotion:'reduce'});
  await page.evaluate(()=>record(newTx({type:'income',name:'Small cash gift',amount:100,wallet:'cash'})));
  assert.equal(await page.locator('.money-effect').count(),0,'Reduced motion suppresses money animations');
  await page.clock.runFor(7000);
  await fs.mkdir('screenshots',{recursive:true});await page.evaluate(()=>document.fonts.ready);
  for(const width of [320,390,768,1440]){
   await page.setViewportSize({width,height:950});
   const sizes=await page.evaluate(()=>({viewport:innerWidth,content:document.documentElement.scrollWidth}));
   assert(sizes.content<=sizes.viewport,'Cash imagery must fit at '+width+'px');
   if(width===390||width===1440)await page.screenshot({path:`screenshots/currency-${width}.png`,fullPage:true});
  }
  assert.deepEqual(errors,[]);await context.close();
  console.log('Currency checks passed: Cash-only banknotes, received/spent images, privacy, reduced motion, responsive layout and all eight images after an offline reload.');
 }finally{if(browser)await browser.close();await new Promise(r=>server.close(r));}
})().catch(e=>{console.error(e);process.exitCode=1});
