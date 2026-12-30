const {chromium}=require('./polish67.cjs')
const assert=require('node:assert/strict')
;(async()=>{
 const b=await chromium.launch({executablePath:'/usr/bin/chromium'})
 try{
 const p=await b.newPage({locale:'pl-PL',viewport:{width:390,height:844},hasTouch:true,isMobile:true})
 const errors=[]
 p.on('pageerror',e=>{errors.push(e);console.error(e)})
 p.setDefaultTimeout(8000)
 await p.route('http://game.test/**',r=>r.fulfill({path:'career.html',contentType:'text/html'}))
 await p.goto('http://game.test/career.html')
 const click=id=>p.click('[data-id="'+id+'"]')
 await click('settings');await click('demo')
 await p.screenshot({path:'/tmp/locker.png'})
 for(const page of ['shop','train','club','profile','league']){
  if(page==='league')await click('club')
  await click(page)
  assert.ok(await p.evaluate(()=>document.body.scrollWidth<=innerWidth))
  await click('home')
 }
 await click('settings');await click('slot1');await click('create')
 await click('drill0')
 const duel=p.frameLocator('#arena')
 await duel.locator('canvas').waitFor()
 await duel.getByText('Prowadź palcem',{exact:false}).first().waitFor()
 for(let i=0;i<3;i++){
  await p.mouse.move(195,600);await p.mouse.down()
  await p.mouse.move(195,140,{steps:10});await p.mouse.up()
  // A finger on the button, unless the game has already moved on by itself. The next swipe waits until this attempt is over: an early one was lost.
  const next=duel.locator('#next')
  await next.waitFor({timeout:30000});const box=await next.boundingBox({timeout:1000}).catch(()=>null);if(box)await p.touchscreen.tap(box.x+box.width/2,box.y+box.height/2)
  await next.waitFor({state:'hidden',timeout:30000})
 }
 await p.waitForSelector('[data-id="drill1"]')
 await p.evaluate(()=>{
  const k='ot.szatnia.1.1',c=JSON.parse(localStorage[k])
  c.tests=[0,3,3,3,3,3];c.seed=127
  localStorage[k]=JSON.stringify(c)
 })
 await p.reload()
 await click('play')
 if(await p.locator('[data-id=kickoff]').count())await click('kickoff')
 assert.equal(await p.locator('nav').count(),0)
 assert.equal((await p.locator('#arena').boundingBox()).height,844)
 const f=p.frames()[1]
 await f.waitForSelector('#feed')
 for(let i=0;i<480&&!await p.isVisible('main');i++){
  if(await f.isVisible('#go'))await f.evaluate(()=>document.querySelector('#go')?.click())
  else if(await f.isVisible('#feed'))await f.evaluate(()=>document.querySelector('#feed .tag')?.click())
  else if(await f.isVisible('#next'))await f.evaluate(()=>document.querySelector('#next')?.click())
  else if(await f.isVisible('body.contact canvas'))await p.touchscreen.tap(194,500)
  else{
   await p.mouse.move(160,465);await p.mouse.down();await p.mouse.move(215,605);await p.mouse.up()
  }
  await p.waitForTimeout(80)
 }
 assert.ok(await p.isVisible('main'),'trial finished')
 await p.locator('[data-id^=sign]').first().click();await click('join0')
 await p.screenshot({path:'/tmp/real.png'})
 await click('play')
 if(await p.locator('[data-id=kickoff]').count())await click('kickoff')
 assert.equal(await p.locator('nav').count(),0)
 assert.equal((await p.locator('#arena').boundingBox()).height,844)
 const match=p.frames()[1]
 await match.waitForSelector('#go',{timeout:15000})
 await match.evaluate(()=>parent.postMessage({otReport:{seed:window.otCareer.seed,score:[2,0],goals:2,assists:0,success:2,energyUsed:30}},'*'))
 await p.waitForSelector('main section')
 if(await p.isVisible('[data-id="resultOK"]'))await click('resultOK')
 if(await p.isVisible('[data-id="choice0"]'))await click('choice0')
 await click('continue')
 await p.reload()
 assert.equal(await p.evaluate(()=>JSON.parse(localStorage['ot.szatnia.1.1']).week),1)
 assert.deepEqual(errors,[])
 }finally{await b.close()}
})()
