const {chromium}=require('./polish67.cjs')
const assert=require('node:assert/strict')
;(async()=>{
 const b=await chromium.launch({executablePath:'/usr/bin/chromium'})
 try{
 const p=await b.newPage({locale:'pl-PL',viewport:{width:390,height:844},hasTouch:true,isMobile:true})
 const errors=[]
 p.on('pageerror',e=>{errors.push(e);console.error(e)})
 p.setDefaultTimeout(12000)
 await p.route('http://game.test/**',r=>r.fulfill({path:'career.html',contentType:'text/html'}))
 await p.goto('http://game.test/career.html')
 const click=id=>p.click('[data-id="'+id+'"]')
 const snap=async name=>{
   await p.waitForTimeout(500)
   await p.screenshot({path:'/tmp/'+name+'.png'})
   assert.ok(await p.evaluate(()=>document.body.scrollWidth<=innerWidth),name)
 }
 assert.equal(await p.locator('header [data-id=shop]').count(),0)
 assert.equal(await p.locator('nav').count(),0)
 await click('new');await snap('new');await click('create');await snap('trial');assert.equal(await p.locator('nav').count(),0)
 await click('settings');await click('demo')
 for(const name of ['shop','league','train','club','profile']){if(name==='league')await click('club');await click(name);await snap(name)
  if(name==='league'){
   assert.equal(await p.locator('.landscape,.shirtGrid').count(),0)
   await click('rank3')
   await snap('points')
  }
 }
 const {rookie,sign}=await import('./career.mjs')
 const c=Object.assign(rookie('Alex Nowak','Napastnik',10),{trial:4,stage:'offer',report:{score:[2,1]}})
 const load=async()=>{await p.evaluate(c=>localStorage['ot.szatnia.1.1']=JSON.stringify(c),c);await p.reload()}
 c.origin=3
 await load()
 const labels=await p.locator('.offerLeague').allTextContents()
 assert.equal(labels.length,3)
 for(const group of 'ABC')assert.ok(labels.some(label=>label.includes('grupa '+group)))
 c.origin=0
 await load();await snap('offers')
 assert.equal(await p.locator('.offerLeague').filter({hasText:'Liga Polska 3'}).count(),3)
 assert.equal(await p.locator('nav').count(),0);await click('sign0');await snap('event');assert.equal(await p.locator('nav button').nth(2).textContent(),'Graj')
 sign(c,0)
 Object.assign(c,{event:false,stage:'report',story:56,week:1,report:{score:[3,0],rating:10,goals:3,assists:0,passes:1,completedPasses:1,shots:4,onTarget:3,duels:1,wonDuels:1,energyUsed:18}})
 await load();await click('resultOK');await p.locator('.decision').scrollIntoViewIfNeeded();await snap('story')
 assert.deepEqual(errors,[])
 }finally{await b.close()}
})()
