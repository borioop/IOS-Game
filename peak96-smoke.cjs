// v96: the premiums of the relations on the Club page: four tiles, two sets, no average banner.
// node peak96-smoke.cjs [folder for screenshots]
const {chromium,devices}=require('./polish67.cjs'),assert=require('node:assert/strict'),fs=require('node:fs'),path=require('node:path')
;(async()=>{
 const {load,play}=await import('./bot90.mjs'),g=await load(__dirname),{kin37}=await import('./kin37.mjs'),{room38,keys38}=await import('./room38.mjs')
 const dir=process.argv[2],exe=process.env.CHROMIUM||(fs.existsSync('/usr/bin/chromium')?'/usr/bin/chromium':undefined)
 let c;play(g,{seed:5,origin:3,nationality:3,seasons:1,skill:2},(name,x)=>{if(name==='match')c=structuredClone(x)})
 delete c.world.saga40?.show;delete c.scenes52;delete c.seed;c.event=false;delete c.b96
 // Coach and sponsors in hand, the team close, the fans far; the family and Igor full, four of five mates.
 c.ties[0]=100;c.ties[1]=96;c.ties[2]=71;c.ties[4]=100;delete c.life;const k=kin37(c);k.family=100;k.friend=100
 const m=room38(c);keys38.forEach((key,i)=>m.people[key].tie=i===4?83:100)
 const b=await chromium.launch(exe?{executablePath:exe}:{}),errors=[]
 await Promise.all([[320,568,'pl'],[390,844,'en'],[320,568,'de'],[320,568,'tr'],[820,1180,'de'],[1180,820,'pl']].map(async([width,height,lang])=>{
  const x=await b.newContext({...devices['iPhone 13'],locale:'pl-PL',viewport:{width,height},deviceScaleFactor:dir?1.5:1}),p=await x.newPage(),name=lang+width
  p.setDefaultTimeout(20000);p.on('pageerror',e=>errors.push(name+' '+e.message))
  await p.route('http://game.test/**',r=>{const f=path.join(__dirname,'ios/Web',decodeURIComponent(new URL(r.request().url()).pathname).slice(1)||'index.html');return fs.existsSync(f)?r.fulfill({path:f}):r.abort()})
  await p.goto('http://game.test/')
  await p.evaluate(([c,l])=>{localStorage.clear();localStorage['ot.lang']=JSON.stringify(l);localStorage['ot.asked57']='1';localStorage['ot.szatnia.1.1']=JSON.stringify(c)},[c,lang]);await p.reload()
  await p.waitForSelector('nav [data-id=club]');await p.locator('nav [data-id=shop]').tap();await p.locator('[data-life=relacje]').tap();await p.waitForSelector('#part-relacje .ties33')
  const cut=sel=>p.evaluate(sel=>[...document.querySelectorAll(sel)].filter(e=>e.scrollWidth>e.clientWidth+1||e.getBoundingClientRect().right>innerWidth+1).map(e=>e.textContent.slice(0,40)),sel)
  const tiles=await p.evaluate(()=>[...document.querySelectorAll('#part-relacje .ties33>div')].map(e=>({on:e.classList.contains('on96'),text:e.querySelector('.peak96')?.innerText.replace(/\s+/g,' ')||'',h:Math.round(e.getBoundingClientRect().height)})))
  assert.deepEqual(tiles.map(t=>t.on),[true,false,false,true],name)
  assert.ok(tiles.every(t=>t.text.length>12),name+JSON.stringify(tiles))
  assert.deepEqual(await cut('#part-relacje .ties33 *'),[],name+' tile text cut')
  const rel=await p.locator('#part-relacje').innerText()
  if(lang==='pl'){assert.match(tiles[0].text,/PREMIA AKTYWNA Punkty z treningu \+10%/i,name);assert.match(tiles[2].text,/PREMIA PRZY 100 PKT Morale \+3 po meczu u siebie/i,name);assert.ok(!/Klub i dom|Średnia relacji/.test(rel),name)}
  else assert.ok(!/Premia|Punkty z|Morale \+3 po|Wypłaty/.test(rel),name+' Polish left')
  assert.ok([...rel.matchAll(/\+10\s?%|\+%10/g)].length>=2&&/\+3/.test(rel),name)
  if(dir){await p.evaluate(()=>document.querySelector('#part-relacje .ties33').scrollIntoView({block:'center'}));await p.waitForTimeout(250);await p.screenshot({path:dir+'/peak96-ties-'+name+'.png'})}
  // The close ones: two of two at 100, the premium in hand.
  await p.locator('[data-life=zycie]').tap();await p.evaluate(()=>document.querySelector('#part-zycie').scrollIntoView())
  const sets=()=>p.evaluate(()=>[...document.querySelectorAll('#part-zycie .set96')].map(e=>({on:e.classList.contains('on96'),pips:e.querySelectorAll('.pips96 i').length,full:e.querySelectorAll('.full96').length,count:e.querySelector('.line87 b').textContent,text:e.innerText.replace(/\s+/g,' ')})))
  let s=await sets();assert.equal(s.length,1,name);assert.deepEqual([s[0].on,s[0].pips,s[0].full,s[0].count],[true,2,2,'2 / 2'],name)
  if(lang==='pl')assert.match(s[0].text,/KOMPLET BLISKICH DOM ZA PLECAMI Energia \+3 po każdym meczu Na 100 pkt 2 \/ 2 Premia aktywna\./i,name)
  if(dir&&width<400){await p.evaluate(()=>document.querySelector('#part-zycie .set96').scrollIntoView({block:'start'}));await p.evaluate(()=>scrollBy(0,-70));await p.waitForTimeout(250);await p.screenshot({path:dir+'/peak96-home-'+name+'.png'})}
  // The dressing room: four of five, the premium still ahead.
  await p.locator('[data-id=eve66druzyna]').tap();await p.waitForSelector('#part-zycie .room38 .set96')
  s=await sets();assert.equal(s.length,1,name);assert.deepEqual([s[0].on,s[0].pips,s[0].full,s[0].count],[false,5,4,'4 / 5'],name)
  assert.deepEqual(await cut('#part-zycie .set96 :not(i):not(.pips96)'),[],name+' set text cut')
  if(lang!=='pl')assert.ok(!/Komplet|Szatnia idzie|Jedna akcja|Zdobywasz|Na 100 pkt/.test(s[0].text),name+' '+s[0].text)
  if(dir){await p.evaluate(()=>document.querySelector('#part-zycie .room38').scrollIntoView({block:'start'}));await p.evaluate(()=>scrollBy(0,-70));await p.waitForTimeout(250);await p.screenshot({path:dir+'/peak96-room-'+name+'.png'})}
  await x.close()
 }))
 await b.close();assert.deepEqual(errors,[]);console.log('peak96 ok')
})().catch(e=>{console.error(e);process.exit(1)})
