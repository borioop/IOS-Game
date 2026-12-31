// v49 in the browser: a question with its risks, a promise and the news after it,
// the ban in the dressing room and 1185 medals. node release49-smoke.cjs [folder]
const {chromium,devices}=require('./polish67.cjs'),assert=require('node:assert/strict'),fs=require('node:fs')
;(async()=>{
 // The save on the phone keeps its past seasons shut (save90.mjs).
 const {read90:open90}=await import('./save90.mjs')
 const {rookie,sign,settle,resume}=await import('./career.mjs'),{script49}=await import('./script49.mjs'),{ask49,state49}=await import('./events49.mjs')
 const dir=process.argv[2],exe=process.env.CHROMIUM||(fs.existsSync('/usr/bin/chromium')?'/usr/bin/chromium':undefined)
 const b=await chromium.launch(exe?{executablePath:exe}:{}),errors=[]
 const report=(seed,extra={})=>({seed,score:[2,1],goals:1,assists:1,rating:7.8,success:4,attempts:6,completedPasses:3,passes:4,shots:2,onTarget:1,energyUsed:6,minutes:90,actions:[],timeline:[],...extra})
 const made=()=>{const c=Object.assign(rookie('Jan Lis','Napastnik',9),{trial:4,stage:'offer',nationality:0,tests:[]});sign(c,0);c.event=false;c.shop={wear:0,pairs:{},life:{},staff:{},deals:{}}
  for(let i=0;i<4;i++){c.seed=5+i;settle(c,report(5+i));delete c.story;resume(c);c.event=false}
  delete c.badgeNotice;Object.assign(c,{energy:88,ties:[70,68,66,60,50]});return c}
 const at=(c,key)=>{c.seed=77;settle(c,report(77));c.reportStep='decision';c.story=ask49(c,c.report,script49.findIndex(e=>e.key===key));return c}
 const find=test=>script49.find(e=>e.answers.some(test)&&/^(?!false)/.test(e.when+'')&&e.mode!=='follow').key
 const risky=find(a=>a.risk&&a.bad?.$),promised=script49.find(e=>e.answers[0].goal?.[0]==='goal'||e.answers.some(a=>a.goal?.[0]==='goal')),index=promised.answers.findIndex(a=>a.goal?.[0]==='goal')
 const locked=find(a=>a.need==='agent')
 await Promise.all([[320,568,'en'],[390,844,'pl'],[430,932,'en']].map(async([width,height,lang])=>{
  const x=await b.newContext({...devices['iPhone 13'],locale:'pl-PL',viewport:{width,height},deviceScaleFactor:dir?2:1}),p=await x.newPage(),name=lang+width
  p.setDefaultTimeout(9000);p.on('pageerror',e=>errors.push(name+' '+e.message))
  await p.route('http://game.test/**',r=>{const f=decodeURIComponent(new URL(r.request().url()).pathname).slice(1);return f==='empty'?r.fulfill({body:'<title>0</title>',contentType:'text/html'}):r.fulfill({path:'ios/Web/'+(f||'index.html')})})
  const load=async c=>{await p.goto('http://game.test/empty');await p.evaluate(([c,lang])=>{localStorage.clear();localStorage.setItem('ot.lang',JSON.stringify(lang));localStorage.setItem('ot.szatnia.1.1',JSON.stringify(c))},[c,lang]);await p.goto('http://game.test/')}
  const state=()=>p.evaluate(()=>localStorage.getItem('ot.szatnia.1.1')).then(open90)
  const check=async(file,sel)=>{
   if(sel)await p.locator(sel).first().scrollIntoViewIfNeeded()
   assert.ok(await p.evaluate(()=>document.documentElement.scrollWidth<=innerWidth),name+' '+file+' scrolls sideways')
   for(const el of await p.locator('main button:visible:not(.tabs43 *)').all()){const r=await el.boundingBox(),slides=await el.evaluate(e=>!!e.closest('[data-list=cut]'));assert.ok(r.height>=43.5&&(slides||r.x>=0&&r.x+r.width<=width+1),name+' '+file+' '+await el.innerText()+JSON.stringify(r))}
   if(lang==='en'&&sel)assert.doesNotMatch(await p.locator(sel).first().innerText(),/[ąćęłńśźż]/i,file)
   if(dir)await p.screenshot({path:dir+'/'+file+'-'+name+'.png'})}
  for(const [file,key] of [['ryzyko',risky],['blokada',locked]]){
   await load(at(made(),key));await p.waitForSelector('.answer49');await check(file,'.box')
   assert.equal(await p.locator('.answer49').count(),script49.find(e=>e.key===key).answers.length)
   if(key===risky)assert.ok(await p.locator('.answer49 .risk49').count())
   else assert.ok(await p.locator('.answer49:disabled .lock49').count())
  }
  // A promise: taken, seen before the match, checked after it.
  await load(at(made(),promised.key));await p.waitForSelector('.answer49');await check('obietnica','.box')
  await p.locator('[data-id=choice'+index+']').tap();await p.waitForTimeout(150);await check('odpowiedz')
  let c=await state();assert.ok(c.ev49.goal);assert.equal(c.story,undefined)
  c.stage='hub';delete c.reportStep;delete c.report;c.event=false;c.ev49.over=[{key:risky,n:3,each:{E:-2},end:{D:4}}]
  await load(c);await p.waitForSelector('main .locker');await p.locator('main [data-id=play]').tap();await p.waitForSelector('.go43');await check('przed-meczem','.going49')
  assert.ok(await p.locator('.brief43').count()>=1&&await p.locator('.going49 p').count()===1)
  c=await state();c.seed=901;const done=structuredClone(c);done.stage='hub';delete done.previewSeed;settle(done,report(901));delete done.story;await load(done);await p.waitForSelector('.performance');await check('raport')
  assert.ok(done.report.goal49.ok)
  // A ban for something off the pitch.
  const off=made();state49(off).off={n:2,ban:true};await load(off);await p.waitForSelector('main .locker');assert.equal(await p.locator('main [data-id=play]').count(),0);await check('zawieszenie')
  // Medals.
  await p.tap('nav [data-id=profile]');await p.waitForTimeout(150)
  const go=async id=>{await p.evaluate(id=>{const b=document.createElement('button');b.dataset.id=id;document.querySelector('main').firstElementChild.append(b);b.click()},id);await p.waitForTimeout(150)}
  if(!await p.locator('.trophyCase').count())await go('trophies')
  if(await p.locator('.trophyCase').count()){assert.match(await p.locator('.trophyCase>.row').innerText(),/\/ 1185/);await p.locator('.trophyCase details').first().evaluate(d=>d.open=true);await check('medale','.trophyCase')}
  else errors.push(name+' no medals')
  await x.close()
 }))
 await b.close();assert.deepEqual(errors,[]);console.log('v49 ok')
})().catch(e=>{console.error(e);process.exit(1)})
