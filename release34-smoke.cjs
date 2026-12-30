// The app build in a browser: pages, images and sounds come as separate files,
// the match opens from its own page, sounds play and the hub returns.
// node release34-smoke.cjs [directory for screenshots]
const {chromium}=require('./polish67.cjs')
const assert=require('node:assert/strict')
const fs=require('node:fs'),path=require('node:path'),http=require('node:http')
const types={'.svg':'image/svg+xml','.html':'text/html','.js':'text/javascript','.webp':'image/webp','.woff2':'font/woff2','.mp3':'audio/mpeg','.pcm':'application/octet-stream'}
;(async()=>{
 const shots=process.argv[2],web=path.join(__dirname,'ios/Web')
 const server=http.createServer((q,r)=>{
  const f=path.join(web,q.url==='/'?'index.html':q.url)
  if(!f.startsWith(web)||!fs.existsSync(f)){r.writeHead(404);r.end();return}
  r.writeHead(200,{'content-type':types[path.extname(f)]});fs.createReadStream(f).pipe(r)
 })
 await new Promise(r=>server.listen(0,'127.0.0.1',r))
 const exe=process.env.CHROMIUM||(fs.existsSync('/usr/bin/chromium')?'/usr/bin/chromium':undefined)
 const b=await chromium.launch(exe?{executablePath:exe}:{})
 try{
  const p=await b.newPage({locale:'pl-PL',viewport:{width:390,height:844},hasTouch:true,isMobile:true}),bad=[]
  p.on('pageerror',e=>bad.push(String(e)))
  p.on('console',m=>['warning','error'].includes(m.type())&&!m.text().includes('404')&&bad.push(m.text()))
  p.on('response',r=>r.status()>399&&!r.url().endsWith('favicon.ico')&&bad.push(r.url()))
  p.setDefaultTimeout(20000)
  await p.addInitScript(()=>{
   window.played=[]
   const start=AudioBufferSourceNode.prototype.start
   AudioBufferSourceNode.prototype.start=function(...a){played.push({seconds:this.buffer.duration,loop:this.loop,loud:this.buffer.getChannelData(0).some(v=>Math.abs(v)>.01)});return start.apply(this,a)}
  })
  const {rookie,sign}=await import('./career.mjs')
  const c=Object.assign(rookie('Jan Lis','Napastnik',9),{trial:4,stage:'offer',nationality:0})
  sign(c,0);c.event=false
  await p.goto('http://127.0.0.1:'+server.address().port+'/')
  await p.evaluate(c=>localStorage['ot.szatnia.1.1']=JSON.stringify(c),c)
  await p.reload()
  for(let n=0;n<2;n++){
   await p.tap('[data-id=play]');await p.tap('[data-id=kickoff]')
   const match=p.frameLocator('iframe')
   await match.locator('#feed .team28').first().waitFor()
   const frame=p.frames().find(f=>f.url().endsWith('/match.html'))
   await match.locator('#go').waitFor()
   await match.locator('#go').evaluate(b=>b.click())
   await frame.waitForFunction(()=>played.some(s=>s.loop))
   await p.touchscreen.tap(195,600)
   await p.waitForTimeout(600)
   const sounds=await frame.evaluate(()=>played)
   assert.ok(sounds.some(s=>s.loop&&s.loud&&Math.abs(s.seconds-17.76)<.01),'crowd')
   assert.ok(sounds.every(s=>s.loud),'silent sound')
   if(shots&&!n)await p.screenshot({path:shots+'/app-match.png'})
   // The match reports, the hub takes over and the frame of the match is gone.
   const seed=await frame.evaluate(()=>otCareer.seed)
   await frame.evaluate(seed=>parent.postMessage({otReport:{seed,rating:7,score:[1,0],goals:1,shots:2,passes:3,completedPasses:2,assists:0,success:3,energyUsed:20,minutes:90}},'*'),seed)
   await p.waitForFunction(()=>document.querySelector('iframe').hidden&&document.querySelector('iframe').contentWindow.location.href==='about:blank')
   if(shots&&!n)await p.screenshot({path:shots+'/app-report.png'})
   await p.evaluate(()=>{const k='ot.szatnia.1.1',c=JSON.parse(localStorage[k]);c.stage='hub';c.event=false;delete c.report;localStorage[k]=JSON.stringify(c)})
   await p.reload()
  }
  // No page asks for a missing image.
  for(const id of ['club','train','shop','profile']){await p.tap('[data-id='+id+']');await p.waitForTimeout(150)}
  assert.deepEqual(bad,[])
  console.log('v34 app OK')
 }finally{await b.close();server.close()}
})().catch(e=>{console.error(e);process.exit(1)})
