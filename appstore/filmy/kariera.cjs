// The life off the pitch as a film for the App Store: real screens of a career, scrolled as
// by a finger, 30 frames a second. SIZE=443x960 VIDEO=886x1920 JEZYK=en (or pl, de, es, fr, it, pt)
// node appstore/filmy/kariera.cjs <out.mp4>
const {chromium,devices}=require('playwright'),{readFileSync,renameSync}=require('node:fs'),{join}=require('node:path'),{spawn}=require('node:child_process'),{once}=require('node:events')
const {locale,player,coin}=require('../galeria/tongues.cjs')
const two=v=>v.split('x').map(Number),[W,H]=two(process.env.SIZE||'443x960'),[VW,VH]=two(process.env.VIDEO||'886x1920'),lang=process.env.JEZYK||'en',out=process.argv[2],FPS=30
const root=join(__dirname,'../..'),web=(process.env.WEB||join(root,'ios/Web')),R=root+'/'
;(async()=>{
 const {star,spell}=await import('../galeria/career.mjs'),{script49}=await import(R+'script49.mjs'),{ask49}=await import(R+'events49.mjs'),{negotiate}=await import(R+'contracts.mjs'),{team,upcoming}=await import(R+'world.mjs')
 const app=readFileSync(join(web,'index.html'),'utf8'),b=await chromium.launch(),name=player(lang)
 const x=await b.newContext({...devices['iPhone 13'],viewport:{width:W,height:H},deviceScaleFactor:VW/W,locale:locale[lang]}),p=await x.newPage();p.setDefaultTimeout(15000);p.on('pageerror',e=>console.log(e.message))
 await p.route('http://game.test/**',r=>{const f=decodeURIComponent(new URL(r.request().url()).pathname).slice(1);return f==='empty'?r.fulfill({body:'<title>0</title>',contentType:'text/html'}):f?r.fulfill({path:join(web,f)}):r.fulfill({body:app,contentType:'text/html'})})
 const base=star(name),veteran=star(name,8,4,8),w=base.world
 const asked=structuredClone(base);spell(asked,1);delete asked.story;asked.stage='report';asked.story=ask49(asked,asked.report,script49.findIndex(e=>e.key==='trzeci-gol'));asked.reportStep='decision'
 const talks=structuredClone(base);talks.world.until=talks.season+1;talks.world.tenure=30;negotiate(talks,'open')
 const cup=structuredClone(base);cup.stage='report';cup.report={score:[2,1],rating:8.7,goals:2,assists:1,actions:[],skipped:false};const ids=[w.me,upcoming(base).opponent];cup.scenes52=[{kind:'cup',name:'Puchar kraju · Anglia',season:base.season,teams:ids.map(team),ids,mine:0,score:[2,1],goals:2,assists:1,rating:8.7}]
 const tmp=out.replace('.mp4','.part.mp4'),enc=spawn('ffmpeg',['-y','-loglevel','error','-f','image2pipe','-c:v','mjpeg','-framerate',String(FPS),'-i','-','-vf','scale='+VW+':'+VH+':flags=lanczos,format=yuv420p','-c:v','libx264','-preset','veryfast','-crf','14',tmp],{stdio:['pipe','inherit','inherit']}),closed=once(enc,'close')
 const cdp=await x.newCDPSession(p);let frames=0
 const load=async c=>{await p.goto('http://game.test/empty');await p.evaluate(([c,lang,coin])=>{localStorage.clear();localStorage['ot.lang']=JSON.stringify(lang);localStorage['ot.coin']=JSON.stringify(coin);localStorage['ot.szatnia.1.1']=JSON.stringify(c)},[c,lang,coin(lang)]);await p.goto('http://game.test/')}
 const ready=async(fresh)=>{await p.evaluate(()=>{document.querySelectorAll('img[loading=lazy]').forEach(i=>i.loading='eager');document.querySelectorAll('.rewardToast').forEach(e=>e.remove());if(!document.querySelector('#finger')){const d=document.createElement('div');d.id='finger';d.style.cssText='position:fixed;z-index:9999;left:0;top:0;width:56px;height:56px;margin:-28px;border-radius:50%;pointer-events:none;opacity:0;background:radial-gradient(circle,#ffffffd9 0 38%,#ffffff59 40% 68%,#0000 70%)';document.documentElement.append(d)}});await p.waitForTimeout(650);await p.evaluate(fresh=>document.getAnimations().forEach(a=>{a.pause();if(fresh)a.currentTime=0}),fresh)}
 // One frame: the page moves on by exactly 1/30 s.
 const shoot=async(y,dot)=>{
  await p.evaluate(([y,dot,ms])=>{if(y!=null)scrollTo({top:y,behavior:'instant'});for(const a of document.getAnimations()){a.pause();const end=a.effect.getComputedTiming().endTime;a.currentTime=Math.min((a.currentTime||0)+ms,end===Infinity?1e9:end)}const d=document.querySelector('#finger');d.style.opacity=dot?dot[2]:0;if(dot)d.style.transform='translate('+dot[0]+'px,'+dot[1]+'px) scale('+dot[3]+')'},[y,dot||null,1000/FPS])
  const {data}=await cdp.send('Page.captureScreenshot',{format:'jpeg',quality:94,optimizeForSpeed:true});if(!enc.stdin.write(Buffer.from(data,'base64')))await once(enc.stdin,'drain');frames++
 }
 const ease=k=>k<.5?4*k*k*k:1-(-2*k+2)**3/2,at=()=>p.evaluate(()=>scrollY),limit=()=>p.evaluate(()=>document.documentElement.scrollHeight-innerHeight)
 const wait=async n=>{const y=await at();for(let i=0;i<n;i++)await shoot(y)}
 const roll=async(by,n)=>{const from=await at(),to=Math.min(await limit(),from+by);for(let i=1;i<=n;i++)await shoot(from+(to-from)*ease(i/n))}
 // The finger comes, presses and lifts; the tap itself happens under it.
 const tap=async(s,real=true)=>{const e=p.locator(s).first(),r=await e.boundingBox(),X=r.x+r.width/2,Y=r.y+r.height/2,y=await at();for(let i=0;i<9;i++)await shoot(y,[X,Y,(i+1)/9,1.5-.6*(i+1)/9]);if(real){await e.tap();await ready(false)}for(let i=0;i<4;i++)await shoot(null,[X,Y,1-(i+1)/4,.9+.2*i])}
 const tab=async(page,part)=>{await p.tap('nav [data-id='+page+']');await p.waitForTimeout(250);if(part){await p.tap('[data-part='+part+']');await p.waitForTimeout(400)}await ready(false)}
 const tall=H/960
 await load(base);await ready(true);await wait(46);
 await tab('club','relacje');await wait(16);await roll(430*tall,52);await wait(10)
 await tab('club','zycie');await wait(16);await roll(520*tall,56);await wait(12)
 await load(asked);await ready(true);await wait(52);await tap('.decision button');await wait(34)
 await load(talks);await ready(false);await tab('club','umowa');await p.locator('[data-id=contract]').first().tap();await p.waitForTimeout(400);await ready(false);await wait(18);await roll(420*tall,46);await wait(10)
 await load(base);await tab('shop');await wait(16);await roll(560*tall,54);await wait(8)
 await load(veteran);await tab('profile');await p.evaluate(()=>{const e=document.querySelector('.shelf52');scrollTo({top:e.getBoundingClientRect().top+scrollY-150,behavior:'instant'})});await ready(false);await wait(14);await roll(420*tall,48);await wait(8)
 await load(cup);await ready(true);await wait(104)
 enc.stdin.end();await closed;renameSync(tmp,out);console.log('ok',out,frames+' klatek',(frames/FPS).toFixed(1)+' s');await b.close()
})().catch(e=>{console.error(e);process.exit(1)})
