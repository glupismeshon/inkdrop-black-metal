import puppeteer from 'puppeteer'
import {readFileSync as read, mkdirSync,writeFileSync as write} from 'node:fs'
import {fileURLToPath} from 'node:url'
process.chdir(fileURLToPath(new URL('.',import.meta.url)))
const names=JSON.parse(read('../package.json')).configSchema.colorScheme.enum
const slug=n=>n.toLowerCase().replaceAll(' ','-')
const modes=['Original','Enhanced']
const files=process.argv.slice(2)
if(files.length!==4)throw Error('Pass solid original, solid enhanced, acrylic enhanced, acrylic original')
const images=files.map(p=>'data:image/png;base64,'+read(p).toString('base64'))
const css=`
*{box-sizing:border-box}body{margin:0;background:radial-gradient(ellipse at 94% -40%,color-mix(in srgb,var(--accent) 20%,#0e0e10),transparent 54%),#0e0e10;color:#f3ede7;font:24px -apple-system,BlinkMacSystemFont,sans-serif;padding:0 60px;width:1920px;height:1080px}
header,footer,.key,.label{display:flex;align-items:center}
header{height:268px;justify-content:space-between}
h1{font-size:92px;line-height:1;margin:18px 0 0;letter-spacing:-2px;font-weight:500}
small,footer,.key{font:18px Menlo,monospace;letter-spacing:2px;color:#a9a6a3;text-transform:uppercase}
small{color:var(--bright)}.key{gap:18px;letter-spacing:0;color:#d1c7bf;margin-top:38px}.key i{width:36px;height:36px;border-radius:50%;background:var(--accent)}.key i+span+i{background:var(--bright);margin-left:22px}
main{display:grid;grid-template-columns:1fr 1fr;gap:40px}
.label{font-size:28px;gap:13px;margin-bottom:22px;font-weight:500;letter-spacing:-.5px}
.label:before{content:"";width:20px;height:20px;border-radius:50%;background:var(--bright)}
section:first-child .label:before{background:linear-gradient(90deg,var(--bright) 50%,transparent 50%);border:1.5px solid var(--bright);width:17px;height:17px}
.window{position:relative;overflow:hidden;width:880px;height:552px;border-radius:12px;box-shadow:0 18px 42px #0006,0 0 0 1px #ffffff20}
img{width:106.46%;height:110.32%;position:absolute;left:-3.22%;top:-28px}
section:first-child img{width:106.46%;left:-3.22%}
footer{margin-top:68px;padding-top:28px;border-top:1px solid #ffffff20;justify-content:space-between}
footer b{font-weight:400;color:var(--bright)}
`
const browser=await puppeteer.launch()
try{
 const page=await browser.newPage()
 await page.setContent('<style>'+css+'</style><header><div><small>Black Metal &nbsp; / &nbsp; Inkdrop 6</small><h1></h1></div><div class="key"><i></i><span></span><i></i><span></span></div></header><main>'+['Acrylic','Solid'].map(label=>'<section><div class="label">'+label+'</div><div class="window"><img></div></section>').join('')+'</main><footer><span></span><b></b></footer>')
 for(const sheet of ['palette','enhanced'])await page.addStyleTag({path:'../styles/'+sheet+'.css'})
 await page.evaluate(async inputs=>{
  window.captures=await Promise.all(inputs.map(async src=>{const img=new Image();img.src=src;await img.decode();return img}))
 },images)
 for(const [idx,name] of names.entries()){
  if(name==='Bathory')continue
  const folder=slug(name)
  mkdirSync(folder,{recursive:true})
  for(const mode of modes){
   await page.setViewport({width:1920,height:1080,deviceScaleFactor:2})
   await page.evaluate(async ({idx,name,mode})=>{
    const root=document.documentElement
    root.dataset.blackMetal=name
    root.dataset.bmIntensity=mode
    const token=k=>getComputedStyle(root).getPropertyValue('--bm-'+k).trim()
    const a=token('accent'),h=token('highlight')
    const rgb=hex=>hex.match(/[a-f0-9]{2}/gi).map(x=>parseInt(x,16))
    document.body.style.setProperty('--accent',a)
    document.body.style.setProperty('--bright',h)
    document.querySelector('h1').innerHTML=name+' <span style="font-weight:300;color:#716c68">/</span> <span style="color:var(--bright)">'+mode+'</span>'
    if(document.querySelector('header>div').offsetHeight>180)throw Error(name+' title overflow')
    document.querySelectorAll('.key span').forEach((el,i)=>el.textContent=[a,h][i])
    document.querySelector('footer span').textContent='Black Metal   ·   '+String(idx+1).padStart(2,'0')+' / 11'
    document.querySelector('footer b').textContent=mode+'   /   macOS'
    const enhanced=mode==='Enhanced'
    const delta=(to,from)=>rgb(to).map((v,i)=>v-rgb(from)[i])
    const panel=delta(a,enhanced?'#eb833b':'#e78a53')
    const ink=delta(h,enhanced?'#ffb574':'#fbcb97')
    for(const [j,output] of document.querySelectorAll('img').entries()){
      const canvas=document.createElement('canvas')
      const img=captures[(enhanced?[2,1]:[3,0])[j]]
      canvas.width=img.width;canvas.height=img.height
      const ctx=canvas.getContext('2d',{willReadFrequently:true})
      ctx.drawImage(img,0,0)
      const pixels=ctx.getImageData(0,0,img.width,img.height),d=pixels.data
      // Map only the warm Bathory UI ramp. Neutral text, tags and native controls keep their colors.
      for(let y=94;y<1916;y++)for(let x=94;x<img.width-94;x++){
        if(x<260&&y<165&&[132,178,224].some(cx=>(x-cx)**2+(y-130)**2<14**2))continue
        if(x<188&&y>774&&y<1020&&[804,864,924,984].some(cy=>(x-160)**2+(y-cy)**2<14**2))continue
        if(x>=1140&&y<500)continue
        let p=(y*img.width+x)*4,r=d[p],g=d[p+1],b=d[p+2]
        if(r<=g||g<b||r-b<3)continue
        if(x>700&&x<1140&&y>401&&y<485&&((x>847&&x<1005&&y<445)||(x<905&&y>=445)) && r-b>73)continue
        const chroma=r-b
        let bg=chroma/(enhanced?176:148),fg=0
        if(x>=1140 && r>60){
          // Separate the background tint from antialiased syntax glyphs.
          if(!enhanced){fg=chroma/100;bg=0}
          else {
            const k=Math.max(0,Math.min(1,(r-44)/164))
            bg=Math.min(bg,.14*(1-k))
            const strength=(chroma-bg*176)/139
            fg=strength>0?strength:0
          }
        } else if(x<700&&y>=534&&y<594&&r>120&&!enhanced){
          const k=Math.min(1,(r-62)/160)
          bg=Math.min(bg,.22*(1-k));fg=Math.max(0,(chroma-148*bg)/100)
        } else if(enhanced&&x>=700&&x<1140&&r>100){
          const k=Math.min(1,(r-100)/85)
          fg=Math.min(chroma/139,k*.46)
          bg=Math.max(0,(chroma-fg*139)/176)
        }
        for(let c=0;c<3;c++)d[p+c]+=bg*panel[c]+fg*ink[c]
      }
      ctx.putImageData(pixels,0,0)
      output.src=canvas.toDataURL()
      await output.decode()
    }
   },{idx,name,mode})
   await page.screenshot({path:folder+'/'+mode+'.png'})
   await page.setViewport({width:1920,height:1080,deviceScaleFactor:.5})
   await page.screenshot({path:folder+'/'+mode+'-preview.png'})
   console.log(name,mode)
  }
 }
}finally{await browser.close()}
