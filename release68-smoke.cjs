// v68: the new things of a season in the shop, the paper after a cup that falls once
// and goes on through an answer, and the crests of the summer page.
const {chromium}=require('./polish67.cjs'),assert=require('node:assert/strict'),fs=require('node:fs')
;(async()=>{
 const dir=process.argv[2],exe=process.env.CHROMIUM||(fs.existsSync('/usr/bin/chromium')?'/usr/bin/chromium':undefined)
 const {career35,players35}=await import('./bot35.mjs'),{settle,resume,setup,absent,skip}=await import('./career.mjs'),{accept}=await import('./world.mjs'),{chooseStory}=await import('./stories.mjs'),{news68}=await import('./shop.mjs'),{newDeals93}=await import('./sponsors93.mjs')
 const {c}=career35(players35.great,2,1)
 const shop=JSON.parse(JSON.stringify(c));Object.assign(shop,{stage:'hub',season:3,cash:9000,event:false});for(const k of ['report','scenes52','badgeNotice','story'])delete shop[k];delete shop.world.saga40.show
 const lato=JSON.parse(JSON.stringify(shop));lato.world.saga40.show=true
 for(let i=0;i<90;i++){
  if(c.stage==='report'){if(c.scenes52?.length)break;if(c.story!=null&&!chooseStory(c,0))chooseStory(c,1);if(c.world.market?.forced)accept(c,0);resume(c)}
  if(absent(c))skip(c)
  else{setup(c);c.seed=1+i;settle(c,{seed:c.seed,score:[3,0],goals:2,assists:1,success:9,rating:9.2,completedPasses:9,passes:10,shots:4,energyUsed:20,actions:[{kind:'shot',ok:true,goal:true,minute:30,distance:29,gesture:{spin:.8}}],minutes:90,timeline:[]})}
 }
 assert.ok(c.scenes52?.length)
 const b=await chromium.launch(exe?{executablePath:exe}:{}),errors=[]
 for(const [w,h,lang] of [[390,844,'pl'],[320,568,'en'],[820,1180,'en']]){
  const x=await b.newContext({locale:lang==='en'?'en-GB':'pl-PL',viewport:{width:w,height:h},hasTouch:true,isMobile:true,deviceScaleFactor:2}),p=await x.newPage()
  p.on('pageerror',e=>errors.push(lang+w+' '+e));p.setDefaultTimeout(12000)
  await p.route('http://game.test/**',r=>r.fulfill({path:'career.html',contentType:'text/html'}));await p.goto('http://game.test/')
  const load=async s=>{await p.evaluate(({s,lang})=>{localStorage.clear();localStorage['ot.szatnia.1.1']=JSON.stringify(s);localStorage['ot.lang']=JSON.stringify(lang)},{s,lang});await p.reload()}
  const saved=()=>p.evaluate(()=>JSON.parse(localStorage['ot.szatnia.1.1'])),shot=n=>dir&&p.screenshot({path:dir+'/v68-'+n+'-'+lang+w+'.png'}),wide=()=>p.evaluate(()=>document.documentElement.scrollWidth<=innerWidth)
  // 1. The shop names what opened this season and puts it first; a gift works at once.
  await load(shop);await p.locator('nav [data-id=shop]').first().tap();await p.waitForSelector('.fresh68');assert.ok(await wide())
  const fresh=news68(shop).length+newDeals93(shop).length;assert.ok(fresh>=3);assert.equal(await p.locator('.tag68').count(),fresh)
  if(lang==='en')assert.doesNotMatch(await p.locator('.fresh68').innerText(),/[ąćęłńśźż]/i)
  const gift=p.locator('[data-id=buyown68kuchnia]');await gift.scrollIntoViewIfNeeded();await shot('sklep');await gift.tap()
  assert.equal((await saved()).shop.life.kuchnia,true);const left=(await saved()).cash;assert.ok(left>=8550&&left<8600,'the price is taken, a medal may add a little: '+left);assert.ok(await gift.isDisabled());assert.equal(await p.locator('.tag68').count(),fresh-1)
  // 2. A crest beside every club of the summer.
  await load(lato);await p.waitForSelector('.lato40');assert.ok(await wide())
  const clubs=await p.locator('.club68').count()+2*await p.locator('.move68').count()+await p.locator('.champs40>div').count()
  assert.ok(clubs>10);assert.equal(await p.locator('.lato40 svg').count(),clubs);await shot('lato')
  // 3. The paper: one canvas that draws, goes on through an answer and then goes away.
  await load(c);await p.waitForSelector('canvas.paper52');await p.waitForTimeout(1200);await shot('konfetti')
  const inked=()=>p.evaluate(()=>{const e=document.querySelector('canvas.paper52'),d=e.getContext('2d').getImageData(0,0,e.width,e.height).data;let n=0;for(let i=3;i<d.length;i+=4)if(d[i])n++;return n})
  assert.ok(await inked()>300);await p.locator('[data-id^=answer52x]').first().tap();await p.waitForSelector('.said52');await p.waitForTimeout(120);assert.ok(await inked()>300,'the paper goes on after the answer')
  assert.equal(await p.locator('canvas.paper52').count(),1);assert.ok(await p.evaluate(()=>getComputedStyle(document.querySelector('.head52 h1')).opacity==='1'),'the title does not fade in again')
  await p.waitForFunction(()=>!document.querySelector('.paper52'),null,{timeout:15000});await x.close()
 }
 await b.close();assert.deepEqual(errors,[]);console.log('v68 shop, paper and crests smoke ok')
})().catch(e=>{console.error(e);process.exit(1)})
