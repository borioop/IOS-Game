// v96: the tab Życie in a browser: five buttons, a switch of three parts that is remembered,
// the dots, and every old way to the relations and to private life lands on its part.
// node life96-smoke.cjs
const {chromium,devices}=require('./polish67.cjs'),assert=require('node:assert/strict'),fs=require('node:fs'),path=require('node:path')
;(async()=>{
 const {load,play}=await import('./bot90.mjs'),g=await load(__dirname)
 let c;play(g,{seed:5,origin:3,nationality:3,seasons:2,skill:2},(name,x)=>{if(name==='match')c=structuredClone(x)})
 delete c.world.saga40?.show;delete c.scenes52;delete c.seed;c.event=false;delete c.b96;delete c.badgeNotice
 if(c.seen86)delete c.seen86.shop
 const exe=process.env.CHROMIUM||(fs.existsSync('/usr/bin/chromium')?'/usr/bin/chromium':undefined)
 const b=await chromium.launch(exe?{executablePath:exe}:{}),errors=[],ways=new Set()
 for(const [width,height,lang] of [[320,568,'pl'],[320,568,'de'],[320,568,'tr'],[320,568,'en'],[430,932,'fr'],[820,1180,'pl']]){
  const x=await b.newContext({...devices['iPhone 13'],locale:'pl-PL',viewport:{width,height}}),p=await x.newPage(),name=lang+width
  p.setDefaultTimeout(30000);p.on('pageerror',e=>errors.push(name+' '+e.message))
  await p.route('http://game.test/**',r=>{const f=path.join(__dirname,'ios/Web',decodeURIComponent(new URL(r.request().url()).pathname).slice(1)||'index.html');return fs.existsSync(f)?r.fulfill({path:f}):r.abort()})
  await p.goto('http://game.test/')
  const open=async life=>{await p.evaluate(([c,l,life])=>{localStorage.clear();localStorage['ot.lang']=JSON.stringify(l);localStorage['ot.asked57']='1';if(life)localStorage['ot.life96']=JSON.stringify(life);localStorage['ot.szatnia.1.1']=JSON.stringify(c)},[c,lang,life]);await p.reload();await p.waitForSelector('nav [data-id=club]')}
  const on=()=>p.evaluate(()=>document.querySelector('.life96 [aria-selected=true]')?.dataset.life)
  const here=async(part,why)=>{ways.add(why);assert.equal(await p.evaluate(()=>document.querySelector('main').dataset.page),'shop',name+' '+why);assert.equal(await on(),part,name+' '+why)}
  await open('relacje')
  // Five buttons in the old order, the fourth one is Życie.
  assert.deepEqual(await p.evaluate(()=>[...document.querySelectorAll('nav button')].map(e=>e.dataset.id)),['club','train','home','shop','profile'])
  if(lang==='pl')assert.equal((await p.locator('nav [data-id=shop]').textContent()).replace(/Nowe$/,'').trim(),'Życie')
  // The lifestyle has the goods of a new season: the bar is lit while another part is seen.
  assert.ok(await p.locator('nav [data-id=shop].dot43').count(),name+' bar dot')
  // The club lost the two chapters.
  await p.tap('nav [data-id=club]');await p.waitForSelector('.jump33')
  assert.deepEqual(await p.locator('#part-relacje,#part-zycie,[data-part=relacje],[data-part=zycie]').count(),0)
  await p.tap('nav [data-id=shop]');await here('relacje','remembered part')
  // A tablist with three labelled tabs, one selected, the content is its panel.
  const tabs=await p.evaluate(()=>{const l=document.querySelector('.life96');return {role:l.getAttribute('role'),label:l.getAttribute('aria-label'),tabs:[...l.children].map(t=>[t.getAttribute('role'),t.getAttribute('aria-selected'),t.textContent.trim().length>0,t.classList.contains('dot86')]),panel:document.getElementById('panel96')?.getAttribute('role')}})
  assert.equal(tabs.role,'tablist');assert.ok(tabs.label);assert.equal(tabs.panel,'tabpanel')
  assert.deepEqual(tabs.tabs.map(t=>t.slice(0,3)),[['tab','true',true],['tab','false',true],['tab','false',true]])
  assert.deepEqual(tabs.tabs.map(t=>t[3]),[false,false,true],name+' the lifestyle part has the dot')
  assert.ok(await p.locator('#part-relacje .ties33').count()&&!await p.locator('.life96~* .jump33,#panel96 .jump33').count(),name+' relations as one page')
  // Never cut, never wider than the screen.
  const cut=await p.evaluate(()=>[...document.querySelectorAll('.life96 button span')].filter(e=>e.scrollWidth>e.clientWidth+.5||e.getBoundingClientRect().right>innerWidth||e.getBoundingClientRect().bottom>e.closest('button').getBoundingClientRect().bottom).map(e=>e.textContent))
  assert.deepEqual(cut,[],name+' switch text cut')
  // Arrows move along the switch.
  await p.focus('.life96 [aria-selected=true]');await p.keyboard.press('ArrowRight');await here('zycie','arrow')
  assert.ok(await p.locator('#part-zycie .doors66').count())
  await p.tap('[data-life=styl]');await here('styl','tap');assert.ok(await p.locator('#panel96 .jump33 [data-part=majatek]').count())
  assert.equal(await p.locator('nav [data-id=shop].dot43').count(),0,name+' the dot goes out in its part')
  // Remembered after the game is opened again.
  await p.reload();await p.waitForSelector('nav [data-id=shop]');await p.tap('nav [data-id=shop]');await here('styl','after reload')
  // Every old way lands on its part.
  await open('styl');await p.tap('[data-id=gauge67morale]');await here('relacje','gauge morale')
  await open('styl');await p.tap('[data-id=gauge67joy]')
  assert.equal(await p.evaluate(()=>document.querySelector('main').dataset.page),'shop');assert.ok(['relacje','zycie'].includes(await on()),name+' gauge joy part')
  await open('relacje');await p.tap('[data-id=gauge67style]');await here('styl','gauge style')
  await open('styl')
  if(await p.locator('[data-id=todo51xlife]').count()){await p.tap('[data-id=todo51xlife]');await here('zycie','todo life');await open('styl')}
  if(await p.locator('[data-id=todo51xties]').count()){
   await p.tap('[data-id=todo51xties]');await here('relacje','todo ring')
   assert.ok(await p.evaluate(()=>{const r=document.querySelector('#ufnosc64').getBoundingClientRect();return r.top<innerHeight&&r.bottom>0}),name+' ring in sight')
   if(await p.locator('[data-id=ringGo64]:enabled').count()){await p.tap('[data-id=ringGo64]');await p.waitForSelector('[data-id=ringBack]');await p.tap('[data-id=ringBack]');await here('relacje','back from the ring')}
  }
  await open('relacje')
  const shopTodo=await p.evaluate(()=>[...document.querySelectorAll('[data-id^=todo51x]')].map(e=>e.dataset.id).find(id=>/x(sponsor|boots|staff|bill|renew)$/.test(id)))
  if(shopTodo){await p.tap('[data-id='+shopTodo+']');await here('styl','todo '+shopTodo)}
  await x.close()
 }
 assert.deepEqual(errors,[])
 await b.close();console.log('life96 smoke ok · '+[...ways].join(', '))
})().catch(e=>{console.error(e);process.exit(1)})
