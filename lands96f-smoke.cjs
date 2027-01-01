// Stage 3, phase D: the pages of the 21 leagues of the Americas and of their cups as a player reads them:
// rules in words, the names of zones and conferences, the places in the cups of the continent, the table of
// averages, the divisions, both champions of a year. Never a word about Europe, nothing cut, nothing empty.
// node lands96f-smoke.cjs [folder for screenshots]
const {chromium,devices}=require('./polish67.cjs'),assert=require('node:assert/strict'),fs=require('node:fs'),path=require('node:path')
;(async()=>{
 const {load,play}=await import('./bot90.mjs'),g=await load(__dirname),{leagues,cups90}=await import('./lands90.mjs')
 const dir=process.argv[2],exe=process.env.CHROMIUM||(fs.existsSync('/usr/bin/chromium')?'/usr/bin/chromium':undefined)
 const clean=c=>{c=structuredClone(c);if(c.world.saga40)delete c.world.saga40.show;delete c.scenes52;delete c.seed;c.event=false;return c}
 // A career from Argentina in the autumn of its third season: two years stand in the archive.
 let at=null,n=0
 play(g,{seed:5,origin:19,nationality:3,seasons:3,style:'stay'},(name,c)=>{if(name==='match'&&c.season===3&&!at&&n++>14)at=clean(c)})
 assert.ok(at);const w=at.world
 const b=await chromium.launch(exe?{executablePath:exe}:{}),errors=[],wide=[]
 await Promise.all([[390,844,'pl'],[320,568,'en'],[820,1180,'es'],[360,740,'pt']].map(async([width,height,lang])=>{
  const x=await b.newContext({...devices['iPhone 13'],locale:'pl-PL',viewport:{width,height},deviceScaleFactor:dir?1.5:1}),p=await x.newPage(),name=lang+width
  p.setDefaultTimeout(20000);p.on('pageerror',e=>errors.push(name+' '+e.message))
  await p.route('http://game.test/**',r=>{const f=path.join(__dirname,'ios/Web',decodeURIComponent(new URL(r.request().url()).pathname).slice(1)||'index.html');return fs.existsSync(f)?r.fulfill({path:f}):r.abort()})
  await p.goto('http://game.test/')
  await p.evaluate(([c,l])=>{localStorage.clear();localStorage['ot.lang']=JSON.stringify(l);localStorage['ot.asked57']='1';localStorage['ot.szatnia.1.1']=JSON.stringify(c)},[at,lang]);await p.reload();await p.waitForSelector('main button')
  await p.tap('nav [data-id=club]');await p.locator('[data-id="league"]').first().tap();await p.waitForSelector('#boards .picker')
  const values=await p.evaluate(()=>[...document.querySelector('#boards select').options].map(o=>[+o.value,o.textContent]))
  const show=async i=>{await p.evaluate(v=>{const s=document.querySelector('#boards select');s.value=v;s.dispatchEvent(new Event('change',{bubbles:true}))},String(i));await p.waitForTimeout(40)
   return p.evaluate(()=>{const b=document.querySelector('#boards'),copy=b.cloneNode(true);copy.querySelectorAll('select').forEach(x=>x.remove())
    const out=document.documentElement.scrollWidth>innerWidth?['wide '+document.documentElement.scrollWidth]:[]
    for(const e of b.querySelectorAll('p,summary,h3,.zones *'))if(e.getClientRects().length&&e.scrollWidth>e.clientWidth+1)out.push('cut '+e.textContent.slice(0,40))
    return {text:copy.textContent,out,paras:[...b.querySelectorAll('p')].map(x=>x.textContent),heads:[...b.querySelectorAll('.part90')].map(x=>x.textContent),legend:b.querySelector('.zones')?.textContent||'',marks:[1,2].map(k=>b.querySelectorAll('tr.c'+k).length),
     details:[...b.querySelectorAll('details summary')].map(x=>x.textContent),rows:b.querySelectorAll('tbody tr:not(.part90)').length}})}
  const shot=async tag=>{if(!dir)return;await p.evaluate(()=>document.querySelectorAll('#boards details').forEach((d,i)=>{if(i<4)d.open=true}));await p.waitForTimeout(80);await p.screenshot({path:dir+'/d-'+tag+'-'+name+'.png',fullPage:true})}
  for(let d=64;d<leagues.length;d++){
   const i=w.events.findIndex((e,j)=>e.kind==='league'&&(e.closed95??j)===d&&(j===d||e.closed95===d)),v=values.find(v=>v[0]===d)||values.find(v=>v[0]===i)
   assert.ok(v,name+' no choice for '+leagues[d][0])
   const s=await show(v[0]),where=name+' '+leagues[d][0]
   wide.push(...s.out.map(t=>where+' '+t))
   assert.doesNotMatch(s.text,/undefined|NaN|\[object|Europ|Avrup|Erop/,where)
   // The rules stand in words, and in the language of the player.
   assert.ok(s.paras.some(t=>t.length>40),where+' has no rules in words')
   if(lang==='pl')assert.ok(!/ the | and /.test(s.paras.join(' ')),where)
   if(lang==='en')assert.ok(!/[ąęłśżź]/.test(s.paras.join(' ')),where+' '+s.paras.join(' ').match(/.{0,30}[ąęłśżź].{0,30}/))
   assert.equal(s.rows,leagues[d][3].length,where+' rows')
   const level=leagues[d][2],code=leagues[d][0]
   if(level===1){
    // The places of the country in the cups of its continent: in a box, in the legend and on the rows.
    const land=leagues[d][1],cups=cups90.filter(c=>c.zone&&c.places&&Object.keys(c.places).some(k=>leagues[d][0].startsWith({BR:'Liga Braz',AR:'Liga Arg',US:'Liga Amer',MX:'Liga Meks',CO:'Liga Kol',CL:'Liga Chil'}[k])))
    assert.ok(cups.length,where);assert.equal(s.marks[0],Object.entries(cups.find(c=>c.tier===1).places).find(([k])=>leagues[d][0].startsWith({BR:'Liga Braz',AR:'Liga Arg',US:'Liga Amer',MX:'Liga Meks',CO:'Liga Kol',CL:'Liga Chil'}[k]))[1],where+' marks of the main cup')
    if(cups.length>1)assert.ok(s.marks[1]>0,where+' marks of the second cup')
   }else assert.deepEqual(s.marks,[0,0],where)
   if(lang==='pl'){
    /* Audit A1: one table, no zones. */if(code==='Liga Argentyńska 1'){assert.deepEqual(s.heads,[]);assert.ok(s.details.includes('Tabela średniej z trzech lat')&&s.details.includes('Tabela całego roku'),where+' '+s.details);assert.match(s.legend,/Gra o tytuł.*Spadek.*Wielki Puchar Południa.*Puchar Dwóch Oceanów/)}
    if(code==='Liga Amerykańska 2')assert.deepEqual(s.heads,['Konferencja Wschodnia','Konferencja Zachodnia'])
    if(code==='Liga Amerykańska 1'){assert.ok(s.details.includes('Dywizje'),where);assert.match(s.text,/Dywizja 5/);assert.match(s.legend,/Gra o tytuł.*Wielki Puchar Północy/);assert.doesNotMatch(s.legend,/Awans|Spadek/)}
    if(code==='Liga Kolumbijska 1')assert.ok(s.details.includes('Tabela średniej z trzech lat'),where)
    if(code==='Liga Meksykańska 1')assert.ok(s.details.includes('Tabela całego sezonu'),where)
    if(code==='Liga Chilijska 3')assert.ok(s.heads.join().includes('Północ')||s.heads.join().includes('Grupa o awans'),where+' '+s.heads)
    // Two champions of a year stand in the archive of a league of two tournaments.
    if(['Liga Argentyńska 1','Liga Meksykańska 1','Liga Kolumbijska 1'].includes(code))assert.ok(['Apertura','Clausura','Finalización'].filter(t=>new RegExp(t+'[A-ZŁŚŻ]').test(s.text.slice(s.text.indexOf('Archiwum')))).length>=2,where+' archive: '+s.text.slice(s.text.indexOf('Archiwum'),s.text.indexOf('Archiwum')+300))
   }
   if(/Argentyńska 1|Amerykańska [12]|Kolumbijska 1|Meksykańska 1|Brazylijska [13]|Chilijska 3|Argentyńska 2 · 1/.test(code))await shot(code.replace(/\W+/g,'')+d)
  }
  // The cups: of the countries and of the two continents.
  for(const [i,e] of w.events.entries()){
   if(e.kind!=='cup'||!(e.cont96||cups90.some(c=>c.name===e.name&&c.land>=18)))continue
   const v=values.find(v=>v[0]===i);if(!v)continue
   const s=await show(i),where=name+' '+e.name
   wide.push(...s.out.map(t=>where+' '+t));assert.doesNotMatch(s.text,/undefined|NaN|\[object|Europ|Avrup|Erop/,where)
   assert.ok(s.paras.some(t=>t.length>30),where+' has no rules in words')
   if(e.cont96===1&&e.zone96==='S'||/Chile|Brazylia/.test(e.name))await shot('cup'+i)
  }
  await x.close()
 }))
 await b.close();assert.deepEqual([...new Set(wide)],[]);assert.deepEqual(errors,[]);console.log('D pages of the Americas: ok')
})().catch(e=>{console.error(e.message.slice(0,6000));process.exit(1)})
