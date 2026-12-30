// Runs inside the app (see .github/workflows/iphone.yml): the save on disk, the
// files of the bundle, one match opened by its buttons and the pace of its frames.
const wait=ms=>new Promise(r=>setTimeout(r,ms))
const until=async(what,test)=>{for(let i=0;i<200;i++){const v=test();if(v)return v;await wait(100)}throw Error('Brak: '+what)}
const out={url:location.href,width:innerWidth,height:innerHeight,language:navigator.language}
// The game fills the screen and both pages know the cutout and the home bar.
const room=d=>{const e=d.createElement('i');e.style.cssText='position:fixed;visibility:hidden;padding:env(safe-area-inset-top) 0 env(safe-area-inset-bottom)';d.body.append(e);const s=d.defaultView.getComputedStyle(e),v=[parseFloat(s.paddingTop),parseFloat(s.paddingBottom)];e.remove();return v}
// A slow machine learns about them a few seconds after the page.
for(let i=0;i<150&&!(room(document)[0]>40&&innerHeight===screen.height);i++)await wait(100)
out.room=room(document)
if(innerHeight!==screen.height||!(out.room[0]>40&&out.room[1]>20))throw Error('Ekran: '+JSON.stringify([innerHeight,screen.height,out.room]))
const s=window.szatniaStorage,before=s.getItem('check.runs')
s.setItem('check.runs',String(Number(before||0)+1))
out.runsBefore=before;out.runsNow=s.getItem('check.runs')
const big='x'.repeat(1600000);let t=performance.now()
s.setItem('check.big',big);out.write1600kB=Math.round(performance.now()-t)
t=performance.now();out.sameText=s.getItem('check.big')===big;out.read1600kB=Math.round(performance.now()-t)
// What the game remembers must be on the disk as well.
const ask=(...parts)=>JSON.parse(prompt('szatnia.storage.v1',JSON.stringify(parts)))
if(ask('read','check.big')!==big)throw Error('Zapis nie trafił na dysk')
s.removeItem('check.big');out.removed=s.getItem('check.big')===null
const click=async id=>(await until(id,()=>document.querySelector('[data-id="'+id+'"]'))).click()
await click('settings');await click('demo')
// The player of the Profile is drawn by a script of its own: he stands there in full
// colour, and every haircut of the list has its picture.
await click('profile')
// An overloaded simulator may not hand a picture back in time: until() asks again.
const painted=c=>{let d;try{d=c.width&&c.getContext('2d').getImageData(0,0,c.width,c.height).data}catch{}let n=0;if(d)for(let i=3;i<d.length;i+=40)n+=d[i]>200;return n}
const studio=await until('postać w Profilu',()=>{const l=[...document.querySelectorAll('.studio88 canvas')];return l.length>1&&l.every(c=>painted(c)>40)&&l})
out.studio=studio.length
await click('home');await click('play')
await wait(300);t=performance.now();await click('kickoff')
const frame=document.querySelector('iframe')
await until('match',()=>frame.contentDocument?.querySelector('#feed .team28'))
out.matchOpen=Math.round(performance.now()-t)
out.matchRoom=room(frame.contentDocument)
if(String(out.matchRoom)!==String(out.room))throw Error('Ekran meczu: '+out.matchRoom)
const w=frame.contentWindow,go=await until('go',()=>{const b=w.document.querySelector('#go');return b&&!b.hidden&&b.getClientRects().length?b:null})
go.click();await wait(500)
const gaps=await new Promise(done=>{const list=[];let last;const tick=now=>{if(last)list.push(now-last);last=now;list.length<240?w.requestAnimationFrame(tick):done(list)};w.requestAnimationFrame(tick)})
gaps.sort((a,b)=>a-b)
out.frameMedian=+gaps[120].toFixed(1);out.frameP95=+gaps[228].toFixed(1)
const sound=await w.fetch('./sounds/match19-kick-0.pcm');out.sound=sound.status+' '+(await sound.arrayBuffer()).byteLength
const art=await w.fetch('./assets/tactics361.svg');out.svg=art.status+' '+art.headers.get('content-type')
const ctx=new w.AudioContext(),mp3=await (await w.fetch('./sounds/match32-chantOle-0.mp3')).arrayBuffer()
out.mp3seconds=+(await ctx.decodeAudioData(mp3)).duration.toFixed(1)
out.audioSession=w.navigator.audioSession?.type||'brak'
// v61: the sound of the match and the pace of its picture, with a diary of what
// happened just before each trouble. The game reads the state of its sound in every
// frame, and that is how its context is found.
const diary=[],T=()=>Math.round(w.performance.now()),note=(...a)=>diary.push(T()+' '+a.join(' '))
let match,callback=0,previous=0,clock=0,lost=0,longest=0
const kind=w.BaseAudioContext||Object.getPrototypeOf(w.AudioContext.prototype).constructor,state=Object.getOwnPropertyDescriptor(kind.prototype,'state')
const read=c=>state.get.call(c)
Object.defineProperty(kind.prototype,'state',{configurable:true,get(){
  if(!match&&this!==ctx){match=this;note('dźwięk',read(this));this.addEventListener('statechange',()=>note('DŹWIĘK',read(this)))}
  return read(this)
}})
const next=w.requestAnimationFrame.bind(w)
w.requestAnimationFrame=work=>next(now=>{
  const gap=previous&&now-previous,from=w.performance.now();previous=now
  if(match&&clock&&gap>0){const gone=(match.currentTime-clock)*1000;lost+=Math.max(0,gap-gone-30);if(gap-gone>60)note('dźwięk stał',Math.round(gap-gone),'ms')}
  clock=match?.currentTime
  if(gap>90){note('obraz stał',Math.round(gap),'ms, poprzednia klatka liczyła się',Math.round(callback));longest=Math.max(longest,gap)}
  work(now);callback=w.performance.now()-from
})
const timed=(name,work)=>function(...a){const t=w.performance.now(),v=work.apply(this,a);const ms=w.performance.now()-t;if(ms>8||name==='zapis')note(name,String(a[0]).slice(0,14),Math.round(ms),'ms');return v}
w.szatniaStorage={getItem:timed('ODCZYT',s.getItem),setItem:timed('zapis',s.setItem),removeItem:s.removeItem}
w.structuredClone=timed('kopia',w.structuredClone)
const starts=w.AudioBufferSourceNode.prototype.start
let sounds=0
w.AudioBufferSourceNode.prototype.start=function(...a){sounds++;return starts.apply(this,a)}
for(const [t,name] of [[w.document,'visibilitychange'],[w,'blur'],[w,'focus'],[window,'blur'],[window,'focus']])t.addEventListener(name,()=>note(name,document.hidden?'ukryta':''))
const cv=w.document.querySelector('canvas'),body=w.document.body
cv.setPointerCapture=()=>{}
const finger=(type,x,y)=>cv.dispatchEvent(new w.PointerEvent(type,{pointerId:1,isPrimary:true,button:0,clientX:x,clientY:y,bubbles:true}))
const seen=id=>{const b=w.document.querySelector(id);return b&&!b.hidden&&b.getClientRects().length?b:null}
await wait(1500)
// One suspect after another, a second for each.
note('- nic');await wait(1000)
note('- zapis');s.setItem('check.none','1');await wait(1000)
// The phone says yes to a write. Without that the game would ask in the old way, which stops the sound.
if(await webkit.messageHandlers.save.postMessage(['write','check.none','1'])!==true)throw Error('Zapis bez potwierdzenia')
note('- wibracja');webkit.messageHandlers.impact.postMessage('net');await wait(1000)
note('- pytanie');JSON.parse(prompt('szatnia.storage.v1',JSON.stringify(['read','check.none'])));await wait(1500)
note('- akcje');lost=longest=0;const before61=diary.length
let played=0
for(const limit=performance.now()+70000;performance.now()<limit&&played<3;){
  if(body.classList.contains('feeding')){seen('#go')?.click();await wait(120);continue}
  if(seen('#next')){seen('#next').click();await wait(120);continue}
  const mid=innerWidth/2
  finger('pointerdown',mid,innerHeight*.55);for(let i=1;i<6;i++){finger('pointermove',mid,innerHeight*(.55+.035*i));await wait(16)}
  finger('pointerup',mid,innerHeight*.73);await wait(60)
  if(!body.classList.contains('contact')){await wait(120);continue}
  note('piłka z bliska')
  for(let i=0;i<400&&body.classList.contains('contact');i++){finger('pointerdown',innerWidth*(.08+.12*(i%8)),innerHeight*(.4+.06*(Math.floor(i/8)%7)));if(i%8===7)await wait(12)}
  note('kopnięcie')
  // A rebound goes on without a word, so nobody waits for the end longer than this.
  for(let i=0;i<70&&!(seen('#next')||body.classList.contains('feeding')||seen('#joy'));i++)await wait(100)
  note('koniec akcji');await wait(500);played++
}
Object.assign(out,{actions:played,sounds,soundLostMs:Math.round(lost),longestFrame:Math.round(longest),diary})
const cut=diary.slice(before61).filter(x=>/DŹWIĘK (?!running)/.test(x)).length
return JSON.stringify(out)+(played&&sounds&&!cut?'':' GAME_CHECK failed: dźwięk przerwał '+cut+' razy, akcje '+played)
