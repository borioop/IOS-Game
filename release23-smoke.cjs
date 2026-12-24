const {chromium}=require('playwright')
const assert=require('node:assert/strict')
;(async()=>{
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
  await p.screenshot({path:'/tmp/'+name+'23'+(process.argv[2]||'')+'.png'})
 }
 c.cash=10;c.life={since:1};c.savings23={balance:6,rate:0}
 await p.evaluate(c=>localStorage['ot.szatnia.1.1']=JSON.stringify(c),c)
 await p.reload()
 await click('club')
 await p.locator('.budget23 summary').click()
 await click('reserve25')
 await snap('reserve','.budget23')
 await click('familyTrip')
 const saved=await p.evaluate(()=>JSON.parse(localStorage['ot.szatnia.1.1']))
 assert.equal(saved.savings23.rate,25)
 assert.equal(saved.savings23.balance,4)
 assert.deepEqual(errors,[])
 console.log('OK')
 }finally{await b.close()}
})()
