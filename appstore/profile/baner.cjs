// The covers of our profiles, made of real screens of the game: node appstore/profile/baner.cjs
// X cuts its cover on a phone at both sides and puts the picture of the profile over the
// bottom left corner. Facebook shows the middle on a computer and the whole on a phone.
const {chromium}=require('playwright'),{readFileSync}=require('node:fs'),{join}=require('node:path'),R=join(__dirname,'../../docs/')
const b64=(f,m)=>'data:'+m+';base64,'+readFileSync(join(R,f)).toString('base64')
const covers=[
 {file:'x-baner.jpg',w:1500,h:500,logo:[330,130,54],title:[330,216,78],phones:[['img/ui/szatnia-en',880,104,216,-6],['film/gol-en',1098,54,240,5]]},
 {file:'facebook-okladka.jpg',w:1640,h:924,logo:[110,290,70],title:[110,404,106],phones:[['img/ui/szatnia-en',890,190,300,-6],['film/gol-en',1200,128,336,5]]}]
;(async()=>{const b=await chromium.launch();await Promise.all(covers.map(async c=>{
const p=await b.newPage({viewport:{width:c.w,height:c.h}})
await p.setContent(`<style>@font-face{font-family:B;src:url(${b64('font/barlow-condensed-latin-800-italic.woff2','font/woff2')})}
body{margin:0;background:#040c24;overflow:hidden}.a{position:absolute;inset:0;background:linear-gradient(90deg,#040c24d9,#040c24a6 45%,#040c2433),url(${b64('img/k-zachod.webp','image/webp')}) 50% 36%/cover}
.p{position:absolute;box-sizing:border-box;padding:6px;border-radius:34px;aspect-ratio:9/19.5;background:linear-gradient(135deg,#5d6b88,#0b1226 24%,#0b1226 74%,#6f80a0);box-shadow:0 30px 60px #01050fd9}.p b{display:block;border-radius:29px;background-position:50% 0;background-size:cover;width:100%;height:100%}
h1{position:absolute;margin:0;left:${c.title[0]}px;top:${c.title[1]}px;font:italic 800 ${c.title[2]}px/.96 B;text-transform:uppercase;color:#fff;text-shadow:0 2px 20px #020818;white-space:nowrap}i{color:#dfff43;display:block}
img{position:absolute;left:${c.logo[0]}px;top:${c.logo[1]}px;height:${c.logo[2]}px}</style><div class="a"></div>
${c.phones.map(([n,x,y,w,t])=>`<div class="p" style="left:${x}px;top:${y}px;width:${w}px;transform:rotate(${t}deg)"><b style="background-image:url(${b64(n+'.webp','image/webp')})"></b></div>`).join('')}
<img src="${b64('img/logo.webp','image/webp')}"><h1>One touch.<i>A whole career.</i></h1>`)
await p.evaluate(async()=>{await document.fonts.ready;await Promise.all([...document.images].map(i=>i.decode()))});await p.waitForTimeout(150)
await p.screenshot({path:join(__dirname,c.file),type:'jpeg',quality:90})}));await b.close()})()
