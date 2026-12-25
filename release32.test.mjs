import test from 'node:test'
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {stadiumMix,impactKey,impacts} from './stadiumAudio.mjs'
import {clips65} from './match65.mjs'
import {hits32,clips32,loops32,LOOP_PAD} from './match32.mjs'
import {newSounds} from './match20.mjs'
import {watch32,beds32,spots32,chants32,crowd32} from './cues32.mjs'
const {sounds}=JSON.parse(readFileSync(new URL('audio32/sounds.json',import.meta.url)))
const samples=pcm=>{const b=Buffer.from(pcm,'base64');return new Int16Array(b.buffer,b.byteOffset,b.length/2)}
const playable=key=>key in clips32||key in newSounds
const skies=['clear','mist','rain','storm','snow','wet'],hours=['Rano','Zachód','Noc']

test('every ordered sound is in the bank and nothing else is',()=>{
 const bank=[...Object.keys(hits32),...Object.keys(clips32),...Object.keys(loops32)]
 assert.deepEqual(bank.sort(),Object.keys(sounds).sort())
 for(const list of [...Object.values(hits32),...Object.values(clips32),...Object.values(loops32)])assert.ok(list.length)
})
test('contacts start at once, end in silence and never clip',()=>{
 for(const [key,list] of Object.entries(hits32))for(const pcm of list){
   const x=samples(pcm),peak=x.reduce((m,v)=>Math.max(m,Math.abs(v)),0)
   // 40 ms is the longest delay between picture and sound that a player accepts.
   const start=x.findIndex(v=>Math.abs(v)>peak*.1)/24
   assert.ok(peak>2500&&peak<32000,key+' peak '+peak)
   if(key!=='whoosh')assert.ok(start<=40,key+' starts after '+start+' ms')
   assert.ok(Math.abs(x.at(-1))<peak*.02,key+' is cut off')
 }
})
test('the goal frame rings like metal, a pass does not',()=>{
 const ring=pcm=>{
   const x=samples(pcm),level=(a,b)=>Math.sqrt(x.slice(a*24000,b*24000).reduce((s,v)=>s+v*v,0)/((b-a)*24000))
   return 20*Math.log10((level(.12,.3)||1)/Math.max(...[0,.01,.02,.03,.04].map(a=>level(a,a+.03))))
 }
 for(const key of ['post','bar'])for(const pcm of hits32[key])assert.ok(ring(pcm)>-30,key+' '+ring(pcm))
 for(const pcm of hits32.soft)assert.ok(ring(pcm)<-35)
})
test('wet turf, snow, puddles and the kind of save choose their own recording',()=>{
 const key=(e,sky)=>impactKey(e,{sky}),kick={kind:'kick',power:1},ground={kind:'ground',power:.8}
 assert.deepEqual(['clear','rain','wet','snow'].map(s=>key(kick,s)),['kick','kickWet','kickWet','kickSnow'])
 assert.deepEqual(['mist','storm','wet','snow'].map(s=>key(ground,s)),['ground','puddle','groundWet','groundSnow'])
 assert.equal(key({kind:'ground',power:.2},'storm'),'groundWet')
 assert.deepEqual([.1,1].map(z=>key({kind:'net',z},'clear')),['netLow','net'])
 assert.equal(key({kind:'net',z:1},'rain'),'netWet')
 assert.deepEqual(['tip','fingertip','punch','foot','parry'].map(save=>key({kind:'glove',save})),['tip','tip','punch','footSave','glove'])
 for(const sky of skies)for(const e of [kick,ground,{kind:'net',z:1},{kind:'tackle'},{kind:'steal'},{kind:'glove',save:'foot'}])
   assert.ok(impacts[key(e,sky)]?.length)
})
test('weather, hour and size of the ground choose existing loops and voices',()=>{
 for(const sky of skies)for(const hour of hours)for(const wind of [0,4,-9])for(const tier of [0,1,2,3]){
   const env={sky,hour,wind,temp:12},beds=beds32(env,tier)
   for(const [k,v] of Object.entries(beds))assert.ok((k in loops32||k in newSounds)&&v>0&&v<.35,k)
   for(const k of spots32(env,tier))assert.ok(k in clips32,k)
   for(const lead of [-1,0,1])for(const k of chants32(tier,lead,hour))assert.ok(playable(k),k)
 }
 const quiet=beds32({sky:'clear',hour:'Zachód',wind:1},2)
 assert.deepEqual(quiet,{})
 assert.ok('crickets' in beds32({sky:'clear',hour:'Noc',wind:0,temp:18},0))
 assert.ok(!('crickets' in beds32({sky:'clear',hour:'Noc',wind:0,temp:-2},0)))
 assert.ok('rainRoof' in beds32({sky:'storm',wind:0},0)&&!('rainRoof' in beds32({sky:'storm',wind:0},2)))
 assert.ok(!chants32(0,1,'Noc').some(k=>/^chant\d|Huh|Wave/.test(k)))
})
test('the crowd takes the side of the host and fits the ground',()=>{
 const cues=['roar','away','miss','woodwork','saved','skill','won','passed','corner','tension','penalty','foul','card','injury','late','kickoff','second','end']
 const used=new Set()
 for(const cue of cues)for(const tier of [0,1,2,3])for(const host of [true,false])for(const lead of [-1,0,1])for(const minute of [10,89])for(const save of ['catch','parry'])for(const streak of [0,2]){
   const a=crowd32(cue,{tier,host,lead,minute,save,streak})
   if(a?.key){assert.ok(playable(a.key),a.key);used.add(a.key)}
 }
 // No crowd recording is dead weight.
 for(const [key,s] of Object.entries(sounds))if(s.type==='crowd')assert.ok(used.has(key),key+' is never played')
 const key=(cue,o)=>crowd32(cue,{tier:2,...o})?.key
 assert.equal(key('roar',{tier:0}),'roarSmall')
 assert.equal(key('roar',{minute:88,lead:1}),'lateGoal')
 assert.equal(key('roar',{minute:88,lead:4}),'roar')
 assert.equal(key('penalty',{host:true}),'penaltyWon')
 assert.equal(key('penalty',{host:false}),'boo')
 assert.equal(key('end',{lead:2}),'victory')
 assert.equal(key('end',{lead:-2}),'defeat')
 assert.equal(crowd32('skill',{tier:2,host:false}),null)
})
test('the watcher names each moment once',()=>{
 const memo={},s={phase:'aim',restart:'penalty',minute:20,keeper:{side:0,landing:0},ball:{x:0,y:11,z:.1,vx:0,vy:0}}
 const kinds=()=>watch32(s,memo).map(c=>c.kind)
 assert.deepEqual(kinds(),['penalty']);assert.deepEqual(kinds(),[])
 s.restart=null;s.aiming=true
 assert.deepEqual(kinds(),['tension']);assert.deepEqual(kinds(),[])
 s.phase='flight';Object.assign(s.keeper,{side:1,landing:.2,dive:1})
 assert.deepEqual(kinds(),[]);s.keeper.landing=.8
 assert.deepEqual(kinds(),['dive']);assert.deepEqual(kinds(),[])
 s.phase='out';Object.assign(s.ball,{y:-7,vy:-14,z:.6})
 assert.deepEqual(kinds(),['boards']);assert.deepEqual(kinds(),[])
 s.phase='end';s.chainNext=true
 assert.deepEqual(kinds(),['passed']);assert.deepEqual(kinds(),[])
 assert.deepEqual(watch32({...s,practice:2,restart:'free',phase:'aim'},{}).filter(c=>c.kind==='free'),[])
})
function modern(venue='town',options={}){
 const log=[],jobs=[]
 const audio={currentTime:0,
   createGain:()=>({gain:{value:0,setTargetAtTime(v){this.value=v},cancelScheduledValues(){},setValueAtTime(){},linearRampToValueAtTime(){}},connect(){}}),
   createBuffer:(n,size,rate)=>({duration:size/rate,getChannelData:()=>new Float32Array(size)}),
   createBufferSource:()=>({connect(){},stop(){this.stopped=true},start(when,offset){Object.assign(this,{when,offset});log.push(this)}}),
   decodeAudioData:(bytes,done)=>{jobs.push(()=>done({duration:5,bytes:Buffer.from(bytes).toString('base64')}))}}
 const name=src=>Object.entries({...clips32,...clips65,...loops32}).filter(([,v])=>v.some(x=>(x.mp3||x)===src.buffer.bytes)).map(([k])=>k)
 const play=(time,score,cue,info,env={sky:'clear',wind:0,hour:'Zachód'})=>{
   audio.currentTime=time
   stadiumMix(audio,{},env,score,{venue,seed:0,atHome:true,...options},cue,info)
 }
 return {log,play,name,finish:()=>jobs.splice(0).forEach(j=>j())}
}
test('a goal in a village plays the small crowd once, from its first sample',()=>{
 const {log,play,name,finish}=modern('village')
 play(0,[0,0],'sync');finish()
 const before=log.length
 play(1,[1,0],'crossed',{minute:30})
 assert.equal(log.length,before+1)
 assert.deepEqual(name(log.at(-1)),['roarSmall']);assert.equal(log.at(-1).offset,undefined)
 play(1.1,[1,0],'commentary',{minute:30})
 assert.equal(log.length,before+1)
})
test('a clip that is still being decoded starts as soon as it is ready, never late',()=>{
 const {log,play,name,finish}=modern()
 play(0,[0,0],'sync');finish()
 const before=log.length
 play(1,null,'card',{enemy:false});assert.equal(log.length,before)
 finish();play(1.05,null,'sync');assert.deepEqual(name(log.at(-1)),['outrage'])
 play(4,null,'card',{enemy:true})
 play(6,null,'sync');finish()
 const count=log.length
 play(6.02,null,'sync');assert.equal(log.length,count)
})
test('the frame silences the following miss, a goal still wins over it',()=>{
 const {log,play,name,finish}=modern()
 play(0,[0,0],'sync');finish()
 play(1,null,'woodwork',{});assert.deepEqual(name(log.at(-1)),['woodwork'])
 const count=log.length,groan=log.at(-1)
 play(1.4,null,'miss',{});assert.equal(log.length,count)
 play(1.6,[1,0],'crossed',{minute:10})
 assert.ok(groan.stopped);assert.equal(log.at(-1).offset,4.51)
})
test('a penalty hushes the ground and starts the heartbeat until the kick',()=>{
 const {log,play,name,finish}=modern('stadium')
 play(0,[0,0],'sync',{penalty:true});finish();play(.1,null,'sync',{penalty:true})
 const loops=log.filter(s=>s.loop&&s.buffer.bytes).flatMap(name)
 assert.deepEqual(loops.sort(),['heartbeat','hush'])
 for(const s of log.filter(s=>s.loop&&s.buffer.bytes)){
   const {seconds}=loops32[name(s)[0]][0]
   assert.equal(s.loopStart,LOOP_PAD/2);assert.ok(Math.abs(s.loopEnd-s.loopStart-seconds)<1e-9)
 }
})
test('a won final ends with victory, confetti and fireworks, a league win does not',()=>{
 for(const [final32,atHome] of [[true,true],[true,false],[false,true]]){
   const {log,play,name,finish}=modern('stadium',{final32,atHome})
   play(0,[0,0],'sync');finish();play(1,[2,1],'sync');play(2,null,'end',{});finish();play(2.1,null,'sync')
   const heard=log.filter(s=>!s.loop&&s.buffer.bytes).flatMap(name)
   assert.deepEqual(heard.sort(),final32?['confetti','fireworks','titleWin']:['victory'])
   assert.ok(log.filter(s=>name(s).some(k=>['victory','titleWin'].includes(k))).every(s=>s.when>3))
 }
})
