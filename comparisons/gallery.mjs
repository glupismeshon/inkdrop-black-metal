import {readFileSync as read,writeFileSync as write} from 'node:fs'
import {fileURLToPath} from 'node:url'
process.chdir(fileURLToPath(new URL('.',import.meta.url)))
const names=JSON.parse(read('../package.json')).configSchema.colorScheme.enum
const slug=n=>n.toLowerCase().replaceAll(' ','-')
const modes=['Original','Enhanced']
const heading='## Acrylic and Solid'
const intro='Each image pairs Acrylic on the left with Solid on the right. Bathory uses the original macOS captures. The other ten previews simulate each palette by recoloring the same captures using the theme CSS. Actual Acrylic colors depend on the desktop background.'
const raw = 'https://raw.githubusercontent.com/glupismeshon/inkdrop-black-metal/main/comparisons/'
const table=names.map(n=>'| '+n+' | '+modes.map(m=>'[!['+n+' '+m+']('+raw+slug(n)+'/'+m+'-preview.png)]('+raw+slug(n)+'/'+m+'.png)').join(' | ')+' |').join('\n')
const before=read('../README.md','utf8')
const section=heading+'\n\n'+intro+' Click a preview for the 4K image.\n\n| Scheme | Original | Enhanced |\n| --- | --- | --- |\n'+table+'\n\n'
write('../README.md',before.split(heading)[0].split('## Variants')[0]+section+'## Variants'+before.split('## Variants')[1])
write('index.html',`<!doctype html><html lang="ru"><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><title>Black Metal · Inkdrop</title>
<style>
body{background:#0e0e10;color:#ccc;font:15px system-ui;margin:0 auto;max-width:1600px;padding:18px}
nav,footer,section{display:flex;align-items:center;justify-content:center;flex-wrap:wrap;gap:6px}
button,a{font:inherit;color:inherit;background:#222226;cursor:pointer;border:0;border-radius:6px;text-decoration:none;padding:7px 10px}button:hover,button[aria-pressed=true]{background:#eee;color:#171719}
figure{margin:16px auto;max-width:min(100%,134vh)}figure a{background:none;padding:0}img{display:block;width:100%;border-radius:12px;border:1px solid #303033}p{text-align:center;color:#aaa}section{margin-top:12px}
</style><nav>${names.map(n=>'<button>'+n+'</button>').join('')}</nav>
<section><button>Original</button><button>Enhanced</button></section>
<figure><a><img></a></figure><footer><button onclick="pick(i-1,m)">←</button><a download>PNG · 4K</a><button onclick="pick(i+1,m)">→</button></footer><p></p>
<script>
const names=${JSON.stringify(names)},modes=['Original','Enhanced']
let i=1,m=1
function pick(n,v){
 i=(n+names.length)%names.length;m=v
 const src=names[i].toLowerCase().replaceAll(' ','-')+'/'+modes[m]+'.png'
 const img=document.querySelector('img')
 img.src=src;img.alt=names[i]+' · '+modes[m]
 document.querySelectorAll('a').forEach(a=>a.href=src)
 document.querySelector('footer a').download=src.replace('/','-')
 document.querySelectorAll('nav button').forEach((b,k)=>b.setAttribute('aria-pressed',i===k))
 document.querySelectorAll('section button').forEach((b,k)=>b.setAttribute('aria-pressed',m===k))
 document.querySelector('p').textContent=i===1?'Исходные скриншоты Inkdrop на macOS':'Реконструкция по скриншотам Bathory и CSS темы'
}
document.querySelectorAll('nav button').forEach((b,k)=>b.onclick=()=>pick(k,m))
document.querySelectorAll('section button').forEach((b,k)=>b.onclick=()=>pick(i,k))
document.onkeydown=e=>{if(e.key==='ArrowRight')pick(i+1,m);if(e.key==='ArrowLeft')pick(i-1,m);if(['ArrowUp','ArrowDown'].includes(e.key)){e.preventDefault();pick(i,1-m)}}
pick(i,m)
</script></html>`)
