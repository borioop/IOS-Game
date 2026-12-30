// v57: a phone with iCloud, Game Center and reminders, played by a small double.
const {chromium,devices}=require('./polish67.cjs'),assert=require('node:assert/strict'),fs=require('node:fs')
;(async()=>{
 const {rookie,sign,setup,settle}=await import('./career.mjs')
 const dir=process.argv[2],exe=process.env.CHROMIUM||(fs.existsSync('/usr/bin/chromium')?'/usr/bin/chromium':undefined)
 const b=await chromium.launch(exe?{executablePath:exe}:{}),errors=[]
 const make=(name,played,goals)=>{const c=Object.assign(rookie(name,'Napastnik',9),{trial:4,stage:'offer',nationality:0,tests:[]});sign(c,0);c.event=false;return Object.assign(c,{played,goals})}
 const bridge=({nudge,center})=>{
  const cells=()=>JSON.parse(localStorage.getItem('test.cells')||'{}'),asked=window.asked=[]
  window.state={nudge,center}
  // Every note the game shows, also one that is gone before anybody looks.
  new MutationObserver(l=>{for(const m of l)for(const n of m.addedNodes)if(n.nodeName==='ASIDE')requestAnimationFrame(()=>{const r=n.getBoundingClientRect(),top=document.elementFromPoint(r.x+r.width/2,r.y+r.height/2);if(r.width>99&&n.contains(top))sessionStorage.setItem('notes',(sessionStorage.getItem('notes')||'')+n.textContent+'|')})}).observe(document,{childList:true,subtree:true})
  const answer=o=>{
   if(o.do==='cloud.start'||o.do==='cloud.heads')return{works:true,device:'iPhone',heads:Object.fromEntries(Object.entries(cells()).map(([k,v])=>[k,v.head]))}
   if(o.do==='cloud.read')return cells()[o.key]?.text??null
   if(o.do==='cloud.write'){localStorage.setItem('test.cells',JSON.stringify({...cells(),[o.key]:{head:o.head,text:o.text}}));return'ok'}
   if(o.do==='center.start')return window.state.center
   if(o.do==='center.report')return true
   if(o.do==='nudge.allow')return window.state.nudge='on'
   if(o.do==='nudge.state')return window.state.nudge
   return null
  }
  Object.defineProperty(window,'webkit',{value:{messageHandlers:{phone:{postMessage:o=>{asked.push(structuredClone(o));return Promise.resolve(answer(o))}}}}})
 }
 await Promise.all([[390,844,'pl'],[320,568,'pl'],[390,844,'en'],[320,568,'en']].map(async([width,height,lang])=>{
  const x=await b.newContext({locale:'pl-PL',...devices['iPhone 13'],viewport:{width,height},deviceScaleFactor:dir?2:1}),name=lang+width,lost=[]
  const open=async(saves,set={nudge:'ask',center:'on'})=>{const p=await x.newPage();p.on('pageerror',e=>errors.push(name+' '+e.message))
   await p.addInitScript(bridge,set)
   // Written before the game starts: a page that is leaving would still send what it finds.
   await p.addInitScript(([s,lang])=>{if(sessionStorage.getItem('set'))return;sessionStorage.setItem('set',1);localStorage.clear();localStorage.setItem('ot.lang',JSON.stringify(lang));for(const [k,v] of Object.entries(s))localStorage.setItem(k,typeof v==='string'?v:JSON.stringify(v))},[saves,lang])
   await p.route('http://game.test/**',r=>r.fulfill({path:'career.html',contentType:'text/html'}));await p.goto('http://game.test/');return p}
  const wide=async p=>assert.ok(await p.evaluate(()=>document.documentElement.scrollWidth<=innerWidth),name)
  // The new texts are English on an English phone; names of people and clubs stay.
  const done=p=>p.close(),english=async p=>{if(lang==='en')lost.push(...await p.evaluate(()=>[...document.querySelectorAll('.line57,.center57,[data-id$="57"],[data-id^=copy57],.copy57 b,.copy57 em,.copy57 small,section>p')].map(e=>e.innerText).filter(t=>/[ąćęłńóśźż]|\b(kopia|mecz|dni|Tak|Nie)\b/i.test(t))))}
  const shot=async(p,n)=>{if(dir)await p.screenshot({path:dir+'/'+n+'-'+name+'.png'})}

  // 1. The first start sends the career and its medals. Settings show all three services.
  let p=await open({'ot.szatnia.1.1':make('Jan Lis',12,7)})
  await p.waitForFunction(()=>asked.some(o=>o.do==='cloud.write')&&asked.some(o=>o.do==='center.report'))
  const sent=await p.evaluate(()=>asked.find(o=>o.do==='center.report'));assert.equal(sent.scores['ot.t.gole'],7);assert.equal(sent.achievements['ot.gol'],100)
  assert.equal(JSON.parse(await p.evaluate(()=>asked.find(o=>o.do==='cloud.write').head)).name,'Jan Lis')
  await p.tap('[data-id=settings]');await p.locator('[data-id=cloud57]').scrollIntoViewIfNeeded();await p.evaluate(()=>scrollBy(0,innerHeight*.45));await wide(p);await english(p);await shot(p,'settings')
  assert.ok((await p.locator('[data-id=cloud57]').getAttribute('class')).includes(' on'))
  await p.tap('[data-id=center57scores]');assert.equal(await p.evaluate(()=>asked.at(-1).place),'scores')
  await p.tap('[data-id=nudge57]');await p.locator('[data-id=nudge57].on').waitFor();assert.ok(await p.evaluate(()=>asked.some(o=>o.do==='nudge.allow')))
  // Leaving the game writes the reminders, coming back removes them.
  const hide=on=>p.evaluate(on=>{Object.defineProperty(document,'hidden',{value:on,configurable:true});document.dispatchEvent(new Event('visibilitychange'))},on)
  await hide(true);const list=await p.evaluate(()=>asked.findLast(o=>o.do==='nudge.plan').list);assert.ok(list.length&&list.length<4);if(lang==='en')assert.ok(!/[ąęłśżź]/.test(list.map(n=>n.title).join()),JSON.stringify(list))
  // v68: leaving also writes the card of the widget, in the language of the game.
  const card=await p.evaluate(()=>JSON.parse(asked.findLast(o=>o.do==='widget.show').card));if(card.last)assert.match(card.last.score,/^\d+:\d+$/);assert.equal(card.match.teams.filter(t=>t.mine).length,1);if(lang==='en')assert.ok(!/[ąęłśżź]/.test(JSON.stringify([card.words,card.last?.note,card.place,card.match.title])),JSON.stringify(card))
  await p.evaluate(()=>{asked.length=0});await hide(false);assert.ok(await p.evaluate(()=>asked.some(o=>o.do==='nudge.clear')))
  await p.tap('[data-id=nudge57]');assert.equal(await p.locator('[data-id=nudge57].on').count(),0);await p.evaluate(()=>{asked.length=0});await hide(true);assert.ok(!await p.evaluate(()=>asked.some(o=>o.do==='nudge.plan')))
  await p.tap('[data-id=cloud57]');assert.match(await p.locator('.line57').first().innerText(),lang==='pl'?/tylko na tym urządzeniu/:/only on this device/)
  await done(p)

  // 2. Another career in the same place: both are shown, nothing is replaced before the tap.
  const other=JSON.stringify(make('Adam Nowak',31,18)),{sum57}=await import('./cloud57.mjs')
  const cells={'career.1':{head:JSON.stringify({sum:sum57(other),at:Date.now()-864e5,device:'iPad',name:'Adam Nowak',number:9,season:1,played:31,goals:18,club:'Kraków Lajkonik'}),text:other}}
  p=await open({'ot.szatnia.1.1':make('Jan Lis',12,7),'test.cells':cells})
  await p.locator('.copy57').nth(1).waitFor();await wide(p);await english(p);await shot(p,'copies')
  for(const id of ['mine','cloud','both'])assert.ok((await p.locator('[data-id=copy57'+id+']').boundingBox()).height>=44)
  assert.match(await p.evaluate(()=>localStorage.getItem('ot.szatnia.1.1')),/Jan Lis/)
  await p.tap('[data-id=copy57both]');await p.locator('.identity').waitFor()
  const names=await p.evaluate(()=>[1,2].map(i=>JSON.parse(localStorage.getItem('ot.szatnia.1.'+i)).name));assert.deepEqual(names,['Jan Lis','Adam Nowak']);await done(p)
  p=await open({'ot.szatnia.1.1':make('Jan Lis',12,7),'test.cells':cells});await p.locator('.copy57').first().waitFor();await p.tap('[data-id=copy57cloud]');await p.locator('.identity').waitFor()
  assert.match(await p.locator('.identity').innerText(),/Adam Nowak/i);await done(p)

  // v88: a slow network never holds the answer up, and the player stays where they have gone.
  p=await open({'ot.szatnia.1.1':make('Jan Lis',12,7),'test.cells':cells});await p.locator('.copy57').first().waitFor()
  await p.evaluate(()=>{const phone=window.webkit.messageHandlers.phone,ask=phone.postMessage;phone.postMessage=async o=>{if(o.do==='cloud.write')await new Promise(r=>setTimeout(r,6000));return ask(o)}})
  await p.tap('[data-id=copy57mine]');await p.locator('.identity').waitFor({timeout:5000});await p.tap('[data-id=train]');await p.waitForFunction(()=>localStorage.getItem('test.cells').includes('Jan Lis'));await p.waitForTimeout(300)
  assert.equal(await p.locator('.identity').count(),0,name+': pulled back to the locker room');assert.match(await p.evaluate(()=>JSON.parse(localStorage.getItem('test.cells'))['career.1'].text),/Jan Lis/);await done(p)

  // A phone left on the result page, or on the page before a match, takes the newer copy without a question.
  for(const at of ['report','preview','match']){
   const c=make('Jan Lis',12,7);if(at==='report'){c.seed=7;setup(c);settle(c,{seed:7,score:[1,0],goals:1,assists:0,success:4,rating:7,completedPasses:4,passes:5,shots:2,energyUsed:30,red:false,yellows:0,actions:[],minutes:90,timeline:[]});assert.equal(c.stage,'report')}
   if(at==='match')c.seed=7
   p=await open({'ot.szatnia.1.1':c});await p.waitForFunction(()=>localStorage.getItem('test.cells')?.includes('career.1'))
   if(at==='preview'){await p.tap('[data-id=play]');await p.waitForFunction(()=>JSON.parse(localStorage.getItem('ot.szatnia.1.1')).previewSeed!=null)}else if(at==='report')assert.equal(await p.locator('.identity').count(),0)
   const later=make('Jan Lis',14,9),text=JSON.stringify(later)
   await p.evaluate(()=>sessionStorage.removeItem('notes'))
   await p.evaluate(([text,sum])=>{const cells=JSON.parse(localStorage.getItem('test.cells')),old=JSON.parse(cells['career.1'].head);cells['career.1']={text,head:JSON.stringify({...old,sum,at:old.at+9,device:'iPad',played:14,goals:9,seen:{...old.seen,ipad:old.at+9}})};localStorage.setItem('test.cells',JSON.stringify(cells));dispatchEvent(new CustomEvent('ot-cloud',{detail:'new'}))},[text,sum57(text)])
   await p.waitForFunction(()=>JSON.parse(localStorage.getItem('ot.szatnia.1.1')).played===14);await p.waitForFunction(()=>sessionStorage.getItem('notes'));await p.locator('.identity').waitFor();assert.equal(await p.locator('.copy57').count(),0,name+' '+at);await done(p)
  }

  // The button in Settings opens the question of that career, also over a result. A career begun before the copy came is asked about at once.
  const two={'career.1':cells['career.1'],'career.2':cells['career.1']},busy=make('Ola Bis',3,1);busy.event=true
  p=await open({'ot.szatnia.1.1':make('Jan Lis',12,7),'ot.szatnia.1.2':busy,'test.cells':two});await p.locator('.copy57').first().waitFor();await p.tap('[data-id=copy57mine]');await p.locator('.identity').waitFor()
  await p.tap('[data-id=settings]');await p.tap('[data-id=pick572]');await p.locator('.copy57').nth(1).waitFor();assert.match(await p.locator('.copy57').first().innerText(),/Ola Bis/i);await p.tap('[data-id=copy57cloud]');await p.locator('.identity').waitFor()
  assert.deepEqual(await p.evaluate(()=>[localStorage.getItem('ot.slot'),JSON.parse(localStorage.getItem('ot.szatnia.1.2')).name]),['2','Adam Nowak']);await done(p)
  p=await open({'ot.szatnia.1.1':Object.assign(rookie('Jan Nowy','Napastnik',9),{nationality:0,tests:[]}),'test.cells':cells});await p.locator('.copy57').nth(1).waitFor();await wide(p);await shot(p,'trial');await done(p)
  // A place that never existed: what was begun there moves to a free one.
  p=await open({'ot.slot':572,'ot.szatnia.1.1':make('Jan Lis',12,7),'ot.szatnia.1.572':make('Adam Nowak',2,1)});await p.locator('.identity').waitFor();assert.match(await p.locator('.identity').innerText(),/Adam Nowak/i)
  assert.deepEqual(await p.evaluate(()=>[JSON.parse(localStorage.getItem('ot.szatnia.1.2')).name,localStorage.getItem('ot.szatnia.1.572')]),['Adam Nowak',null]);await done(p)
  // Also when another career was opened after it, with its spare copy.
  p=await open({'ot.slot':1,'ot.szatnia.1.1':make('Jan Lis',12,7),'ot.szatnia.1.573':'{','ot.szatnia.1.573.bak':make('Adam Nowak',2,1)});await p.locator('.identity').waitFor();assert.match(await p.locator('.identity').innerText(),/Jan Lis/i)
  assert.deepEqual(await p.evaluate(()=>[localStorage.getItem('ot.szatnia.1.573'),localStorage.getItem('ot.szatnia.1.573.bak'),JSON.parse(localStorage.getItem('ot.szatnia.1.2.bak')).name]),[null,null,'Adam Nowak']);await p.tap('[data-id=settings]');await p.tap('[data-id=slot2]');await p.locator('.identity').waitFor();assert.match(await p.locator('.identity').innerText(),/Adam Nowak/i);await done(p)
  p=await open({'ot.slot':571,'ot.szatnia.1.1':make('Jan Lis',12,7)});await p.locator('.identity').waitFor();assert.match(await p.locator('.identity').innerText(),/Jan Lis/i);await done(p)

  // 3. A new phone: the career comes by itself. Without Game Center no button promises it.
  p=await open({'test.cells':cells},{nudge:'off',center:'off'});await p.locator('.identity').waitFor();assert.match(await p.locator('.identity').innerText(),/Adam Nowak/i);await p.locator('aside').waitFor()
  await p.tap('[data-id=settings]');assert.equal(await p.locator('.center57,[data-id=center57login]').count(),0)
  await p.tap('[data-id=nudge57]');assert.equal(await p.evaluate(()=>asked.at(-1).do),'nudge.settings');await done(p)
  assert.deepEqual([...new Set(lost)],[],name)
  await x.close()
 }))
 // 4. A browser knows nothing about it.
 const p=await b.newPage();await p.route('http://game.test/**',r=>r.fulfill({path:'career.html',contentType:'text/html'}));await p.goto('http://game.test/');await p.click('[data-id=settings]')
 assert.equal(await p.locator('[data-id=cloud57],[data-id=nudge57],.line57').count(),0)
 assert.deepEqual(errors,[]);await b.close();console.log('v57 ok')
})().catch(e=>{console.error(e);process.exit(1)})
