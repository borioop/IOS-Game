// Runs inside the app on an emulator (android/emulator.sh): the edges of the screen, the
// save on disk, every question the page can ask the phone, one match and its sound.
const wait=ms=>new Promise(r=>setTimeout(r,ms))
const until=async(what,test,n=300)=>{for(let i=0;i<n;i++){const v=test();if(v)return v;await wait(100)}throw Error('Brak: '+what)}
const out={url:location.href,agent:navigator.userAgent.match(/Chrome\/\d+/)?.[0],width:innerWidth,height:innerHeight,dpr:devicePixelRatio,language:navigator.language}
const need=(ok,what,v)=>{if(!ok)throw Error(what+': '+JSON.stringify(v))}
const edge=d=>['--sat','--sab'].map(v=>parseFloat(d.documentElement.style.getPropertyValue(v)))
await until('krawędzie',()=>edge(document)[0]+edge(document)[1]>0,60).catch(()=>0)
out.edges=edge(document);out.screen=[screen.width,screen.height]
need(Math.abs(innerHeight-screen.height)<3,'Ekran',[innerHeight,screen.height])
need(document.documentElement.scrollWidth<=innerWidth,'Szerokość',document.documentElement.scrollWidth)

// --- The save.
const s=window.szatniaStorage,before=s.getItem('check.runs')
s.setItem('check.runs',String(Number(before||0)+1));out.runsBefore=before
const big='ź'.repeat(1200000);let t=performance.now()
s.setItem('check.big',big);out.writeMs=Math.round(performance.now()-t)
const ask=(...parts)=>JSON.parse(OneTouchPhone.save(JSON.stringify(parts)))
t=performance.now();need(ask('read','check.big').value===big,'Zapis nie trafił na dysk',0);out.readMs=Math.round(performance.now()-t)
s.removeItem('check.big');need(s.getItem('check.big')===null&&ask('read','check.big').value===null,'Usunięcie',0)
need(ask('write','../zly','x').error&&ask('read','a/b').error,'Zła nazwa przeszła',0)
need(await webkit.messageHandlers.save.postMessage(['write','check.none','1'])===true,'Potwierdzenie zapisu',0)
need(await webkit.messageHandlers.save.postMessage(['write','../zly','1']).then(()=>false,()=>true),'Zły zapis bez błędu',0)

// --- The phone. Nobody is signed in and nothing is on sale here, so every service has
// to say so in the words of the game and none may leave it waiting.
const phone=(what,more)=>Promise.race([webkit.messageHandlers.phone.postMessage({do:what,...more}),wait(25000).then(()=>'CISZA')])
const said=out.phone={}
for(const [what,more] of [['cloud.start'],['cloud.write',{key:'career.1',head:'{}',text:'a'}],['center.start'],['center.report',{achievements:{'ot.a.x':40},scores:{'ot.t.gole':3}}],
 ['nudge.state'],['nudge.allow'],['nudge.clear'],['store.start'],['store.state'],['store.buy',{id:'pl.borioop.Szatnia.pro'}],['store.done',{number:'x'}],['link.open',{url:'https://example.com/'}],['link.open',{url:'javascript:alert(1)'}],['widget.show',{card:''}],['nic']])
 said[what]=await phone(what,more)
need(!Object.values(said).includes('CISZA'),'Telefon milczy',said)
// Play Games: no service on this phone, or a service with nobody signed in. Never a mix of both.
const games=said['cloud.start'].none===true?said['center.start']==='off':said['cloud.start'].works===false&&said['center.start']==='login'
need(games&&said['cloud.write']==='failed'&&said['center.report']===false,'Gry Google Play',said)
need(said['nudge.state']==='ask'||before,'Przypomnienia',said)
need(said['nudge.allow']==='on','Zgoda na przypomnienia',said)
need(said['store.buy']==='none'&&said['store.done']===false&&said['link.open']===false,'Sklep',said)
const reward=what=>Promise.race([webkit.messageHandlers.reward.postMessage(what),wait(25000).then(()=>'CISZA')])
said.options=await reward('options');said.prepare=await reward('prepare');need(said.options!=='CISZA'&&said.prepare!=='CISZA','Reklamy',said)
await phone('nudge.plan',{list:[{title:'One-Touch',body:'Zażółć gęślą jaźń ⚽ '+(Number(before||0)+1),after:63},{title:'Za tydzień',body:'x',after:604800}]})

