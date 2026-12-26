// v65: one arrow for a shot and a pass. A finger that goes round at one distance draws an
// arrow of one length, also when a partner stands between the ball and the goal.
// node arrow65-smoke.cjs [folder for pictures]
const {chromium}=require('./polish67.cjs'),assert=require('node:assert/strict'),path=require('node:path')
;(async()=>{
 const {rookie,sign,setup}=await import('./career.mjs'),dir=process.argv[2],b=await chromium.launch(),errors=[]
 // A strong leg with a poor eye for a pass, and the other way round: the old game drew two arrows.
 const make=ability=>{const c=Object.assign(rookie('Jan Lis','Napastnik',9),{trial:4,stage:'offer',nationality:0,tests:[]});sign(c,0);Object.assign(c,{event:false,energy:96,ability,ties:[72,70,66,60,50],seed:21});const cfg=setup(c);delete cfg.stake39;delete cfg.entry;return JSON.parse(JSON.stringify(cfg))}
 const run=async(w,h,ability,name)=>{
  const x=await b.newContext({viewport:{width:w,height:h},hasTouch:true,isMobile:true,locale:'pl-PL',deviceScaleFactor:dir?2:1}),p=await x.newPage()
  p.setDefaultTimeout(15000);p.on('pageerror',e=>errors.push(name+' '+e.message))
  await p.addInitScript(c=>{window.otCareer=c;const line=CanvasRenderingContext2D.prototype.lineTo;CanvasRenderingContext2D.prototype.lineTo=function(x,y){if(x===0&&y<-38)window.tip=-y;return line.call(this,x,y)}},make(ability))
  await p.route('http://game.test/**',r=>r.fulfill({path:path.join(__dirname,decodeURIComponent(new URL(r.request().url()).pathname).slice(1))}))
  await p.goto('http://game.test/one-touch.html?debug');await p.waitForFunction(()=>window.game)
  for(let i=0;i<40&&!await p.evaluate(()=>game.state?.phase==='aim'&&game.project&&!game.feed);i++){if(await p.locator('#go').isVisible())await p.tap('#go');await p.waitForTimeout(250)}
  // 18 metres out, a partner on the penalty spot, nobody else near.
  await p.evaluate(()=>{const s=game.state;Object.assign(s,{phase:'aim',shotOnly:false,passOnly:false,restart:null,rebound:false,volley:false,beat:false});Object.assign(s.ball,{x:0,y:18,z:.11,vx:0,vy:0,vz:0});Object.assign(s.hero,{x:.4,y:18.6});const m=s.mates.find(q=>!q.gk);Object.assign(m,{x:.6,y:9,vx:0,vy:0});delete m.run33})
  await p.waitForTimeout(150)
  const send=async(type,X,Y)=>(await (p.cdp??=x.newCDPSession(p))).send('Input.dispatchTouchEvent',{type,touchPoints:X!==undefined?[{x:X,y:Y}]:[]})
  const X=w/2,Y=h*.5,far=Math.min(175,h*.23,w*.39)
  const sweep=async(part,label)=>{
   const seen=[];await send('touchStart',X,Y)
   for(let a=-34;a<=34;a+=2){
    await send('touchMove',X-Math.sin(a*Math.PI/180)*far*part,Y+Math.cos(a*Math.PI/180)*far*part)
    await p.evaluate(()=>new Promise(r=>requestAnimationFrame(()=>requestAnimationFrame(r))))
    seen.push(await p.evaluate(a=>({a,text:document.querySelector('output').textContent,tip:Math.round(window.tip*10)/10}),a))
    if(dir&&label&&[-12,4].includes(a))await p.screenshot({path:path.join(dir,name+'-'+label+a+'.png')})
   }
   await send('touchCancel');return seen
  }
  for(const [part,label] of [[1.15,'pelna'],[.45,'']]){
   const seen=await sweep(part,label),kinds=new Set(seen.map(s=>s.text.split(' · ').at(-2)))
   assert.ok(kinds.has('Strzał')&&kinds.has('Podanie'),name+' '+JSON.stringify(seen.slice(0,40)))
   assert.equal(new Set(seen.map(s=>s.text.split(' · ').at(-1))).size,1,name+' '+JSON.stringify(seen));assert.ok(Math.max(...seen.map(s=>s.tip))-Math.min(...seen.map(s=>s.tip))<.6,name+' '+JSON.stringify(seen))
   if(label)console.log(name,seen[0].text,seen[0].tip,[...kinds].join('/'))
  }
  await x.close()
 }
 await Promise.all([run(390,844,[60,88,60,20,60],'sila'),run(320,568,[60,20,60,92,60],'wizja'),run(1180,820,[60,55,60,60,60],'tablet')])
 await b.close();assert.deepEqual(errors,[]);console.log('arrow65-smoke ok')
})().catch(e=>{console.error(e);process.exit(1)})
