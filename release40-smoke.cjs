// Real browser check of v40: the page of summer news, the coach, the chronicle and
// the market of a bankrupt club. node release40-smoke.cjs [folder]
const {chromium}=require('./polish67.cjs')
const assert=require('node:assert/strict')
const fs=require('node:fs')
;(async()=>{
 const shots=process.argv[2],exe=process.env.CHROMIUM||(fs.existsSync('/usr/bin/chromium')?'/usr/bin/chromium':undefined)
 const {rookie,sign,settle,resume}=await import('./career.mjs')
 const {accept}=await import('./world.mjs')
 const {chooseStory}=await import('./stories.mjs')
 const c=Object.assign(rookie('Jan Lis','Napastnik',9),{trial:4,stage:'offer',nationality:0})
 sign(c,0);c.event=false
 let s=11,summer,market
 const rnd=()=>(s=s*48271%2147483647)/2147483647
 for(let k=1;k<400&&!summer;k++){
  const g=rnd()<.6?1:0;c.seed=k
  settle(c,{seed:k,success:3,goals:g,assists:0,score:[g+(rnd()<.4?1:0),rnd()<.4?1:0],rating:7,energyUsed:20,shots:4,minutes:90,timeline:[],actions:[]})
  if(c.story!=null)[0,1].some(i=>chooseStory(c,i))
  delete c.badgeNotice
  if(c.season===3&&c.world.market?.summer)market=JSON.parse(JSON.stringify(c))
  if(c.world.market?.forced)accept(c,0)
  resume(c)
  if(c.season===4&&c.world.saga40.show)summer=JSON.parse(JSON.stringify(c))
  else if(c.world.saga40?.show)delete c.world.saga40.show
 }
 assert.ok(summer&&market)
 const w=summer.world
 // One story of the player's own club, so the marked card is on the page.
 w.saga40.news.push({kind:'trener',id:w.me,text:'Adam Kos odchodzi do silniejszego klubu. Nowy trener to '+w.coach40.name})
 Object.assign(market.world.market,{fold:true,forced:true});market.reportStep='result'
 const b=await chromium.launch(exe?{executablePath:exe}:{})
 try{
 await Promise.all([[390,844],[320,568],[430,932]].map(async([width,height])=>{
  const p=await b.newPage({locale:'pl-PL',viewport:{width,height},hasTouch:true,isMobile:true,deviceScaleFactor:2}),errors=[]
  p.on('pageerror',e=>errors.push(String(e)));p.setDefaultTimeout(20000)
  await p.route('http://game.test/**',r=>r.fulfill({path:'career.html',contentType:'text/html'}))
  const open=async save=>{
   await p.goto('http://game.test/')
   await p.evaluate(c=>{localStorage.clear();localStorage['ot.szatnia.1.1']=JSON.stringify(c)},save)
   await p.reload();await p.waitForTimeout(250)
  }
  // v52: the scenes after a final or a gala come before the summary of the season.
  const scenes=async()=>{while(await p.locator('.scene52').count())for(const id of ['open52','answer52x0','scene52x']){const b=p.locator('[data-id='+id+']');if(await b.count())await b.tap()}}
  const saved=()=>p.evaluate(()=>JSON.parse(localStorage['ot.szatnia.1.1']))
  const snap=async(name,target,full)=>shots&&(target?p.locator(target).first():p).screenshot({path:shots+'/'+name+'-'+width+'.png',...(full?{fullPage:true}:{})})
  const fits=root=>p.evaluate(root=>({wide:document.body.scrollWidth-document.documentElement.clientWidth,
   cut:[...document.querySelectorAll(root+' :is(strong,span,small,b,h3,em)')].filter(e=>e.scrollWidth>e.clientWidth+1&&getComputedStyle(e).display!=='inline').map(e=>e.textContent)}),root)
  const good={wide:0,cut:[]}
  await open(summer);await snap('summer');await snap('summer-full',null,true)
  assert.equal(await p.locator('nav').count(),0)
  assert.ok(await p.locator('.news40').count()>=4);assert.equal(await p.locator('.news40.mine40').count()>=1,true)
  // Every active country plus the national tournaments that finished this summer.
  const {lands}=await import('./lands90.mjs'),{crown83}=await import('./tour83.mjs')
  const international=w.history.at(-1).history.filter(([title,id])=>id!=null&&crown83(title))
  assert.equal(await p.locator('.champs40 > div').count(),lands.length+international.length)
  assert.deepEqual(await fits('.lato40'),good)
  await p.$eval('[data-id=summer40]',b=>b.click())
  assert.equal(await p.locator('.locker').count(),1);assert.equal((await saved()).world.saga40.show,undefined)
  // The coach in the chapter about relations.
  await p.$eval('[data-id=shop]',b=>b.click());await p.$eval('[data-life=relacje]',b=>b.click());await p.locator('#part-relacje .panel87').last().scrollIntoViewIfNeeded();await p.waitForTimeout(250)
  assert.ok((await p.locator('#part-relacje').innerText()).toLowerCase().includes(w.coach40.name.toLowerCase()))
  assert.deepEqual(await fits('#part-relacje .panel87'),good);await snap('coach','#part-relacje .panel87')
  // The chronicle under the history of the world.
  await p.tap('nav [data-id=club]')
  await p.locator('[data-id=league]').first().evaluate(b=>b.click())
  const history=await p.locator('#boards select option').evaluateAll(a=>a.findIndex(o=>o.textContent==='Historia świata'))
  await p.$eval('#boards select',(s,i)=>{s.value=i;s.dispatchEvent(new Event('change',{bubbles:true}))},String(history));await p.locator('.chron40').scrollIntoViewIfNeeded();await p.waitForTimeout(200)
  assert.ok(await p.locator('.chron40 div').count()>=3);assert.deepEqual(await fits('.chron40'),good);await snap('chronicle')
  // A bankrupt club: no way back, only new offers.
  await open(market);await scenes();await p.waitForTimeout(200)
  assert.equal(await p.locator('[data-id=continue]').count(),0)
  assert.ok((await p.locator('main').innerText()).includes('Klub stracił płynność'))
  await p.getByText('Klub stracił płynność').scrollIntoViewIfNeeded();await snap('fold')
  assert.deepEqual(errors,[])
  await p.close()
 }))
 console.log('v40 the changing world: ok')
 }finally{await b.close()}
})().catch(e=>{console.error(e);process.exit(1)})
