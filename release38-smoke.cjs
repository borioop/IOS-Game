// Real browser check of v38: the dressing room, an interview with four answers and
// the public image. node release38-smoke.cjs [folder]
const {chromium}=require('./polish67.cjs')
const assert=require('node:assert/strict')
const fs=require('node:fs')
;(async()=>{
 const shots=process.argv[2],exe=process.env.CHROMIUM||(fs.existsSync('/usr/bin/chromium')?'/usr/bin/chromium':undefined)
 const {rookie,sign,settle}=await import('./career.mjs')
 const {room38}=await import('./room38.mjs')
 const {id37}=await import('./kin37.mjs')
 const player=o=>{
  const c=Object.assign(rookie('Jan Lis','Napastnik',9),{trial:4,stage:'offer',nationality:0})
  sign(c,0);c.event=false;c.cash=9000
  return Object.assign(c,o)
 }
 const c=player({age:24,season:9,played:300,energy:80,morale:60})
 c.world.tenure=40;c.ties=[60,60,60,40,30]
 const m=room38(c);Object.entries({zartownis:78,kolega:64,weteran:71,mlody:52,rywal:33}).forEach(([k,n])=>m.people[k].tie=n)
 c.voice38={at:290,medals:0,tones:{pokora:26,zespol:12,dystans:6},said:[{key:'gwiazda',text:'Miałem szczęście do piłek',season:7}],seen:{},asked:[],season:9,total:14,images:['pokora']}
 // A played match, then the scene we want to look at.
 const after=story=>{
  const x=JSON.parse(JSON.stringify(c));x.seed=5
  settle(x,{seed:5,success:3,goals:2,assists:0,score:[3,1],rating:8.4,energyUsed:20,shots:4,minutes:90})
  return Object.assign(x,{story,reportStep:'decision',medals22:undefined})
 }
 const talk=after(6010),scene=after(id37('miejsce',0))
 const b=await chromium.launch(exe?{executablePath:exe}:{})
 try{
 await Promise.all([[390,844],[320,568],[430,932]].map(async([width,height])=>{
  const context=await b.newContext({locale:'pl-PL',viewport:{width,height},hasTouch:true,isMobile:true,deviceScaleFactor:2})
  const p=await context.newPage(),errors=[]
  p.on('pageerror',e=>errors.push(String(e)));p.setDefaultTimeout(20000)
  await p.route('http://game.test/**',r=>r.fulfill({path:'career.html',contentType:'text/html'}))
  const open=async save=>{
   await p.goto('http://game.test/')
   await p.evaluate(c=>{localStorage.clear();localStorage['ot.szatnia.1.1']=JSON.stringify(c)},save)
   await p.reload()
  }
  const saved=()=>p.evaluate(()=>JSON.parse(localStorage['ot.szatnia.1.1']))
  const snap=async(name,target)=>shots&&(target?p.locator(target).first():p).screenshot({path:shots+'/'+name+'-'+width+'.png'})
  const fits=root=>p.evaluate(root=>({wide:document.body.scrollWidth-document.documentElement.clientWidth,
   small:[...document.querySelectorAll(root+' button')].filter(e=>e.getBoundingClientRect().height<44).length,
   cut:[...document.querySelectorAll(root+' :is(strong,span,small,b,i)')].filter(e=>e.scrollWidth>e.clientWidth+1&&getComputedStyle(e).display!=='inline').map(e=>e.textContent),
   blank:[...document.querySelectorAll('[class*=" a-"],[class^="a-"]')].filter(e=>!getComputedStyle(e).getPropertyValue('--art')).length}),root)
  const good={wide:0,small:0,cut:[],blank:0}
  // The dressing room: five people, one evening for one of them.
  await open(c);await p.tap('[data-id=club]');await p.tap('[data-part=relacje]')
  // v92: no button there any more; the free evening stands in its own part.
  assert.equal(await p.locator('.link66').count(),0);await p.tap('[data-part=zycie]');await p.waitForTimeout(400);await p.locator('.doors66 [data-id=eve66druzyna]').tap();await p.waitForTimeout(400)
  assert.equal(await p.locator('.mate38').count(),5)
  await p.locator('.room38').scrollIntoViewIfNeeded();await p.waitForTimeout(350)
  await snap('room','.room38')
  assert.deepEqual(await fits('.room38'),good)
  await p.tap('[data-id=kinroom1]')
  assert.equal((await saved()).room38.people.kolega.tie,72)
  assert.equal(await p.locator('.mate38:disabled').count(),5)
  assert.match(await p.locator('.life37').innerText(),/Wolny wieczór już za tobą/i)
  // The public image in the profile.
  await p.evaluate(()=>scrollTo(0,0));await p.tap('[data-id=profile]')
  await p.locator('.image38').scrollIntoViewIfNeeded();await p.waitForTimeout(350)
  assert.match(await p.locator('.image38').innerText(),/Skromny[\s\S]*Miałem szczęście do piłek/i)
  await snap('image','.image38')
  assert.deepEqual(await fits('.image38'),good)
  // An interview has four answers and quotes the previous one.
  await open(talk)
  if(await p.locator('[data-id=choice3]').count()===0)await p.tap('[data-id=story]')
  await p.waitForTimeout(500);await snap('talk')
  assert.equal(await p.locator('.say38').count(),4)
  assert.match(await p.locator('body').innerText(),/Ostatnio w takiej chwili, sezon 7/)
  assert.deepEqual(await fits('.decision'),good)
  await p.locator('[data-id=choice3]').scrollIntoViewIfNeeded();await p.tap('[data-id=choice3]');await p.waitForTimeout(300)
  const done=await saved()
  assert.equal(done.voice38.total,15);assert.equal(done.story,undefined)
  assert.match(await p.locator('body').innerText(),/Zapytajcie bramkarza rywali/i)
  await snap('talk-after')
  await open(scene);await p.waitForTimeout(500);await snap('scene')
  assert.doesNotMatch(await p.locator('body').innerText(),/[{}]|undefined|NaN/)
  await p.tap('[data-id=choice0]')
  const rival=scene.room38.people.rywal.tie
  assert.equal((await saved()).room38.people.rywal.tie,rival+10)
  assert.deepEqual(errors,[])
  await context.close()
 }))
 console.log('v38 dressing room, interview and image: ok')
 }finally{await b.close()}
})().catch(e=>{console.error(e);process.exit(1)})
