const {chromium}=require('./polish67.cjs')
const assert=require('node:assert/strict')
;(async()=>{
 const b=await chromium.launch({executablePath:'/usr/bin/chromium'})
 try{
 const p=await b.newPage({locale:'pl-PL',viewport:{width:390,height:844},hasTouch:true,isMobile:true})
 p.setDefaultTimeout(5000)
 const {rookie,sign}=await import('./career.mjs')
 const c=Object.assign(rookie('Jan Lis','Obrońca',4),{trial:4,stage:'offer',nationality:0})
 sign(c,0);c.event=false;c.played=5;c.history=Array(5).fill({rating:7});c.ties[0]=80
 await p.route('http://game.test/**',r=>r.fulfill({path:'career.html',contentType:'text/html'}))
 await p.goto('http://game.test/')
 await p.evaluate(c=>localStorage['ot.szatnia.1.1']=JSON.stringify(c),c)
 await p.reload()
 const click=id=>p.click('[data-id="'+id+'"]')
 await click('club');await click('contract');await click('talkOpen')
 await click('term2')
 await click('arg0')
 await p.waitForTimeout(500)
 await p.screenshot({path:'/tmp/talk10.png'})
 await click('talkAccept')
 assert.equal(await p.evaluate(()=>JSON.parse(localStorage['ot.szatnia.1.1']).world.terms.assist),1)
 }finally{await b.close()}
})()
