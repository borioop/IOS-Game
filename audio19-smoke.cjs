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
 // The rain loop needs a match that starts in the rain at this ground.
 const {setup}=await import('./career.mjs'),{climate}=await import('./weather.mjs')
 const place=setup(c).place
 c.previewSeed=3
 while(climate(c.previewSeed,1,place).sky!=='rain')c.previewSeed++
 await p.evaluate(c=>localStorage['ot.szatnia.1.1']=JSON.stringify(c),c)
 await p.reload()
 await p.addInitScript(()=>{
  window.sources=[]
  const start=AudioBufferSourceNode.prototype.start
  AudioBufferSourceNode.prototype.start=function(...args){
    window.sources.push([this.buffer.numberOfChannels,this.buffer.duration,this.loop])
    return start.apply(this,args)
  }
 })
 await click('profile')
 await p.locator('section.traits20').scrollIntoViewIfNeeded()
 await p.locator('section.traits20 summary').last().click()
 await p.screenshot({path:'/tmp/profile20.png'})
 assert.equal(await p.locator('[data-id^="pinMedal"]').count(),0)
 await p.locator('.shelf52').first().evaluate(el=>el.scrollIntoView({block:'center'}))
 await p.screenshot({path:'/tmp/medals20.png'})
 await click('home');await click('play');await click('kickoff')
 const f=p.frameLocator('#arena')
 await f.locator('canvas').waitFor()
 await p.mouse.click(180,340)
 await p.waitForTimeout(3700)
 const sources=await f.locator('body').evaluate(()=>window.sources)
 console.log(sources,errors)
 assert.ok(sources.some(([n,d,l])=>n===2&&d>17&&l))
 // Since v32: stereo rain loops, the first whistle and the drum of a small ground.
 assert.ok(sources.some(([n,d,l])=>n===2&&d>13&&d<15&&l))
 assert.ok(sources.some(([n,d,l])=>n===1&&d<1.3&&!l))
 assert.ok(sources.some(([n,d,l])=>n===2&&d>7&&!l))
 assert.deepEqual(errors,[])
 }finally{await b.close()}
})()
