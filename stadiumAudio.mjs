import {hits19,beds19} from './match19.mjs'
import {hits32,clips32,loops32,LOOP_PAD} from './match32.mjs'
import {beds32,spots32} from './cues32.mjs'
import {clips65} from './match65.mjs'
import {read65,heat65,pause65,songs65,reply65,react65} from './crowd65.mjs'
import {bytes34,pcm34} from './samples34.mjs'
// The same event sounds different on wet turf, on snow and by kind of save.
export function impactKey(e,weather){
 const sky=weather?.sky,snow=sky==='snow',wet=['rain','storm','wet'].includes(sky)
 if(e.kind==='steal')return 'tackle'
 if(e.kind==='tackle')return 'slide'
 if(e.kind==='glove')return {tip:'tip',fingertip:'tip',punch:'punch',foot:'footSave'}[e.save]||'glove'
 if(e.kind==='net')return e.z<.35?'netLow':sky==='rain'||sky==='storm'?'netWet':'net'
 if(e.kind==='ground')return snow?'groundSnow':!wet?'ground':sky!=='wet'&&e.power>.5?'puddle':'groundWet'
 if(e.kind!=='kick')return e.kind
 if(e.pass)return e.power>=.62?'longPass':'soft'
 if(e.volley)return 'volley'
 return ['header','dribble'].includes(e.contactKind)?e.contactKind:snow?'kickSnow':wet?'kickWet':'kick'
}
// The approved v19 contacts stay in the rotation, next to the new takes.
export const impacts={...hits19}
for(const key of Object.keys(hits32))impacts[key]=[...(hits19[key]||[]),...hits32[key]]
import {newSounds} from './match20.mjs'
export const recordings=newSounds
export const clips={...clips32,...clips65}
export function mixProfile(game,env){
 const tier=game.theme==='world'||game.attendance>=62000?3:({village:0,town:1,stadium:2}[game.venue]??0)
 if(game.empty49)return {tier:0,level:.02,weather:['storm','rain'].includes(env.sky)?'rain':null}
 const size=Math.min(1,Math.sqrt((game.attendance??game.capacity??[1800,12000,50000,70000][tier])/60000))
 const wet=['storm','rain'].includes(env.sky)
 return {tier,level:(.08+tier*.045+size*.14)*(wet?.74:env.sky==='snow'?.8:1),weather:wet?'rain':env.sky==='snow'?'winter':null}
}
// Attack offsets in the supplied 24 kHz mono takes. Background crowd precedes each reaction.
const attacks={roar:4.51,away:3.18,miss:2.60}
let current,loops={},next=0,last=-1,goals,voices={},cache=new Map()
// v32: compressed recordings are decoded on demand and wait here until ready.
let decoded=new Map(),waiting={},turns={},spot=0,scene={},struck=-9,warm
// v65: what the career said about this match, read once.
let told,stage
// Stands in for the gain of the crowd until its recording is read.
const quiet={setTargetAtTime(){},cancelScheduledValues(){}}
export function stadiumMix(a,out,env,score,game,cue,info){
 if(!game||game.venue==='training'||game.exercise!=null)return false
 if(current!==a){
   current=a;loops={};next=0;last=-1;goals=score?.slice()||[0,0];voices={};cache.clear()
   decoded=new Map();waiting={};turns={};spot=a.currentTime+9;scene={};struck=-9;warm=null
 }
 // Without a decoder the v31 mix plays unchanged.
 const modern=!!a.decodeAudioData
 if(told!==game){told=game;stage=read65(game)}
 const mix=mixProfile(game,env),{tier,weather}=mix,t=a.currentTime
 if(info)Object.assign(scene,{minute:info.minute??scene.minute,penalty:info.penalty??scene.penalty,goals:info.goals??scene.goals})
 // A packed derby is louder than the same seats on a quiet afternoon.
 const heat=heat65(stage,{lead:(goals[0]-goals[1])*(game.atHome?1:-1),minute:scene.minute})
 const level=modern&&!game.empty49?mix.level*(.9+.25*heat):mix.level
 function fade(name){
  delete waiting[name]
  const voice=voices[name]
  if(!voice)return
  voice.gain.setTargetAtTime(0,t,.08)
  voice.src.stop(t+.45)
  delete voices[name]
 }
 function prepare(key){
   const data=beds19[key]||recordings[key]
   if(!data)return
   if(!cache.has(key)){
    const buf=pcm34(a,data[key==='crowd0'?(game.seed>>>0)%data.length:0],beds19[key]?2:1)
    if(!buf)return
    cache.set(key,buf)
   }
   return cache.get(key)
 }
 function play(key,volume,loop=false,bus='reaction'){
   const buf=prepare(key)
   if(!buf)return
   const src=a.createBufferSource(),amp=a.createGain()
   src.buffer=buf;src.loop=loop;amp.gain.value=volume
   if(!loop){
    fade(bus)
    voices[bus]={src,gain:amp.gain}
    src.onended=()=>{if(voices[bus]?.src===src)delete voices[bus]}
   }
   src.connect(amp);amp.connect(out);const offset=attacks[key]||0
   if(offset&&amp.gain.linearRampToValueAtTime){
     amp.gain.setValueAtTime(0,t)
     amp.gain.linearRampToValueAtTime(volume,t+.005)
   }
   src.start(0,loop?Math.random()*buf.duration:offset)
   return amp.gain
 }
 function decode(key,take){
   const id=key+take,store=decoded
   if(!store.has(id)){
     const bytes=bytes34((clips[key]||loops32[key].map(l=>l.mp3))[take])
     if(!bytes)return
     store.set(id,null)
     a.decodeAudioData(bytes.buffer,buf=>store.set(id,buf),()=>{})?.catch?.(()=>{})
   }
   return store.get(id)
 }
 const turn=key=>(turns[key]||0)%clips[key].length
 // One take of a clip. If it is still being read or decoded, the next frames try again.
 function say(key,volume,bus='reaction',at=t){
   if(!clips[key]){
     if(!recordings[key])return
     if(prepare(key))play(key,volume,false,bus)
     else{fade(bus);waiting[bus]={key,volume,at,until:Math.max(at,t)+.9}}
     return
   }
   const take=turn(key),buf=decode(key,take)
   fade(bus)
   if(!buf){waiting[bus]={key,volume,at,until:Math.max(at,t)+.9};return}
   turns[key]=take+1
   const src=a.createBufferSource(),amp=a.createGain(),voice={src,gain:amp.gain}
   src.buffer=buf;amp.gain.value=volume
   voices[bus]=voice
   src.onended=()=>{
     if(voices[bus]===voice)delete voices[bus]
     // Long songs return only minutes later: do not keep them in memory.
     if(buf.duration>7&&['chant','guest'].includes(bus))decoded.delete(key+take)
   }
   src.connect(amp);amp.connect(out);src.start(Math.max(t,at))
 }
 function ambient(key){
   const buf=decode(key,0)
   if(!buf)return
   const src=a.createBufferSource(),amp=a.createGain(),{seconds}=loops32[key][0]
   src.buffer=buf;src.loop=true;src.loopStart=LOOP_PAD/2;src.loopEnd=LOOP_PAD/2+seconds
   amp.gain.value=0
   src.connect(amp);amp.connect(out);src.start(0,LOOP_PAD/2+Math.random()*seconds)
   return amp.gain
 }
 const bed='crowd'+tier
 if(!loops[bed]){
   loops[bed]=play(bed,0,true);next=t+1.3
   // The reactions that must answer at once are ready before the first shot.
   if(!warm){
     warm=Object.keys(attacks).map(key=>()=>prepare(key))
     if(modern){
       const keys=new Set()
       for(const cue of ['roar','away','miss','woodwork','saved'])for(const host of [true,false])for(const lead of [0,1])
         keys.add(react65(cue,stage,{tier,host,lead})?.key)
       for(const key of keys)if(clips[key])warm.push(()=>decode(key,0))
     }
   }
 }
 warm=warm.filter(ready=>!ready())
 const hold=modern&&scene.penalty
 const targets=modern?{[bed]:level*(hold?.3:1),...beds32(env,tier),hush:hold&&tier?.09+level*.3:0,heartbeat:hold?.2:0}:{[bed]:level,wind:Math.max(0,Math.abs(env.wind)-2)*.021,rain:env.sky==='storm'?.28:weather==='rain'?.16:env.sky==='wet'?.033:0,winter:weather==='winter'?.15:0}
 // Weather that has passed and a penalty that was taken fall silent.
 for(const k in loops)targets[k]??=0
 for(const [k,v] of Object.entries(targets)){
   if(v&&!loops[k])loops[k]=loops32[k]&&modern?ambient(k):play(k,0,true)
   const gain=loops[k]
   if(gain&&gain.target!==v){gain.target=v;gain.setTargetAtTime(v,t,.5)}
 }
 for(const [bus,w] of Object.entries(waiting)){
   if(t>w.until)delete waiting[bus]
   else if(clips[w.key]?decode(w.key,turn(w.key)):prepare(w.key))say(w.key,w.volume,bus,w.at)
 }
 // Only a goal event may trigger a roar. Score snapshots also occur on
 // restore, replay and between highlights and may be older than the feed.
 const event=cue==='crossed'||cue==='commentary'
 if(score){
   const side=score.findIndex((g,i)=>g>goals[i])
   goals=goals.map((n,i)=>Math.max(n,score[i]))
   if((event||cue==null)&&side>=0)cue=(side===0)===!!game.atHome?'roar':'away'
   else if(event)cue=null
 }
 if(cue==='sync'||event&&(!score||!cue))cue=null
 const lead=(goals[0]-goals[1])*(game.atHome?1:-1)
 if(modern&&cue&&cue!=='half'){
   // The groan after the frame already covers the miss that follows it.
   if(cue==='miss'&&t-struck<3)return true
   if(cue==='woodwork')struck=t
   // A final is played on neutral ground: our supporters lift the trophy with us.
   // Level after extra time: the shoot-out said who won.
   const shot=info?.pens?Math.sign(info.pens[0]-info.pens[1]):0
   const trophy=cue==='end'&&game.final32&&(goals[0]-goals[1]||shot)>0
   const answer=react65(cue,stage,{...scene,...info,tier,lead:lead||shot*(game.atHome?1:-1),host:(!info?.enemy)===!!game.atHome})
   if(cue==='saved'){fade('chant');fade('guest');fade('reaction');next=Math.max(next,t+4)}
   if(!answer)return true
   // Behind closed doors only the two benches are heard.
   const base=game.empty49?.06:.16+level,gain=loops[bed]||quiet,bus=answer.bus||'reaction',at=t+(answer.delay||0)
   if(bus==='reaction'){fade('build');fade('chant');fade('guest')}
   gain.cancelScheduledValues(t)
   gain.setTargetAtTime(level*answer.bed,at,.075)
   gain.setTargetAtTime(level,at+(cue==='away'?4:2),.65)
   gain.target=level
   if(answer.key)say(answer.key,base*answer.gain,bus,at)
   if(!game.empty49)for(const more of answer.also||[])say(more.key,base*more.gain,more.bus,at+more.delay)
   if(trophy){
     say('confetti',.3,'spot',at+1);say('fireworks',.3,'show',at+2.2)
   }
   next=Math.max(next,at+(cue==='end'?10:bus==='build'?4:6))
   return true
 }
 if(cue==='saved'){
   fade('chant');fade('reaction')
   next=t+4
   const gain=loops[bed]||quiet
   gain.cancelScheduledValues(t)
   gain.setTargetAtTime(level*.46,t,.055)
   gain.setTargetAtTime(level,t+1.1,.55)
   return true
 }
 if(cue){
   fade('chant')
   const factor=cue==='roar'?1.18:cue==='away'?.22:cue==='half'?.42:.7
   const gain=loops[bed]||quiet
   gain.cancelScheduledValues(t)
   gain.setTargetAtTime(level*factor,t,.075)
   gain.setTargetAtTime(level,t+(cue==='away'?4:2),.65)
   play(cue,cue==='half'?.38:(.16+level)*(cue==='away'?.56:cue==='miss'?.79:1))
   next=t+(cue==='half'?2:cue==='miss'?4:6)
 }
 if(!game.empty49&&t>=next&&!voices.reaction&&!voices.chant&&!globalThis.document?.hidden){
   if(modern){
     const songs=songs65({...stage,tier,lead,hour:env.hour,minute:scene.minute,goals:scene.goals}).filter(k=>k!==last)
     last=songs[Math.floor(Math.random()*songs.length)]
     const loud=Math.max(.16,level*1.25),back=reply65({...stage,tier,heat})
     say(last,loud,'chant')
     // The other stand does not leave it without an answer.
     if(back&&back!==last&&last!=='derbyDuel'&&Math.random()<.25+.5*heat)say(back,loud*.6,'guest',t+5+Math.random()*4)
     next=t+pause65(tier,heat)+Math.random()*9
     return true
   }
   last=last<0?Math.floor(Math.random()*4):(last+1+Math.floor(Math.random()*3))%4
   play('chant'+last,Math.max(.18,level*1.35),false,'chant')
   next=t+14+Math.random()*7-tier
 }
 if(modern&&t>=spot&&!voices.spot){
   const near=spots32(env,tier),storm=env.sky==='storm'
   spot=t+(storm?13:26)+Math.random()*(storm?18:34)
   if(near.length)say(near[Math.floor(Math.random()*near.length)],storm?.42:.1,'spot')
 }
 return true
}
