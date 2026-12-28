// v44: English, four currencies and help for the eyes, in a real browser.
// node release44-smoke.cjs [folder for screenshots]
const {chromium}=require('./polish67.cjs'),assert=require('node:assert/strict'),fs=require('node:fs')
;(async()=>{
 const {rookie,sign}=await import('./career.mjs')
 const dir=process.argv[2],exe=process.env.CHROMIUM||(fs.existsSync('/usr/bin/chromium')?'/usr/bin/chromium':undefined)
 const b=await chromium.launch(exe?{executablePath:exe}:{}),errors=[]
 const c=Object.assign(rookie('Maj Gol','Napastnik',9),{trial:4,stage:'offer',nationality:0,tests:[]});sign(c,0);c.event=false;c.energy=90;c.cash=125;c.previewSeed=77
 const open=async(locale,width=390,height=844,set={})=>{
  const p=await(await b.newContext({locale,viewport:{width,height},screen:{width,height},hasTouch:true,isMobile:true,deviceScaleFactor:1})).newPage()
  p.on('pageerror',e=>errors.push(e.message));p.setDefaultTimeout(20000)
  await p.addInitScript(()=>{window.left44=new Set();window.miss44=(t,lost)=>{for(const w of lost)if(/^\p{Ll}{3,}$/u.test(w)&&t.includes(w)&&!['mln','tys'].includes(w))window.left44.add(w+' < '+t.slice(0,90))}})
  await p.route('http://game.test/**',r=>r.fulfill({path:'career.html',contentType:'text/html'}))
  await p.goto('http://game.test/')
  await p.evaluate(([c,set])=>{localStorage.clear();localStorage.setItem('ot.szatnia.1.1',JSON.stringify(c));for(const k in set)localStorage.setItem('ot.'+k,JSON.stringify(set[k]))},[c,set])
  await p.reload();return p
 }
 const tap=(p,id)=>p.$eval('[data-id="'+id+'"]',e=>e.click())
 const text=p=>p.locator('body').innerText()
 const names={en:'English',pl:'Polski'},speak=async(p,k)=>{await p.tap('.picker:has(+.tongue78)');await p.tap('.choices button:text-is("'+names[k]+'")')}
 const wide=p=>p.evaluate(()=>document.documentElement.scrollWidth-document.documentElement.clientWidth)
 const shot=async(p,name)=>{if(dir)await p.screenshot({path:dir+'/'+name+'.png'})}
 // Every page weighs 56 MB, so three jobs run at a time.
 const jobs=[
  // 1. The first launch follows the phone.
  ...[['pl-PL',/zagraj mecz|graj/i,'12 500 zł','pl'],['en-GB',/play the match/i,'£2,500','en'],['en-US',/play the match/i,'$3,125','en'],['de-DE',/spielen/i,'3.125 €','de'],['ja-JP',/play the match/i,'€3,125','en']].map(([locale,word,cash,lang])=>async()=>{
   const p=await open(locale)
   assert.match(await text(p),word);assert.equal((await p.locator('.cash').innerText()).replace(/\s/g,' '),cash)
   assert.equal(await p.evaluate(()=>document.documentElement.lang),lang)
   assert.ok((await text(p)).toUpperCase().includes('MAJ GOL'),'the name of the player is not translated')
   await p.context().close()
  }),
  // 2. Every tab in English, at both widths, without leftovers and without a sideways scroll.
  ...[[390,844],[320,568]].map(([w,h])=>async()=>{
   const p=await open('en-GB',w,h)
   for(const id of ['club','league','train','shop','profile','settings','home','play']){
    await tap(p,id);await p.waitForTimeout(60);assert.ok(await wide(p)<=0,id+' '+w);await shot(p,id+w)
    assert.doesNotMatch(await text(p),/\b(się|mecz|mecze|sezon|drużyna|kolejka|umowa|trener|kibice)\b/i,id)
   }
   assert.deepEqual(await p.evaluate(()=>[...window.left44]),[])
   const jump=async()=>p.evaluate(()=>[...document.querySelectorAll('.jump33 button')].filter(e=>e.scrollWidth>e.clientWidth+1).map(e=>e.textContent))
   await tap(p,'club');assert.deepEqual(await jump(),[])
   await p.context().close()
  }),
  // 3. The switch works at once, both ways, and the save stays Polish.
  async()=>{
   const p=await open('en-GB'),saved=()=>p.evaluate(()=>localStorage.getItem('ot.szatnia.1.1'))
   await tap(p,'settings');await shot(p,'settings')
   assert.equal(await p.locator('[data-id=langen]').count(),0)
   assert.equal(await p.locator('.tongue78').inputValue(),'en')
   await speak(p,'pl');assert.match(await text(p),/Większe litery/)
   assert.equal(await p.locator('[data-id=coin44GBP]').getAttribute('aria-pressed'),'false')
   await tap(p,'coin44EUR');await tap(p,'home');assert.equal((await p.locator('.cash').innerText()).replace(/\s/g,' '),'3125 €')
   await p.reload();assert.match(await text(p),/€/);assert.doesNotMatch(await text(p),/Play the match/i)
   await tap(p,'settings');await speak(p,'en');await tap(p,'club');assert.match(await text(p),/Targets and bonuses/i)
   assert.doesNotMatch(await saved(),/League|Forward|Round/)
   assert.ok(JSON.parse(await saved()).role==='Napastnik')
   await p.context().close()
  },
  // 4. Larger letters, stronger contrast, and back again.
  ...[[390,844],[844,390]].map(([w,h])=>async()=>{
   const p=await open('pl-PL',w,h);await tap(p,'settings')
   const look=()=>p.evaluate(()=>({width:document.documentElement.clientWidth,pale:getComputedStyle(document.querySelector('.save361 em')).color}))
   const before=await look()
   await tap(p,'big44');await tap(p,'contrast44');await p.waitForTimeout(150)
   const after=await look();assert.equal(after.width,Math.round(w/1.2));assert.equal(after.pale,'rgb(255, 255, 255)')
   assert.notEqual(before.pale,after.pale)
   for(const id of ['club','train','shop','profile','home','play']){await tap(p,id);await p.waitForTimeout(60);assert.ok(await wide(p)<=0,'large '+id);await shot(p,'large-'+id+w)}
   const kick=await p.locator('[data-id=kickoff]').boundingBox();assert.ok(kick.y+kick.height<=h/w*after.width+1,'the kick-off stays on the screen')
   await tap(p,'settings');await tap(p,'big44');await tap(p,'contrast44');await p.waitForTimeout(150);assert.deepEqual(await look(),before)
   await p.context().close()
  }),
  // 5. The match speaks the same language, and the teams can be told apart without colour.
  async()=>{
   const p=await open('en-GB',390,844,{colors:true,contrast:true})
   await tap(p,'play');await tap(p,'kickoff')
   const f=await(await p.waitForSelector('#arena')).contentFrame()
   await f.waitForSelector('#feed .team28');await f.waitForFunction(()=>/referee|starts|begins/i.test(document.querySelector('#feed').innerText))
   const said=await f.evaluate(()=>document.querySelector('#feed').innerText);assert.match(said,/Live/i);assert.match(said,/Intensity/i)
   assert.match(await f.evaluate(()=>getComputedStyle(document.querySelector('#act31'),'::after').content),/Tap to (skip|speed up)|none/)
   const kit=await f.evaluate(()=>[window.otCareer.clear44,window.otCareer.kit.home,window.otCareer.kit.away]);const {ratio44}=await import('./ease44.mjs')
   assert.equal(kit[0],true);assert.ok(ratio44(kit[1],kit[2])>=3);await shot(p,'match')
   await p.context().close()
  }
 ]
 try{
 await Promise.all([0,1,2].map(async()=>{while(jobs.length)await jobs.shift()()}))
 assert.deepEqual(errors,[])
 console.log('v44 languages, currencies and help for the eyes: ok')
 }finally{await b.close()}
})().catch(e=>{console.error(e);process.exit(1)})
