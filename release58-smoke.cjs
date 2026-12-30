// v58: the way back into the career after a longer break. v93: no task of the day.
const {chromium,devices}=require('./polish67.cjs'),assert=require('node:assert/strict'),fs=require('node:fs')
;(async()=>{
 const {career35,players35}=await import('./bot35.mjs')
 const dir=process.argv[2],exe=process.env.CHROMIUM||(fs.existsSync('/usr/bin/chromium')?'/usr/bin/chromium':undefined)
 // The second career: since the new countries the first one watches this match from the stands.
 const b=await chromium.launch(exe?{executablePath:exe}:{}),errors=[],base=career35(players35.good,2,1).c
 Object.assign(base,{event:false,energy:80});delete base.report;base.stage='hub';delete base.seed;delete base.world.saga40?.show
 // Two phones at a time: every page holds all the photos of the game.
 const view=async([width,height,lang])=>{
  const x=await b.newContext({locale:'pl-PL',...devices['iPhone 13'],viewport:{width,height},deviceScaleFactor:dir?2:1}),name=lang+width
  const open=async(c,t,more={})=>{const p=await x.newPage();p.setDefaultTimeout(20000);p.on('pageerror',e=>errors.push(name+' '+e.message));await p.clock.setSystemTime(t)
   await p.route('http://game.test/**',r=>r.fulfill({path:'career.html',contentType:'text/html'}));await p.addInitScript(([c,lang,more])=>{if(sessionStorage.getItem('set'))return;sessionStorage.setItem('set',1);localStorage.clear();localStorage.setItem('ot.lang',JSON.stringify(lang));localStorage.setItem('ot.szatnia.1.1',JSON.stringify(c));for(const k in more)localStorage.setItem(k,JSON.stringify(more[k]))},[c,lang,more]);await p.goto('http://game.test/');return p}
  const saved=p=>p.evaluate(()=>JSON.parse(localStorage.getItem('ot.szatnia.1.1')))
  const check=async p=>{assert.ok(await p.evaluate(()=>document.documentElement.scrollWidth<=innerWidth),name)
   if(lang==='en')assert.deepEqual(await p.evaluate(()=>[...document.querySelectorAll('.brief43,.back58 small,.pano small,aside')].map(e=>e.innerText).filter(t=>/[ąćęłńśźż]|\b(dnia|Zrobione|torby)\b/i.test(t))),[],name)}
  const shot=async(p,n)=>{if(dir)await p.screenshot({path:dir+'/'+n+'-'+name+'.png'})}

  let p
  // 4. Five days later the career says where it stopped, once.
  const now=new Date(2027,0,9,12);p=await open(base,now,{'ot.seen58':{1:+now-5*864e5}});await p.locator('.back58').first().waitFor();await check(p);await shot(p,'back')
  await p.tap('[data-id=back58]');await p.locator('.readiness').first().waitFor();assert.equal(await p.locator('[data-id=day58]').count(),0);await p.reload();await p.locator('.readiness').first().waitFor();assert.equal(await p.locator('.back58').count(),0);await p.close();await x.close()
 }
 for(const pair of [[[390,844,'pl'],[320,568,'pl']],[[390,844,'en'],[320,568,'en']]])await Promise.all(pair.map(view))
 assert.deepEqual(errors,[]);await b.close();console.log('v58 ok')
})().catch(e=>{console.error(e);process.exit(1)})
