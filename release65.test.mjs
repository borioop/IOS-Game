// v65: a good match never lowers a bar; the crowd knows what the match is about.
import test from 'node:test'
import assert from 'node:assert/strict'
import {rookie,sign,settle,offers} from './career.mjs'
import {academy} from './world.mjs'
import {badges} from './stories.mjs'
import {character,pick65} from './character.mjs'
import {create,intent,facing65} from './game.mjs'
import {pull,heading65} from './contact.mjs'
import {force65} from './real53.mjs'
import {notice65,looks65,tones65} from './notice65.mjs'
import {good65,level54} from './risk54.mjs'
import {styles47} from './form47.mjs'
import {existsSync,readFileSync} from 'node:fs'
import {clips65} from './match65.mjs'
import {clips32,hits32,loops32} from './match32.mjs'
import {newSounds} from './match20.mjs'
import {crowd32} from './cues32.mjs'
import {scene65} from './stakes38.mjs'
import {read65,heat65,pause65,songs65,reply65,react65} from './crowd65.mjs'
import {stadiumMix,mixProfile} from './stadiumAudio.mjs'
globalThis.matchMedia??=()=>({matches:false})
const {split65,waste65}=await import('./cols65.mjs')
const make=(level,rating)=>{
 const c=Object.assign(rookie('Jan Lis','Pomocnik',9),{trial:4,stage:'offer',nationality:0});sign(c,0);c.event=false
 c.ties=[level,level,level,0,0];c.morale=level;c.history=[1,2,3,4,5].map(()=>({rating,kind:'league',season:1}));c.world.tenure=c.played=8;c.seed=40
 return c
}
const report=(o={})=>({seed:40,score:[3,0],goals:0,assists:3,success:4,attempts:5,rating:8.6,passes:4,completedPasses:4,shots:0,onTarget:0,wonDuels:0,duels:0,minutes:90,energyUsed:20,actions:[],timeline:[],workRate:'medium',...o})
test('a 3:0 win with three assists never lowers coach, team, fans or morale',()=>{
 for(const level of [20,45,60,75,82,90,97,100])for(const past of [5,6.4,7.8]){
  const c=make(level,past),before=[...c.ties.slice(0,3),c.morale];settle(c,report())
  ;[...c.ties.slice(0,3),c.morale].forEach((v,i)=>assert.ok(v>=before[i],`${level} ${past} pasek ${i}: ${before[i]} → ${v}`))
  if(level<90)assert.ok(c.ties[1]>before[1]&&c.ties[2]>before[2],level+'')
 }
})
test('a poor match still costs, and a good one is told apart',()=>{
 assert.ok(good65(report()));assert.ok(good65(report({score:[0,2],assists:0,rating:8.2})));assert.ok(good65(report({assists:0,rating:7.1})))
 assert.ok(!good65(report({score:[1,1],assists:1,rating:7.4})));assert.ok(!good65(report({assists:0,rating:6.2})));assert.ok(!good65())
 assert.ok(good65(report({score:[1,1],goals:1,assists:0,rating:7,pens47:{tally:[4,3]}})))
 const c=make(90,5.5);settle(c,report({score:[0,2],assists:0,rating:5.2,success:0,completedPasses:0}));assert.ok(c.ties[1]<90&&c.ties[2]<90&&c.morale<90)
 // What the match itself took stays taken.
 const d=make(80,7);d.ties[1]=70;level54(d,{ties:[80,80,80,0,0],morale:80},()=>{},{good:true});assert.ok(d.ties[1]<=80)
})

