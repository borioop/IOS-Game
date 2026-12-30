// v92: the page of the match is read ahead on the poster and among the drills. Whenever the
// player taps, too soon, in the middle or late, the match opens with this career's settings.
const {chromium}=require('./polish67.cjs'),assert=require('node:assert/strict'),fs=require('node:fs'),path=require('node:path')
;(async()=>{
 const {career35,players35}=await import('./bot35.mjs'),exe=process.env.CHROMIUM||(fs.existsSync('/usr/bin/chromium')?'/usr/bin/chromium':undefined)
 const base=career35(players35.good,2,1).c;Object.assign(base,{event:false,stage:'hub',energy:90,badgeNotice:[]})
 for(const k of ['report','seed','story','rondo50','trainingKey','sessionResult'])delete base[k];delete base.world.saga40?.show;delete base.world.talk;delete base.world.retry;base.world.signedSR=0
 const b=await chromium.launch(exe?{executablePath:exe}:{}),dir=path.join(__dirname,'ios/Web')
 for(const [kind,ms] of [['match',0],['match',380],['match',900],['train',0],['train',800],['leave',300]]){
  const x=await b.newContext({viewport:{width:390,height:844}}),p=await x.newPage(),errors=[];p.on('pageerror',e=>errors.push(e.message))
  await p.route('http://game.test/**',r=>{const f=path.join(dir,decodeURIComponent(new URL(r.request().url()).pathname));fs.existsSync(f)&&fs.statSync(f).isFile()?r.fulfill({path:f}):r.fulfill({status:404,body:''})})
  await p.goto('http://game.test/index.html');await p.evaluate(c=>{localStorage['ot.lang']='"pl"';localStorage['ot.szatnia.1.1']=JSON.stringify(c)},base);await p.reload();await p.waitForSelector('.home')
  const click=q=>p.evaluate(q=>document.querySelector(q).click(),q)
  if(kind==='leave'){await click('[data-id=play]');await p.waitForTimeout(600);await click('[data-id=home]')}
  await click(kind==='match'?'[data-id=play]':'nav [data-id=train]');await p.waitForTimeout(ms);await click(kind==='match'?'[data-id=kickoff]':'[data-id^=drill]')
  let f;for(let i=0;i<80&&!(f=p.frames().find(f=>f.url().includes('match.html')));i++)await p.waitForTimeout(250)
  assert.ok(f,kind+ms+' the match never opened');await f.waitForFunction(()=>window.otCareer?.playerName&&!window.otStart92,null,{timeout:30000})
  if(kind==='match')await f.waitForSelector('#feed li',{state:'attached',timeout:30000});else assert.ok(Number.isInteger(await f.evaluate(()=>window.otCareer.exercise)))
  assert.deepEqual(errors,[],kind+ms);await x.close()
 }
 await b.close();console.log('v92 ok')
})().catch(e=>{console.error(e);process.exit(1)})
