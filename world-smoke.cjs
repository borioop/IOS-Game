const {chromium}=require('./polish67.cjs')
const assert=require('node:assert/strict')
;(async()=>{
 const b=await chromium.launch({executablePath:'/usr/bin/chromium'})
 try{
 const p=await b.newPage({locale:'pl-PL',viewport:{width:390,height:844},hasTouch:true,isMobile:true})
 const errors=[]
 p.on('pageerror',e=>{errors.push(e);console.error(e)})
 await p.route('http://game.test/**',r=>r.fulfill({path:'career.html',contentType:'text/html'}))
 await p.goto('http://game.test/')
 const click=id=>p.click('[data-id="'+id+'"]')
 const snap=async(name,sel)=>{
   if(sel)await p.locator(sel).first().evaluate(n=>n.scrollIntoView({block:'start'}))
   await p.waitForTimeout(380)
   await p.screenshot({path:'/tmp/v8'+name+'.png'})
   assert.ok(await p.evaluate(()=>document.body.scrollWidth<=innerWidth),name)
 }
 await click('settings');await click('demo');await snap('home')
 await click('shop')
 for(const [i,name] of ['drink','boot','deal','staff','life'].entries()){
   const el=p.locator('.shelf').nth(i)
   assert.ok(await el.locator('.rail').evaluate(n=>n.scrollWidth>n.clientWidth))
   await el.evaluate(n=>n.scrollIntoView())
   await snap(name)
   await el.locator('.step').last().click()
   await p.waitForTimeout(600)
   assert.ok(await el.locator('.rail').evaluate(n=>n.scrollLeft>0))
 }
 await click('life96relacje');await snap('relations','#part-relacje .ties33')
 await click('club')
 await click('league');await snap('league')
 const pick=async (i,j)=>{
   await p.locator('#boards .picker').nth(i).click()
   await p.locator('dialog [data-index="'+j+'"]').click()
 }
 await pick(0,'8');await snap('england');assert.equal(await p.locator('.shirtGrid').count(),0);await pick(0,'63')
 await click('rank4')
 await click('rank5');assert.equal(await p.locator('#boards .picker').count(),2)
 const {rookie,sign,settle,resume}=await import('./career.mjs')
 const c=Object.assign(rookie('Adam Kot','Napastnik',10),{stage:'offer',nationality:0,trial:4})
 sign(c,0);c.event=false
 for(let i=1;i<70;i++){
  c.seed=i
  settle(c,{seed:i,score:[2,1],goals:1,assists:1,success:3,rating:9,energyUsed:30})
  delete c.story
  if(c.world.market)break
  resume(c)
 }
 await p.evaluate(c=>localStorage['ot.szatnia.1.1']=JSON.stringify(c),c)
 await p.reload()
 await click('resultOK');await snap('market','[data-id=deal0]')
 await click('deal0');await click('continue');await p.reload()
 await click('club');await click('league')
 await snap('mid');await p.locator('.tableScroll').evaluate(el=>el.scrollLeft=el.scrollWidth);await snap('form')
 await click('rank4');await snap('rank')
 await p.setViewportSize({width:320,height:680});await snap('narrow')
 assert.deepEqual(errors,[])
 }finally{await b.close()}
})()
