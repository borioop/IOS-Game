// v61: a season challenge that waits is announced on the first screen and stands first in the club.
const {chromium,devices}=require('./polish67.cjs'),assert=require('node:assert/strict'),fs=require('node:fs')
;(async()=>{
 const {rookie,sign}=await import('./career.mjs'),{offers43}=await import('./dare43.mjs')
 const dir=process.argv[2],exe=process.env.CHROMIUM||(fs.existsSync('/usr/bin/chromium')?'/usr/bin/chromium':undefined)
 const b=await chromium.launch(exe?{executablePath:exe}:{}),errors=[]
 await Promise.all([[390,844,'pl-PL'],[320,568,'en-US'],[834,1194,'pl-PL']].map(async([width,height,locale])=>{
  const x=await b.newContext({...devices['iPhone 13'],locale,viewport:{width,height},deviceScaleFactor:1}),p=await x.newPage()
  p.on('pageerror',e=>errors.push(e.message))
  await p.route('http://game.test/**',r=>r.fulfill({path:'career.html',contentType:'text/html'}))
  const c=Object.assign(rookie('Jan Lis','Napastnik',9),{trial:4,stage:'offer',nationality:0,tests:[]});sign(c,0);c.event=false;c.previewSeed=77
  const load=async()=>{await p.goto('http://game.test/');await p.evaluate(c=>{localStorage.clear();localStorage.setItem('ot.szatnia.1.1',JSON.stringify(c))},c);await p.reload()}
  const tap=id=>p.tap('main [data-id='+id+']')
  const saved=()=>p.evaluate(()=>JSON.parse(localStorage.getItem('ot.szatnia.1.1')))
  const n=offers43(c).length
  for(const answer of ['dare0','nodare61']){
   await load()
   // The strip is on the first screen, above the kick-off button.
   const strip=await p.locator('[data-id=dares61]').boundingBox(),kick=await p.locator('[data-id=play]').first().boundingBox()
   assert.ok(strip.height>=44&&strip.y+strip.height<=height,JSON.stringify(strip));assert.ok(kick.y+kick.height<=height,'the match is still one tap away')
   if(dir)await p.screenshot({path:dir+'/home'+width+'.png'})
   await tap('dares61')
   const title=await p.locator('.choose61 h2').boundingBox(),first=await p.locator('main [data-id=dare0]').boundingBox()
   assert.ok(title.y>=0&&title.y<height*.35,'the choice is at the top: '+title.y);assert.ok(first.y<height,'the first button is on the screen')
   assert.equal(await p.locator('.choose61 .dare43').count(),n);assert.equal(await p.locator('.dares43').count(),1)
   if(dir)await p.screenshot({path:dir+'/club'+width+'.png'})
   assert.ok(await p.evaluate(()=>document.documentElement.scrollWidth-innerWidth)<=0)
   assert.equal(await p.evaluate(()=>[...document.querySelectorAll('.choose61 button')].filter(e=>e.offsetHeight<44).length),0)
   await tap(answer)
   assert.equal(await p.locator('.choose61').count(),0);assert.equal(await p.locator('nav .dot43').count(),0)
   assert.equal(await p.locator('.dare43.on').count(),answer==='dare0'?1:0)
   const s=await saved();assert.equal(s.dareSeason43,s.season);assert.equal(!!s.dare43,answer==='dare0')
   await p.tap('nav [data-id=home]')
   assert.equal(await p.locator('[data-id=dares61]').count(),0)
  }
  await x.close()
 }))
 assert.deepEqual(errors,[])
 await b.close();console.log('v61: wyzwanie sezonu widać na pierwszym ekranie i wybiera się je jednym dotknięciem')
})().catch(e=>{console.error(e);process.exit(1)})
