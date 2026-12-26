// Real browser check of the v32 sound: every recording decodes, loops have no
// gap, a match plays the right sounds and nothing starts late or throws.
const {chromium}=require('./polish67.cjs')
const assert=require('node:assert/strict')
const fs=require('node:fs')
;(async()=>{
 const b=await chromium.launch(process.env.CHROMIUM?{executablePath:process.env.CHROMIUM}:{})
 try{
 const {hits32,clips32,loops32,LOOP_PAD}=await import('./match32.mjs')
 const html=fs.readFileSync('one-touch.html','utf8').replace('function frame(now){',`
 window.live32={get state(){return state},start32(kind,env,extra){
   feed=null;feedBox.hidden=true;document.body.classList.remove('feeding');whistle32=null
   const s=create(kind);s.weather=env;s.venue=otCareer.venue;Object.assign(s,extra);start(s);return s
 },act:hit=>act(state,hit),half:()=>halfTime(state),say:(cue,info)=>matchSound(cue,state.weather,info),clear(){state.defenders=[];state.mates=[];state.players=[state.hero,state.keeper]}}
 function frame(now){`)
 async function open(options){
   const p=await b.newPage({locale:'pl-PL',viewport:{width:390,height:844},hasTouch:true})
   p.errors=[];p.on('pageerror',e=>p.errors.push(String(e)))
   await p.addInitScript(()=>{
     window.log32=[]
     const decode=BaseAudioContext.prototype.decodeAudioData,start=AudioBufferSourceNode.prototype.start,names=new WeakMap()
     BaseAudioContext.prototype.decodeAudioData=function(bytes,ok,fail){
       const id=btoa(String.fromCharCode(...new Uint8Array(bytes.slice(0,9000)))).slice(-160)
       return decode.call(this,bytes,buf=>{names.set(buf,id);ok?.(buf)},fail)
     }
     AudioBufferSourceNode.prototype.start=function(when=0,...rest){
       log32.push({at:performance.now(),id:names.get(this.buffer),when,now:this.context.currentTime,duration:this.buffer.duration,loop:this.loop,rate:this.buffer.sampleRate})
       return start.call(this,when,...rest)
     }
   })
   await p.route('http://game.test/**',r=>r.fulfill({body:html,contentType:'text/html'}))
   await p.goto('http://game.test/')
   // The engine runs its quick match; the sound follows these match options.
   await p.evaluate(o=>{window.otCareer=o},options)
   return p
 }
 const id=mp3=>Buffer.from(mp3,'base64').subarray(0,9000).toString('base64').slice(-160)
 const names=new Map(Object.entries({...clips32,...loops32}).flatMap(([k,v])=>v.map(x=>[id(x.mp3||x),k])))
 // 1. Every compressed recording decodes; loops are longer than their window.
 async function decodes(){
   const p=await b.newPage({locale:'pl-PL'})
   for(const [k,v] of Object.entries({...clips32,...loops32}))for(const x of v){
     const r=await p.evaluate(async mp3=>{
       const a=new OfflineAudioContext(2,48000,48000),buf=await a.decodeAudioData(Uint8Array.from(atob(mp3),c=>c.charCodeAt(0)).buffer)
       const d=buf.getChannelData(0);let peak=0,first=-1
       for(let i=0;i<d.length;i++)if(Math.abs(d[i])>peak)peak=Math.abs(d[i])
       for(let i=0;i<d.length&&first<0;i++)if(Math.abs(d[i])>peak*.05)first=i/buf.sampleRate
       return {length:buf.duration,peak,first}
     },x.mp3||x)
     assert.ok(r.peak>.1&&r.peak<1.2,k+' peak '+r.peak)
     if(x.seconds)assert.ok(r.length>=x.seconds+LOOP_PAD/2+.05,k+' loop is short')
     else assert.ok(r.first<.35,k+' starts after '+r.first+' s')
   }
   await p.close()
 }
 // 2. One ground per weather: a goal, a frame hit, a penalty and the end.
 async function match(options,env,expected){
   const p=await open({seed:123,atHome:true,...options})
   await p.mouse.click(180,340)
   await p.evaluate(env=>{live32.start32(0,env,{minute:30});live32.clear()},env)
   await p.waitForTimeout(700)
   for(const [cue,info] of [['penalty',{}],['card',{}],['woodwork',{}],['won',{}],['end',{}]]){
     await p.evaluate(([c,i])=>live32.say(c,i),[cue,info]);await p.waitForTimeout(450)
   }
   await p.evaluate(env=>{live32.start32(8,env,{minute:31})},env)
   await p.waitForTimeout(700)
   await p.evaluate(env=>{
     const s=live32.start32(0,env,{minute:33});live32.clear()
     s.keeper.x=-7;s.keeper.y=1;s.hero.x=s.ball.x=0;s.hero.y=16.55;s.ball.y=16
     live32.act({kind:'shot',angle:.16,power:.97,lift:.08,spin:0});s.cooldown=4
   },env)
   await p.waitForFunction(()=>live32.state.score[0]===1,null,{timeout:9000})
   await p.waitForTimeout(400)
   const log=await p.evaluate(()=>log32),heard=new Set(log.map(l=>names.get(l.id)).filter(Boolean))
   console.log(options.venue,env.sky,[...heard].join(' '),'|',log.length,'sources')
   for(const k of expected)assert.ok(heard.has(k),options.venue+' '+env.sky+': no '+k)
   assert.ok(log.every(l=>Number.isFinite(l.when)&&l.when<l.now+4))
   assert.deepEqual(p.errors,[])
   await p.close()
 }
 // 3. Muted: not a single source.
 async function muted(){
   const p=await open({seed:123,atHome:true,venue:'town',muted:true})
   await p.mouse.click(180,340);await p.waitForTimeout(900)
   assert.equal(await p.evaluate(()=>log32.length),0);assert.deepEqual(p.errors,[]);await p.close()
 }
 await Promise.all([decodes(),muted(),
   match({venue:'village',attendance:300},{sky:'rain',hour:'Noc',wind:4,temp:11},['roarSmall','rainLight','rainRoof','outrage','heartbeat']),
   match({venue:'stadium',attendance:45000,atHome:false},{sky:'snow',hour:'Noc',wind:7,temp:-2},['flags','boo','heartbeat','hush','woodwork']),
   match({venue:'stadium',theme:'world',attendance:80000},{sky:'storm',hour:'Zachód',wind:-9,temp:14},['roarArena','storm','penaltyWon','woodwork','heartbeat'])])
 console.log('OK',names.size,'compressed recordings')
 }finally{await b.close()}
})().catch(e=>{console.error(e);process.exit(1)})
