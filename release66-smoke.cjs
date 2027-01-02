// v66: the free evening is one question with three clear answers: the loved ones, the
// team or a course. node release66-smoke.cjs [folder for pictures]
const {chromium}=require('./polish67.cjs'),assert=require('node:assert/strict'),path=require('node:path')
;(async()=>{
 const {rookie,sign}=await import('./career.mjs'),dir=process.argv[2],b=await chromium.launch(),errors=[],web=path.join(__dirname,'ios/Web')
 const make=()=>{const c=Object.assign(rookie('Jan Lis','Napastnik',9),{trial:4,stage:'offer',nationality:0,tests:[]});sign(c,0);Object.assign(c,{event:false,age:20,cash:9000,energy:90,played:14,salary:900,life:{since:1,turn:-5}});return c}
 await Promise.all([[390,844,'pl'],[375,667,'en'],[320,568,'pl'],[1180,820,'en']].map(async([width,height,lang])=>{
  const x=await b.newContext({viewport:{width,height},hasTouch:true,isMobile:true,locale:lang==='en'?'en-GB':'pl-PL',deviceScaleFactor:dir?2:1,reducedMotion:'reduce'}),p=await x.newPage(),name=lang+width
  p.setDefaultTimeout(15000);p.on('pageerror',e=>errors.push(name+' '+e.message))
  await x.route('http://game.test/**',r=>{const f=new URL(r.request().url()).pathname;r.fulfill({path:web+(f==='/'?'/index.html':f)})})
  await p.goto('http://game.test/');await p.evaluate(([c,l])=>{localStorage.clear();localStorage['ot.szatnia.1.1']=JSON.stringify(c);localStorage['ot.lang']=JSON.stringify(l)},[make(),lang]);await p.reload()
  const saved=()=>p.evaluate(()=>JSON.parse(localStorage['ot.szatnia.1.1'])),shot=async n=>{if(dir){await p.waitForTimeout(350);await p.screenshot({path:path.join(dir,n+'-'+name+'.png')})}}
  const door=id=>p.locator('.doors66 [data-id=eve66'+id+']'),on=async id=>assert.equal(await p.locator('.doors66 [aria-pressed=true]').getAttribute('data-id'),'eve66'+id,name)
  // The first screen already says that it is the home or the team.
  const tile=p.locator('[data-id=todo51xlife]');assert.match(await tile.innerText(),lang==='pl'?/Wieczór\s+Dom \/ drużyna/i:/Evening\s+Home \/ team/i);await tile.tap()
  await door('druzyna').waitFor();assert.equal(await p.locator('.doors66 button').count(),3);await on('bliscy');await shot('bliscy')
  // All the ways stand on the screen before any scrolling, on a phone from 375 px.
  if(height>=660)assert.ok(await p.evaluate(()=>{const r=document.querySelector('.doors66').getBoundingClientRect();return r.top>0&&r.bottom<=document.querySelector('main>nav').getBoundingClientRect().top}),name+' doors')
  assert.deepEqual(await p.evaluate(()=>[...document.querySelectorAll('.doors66 :is(strong,span)')].filter(e=>e.scrollWidth>e.clientWidth+1).map(e=>e.textContent)),[],name)
  assert.ok(await p.locator('[data-id=kinfamily0]').count());assert.equal(await p.locator('.mate38').count(),0)
  // v96: the evening opens at the top of the part Prywatne, under the switch; the doors are brought into
  // full view first, so the tap itself does not scroll the page.
  await p.evaluate(()=>document.querySelector('.doors66').scrollIntoView({block:'center'}))
  const top=()=>p.evaluate(()=>document.querySelector('.doors66').getBoundingClientRect().top),before=await top()
  await door('nauka').tap();await on('nauka');assert.ok(await p.locator('[data-id^=kinstudy]').count());assert.equal(await p.locator('.person37').count(),0)
  await door('druzyna').tap();await on('druzyna');assert.equal(await p.locator('.mate38').count(),5);assert.ok(Math.abs(await top()-before)<3,name+' jumps');await shot('druzyna')
  if(lang==='en')assert.doesNotMatch(await p.locator('.life37').innerText(),/[ąćęłńśźż]|wiecz|koleg|koledz/i)
  assert.equal(await p.evaluate(()=>document.documentElement.scrollWidth<=innerWidth),true)
  // v92: the relations have no button to it; the part of the page is where it was.
  await door('bliscy').tap();await p.tap('[data-life=relacje]');await p.waitForTimeout(500);assert.equal(await p.locator('.link66').count(),0);await shot('relacje');await p.tap('[data-life=zycie]');await p.waitForTimeout(500);await door('druzyna').tap();await on('druzyna')
  assert.ok(await p.evaluate(()=>{const r=document.querySelector('.doors66').getBoundingClientRect();return r.top>0&&r.top<innerHeight}),name+' link')
  // One evening: given to a teammate, it is gone for the family as well.
  const tie=(await saved()).room38?.people.kolega.tie??50;await p.locator('[data-id=kinroom1]').tap();assert.equal((await saved()).room38.people.kolega.tie,tie+8)
  await on('druzyna');assert.equal(await p.locator('.mate38:not([disabled])').count(),0);assert.match(await p.locator('.free37').innerText(),lang==='pl'?/już za tobą/:/used your free evening/);await shot('po')
  await door('bliscy').tap();assert.equal(await p.locator('.life37 .way37').count(),0)
  await x.close()
 }))
 await b.close();assert.deepEqual(errors,[]);console.log('v66 smoke ok')
})().catch(e=>{console.error(e);process.exit(1)})
