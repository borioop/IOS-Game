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
  const config={...setup({...rookie('Jan','Napastnik',19),seed:127}),trial:false,venue:'town',limit:6}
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
  await page.waitForSelector('#pace',{state:'visible'})
  await page.click('#pace')
  await page.waitForFunction(()=>document.querySelector('#pace').textContent.includes('Wysoka'))
  await page.screenshot({path:'/tmp/feed16.png'})
  await go()
  await page.waitForSelector('#pace',{state:'hidden'})
  for(const [sky,hour] of [['clear','Rano'],['rain','Zachód'],['snow','Noc']]){
    await page.evaluate(async([sky,hour])=>{
      const {climate}=await import('./weather.mjs')
      for(let i=1;i<2000;i++){
        const w=climate(i,5)
        if(w.sky===sky&&w.hour===hour){
          game.state.weather=game.state.ball.surface=w
          game.state.wind=w.wind
          return
        }
      }
      throw Error('missing weather')
    },[sky,hour])
    await page.waitForTimeout(300)
    await page.screenshot({path:'/tmp/'+sky+'16.png'})
  }
  assert.deepEqual(errors,[])
 }finally{await browser.close()}
})()
