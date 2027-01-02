// Stage 3, phase C2: the cups of the two Americas as a player sees them: a group match of the main cup of the
// south, the two matches of the winners, the final of the north at a finalist's ground, and every one of these
// cups on the page of the competitions in its groups, its play-off and its ladder. Never a word about Europe.
// node lands96e-smoke.cjs [folder for screenshots]
const {chromium,devices}=require('./polish67.cjs'),assert=require('node:assert/strict'),fs=require('node:fs'),path=require('node:path')
;(async()=>{
 const {load,play}=await import('./bot90.mjs'),g=await load(__dirname),{upcoming}=await import('./world.mjs')
 const dir=process.argv[2],exe=process.env.CHROMIUM||(fs.existsSync('/usr/bin/chromium')?'/usr/bin/chromium':undefined)
 const clean=c=>{c=structuredClone(c);if(c.world.saga40)delete c.world.saga40.show;delete c.scenes52;delete c.seed;c.event=false;return c}
 // (Audit of stage 3: the courses moved; the seeds are those of lands96e.test: Brazil 18 with the highest skill, USA 2. v96, Europe by the book: Brazil 3 and USA 24, both with the highest skill. v96, the real tie-breaks of both continents: Brazil 11 and USA 28. v96, Canada's cup: Brazil 57 and USA 11.)
 // v96, group 3: the summer cup of the north and the super cups of the south moved them: Brazil 28 and USA 9.
 // Seed 7 from Argentina: the player joins a holder of a cup of the south and plays the match of the winners and a
 // group of the main cup. Seed 2 from the USA: he joins a club of the cup of the north and plays it to the final.
 // Stage 3D: offers across an ocean follow real paths, so the bot is led to these clubs (`want`), as in lands96e.test.
 const at={};let now=null
 const north=id=>!!now&&now.world.events.some(e=>e.cont96&&e.zone96==='N'&&e.ids.includes(id))
 const holder=id=>!!now&&now.world.events.some(e=>e.cont96&&e.cont96<3&&e.zone96==='S'&&(e.winner===id||e.winner==null&&e.alive?.length<=4&&e.alive.includes(id)))
 play(g,{seed:57,origin:18,nationality:3,seasons:4,skill:2,style:'climb',want:holder},(name,c)=>{now=c;if(name!=='match')return
  const f=upcoming(c),t=f.t
  if(t.cont96===3&&!at.winners)at.winners=clean(c)
  if(t.cont96===1&&t.pool96&&t.round>=2&&t.round<t.phase&&!at.group)at.group=clean(c)
})
 now=null
 play(g,{seed:11,origin:20,nationality:3,seasons:4,skill:2,style:'climb',want:north},(name,c)=>{now=c;if(name!=='match')return
  const f=upcoming(c),t=f.t
  // An autumn day with the second cup of the south past its play-off.
  if(!at.autumn&&c.world.events.some(e=>e.cont96===2&&e.round>=9&&e.winner==null))at.autumn=clean(c)
  if(t.cont96&&t.zone96==='N'&&t.round>=2&&!at.north)at.north=clean(c)
  if(t.cont96&&t.zone96==='N'&&t.pairs.length===1&&t.alive.length===2&&!at.final)at.final=clean(c)})
 assert.deepEqual(Object.keys(at).sort(),['autumn','final','group','north','winners'])
 const b=await chromium.launch(exe?{executablePath:exe}:{}),errors=[],wide=[]
 await Promise.all([[390,844,'pl'],[320,568,'de'],[820,1180,'es'],[360,740,'pt']].map(async([width,height,lang])=>{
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
   const w=c.world,f=upcoming(structuredClone(c)),mine=f.t
   await open(c);await fits(when+' locker room')
   // The locker room names the cup of the match that waits.
   const room=await p.evaluate(()=>document.querySelector('main').textContent)
   if(lang==='pl')assert.ok(room.includes(mine.name.split(' · ')[0]),name+' '+when+' the locker room names '+mine.name)
   if(dir&&width!==320)await p.screenshot({path:dir+'/c2-'+when+'-'+name+'-room.png'})
   await p.tap('nav [data-id=club]');await fits(when+' club');await p.locator('[data-id="league"]').first().tap();await p.waitForSelector('#boards .picker')
   const values=await p.evaluate(()=>[...document.querySelector('#boards select').options].map(o=>[o.value,o.textContent]))
   const cups=w.events.flatMap((e,i)=>e.cont96?[[e,i]]:[]);assert.ok(cups.length>=3,when+' '+cups.length)
   for(const [e,i] of cups){
    const v=values.find(v=>+v[0]===i);assert.ok(v,name+' '+when+' no choice '+e.name)
    assert.doesNotMatch(v[1],/Europ|undefined/,name+' '+v[1]);if(e.year96)assert.ok(v[1].includes(String(e.year96)),name+' the year of the cup in its name: '+v[1])
    await p.evaluate(v=>{const s=document.querySelector('#boards select');s.value=v;s.dispatchEvent(new Event('change',{bubbles:true}))},v[0]);await p.waitForTimeout(40)
    await fits(when+' '+e.name+' '+(e.year96||''))
    // Nothing on the page of such a cup speaks of Europe (in any of the languages: Europ, Avrup, Erop).
    const europe=await p.evaluate(()=>{const b=document.querySelector('#boards').cloneNode(true);b.querySelectorAll('select').forEach(x=>x.remove());return b.textContent.match(/.{0,30}(Europ|Avrup|Erop).{0,30}/)?.[0]});assert.equal(europe,undefined,name+' '+when+' '+e.name)
    const seen=await p.evaluate(()=>({rows:document.querySelectorAll('#boards tbody tr:not(.part90)').length,text:document.querySelector('#boards').textContent}))
    // In its groups a cup shows all of them; afterwards the ladder, with the winner once there is one.
    if(e.pool96&&e.round>0&&e.round<e.phase)assert.ok(seen.rows>=e.ids.length,name+' '+when+' '+e.name+' rows '+seen.rows+' of '+e.ids.length)
    if(e.round>=(e.phase||0)+1&&!e.pool96)assert.ok(e.games.slice(0,3).every(x=>seen.text.includes(g.team(x[0]))),name+' '+when+' the first round of '+e.name)
    if(e.winner!=null)assert.ok(seen.text.includes(g.team(e.winner)),name+' '+when+' the winner of '+e.name)
    if(dir&&width!==320&&(e===w.events[w.events.indexOf(mine)]||e.name===mine.name||e.cont96===2)){await p.evaluate(()=>document.querySelector('#boards')?.scrollIntoView());await p.waitForTimeout(150);await p.screenshot({path:dir+'/c2-'+when+'-'+name+'-'+i+'.png'})}
   }
  }
  await x.close()
 }))
 await b.close();assert.deepEqual([...new Set(wide)],[]);assert.deepEqual(errors,[]);console.log('C2 cups of the continents: ok')
})().catch(e=>{console.error(e.message.slice(0,6000));process.exit(1)})
