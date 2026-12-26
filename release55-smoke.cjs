// v55 in the browser: marks to beat, a record in the report, new events and the
// new medals, on small and large phones, in two languages.
const {chromium}=require('./polish67.cjs'),assert=require('node:assert/strict'),fs=require('node:fs')
;(async()=>{
 const dir=process.argv[2],exe=process.env.CHROMIUM||(fs.existsSync('/usr/bin/chromium')?'/usr/bin/chromium':undefined)
 const {rookie,sign,settle}=await import('./career.mjs'),{season55,clubMark55,leagueMark55}=await import('./record55.mjs'),{script49}=await import('./script49.mjs'),{ask49}=await import('./events49.mjs')
 const make=()=>{const c=Object.assign(rookie('Jan Lis','Napastnik',9),{trial:4,stage:'offer',nationality:0});sign(c,0);c.event=false;c.age=24;c.energy=90;c.cash=400;c.shop={wear:0,pairs:{},life:{},staff:{},deals:{},stock:2};return c}
 const play=(c,o={})=>{c.seed=9;settle(c,{seed:9,score:[3,1],goals:2,assists:0,success:6,attempts:8,rating:8.6,passes:4,completedPasses:4,shots:3,onTarget:2,wonDuels:0,duels:0,minutes:90,energyUsed:20,actions:[],timeline:[],workRate:'medium',...o});return c}
 const near=make(),{t,d}=season55(near);t.stats[near.world.me+'.0']=[clubMark55(near,near.world.me),0,20,160,0,0]
 const broken=play(structuredClone(near));delete broken.story;assert.ok(broken.report.mark55)
 const top=structuredClone(near);top.world.events[d].stats[top.world.me+'.0'][0]=leagueMark55(top,d);const both=play(top);delete both.story;assert.ok(both.report.league55)
 const asked=key=>{const c=play(make());delete c.story;c.ev49={...c.ev49,ins:{gwiazda:'Adam Lis',cel:'utrzymanie',rekord:'31 goli',lata:'10 lat',gracz:'Piotr Wilk',klub:'Port Gdynia',numer:'9'}};c.story=ask49(c,c.report,script49.findIndex(e=>e.key===key));c.reportStep='decision';return c}
 const events=['samoboj','nieznajomy','pewny-spadek','przed-barazem','lider-jesieni','strata-prowadzenia'].map(k=>[k,asked(k)])
 const b=await chromium.launch(exe?{executablePath:exe}:{}),errors=[]
 const run=async([w,h,lang])=>{
  const x=await b.newContext({locale:lang==='en'?'en-GB':'pl-PL',viewport:{width:w,height:h},hasTouch:true,isMobile:true,deviceScaleFactor:2}),p=await x.newPage(),name=lang+w
  p.on('pageerror',e=>errors.push(name+' '+e));p.setDefaultTimeout(12000)
  await p.route('http://game.test/**',r=>r.fulfill({path:'career.html',contentType:'text/html'}));await p.goto('http://game.test/')
  const open=async c=>{await p.evaluate(({c,lang})=>{localStorage.clear();localStorage['ot.szatnia.1.1']=JSON.stringify(c);localStorage['ot.lang']=JSON.stringify(lang)},{c,lang});await p.reload();await p.waitForSelector('main');await p.waitForTimeout(400)}
  const shot=async(n,s)=>{
   if(s)await p.locator(s).first().scrollIntoViewIfNeeded()
   assert.ok(await p.evaluate(()=>document.documentElement.scrollWidth<=innerWidth),name+' '+n+' wide')
   if(lang==='en')assert.doesNotMatch(await p.locator('main').innerText(),/rekord|strzelec|sezon|trener|koperta|punkt[óy]w|baraż/i,name+' '+n)
   if(dir)await p.screenshot({path:dir+'/'+n+'-'+name+'.png'})
  }
  await open(near);await p.tap('[data-id=club]');await p.locator('[data-part=cele]').first().tap()
  assert.equal(await p.locator('.marks55 .row').count(),4);await shot('rekordy','.marks55')
  await open(broken);assert.match(await p.locator('main').innerText(),lang==='en'?/Club record/i:/Rekord klubu/i);await shot('rekord-klubu',lang==='en'?'text=/Club record/i':'text=/Rekord klubu/i')
  await open(both);assert.match(await p.locator('main').innerText(),lang==='en'?/Nobody has scored more/i:/Nikt nie strzelił więcej/i);await shot('rekord-ligi',lang==='en'?'text=/League record/i':'text=/Rekord ligi/i')
  for(const [k,c] of events){
   await open(c);const n=await p.locator('[data-id^=choice]').count();assert.ok(n>=2,k);await shot(k,'[data-id^=choice]')
   for(const v of await p.locator('[data-id^=choice]').all()){const q=await v.boundingBox();assert.ok(!q||q.height>=44,k)}
   await p.locator('[data-id^=choice]').first().tap();await p.waitForTimeout(150);assert.equal(await p.evaluate(()=>JSON.parse(localStorage['ot.szatnia.1.1']).story),undefined,k)
  }
  await x.close()
 }
 await Promise.all([[320,568,'pl'],[320,568,'en'],[390,844,'pl'],[430,932,'en']].map(run))
 await b.close();assert.deepEqual(errors,[]);console.log('v55 ok')
})().catch(e=>{console.error(e);process.exit(1)})
