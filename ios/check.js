// Runs inside the app (see .github/workflows/iphone.yml): the save on disk, the
// files of the bundle, one match opened by its buttons and the pace of its frames.
const wait=ms=>new Promise(r=>setTimeout(r,ms))
const until=async(what,test)=>{for(let i=0;i<200;i++){const v=test();if(v)return v;await wait(100)}throw Error('Brak: '+what)}
const out={url:location.href,width:innerWidth,height:innerHeight,language:navigator.language}
// The game fills the screen and both pages know the cutout and the home bar.
const room=d=>{const e=d.createElement('i');e.style.cssText='position:fixed;visibility:hidden;padding:env(safe-area-inset-top) 0 env(safe-area-inset-bottom)';d.body.append(e);const s=d.defaultView.getComputedStyle(e),v=[parseFloat(s.paddingTop),parseFloat(s.paddingBottom)];e.remove();return v}
for(let i=0;i<30&&!(room(document)[0]>40);i++)await wait(100)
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
await click('settings');await click('demo');await click('play')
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
// v61: one action of the match, played with a finger, while its sound is watched.
// The match is saved at the kick and at the end of the action.
const heard=[],kicks=[];let match
const start=w.AudioBufferSourceNode.prototype.start
w.AudioBufferSourceNode.prototype.start=function(...a){
  if(!match&&this.context!==ctx){match=this.context;match.addEventListener('statechange',()=>heard.push(match.state))}
  kicks.push(+w.performance.now().toFixed());return start.apply(this,a)
}
const cv=w.document.querySelector('canvas'),body=w.document.body
cv.setPointerCapture=()=>{}
const finger=(type,x,y)=>cv.dispatchEvent(new w.PointerEvent(type,{pointerId:1,isPrimary:true,button:0,clientX:x,clientY:y,bubbles:true}))
const seen=id=>{const b=w.document.querySelector(id);return b&&!b.hidden&&b.getClientRects().length?b:null}
let longest=0,previous,watching=false
const beat=now=>{if(watching&&previous)longest=Math.max(longest,now-previous);previous=now;w.requestAnimationFrame(beat)};w.requestAnimationFrame(beat)
let played=0
for(const limit=performance.now()+70000;performance.now()<limit&&played<2;){
  if(body.classList.contains('feeding')){seen('#go')?.click();await wait(120);continue}
  if(seen('#next')){seen('#next').click();await wait(120);continue}
  const mid=innerWidth/2
  finger('pointerdown',mid,innerHeight*.55);for(let i=1;i<6;i++){finger('pointermove',mid,innerHeight*(.55+.035*i));await wait(16)}
  finger('pointerup',mid,innerHeight*.73);await wait(60)
  if(!body.classList.contains('contact')){await wait(120);continue}
  watching=true
  for(let i=0;i<400&&body.classList.contains('contact');i++){finger('pointerdown',innerWidth*(.08+.12*(i%8)),innerHeight*(.4+.06*(Math.floor(i/8)%7)));if(i%8===7)await wait(12)}
  await until('koniec akcji',()=>seen('#next')||body.classList.contains('feeding')||seen('#joy'))
  await wait(400);watching=false;played++
}
out.actions=played;out.sounds=kicks.length;out.soundLost=heard.join();out.longestFrame=Math.round(longest)
if(!played||!kicks.length)throw Error('Akcja: '+JSON.stringify(out))
if(heard.length)throw Error('Dźwięk przerywa: '+JSON.stringify(out))
// The old way, for the record: does a question to the phone stop the sound?
ask('read','check.none');await wait(1200);out.soundWhenAsked=heard.join()
return JSON.stringify(out)
