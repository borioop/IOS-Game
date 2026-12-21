import test from 'node:test'
import assert from 'node:assert/strict'
import {stadiumMix,impactKey} from './stadiumAudio.mjs'
import {hits19,beds19} from './match19.mjs'
import {newSounds} from './match20.mjs'
import {bank} from './sounds.mjs'
function mixer(venue='town',seed=0,atHome=true){
 const log=[]
 const audio={currentTime:0,createGain:()=>({gain:{setTargetAtTime(){},cancelScheduledValues(){}},connect(){}}),
 createBuffer:(n,size,rate)=>{
  const data=Array.from({length:n},()=>new Float32Array(size))
  return {duration:size/rate,getChannelData:i=>data[i]}
 },createBufferSource:()=>({connect(){},stop(){this.stopped=true},start(when,offset){this.offset=offset;log.push(this)}})}
 function play(time,score,cue,sky='sun',wind=0){
   audio.currentTime=time
   stadiumMix(audio,{}, {sky,wind},score,{venue,seed,atHome,theme:venue==='world'?'world':''},cue)
 }
 play(0,[0,0],'sync')
 return {play,log}
}
function verify(src,pcm){
 const raw=Buffer.from(pcm,'base64'),data=src.buffer.getChannelData(0)
 const step=raw.length/data.length
 assert.ok(data.some(v=>Math.abs(v)>.001))
 for(let i=0;i<data.length;i+=2311)assert.equal(data[i],raw.readInt16LE(i*step)/32768)
}
test('a save cuts short the chant and never starts a goal sample, including after stale score snapshots',()=>{
 const {log,play}=mixer()
 play(2,null,'sync')
 assert.equal(log.length,2)
 play(3,null,'saved')
 assert.ok(log[1].stopped)
 play(4,[0,0],'sync')
 assert.equal(log.length,2)
 play(5,[1,0],'crossed')
 verify(log[2],newSounds.roar[0])
 play(6,[0,0],'sync');play(6,[1,0],'commentary')
 assert.equal(log.length,3)
 play(7,[1,1],'commentary')
 verify(log[3],newSounds.away[0])
 play(8,[1,1],'saved')
 assert.ok(log[3].stopped)
 assert.equal(log.length,4)
})
test('all five stadium beds, home and away, four chants and every weather and reaction recording decode',()=>{
 for(const [i,venue] of ['village','town','stadium','world'].entries()){
  verify(mixer(venue).log[0],beds19['crowd'+i][0])
 }
 verify(mixer('village',1).log[0],beds19.crowd0[1])
 const {play,log}=mixer('town',2,false)
 play(1,[1,0],'crossed');verify(log.at(-1),newSounds.away[0])
 play(2,[1,1],'crossed');verify(log.at(-1),newSounds.roar[0])
 for(const key of ['half','miss']){play(3,null,key);verify(log.at(-1),newSounds[key][0])}
 play(4,null,'sync','rain',10)
 verify(log.at(-2),newSounds.wind[0]);verify(log.at(-1),newSounds.rain[0])
 play(5,null,'sync','snow');verify(log.at(-1),newSounds.winter[0])
 const random=Math.random
 try{
  Math.random=()=>0
  for(let i=0;i<4;i++){
    log.forEach(s=>s.onended?.())
    play(30+i*30,null,'sync')
    verify(log.at(-1),newSounds['chant'+i][0])
  }
 }finally{Math.random=random}
})
test('the 11 contact routes and six physical surface and frame effects have audible PCM',()=>{
 const keys=['glove','catch','kick','trap','dribble','block','steal'].map(kind=>impactKey({kind}))
 for(const e of [{pass:true,power:.4},{pass:true,power:.9},{volley:true},{contactKind:'header'}])keys.push(impactKey({kind:'kick',...e}))
 assert.deepEqual(keys.sort(),Object.keys(hits19).sort())
 for(const k of [...keys,'post','bar','sideNet','roofNet','ground','net']){
  for(const sample of hits19[k]||bank[k])assert.ok(Buffer.from(sample,'base64').some(n=>n>10))
 }
})
test('live crowd reactions start on the attack, including the first shot',()=>{
 const {play,log}=mixer()
 for(const [score,cue,offset] of [[[1,0],'crossed',4.51],[[1,1],'crossed',3.18],[null,'miss',2.60]]){
   play(1,score,cue)
   const source=log.at(-1)
   assert.equal(source.offset,offset)
   const start=Math.round(offset*24000)
   const samples=source.buffer.getChannelData(0).slice(start,start+1200)
   assert.ok(Math.sqrt(samples.reduce((n,x)=>n+x*x,0)/samples.length)>.08)
 }
})
