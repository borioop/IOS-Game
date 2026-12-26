// Version 36.1: the game screens fit every phone, nothing is cut or covered.
const {chromium}=require('./polish67.cjs')
const assert=require('node:assert/strict')
;(async()=>{
 const {rookie,sign,settle,resume}=await import('./career.mjs')
 const c=Object.assign(rookie('Aleksander Brzęczyszczykiewicz'.slice(0,24),'Napastnik',99),{trial:4,stage:'offer',nationality:0})
 sign(c,0);c.event=false;c.shop={wear:0,pairs:{},life:{},staff:{},deals:{}}
 for(let i=0;i<4;i++){c.seed=5+i;settle(c,{seed:5+i,score:[2,i],goals:1,assists:0,rating:7,success:3,completedPasses:2,passes:3,shots:2,energyUsed:5,minutes:90,actions:[],timeline:[]});delete c.story;resume(c);c.event=false}
 c.season=2;c.energy=64;delete c.badgeNotice
 const b=await chromium.launch({executablePath:process.env.CHROMIUM||'/usr/bin/chromium'})
 try{await Promise.all([[320,568],[375,667],[393,852],[430,932]].map(async([width,height])=>{
  const p=await (await b.newContext({locale:'pl-PL',viewport:{width,height},hasTouch:true,isMobile:true})).newPage()
  p.setDefaultTimeout(9000)
  const errors=[],size=width+'×'+height;p.on('pageerror',e=>errors.push(e.message))
  await p.route('http://game.test/**',r=>{const f=new URL(r.request().url()).pathname.slice(1);return f==='empty'?r.fulfill({body:'<title>0</title>',contentType:'text/html'}):r.fulfill({path:'ios/Web/'+(f||'index.html')})})
  const open=async c=>{await p.goto('http://game.test/empty');await p.evaluate(c=>{localStorage.clear();if(c)localStorage['ot.szatnia.1.1']=JSON.stringify(c)},c);await p.goto('http://game.test/');await p.waitForSelector('main .locker')}
  const box=s=>p.locator(s).first().boundingBox()
  // No text may be cut by its own box and nothing may stick out of the screen.
  const tidy=async(where,parts)=>{
   const bad=await p.evaluate(parts=>[...document.querySelectorAll(parts)].filter(e=>e.offsetParent&&(e.scrollWidth>e.clientWidth+3&&getComputedStyle(e).textOverflow!=='ellipsis'&&getComputedStyle(e).display!=='inline'||e.getBoundingClientRect().right>innerWidth+1||e.getBoundingClientRect().left<-1)).map(e=>e.className+' '+e.textContent.slice(0,40)),parts)
   assert.deepEqual(bad,[],size+' '+where)
   assert.ok(await p.evaluate(()=>document.documentElement.scrollWidth<=innerWidth),size+' '+where+' scrolls sideways')
   // Every button is big enough for a thumb.
   assert.deepEqual(await p.evaluate(()=>[...document.querySelectorAll('button,summary')].filter(e=>e.offsetParent&&!e.closest('svg')&&(e.offsetHeight<44||e.offsetWidth<44)).map(e=>(e.dataset.id||e.tagName)+' '+e.offsetWidth+'×'+e.offsetHeight)),[],size+' '+where+' small buttons')
  }
  await open(null)
  await tidy('start','.title361 *')
  const start=await box('.home>.primary');assert.ok(start.y+start.height<=height,size+' start button')
  await p.tap('[data-id=new]')
  assert.equal(await p.locator('.segments361 button').count(),6)
  for(const h of await p.$$eval('.segments361 button',a=>a.map(e=>e.offsetHeight)))assert.ok(h>=44)
  await p.locator('.segments361 button',{hasText:'Pomocnik'}).tap()
  assert.equal(await p.evaluate(()=>new FormData(document.querySelector('form')).get('role')),'Pomocnik')
  await tidy('creator','.segments361 button')
  await open(c)
  // The whole locker room is visible without scrolling, the opponent under the shirt.
  assert.ok(await p.evaluate(()=>innerWidth<341&&!!document.querySelector('.n5x64')||document.documentElement.scrollHeight<=innerHeight+1),size+' locker scrolls')
  const [strip,ready,play,menu]=await Promise.all(['.next361','.readiness','.home>.primary','main>nav'].map(box))
  assert.ok(strip.y+strip.height<=ready.y+1&&ready.y+ready.height<=play.y&&play.y+play.height<=menu.y+16,size+' '+JSON.stringify([strip,ready,play,menu]))
  await tidy('locker','.next361 *,.identity,.identity *')
  await p.tap('[data-id=play]');await p.waitForSelector('.poster361')
  await tidy('poster','.poster361 *')
  assert.equal(await p.locator('.pips361 i').count()>4,true)
  if(height>=844){const go=await box('[data-id=kickoff]');assert.ok(go.y+go.height<height-60,size+' kick-off below the fold '+JSON.stringify(go))}
  await p.locator('main>nav [data-id=profile]').tap();await tidy('profile','.card361 *')
  await p.locator('main>nav [data-id=train]').tap();await tidy('training','.card361 *')
  await p.locator('main>nav [data-id=shop]').tap();await tidy('shop','.steps')
  await p.locator('main>nav [data-id=club]').tap();await p.locator('.clubNav [data-id=league]').tap()
  assert.ok(await p.locator('.full .shield361').count()>9)
  await p.tap('[data-id=settings]');await tidy('settings','.save361 *,.toggle361')
  assert.equal(await p.locator('.save361.on').count(),1)
  const before=await p.locator('.toggle361.on').count();await p.tap('[data-id=sound]');assert.equal(await p.locator('.toggle361.on').count(),before-1)
  // A trophy never hides the name or the rating.
  await open({...c,badgeNotice:['Debiut w lidze o bardzo długiej nazwie']})
  await p.waitForTimeout(700)
  const [toast,name,ovr]=await Promise.all(['.rewardToast','.identity','.locker>.ovr'].map(box))
  assert.ok(toast.y+toast.height<=Math.min(name.y,ovr.y)+3,size+' toast '+JSON.stringify([toast,name,ovr]))
  // Reduced motion stops the sheen as well.
  await p.emulateMedia({reducedMotion:'reduce'})
  assert.equal(await p.evaluate(()=>getComputedStyle(document.querySelector('.home>.primary'),':before').animationName),'none')
  assert.deepEqual(errors,[])
  await p.context().close()
 }));console.log('Version 36.1: start, locker, poster, profile, tables and saves fit four phones')}finally{await b.close()}
})().catch(e=>{console.error(e);process.exitCode=1})
