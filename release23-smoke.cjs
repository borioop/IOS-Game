const {chromium}=require('./polish67.cjs')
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
 // v65: the reserve is gone from the game. Money put aside in an older save comes back
 // to the account once, and the finances have nothing about it any more.
 c.cash=10;c.life={since:1};c.savings23={balance:6,rate:25}
 await p.evaluate(c=>localStorage['ot.szatnia.1.1']=JSON.stringify(c),c)
 await p.reload()
 await click('club')
 const saved=()=>p.evaluate(()=>JSON.parse(localStorage['ot.szatnia.1.1']))
 assert.equal(await p.locator('.budget23,[data-id=reserve25],[data-id=familyTrip]').count(),0)
 await snap('reserve','#part-finanse')
 await click('home');let now=await saved()
 assert.ok(!('savings23' in now));assert.equal(now.cash,16)
 await p.reload();now=await saved();assert.equal(now.cash,16)
 assert.deepEqual(errors,[])
 console.log('OK')
 }finally{await b.close()}
})()
