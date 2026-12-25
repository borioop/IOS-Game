// The picture shown when somebody sends a link to the page: node appstore/strona/og.cjs
const {chromium}=require('playwright'),{readFileSync}=require('node:fs'),{join}=require('node:path'),R=join(__dirname,'../../docs/')
const b64=(f,m)=>'data:'+m+';base64,'+readFileSync(join(R,f)).toString('base64')
;(async()=>{const b=await chromium.launch(),p=await b.newPage({viewport:{width:1200,height:630}})
for(const [lang,a,c] of [['pl','Jeden dotyk.','Cała kariera.'],['en','One touch.','A whole career.']]){
await p.setContent(`<style>@font-face{font-family:B;src:url(${b64('font/barlow-condensed-latin-800-italic.woff2','font/woff2')})}@font-face{font-family:B;src:url(${b64('font/barlow-condensed-latin-ext-800-italic.woff2','font/woff2')});unicode-range:U+0100-024F}
body{margin:0;background:#040c24;overflow:hidden}.a{position:absolute;inset:0 0 0 330px;background:url(${b64('img/dotyk.webp','image/webp')}) 50% 57%/cover}.a:after{content:'';position:absolute;inset:0;background:linear-gradient(90deg,#040c24,#040c2400 50%)}
h1{position:absolute;left:64px;top:250px;margin:0;font:italic 800 ${lang==='pl'?124:106}px/.94 B;text-transform:uppercase;color:#fff}i{color:#dfff43;display:block}img{position:absolute;left:64px;top:72px;height:62px}</style><div class="a"></div><img src="${b64('img/logo.webp','image/webp')}"><h1>${a}<i>${c}</i></h1>`)
await p.evaluate(async()=>{await document.fonts.ready;await Promise.all([...document.images].map(i=>i.decode()))});await p.waitForTimeout(150);await p.screenshot({path:R+'img/og-'+lang+'.jpg',type:'jpeg',quality:84})}
await b.close()})()
