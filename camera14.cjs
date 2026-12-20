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
  const {render}=await import('./view.mjs'),{generate,seedFor}=await import('./match.mjs')
  const {kick,stepBall}=await import('./physics.mjs')
  const ctx=document.querySelector('canvas').getContext('2d')
  let now=100;performance.now=()=>now
  window.draw=i=>{
    const s=generate(seedFor(i===2?'shot':'corner',i*7893))
    if(i===2){
      s.venue='training';s.academy='ACADÉMIE';s.mates=[];s.defenders=[];s.players=[s.hero];s.shotOnly=true
      s.phase='flight';s.kind='shot'
      Object.assign(s.ball,{x:0,y:14,z:.11})
      kick(s.ball,{power:.9,lift:.24,skill:.9,spin:.25,angle:.09})
      for(let j=0;j<90;j++){now+=16.67;stepBall(s.ball,1/60);s.time+=1/60;render(ctx,390,844,s)}
      assertSky()
    }else{
      const project=render(ctx,390,844,s)
      return [s.ball.x,...project(s.ball.x,s.ball.y)]
    }
  }
  function assertSky(){
    if(ctx.getImageData(5,5,1,1).data[3]<255)throw Error('sky gap')
  }
 })
 for(let i=0;i<3;i++){
   console.log(await p.evaluate(i=>draw(i),i))
   await p.screenshot({path:'/tmp/cam14-'+i+'.png'})
 }
 assert.deepEqual(errors,[])
 }finally{await b.close()}
})()
