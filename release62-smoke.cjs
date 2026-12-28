// v62: the pay is chosen, the bar at the top never leaves, a second training for an
// advert, everything that waits on the first screen and the level of the club.
const {chromium,devices}=require('./polish67.cjs'),assert=require('node:assert/strict'),fs=require('node:fs')
;(async()=>{
 const {team}=await import('./world.mjs'),{settle,trainingKey}=await import('./career.mjs'),{career35,players35}=await import('./bot35.mjs'),{shopAction,catalog}=await import('./shop.mjs'),{wait62}=await import('./todo51.mjs'),{day58}=await import('./day58.mjs')
 const dir=process.argv[2],exe=process.env.CHROMIUM||(fs.existsSync('/usr/bin/chromium')?'/usr/bin/chromium':undefined)
 const b=await chromium.launch(exe?{executablePath:exe}:{}),errors=[],now=new Date(2027,0,5,12)
 const base=career35(players35.good,2,1).c
 Object.assign(base,{event:false,stage:'hub',energy:74,cash:4000,ties:[70,70,90,60,60],badgeNotice:[]});for(const k of ['report','seed','story'])delete base[k];delete base.world.saga40?.show
 Object.assign(base.shop,{deals:{},staff:{},wear:1,pairs:{1:{left:2}},gone62:{physio:1}});delete base.shop.block54
 assert.ok(shopAction(base,catalog(base).flatMap(g=>g.rows).find(r=>/^buyDeal/.test(r.id)&&!r.lock).id))
 const played=structuredClone(base);played.seed=5;settle(played,{seed:5,score:[2,1],goals:2,assists:0,success:5,rating:8.1,passes:5,completedPasses:4,shots:4,onTarget:3,wonDuels:1,duels:1,minutes:90,energyUsed:20,actions:[],timeline:[]});played.event=false
 const trained=structuredClone(base);trained.trainingKey=trainingKey(trained);trained.sessionResult={n:1,score:3,before:40,after:42.1,points:2.1,exercise:1}
 const bridge=()=>{const port={postMessage:m=>m==='watch'?new Promise(done=>window.finish=()=>done('earned')):Promise.resolve('')};Object.defineProperty(window,'webkit',{value:{messageHandlers:{reward:port}}})}
 await Promise.all([[390,844,'pl'],[320,568,'en'],[820,1180,'pl']].map(async([width,height,lang])=>{
  const x=await b.newContext({locale:'pl-PL',...devices['iPhone 13'],viewport:{width,height},deviceScaleFactor:dir?2:1}),name=lang+width
  const open=async c=>{const p=await x.newPage();p.setDefaultTimeout(20000);p.on('pageerror',e=>errors.push(name+' '+e.message));await p.clock.setSystemTime(now);await p.addInitScript(bridge)
   await p.route('http://game.test/**',r=>r.fulfill({path:'career.html',contentType:'text/html'}));await p.goto('http://game.test/')
   await p.evaluate(([c,lang])=>{localStorage.clear();localStorage.setItem('ot.lang',JSON.stringify(lang));localStorage.setItem('ot.szatnia.1.1',JSON.stringify(c))},[c,lang]);await p.reload();await p.locator('main>header').waitFor();return p}
  const saved=p=>p.evaluate(()=>JSON.parse(localStorage.getItem('ot.szatnia.1.1')))
  const check=async p=>{assert.ok(await p.evaluate(()=>document.documentElement.scrollWidth<=innerWidth),name)
   if(lang==='en')assert.deepEqual(await p.evaluate(club=>[...document.querySelectorAll('.pay46,.extra62,.level62,#dzien87,.todo51')].map(e=>e.innerText.replaceAll(club,'')).filter(t=>/[ąćęłńśźż]/i.test(t)),team(base.world.me)),[],name)}
  const shot=async(p,n)=>{if(dir)await p.screenshot({path:dir+'/'+n+'-'+name+'.png'})}
  // The bar at the top stays where it is, however far the page has gone.
  const pinned=async(p,where)=>{await p.evaluate(()=>scrollTo(0,document.documentElement.scrollHeight));await p.waitForTimeout(60)
   const {top,y,hit}=await p.evaluate(()=>{const r=document.querySelector('main>header').getBoundingClientRect();return{top:r.top,y:scrollY,hit:!!document.elementFromPoint(r.left+r.width-30,r.top+r.height/2)?.closest('header,.rewardToast')}})
   assert.ok(Math.abs(top)<1&&hit,name+' '+where+' '+top+' '+y);await p.evaluate(()=>scrollTo(0,0))}

  // 1. The report: two buttons in reach, no way round them, then the way on.
  let p=await open(played)
  assert.equal(await p.locator('[data-id=resultOK],[data-id=continue]').count(),0)
  const boxes=await Promise.all(['take46','double46'].map(id=>p.locator('[data-id='+id+']').boundingBox()))
  assert.ok(boxes.every(r=>r.y>0&&r.y+r.height<=height+.5&&r.height>=60)&&Math.abs(boxes[0].width-boxes[1].width)<1)
  await pinned(p,'report');assert.ok(await p.locator('[data-id=take46]').isVisible());await check(p);await shot(p,'raport')
  await p.tap('[data-id=take46]');await p.locator('[data-id=resultOK],[data-id=continue]').first().waitFor();assert.equal(await p.locator('.pay46').count(),0);assert.equal((await saved(p)).cash,played.cash);await p.close()

  // 2. The second training: the advert opens the drills, they cost and count like a session.
  p=await open(trained);await p.tap('nav [data-id=train]');await p.locator('.extra62').scrollIntoViewIfNeeded();await check(p);await shot(p,'drugi-trening')
  assert.equal(await p.locator('main .station:not([disabled])[data-id^=train]').count(),0)
  await p.tap('[data-id=extra62]');await p.locator('dialog.sheet').waitFor();assert.ok(!(await saved(p)).extra62);await p.evaluate(()=>finish());await p.locator('.extra62').waitFor({state:'detached'})
  const c=await saved(p);assert.equal(c.extra62,trainingKey(c));assert.equal(c.trainingKey,undefined);assert.equal(c.energy,74);await check(p);await pinned(p,'training');await p.close()

  // 3. The first screen: every matter that waits, one tap from its button in the shop.
  p=await open(base);const list=wait62(base);assert.ok(list.length>=3)
  for(const w of list)assert.equal(await p.locator('[data-id=todo51x'+w.id+']').count(),1,w.id)
  assert.ok((await p.locator('.todo51 button').first().boundingBox()).height>=43.5);await check(p);await shot(p,'szatnia')
  assert.ok(await p.evaluate(()=>document.querySelector('[data-id=play]').getBoundingClientRect().bottom<=document.querySelector('nav').getBoundingClientRect().top+1),name+' play')
  for(const w of list.filter(w=>w.at)){
   await p.tap('[data-id=todo51x'+w.id+']');await p.waitForTimeout(80)
   const {r,head,nav}=await p.evaluate(at=>({r:document.querySelector('[data-id='+at+']').getBoundingClientRect().toJSON(),head:document.querySelector('header').getBoundingClientRect().bottom,nav:innerWidth}),w.at)
   assert.ok(r.left>=-1&&r.right<=nav+1&&r.top>head,name+' '+w.id+' '+JSON.stringify(r));await p.tap('nav [data-id=home]')}
  // 4. The club: its level on a bar, no reputation, the task of the day in sentences.
  await p.tap('nav [data-id=club]');assert.equal(+(await p.locator('.level62 b').first().innerText()),base.world.power[base.world.me]);assert.doesNotMatch(await p.locator('main').innerText(),/reputa/i)
  await shot(p,'klub');await pinned(p,'club');await check(p)
  if(day58(base,now)){await p.locator('#dzien87').scrollIntoViewIfNeeded();assert.match(await p.locator('#dzien87').innerText(),lang==='pl'?/Nagroda\s+[\d\s]+zł/:/Reward\s+€\d+/);await shot(p,'zadanie')}
  for(const id of ['shop','profile','train']){await p.tap('nav [data-id='+id+']');await p.waitForTimeout(60);await pinned(p,id)}
  await p.close();await x.close()
 }))
 await b.close();assert.deepEqual(errors,[]);console.log('v62 ok')
})().catch(e=>{console.error(e);process.exit(1)})
