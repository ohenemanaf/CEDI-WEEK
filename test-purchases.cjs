const fs=require('node:fs/promises'),path=require('node:path'),http=require('node:http'),assert=require('node:assert/strict');
const {chromium}=require(process.env.PLAYWRIGHT_MODULE||'playwright-core');
const root=process.cwd();
const types={'.html':'text/html','.js':'text/javascript','.css':'text/css','.ttf':'font/ttf','.svg':'image/svg+xml','.png':'image/png','.webmanifest':'application/manifest+json'};
const server=http.createServer(async(req,res)=>{
 try{const name=decodeURIComponent(new URL(req.url,'http://localhost').pathname);const file=path.resolve(root,'.'+(name==='/'?'/index.html':name));if(!file.startsWith(root+path.sep))throw Error('Invalid path');res.setHeader('Content-Type',types[path.extname(file)]||'application/octet-stream');res.end(await fs.readFile(file));}
 catch{res.writeHead(404);res.end();}
});
(async()=>{
 await new Promise(r=>server.listen(0,'127.0.0.1',r));let browser;
 try{
  browser=await chromium.launch({channel:'chrome',headless:true});
  const url='http://127.0.0.1:'+server.address().port;
  const context=await browser.newContext({viewport:{width:390,height:844},timezoneId:'Africa/Accra',serviceWorkers:'block',reducedMotion:'reduce'});
  const page=await context.newPage();const errors=[];page.on('pageerror',e=>errors.push(e.message));
  await page.clock.install({time:new Date('2026-12-13T23:59:50Z')});
  await page.clock.pauseAt(new Date('2026-12-13T23:59:51Z'));
  await page.goto(url);await page.waitForSelector('.hero');
  await page.locator('.wallet-actions [data-action=expense]').click();
  assert.equal(await page.locator('#modal input[type=date]').count(),0);
  await page.locator('#modal [data-action=quick-wallet][data-v=momo]').click();
  await page.waitForFunction(()=>quickWallet==='momo');
  await fs.mkdir('screenshots',{recursive:true});
  await page.screenshot({path:'screenshots/purchase-picker.png'});
  // A preset purchase needs one tap, even when records show an insufficient balance.
  await page.locator('#modal [data-action=quick][data-id=rice]').click();
  await page.waitForFunction(()=>s.transactions.length===1&&!document.querySelector('#modal').open);
  assert.deepEqual(await page.evaluate(()=>({date:s.transactions[0].date,amount:s.transactions[0].amount,wallet:s.transactions[0].wallet,balance:E.balances(s,today()).momo})),{date:'2026-12-13',amount:3000,wallet:'momo',balance:-3000});
  await page.locator('#toast [data-action=undo]').click();
  await page.waitForFunction(()=>s.transactions.length===0);
  await page.locator('#main [data-action=quick-wallet][data-v=momo]').click();
  await page.waitForFunction(()=>!busy);
  assert.equal(await page.locator('#modal').evaluate(el=>el.open),false);
  await page.reload();await page.waitForSelector('.hero');
  assert.equal(await page.evaluate(()=>quickWallet),'momo');
  await page.locator('#nav [data-v=plan]').click();
  assert.equal(await page.evaluate(()=>selected),'2026-12-13');
  assert.equal(await page.locator('.plan-calendar').getAttribute('open'),null);
  // Browsing a different planned day must not date an actual purchase to that day.
  await page.locator('.plan-calendar summary').click();
  await page.locator('[data-action=select-day][data-v="2026-12-07"]').click();
  await page.evaluate(()=>purchasePicker());
  await page.locator('#modal [data-action=custom-expense]').click();
  assert.equal(await page.locator('#modal input[type=date]').count(),0);
  await page.locator('#modal [name=amount]').fill('7.50');
  await page.locator('#modal [name=wallet]').selectOption('cash');
  await page.locator('#modal [type=submit]').click();
  await page.waitForFunction(()=>s.transactions.length===1&&!document.querySelector('#modal').open);
  assert.deepEqual(await page.evaluate(()=>({date:s.transactions[0].date,amount:s.transactions[0].amount,qty:s.transactions[0].qty,wallet:s.transactions[0].wallet})),{date:'2026-12-13',amount:750,qty:1,wallet:'cash'});
  await page.reload();await page.waitForSelector('.hero');
  assert.equal(await page.evaluate(()=>quickWallet),'cash');
  // Keep an unfinished purchase open across Sunday midnight and the new week.
  await page.locator('.wallet-actions [data-action=expense]').click();
  await page.locator('#modal [data-action=custom-expense]').click();
  await page.locator('#modal [name=amount]').fill('2.50');
  await page.clock.runFor(20000);
  assert.equal(await page.locator('#modal [name=amount]').inputValue(),'2.50');
  assert.match(await page.locator('#modal [data-auto-date]').textContent(),/14 Dec 2026/);
  assert.deepEqual(await page.evaluate(()=>({selected,planWeek,reportWeek})),{selected:'2026-12-14',planWeek:'2026-12-14',reportWeek:'2026-12-14'});
  await page.locator('#modal [type=submit]').click();
  await page.waitForFunction(()=>s.transactions.length===2&&!document.querySelector('#modal').open);
  assert.equal(await page.evaluate(()=>s.transactions[1].date),'2026-12-14');
  // Editing a historical transaction preserves its original date.
  const originalId=await page.evaluate(()=>s.transactions[0].id);
  await page.evaluate(()=>expenseForm(s.transactions[0]));
  assert.equal(await page.locator('#modal [name=date]').inputValue(),'2026-12-13');
  await page.locator('#modal [name=amount]').fill('8.00');
  await page.locator('#modal [type=submit]').click();
  await page.waitForFunction(id=>s.transactions.find(t=>t.id===id).amount===800,originalId);
  assert.equal(await page.evaluate(id=>s.transactions.find(t=>t.id===id).date,originalId),'2026-12-13');
  // Resume after sleep or a phone clock change, without reloading the app.
  await page.clock.setSystemTime(new Date('2027-01-01T12:00:00Z'));
  await page.evaluate(()=>document.dispatchEvent(new Event('visibilitychange')));
  assert.deepEqual(await page.evaluate(()=>({date:today(),selected,planWeek})),{date:'2027-01-01',selected:'2027-01-01',planWeek:'2026-12-28'});
  assert.deepEqual(errors,[]);
  await context.close();
  // The same instant must use the phone's local date, not its UTC date.
  for(const [timezoneId,expected] of [['Pacific/Honolulu','2026-12-13'],['Asia/Tokyo','2026-12-14']]){
   const c=await browser.newContext({timezoneId,serviceWorkers:'block',reducedMotion:'reduce'});const p=await c.newPage();
   await p.clock.install({time:new Date('2026-12-14T02:00:00Z')});await p.goto(url);await p.waitForSelector('.hero');
   await p.locator('.quick[data-id=water]').click();await p.waitForFunction(()=>s.transactions.length===1);
   assert.equal(await p.evaluate(()=>s.transactions[0].date),expected);await c.close();
  }
  console.log('Purchase checks passed: one-tap presets, negative balances, Undo, wallet persistence, automatic dates, midnight/week rollover, draft preservation, historical edits, resume and local time zones.');
 }finally{if(browser)await browser.close();await new Promise(r=>server.close(r));}
})().catch(e=>{console.error(e);process.exitCode=1});
