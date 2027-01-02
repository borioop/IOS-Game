import test from 'node:test'
import assert from 'node:assert/strict'
import {career35,players35} from './bot35.mjs'
import {setup,settle,resume,absent,skip} from './career.mjs'
import {upcoming,accept,team,teamData,stage88,info} from './world.mjs'
import {chooseStory} from './stories.mjs'
import {final88,arena88,cities88} from './finals88.mjs'
import {ground50} from './side50.mjs'
import {seats88} from './finals88.mjs'
import {cups90,semis96} from './lands90.mjs'
import {host83} from './tour83.mjs'
import {roundJoy39,pickJoy39,joys39} from './joy39.mjs'
import {ahead63} from './last63.mjs'
import {climate,matchDay31,placeOf31} from './weather.mjs'
import {teams,countries} from './season26.mjs'
const strong=(seasons,start,years,look)=>{
 const {c}=career35(players35.great,seasons,start)
 for(let i=0,left=years;i<90*years;i++){
  if(c.stage==='report'){if(c.world.end&&!--left)break;if(c.story!=null&&!chooseStory(c,0))chooseStory(c,1);if(c.world.market?.forced)accept(c,0);delete c.scenes52;resume(c)}
  if(absent(c)){skip(c);continue}
  const f=upcoming(c),game={...f,pairs:f.t.pairs?.length}
  look(c,game,setup(c));c.seed=1+i
  settle(c,{seed:c.seed,score:[3,0],goals:2,assists:1,success:9,rating:9.2,completedPasses:9,passes:10,shots:4,energyUsed:20,actions:[{kind:'shot',ok:true,goal:true,minute:30,distance:29,gesture:{spin:.8}}],minutes:90,timeline:[]})
  if(game.neutral88)assert.equal(c.history.at(-1).ground50,'neutral')
 }
 return c
}
test('v88: every club final is on neutral ground, no other club match is',()=>{
 const finals=[];let seen=0
 // Stage 3 C1: with the cups of the Americas the fourth career moves to Mexico, which has no cup and whose title
 // final has two legs. The ninth one plays in England: two cup finals and the final of Liga Elity.
 // Stage 3 C2: with the cups of the continent the ninth career moves to Argentina (its finals are neutral too, and
 // cities88 now holds the towns of the title finals). The fifth one is in England: league cup, cup, Liga Elity.
 // Stage 3 audit (calendar of the year leagues, cups of 2027): the courses moved; the sixth career has all of it now.
 // v96 (Europe by the book): the sixth career is in the USA now, whose finals have a host; the third one plays in
 // England: super cup, league cup, cup, Liga Elity and the super cup of Europe.
 strong(3,3,2,(c,f,g)=>{
  if(f.national){
   if(!f.t.real83||!g.neutral50)return
   // A tournament abroad: the ground is in the country of the hosts, never one of the two teams.
   seen++;const v=stage88(c,f)
   assert.ok(teamData.some(t=>t[0]===v.city));assert.notEqual(v.city,team(f.me));assert.notEqual(v.city,team(f.opponent))
   assert.equal(g.arena88.city,v.city);assert.ok(v.capacity>0);assert.equal(g.capacity,v.capacity)
   return
  }
  // v96: the courses moved to a career with a cup final in the USA, which is played at a finalist's ground (lands96d.test.mjs), as the title final of its league is.
  const last=(f.stage==='Finał'||f.stage==='Finał o awans'&&/Angielska/.test(f.t.name))&&!cups90.find(x=>x.name===f.t.name)?.home&&!/Amerykańska/.test(f.t.name)
   // v96: a final whose fixed ground belongs to one of the finalists (the cup of Switzerland in Bern) is that club's home match.
   &&![f.me,f.opponent].includes(cups90.find(x=>x.name===f.t.name)?.final?.[3])
  // v96: the semi-finals of the cup of England are on neutral ground too.
  if(f.stage==='1/2'&&semis96.includes(f.t.name)){assert.equal(ground50(f),'neutral');assert.ok(g.arena88&&g.neutral50);return}
  assert.equal(ground50(f)==='neutral',last,f.t.name+' '+f.stage)
  assert.equal(!!g.arena88,last)
  if(!last)return
  finals.push(f.t.name)
  assert.equal(g.neutral50,true);assert.equal(g.venue,'stadium');assert.ok(g.final32)
  assert.ok(cities88.includes(g.arena88.city));assert.equal(g.capacity,g.arena88.capacity);assert.ok(g.attendance>g.capacity*(f.t.kind==='playoff'?.4:.9)&&g.attendance<=g.capacity)
  assert.equal(g.place.country,g.arena88.country)
  const next=ahead63(c)[0];assert.equal(next.opponent,f.opponent);assert.ok(next.neutral88)
 })
 assert.ok(seen);// v96: which finals one career reaches depends on its course (the state championships of Brazil draw from the
 // same dice); the grounds of the finals of Liga Elity are checked for every season in the next test.
 assert.ok(finals.length>=2,finals.join())
})
test('v88: a domestic cup always ends in the same city, a European one never at home',()=>{
 const cup=(name,season,names=[])=>arena88({kind:/^Puchar (kraju|ligi)/.test(name)?'cup':'world',name},season,names)
 for(const [country,city] of [['Polska','Warszawa'],['Anglia','Londyn'],['Hiszpania','Sewilla'],['Włochy','Rzym'],['Niemcy','Berlin'],['Francja','Paryż']])
  for(const s of [1,7,20])assert.equal(cup('Puchar kraju · '+country,s).city,city)
 assert.equal(cup('Puchar ligi · Anglia',2).city,'Londyn')
 // The springs of 2027, 2028 and 2029 are awarded already.
 assert.deepEqual([1,2,3].map(s=>cup('Liga Elity',s).city),['Madryt','Monachium','Barcelona'])
 assert.notEqual(cup('Liga Elity',2,['München Isar','Madrid Sol']).city,'Monachium')
 for(const name of ['Liga Elity','Puchar Kontynentu','Puchar Odkrywców']){
  const list=Array.from({length:22},(_,i)=>cup(name,i+1).city)
  assert.ok(new Set(list).size>=12);assert.ok(list.every((v,i)=>!i||v!==list[i-1]))
  for(const t of teams.slice(0,482))for(const s of [1,5,9]){
   const v=cup(name,s,[t[0]]),own=t[0].split(' ')[0]
   assert.notEqual({Madrid:'Madryt',München:'Monachium',Barcelona:'Barcelona',London:'Londyn',Roma:'Rzym',Paris:'Paryż',Milano:'Mediolan',Berlin:'Berlin',Lisboa:'Lizbona',Frankfurt:'Frankfurt',Torino:'Turyn'}[own],v.city)
  }
 }
})
test('v88: the final is told apart from a round with one tie',()=>{
 const t={kind:'cup',pairs:[[1,2]],alive:[1,2,3,4,5],round:0}
 assert.equal(final88(t),false);assert.equal(final88({...t,alive:[1,2],round:5}),true)
 assert.equal(final88({kind:'playoff',four:true,round:1,d:0,pairs:[[1,2]],alive:[1,2]}),false)
 assert.equal(final88({kind:'league',pairs:[[1,2]],alive:[1,2],round:0}),false)
})
test('v88: a neutral match of the national team is played in the country of the hosts',()=>{
 // Every country that ever hosts a tournament has a ground of its own, also outside Europe.
 const {c}=career35(players35.weak,1,1)
 for(const cup of ['world','EU','SA','NA','AF','AS','OC'])for(let s=1;s<=24;s++){
  if(cup==='world'&&s%4||['EU','SA','AS','OC'].includes(cup)&&(s-2)%4)continue
  if(cup==='NA'&&!(s%2))continue
  if(cup==='AF'&&s>2&&(s-5)%2)continue
  const id=host83(cup,s),at=stage88(c,{t:{real83:true,host83:id}})
  assert.ok(at.capacity>=(seats88[at.country]||5000),cup+' '+s+' '+at.country+' '+at.capacity)
 }
})
test('v88: at a neutral ground half of the crowd is against you, whoever was drawn first',()=>{
 const gain=home=>{
  const {c}=career35(players35.good,1,3);c.seed=null;c.ties[2]=50;c.joy39={pick:'cisza',open:joys39.map(x=>x.id),used:{}}
  roundJoy39(c,{goals:1,score:[2,1]},{t:{kind:'cup',name:'Puchar kraju · Polska'},home,neutral88:true})
  return c.ties[2]
 }
 assert.equal(gain(true),gain(false))
 // Only a real away win teaches the celebration.
 for(const [home,neutral88,open] of [[false,false,true],[false,true,false],[true,false,false]]){
  const {c}=career35(players35.good,1,3);c.joy39={pick:'slizg',open:['slizg'],used:{}}
  roundJoy39(c,{goals:1,score:[2,1]},{t:{kind:'cup',name:'Puchar kraju · Polska'},home,neutral88})
  assert.equal(c.joy39.open.includes('cisza'),open)
 }
})
test('v88: the English league cup ends in March, the cup of the country in May',()=>{
 const {c}=career35(players35.good,1,3),w=c.world
 const month=name=>{const i=w.events.findIndex(e=>e.name===name),days=w.calendar.filter(d=>d[1]===i).map(d=>d[0]);return days.length?matchDay31(c.season,Math.max(...days)).getUTCMonth()+1:null}
 assert.equal(month('Puchar ligi · Anglia'),3);assert.equal(month('Puchar kraju · Anglia'),5)
})
