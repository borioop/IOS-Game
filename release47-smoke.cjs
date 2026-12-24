// v47: a knockout tie on the match page: extra time, the kick of the player and
// the board of the shoot-out, then the briefing and the reasons in the career.
const {chromium,devices}=require('playwright'),assert=require('node:assert/strict'),fs=require('node:fs')
;(async()=>{
 const {rookie,sign,settle,setup}=await import('./career.mjs')
 const dir=process.argv[2],exe=process.env.CHROMIUM||(fs.existsSync('/usr/bin/chromium')?'/usr/bin/chromium':undefined)
 const b=await chromium.launch(exe?{executablePath:exe}:{}),errors=[]
 const made=()=>{const c=Object.assign(rookie('Jan Lis','Napastnik',9),{trial:4,stage:'offer',nationality:0,tests:[]});sign(c,0);c.event=false;c.energy=90;c.ties=[80,70,50,0,0]
  c.shop={wear:6,pairs:{6:{left:5},1:{left:9}},life:{},staff:{},deals:{}};return c}
 const tie=async([width,height,kick])=>{
  const c=made();c.seed=1234;const config={...setup(c),limit:2,tie47:{first:[0,0],legs:false},muted:true,joy39:undefined}
  const x=await b.newContext({...devices['iPhone 13'],viewport:{width,height},deviceScaleFactor:dir?2:1}),p=await x.newPage(),name=kick+width
  p.on('pageerror',e=>errors.push(e.message))
  await p.addInitScript(config=>{window.otCareer=config;window.reports=[];addEventListener('message',e=>{if(e.data?.otReport)reports.push(e.data.otReport)})},config)
  await p.route('http://game.test/**',r=>r.fulfill({path:'one-touch.html',contentType:'text/html'}))
  await p.goto('http://game.test/?debug')
  const seen={}
  for(let i=0;i<60&&!(await p.evaluate(()=>reports.length));i++){
   const t=await p.evaluate(()=>{const feed=document.querySelector('#feed')
    if(!feed.hidden){feed.dispatchEvent(new PointerEvent('pointerdown',{bubbles:true}));const texts=[...feed.querySelectorAll('li')].map(l=>l.textContent)
     return {feed:true,texts,clock:document.querySelector('.result28 small')?.textContent,spots:document.querySelectorAll('#pens47 i[class]').length,go:document.querySelector('#go').textContent}}
    return {pen:!!game.state.pen47,extra:!!game.state.extra47}})
   if(t.feed){
    if(t.texts.some(l=>/dogrywkę/.test(l))&&!seen.extra){seen.extra=t;if(dir)await p.screenshot({path:dir+'/extra-'+name+'.png'})}
    if(t.spots&&!seen.before){seen.before=t;if(dir)await p.screenshot({path:dir+'/before-'+name+'.png'})}
    if(/Podsumowanie/.test(t.go)){seen.end=t;if(dir)await p.screenshot({path:dir+'/end-'+name+'.png'})}
    assert.ok(await p.evaluate(()=>document.documentElement.scrollWidth<=innerWidth))
    await p.evaluate(()=>document.querySelector('#go').click());continue
   }
   if(t.pen){
    assert.match(await p.locator('header b').textContent(),/Karne/);if(dir){await p.waitForTimeout(300);await p.screenshot({path:dir+'/kick-'+name+'.png'})}
    await p.evaluate(ok=>{const s=game.state;s.phase='end';s.message=ok?'Gol z karnego!':'Obok bramki';s.last=s.hero;if(ok){s.finish='Gol z karnego!';s.score[0]++}},kick==='gol')
   }else await p.evaluate(()=>{const s=game.state;s.score=[1,1];s.phase='end';s.message='Obok bramki';s.chainNext=false;s.followUp=null;s.tick=Math.max(s.tick||0,s.extra47?s.clock.first+s.clock.second+119:s.clock.first+s.clock.second+89)})
   await p.evaluate(()=>document.querySelector('#next').click())
  }
  const r=await p.evaluate(()=>reports[0])
  assert.ok(seen.extra,'extra time');assert.ok(r.extra47);assert.equal(r.minutes,120)
  assert.ok(seen.before.spots>=4);assert.match(seen.before.clock,/^Karne \d – \d$/);assert.ok(seen.end.spots>seen.before.spots)
  assert.equal(r.pens47.kick,kick==='gol');assert.notEqual(r.pens47.tally[0],r.pens47.tally[1]);assert.deepEqual(r.score,[1,1]);assert.equal(r.goals,0)
  assert.match(seen.end.texts.at(-1),/^90|120.*Koniec meczu po rzutach karnych/);await x.close()
 }
 const career=async([width,height,lang])=>{
  const x=await b.newContext({...devices['iPhone 13'],locale:'pl-PL',viewport:{width,height},deviceScaleFactor:dir?2:1}),p=await x.newPage(),name=lang+width
  p.on('pageerror',e=>errors.push(e.message));await p.route('http://game.test/**',r=>r.fulfill({path:'career.html',contentType:'text/html'}))
  const load=async c=>{await p.goto('http://game.test/');await p.evaluate(([c,lang])=>{localStorage.clear();localStorage.setItem('ot.lang',JSON.stringify(lang));localStorage.setItem('ot.szatnia.1.1',JSON.stringify(c))},[c,lang]);await p.reload()}
  const state=()=>p.evaluate(()=>JSON.parse(localStorage.getItem('ot.szatnia.1.1')))
  await load(made());await p.tap('[data-id=play]');await p.locator('.effort47').waitFor()
  await p.tap('[data-id=effort2]');assert.equal((await state()).rate,'high');await p.tap('[data-id=pair1]');assert.equal((await state()).shop.wear,1);await p.tap('[data-id=pair6]')
  await p.locator('.effort47').scrollIntoViewIfNeeded();if(dir)await p.screenshot({path:dir+'/brief-'+name+'.png'})
  const wide=()=>p.evaluate(()=>document.documentElement.scrollWidth<=innerWidth);assert.ok(await wide())
  for(const el of await p.locator('.effort47 button').all())assert.ok((await el.boundingBox()).height>=44)
  const c=made();c.seed=7;settle(c,{seed:7,score:[1,1],goals:1,assists:1,success:5,attempts:8,rating:7.8,passes:6,completedPasses:4,shots:3,onTarget:2,wonDuels:1,duels:1,minutes:120,energyUsed:30,workRate:'high',selfish47:1,key47:1,extra47:true,pens47:{tally:[4,3],kick:true},
   actions:[...Array(11)].map((_,i)=>({kind:i%3?'pass':'shot',ok:true,distance:8+i*2,minute:9+i})),timeline:[]});c.event=false
  await load(c);await p.locator('.why47').scrollIntoViewIfNeeded();assert.ok(await p.locator('.why47 li').count()>=6);if(dir)await p.screenshot({path:dir+'/why-'+name+'.png'})
  assert.match(await p.locator('.finalScore .pens47').innerText(),/4 : 3/);if(dir){await p.evaluate(()=>scrollTo(0,0));await p.screenshot({path:dir+'/report-'+name+'.png'})}
  assert.ok(await wide());if(lang==='en')assert.doesNotMatch(await p.locator('.why47').innerText(),/[ąćęłńśźż]/i)
  c.stage='hub';delete c.report;delete c.story;await load(c);await p.tap('nav [data-id=profile]');await p.locator('.bars47').scrollIntoViewIfNeeded();assert.equal(await p.locator('.bars47>div').count(),8);if(dir)await p.screenshot({path:dir+'/bars-'+name+'.png'})
  assert.ok(await wide());await x.close()
 }
 await Promise.all([...[[390,844,'gol'],[320,568,'pudlo']].map(tie),...[[390,844,'pl'],[320,568,'en']].map(career)])
 assert.deepEqual(errors,[]);await b.close();console.log('release47 ok')
})().catch(e=>{console.error(e);process.exit(1)})
