// v89: the fitting room at the top of the Profile and the portrait of the creator, as a player
// uses them. The pages come from ios/Web, and only the kinds of files that the iPhone app knows
// are served. node release89-smoke.cjs [folder for screenshots]
const {chromium,devices}=require('./polish67.cjs'),assert=require('node:assert/strict'),fs=require('node:fs'),path=require('node:path')
;(async()=>{
 const {career35,players35}=await import('./bot35.mjs'),{barber48,tattoo48,look48}=await import('./look48.mjs'),{badges}=await import('./stories.mjs')
 const dir=process.argv[2],exe=process.env.CHROMIUM||(fs.existsSync('/usr/bin/chromium')?'/usr/bin/chromium':undefined)
 const types=Object.fromEntries([.../private let types = \[([^\]]+)\]/.exec(fs.readFileSync(path.join(__dirname,'ios/SzatniaApp.swift'),'utf8'))[1].matchAll(/"(\w+)": "([^"]+)"/g)].map(m=>[m[1],m[2]]))
 const base=career35(players35.good,2,1).c
 Object.assign(base,{name:'Jan Lato',event:false,stage:'hub',energy:90,badgeNotice:[],cash:5e5,look48:{cut:5,beard:0,ink:[]},hair:'#1b1721'})
 for(const k of ['report','seed','story','rondo50','trainingKey','sessionResult'])delete base[k];delete base.world.saga40?.show;delete base.world.talk;delete base.world.retry;base.world.signedSR=0
 // Every medal is won already, so the account shows only what the look costs.
 base.badgeBook=Object.fromEntries(badges(base).map(b=>[b.id,true]))
 const other=structuredClone(base);other.name='Adam Demir';other.look48={cut:0,beard:1,ink:[]}
 const b=await chromium.launch(exe?{executablePath:exe}:{}),errors=[]
 const text={pl:{note:/^Zmiany widać na boisku\. Wygląd nie daje przewagi, a tatuaż zostaje na zawsze\.$/,tabs:['fryzura','kolor','zarost','tatuaże']},de:{note:/^Die Änderungen siehst du auf dem Platz\..+für immer\.$/,tabs:['frisur','farbe','bart','tattoos']}}
 await Promise.all([[390,844,'pl',47,34],[320,568,'de',20,0],[320,568,'pl',20,0],[390,844,'de',47,34]].map(async([width,height,lang,top,bottom])=>{
  const x=await b.newContext({...devices['iPhone 13'],locale:'pl-PL',viewport:{width,height},deviceScaleFactor:dir?2:1}),p=await x.newPage(),name=lang+width
  p.setDefaultTimeout(20000);p.on('pageerror',e=>errors.push(name+' '+e.message))
  // The strips that a phone without a button keeps free at the top and at the bottom.
  const cdp=await x.newCDPSession(p),glass=async(w,h,top,bottom)=>{await cdp.send('Emulation.setSafeAreaInsetsOverride',{insets:{top,bottom,left:0,right:0}});await p.setViewportSize({width:w,height:h});await p.waitForTimeout(120)}
  await glass(width,height,top,bottom)
  let missing=''
  await p.route('http://game.test/**',r=>{
   const f=decodeURIComponent(new URL(r.request().url()).pathname).slice(1)||'index.html',type=types[f.split('.').pop()],file=path.join(__dirname,'ios/Web',f)
   return f===missing||!type||!fs.existsSync(file)?r.abort():r.fulfill({path:file,contentType:type})
  })
  // What the canvases really print, and how often the big figure is painted.
  await p.addInitScript(()=>{const c=CanvasRenderingContext2D.prototype,print=c.fillText,clear=c.clearRect;window.printed=[];window.paints=0
   c.fillText=function(t,...a){if(this.canvas.isConnected&&this.globalAlpha>0)window.printed.push(String(t));return print.call(this,t,...a)}
   c.clearRect=function(...a){if(this.canvas.matches?.('.field88 canvas'))window.paints++;return clear.apply(this,a)}})
  const shot=async n=>{if(dir){await p.waitForTimeout(250);await p.screenshot({path:dir+'/'+name+'-'+n+'.png'})}}
  await p.goto('http://game.test/')
  await p.evaluate(([a,b,l])=>{localStorage['ot.szatnia.1.1']=JSON.stringify(a);localStorage['ot.szatnia.1.2']=JSON.stringify(b);localStorage['ot.lang']=JSON.stringify(l)},[base,other,lang])
  await p.reload();await p.waitForSelector('.home')
  const saved=()=>p.evaluate(()=>JSON.parse(localStorage['ot.szatnia.1.1'])),go=async id=>{await p.tap('nav [data-id='+id+']');await p.waitForTimeout(150)}
  const on=()=>p.evaluate(()=>({tab:document.querySelector('.tabs88 [aria-pressed=true]').dataset.kind,tiles:[...document.querySelectorAll('.picks88 [aria-pressed=true]')].map(e=>+e.dataset.pick),apply:!document.querySelector('[data-tool=apply]').disabled,reset:!document.querySelector('[data-tool=reset]').hidden}))
  const tab=k=>p.tap('.tabs88 [data-kind='+k+']'),pick=i=>p.tap('.picks88 [data-pick="'+i+'"]')

  // 1. The name of the player stands under the heading of the chapter and takes the focus of a new page.
  await go('profile')
  assert.deepEqual(await p.evaluate(()=>[...document.querySelectorAll('.pano.major [role=heading]')].map(e=>e.textContent+' '+e.ariaLevel)),['Jan Lato 1']);assert.equal(await p.evaluate(()=>document.activeElement.textContent),'Jan Lato')
  assert.deepEqual((await p.locator('.tabs88 button').allInnerTexts()).map(t=>t.toLowerCase()),text[lang].tabs)
  // A phone is small: the haircut he has (the sixth) is in sight, and a cut tile shows that the row slides.
  const row=await p.evaluate(()=>{const box=document.querySelector('.picks88'),r=box.getBoundingClientRect(),all=[...box.children].map(e=>e.getBoundingClientRect()),own=box.querySelector('[aria-pressed=true]').getBoundingClientRect();return {slides:box.scrollWidth>box.clientWidth+1,own:own.left>=r.left-1&&own.right<=r.right+1,part:all.some(t=>t.left<r.left-6&&t.right>r.left+6||t.left<r.right-6&&t.right>r.right+6)}})
  assert.ok(row.own,name+' the owned haircut is in sight');assert.equal(row.slides,height<740);if(row.slides)assert.ok(row.part,name+' a part of a tile shows that the row goes on')
  await shot('profil')
  // v92: the banner with his name is back on top of the page, so the editor is judged where it starts under the bar.
  const near=()=>p.evaluate(()=>{for(let i=0;i<3;i++)scrollBy(0,document.querySelector('.studio88').getBoundingClientRect().top-document.querySelector('.jump33').getBoundingClientRect().bottom-4)})
  // Nothing lies on anything else, nothing is too small for a finger, no word is torn.
  for(const k of ['cut','hair','beard','ink']){
   await tab(k);await near()
   assert.deepEqual(await p.evaluate(()=>{const out=[],box=e=>document.querySelector(e).getBoundingClientRect(),[next,zoom,card,bar,apply,nav]=['[data-tool=next]','[data-tool=zoom]','.studio88','.jump33','[data-tool=apply]','nav'].map(box)
    if(next.bottom>zoom.top)out.push('round buttons');if(card.top<bar.bottom)out.push('card under the bar');if(apply.bottom>nav.top)out.push('apply under the menu')
    if(document.documentElement.scrollWidth>innerWidth)out.push('wide page');const jump=document.querySelector('.jump33');if(jump.scrollWidth>jump.clientWidth)out.push('wide bar')
    for(const e of document.querySelectorAll('.studio88 button:not([hidden]),.jump33 button')){const r=e.getBoundingClientRect();if(r.width<43.9||r.height<43.9)out.push('small '+(e.innerText||e.ariaLabel))}
    for(const e of document.querySelectorAll('.picks88 span'))for(const m of e.firstChild.data.matchAll(/\S+/g)){const r=document.createRange();r.setStart(e.firstChild,m.index);r.setEnd(e.firstChild,m.index+m[0].length);if(new Set([...r.getClientRects()].map(q=>Math.round(q.top))).size>1)out.push('torn '+m[0])}
    return out}),[],name+' '+k)
  }
  // What he tried on has to be paid for, so the button stands above the menu on every phone.
  for(const [w,h,t,b] of height>800?[[375,812,50,34],[393,852,59,34],[402,874,62,34],[430,932,59,34],[440,956,62,34],[360,800,32,0],[width,height,top,bottom]]:[[375,667,20,0],[360,740,24,0],[412,732,24,0],[width,height,top,bottom]]){
   await glass(w,h,t,b)
   for(const k of ['cut','ink']){await tab(k);await pick(0);await near();const free=await p.evaluate(()=>{const [a,n]=['[data-tool=apply]','nav'].map(e=>document.querySelector(e).getBoundingClientRect());return n.top-a.bottom});assert.ok(free>=8,name+' '+w+'x'+h+' '+k+' '+free);await p.tap('[data-tool=reset]')}
  }
  // 2. The sentence about looks and tattoos, in the language of the player; no Polish name of a button.
  assert.match((await p.locator('.controls88 small').innerText()).trim(),text[lang].note)
  if(lang!=='pl')assert.deepEqual(await p.evaluate(()=>[...document.querySelectorAll('.studio88 [aria-label],.studio88 button')].map(e=>e.ariaLabel||e.innerText).filter(t=>/Obróć|Zbliż|Cofnij|Podgląd|Kolor|Zarost|Zmian|Zastosuj|Tatua|[ąęłńśźż]/i.test(t))),[])
  // The zoom says what it will do and is not a switch at the same time.
  const zoom=p.locator('[data-tool=zoom]'),far=await zoom.getAttribute('aria-label');await zoom.tap();assert.notEqual(await zoom.getAttribute('aria-label'),far);assert.equal(await zoom.getAttribute('aria-pressed'),null);await shot('zblizenie');await zoom.tap();assert.equal(await zoom.getAttribute('aria-label'),far)

  // 3. A look that was only tried on stays through another tab and a message of Game Center.
  const word=()=>p.locator('.studio88 [role=status]').innerText()
  await tab('ink');const forever=await word();await tab('cut');await pick(2);await tab('ink');assert.notEqual(await word(),forever,'only a haircut is to be paid for');await pick(2);assert.equal(await word(),forever);await shot('tatuaz')
  const cash=(await saved()).cash,cost=barber48(base)+tattoo48(base),draft=await on()
  assert.deepEqual(draft,{tab:'ink',tiles:[2],apply:true,reset:true})
  await go('club');await go('profile');assert.deepEqual(await on(),draft,name+' after another tab')
  await p.evaluate(()=>dispatchEvent(new CustomEvent('ot-center',{detail:'on'})));await p.waitForTimeout(100);assert.deepEqual(await on(),draft,name+' after Game Center')
  assert.equal((await saved()).cash,cash);assert.deepEqual(look48(await saved()),look48(base))
  // Another career does not wear it.
  await p.tap('[data-id=settings]');await p.locator('[data-id=slot2]').tap();await p.waitForSelector('.home');await go('profile')
  assert.deepEqual(await on(),{tab:'cut',tiles:[0],apply:false,reset:false});await p.tap('[data-id=settings]');await p.locator('[data-id=slot1]').tap();await p.waitForSelector('.home');await go('profile')
  // 4. Taken back, tried on again, paid once although the finger taps twice.
  await tab('cut');await pick(0);await p.tap('[data-tool=reset]');assert.deepEqual(await on(),{tab:'cut',tiles:[5],apply:false,reset:false})
  await go('club');await go('profile');assert.deepEqual(await on(),{tab:'cut',tiles:[5],apply:false,reset:false},'taken back for good')
  await pick(2);await tab('ink');await pick(2)
  await p.evaluate(()=>{const a=document.querySelector('[data-tool=apply]');a.click();a.click();document.querySelector('[data-tool=apply]').click()});await p.waitForTimeout(150)
  const now=await saved();assert.equal(now.cash,Math.round((cash-cost)*100)/100);assert.deepEqual(look48(now),{cut:2,beard:0,ink:[2]})
  assert.deepEqual(await on(),{tab:'ink',tiles:[2],apply:false,reset:false});assert.equal(await p.evaluate(()=>document.activeElement.dataset.kind),'ink','the place on the page stays');assert.ok(await p.isDisabled('.picks88 [data-pick="2"]'),'a tattoo is for ever')
  // 5. The back of the shirt carries the surname, not the name of a season.
  for(let i=0;i<4;i++)await p.tap('[data-tool=next]');await p.waitForTimeout(900);await p.evaluate(()=>{printed.length=0});await p.tap('.tabs88 [data-kind=ink]');await p.waitForTimeout(200)
  assert.ok((await p.evaluate(()=>printed)).includes('LATO'),name+' '+await p.evaluate(()=>[...new Set(printed)].join()));await shot('plecy')
  // 6. He breathes, stops at once under a dialog, comes back, and rests when nobody touches the page.
  const count=async ms=>{await p.evaluate(()=>{paints=0});await p.waitForTimeout(ms);return p.evaluate(()=>paints)}
  assert.ok(await count(500)>3,'he breathes')
  await p.evaluate(()=>{const d=document.createElement('dialog');d.id='probe';d.textContent='·';d.onclose=()=>d.remove();document.body.append(d);d.showModal()});await p.waitForTimeout(80);assert.equal(await count(300),0,'still under a dialog')
  await p.evaluate(()=>document.querySelector('#probe').close());await p.waitForTimeout(80);assert.ok(await count(400)>3,'and back')
  await p.waitForTimeout(8300);assert.equal(await count(500),0,name+' he rests')
  await p.tap('[data-tool=prev]');assert.ok(await count(400)>3,'a touch wakes him')
  await p.evaluate(()=>scrollTo(0,2500));await p.waitForTimeout(150);assert.equal(await count(300),0,'out of sight')

  // 7. The portrait of a new career follows every choice, without a print on the top.
  await p.tap('[data-id=settings]');await p.locator('[data-id=slot3]').tap();await p.waitForSelector('.appearance')
  const face=()=>p.evaluate(()=>{const c=document.querySelector('.appearance canvas'),r=c.getBoundingClientRect();return {picture:c.toDataURL(),place:[r.left,r.top+scrollY,r.width,r.height].map(Math.round).join()}}),faces=[await face()]
  await p.evaluate(()=>{printed.length=0})
  assert.deepEqual(await p.evaluate(()=>[...document.querySelectorAll('.appearance label,.chips48 label')].map(e=>e.getBoundingClientRect()).filter(r=>r.width<43.9||r.height<43.9).length),0,name+' every colour fits a finger')
  for(const [k,i] of [['cut',4],['beard',2],['hair',3],['skin',4],['cut',5]]){await p.locator('[name='+k+']').nth(i).evaluate(e=>e.click());faces.push(await face())}
  assert.equal(new Set(faces.map(f=>f.picture)).size,6,name+' every choice is seen');assert.equal(new Set(faces.map(f=>f.place)).size,1,'the portrait keeps its place');assert.deepEqual(await p.evaluate(()=>printed),[]);await shot('kreator')

  // 8. Without the file of the studio the pages still stand.
  missing='studio88.js';await p.reload();await p.tap('[data-id=new]');await p.waitForSelector('.appearance')
  await p.tap('[data-id=settings]');await p.locator('[data-id=slot1]').tap();await p.waitForSelector('.home');await go('profile');assert.equal(await p.locator('.pano.major [role=heading]').first().innerText().then(t=>t.toLowerCase()),'jan lato')
  await p.tap('.jump33 [data-part=gablota]');await p.waitForTimeout(900);assert.ok(await p.evaluate(()=>scrollY)>500,'the chapters work')
  await x.close()
 }))
 assert.deepEqual(errors,[]);await b.close();console.log('v89: przymierzalnia i portret w kreatorze działają na 390 i 320 px, po polsku i po niemiecku')
})().catch(e=>{console.error(e);process.exit(1)})
