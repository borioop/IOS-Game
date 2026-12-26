const {chromium}=require('./polish67.cjs')
const assert=require('node:assert/strict')
const fs=require('node:fs')
;(async()=>{
 const browser=await chromium.launch({executablePath:process.env.CHROMIUM||'/usr/bin/chromium'})
 try{
  const page=await browser.newPage({locale:'pl-PL',viewport:{width:390,height:844}})
  page.setDefaultTimeout(4000)
  const errors=[]
  page.on('pageerror',e=>{errors.push(e);console.error(e)})
  const {setup,rookie}=await import('./career.mjs')
  const config=setup({...rookie('Jan','Napastnik',19),seed:127})
  await page.addInitScript(c=>{
    window.otCareer=c
    addEventListener('message',e=>window.report=e.data.otReport)
  },{...config,inventory:{drinks:1}})
  await page.route('http://game.test/**',route=>{
    const file=new URL(route.request().url()).pathname.slice(1)
    if(file.startsWith('assets/')&&!file.includes('..'))return route.fulfill({path:file})
    if(!/^[a-zA-Z0-9]+\.(mjs|html)$/.test(file))return route.abort()
    return route.fulfill({body:fs.readFileSync(file),contentType:file.endsWith('html')?'text/html':'text/javascript'})
  })
  await page.goto('http://game.test/index.html?debug')
  const go=()=>page.evaluate(()=>document.querySelector('#go').click())
  await go()
  await page.reload()
  assert.equal(await page.evaluate(()=>game.state.hero===game.state.players.find(p=>p===game.state.hero)&&game.state.hero.number),19)
  // Actions come at random minutes, so half-time is met wherever it falls.
  let halves=0
  for(let i=0,guard=0;i<4&&guard<30;guard++){
    if(await page.locator('.break31').count()){
      halves++
      await page.waitForTimeout(380)
      await page.screenshot({path:'/tmp/half5.png'})
      await page.getByText('Wysokie',{exact:true}).click()
      await page.getByText('Napój +20',{exact:true}).click()
      await go()
      continue
    }
    if(await page.evaluate(()=>!!game.feed)){await go();continue}
    // Synthetic resolved moments exercise the bridge independently of touch accuracy.
    await page.evaluate(i=>{
      const s=game.state
      s.phase='end'
      s.final=s.bonus=i===3
      s.followUp=s.chainNext=null
      s.last=s.hero
      s.events=[{kind:i%2?'pass':'shot',number:19,contact:{power:.7}}]
      if(i%2)s.receiver={x:1,y:18}
      else s.finish='Gol!'
      document.querySelector('#next').click()
    },i)
    i++
  }
  assert.equal(halves,1)
  await go()
  await page.waitForFunction(()=>window.report)
  const r=await page.evaluate(()=>window.report)
  assert.equal(r.goals,2)
  assert.equal(r.completedPasses,2)
  assert.equal(r.workRate,'high')
  assert.equal(r.drinkUsed,true)
  assert.ok(r.energyUsed>0)
  await page.reload()
  await go()
  await page.waitForFunction(()=>window.report)
  assert.deepEqual(await page.evaluate(()=>window.report),r)
  assert.deepEqual(errors,[])
  console.log('Career engine bridge, half-time and resume passed')
 }finally{await browser.close()}
})().catch(e=>{console.error(e);process.exitCode=1})
