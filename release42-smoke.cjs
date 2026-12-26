// Real browser check of v42: an old save opens with the fictional names in every
// table, and the longest of them fit a narrow phone. node release42-smoke.cjs [folder]
const {chromium}=require('./polish67.cjs')
const assert=require('node:assert/strict')
const fs=require('node:fs')
;(async()=>{
 const shots=process.argv[2],exe=process.env.CHROMIUM||(fs.existsSync('/usr/bin/chromium')?'/usr/bin/chromium':undefined)
 const {rookie,sign}=await import('./career.mjs')
 const {leagues,teams}=await import('./season26.mjs')
 const c=Object.assign(rookie('Jan Lis','Napastnik',9),{trial:4,stage:'offer',nationality:0})
 sign(c,0);c.event=false;c.energy=90;delete c.names42
 c.history=[{team:'Aviator Świdnik',against:'Barcelona Blaugrana',competition:'Druga Liga Polska',season:1,week:1,rating:7,score:[2,1],goals:1,assists:0}]
 c.archive=[{season:1,club:c.world.me,team:'Aviator Świdnik',tier:3,place:1,goals:20,assists:4,honors:['Mistrzostwo · Druga Liga Polska','Złota Piłka','Liga Mistrzów'],winners:{'Złota Piłka':'Jan Lis'}}]
 const b=await chromium.launch(exe?{executablePath:exe}:{})
 try{
 await Promise.all([[390,844],[320,568]].map(async([width,height])=>{
  const context=await b.newContext({locale:'pl-PL',viewport:{width,height},hasTouch:true,isMobile:true,deviceScaleFactor:2})
  const p=await context.newPage(),errors=[]
  p.on('pageerror',e=>errors.push(String(e)));p.setDefaultTimeout(20000)
  await p.route('http://game.test/**',r=>r.fulfill({path:'career.html',contentType:'text/html'}))
  await p.goto('http://game.test/')
  await p.evaluate(c=>{localStorage.clear();localStorage['ot.szatnia.1.1']=JSON.stringify(c)},c)
  await p.reload();await p.waitForSelector('[data-id=play]')
  const fits=async name=>{
   assert.equal(await p.evaluate(()=>document.documentElement.scrollWidth>innerWidth),false,name+' '+width)
   assert.doesNotMatch(await p.locator('main').innerText(),/Aviator|Blaugrana|Mistrzów|Złota Piłka|Druga Liga/i,name)
   if(shots)await p.screenshot({path:shots+'/'+name+'-'+width+'.png',fullPage:name!=='home'})
  }
  await fits('home')
  await p.$eval('[data-id=club]',x=>x.click());await fits('klub')
  await p.$eval('[data-id=league]',x=>x.click()).catch(()=>{})
  const select=await p.$$('select');assert.ok(select.length,'league list')
  for(const d of [2,5,9,14,17,20]){
   const open=await p.evaluate(d=>{const s=[...document.querySelectorAll('select')].find(s=>s.options.length>20);if(!s)return false;s.value=String(d);s.dispatchEvent(new Event('change',{bubbles:true}));return true},d)
   assert.ok(open);await p.waitForTimeout(60)
   const text=await p.locator('main').innerText()
   assert.ok(text.toLowerCase().includes(teams[leagues[d][3][0]][0].toLowerCase()),leagues[d][0]);await fits('liga'+d)
  }
  await p.$eval('[data-id=profile]',x=>x.click());await fits('profil')
  assert.deepEqual(errors,[])
  await context.close()
 }))
 }finally{await b.close()}
 console.log('PASS release42: an old save shows the fictional names in every table at 390 and 320 px')
})().catch(e=>{console.error(e);process.exit(1)})
