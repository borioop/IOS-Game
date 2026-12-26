// v80: a Pole wins the Euro and the Crystal Football. Offers, the summer page, the award, an older save.
const {chromium}=require('./polish67.cjs'),assert=require('node:assert/strict'),fs=require('node:fs')
;(async()=>{
 const dir=process.argv[2],exe=process.env.CHROMIUM||(fs.existsSync('/usr/bin/chromium')?'/usr/bin/chromium':undefined)
 const {rookie,sign,settle,resume}=await import('./career.mjs'),{team,prime80}=await import('./world.mjs')
 const c=Object.assign(rookie('Jan Lis','Napastnik',9),{trial:4,stage:'offer',nationality:0});sign(c,0);c.event=false
 let n=0
 for(let year=0;year<2;year++){
  for(let i=0;i<160;i++){
   const w=c.world;w.power[w.me]=88;w.power[w.nation]=140;c.seed=8e6+n++
   settle(c,{seed:c.seed,rating:9,score:[6,0],success:3,goals:4,assists:1,energyUsed:0});delete c.story;c.energy=100
   if(w.end)break
   resume(c)
  }
  if(!year)resume(c)
 }
 assert.ok(c.archive.at(-1).honors.includes('Kryształowa Piłka'))
 // As the version before left it: the old name of the award, a bench in every offer.
 const old=structuredClone(c),last=old.archive.at(-1);delete old.scenes52;old.cup51=undefined
 last.winners=Object.fromEntries(Object.entries(last.winners).map(([k,v])=>[k===prime80(last.tier)?'Gracz klasy':k,v]))
 last.honors=last.honors.map(h=>h===prime80(last.tier)?'Gracz klasy':h)
 for(const o of old.world.market.offers){o.role=3;o.bench=true;o.salary=Math.round(o.salary*.72/1.1)}
 const next=structuredClone(c);delete next.scenes52;resume(next)
 const b=await chromium.launch(exe?{executablePath:exe}:{}),errors=[]
 await Promise.all([[390,844,'pl'],[320,568,'pl'],[375,667,'en'],[320,568,'de']].map(async([w,h,lang])=>{
  const x=await b.newContext({locale:{pl:'pl-PL',en:'en-GB',de:'de-DE'}[lang],viewport:{width:w,height:h},hasTouch:true,isMobile:true,deviceScaleFactor:2,reducedMotion:'reduce'}),p=await x.newPage()
  p.on('pageerror',e=>errors.push(lang+w+' '+e));p.setDefaultTimeout(20000)
  await p.route('http://game.test/**',r=>r.fulfill({path:'career.html',contentType:'text/html'}));await p.goto('http://game.test/')
  const load=async c=>{await p.evaluate(({c,lang})=>{localStorage.clear();localStorage['ot.szatnia.1.1']=JSON.stringify(c);localStorage['ot.lang']=JSON.stringify(lang)},{c,lang});await p.reload();await p.waitForSelector('main')}
  const shot=async(n,s)=>{if(s)await p.locator(s).first().scrollIntoViewIfNeeded();await p.waitForTimeout(250);if(dir)await p.screenshot({path:dir+'/'+n+'-'+lang+w+'.png'})}
  const fits=async at=>assert.ok(await p.evaluate(()=>document.documentElement.scrollWidth<=innerWidth),lang+w+' '+at+' is too wide')
  await load(old)
  const seen=[];
  for(let i=0;i<12;i++){
   await fits('step '+i);const t=await p.locator('main').innerText();seen.push(t)
   if(await p.locator('.names52').count()&&!seen.names){seen.names=t;await shot('nagrody','.names52')}
   if(await p.locator('[data-id^="jump26x"]').count()){seen.offers=await p.locator('main').innerText();await shot('oferty','[data-id^="jump26x"]');await shot('rola','.role31');break}
   const go=p.locator('main .primary:visible,main button:visible').last();await go.tap();await p.waitForTimeout(200)
  }
  assert.ok(seen.offers,lang+w+' no window: '+seen.map(t=>t.slice(0,60)).join(' / '))
  assert.equal(await p.locator('.role31.r0').count(),await p.locator('.role31').count(),'every role is the first eleven')
  if(lang==='pl'){
   assert.doesNotMatch(seen.offers,/Zmiennik|Głęboka rezerwa/i)
   assert.ok(seen.names,'the awards were shown');assert.doesNotMatch(seen.names,/Gracz klasy/i);assert.match(seen.names,/Piłkarz roku/i)
  }else assert.doesNotMatch(seen.offers.replaceAll('Jan Lis',''),/skład|ławk|Kryształ/i)
  await load(next);await p.waitForSelector('.lato40')
  const first=(await p.locator('.news40').first().innerText());await fits('summer');await shot('lato','.news40')
  if(lang==='pl'){assert.match(first,/Złote pokolenie kadry/i);assert.match(first,new RegExp(team(next.world.nation),'i'));assert.match(first,/Mistrzowie Europy/i)}
  else assert.doesNotMatch(first,/[ąćęłńśźż]/i)
  await x.close()
 }))
 assert.deepEqual(errors,[]);await b.close();console.log('ok 80')
})().catch(e=>{console.error(e);process.exit(1)})
