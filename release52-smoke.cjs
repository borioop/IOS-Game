// v52: a lifted cup before the report, the gala before the summary, photos in the trophy room.
const {chromium}=require('./polish67.cjs'),assert=require('node:assert/strict'),fs=require('node:fs')
;(async()=>{
 const dir=process.argv[2],exe=process.env.CHROMIUM||(fs.existsSync('/usr/bin/chromium')?'/usr/bin/chromium':undefined)
 const {career35,players35}=await import('./bot35.mjs'),{settle,resume,setup,absent,skip}=await import('./career.mjs'),{accept}=await import('./world.mjs'),{chooseStory}=await import('./stories.mjs')
 const {c}=career35(players35.great,4,1)
 for(let i=0;i<90;i++){
  if(c.stage==='report'){if(c.world.end)break;if(c.story!=null&&!chooseStory(c,0))chooseStory(c,1);if(c.world.market?.forced)accept(c,0);resume(c)}
  if(absent(c))skip(c)
  else{setup(c);c.seed=1+i;settle(c,{seed:c.seed,score:[3,0],goals:2,assists:1,success:9,rating:9.2,completedPasses:9,passes:10,shots:4,energyUsed:20,actions:[{kind:'shot',ok:true,goal:true,minute:30,distance:29,gesture:{spin:.8}}],minutes:90,timeline:[]})}
 }
 assert.ok(c.scenes52.length>1)
 const b=await chromium.launch(exe?{executablePath:exe}:{}),errors=[]
 for(const [w,h,lang,still] of [[390,844,'pl'],[320,568,'en',true]]){
  const x=await b.newContext({locale:lang==='en'?'en-GB':'pl-PL',viewport:{width:w,height:h},hasTouch:true,isMobile:true,deviceScaleFactor:2,reducedMotion:still?'reduce':'no-preference'}),p=await x.newPage()
  p.on('pageerror',e=>errors.push(lang+w+' '+e));p.setDefaultTimeout(12000)
  await p.route('http://game.test/**',r=>r.fulfill({path:'career.html',contentType:'text/html'}))
  await p.goto('http://game.test/');await p.evaluate(({c,lang})=>{localStorage.clear();localStorage['ot.szatnia.1.1']=JSON.stringify(c);localStorage['ot.lang']=JSON.stringify(lang)},{c,lang});await p.reload()
  const saved=()=>p.evaluate(()=>JSON.parse(localStorage['ot.szatnia.1.1'])),shot=n=>dir&&p.screenshot({path:dir+'/'+n+'-'+lang+w+'.png'})
  let step=0
  const page=async()=>{
   // The buttons can be hit with a thumb, nothing is wider than the phone, no Polish in the English game.
   assert.ok(await p.evaluate(()=>document.documentElement.scrollWidth<=innerWidth),lang+w+' width')
   assert.deepEqual(await p.locator('.scene52 button').evaluateAll(l=>l.filter(e=>e.getBoundingClientRect().height<44).map(e=>e.textContent)),[])
   if(lang==='en')assert.doesNotMatch((await p.locator('.scene52').innerText()).replaceAll(/Śmigło Świdnik|Bot 1/gi,''),/[ąćęłńśźż]/i)
   await p.waitForTimeout(still?50:900);await shot('scena'+step++)
  }
  await p.waitForSelector('.scene52.won52');assert.ok(await p.locator('main>nav').isHidden());assert.equal(await p.locator('.rewardToast').count(),0)
  assert.equal(await p.locator('.paper52').isVisible(),!still)
  while(await p.locator('.scene52:not(.gala52)').count()){
   await page();const n=(await saved()).scenes52.length
   await p.locator('[data-id^=answer52x]').first().tap();await p.waitForSelector('.said52');await p.reload();await p.waitForSelector('.said52')
   assert.equal((await saved()).scenes52.length,n);await p.tap('[data-id=scene52x]')
  }
  await p.tap('[data-id=resultOK]')
  if(await p.locator('.decision').count())await p.locator('.decision button').first().tap()
  await p.waitForSelector('.gala52');await page();assert.equal(await p.locator('.podium52 em').count(),0)
  await p.tap('[data-id=open52]');await p.waitForSelector('.first52');await page()
  await p.locator('[data-id^=answer52x]').nth(1).tap();await p.waitForSelector('.said52');await p.tap('[data-id=scene52x]')
  await p.waitForSelector('.names52');assert.equal((await saved()).scenes52,undefined)
  const same=await p.locator('.shelf52 .statue52').evaluateAll(l=>l.map(e=>e.className));assert.equal(new Set(same).size,same.length)
  await p.locator('.shelf52').first().scrollIntoViewIfNeeded();await shot('sezon')
  const d=await saved();d.stage='hub';delete d.story;delete d.badgeNotice;await p.evaluate(s=>localStorage['ot.szatnia.1.1']=JSON.stringify(s),d);await p.reload()
  if(await p.locator('[data-id=summer40]').count())await p.tap('[data-id=summer40]')
  await p.locator('nav [data-id=profile],[data-id=profile]').first().tap();await p.locator('.shelf52').first().scrollIntoViewIfNeeded();await shot('gablota')
  assert.ok(await p.evaluate(()=>document.documentElement.scrollWidth<=innerWidth));assert.ok(await p.locator('.tile52').count()>9)
  await x.close()
 }
 await b.close();assert.deepEqual(errors,[]);console.log('v52 smoke ok')
})().catch(e=>{console.error(e);process.exit(1)})
