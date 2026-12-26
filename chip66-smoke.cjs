// v67: a shot and a pass are one strike. The ball on the screen looks the same for both,
// and a touch right under it chips both. In front of the goal there is only the arrow,
// in the open field a ring shows where a chip comes down.
// node chip66-smoke.cjs [folder for pictures]
const {chromium}=require('./polish67.cjs'),assert=require('node:assert/strict'),path=require('node:path')
;(async()=>{
 const {rookie,sign,setup}=await import('./career.mjs'),dir=process.argv[2],b=await chromium.launch(),errors=[];let rings=0
 // A strong leg with a poor eye for a pass, and the other way round: the old game drew two arrows.
 const make=ability=>{const c=Object.assign(rookie('Jan Lis','Napastnik',9),{trial:4,stage:'offer',nationality:0,tests:[]});sign(c,0);Object.assign(c,{event:false,energy:96,ability,ties:[72,70,66,60,50],seed:21});const cfg=setup(c);delete cfg.stake39;delete cfg.entry;return JSON.parse(JSON.stringify(cfg))}
 const run=async(w,h,ability,name)=>{
  const x=await b.newContext({viewport:{width:w,height:h},hasTouch:true,isMobile:true,locale:'pl-PL',deviceScaleFactor:dir?2:1}),p=await x.newPage()
  p.setDefaultTimeout(15000);p.on('pageerror',e=>errors.push(name+' '+e.message))
  await p.addInitScript(c=>{window.otCareer=c;const C=CanvasRenderingContext2D.prototype,text=C.fillText;window.words=[];C.fillText=function(t,...r){words.push(String(t));if(words.length>900)words.splice(0,500);return text.call(this,t,...r)}},make(ability))
  await p.route('http://game.test/**',r=>r.fulfill({path:path.join(__dirname,decodeURIComponent(new URL(r.request().url()).pathname).slice(1))}))
  await p.goto('http://game.test/one-touch.html?debug');await p.waitForFunction(()=>window.game)
  for(let i=0;i<40&&!await p.evaluate(()=>game.state?.phase==='aim'&&game.project&&!game.feed);i++){if(await p.locator('#go').isVisible())await p.tap('#go');await p.waitForTimeout(250)}
  // 30 metres out, the keeper off his line, a partner to the left.
  const place=()=>p.evaluate(()=>{const s=game.state;Object.assign(s,{phase:'aim',shotOnly:false,passOnly:false,restart:null,rebound:false,volley:false,beat:false});Object.assign(s.keeper,{x:0,y:8});Object.assign(s.ball,{x:0,y:30,z:.11,vx:0,vy:0,vz:0});Object.assign(s.hero,{x:.4,y:30.6});const m=s.mates.find(q=>!q.gk);Object.assign(m,{x:-6,y:12,vx:0,vy:0});delete m.run33})
  const send=async(type,X,Y)=>(await (p.cdp??=x.newCDPSession(p))).send('Input.dispatchTouchEvent',{type,touchPoints:X!==undefined?[{x:X,y:Y}]:[]})
  const X=w/2,Y=h*.5,far=Math.min(175,h*.23,w*.39),frames=()=>p.evaluate(()=>new Promise(r=>requestAnimationFrame(()=>requestAnimationFrame(()=>requestAnimationFrame(r)))))
  const said=async()=>{await p.evaluate(()=>{words.length=0});await frames();return p.evaluate(()=>[...new Set(words)])}
  const shot=async n=>{if(dir)await p.screenshot({path:path.join(dir,name+'-'+n+'.png')})}
  const seen={}
  // A short pull at the partner, then a longer one at the goal.
  for(const [kind,a,part] of [['pass',-18,.36],['shot',0,.7]]){
   await place();await p.waitForTimeout(150)
   await send('touchStart',X,Y);await send('touchMove',X-Math.sin(a*Math.PI/180)*far*part,Y+Math.cos(a*Math.PI/180)*far*part);await frames()
   const ring=(await said()).filter(t=>/^PODCINKA/.test(t));await shot(kind+'-1');assert.ok(kind==='pass'?ring.length<=1:!ring.length,name+' '+kind+' '+ring);rings+=ring.length
   await send('touchEnd');await p.waitForFunction(()=>game.contact?.ball&&game.contact.time>.35)
   const words=await said();await shot(kind+'-2');seen[kind]=words.filter(t=>/^[A-ZĄĆĘŁŃÓŚŹŻ ]{5,}$/.test(t)||/^Dotknij/.test(t)).sort()
   // Just under the ball: grass, and still a touch. The ball moves, so the tap goes where it is now.
   await p.evaluate(()=>{const c=document.querySelector('canvas'),r=c.getBoundingClientRect(),b=game.contact.ball;c.dispatchEvent(new PointerEvent('pointerdown',{bubbles:true,isPrimary:true,button:0,pointerId:7,pointerType:'touch',clientX:r.x+b.x,clientY:r.y+b.y+b.r*1.2}))})
   assert.ok(await p.evaluate(()=>game.contact.mark),name+' '+kind+': no touch');await p.waitForFunction(()=>game.state.phase!=='aim');await p.waitForTimeout(60)
   const kick=await p.evaluate(()=>({kind:game.state.kickKind,chip:game.state.loft33,rise:Math.atan2(game.state.ball.vz,Math.hypot(game.state.ball.vx,game.state.ball.vy))}))
   assert.equal(kick.chip,true,name+' '+kind);assert.ok(kick.rise>.4,JSON.stringify(kick));await p.waitForTimeout(450);await shot(kind+'-3');console.log(name,kind,JSON.stringify(kick),seen[kind].join('/'))
   await p.waitForFunction(()=>game.state.phase!=='flight',null,{timeout:15000})
  }
  assert.deepEqual(seen.pass,seen.shot,name);assert.ok(seen.shot.includes('PODCINKA')&&!seen.shot.includes('UDERZENIE'),String(seen.shot))
  await x.close()
 }
 await Promise.all([run(390,844,[60,88,60,20,60],'telefon'),run(320,568,[60,20,60,92,60],'maly'),run(1180,820,[60,55,60,60,60],'tablet')])
 await b.close();assert.ok(rings,'the ring of the open field');assert.deepEqual(errors,[]);console.log('chip66-smoke ok')
})().catch(e=>{console.error(e);process.exit(1)})
