// Real pictures of the match for the App Store gallery, taken inside the app in
// two languages: node appstore/galeria/match.cjs <folder> [pl|en] [name regexp]
// PAD=1 takes the pictures on an iPad 13″ instead of an iPhone 6.9″.
// SIZE=1366x1024 takes them on a screen of any size (naglowek.cjs).
const pad=!!process.env.PAD,[W,H]=process.env.SIZE?process.env.SIZE.split('x').map(Number):pad?[1032,1376]:[440,956]
const {chromium,devices}=require('playwright'),{mkdirSync,readFileSync,writeFileSync}=require('node:fs'),{join}=require('node:path')
const out=process.argv[2],langs=/^(pl|en)$/.test(process.argv[3])?[process.argv[3]]:['pl','en'],only=process.argv[4]&&new RegExp(process.argv[4]),dpr=Number(process.env.DPR||(pad?2:3))
const web=join(__dirname,'../../ios/Web')
;(async()=>{
 const R=join(__dirname,'../../'),{KINDS,plan,decode}=await import(R+'scenarios.mjs'),{climate}=await import(R+'weather.mjs'),{generate}=await import(R+'match.mjs')
 const seeds=(kind,test=()=>true,role='Napastnik')=>{const l=[];for(let s=1;s<4e5&&l.length<60;s++){const a=plan(s,role)[0];if(KINDS[a.type].name===kind&&test(decode(a.setup).options))l.push(s)}if(!l.length)throw Error(kind);return l}
 const own=kind=>{const l=[];for(let s=1;s<4e5&&l.length<60;s++){const a=KINDS[plan(s,'Obrońca')[0].type].name;if((kind==='head'?a==='header':a==='intercept')&&generate(s,0,6,0,{role47:'Obrońca',units53:{defence:70,keeper:70}}).kind53===kind)l.push(s)}return l}
 const sky=(name,hour)=>{for(let i=1;i<9e4;i++)for(const m of [5,40,80]){const w=climate(i,m);if(w.sky===name&&w.hour===hour&&Math.abs(w.wind)<=4)return w}throw Error(name+hour)}
 const {star}=await import('./career.mjs')
 const app=readFileSync(join(web,'index.html'),'utf8').replace("'match.html'","'match.html?debug'")
 const b=await chromium.launch()
 for(const lang of langs){
  mkdirSync(join(out,lang),{recursive:true})
  const x=await b.newContext({...devices['iPhone 13'],viewport:{width:W,height:H},deviceScaleFactor:dpr,locale:lang==='pl'?'pl-PL':'en-GB'})
  const save={...star(lang==='pl'?'Jan Lis':'Alex Fox'),energy:96}
  const shot=async(name,seed,weather,act,o={})=>{
   if(only&&!only.test(name))return
   for(const s of [seed].flat()){
    const p=await x.newPage();p.setDefaultTimeout(15000);p.on('pageerror',e=>console.log(name,e.message))
    try{
     await p.route('http://game.test/**',r=>{const f=decodeURIComponent(new URL(r.request().url()).pathname).slice(1);return f==='empty'?r.fulfill({body:'<title>0</title>',contentType:'text/html'}):f?r.fulfill({path:join(web,f)}):r.fulfill({body:app,contentType:'text/html'})})
     await p.goto('http://game.test/empty');await p.evaluate(([c,lang])=>{localStorage.clear();localStorage['ot.lang']=JSON.stringify(lang);localStorage['ot.szatnia.1.1']=JSON.stringify(c)},[{...save,...(o.role?{role:o.role}:{}),previewSeed:s},lang])
     await p.addInitScript(patch=>{if(window===top)Object.defineProperty(window,'otMatch34',{set(v){const m={...v,...patch};for(const k of ['stake39','rivalStar','entry'])delete m[k];this._m=m},get(){return this._m}})},{limit:6,venue:'stadium',...o.cfg})
     await p.goto('http://game.test/');await p.locator('main [data-id=play]').tap();await p.locator('[data-id=kickoff]').tap()
     const f=await (await p.waitForSelector('#arena:not([hidden])')).contentFrame();await f.waitForFunction(()=>!!window.game)
     for(let i=0;i<90;i++){if(await f.evaluate(()=>!!game.state&&!game.feed))break;await f.evaluate(()=>{document.querySelector('#feed').dispatchEvent(new PointerEvent('pointerdown'));document.querySelector('#go:not([hidden])')?.click();document.querySelector('#next:not([hidden])')?.click()});await p.waitForTimeout(60)}
     await f.evaluate(([w,score])=>{const s=game.state;s.weather=s.ball.surface=w;s.wind=w.wind;if(score)s.score=score},[weather,o.score])
     await p.waitForTimeout(350)
     // The place of the ball goes along with the picture: the poster circles it.
     const snap=async ball=>{await p.screenshot({path:join(out,lang,name+'.png')});if(ball)writeFileSync(join(out,lang,name+'.json'),JSON.stringify(ball))}
     if(await act({p,f,snap})===false){await p.close();continue}
     console.log('ok',lang,name,s);await p.close();return
    }catch(e){console.log(lang,name,s,e.message.split('\n')[0]);await p.close()}
   }
  }
  // The arrow drawn at a point of the goal line: the finger goes the other way.
  const aim=async({p,f},to=0,power=126)=>{
   const h=await f.evaluate(()=>({x:game.state.hero.x,y:game.state.hero.y})),dx=(h.x-to)/Math.max(6,h.y)*power,n=Math.hypot(dx,power)/power
   const X=W/2,Y=Math.round(H*.628);await p.mouse.move(X,Y);await p.mouse.down();await p.mouse.move(X+dx/n/2,Y+power/n/2);await p.mouse.move(X+dx/n,Y+power/n);await p.waitForTimeout(220)
   {const t=await f.evaluate(()=>document.body.innerText+' '+(game.state.aimKind||''));if(process.env.SAY)console.log(JSON.stringify(t));return t}
  }
  const freeze=f=>f.evaluate(()=>{window.requestAnimationFrame=()=>0})
  // The match stands still in the very frame in which the condition is true.
  const stop=(f,when)=>f.evaluate(when=>{const test=new Function('g','c','s','W','H','return '+when),raf=window.requestAnimationFrame.bind(window);window.held=false;window.requestAnimationFrame=fn=>raf(t=>{if(window.held)return;fn(t);const g=window.game;if(test(g,g.contact?.ball,g.state,innerWidth,innerHeight)){window.held=true}})},when)
  const held=async(f,ms=9000)=>{try{await f.waitForFunction(()=>window.held,null,{timeout:ms});return true}catch{return false}}
  const shoots=/Strza|Shot|Wolej|Volley|Głow|Head/i
  const aimed=(to,power,say)=>async t=>{const text=await aim(t,to,power);if(say&&!say.test(text))return false;await freeze(t.f);await t.p.waitForTimeout(60);await t.snap()}
  // CLEAN=1: the ball and the ground alone, without the words and signs over them.
  const clean=f=>f.evaluate(()=>{const c=CanvasRenderingContext2D.prototype,r=c.fillRect;c.fillText=()=>{};c.fillRect=function(x,y,w,h){if(h!==4)r.call(this,x,y,w,h)};const k=game.contact;if(k)k.chip67=false;for(const x of document.querySelectorAll('body *'))if(!x.querySelector('canvas')&&x.tagName!=='CANVAS')x.style.visibility='hidden'})
  const ball=(when,to=0,power=126,say)=>async t=>{const text=await aim(t,to,power);if(say&&!say.test(text))return false;if(process.env.CLEAN){await t.p.mouse.up();await t.f.waitForFunction(()=>!!game.contact);await clean(t.f)}await stop(t.f,'c&&('+when+')');await t.p.mouse.up();if(!await held(t.f,5000))return false;await t.p.waitForTimeout(60);await t.snap(await t.f.evaluate(()=>({x:game.contact.ball.x,y:game.contact.ball.y,r:game.contact.ball.r})))}
  // The whole goal: aim, touch, flight, and the picture in the frame that matters.
  const goal=(to,ox,oy,power=130,when='s.ball.inNet')=>async t=>{
   const {p,f}=t;if(!shoots.test(await aim(t,to,power)))return false;await p.mouse.up()
   await f.waitForFunction(()=>{const c=game.contact;return c?.ball&&(c.path?.stationary||Math.abs(c.ball.x-innerWidth/2)<innerWidth*.3&&c.ball.y>innerHeight*.3&&c.ball.y<innerHeight*.75)},null,{timeout:5000})
   await stop(f,when);const k=await f.evaluate(()=>({x:game.contact.ball.x,y:game.contact.ball.y,r:game.contact.ball.r}));await p.mouse.click(k.x+ox*k.r,k.y+oy*k.r)
   if(!await held(f,6000))return false;await p.waitForTimeout(60);await t.snap()
  }
  const A=(lo,hi,side=7)=>o=>Math.abs(o.x)<side&&o.y>=lo&&o.y<=hi,D=o=>Math.abs(o.x)<7&&o.d<=25
  await shot('slonce',seeds('shot',A(16,24)),sky('clear','Rano'),aimed(2.4))
  await shot('zachod',seeds('shot',A(16,26)).slice(3),sky('clear','Zachód'),aimed(-2.4,126,shoots))
  await shot('deszcz',seeds('shot',A(16,26)).slice(7),sky('rain','Noc'),aimed(2.2))
  await shot('ulewa',seeds('free',D),sky('storm','Noc'),aimed(2.6))
  await shot('snieg',seeds('free',D).slice(4),sky('snow','Noc'),aimed(-2.6))
  await shot('sniegrano',seeds('shot',A(14,26)).slice(11),sky('snow','Rano'),aimed(2))
  await shot('mgla',seeds('pass'),sky('mist','Rano'),aimed(-6,110))
  await shot('wolny',seeds('free',D).slice(8),sky('clear','Noc'),aimed(2.7))
  await shot('karny',seeds('penalty'),sky('clear','Noc'),aimed(2.6,120),{score:[1,1]})
  await shot('rog',seeds('corner',()=>true,'Skrzydłowy'),sky('rain','Zachód'),aimed(0,110),{cfg:{role:'Skrzydłowy'}})
  await shot('dotyk',seeds('free',D).slice(2),sky('rain','Noc'),ball('c.y>H*.4'))
  await shot('dotykslonce',seeds('shot',A(14,24)).slice(20),sky('clear','Rano'),ball('Math.abs(c.x-W/2)<W*.06',0,126,shoots))
  await shot('dotykzachod',seeds('shot',A(14,24)).slice(20),sky('clear','Zachód'),ball('Math.abs(c.x-W/2)<W*.02',0,126,shoots))
  await shot('wolej',seeds('volley',A(8,18)),sky('clear','Noc'),ball('Math.abs(c.x-W/2)<W*.05',0,126,shoots))
  await shot('glowa',seeds('header'),sky('clear','Zachód'),ball('Math.abs(c.x-W/2)<W*.05'))
  await shot('glowasnieg',seeds('header').slice(9),sky('snow','Noc'),ball('Math.abs(c.x-W/2)<W*.05'))
  await shot('dotyksnieg',seeds('shot',A(12,26)),sky('snow','Noc'),ball('Math.abs(c.x-W/2)<W*.06',0,126,shoots))
  const net='s.ball.inNet',late='s.ball.y<5&&s.phase==="flight"'
  await shot('gol',seeds('shot',A(12,20,5)),sky('clear','Noc'),goal(2.5,0,.3))
  await shot('goldeszcz',seeds('shot',A(12,20,5)).slice(9),sky('storm','Noc'),goal(-2.5,0,.3))
  await shot('golsnieg',seeds('shot',A(12,20,5)).slice(18),sky('snow','Noc'),goal(2.5,0,.3))
  await shot('golwolny',seeds('free',D),sky('clear','Zachód'),goal(2.6,.2,.4,126))
  await shot('lot',seeds('free',D).slice(3),sky('clear','Noc'),goal(2.5,.25,.42,126,late))
  await shot('golkarny',seeds('penalty'),sky('clear','Noc'),goal(2.6,0,.25,118),{score:[1,1]})
  for(const [n,k,w] of [['drybling',0,sky('rain','Noc')],['drybling2',9,sky('clear','Zachód')]])await shot(n,seeds('defend').slice(k),w,async t=>{await t.p.waitForTimeout(350);await freeze(t.f);await t.p.waitForTimeout(60);await t.snap()})
  // In front of the own goal: a defender blocks, marks and cuts out the pass.
  for(const [n,kind,w] of [['blok','block',sky('rain','Noc')],['krycie','mark',sky('clear','Noc')],['przechwyt','cut',sky('clear','Zachód')]])await shot(n,own(kind),w,async t=>{if(await t.f.evaluate(()=>game.state.kind53)!==kind)return false;await t.p.waitForTimeout(kind==='block'?900:350);await freeze(t.f);await t.p.waitForTimeout(60);await t.snap()},{role:'Obrońca'})
  await x.close()
 }
 await b.close()
})().catch(e=>{console.error(e);process.exit(1)})
