// v77: the second leg of a European tie shows the result of the first one, on the
// screen before the match and next to the score during it, each number on the side
// of today's club. A ball struck at the goal that a partner takes clean and puts in
// is an assist and a pass in the report.
const {chromium,devices}=require('./polish67.cjs'),assert=require('node:assert/strict'),fs=require('node:fs')
;(async()=>{
 const {rookie,sign,settle,resume,absent,skip,setup}=await import('./career.mjs'),{upcoming,accept}=await import('./world.mjs'),{chooseStory}=await import('./stories.mjs')
 const dir=process.argv[2],exe=process.env.CHROMIUM||(fs.existsSync('/usr/bin/chromium')?'/usr/bin/chromium':undefined)
 const c=Object.assign(rookie('Jan Lis','Napastnik',9),{trial:4,stage:'offer',nationality:0});sign(c,0);c.event=false
 for(let n=1;n<400;n++){
  if(c.world.market){const p=c.world.power,best=c.world.market.offers.map((o,i)=>[i,p[o.id]]).sort((a,b)=>b[1]-a[1])[0];if(best&&best[1]>p[c.world.me])accept(c,best[0])}
  if(c.world.end||!upcoming(c)){resume(c);continue}
  if(absent(c)){skip(c);if(c.world.end)resume(c);continue}
  if(/rewanż/.test(upcoming(c).stage))break
  c.seed=n;c.ability.fill(95);c.energy=100;c.ties=[90,90,90,c.ties[3],c.ties[4]]
  settle(c,{seed:n,success:7,goals:3,assists:1,score:[4,1],rating:9.4,energyUsed:10,shots:4,minutes:90,passes:4,completedPasses:4,actions:[],timeline:[]})
  if(c.story!=null&&!chooseStory(c,0))chooseStory(c,1)
  resume(c)
 }
 const f=upcoming(c);assert.match(f.stage,/rewanż/);assert.deepEqual(setup(structuredClone(c)).tie47,{first:[4,1],legs:true})
 // The same tie with the return away from home.
 const out=structuredClone(c),t=upcoming(out).t;t.pairs=t.pairs.map(([a,b])=>[b,a]);t.first=t.first.map(([a,b,x,y,...r])=>[b,a,y,x,...r]);assert.equal(upcoming(out).home,false)
 const b=await chromium.launch(exe?{executablePath:exe}:{}),errors=[]
 const open=async(width,height,lang='pl')=>{const x=await b.newContext({...devices['iPhone 13'],locale:'pl-PL',viewport:{width,height},deviceScaleFactor:dir?2:1}),p=await x.newPage();p.setDefaultTimeout(9000);p.setDefaultNavigationTimeout(40000);p.on('pageerror',e=>errors.push(e.message));return p}
 const wide=p=>p.evaluate(()=>document.documentElement.scrollWidth<=innerWidth)
 const before=async([width,height,lang,away])=>{
  const p=await open(width,height),o=structuredClone(away?out:c);o.stage='hub';delete o.story;delete o.report
  await p.route('http://game.test/**',r=>r.fulfill({path:'career.html',contentType:'text/html'}));await p.goto('http://game.test/')
  await p.evaluate(([c,lang])=>{localStorage.clear();localStorage.setItem('ot.lang',JSON.stringify(lang));localStorage.setItem('ot.szatnia.1.1',JSON.stringify(c))},[o,lang]);await p.reload()
  if(await p.locator('[data-id=summer40]').count())await p.tap('[data-id=summer40]')
  await p.tap('[data-id=play]',{timeout:5000});const row=p.locator('.leg77 .versus361').first();await row.waitFor().catch(async e=>{throw Error((await p.locator('main').innerText()).slice(0,300)+' '+e.message)})
  assert.deepEqual((await row.innerText()).split(/\s*\n\s*/).map(s=>s.toLowerCase()),away?['1',lang==='en'?'first leg result':'wynik pierwszego meczu','4']:['4',lang==='en'?'first leg result':'wynik pierwszego meczu','1'])
  assert.ok(await wide(p));assert.ok(await row.evaluate(e=>[...e.children].every(x=>x.scrollWidth<=x.clientWidth+1)))
  const name=(away?'wyjazd-':'dom-')+lang+width
  if(dir)await p.screenshot({path:dir+'/przed-'+name+'.png'})
  // On through the whistle: the board of the match speaks the same language.
  await p.locator('[data-id=kickoff]').tap()
  let m;for(let i=0;i<60&&!m;i++){await p.waitForTimeout(150);for(const x of p.frames())if(x!==p.mainFrame()&&await x.evaluate(()=>!!document.querySelector('#leg77 strong,#feed .leg77 strong')).catch(()=>false))m=x}
  assert.ok(m,'the match opened');await p.waitForTimeout(400)
  const at=await m.evaluate(()=>{const e=document.querySelector('#feed').hidden?document.querySelector('#leg77'):document.querySelector('#feed .leg77');return [e.querySelector('i').textContent,e.querySelector('strong').textContent]})
  assert.deepEqual(at,[lang==='en'?'First leg':'Pierwszy mecz',away?'1 – 4':'4 – 1'])
  if(dir)await p.screenshot({path:dir+'/start-'+name+'.png'});await p.context().close()
 }
 const during=async([width,height,away])=>{
  const o={...(away?out:c),seed:1234}
  const config={...setup(structuredClone(o)),limit:3,muted:true,joy39:undefined},p=await open(width,height)
  await p.addInitScript(config=>{window.otCareer=config},config)
  await p.route('http://game.test/**',r=>r.fulfill({path:'one-touch.html',contentType:'text/html'}));await p.goto('http://game.test/?debug')
  const want=(away?'1 – 4':'4 – 1'),name=(away?'wyjazd-':'dom-')+width
  const feed=async tag=>{
   if(await p.evaluate(()=>document.querySelector('#feed').hidden))return false
   assert.equal(await p.locator('#feed .leg77 strong').textContent(),want);assert.equal(await p.locator('#feed .leg77 i').textContent(),'Pierwszy mecz')
   if(dir)await p.screenshot({path:dir+'/tablica-'+name+'.png'})
   await p.evaluate(()=>{document.querySelector('#feed').dispatchEvent(new PointerEvent('pointerdown',{bubbles:true}));document.querySelector('#go').click()});return true}
  for(let i=0;i<5&&await feed();i++);
  await p.waitForFunction(()=>document.querySelector('#leg77 strong')?.textContent)
  assert.equal(await p.locator('#leg77 strong').textContent(),want);assert.ok(await p.locator('#leg77').isVisible())
  const box=await p.locator('#under77').boundingBox();assert.ok(box.x>=0&&box.x+box.width<=width,JSON.stringify(box))
  if(dir){await p.waitForTimeout(300);await p.screenshot({path:dir+'/gra-'+name+'.png'})}
  await p.context().close()
 }
 // The report: the same goal of a partner after a kick at the goal, clean and after a save.
 const credit=async way=>{
  const p=await open(390,844),config={...setup(structuredClone({...c,seed:1234})),limit:1,muted:true,joy39:undefined}
  await p.addInitScript(config=>{window.otCareer=config},config)
  await p.route('http://game.test/**',r=>r.fulfill({path:'one-touch.html',contentType:'text/html'}));await p.goto('http://game.test/?debug')
  for(let i=0;i<5&&!(await p.evaluate(()=>document.querySelector('#feed').hidden));i++)await p.evaluate(()=>{document.querySelector('#feed').dispatchEvent(new PointerEvent('pointerdown',{bubbles:true}));document.querySelector('#go').click()})
  await p.waitForFunction(()=>document.querySelector('#feed').hidden)
  await p.evaluate(way=>{const s=game.state,mate=s.mates.find(m=>!m.gk);delete s.guard53;delete s.initialDuel;s.passOnly=false
   s.events=[{kind:'shot',number:s.hero.number,contact:'plain',origin:{x:0,y:15}},...(way==='save'?[{kind:'save',save:'parry'}]:[]),{kind:'shot',number:mate.number}]
   s.last=mate;s.assist=way==='clean';s.finish='Gol!';s.score=[1,0];s.message='Gol!';s.phase='end';s.chainNext=false;s.followUp=null;s.receiver=null},way)
  await p.evaluate(()=>document.querySelector('#next').click())
  const r=await p.evaluate(()=>({assists:game.report.assists,goals:game.report.goals,passes:game.report.passes,done:game.report.completedPasses,shots:game.report.shots,on:game.report.onTarget,last:game.report.actions.at(-1)}))
  if(way==='clean'){assert.deepEqual([r.assists,r.goals,r.passes,r.done,r.shots],[1,0,1,1,0]);assert.equal(r.last.kind,'pass');assert.equal(r.last.assist,true)}
  else{assert.deepEqual([r.assists,r.goals,r.passes,r.shots,r.on],[0,0,0,1,1]);assert.equal(r.last.kind,'shot')}
  await p.context().close()
 }
 await Promise.all([...[[390,844,'pl',false],[320,568,'en',true]].map(before),...[[390,844,false],[320,568,true],[1024,768,true],[844,390,false]].map(during),credit('clean'),credit('save')])
 assert.deepEqual(errors,[]);await b.close();console.log('release77 ok')
})().catch(e=>{console.error(e);process.exit(1)})
