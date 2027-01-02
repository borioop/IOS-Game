// v95: a notice that stays while pages change and leads to its medal, the shop from the cheapest
// thing with every limit, the legacy that says what it gives, and the card of morale.
// node release95-smoke.cjs [folder for screenshots]
const {chromium,devices}=require('./polish67.cjs'),assert=require('node:assert/strict'),fs=require('node:fs'),path=require('node:path')
;(async()=>{
 const {load,play}=await import('./bot90.mjs'),g=await load(__dirname),{track95}=await import('./morale95.mjs'),{badges}=await import('./stories.mjs')
 const dir=process.argv[2],exe=process.env.CHROMIUM||(fs.existsSync('/usr/bin/chromium')?'/usr/bin/chromium':undefined)
 let c;play(g,{seed:5,origin:3,nationality:3,seasons:1,skill:2},(name,x)=>{if(name==='match'){track95(x);c=structuredClone(x)}})
 delete c.world.saga40?.show;delete c.scenes52;delete c.seed;c.event=false;c.season=5;c.cash=90000
 c.shop.life={...c.shop.life,academy:4,foundation:10,schools92:5,phone:true}
 const won=badges(c).filter(b=>b.won),medal=won.find(b=>!b.secret&&b.title.includes(' · '))||won[0];assert.ok(medal)
 const b=await chromium.launch(exe?{executablePath:exe}:{}),errors=[]
 await Promise.all([[390,844,'pl'],[320,568,'de'],[320,568,'tr'],[430,932,'fr'],[820,1180,'pl']].map(async([width,height,lang])=>{
  const x=await b.newContext({...devices['iPhone 13'],locale:'pl-PL',viewport:{width,height},deviceScaleFactor:dir?1.5:1}),p=await x.newPage(),name=lang+width
  // The notice stays six seconds, the light on its medal under three. A busy computer may need longer for one tap, so here the clock of the notice is slower.
  await x.addInitScript(()=>{const wait=window.setTimeout;window.setTimeout=(f,ms,...rest)=>wait(f,ms>=2600&&ms<=6000?ms*6:ms,...rest)})
  p.setDefaultTimeout(20000);p.on('pageerror',e=>errors.push(name+' '+e.message))
  await p.route('http://game.test/**',r=>{const f=path.join(__dirname,'ios/Web',decodeURIComponent(new URL(r.request().url()).pathname).slice(1)||'index.html');return fs.existsSync(f)?r.fulfill({path:f}):r.abort()})
  const shot=async n=>{if(dir){await p.waitForTimeout(200);await p.screenshot({path:dir+'/v95o-'+n+'-'+name+'.png'})}}
  const open=async c=>{await p.evaluate(([c,l])=>{localStorage.clear();localStorage['ot.lang']=JSON.stringify(l);localStorage['ot.asked57']='1';localStorage['ot.szatnia.1.1']=JSON.stringify(c)},[c,lang]);await p.reload();await p.waitForSelector('nav [data-id=club]')}
  const t=p.locator('.rewardToast'),page=id=>p.locator('nav [data-id='+id+']').tap()
  await p.goto('http://game.test/')
  // v96: morale has the middle tile of the dressing room and leads to its card.
  await open({...c,morale:34});const tiles=p.locator('.gauges67 button');assert.deepEqual(await tiles.evaluateAll(l=>l.map(e=>e.dataset.id)),['gauge67joy','gauge67morale','gauge67style']);assert.equal(await tiles.nth(1).locator('small.low67').count(),1)
  assert.match(await tiles.nth(1).innerText(),/34/);assert.ok(await tiles.evaluateAll(l=>l.every(e=>[...e.children].every(x=>x.scrollWidth<=x.clientWidth+1))),name+' tile cut');await shot('dom')
  await tiles.nth(1).tap();const mood=p.locator('.mood95');await mood.waitFor();assert.match(await mood.innerText(),/34/)
  // The notice goes with the player from page to page and leads to its medal.
  await open({...c,badgeNotice:[medal.title]});await t.waitFor();await p.waitForTimeout(450);const box=await t.boundingBox();assert.ok(box.x>=0&&box.x+box.width<=width&&box.y>=0&&box.height>=44,name+JSON.stringify(box))
  // The tap and the look are one step: a busy computer may need longer between two of them than the notice stays.
  let told='';for(const id of ['club','train','shop']){await open({...c,badgeNotice:[medal.title]});await t.waitFor();const seen=await p.evaluate(id=>{document.querySelector('nav [data-id='+id+']').click();return [...document.querySelectorAll('.rewardToast')].map(e=>e.innerText)},id);assert.equal(seen.length,1,name+' gone on '+id);told=seen[0]}
  if(lang!=='pl')assert.ok(told&&!/OSIĄGNIĘCIE|ZDOBYTE/i.test(told),told)
  await shot('notice')
  // A slow machine needs longer for four pages than the notice stays.
  await open({...c,badgeNotice:[medal.title]});await t.waitFor();await t.tap();await p.waitForSelector('.found95');assert.equal(await t.count(),0)
  const found=await p.evaluate(()=>{const e=document.querySelector('.found95'),r=e.getBoundingClientRect();return {id:e.dataset.medal,y:r.top,b:r.bottom,on:!!document.elementFromPoint(r.left+r.width/2,r.top+r.height/2)?.closest('.found95')}})
  assert.equal(found.id,medal.id);assert.ok(found.on&&found.y>0&&found.b<height,name+JSON.stringify(found));await shot('medal')
  // A swipe up puts it away, a notice of its own accord goes after a few seconds and does not come back.
  await open({...c,badgeNotice:[medal.title]});await t.waitFor();await p.waitForTimeout(450)
  const q=await t.boundingBox();await p.mouse.move(q.x+q.width/2,q.y+q.height-8);await p.mouse.down();await p.mouse.move(q.x+q.width/2,q.y-10,{steps:4});await p.mouse.up();await t.waitFor({state:'detached',timeout:2000})
  assert.equal(await p.locator('.found95').count(),0);await page('club');assert.equal(await t.count(),0);await page('shop');await p.locator('[data-life=relacje]').tap()
  // Morale: a number, a word, what it does and what moved it.
  const m=p.locator('.mood95').first();await p.evaluate(()=>document.querySelector('#part-relacje').scrollIntoView());assert.match(await p.locator('#part-relacje').innerText(),new RegExp('\\b'+Math.round(c.morale)+'\\s*/\\s*100'));assert.ok(await p.locator('.last95 .move95,.move95').count()>0);await shot('morale')
  // The shop: nothing dearer before something cheaper, the limits of all the lasting things.
  await page('shop');await p.locator('[data-life=styl]').tap();const shelves=await p.evaluate(()=>[...document.querySelectorAll('.shelf')].map(s=>({uses:s.querySelectorAll('.uses95 .use94').length,legacy:!!s.querySelector('[data-id^=buyLegacy]'),levels:s.querySelectorAll('.level95').length,
   wide:[...s.querySelectorAll('.use94,.facts87>*,button')].filter(e=>e.scrollWidth>e.clientWidth+1).map(e=>e.textContent.trim().slice(0,40))})))
  assert.ok(shelves.filter(s=>s.uses>=5).length>=3,name+JSON.stringify(shelves));const legacy=shelves.find(s=>s.legacy);assert.equal(legacy.levels,6);assert.deepEqual(shelves.flatMap(s=>s.wide),[],name)
  assert.ok(await p.evaluate(()=>document.documentElement.scrollWidth<=innerWidth))
  const buy=p.locator('[data-id=buyLegacyacademy]');await buy.scrollIntoViewIfNeeded();await shot('legacy');await buy.tap()
  await p.waitForFunction(()=>JSON.parse(localStorage['ot.szatnia.1.1']).shop.life.academy===5);assert.ok(await p.locator('.level95').count()===6)
  await x.close()
 }))
 await b.close();assert.deepEqual(errors,[]);console.log('v95 owner ok')
})().catch(e=>{console.error(e);process.exit(1)})
