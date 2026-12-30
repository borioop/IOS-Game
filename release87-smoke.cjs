// v87: the new look, seen by a player in several languages: shirts without a plate, growth
// under the trainings, news in the locker room, one place on the page. node release87-smoke.cjs [folder]
const {chromium,devices}=require('./polish67.cjs'),assert=require('node:assert/strict'),fs=require('node:fs')
;(async()=>{
 const {career35,players35}=await import('./bot35.mjs'),{dot86}=await import('./fresh86.mjs')
 const dir=process.argv[2],exe=process.env.CHROMIUM||(fs.existsSync('/usr/bin/chromium')?'/usr/bin/chromium':undefined)
 const base=career35(players35.good,3,1).c
 Object.assign(base,{event:false,stage:'hub',energy:90,badgeNotice:[],cash:5e6,goals:15})
 for(const k of ['report','seed','story','rondo50','trainingKey','sessionResult','seen86'])delete base[k];delete base.world.saga40?.show;delete base.world.talk;delete base.world.retry;base.world.signedSR=0
 base.joy39={pick:'slizg',open:['slizg','choragiewka'],used:{}}
 for(const k of Object.keys(base.ties))base.ties[k]=50
 // Whatever is open at the start has been seen.
 dot86(base,'profile');base.seen86.shop=base.season
 const news=structuredClone(base);news.joy39.open.push('salto');news.kept22=5;news.seen86.titles=news.seen86.titles.filter(t=>t!=='Człowiek słowa');news.seen86.shop=base.season-1
 const b=await chromium.launch(exe?{executablePath:exe}:{}),errors=[]
 await Promise.all([[390,844,'pl'],[320,568,'tr'],[375,667,'de'],[820,1180,'en']].map(async([width,height,lang])=>{
  const x=await b.newContext({...devices['iPhone 13'],locale:'pl-PL',viewport:{width,height},deviceScaleFactor:dir?2:1}),p=await x.newPage(),name=lang+width
  p.setDefaultTimeout(20000);p.on('pageerror',e=>errors.push(name+' '+e.message))
  await p.route('http://game.test/**',r=>r.fulfill({path:'career.html',contentType:'text/html'}));await p.goto('http://game.test/')
  const load=async c=>{await p.evaluate(([c,l])=>{localStorage['ot.szatnia.1.1']=JSON.stringify(c);localStorage['ot.lang']=JSON.stringify(l)},[c,lang]);await p.reload();await p.waitForSelector('.home');await p.waitForTimeout(200)}
  const go=async id=>{await p.tap('nav [data-id='+id+']');await p.waitForTimeout(120);assert.ok(await p.evaluate(()=>document.documentElement.scrollWidth<=innerWidth),name+' '+id+' is not wider than the screen')}
  const shot=async n=>{if(dir){await p.waitForTimeout(250);await p.screenshot({path:dir+'/'+name+'-'+n+'.png'})}}
  // Between the bars at the top and the menu.
  const seen=q=>p.evaluate(q=>{const r=document.querySelector(q).getBoundingClientRect(),j=document.querySelector('.jump33'),n=document.querySelector('nav').getBoundingClientRect();return r.top>=(j?j.getBoundingClientRect().bottom:0)-1&&r.top<n.top-40},q)
  const marked=q=>p.evaluate(q=>[...document.querySelectorAll(q+' mark.tag68')].some(m=>{const r=m.getBoundingClientRect();return r.top>0&&r.bottom<innerHeight}),q)
  // 1. The locker room names what is new, in the place of the old photo session.
  await load(base);assert.equal(await p.locator('[data-id=todo51xnews87]').count(),0,'nothing new, no tile');assert.equal(await p.locator('.gauges67 .dot43').count(),0)
  await load(news);const tile=p.locator('[data-id=todo51xnews87]');assert.equal(await tile.count(),1);assert.equal(await p.locator('.gauges67 .dot43').count(),1);await tile.scrollIntoViewIfNeeded();await shot('szatnia')
  if(lang!=='pl')assert.doesNotMatch(await tile.innerText(),/Cieszynka|Nowa|Twój/i)
  await tile.tap();await p.waitForTimeout(900);assert.deepEqual(await p.evaluate(()=>[...document.querySelectorAll('#part-wyglad :is(.studio88,.titles43,.joy39)')].map(e=>e.className.split(' ')[0])),['studio88','titles43','joy39'],'the title and the celebration under the look');assert.ok(await p.locator('mark.tag68').count()>=2);assert.ok(await marked('.joy39'),name+' the celebration the tile names is in sight, not the title');await shot('nowosc')
  await go('home');assert.equal(await p.locator('[data-id=todo51xnews87]').count(),0,'seen, so gone')
  // 2. Growth under the trainings, not in the profile.
  await go('train');assert.equal(await p.locator('#part-rozwoj').count(),1);assert.equal(await p.locator('#part-rozwoj .bars47').count(),1);await p.locator('#part-rozwoj').scrollIntoViewIfNeeded();await shot('rozwoj')
  await go('profile');assert.equal(await p.locator('#part-rozwoj').count(),0)
  // 3. The shirts: the name on the shirt itself, one picture for a club, silent for VoiceOver.
  await p.locator('.shirts48').scrollIntoViewIfNeeded();await shot('koszulki')
  assert.ok(await p.locator('.shirts48 figure').count()>=1);assert.equal(await p.locator('.shirts48 svg rect').count(),0);assert.equal(await p.locator('.shirts48 svg:not([aria-hidden=true])').count(),0)
  assert.ok(await p.evaluate(()=>[...document.querySelectorAll('.shirts48 svg')].every(s=>{const r=s.getBoundingClientRect();return [...s.querySelectorAll('text')].every(t=>{const q=t.getBoundingClientRect();return q.width&&q.left>=r.left&&q.right<=r.right})})),name+' the name fits the shirt')
  // 4. The task of the day leads to its card.
  await go('home');const day=p.locator('[data-id=day58]');if(await day.count()){await day.first().tap();await p.waitForTimeout(300);assert.ok(await seen('#dzien87'),name+' the task is in sight')}
  // 5. Titles: a chapter is a second level, a card in it a third.
  await go('club');assert.equal(await p.locator('.part33 .pano [aria-level="2"]').count(),0);assert.ok(await p.locator('.part33 .pano [aria-level="3"]').count()>5)
  // 6. An open explanation stays open, and only that one, in every language.
  await go('shop');const folds=()=>p.evaluate(()=>[...document.querySelectorAll('details')].map((d,i)=>d.open?i:-1).filter(i=>i>=0)),last=p.locator('.shelf.brief87 details').last();await last.evaluate(d=>d.open=true);const open=await folds()
  await p.evaluate(()=>[...document.querySelectorAll('#part-majatek .product .primary:not(:disabled)')][0].click());await p.waitForTimeout(200);assert.deepEqual(await folds(),open,name+' the folds');assert.equal(open.length,1)
  // 7. The cards of a sponsor and of the staff: a photo in every one, no empty strip.
  assert.deepEqual(await p.evaluate(()=>[...document.querySelectorAll('.product:has(.facts87)')].filter(c=>{const h=e=>c.querySelector(e).getBoundingClientRect().height;return h('.offerPic')<123||Math.abs(c.getBoundingClientRect().height-2-h('.offerPic')-h('.facts87')-h('.primary'))>2}).map(c=>c.innerText)),[],name+' sponsor cards')
  await p.locator('.brief87').first().scrollIntoViewIfNeeded();await shot('sponsorzy')
  // 8. A choice leaves the page where it was, also without the help of the browser (Safari gives none).
  await p.addStyleTag({content:'*{overflow-anchor:none!important}'});await go('club');await p.evaluate(()=>document.querySelector('.doors66').scrollIntoView({block:'center'}));await p.waitForTimeout(150)
  const place=()=>p.evaluate(()=>document.querySelector('.doors66').getBoundingClientRect().top),was=await place()
  for(const d of ['nauka','druzyna','bliscy']){await p.locator('.doors66 [data-id=eve66'+d+']').evaluate(b=>b.click());await p.waitForTimeout(120);assert.ok(Math.abs(await place()-was)<2,name+' jumps after '+d+': '+was+' '+await place())}
  await x.close()
 }))
 assert.deepEqual(errors,[]);await b.close();console.log('v87 ok')
})().catch(e=>{console.error(e);process.exit(1)})
