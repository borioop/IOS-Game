// Short films of the real match for the web page, one frame at a time, so that
// they are smooth: node appstore/strona/film.cjs <folder> [pl|en] [name regexp]
// TRY=n prints which seeds end with a goal, without a film.
const {chromium,devices}=require('playwright'),{mkdirSync,readFileSync,writeFileSync,rmSync}=require('node:fs'),{join}=require('node:path'),{execFileSync}=require('node:child_process')
const [W,H]=[390,844],FPS=Number(process.env.FPS||60),out=process.argv[2],langs=/^(pl|en)$/.test(process.argv[3])?[process.argv[3]]:['pl','en'],only=process.argv[4]&&new RegExp(process.argv[4]),tries=Number(process.env.TRY||0)
const web=join(__dirname,'../../ios/Web'),R=join(__dirname,'../../')
;(async()=>{
 const {KINDS,plan,decode}=await import(R+'scenarios.mjs'),{climate}=await import(R+'weather.mjs'),{star}=await import('../galeria/career.mjs')
 const seeds=(kind,test=()=>true)=>{const l=[];for(let s=1;s<4e5&&l.length<60;s++){const a=plan(s,'Napastnik')[0];if(KINDS[a.type].name===kind&&test(decode(a.setup).options))l.push(s)}return l}
 const sky=(name,hour)=>{for(let i=1;i<9e4;i++)for(const m of [5,40,80]){const w=climate(i,m);if(w.sky===name&&w.hour===hour&&Math.abs(w.wind)<=4)return w}throw Error(name+hour)}
 const app=readFileSync(join(web,'index.html'),'utf8').replace("'match.html'","'match.html?debug'"),b=await chromium.launch()
 const film=async(lang,name,list,weather,to,ox,oy,power,score)=>{
  if(only&&!only.test(name))return
  const x=await b.newContext({...devices['iPhone 13'],viewport:{width:W,height:H},deviceScaleFactor:tries?1:2,locale:lang==='pl'?'pl-PL':'en-GB'})
  for(const seed of list.slice(0,tries||30)){
   const p=await x.newPage(),dir=join(out,name+'-'+lang);p.setDefaultTimeout(15000);p.on('pageerror',e=>console.log(name,e.message))
   try{
    await p.route('http://game.test/**',r=>{const f=decodeURIComponent(new URL(r.request().url()).pathname).slice(1);return f==='empty'?r.fulfill({body:'<title>0</title>',contentType:'text/html'}):f?r.fulfill({path:join(web,f)}):r.fulfill({body:app,contentType:'text/html'})})
    await p.goto('http://game.test/empty');await p.evaluate(([c,lang])=>{localStorage.clear();localStorage['ot.lang']=JSON.stringify(lang);localStorage['ot.szatnia.1.1']=JSON.stringify(c)},[{...star(lang==='pl'?'Jan Lis':'Alex Fox'),energy:96,previewSeed:seed},lang])
    await p.addInitScript(patch=>{if(window===top)Object.defineProperty(window,'otMatch34',{set(v){const m={...v,...patch};for(const k of ['stake39','rivalStar','entry'])delete m[k];this._m=m},get(){return this._m}})},{limit:6,venue:'stadium'})
    await p.goto('http://game.test/');await p.locator('main [data-id=play]').tap();await p.locator('[data-id=kickoff]').tap()
    const f=await (await p.waitForSelector('#arena:not([hidden])')).contentFrame();await f.waitForFunction(()=>!!window.game)
    for(let i=0;i<90;i++){if(await f.evaluate(()=>!!game.state&&!game.feed))break;await f.evaluate(()=>{document.querySelector('#feed').dispatchEvent(new PointerEvent('pointerdown'));document.querySelector('#go:not([hidden])')?.click();document.querySelector('#next:not([hidden])')?.click()});await p.waitForTimeout(60)}
    await f.evaluate(([w,score])=>{const s=game.state;s.weather=s.ball.surface=w;s.wind=w.wind;if(score)s.score=score},[weather,score])
    // From here the match has its own clock: a frame passes when the film asks for it.
    await f.evaluate(()=>{
     let now=performance.now(),raf=[],timers=[],id=1e6
     performance.now=()=>now;Date.now=()=>1.8e12+now
     window.requestAnimationFrame=fn=>{raf.push(fn);return ++id};window.cancelAnimationFrame=()=>{}
     window.setTimeout=(fn,ms=0,...a)=>{timers.push([++id,now+ms,()=>fn(...a)]);return id};window.clearTimeout=i=>{timers=timers.filter(t=>t[0]!==i)}
     window.tick=ms=>{now+=ms;for(const a of document.getAnimations()){a.pause();a.currentTime=Math.min((a.currentTime||0)+ms,a.effect.getComputedTiming().endTime)}
      const due=timers.filter(t=>t[1]<=now);timers=timers.filter(t=>t[1]>now);for(const t of due)t[2]();const l=raf;raf=[];for(const fn of l)fn(now)}
    });await p.waitForTimeout(80)
    await p.evaluate(()=>{const d=document.createElement('div');d.id='finger';d.style.cssText='position:fixed;z-index:9999;left:0;top:0;width:54px;height:54px;margin:-27px;border-radius:50%;pointer-events:none;opacity:0;background:radial-gradient(circle,#ffffffd9 0 34%,#ffffff40 36% 60%,#ffffff14 62%);box-shadow:0 0 0 2px #ffffff80,0 6px 18px #0008';document.body.append(d)})
    let n=0,t=0;const marks={};if(!tries){rmSync(dir,{recursive:true,force:true});mkdirSync(dir,{recursive:true})}
    const step=1000/FPS,frame=async finger=>{
     await f.evaluate(ms=>tick(ms),step);t+=step
     await p.evaluate(v=>{const d=document.querySelector('#finger');if(!v){d.style.opacity=0;return}d.style.opacity=v[2];d.style.transform='translate('+v[0]+'px,'+v[1]+'px) scale('+v[3]+')'},finger||null)
     if(!tries)await p.screenshot({path:join(dir,String(n++).padStart(4,'0')+'.jpg'),type:'jpeg',quality:93})
    }
    const run=async(ms,at)=>{for(let k=0,N=Math.round(ms/step);k<N;k++)await frame(at?.((k+1)/N))},ease=k=>k<.5?4*k*k*k:1-(-2*k+2)**3/2
    const h=await f.evaluate(()=>({x:game.state.hero.x,y:game.state.hero.y})),dx=(h.x-to)/Math.max(6,h.y)*power,q=Math.hypot(dx,power)/power,X=W/2,Y=Math.round(H*.628),EX=X+dx/q,EY=Y+power/q
    await run(500);await run(180,k=>[X,Y,k,1.5-.5*k]);await p.mouse.move(X,Y);await p.mouse.down();marks.aim=t
    for(let k=0,N=Math.round(1000/step);k<N;k++){const e=ease((k+1)/N),a=X+(EX-X)*e,c=Y+(EY-Y)*e;await p.mouse.move(a,c);await frame([a,c,1,1])}
    await run(420,()=>[EX,EY,1,1]);await p.mouse.up();marks.touch=t
    for(let k=0;k<4;k++)await frame([EX,EY,1-(k+1)/5,1+k*.06])
    let ball=null;for(let k=0;k<FPS*5&&!ball;k++){await frame();ball=await f.evaluate(()=>{const c=game.contact;return c?.ball&&(c.path?.stationary||Math.abs(c.ball.x-innerWidth/2)<innerWidth*.12&&c.ball.y>innerHeight*.3&&c.ball.y<innerHeight*.75)?{x:c.ball.x,y:c.ball.y,r:c.ball.r}:null})}
    if(!ball)throw Error('no ball')
    if(await f.evaluate(()=>!!game.contact.path?.stationary)){const bx=ball.x+ox*ball.r,by=ball.y+oy*ball.r;await run(900,k=>k<.7?null:[bx,by,(k-.7)/.3,1.7-.7*(k-.7)/.3])}
    const px=ball.x+ox*ball.r,py=ball.y+oy*ball.r;await p.mouse.click(px,py);marks.goal=t
    for(let k=0;k<9;k++)await frame([px,py,1-(k+1)/10,1+k*.09])
    let net=null;for(let k=0;k<FPS*4&&net==null;k++){await frame();if(await f.evaluate(()=>!!game.state?.ball?.inNet))net=t}
    if(net==null){console.log('--',lang,name,seed);await p.close();continue}
    console.log('goal',lang,name,seed,JSON.stringify(marks),Math.round(net))
    if(tries){await p.close();continue}
    await run(1900);marks.end=t;writeFileSync(join(out,name+'-'+lang+'.json'),JSON.stringify(marks))
    const common=['-y','-loglevel','error','-framerate',String(FPS),'-i',join(dir,'%04d.jpg'),'-vf','scale=720:-2:flags=lanczos,fade=t=in:st=0:d=0.25:color=0x06122b,fade=t=out:st='+(t/1000-.3).toFixed(2)+':d=0.3:color=0x06122b,format=yuv420p']
    execFileSync('ffmpeg',[...common,'-c:v','libx264','-preset','veryslow','-crf',process.env.CRF||'27','-profile:v','high','-movflags','+faststart',join(out,name+'-'+lang+'.mp4')])
    console.log('film',lang,name,n+' klatek');await p.close();await x.close();return
   }catch(e){console.log(lang,name,seed,e.message.split('\n')[0]);await p.close()}
  }
  await x.close()
 }
 const A=(lo,hi,side=7)=>o=>Math.abs(o.x)<side&&o.y>=lo&&o.y<=hi,D=o=>Math.abs(o.x)<7&&o.d<=25
 await Promise.all(langs.flatMap(lang=>[
  film(lang,'gol',[244,...seeds('shot',A(13,20,5))],sky('clear','Zachód'),2.5,0,.3,130),
  film(lang,'wolny',[245,509,...seeds('free',D)],sky('storm','Noc'),2.6,.2,.4,126)
 ]))
 await b.close()
})().catch(e=>{console.error(e);process.exit(1)})
