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
  await p.screenshot({path:'/tmp/'+name+'24'+(process.argv[2]||'')+'.png'})
 }
 c.played=14
 c.arcs21={}
 for(const [i,name] of [[5,'Lena'],[6,'Artur'],[4,'Wojciech Krawczyk']]){
   c.arcs21[i]={name,club:'Śmigło Świdnik',season:1,trust:72,path:[{played:2,season:1,j:0,index:0},{played:7,season:1,j:1,index:1}]}
 }
 c.pledge22={i:1,count:4,remaining:2,reward:3}
 await p.evaluate(c=>localStorage['ot.szatnia.1.1']=JSON.stringify(c),c)
 await p.reload()
 for(const [width,height] of [[320,568],[375,667],[390,844],[430,932]]){
  await p.setViewportSize({width,height})
  await click('home')
  const rect=await p.locator('nav').boundingBox()
  // v64: with more than four open matters the smallest screen scrolls, the match button stays.
  if(width>340||!await p.locator('.n5x64').count())assert.equal(await p.evaluate(()=>document.documentElement.scrollHeight),height)
  const play=await p.locator('[data-id=play]').boundingBox()
  assert.ok(play.y+play.height<=rect.y)
  if(width===390)await snap('locker')
  for(const id of ['club','profile']){
   await click(id)
   assert.deepEqual(await p.locator('nav').boundingBox(),rect)
   if(id==='club'&&width===390)await snap('pledge','.pledge24')
  }
  await p.locator('.people21 summary').first().click()
  // v96: the people are rows of an album: a small photo beside the name, the row as wide as the card.
  const widths=await p.locator('.people21 .one96>summary').evaluateAll(nodes=>nodes.map(el=>el.clientWidth))
  assert.ok(widths.every(n=>n>=width-80))
  if(width===390)await snap('cast','.people21')
 }
 assert.deepEqual(errors,[])
 console.log('OK')
 }finally{await b.close()}
})()
