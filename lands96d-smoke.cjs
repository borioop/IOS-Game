// Stage 3, phase C1: the cups of the Americas as a player sees them: a cup by calendar year in its spring and in its
// autumn, the groups of the two cups of Chile, the ladder after them, and the summer with a cup still running.
// node lands96d-smoke.cjs [folder for screenshots]
const {chromium,devices}=require('./polish67.cjs'),assert=require('node:assert/strict'),fs=require('node:fs'),path=require('node:path')
;(async()=>{
 const {load,play}=await import('./bot90.mjs'),g=await load(__dirname),{groups84}=await import('./tour83.mjs')
 const dir=process.argv[2],exe=process.env.CHROMIUM||(fs.existsSync('/usr/bin/chromium')?'/usr/bin/chromium':undefined)
 const clean=c=>{c=structuredClone(c);if(c.world.saga40)delete c.world.saga40.show;delete c.scenes52;delete c.seed;c.event=false;return c}
 // A career in Chile: in the autumn of its first season (the cups of the year end), in the spring (the groups of
 // the next ones run) and in the first days of the second season (the cups wait for their autumn).
 const at={},CL='Puchar kraju · Chile'
 play(g,{seed:12,origin:23,nationality:3,seasons:2},(name,c)=>{if(name!=='match')return
  const w=c.world,day=w.calendar[0]?.[0],open=w.events.find(e=>e.name===CL&&e.winner==null)
  if(c.season===1&&!at.autumn&&day>110&&day<225)at.autumn=clean(c)
  if(c.season===1&&!at.groups&&day>230&&w.events.some(e=>e.pool96&&e.winner==null&&e.round>(e.pre96?.length||0)&&e.round<e.phase))at.groups=clean(c)
  if(c.season===1&&!at.ladder&&open?.pool96&&open.round>open.phase&&day>230)at.ladder=clean(c)
  if(c.season===2&&!at.summer)at.summer=clean(c)})
 // (Audit B13: with the league cup in mid-year, which of the two spring pictures comes first depends on the course.)
 assert.deepEqual(Object.keys(at).sort(),['autumn','groups','ladder','summer'])
 const b=await chromium.launch(exe?{executablePath:exe}:{}),errors=[],wide=[]
 await Promise.all([[390,844,'pl'],[320,568,'de'],[820,1180,'es']].map(async([width,height,lang])=>{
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
   await open(c);await fits(when+' locker room');await p.tap('nav [data-id=club]');await fits(when+' club');await p.locator('[data-id="league"]').first().tap();await p.waitForSelector('#boards .picker')
   const values=await p.evaluate(()=>[...document.querySelector('#boards select').options].map(o=>[o.value,o.textContent])),w=c.world
   const cups=w.events.flatMap((e,i)=>e.year96?[[e,i]]:[]);assert.ok(cups.length>=6,when+' '+cups.length)
   for(const [e,i] of cups){
    const v=values.find(v=>+v[0]===i);assert.ok(v,name+' '+when+' no choice '+e.name);assert.ok(v[1].includes(String(e.year96)),name+' the year of the cup in its name: '+v[1])
    await p.evaluate(v=>{const s=document.querySelector('#boards select');s.value=v;s.dispatchEvent(new Event('change',{bubbles:true}))},v[0]);await p.waitForTimeout(40)
    await fits(when+' '+e.name+' '+e.year96)
    const seen=await p.evaluate(()=>({heads:document.querySelectorAll('#boards tr.part90').length,tables:document.querySelectorAll('#boards table').length,rows:document.querySelectorAll('#boards tbody tr:not(.part90)').length,text:document.querySelector('#boards').textContent}))
    // A cup in its groups shows every group with its clubs; after them the ladder has the rounds that were played.
    if(e.pre96?.length>e.round&&e.round>0)assert.equal(seen.rows,0,name+' qualifying has no group table yet')
    if(e.pool96&&e.round>(e.pre96?.length||0)&&e.round<e.phase)assert.ok(seen.rows>=e.ids.length,name+' '+when+' '+e.name+' rows '+seen.rows+' of '+e.ids.length)
    if(e.winner!=null)assert.ok(seen.text.includes(g.team(e.winner)),name+' '+when+' the winner of '+e.name)
    if(dir&&/Chile/.test(e.name)&&width!==320){await p.evaluate(()=>document.querySelector('#boards')?.scrollIntoView());await p.waitForTimeout(150);await p.screenshot({path:dir+'/c1-'+when+'-'+name+'-'+i+'.png'})}
   }
  }
  await x.close()
 }))
 await b.close();assert.deepEqual([...new Set(wide)],[]);assert.deepEqual(errors,[]);console.log('C1 cups: ok')
})().catch(e=>{console.error(e.message.slice(0,6000));process.exit(1)})
