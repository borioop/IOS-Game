// v48 in the browser: the look in the creator and in the salon, the weekly plan
// and the free session, the staff, the wardrobe, the rankings, the change of
// position, the pinned medals, two careers side by side and the farewell match.
const {chromium,devices}=require('./polish67.cjs'),assert=require('node:assert/strict'),fs=require('node:fs')
;(async()=>{
 const {rookie,sign,settle,resume}=await import('./career.mjs'),{collect}=await import('./stories.mjs')
 const dir=process.argv[2],exe=process.env.CHROMIUM||(fs.existsSync('/usr/bin/chromium')?'/usr/bin/chromium':undefined)
 const b=await chromium.launch(exe?{executablePath:exe}:{}),errors=[]
 const made=(age=27)=>{const c=Object.assign(rookie('Jan Lis','Napastnik',9),{trial:4,stage:'offer',nationality:0,tests:[]});sign(c,0);c.event=false
  c.shop={wear:0,pairs:{},life:{flat:1},staff:{},deals:{}}
  for(let i=0;i<6;i++){c.seed=5+i;settle(c,{seed:5+i,score:[2,i%3],goals:2,assists:1,rating:8.1,success:4,attempts:6,completedPasses:2,passes:3,shots:3,onTarget:2,energyUsed:5,minutes:90,actions:[],timeline:[]});delete c.story;resume(c);c.event=false}
  Object.assign(c,{age,energy:88,cash:90000,salary:40,highStar:7,ties:[80,74,82,60,78]});c.peaks=[60,60,60,60,60];c.ability=[58,57,60,59,55];c.lastTraining={0:6,1:0,2:-7,3:-8,4:-20};c.shop.staff.coach=30;c.shop.rank48={coach:1}
  collect(c);delete c.badgeNotice;return c}
 const run=async([width,height,lang])=>{
  const x=await b.newContext({...devices['iPhone 13'],locale:'pl-PL',viewport:{width,height},deviceScaleFactor:dir?2:1}),p=await x.newPage(),name=lang+width
  p.setDefaultTimeout(20000)
  p.on('pageerror',e=>errors.push(name+' '+e.message));await p.route('http://game.test/**',r=>r.fulfill({path:'career.html',contentType:'text/html'}))
  const load=async(c,gallery)=>{await p.goto('http://game.test/');await p.evaluate(([c,lang,gallery])=>{localStorage.clear();localStorage.setItem('ot.lang',JSON.stringify(lang));if(c)localStorage.setItem('ot.szatnia.1.1',JSON.stringify(c));if(gallery)localStorage.setItem('ot.gallery',JSON.stringify(gallery))},[c,lang,gallery]);await p.goto('http://game.test/');await p.waitForSelector('main')}
  const state=()=>p.evaluate(()=>JSON.parse(localStorage.getItem('ot.szatnia.1.1')))
  const see=async(sel,file)=>{const l=p.locator(sel).first();await l.waitFor();await l.evaluate(e=>scrollTo(0,e.getBoundingClientRect().top+scrollY-90))
   assert.ok(await p.evaluate(()=>document.documentElement.scrollWidth<=innerWidth),name+' '+file+' scrolls sideways')
   for(const el of await l.locator('button:visible').all()){const box=await el.boundingBox(),slides=await el.evaluate(e=>!!e.closest('[data-list=cut]'));assert.ok(box.height>=43.5&&(slides||box.x>=0&&box.x+box.width<=width+1),name+' '+file+' '+await el.innerText()+JSON.stringify(box))}
   if(lang==='en'&&file!=='koszulki')assert.doesNotMatch(await l.innerText(),/[ąćęłńśźż]/i,file)
   if(dir)await p.screenshot({path:dir+'/'+file+'-'+name+'.png'})}
  // The creator draws every haircut and beard at once.
  await load(null);await p.tap('[data-id=new]')
  const face=()=>p.locator('.appearance canvas').evaluate(e=>e.toDataURL()),first=await face()
  await p.locator('.chips48 label').nth(5).tap();await p.locator('.chips48').nth(1).locator('label').nth(2).tap()
  assert.notEqual(await face(),first);await see('.appearance','kreator')
  for(const el of await p.locator('.chips48 label').all())assert.ok((await el.boundingBox()).height>=43.5)
  const c=made()
  await load(c,[{...structuredClone(c),name:'Piotr Wilk',goals:240,assists:90,played:510,cash:120000,archive:[]}])
  // Training: the warning, the plan and no other mode.
  await p.tap('nav [data-id=train]');await see('.warn48','ostrzezenie')
  // v62: only the player trains, so there is no plan of the week.
  assert.equal(await p.locator('[data-id^=focus48],.plan48').count(),0)
  // The owner took the friendly session out in v60: training has one meaning only.
  assert.equal(await p.locator('main[data-page=train] .boots47,[data-id^=loose48],[data-id^=try48x]').count(),0)
  // Fitting is free until confirmed in the profile.
  await p.tap('nav [data-id=profile]');const cash=(await state()).cash
  await p.tap('[data-id=style48cut5]');await p.tap('[data-kind=beard]');await p.tap('[data-id=style48beard2]')
  await p.tap('[data-kind=ink]');await p.tap('[data-id=style48ink2]')
  assert.equal((await state()).cash,cash)
  await p.tap('[data-tool=apply]')
  const s=await state();assert.deepEqual([s.look48.cut,s.look48.beard,s.look48.ink],[5,2,[2]]);assert.ok(s.cash<cash)
  await see('.studio88','salon')
  await p.tap('nav [data-id=profile]');assert.equal(await p.locator('.display20,[data-id^=pinMedal]').count(),0)
  await see('#part-ludzie .shirts48','koszulki')
  await x.close()
  return c
 }
 const more=async([width,height,lang])=>{
  const x=await b.newContext({...devices['iPhone 13'],locale:'pl-PL',viewport:{width,height},deviceScaleFactor:dir?2:1}),p=await x.newPage(),name=lang+width
  p.setDefaultTimeout(20000);p.on('pageerror',e=>errors.push(name+' '+e.message))
  await p.route('http://game.test/**',r=>r.fulfill({path:'career.html',contentType:'text/html'}))
  const c=made(36);c.look48={cut:5,beard:2,ink:[0,1,2,3]}
  await p.goto('http://game.test/');await p.evaluate(([c,lang,g])=>{localStorage.clear();localStorage.setItem('ot.lang',JSON.stringify(lang));localStorage.setItem('ot.szatnia.1.1',JSON.stringify(c));localStorage.setItem('ot.gallery',JSON.stringify([g]))},[c,lang,{...structuredClone(c),name:'Piotr Wilk',goals:240,assists:90,played:510,cash:120000}]);await p.goto('http://game.test/')
  const shot=async f=>{assert.ok(await p.evaluate(()=>document.documentElement.scrollWidth<=innerWidth),name+' '+f+' scrolls sideways');if(dir)await p.screenshot({path:dir+'/'+f+'-'+name+'.png'})}
  const state=()=>p.evaluate(()=>JSON.parse(localStorage.getItem('ot.szatnia.1.1')))
  const go=async id=>{await p.evaluate(id=>{const b=document.createElement('button');b.dataset.id=id;document.querySelector('main').firstElementChild.append(b);b.click()},id);await p.waitForTimeout(120)}
  await p.waitForSelector('main .locker');await go('settings');if(dir)await shot('ustawienia');await p.locator('.versus48').scrollIntoViewIfNeeded();assert.equal(await p.locator('.versus48 th small').count(),1);assert.ok(await p.locator('.versus48 .best48').count()>=3);await shot('porownanie')
  await go('league');assert.deepEqual(await p.locator('.rankTabs button').allTextContents(),lang==='en'?['Scorers','Assists','Goals + assists','Rating','MVP']:['Strzelcy','Asystenci','Kanadyjska','Ocena','MVP']);await p.locator('[data-id=rank5]').tap();await p.locator('.rankTabs').evaluate(e=>scrollTo(0,e.getBoundingClientRect().top+scrollY-200));await shot('ranking')
  await go('contract');if(await p.locator('[data-id=role48x3]').count()){await p.locator('[data-id=role48x3]').scrollIntoViewIfNeeded();await shot('pozycja');await p.locator('[data-id=role48x3]').tap();await p.locator('dialog .primary, .sheet .primary').last().tap();assert.equal((await state()).role,'Obrońca')}
  // The last match is played for real, on the match page.
  // The commentary advances automatically. Observe its visible content inside
  // the match frame from the first paint, even if the driver is still tapping.
  await p.addInitScript(()=>{
   if(window===window.top)return
   const inspect=()=>{
    const feed=document.querySelector('#feed')
    if(feed?.offsetHeight&&feed.querySelector('li')?.offsetHeight){
     window.firstBoard48=feed.innerText
     if(/Drużyna Przyjaciół|Friends United/i.test(window.firstBoard48))return
    }
    requestAnimationFrame(inspect)
   }
   requestAnimationFrame(inspect)
  })
  await go('retire');await p.locator('[data-id=bye48]').scrollIntoViewIfNeeded();await shot('pozegnanie');await p.locator('[data-id=bye48]').tap()
  const frame=await (await p.waitForSelector('#arena:not([hidden])')).contentFrame()
  await frame.waitForFunction(()=>/Drużyna Przyjaciół|Friends United/i.test(window.firstBoard48))
  await shot('mecz')
  for(let i=0;i<2&&await frame.locator('#feed').isVisible();i++){
   await frame.evaluate(()=>document.querySelector('#go').click())
   await p.waitForTimeout(700)
  }
  await frame.waitForSelector('#feed',{state:'hidden'})
  await frame.locator('canvas:visible').first().waitFor()
  assert.deepEqual(errors,[]);await shot('akcja')
  const seed=(await state()).byeSeed48;assert.ok(seed!=null)
  await p.evaluate(seed=>{const f=document.querySelector('iframe');window.dispatchEvent(new MessageEvent('message',{source:f.contentWindow,origin:location.origin,data:{otReport:{seed,score:[3,2],goals:2,assists:1,rating:9.1,minutes:90,actions:[],timeline:[]}}}))},seed)
  await p.locator('.bye48').waitFor();const s=await state();assert.deepEqual(s.bye48.score,[3,2]);assert.equal(s.goals,c.goals);assert.equal(s.played,c.played);await shot('po-pozegnaniu')
  assert.equal(await p.locator('[data-id=bye48]').count(),0);await x.close()
 }
 const sizes=[[390,844,'pl'],[320,568,'en']]
 try{await Promise.all([...sizes.map(run),...sizes.map(more)]);assert.deepEqual(errors,[]);console.log('PASS release48')}finally{await b.close()}
})().catch(e=>{console.error(e);process.exit(1)})
