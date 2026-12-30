// v63: the profile in chapters, the account with purchases, the last season, the goodbye to a
// club, the page after the career and the fixtures. node release63-smoke.cjs [folder]
const {chromium,devices}=require('./polish67.cjs'),assert=require('node:assert/strict'),fs=require('node:fs')
;(async()=>{
 const {career35,players35}=await import('./bot35.mjs'),{settle,resume}=await import('./career.mjs'),{accept,upcoming,team}=await import('./world.mjs'),{chooseStory}=await import('./stories.mjs'),{announce63}=await import('./last63.mjs')
 const dir=process.argv[2],exe=process.env.CHROMIUM||(fs.existsSync('/usr/bin/chromium')?'/usr/bin/chromium':undefined)
 const hub=career35(players35.good,3,1).c
 Object.assign(hub,{event:false,stage:'hub',badgeNotice:[],cash:3120,age:35,name:'Jan Lis'});for(const q of ['report','seed','story'])delete hub[q];delete hub.world.saga40?.show
 // The end of the announced season.
 const end=structuredClone(hub);announce63(end)
 for(let n=0;n<90&&!end.world.end;n++){
  end.seed=700+n;settle(end,{seed:700+n,success:3,goals:n%2,assists:0,score:[1+n%2,1],rating:6.8,energyUsed:20,shots:3,minutes:90,best:{distance:12+n%19,minute:30}})
  if(end.story!=null)[0,1].some(k=>chooseStory(end,k))
  if(end.world.end)break
  if(end.world.market?.forced)accept(end,0)
  resume(end);end.event=false
 }
 assert.ok(end.world.end&&end.last63);end.badgeNotice=[]
 const b=await chromium.launch(exe?{executablePath:exe}:{}),errors=[]
 await Promise.all([[390,844,'pl'],[320,568,'en'],[820,1180,'pl']].map(async([width,height,lang])=>{
  const x=await b.newContext({...devices['iPhone 13'],locale:'pl-PL',viewport:{width,height},deviceScaleFactor:1}),p=await x.newPage()
  p.on('pageerror',e=>errors.push(e.message))
  // A phone with a shop: the same messages as in ios/Store.swift.
  await p.addInitScript(()=>{
   const s=window.fake={pro:false,wait:[],n:1,done:0},goods=[['pro','9,99 zł'],['pensje10','4,99 zł'],['pensje40','14,99 zł'],['pensje120','29,99 zł']].map(([i,price])=>({id:'pl.borioop.Szatnia.'+i,price}))
   const answer=o=>{
    if(o.do==='store.state')return {goods,pro:s.pro,waiting:s.wait.slice()}
    if(o.do==='store.buy'){if(o.id.endsWith('.pro'))s.pro=true;else s.wait.push({id:o.id,number:String(1000+s.n++)});return 'bought'}
    if(o.do==='store.done'){s.wait=s.wait.filter(w=>w.number!==o.number);s.done++}
    return true
   }
   window.webkit={messageHandlers:{phone:{postMessage:async o=>answer(o)}}}
  })
  await p.route('http://game.test/**',r=>r.fulfill({path:'career.html',contentType:'text/html'}))
  const load=async c=>{await p.goto('http://game.test/');await p.evaluate(([c,l])=>{localStorage.clear();localStorage.setItem('ot.lang',JSON.stringify(l));localStorage.setItem('ot.szatnia.1.1',JSON.stringify(c))},[c,lang]);await p.reload();await p.waitForSelector('main')}
  const tap=id=>p.locator('main [data-id='+id+']').first().click()
  const saved=()=>p.evaluate(()=>JSON.parse(localStorage.getItem('ot.szatnia.1.1')))
  const fits=async at=>assert.ok(await p.evaluate(()=>document.documentElement.scrollWidth-innerWidth)<=0,at+' '+width)
  const shot=async n=>{await fits(n);if(dir)await p.screenshot({path:dir+'/'+n+width+'.png',fullPage:true})}
  await load(hub)
  // The profile: five chapters since growth stands under the trainings, records before numbers, the bar jumps to a chapter.
  await p.tap('nav [data-id=profile]')
  assert.equal(await p.locator('.jump33 button').count(),6)
  assert.deepEqual(await p.evaluate(()=>[...document.querySelectorAll('.part33')].map(e=>e.id.slice(5))),['wyglad','charakter','ludzie','liczby','rekordy','gablota'])
  assert.deepEqual(await p.evaluate(()=>[...document.querySelectorAll('.jump33 button')].map(e=>e.dataset.part)),['wyglad','charakter','ludzie','liczby','rekordy','gablota'])
  await shot('profil')
  // The account behind the money: a pack once, Pro for good, everything confirmed to the phone.
  await p.locator('button.cash').click();await p.waitForSelector('.shop63')
  assert.equal(await p.locator('.pack63').count(),3)
  assert.ok((await p.locator('.shop63').innerText()).includes('29,99 zł'),'prices come from the App Store as they are')
  const before=(await saved()).cash
  await tap('buy63x2');await p.waitForSelector('dialog[open]');await p.locator('dialog button').first().click();await p.waitForFunction(()=>fake.done===1)
  assert.ok((await saved()).cash>before);assert.equal((await saved()).paid63.length,1)
  await tap('buy63x0');await p.waitForSelector('dialog[open]');await p.locator('dialog button').first().click()
  await p.waitForFunction(()=>localStorage.getItem('ot.pro63'));await shot('konto')
  // The fixtures agree with the next match.
  await p.tap('nav [data-id=club]');await p.locator('.clubNav [data-id=league]').click();await p.locator('.next63 summary').click()
  assert.equal(await p.locator('.ahead63').count(),6);const f=upcoming(hub)
  assert.ok((await p.locator('.ahead63').first().innerText()).includes(team(f.opponent)));await shot('terminarz')
  // v66: what is ahead stands above what is over.
  assert.ok(await p.evaluate(()=>{const n=document.querySelector('.next63'),all=[...document.querySelectorAll('#boards summary')].filter(e=>/wyniki|results/i.test(e.textContent));return n.closest('#results')&&all.every(e=>n.compareDocumentPosition(e)&4)}))
  // The last season: one tap, one time.
  await p.tap('nav [data-id=club]');await tap('last63');assert.equal(await p.locator('.last63.on').count(),1);assert.equal(await p.locator('[data-id=last63]').count(),0)
  assert.equal((await saved()).last63.season,hub.season)
  // After it the career ends on its own page.
  await load(end)
  for(let k=0;k<9&&!await p.locator('main [data-id=retire]').count();k++){await p.locator('main button:not([disabled]):not(header button):visible').last().click();await p.waitForTimeout(350)}
  await tap('retire');assert.ok(await p.locator('.split63').count()>=2);await shot('pozegnanie')
  await tap('archive');assert.equal(await p.locator('.over63').count(),1);await shot('epilog')
  assert.equal(await p.evaluate(()=>JSON.parse(localStorage.getItem('ot.gallery')).length),1)
  await tap('new63');assert.ok(await p.locator('main input,main form').count()>0,'a new career starts from here')
  await x.close()
 }))
 assert.deepEqual(errors,[])
 await b.close();console.log('v63: profil w działach, zakupy, ostatni sezon, koniec kariery i terminarz działają')
})().catch(e=>{console.error(e);process.exit(1)})
