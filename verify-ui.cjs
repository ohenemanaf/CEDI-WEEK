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
for(const [,asset] of html.matchAll(/(?:src|href)="([^"#]+)"/g))assert(fs.existsSync(asset),asset+' missing');
const shell=fs.readFileSync('sw.js','utf8').match(/const SHELL=(\[[^;]+\])/)[1];
for(const asset of vm.runInNewContext(shell))assert(fs.existsSync(asset),asset+' not cached');
assert(html.includes('href="ui.css"'),'New stylesheet linked');
assert(html.indexOf('tabler-icons.js')<html.indexOf('src="app.js"'),'Icons loaded first');
console.log('All six screens render with empty and funded wallets; local assets and offline cache verified.');
