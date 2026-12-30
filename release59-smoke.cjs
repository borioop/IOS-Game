// v59: every main page and a match on four tablets, standing and lying.
// node release59-smoke.cjs [folder for pictures] [sizes, e.g. 744x1133,1180x820]
const {chromium}=require('./polish67.cjs'),assert=require('node:assert/strict'),fs=require('node:fs')
;(async()=>{
 const dir=process.argv[2],exe=process.env.CHROMIUM||(fs.existsSync('/usr/bin/chromium')?'/usr/bin/chromium':undefined)
 // The second career: since the new countries the first one watches this match from the stands.
 const {career35,players35}=await import('./bot35.mjs'),{c:base}=career35(players35.good,2,1),report=structuredClone(base.report)
 Object.assign(base,{event:false,energy:80,stage:'hub'});delete base.report;delete base.seed;delete base.badgeNotice;delete base.scenes52
 const b=await chromium.launch(exe?{executablePath:exe}:{}),errors=[]
 // Two tablets side by side: with four matches at once a slow machine missed the match centre.
 const sizes=[[744,1133,'pl'],[1024,1366,'en'],[1180,820,'pl'],[1376,1032,'en']].filter(x=>!process.argv[3]||process.argv[3].includes(x[0]+'x'+x[1]))
 const one=async([w,h,lang])=>{
  const x=await b.newContext({locale:lang==='en'?'en-GB':'pl-PL',viewport:{width:w,height:h},hasTouch:true,isMobile:true,deviceScaleFactor:1}),p=await x.newPage(),size=w+'×'+h
  p.on('pageerror',e=>errors.push(size+' '+e));p.setDefaultTimeout(25000)
  await p.route('http://game.test/**',r=>r.fulfill({path:'career.html',contentType:'text/html'}))
  const open=async c=>{await p.goto('http://game.test/');await p.evaluate(([c,l])=>{localStorage.clear();localStorage['ot.szatnia.1.1']=JSON.stringify(c);localStorage['ot.lang']=JSON.stringify(l)},[c,lang]);await p.reload();await p.waitForSelector('header .logo')}
  const shot=n=>dir&&p.screenshot({path:dir+'/'+n+'-'+w+'.png'})
  const look=async(name,columns)=>{
   await p.waitForTimeout(250);await shot(name)
   const r=await p.evaluate(()=>{
    const seen=e=>e.offsetParent&&e.getBoundingClientRect().width>0
    return {wide:document.documentElement.scrollWidth-innerWidth,
     // Nothing sticks out of the page, unless it sits in a strip that slides.
     out:[...document.querySelectorAll('main button,main h2,main h3,main p')].filter(e=>seen(e)&&!e.closest('.rail,.jump33,.shelf,.strip')&&(e.getBoundingClientRect().right>innerWidth+1||e.getBoundingClientRect().left<-1)).map(e=>e.textContent.slice(0,30)),
     small:[...document.querySelectorAll('main button')].filter(e=>seen(e)&&e.getBoundingClientRect().height<40).map(e=>e.textContent.slice(0,30)),
     columns:new Set([...document.querySelectorAll('main>section>*,.part33>*')].filter(seen).map(e=>Math.round(e.getBoundingClientRect().left/40))).size}
   })
   assert.ok(r.wide<=0,size+' '+name+' wider by '+r.wide);assert.deepEqual(r.out,[],size+' '+name);assert.deepEqual(r.small,[],size+' '+name)
   if(columns)assert.ok(r.columns>=columns,size+' '+name+' columns '+r.columns)
  }
  await open({...structuredClone(base),report,stage:'report'});await look('raport',2)
  // The news of the summer comes first, once a year.
  await open(base);if(base.world.saga40?.show){await look('lato');await p.tap('[data-id=summer40]')}
  await p.waitForSelector('.home .primary');await look('szatnia')
  // The match button is on the screen without scrolling, and the shirt next to or above it.
  const [play,shirt,bar]=await Promise.all(['.home .primary','.home .locker','main>nav'].map(s=>p.locator(s).first().boundingBox()))
  assert.ok(play.y+play.height<=bar.y+1,size+' play '+JSON.stringify([play,bar]));assert.ok(shirt.width>300&&shirt.height>250,size+' shirt '+JSON.stringify(shirt))
  if(w>h)assert.ok(shirt.x+shirt.width<=play.x+1,size+' side by side')
  for(const [id,columns] of [['club',0],['train',2],['shop',0],['profile',2]]){await p.tap('nav [data-id='+id+']');await look(id,columns)}
  await p.tap('nav [data-id=home]');await p.locator('.home .primary').first().tap();await look('plakat')
  await p.locator('main .primary').first().tap()
  const f=await (await p.waitForSelector('#arena:not([hidden])',{timeout:25000})).contentFrame();await f.waitForSelector('#feed .team28',{timeout:25000})
  const box=await p.locator('#arena').boundingBox();assert.deepEqual([box.width,box.height],[w,h],size+' the pitch fills the screen')
  await p.waitForTimeout(500);await shot('mecz')
  assert.ok(await f.evaluate(()=>[...document.querySelectorAll('#feed .clock,#feed #conditions')].every(e=>{const r=e.getBoundingClientRect();return r.left>=0&&r.right<=innerWidth+1})),size+' match centre')
  await x.close()
 }
 for(let i=0;i<sizes.length;i+=2)await Promise.all(sizes.slice(i,i+2).map(one))
 await b.close();assert.deepEqual(errors,[]);console.log('v59 smoke ok')
})().catch(e=>{console.error(e);process.exit(1)})
