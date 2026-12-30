// The wide pictures of the shops in the style of the ten store pictures (zrob.cjs): real screens of the game side by side,
// cut by slanted lime lines, and the headline of picture 01 on navy.
//   ./run.sh szerokie.cjs [pl|en|de,es…|all] [baner|naglowek|szukaj]      -> szerokie/<kind>-<language>.(jpg|png)
//   baner     1024 x 500   Google Play, JPG. A film puts a play button in the middle: nothing important lies there, nor near the edges.
//   naglowek  3840 x 1646  the head of the page in the App Store, PNG without alpha, all that matters in 1646 x 661 at (1097,493)
//   szukaj    3840 x 2560  the picture in its search, PNG without alpha, all that matters in 2168 x 1030 at (836,765)
// Captures: zrzuty/szer/<name>.png or zrzuty/szer/<language>/<name>.png (szer-zrzuty.sh). OUT=<folder>: another place, SAFE=1 draws the fields.
const {chromium}=require('playwright'),fs=require('node:fs'),{join}=require('node:path')
const JEZYKI=['pl','en','de','es','fr','it','pt','nl','tr','id'],env=process.env,GRA=join(__dirname,'gra'),CAPS=join(__dirname,'zrzuty/szer'),out=env.OUT||join(__dirname,'szerokie')
const langs=!process.argv[2]||process.argv[2]==='all'?JEZYKI:process.argv[2].split(',')
// The words of picture 01, as everywhere: slowa/<language>.json, Polish and English from the table of zrob.cjs.
const WLASNE={pl:['Kariera piłkarza','Jeden dotyk.|Cała kariera',['Tu dotykasz']],en:['Football career','One touch.|A whole career',['Touch here']]}
const slowa=l=>{const f=join(__dirname,'slowa',l+'.json');return fs.existsSync(f)&&JSON.parse(fs.readFileSync(f,'utf8'))['01']||WLASNE[l]}