// ---- the crowd ----
const kinds=['','derby','klasyk','final','baraz','kadra','mistrz','awans','utrzymanie','polfinal','szczyt']
const scene=(o={})=>read65({atHome:true,capacity:100,attendance:70,crowd65:{kind:'',love:50,national:false,neutral:false,...o.crowd65},...o})
const cues=['roar','away','miss','woodwork','saved','skill','won','passed','corner','tension','free','penalty','foul','card','injury','late','kickoff','second','end']
test('all 18 recordings are in the bank and every one of them can be heard',()=>{
 const {sounds}=JSON.parse(readFileSync(new URL('audio32/sounds65.json',import.meta.url)))
 assert.equal(Object.keys(sounds).length,18);assert.deepEqual(Object.keys(clips65).sort(),Object.keys(sounds).sort())
 const heard=new Set(),bank={...clips32,...clips65,...newSounds}
 for(const kind of kinds)for(const ours of [true,false])for(const national of [true,false])for(const attendance of [20,70,99])for(const tier of [0,1,2,3])for(const lead of [-4,-1,0,1,4])for(const minute of [5,80,89]){
  const s=scene({atHome:ours,attendance,crowd65:{kind,national,love:80,neutral:false}})
  for(const k of songs65({...s,tier,lead,minute,hour:'Noc',goals:2}))heard.add(k)
  const back=reply65({...s,tier,heat:heat65(s,{lead,minute})});if(back)heard.add(back)
  for(const cue of cues)for(const host of [true,false]){
   const a=react65(cue,s,{tier,lead,minute,host});if(!a)continue
   for(const x of [a,...a.also||[]]){if(x.key)heard.add(x.key);assert.ok(x.gain>=0&&x.gain<=1.7,cue)}
  }
 }
 for(const k of heard)assert.ok(bank[k]||hits32[k]||loops32[k],'brak nagrania '+k)
 for(const k of Object.keys(sounds))assert.ok(heard.has(k),'nieużywane '+k)
})
test('the crowd follows the stake, the seats, the clock and the side we are on',()=>{
 const at=(o,m={})=>songs65({...scene(o),tier:2,lead:0,minute:30,hour:'Noc',...m})
 const plain=at({})
 for(const k of Object.keys(clips65))assert.ok(!plain.includes(k),'zwykły mecz bez '+k)
 assert.ok(at({crowd65:{kind:'derby'}}).includes('derbyDuel'));assert.ok(at({crowd65:{kind:'derby'}},{tier:0}).includes('villageDerby'))
 assert.ok(at({attendance:30}).includes('halfEmpty'));assert.ok(!at({attendance:30,crowd65:{kind:'derby'}}).includes('halfEmpty'))
 assert.ok(at({atHome:false}).includes('ourEnd'));assert.ok(!at({}).includes('ourEnd'))
 assert.ok(at({crowd65:{national:true}}).includes('nationChant'))
 assert.ok(at({},{lead:3}).includes('partyChant'));assert.ok(at({},{lead:-3,minute:80}).includes('exodus'))
 assert.ok(at({},{lead:-1,minute:80}).includes('urge'));assert.ok(at({crowd65:{kind:'mistrz'}},{minute:80}).includes('nervous'));assert.ok(!at({crowd65:{kind:'mistrz'}},{minute:20}).includes('nervous'))
 assert.ok(at({crowd65:{love:80}}).includes('heroChant'));assert.ok(at({},{goals:2}).includes('heroChant'));assert.ok(!at({atHome:false},{goals:2}).includes('heroChant'))
 const calm=scene({attendance:40}),derby=scene({attendance:99,crowd65:{kind:'derby'}})
 assert.ok(heat65(derby)>heat65(calm)+.4);assert.ok(pause65(2,heat65(derby))<pause65(2,heat65(calm))-4)
 for(const kind of kinds)for(const lead of [-5,0,5])for(const minute of [0,90]){const h=heat65(scene({attendance:100,crowd65:{kind,national:true}}),{lead,minute});assert.ok(h>=0&&h<=1);for(const tier of [0,1,2,3])assert.ok(pause65(tier,h)>=4)}
 // A match page from before v65 still has a crowd.
 assert.equal(read65({final32:true}).kind,'final');assert.ok(songs65({...read65({}),tier:2,lead:0,minute:80}).length>5)
 assert.deepEqual(scene65({stake:{kind:'derby'},love:61}),{kind:'derby',love:61,national:false,neutral:false})
})
test('goals, whistles and the last whistle sound as the match deserves',()=>{
 const r=(cue,o,m)=>react65(cue,scene(o),{tier:2,lead:1,minute:30,host:true,...m})
 assert.equal(r('roar',{crowd65:{kind:'derby'}}).key,'derbyRoar');assert.equal(r('roar',{},{lead:0}).key,'levelRoar');assert.equal(r('roar',{}).key,'roar')
 assert.ok(r('roar',{},{lead:-2}).gain<r('roar',{}).gain)
 // Our goal away: only our corner roars and the rest of the ground goes quiet.
 const away=r('away',{atHome:false},{lead:-1});assert.equal(away.key,'ourEndGoal');assert.ok(away.bed<.4)
 // Their goal at our place stays the old hush.
 assert.deepEqual(r('away',{},{lead:-1}),crowd32('away',{tier:2,host:true,lead:-1,minute:30}))
 // A final has our people in it, even if we are written down as the visitors.
 assert.equal(r('away',{atHome:false,crowd65:{kind:'final'}},{lead:-1}).key,'roar');assert.equal(r('roar',{atHome:false,crowd65:{kind:'final'}}).key,'away')
 assert.equal(r('kickoff',{crowd65:{kind:'final'}}).key,'finalWalkout')
 assert.equal(r('corner',{atHome:false,attendance:99},{host:false}).key,'whistleWall');assert.equal(r('corner',{atHome:false,attendance:50},{host:false}),null)
 assert.equal(r('free',{}).key,'freeBuild');assert.equal(r('late',{},{lead:-1}).key,'urge')
 assert.equal(r('end',{crowd65:{kind:'mistrz'}}).key,'titleWin');assert.equal(r('end',{}).key,'victory');assert.equal(r('end',{},{tier:0}).key,'villageWin')
 assert.equal(r('end',{atHome:false},{lead:-1}).also[0].key,'ourEnd');assert.equal(r('end',{atHome:false,crowd65:{kind:'mistrz'}}).key,'victory')
})
test('in a whole derby the songs change, answer each other and never pile up',()=>{
 const run=(crowd65,attendance)=>{
  const log=[],jobs=[],audio={currentTime:0,createGain:()=>({gain:{setTargetAtTime(){},cancelScheduledValues(){},setValueAtTime(){},linearRampToValueAtTime(){}},connect(){}}),
   createBuffer:(n,size,rate)=>({duration:size/rate,getChannelData:()=>new Float32Array(size)}),
   createBufferSource:()=>({connect(){},stop(t){this.stopped=t??audio.currentTime},start(when){this.when=when||audio.currentTime;log.push(this)}}),
   decodeAudioData:(bytes,done)=>{jobs.push(()=>done({duration:9,bytes:Buffer.from(bytes).toString('base64')}))}}
  const game={venue:'stadium',seed:3,atHome:true,capacity:100,attendance,crowd65}
  for(let t=0;t<150;t+=.25){
   audio.currentTime=t
   stadiumMix(audio,{},{sky:'clear',wind:0,hour:'Noc'},t>60?[1,0]:[0,0],game,t===60.25?'crossed':undefined,{minute:t*.6,goals:0})
   jobs.splice(0).forEach(j=>j())
   for(const s of log)if(s.buffer&&!s.loop&&!s.over&&t>=(s.when||0)+(s.buffer.duration||0)){s.over=true;s.onended?.()}
   // One song, one answer and one reaction at a time.
   assert.ok(log.filter(s=>!s.loop&&!s.over&&s.stopped==null&&s.when<=t).length<=5,'za dużo naraz '+t)
  }
  const all={...clips32,...clips65}
  return log.filter(s=>!s.loop&&s.buffer.bytes).map(s=>Object.keys(all).find(k=>all[k].includes(s.buffer.bytes)))
 }
 const loud=run({kind:'derby',love:80},99),calm=run({kind:'',love:50},30)
 assert.ok(loud.includes('derbyRoar'));assert.ok(loud.length>calm.length,loud.length+' '+calm.length);assert.ok(new Set(loud).size>=5,loud.join())
})

