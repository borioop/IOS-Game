// v53 in the browser: the work in front of our own goal with a finger, a kick that
// survives a kill of the app, and a pace that decides how often the ball comes.
// node release53-smoke.cjs [folder for screenshots]
const {chromium}=require('./polish67.cjs'),assert=require('node:assert/strict'),fs=require('node:fs')
;(async()=>{
 const {rookie,sign,setup}=await import('./career.mjs')
 const dir=process.argv[2],exe=process.env.CHROMIUM||(fs.existsSync('/usr/bin/chromium')?'/usr/bin/chromium':undefined)
 const b=await chromium.launch(exe?{executablePath:exe}:{}),errors=[]
 const made=(role,seed)=>{const c=Object.assign(rookie('Jan Lis',role,4),{trial:4,stage:'offer',nationality:0,tests:[]});sign(c,0);Object.assign(c,{event:false,energy:96,ability:[62,60,64,60,62],ties:[72,70,66,60,50],seed});const cfg=setup(c);delete cfg.stake39;delete cfg.entry;return {...cfg,limit:7}}
 const open=async(cfg,[width,height],x)=>{
  x??=await b.newContext({viewport:{width,height},hasTouch:true,isMobile:true,locale:'pl-PL',deviceScaleFactor:dir?2:1});const p=await x.newPage()
  p.setDefaultTimeout(9000);p.on('pageerror',e=>errors.push(e.message))
  await p.addInitScript(c=>{window.otCareer=c},JSON.parse(JSON.stringify(cfg)))
  await p.route('http://game.test/**',r=>r.fulfill({path:decodeURIComponent(new URL(r.request().url()).pathname).slice(1)}))
  await p.goto('http://game.test/index.html?debug');await p.waitForFunction(()=>window.game)
  return {x,p}}
 const ready=async p=>{for(let i=0;i<120;i++){if(await p.evaluate(()=>!!game.state&&!game.feed))return;await p.evaluate(()=>{document.querySelector('#feed').dispatchEvent(new PointerEvent('pointerdown'));document.querySelector('#go:not([hidden])')?.click()});await p.waitForTimeout(40)}throw Error('no scene')}
 // Puts one scene of the own half on the pitch, exactly as the match builds it.
 const scene=(p,kind,seed,sky)=>p.evaluate(async([kind,seed,sky])=>{
  const o=await import('/own53.mjs'),r=await import('/real53.mjs'),s=game.state,w=s.weather,keep={}
  for(const k of ['matchSeed','rights','index','limit','minute','tick','clock','score','kit','academy','venue','appearance','feed'])if(s[k]!==undefined)keep[k]=s[k]
  for(const k of Object.keys(s))delete s[k]
  Object.assign(s,o.buildOwn53(kind,seed,[1,2]),keep,{kind53:kind,vision50:.7,events:[],feed:[],initialDuel:null});r.outfit53(s,window.otCareer,{});s.weather=s.ball.surface={...w,...sky};s.wind=0},[kind,seed,sky])
 const snap=async(p,name)=>{if(dir)await p.screenshot({path:dir+'/'+name+'.png'})}
 for(const size of [[320,568],[390,844],[430,932]]){
  const {x,p}=await open(made('Obrońca',4242),size),mid=size[0]/2,low=size[1]*.72,tag='-'+size[0]
  await ready(p)
  // The shot: his way shows itself, one swipe to that side blocks it.
  await scene(p,'block',5);
  // Take the picture first, then play the same scene again without a pause.
  if(dir){await p.waitForFunction(()=>game.state.elapsed>.95);await snap(p,'blok'+tag);await scene(p,'block',5)}
  await p.waitForFunction(()=>game.state.elapsed>.8)
  const side=await p.evaluate(async()=>{const g=await import('/guard53.mjs');return Math.sign(g.line53to(game.state)-game.state.hero.x)})
  await p.mouse.move(mid,low);await p.mouse.down();await p.mouse.move(mid+side*20,low,{steps:2});assert.equal(await p.evaluate(()=>!!game.state.target),false,'a small move is not a swipe')
  await p.mouse.move(mid+side*70,low,{steps:3});assert.equal(await p.evaluate(()=>!!game.state.target),true,'the swipe works before the finger is up');await p.mouse.up()
  assert.equal(await p.evaluate(()=>game.state.hint31),'Przesuń palcem w stronę, w którą leci strzał')
  await p.waitForFunction(()=>game.state.phase==='end');assert.equal(await p.evaluate(()=>game.state.guard53.blocked),true);await snap(p,'zablokowany'+tag)
  // The goal of our own team is on the screen, whole.
  const box=await p.evaluate(()=>[-3.66,3.66].map(x=>game.project(x,105)));for(const [u,v] of box)assert.ok(u>4&&u<size[0]-4&&v>80&&v<size[1]-4,'goal '+box)
  await p.evaluate(()=>document.querySelector('#next').click());await p.waitForFunction(()=>!!game.feed);await p.waitForTimeout(600);await snap(p,'relacja'+tag)
  const row=await p.evaluate(()=>{const r=game.report;return {n:r.guards53,last:r.actions.at(-1)}});assert.ok(row.n>=1);assert.equal(row.last.kind,'block');assert.ok(row.last.points>2)
  await x.close()}
 // A kick cannot be taken back: the ball flies on after the app was killed.
 const cfg=made('Napastnik',4243),{x,p}=await open(cfg,[390,844]);await ready(p)
 await p.evaluate(async()=>{const m=await import('/scenarios.mjs'),r=await import('/real53.mjs'),s=game.state,w=s.weather,keep={}
  for(const k of ['matchSeed','rights','index','limit','minute','tick','clock','score','kit','venue','appearance'])if(s[k]!==undefined)keep[k]=s[k]
  for(const k of Object.keys(s))delete s[k]
  const type=m.KINDS.findIndex(k=>k.name==='free');Object.assign(s,m.build(m.setupOf(type,40),9,[0,0]),keep,{kind53:'free',events:[],feed:[],initialDuel:null,initialRestart:'free'});r.outfit53(s,window.otCareer,{});s.weather=s.ball.surface=w;s.wind=0})
 await p.waitForTimeout(150);await p.mouse.move(195,560);await p.mouse.down();await p.mouse.move(200,690,{steps:5});await p.waitForTimeout(120);await p.mouse.up()
 await p.waitForFunction(()=>!!game.contact?.ball);const ball=await p.evaluate(()=>({x:game.contact.ball.x,y:game.contact.ball.y,r:game.contact.ball.r}))
 await p.mouse.click(ball.x+ball.r*.2,ball.y+ball.r*.3);await p.waitForFunction(()=>game.state.phase!=='aim')
 const saved=await p.evaluate(seed=>{const v=JSON.parse(localStorage.getItem('ot.match.'+seed));return {stage:v.stage,phase:JSON.parse(v.snapshot).phase}},cfg.seed)
 assert.deepEqual(saved,{stage:'ready',phase:'flight'});await p.close()
 const again=(await open(cfg,[390,844],x)).p;await again.waitForFunction(()=>!!game.state);assert.equal(await again.evaluate(()=>game.state.events.filter(e=>e.contact).length),1,'the shot is not taken twice')
 await again.waitForFunction(()=>game.state.elapsed>.5);await again.waitForTimeout(400);await again.evaluate(()=>{game.state.phase='end';game.state.message='Obok bramki'})
 // More running means more of the ball, less running less of it.
 await again.evaluate(()=>document.querySelector('#next').click());await again.waitForFunction(()=>!!game.feed)
 const limits=[];for(let i=0;i<4;i++){limits.push(await again.evaluate(()=>[game.report.workRate,game.feed.moment?.limit]));if(!await again.locator('#pace').isVisible())break;await again.evaluate(()=>document.querySelector('#pace').click())}
 if(limits.length===4&&limits[0][1]){const by=Object.fromEntries(limits);assert.ok(by.high>=by.medium&&by.medium>=by.low&&by.high>by.low,JSON.stringify(limits))}
 console.log('pace',JSON.stringify(limits))
 await x.close();await b.close();assert.deepEqual(errors,[]);console.log('release53 ok')
})().catch(e=>{console.error(e);process.exit(1)})
