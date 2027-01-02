// v95: ten more countries as a player sees them: tables in parts, rules, cups, Europe, the poster.
// node lands95-smoke.cjs [folder for screenshots]
const {chromium,devices}=require('./polish67.cjs'),assert=require('node:assert/strict'),fs=require('node:fs'),path=require('node:path')
;(async()=>{
 const {load,play}=await import('./bot90.mjs'),g=await load(__dirname),{leagues,lands,cups90}=await import('./lands90.mjs'),{upcoming}=await import('./world.mjs')
 const dir=process.argv[2],exe=process.env.CHROMIUM||(fs.existsSync('/usr/bin/chromium')?'/usr/bin/chromium':undefined)
 const clean=c=>{c=structuredClone(c);if(c.world.saga40)delete c.world.saga40.show;delete c.scenes52;delete c.seed;c.event=false;return c}
 // Every country in the spring of the first season, when the tables have split, and a cup match.
 const at={}
 play(g,{seed:41,origin:9,nationality:3,seasons:1},(name,c)=>{if(name!=='match')return
  const f=upcoming(c);if(f.t.kind==='league'&&f.t.round>=8)at.autumn??=clean(c)
  if(['Austriacka','Belgijska'].every(n=>c.world.events[leagues.findIndex(l=>l[0]==='Liga '+n+' 1')].round>27))at.spring=clean(c)})
 assert.deepEqual(Object.keys(at),['autumn','spring'])

 const b=await chromium.launch(exe?{executablePath:exe}:{}),errors=[],wide=[]
 await Promise.all([[390,844,'pl'],[320,568,'de'],[320,568,'pl'],[393,852,'tr'],[820,1180,'fr']].map(async([width,height,lang])=>{
  const x=await b.newContext({...devices['iPhone 13'],locale:'pl-PL',viewport:{width,height},deviceScaleFactor:dir?1.5:1}),p=await x.newPage(),name=lang+width
  p.setDefaultTimeout(20000);p.on('pageerror',e=>errors.push(name+' '+e.message))
  await p.route('http://game.test/**',r=>{const f=path.join(__dirname,'ios/Web',decodeURIComponent(new URL(r.request().url()).pathname).slice(1)||'index.html');return fs.existsSync(f)?r.fulfill({path:f}):r.abort()})
  const shot=async(n,sel)=>{if(!dir)return;await p.waitForTimeout(200);if(sel)await p.evaluate(s=>document.querySelector(s)?.scrollIntoView(),sel);await p.screenshot({path:dir+'/v95-'+n+'-'+name+'.png'})}
  const open=async c=>{await p.evaluate(([c,l])=>{localStorage.clear();localStorage['ot.lang']=JSON.stringify(l);localStorage['ot.asked57']='1';if(c)localStorage['ot.szatnia.1.1']=JSON.stringify(c)},[c,lang]);await p.reload();await p.waitForSelector('main button')}
  const tap=id=>p.locator('[data-id="'+id+'"]').first().tap()
  const fits=async where=>wide.push(...(await p.evaluate(()=>{const out=document.documentElement.scrollWidth>innerWidth?['wide '+document.documentElement.scrollWidth]:[],w=document.createTreeWalker(document.querySelector('main'),4)
   for(let n;n=w.nextNode();){const e=n.parentElement;if(e.closest('select,script,style,[hidden]')||!e.getClientRects().length)continue
    for(const m of n.data.matchAll(/[\p{L}\d’']{4,}/gu)){const r=document.createRange();r.setStart(n,m.index);r.setEnd(n,m.index+m[0].length);if(new Set([...r.getClientRects()].filter(q=>q.width>1).map(q=>Math.round(q.top/4))).size>1)out.push('torn '+m[0])}
    if(/undefined|NaN|\[object/.test(n.data))out.push('text '+n.data)}
   return out})).map(t=>name+' '+where+' '+t))
  await p.goto('http://game.test/')
  await open();if(await p.locator('[data-id=new]').count())await tap('new')
  await p.waitForSelector('form .picker');assert.equal(await p.locator('[name=origin] option').count(),lands.length)
  await p.evaluate(()=>[...document.querySelectorAll('form .picker')].find(e=>e.nextElementSibling?.name==='origin').click())
  assert.equal(await p.locator('dialog .choices button').count(),lands.length);await shot('kraj');await p.keyboard.press('Escape')
  // Every league and every cup of the ten countries, once in autumn and once after the split.
  // Stage 3 C2: the match of the two winners of the south has nobody to play it before the first finals.
  const names=[...leagues.slice(27).map(l=>l[0]),...cups90.slice(2).filter(c=>!(c.from>1)&&!(c.zone&&c.tier===3)).map(c=>c.name),'Liga Elity','Puchar Odkrywców']
  for(const [when,c] of Object.entries({autumn:at.autumn,spring:at.spring})){
   await open(c);await p.tap('nav [data-id=club]');await tap('league');await p.waitForSelector('#boards .picker')
   const values=await p.evaluate(()=>[...document.querySelector('#boards select').options].map(o=>o.value)),index=n=>c.world.events.findIndex(e=>e.name===n)
   for(const n of names.filter(n=>width===390||/Austriacka 1|Portugalska 3 · 1|Belgijska 2|Duńska 2|Rumuńska [12]|Irlandzka 1|Puchar/.test(n))){
    // Outside Brazil last spring's finished state cups are omitted until the January draw.
    const state=cups90.find(cup=>cup.name===n)?.state96
    if(state&&when==='autumn'&&!state.clubs.includes(c.world.me)){assert.equal(index(n),-1,n);continue}
    const v=values.find(v=>+v===index(n));if(v===undefined){wide.push(name+' no choice '+n);continue}
    await p.evaluate(v=>{const s=document.querySelector('#boards select');s.value=v;s.dispatchEvent(new Event('change',{bubbles:true}))},v);await p.waitForTimeout(30)
    await fits(when+' '+n);if(dir&&/Austriacka 1|Portugalska 3 · 1|Belgijska 2|Duńska 2|Rumuńska 1|Irlandzka 1|Belgia|Liga Elity/.test(n))await shot(when+'-'+n.replace(/[ ·]+/g,'_'),'#boards')
   }
  }
  // The poster: two long names never touch the sign between them.
  await open(at.autumn);await tap('play');await p.waitForSelector('.clash361')
  for(const [a,b] of [['Nantes Machines','Paris Lumière'],['Bad Leonfelden Lebzelter','Stjørdal Helleristninger'],['São João de Ver Sobreiros','Deutschlandsberg Klause'],['Hoogstraten Klokkentoren','Tessenderlo Boswachters']]){
   const hit=await p.evaluate(names=>{const s=[...document.querySelectorAll('.side361 strong')],vs=document.querySelector('.clash361>i').getBoundingClientRect(),out=[]
    s.forEach((e,i)=>{e.textContent=names[i];e.style.setProperty('--w',Math.max(4,...names[i].split(' ').map(x=>x.length)));const r=document.createRange();r.selectNodeContents(e);for(const q of r.getClientRects())if(q.right>vs.left+1&&q.left<vs.right-1)out.push(names[i]+' '+Math.round(q.left)+'-'+Math.round(q.right)+' vs '+Math.round(vs.left)+'-'+Math.round(vs.right))});return out},[a,b])
   wide.push(...hit.map(h=>name+' '+h));await shot('vs-'+a.slice(0,5))}
  await x.close()
 }))
 await b.close();assert.deepEqual([...new Set(wide)],[]);assert.deepEqual(errors,[]);console.log('v95 leagues: ok')
})().catch(e=>{console.error(e.message.slice(0,6000));process.exit(1)})
