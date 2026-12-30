// v58: the task of the day on the first screen, in the club, after a match and
// after a free evening, and the way back after a longer break.
const {chromium,devices}=require('./polish67.cjs'),assert=require('node:assert/strict'),fs=require('node:fs')
;(async()=>{
 const {career35,players35}=await import('./bot35.mjs'),{day58,days58,note58}=await import('./day58.mjs')
 const dir=process.argv[2],exe=process.env.CHROMIUM||(fs.existsSync('/usr/bin/chromium')?'/usr/bin/chromium':undefined)
 // The second career: since the new countries the first one watches this match from the stands.
 const b=await chromium.launch(exe?{executablePath:exe}:{}),errors=[],base=career35(players35.good,2,1).c
 Object.assign(base,{event:false,energy:80});delete base.report;base.stage='hub';delete base.seed;delete base.world.saga40?.show
 // A clock for every task: the date decides which one is on.
 const when=id=>{for(let d=4;d<40;d++){const t=new Date(2027,0,d,12);if(day58(base,t).id===id)return t}}
 // Two phones at a time: every page holds all the photos of the game.
 const view=async([width,height,lang])=>{
  const x=await b.newContext({locale:'pl-PL',...devices['iPhone 13'],viewport:{width,height},deviceScaleFactor:dir?2:1}),name=lang+width
  const open=async(c,t,more={})=>{const p=await x.newPage();p.setDefaultTimeout(20000);p.on('pageerror',e=>errors.push(name+' '+e.message));await p.clock.setSystemTime(t)
   await p.route('http://game.test/**',r=>r.fulfill({path:'career.html',contentType:'text/html'}));await p.addInitScript(([c,lang,more])=>{if(sessionStorage.getItem('set'))return;sessionStorage.setItem('set',1);localStorage.clear();localStorage.setItem('ot.lang',JSON.stringify(lang));localStorage.setItem('ot.szatnia.1.1',JSON.stringify(c));for(const k in more)localStorage.setItem(k,JSON.stringify(more[k]))},[c,lang,more]);await p.goto('http://game.test/');return p}
  const saved=p=>p.evaluate(()=>JSON.parse(localStorage.getItem('ot.szatnia.1.1')))
  const check=async p=>{assert.ok(await p.evaluate(()=>document.documentElement.scrollWidth<=innerWidth),name)
   if(lang==='en')assert.deepEqual(await p.evaluate(()=>[...document.querySelectorAll('.day58,#dzien87,.brief43,.back58 small,.pano small,aside')].map(e=>e.innerText).filter(t=>/[ąćęłńśźż]|\b(dnia|Zrobione|torby)\b/i.test(t))),[],name)}
  const shot=async(p,n)=>{if(dir)await p.screenshot({path:dir+'/'+n+'-'+name+'.png'})}

  // 1. The first screen: the longest task still fits in one line, and opening it changes no save.
  let p=await open(base,when('podania'))
  const s=p.locator('.day58'),before=await p.evaluate(()=>localStorage.getItem('ot.szatnia.1.1'));await s.waitFor()
  for(const t of days58.filter(t=>!t.when||t.when(base))){
   await p.clock.setSystemTime(when(t.id));await p.tap('[data-id=home]')
   assert.ok((await s.innerText()).length>8)
   const {h,cut,play}=await s.evaluate(e=>({h:e.offsetHeight,cut:e.querySelector('strong').scrollWidth>e.querySelector('strong').clientWidth+1,play:document.querySelector('[data-id=play]')?.getBoundingClientRect().bottom<=document.querySelector('nav').getBoundingClientRect().top+20}))
   assert.ok(h>=44&&!cut,name+' '+t.id+' '+h);assert.ok(play,name+' play hidden');await check(p)
  }
  const now=when('podania');await p.clock.setSystemTime(now);await p.tap('[data-id=home]');assert.equal(await p.evaluate(()=>localStorage.getItem('ot.szatnia.1.1')),before);await shot(p,'home')
  await s.tap();await p.locator('#dzien87').waitFor();await check(p);await shot(p,'club');await p.tap('[data-id=home]')
  // 2. A match moves the task, the report says it.
  await p.tap('[data-id=play]');await p.tap('[data-id=kickoff]');await p.locator('iframe').waitFor({state:'visible'})
  const seed=(await saved(p)).seed,frame=await (await p.$('iframe')).contentFrame()
  await frame.evaluate(seed=>parent.postMessage({otReport:{seed,score:[2,1],goals:1,assists:0,success:4,rating:7.4,passes:5,completedPasses:4,shots:2,onTarget:1,wonDuels:0,duels:0,minutes:90,energyUsed:15,actions:[],timeline:[]}},'*'),seed)
  await p.locator('.performance').waitFor();const c=await saved(p);assert.equal(c.day58.done,true);assert.equal(c.report.day58.done,true)
  await p.getByText(lang==='pl'?'Zadanie dnia':'Task of the day').first().scrollIntoViewIfNeeded();await check(p);await shot(p,'report');await p.close()
  // 3. A free evening finishes its task and gives the drink of the third day.
  const night=when('wieczor'),two=structuredClone(base),d=day58(two,night);two.week58={week:Math.floor((d.day+3)/7),done:2};delete two.kin37?.turn;delete two.life?.turn;two.played++
  p=await open(two,night);const stock=two.shop?.stock||0;await p.tap('nav [data-id=club]');await p.locator('.way37[data-id^=kin]:not([disabled])').first().tap();await p.locator('aside').waitFor();await check(p);await shot(p,'evening')
  const after=await saved(p);assert.equal(after.day58.done,true);assert.equal(after.shop.stock,stock+1);await p.close()
  // 4. Five days later the career says where it stopped, once.
  p=await open(base,now,{'ot.seen58':{1:+now-5*864e5}});await p.locator('.back58').first().waitFor();await check(p);await shot(p,'back')
  await p.tap('[data-id=back58]');await p.locator('.day58').waitFor();await p.reload();await p.locator('.day58').waitFor();assert.equal(await p.locator('.back58').count(),0);await p.close();await x.close()
 }
 for(const pair of [[[390,844,'pl'],[320,568,'pl']],[[390,844,'en'],[320,568,'en']]])await Promise.all(pair.map(view))
 assert.deepEqual(errors,[]);await b.close();console.log('v58 ok')
})().catch(e=>{console.error(e);process.exit(1)})
