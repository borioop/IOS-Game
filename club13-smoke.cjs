const {chromium}=require('./polish67.cjs')
const assert=require('node:assert/strict')
;(async()=>{
 const b=await chromium.launch({executablePath:'/usr/bin/chromium'})
 try{
 const p=await b.newPage({locale:'pl-PL',viewport:{width:390,height:844},hasTouch:true,isMobile:true})
 p.setDefaultTimeout(5000)
 const {rookie,sign}=await import('./career.mjs')
 const c=Object.assign(rookie('Jan Lis','Obrońca',4),{trial:4,stage:'offer',nationality:0})
 sign(c,0);c.event=false;c.ties[0]=80
 await p.route('http://game.test/**',r=>r.fulfill({path:'career.html',contentType:'text/html'}))
 await p.goto('http://game.test/')
 await p.evaluate(c=>localStorage['ot.szatnia.1.1']=JSON.stringify(c),c)
 await p.reload()
 const click=id=>p.click('[data-id="'+id+'"]')
 await click('club')
 // v87: some of the rows live in the new cards.
 assert.equal(await p.locator('.part33 :is(.track,.panel87)').count()>=5,true)
 await p.locator('.guide summary').last().click()
 await p.waitForTimeout(500)
 await p.screenshot({path:'/tmp/club13.png',fullPage:true})
 await click('shop');await click('life96relacje')
 assert.equal(await p.locator('.way64').count(),1)
 await click('ringGo64');assert.equal(await p.locator('.pick64 button').count()>1,true);await click('ringBack')
 await click('club')
 await click('league')
 await click('club')
 }finally{await b.close()}
})()
