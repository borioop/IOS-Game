// v67: English from the first screen (v78: or another language of the game the phone speaks, v83: Polish too), the language and the country of the phone, and
// the short advert between matches: every fifth, from the second season, not for Pro.
const {chromium,devices}=require('playwright'),assert=require('node:assert/strict'),fs=require('node:fs')
;(async()=>{
 const {rookie,sign,settle}=await import('./career.mjs')
 const dir=process.argv[2],exe=process.env.CHROMIUM||(fs.existsSync('/usr/bin/chromium')?'/usr/bin/chromium':undefined)
 const b=await chromium.launch(exe?{executablePath:exe}:{}),errors=[]
 const open=async(o,script)=>{const x=await b.newContext({...devices['iPhone 13'],...o,deviceScaleFactor:dir?2:1}),p=await x.newPage()
  p.on('pageerror',e=>errors.push(e.message));if(script)await p.addInitScript(...script)
  await p.route('http://game.test/**',r=>r.fulfill({path:'career.html',contentType:'text/html'}));await p.goto('http://game.test/');return p}

 // The list of languages opens as a sheet, like every list of the game.
 const names={en:'English',pl:'Polski'},speak=async(p,k)=>{await p.tap('.picker:has(+.tongue78)');await p.tap('.choices button:text-is("'+names[k]+'")')}
 // 1. The language of the phone or English, Polish from the list, the academy in the country of the phone.
 await Promise.all([['pl-PL','Polska'],['de-CH','Niemcy','Szwajcaria'],['en-US','Anglia','USA'],['uk-UA','Anglia','Ukraina'],['ja-JP','Niemcy','Japonia']].map(async([locale,origin,nation=origin],i)=>{
  const p=await open({locale,viewport:{width:i%2?320:390,height:i%2?568:844}})
  const own=['de','pl'].find(l=>locale.startsWith(l))||'en';assert.match(await p.locator('main').innerText(),{de:/Karriere/i,pl:/Rozpocznij karierę/i,en:/Start your career/i}[own]);assert.equal(await p.evaluate(()=>document.documentElement.lang),own)
  assert.ok((await p.locator('.tongue67 .picker').boundingBox()).height>=44)
  if(dir)await p.screenshot({path:dir+'/start-'+locale+'.png'})
  if(!i){await speak(p,'en');assert.match(await p.locator('main').innerText(),/Start your career/i);await p.reload();assert.match(await p.locator('main').innerText(),/Start your career/i);await speak(p,'pl')}
  await p.tap('[data-id=new]');const v=await p.evaluate(()=>Object.fromEntries(['origin','nation','name'].map(n=>[n,document.querySelector('[name='+n+']').value])))
  assert.equal(await p.locator('.tongue67').count(),0);assert.equal(v.name.split(' ')[1],{de:'Brandt',pl:'Nowak',en:'Carter'}[own])
  // The value of a country of the academy is its translated text and the game reads its index; a national team keeps its Polish name (v83).
  const words=await p.evaluate(()=>[document.querySelector('[name=origin]').selectedIndex,document.querySelector('[name=nation]').value])
  const {countries}=await import('./season26.mjs');assert.deepEqual(words,[countries.indexOf(origin),nation],locale)
  assert.ok(await p.evaluate(()=>document.documentElement.scrollWidth<=innerWidth));await p.context().close()
 }))

 // A Polish career from before v67 stays Polish, also after the next start.
 {const c=Object.assign(rookie('Jan Lis','Napastnik',9),{trial:4,stage:'offer',nationality:0,tests:[]});sign(c,0);c.event=false
  const p=await open({locale:'pl-PL'});await p.evaluate(c=>{localStorage.clear();localStorage.setItem('ot.szatnia.1.1',JSON.stringify(c))},c)
  for(let i=0;i<2;i++){await p.reload();assert.equal(await p.evaluate(()=>document.documentElement.lang),'pl')}await p.context().close()}

 // 2. The advert between matches.
 const make=(season,rest,pay,wait)=>{const c=Object.assign(rookie('Jan Lis','Napastnik',9),{trial:4,stage:'offer',nationality:0,tests:[]});sign(c,0);Object.assign(c,{event:false,salary:12400,bonus:2100,cash:50000,energy:60,seed:5})
  settle(c,{seed:5,score:[2,1],goals:2,assists:0,success:5,rating:8.1,passes:5,completedPasses:4,shots:4,onTarget:3,wonDuels:1,duels:1,minutes:90,energyUsed:20,actions:[],timeline:[]});c.event=false;c.story=null;c.season=season;c.rest67=rest;if(pay)c.report.pay46=10;else if(!wait)c.report.took46=true;return c}
 const bridge=answers=>{window.asked=[];const port={postMessage:m=>{asked.push(m);return m==='rest'?new Promise(done=>window.finish=()=>done(answers.rest)):Promise.resolve(m==='prepare'?answers.prepare:'')}};Object.defineProperty(window,'webkit',{value:{messageHandlers:{reward:port}},configurable:true})}
 const way='[data-id=resultOK],[data-id=continue]'
 const play=async(c,answers,name)=>{
  const p=await open({locale:'en-GB'},[bridge,answers])
  await p.evaluate(c=>{localStorage.clear();localStorage.setItem('ot.szatnia.1.1',JSON.stringify(c))},c);await p.reload();await p.waitForTimeout(120)
  if(await p.locator('[data-id=take46]').count())await p.tap('[data-id=take46]')
  for(let i=0;i<4&&!await p.locator('[data-id=continue]').count();i++){if(await p.locator('[data-id=resultOK]').count())await p.tap('[data-id=resultOK]');else await p.locator('[data-id^=choice]').first().tap()}
  const asked=()=>p.evaluate(()=>asked.filter(x=>x!=='options').join()),saved=()=>p.evaluate(()=>JSON.parse(localStorage.getItem('ot.szatnia.1.1')))
  if(dir&&name)await p.screenshot({path:dir+'/'+name+'.png'})
  return {p,asked,saved}}
 const gone=async t=>{await t.p.waitForFunction(()=>JSON.parse(localStorage.getItem('ot.szatnia.1.1')).stage!=='report');return (await t.saved()).rest67}
 await Promise.all([
  // The fifth match of the second season: the way on opens after the advert, once.
  (async()=>{const t=await play(make(2,4,false,true),{prepare:'ready',rest:'closed'},'break')
   // The page says what comes next.
   assert.match(await t.p.locator('.rest67').innerText(),/A short advert first\. One Touch Pro removes the breaks\./)
   await t.p.tap('[data-id=continue]');await t.p.waitForFunction(()=>window.finish);assert.equal((await t.saved()).stage,'report');assert.equal((await t.saved()).rest67,-1)
   await t.p.evaluate(()=>finish());assert.equal(await gone(t),0);assert.equal(await t.asked(),'prepare,rest')})(),
  // Nothing to show: no waiting, the next match asks again.
  (async()=>{const t=await play(make(2,4),{prepare:'none'});await t.p.tap('[data-id=continue]');assert.equal(await gone(t),5);assert.equal(await t.asked(),'prepare')})(),
  // The country wants a question first: the question alone.
  (async()=>{const t=await play(make(2,4),{prepare:'ask',rest:'none'});await t.p.tap('[data-id=continue]');await t.p.waitForFunction(()=>window.finish);await t.p.evaluate(()=>finish());assert.equal(await gone(t),5)})(),
  // The first season, the fourth match and a match just doubled by an advert stay free.
  ...[[1,9],[2,3],[2,4,true]].map(async([season,rest,pay])=>{const t=await play(make(season,rest,pay),{prepare:'ready',rest:'closed'});await t.p.tap('[data-id=continue]');await gone(t);assert.equal(await t.asked(),'')})
 ])
 assert.deepEqual(errors,[]);await b.close();console.log('break67 smoke ok')
})().catch(e=>{console.error(e);process.exit(1)})
