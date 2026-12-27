// The pictures the App Store shows from iOS 27: the header of the page and the picture
// in search. Everything on them comes from the game itself.
// node appstore/galeria/naglowek.cjs <ball.png with ball.json> <pitch.png> <folder with s/ and m/ captures> [pl|en|de,es…]
//   ball:  CLEAN=1 SIZE=2440x1280 DPR=2 node appstore/galeria/match.cjs <out> en '^dotyk$'
//   pitch: CLEAN=1 SIZE=2440x1280 DPR=2 node appstore/galeria/match.cjs <out> en '^dotykzachod$'
// Apple keeps the middle on every screen: 1646 × 661 at (1097, 493) of the header and
// 2168 × 1030 at (836, 765) of the search picture. No prices, addresses or other stores.
const {chromium}=require('playwright'),{readFileSync}=require('node:fs'),{execFileSync}=require('node:child_process'),{join}=require('node:path'),{pick}=require('./tongues.cjs')
const root=join(__dirname,'../..'),[ball,pitch,raw]=process.argv.slice(2),b64=(f,t)=>'data:'+t+';base64,'+readFileSync(f).toString('base64')
const at=JSON.parse(readFileSync(ball.replace(/png$/,'json'))),font=f=>b64(join(root,'assets',f),'font/woff2')
const css=`@font-face{font-family:B;src:url(${font('barlow-condensed-latin-800-italic.woff2')})}@font-face{font-family:B;src:url(${font('barlow-condensed-latin-ext-800-italic.woff2')});unicode-range:U+0100-024F}
*{box-sizing:border-box;margin:0}body{overflow:hidden;background:#040c24;color:#fff;font-family:B;text-transform:uppercase}div,h1,img{position:absolute}h1{font-weight:400;line-height:.93;white-space:nowrap;text-shadow:0 6px 44px #020818cc}h1 b{display:block;font-weight:400;color:#dfff43}
.phone{border-radius:92px;padding:16px;background:linear-gradient(135deg,#5d6b88,#0b1226 24%,#0b1226 74%,#6f80a0);box-shadow:0 60px 150px #01050fe6}.phone img{position:static;display:block;width:100%;border-radius:78px}`
const words={pl:['Jeden dotyk.','Cała<br>kariera.'],en:['One touch.','A whole<br>career.'],de:['Ein Ballkontakt.','Eine ganze<br>Karriere.'],es:['Un toque.','Toda una<br>carrera.'],fr:['Une touche.','Toute une<br>carrière.'],it:['Un tocco.','Un’intera<br>carriera.'],pt:['Um toque.','Uma carreira<br>inteira.'],nl:['Eén balcontact.','Een hele<br>carrière.'],tr:['Tek dokunuş.','Koca bir<br>kariyer.'],id:['Satu sentuhan.','Satu karier<br>penuh.']}
const header=([one,two])=>{const x=2425,y=823;return `<div style="left:${x-at.x*2}px;top:${y-at.y*2}px;width:4880px;height:2560px;background:url(${b64(ball,'image/png')}) 0 0/100% 100%"></div>
<div style="inset:0;background:linear-gradient(90deg,#040c24b3,#040c2480 40%,#040c2400 56%)"></div><h1 style="left:1100px;top:560px;font-size:188px">${one}<b>${two}</b></h1>`}
const search=([one,two],lang)=>`<div style="inset:0;background:url(${b64(pitch,'image/png')}) -148px -290px/5466px auto"></div><div style="inset:0;background:linear-gradient(90deg,#040c24b8,#040c2480 42%,#040c2400 72%)"></div>
<h1 style="left:846px;top:960px;font-size:${lang==='pl'?198:212}px">${one}<b>${two}</b></h1>
${[['m','golwolny',2440,620,640,5],['s','szatnia',1990,600,610,-6]].map(([d,n,x,y,w,t])=>`<div class="phone" style="left:${x}px;top:${y}px;width:${w}px;transform:rotate(${t}deg)"><img src="${b64(join(raw,d,lang,n+'.png'),'image/png')}"></div>`).join('')}`
;(async()=>{const b=await chromium.launch(),jobs=[];for(const lang of pick(process.argv[5]))for(const [name,w,h,make] of [['naglowek',3840,1646,header],['szukaj',3840,2560,search]])jobs.push((async()=>{
 const p=await b.newPage({viewport:{width:w,height:h}}),file=join(root,'appstore/naglowek',name+'-'+lang+'.png')
 await p.setContent(`<!doctype html><html lang="${lang}"><style>${css}</style><body>${make(words[lang],lang)}</body></html>`)
 await p.evaluate(async()=>{await document.fonts.ready;await Promise.all([...document.images].map(i=>i.decode()))});await p.waitForTimeout(200)
 // Longer words get smaller, so that they never reach the ball or the phone, and keep their middle.
 await p.evaluate(room=>{const e=document.querySelector('h1'),size=parseFloat(e.style.fontSize),w=e.offsetWidth,h=e.offsetHeight;if(w>room){e.style.fontSize=Math.floor(size*room/w)+'px';e.style.top=parseFloat(e.style.top)+(h-e.offsetHeight)/2+'px'}},name==='naglowek'?960:1040)
 const inside=await p.evaluate(([name])=>{const r=document.querySelector('h1').getBoundingClientRect(),[x,y,w,h]=name==='naglowek'?[1097,493,1646,661]:[836,765,2168,1030];return r.left>=x&&r.top>=y&&r.right<=x+w&&r.bottom<=y+h||[r.left,r.top,r.right,r.bottom]},[name])
 await p.screenshot({path:file});console.log(name,lang,'words in the safe middle:',inside)
 // Apple refuses pictures with an alpha channel.
 execFileSync('python3',['-c','import sys;from PIL import Image;i=Image.open(sys.argv[1]).convert("RGB");i.save(sys.argv[1],compress_level=6)',file])})())
 await Promise.all(jobs);await b.close()})().catch(e=>{console.error(e);process.exit(1)})
