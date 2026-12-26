const {chromium}=require('./polish67.cjs')
const assert=require('node:assert/strict')
;(async()=>{
 const b=await chromium.launch({executablePath:'/usr/bin/chromium'})
 try{
 const p=await b.newPage({locale:'pl-PL',viewport:{width:Number(process.argv[2]||390),height:844},hasTouch:true,isMobile:true})
 const errors=[]
 p.on('pageerror',e=>{errors.push(String(e));console.log(String(e),e.stack)})
 p.setDefaultTimeout(9000)
 const {rookie,sign,activity}=await import('./career.mjs')
 const c=Object.assign(rookie('Jan Lis','Napastnik',9),{trial:4,stage:'offer',nationality:0})
 sign(c,0);c.event=false
 p.setDefaultTimeout(20000)
 await p.route('http://game.test/**',r=>r.fulfill({path:'career.html',contentType:'text/html'}))
 await p.goto('http://game.test/')
 const click=id=>p.click('[data-id="'+id+'"]')
 c.world.tenure=30;c.ties[0]=c.ties[1]=90
 activity(c,1,2)
 c.archive=[{season:1,team:'Test',tier:3,honors:['Awans','Gracz świata','Król strzelców · Puchar kraju'],winners:{}}]
 await p.evaluate(c=>localStorage['ot.szatnia.1.1']=JSON.stringify(c),c)
 await p.reload()
 for(const [width,height] of [[320,568],[375,667],[390,844],[430,932],[510,768]]){
   await p.setViewportSize({width,height})
   const locker=await p.locator('.locker').boundingBox()
   const art=await p.locator('.locker svg').boundingBox()
   assert.equal(art.width,locker.width)
   assert.equal(art.height,locker.height)
   await p.screenshot({path:'/tmp/locker29-'+width+'.png'})
 }
 for(const width of [320,390]){
  await p.setViewportSize({width,height:844})
  for(const name of ['home','profile','club','shop','train']){
   await click(name)
   if(name==='profile'){
    assert.match((await p.locator('.shelf52').allInnerTexts()).join(' '),/AWANS/i)
    assert.doesNotMatch((await p.locator('.shelf52').allInnerTexts()).join(' '),/gracz świata/i)
   }
   if(name==='club')await p.getByText('Twoja rola w reprezentacji',{exact:true}).waitFor()
   if(name==='train')assert.match(await p.locator('.station.skill1').first().innerText(),/ukończony/i)
   // v74: the shelves show what is open and the next two seasons.
   if(name==='shop')assert.equal(await p.locator('[data-id^="buyTier"]').count(),12)
   if(name==='home')assert.equal(await p.locator('#band').count(),1)
   assert.ok(await p.evaluate(()=>document.body.scrollWidth<=document.documentElement.clientWidth),name)
   if(width===390&&name==='profile')await p.locator('.shelf52').first().screenshot({path:'/tmp/cups28.png'})
   if(width===390&&name==='shop')for(const id of await p.evaluate(()=>[...document.querySelectorAll('[data-id^="buyLife"]')].slice(0,2).map(b=>b.dataset.id.slice(7)))){
    const product=p.locator('.product:has([data-id="buyLife'+id+'"])')
    await product.evaluate(el=>el.scrollIntoView({block:'center',inline:'start'}))
    await product.screenshot({path:'/tmp/'+id+'28.png'})
   }
   if(width===390)await p.screenshot({path:'/tmp/'+name+'28.png'})
  }
 }
 // Match clock across actions and the half-time break
 const {setup}=await import('./career.mjs')
 const config={...setup(c),seed:1234,entry:0,limit:5}
 await p.addInitScript(game=>{window.otCareer=game},config)
 await p.route('http://game.test/match*',r=>r.fulfill({path:'one-touch.html',contentType:'text/html'}))
 await p.goto('http://game.test/match?debug')
 await p.locator('.team28').first().waitFor()
 await p.screenshot({path:'/tmp/live28.png'})
 const minutes=await p.evaluate(()=>{
  const timeline=[]
  for(let i=0;i<20;i++){
   if(game.feed){
    timeline.push(...game.feed.lines.map(l=>l.minute))
    document.querySelector('#go').click()
   }else{
    timeline.push(Number(document.querySelector('header b').textContent.match(/(\d+)(?:\+\d+)?′/)[1]))
    if(game.state.final)break
    game.state.phase='end'
    document.querySelector('#next').click()
   }
  }
  return timeline
 })
 assert.deepEqual(minutes,minutes.slice().sort((a,b)=>a-b))
 assert.ok(minutes.at(-1)>=45&&minutes.at(-1)<=90)
 console.log(minutes)
 assert.deepEqual(errors,[])
 console.log('v28 OK')
 }finally{await b.close()}
})()
