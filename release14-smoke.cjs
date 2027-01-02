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
 for(let i=1;i<=5;i++){
   c.seed=i
   settle(c,{seed:i,score:[2,1],goals:1,assists:1,success:3,rating:9,energyUsed:30})
   delete c.story;resume(c)
 }
 await p.route('http://game.test/**',r=>r.fulfill({path:'career.html',contentType:'text/html'}))
 await p.goto('http://game.test/')
 const click=id=>p.click('[data-id="'+id+'"]')
 const snap=async(name)=>{
   await p.waitForTimeout(300)
   assert.ok(await p.evaluate(()=>document.body.scrollWidth<=innerWidth))
   await p.screenshot({path:'/tmp/v14'+name+'.png'})
 }
 await snap('start')
 assert.equal(await p.locator('.versus,.energy,.identity').count(),0)
 await click('settings');await click('sound')
 assert.ok((await p.locator('[data-id=sound]').innerText()).includes('wyłączone'))
 c.age=18 // love starts at eighteen, and since v54 with two things of one's own
 c.shop={wear:0,pairs:{},staff:{},deals:{},...c.shop,life:{personal:2,road:0,estate:0}}
 await p.evaluate(c=>localStorage['ot.szatnia.1.1']=JSON.stringify(c),c)
 await p.reload()
 await click('shop');await click('club')
 await snap('club')
 await click('contract');await snap('contract')
 await click('club');await click('move')
 await p.locator('dialog .primary').click()
 await click('shop');await click('life96zycie')
 await click('private0')
 await p.reload()
 await click('club')
 const after=await p.evaluate(()=>JSON.parse(localStorage['ot.szatnia.1.1']))
 assert.ok(after.life.since&&after.world.request)
 await p.setViewportSize({width:320,height:568})
 await snap('small')
 await click('league');await snap('league')
 await click('profile');await snap('profile')
 assert.deepEqual(errors,[])
 }finally{await b.close()}
})()
