const {chromium}=require('playwright')
const assert=require('node:assert/strict')
;(async()=>{
 const b=await chromium.launch({executablePath:'/usr/bin/chromium'})
 try{
 const p=await b.newPage({locale:'pl-PL',viewport:{width:Number(process.argv[2]||390),height:844},hasTouch:true,isMobile:true})
 const errors=[]
 p.on('pageerror',e=>{errors.push(String(e));console.log(String(e),e.stack)})
 p.setDefaultTimeout(9000)
 const {rookie,sign,settle}=await import('./career.mjs')
 const c=Object.assign(rookie('Jan Lis','Napastnik',9),{trial:4,stage:'offer',nationality:0})
 sign(c,0);c.event=false
 p.setDefaultTimeout(20000)
 await p.route('http://game.test/**',r=>r.fulfill({path:'career.html',contentType:'text/html'}))
 await p.goto('http://game.test/')
 c.character20={games:Array.from({length:3},()=>[4,0,0,0,0,0,0,0])}
 const load=async()=>{await p.evaluate(c=>localStorage['ot.szatnia.1.1']=JSON.stringify(c),c);await p.reload()}
 await load()
 await p.click('[data-id="profile"]')
 const panel=p.locator('section.traits20')
 await panel.locator('summary').click()
 assert.equal(await panel.locator('.effect30').count(),9)
 await panel.locator('summary').click()
 await panel.screenshot({path:'/tmp/profile30.png'})
 c.seed=37
 settle(c,{seed:37,rating:8,score:[2,0],goals:1,shots:2,passes:3,completedPasses:3,assists:1,success:4,energyUsed:30,minutes:90})
 await load()
 await p.locator('.style30').evaluate(el=>el.scrollIntoView({block:'center'}))
 await p.locator('.style30').screenshot({path:'/tmp/report30.png'})
 assert.ok(await p.evaluate(()=>document.body.scrollWidth<=document.documentElement.clientWidth))
 assert.deepEqual(errors,[])
 }finally{await b.close()}
})()
