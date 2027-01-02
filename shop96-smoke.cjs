// v96: the shelves of the shop show the road to every limit and the share of each card.
// node shop96-smoke.cjs [folder for screenshots]
const {chromium,devices}=require('./polish67.cjs'),assert=require('node:assert/strict'),fs=require('node:fs'),path=require('node:path')
;(async()=>{
 const {load,play}=await import('./bot90.mjs'),g=await load(__dirname)
 const dir=process.argv[2],exe=process.env.CHROMIUM||(fs.existsSync('/usr/bin/chromium')?'/usr/bin/chromium':undefined)
 let c;play(g,{seed:5,origin:3,nationality:3,seasons:1,skill:2},(name,x)=>{if(name==='match')c=structuredClone(x)})
 delete c.world.saga40?.show;delete c.scenes52;delete c.seed;c.event=false;c.season=9;c.cash=900000
 // A new career with a few things, and a career from before with its old limit.
 const fresh={...c,shop:{...c.shop,life:{f96:0,bike:true,flat:true,road:2,estate:1,ekspres:true,gory:true,kamper:true,sauna:true,kurtka:true,sygnet:true}}}
 const old={...c,shop:{...c.shop,life:{bike:true,flat:true,road:6,estate:3,ekspres:true}}}
 const b=await chromium.launch(exe?{executablePath:exe}:{}),errors=[]
 await Promise.all([[320,568,'pl'],[390,844,'en'],[320,568,'de'],[820,1180,'de'],[820,1180,'pl']].map(async([width,height,lang])=>{
  const x=await b.newContext({...devices['iPhone 13'],locale:'pl-PL',viewport:{width,height},deviceScaleFactor:dir?1.5:1}),p=await x.newPage(),name=lang+width
  p.setDefaultTimeout(20000);p.on('pageerror',e=>errors.push(name+' '+e.message))
  await p.route('http://game.test/**',r=>{const f=path.join(__dirname,'ios/Web',decodeURIComponent(new URL(r.request().url()).pathname).slice(1)||'index.html');return fs.existsSync(f)?r.fulfill({path:f}):r.abort()})
  const open=async c=>{await p.evaluate(([c,l])=>{localStorage.clear();localStorage['ot.lang']=JSON.stringify(l);localStorage['ot.asked57']='1';localStorage['ot.szatnia.1.1']=JSON.stringify(c)},[c,lang]);await p.reload();await p.waitForSelector('nav [data-id=club]');await p.locator('nav [data-id=shop]').tap();await p.waitForSelector('.uses95')}
  const read=()=>p.evaluate(()=>[...document.querySelectorAll('.shelf')].filter(s=>s.querySelector('.uses95')).map(s=>({title:s.querySelector('strong').textContent,
   cells:[...s.querySelectorAll('.use94')].map(e=>({text:e.innerText.replace(/\s+/g,' '),bar:getComputedStyle(e.querySelector('.walk96')).height,cut:[e,...e.querySelectorAll('span,b')].some(x=>x.scrollWidth>x.clientWidth+1)})),
   head:s.querySelector('.uses95>small').innerText,cards:[...s.querySelectorAll('.part94.on span')].map(e=>e.textContent),wide:[...s.querySelectorAll('.part94')].filter(e=>/ · .*\d%/.test(e.textContent)&&e.scrollWidth>e.clientWidth+1).map(e=>e.textContent+' '+e.scrollWidth+'>'+e.clientWidth)})))
  await p.goto('http://game.test/');await open(fresh)
  const shelves=await read();assert.ok(shelves.length>=5,name)
  for(const s of shelves){
   assert.ok(s.cells.length&&s.cells.every(x=>!x.cut&&x.bar==='3px'),name+' '+s.title+' '+JSON.stringify(s.cells))
   assert.deepEqual(s.wide,[],name+' '+s.title+' card text cut')
   // Nothing of a new career stands at a limit with a handful of things.
   assert.ok(s.cells.every(x=>!/100%/.test(x.text)),name+' '+s.title)
   if(lang==='pl')assert.ok(s.cards.every(t=>!/Energia po meczu \+|Kibice \+\d+ po wygranej/.test(t))&&s.cards.some(t=>/ · udział \d+%/.test(t)),name+' '+s.title)
   else assert.ok(s.cards.every(t=>!/udział|Energia/.test(t))&&!/Droga|Masz/.test(s.head),name+' '+s.title+' '+s.head+' '+s.cards[0])
  }
  const rest=shelves.find(s=>s.cells.some(x=>/\+10,\d|\+10\.\d/.test(x.text)));assert.ok(rest,name+JSON.stringify(shelves.map(s=>s.cells[0].text)))
  if(dir){const el=p.locator('.shelf',{has:p.locator('.uses95')}).nth(1);await el.scrollIntoViewIfNeeded();await p.waitForTimeout(250);await p.screenshot({path:dir+'/shop96-'+name+'.png'})}
  // The career from before keeps its sixteen and sees it as done.
  await open(old);const kept=await read();assert.ok(kept.some(s=>s.cells.some(x=>/\+16 \/ \+16 100%/.test(x.text))),name+' old')
  await x.close()
 }))
 await b.close();assert.deepEqual(errors,[]);console.log('shop96 ok')
})().catch(e=>{console.error(e);process.exit(1)})