// czesci: the pieces from left to right. c = capture, at = a point of the game's screen, to = its place on the picture (dots),
//         k = dots of the picture for a point of the game; without c the piece is plain navy
// ciecia: the cuts between them, x at the height of the middle of the picture; lean = how much they lean (as in zrob.cjs)
//         (the taller the screen of the touch, the further down the game writes the power of the kick: dotyk-wysoki and dotyk-wyzszy keep it out)
// slowa:  the box of the words [x, y, width, height], litery = the size of the headline (long words get smaller); wsk = the label of the touch: its place and the point of the ball
const OBRAZY={
 baner:{W:1024,H:500,safe:[48,40,928,420],lean:.12,line:5,
  czesci:[{},{c:'dotyk',at:[250,766],to:[655,255],k:.84},{c:'radosc',at:[221,760],to:[878,100],k:1.55}],ciecia:[498,765],
  slowa:[56,50,400,400],litery:86},
 naglowek:{W:3840,H:1646,safe:[1097,493,1646,661],lean:.12,line:11,
  czesci:[{c:'cel',at:[10,104],to:[0,0],k:1.72},{},{c:'dotyk-wysoki',at:[250,919],to:[2085,855],k:1.65},{c:'radosc',at:[221,760],to:[2536,520],k:3.08},{c:'gol',at:[131,557],to:[2955,790],k:1.9}],ciecia:[1040,1870,2310,2810],
  slowa:[1112,493,680,661],litery:131},
 szukaj:{W:3840,H:2560,safe:[836,765,2168,1030],lean:.12,line:13,
  czesci:[{c:'cel-waski',at:[149,85],to:[0,0],k:2.65},{},{c:'dotyk-wyzszy',at:[250,1119],to:[2134,1290],k:2.1},{c:'radosc',at:[221,760],to:[2685,860],k:3.9},{c:'gol-waski',at:[82,557],to:[3108,1180],k:2.65}],ciecia:[770,1870,2400,3050],
  slowa:[862,765,920,1030],litery:174,wsk:{to:[2300,1742],at:[288,1126]}}
}
const b64=(f,t)=>'data:'+t+';base64,'+fs.readFileSync(f).toString('base64'),find=(c,l)=>[[l],[]].map(d=>join(CAPS,...d,c+'.png')).find(f=>fs.existsSync(f))
;(async()=>{
 const b=await chromium.launch(),font=f=>`url(${b64(join(GRA,'assets',f),'font/woff2')})`;fs.mkdirSync(out,{recursive:true})
 for(const [kind,d] of Object.entries(OBRAZY)){
  if(process.argv[3]&&!kind.match(process.argv[3]))continue
  const {W,H}=d,p=await b.newPage({viewport:{width:W,height:H}});p.on('pageerror',e=>console.log(e.message))
  await p.route('http://zrob.test/**',r=>{const u=new URL(r.request().url());return u.pathname==='/'?r.fulfill({body:'<title>0</title>',contentType:'text/html'}):r.fulfill({path:decodeURIComponent(u.searchParams.get('f'))})});await p.goto('http://zrob.test/')
  const css=`@font-face{font-family:B;src:${font('barlow-condensed-latin-800-italic.woff2')}}@font-face{font-family:B;src:${font('barlow-condensed-latin-ext-800-italic.woff2')};unicode-range:U+0100-024F}
*{box-sizing:border-box;margin:0}body{width:${W}px;height:${H}px;overflow:hidden;position:relative;background:#07142b;color:#fff;font-family:B}canvas,svg,.words,.name{position:absolute}canvas,svg{left:0;top:0}
.words{left:${d.slowa[0]}px;top:${d.slowa[1]}px;height:${d.slowa[3]}px;display:flex;flex-direction:column;justify-content:center;align-items:flex-start;font-size:var(--f)}
.logo{display:block;height:.52em;margin:0 0 .3em .03em}.tag{font-size:.36em;line-height:1;padding:.27em .74em .27em .58em;background:#ff5b3d;color:#07142b;clip-path:polygon(.32em 0,100% 0,calc(100% - .32em) 100%,0 100%);white-space:nowrap}
h1{font-size:1em;line-height:.975;font-weight:400;letter-spacing:-.003em;margin-top:calc(var(--f)*.1)}h1 span{display:block;white-space:nowrap;width:max-content}h1 .b{color:#dfff43}
.name{white-space:nowrap;transform:translate(-50%,-50%);padding:.21em .54em;font-size:var(--n);line-height:1;background:#fff;color:#07142b;clip-path:polygon(.24em 0,100% 0,calc(100% - .24em) 100%,0 100%)}`
  const cut=(x,y)=>x-d.lean*(y-H/2),edge=[-1e4,...d.ciecia,1e4]
  for(const lang of langs){
   const w=slowa(lang);if(!w){console.log(lang,'no words');continue}
   const [tag,head,labels]=w,[one,two]=head.split('|'),draw=[];let miss=false,q=null
   d.czesci.forEach((a,i)=>{if(!a.c)return
    const f=find(a.c,lang);if(!f){console.log(lang,kind,'no capture',a.c);return miss=true}
    const [x0,y0,w,h]=JSON.parse(fs.readFileSync(f.replace(/png$/,'json'))),X=a.to[0]-a.at[0]*a.k,Y=a.to[1]-a.at[1]*a.k,box=[X+x0*a.k,Y+y0*a.k,w*a.k,h*a.k]
    const poly=[[cut(edge[i],0),0],[cut(edge[i+1],0),0],[cut(edge[i+1],H),H],[cut(edge[i],H),H]].map(([x,y])=>[Math.max(0,Math.min(W,x)),y]),l=Math.min(...poly.map(v=>v[0])),r=Math.max(...poly.map(v=>v[0]))
    if(box[0]>l+1||box[1]>1||box[0]+box[2]<r-1||box[1]+box[3]<H-1)console.log(lang,kind,a.c,'does not cover',[l,0,r,H].map(Math.round).join(' '),'capture',[box[0],box[1],box[0]+box[2],box[1]+box[3]].map(Math.round).join(' '))
    if(d.wsk&&a.c.startsWith('dotyk'))q=[X+d.wsk.at[0]*a.k,Y+d.wsk.at[1]*a.k];draw.push({f,poly,box})})
   if(miss)continue
   let lines=d.ciecia.map(x=>`<line x1="${cut(x,-20)}" y1="-20" x2="${cut(x,H+20)}" y2="${H+20}" stroke="#dfff43" stroke-width="${d.line}"/>`).join(''),name=''
   if(d.wsk){const [x,y]=d.wsk.to,s=d.line/11,r=20*s,k=Math.hypot(q[0]-x,q[1]-y);for(const [c,t] of [['#07142b',16*s],['#fff',7.5*s]])lines+=`<path d="M${x} ${y}L${q[0]+(x-q[0])/k*r} ${q[1]+(y-q[1])/k*r}" stroke="${c}" stroke-width="${t}"/><circle cx="${q[0]}" cy="${q[1]}" r="${r}" stroke="${c}" stroke-width="${t}" fill="none"/>`;name=`<div class="name" style="left:${x}px;top:${y}px">${labels[0]}</div>`}
   if(env.SAFE){const [x,y,w,h]=d.safe;lines+=`<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="none" stroke="#f0f" stroke-width="${d.line/2}"/>`+(kind==='baner'?`<circle cx="512" cy="250" r="44" fill="#000a"/><path d="M498 226l38 24l-38 24z" fill="#fff"/>`:'')}
   await p.setContent(`<!DOCTYPE html><html lang="${lang}"><style>${css}</style><body style="--f:${d.litery}px;--n:${d.wsk?.chip||d.line*4.6}px"><canvas width="${W}" height="${H}"></canvas><svg width="${W}" height="${H}">${lines}</svg>${name}<div class="words"><img class="logo" src="${b64(join(GRA,'assets/logo.webp'),'image/webp')}"><span class="tag">${tag}</span><h1><span>${one}</span><span class="b">${two}</span></h1></div></body></html>`)
   const said=await p.evaluate(async([draw,box])=>{
    await document.fonts.ready;await Promise.all([...document.images].map(i=>i.decode()));const c=document.querySelector('canvas').getContext('2d'),zoom=[]
    for(const d of draw){
     // Only what is seen is drawn, dot by dot at the size of the picture.
     const m=await createImageBitmap(await(await fetch('http://zrob.test/x?f='+encodeURIComponent(d.f))).blob()),z=m.width/d.box[2],xs=d.poly.map(v=>v[0]),L=Math.floor(Math.max(0,d.box[0],Math.min(...xs))),T=Math.max(0,Math.floor(d.box[1])),R=Math.ceil(Math.min(innerWidth,d.box[0]+d.box[2],Math.max(...xs))),B=Math.ceil(Math.min(innerHeight,d.box[1]+d.box[3]))
     const s=await createImageBitmap(m,...[(L-d.box[0])*z,(T-d.box[1])*z,(R-L)*z,(B-T)*z].map(Math.round),{resizeWidth:R-L,resizeHeight:B-T,resizeQuality:'high'})
     c.save();c.beginPath();d.poly.forEach((v,i)=>c[i?'lineTo':'moveTo'](...v));c.clip();c.drawImage(s,L,T);c.restore();m.close();s.close();zoom.push((1/z).toFixed(2))
    }
    // Always two lines: the headline shrinks to its room when the words are long, the logo a little less, so that it never outweighs them; the tag keeps its size.
    const h=document.querySelector('h1'),e=document.querySelector('.words'),size=parseFloat(getComputedStyle(h).fontSize),f=Math.min(size,Math.floor(size*box[2]/Math.max(...[...h.children].map(s=>s.offsetWidth))))
    h.style.fontSize=f+'px';e.querySelector('.logo').style.height=.52*Math.min(size,f*1.15)+'px'
    const all=[...e.children].map(k=>k.tagName==='H1'?[...k.children]:k).flat().map(k=>k.getBoundingClientRect()),n=document.querySelector('.name')?.getBoundingClientRect()
    return {letters:f,box:[Math.min(...all.map(r=>r.left)),Math.min(...all.map(r=>r.top)),Math.max(...all.map(r=>r.right)),Math.max(...all.map(r=>r.bottom))].map(Math.round),name:n&&[n.left,n.top,n.right,n.bottom].map(Math.round),zoom:zoom.join(' ')}
   },[draw,d.slowa])
   const f=join(out,kind+'-'+lang+(kind==='baner'?'.jpg':'.png'))
   // omitBackground is off, so the picture is opaque; the last step writes it without the alpha channel, which the shop refuses.
   if(kind==='baner')await p.screenshot({path:f,type:'jpeg',quality:94});else{await p.screenshot({path:f});require('node:child_process').execFileSync('python3',['-I','-c','import os,sys;from PIL import Image;a=sys.argv[1];Image.open(a).convert("RGB").save(a+".tmp","PNG",compress_level=6);os.replace(a+".tmp",a)',f])}
   console.log(kind,lang,JSON.stringify(said))
  }
  await p.close()
 }
 await b.close()
})().catch(e=>{console.error(e);process.exit(1)})
