// v70: the window for a rating after a good match and the tasks of the community.
const {chromium,devices}=require('./polish67.cjs'),assert=require('node:assert/strict'),fs=require('node:fs')
;(async()=>{
 const {rookie,sign}=await import('./career.mjs')
 const dir=process.argv[2],b=await chromium.launch(),errors=[]
 const make=played=>{const c=Object.assign(rookie('Jan Lis','Napastnik',9),{trial:4,stage:'offer',nationality:0,tests:[]});sign(c,0);c.event=false;return Object.assign(c,{played,goals:7})}
 const bridge=()=>{window.asked=[];window.opens=true
  Object.defineProperty(window,'webkit',{value:{messageHandlers:{phone:{postMessage:o=>{asked.push(structuredClone(o));return Promise.resolve(o.do==='link.open'?window.opens:o.do==='rate.ask'?true:o.do==='nudge.state'?'on':o.do==='center.start'?'off':null)}}}}})}
 const html=n=>fs.readFileSync('career.html','utf8').replace(/names70=\{[^}]*\}/,"names70={instagram:'"+n+"',facebook:'"+n+"',tiktok:'"+n+"',x:'"+n+"'}")
 await Promise.all([[390,844,'pl'],[320,568,'en'],[375,812,'en'],[1180,820,'pl'],[820,1180,'en']].map(async([width,height,lang])=>{
  const x=await b.newContext({...devices['iPhone 13'],viewport:{width,height},deviceScaleFactor:dir?2:1}),name=lang+width
  const open=async(c,more={},n='one.touch')=>{const p=await x.newPage();p.on('pageerror',e=>errors.push(name+' '+e.message));await p.addInitScript(bridge)
   await p.route('http://game.test/**',r=>r.fulfill({body:html(n),contentType:'text/html'}));await p.goto('http://game.test/')
   await p.evaluate(([s,lang])=>{localStorage.clear();localStorage.setItem('ot.lang',JSON.stringify(lang));for(const [k,v] of Object.entries(s))localStorage.setItem(k,JSON.stringify(v))},[{'ot.szatnia.1.1':c,...more},lang]);await p.reload();await p.locator('.identity,section').first().waitFor();return p}
  const wide=async p=>assert.ok(await p.evaluate(()=>document.documentElement.scrollWidth<=innerWidth),name)
  const english=async p=>{if(lang==='en')assert.ok(!/[ąęłśżźćń]|\b(Zobacz|Nie|gola|Oceń|Zadania|Zrobione|z)\b/.test(await p.evaluate(()=>[...document.querySelectorAll('.fans70,.note63,.invite57,.pano,[data-id=fans70],[data-id=rate70]')].map(e=>e.innerText).join(' '))),name)}
  const shot=async(p,n)=>{if(dir)await p.screenshot({path:dir+'/'+n+'-'+name+'.png'})}
  // 1. The strip, the page, a task that opened and one that did not.
  let p=await open(make(16));await p.locator('.identity').waitFor();await wide(p);await english(p);await shot(p,'pasek')
  // The smallest phone has no room for the strip: the page opens from the settings.
  const small=height<640;assert.equal(await p.locator('.fans57').isVisible(),!small);if(small){await p.tap('[data-id=settings]');await p.locator('[data-id=fans70]').scrollIntoViewIfNeeded()}
  else if(width<height)assert.ok(await p.evaluate(()=>document.querySelector('[data-id=play]').getBoundingClientRect().bottom<=document.querySelector('nav').getBoundingClientRect().top+1),name)
  await p.tap('[data-id=fans70]');await p.locator('.fans70 article').first().waitFor();assert.equal(await p.locator('.fans70 article').count(),5);await wide(p);await english(p);await shot(p,'zadania')
  for(const h of await p.locator('.fans70 button').evaluateAll(l=>l.map(e=>e.getBoundingClientRect().height)))assert.ok(h>=44)
  await p.evaluate(()=>{window.opens=false});await p.tap('[data-id=fan70instagram]');await p.waitForTimeout(60);assert.equal(await p.locator('.done70').count(),0)
  await p.evaluate(()=>{window.opens=true});await p.tap('[data-id=fan70instagram]');await p.locator('.done70').waitFor();assert.equal(await p.evaluate(()=>asked.findLast(o=>o.url).url),'https://www.instagram.com/one.touch/')
  await p.tap('[data-id=fan70week]');await p.waitForFunction(()=>document.querySelectorAll('.done70').length===2);await shot(p,'zrobione')
  await p.tap('[data-id=home]');await p.locator('.identity').waitFor();assert.equal(await p.locator('.invite57').count(),0)
  await p.tap('[data-id=settings]');await p.locator('[data-id=rate70]').scrollIntoViewIfNeeded();await english(p);assert.match(await p.locator('[data-id=fans70]').innerText(),/2 \/ 5/);await shot(p,'ustawienia')
  await p.tap('[data-id=rate70]');assert.match(await p.evaluate(()=>asked.findLast(o=>o.url).url),/^https:\/\/apps\.apple\.com\/app\/id\d+\?action=write-review$/);await p.close()
  // 2. No names yet: nothing about profiles anywhere.
  p=await open(make(16),{},'');await p.locator('.identity').waitFor();assert.equal(await p.locator('[data-id=fans70]').count(),0);await p.tap('[data-id=settings]');assert.equal(await p.locator('[data-id=fans70]').count(),0);assert.equal(await p.locator('[data-id=rate70]').count(),1);await p.close()
  // 3. The rating: after a good match, never after a bad one, never twice.
  const after=async(report,kept)=>{const c=make(16);Object.assign(c,{stage:'report',report:{score:[2,0],rating:8.1,goals:1,assists:0,minutes:90,actions:[],why47:[],seed:5,summary:null,...report},reportStep:'result',story:null})
   const p=await open(c,{'ot.visits62':[1,2,3].map(t=>({t,m:1000})),...(kept?{'ot.rate70':{t:kept}}:{})})
   await p.evaluate(()=>{const b=document.createElement('button');b.type='button';b.dataset.id='continue';document.querySelector('main').append(b);b.click()});await p.locator('.identity').waitFor({timeout:8000});await p.waitForTimeout(2100)
   const n=await p.evaluate(()=>[asked.filter(o=>o.do==='rate.ask').length,localStorage.getItem('ot.rate70')]);await p.close();return n}
  if(width<400&&lang==='pl'){
   const [n,t]=await after({});assert.equal(n,1);assert.ok(Date.now()-JSON.parse(t).t<2e4)
   assert.equal((await after({score:[0,2]}))[0],0);assert.equal((await after({},Date.now()-30*864e5))[0],0)
  }
  await x.close()
 }))
 assert.deepEqual(errors,[]);await b.close();console.log('fans70 smoke ok')
})().catch(e=>{console.error(e);process.exit(1)})
