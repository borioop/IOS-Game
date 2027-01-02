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
  await p.screenshot({path:'/tmp/'+name+'16.png'})
 }
 await p.evaluate(c=>localStorage['ot.szatnia.1.1']=JSON.stringify(c),c)
 await p.reload()
 await click('shop');await snap('life')
 await click('club');await snap('transfer','[data-id=move]');await click('shop');await p.locator('[data-life=zycie]').click();await snap('private','.life37')
 await click('profile');await snap('medals','.trophyCase')
 assert.equal(await p.locator('.trophyCase details').count(),5)
 await p.locator('.trophyCase summary').first().click()
 await snap('bronze','.trophyCase')
 await click('train');await snap('train')
 assert.equal(await p.locator('.log,.guide:not(#part-rozwoj *)').count(),0)
 await p.setViewportSize({width:1920,height:890})
 await click('drill3')
 await p.frameLocator('#arena').locator('canvas').waitFor()
 const box=await p.locator('#arena').boundingBox()
 // Since v59 the match fills a big screen instead of standing in a phone-sized frame.
 const screen=p.viewportSize();assert.equal(box.width,screen.width);assert.equal(box.height,screen.height)
 await snap('desktop')
 assert.deepEqual(errors,[])
 }finally{await b.close()}
})()
