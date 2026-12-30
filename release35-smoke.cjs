// Real browser check of v35: the club from childhood, companies, parts of a point
// in training and the summary of a season. node release35-smoke.cjs [folder]
const {chromium}=require('./polish67.cjs')
const assert=require('node:assert/strict')
const fs=require('node:fs')
;(async()=>{
 // The save on the phone keeps its past seasons shut (save90.mjs).
 const {read90:open90}=await import('./save90.mjs')
 const shots=process.argv[2],exe=process.env.CHROMIUM||(fs.existsSync('/usr/bin/chromium')?'/usr/bin/chromium':undefined)
 const {rookie,sign,settle,resume,absent,skip}=await import('./career.mjs')
 const player=()=>{
  const c=Object.assign(rookie('Jan Lis','Napastnik',9),{trial:4,stage:'offer',nationality:0})
  sign(c,0);c.event=false
  return c
 }
 // One season to its last whistle, with a house, a company and a childhood club.
 const done=player();done.season=4;done.cash=30000;done.home35={id:399,level:2,spent:400}
 done.firms35={bistro:{level:1,plan:'pay',earned:0}};done.shop={wear:0,pairs:{},life:{flat:true},staff:{},deals:{}}
 for(let i=0;!done.world.end&&i<110;i++){
  if(i){delete done.story;resume(done)}
  if(absent(done))skip(done)
  else{done.seed=1000+i;settle(done,{seed:done.seed,score:[2,0],goals:1,assists:1,rating:8,success:3,completedPasses:2,passes:2,shots:1,energyUsed:0,minutes:90,actions:[],timeline:[]})}
 }
 assert.ok(done.world.end);delete done.story;done.reportStep='result'
 const c=player()
 Object.assign(c,{season:6,age:21,ability:[61,58,66,54,40],grow35:[.4,.2,.75,0,0],ties:[72,74,60,60,45],cash:42000,salary:180,played:230,highStar:6})
 c.trainingKey=c.season+'-'+c.week
 c.sessionResult={n:1,score:3,before:57.8,after:58.2,points:.4,coach:true,exercise:1}
 const b=await chromium.launch(exe?{executablePath:exe}:{})
 try{
 await Promise.all([[390,844],[320,568],[430,932]].map(async([width,height])=>{
  const context=await b.newContext({locale:'pl-PL',viewport:{width,height},hasTouch:true,isMobile:true,deviceScaleFactor:2})
  const p=await context.newPage(),errors=[]
  p.on('pageerror',e=>errors.push(String(e)));p.setDefaultTimeout(20000)
  await p.route('http://game.test/**',r=>r.fulfill({path:'career.html',contentType:'text/html'}))
  const open=async save=>{
   await p.goto('http://game.test/')
   await p.evaluate(c=>{localStorage.clear();localStorage['ot.szatnia.1.1']=JSON.stringify(c)},save)
   await p.reload()
  }
  // v52: the scenes after a final or a gala come before the summary of the season.
  const scenes=async()=>{while(await p.locator('.scene52').count())for(const id of ['open52','answer52x0','scene52x']){const b=p.locator('[data-id='+id+']');if(await b.count())await b.tap()}}
  const saved=()=>p.evaluate(()=>localStorage['ot.szatnia.1.1']).then(open90)
  const snap=async(name,target)=>shots&&(target?p.locator(target).first():p).screenshot({path:shots+'/'+name+'-'+width+'.png'})
  const fits=()=>p.evaluate(()=>({wide:document.body.scrollWidth-document.documentElement.clientWidth,
   small:[...document.querySelectorAll('.pick35')].filter(e=>e.getBoundingClientRect().height<44).length,
   cut:[...document.querySelectorAll('.pick35 *,.home35 .stats26 b,.firm35 .stats26 b')].filter(e=>e.scrollWidth>e.clientWidth+1&&getComputedStyle(e).display!=='inline').map(e=>e.textContent)}))
  await open(c)
  await p.tap('[data-id=club]');await p.tap('[data-part=finanse]')
  // The first club of the career is the childhood club, there is nothing to choose.
  assert.deepEqual([(await saved()).home35.level,(await saved()).home35.id===(await saved()).world.me],[0,true])
  await p.tap('[data-id=w35-work]')
  assert.match(await p.locator('[data-id=w35-work]').innerText(),/przyszłym sezonie/i)
  await snap('klub','.home35')
  // v64: the companies stand in the lifestyle.
  assert.equal(await p.locator('.firm35').count(),0);await p.tap('nav [data-id=shop]')
  await p.tap('[data-id=w35-firm-bistro]')
  assert.equal(await p.locator('[data-id=w35-plan-bistro-face]').isDisabled(),true)
  await p.tap('[data-id=w35-plan-bistro-grow]')
  const now=await saved()
  assert.equal(now.home35.level,1);assert.equal(now.firms35.bistro.plan,'grow');
  const {badges}=await import('./stories.mjs'),{prize49}=await import('./medals49.mjs')
  const prize=badges(now).filter(b=>now.badgeBook?.[b.id]&&!c.badgeBook?.[b.id]).reduce((n,b)=>n+prize49[b.level],0)
  assert.equal(now.cash,42000-100-2500+prize)
  await snap('firma','.firm35')
  assert.deepEqual(await fits(),{wide:0,small:0,cut:[]})
  await p.tap('[data-id=train]')
  const text=await p.locator('main').innerText()
  assert.match(text,/57,8 → 58,2 \(\+0,4\)/);assert.match(text,/Potencjał/i);assert.match(text,/61,4/)
  await snap('trening');assert.equal((await fits()).wide,0)
  await p.tap('[data-id=shop]')
  assert.match(await p.locator('main').innerText(),/Zaplecze/i)
  await open(done);await scenes()
  const end=await p.locator('main').innerText()
  assert.match(end,/Potencjał/);assert.match(end,/Restauracja/);assert.match(end,/Utrzymanie domów i pojazdów/);assert.match(end,/miejsce/)
  await snap('sezon');assert.equal((await fits()).wide,0)
  assert.deepEqual(errors,[])
 }))
 console.log('v35 OK')
 }finally{await b.close()}
})().catch(e=>{console.error(e);process.exit(1)})
