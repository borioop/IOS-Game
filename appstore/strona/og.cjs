// The picture shown when somebody sends a link to the page: node appstore/strona/og.cjs
const {chromium}=require('playwright'),{readFileSync}=require('node:fs'),{join}=require('node:path'),R=join(__dirname,'../../docs/')
const b64=(f,m)=>'data:'+m+';base64,'+readFileSync(join(R,f)).toString('base64')
;(async()=>{const b=await chromium.launch(),p=await b.newPage({viewport:{width:1200,height:630}})
for(const [lang,a,c] of [['pl','Jeden dotyk.','Cała kariera.'],['en','One touch.','A whole career.']]){
await p.setContent(`<style>@font-face{font-family:B;src:url(${b64('font/barlow-condensed-latin-800-italic.woff2','font/woff2')})}@font-face{font-family:B;src:url(${b64('font/barlow-condensed-latin-ext-800-italic.woff2','font/woff2')});unicode-range:U+0100-024F}
body{margin:0;background:#040c24;overflow:hidden}.a{position:absolute;inset:0;background:linear-gradient(90deg,#040c24 12%,#040c24b3 52%,#040c2440),url(${b64('img/k-zachod.webp','image/webp')}) 50% 40%/cover}
.p{position:absolute;padding:7px;border-radius:38px;background:linear-gradient(135deg,#5d6b88,#0b1226 24%,#0b1226 74%,#6f80a0);box-shadow:0 30px 60px #01050fd9}.p b{display:block;border-radius:32px;background-position:50% 0;background-size:cover;width:100%;height:100%}
h1{position:absolute;left:64px;top:250px;margin:0;font:italic 800 ${lang==='pl'?112:92}px/.94 B;text-transform:uppercase;color:#fff}i{color:#dfff43;display:block}img{position:absolute;left:64px;top:72px;height:62px}h1{text-shadow:0 2px 20px #020818}</style><div class="a"></div>${[['plakat-derby',930,96,8],['szatnia',650,96,-8],['x',776,46,0]].map(([n,x,y,r])=>`<div class="p" style="left:${x}px;top:${y}px;width:${n==='x'?250:220}px;height:${n==='x'?541:476}px;transform:rotate(${r}deg)"><b style="background-image:url(${b64(n==='x'?'film/gol-'+lang+'.webp':'img/ui/'+n+'-'+lang+'.webp','image/webp')})"></b></div>`).join('')}<img src="${b64('img/logo.webp','image/webp')}"><h1>${a}<i>${c}</i></h1>`)
await p.evaluate(async()=>{await document.fonts.ready;await Promise.all([...document.images].map(i=>i.decode()))});await p.waitForTimeout(150);await p.screenshot({path:R+'img/og-'+lang+'.jpg',type:'jpeg',quality:84})}
await b.close()})()
