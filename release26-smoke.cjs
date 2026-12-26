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
 c.played=1;c.seed=42;c.age=19 // past the scene with the first wage
 ;(await import('./kin37.mjs')).kin37(c).at38=1 // and past the welcome in the dressing room
 const calm=(await import('./events49.mjs')).state49(c);calm.fast=99;calm.at=99;c.gear50={at:999,book:{}} // no newer question in this match
 assert.ok(settle(c,{seed:42,passes:5,completedPasses:5,score:[1,0],rating:8,goals:0,assists:1,success:5,energyUsed:30}))
 assert.equal(c.story,3050)
 const load=async c=>{
   await p.evaluate(c=>localStorage['ot.szatnia.1.1']=JSON.stringify(c),c)
   await p.reload()
 }
 delete c.story;delete c.badgeNotice
 c.reportStep='result'
 c.kept22=2;c.arcs21={6:{trust:65,path:[],name:'Artur',club:'Test'}}
 c.world.market={offers:[0,1,2].map((id,i)=>({id,salary:10+i,bonus:3,years:2,fee:2,reaction:-5,loan:i===2}))}
 const {teams}=await import('./season26.mjs')
 const long=teams.findIndex(t=>t[0].includes('Reggio Emilia Tricolore'))
 assert.ok(long>=0)
 await load({...c,world:{...c.world,market:{offers:[{...c.world.market.offers[0],id:long,salary:99000,fee:333333}]}}})
 await p.setViewportSize({width:320,height:568})
 await click('haggle0')
 assert.deepEqual(await p.locator('.card26, .card26 *').evaluateAll(nodes=>nodes.filter(el=>el.clientWidth&&el.scrollWidth>el.clientWidth+2).map(el=>el.outerHTML.slice(0,100))),[])
 await load(c)
 for(const width of [320,375,430,390]){
  await p.setViewportSize({width,height:844})
  assert.doesNotMatch(await p.locator('.offer, #compare26').allInnerTexts().then(t=>t.join(' ')),/prognoza zarobk|6 wyst|24 wyst/i)
  assert.equal(await p.locator('.rank26').count(),3)
  assert.ok(await p.evaluate(()=>document.body.scrollWidth<=document.documentElement.clientWidth))
 }
 await p.locator('#compare26').locator('..').screenshot({path:'/tmp/offers26.png'})
 await click('jump26x0')
 await click('haggle0')
 await p.locator('#offer26x0').screenshot({path:'/tmp/terms26.png'})
 await click('split31loyaltyx0')
 await click('deal0')
 await p.reload()
 assert.equal(await p.evaluate(()=>JSON.parse(localStorage['ot.szatnia.1.1']).world.market.signed.terms.loyalty26),38)
 await click('continue')
 await click('club')
 await p.waitForSelector('.ticks26')
 assert.deepEqual(errors,[])
 console.log('OK')
 }finally{await b.close()}
})()
