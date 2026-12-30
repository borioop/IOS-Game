// Captures of the match for the store pictures: node mecz.cjs <plan> [name regexp]   (plan = a name from plany.cjs)
//   L=pl|en|de…  language of the game            SIZE=440x956  the screen in points      DPR=4  dots per point
//   OUT=<folder> where the pictures go (zrzuty for the plan bez, zrzuty/<language> for the others)  WEB=<folder>  another build of the game (gra/ios/Web)
// The clock of the match page is moved by hand, frame by frame: every moment can be taken again, and the
// same action in another weather lies exactly on the first one. The drawing of the game is not changed;
// it is only made as dense as the capture (the game keeps to 2 dots per point to save the battery).
const {chromium,devices}=require('playwright'),fs=require('node:fs'),{join,resolve}=require('node:path')
const GRA=join(__dirname,'gra'),web=process.env.WEB||join(GRA,'ios/Web'),T=require(join(GRA,'appstore/galeria/tongues.cjs'))
const lang=process.env.L||'pl',dpr=Number(process.env.DPR||4),[W,H]=(process.env.SIZE||'440x956').split('x').map(Number)
const out=process.env.OUT||join(__dirname,'zrzuty',process.argv[2]==='bez'?'':lang),only=process.argv[3]&&new RegExp(process.argv[3]),S=Math.max(2,Math.ceil(dpr))
const swap=(t,list)=>{for(const [a,b] of list){if(!t.includes(a))throw Error('not in match.html: '+a);t=t.replaceAll(a,b)}return t}
const clock=()=>{
 if(window===top)return
 let now=1000,queue=[];performance.now=()=>now;window.requestAnimationFrame=f=>(queue.push(f),queue.length);window.cancelAnimationFrame=()=>{}
 Element.prototype.setPointerCapture=()=>{}
 let s=7;Math.random=()=>((s=Math.imul(s,1664525)+1013904223>>>0)/4294967296)
 // Frames nobody sees are not drawn on the screen (only there, the prepared pictures are).
 const C=CanvasRenderingContext2D.prototype;let seen=true
 for(const k of ['fill','stroke','fillRect','drawImage','fillText','strokeText']){const f=C[k];C[k]=function(...a){if(seen||!this.canvas.isConnected)return f.apply(this,a)}}
 window.step=(n,ms=1000/60)=>{for(let i=0;i<n;i++){now+=ms;const q=queue;queue=[];seen=i===n-1&&!window.dark;for(const f of q)f(now)}seen=true}
 window.until=(test,max=900,ms=1000/120)=>{const f=new Function('g','s','c','b','W','H','return '+test);dark=true;try{for(let i=0;i<max;i++){step(1,ms);const g=game;if(f(g,g.state,g.contact,g.contact?.ball,innerWidth,innerHeight)){again();return i+1}}return 0}finally{dark=false}}
 window.again=()=>{dark=false;step(1,.01);dark=true}
 window.fire=(t,x,y)=>document.querySelector('canvas').dispatchEvent(new PointerEvent(t,{pointerId:1,isPrimary:true,button:0,clientX:x,clientY:y,bubbles:true,cancelable:true}))
}
;(async()=>{
 const imp=f=>import(join(GRA,f)),{KINDS,plan,decode}=await imp('scenarios.mjs'),{climate}=await imp('weather.mjs'),{teamData}=await imp('world.mjs'),{star,young}=await imp('appstore/galeria/career.mjs')
 const seeds=(kind,test=()=>true,role='Napastnik',n=80)=>{const l=[];for(let s=1;s<4e5&&l.length<n;s++){const a=plan(s,role)[0];if(KINDS[a.type].name===kind&&test(decode(a.setup).options,a))l.push(s)}return l}
 const sky=(name,hour,wind)=>{for(let i=1;i<9e4;i++)for(const m of [5,40,80]){const w=climate(i,m);if(w.sky===name&&w.hour===hour&&(wind==null?Math.abs(w.wind)<=4:w.wind===wind))return w}throw Error(name+hour+wind)}
 // The shirts of a match between two clubs of the game, as career.mjs gives them.
 const pair=(me,opp)=>{
  const a=teamData[me],b=teamData[opp],rgb=h=>[1,3,5].map(i=>parseInt(h.slice(i,i+2),16)),far=h=>Math.hypot(...rgb(h).map((v,i)=>v-rgb(a[1])[i])),swap=far(b[1])<96&&far(b[2])>far(b[1])
  return {kit:{home:a[1],homeTrim:a[2],away:swap?b[2]:b[1],awayTrim:swap?b[1]:b[2],styles:[me%4,opp%4]},clubs28:[a,b].map(t=>({name:t[0],colors:[t[1],t[2]]})),teams:[a,b].map(t=>t[0].slice(0,3).toUpperCase()).map((n,i,l)=>i&&n===l[0]?b[0].slice(-3).toUpperCase():n)}
 }
 const match=swap(fs.readFileSync(join(web,'match.html'),'utf8'),[
  ['Math.min(pace?.ratio()||2,devicePixelRatio)','devicePixelRatio'],
  ['layer.width = w*2','layer.width = w*'+S],['layer.height = h*2','layer.height = h*'+S],['c.scale(2,2)','c.scale('+S+','+S+')'],
  ['c.drawImage(stadium,0,0,w*2,1,-w,-2*h,3*w,2*h+1)',`c.drawImage(stadium,0,0,w*${S},1,-w,-2*h,3*w,2*h+1)`],
  ['c.drawImage(stadium,0,0,1,h*2,-w,0,w,h)',`c.drawImage(stadium,0,0,1,h*${S},-w,0,w,h)`],
  ['c.drawImage(stadium,w*2-1,0,1,h*2,w,0,w,h)',`c.drawImage(stadium,w*${S}-1,0,1,h*${S},w,0,w,h)`],
  ['c.drawImage(stadium,0,scroll*2,w*2,(h-scroll)*2,0,0,w,h)',`c.drawImage(stadium,0,scroll*${S},w*${S},(h-scroll)*${S},0,0,w,h)`],
  ['if(grass?.width===w&&grass.height===h&&grass.venue===venue)return grass','if(grass?.vw===w&&grass.vh===h&&grass.venue===venue)return grass'],
  ["grass.width=w\n",`grass.width=w*${S};grass.vw=w;grass.vh=h\n`],["grass.height=h\n",`grass.height=h*${S}\n`],["const c=grass.getContext('2d')",`const c=grass.getContext('2d');c.scale(${S},${S})`],
  ['c.drawImage(pitch(w,h,contact?.venue),0,0)','c.drawImage(pitch(w,h,contact?.venue),0,0,w,h)'],
  ['c.drawImage(stadium,0,(edge-fascia)*2,w*2,fascia*2,0,',`c.drawImage(stadium,0,(edge-fascia)*${S},w*${S},fascia*${S},0,`]])
 const notch=process.env.TOP45?t=>t.replaceAll('env(safe-area-inset-top)',process.env.TOP45+'px'):t=>t // the strip under the camera of a phone
 const app=fs.readFileSync(join(web,'index.html'),'utf8').replace("'match.html'","'match.html?debug'")
 const b=await chromium.launch(),x=await b.newContext({...devices['iPhone 13'],viewport:{width:W,height:H},deviceScaleFactor:dpr,locale:T.locale[lang]});fs.mkdirSync(out,{recursive:true})
 const base={},saves=k=>base[k]??=k==='young'?young(T.player(lang),3):star(T.player(lang))
 // One action. o: seed (one or a list), sky, cfg (shirts, looks, ground), score, minute, act(tools).
 const take=async(name,o)=>{
  if(only&&!only.test(name))return
  for(const s of [o.seed].flat()){
   const p=await x.newPage();p.setDefaultTimeout(20000);p.on('pageerror',e=>console.log(name,'ERR',e.message))
   try{
    await p.addInitScript(clock)
    await p.route('http://game.test/**',r=>{const f=decodeURIComponent(new URL(r.request().url()).pathname).slice(1);return f==='empty'?r.fulfill({body:'<title>0</title>',contentType:'text/html'}):f==='match.html'?r.fulfill({body:notch(match),contentType:'text/html'}):f?r.fulfill({path:join(web,f)}):r.fulfill({body:app,contentType:'text/html'})})
    await p.goto('http://game.test/empty');await p.evaluate(([c,lang])=>{localStorage.clear();localStorage['ot.lang']=JSON.stringify(lang);localStorage['ot.szatnia.1.1']=JSON.stringify(c)},[{...saves(o.save||'star'),energy:96,previewSeed:s,...(o.role?{role:o.role}:{})},lang])
    await p.addInitScript(patch=>{if(window===top)Object.defineProperty(window,'otMatch34',{set(v){const m={...v,...patch};if(patch.free)m.rights={...m.rights,free:true,penalty:true,corner:true,captain:false};if(patch.joy)m.joy39={...m.joy39,id:patch.joy};for(const k of ['stake39','rivalStar','entry','tie47'])delete m[k];m.muted=true;this._m=m},get(){return this._m}})},{limit:6,venue:'stadium',atHome:true,...o.cfg})
    await p.goto('http://game.test/');await p.locator('main [data-id=play]').tap();await p.locator('[data-id=kickoff]').tap()
    const f=await (await p.waitForSelector('#arena:not([hidden])')).contentFrame();await f.waitForFunction(()=>!!window.game&&!!window.step)
    await f.evaluate(()=>document.fonts.ready)
    for(let i=0;i<120;i++){if(await f.evaluate(()=>{step(4);if(!!game.state&&!game.feed)return true;document.querySelector('#feed').dispatchEvent(new PointerEvent('pointerdown'));document.querySelector('#go:not([hidden])')?.click();document.querySelector('#next:not([hidden])')?.click();return false}))break}
    await f.evaluate(([w,score,minute])=>{const s=game.state;s.weather=s.ball.surface=w;s.wind=w.wind;if(score)s.score=score;if(minute)s.minute=minute;step(12)},[o.sky,o.score,o.minute])
    const t={p,f,W,H,seed:s,
     ev:(fn,a)=>f.evaluate(fn,a),until:(test,max,ms)=>f.evaluate(([t,m,d])=>until(t,m,d),[test,max||900,ms||1000/120]),step:(n,ms)=>f.evaluate(([n,ms])=>step(n,ms),[n,ms||1000/60]),
     sky:w=>f.evaluate(w=>{const s=game.state;s.weather=s.ball.surface=w;s.wind=w.wind;if(game.contact)game.contact.path.surface=w;step(1,.01)},w),
     snap:async(n='',clip)=>{await p.waitForTimeout(40);await p.screenshot({path:join(out,name+n+'.png'),...(clip?{clip:{x:clip[0],y:clip[1],width:clip[2],height:clip[3]}}:{})});fs.writeFileSync(join(out,name+n+'.json'),JSON.stringify(clip||[0,0,W,H]));console.log('ok',name+n,s)},
     // The arrow drawn at a point of the goal line (to) or of the pitch (to, ty).
     aim:async(to=0,power=126,ty=0)=>{
      const h=await f.evaluate(()=>({x:game.state.hero.x,y:game.state.hero.y})),dx=(h.x-to)/Math.max(6,h.y-ty)*power,n=Math.hypot(dx,power)/power,X=W/2,Y=Math.round(H*.628)
      return f.evaluate(([X,Y,x,y])=>{fire('pointerdown',X,Y);step(1);fire('pointermove',(X+x)/2,(Y+y)/2);step(1);fire('pointermove',x,y);window.end=[x,y];step(14);return document.querySelector('output').textContent},[X,Y,X+dx/n,Y+power/n])},
     go:()=>f.evaluate(()=>fire('pointerup',...end)),
     hit:(ox,oy)=>f.evaluate(([ox,oy])=>{const k=game.contact.ball;fire('pointerdown',k.x+ox*k.r,k.y+oy*k.r)},[ox,oy])}
    const r=await o.act(t);await p.close();if(r===false)continue
    return
   }catch(e){console.log(name,s,e.message.split('\n')[0]);await p.close()}
  }
  console.log('missing',name)
 }
 await require('./plany.cjs')[process.argv[2]]({take,seeds,sky,pair,teamData,lang,A:(lo,hi,side=7)=>o=>Math.abs(o.x)<side&&o.y>=lo&&o.y<=hi})
 await b.close()
})().catch(e=>{console.error(e);process.exit(1)})
