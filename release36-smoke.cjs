// Real browser check of v36: every screen shows its own photos, all of them load
// and nothing sticks out. node release36-smoke.cjs [folder]
const {chromium}=require('./polish67.cjs')
const assert=require('node:assert/strict')
const fs=require('node:fs')
;(async()=>{
 const shots=process.argv[2],exe=process.env.CHROMIUM||(fs.existsSync('/usr/bin/chromium')?'/usr/bin/chromium':undefined)
 const {rookie,sign,settle}=await import('./career.mjs')
 const player=()=>{
  const c=Object.assign(rookie('Jan Lis','Napastnik',9),{trial:4,stage:'offer',nationality:0})
  sign(c,0);c.event=false
  return Object.assign(c,{season:20,age:28,ability:[81,78,86,74,70],ties:[82,74,78,60,45],cash:4e6,salary:900,bonus:40,played:430,highStar:9})
 }
 const main=player()
 main.home35={id:399,level:3,spent:1200,season:5};main.firms35={bistro:{level:2,plan:'pay',earned:380}}
 main.shop={wear:0,pairs:{1:{left:2}},life:{estate:2,road:3,flat:true,gym35:true,home:true},staff:{agent:20},deals:{},brands:[0,1,2,1]}
 main.life={since:18,month:(2025+18)*12+6,home:true}
 main.moves26=[{from:0,to:1,season:3,kind:'Transfer',salary:20,fee:5}]
 // A finished match: first the report with every change, then one question after another.
 const after=player();after.season=6;after.seed=77;after.pledge22={i:1,count:9,remaining:1,reward:20}
 settle(after,{seed:77,score:[2,0],goals:1,assists:1,rating:8,success:3,completedPasses:2,passes:2,shots:2,energyUsed:20,minutes:90,yellows:1,actions:[],timeline:[]})
 after.reportStep='result';after.story??=3
 const asks=[4,86,1048,1300,1335,2045,2060,2072,3000,4000,4006,4110]
 const talk=player();talk.world.talk={cards:[['Gole w sezonie · 8',3],['Forma · 5',3],['Staż w klubie · 30',3],['Zawodnik meczu · 3',3],['Zrealizowane cele trenera · 2',3],['Profesjonalista · osobowość',2],['Agent · analiza rynku',3]],patience:3,room:4,changes:{},selected:'salary',message:''}
 const first=Object.assign(rookie('Jan Lis','Napastnik',9),{trial:4,stage:'offer',nationality:0,report:{score:[2,1]}})
 const b=await chromium.launch(exe?{executablePath:exe}:{})
 try{
 await Promise.all([[390,844],[320,568],[430,932]].map(async([width,height])=>{
  const p=await (await b.newContext({locale:'pl-PL',viewport:{width,height},hasTouch:true,isMobile:true,deviceScaleFactor:1})).newPage(),errors=[]
  p.on('pageerror',e=>errors.push(String(e)));p.setDefaultTimeout(20000)
  // The files of the app, so a page opens at once and photos come one by one.
  await p.route('http://game.test/**',r=>{
   const f=decodeURIComponent(new URL(r.request().url()).pathname).slice(1)
   return f==='empty'?r.fulfill({body:'<title>0</title>',contentType:'text/html'}):r.fulfill({path:'ios/Web/'+(f||'index.html')})
  })
  const open=async save=>{
   await p.goto('http://game.test/empty')
   await p.evaluate(c=>{localStorage.clear();localStorage['ot.szatnia.1.1']=JSON.stringify(c)},save)
   await p.goto('http://game.test/')
  }
  const seen=new Map()
  // One photo may come back only with the same person or thing. Those pairs are listed here.
  const same=[/^Agent/,/Kapitan|Opaska/,/^Profesjonalista/,/gwiazdy$|^★/]
  const look=async name=>{
   await p.evaluate(()=>document.querySelectorAll('main details').forEach(d=>d.open=!d.querySelector('.milestone')));await p.waitForTimeout(120)
   const all=await p.evaluate(async()=>{
    const out=[]
    for(const e of document.querySelectorAll('main .pano .strip,main .friendly,main summary[class*=shot]')){
     const box=e.matches('.strip')?e.parentElement:e
     if(!box.offsetParent)continue
     // v92: a thing whose photo the owner has still to make stands on plain navy.
     if(/ a-n-/.test(e.className)&&!/url\(/.test(getComputedStyle(e,':before').backgroundImage))continue
     const s=getComputedStyle(e,e.matches('.strip')?null:':before'),url=/url\("?([^")]+)/.exec(s.backgroundImage)?.[1]
     out.push({title:(box.querySelector('strong')||box).textContent.trim(),kind:e.className,url,key:url&&url+(e.className.includes('art36')?'':s.backgroundPosition)})
    }
    await Promise.all(out.map(async x=>{const i=new Image();i.src=x.url||'';x.broken=!(await i.decode().then(()=>i.naturalWidth>300,()=>false))}))
    return out
   })
   assert.ok(all.length,name)
   for(const x of all){
    assert.ok(!x.broken,name+' · '+x.title+' · '+x.kind)
    // Pro and Ekspert are the same person with a better contract.
    x.title=x.title.replace(/ • (Pro|Ekspert)$/,'')
    const old=seen.get(x.key)
    if(old&&old.title!==x.title&&!same.some(r=>r.test(old.title)&&r.test(x.title)))(errors.push('photo twice: '+old.name+' · '+old.title+' | '+name+' · '+x.title+' ['+x.kind+']'))
    if(!old)seen.set(x.key,{...x,name})
   }
   const wide=await p.evaluate(()=>document.body.scrollWidth-document.documentElement.clientWidth)
   assert.equal(wide,0,name)
   if(shots)await p.screenshot({path:shots+'/'+name+'-'+width+'.png',fullPage:true})
  }
  await open(main)
  await p.tap('[data-id=shop]');await look('sklep')
  await p.tap('[data-id=train]');await look('trening')
  await p.tap('[data-id=profile]');await look('profil')
  await p.tap('[data-id=club]');await look('klub')
  await p.locator('[data-id=league]').first().tap();await look('rozgrywki')
  for(const i of await p.locator('#boards select').first().locator('option').evaluateAll(l=>[l.length-4,l.length-3,l.length-2,l.length-1])){
   await p.locator('#boards .picker').first().click();await p.click('.choices [data-index="'+i+'"]');await look('tabela-'+i)
  }
  await p.tap('[data-id=settings]');await look('ustawienia')
  await open(talk);await p.tap('[data-id=club]');await p.tap('[data-part=umowa]');await p.tap('[data-id=contract]');await look('rozmowy')
  await open(first);await look('oferty')
  await open(after);await look('raport')
  for(const story of asks){
   await open({...after,story,reportStep:'decision'});await look('pytanie-'+story)
  }
  for(const arrival of [0,5,11]){await open({...player(),event:true,arrival});await look('dzien-'+arrival)}
  assert.deepEqual(errors,[],String(width))
  console.log(width,seen.size)
 }))
 }finally{await b.close()}
 console.log('v36: photos shown once each, nothing broken')
})().catch(e=>{console.error(e);process.exit(1)})
