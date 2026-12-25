// The pictures for the App Store, taken from the real app pages: six per language,
// 1320 × 2868 (iPhone 6.9"). node appstore/shots.cjs [folder]
const {chromium,devices}=require('playwright'),{mkdirSync,readFileSync}=require('node:fs'),{join}=require('node:path')
const out=process.argv[2]||__dirname,size={width:440,height:956}
const lines={
 pl:['Od akademii|do legendy','Na boisku|decydujesz ty','Relacje|zależą od ciebie','Życie|poza boiskiem','Twoje wybory|mają skutki','999 medali|do zdobycia'],
 en:['From academy|to legend','On the pitch|you decide','Relationships|are up to you','Life off|the pitch','Your choices|have a price','999 medals|to win']}
;(async()=>{
 const {career35,players35}=await import('../bot35.mjs'),{resume}=await import('../career.mjs'),{kin37,turn37}=await import('../kin37.mjs'),{script49}=await import('../script49.mjs')
 const b=await chromium.launch(),app=readFileSync(join(__dirname,'../ios/Web/index.html'),'utf8').replace("'match.html'","'match.html?debug'")
 const shoot=async lang=>{
  mkdirSync(join(out,lang),{recursive:true})
  const {c}=career35(players35.great,4,4)
  Object.assign(c,{name:lang==='pl'?'Jan Lis':'Alex Fox',number:9,energy:92,morale:88});delete c.badgeNotice;delete c.story;c.stage='hub';c.event=false;delete c.seed;c.previewSeed=Number(process.env.SEED||21);if(c.world.saga40)delete c.world.saga40.show
  c.health={bans:{},yellow:0};Object.assign(kin37(c),{family:78,friend:71,seen:{family:turn37(c)-1,friend:turn37(c)-2}});if(c.ev49)delete c.ev49.off;c.shop={...c.shop,stock:3};
  const x=await b.newContext({...devices['iPhone 13'],viewport:size,deviceScaleFactor:3,locale:'pl-PL'}),p=await x.newPage()
  p.setDefaultTimeout(20000)
  await p.route('http://game.test/**',r=>{const f=decodeURIComponent(new URL(r.request().url()).pathname).slice(1);return f==='empty'?r.fulfill({body:'<title>0</title>',contentType:'text/html'}):f?r.fulfill({path:join(__dirname,'../ios/Web',f)}):r.fulfill({body:app,contentType:'text/html'})})
  const load=async c=>{await p.goto('http://game.test/empty');await p.evaluate(([c,lang])=>{localStorage.clear();localStorage['ot.lang']=JSON.stringify(lang);localStorage['ot.coin']=JSON.stringify(lang==='pl'?'PLN':'EUR');localStorage['ot.szatnia.1.1']=JSON.stringify(c)},[c,lang]);await p.goto('http://game.test/');await p.waitForTimeout(700)}
  const raw=[],take=async()=>raw.push((await p.screenshot({type:'png'})).toString('base64'))
  const calm=()=>p.evaluate(()=>document.querySelector('.rewardToast')?.remove())
  await load(c);await p.waitForSelector('main .locker');await calm();await take()
  // The match, played inside the app: a pulled arrow.
  await p.locator('main [data-id=play]').tap();await p.tap('[data-id=kickoff]')
  const f=await (await p.waitForSelector('#arena')).contentFrame();await f.waitForSelector('#feed li')
  const scene=async kinds=>{for(let i=0;i<900;i++){const now=await f.evaluate(()=>!!game.state&&!game.feed&&game.state.phase==='aim'?game.state.kind:'');if(now&&kinds.includes(now)){return}
   await f.evaluate(()=>{const s=game.state;if(s&&!game.feed&&s.phase==='aim'){s.phase='end';s.message=''}const e=document.querySelector('#feed');if(!e.hidden)e.dispatchEvent(new PointerEvent('pointerdown'));document.querySelector('#go:not([hidden])')?.click();document.querySelector('#next:not([hidden])')?.click()});await p.waitForTimeout(60)}
   throw Error('no scene '+kinds)}
  await scene(['shot'])
  // The clock of the pitch stands still while the picture is taken.
  const freeze=()=>f.evaluate(()=>{window.requestAnimationFrame=()=>0})
  await p.mouse.move(220,600);await p.mouse.down();await p.mouse.move(228,650);await p.mouse.move(242,716);await p.waitForTimeout(160);await freeze();await p.waitForTimeout(60);await take()
  // The dressing room and the coach, the private life, a decision, the medals.
  const settled=async()=>{for(let y=-1,n;y!==(n=await p.evaluate(()=>scrollY));y=n)await p.waitForTimeout(500)}
  await load(c);await p.tap('nav [data-id=club]');await p.waitForTimeout(200)
  for(const part of ['relacje','zycie']){await p.tap('[data-part='+part+']');await settled();await calm();await take()}
  const d=JSON.parse(JSON.stringify(c));d.stage='report';d.story=7000+script49.findIndex(s=>s.key===(process.env.EVENT||'trzeci-gol'));d.reportStep='decision';d.report=d.report||c.last||{seed:1,score:[2,1],summary:{benefits:[]},actions:[],timeline:[]}
  await load(d);await calm();await take();await load(c)
  await p.tap('nav [data-id=profile]');await p.waitForTimeout(300);await p.evaluate(()=>document.querySelector('.trophyCase').scrollIntoView({block:'start',behavior:'instant'}));await p.waitForTimeout(600);await calm();await take()
  const css=await p.evaluate(()=>[...document.styleSheets].flatMap(s=>[...s.cssRules]).filter(r=>r.type===5).map(r=>r.cssText).join(''))
  for(let i=0;i<raw.length;i++){
   await p.goto('http://game.test/');await p.setContent('<base href="http://game.test/"><style>'+css.replaceAll('url("assets','url("http://game.test/assets')+'body{margin:0;width:440px;height:956px;overflow:hidden;background:radial-gradient(circle at 50% 30%,#1b4c93,#06122b 72%);position:relative}h1{position:absolute;left:0;right:0;top:46px;margin:0;text-align:center;font:58px/.98 B;text-transform:uppercase;color:#fff}h1 b{color:#dfff43;font-weight:inherit}h1:after{content:"";display:block;width:86px;height:6px;margin:16px auto 0;background:#ff6238;transform:skew(-22deg)}img{position:absolute;left:44px;top:214px;width:352px;border-radius:38px;box-shadow:0 0 0 7px #0a1530,0 0 0 9px #4d7db5,0 24px 60px #000a}</style><h1>'+lines[lang][i].replace('|','<br><b>')+'</b></h1><img src="data:image/png;base64,'+raw[i]+'">')
   await p.evaluate(()=>document.fonts.ready);await p.waitForTimeout(250);await p.screenshot({path:join(out,lang,(i+1)+'.jpg'),type:'jpeg',quality:90})
  }
  await x.close()
 }
 await shoot('pl');await shoot('en');await b.close()
})().catch(e=>{console.error(e);process.exit(1)})