// ---- personality, achievements, play styles ----
test('one strong style works by itself, with several the player picks one of them',()=>{
 const c={character20:{games:Array.from({length:10},()=>[4,0,3,1,0,0,0,0])}}
 let x=character(c);assert.equal(x.lead,'Lider');assert.deepEqual(x.strong,['Lider','Profesjonalista'])
 assert.ok(pick65(c,2));assert.equal(character(c).lead,'Profesjonalista');assert.ok(!pick65(c,3),'a weak style cannot be picked');assert.ok(!pick65(c,99))
 // The choice lasts as long as the style stays strong, and comes back with it.
 const games=c.character20.games;c.character20.games=games.map(()=>[4,0,1,1,0,0,0,0]);x=character(c);assert.equal(x.lead,'Lider');assert.deepEqual(x.strong,[])
 c.character20.games=games;assert.equal(character(c).lead,'Profesjonalista')
 // A new player has no style yet and nothing to pick.
 const young={character20:{games:[[4,4,4,4,4,4,4,4]]}};assert.equal(character(young).lead,'Szukasz swojego stylu')
})
test('the banner of an achievement shows its kind: a star first, then the rarest metal',()=>{
 const list=badges(make(60,7))
 const star=list.find(b=>b.id==='Poziom gwiazdy-4'),bronze=list.find(b=>b.level==='Brąz'&&!/^Poziom gwiazdy/.test(b.id)),legend=list.find(b=>b.level==='Legenda'&&!/^Poziom gwiazdy/.test(b.id))
 let n=notice65(list,[legend.title,star.title]);assert.equal(n.kind,'star');assert.equal(n.title,'★ 4 / 10');assert.equal(n.more,2)
 n=notice65(list,[bronze.title,legend.title]);assert.equal(n.kind,'legend');assert.equal(n.title,legend.title)
 n=notice65(list,[bronze.title]);assert.equal(n.kind,'medal');assert.equal(n.more,0);assert.equal(n.tone,tones65['Brąz'])
 assert.equal(notice65(list,['Czego nie ma']).kind,'plain')
 // Every section has its own photo and sign, every metal its colour.
 for(const b of list){assert.ok(looks65[b.tab],b.tab);assert.ok(tones65[b.level],b.level)}
 assert.equal(new Set(Object.values(looks65).map(x=>x[0])).size,Object.keys(looks65).length)
 for(const [art] of Object.values(looks65))assert.ok(existsSync(new URL('assets/a36-'+art+'.webp',import.meta.url)),art)
})
test('every style of play says what it gives',()=>{
 assert.equal(styles47.length,8);for(const b of styles47)assert.match(b.gives,/^do /,b.id)
})
// ---- the tablet ----
test('cards share the columns evenly and keep the order of the page',()=>{
 for(const l of [[100,100,100,100],[300,100,100,100]])assert.equal(waste65(l,split65(l,2),2)<.05,true,l+' '+split65(l,2))
 for(let k=1;k<=9;k++)for(let seed=1;seed<=20;seed++){
  const heights=Array.from({length:k},(_,i)=>60+(seed*7919*(i+3)%430)),at=split65(heights,2)
  assert.equal(at.length,k);assert.ok(at.every(c=>c===0||c===1));if(k>1)assert.ok(at.includes(0)&&at.includes(1))
  const sum=[0,1].map(n=>heights.reduce((s,h,i)=>s+(at[i]===n?h+14:0),0)),worst=Math.max(...heights)+14
  assert.ok(Math.abs(sum[0]-sum[1])<=worst+12,heights+' '+at)
 }
 assert.equal(waste65([100,100],[0,1],2),0);assert.ok(waste65([100,300],[0,1],2)>.3)
})
test('three clubs of the first offers are three different clubs, the strongest has a bench for you',()=>{
 for(const origin of [0,1,2,3,4,5])for(const trial of [4,9,20])for(let seed=0;seed<60;seed++){
  const c=Object.assign(rookie('Jan Lis','Napastnik',9),{origin,nationality:0,trial,report:{seed}}),ids=offers(c).map(i=>academy(c,i))
  assert.equal(new Set(ids).size,3,origin+' '+trial+' '+seed)
 }
})
// v85, the owner's wish: also a drink, when there is neither energy nor money for one.
test('an advert gives three things only: the pay again, a second training and the rescue drink',()=>{
 const code=['hub.mjs','ads46.mjs','shop.mjs','shop63.mjs'].map(f=>readFileSync(new URL(f,import.meta.url),'utf8')).join('')
 assert.doesNotMatch(code,/gift46|Darmowy izotonik|Izotonik każdego dnia|Za reklamę'\)/);assert.equal((code.match(/watch46\(\(\)=>/g)||[]).length,3)
})

// ---- one force, one arrow ----
test('a shot and a pass are drawn with one force: the same finger, the same arrow',()=>{
 const main=readFileSync(new URL('main.mjs',import.meta.url),'utf8')
 // The strength and the tired legs set the end of the arrow, the kind of the kick never does.
 assert.ok(force65(.95)>force65(.45)+.2);assert.ok(force65(.7,1)<force65(.7,0));assert.ok(force65(1)<=1)
 assert.match(main,/Math\.min\(input\.power,force65\(state\.attrs\.strength,state\.fatigue\)\)/)
 const read=main.slice(main.indexOf('function readPull('),main.indexOf('let bend=0'));assert.doesNotMatch(read,/kind===|vision/)
 // A partner in front of the goal: the kind flips with the finger, the pull stays the same.
 const s=create(0);Object.assign(s,{phase:'aim',shotOnly:false,passOnly:false,restart:null});Object.assign(s.ball,{x:0,y:18,z:.11});s.mates=[{x:1,y:9,vx:0,vy:0,number:7}]
 const project=(x,y)=>[195+x*18*(1-y/140),160+y*22-y*y*.05],kinds=new Set()
 for(let a=-.5;a<=.5;a+=.01){
  const x=100*Math.sin(a),y=100*Math.cos(a),p=pull(-x,y,130,s.ball,project);kinds.add(intent(s,p.angle))
  assert.ok(Math.abs(p.power-100/130)<1e-9)
  // The arrow points exactly against the finger.
  const [dx,dy]=heading65(p.angle,s.ball,project);assert.ok(Math.hypot(dx-Math.sin(a),dy+Math.cos(a))<1e-6,a+' '+dx+' '+dy)
 }
 assert.deepEqual([...kinds].sort(),['pass','shot'])
 assert.ok(facing65(s,0)&&facing65(s,.15)&&!facing65(s,.4)&&!facing65(s,Math.PI))
})
