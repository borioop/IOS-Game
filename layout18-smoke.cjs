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
 for(const [width,height] of [[320,568],[375,667],[393,730],[430,932],[768,1024],[1920,890]]){
  await p.setViewportSize({width,height})
  await click('home')
  const box=await p.locator('main').boundingBox()
  const play=await p.locator('[data-id=play]').boundingBox()
  console.log(width,box.width,play.y+play.height,height)
  assert.ok(play.y+play.height<=height)
  if(width===393)await p.screenshot({path:'/tmp/home18.png'})
  await click('club')
  assert.equal((await p.locator('main').boundingBox()).width,box.width)
 }
 await p.setViewportSize({width:393,height:740})
 await click('profile');await snap('newProfile')
 await click('shop');await snap('newGoods','.shelf:nth-last-child(2)')
 await click('home');await click('play')
 await p.waitForTimeout(500)
 await p.screenshot({path:'/tmp/preview18.png'})
 await click('kickoff')
 const f=p.frameLocator('#arena')
 await f.locator('canvas').waitFor()
 await p.waitForTimeout(700)
 await p.screenshot({path:'/tmp/live18.png'})
 assert.deepEqual(errors,[])
 }finally{await b.close()}
})()
