const {chromium}=require('./polish67.cjs')
const assert=require('node:assert/strict')
;(async()=>{
 const b=await chromium.launch({executablePath:'/usr/bin/chromium'})
 try{
 const p=await b.newPage({locale:'pl-PL',viewport:{width:390,height:844},hasTouch:true,isMobile:false})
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
  const {climate}=await import('./weather.mjs')
  const {approach,position}=await import('./contact.mjs')
  const {closeup}=await import('./strikeView.mjs')
  const ctx=document.querySelector('canvas').getContext('2d')
  window.draw=(sky,hour,close)=>{
   const s=generate(seedFor('shot',289))
   s.venue='village';s.phase='flight';s.ball.y=1;s.ball.inNet=true
   for(let i=1;i<2000;i++){
    const env=climate(i,sky==='mist'?5:35)
    if(env.sky===sky&&env.hour===hour){s.weather=env;break}
   }
   if(!s.weather)throw Error(sky)
   if(!close)return void render(ctx,390,844,s)
   const path=approach(s,'shot',.92),ball=position(path,path.duration*.47,390,844)
   closeup(ctx,390,844,ball,{kind:'shot',power:.92},.53,{path,taps:[],time:0})
  }
 })
 for(const [sky,hour] of [['clear','Rano'],['clear','Zachód'],['storm','Noc'],['snow','Noc'],['mist','Rano'],['wet','Zachód']]){
  for(const close of [false,true]){
   await p.evaluate(a=>draw(...a),[sky,hour,close])
   await p.screenshot({path:'/tmp/zoom'+sky+hour+Number(close)+'.png'})
  }
 }
 assert.deepEqual(errors,[])
 }finally{await b.close()}
})()
