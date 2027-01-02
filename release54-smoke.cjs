// v54 in the browser: rotation, the stands, talks with answers, the national bars
// and a window without a single call, on small and large phones, in two languages.
const {chromium}=require('./polish67.cjs'),assert=require('node:assert/strict'),fs=require('node:fs')
;(async()=>{
 const dir=process.argv[2],exe=process.env.CHROMIUM||(fs.existsSync('/usr/bin/chromium')?'/usr/bin/chromium':undefined)
 const {rookie,sign,skip,settle}=await import('./career.mjs'),{left54}=await import('./risk54.mjs'),{negotiate}=await import('./contracts.mjs')
 const make=()=>{const c=Object.assign(rookie('Jan Lis','Napastnik',9),{trial:4,stage:'offer',nationality:0});sign(c,0);c.event=false;c.energy=90;c.shop={wear:0,pairs:{},life:{},staff:{},deals:{},stock:2};return c}
 const marks=(n,rating,kind='league')=>Array.from({length:n},()=>({rating,kind,season:1,score:[1,0],goals:0,assists:0}))
 const rotation=make();rotation.ties=[52,60,48,0,0];rotation.world.tenure=8;rotation.played=8;rotation.world.caps=4;rotation.world.trust=58;rotation.world.nation54={crew:61,fans:44};rotation.history=marks(8,7)
 const stands=make();stands.ties[0]=5;stands.world.tenure=8;stands.age=20;assert.ok(left54(stands));const watched=structuredClone(stands);skip(watched)
 const talks=make();Object.assign(talks,{age:33,form:-2,played:30,goals:14,history:marks(8,7.4),highStar:5});talks.ties[0]=78;talks.world.tenure=30;talks.world.until=6;negotiate(talks,'open');assert.ok(talks.world.talk?.counters.length)
 const agent=structuredClone(talks);agent.world.talk.agent=true
 const quiet=make();quiet.age=35;quiet.stage='report';quiet.world.end=true;quiet.archive=[{season:1,team:'Klub',place:9,goals:2,assists:1,honors:[],winners:[],xi:[],tier:3,awards:[]}];quiet.report={skipped:true,score:[0,1],reason:'Odpoczynek · 0 tyg.'};quiet.world.close22=undefined
 quiet.world.market={summer:true,forced:true,over54:true,quiet54:true,offers:[]}
 const country=make();country.world.caps=3;country.world.trust=60
 const b=await chromium.launch(exe?{executablePath:exe}:{}),errors=[]
 const run=async([w,h,lang])=>{
  const x=await b.newContext({locale:lang==='en'?'en-GB':'pl-PL',viewport:{width:w,height:h},hasTouch:true,isMobile:true,deviceScaleFactor:2}),p=await x.newPage(),name=lang+w
  p.on('pageerror',e=>errors.push(name+' '+e));p.setDefaultTimeout(12000)
  await p.route('http://game.test/**',r=>r.fulfill({path:'career.html',contentType:'text/html'}));await p.goto('http://game.test/')
  const open=async c=>{await p.evaluate(({c,lang})=>{localStorage.clear();localStorage['ot.szatnia.1.1']=JSON.stringify(c);localStorage['ot.lang']=JSON.stringify(lang)},{c,lang});await p.reload();await p.waitForSelector('main');await p.waitForTimeout(200)}
  const shot=async(n,s)=>{
   if(s)await p.locator(s).first().scrollIntoViewIfNeeded()
   assert.ok(await p.evaluate(()=>document.documentElement.scrollWidth<=innerWidth),name+' '+n+' wide')
   if(lang==='en')assert.doesNotMatch((await p.locator('main').innerText()).replace(/Jan Lis|[^\n]*(?:Ł|ą|ę|ó|ś|ż|ź|ć|ń|ł)[^\n]*(?:FC|KS|Klub)[^\n]*/g,''),/zaufan|trener|rotacj|średni|mecz|klub /i,name+' '+n)
   if(dir)await p.screenshot({path:dir+'/'+n+'-'+name+'.png'})
  }
  // The ladder of places and the bars of the country.
  await open(rotation);await p.tap('[data-id=club]')
  assert.equal(await p.locator('.ladder50 li').count(),5);assert.equal(await p.locator('.ladder50 li.on').count(),1)
  // v87: the ladder stands behind the question of its card.
  await p.locator('details:has(.ladder50)>summary').evaluate(e=>e.click())
  assert.match(await p.locator('.ladder50 li.on').innerText(),lang==='en'?/Rotation/i:/Rotacja/i)
  for(const part of ['rola','kadra']){const tab=p.locator('[data-part='+part+']');if(await tab.count()){await tab.first().tap();await p.waitForTimeout(250)}await shot(part,part==='kadra'?'text=/Relacje w kadrze|Relationships in the national/i':'.ladder50')}
  // Left out: training stays, the match goes by from the stands.
  await open(stands);await shot('trybuny');assert.equal(await p.locator('[data-id=play]').count()+await p.locator('[data-id=skip]').count()>0,true)
  await open(watched);await shot('mecz-z-trybun');assert.match(await p.locator('main').innerText(),lang==='en'?/match from the stands/i:/mecz z trybun/i)
  // The club answers two cards; the chance is written only when an agent sits next to the player.
  for(const [c,n] of [[talks,'rozmowa'],[agent,'rozmowa-agent']]){
   await open(c);await p.tap('[data-id=club]');await p.locator('[data-part=umowa]').tap();await p.locator('[data-id=contract]').first().tap()
   assert.equal(await p.locator('.counters54 p').count(),talks.world.talk.counters.length);await shot(n,'.counters54')
   const cards=await p.locator('[data-id^=talkAsk]').allInnerTexts();if(cards.length)assert.equal(cards.some(t=>/szansa|chance|budżet|budget/i.test(t)),n==='rozmowa-agent')
   await shot(n+'-karty','[data-id=talkAccept]')
  }
  // Nobody calls: the way out is one button.
  await open(quiet);await shot('telefon');assert.match(await p.locator('main').innerText(),lang==='en'?/phone is silent/i:/telefon milczy/i)
  assert.equal(await p.locator('[data-id=retire]').count(),1);assert.equal(await p.locator('[data-id=continue]').count(),0)
  // Somebody new appears when there is something to talk about.
  await open({...stands,ties:[60,60,60,0,0]});await p.tap('[data-id=shop]');await p.locator('[data-life=zycie]').tap();await shot('zycie','text=/Najpierw własne życie|A life of your own first/i')
  await x.close()
 }
 await Promise.all([[320,568,'pl'],[320,568,'en'],[390,844,'pl'],[430,932,'en']].map(run))
 await b.close();assert.deepEqual(errors,[]);console.log('v54 ok')
})().catch(e=>{console.error(e);process.exit(1)})
