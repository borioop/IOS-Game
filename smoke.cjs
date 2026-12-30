const {chromium}=require('./polish67.cjs')
const fs=require('node:fs')
const assert=require('node:assert/strict')
// Emulated touch through the whole training cycle (?fixtures) and the start of
// a real match with its commentary feed. Screenshots go to /tmp.
;(async()=>{
 const exe=process.env.CHROMIUM||(fs.existsSync('/usr/bin/chromium')?'/usr/bin/chromium':undefined)
 const browser=await chromium.launch(exe?{executablePath:exe}:{})
 try{
 const page=await browser.newPage({locale:'pl-PL',viewport:{width:390,height:844},hasTouch:true,isMobile:true})
 const errors=[]
 page.on('pageerror',e=>{errors.push(e);console.error(e)})
 page.setDefaultTimeout(8000)
 const url=process.argv[2]||'http://127.0.0.1:8080/'
 const session=await page.context().newCDPSession(page)
 const touch=(type,x,y)=>session.send('Input.dispatchTouchEvent',{type,touchPoints:x!==undefined?[{x,y}]:[]})
 const output=()=>page.innerText('output')
 const caption=text=>page.waitForFunction(t=>document.querySelector('output').textContent.includes(t),text)
 const state=()=>page.evaluate(()=>{const s=game.state;return {phase:s.phase,kind:s.kind,message:s.message,pass:!!s.passOnly}})
 const ended=()=>page.waitForSelector('#next:visible')
 const next=async()=>{await page.tap('#next');await page.waitForSelector('#next',{state:'hidden'})}
 // Pull the arrow away from the goal (a shot) or toward a side (a pass).
 const pull=async(dx=15,dy=138)=>{
  await touch('touchStart',180,490)
  await touch('touchMove',180+dx,490+dy)
  await page.waitForFunction(()=>document.querySelector('output').textContent.includes('Moc'))
  await touch('touchEnd')
  await page.waitForSelector('body.contact canvas')
 }
 const tapBeside=async()=>{await touch('touchStart',15,120);await touch('touchEnd')}
 const tapBall=async()=>{
  await page.waitForFunction(()=>{const b=game.contact?.ball;return b&&b.x>b.r&&b.x<innerWidth-b.r&&b.y>b.r})
  const [x,y,r]=await page.evaluate(()=>{const b=game.contact.ball;return [b.x,b.y,b.r]})
  await touch('touchStart',x,y+r*.12)
  await touch('touchEnd')
 }

 await page.goto(url+'?fixtures&debug')
 await page.waitForSelector('output:not(:empty)')
 assert.equal(await page.locator('input,select,[data-kind]').count(),0)
 await page.screenshot({path:'/tmp/pitch.png'})

 // 1. A tap beside the ball is not a miss: contact stays open, several taps
 // are allowed, and only a ball that leaves the frame means no contact.
 await pull()
 await page.screenshot({path:'/tmp/contact.png'})
 for(let i=0;i<3;i++){await tapBeside();await page.waitForTimeout(40)}
 assert.ok(await page.evaluate(()=>document.body.classList.contains('contact')))
 assert.doesNotMatch(await output(),/Pudło/)
 await ended()
 assert.match(await output(),/Brak kontaktu/)

 // 2. Taps beside first, then the ball: the shot goes in.
 await page.tap('#reset')
 await pull()
 await tapBeside()
 await tapBall()
 await ended()
 assert.match(await output(),/Gol/)

 // 3. Build-up pass to a partner.
 await next()
 await caption('Naciągnij')
 await touch('touchStart',180,490)
 await touch('touchMove',278,597)
 await caption('Podanie')
 await touch('touchEnd')
 await page.waitForSelector('body.contact canvas')
 await tapBall()
 await ended()

 // 4. Dribble: the finger steers freely; a feint left, cut right, then forward.
 await next()
 await caption('Prowadź palcem')
 await page.screenshot({path:'/tmp/dribbling.png'})
 assert.equal((await state()).phase,'run')
 let x=195,y=600
 await touch('touchStart',x,y)
 for(const [dx,dy,n] of [[-100,0,8],[0,0,5],[200,-30,7],[20,-90,9],[0,-120,10],[0,-80,8]]){
  for(let k=0;k<n;k++){x+=dx/n;y+=dy/n;await touch('touchMove',x,y);await page.waitForTimeout(50)}
  if((await state()).phase!=='run')break
 }
 await touch('touchEnd')
 await page.waitForFunction(()=>game.state.phase!=='run')
 const dribble=await state()
 assert.ok(dribble.phase==='aim'&&dribble.message.includes('Mijasz')||dribble.message==='Odbiór rywala',dribble.message)
 if(dribble.phase==='aim'){await pull();await tapBall()}
 await ended()

 // 5. Header from a cross.
 await next()
 await caption('Dośrodkowanie')
 await pull()
 await page.screenshot({path:'/tmp/header.png'})
 await ended()

 // 6. Free kick: the ball is still, so the frame does not change until a tap.
 await next()
 await caption('Rzut wolny')
 await pull()
 const surface=()=>page.evaluate(()=>document.querySelector('canvas').toDataURL())
 await page.waitForTimeout(120)
 const first=await surface()
 await page.waitForTimeout(450)
 assert.equal(await surface(),first)
 await tapBeside()
 await page.waitForTimeout(300)
 assert.ok(await page.evaluate(()=>document.body.classList.contains('contact')))
 await tapBall()
 await page.waitForFunction(()=>!document.body.classList.contains('contact'))

 // 7. The interception and the corner resolve with any input.
 const settle=async()=>{
  for(let i=0;i<30;i++){
   if(await page.isVisible('#next'))return
   const s=await state()
   if(await page.evaluate(()=>document.body.classList.contains('contact')))await tapBall()
   else if(s.phase==='aim'){
    if(s.kind==='incoming'){await touch('touchStart',180,490);await touch('touchMove',180,420);await touch('touchEnd')}
    else await pull()
   }
   await page.waitForTimeout(250)
  }
  await ended()
 }
 await settle()
 await next()
 await settle()
 await next()
 await caption('Rzut rożny')
 await page.screenshot({path:'/tmp/corner-screen.png'})
 await settle()

 // 8. Defending two against one: passive play lets the rivals through and the
 // finish is only commentary, never a played rival shot.
 await next()
 await caption('odbierz piłkę')
 await page.screenshot({path:'/tmp/defend.png'})
 await touch('touchStart',180,510)
 await touch('touchEnd')
 await page.waitForFunction(()=>game.state.phase!=='run',null,{timeout:12000})
 assert.equal((await state()).message,'Rywal mija cię')
 await ended()

 // 9. Penalty and volley.
 await next()
 await caption('Rzut karny')
 await page.screenshot({path:'/tmp/penalty.png'})
 // The keeper dives blind: a save can leave a rebound to finish.
 await settle()
 await next()
 await caption('by uderzyć bokiem')
 await page.screenshot({path:'/tmp/volley.png'})
 await pull()
 assert.match(await page.innerText('body'),/./)
 await tapBall()
 await page.waitForFunction(()=>!document.body.classList.contains('contact'))

 // 10. A real match opens with live commentary. Build-up stages only pass,
 // even when the arrow points at the goal.
 await page.goto(url+'?kind=chainDeep&debug')
 await page.waitForSelector('#feed:not([hidden]) li')
 assert.match(await page.innerText('#feed'),/Na żywo/i)
 await page.screenshot({path:'/tmp/feed.png'})
 await page.waitForSelector('#go:visible')
 await page.tap('#go')
 await caption('tylko podanie')
 assert.ok((await state()).pass)
 await touch('touchStart',180,490)
 await touch('touchMove',182,640)
 await caption('Podanie')
 await touch('touchEnd')
 await page.waitForSelector('body.contact canvas')
 await tapBall()
 await page.waitForFunction(()=>game.state.phase==='end'||!!game.feed)

 // 11. The action picker starts a new match with the chosen kind of action.
 await page.goto(url+'?debug')
 await page.waitForSelector('#go:visible')
 await page.tap('#pick')
 await page.waitForSelector('#picker:not([hidden])')
 await page.screenshot({path:'/tmp/picker.png'})
 await page.tap('#picker [data-scene=penalty]')
 await page.waitForSelector('#picker',{state:'hidden'})
 await page.waitForSelector('#go:visible')
 await page.tap('#go')
 await caption('Rzut karny')
 assert.equal(await page.evaluate(()=>game.state.restart),'penalty')
 // From the pitch: the menu button opens it, the game waits, back resumes.
 await page.tap('#menu')
 await page.waitForSelector('#picker:not([hidden])')
 const frozen=await page.evaluate(()=>game.state.time)
 await page.waitForTimeout(300)
 assert.equal(await page.evaluate(()=>game.state.time),frozen)
 await page.tap('#picker [data-close]')
 await page.waitForSelector('#picker',{state:'hidden'})
 await page.waitForFunction(t=>game.state.time>t,frozen)
 await page.tap('#menu')
 await page.tap('#picker [data-scene=header]')
 await page.waitForSelector('#go:visible')
 await page.tap('#go')
 await caption('Dośrodkowanie')

 await page.setViewportSize({width:844,height:390})
 await page.waitForTimeout(150)
 await page.screenshot({path:'/tmp/wide.png'})
 assert.ok(await page.evaluate(()=>document.body.scrollWidth<=innerWidth))
 assert.deepEqual(errors,[])
 console.log('smoke ok')
 }finally{await browser.close()}
})()
