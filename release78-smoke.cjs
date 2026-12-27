// v78, v82: Spanish, Brazilian Portuguese, German, French, Italian, Dutch, Turkish and Indonesian. The game starts in the
// language of the phone, every tab fits a narrow screen without a Polish or an English
// word, the list in Settings changes the language at once, the match speaks it too.
// node release78-smoke.cjs [folder for screenshots]
const {chromium,devices}=require('playwright'),assert=require('node:assert/strict'),fs=require('node:fs')
;(async()=>{
 const {rookie,sign,settle}=await import('./career.mjs'),{set44,say44,langs78}=await import('./lang44.mjs')
 const dir=process.argv[2],exe=process.env.CHROMIUM||(fs.existsSync('/usr/bin/chromium')?'/usr/bin/chromium':undefined)
 const b=await chromium.launch(exe?{executablePath:exe}:{}),errors=[]
 const c=Object.assign(rookie('Maj Gol','Napastnik',9),{trial:4,stage:'offer',nationality:0,tests:[]});sign(c,0);c.event=false;c.energy=90;c.cash=12500
 settle(c,{seed:5,score:[2,1],goals:2,assists:0,success:5,rating:8.1,passes:5,completedPasses:4,shots:4,onTarget:3,wonDuels:1,duels:1,minutes:90,energyUsed:20,actions:[],timeline:[]});c.stage='hub';c.event=false;c.story=null;delete c.report
 const tap=(p,id)=>p.$eval('[data-id="'+id+'"]',e=>e.click())
 // What the dictionary could not say, one line of navigation that is cut, a sideways scroll.
 // The light that runs over the match button ends outside it, so there only the words count.
 const look=p=>p.evaluate(()=>({
  lost:[...window.left78],wide:document.documentElement.scrollWidth>innerWidth,
  cut:[...document.querySelectorAll('nav button,.todo51 strong,.todo51 small,.gauges67 strong,.gauges67 small,button.primary')].filter(e=>{if(!e.getClientRects().length)return false;if(!e.matches('button.primary'))return e.scrollWidth>e.clientWidth+1;const t=document.createRange(),r=e.getBoundingClientRect();t.selectNodeContents(e);return [...t.getClientRects()].some(q=>q.left<r.left-1||q.right>r.right+1)}).map(e=>e.textContent.trim())
 }))
 const phones={es:'es-MX',pt:'pt-BR',de:'de-AT',fr:'fr-CA',it:'it-IT',nl:'nl-BE',tr:'tr-TR',id:'id-ID'}
 const one=async([k,locale],i)=>{
  const x=await b.newContext({...devices['iPhone 13'],locale,viewport:i%2?{width:320,height:568}:{width:375,height:667},deviceScaleFactor:dir?2:1}),p=await x.newPage()
  p.setDefaultTimeout(20000);p.on('pageerror',e=>errors.push(k+' '+e.message))
  await p.addInitScript(()=>{window.left78=new Set();window.miss44=(t,lost)=>{for(const w of lost)if(/^\p{Ll}{3,}$/u.test(w)&&t.includes(w))window.left78.add(w+' < '+t.slice(0,90))}})
  await p.route('http://game.test/**',r=>r.fulfill({path:'career.html',contentType:'text/html'}));await p.goto('http://game.test/')
  const low=t=>t.toLocaleLowerCase(k),said=t=>{set44(k,'EUR');return low(say44(t))},text=async()=>(await p.locator('body').innerText()).toLocaleLowerCase(await p.evaluate(()=>document.documentElement.lang))
  assert.equal(await p.evaluate(()=>document.documentElement.lang.slice(0,2)),k)
  assert.ok((await text()).includes(said('Rozpocznij karierę')),k+' first screen');if(dir)await p.screenshot({path:dir+'/'+k+'-1.png'})
  await tap(p,'new');await p.waitForSelector('[name=name]');const made=await look(p);assert.deepEqual([made.lost,made.wide],[[],false],k+' creator');if(dir)await p.screenshot({path:dir+'/'+k+'-2.png',fullPage:true})
  await p.evaluate(c=>{localStorage.clear();localStorage.setItem('ot.szatnia.1.1',JSON.stringify(c))},c);await p.reload()
  assert.equal(await p.evaluate(()=>document.documentElement.lang.slice(0,2)),k)
  for(const id of ['home','club','league','train','shop','profile','settings']){
   if(id!=='league')await tap(p,id);else if(await p.locator('[data-id=league]').count())await tap(p,'league');else continue
   await p.waitForTimeout(80);const at=await look(p);assert.deepEqual(at,{lost:[],wide:false,cut:[]},k+' '+id);if(dir)await p.screenshot({path:dir+'/'+k+'-'+id+'.png'})
  }
  assert.ok((await text()).includes(said('Ustawienia')))
  // The list has seven languages under their own names; a change is visible at once and stays.
  await p.tap('.picker:has(+.tongue78)');assert.deepEqual(await p.locator('.choices button').allInnerTexts(),langs78.map(l=>l[1]))
  if(dir)await p.screenshot({path:dir+'/'+k+'-lista.png'})
  await p.tap('.choices button:text-is("Polski")');assert.match(await text(),/ustawienia/);assert.equal(await p.evaluate(()=>document.documentElement.lang),'pl')
  await p.tap('.picker:has(+.tongue78)');await p.tap('.choices button:text-is("'+langs78.find(l=>l[0]===k)[1]+'")');await p.reload()
  assert.equal(await p.evaluate(()=>document.documentElement.lang.slice(0,2)),k)
  assert.doesNotMatch(await p.evaluate(()=>localStorage.getItem('ot.szatnia.1.1')),/Delantero|Atacante|Stürmer|Attaquant|Attaccante/)
  // The match: the page in the frame, its commentary and the hint over the pitch.
  await tap(p,'home');await tap(p,'play');await tap(p,'kickoff')
  const f=await(await p.waitForSelector('#arena')).contentFrame();await f.waitForFunction(()=>document.querySelector('#feed')?.innerText.length>60)
  await p.waitForTimeout(700);assert.equal(await f.evaluate(()=>document.documentElement.lang.slice(0,2)),k)
  const feed=await f.evaluate(()=>document.querySelector('#feed').innerText);assert.doesNotMatch(feed,/\b(się|mecz|minuta|sędzia|zaczyna|gospodarze|pressing trwa)\b/i,k+' '+feed.slice(0,200))
  if(dir)await p.screenshot({path:dir+'/'+k+'-mecz.png'});await x.close()
 }
 try{
  const jobs=Object.entries(phones).entries();await Promise.all([0,1,2].map(async()=>{for(const [i,j] of jobs)await one(j,i)}))
  assert.deepEqual(errors,[]);console.log('v78 smoke ok')
 }catch(e){console.error(e.message.slice(0,1500));process.exitCode=1}finally{await b.close()}
})()
