// The icon (512 × 512) and the wide picture (1024 × 500) for Google Play:
// node appstore/galeria/play.cjs <folder with captures> [pl|en|de,es…] → appstore/play
// Captures come from match.cjs (<folder>/m) and screens.cjs (<folder>/s).
const {chromium}=require('playwright'),{mkdirSync,readFileSync,statSync}=require('node:fs'),{join}=require('node:path')
const {pick}=require('./tongues.cjs'),langs=pick(process.argv[3]),root=join(__dirname,'../..'),raw=process.argv[2],out=join(root,'appstore/play'),b64=(f,t)=>'data:'+t+';base64,'+readFileSync(join(root,f)).toString('base64')
const font=f=>b64('assets/'+f,'font/woff2'),shot=(lang,n)=>'data:image/png;base64,'+readFileSync(join(raw,n[0],lang,n.slice(2)+'.png')).toString('base64')
const css=`@font-face{font-family:B;src:url(${font('barlow-condensed-latin-800-italic.woff2')})}@font-face{font-family:B;src:url(${font('barlow-condensed-latin-ext-800-italic.woff2')});unicode-range:U+0100-024F}
*{box-sizing:border-box;margin:0}body{width:1024px;height:500px;overflow:hidden;position:relative;background:#050f2b;color:#fff;font-family:B}
.art{position:absolute;inset:0;background:url(${b64('appstore/art/dotyk.webp','image/webp')}) 60% 58%/cover}.shade{position:absolute;inset:0;background:linear-gradient(90deg,#040c24f5 0,#040c24d9 34%,#040c2466 58%,#040c2400 80%)}
.logo{position:absolute;left:64px;top:84px;height:224px}p{position:absolute;left:66px;top:338px;font-size:50px;line-height:.98;text-transform:uppercase}p b{display:block;font-weight:400;color:#dfff43}
.phone{position:absolute;border-radius:27px;padding:5px;background:linear-gradient(135deg,#46536f,#0b1226 26%,#0b1226 74%,#5a6886);box-shadow:0 26px 60px #01050fd9}.phone img{display:block;width:100%;border-radius:22px}`
;(async()=>{
 mkdirSync(out,{recursive:true})
 const b=await chromium.launch()
 const i=await b.newPage({viewport:{width:512,height:512}})
 // Google rounds the corners itself.
 await i.setContent(`<body style="margin:0"><img style="display:block;width:512px;height:512px" src="${b64('appstore/logo/ikona.png','image/png')}">`);await i.waitForTimeout(200)
 await i.screenshot({path:join(out,'ikona.png')})
 for(const [lang,one,two] of [['pl','Jeden dotyk.','Cała kariera.'],['en','One touch.','A whole career.'],['de','Ein Ballkontakt.','Eine ganze Karriere.'],['es','Un toque.','Toda una carrera.'],['fr','Une touche.','Toute une carrière.'],['it','Un tocco.','Un’intera carriera.'],['pt','Um toque.','Uma carreira inteira.'],['nl','Één balcontact.','Een hele carrière.'],['tr','Tek dokunuş.','Koca bir kariyer.'],['id','Satu sentuhan.','Satu karier penuh.']].filter(x=>langs.includes(x[0]))){
  const p=await b.newPage({viewport:{width:1024,height:500}})
  await p.setContent(`<!doctype html><html lang="${lang}"><style>${css}</style><body><div class="art"></div><div class="shade"></div>
<div class="phone" style="left:575px;top:66px;width:196px;transform:rotate(-7deg)"><img src="${shot(lang,'s/szatnia')}"></div><div class="phone" style="left:776px;top:34px;width:210px;transform:rotate(6deg)"><img src="${shot(lang,'m/sniegrano')}"></div>
<img class="logo" src="${b64('assets/logo-pion.webp','image/webp')}"><p>${one}<b>${two}</b></p></body></html>`)
  await p.evaluate(async()=>{await document.fonts.ready;await Promise.all([...document.images].map(i=>i.decode()))})
  await p.screenshot({path:join(out,'baner-'+lang+'.jpg'),type:'jpeg',quality:92})
 }
 await b.close();for(const f of ['ikona.png',...langs.map(l=>'baner-'+l+'.jpg')])console.log(f,statSync(join(out,f)).size)
})().catch(e=>{console.error(e);process.exit(1)})
