// Real browser check of v41: the poster names the rival keeper and rates his back
// line, and the match is played against exactly them. node release41-smoke.cjs [folder]
const {chromium}=require('./polish67.cjs')
const assert=require('node:assert/strict')
const fs=require('node:fs')
;(async()=>{
 const shots=process.argv[2],exe=process.env.CHROMIUM||(fs.existsSync('/usr/bin/chromium')?'/usr/bin/chromium':undefined)
 const {rookie,sign}=await import('./career.mjs')
 const {upcoming}=await import('./world.mjs')
 const {units41}=await import('./rival41.mjs')
 const c=Object.assign(rookie('Jan Lis','Napastnik',9),{trial:4,stage:'offer',nationality:0})
 sign(c,0);c.event=false;c.energy=90
 const units=units41(c,upcoming(c).opponent)
 const b=await chromium.launch(exe?{executablePath:exe}:{})
 try{
 await Promise.all([[390,844],[320,568],[844,390]].map(async([width,height])=>{
  const context=await b.newContext({locale:'pl-PL',viewport:{width,height},hasTouch:true,isMobile:true,deviceScaleFactor:2})
  const p=await context.newPage(),errors=[]
  p.on('pageerror',e=>errors.push(String(e)));p.setDefaultTimeout(20000)
  await p.route('http://game.test/**',r=>r.fulfill({path:r.request().url().includes('match')?'one-touch.html':'career.html',contentType:'text/html'}))
  await p.goto('http://game.test/')
  await p.evaluate(c=>{localStorage.clear();localStorage['ot.szatnia.1.1']=JSON.stringify(c)},c)
  await p.reload();await p.$eval('[data-id=play]',b=>b.click());await p.waitForSelector('.facts361');await p.waitForTimeout(250)
  if(shots)await p.screenshot({path:shots+'/poster-'+width+'.png'})
  const text=await p.locator('.facts361').innerText()
  assert.ok(text.includes('Bramkarz rywali · '+units.keeper)&&text.includes(units.name.split(' ').at(-1))&&text.includes('Obrona i atak rywali'),text)
  assert.equal(await p.locator('.facts361>div').count(),4)
  assert.deepEqual(await p.evaluate(()=>[document.body.scrollWidth-document.documentElement.clientWidth,...[...document.querySelectorAll('.facts361 *,.side361 em')].filter(e=>e.scrollWidth>e.clientWidth+1&&getComputedStyle(e).display!=='inline'&&!e.closest('svg')).map(e=>e.textContent)]),[0])
  await p.$eval('[data-id=kickoff]',b=>b.click())
  const f=await(await p.waitForSelector('#arena')).contentFrame()
  await f.waitForFunction(()=>window.otCareer?.units41)
  const config=await f.evaluate(()=>window.otCareer);assert.deepEqual(config.units41,units)
  // The same match on its own page: the first action already knows who stands there.
  await p.goto('http://game.test/match')
  await p.evaluate(g=>{for(const k of Object.keys(localStorage))if(k.startsWith('ot.match'))delete localStorage[k];sessionStorage.game=JSON.stringify(g)},config)
  await context.addInitScript(()=>{const g=sessionStorage.game;if(g)window.otCareer=JSON.parse(g)})
  await p.goto('http://game.test/match?debug')
  for(let i=0;i<60&&!await p.evaluate(()=>!!game.state&&!game.feed);i++){await p.evaluate(()=>{document.querySelector('#go:not([hidden])')?.click()||document.querySelector('#feed .tag')?.click()});await p.waitForTimeout(120)}
  assert.deepEqual(await p.evaluate(()=>[game.state.rival41,game.state.keeper.level41,game.state.keeper.skill]),[config.sharp41,units.keeper,config.keeper])
  assert.deepEqual(errors,[])
  await context.close()
 }))
 console.log('v41 a real rival: ok')
 }finally{await b.close()}
})().catch(e=>{console.error(e);process.exit(1)})
