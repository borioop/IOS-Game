// Real browser check of v37: private life at 16, 24 and 33, a scene, the album and
// the farewell. node release37-smoke.cjs [folder]
const {chromium}=require('./polish67.cjs')
const assert=require('node:assert/strict')
const fs=require('node:fs')
;(async()=>{
 const shots=process.argv[2],exe=process.env.CHROMIUM||(fs.existsSync('/usr/bin/chromium')?'/usr/bin/chromium':undefined)
 const {rookie,sign}=await import('./career.mjs')
 const {kin37,people37,id37}=await import('./kin37.mjs')
 const player=o=>{
  const c=Object.assign(rookie('Jan Lis','Napastnik',9),{trial:4,stage:'offer',nationality:0})
  sign(c,0);c.event=false;c.cash=9000
  return Object.assign(c,o)
 }
 const boy=player({played:3}),single=player({age:19,season:4,played:140})
 single.shop={...single.shop,life:{personal:2,road:0,estate:0}} // v54: a life of one's own first
 const star=player({age:33,season:18,played:800,highStar:8,life:{since:5,month:(2025+5)*12+8,home:true,engaged:true,married:true,last:'Kolacja we dwoje',turn:799}})
 star.ties=[72,74,78,86,60]
 Object.assign(kin37(star),{family:82,friend:74,seen:{family:798,friend:795},partner:{...people37[0]},own:true,dog:true,house:true,kid:{name:'Zosia',season:12,played:520},
  done:{matura:3,prawko:4,studia:9},study:{trener:3},look:'k',
  album:[{id:id37('pensja',0),index:0,season:1,age:16},{id:id37('podworko',0),index:0,season:1,age:16},{text:'Pierwsze spotkanie · Maja',pic:'poznanie-maja',season:5,age:20},{id:id37('dziecko',1),index:0,season:12,age:27,name:'Zosia'},{id:id37('zuza',5),index:0,season:14,age:29}]})
 const scene=player({age:27,season:12,played:520,stage:'report',life:{...star.life}})
 scene.ties=[...star.ties];kin37(scene).partner={...people37[0]};kin37(scene).book.dziecko={path:[{j:0,index:0,season:11}],next:1,due:0,year:0}
 scene.story=id37('dziecko',1);scene.reportStep='decision'
 const {settle}=await import('./career.mjs')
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
  const fits=()=>p.evaluate(()=>({wide:document.body.scrollWidth-document.documentElement.clientWidth,
   small:[...document.querySelectorAll('.life37 button')].filter(e=>e.getBoundingClientRect().height<44).length,
   cut:[...document.querySelectorAll('.life37 strong,.life37 span,.life37 small,.jump33 button')].filter(e=>e.scrollWidth>e.clientWidth+1&&getComputedStyle(e).display!=='inline').map(e=>e.textContent),
   blank:[...document.querySelectorAll('[class*=" a-"],[class^="a-"]')].filter(e=>!getComputedStyle(e).getPropertyValue('--art')).length}))
  const life=async save=>{await open(save);await p.tap('[data-id=shop]');await p.tap('[data-life=zycie]');await p.waitForTimeout(300)}
  // Sixteen: family, a friend and school. No romance.
  await life(boy)
  assert.equal(await p.locator('.person37').count(),2)
  assert.match(await p.locator('.life37').innerText(),/Dom rodzinny/i)
  await snap('16','.life37')
  assert.deepEqual(await fits(),{wide:0,small:0,cut:[],blank:0})
  // v66: school is one of the three ways to spend the evening.
  await p.tap('[data-id=eve66nauka]');assert.match(await p.locator('.life37').innerText(),/Nauka do matury/i)
  assert.deepEqual(await fits(),{wide:0,small:0,cut:[],blank:0});await p.tap('[data-id=eve66bliscy]')
  await p.tap('[data-id=kinfamily0]')
  let now=await saved()
  assert.ok(now.kin37.family>62);assert.equal(await p.locator('.life37 .way37').count(),0)
  await snap('16-po','.life37')
  // Nineteen: two people to meet, one evening.
  await life(single)
  assert.equal(await p.locator('[data-id^=private]').count(),2)
  await snap('19','.life37')
  assert.deepEqual(await fits(),{wide:0,small:0,cut:[],blank:0})
  await p.tap('[data-id=private1]')
  now=await saved()
  assert.ok(now.kin37.partner.name);assert.equal(now.ties[3],22);assert.equal(now.kin37.album.length,1)
  // Thirty-three: a family of his own, a course and an album.
  await life(star)
  assert.equal(await p.locator('.person37').count(),4)
  await p.tap('.album37 summary');await snap('33','.life37')
  assert.equal(await p.locator('.album37 .memory37').count(),5)
  assert.deepEqual(await fits(),{wide:0,small:0,cut:[],blank:0})
  await p.tap('[data-id=eve66nauka]');await p.tap('[data-id=kinstudy0]')
  assert.equal((await saved()).kin37.study.trener,4)
  if(width===390){
   scene.seed=5;const s=structuredClone(scene);s.stage='hub';settle(s,{seed:5,score:[2,1],goals:1,assists:0,rating:8,success:3,completedPasses:2,passes:2,shots:1,energyUsed:0,minutes:90,actions:[],timeline:[]})
   s.story=scene.story;s.kin37.book.dziecko.next=1;s.reportStep='decision'
   await open(s);await p.waitForTimeout(400)
   assert.match(await p.locator('main').innerText(),/Życie prywatne[\s\S]*Telefon dzwoni w połowie treningu/i)
   await snap('scena')
   await p.locator('[data-id=choice0]').tap()
   assert.equal((await saved()).kin37.kid.name,'Zosia')
  }
  assert.deepEqual(errors,[])
  await context.close()
 }))
 console.log('v37 ok')
 }finally{await b.close()}
})().catch(e=>{console.error(e);process.exit(1)})
