const {chromium}=require('./polish67.cjs')
const assert=require('node:assert/strict')
;(async()=>{
 // The save on the phone keeps its past seasons shut (save90.mjs).
 const {read90:open90}=await import('./save90.mjs')
 const b=await chromium.launch({executablePath:'/usr/bin/chromium'})
 try{
 const p=await b.newPage({locale:'pl-PL',viewport:{width:Number(process.argv[2]||390),height:844},hasTouch:true,isMobile:true})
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
  await p.screenshot({path:'/tmp/'+name+'22'+(process.argv[2]||'')+'.png'})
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
 c.story=4001;c.reportStep='decision'
 await load(c)
 await p.waitForSelector('.promise22')
 await snap('promise')
 await click('choice0')
 await click('continue')
 await click('club')
 await snap('progress','.promise22')
 const saved=await p.evaluate(()=>localStorage['ot.szatnia.1.1']).then(open90)
 assert.equal(saved.pledge22.remaining,3)
 saved.health={injury:'Uraz mięśnia',until:saved.world.calendar[0][0]+31,bans:{}}
 saved.cash=40
 ;(await import('./stories.mjs')).collect(saved);saved.cash=40 // medals already won are paid before the check
 await load(saved)
 await click('train')
 await click('rehab')
 await snap('rehab')
 {const now=await p.evaluate(()=>localStorage['ot.szatnia.1.1']).then(open90),{badges}=await import('./stories.mjs'),{prize49}=await import('./medals49.mjs')
  const prize=badges(now).filter(b=>now.badgeBook[b.id]&&!saved.badgeBook[b.id]).reduce((n,b)=>n+prize49[b.level],0)
  assert.equal(now.cash,39+prize)}
 delete c.story
 c.reportStep='result'
 c.world.market={offers:[{id:0,salary:10,bonus:3,years:2,fee:2,reaction:-5}]}
 await load(c)
 await click('haggle0')
 await click('split31variablex0')
 await snap('transfer','.box.offer')
 await click('deal0')
 assert.equal(await p.evaluate(()=>JSON.parse(localStorage['ot.szatnia.1.1']).world.market.signed.salary),8)
 assert.deepEqual(errors,[])
 console.log('OK')
 }finally{await b.close()}
})()
