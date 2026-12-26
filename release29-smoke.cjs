const {chromium}=require('./polish67.cjs')
const assert=require('node:assert/strict')
const fs=require('node:fs')
;(async()=>{
 const b=await chromium.launch({executablePath:'/usr/bin/chromium'})
 try{
  const p=await b.newPage({locale:'pl-PL',viewport:{width:390,height:844},deviceScaleFactor:2})
  const errors=[]
  p.on('pageerror',e=>errors.push(String(e)))
  const html=fs.readFileSync('one-touch.html','utf8').replace('function frame(now){',`
    window.arrange=()=>{
      feed=null;feedBox.hidden=true;document.body.classList.remove('feeding')
      const s=create(0)
      s.mates[0].x=-3;s.mates[0].y=12
      start(s);drawField()
    }
    window.mate=()=>{
      const m=state.mates[0], [x,y]=project(m.x,m.y)
      return {x,y:y-12,d:Math.hypot(m.x+3,m.y-12)}
    }
    function frame(now){`)
  const {rookie,sign,setup}=await import('./career.mjs')
  const c=Object.assign(rookie('Jan Lis','Napastnik',9),{trial:4,stage:'offer',nationality:0})
  sign(c,0);c.event=false;c.seed=234
  const config=setup(c)
  config.rights.captain=true
  await p.addInitScript(game=>{window.otCareer=game},config)
  await p.route('http://game.test/**',r=>r.fulfill({body:html,contentType:'text/html'}))
  await p.goto('http://game.test/')
  await p.evaluate(()=>arrange())
  for(const [dx,dy] of [[145,0],[90,0],[70,85],[-40,-20]]){
    const {x,y}=await p.evaluate(()=>mate())
    await p.mouse.move(x,y);await p.mouse.down()
    await p.mouse.move(x+dx,y+dy,{steps:5})
    if(dx===145)await p.screenshot({path:'/tmp/captain29.png'})
    await p.mouse.up()
    const {d}=await p.evaluate(()=>mate())
    console.log('distance',d)
    assert.ok(d<=6.00001)
    if(dx>0)assert.ok(d>5.99)
    else assert.ok(d<5)
  }
  assert.deepEqual(errors,[])
 }finally{await b.close()}
})()
