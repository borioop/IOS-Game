// v46: the choice after the match, the free drink and a phone without adverts.
const {chromium,devices}=require('playwright'),assert=require('node:assert/strict'),fs=require('node:fs')
;(async()=>{
 const {rookie,sign,settle}=await import('./career.mjs')
 const dir=process.argv[2],exe=process.env.CHROMIUM||(fs.existsSync('/usr/bin/chromium')?'/usr/bin/chromium':undefined)
 const b=await chromium.launch(exe?{executablePath:exe}:{}),errors=[]
 const make=(seed,settled=true)=>{const c=Object.assign(rookie('Jan Lis','Napastnik',9),{trial:4,stage:'offer',nationality:0,tests:[]});sign(c,0);c.event=false;c.salary=12400;c.bonus=2100;c.cash=50000;c.energy=60
  if(settled){c.seed=seed;settle(c,{seed,score:[2,1],goals:2,assists:0,success:5,rating:8.1,passes:5,completedPasses:4,shots:4,onTarget:3,wonDuels:1,duels:1,minutes:90,energyUsed:20,actions:[],timeline:[]});c.event=false}
  return c}
 // The phone: answers from a list, one for every question.
 const bridge=answers=>{const port={postMessage:m=>{window.asked.push(m);return m==='watch'?new Promise(done=>window.finish=()=>done(answers.shift())):Promise.resolve(m==='options'?'required':'')}};window.asked=[];Object.defineProperty(window,'webkit',{value:{messageHandlers:{reward:port}}})}
 await Promise.all([[390,844,'pl'],[320,568,'pl'],[390,844,'en']].map(async([width,height,lang])=>{
  const x=await b.newContext({locale:'pl-PL',...devices['iPhone 13'],viewport:{width,height},deviceScaleFactor:dir?2:1}),name=lang+width
  const open=async(c,answers)=>{const p=await x.newPage()
   p.on('pageerror',e=>errors.push(e.message))
   if(answers)await p.addInitScript(bridge,answers)
   await p.route('http://game.test/**',r=>r.fulfill({path:'career.html',contentType:'text/html'}))
   await p.goto('http://game.test/')
   await p.evaluate(([c,lang])=>{localStorage.clear();localStorage.setItem('ot.lang',JSON.stringify(lang));localStorage.setItem('ot.szatnia.1.1',JSON.stringify(c))},[c,lang]);await p.reload();return p}
  const cash=p=>p.evaluate(()=>JSON.parse(localStorage.getItem('ot.szatnia.1.1')).cash)
  const wide=async p=>assert.ok(await p.evaluate(()=>document.documentElement.scrollWidth<=innerWidth))
  const c=make(5),start=c.cash,pay=12400+2*2100

  // 1. No adverts in the browser: no offer at all.
  let p=await open(c);assert.equal(await p.locator('.pay46').count(),0);await p.close()

  // 2. Two equal buttons. Leaving early and cancelling give nothing, the full advert pays once.
  p=await open(c,['closed','earned','earned'])
  const [take,twice]=await Promise.all(['take46','double46'].map(id=>p.locator('[data-id='+id+']').boundingBox()))
  assert.ok(Math.abs(take.width-twice.width)<1&&Math.abs(take.height-twice.height)<1&&take.height>=44)
  // v62: the choice stands at the bottom of the screen, the way on opens after it and the bar at the top does not count the pay yet.
  assert.ok(take.y+take.height<=height&&take.y>height*.5);assert.equal(await p.locator('[data-id=resultOK],[data-id=continue]').count(),0)
  const money=()=>p.locator('header .cash').innerText(),waiting=await money();if(dir)await p.screenshot({path:dir+'/offer-'+name+'.png'});await wide(p)
  await p.tap('[data-id=double46]');await p.locator('dialog.sheet').waitFor()
  await p.evaluate(()=>finish());await p.locator('dialog.sheet').waitFor({state:'detached'})
  assert.equal(await cash(p),start)
  await p.tap('[data-id=double46]');await p.locator('dialog.sheet').waitFor();await p.evaluate(()=>finish())
  await p.locator('.pay46').waitFor({state:'detached'})
  assert.equal(await cash(p),start+pay);assert.equal(await p.locator('[data-id=resultOK],[data-id=continue]').count(),1);await p.waitForTimeout(900);assert.notEqual(await money(),waiting)
  await p.reload();assert.equal(await p.locator('.pay46').count(),0);assert.equal(await cash(p),start+pay)
  assert.match(await p.locator('main').innerText(),lang==='pl'?/Podwojona wypłata/:/Doubled wages/)
  if(dir){await p.getByText(lang==='pl'?'Podwojona wypłata':'Doubled wages').scrollIntoViewIfNeeded();await p.screenshot({path:dir+'/paid-'+name+'.png'})}
  await p.close()

  // 3. Cancelled while loading: a late answer changes nothing.
  p=await open(c,['earned'])
  await p.tap('[data-id=double46]');await p.locator('dialog.sheet').waitFor()
  if(dir)await p.screenshot({path:dir+'/wait-'+name+'.png'})
  await p.locator('dialog.sheet>button').tap();await p.evaluate(()=>finish());await p.waitForTimeout(60)
  assert.equal(await cash(p),start);assert.ok((await p.evaluate(()=>asked)).includes('cancel'))
  await p.tap('[data-id=take46]');assert.equal(await p.locator('.pay46').count(),0);assert.equal(await cash(p),start);await p.close()

  // 4. No advert to show: the button says why and the game goes on.
  p=await open(c,['none']);await p.tap('[data-id=double46]');await p.locator('dialog.sheet').waitFor();await p.evaluate(()=>finish())
  await p.locator('.only62').waitFor();assert.equal(await p.locator('[data-id=double46]').count(),0);assert.match(await p.locator('.pay46 p').innerText(),lang==='pl'?/Reklama jest teraz niedostępna/:/no advert right now/)
  await p.tap('[data-id=take46]');assert.equal(await p.locator('.pay46').count(),0);assert.equal(await cash(p),start);await p.close()

  // 5. The drink: once a day.
  p=await open(make(5,false),['earned']);await p.tap('nav [data-id=shop]')
  await p.locator('[data-id=gift46]').scrollIntoViewIfNeeded();if(dir)await p.screenshot({path:dir+'/drink-'+name+'.png'});await wide(p)
  await p.tap('[data-id=gift46]');await p.locator('dialog.sheet').waitFor();await p.evaluate(()=>finish())
  await p.locator('[data-id=gift46][disabled]').waitFor()
  assert.equal(await p.evaluate(()=>JSON.parse(localStorage.getItem('ot.szatnia.1.1')).shop.stock),1)
  // 6. Consent can be changed in the settings where the law asks for it.
  await p.tap('[data-id=settings]');await p.locator('[data-id=privacy46]').tap()
  assert.equal((await p.evaluate(()=>asked)).at(-1),'privacy');await p.close();await x.close()
 }))
 await b.close();assert.deepEqual(errors,[]);console.log('v46 adverts by choice: ok')
})().catch(e=>{console.error(e);process.exit(1)})
