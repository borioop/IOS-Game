// v43: a task before the match, a challenge for the season, titles and drawers of medals.
const {chromium,devices}=require('./polish67.cjs'),assert=require('node:assert/strict'),fs=require('node:fs')
;(async()=>{
 // The save on the phone keeps its past seasons shut (save90.mjs).
 const {read90:open90}=await import('./save90.mjs')
 const {rookie,sign,settle,setup}=await import('./career.mjs')
 const {upcoming}=await import('./world.mjs')
 const {offers43}=await import('./dare43.mjs')
 const {briefs43}=await import('./brief43.mjs')
 const dir=process.argv[2],exe=process.env.CHROMIUM||(fs.existsSync('/usr/bin/chromium')?'/usr/bin/chromium':undefined)
 const b=await chromium.launch(exe?{executablePath:exe}:{}),errors=[]
 const make=number=>{const c=Object.assign(rookie('Jan Lis','Napastnik',number),{trial:4,stage:'offer',nationality:0,tests:[]});sign(c,0);c.event=false;c.ties[0]=60;c.previewSeed=77;return c}
 await Promise.all([[390,844],[320,568]].map(async([width,height])=>{
  const x=await b.newContext({locale:'pl-PL',...devices['iPhone 13'],viewport:{width,height},deviceScaleFactor:1}),p=await x.newPage()
  p.on('pageerror',e=>errors.push(e.message))
  await p.route('http://game.test/**',r=>r.fulfill({path:'career.html',contentType:'text/html'}))
  await p.goto('http://game.test/')
  const load=async c=>{await p.evaluate(c=>{localStorage.clear();localStorage.setItem('ot.szatnia.1.1',JSON.stringify(c))},c);await p.reload()}
  const shot=async(name,full)=>{if(dir)await p.screenshot({path:dir+'/'+name+width+'.png',fullPage:!!full})}
  const wide=()=>p.evaluate(()=>document.documentElement.scrollWidth-innerWidth)
  const tap=id=>p.tap('[data-id='+id+']')
  const c=make(9)

  // 1. The coach's task stands on the poster and the kick-off is not pushed away.
  await load(c)
  assert.ok(await p.locator('nav .dot43').count(),'the club tab says that envelopes wait')
  await tap('play')
  assert.match(await p.locator('.brief43').innerText(),/Odprawa · .+\n/i)
  const kick=await p.locator('[data-id=kickoff]').boundingBox()
  await shot('poster');assert.ok(kick.y+kick.height<=height,'kick-off visible: '+JSON.stringify(kick))
  await shot('poster');assert.ok(await wide()<=0)

  // 2. Three envelopes, one choice, one running challenge.
  await load(c);await tap('club')
  assert.equal(await p.locator('.dares43 .dare43').count(),offers43(c).length)
  await p.locator('.dares43').scrollIntoViewIfNeeded();await shot('offers',true)
  assert.ok(await wide()<=0)
  await tap('dare0')
  assert.equal(await p.locator('.dare43.on').count(),1)
  assert.equal(await p.locator('.dares43').count(),0)
  assert.equal(await p.locator('nav .dot43').count(),0)
  await shot('running')
  const saved=await p.evaluate(()=>localStorage.getItem('ot.szatnia.1.1')).then(open90)
  assert.equal(saved.dare43.season,1)

  // 3. The report: the task done, then missed, and the state of the challenge.
  for(const ok of [true,false]){
   const s=structuredClone(saved);s.previewSeed=undefined;s.seed=5
   const cfg=setup(s),n=cfg.brief43.need
   const actions=ok?Array.from({length:6},(_,i)=>({id:i,minute:10+i*12,kind:['shot','header','volley','pass'][i%4],ok:true,goal:i<3,distance:i%4===3?undefined:22,message:'Gol'})):[]
   const r={seed:5,score:ok?[4,0]:[0,2],goals:ok?3:0,assists:ok?1:0,success:ok?6:0,rating:ok?9.4:5.2,passes:ok?6:4,completedPasses:ok?6:0,shots:ok?5:2,onTarget:ok?5:0,wonDuels:0,duels:0,minutes:90,energyUsed:20,actions,timeline:[]}
   assert.ok(settle(s,r));s.event=false
   assert.equal(r.brief43.ok,ok,JSON.stringify([s.brief43,r.brief43,n]))
   await load(s)
   const text=await p.locator('main').innerText()
   assert.match(text,ok?/Zadanie trenera wykonane/i:/Zadanie trenera\n/i)
   await shot('report'+(ok?'Win':'Lost'));assert.ok(await wide()<=0)
  }

  // 4. A title under the name and the drawers of medals.
  const s=structuredClone(saved);s.briefs43={done:44,run:1,best:5,last:[]};s.stage='hub'
  await load(s);await tap('profile')
  // v86: a title won just now waits with its list open and is marked as new.
  assert.equal(await p.locator('.titles43 details[open] [data-id=title43x1] mark').count(),1)
  await p.locator('[data-id=title43x1]').tap()
  assert.equal(await p.locator('.identity88 em').innerText().then(t=>t.toLowerCase()),'prawa ręka trenera')
  assert.ok(await p.isDisabled('[data-id=title43x14]'))
  await p.evaluate(()=>scrollTo(0,0));await shot('title');await p.locator('.titles43').scrollIntoViewIfNeeded();await shot('titles')
  const all=await p.locator('.trophyCase .row b').innerText()
  assert.match(all,/ \/ 1167$/)
  await p.locator('.trophyCase').scrollIntoViewIfNeeded()
  await p.locator('.tabs43 button').last().tap()
  assert.match(await p.locator('.trophyCase .row b').innerText(),/^0 \/ 38$/)
  assert.ok(await p.locator('.milestone:visible').first().innerText().then(t=>/Ukryty medal/.test(t)))
  await shot('secret')
  await p.locator('.tabs43 button').nth(4).tap();await shot('drawer')
  assert.ok(await wide()<=0)
  const small=await p.evaluate(()=>[...document.querySelectorAll('.tabs43 button,.titles43 button,.titles43 summary')].filter(e=>e.offsetHeight&&e.offsetHeight<44).length)
  assert.equal(small,0)
  await x.close()
 }))
 assert.deepEqual(errors,[]);assert.equal(briefs43.length,11)
 await b.close();console.log('v43: odprawa, wyzwania, tytuły i szuflady medali działają na 390 i 320 px')
})().catch(e=>{console.error(e);process.exit(1)})
