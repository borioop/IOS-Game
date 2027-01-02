// v50 in the browser: the talk with the coach, the ring of passes, what every
// number does, questions about things, studs and a match that survives a kill.
// node release50-smoke.cjs [folder for screenshots]
const {chromium,devices}=require('./polish67.cjs'),assert=require('node:assert/strict'),fs=require('node:fs')
;(async()=>{
 const {rookie,sign,settle,resume}=await import('./career.mjs'),{calls50}=await import('./bond50.mjs'),{asks50,first50}=await import('./gear50.mjs')
 const dir=process.argv[2],exe=process.env.CHROMIUM||(fs.existsSync('/usr/bin/chromium')?'/usr/bin/chromium':undefined)
 const b=await chromium.launch(exe?{executablePath:exe}:{}),errors=[]
 const report=(seed,extra={})=>({seed,score:[2,1],goals:1,assists:1,rating:7.8,success:4,attempts:6,completedPasses:3,passes:4,shots:2,onTarget:1,energyUsed:6,minutes:90,actions:[],timeline:[],...extra})
 const made=()=>{const c=Object.assign(rookie('Jan Lis','Napastnik',9),{trial:4,stage:'offer',nationality:0,tests:[]});sign(c,0);c.event=false;c.shop={wear:8,pairs:{8:{left:9,q:1},1:{left:9,q:1}},life:{personal:2,durability:0},staff:{},deals:{}}
  for(let i=0;i<4;i++){c.seed=5+i;settle(c,report(5+i));delete c.story;resume(c);c.event=false}
  delete c.badgeNotice;Object.assign(c,{energy:88,cash:900,ties:[70,68,66,60,50]});return c}
 const page=async([width,height,lang])=>{
  const x=await b.newContext({...devices['iPhone 13'],locale:'pl-PL',viewport:{width,height},deviceScaleFactor:dir?2:1}),p=await x.newPage(),name=lang+width
  p.setDefaultTimeout(12000);p.on('pageerror',e=>errors.push(name+' '+e.message))
  await p.route('http://game.test/**',r=>{const f=decodeURIComponent(new URL(r.request().url()).pathname).slice(1);return f==='empty'?r.fulfill({body:'<title>0</title>',contentType:'text/html'}):r.fulfill({path:'ios/Web/'+(f||'index.html')})})
  const load=async c=>{await p.goto('http://game.test/empty');await p.evaluate(([c,lang])=>{localStorage.clear();localStorage.setItem('ot.lang',JSON.stringify(lang));localStorage.setItem('ot.szatnia.1.1',JSON.stringify(c))},[c,lang]);await p.goto('http://game.test/')}
  const state=()=>p.evaluate(()=>JSON.parse(localStorage.getItem('ot.szatnia.1.1')))
  const check=async(file,sel)=>{
   if(sel)await p.locator(sel).first().scrollIntoViewIfNeeded()
   assert.ok(await p.evaluate(()=>document.documentElement.scrollWidth<=innerWidth),name+' '+file+' scrolls sideways')
   for(const el of await p.locator('main button:visible:not(.tabs43 *,.many62 *)').all()){const r=await el.boundingBox(),slides=await el.evaluate(e=>!!e.closest('[data-list=cut]'));assert.ok(r.height>=43.5&&(slides||r.x>=0&&r.x+r.width<=width+1),name+' '+file+' '+await el.innerText()+JSON.stringify(r))}
   if(lang==='en'&&sel)assert.deepEqual((await p.locator(sel).first().innerText()).replace(/Krasnal II Wrocław/gi,'').split('\n').filter(t=>/[ąćęłńśźż]/i.test(t)),[],file)
   if(dir)await p.screenshot({path:dir+'/'+file+'-'+name+'.png'})}
  return {x,p,name,load,state,check}
 }
 const screens=async size=>{
  const {x,p,load,state,check}=await page(size)
  // The coach says that the bench is next.
  let c=made();c.zone50={at:3,club:c.world.me,said:0};c.ties[0]=36;c.seed=61;settle(c,report(61,{score:[0,2],goals:0,assists:0,rating:5.4,success:0,completedPasses:0}));delete c.story;c.reportStep='';assert.ok(c.report.zone50)
  await load(c);await p.waitForSelector('.zone50');await check('rozmowa','.zone50')
  // A question about a worn console: repair, a new one, or an excuse.
  c=made();c.seed=62;settle(c,report(62));c.reportStep='decision';c.story=first50+asks50.findIndex(a=>a[0]==='Konsola')
  await load(c);await p.waitForSelector('.gear50');await check('przedmiot','.box');assert.equal(await p.locator('.answer49').count(),3)
  await p.tap('[data-id=choice0]');await p.waitForTimeout(150);let now=await state();assert.equal(now.shop.life.durability,50);assert.equal(now.story,undefined)
  // The place in the team, as five steps.
  c=made();await load(c);await p.tap('nav [data-id=club]')
  const open=async sel=>{await p.waitForTimeout(150);await p.evaluate(sel=>{for(const d of document.querySelectorAll('main details'))if(d.querySelector(sel))d.open=true},sel)}
  await open('.ladder50');assert.equal(await p.locator('.ladder50 li').count(),5);assert.equal(await p.locator('.ladder50 .on').count(),1);await check('miejsce','.ladder50')
  // The ring: two rounds right, a mistake in the third.
  // v96: the ring lives in the part Relacje of the tab Życie.
  await p.tap('nav [data-id=shop]');await p.tap('[data-life=relacje]')
  await open('#ufnosc64');await check('kolo-karta','#ufnosc64')
  const energy=(await state()).energy;await p.tap('[data-id=ringGo64]');await p.locator('[data-id=ring50x1]').click();await p.waitForSelector('.ringField50');now=await state();assert.equal(now.energy,energy-15)
  if(dir){await p.waitForTimeout(1250);await p.screenshot({path:dir+'/kolo-pokaz-'+size[2]+size[0]+'.png'})}
  for(let r=0;r<3;r++){
   const list=calls50(now,r);await p.waitForFunction(r=>document.querySelector('.ringHead50 small')?.textContent.includes(' '+(r+1)+' /')&&!document.querySelector('.mate50').disabled,r)
   if(r===0)await check('kolo-gra')
   for(const [k,i] of list.entries()){await p.tap('[data-id=call50x'+(r===2&&k===1?(i+1)%5:i)+']');if(r===2&&k===1)break}
  }
  await p.waitForSelector('.ringEnd50');await check('kolo-koniec');now=await state();assert.equal(now.rondo50.last.score,2);assert.equal(now.rondo50.last.gain,3);assert.ok(now.ties[1]>c.ties[1])
  await p.tap('[data-id=ringBack]');assert.ok(await p.isDisabled('[data-id=ringGo64]'))
  // Closing the page in the middle of a round keeps the round that was done.
  c=made();await load(c);await p.tap('nav [data-id=shop]');await p.tap('[data-life=relacje]');await p.tap('[data-id=ringGo64]');await p.locator('[data-id=ring50x2]').click();await p.waitForSelector('.ringField50');now=await state()
  await p.waitForFunction(()=>!document.querySelector('.mate50').disabled);for(const i of calls50(now,0))await p.tap('[data-id=call50x'+i+']')
  await p.waitForTimeout(100);await p.goto('http://game.test/');await p.waitForSelector('main .locker');now=await state();assert.equal(now.rondo50.last?.score,1,'an interrupted ring');assert.equal(now.energy,73)
  // What every number does.
  await p.tap('nav [data-id=profile]');await p.waitForSelector('.sense50');await p.evaluate(()=>document.querySelectorAll('.sense50 details').forEach(d=>d.open=true));await check('sciaga','.sense50');if(dir){await p.locator('.sense50 details').nth(2).scrollIntoViewIfNeeded();await check('sciaga2')}
  // The season prize for scorers and the studs.
  await p.tap('nav [data-id=home]');await p.waitForSelector('main .locker');await p.locator('main [data-id=play]').tap();await p.waitForSelector('.effort47');await check('korki','.effort47')
  await p.tap('nav [data-id=shop]').catch(()=>{});await x.close()
 }
 // W: the app dies in the last minute and the match comes back as it was.
 const killed=async()=>{
  const {x,p,load,state}=await page([390,844,'pl'])
  const c=made();await load(c);await p.waitForSelector('main .locker');await p.locator('main [data-id=play]').tap();await p.tap('[data-id=kickoff]')
  const frame=async()=>{const f=await (await p.waitForSelector('#arena')).contentFrame();await f.waitForSelector('#feed li',{timeout:20000});return f}
  await frame();await p.waitForFunction(()=>Object.keys(localStorage).some(k=>k.startsWith('ot.match')))
  const read=()=>p.evaluate(()=>{const k=Object.keys(localStorage).find(k=>k.startsWith('ot.match'));return k&&JSON.parse(localStorage[k])})
  // The save of a scene in the 89th minute, two goals up, with statistics of the match.
  await p.evaluate(()=>{const k=Object.keys(localStorage).find(k=>k.startsWith('ot.match')),v=JSON.parse(localStorage[k]),s=JSON.parse(v.snapshot);Object.assign(s,{minute:89,score:[3,1]});v.snapshot=JSON.stringify(s);Object.assign(v.report,{goals:2,assists:1,attempts:7,success:5,shots:3});localStorage[k]=JSON.stringify(v);window.kept50=localStorage[k];sessionStorage.kept50=localStorage[k]})
  const want=await read(),career=await state()
  await p.goto('about:blank');await p.goto('http://game.test/empty');await p.evaluate(()=>{const v=JSON.parse(sessionStorage.kept50);localStorage['ot.match.'+v.report.seed]=sessionStorage.kept50});await p.goto('http://game.test/')
  // No tap needed: the pitch opens by itself.
  const f=await (await p.waitForSelector('#arena')).contentFrame();await f.waitForFunction(()=>document.querySelector('header b')?.textContent.trim());const got=await read()
  assert.equal(got.report.goals,2);assert.equal(got.report.attempts,7);const a=JSON.parse(want.snapshot),z=JSON.parse(got.snapshot);assert.deepEqual([z.minute,z.score,z.ball.x,z.setup],[89,[3,1],a.ball.x,a.setup])
  assert.deepEqual(got.players.map(q=>q.number),want.players.map(q=>q.number));assert.match(await f.locator('header b').innerText(),/(3 – 1|1 – 3).*89/);assert.deepEqual((await state()).stats,career.stats)
  if(dir)await p.screenshot({path:dir+'/po-ubiciu.png'});await x.close()
 }
 // The longest goal and the longest pass: in the report and in the profile.
 const far=async size=>{
  const {x,p,load,check}=await page(size);const c=made();c.seed=88;settle(c,report(88,{actions:[{kind:'shot',goal:true,ok:true,distance:24,minute:63},{kind:'pass',ok:true,distance:38,minute:51}]}));delete c.story;c.reportStep=''
  await load(c);await p.waitForSelector('.finalScore');const stats=p.locator('.paper',{hasText:size[2]==='en'?/Longest pass/i:/Najdalsze podanie/i}).first();await stats.scrollIntoViewIfNeeded();assert.match(await stats.innerText(),/24 m · (rekord kariery|career record)[\s\S]*38 m · (rekord kariery|career record)/i);await check('rekord-raport')
  resume(c);c.event=false;delete c.story;delete c.badgeNotice;await load(c);await p.waitForSelector('main .locker');await p.tap('[data-id=profile]');await p.waitForSelector('.far50');await check('rekord-profil','.far50')
  assert.match(await p.locator('.far50').first().innerText(),/24 m[\s\S]*38 m/);await x.close()
 }
 // An away match: the host on the left everywhere, and the celebration before the commentary.
 const away=async size=>{
  const {x,p,name,load,check}=await page(size),{upcoming,team}=await import('./world.mjs')
  const c=made();while(upcoming(c).home){c.seed=900+c.played;settle(c,report(c.seed));delete c.story;resume(c);c.event=false}
  delete c.badgeNotice;c.energy=90;const f0=upcoming(c),host=team(f0.opponent),me=team(f0.me)
  const order=(s,where)=>{const t=s.toLowerCase(),a=t.indexOf(host.toLowerCase()),b=t.indexOf(me.toLowerCase());assert.ok(a>=0&&b>a,name+' '+where+' '+s)}
  await load(c);await p.waitForSelector('main .locker');order(await p.locator('.pair50').getAttribute('aria-label'),'locker');await check('wyjazd-szatnia')
  await p.locator('main [data-id=play]').tap();await p.waitForSelector('.clash361');order(await p.locator('.clash361').innerText(),'poster');await check('wyjazd-plakat')
  await p.tap('[data-id=kickoff]');const f=await (await p.waitForSelector('#arena')).contentFrame();await f.waitForSelector('#feed li',{timeout:20000})
  order(await f.locator('#feed .clock').innerText(),'board');assert.equal((await f.locator('#feed .own50 span').innerText()),me)
  if(dir)await p.screenshot({path:dir+'/wyjazd-tablica-'+name+'.png'})
  // The same match with the debug hook: a goal and at once a tap on the button.
  const config=await f.evaluate(()=>window.otCareer)
  await p.goto('http://game.test/empty');await p.evaluate(g=>{for(const k of Object.keys(localStorage))if(k.startsWith('ot.match'))delete localStorage[k];sessionStorage.game=JSON.stringify(g)},config)
  await x.addInitScript(()=>{const g=sessionStorage.game;if(g)window.otMatch34=JSON.parse(g)});await p.goto('http://game.test/match.html?debug')
  for(let i=0;i<300&&!await p.evaluate(()=>!!game.state&&!game.feed);i++){await p.evaluate(()=>{const f=document.querySelector('#feed');if(!f.hidden)f.dispatchEvent(new PointerEvent('pointerdown'));document.querySelector('#go:not([hidden])')?.click()});await p.waitForTimeout(100)}
  await p.waitForFunction(()=>document.querySelector('#joy img').naturalWidth>100)
  for(const quick of [true,false]){
   await p.evaluate(()=>{const s=game.state;s.assist=null;s.enemyShot=false;s.finish='Gol!';s.last=s.hero;s.score=[1,0];s.phase='end'})
   // The picture comes by itself, before any button; a click that is already on its way changes nothing.
   if(quick)await p.evaluate(()=>document.querySelector('#next').click())
   // Both are read in the same frame: on a busy computer the picture may be gone a moment later.
   assert.equal(await (await p.waitForFunction(()=>!document.querySelector('#joy').hidden&&(document.querySelector('#feed').hidden?'hidden':'shown'),null,{polling:'raf'})).jsonValue(),'hidden','no commentary under the picture')
   if(quick){assert.match(await p.locator('header b').innerText(),/ 0 – 1 |\u30000 – 1\u3000/);await p.waitForTimeout(420);if(dir)await p.screenshot({path:dir+'/cieszynka-'+name+'.png'})
    // The match goes on below the picture and stays smooth.
    const gaps=await p.evaluate(()=>new Promise(done=>{const t=[];const step=n=>{t.push(n);t.length>20?done(t.slice(1).map((v,i)=>v-t[i])):requestAnimationFrame(step)};requestAnimationFrame(step)}))
    assert.ok(gaps.sort((a,b)=>a-b)[10]<60,'frames '+gaps)}
   await p.waitForFunction(()=>document.querySelector('#joy').hidden);await p.waitForFunction(()=>!!game.feed||game.state.phase!=='end')
   assert.equal(await p.evaluate(()=>document.querySelector('#joy').hidden),true)
   for(let i=0;i<300&&!await p.evaluate(()=>!game.feed&&game.state.phase!=='end');i++){await p.evaluate(()=>{const f=document.querySelector('#feed');if(!f.hidden)f.dispatchEvent(new PointerEvent('pointerdown'));document.querySelector('#go:not([hidden])')?.click()});await p.waitForTimeout(100)}
  }
  // The report: the opponent first, his goals first.
  await p.evaluate(()=>delete sessionStorage.game);c.seed=77;settle(c,report(77,{score:[3,1]}));delete c.story;c.reportStep='';await load(c);await p.waitForSelector('.finalScore')
  const text=await p.locator('.finalScore').innerText();order(text,'report');assert.match(text,/1 : 3/);await check('wyjazd-raport');await x.close()
 }
 await Promise.all([...[[320,568,'en'],[390,844,'pl']].flatMap(size=>[away(size),far(size)]),...[[320,568,'en'],[390,844,'pl'],[430,932,'en']].map(screens),killed()])
 await b.close();assert.deepEqual(errors,[]);console.log('v50 ok')
})().catch(e=>{console.error(e);process.exit(1)})
