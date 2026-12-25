// v51: the first screen shows what is left before the match and leads straight to it.
const {chromium}=require('playwright'),assert=require('node:assert/strict'),fs=require('node:fs')
;(async()=>{
 const dir=process.argv[2],exe=process.env.CHROMIUM||(fs.existsSync('/usr/bin/chromium')?'/usr/bin/chromium':undefined)
 const {rookie,sign}=await import('./career.mjs')
 const b=await chromium.launch(exe?{executablePath:exe}:{}),errors=[]
 const run=async([w,h,lang,big])=>{
  const c=Object.assign(rookie('Jan Lis','Napastnik',9),{trial:4,stage:'offer',nationality:0});sign(c,0);c.event=false;c.energy=100;c.shop={wear:0,pairs:{},life:{},staff:{},deals:{},stock:2}
  const x=await b.newContext({locale:lang==='en'?'en-GB':'pl-PL',viewport:{width:w,height:h},hasTouch:true,isMobile:true,deviceScaleFactor:2}),p=await x.newPage(),name=lang+w+(big?'big':'')
  p.on('pageerror',e=>errors.push(name+' '+e));p.setDefaultTimeout(12000)
  await p.route('http://game.test/**',r=>r.fulfill({path:'career.html',contentType:'text/html'}))
  await p.goto('http://game.test/');await p.evaluate(({c,lang})=>{localStorage.clear();localStorage['ot.szatnia.1.1']=JSON.stringify(c);localStorage['ot.lang']=JSON.stringify(lang)},{c,lang});await p.reload()
  const saved=()=>p.evaluate(()=>JSON.parse(localStorage['ot.szatnia.1.1']))
  // v62: what waits only sometimes stands in the same row, see release62-smoke.cjs.
  const strip=p.locator('.todo51 button:is([data-id$=train],[data-id$=ties],[data-id$=life],[data-id$=contract])'),shot=async n=>dir&&p.screenshot({path:dir+'/'+n+'-'+name+'.png'})
  await strip.first().waitFor();await p.waitForTimeout(250);await shot('graj')
  // The way to the match is never behind the bar of the bottom.
  assert.ok(await p.evaluate(()=>document.querySelector('.home>.primary').getBoundingClientRect().bottom<=document.querySelector('main>nav').getBoundingClientRect().top),name+' button')
  assert.equal(await strip.count(),3);assert.equal(await p.locator('.todo51 .open51:is([data-id$=train],[data-id$=ties],[data-id$=life])').count(),3)
  assert.ok(await p.evaluate(()=>!!document.querySelector('.n4x64,.n5x64')||document.documentElement.scrollHeight<=innerHeight+1),name+' fits')
  assert.deepEqual(await strip.evaluateAll(l=>l.filter(e=>e.getBoundingClientRect().height<44||[...e.querySelectorAll('strong,small')].some(t=>{const a=t.getBoundingClientRect(),b=e.getBoundingClientRect();return a.left<b.left||a.right>b.right})).map(e=>e.innerText)),[],name)
  if(lang==='en')assert.doesNotMatch(await p.locator('.todo51').innerText(),/[ąćęłńóśźż]/i)
  const seen=s=>p.waitForFunction(s=>{const e=document.querySelector(s);if(!e)return false;const r=e.getBoundingClientRect();return r.top>=0&&r.top<innerHeight*.7},s)
  for(const [id,target] of [['ties','#ufnosc64'],['life','#part-zycie']]){
   await p.tap('[data-id=todo51x'+id+']');await seen(target);await shot('cel-'+id);await p.tap('nav [data-id=home]');await strip.first().waitFor()
  }
  await p.tap('[data-id=todo51xtrain]');await p.waitForSelector('.home',{state:'detached'});await shot('cel-train');await p.tap('nav [data-id=home]')
  // One done: it is ticked off. All done: the strip is gone.
  await p.tap('[data-id=todo51xties]');await p.tap('[data-id=social]');await p.tap('nav [data-id=home]');assert.equal(await p.locator('.todo51 .done51').count(),0);assert.match(await p.locator('[data-id=todo51xties]').innerText(),/^\D+1 \D+$/)
  await p.tap('[data-id=todo51xties]');await seen('#ufnosc64');await shot('cel-ring');await p.tap('nav [data-id=home]');await shot('graj-jedno')
  const s=await saved();s.energy=9;await p.evaluate(s=>localStorage['ot.szatnia.1.1']=JSON.stringify(s),s);await p.reload();await strip.first().waitFor();assert.equal(await p.locator('.todo51 .tired51').count(),2)
  await shot('graj-sily');await p.tap('[data-id=todo51xlife]');await p.locator('#part-zycie [data-id=kinfamily0]').tap();await p.tap('nav [data-id=home]');await p.waitForSelector('main .locker');assert.equal(await p.locator('.todo51 :is([data-id$=train],[data-id$=ties],[data-id$=life]).open51').count(),0)
  // The policy is reachable from the settings and fits the phone.
  await p.tap('[data-id=settings]');await p.tap('[data-id=legal]');await p.waitForSelector('.legal51');await shot('prywatnosc')
  assert.ok(await p.evaluate(()=>document.documentElement.scrollWidth<=innerWidth),name+' policy')
  if(lang==='en')assert.doesNotMatch(await p.locator('main').innerText(),/[ąćęłńóśźż]/i)
  await p.tap('main .primary[data-id=settings]');await p.waitForSelector('[data-id=legal]')
  // A new star and a coach who trusts: the contract is the fourth entry.
  const d=await saved();d.energy=100;d.world.signedSR=0;d.ties[0]=70;delete d.badgeNotice;for(const k of ['trainingKey','mealAt','rondo50'])delete d[k];if(d.kin37)delete d.kin37.turn
  await p.evaluate(s=>localStorage['ot.szatnia.1.1']=JSON.stringify(s),d);await p.reload();await p.waitForSelector('[data-id=todo51xcontract]');await p.waitForTimeout(250);await shot('graj-umowa')
  assert.equal(await strip.count(),4);assert.ok(await p.evaluate(()=>(!!document.querySelector('.n4x64,.n5x64')||document.documentElement.scrollHeight<=innerHeight+1)&&document.documentElement.scrollWidth<=innerWidth),name+' four fit')
  assert.deepEqual(await strip.evaluateAll(l=>l.filter(e=>e.getBoundingClientRect().height<44||[...e.querySelectorAll('strong,small')].some(t=>{const a=t.getBoundingClientRect(),b=e.getBoundingClientRect();return a.left<b.left||a.right>b.right})).map(e=>e.innerText)),[],name+' four')
  if(lang==='en')assert.doesNotMatch(await p.locator('.todo51').innerText(),/[ąćęłńóśźż]/i)
  await p.tap('[data-id=todo51xcontract]');await seen('[data-id=talkOpen]');await shot('cel-contract');await p.tap('[data-id=talkOpen]');await p.waitForSelector('[data-id=talkAccept]')
  await x.close()
 }
 await Promise.all([[320,568,'pl'],[320,568,'en'],[375,667,'pl'],[390,844,'pl'],[430,932,'en']].map(run))
 await b.close();assert.deepEqual(errors,[]);console.log('v51 ok')
})().catch(e=>{console.error(e);process.exit(1)})