// --- The game: every page fits, then a match.
const click=async id=>(await until(id,()=>document.querySelector('[data-id="'+id+'"]'))).click()
await click('settings');await click('demo')
for(const page of ['club','train','shop','profile']){
 await click(page);await wait(400)
 need(document.documentElement.scrollWidth<=innerWidth,'Szerokość '+page,document.documentElement.scrollWidth)
}
// The player of the Profile is drawn by a script of its own: he and every haircut are there.
const painted=c=>{const d=c.width&&c.getContext('2d').getImageData(0,0,c.width,c.height).data;let n=0;if(d)for(let i=3;i<d.length;i+=40)n+=d[i]>200;return n}
out.studio=(await until('postać w Profilu',()=>{const l=[...document.querySelectorAll('.studio88 canvas')];return l.length>1&&l.every(c=>painted(c)>40)&&l})).length
const words=document.body.innerText;need(!/iCloud|Game Center|App Store|iPhone|iPad|Apple/.test(words),'Nazwa Apple',words.match(/.{0,30}(iCloud|Game Center|App Store|iPhone|iPad|Apple).{0,30}/)?.[0])
await click('home');await click('play');await wait(300);t=performance.now();await click('kickoff')
const frame=document.querySelector('iframe')
await until('match',()=>frame.contentDocument?.querySelector('#feed .team28'));out.matchOpen=Math.round(performance.now()-t)
const w=frame.contentWindow;need(String(edge(w.document))===String(edge(document))||edge(w.document)[1]===0,'Krawędzie meczu',edge(w.document))
// The bars of the system leave during a match.
await until('pełny ekran',()=>edge(w.document)[1]===0,40).catch(()=>{out.bars='zostały '+edge(w.document)})
need(w.szatniaStorage===s&&w.webkit===window.webkit,'Mecz ma inny zapis',0)
for(const [file,type] of [['./sounds/match19-kick-0.pcm','application/octet-stream'],['./assets/tactics361.svg','image/svg+xml'],['./nie-ma.txt',null]]){
 const r=await w.fetch(file);need(type?r.ok&&r.headers.get('content-type')===type:r.status===404,file,[r.status,r.headers.get('content-type')])
}
const ctx=new w.AudioContext(),mp3=await (await w.fetch('./sounds/match32-chantOle-0.mp3')).arrayBuffer()
out.mp3seconds=+(await ctx.decodeAudioData(mp3)).duration.toFixed(1);out.audio=ctx.state+' '+ctx.sampleRate+' '+Math.round((ctx.outputLatency||ctx.baseLatency)*1000)+' ms'
let sounds=0;const starts=w.AudioBufferSourceNode.prototype.start;w.AudioBufferSourceNode.prototype.start=function(...a){sounds++;return starts.apply(this,a)}
const seen=id=>{const b=w.document.querySelector(id);return b&&!b.hidden&&b.getClientRects().length?b:null}
// The commentary before the first situation can take a minute on a slow emulator.
;(await until('go',()=>seen('#go'),1200)).click();await wait(500)
const gaps=await new Promise(done=>{const list=[];let last;const tick=now=>{if(last)list.push(now-last);last=now;list.length<200?w.requestAnimationFrame(tick):done(list)};w.requestAnimationFrame(tick)})
gaps.sort((a,b)=>a-b);out.frameMedian=+gaps[100].toFixed(1);out.frameP95=+gaps[190].toFixed(1)
const cv=w.document.querySelector('canvas'),body=w.document.body;cv.setPointerCapture=()=>{};out.canvas=[cv.width,cv.height]
const finger=(type,x,y)=>cv.dispatchEvent(new w.PointerEvent(type,{pointerId:1,isPrimary:true,button:0,clientX:x,clientY:y,bubbles:true}))
// Back is tried first: the coach may take the player off and then the match is over.
out.back=window.otBack71()
// Two of the situations.
let played=0
for(const limit=performance.now()+80000;performance.now()<limit&&played<2;){
 if(body.classList.contains('feeding')){seen('#go')?.click();await wait(120);continue}
 if(seen('#next')){seen('#next').click();await wait(120);continue}
 const mid=innerWidth/2
 finger('pointerdown',mid,innerHeight*.55);for(let i=1;i<6;i++){finger('pointermove',mid,innerHeight*(.55+.035*i));await wait(16)}
 finger('pointerup',mid,innerHeight*.73);await wait(60)
 if(!body.classList.contains('contact')){await wait(120);continue}
 for(let i=0;i<400&&body.classList.contains('contact');i++){finger('pointerdown',innerWidth*(.08+.12*(i%8)),innerHeight*(.4+.06*(Math.floor(i/8)%7)));if(i%8===7)await wait(12)}
 for(let i=0;i<70&&!(seen('#next')||body.classList.contains('feeding')||seen('#joy'));i++)await wait(100)
 await wait(300);played++
}
out.actions=played;out.sounds=sounds;need(played&&sounds,'Mecz',[played,sounds])
need(/Mecz trwa|match is on|Go back/i.test(out.back),'Wstecz w meczu',out.back)
return JSON.stringify(out)
