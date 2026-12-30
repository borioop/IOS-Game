// v86: the red dot of the bottom bar, seen by a player: it is lit for a new thing, the
// chapter and the thing itself are marked, a visit puts it out. node release86-smoke.cjs [folder]
const {chromium,devices}=require('./polish67.cjs'),assert=require('node:assert/strict'),fs=require('node:fs')
;(async()=>{
 const {career35,players35}=await import('./bot35.mjs')
 const dir=process.argv[2],exe=process.env.CHROMIUM||(fs.existsSync('/usr/bin/chromium')?'/usr/bin/chromium':undefined)
 const base=career35(players35.good,2,1).c
 Object.assign(base,{event:false,stage:'hub',energy:90,badgeNotice:[]})
 for(const k of ['report','seed','story','rondo50','trainingKey','sessionResult','seen86'])delete base[k];delete base.world.saga40?.show;delete base.world.talk;delete base.world.retry;base.world.signedSR=0;base.goals=15
 base.joy39={pick:'slizg',open:['slizg','choragiewka'],used:{}}
 for(const k of Object.keys(base.ties))base.ties[k]=50
 const news=structuredClone(base);news.seen86={joys:['slizg','choragiewka'],titles:['Nadzieja podwórka'],styles:[],shop:3}
 news.joy39.open.push('salto');news.titles43={open:['Nadzieja podwórka','Człowiek słowa']}
 news.character20={games:Array.from({length:10},()=>[4,4,0,0,0,0,0,0])}
 const b=await chromium.launch(exe?{executablePath:exe}:{}),errors=[]
 await Promise.all([[390,844,'pl'],[320,568,'de'],[375,667,'tr'],[820,1180,'en']].map(async([width,height,lang])=>{
  const x=await b.newContext({...devices['iPhone 13'],locale:'pl-PL',viewport:{width,height},deviceScaleFactor:dir?2:1}),p=await x.newPage(),name=lang+width
  p.setDefaultTimeout(20000);p.on('pageerror',e=>errors.push(name+' '+e.message))
  await p.route('http://game.test/**',r=>r.fulfill({path:'career.html',contentType:'text/html'}));await p.goto('http://game.test/')
  const load=async c=>{await p.evaluate(([c,l])=>{localStorage['ot.szatnia.1.1']=JSON.stringify(c);localStorage['ot.lang']=JSON.stringify(l)},[c,lang]);await p.reload();await p.waitForSelector('.home');await p.waitForTimeout(200)}
  const lit=()=>p.evaluate(()=>[...document.querySelectorAll('nav .dot43')].map(e=>e.dataset.id).filter(x=>x!=='club')),shot=async n=>{if(dir){await p.waitForTimeout(250);await p.screenshot({path:dir+'/'+name+'-'+n+'.png'})}}
  // Nothing sticks out, the dot lies inside its button and not on the word.
  const check=async n=>assert.deepEqual(await p.evaluate(()=>{const out=[];if(document.documentElement.scrollWidth>innerWidth)out.push('page '+document.documentElement.scrollWidth)
    for(const e of document.querySelectorAll('.jump33 .dot86,mark.tag68')){const r=e.getBoundingClientRect(),q=e.parentElement.getBoundingClientRect();if(r.width&&(r.left<q.left-1||r.right>q.right+1))out.push('out '+e.innerText)}
    for(const e of document.querySelectorAll('.jump33 button')){const t=document.createRange();t.selectNodeContents(e.firstChild);const w=t.getBoundingClientRect(),r=e.getBoundingClientRect();if(e.matches('.dot86')&&w.right>r.right-3&&w.top<r.top+13)out.push('dot on the word '+e.innerText)}
    return out}),[],name+' '+n)
  // 1. An old save: the season's goods are news, what was won before is not.
  await load(base);assert.deepEqual(await lit(),['shop']);await check('home');await shot('szatnia')
  await p.tap('nav [data-id=shop]');assert.deepEqual(await lit(),[]);assert.equal(await p.locator('.jump33 .dot86[data-part=majatek]').count(),1);await check('shop');await shot('styl')
  await p.tap('.jump33 [data-part=majatek]');await p.waitForTimeout(900);assert.equal(await p.locator('.jump33 .dot86').count(),0);assert.ok(await p.locator('.fresh68').isVisible());await shot('majatek')
  await p.tap('nav [data-id=home]');assert.deepEqual(await lit(),[]);await p.reload();await p.waitForSelector('.home');assert.deepEqual(await lit(),[],'out after a new start too')
  // 2. A celebration, a title and a style: one dot, the chapter leads to the new thing.
  await load(news);assert.deepEqual(await lit(),['profile']);await shot('nowosc')
  await p.tap('nav [data-id=profile]');assert.deepEqual(await lit(),[]);assert.deepEqual(await p.evaluate(()=>[...document.querySelectorAll('.jump33 .dot86')].map(e=>e.dataset.part)),['wyglad','charakter'],'v91: a title and a celebration stand under the look');await check('profile');await shot('profil')
  assert.equal(await p.locator('mark.tag68').count(),3);assert.equal(await p.locator('.joy39 details[open]').count(),1);assert.equal(await p.locator('.titles43 details[open]').count(),1)
  await p.tap('.jump33 [data-part=wyglad]');await p.waitForTimeout(900);assert.deepEqual(await p.evaluate(()=>[...document.querySelectorAll('.jump33 .dot86')].map(e=>e.dataset.part)),['charakter']);await shot('wyglad')
  assert.ok(await p.evaluate(()=>{const r=document.querySelector('mark.tag68').closest('button').getBoundingClientRect(),b=document.querySelector('.jump33').getBoundingClientRect(),n=document.querySelector('nav').getBoundingClientRect();return r.top>=b.bottom&&r.bottom<=n.top}),name+' the new thing is in sight')
  await p.locator('.joy39 mark').scrollIntoViewIfNeeded();await check('joys');await shot('cieszynka');await p.locator('.titles43 mark').scrollIntoViewIfNeeded();await check('titles');await shot('tytul')
  await p.tap('.jump33 [data-part=charakter]');await p.waitForTimeout(900);assert.equal(await p.locator('.jump33 .dot86').count(),0);await shot('charakter')
  // 3. Chosen: the mark goes away from it, the two others wait until the page is left.
  await p.locator('.joy39 button:has(mark)').tap();await p.waitForTimeout(150);assert.equal(await p.locator('.joy39 mark').count(),0);assert.equal(await p.locator('mark.tag68').count(),2);assert.equal(await p.locator('.jump33 .dot86').count(),0)
  assert.equal(await p.evaluate(()=>JSON.parse(localStorage['ot.szatnia.1.1']).joy39.pick),'salto')
  if(lang!=='pl')assert.doesNotMatch(await p.locator('nav').textContent()+await p.locator('.jump33').textContent()+(await p.locator('mark').allTextContents()).join(),/Nowe/)
  await p.tap('nav [data-id=home]');await p.tap('nav [data-id=profile]');assert.equal(await p.locator('mark.tag68').count(),0);assert.equal(await p.locator('.joy39 details[open]').count(),0);assert.deepEqual(await lit(),[])
  // 4. Only a title, far down its list: the chapter leads to that very title.
  const one=structuredClone(news);one.seen86.joys.push('salto');one.seen86.styles=['Lider','Indywidualista'];one.titles43.open.push('Król strzelców');one.seen86.titles.push('Człowiek słowa')
  await load(one);assert.deepEqual(await lit(),['profile']);await p.tap('nav [data-id=profile]');assert.equal(await p.locator('mark.tag68').count(),1);await p.tap('.jump33 [data-part=wyglad]');await p.waitForTimeout(1100);await shot('daleki')
  assert.ok(await p.evaluate(()=>{const r=document.querySelector('.titles43 mark').closest('button').getBoundingClientRect(),b=document.querySelector('.jump33').getBoundingClientRect(),n=document.querySelector('nav').getBoundingClientRect();return r.top>=b.bottom&&r.bottom<=n.top}),name+' the far title is in sight')
  // 5. v91: two kinds of news at once. The tile of the locker room leads to the one it names.
  for(const [q,change] of [['.joy39',c=>{c.seen86.styles=['Lider','Indywidualista']}],['.traits20',c=>{c.seen86.joys.push('salto')}]]){
   const two=structuredClone(news);change(two);await load(two);await p.locator('[data-id=todo51xnews87]').tap();await p.waitForTimeout(900)
   assert.ok(await p.locator('.titles43 mark').count(),name+' a title is new as well')
   assert.ok(await p.evaluate(q=>{const r=document.querySelector(q+' mark.tag68').getBoundingClientRect();return r.top>0&&r.bottom<innerHeight},q),name+' the tile leads to '+q);await shot('kafel'+q.slice(1))
  }
  await x.close()
 }))
 assert.deepEqual(errors,[]);await b.close();console.log('v86 ok')
})().catch(e=>{console.error(e);process.exit(1)})
