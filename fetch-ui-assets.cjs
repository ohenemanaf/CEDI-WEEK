const fs = require('node:fs');
const path = require('node:path');
const icons = {home:'home',activity:'list-details',plan:'calendar-week',chart:'chart-bar',wallet:'wallet',cash:'cash',phone:'device-mobile',plus:'plus',minus:'minus',bus:'bus',food:'tools-kitchen-2',cup:'coffee',drop:'droplet',settings:'settings-2',eye:'eye',hidden:'eye-off',close:'x',transfer:'arrows-exchange',arrow:'chevron-right',left:'chevron-left',check:'check',shield:'shield-check',spark:'sparkles',school:'school',edit:'pencil',download:'download',upload:'upload',trophy:'trophy',flame:'flame',clock:'history',trash:'trash',other:'dots',up:'arrow-up-right',down:'arrow-down-left'};
async function get(url) { const r=await fetch(url); if(!r.ok) throw Error(`${r.status}: ${url}`); return Buffer.from(await r.arrayBuffer()); }
(async()=>{
 fs.mkdirSync('fonts',{recursive:true});
 await Promise.all([
  get('https://raw.githubusercontent.com/google/fonts/main/ofl/manrope/Manrope%5Bwght%5D.ttf').then(b=>fs.writeFileSync('fonts/manrope-variable.ttf',b)),
  get('https://raw.githubusercontent.com/google/fonts/main/ofl/manrope/OFL.txt').then(b=>fs.writeFileSync('fonts/OFL.txt',b)),
  get('https://raw.githubusercontent.com/tabler/tabler-icons/main/LICENSE').then(b=>fs.writeFileSync('icons/TABLER-LICENSE.txt',b)),
  ...Object.entries(icons).map(async([key,name])=>{
   const svg=(await get(`https://raw.githubusercontent.com/tabler/tabler-icons/main/icons/outline/${name}.svg`)).toString();
   icons[key]=svg.match(/<svg[^>]*>([\s\S]*?)<\/svg>/)[1].replace(/<path stroke="none"[^>]*\/>/g,'').trim();
  })
 ]);
 fs.writeFileSync('tabler-icons.js',`/* Tabler Icons — MIT. See icons/TABLER-LICENSE.txt. */\nconst TABLER_ICONS=${JSON.stringify(icons,null,2)};\n`);
 console.log('Bundled Manrope variable font and '+Object.keys(icons).length+' Tabler icons.');
})().catch(e=>{console.error(e);process.exitCode=1});
