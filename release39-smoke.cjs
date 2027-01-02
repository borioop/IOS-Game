// Real browser check of v39: celebrations in the profile and after a goal, the poster
// of a final, the speech, the choreography in the stands and the headline of the report.
// node release39-smoke.cjs [folder]
const {chromium}=require('./polish67.cjs')
const assert=require('node:assert/strict')
const fs=require('node:fs')
;(async()=>{
 const shots=process.argv[2],exe=process.env.CHROMIUM||(fs.existsSync('/usr/bin/chromium')?'/usr/bin/chromium':undefined)
 const {rookie,sign,settle,resume}=await import('./career.mjs')
 const {stake38}=await import('./stakes38.mjs')
 const {chooseStory}=await import('./stories.mjs')
 // Play until a decider and until a derby or another big match comes up.
 const c=Object.assign(rookie('Jan Lis','Napastnik',9),{trial:4,stage:'offer',nationality:0})
 sign(c,0);c.event=false;c.cash=500
 let decider,seed=11
 const rnd=()=>(seed=seed*48271%2147483647)/2147483647
 for(let k=1;k<420&&!decider;k++){
  const stake=stake38(c)
  if(stake&&['final','baraz','mistrz','awans','utrzymanie'].includes(stake.kind)){decider=JSON.parse(JSON.stringify(c));break}
  c.seed=k;const g=rnd()<.5?1:0
  settle(c,{seed:k,success:3,goals:g,assists:0,score:[g+(rnd()<.4?1:0),rnd()<.4?1:0],rating:7,energyUsed:20,shots:4,minutes:90})
  if(c.story!=null)[0,1].some(i=>chooseStory(c,i))
  resume(c)
 }
 assert.ok(decider);delete decider.badgeNotice;decider.energy=90;decider.cash=500;decider.ties=[90,90,60,0,0]
 ;(await import('./kin37.mjs')).kin37(decider).family=50;decider.ties[2]=60 // four celebrations open, no more
 decider.joy39={pick:'slizg',open:['slizg','taniec','cisza'],used:{slizg:6}}
 const report=JSON.parse(JSON.stringify(decider));report.speech39={i:1,at:report.played};report.seed=5
 settle(report,{seed:5,success:3,goals:1,assists:0,score:[2,1],rating:8.1,energyUsed:20,shots:4,minutes:90,timeline:[],actions:[]});delete report.badgeNotice
 const b=await chromium.launch(exe?{executablePath:exe}:{})
 try{
 await Promise.all([[390,844],[320,568],[844,390]].map(async([width,height])=>{
  const context=await b.newContext({locale:'pl-PL',viewport:{width,height},hasTouch:true,isMobile:true,deviceScaleFactor:2})
  const p=await context.newPage(),errors=[]
  p.on('pageerror',e=>errors.push(String(e)));p.setDefaultTimeout(20000)
  await p.route('http://game.test/**',r=>r.fulfill({path:r.request().url().includes('match')?'one-touch.html':'career.html',contentType:'text/html'}))
  const open=async save=>{
   await p.goto('http://game.test/')
   await p.evaluate(c=>{localStorage.clear();localStorage['ot.szatnia.1.1']=JSON.stringify(c)},save)
   await p.reload()
  }
  const saved=()=>p.evaluate(()=>JSON.parse(localStorage['ot.szatnia.1.1']))
  const snap=async(name,target)=>shots&&(target?p.locator(target).first():p).screenshot({path:shots+'/'+name+'-'+width+'.png'})
  const fits=root=>p.evaluate(root=>({wide:document.body.scrollWidth-document.documentElement.clientWidth,
   small:[...document.querySelectorAll(root+' button')].filter(e=>e.getBoundingClientRect().height<44).length,
   cut:[...document.querySelectorAll(root+' :is(strong,span,small,b,h1)')].filter(e=>e.scrollWidth>e.clientWidth+1&&getComputedStyle(e).display!=='inline'&&getComputedStyle(e).textOverflow!=='ellipsis').map(e=>e.textContent)}),root)
  const good={wide:0,small:0,cut:[]}
  await open(decider);await p.waitForTimeout(300)
  assert.equal(await p.locator('.next361.stake39 em').count(),1)
  await snap('home')
  if(height>width)assert.ok(await p.evaluate(()=>innerWidth<341&&!!document.querySelector('.n5x64')||document.documentElement.scrollHeight<=innerHeight+1),'home fits')
  // Celebrations: choose one of the earned, the rest say how to earn them.
  await p.tap('[data-id=profile]');assert.equal(await p.locator('.joy39 details[open]').count(),0);await p.locator('.joy39 summary').tap();await p.locator('.joy39').scrollIntoViewIfNeeded();await p.waitForTimeout(300)
  await snap('joys','.joy39')
  assert.deepEqual(await fits('.joy39'),good)
  assert.equal(await p.locator('.joys39 .shut').count(),5);assert.equal(await p.locator('.joys39 .shut button').count(),0)
  // v96: one list, a mark for the home ground and one for the road on each open celebration.
  assert.deepEqual(await p.locator('.joy96.at96h.at96a strong').allInnerTexts(),['ŚLIZG NA KOLANACH'],'a career from before celebrates the same on both')
  assert.ok(await p.locator('.sides96 button').evaluateAll(l=>l.length===6&&l.every(b=>b.getBoundingClientRect().height>=44&&b.getBoundingClientRect().width>=44)),'marks are easy to hit')
  await p.$eval('[data-id=joyaway3]',b=>b.click())
  assert.deepEqual([(await saved()).joy39.pick,(await saved()).joy39.away],['slizg','cisza'])
  assert.deepEqual(await p.locator('.now96 em').allInnerTexts(),['Ślizg na kolanach','Uciszenie trybun']);assert.equal(await p.locator('.joy39 details[open]').count(),1,'the list stays open')
  assert.deepEqual(await p.locator('.sides96 [aria-pressed=true]').evaluateAll(l=>l.map(b=>b.dataset.id)),['joy0','joyaway3'])
  await snap('joys-two','.joy39');assert.deepEqual(await fits('.joy39'),good)
  await p.$eval('[data-id=joy1]',b=>b.click());await p.$eval('[data-id=joyaway1]',b=>b.click())
  assert.equal((await saved()).joy39.pick,'taniec');assert.equal((await saved()).joy39.away,'taniec')
  // The poster of a decider, the speech and the match itself.
  await p.evaluate(()=>scrollTo(0,0));await p.tap('[data-id=home]');await p.$eval('[data-id=play]',b=>b.click());await p.waitForSelector('.big39')
  await p.waitForTimeout(300);await snap('poster')
  assert.deepEqual(await fits('.poster361'),good);assert.deepEqual(await fits('.speech39'),good)
  await p.$eval('[data-id=speech1]',b=>b.click())
  assert.equal(await p.locator('.speech39 [aria-pressed=true]').count(),1)
  await p.locator('.speech39').scrollIntoViewIfNeeded();await snap('speech','.speech39')
  await p.$eval('[data-id=kickoff]',b=>b.click())
  const f=await(await p.waitForSelector('#arena')).contentFrame()
  await f.waitForFunction(()=>window.otCareer?.joy39?.art.startsWith('data:image'))
  const config=await f.evaluate(()=>window.otCareer)
  assert.equal(config.joy39.name,'Taniec z drużyną');assert.equal(config.tifo39.length,2)
  await f.waitForSelector('#feed li',{state:'attached'});await f.waitForFunction(t=>[...document.querySelectorAll('#feed li')].some(x=>x.innerText.includes(t)),config.stake39.title)
  // A goal: at once the picture of the celebration, then the match goes on.
  await p.goto('http://game.test/match')
  await p.evaluate(g=>{for(const k of Object.keys(localStorage))if(k.startsWith('ot.match'))delete localStorage[k];sessionStorage.game=JSON.stringify(g)},{...config,venue:'stadium'})
  await context.addInitScript(()=>{const g=sessionStorage.game;if(g)window.otCareer=JSON.parse(g)})
  await p.goto('http://game.test/match?debug')
  for(let i=0;i<60&&!await p.evaluate(()=>!!game.state&&!game.feed);i++){await p.evaluate(()=>{document.querySelector('#go:not([hidden])')?.click()||document.querySelector('#feed .tag')?.click()});await p.waitForTimeout(120)}
  await p.waitForTimeout(250);await snap('stands')
  assert.equal(await p.evaluate(()=>document.querySelector('#joy').hidden),true)
  await p.evaluate(()=>{const s=game.state;s.assist=null;s.enemyShot=false;s.finish='Gol!';s.last=s.hero;s.score=[1,0];s.phase='end'})
  // The banner lives two seconds, so everything is read in one look.
  const joy=await (await p.waitForFunction(()=>{const e=document.querySelector('#joy');if(e.hidden)return false;const b=e.getBoundingClientRect();return b.height&&{text:e.innerText,top:b.top,end:b.bottom}})).jsonValue()
  await snap('goal')
  assert.match(joy.text,/w karierze[\s\S]*Jan Lis[\s\S]*Taniec z drużyną/i)
  assert.ok(joy.top>=0&&joy.end<=height)
  await p.touchscreen.tap(width/2,height/2)
  await p.waitForFunction(()=>document.querySelector('#joy').hidden)
  // The headline of the report.
  await p.evaluate(()=>delete sessionStorage.game)
  await open(report);await p.waitForTimeout(400);await snap('report')
  assert.ok((await p.locator('main').innerText()).toLowerCase().includes(report.report.stake39.verdict.toLowerCase()))
  assert.deepEqual(errors,[])
  await context.close()
 }))
 console.log('v39 celebrations and big matches: ok')
 }finally{await b.close()}
})().catch(e=>{console.error(e);process.exit(1)})
