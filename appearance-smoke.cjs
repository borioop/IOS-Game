const {chromium}=require('./polish67.cjs')
const assert=require('node:assert/strict')
;(async()=>{
 const b=await chromium.launch({executablePath:'/usr/bin/chromium'})
 try{
 const p=await b.newPage({locale:'pl-PL',viewport:{width:390,height:844},hasTouch:true,isMobile:true})
 const errors=[]
 p.on('pageerror',e=>errors.push(e.message))
 await p.route('http://game.test/**',r=>r.fulfill({path:'career.html',contentType:'text/html'}))
 await p.goto('http://game.test/')
 const click=id=>p.click('[data-id="'+id+'"]')
 await click('new')
 await p.locator('[name=skin]').nth(4).check()
 await p.locator('[name=hair]').nth(4).check()
 await p.waitForTimeout(400)
 await p.screenshot({path:'/tmp/v9new.png'})
 await click('create')
 await p.evaluate(()=>{
   const k='ot.szatnia.1.1',c=JSON.parse(localStorage[k])
   c.tests=[3];localStorage[k]=JSON.stringify(c)
 })
 await p.reload()
 await click('drill1')
 const f=p.frames()[1]
 await f.waitForSelector('canvas')
 assert.deepEqual(await f.evaluate(()=>[window.otCareer.skin,window.otCareer.hair]),['#80452f','#f4ce78'])
 await p.waitForTimeout(500)
 await p.screenshot({path:'/tmp/v9shot.png'})
 assert.deepEqual(errors,[])
 }finally{await b.close()}
})()
