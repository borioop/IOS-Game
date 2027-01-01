// Stage 3, phase B1: the leagues of the Americas as a player sees them: zones side by side, the table of the
// running tournament, the champions of the year, the ladders of the title play-offs.
// node lands96b-smoke.cjs [folder for screenshots]
const {chromium,devices}=require('./polish67.cjs'),assert=require('node:assert/strict'),fs=require('node:fs'),path=require('node:path')
;(async()=>{
 const {load,play}=await import('./bot90.mjs'),g=await load(__dirname),{leagues}=await import('./lands90.mjs'),{upcoming}=await import('./world.mjs')
 const dir=process.argv[2],exe=process.env.CHROMIUM||(fs.existsSync('/usr/bin/chromium')?'/usr/bin/chromium':undefined)
 const clean=c=>{c=structuredClone(c);if(c.world.saga40)delete c.world.saga40.show;delete c.scenes52;delete c.seed;c.event=false;return c}
 // A career in Argentina: late in the autumn of its second season, and late in the spring.
 const at={},AR1=leagues.findIndex(l=>l[0]==='Liga Argentyńska 1'),MX1=leagues.findIndex(l=>l[0]==='Liga Meksykańska 1')
 play(g,{seed:8,origin:19,nationality:3,seasons:2},(name,c)=>{if(name!=='match'||c.season<2)return
  const w=c.world,e=w.events[AR1];if(!at.autumn&&e.round>=28)at.autumn=clean(c)
  if(!at.spring&&e.round>=12&&e.round<16&&w.events[MX1].round>30)at.spring=clean(c)})
 assert.deepEqual(Object.keys(at),['autumn','spring'])
 const b=await chromium.launch(exe?{executablePath:exe}:{}),errors=[],wide=[]
 await Promise.all([[390,844,'pl'],[320,568,'de'],[393,852,'tr'],[820,1180,'es']].map(async([width,height,lang])=>{
  const x=await b.newContext({...devices['iPhone 13'],locale:'pl-PL',viewport:{width,height},deviceScaleFactor:dir?1.5:1}),p=await x.newPage(),name=lang+width
  p.setDefaultTimeout(20000);p.on('pageerror',e=>errors.push(name+' '+e.message))
  await p.route('http://game.test/**',r=>{const f=path.join(__dirname,'ios/Web',decodeURIComponent(new URL(r.request().url()).pathname).slice(1)||'index.html');return fs.existsSync(f)?r.fulfill({path:f}):r.abort()})
  const open=async c=>{await p.evaluate(([c,l])=>{localStorage.clear();localStorage['ot.lang']=JSON.stringify(l);localStorage['ot.asked57']='1';localStorage['ot.szatnia.1.1']=JSON.stringify(c)},[c,lang]);await p.reload();await p.waitForSelector('main button')}
  const fits=async where=>wide.push(...(await p.evaluate(()=>{const out=document.documentElement.scrollWidth>innerWidth?['wide '+document.documentElement.scrollWidth]:[],w=document.createTreeWalker(document.querySelector('main'),4)
   for(let n;n=w.nextNode();){const e=n.parentElement;if(e.closest('select,script,style,[hidden]')||!e.getClientRects().length)continue
    if(/undefined|NaN|\[object/.test(n.data))out.push('text '+n.data)}
   return out})).map(t=>name+' '+where+' '+t))
  await p.goto('http://game.test/')
  for(const [when,c] of Object.entries(at)){
   await open(c);await p.tap('nav [data-id=club]');await p.locator('[data-id="league"]').first().tap();await p.waitForSelector('#boards .picker')
   const values=await p.evaluate(()=>[...document.querySelector('#boards select').options].map(o=>o.value)),w=c.world
   const names=w.events.flatMap((e,i)=>e.name&&(i>=64&&i<85||e.bar90&&e.d>=64||e.closed95>=64)?[[e.name,i]]:[])
   assert.ok(names.length>24,when+' '+names.length)
   for(const [n,i] of names){
    const v=values.find(v=>+v===i);if(v===undefined){if(i<85)wide.push(name+' no choice '+n);continue}
    await p.evaluate(v=>{const s=document.querySelector('#boards select');s.value=v;s.dispatchEvent(new Event('change',{bubbles:true}))},v);await p.waitForTimeout(30)
    await fits(when+' '+n)
    const e=w.events[i],seen=await p.evaluate(()=>({heads:[...document.querySelectorAll('#boards tr.part90')].map(r=>r.textContent.trim()),rows:[...document.querySelectorAll('#boards tbody tr:not(.part90)')].map(r=>r.querySelector('b')?.textContent),text:document.querySelector('#boards').textContent}))
    // Stage 3 B2: Chile 3 leaves its zones for two groups, with places from the first to the last (the row below).
    if(e.zones96&&!e.parts90){
     // Two zones, each with its own places from the first to the last.
     assert.equal(seen.heads.length,2,name+' '+n);assert.notEqual(seen.heads[0],seen.heads[1]);const half=e.ids.length/2
     assert.deepEqual(seen.rows.map(Number),[...Array(half)].map((_,k)=>k+1).concat([...Array(half)].map((_,k)=>k+1)),name+' '+n)
    }else if(e.kind==='league'&&(!e.parts90||e.zones96))assert.deepEqual(seen.rows.map(Number),e.ids.map((_,k)=>k+1),name+' '+n)
    // The table of the running tournament: nobody has more matches than it has had rounds.
    if(e.kind==='league'&&e.rule90?.halves&&e.round>e.rule90.halves){
     const played=await p.evaluate(()=>[...document.querySelectorAll('#boards tbody tr:not(.part90)')].map(r=>+r.children[1]?.textContent||0))
     assert.ok(Math.max(...played)<=e.round-e.rule90.halves,name+' '+n+' '+Math.max(...played))
     if(e.crown96?.[0]!=null)assert.ok(seen.text.includes(g.team(e.crown96[0])),name+' champion of the first tournament '+n)
    }
    if(dir&&(e.zones96||/^(Apertura|Clausura|Faza finałowa) · Liga (Argentyńska|Amerykańska) 1|Liga (Meksykańska|Kolumbijska|Amerykańska) 1$|Baraż · Liga Argentyńska 2/.test(n))){await p.evaluate(()=>document.querySelector('#boards')?.scrollIntoView());await p.waitForTimeout(150);await p.screenshot({path:dir+'/b1-'+when+'-'+n.replace(/[ ·]+/g,'_')+'-'+name+'.png',fullPage:width===390})}
   }
  }
  await x.close()
 }))
 await b.close();assert.deepEqual([...new Set(wide)],[]);assert.deepEqual(errors,[]);console.log('B1 leagues: ok')
})().catch(e=>{console.error(e.message.slice(0,6000));process.exit(1)})
