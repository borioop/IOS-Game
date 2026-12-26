const {chromium}=require('./polish67.cjs')
const assert=require('node:assert/strict')
;(async()=>{
 const b=await chromium.launch({executablePath:'/usr/bin/chromium'})
 try{
 const p=await b.newPage({locale:'pl-PL',viewport:{width:390,height:844},hasTouch:true,isMobile:true})
 const errors=[]
 p.on('pageerror',e=>errors.push(String(e)))
 p.setDefaultTimeout(9000)
 const {rookie,sign,settle,resume}=await import('./career.mjs')
 const c=Object.assign(rookie('Jan Lis','Napastnik',9),{trial:4,stage:'offer',nationality:0})
 sign(c,0);c.event=false
 p.setDefaultTimeout(16000)
 await p.route('http://game.test/**',r=>r.fulfill({path:'career.html',contentType:'text/html'}))
 await p.goto('http://game.test/')
 const click=id=>p.click('[data-id="'+id+'"]')
 const snap=async(name,sel)=>{
  if(sel)await p.locator(sel).first().evaluate(n=>n.scrollIntoView())
  await p.waitForTimeout(500)
  assert.ok(await p.evaluate(()=>document.body.scrollWidth<=document.documentElement.clientWidth))
  await p.screenshot({path:'/tmp/'+name+'21.png'})
 }
 c.played=1;c.seed=42;c.age=19 // past the scene with the first wage
 ;(await import('./kin37.mjs')).kin37(c).at38=1 // and past the welcome in the dressing room
 const calm=(await import('./events49.mjs')).state49(c);calm.fast=99;calm.at=99;c.gear50={at:999,book:{}} // no newer question in this match
 assert.ok(settle(c,{seed:42,passes:5,completedPasses:5,score:[1,0],rating:8,goals:0,assists:1,success:5,energyUsed:30}))
 assert.equal(c.story,3050)
 const load=async c=>{
   await p.evaluate(c=>localStorage['ot.szatnia.1.1']=JSON.stringify(c),c)
   await p.reload()
 }
 await load(c)
 await click('resultOK')
 await p.waitForSelector('.person21')
 await snap('scene')
 await click('choice0')
 const saved=await p.evaluate(()=>JSON.parse(localStorage['ot.szatnia.1.1']))
 assert.equal(saved.arcs21[5].path.length,1)
 saved.stage='hub'
 await load(saved)
 await click('profile')
 await p.locator('.people21 summary').first().click()
 await p.locator('.people21').first().locator('summary').last().click()
 await snap('people','.people21')
 c.reportStep='decision';c.story=3020;c.cash=0
 c.arcs21[2]={name:'Oskar',path:[],trust:40,next:3020}
 await load(c)
 assert.ok(await p.isDisabled('[data-id="choice0"]'))
 assert.ok(await p.isEnabled('[data-id="choice1"]'))
 assert.deepEqual(errors,[])
 console.log('OK')
 }finally{await b.close()}
})()
