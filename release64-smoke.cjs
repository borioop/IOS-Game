// v64: the locker shows every open matter at once, trust in two clear ways, the companies in
// the lifestyle, readable style bars and the shop before the App Store answers.
// node release64-smoke.cjs [folder]
const {chromium,devices}=require('playwright'),assert=require('node:assert/strict'),fs=require('node:fs')
;(async()=>{
 const {career35,players35}=await import('./bot35.mjs'),{shopAction,catalog}=await import('./shop.mjs'),{wait62}=await import('./todo51.mjs'),{outing,trainingKey}=await import('./career.mjs')
 const dir=process.argv[2],exe=process.env.CHROMIUM||(fs.existsSync('/usr/bin/chromium')?'/usr/bin/chromium':undefined)
 const base=career35(players35.good,2,1).c
 Object.assign(base,{event:false,stage:'hub',energy:82,cash:90000,ties:[60,62,64,60,60],morale:70,badgeNotice:[],style47:{short:37,finish:12,range:3,dribble:320}})
 for(const k of ['report','seed','story','rondo50','mealAt'])delete base[k];delete base.world.saga40?.show
 Object.assign(base.shop,{deals:{},staff:{},wear:1,pairs:{1:{left:2}},gone62:{physio:1}});delete base.shop.block54
 const deal=()=>catalog(base).flatMap(g=>g.rows).find(r=>/^buyDeal/.test(r.id)&&!r.lock);shopAction(base,deal().id);base.cash=90000
 base.trainingKey=trainingKey(base);base.sessionResult={n:1,score:3,before:40,after:42.1,points:2.1,exercise:1}
 const b=await chromium.launch(exe?{executablePath:exe}:{}),errors=[]
 // A phone whose App Store has not answered yet, with adverts.
 const phone=()=>{const s=window.fake={goods:[],pro:false,wait:[],bought:[]}
  window.webkit={messageHandlers:{phone:{postMessage:async o=>o.do==='store.state'?{goods:s.goods,pro:s.pro,waiting:s.wait}:o.do==='store.buy'?(s.bought.push(o.id),'closed'):true},reward:{postMessage:async m=>m==='watch'?'earned':''}}}}
 await Promise.all([[390,844,'pl'],[320,568,'en'],[820,1180,'pl'],[390,700,'en']].map(async([width,height,lang])=>{
  const x=await b.newContext({...devices['iPhone 13'],locale:'pl-PL',viewport:{width,height},deviceScaleFactor:dir?2:1}),p=await x.newPage(),name=lang+width+'x'+height
  p.setDefaultTimeout(20000);p.on('pageerror',e=>errors.push(name+' '+e.message));await p.addInitScript(phone)
  await p.route('http://game.test/**',r=>r.fulfill({path:'career.html',contentType:'text/html'}))
  const load=async c=>{await p.goto('http://game.test/');await p.evaluate(([c,l])=>{localStorage.clear();localStorage.setItem('ot.lang',JSON.stringify(l));localStorage.setItem('ot.szatnia.1.1',JSON.stringify(c))},[c,lang]);await p.reload();await p.waitForSelector('main>header')}
  const saved=()=>p.evaluate(()=>JSON.parse(localStorage.getItem('ot.szatnia.1.1')))
  const check=async at=>{
   assert.ok(await p.evaluate(()=>document.documentElement.scrollWidth<=innerWidth),name+' '+at)
   if(lang==='en')assert.deepEqual(await p.evaluate(()=>[...document.querySelectorAll('.todo51,.way64,.lead64,.pick64,.bars47,.shop63,.head33,.jump33')].map(e=>e.innerText).filter(t=>/[ąćęłńśźż]/i.test(t))),[],name+' '+at)
  }
  const shot=async(n,full)=>{if(dir)await p.screenshot({path:dir+'/'+n+'-'+name+'.png',fullPage:!!full})}
  // 1–2. The locker: no form or morale, every open matter in sight without sliding.
  await load(base);await p.waitForSelector('main .locker')
  assert.equal(await p.locator('main .fit63').count(),0);assert.doesNotMatch(await p.locator('main .energy').first().innerText(),/forma|morale|form/i)
  const all=await p.locator('.todo51 button').all();assert.ok(all.length>=7,name+' '+all.length)
  for(const w of wait62(base))assert.equal(await p.locator('[data-id=todo51x'+w.id+']').count(),1,w.id)
  assert.equal(await p.locator('[data-id=todo51xgift]').count(),1);assert.equal(await p.locator('[data-id=todo51xtrain].open51').count(),1,'the second training counts')
  for(const el of all){const r=await el.boundingBox();assert.ok(r.x>=0&&r.x+r.width<=width+.5&&r.height>=43.5&&r.width>=64,name+' '+JSON.stringify(r))}
  assert.ok(await p.evaluate(()=>[...document.querySelectorAll('.todo51 button')].every(b=>[...b.children].every(e=>{const o=b.getBoundingClientRect(),i=e.getBoundingClientRect();return !i.width||i.left>=o.left-1&&i.right<=o.right+1}))),name+' cut '+await p.evaluate(()=>[...document.querySelectorAll('.todo51 button')].map(b=>b.innerText+':'+Math.round(b.clientWidth)+'<'+Math.max(...[...b.children].map(e=>Math.round(e.getBoundingClientRect().width))))))
  assert.ok(await p.evaluate(()=>document.querySelector('[data-id=play]').getBoundingClientRect().bottom<=document.querySelector('nav').getBoundingClientRect().top+1),name+' play in reach')
  await check('locker');await shot('szatnia');await p.evaluate(()=>scrollTo(0,9999));await shot('szatnia-dol');await p.evaluate(()=>scrollTo(0,0))
  await p.tap('[data-id=todo51xgift]');await p.waitForTimeout(80);assert.ok(await p.locator('[data-id=gift46]').isVisible());await p.tap('nav [data-id=home]')
  // 3. Trust: two cards of the same build, the person is chosen inside the game.
  await p.tap('[data-id=todo51xties]');await p.waitForTimeout(80)
  assert.equal(await p.locator('.way64').count(),2);assert.equal(await p.locator('.way64 .primary:enabled').count(),2);assert.equal(await p.locator('[data-id^=ring50x]').count(),0)
  await check('trust');await shot('zaufanie')
  const k=outing(base)[1];await p.tap('[data-id=social]');let now=await saved();assert.ok(now.ties[k]>base.ties[k]);assert.equal(await p.locator('.done64').count(),1);await shot('zaufanie-po')
  await p.tap('[data-id=ringGo64]');assert.equal((await saved()).energy,now.energy,'nothing is paid before the choice');assert.equal(await p.locator('.pick64 button').count(),4);await check('ring');await shot('wybor')
  await p.tap('[data-id=ringBack]');assert.ok(await p.locator('.way64').first().isVisible());await p.tap('[data-id=ringGo64]')
  await p.tap('[data-id=ring50x1]');await p.waitForSelector('.ringField50');assert.equal((await saved()).energy,now.energy-15)
  // 4. The companies live in the lifestyle and a purchase stays on the page.
  await load({...base,season:6});await p.tap('nav [data-id=club]');assert.equal(await p.locator('.firm35,[data-id^=w35-firm]').count(),0)
  await p.tap('nav [data-id=shop]');assert.deepEqual(await p.evaluate(()=>[...document.querySelectorAll('.part33')].map(e=>e.id.slice(5))),['mecz','sztab','majatek','firmy','wyglad','sklep'])
  await check('life');await shot('styl',true);await p.locator('.jump33 [data-part=firmy]').tap();await p.waitForTimeout(900);await shot('firmy')
  const firm=p.locator('[data-id^=w35-firm]:enabled').first();await firm.tap();now=await saved();assert.equal(Object.keys(now.firms35||{}).length,1);assert.ok(await p.locator('#part-firmy').count(),'still in the lifestyle')
  // 5. The bars: a level and what is missing to the next one.
  await p.tap('nav [data-id=profile]');await p.locator('.bars47').scrollIntoViewIfNeeded()
  const bars=await p.locator('.bars47>div').allInnerTexts();assert.equal(bars.length,8);assert.match(bars[3].replace(/\s+/g,' '),lang==='pl'?/Poziom 0.*3 \/ 10 do poziomu 1/i:/Level 0.*3 \/ 10 to level 1/i);assert.match(bars[0].replace(/\s+/g,' '),lang==='pl'?/Poziom 2.*7 \/ 40 do poziomu 3/i:/Level 2.*7 \/ 40 to level 3/i)
  await check('bars');await shot('paski')
  // 6. The shop is there before the App Store answers and opens by itself.
  await p.locator('button.cash').tap();await p.waitForSelector('.shop63');assert.equal(await p.locator('.pack63').count(),3);assert.equal(await p.locator('[data-id^=buy63x]:enabled').count(),0)
  const text=await p.locator('.shop63').innerText();if(lang==='pl')assert.ok(['29,99 zł','4,99 zł','14,99 zł'].every(t=>text.includes(t)));else assert.doesNotMatch(text,/\d,99/)
  await check('shop');await shot('sklep',true)
  await p.evaluate(()=>{fake.goods=[['pro','29,99 zł'],['pensje10','4,99 zł'],['pensje40','14,99 zł'],['pensje120','29,99 zł']].map(([i,price])=>({id:'pl.borioop.Szatnia.'+i,price}));Object.defineProperty(document,'hidden',{value:false,configurable:true});document.dispatchEvent(new Event('visibilitychange'))})
  await p.waitForFunction(()=>document.querySelectorAll('[data-id^=buy63x]:not([disabled])').length===4);assert.equal(await p.locator('.soon64').count(),0);await shot('sklep-otwarty',true)
  await p.tap('[data-id=buy63x1]');assert.deepEqual(await p.evaluate(()=>fake.bought),['pl.borioop.Szatnia.pensje10'])
  await x.close()
 }))
 await b.close();assert.deepEqual(errors,[]);console.log('v64: szatnia, zaufanie, firmy, paski i sklep działają')
})().catch(e=>{console.error(e);process.exit(1)})
