// Real browser check of v33: the club page in chapters, a lob over a pressing
// rival played with a finger, the badge after it and the ball on the net roof.
// node release33-smoke.cjs [width] [height]
const {chromium}=require('./polish67.cjs')
const assert=require('node:assert/strict')
const fs=require('node:fs')
;(async()=>{
 const width=Number(process.argv[2]||390),height=Number(process.argv[3]||844),shots=process.argv[4]
 const exe=process.env.CHROMIUM||(fs.existsSync('/usr/bin/chromium')?'/usr/bin/chromium':undefined)
 const b=await chromium.launch(exe?{executablePath:exe}:{})
 try{
 const context=await b.newContext({locale:'pl-PL',viewport:{width,height},hasTouch:true,isMobile:true,deviceScaleFactor:2})
 const p=await context.newPage(),errors=[]
 p.on('pageerror',e=>errors.push(String(e)))
 p.setDefaultTimeout(20000)
 const snap=name=>shots?p.screenshot({path:shots+'/'+name+'-'+width+'.png'}):null
 const {rookie,sign}=await import('./career.mjs')
 const {generate}=await import('./match.mjs')
 const c=Object.assign(rookie('Jan Lis','Napastnik',9),{trial:4,stage:'offer',nationality:0})
 sign(c,0);c.event=false
 c.world.tenure=7;c.ties=[72,64,58,40,35];c.cash=18400
 c.archive=[{season:1,team:'Test',tier:1,honors:['Mistrzostwo · Liga Polska 1','Kryształowa Piłka'],winners:{'Kryształowa Piłka':'Jan Lis'}},
  {season:2,team:'Test',tier:1,honors:['Liga Elity','Kryształowa Piłka'],winners:{'Kryształowa Piłka':'Jan Lis'}}]
 const match=html=>html.replace('function frame(now){',`
 window.live33={start(kind,change){feed=null;feedBox.hidden=true;document.body.classList.remove('feeding');const s=create(kind);change?.(s);start(s);return s}}
 function frame(now){`)
 await p.route('http://game.test/**',r=>r.request().url().includes('match')?
  r.fulfill({body:match(fs.readFileSync('one-touch.html','utf8')),contentType:'text/html'}):r.fulfill({path:'career.html',contentType:'text/html'}))

 // 1. The club page: chapters, a bar that stays and marks where you are.
 await p.goto('http://game.test/')
 await p.evaluate(c=>localStorage['ot.szatnia.1.1']=JSON.stringify(c),c)
 await p.reload()
 await p.tap('[data-id=club]')
 const names=await p.locator('.head33 h2').allInnerTexts()
 // v96: Relacje and Życie moved to the tab Życie, as parts of their own.
 assert.equal(names.length,5)
 assert.equal(new Set(names).size,5)
 assert.equal(await p.locator('.jump33 button').count(),5)
 assert.equal(await p.locator('#part-relacje,#part-zycie').count(),0)
 await snap('club')
 for(const id of ['umowa','rola','kadra','finanse','cele']){
  await p.tap('[data-part='+id+']')
  await p.waitForFunction(id=>{
   const bar=document.querySelector('.jump33').getBoundingClientRect(),head=document.querySelector('#part-'+id+' .head33').getBoundingClientRect()
   const end=innerHeight+scrollY>=document.documentElement.scrollHeight-4
   return document.querySelector('.jump33 .current')?.dataset.part===id&&bar.top>=-1&&bar.top<innerHeight*.8&&head.top>=bar.bottom-6&&(end||head.top<bar.bottom+80)
  },id)
  if(id==='rola')await snap('club-'+id)
 }
 const layout=await p.evaluate(()=>{
  const wide=document.body.scrollWidth-document.documentElement.clientWidth
  const clipped=[...document.querySelectorAll('.jump33 button,.head33 h2,.trackLine em,.ties33 strong')].filter(e=>e.scrollWidth>e.clientWidth+1).map(e=>e.textContent)
  const tabs=[...document.querySelectorAll('.jump33 button')].map(e=>e.getBoundingClientRect().height)
  // Cards of one chapter never touch and chapters stand well apart.
  const parts=[...document.querySelectorAll('.part33')]
  const cards=parts.flatMap(part=>{const list=[...part.children].map(e=>e.getBoundingClientRect());return list.slice(1).map((r,i)=>r.top-list[i].bottom)})
  const between=parts.slice(1).map((e,i)=>e.querySelector('.head33').getBoundingClientRect().top-parts[i].lastElementChild.getBoundingClientRect().bottom)
  return {wide,clipped,tabs:Math.min(...tabs),cards:Math.min(...cards),between:Math.min(...between)}
 })
 assert.ok(layout.wide<=0);assert.deepEqual(layout.clipped,[])
 assert.ok(layout.tabs>=44&&layout.cards>=8&&layout.between>=45,JSON.stringify(layout))
 // An action keeps the player in the chapter: a card that lost its tiles comes down to him.
 await p.tap('[data-id=shop]');await p.tap('[data-life=relacje]');await snap('club-relacje');await p.tap('[data-life=zycie]')
 await p.locator('#part-zycie [data-id=kinfamily0]').scrollIntoViewIfNeeded()
 await p.evaluate(()=>document.querySelector('#part-zycie [data-id=kinfamily0]').click())
 assert.ok(await p.evaluate(()=>{const r=document.querySelector('#part-zycie').getBoundingClientRect();return r.top<innerHeight*.6&&r.bottom>innerHeight*.5}))
 assert.equal(await p.locator('#part-zycie [data-id=kinfamily0]:enabled').count(),0)

 // 2. The Golden Ball of a season without a major trophy is gone, the other stays.
 await p.tap('nav [data-id=profile]')
 const cups=(await p.locator('.shelf52 figure:not(.dark52)').allInnerTexts()).join(' ').match(/kryształowa piłka/gi)
 assert.equal(cups?.length,1)
 assert.ok(await p.getByText('Kto zdobywa Kryształową Piłkę?').count())

 // 3. A lob over the rival in front, played with a finger.
 let seed=0
 while(generate(seed).play33?.name!=='nad')seed++
 const touch=await context.newCDPSession(p)
 const send=(type,x,y)=>touch.send('Input.dispatchTouchEvent',{type,touchPoints:x===undefined?[]:[{x,y}]})
 let done=null
 for(let attempt=0;attempt<4&&!done;attempt++){
  await p.goto('http://game.test/match?debug&seed='+seed)
  await p.waitForSelector('#go:visible');await p.tap('#go')
  await p.waitForFunction(()=>game.state?.phase==='aim'&&game.project&&!game.feed)
  await p.waitForTimeout(500)
  if(!attempt)await snap('pass-aim')
  const pull=await p.evaluate(()=>{
   const s=game.state,b=s.ball,m=s.mates.find(p=>p.calls33),d=Math.hypot(m.x-b.x,m.y-b.y),power=(d/.98-6)/39,angle=Math.atan2(m.x-b.x,b.y-m.y)
   const f=game.project,[x,y]=f(b.x,b.y),[r]=f(b.x+1,b.y),[a,u]=f(b.x,b.y-1),limit=Math.min(175,innerHeight*.23,innerWidth*.39)
   const dx=-(Math.sin(angle)*(r-x)+Math.cos(angle)*(a-x)),dy=Math.cos(angle)*(y-u),l=Math.hypot(dx,dy)
   return {dx:dx/l*limit*power,dy:dy/l*limit*power}
  })
  const x0=width/2,y0=height*.5
  await send('touchStart',x0,y0);await send('touchMove',x0+pull.dx,y0+pull.dy)
  await p.waitForFunction(()=>document.querySelector('output').textContent.includes('Moc'))
  assert.match(await p.innerText('output'),/Podanie/)
  if(!attempt)await snap('pass-pull')
  await send('touchEnd')
  await p.waitForFunction(()=>{const b=game.contact?.ball;return b&&b.x>b.r&&b.x<innerWidth-b.r&&b.y>b.r})
  assert.equal(await p.evaluate(()=>game.contact.chip67),true)
  if(!attempt)await snap('pass-contact')
  const ball=await p.evaluate(()=>{const b=game.contact.ball;return b&&[b.x,b.y,b.r]})
  await send('touchStart',ball[0],ball[1]+ball[2]*1.12);await send('touchEnd')
  await p.waitForFunction(()=>game.state.phase==='end'||!!game.feed||game.state.pass33)
  done=await p.evaluate(()=>game.state.pass33&&{...game.state.pass33})
 }
 assert.ok(done,'four lobs in a row were lost')
 assert.equal(done.title,'NAD PRESSINGIEM')
 await p.waitForTimeout(420);await snap('pass-done')

 // 4. A ball coming down on the roof of the net: on the mesh, not in the goal.
 await p.goto('http://game.test/match?debug')
 await p.waitForFunction(()=>!!window.live33)
 await p.evaluate(()=>live33.start(0,s=>{
  Object.assign(s,{phase:'flight',kind:'shot',elapsed:.6,last:s.hero,trail:[]})
  Object.assign(s.ball,{x:1.1,y:.5,z:3.15,vx:.2,vy:-2.6,vz:2.2,spin:0,hits:[],roofTop:null})
 }))
 await p.waitForFunction(()=>game.state.ball.roofTop?.on)
 await p.waitForTimeout(90);await snap('roof')
 await p.waitForFunction(()=>game.state.ball.y<-1.75||game.feed)
 await p.waitForTimeout(60);await snap('roof-behind')
 assert.ok(await p.evaluate(()=>!game.state.finish&&!game.state.ball.inNet))
 assert.deepEqual(errors,[])
 console.log('v33 OK',width+'x'+height,done.metres+' m',done.beaten+' beaten')
 }finally{await b.close()}
})().catch(e=>{console.error(e);process.exit(1)})
