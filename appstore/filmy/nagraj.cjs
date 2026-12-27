// Records chosen moments of the real match, 1080 x 1920, 60 frames a second, with the
// sound of the game: node appstore/filmy/nagraj.cjs <moves.json> <folder> [worker] [workers]
// JEZYK=pl records the Polish game (or de, es, fr, it, pt), ONLY=regexp chosen moments.
// SIZE=443x960 VIDEO=886x1920 SHORT=1 records for the App Store: another screen, 30 frames
// a second and no replay.
// The match runs on a clock of its own, so every frame and every sound is exact.
const {chromium}=require('playwright'),{mkdirSync,readFileSync,writeFileSync,existsSync,rmSync,renameSync}=require('node:fs'),{join}=require('node:path'),{spawn}=require('node:child_process'),{once}=require('node:events')
const two=(v,d)=>v?v.split('x').map(Number):d,[W,H]=two(process.env.SIZE,[405,720]),[VW,VH]=two(process.env.VIDEO,[1080,1920]),SHORT=!!process.env.SHORT,FPS=60,[moves,out,me=0,all=1]=process.argv.slice(2).map((x,i)=>i>1?Number(x):x),ONLY=process.env.ONLY&&new RegExp(process.env.ONLY),lang=process.env.JEZYK||'en',{locale,player}=require('../galeria/tongues.cjs')
const web=process.env.WEB||join(__dirname,'../../ios/Web'),R=join(__dirname,'../../')
// Runs inside the match before its own code.
const clock=()=>{
 if(window===top)return
 let now=performance.now(),raf=[],timers=[],id=1e6,ended=[]
 const T0=now,real=window.requestAnimationFrame.bind(window)
 performance.now=()=>now;Date.now=()=>1.8e12+now
 window.requestAnimationFrame=fn=>{raf.push(fn);return ++id};window.cancelAnimationFrame=()=>{}
 window.setTimeout=(fn,ms=0,...a)=>{timers.push([++id,now+ms,()=>fn(...a)]);return id};window.clearTimeout=i=>{timers=timers.filter(t=>t[0]!==i)}
 let q=20270101;Math.random=()=>{q=(q+0x6d2b79f5)|0;let x=Math.imul(q^(q>>>15),1|q);x^=x+Math.imul(x^(x>>>7),61|x);return ((x^(x>>>14))>>>0)/4294967296}
 const sound=new OfflineAudioContext(2,48000*100,48000),at=()=>(now-T0)/1000
 Object.defineProperty(sound,'currentTime',{get:at});Object.defineProperty(sound,'state',{get:()=>'running'})
 const make=sound.createBufferSource.bind(sound)
 sound.resume=sound.suspend=()=>Promise.resolve()
 sound.createBufferSource=()=>{
  const s=make(),start=s.start.bind(s),stop=s.stop.bind(s),e={s,end:Infinity};let cb=null
  Object.defineProperty(s,'onended',{set(f){cb=f},get(){return cb}})
  s.start=(t=0,...a)=>{t=Math.max(t,at());start(t,...a);if(!s.loop)e.end=t+(s.buffer.duration-(a[0]||0))/(s.playbackRate.value||1);ended.push(e)}
  s.stop=(t=0)=>{t=Math.max(t,at());stop(t);e.end=Math.min(e.end,t)}
  return s
 }
 window.AudioContext=function(){return sound};window.webkitAudioContext=window.AudioContext
 window.tick=(ms,css)=>{
  now+=ms
  if(css)for(const a of document.getAnimations()){a.pause();a.currentTime=Math.min((a.currentTime||0)+ms,a.effect.getComputedTiming().endTime)}
  const due=timers.filter(t=>t[1]<=now);timers=timers.filter(t=>t[1]>now);for(const t of due)t[2]()
  const t=at(),gone=ended.filter(e=>e.end<=t);ended=ended.filter(e=>e.end>t);for(const e of gone)e.s.onended?.()
  const l=raf;raf=[];for(const fn of l)fn(now)
 }
 window.soundAt=at
 window.soundOut=async(from,to)=>{
  const buf=await sound.startRendering(),a=Math.round(from*48000),n=Math.min(buf.length-a,Math.round((to-from)*48000)),L=buf.getChannelData(0),Rr=buf.getChannelData(1),pcm=new Int16Array(n*2)
  for(let i=0;i<n;i++){pcm[2*i]=Math.max(-1,Math.min(1,L[a+i]))*32767;pcm[2*i+1]=Math.max(-1,Math.min(1,Rr[a+i]))*32767}
  const b=new Uint8Array(pcm.buffer);let s='';for(let i=0;i<b.length;i+=32768)s+=String.fromCharCode(...b.subarray(i,i+32768));return btoa(s)
 }
 window.filming=false;const loop=()=>{if(!window.filming){tick(1000/60);real(loop)}};real(loop)
}
;(async()=>{
 const {config,looks,sky}=await import('./swiat.mjs'),{star}=await import('../galeria/career.mjs')
 const list=JSON.parse(readFileSync(moves)).filter((m,i)=>i%all===me&&(!ONLY||ONLY.test(m.id))&&!existsSync(join(out,m.id+'.mp4')))
 mkdirSync(out,{recursive:true})
 const app=readFileSync(join(web,'index.html'),'utf8').replace("'match.html'","'match.html?debug'")
 const match=readFileSync(join(web,'match.html'),'utf8').replace(/Math\.min\(2,\s*devicePixelRatio\)/,'devicePixelRatio').replace('</head>','<style>:root{--top45:46px!important}#next,body.replaying output{visibility:hidden!important}</style></head>')
 const b=await chromium.launch(),career={...star(player(lang),8,4,8),energy:96}
 for(const m of list){
  // Several recorders may share one folder: the first to come takes the moment.
  const mine=join(out,'.'+m.id);if(existsSync(join(out,m.id+'.mp4')))continue;try{mkdirSync(mine)}catch{continue}
  const began=Date.now(),x=await b.newContext({viewport:{width:W,height:H},deviceScaleFactor:VW/W,hasTouch:true,isMobile:true,locale:locale[lang]}),p=await x.newPage();p.setDefaultTimeout(25000);p.on('pageerror',e=>console.log(m.id,e.message))
  let enc
  try{
   await p.route('http://game.test/**',r=>{const f=decodeURIComponent(new URL(r.request().url()).pathname).slice(1);return f==='empty'?r.fulfill({body:'<title>0</title>',contentType:'text/html'}):f==='match.html'?r.fulfill({body:match,contentType:'text/html'}):f?r.fulfill({path:join(web,f)}):r.fulfill({body:app,contentType:'text/html'})})
   await p.goto('http://game.test/empty');await p.evaluate(([c,l])=>{localStorage.clear();localStorage['ot.lang']=JSON.stringify(l);localStorage['ot.szatnia.1.1']=JSON.stringify(c)},[career,lang])
   await p.addInitScript(clock);await p.addInitScript(cfg=>{if(window===top)Object.defineProperty(window,'otMatch34',{set(){this._m=structuredClone(cfg)},get(){return this._m}})},config(m.look,m.seed))
   await p.goto('http://game.test/');await p.locator('main [data-id=play]').tap();await p.locator('[data-id=kickoff]').tap()
   const f=await (await p.waitForSelector('#arena:not([hidden])')).contentFrame()
   let ready=false;for(let i=0;i<200&&!ready;i++){ready=await f.evaluate(()=>{if(!window.game)return false;if(game.state&&!game.feed)return true;document.querySelector('#feed').dispatchEvent(new PointerEvent('pointerdown'));document.querySelector('#go:not([hidden])')?.click();return false}).catch(()=>false);await p.waitForTimeout(50)}
   if(!ready)throw Error('match did not start')
   const w=sky(looks[m.look][4],looks[m.look][5])
   // A few seconds for the crowd to find its voice, then the moment from its beginning.
   await p.waitForTimeout(2600)
   const scene=await f.evaluate(([w,m])=>{
    window.filming=true;document.querySelector('#reset').click()
    const s=game.state;s.weather=s.ball.surface=w;s.wind=w.wind;if(s.real53)s.real53.wet=['rain','wet','storm','snow'].includes(w.sky)
    s.minute=m.minute;s.added=0;s.score=m.score.slice()
    const c=document.querySelector('canvas');c.setPointerCapture=()=>{}
    window.finger=(type,x,y)=>c.dispatchEvent(new PointerEvent(type,{clientX:x,clientY:y,pointerId:7,isPrimary:true,button:0,bubbles:true,pointerType:'touch'}))
    // Where the finger must be for the same kick.
    window.pullTo=(angle,power)=>{const b=game.state.ball,P=game.project,[x,y]=P(b.x,b.y),[r]=P(b.x+1,b.y),[a,u]=P(b.x,b.y-1),dx=Math.sin(angle)*(r-x)+Math.cos(angle)*(a-x),dy=Math.cos(angle)*(u-y),d=Math.hypot(dx,dy)||1,L=power*Math.min(175,innerHeight*.23,innerWidth*.39);return [-dx/d*L,-dy/d*L]}
    return {t:s.time,phase:s.phase,kind:s.kind53,x:s.ball.x,y:s.ball.y}
   },[w,m])
   if(scene.kind!==m.type)throw Error('other scene '+scene.kind)
   await p.evaluate(()=>{const d=document.createElement('div');d.id='finger';d.style.cssText='position:fixed;z-index:9999;left:0;top:0;width:56px;height:56px;margin:-28px;border-radius:50%;pointer-events:none;opacity:0;background:radial-gradient(circle,#ffffffd9 0 34%,#ffffff40 36% 60%,#ffffff14 62%);box-shadow:0 0 0 2px #ffffff80,0 6px 18px #0008';document.body.append(d)})
   const cdp=await x.newCDPSession(p),from=await f.evaluate(()=>soundAt()),raw=join(out,m.id+'.'+process.pid+'.raw.mp4'),log=[]
   enc=spawn('ffmpeg',['-y','-loglevel','error','-f','image2pipe','-c:v','mjpeg','-framerate',String(SHORT?FPS/2:FPS),'-i','-','-vf','scale='+VW+':'+VH+':flags=lanczos,format=yuv420p','-c:v','libx264','-preset','veryfast','-crf','14','-threads','1',raw],{stdio:['pipe','inherit','inherit']})
   const closed=once(enc,'close');let n=0;const marks={}
   const shoot=async finger=>{
    if(SHORT&&n%2){n++;return}
    await p.evaluate(v=>{const d=document.querySelector('#finger');if(!v){d.style.opacity=0;return}d.style.opacity=v[2];d.style.transform='translate('+v[0]+'px,'+v[1]+'px) scale('+v[3]+')'},finger||null)
    const {data}=await cdp.send('Page.captureScreenshot',{format:'jpeg',quality:94,optimizeForSpeed:true})
    if(!enc.stdin.write(Buffer.from(data,'base64')))await once(enc.stdin,'drain')
    n++
   }
   const STEP=1000/FPS+1e-5,tick=()=>f.evaluate(s=>{tick(s,true);const g=game,b=g.contact?.ball;return {phase:g.state.phase,finish:g.state.finish,inNet:!!g.state.ball.inNet,assist:!!g.state.assist,replay:document.body.classList.contains('replaying'),feed:!!g.feed,message:g.state.message,got:!!g.state.receiver,ball:b&&{x:b.x,y:b.y,r:b.r},still:!!g.contact?.path?.stationary,duration:g.contact?.path?.duration}},STEP)
   const X=W/2,Y=Math.round(H*.628),ease=k=>k<.5?4*k*k*k:1-(-2*k+2)**3/2
   for(let k=0;k<27;k++){await tick();await shoot(k>15?[X,Y,(k-15)/11,1.5-.5*(k-15)/11]:null)}
   await f.evaluate(([x,y])=>finger('pointerdown',x,y),[X,Y]);marks.pull=n
   let end=[X,Y]
   for(let k=0;k<66;k++){const [dx,dy]=await f.evaluate(([a,w])=>pullTo(a,w),[m.angle,m.power]),e=k>=48?1:ease((k+1)/48);end=[X+dx*e,Y+dy*e];await f.evaluate(([x,y])=>finger('pointermove',x,y),end);await tick();await shoot([...end,1,1])}
   const last=await f.evaluate(([a,w])=>pullTo(a,w),[m.angle,m.power]);end=[X+last[0],Y+last[1]]
   await f.evaluate(([x,y])=>{finger('pointermove',x,y);finger('pointerup',x,y)},end);marks.release=n
   const info=await f.evaluate(()=>({d:game.contact?.path?.duration,still:!!game.contact?.path?.stationary,has:!!game.contact}));if(!info.has)throw Error('no close-up')
   const wait=info.still?50:Math.ceil(m.f*info.d*FPS);let s
   for(let k=0;k<wait;k++){s=await tick();const near=info.still&&k>30?(k-30)/20:0;await shoot(near?[s.ball.x+m.u*s.ball.r,s.ball.y+m.v*s.ball.r,near,1.7-.7*near]:k<5&&!info.still||k<5?[...end,1-(k+1)/5,1+k*.06]:null)}
   const tap=[s.ball.x+m.u*s.ball.r,s.ball.y+m.v*s.ball.r];await f.evaluate(([x,y])=>finger('pointerdown',x,y),tap);marks.touch=n
   let net=null,over=0,got=null
   for(let k=0;k<FPS*11;k++){
    s=await tick();await shoot(k<11?[...tap,1-(k+1)/12,1+k*.09]:null)
    if(net==null&&s.inNet){net=marks.net=n;if(!!m.r.finish!==!!s.finish)throw Error('other end')}
    if(net!=null&&s.replay&&!marks.replay)marks.replay=n
    if(marks.replay&&!s.replay){marks.end=n;break}
    if(SHORT&&net!=null&&n-net>104){marks.end=n;break}
    if(got==null&&net==null&&s.phase==='end'){got=marks.done=n;if(m.r.finish)throw Error('no goal: '+s.message);if(!s.got)throw Error('not received')}
    if(got!=null&&n-got>50){marks.end=n;break}
    if(s.feed)break
   }
   marks.end??=n;enc.stdin.end();await closed
   if(m.r.finish&&!!m.r.assist!==!!s.assist)throw Error('other scorer')
   const wav=Buffer.from(await f.evaluate(([a,b])=>soundOut(a,b),[from,from+n/FPS]),'base64'),pcm=join(out,m.id+'.'+process.pid+'.pcm');writeFileSync(pcm,wav)
   const mux=spawn('ffmpeg',['-y','-loglevel','error','-i',raw,'-f','s16le','-ar','48000','-ac','2','-i',pcm,'-c:v','copy','-c:a','aac','-b:a','256k','-shortest',join(out,m.id+'.'+process.pid+'.ok.mp4')],{stdio:'inherit'});await once(mux,'close');rmSync(raw);rmSync(pcm);renameSync(join(out,m.id+'.'+process.pid+'.ok.mp4'),join(out,m.id+'.mp4'))
   writeFileSync(join(out,m.id+'.json'),JSON.stringify({...m,marks,frames:n,finish:s.finish,message:s.message}))
   console.log('ok',m.id,m.look,m.type,m.l.join('+'),n+' klatek',Math.round((Date.now()-began)/1000)+' s')
  }catch(e){console.log('--',m.id,m.type,e.message.split('\n')[0]);enc?.stdin.destroy();enc?.kill();rmSync(join(out,m.id+'.'+process.pid+'.raw.mp4'),{force:true})}
  rmSync(mine,{recursive:true,force:true})
  await x.close()
 }
 await b.close()
})().catch(e=>{console.error(e);process.exit(1)})
