import {hits19,beds19} from './match19.mjs'
export function impactKey(e){
 if(e.kind==='steal')return 'tackle'
 if(e.kind!=='kick')return e.kind
 if(e.pass)return e.power>=.62?'longPass':'soft'
 if(e.volley)return 'volley'
 return ['header','dribble'].includes(e.contactKind)?e.contactKind:'kick'
}
export const impacts=hits19
import {newSounds} from './match20.mjs'
export const recordings=newSounds
export function mixProfile(game,env){
 const tier=game.theme==='world'||game.attendance>=62000?3:({village:0,town:1,stadium:2}[game.venue]??0)
 const size=Math.min(1,Math.sqrt((game.attendance??game.capacity??[1800,12000,50000,70000][tier])/60000))
 const wet=['storm','rain'].includes(env.sky)
 return {tier,level:(.08+tier*.045+size*.14)*(wet?.74:env.sky==='snow'?.8:1),weather:wet?'rain':env.sky==='snow'?'winter':null}
}
// Attack offsets in the supplied 24 kHz mono takes. Background crowd precedes each reaction.
const attacks={roar:4.51,away:3.18,miss:2.60}
let current,loops={},next=0,last=-1,goals,voices={},cache=new Map()
export function stadiumMix(a,out,env,score,game,cue){
 if(!game||game.venue==='training'||game.exercise!=null)return false
 if(current!==a){current=a;loops={};next=0;last=-1;goals=score?.slice()||[0,0];voices={};cache.clear()}
 const {tier,level,weather}=mixProfile(game,env),t=a.currentTime
 function fade(name){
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
    const raw=atob(data[key==='crowd0'?(game.seed>>>0)%data.length:0])
    const channels=beds19[key]?2:1
    const buf=a.createBuffer(channels,raw.length/(2*channels),24000)
    for(let ch=0;ch<channels;ch++){
     const v=buf.getChannelData(ch)
     for(let j=0,i=ch*2;j<v.length;j++,i+=2*channels)v[j]=((raw.charCodeAt(i)|(raw.charCodeAt(i+1)<<8))<<16)/2147483648
    }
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
 const bed='crowd'+tier
 if(!loops[bed]){loops[bed]=play(bed,0,true);next=t+1.3;for(const key of Object.keys(attacks))prepare(key)}
 const targets={[bed]:level,wind:Math.max(0,Math.abs(env.wind)-2)*.021,rain:env.sky==='storm'?.28:weather==='rain'?.16:env.sky==='wet'?.033:0,winter:weather==='winter'?.15:0}
 for(const [k,v] of Object.entries(targets)){
   if(v&&!loops[k])loops[k]=play(k,0,true)
   const gain=loops[k]
   if(gain&&gain.target!==v){gain.target=v;gain.setTargetAtTime(v,t,.5)}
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
 if(cue==='saved'){
   fade('chant');fade('reaction')
   next=t+4
   const gain=loops[bed]
   gain.cancelScheduledValues(t)
   gain.setTargetAtTime(level*.46,t,.055)
   gain.setTargetAtTime(level,t+1.1,.55)
   return true
 }
 if(cue){
   fade('chant')
   const factor=cue==='roar'?1.18:cue==='away'?.22:cue==='half'?.42:.7
   const gain=loops[bed]
   gain.cancelScheduledValues(t)
   gain.setTargetAtTime(level*factor,t,.075)
   gain.setTargetAtTime(level,t+(cue==='away'?4:2),.65)
   play(cue,cue==='half'?.38:(.16+level)*(cue==='away'?.56:cue==='miss'?.79:1))
   next=t+(cue==='half'?2:cue==='miss'?4:6)
 }
 if(t>=next&&!voices.reaction&&!voices.chant&&!globalThis.document?.hidden){
   last=last<0?Math.floor(Math.random()*4):(last+1+Math.floor(Math.random()*3))%4
   play('chant'+last,Math.max(.18,level*1.35),false,'chant')
   next=t+14+Math.random()*7-tier
 }
 return true
}
