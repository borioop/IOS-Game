// Wide stills of the real match, without the interface, for the backgrounds of the page:
// node appstore/strona/kadry.cjs <folder> [name regexp]
const {chromium}=require('playwright'),{readFileSync,mkdirSync}=require('node:fs'),{join}=require('node:path')
const out=process.argv[2],only=process.argv[3]&&new RegExp(process.argv[3]),web=join(__dirname,'../../ios/Web')
const list=[['noc','noc','free',1600,900],['burza','ulewa','free',1600,900],['zachod','zachod','shot',1600,900],['snieg','snieznanoc','shot',1600,900],['wies','wieswieczor','shot',1600,900],['miasto','miastonoc','free',1600,900]]
;(async()=>{
 mkdirSync(out,{recursive:true})
 const {config,looks,sky}=await import('../filmy/swiat.mjs'),{star}=await import('../galeria/career.mjs'),{plan,KINDS,decode}=await import('../../scenarios.mjs')
 const seed=(kind,n=0)=>{for(let s=1;;s++){const a=plan(s,'Napastnik')[0],o=decode(a.setup).options;if(KINDS[a.type].name===kind&&Math.abs(o.x??0)<6&&!n--)return s}}
 const app=readFileSync(join(web,'index.html'),'utf8').replace("'match.html'","'match.html?debug'"),match=readFileSync(join(web,'match.html'),'utf8').replace('</head>','<style>header,#liveSky,output,#next,#reset{visibility:hidden!important}</style></head>'),b=await chromium.launch()
 await Promise.all(list.filter(l=>!only||only.test(l[0])).map(async([n,look,kind,w,h])=>{
  const x=await b.newContext({viewport:{width:w,height:h},deviceScaleFactor:w>900?1.5:2.5,hasTouch:true,locale:'en-GB'}),p=await x.newPage();p.on('pageerror',e=>console.log(n,e.message))
  await p.route('http://game.test/**',r=>{const f=decodeURIComponent(new URL(r.request().url()).pathname).slice(1);return f==='empty'?r.fulfill({body:'<title>0</title>',contentType:'text/html'}):f==='match.html'?r.fulfill({body:match,contentType:'text/html'}):f?r.fulfill({path:join(web,f)}):r.fulfill({body:app,contentType:'text/html'})})
  await p.goto('http://game.test/empty');await p.evaluate(c=>{localStorage.clear();localStorage['ot.lang']='"en"';localStorage['ot.szatnia.1.1']=JSON.stringify(c)},{...star('Alex Fox',8,4,8),energy:96})
  await p.addInitScript(cfg=>{if(window===top)Object.defineProperty(window,'otMatch34',{set(){this._m=structuredClone(cfg)},get(){return this._m}})},config(look,seed(kind)))
  await p.goto('http://game.test/');await p.locator('main [data-id=play]').tap();await p.locator('[data-id=kickoff]').tap()
  const f=await (await p.waitForSelector('#arena:not([hidden])')).contentFrame()
  for(let i=0;i<200;i++){if(await f.evaluate(()=>{if(!window.game)return false;if(game.state&&!game.feed)return true;document.querySelector('#feed').dispatchEvent(new PointerEvent('pointerdown'));document.querySelector('#go:not([hidden])')?.click();return false}).catch(()=>false))break;await p.waitForTimeout(50)}
  await f.evaluate(w=>{const s=game.state;s.weather=s.ball.surface=w;s.wind=w.wind},sky(looks[look][4],looks[look][5]));await p.waitForTimeout(700)
  await p.screenshot({path:join(out,n+'.png')});console.log('ok',n);await x.close()
 }));await b.close()
})().catch(e=>{console.error(e);process.exit(1)})
