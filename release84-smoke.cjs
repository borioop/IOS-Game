// v84: the match for the third place and the cups without extra time go straight to penalties,
// and a tournament of several countries names all its hosts.
const {chromium,devices}=require('./polish67.cjs'),assert=require('node:assert/strict'),fs=require('node:fs')
;(async()=>{
 const {rookie,sign,settle,setup}=await import('./career.mjs')
 const dir=process.argv[2],exe=process.env.CHROMIUM||(fs.existsSync('/usr/bin/chromium')?'/usr/bin/chromium':undefined)
 const b=await chromium.launch(exe?{executablePath:exe}:{}),errors=[]
 const made=()=>{const c=Object.assign(rookie('Jan Lis','Napastnik',9),{trial:4,stage:'offer',nationality:0,tests:[]});sign(c,0);c.event=false;c.energy=90;c.ties=[80,70,50,0,0]
  c.shop={wear:6,pairs:{6:{left:5},1:{left:9}},life:{},staff:{},deals:{}};return c}
 const tie=async([width,height,kick])=>{
  const c=made();c.seed=1234;const config={...setup(c),limit:2,tie47:{first:[0,0],legs:false,short:true},muted:true,joy39:undefined}
  const x=await b.newContext({...devices['iPhone 13'],viewport:{width,height},deviceScaleFactor:dir?2:1}),p=await x.newPage(),name=kick+width
  p.on('pageerror',e=>errors.push(e.message))
  await p.addInitScript(config=>{window.otCareer=config;window.reports=[];addEventListener('message',e=>{if(e.data?.otReport)reports.push(e.data.otReport)})},config)
  await p.route('http://game.test/**',r=>r.fulfill({path:'one-touch.html',contentType:'text/html'}))
  await p.goto('http://game.test/?debug')
  const seen={}
  for(let i=0;i<60&&!(await p.evaluate(()=>reports.length));i++){
   const t=await p.evaluate(()=>{const feed=document.querySelector('#feed')
    if(!feed.hidden){feed.dispatchEvent(new PointerEvent('pointerdown',{bubbles:true}));const texts=[...feed.querySelectorAll('li')].map(l=>l.textContent)
     return {feed:true,texts,clock:document.querySelector('.result28 small')?.textContent,spots:document.querySelectorAll('#pens47 i[class]').length,go:document.querySelector('#go').textContent}}
    return {pen:!!game.state.pen47,extra:!!game.state.extra47}})
   if(t.feed){
    if(t.texts.some(l=>/dogrywkę/.test(l))&&!seen.extra){seen.extra=t;if(dir)await p.screenshot({path:dir+'/extra-'+name+'.png'})}
    if(t.spots&&!seen.before){seen.before=t;if(dir)await p.screenshot({path:dir+'/before-'+name+'.png'})}
    if(/Podsumowanie/.test(t.go)){seen.end=t;if(dir)await p.screenshot({path:dir+'/end-'+name+'.png'})}
    assert.ok(await p.evaluate(()=>document.documentElement.scrollWidth<=innerWidth))
    await p.evaluate(()=>document.querySelector('#go').click());continue
   }
   if(t.pen){
    assert.match(await p.locator('header b').textContent(),/Karne/);if(dir){await p.waitForTimeout(300);await p.screenshot({path:dir+'/kick-'+name+'.png'})}
    await p.evaluate(ok=>{const s=game.state;s.phase='end';s.message=ok?'Gol z karnego!':'Obok bramki';s.last=s.hero;if(ok){s.finish='Gol z karnego!';s.score[0]++}},kick==='gol')
    // v89: the board of a scored kick and the bar above it count the shoot-out, not the match.
    if(kick==='gol'){const [ours,theirs]=await p.evaluate(()=>game.state.pen47.tally);await p.waitForFunction(t=>document.querySelector('header b').textContent.includes(t),(ours+1)+' – '+theirs)}
   }else await p.evaluate(()=>{const s=game.state;s.score=[1,1];s.phase='end';s.message='Obok bramki';s.chainNext=false;s.followUp=null;s.tick=Math.max(s.tick||0,s.extra47?s.clock.first+s.clock.second+119:s.clock.first+s.clock.second+89)})
   await p.evaluate(()=>document.querySelector('#next').click())
  }
  const r=await p.evaluate(()=>reports[0])
  assert.ok(!seen.extra,'no extra time');assert.ok(!r.extra47);assert.equal(r.minutes,90)
  assert.ok(seen.before.spots>=4);assert.match(seen.before.clock,/^Karne \d – \d$/)
  assert.equal(r.pens47.kick,kick==='gol');assert.notEqual(r.pens47.tally[0],r.pens47.tally[1]);assert.deepEqual(r.score,[1,1]);assert.equal(r.goals,0)
  assert.ok(!seen.end.texts.some(l=>/^1[0-2]\d/.test(l)),'nothing happens after the ninetieth minute: '+seen.end.texts.join(' | '));assert.match(seen.end.texts.at(-1),/^90.*Koniec meczu po rzutach karnych/);await x.close()
 }

 // The chapter of the national team: the three hosts of Africa in 2027 and the four of Europe in 2028.
 const hosts=async([lang,width,want])=>{
  const c=Object.assign(rookie('Jan Lis','Napastnik',9),{trial:4,stage:'offer',nationality:(await import('./world.mjs')).nations.indexOf(want[0]),tests:[]});sign(c,0);c.event=false
  const x=await b.newContext({...devices['iPhone 13'],viewport:{width,height:844},deviceScaleFactor:dir?2:1}),p=await x.newPage();p.on('pageerror',e=>errors.push(e.message))
  await p.route('http://game.test/**',r=>r.fulfill({path:'career.html',contentType:'text/html'}))
  await p.goto('http://game.test/');await p.evaluate(([c,lang])=>{localStorage.clear();localStorage.setItem('ot.lang',JSON.stringify(lang));localStorage.setItem('ot.szatnia.1.1',JSON.stringify(c))},[c,lang]);await p.reload()
  await p.locator('nav [data-id=club]').click()
  const texts=await p.evaluate(()=>[...document.querySelectorAll('.cup83 small')].map(e=>e.textContent));assert.ok(texts.some(t=>t===want[1]),texts.join(' | '))
  assert.ok(await p.evaluate(()=>document.documentElement.scrollWidth<=innerWidth));if(dir){await p.locator('.cup83').first().scrollIntoViewIfNeeded();await p.screenshot({path:dir+'/hosts-'+lang+width+'.png'})}
  await x.close()
 }
 await Promise.all([tie([390,844,'gol']),tie([320,640,'pudlo']),hosts(['pl',390,['Senegal','Gospodarze turnieju · Kenia · Tanzania · Uganda']]),hosts(['en',320,['Polska','Tournament hosts · England · Scotland · Wales · Ireland']])])
 await b.close();assert.deepEqual(errors,[]);console.log('Release 84 OK')
})().catch(e=>{console.error(e);process.exit(1)})
