const fs=require('node:fs/promises'),path=require('node:path'),http=require('node:http'),assert=require('node:assert/strict');
const {chromium}=require(process.env.PLAYWRIGHT_MODULE||'playwright-core');
const root=process.cwd();
const types={'.html':'text/html','.js':'text/javascript','.css':'text/css','.ttf':'font/ttf','.svg':'image/svg+xml','.png':'image/png','.webmanifest':'application/manifest+json'};
const server=http.createServer(async(req,res)=>{try{const name=decodeURIComponent(new URL(req.url,'http://localhost').pathname);const file=path.resolve(root,'.'+(name==='/'?'/index.html':name));if(!file.startsWith(root+path.sep))throw Error('Invalid path');res.setHeader('Content-Type',types[path.extname(file)]||'application/octet-stream');res.end(await fs.readFile(file));}catch{res.writeHead(404);res.end();}});
(async()=>{
 await new Promise(r=>server.listen(0,'127.0.0.1',r));
 let browser;
 try{
  browser=await chromium.launch({channel:'chrome',headless:true});
  await fs.mkdir('screenshots',{recursive:true});
  for(const mode of ['light','dark']){
   const context=await browser.newContext({colorScheme:mode,serviceWorkers:'block',reducedMotion:'reduce'});
   const page=await context.newPage();const errors=[];page.on('pageerror',e=>errors.push(e.message));
   await page.goto('http://127.0.0.1:'+server.address().port);await page.waitForSelector('.hero');await page.evaluate(()=>document.fonts.ready);
   for(const width of [320,390,768,1440]){
    await page.setViewportSize({width,height:1000});
    for(const screen of ['home','activity','plan','insights','manage','settings']){
     await page.evaluate(v=>navTo(v),screen);
     const layout=await page.evaluate(()=>({width:innerWidth,scroll:document.documentElement.scrollWidth,font:getComputedStyle(document.body).fontFamily}));
     assert(layout.scroll<=layout.width,`${mode} ${width} ${screen} overflow: ${layout.scroll}`);
     assert(layout.font.includes('Manrope'));
    }
    await page.evaluate(()=>navTo('home'));
    if(width===390||width===1440)await page.screenshot({path:`screenshots/${mode}-${width}.png`,fullPage:true});
   }
   assert.deepEqual(errors,[]);await context.close();
  }
  console.log('Browser verified: six screens at 320, 390, 768 and 1440px in light and dark themes; no horizontal overflow or runtime errors.');
 }finally{if(browser)await browser.close();await new Promise(r=>server.close(r));}
})().catch(e=>{console.error(e);process.exitCode=1});
