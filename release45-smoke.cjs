// The build for the iPhone, from edge to edge: nothing hides behind the cutout or
// the home bar, on any page and through a whole match. node release45-smoke.cjs [directory]
const {chromium}=require('./polish67.cjs'),assert=require('node:assert/strict'),fs=require('node:fs'),path=require('node:path')
const dir=process.argv[2],web=path.join(__dirname,'ios/Web/')
const types={html:'text/html',js:'text/javascript',webp:'image/webp',svg:'image/svg+xml',woff2:'font/woff2',mp3:'audio/mpeg',pcm:'application/octet-stream'}
// name, width, height, cutout, home bar
const phones=[['iPhone 17',402,874,62,34],['iPhone 13 mini',375,812,50,34],['iPhone SE',375,667,0,0]]
;(async()=>{
 const {rookie,sign}=await import('./career.mjs')
 const b=await chromium.launch(),errors=[]
 const career=()=>{const c=Object.assign(rookie('Jan Gol','Napastnik',9),{trial:4,stage:'offer',nationality:0,report:{seed:4243}});sign(c,0);c.event=false;c.ties[0]=60;return c}
 const open=async([name,width,height,top,bottom],c)=>{
  const x=await b.newContext({locale:'pl-PL',viewport:{width,height},isMobile:true,hasTouch:true}),p=await x.newPage()
  p.setDefaultTimeout(20000);p.on('pageerror',e=>errors.push(name+': '+e.message))
  await p.addInitScript(()=>{
   if(window!==top)return
   window.said45=[];const hand=kind=>({postMessage:v=>window.said45.push(kind+' '+v)})
   window.webkit={messageHandlers:{impact:hand('impact'),match:hand('match')}}
  })
  await p.route('http://game.test/**',r=>{
   const f=new URL(r.request().url()).pathname.slice(1)||'index.html'
   return fs.existsSync(web+f)?r.fulfill({path:web+f,contentType:types[f.split('.').pop()]}):r.fulfill({status:404,body:''})
  })
  const cdp=await x.newCDPSession(p)
  await cdp.send('Emulation.setSafeAreaInsetsOverride',{insets:{top,topMax:top,bottom,bottomMax:bottom,left:0,right:0}})
  await p.goto('http://game.test/')
  if(c){await p.evaluate(c=>{localStorage.clear();localStorage['ot.szatnia.1.1']=JSON.stringify(c)},c);await p.reload()}
  await p.waitForSelector('main header')
  return p
 }
 // Letters and buttons that reach into the cutout or the home bar.
 const under=(where,[top,bottom])=>where.evaluate(([top,bottom])=>{
  const pinned=e=>{for(;e;e=e.parentElement)if(/sticky|fixed/.test(getComputedStyle(e).position))return true;return false}
  const clipped=(e,q)=>{for(e=e.parentElement;e&&e!==document.body;e=e.parentElement)if(/auto|scroll|hidden/.test(getComputedStyle(e).overflowY)){const r=e.getBoundingClientRect();if(q.bottom<=r.top+3||q.y>=r.bottom-3)return true}return false},hub=!!document.querySelector('#arena')
  const bad=[],W=document.createTreeWalker(document.body,NodeFilter.SHOW_TEXT)
  for(let n;n=W.nextNode();){
   const e=n.parentElement
   if(!n.data.trim()||!e||/SCRIPT|STYLE|OPTION/.test(e.tagName)||!e.checkVisibility({opacityProperty:true,visibilityProperty:true}))continue
   const r=document.createRange();r.selectNodeContents(n)
   for(const q of r.getClientRects()){
    if(q.width<2||q.height<2)continue
    // Lines that a list has scrolled out of its own window are not on the screen.
    if(clipped(e,q))continue
    // A page scrolls under the bar with the menu, there only what is pinned counts.
    const seen=document.elementFromPoint(Math.min(innerWidth-1,Math.max(0,q.x+q.width/2)),Math.min(innerHeight-1,Math.max(0,q.y+q.height/2)))
    if(getComputedStyle(e).pointerEvents!=='none'&&(!seen||!(e.contains(seen)||seen.contains(e))||seen.closest('nav')&&!e.closest('nav')))continue
    if(q.y+3<top&&q.bottom>0||q.bottom-3>innerHeight-bottom&&q.y<innerHeight&&(!hub||pinned(e)))bad.push(n.data.trim().slice(0,30)+' '+Math.round(q.y)+'–'+Math.round(q.bottom))
   }
  }
  return bad
 },[top,bottom])
 const shot=async(p,name)=>{if(dir)await p.screenshot({path:dir+'/'+name+'.png'})}
 const tap=(p,id)=>p.evaluate(id=>{const e=document.querySelector('[data-id="'+id+'"]');if(!e)throw Error('no '+id);e.click()},id)
 const jobs=[
  // 1. Every page of the career on three phones.
  ...phones.map(phone=>async()=>{
   const [name,width,height,top,bottom]=phone,tag=name.replace(/\W/g,'')
   const p=await open(phone)
   assert.deepEqual(await under(p,[top,bottom]),[],name+' start');await shot(p,tag+'-start')
   await tap(p,'new');assert.ok(await p.evaluate(()=>document.documentElement.scrollWidth<=innerWidth),name+' creator scrolls sideways');assert.deepEqual(await under(p,[top,bottom]),[],name+' creator');await shot(p,tag+'-creator')
   assert.equal(await p.getAttribute('input[name=name]','autocorrect'),'off')
   await p.evaluate(c=>{localStorage['ot.szatnia.1.1']=JSON.stringify(c)},career());await p.reload();await p.waitForSelector('main nav')
   for(const id of ['home','play','club','train','shop','profile','settings']){
    await tap(p,id);await p.waitForTimeout(60)
    assert.deepEqual(await under(p,[top,bottom]),[],name+' '+id)
    const box=await p.evaluate(()=>{const n=[...document.querySelectorAll('nav button')].map(e=>e.getBoundingClientRect()),h=document.querySelector('header').getBoundingClientRect(),m=getComputedStyle(document.body,':before');return {low:Math.max(...n.map(r=>r.bottom)),head:h.top,strip:m.height,display:m.display,wide:document.documentElement.scrollWidth-innerWidth}})
    assert.ok(box.low<=height-bottom+1,name+' '+id+' menu ends at '+box.low)
    assert.ok(Math.abs(box.head-top)<=1,name+' '+id+' header at '+box.head)
    assert.equal(box.strip,top+'px');assert.notEqual(box.display,'none');assert.ok(box.wide<=0,name+' '+id+' scrolls sideways')
    await shot(p,tag+'-'+id)
    // Scrolled content goes behind the strip and never shows next to the camera.
    await p.evaluate(()=>scrollTo(0,420));await p.waitForTimeout(40)
    if(top)assert.ok(await p.evaluate(()=>{const s=getComputedStyle(document.body,':before');return s.position==='fixed'&&+s.zIndex>20&&s.backgroundColor==='rgb(6, 15, 43)'}))
    if(id==='club')await shot(p,tag+'-club-down')
    await p.evaluate(()=>scrollTo(0,0))
   }
   // A long press selects nothing and a pinch cannot zoom the game, larger text included.
   assert.equal(await p.evaluate(()=>getComputedStyle(document.querySelector('header')).userSelect),'none')
   assert.match(await p.getAttribute('meta[name=viewport]','content'),/maximum-scale=1,user-scalable=no/)
   await tap(p,'settings');await tap(p,'big44');await p.waitForTimeout(150)
   // A limit of the scale would take the larger letters away again.
   assert.match(await p.getAttribute('meta[name=viewport]','content'),/^width=3\d\d,user-scalable=no,viewport-fit=cover$/)
   assert.equal(await p.evaluate(()=>innerWidth),Math.max(320,Math.round(width/1.2)),name+' larger text')
   await p.context().close()
  }),
  // 2. A whole match with the cutout.
  async()=>{
   const phone=phones[0],[name,width,height,top,bottom]=phone,p=await open(phone,career())
   await tap(p,'play');await tap(p,'kickoff')
   const f=await(await p.waitForSelector('#arena')).contentFrame();await f.waitForSelector('#feed .team28')
   assert.equal(await p.evaluate(()=>getComputedStyle(document.body,':before').display),'none')
   // Letters drawn on the canvas are not on the page, so their places are written down. Those that fly with the ball may leave the screen.
   await f.evaluate(()=>{window.drawn45=[];const C=CanvasRenderingContext2D.prototype,draw=C.fillText
    C.fillText=function(t,x,y,...r){if(this.canvas.isConnected){const q=this.getTransform().transformPoint(new DOMPoint(x,y)),k=innerWidth/this.canvas.width;if(!/^\d*$|^ONE TOUCH$|^PODCINKA|^UDERZENIE|^WOLEJ/.test(t))drawn45.push([t,q.y*k])}return draw.call(this,t,x,y,...r)}})
   const start=Date.now(),seen={},bad=new Set();let done=false
   while(Date.now()-start<75000){
    if(await p.evaluate(()=>!document.querySelector('main').hidden)){done=true;break}
    const st=await f.evaluate(()=>{const on=s=>{const e=document.querySelector(s);return !!e&&!e.hidden&&!!e.offsetParent};return on('#go')?'go':on('#feed')?'feed':on('#next')?'next':document.body.classList.contains('contact')?'contact':'aim'}).catch(()=>'end')
    if(st==='end')continue
    for(const t of await under(f,[top,bottom]).catch(()=>[]))bad.add(st+': '+t)
    for(const [t,y] of await f.evaluate(()=>drawn45.splice(0)).catch(()=>[]))if(y<top+8||y>height-bottom+2)bad.add(st+' canvas: '+t+' '+Math.round(y))
    seen[st]=(seen[st]||0)+1;if(seen[st]===1||seen[st]===6)await shot(p,'match-'+st+seen[st])
    if(st==='go')await f.evaluate(()=>document.querySelector('#go')?.click()).catch(()=>{})
    else if(st==='next')await f.evaluate(()=>document.querySelector('#next')?.click()).catch(()=>{})
    else if(st==='feed')await p.touchscreen.tap(width/2,height*.6)
    else if(st==='contact')await p.touchscreen.tap(width/2,height*.57)
    else{await p.mouse.move(width/2-15,height*.57);await p.mouse.down();await p.mouse.move(width/2,height*.7,{steps:3});await p.mouse.up()}
    await p.waitForTimeout(110)
   }
   assert.deepEqual([...bad],[]);assert.ok(done,'the match has ended')
   // The app keeps the screen on and holds the gestures back only while the match lasts.
   const said=await p.evaluate(()=>window.said45.filter(s=>s.startsWith('match')))
   assert.deepEqual(said,['match true','match false'])
   assert.equal(await p.evaluate(()=>getComputedStyle(document.body,':before').display),'block')
   await p.waitForTimeout(400);assert.deepEqual(await under(p,[top,bottom]),[]);await shot(p,'match-report')
   await p.context().close()
  }
 ]
 try{
  await Promise.all([jobs.pop(),...jobs].map(job=>job()))
  assert.deepEqual(errors,[])
  console.log('v45 edge to edge on three iPhones: ok')
 }finally{await b.close()}
})().catch(e=>{console.error(e);process.exit(1)})
