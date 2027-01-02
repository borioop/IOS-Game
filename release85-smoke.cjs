// v85: the drink for an advert, one way to build trust, no photo sessions, the contract
// and the talks as text under one photo. node release85-smoke.cjs [folder]
const {chromium,devices}=require('./polish67.cjs'),assert=require('node:assert/strict'),fs=require('node:fs')
;(async()=>{
 const {career35,players35}=await import('./bot35.mjs'),{trainingKey}=await import('./career.mjs'),{negotiate}=await import('./contracts.mjs')
 const dir=process.argv[2],exe=process.env.CHROMIUM||(fs.existsSync('/usr/bin/chromium')?'/usr/bin/chromium':undefined)
 const base=career35(players35.good,2,1).c
 Object.assign(base,{event:false,stage:'hub',energy:90,cash:90,ties:[70,62,64,60,60],morale:70,badgeNotice:[]})
 for(const k of ['report','seed','story','rondo50','trainingKey','sessionResult'])delete base[k];delete base.world.saga40?.show;delete base.world.talk;delete base.world.retry;base.world.signedSR=0
 Object.assign(base.shop,{deals:{0:20},names:{},staff:{agent:20},stock:0,block54:undefined});delete base.shop.drink
 const poor={...structuredClone(base),energy:12,cash:0}
 const b=await chromium.launch(exe?{executablePath:exe}:{}),errors=[]
 // The advert answers what the test tells it to.
 const phone=()=>{window.answers=[];window.asked=0
  window.webkit={messageHandlers:{phone:{postMessage:async o=>o.do==='store.state'?{goods:[],pro:!!window.name.includes('pro'),waiting:[]}:true},reward:{postMessage:async m=>{if(m!=='watch')return '';window.asked++;return window.answers.shift()||'none'}}}}}
 await Promise.all([[390,844,'pl'],[320,568,'de'],[375,667,'tr'],[820,1180,'en']].map(async([width,height,lang])=>{
  const x=await b.newContext({...devices['iPhone 13'],locale:'pl-PL',viewport:{width,height},deviceScaleFactor:dir?2:1}),p=await x.newPage(),name=lang+width+'x'+height
  p.setDefaultTimeout(20000);p.on('pageerror',e=>errors.push(name+' '+e.message));await p.addInitScript(phone)
  await p.route('http://game.test/**',r=>r.fulfill({path:'career.html',contentType:'text/html'}));await p.goto('http://game.test/')
  const load=async c=>{await p.evaluate(([c,l])=>{localStorage['ot.szatnia.1.1']=JSON.stringify(c);localStorage['ot.lang']=JSON.stringify(l)},[c,lang]);await p.reload();await p.waitForSelector('.home');await p.waitForTimeout(200)}
  const saved=()=>p.evaluate(()=>JSON.parse(localStorage['ot.szatnia.1.1'])),shot=async n=>{if(dir){await p.waitForTimeout(250);await p.screenshot({path:dir+'/'+name+'-'+n+'.png',fullPage:/umowa|rozmowy/.test(n)})}}
  const check=async n=>{const bad=await p.evaluate(()=>{const out=[];if(document.documentElement.scrollWidth>innerWidth)out.push('page '+document.documentElement.scrollWidth)
    for(const e of document.querySelectorAll('.terms85>div,.list85 button,.podium85>div,.free85,.reply85,.deal85 .stats26>div')){const r=e.getBoundingClientRect();if(!r.width)continue
     for(const t of e.querySelectorAll('small,b,strong,span,em')){const a=t.getBoundingClientRect();if(a.width&&(a.left<r.left-1||a.right>r.right+1||a.bottom>r.bottom+1))out.push('out: '+t.innerText)}
     // Two texts of one row never lie on each other.
     const k=[...e.children].map(c=>[c,c.getBoundingClientRect()]).filter(q=>q[1].width&&q[1].height);for(let i=0;i<k.length;i++)for(let j=i+1;j<k.length;j++){const [a,A]=k[i],[c,C]=k[j];if(Math.min(A.right,C.right)-Math.max(A.left,C.left)>1&&Math.min(A.bottom,C.bottom)-Math.max(A.top,C.top)>1)out.push('over: '+a.innerText+' / '+c.innerText)}
     if(e.tagName==='BUTTON'&&r.height<40)out.push('low: '+e.innerText)}
    return out});assert.deepEqual(bad,[],name+' '+n)}
  // 1. No energy, no money: a drink for an advert, in the locker and in the shop.
  await load(poor);const drink=p.locator('.energy67 [data-id=sip85]');assert.equal(await drink.count(),1);await check('locker');await shot('napoj')
  assert.ok(await p.evaluate(()=>{const r=document.querySelector('.energy67 [data-id=sip85]').getBoundingClientRect(),g=document.querySelector('main [data-id=play]').getBoundingClientRect();return r.bottom<=g.top+1}),name+' above the match button')
  await drink.tap();await p.waitForFunction(()=>asked===1);await p.waitForTimeout(150);assert.equal((await saved()).energy,12,'no advert, no drink');assert.equal(await drink.isEnabled(),true);await check('no advert');await shot('brak')
  await p.tap('nav [data-id=shop]');assert.equal(await p.locator('main [data-id=sip85]').count(),1);assert.equal(await p.locator('[data-id=buyDrink0]').count(),0);await check('shop')
  const tall=await p.evaluate(()=>{const c=document.querySelector('main [data-id=sip85]').closest('.product'),n=c.nextElementSibling;return Math.abs(c.getBoundingClientRect().height-n.getBoundingClientRect().height)});assert.ok(tall<2,name+' the card keeps its height '+tall);await shot('sklep')
  assert.equal(await p.locator('[data-id^=buyShoot]').count(),0)
  await p.evaluate(()=>answers.push('earned'));await p.tap('main [data-id=sip85]');await p.waitForFunction(()=>JSON.parse(localStorage['ot.szatnia.1.1']).energy===32);assert.equal(await p.locator('[data-id=sip85]').count(),0)
  await p.tap('nav [data-id=home]');assert.equal(await p.locator('[data-id=sip85]').count(),0,'one before a match');await check('after')
  // 2. Trust: one card, one button, one chance.
  await load(base);assert.equal(await p.locator('[data-id^=todo51x][data-id*=shoot]').count(),0);await p.tap('nav [data-id=shop]');await p.tap('[data-life=relacje]')
  assert.equal(await p.locator('#ufnosc64 .way64').count(),1);assert.equal(await p.locator('#ufnosc64 button').count(),1);assert.equal(await p.locator('[data-id=social]').count(),0);await p.locator('#ufnosc64').scrollIntoViewIfNeeded();await shot('zaufanie')
  // 3. The contract: one photo, the button to the talks without a scroll on a usual phone.
  await p.tap('nav [data-id=club]');await check('club');await p.tap('.deal85 [data-id=contract]');await p.waitForSelector('.terms85');const photos=()=>p.evaluate(()=>[...document.querySelectorAll('main .pano,main [class*="art36"]')].filter(e=>!e.parentElement.closest('.pano')&&e.getBoundingClientRect().height>30).length)
  assert.equal(await photos(),1,name+' contract');await check('contract');await shot('umowa')
  if(height>=844)assert.ok(await p.evaluate(()=>document.querySelector('[data-id=talkOpen]').getBoundingClientRect().bottom<innerHeight-60),name+' the talks are in sight')
  await p.tap('[data-id=talkOpen]');await p.waitForSelector('.term85');assert.equal(await photos(),1);await check('terms');await shot('rozmowy1')
  assert.ok(await p.locator('.term85').count()>=6);assert.equal(await p.locator('.term85 .bars85').count(),await p.locator('.term85').count())
  await p.locator('.term85:enabled').nth(1).tap();await p.waitForSelector('.arg85');assert.equal(await photos(),1);await check('arguments');await shot('rozmowy2')
  assert.equal(await p.locator('.arg85 em').count(),await p.locator('.arg85').count(),'an agent tells the chance')
  await p.tap('[data-id=backTerms]');await p.locator('.term85:enabled').nth(1).tap();await p.locator('.arg85').first().tap()
  await p.waitForFunction(()=>document.querySelector('.reply85')||!document.querySelector('.mood85'));if(await p.locator('.reply85').count()){await check('answer');await shot('rozmowy3');assert.equal(await photos(),1);await p.tap('[data-id=talkAccept]')}
  await p.waitForFunction(()=>!JSON.parse(localStorage['ot.szatnia.1.1']).world.talk)
  if(lang!=='pl')assert.doesNotMatch((await p.locator('main').innerText()).replace(/Kłos/gi,''),/[ąęłńśźż]/)
  await x.close()
 }))
 // One Touch Pro has no adverts: the same button gives the drink at once.
 const x=await b.newContext({...devices['iPhone 13'],locale:'pl-PL'}),p=await x.newPage();p.setDefaultTimeout(20000);p.on('pageerror',e=>errors.push('pro '+e.message));await p.addInitScript(()=>{window.name='pro'});await p.addInitScript(phone)
 await p.route('http://game.test/**',r=>r.fulfill({path:'career.html',contentType:'text/html'}));await p.goto('http://game.test/');await p.evaluate(c=>{localStorage['ot.szatnia.1.1']=JSON.stringify(c)},poor);await p.reload();await p.waitForSelector('.home');await p.waitForTimeout(400)
 assert.match(await p.locator('.energy67 [data-id=sip85]').innerText(),/Pro/);await p.tap('.energy67 [data-id=sip85]');await p.waitForFunction(()=>JSON.parse(localStorage['ot.szatnia.1.1']).energy===32);assert.equal(await p.evaluate(()=>asked),0,'no advert for Pro')
 assert.deepEqual(errors,[]);await b.close();console.log('v85 ok')
})().catch(e=>{console.error(e);process.exit(1)})
