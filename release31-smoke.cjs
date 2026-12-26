const {chromium}=require('./polish67.cjs')
const assert=require('node:assert/strict')
;(async()=>{
 const b=await chromium.launch({executablePath:process.env.CHROMIUM||'/usr/bin/chromium'})
 try{
 const width=Number(process.argv[2]||390),height=Number(process.argv[3]||844)
 const p=await b.newPage({locale:'pl-PL',viewport:{width,height},hasTouch:true,isMobile:true})
 const errors=[]
 p.on('pageerror',e=>errors.push(String(e)))
 p.setDefaultTimeout(15000)
 const {rookie,sign,settle,resume,setup}=await import('./career.mjs')
 const {generate,seedFor}=await import('./match.mjs')
 const c=Object.assign(rookie('Jan Lis','Napastnik',9),{trial:4,stage:'offer',nationality:0,report:{seed:4242}})
 sign(c,0);c.event=false
 await p.route('http://game.test/**',r=>r.fulfill({path:r.request().url().includes('match')?'one-touch.html':'career.html',contentType:'text/html'}))

 // 1. The scoreboard, the buttons and the lines already shown stay in place.
 const game={...setup({...c,seed:77123}),seed:77123}
 await p.addInitScript(()=>{const g=sessionStorage.game;if(g)window.otCareer=JSON.parse(g)})
 await p.goto('http://game.test/match')
 const open=async config=>{
  await p.evaluate(g=>{sessionStorage.game=JSON.stringify(g);for(const k of Object.keys(localStorage))if(k.startsWith('ot.match'))delete localStorage[k]},config)
  await p.goto('http://game.test/match?debug')
  await p.waitForSelector('.team28')
 }
 await open(game)
 const places=()=>p.evaluate(()=>['#feed .clock','#line31','#conditions','#feed ol','#act31','.team28 i','.result28 small'].map(s=>{const r=document.querySelector(s).getBoundingClientRect();return [Math.round(r.top),Math.round(r.height)].join()}).join(' '))
 await p.evaluate(()=>{
  game.feed.auto=false
  for(let i=0;i<9;i++)game.feed.lines.push({minute:46+i*4,tone:i===4?'goal':'info',score:i<4?[0,0]:[1,0],text:i===4?'GOL! Kontra trzech na dwóch rozegrana wzorowo!':'Walka o każdy metr w środku pola.'})
 })
 const seen=new Set(),tops=[]
 for(let i=0;i<14;i++){
  seen.add(await places())
  tops.push(await p.evaluate(()=>document.querySelector('.team28').getBoundingClientRect().top))
  await p.waitForTimeout(340)
 }
 assert.equal(seen.size,1,'nothing moves while lines appear: '+[...seen].join(' | '))
 assert.ok(tops[0]<height*.12,'crests are at the top')
 await p.waitForSelector('#go:visible')
 assert.equal(await p.locator('.result28 b').innerText(),'1 – 0')
 assert.equal(await p.locator('#line31 i').count(),1)
 assert.match(await p.locator('#forecast').innerText(),/°C/)
 assert.ok(await p.evaluate(()=>document.body.scrollWidth<=innerWidth))
 await p.screenshot({path:'/tmp/feed31-'+width+'.png'})

 // 2. Only the captain sees the offside line.
 const pixels=()=>p.evaluate(()=>{
  const c=document.querySelector('canvas'),d=c.getContext('2d').getImageData(0,0,c.width,c.height).data
  let n=0
  for(let i=0;i<d.length;i+=4)if(d[i]>240&&d[i+1]>200&&d[i+1]<230&&d[i+2]>50&&d[i+2]<95)n++
  return n
 })
 const counts=[]
 for(const captain of [false,true]){
  const seed=seedFor('pass',5000)
  await open({...game,seed,rights:{...game.rights,captain}})
  await p.evaluate(()=>document.querySelector('#go').click())
  await p.waitForTimeout(500)
  assert.equal(await p.evaluate(()=>!!game.state.captain31),captain)
  counts.push(await pixels())
  if(captain)await p.screenshot({path:'/tmp/offside31-'+width+'.png'})
 }
 assert.ok(counts[1]>counts[0]+600,'line drawn for the captain: '+counts)

 // 3. One basic offer, talks inside the same card.
 let i=0
 while(!c.world.market){
  c.seed=5e6+i++
  settle(c,{seed:c.seed,rating:8.4,score:[2,0],success:3,goals:1+i%2,assists:0,energyUsed:20});delete c.story;delete c.badgeNotice
  if(!c.world.market)resume(c)
 }
 c.reportStep='result'
 await p.goto('http://game.test/')
 const save=()=>p.evaluate(()=>JSON.parse(localStorage['ot.szatnia.1.1']).world.market)
 await p.evaluate(c=>{delete sessionStorage.game;localStorage['ot.szatnia.1.1']=JSON.stringify(c)},c)
 await p.reload()
 const card=p.locator('#offer26x0')
 await card.waitFor()
 assert.equal(await card.locator('[data-id^=deal]').count(),1,'one way to sign')
 assert.equal(await card.locator('.talk31').count(),0)
 await p.click('[data-id=haggle0]')
 await p.click('[data-id=ask31salaryx0]')
 const reply=await card.locator('.reply31').boundingBox()
 assert.ok(reply.y>=0&&reply.y+reply.height<=height,'the answer is on the screen')
 assert.equal(await p.locator('[data-id=ask31salaryx0]').count(),0)
 assert.deepEqual((await save()).offers[0].talk31.done,['salary'])
 assert.ok((await card.locator('.reply31').innerText()).length>8)
 await p.click('[data-id=ask31yearsx0]')
 assert.ok(await p.evaluate(()=>document.body.scrollWidth<=document.documentElement.clientWidth))
 assert.deepEqual(await p.locator('.card26, .card26 *').evaluateAll(nodes=>nodes.filter(el=>el.clientWidth&&el.scrollWidth>el.clientWidth+2).map(el=>el.outerHTML.slice(0,100))),[])
 await card.screenshot({path:'/tmp/talks31-'+width+'.png'})
 const {salary}=(await save()).offers[0]
 await p.click('[data-id=deal0]')
 assert.equal((await save()).signed.salary,salary)
 assert.deepEqual(errors,[])
 console.log('v31 OK',width)
 }finally{await b.close()}
})().catch(e=>{console.error(e);process.exitCode=1})
