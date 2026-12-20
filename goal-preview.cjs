const {chromium}=require('playwright')
const assert=require('node:assert/strict')
;(async()=>{
 const b=await chromium.launch({executablePath:'/usr/bin/chromium'})
 try{
 const p=await b.newPage({viewport:{width:390,height:844},hasTouch:true,isMobile:false})
 const errors=[]
 p.on('pageerror',e=>{errors.push(e);console.error(e)})
 p.setDefaultTimeout(2500)
 const fs=require('node:fs')
 await p.route('http://game.test/**',r=>{
  const name=new URL(r.request().url()).pathname.slice(1)
  if(name==='test')return r.fulfill({contentType:'text/html',body:'<body style="margin:0"><canvas width="390" height="844"></canvas>'})
  return r.fulfill({contentType:'text/javascript',body:fs.readFileSync(name)})
 })
 await p.goto('http://game.test/test')
 await p.evaluate(async()=>{
  const {render}=await import('./view.mjs'),{create}=await import('./game.mjs'),{stepBall}=await import('./physics.mjs')
  const {kick}=await import('./physics.mjs')
  const canvas=document.querySelector('canvas')
  canvas.width=780;canvas.height=1688
  const ctx=canvas.getContext('2d')
  ctx.scale(2,2)
  const out=document.createElement('canvas')
  out.width=780;out.height=660
  const o=out.getContext('2d')
  let s,clock=1000,label
  performance.now=()=>clock
  window.start=i=>{
    s=create(0)
    s.phase='flight';s.kind='shot';s.players=[];s.trail=[];s.shotOnly=true
    s.hero.y=10.6;s.venue='training'
    Object.assign(s.ball,{x:-.65,y:10,z:.11})
    kick(s.ball,{power:.95,lift:[0,.28,.44][i],skill:.9,spin:.55,angle:.15})
    label=['PO ZIEMI','W TYLNĄ SIATKĘ','POD POPRZECZKĘ'][i]
  }
  window.frame=i=>{
    clock+=1000/120
    stepBall(s.ball,1/120)
    s.time+=1/120
    render(ctx,390,844,s)
    o.drawImage(canvas,0,265,780,660,0,0,780,660)
    o.fillStyle='#06132c';o.fillRect(0,0,780,62)
    o.fillStyle='#dbff41';o.font='italic 900 29px sans-serif';o.fillText(label,24,42)
    o.fillStyle='white';o.font='bold 20px sans-serif';o.fillText('ONE TOUCH    × 0,25',530,40)
    return out.toDataURL('image/jpeg',.94).split(',')[1]
  }
 })
 for(let j=0;j<3;j++){
   await p.evaluate(i=>start(i),j)
   for(let i=0;i<144;i++){
     const data=await p.evaluate(i=>frame(i),i)
     fs.writeFileSync('/tmp/net12/'+(144*j+i)+'.jpg',Buffer.from(data,'base64'))
   }
 }
 assert.deepEqual(errors,[])
 }finally{await b.close()}
})()
