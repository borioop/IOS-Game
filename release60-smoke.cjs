// v60: focus on the title of a new page, text size and contrast from the phone, the medal bar.
const {chromium}=require('./polish67.cjs'),assert=require('node:assert/strict'),fs=require('node:fs')
;(async()=>{
 const dir=process.argv[2],exe=process.env.CHROMIUM||(fs.existsSync('/usr/bin/chromium')?'/usr/bin/chromium':undefined)
 const {career35,players35}=await import('./bot35.mjs'),{c:base}=career35(players35.good,1,1)
 Object.assign(base,{event:false,energy:80,stage:'hub',cash:234567,badgeNotice:['Ukończ testy na trzy gwiazdki']});for(const k of ['report','seed','scenes52','story'])delete base[k];delete base.world.saga40?.show
 const b=await chromium.launch(exe?{executablePath:exe}:{}),errors=[]
 for(const [w,h,lang,contrast] of [[320,568,'pl','no-preference'],[390,844,'en','more'],[820,1180,'pl','no-preference']]){
  const x=await b.newContext({locale:lang==='en'?'en-GB':'pl-PL',viewport:{width:w,height:h},hasTouch:true,isMobile:true,contrast}),p=await x.newPage(),size=lang+w
  p.on('pageerror',e=>errors.push(size+' '+e));p.setDefaultTimeout(7000)
  await p.route('http://game.test/**',r=>r.fulfill({path:'career.html',contentType:'text/html'}))
  await p.goto('http://game.test/');await p.evaluate(([c,l])=>{localStorage.clear();localStorage['ot.szatnia.1.1']=JSON.stringify(c);localStorage['ot.lang']=JSON.stringify(l)},[base,lang]);await p.reload()
  // The medal is one whole bar in the middle, on a phone and on a tablet.
  await p.waitForSelector('.rewardToast');await p.waitForTimeout(900);const toast=await p.locator('.rewardToast').boundingBox()
  if(dir)await p.screenshot({path:dir+'/medal-'+size+'.png'})
  assert.ok(Math.abs(toast.width-Math.min(w*.92,410))<2&&Math.abs(toast.x+toast.width/2-w/2)<2,size+' '+JSON.stringify(toast))
  assert.equal(await p.evaluate(()=>document.body.classList.contains('contrast44')),contrast==='more',size+' contrast')
  for(const id of ['club','train','shop','profile']){
   await p.tap('nav [data-id='+id+']')
   const at=await p.evaluate(()=>{const e=document.activeElement;return{heading:/^H\d$/.test(e.tagName)||e.getAttribute('role')==='heading',y:scrollY,line:getComputedStyle(e).outlineStyle}})
   assert.deepEqual(at,{heading:true,y:0,line:'none'},size+' '+id)
  }
  // Every button says something, and nothing spells an arrow.
  const mute=await p.evaluate(()=>[...document.querySelectorAll('main button')].filter(e=>e.offsetParent&&!(e.getAttribute('aria-label')||e.textContent).trim()).map(e=>e.outerHTML.slice(0,90)))
  assert.deepEqual(mute,[],size)
  assert.doesNotMatch(await p.locator('main').ariaSnapshot(),/➜|＋/)
  // The player's own choice wins over the phone.
  await p.tap('header [data-id=settings]');await p.tap('[data-id=contrast44]');assert.equal(await p.evaluate(()=>document.body.classList.contains('contrast44')),contrast!=='more',size+' choice')
  await x.close()
 }
 await b.close();assert.deepEqual(errors,[]);console.log('v60 smoke ok')
})().catch(e=>{console.error(e);process.exit(1)})
