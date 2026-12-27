// v71: the Android app without Android. The same page the app shows, the same bridge.js,
// and a phone that answers like Bridge.kt: small and tall phones, an open foldable and
// tablets, with the bars of the system on the screen. Then the whole match.
const {chromium}=require('playwright'),assert=require('node:assert/strict'),{readFileSync,existsSync}=require('node:fs'),{join}=require('node:path')
const web=join(__dirname,'ios/Web'),bridge=readFileSync(join(__dirname,'android/app/src/main/assets/bridge.js'),'utf8')
// The same two changes as in android/app/build.gradle.kts.
const page=f=>{const s=readFileSync(join(web,f),'utf8').replace(/env\(\s*safe-area-inset-(top|bottom)\s*(,[^()]*)?\)/g,(m,e)=>e==='top'?'var(--sat)':'var(--sab)');assert.ok(!s.includes('env(safe-area'));return s.replace(/<html[^>]*>/,m=>m+'<style>:root{--sat:0px;--sab:0px}</style><script src="bridge.js"></script>')}
const pages={'':page('index.html'),'index.html':page('index.html'),'match.html':page('match.html')}
// name, width, height, top, bottom: buttons at the bottom take 48, the thin line 16 to 24.
const all=[['maly',360,640,24,48],['wysoki',360,800,36,16],['sredni',393,740,30,24],['duzy',412,915,42,24],['litery',300,667,30,13],['zlozony',344,882,40,24],['rozlozony',673,841,34,24],['tablet',800,1280,24,24],['lezacy',1280,800,24,24]]
;(async()=>{
 const dir=process.argv[2],only=process.argv[3]&&new RegExp(process.argv[3]),{star}=await import('./appstore/galeria/career.mjs'),b=await chromium.launch(),errors=[]
 const {settle}=await import('./career.mjs'),after=lang=>{const c={...star(lang==='pl'?'Jan Lis':'Alex Fox'),energy:96};c.seed=5;settle(c,{seed:5,success:3,goals:1,assists:0,score:[2,1],rating:8.1,energyUsed:20,shots:4,minutes:90,timeline:[],actions:[]});delete c.badgeNotice;return JSON.stringify(c)}
 const one=async([name,w,h,top,bottom],lang)=>{
  const x=await b.newContext({locale:lang==='pl'?'pl-PL':'en-US',viewport:{width:w,height:h},hasTouch:true,isMobile:true,deviceScaleFactor:w>600?1.5:2,userAgent:'Mozilla/5.0 (Linux; Android 16; Pixel 9) AppleWebKit/537.36 (KHTML, like Gecko) Version/4.0 Chrome/146.0.0.0 Mobile Safari/537.36'}),p=await x.newPage(),tag=name+'-'+lang
  p.setDefaultTimeout(15000);p.on('pageerror',e=>errors.push(tag+' '+e))
  await p.route('http://game.test/**',r=>{const f=decodeURIComponent(new URL(r.request().url()).pathname).slice(1);if(f==='bridge.js')return r.fulfill({body:bridge,contentType:'text/javascript'});if(f in pages)return r.fulfill({body:pages[f],contentType:'text/html'});return existsSync(join(web,f))?r.fulfill({path:join(web,f)}):r.fulfill({status:404})})
  await p.addInitScript(({w,top,bottom,save,lang})=>{
   if(window!==window.top)return
   const disk=window.disk71=JSON.parse(sessionStorage.disk||'null')||{'ot.szatnia.1.1':save,'ot.lang':JSON.stringify(lang)},keep=()=>{sessionStorage.disk=JSON.stringify(disk)},asked=window.asked71=[]
   const say={'cloud.start':{none:true},'center.start':'off','center.report':false,'nudge.state':'ask','nudge.allow':'on','store.start':[],'store.state':{},'store.buy':'none','store.done':false,'link.open':true,'rate.ask':true,'widget.show':true}
   window.OneTouchPhone={start:()=>JSON.stringify({edges:[top,bottom,w],large:false,haptics:true}),drawn(){},log(){},impact:k=>asked.push('impact '+k),
    save(t){const [what,key,value]=JSON.parse(t);if(what==='read')return JSON.stringify({value:disk[key]??null});if(what==='write')disk[key]=value;else delete disk[key];keep();return '{"value":true}'},
    match(on){asked.push('match '+on);setTimeout(()=>otEdges71.set(top,on?0:bottom,w))},
    ask(id,port,text){const q=JSON.parse(text);let v=true;if(port==='save')this.save(text);else if(port==='phone'){asked.push(q.do);v=say[q.do]??null}else v=q==='options'?false:null;setTimeout(()=>otReply71(id,true,v))}}
  },{w,top,bottom,save:JSON.stringify({...star(lang==='pl'?'Jan Lis':'Alex Fox'),energy:96}),lang})
  await p.goto('http://game.test/index.html');await p.waitForSelector('nav [data-id=home]')
  const shot=n=>dir&&p.screenshot({timeout:20000,path:join(dir,n+'-'+tag+'.png')})
  // Nothing wider than the screen, nothing under the bars, no word cut in a button.
  const fits=async where=>{const r=await p.evaluate(({top,bottom})=>{
    const out=[],see=e=>{const r=e.getBoundingClientRect();return r.width&&r.height&&getComputedStyle(e).visibility!=='hidden'}
    if(document.documentElement.scrollWidth>innerWidth)out.push('szerokość '+document.documentElement.scrollWidth)
    const nav=document.querySelector('nav');if(nav&&see(nav))for(const e of nav.querySelectorAll('button')){const r=e.getBoundingClientRect();if(r.bottom>innerHeight-bottom+3)out.push('pasek pod przyciskami systemu '+Math.round(r.bottom))}
    const head=document.querySelector('header');if(head&&see(head)&&scrollY<4)for(const e of head.querySelectorAll('button,img')){if(see(e)&&e.getBoundingClientRect().top<top-3)out.push('nagłówek pod wycięciem '+Math.round(e.getBoundingClientRect().top))}
    for(const e of document.querySelectorAll('button')){if(!see(e))continue;const box=e.getBoundingClientRect(),t=document.createRange();for(const n of e.querySelectorAll('*'))if(!n.children.length&&n.textContent.trim()&&see(n)&&getComputedStyle(n).position!=='absolute'){t.selectNodeContents(n);const r=t.getBoundingClientRect();if(r.right>box.right+1||r.left<box.left-1){out.push('tekst poza przyciskiem '+e.innerText.slice(0,40).replace(/\n/g,' '));break}}}
    // The button of the match may not lie on the energy or on the drink.
    const go=document.querySelector('.home>.primary');if(go&&see(go)){const g=go.getBoundingClientRect();for(const e of document.querySelectorAll('.home>*'))if(e!==go&&!e.matches('header,nav,aside')&&see(e)){const r=e.getBoundingClientRect();if(Math.min(g.right,r.right)-Math.max(g.left,r.left)>6&&Math.min(g.bottom,r.bottom)-Math.max(g.top,r.top)>6)out.push('przycisk meczu zasłania '+(e.className||e.tagName)+' o '+Math.round(Math.min(g.bottom,r.bottom)-Math.max(g.top,r.top)))}}
    return out},{top,bottom});if(r.length)errors.push(tag+' '+where+': '+[...new Set(r)].join(' | '))}
  let words=''
  for(const id of ['home','club','train','shop','profile']){await p.locator('nav [data-id='+id+']').first().tap();await p.waitForTimeout(120);await fits(id);words+=await p.evaluate(()=>document.body.innerText);await shot(id)}
  await p.locator('[data-id=settings]').first().tap();await p.waitForTimeout(120);await fits('settings');words+=await p.evaluate(()=>document.body.innerText);await shot('settings')
  const apple=words.match(/.{0,30}(iCloud|Game Center|App Store|iPhone|iPad|Apple).{0,30}/);if(apple)errors.push(tag+' '+apple[0])
  if(!/Google Play/.test(words))errors.push(tag+' brak Google Play w ustawieniach')
  // The button of Android goes back, and leaves the game only from the first page.
  assert.equal(await p.evaluate(()=>otBack71()),'done',tag+' wstecz');await p.waitForTimeout(80);assert.equal(await p.evaluate(()=>otBack71()),'leave',tag+' wyjście')
  // The smallest phone is also a slow one: its match starts with fewer dots.
  const slow=tag.includes('maly');if(slow)await p.evaluate(()=>{window.otPace71={step:2}})
  await p.locator('nav [data-id=home]').tap();await p.locator('[data-id=play]').first().tap();await p.waitForTimeout(80);await p.locator('[data-id=kickoff]').first().tap()
  const f=await (await p.waitForSelector('iframe')).contentFrame();await f.waitForSelector('#feed .team28')
  assert.ok((await p.evaluate(()=>asked71)).includes('match true'))
  for(let i=0;i<60&&await f.evaluate(()=>document.body.classList.contains('feeding'));i++){const go=f.locator('#go');if(await go.isVisible().catch(()=>false))await go.tap({timeout:900}).catch(()=>{});await p.waitForTimeout(150)}
  await p.waitForTimeout(500);const m=await f.evaluate(top=>{const c=document.querySelector('canvas').getBoundingClientRect(),s=[...document.querySelectorAll('.score,#score,#board')].find(e=>e.getClientRects().length)?.getBoundingClientRect();return {w:c.width,h:c.height,iw:innerWidth,ih:innerHeight,top:s?.top}},top)
  assert.ok(Math.abs(m.w-m.iw)<2&&Math.abs(m.h-m.ih)<2,tag+' boisko '+JSON.stringify(m));if(m.top<top-3)errors.push(tag+' wynik pod wycięciem '+m.top)
  if(slow)assert.ok(await f.evaluate(()=>Math.abs(document.querySelector('canvas').width-Math.floor(innerWidth*Math.min(1.3,devicePixelRatio)))<2),tag+' ostrość')
  await shot('match')
  const mid=w/2;await p.evaluate(()=>0);await f.evaluate(async({mid,h})=>{const cv=document.querySelector('canvas');cv.setPointerCapture=()=>{};const go=(t,x,y)=>cv.dispatchEvent(new PointerEvent(t,{pointerId:1,isPrimary:true,button:0,clientX:x,clientY:y,bubbles:true}));go('pointerdown',mid,h*.55);for(let i=1;i<7;i++){go('pointermove',mid,h*(.55+.03*i));await new Promise(r=>setTimeout(r,16))}go('pointerup',mid,h*.73)},{mid,h})
  await p.waitForTimeout(500);await shot('ball')
  // Turned or folded, the match goes on.
  if(w>600){await p.setViewportSize({width:h,height:w});await p.waitForTimeout(250);const r=await f.evaluate(()=>{const c=document.querySelector('canvas').getBoundingClientRect();return Math.abs(c.width-innerWidth)<2&&Math.abs(c.height-innerHeight)<2});assert.ok(r,tag+' obrót');await shot('turned')}
  // The pay after a match stays above the line of the gestures.
  await p.evaluate(save=>{disk71['ot.szatnia.1.1']=save;sessionStorage.disk=JSON.stringify(disk71)},after(lang));await p.goto('http://game.test/index.html')
  const low=await p.locator('.pay46 button').first().evaluate(e=>innerHeight-e.getBoundingClientRect().bottom);if(low<bottom)errors.push(tag+' wypłata pod paskiem '+low);await shot('pay')
  await x.close();return tag
 }
 const jobs=all.filter(s=>!only||only.test(s[0])).flatMap((s,i)=>[[s,i%2?'en':'pl']])
 await Promise.all([0,1,2].map(async()=>{while(jobs.length)await one(...jobs.shift()).catch(e=>errors.push(String(e.message).split('\n')[0]))}))
 await b.close();if(errors.length){console.log(errors.join('\n'));process.exit(1)}console.log('v71 smoke ok')
})().catch(e=>{console.error(e);process.exit(1)})
