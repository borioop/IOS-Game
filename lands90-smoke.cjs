// v90: the Netherlands and Scotland as a player sees them: the country of the academy, the first
// offers, a match, the table that splits, the rules under a table, the ladder of a cup, play-offs
// over two legs, an older career without the two countries and a save of a newer game.
// node lands90-smoke.cjs [folder for screenshots]
const {chromium,devices}=require('./polish67.cjs'),assert=require('node:assert/strict'),fs=require('node:fs'),path=require('node:path'),{execFileSync}=require('node:child_process'),{pathToFileURL}=require('node:url')
;(async()=>{
 const {load,play}=await import('./bot90.mjs'),g=await load(__dirname),{upcoming,team,standings,ladder90}=await import('./world.mjs'),{codes90}=await import('./career.mjs')
 const dir=process.argv[2],exe=process.env.CHROMIUM||(fs.existsSync('/usr/bin/chromium')?'/usr/bin/chromium':undefined)
 const clean=c=>{c=structuredClone(c);if(c.world.saga40)delete c.world.saga40.show;delete c.scenes52;delete c.seed;c.event=false;return c}
 // One season of a Scottish club of the third level that ends in the play-offs.
 const at={}
 play(g,{seed:1,origin:7,seasons:1,style:'stay',skill:2},(name,c)=>{
  if(name!=='match')return
  const t=upcoming(c).t,keep=k=>{at[k]??=clean(c)}
  // Fix the table before the last match. Even a defeat leaves the club second.
  // The game still selects the clubs, schedules both legs and plays the first leg.
  if(t.kind==='league'&&t.round===35){
   assert.equal(t.name,'Liga Szkocka 3')
   const rest=standings(t).filter(id=>id!==c.world.me)
   ;[rest[0],c.world.me,...rest.slice(1)].forEach((id,i)=>{t.table[id][0]=68-5*i})
  }
  if(t.kind==='league'&&t.round===12)keep('autumn');if(t.kind==='league'&&c.world.events[26].parts90)keep('split')
  if(t.bar90){
   const league=c.world.events[24]
   assert.equal(standings(league)[1],c.world.me)
   keep(t.first?'back':'first')
  }
 })
 assert.deepEqual(Object.keys(at),['autumn','split','first','back'])
 // A career of the time before the two countries.
 const old=clean(JSON.parse(execFileSync(process.execPath,['--input-type=module','-e',`globalThis.LANDS90=0
const {load,play}=await import(${JSON.stringify(pathToFileURL(path.join(__dirname,'bot90.mjs')).href)}),g=await load(${JSON.stringify(__dirname)});let n=0
try{play(g,{seed:7,origin:1,seasons:1},(name,c)=>{if(name==='match'&&++n===20){process.stdout.write(JSON.stringify(c));throw 1}})}catch(e){if(e!==1)throw e}`],{maxBuffer:1e8,env:{...process.env,NODE_OPTIONS:''}}).toString()))
 const newer=structuredClone(at.autumn);newer.world.version=99
 const b=await chromium.launch(exe?{executablePath:exe}:{}),errors=[]
 const words={
  pl:{league:'Liga Szkocka 3',top:'Liga Szkocka 1',dutch:'Liga Holenderska 2',cup:'Puchar ligi · Szkocja',parts:['Górna szóstka','Dolna szóstka'],rounds:/Terminarz · 38 kolejek/,points:/Klub z dolnej szóstki nie wyprzedzi już górnej/,three:/^Pierwszy klub awansuje\. Z tej ligi nikt nie spada\. Miejsca 2–4 grają baraże razem z przedostatnią drużyną drugiej ligi\. Każda para gra mecz i rewanż\.$/m,reserve:/Drużyny rezerw nie awansują/,final:/^Finał$/i,back:/rewanż/i,wait:/Finał baraży/,update:/Zaktualizuj grę/},
  de:{league:'Schottische Liga 3',top:'Schottische Liga 1',dutch:'Niederländische Liga 2',cup:'Ligapokal · Schottland',parts:['Obere Hälfte','Untere Hälfte'],rounds:/38 Spieltage/,points:/Ein Verein aus der unteren Hälfte kann die obere nicht mehr überholen/,three:/Der Erste steigt auf\. Aus dieser Liga steigt niemand ab\. Die Plätze 2–4 spielen Play-offs/,reserve:/Zweite Mannschaften steigen nicht auf/,final:/^Finale$/i,back:/Rückspiel/i,wait:/Play-off-Finale/,update:/Aktualisiere das Spiel/}
 }
 await Promise.all([[390,844,'pl',47,34],[320,568,'de',20,0],[820,1180,'pl',24,20]].map(async([width,height,lang,top,bottom])=>{
  const x=await b.newContext({...devices['iPhone 13'],locale:'pl-PL',viewport:{width,height},deviceScaleFactor:dir?2:1}),p=await x.newPage(),name=lang+width,say=words[lang]
  p.setDefaultTimeout(20000);p.on('pageerror',e=>errors.push(name+' '+e.message))
  await (await x.newCDPSession(p)).send('Emulation.setSafeAreaInsetsOverride',{insets:{top,bottom,left:0,right:0}})
  await p.route('http://game.test/**',r=>{const f=path.join(__dirname,'ios/Web',decodeURIComponent(new URL(r.request().url()).pathname).slice(1)||'index.html');return fs.existsSync(f)?r.fulfill({path:f}):r.abort()})
  const shot=async n=>{if(dir){await p.waitForTimeout(300);await p.screenshot({path:dir+'/v90-'+n+'-'+name+'.png'})}}
  const open=async c=>{await p.evaluate(([c,l])=>{localStorage.clear();localStorage['ot.lang']=JSON.stringify(l);localStorage['ot.asked57']='1';if(c)localStorage['ot.szatnia.1.1']=JSON.stringify(c)},[c,lang]);await p.reload();await p.waitForSelector('main button')}
  const tap=id=>p.locator('[data-id="'+id+'"]').first().tap(),saved=()=>p.evaluate(()=>JSON.parse(localStorage['ot.szatnia.1.1']))
  // Nothing wider than the screen and no word torn into two lines.
  const fits=async where=>assert.deepEqual(await p.evaluate(()=>{const out=document.documentElement.scrollWidth>innerWidth?['wide '+document.documentElement.scrollWidth]:[],w=document.createTreeWalker(document.querySelector('main'),4)
   for(let n;n=w.nextNode();){const e=n.parentElement;if(e.closest('select,script,style,[hidden]')||!e.getClientRects().length)continue
    for(const m of n.data.matchAll(/[\p{L}\d’']{4,}/gu)){const r=document.createRange();r.setStart(n,m.index);r.setEnd(n,m.index+m[0].length);if(new Set([...r.getClientRects()].filter(q=>q.width>1).map(q=>Math.round(q.top/4))).size>1)out.push('torn '+m[0])}}
   return out}),[],name+' '+where)
  const main=async()=>(await p.locator('main').innerText()).replace(/\u00a0/g,' ')
  // The picker of the competitions: the text of a choice as the player reads it.
  const pick=async label=>{await p.locator('#boards .picker').first().tap();await p.locator('dialog .choices button',{hasText:new RegExp('^'+label+'$')}).first().tap();await p.waitForTimeout(200)}
  const boards=async()=>{await p.tap('nav [data-id=club]');await tap('league');await p.waitForSelector('#boards .picker')}
  await p.goto('http://game.test/')

  // 1. The creator offers every active country, every one can be reached on every phone.
  await open();if(await p.locator('[data-id=new]').count())await tap('new')
  await p.waitForSelector('form .picker')
  assert.deepEqual(await p.locator('[name=origin] option').evaluateAll(list=>list.map(o=>o.value)),g.lands)
  await p.evaluate(()=>[...document.querySelectorAll('form .picker')].find(e=>e.nextElementSibling?.name==='origin').click())
  assert.equal(await p.locator('dialog .choices button').count(),g.lands.length);await shot('kraj');await p.evaluate(()=>document.querySelectorAll('dialog .choices button')[[...document.querySelectorAll('[name=origin] option')].findIndex(o=>(o.value||o.text)==='Szkocja')].click())
  assert.equal(await p.evaluate(()=>document.querySelector('[name=origin]').value),'Szkocja');await fits('creator');await tap('create')
  await p.evaluate(()=>{const c=JSON.parse(localStorage['ot.szatnia.1.1']);c.tests=[3,3,3,3,3,3];localStorage['ot.szatnia.1.1']=JSON.stringify(c)});await p.reload();await p.waitForSelector('main button')
  const finish=async score=>{await p.waitForSelector('#arena:not([hidden])');const f=await (await p.$('#arena')).contentFrame();await f.waitForFunction(()=>window.otCareer?.seed!=null);const cfg=await f.evaluate(()=>({teams:otCareer.teams,names:otCareer.names,text:document.body.innerText}))
   if(score)await f.evaluate(score=>parent.postMessage({otReport:{seed:otCareer.seed,score,goals:score[0],assists:0,success:4,energyUsed:20}},'*'),score);return cfg}
  await tap('play');if(await p.locator('[data-id=kickoff]').count())await tap('kickoff');await finish([2,1])
  await p.waitForSelector('[data-id^=sign]');assert.equal((await main()).split(say.league).length,4,name+' three offers from the third Scottish league');await fits('offers');await shot('oferty')
  await p.locator('[data-id^=sign]').first().tap();await p.locator('[data-id^=join]').first().tap()
  const club=(await saved()).world.me;assert.equal(g.teamData[club][3],'Szkocja')

  // 2. The table splits: two parts under their names, the right clubs in both.
  await open(at.split);await boards()
  await p.locator('#boards .picker').first().tap();const heads=await p.locator('dialog .choices h4').allInnerTexts();assert.ok(heads.length>=11,name+' '+heads);await p.keyboard.press('Escape')
  const t=at.split.world.events[26];await pick(say.top)
  const rows=await p.evaluate(()=>[...document.querySelectorAll('#boards .full tbody tr')].map(r=>r.innerText.replace(/\s+/g,' ').trim())),line=rows.map((r,i)=>say.parts.some(s=>s.toLowerCase()===r.toLowerCase())?i:-1).filter(i=>i>=0)
  assert.deepEqual(line,[0,7],name+' '+rows);assert.equal(rows.length,14);standings(t).forEach((id,i)=>assert.ok(rows[i+1+(i>5)].includes(team(id)),rows[i+1+(i>5)]+' / '+team(id)))
  const text=await main();assert.match(text,say.points);assert.match(text,say.rounds);await fits('split');await p.locator('#boards .full').scrollIntoViewIfNeeded();await shot('podzial')
  // 3. The rules of three leagues, and the reserve sides that never go up.
  await pick(say.dutch);assert.match(await main(),say.reserve);await fits('dutch');await pick(say.league);assert.match(await main(),say.three)
  // 4. The ladder of the cup from the final down, with every result once.
  await pick(say.cup);const cup=at.split.world.events.find(e=>e.name==='Puchar ligi · Szkocja'),ladder=ladder90(cup)
  await p.evaluate(()=>document.querySelectorAll('#boards details').forEach(d=>d.open=true));const seen=await p.evaluate(()=>[...document.querySelectorAll('#boards details')].map(d=>[d.querySelector('summary').innerText.trim(),d.querySelectorAll('.tie27').length])).then(l=>l.filter(x=>x[1]))
  assert.match(seen[0][0],say.final);assert.deepEqual(seen.map(x=>x[1]),ladder.map(r=>r[1].length));await fits('cup');await shot('puchar')

  // 5. Play-offs: the first leg knows the return, the return knows the first result.
  await open(at.first);let f=upcoming(at.first);await boards();await p.evaluate(()=>document.querySelectorAll('#boards details,.next63 details').forEach(d=>d.open=true))
  const next=await p.evaluate(()=>[...document.querySelectorAll('div.ahead63')].map(e=>e.innerText.replace(/\s+/g,' ')));assert.ok(next[0].includes(team(f.opponent))&&next[1].includes(team(f.opponent)),name+' '+next);assert.match(next[2],say.wait);await fits('next')
  await open(at.back);f=upcoming(at.back);await shot('szatnia');const strip=await p.evaluate(()=>{const s=document.querySelector('.next361 small'),n=document.querySelector('.next361 strong');return {text:s.innerText,cut:s.scrollWidth>s.clientWidth+1||n.scrollWidth>n.clientWidth+1}})
  assert.match(strip.text,say.back);assert.ok(!strip.cut,name+' the strip is not cut');await tap('play');await fits('poster');await shot('plakat')
  // The home side is on the left, and the scoreboard has the letters of both clubs.
  const pair=await p.evaluate(()=>[...document.querySelectorAll('.versus361 strong,.duel361 strong,main h2,main h3')].map(e=>e.innerText)),poster=await main(),left=team(f.home?f.me:f.opponent),right=team(f.home?f.opponent:f.me);assert.ok(poster.toLowerCase().indexOf(left.toLowerCase())<poster.toLowerCase().lastIndexOf(right.toLowerCase()),pair.join())
  await tap('kickoff');const cfg=await finish(),own=team(f.me).slice(0,3).toUpperCase(),far=team(f.opponent).slice(0,3).toUpperCase();assert.deepEqual(cfg.teams,own===far?codes90(team(f.me),team(f.opponent)):[own,far])

  // 6. A career that began before opens with its own leagues only.
  await open(old);await boards();await p.locator('#boards .picker').first().tap();const list=(await p.locator('dialog .choices button').allInnerTexts()).join('|');assert.ok(!/Holenderska|Szkocka|Niederländische|Schottische/.test(list),list);assert.equal((await saved()).world.version,2);await p.keyboard.press('Escape');await fits('old')
  // 7. A save of a newer game stays closed and is not written over.
  await open(newer);assert.match(await p.evaluate(()=>document.body.innerText),say.update);assert.equal((await saved()).world.version,99)
  await x.close()
 }))
 // 8. A long phone with bars at both ends and a full week: the bar at the bottom never covers the button of the match.
 for(const lang of ['pl','de','fr']){
  const x=await b.newContext({...devices['iPhone 13'],viewport:{width:360,height:740}}),p=await x.newPage();p.on('pageerror',e=>errors.push(lang+'360 '+e.message))
  await (await x.newCDPSession(p)).send('Emulation.setSafeAreaInsetsOverride',{insets:{top:28,bottom:24,left:0,right:0}})
  await p.route('http://game.test/**',r=>{const f=path.join(__dirname,'ios/Web',decodeURIComponent(new URL(r.request().url()).pathname).slice(1)||'index.html');return fs.existsSync(f)?r.fulfill({path:f}):r.abort()})
  await p.goto('http://game.test/')
  for(const k of ['autumn','split','first','back']){
   await p.evaluate(([c,l])=>{localStorage.clear();localStorage['ot.lang']=JSON.stringify(l);localStorage['ot.asked57']='1';localStorage['ot.szatnia.1.1']=JSON.stringify(c)},[at[k],lang]);await p.reload();await p.waitForSelector('main [data-id=play]')
   const [low,bar,hit]=await p.evaluate(()=>{const k=document.querySelector('main [data-id=play]').getBoundingClientRect(),n=document.querySelector('nav').getBoundingClientRect();return [k.bottom,n.top,document.elementFromPoint((k.left+k.right)/2,k.bottom-4)?.closest('[data-id]')?.dataset.id]})
   assert.ok(low<=bar&&hit==='play',lang+' '+k+' '+[low,bar,hit])
  }
  if(dir)await p.screenshot({path:dir+'/v90-szatnia-'+lang+'360.png'});await x.close()
 }
 assert.deepEqual(errors,[]);await b.close();console.log('v90: Holandia i Szkocja w kreatorze, ofertach, tabelach, pucharze i barażach działają na 390, 320 i 820 px')
})().catch(e=>{console.error(e);process.exit(1)})
