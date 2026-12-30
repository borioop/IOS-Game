const {chromium}=require('./polish67.cjs')
const assert=require('node:assert/strict')
;(async()=>{
 const b=await chromium.launch({executablePath:'/usr/bin/chromium'})
 try{
 const p=await b.newPage({locale:'pl-PL',viewport:{width:Number(process.argv[2]||390),height:844},hasTouch:true,isMobile:true})
 const errors=[]
 p.on('pageerror',e=>errors.push(String(e)))
 p.setDefaultTimeout(9000)
 const {rookie,sign,settle}=await import('./career.mjs')
 const c=Object.assign(rookie('Jan Lis','Napastnik',9),{trial:4,stage:'offer',nationality:0})
 sign(c,0);c.event=false
 p.setDefaultTimeout(16000)
 await p.route('http://game.test/**',r=>r.fulfill({path:'career.html',contentType:'text/html'}))
 await p.goto('http://game.test/')
 const click=id=>p.click('[data-id="'+id+'"]')
 const {collect}=await import('./stories.mjs')
 c.history=Array.from({length:60},(_,j)=>({season:1+Math.floor(j/10),team:'Test',score:[2,1],kind:'league',goals:Number(j%7<3),assists:Number(j%8<3),rating:8,minutes:78}))
 c.played=60;collect(c);delete c.badgeNotice
 await p.evaluate(c=>localStorage['ot.szatnia.1.1']=JSON.stringify(c),c)
 await p.reload()
 for(const width of [320,390]){
  await p.setViewportSize({width,height:844})
  await click('profile')
  for(const name of ['legacy27','shelf52']){
   const card=p.locator('.'+name).first()
   await card.waitFor()
   if(width===390)await card.screenshot({path:'/tmp/'+name+'.png'})
  }
  assert.ok(await p.evaluate(()=>document.body.scrollWidth<=document.documentElement.clientWidth))
  await click('club')
  assert.equal(await p.locator('.budget23').count(),0)
  await click('league')
  // The choices stand in the order of their countries, so the place comes from the page.
  const k=await p.locator('#boards select option').evaluateAll((l,k)=>l.findIndex(o=>o.value===k),String(c.world.events.findIndex(t=>t.kind==='world')))
  await p.click('#boards .picker');await p.click('.choices [data-index="'+k+'"]')
  assert.equal(await p.locator('.tie27').count(),144)
  await p.getByText('Terminarz fazy ligowej',{exact:true}).click()
  await p.getByText('Kolejka 1',{exact:true}).first().click()
  assert.ok(await p.evaluate(()=>document.body.scrollWidth<=document.documentElement.clientWidth))
 }
 assert.deepEqual(errors,[])
 console.log('OK')
 }finally{await b.close()}
})()
