const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict');
const E=require('./engine');
const element={addEventListener(){},dataset:{},style:{},classList:{toggle(){}},innerHTML:''};
const context=vm.createContext({CW:E,console,document:{querySelector(){return element},addEventListener(){},documentElement:element,body:element},window:{addEventListener(){}},matchMedia(){return {matches:false,addEventListener(){}}},setTimeout,clearTimeout});
vm.runInContext(fs.readFileSync('tabler-icons.js','utf8'),context);
const source=fs.readFileSync('app.js','utf8');
vm.runInContext(source.slice(0,source.lastIndexOf('(async()=>')),context);
for(const populated of [false,true]){
 context.state=E.initial();
 if(populated)context.state.transactions=[{id:'test',type:'income',amount:30000,wallet:'momo',date:E.dateKey(),created:1,name:'Test allowance',source:'Other'}];
 vm.runInContext('s=state',context);
 for(const screen of ['home','activity','plan','insights','manage','settingsPage']){
  const html=vm.runInContext(screen+'()',context);
  assert(html.length>100,screen);
  assert(!html.includes('undefined'),screen+' undefined output');
  assert(!html.includes('<svg')||html.includes('icon-tabler'),screen+' icons');
 }
}
const html=fs.readFileSync('index.html','utf8');
for(const [,asset] of html.matchAll(/(?:src|href)="([^"#]+)"/g))assert(fs.existsSync(decodeURIComponent(asset)),asset+' missing');
const shell=fs.readFileSync('sw.js','utf8').match(/const SHELL=(\[[^;]+\])/)[1];
for(const asset of vm.runInNewContext(shell))assert(fs.existsSync(asset),asset+' not cached');
assert(html.includes('href="ui.css"'),'New stylesheet linked');
assert(html.indexOf('tabler-icons.js')<html.indexOf('src="app.js"'),'Icons loaded first');
// Currency artwork represents only Cash, remains bounded, and respects privacy.
context.state=E.initial();context.state.transactions=[{id:'momo-only',type:'income',amount:30000,wallet:'momo',date:E.dateKey(),created:1,name:'Mobile funds'}];
vm.runInContext('s=state',context);
assert(!vm.runInContext('home()',context).includes('class="currency-note"'),'MoMo must not appear as physical cash');
const cash=vm.runInContext('cashVisual(138887)',context);
assert.equal((cash.match(/class="currency-note"/g)||[]).length,4);
assert(cash.includes('6 × GH₵200')&&cash.includes('87p in change'),'Exact illustrative breakdown');\nassert(vm.runInContext('cashVisual(150)',context).includes('1 × 50p note'),'50 pesewa note is included in the cash breakdown');
for(const value of [0,-100,50])assert(!vm.runInContext(`cashVisual(${value})`,context).includes('<img'));
assert(vm.runInContext('cashVisual(50)',context).includes('50p'));
assert.equal((vm.runInContext('cashVisual(1000000000)',context).match(/class="currency-note"/g)||[]).length,2);
for(const value of [50,100,200,500,1000,2000,5000,10000,20000]){
 const src=vm.runInContext(`currencySource(${value})`,context);
 assert(fs.existsSync(decodeURIComponent(src)),src+' missing');
 assert(vm.runInNewContext(shell).includes('./'+decodeURIComponent(src)),src+' not available offline');
}
vm.runInContext('s.settings.hide=true',context);
assert.equal(vm.runInContext('cashVisual(30000)',context),'');
assert(html.includes('currency/50%20pesewas.webp'),'50 pesewa wallpaper image is present');\nconsole.log('All six screens render with empty and funded wallets; local assets and offline cache verified.');
