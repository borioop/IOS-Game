import test from 'node:test'
import assert from 'node:assert/strict'
import {rookie,sign} from './career.mjs'
import {stories,storyPanel,storyRound,chooseStory,choices38,badges} from './stories.mjs'
import {kin37,chains37,scene37,id37,pick37,spend37,used37,round37,farewell37} from './kin37.mjs'
import {room38,mates38,keys38,mate38,names38,roundRoom38,chains38} from './room38.mjs'
import {scenes38,talk38,moments38,tones38,image38,pickVoice38,resolveVoice38,recallVoice38,roundVoice38} from './voice38.mjs'
import {derby38,stake38} from './stakes38.mjs'
import {athlete,teamData} from './world.mjs'
import {photoNames} from './bundle.mjs'
const files=photoNames()
const player=(o={})=>{
 const c=Object.assign(rookie('Jan Lis','Napastnik',9),{trial:4,stage:'offer',nationality:0,origin:0})
 sign(c,0);c.event=false;c.cash=1e5
 return Object.assign(c,o)
}
const won={score:[1,0],goals:0,assists:0,minutes:90,shots:1},lost={...won,score:[0,2]}
test('the dressing room is five different people from the real squad',()=>{
 for(const role of ['Napastnik','Pomocnik','Obrońca']){
  const c=player({role}),m=room38(c),ids=c.world.rosters[c.world.me]
  const people=keys38.map(k=>m.people[k])
  assert.equal(new Set(people.map(p=>p.id)).size,5)
  assert.ok(people.every(p=>ids.includes(p.id)&&p.name===athlete(c,p.id).name))
  assert.equal(m.people.rywal.id,ids[{Napastnik:2,Pomocnik:5,Obrońca:8}[role]])
  const ages=ids.filter(id=>id!==m.people.rywal.id).map(id=>athlete(c,id).age)
  assert.equal(athlete(c,m.people.mlody.id).age,Math.min(...ages))
  assert.equal(athlete(c,m.people.weteran.id).age,Math.max(...ages))
  assert.ok(keys38.every(k=>files.includes(mates38[k].pic)))
 }
})
test('a teammate who leaves is replaced, others keep their bond',()=>{
 const c=player(),m=room38(c),ids=c.world.rosters[c.world.me],gone=m.people.zartownis.id
 m.people.zartownis.tie=88;m.people.kolega.tie=77
 const other=Object.values(c.world.rosters).find(r=>r!==ids)
 const i=ids.indexOf(gone),j=5;[ids[i],other[j]]=[other[j],ids[i]]
 const now=room38(c)
 assert.notEqual(now.people.zartownis.id,gone);assert.equal(now.people.zartownis.tie,50)
 assert.equal(now.people.kolega.tie,77)
 assert.equal(new Set(keys38.map(k=>now.people[k].id)).size,5)
})
test('friends from the old club stay after a transfer and end the open stories',()=>{
 const c=player(),m=room38(c),friend=m.people.kolega.name,old=c.world.me
 m.people.kolega.tie=80
 kin37(c).book.pozyczka={done:1,next:1,due:0,year:0,club:old,id:m.people.kolega.id}
 c.world.me=old===1?2:1;c.world.tenure=0
 assert.notDeepEqual(room38(c).people.kolega.name,friend)
 assert.deepEqual(c.mates38.map(x=>[x.name,x.club]),[[friend,old]])
 c.played=50;pick37(c,won)
 assert.equal(kin37(c).book.pozyczka.next,undefined)
 assert.match(farewell37(c).map(r=>r.join(' ')).join('|'),new RegExp(friend))
 // He waits in the tunnel after a match against his club.
 kin37(c).at38=-9;c.report={unitOpponent:old};c.world.tenure=3
 assert.equal(pick37(c,won),id37('dawny',0))
})
test('an evening goes either to the family or to a teammate',()=>{
 for(let i=0;i<5;i++){
  const c=player({energy:80,morale:50}),before=room38(c).people[keys38[i]].tie
  assert.ok(spend37(c,'room',i))
  assert.equal(room38(c).people[keys38[i]].tie,before+mates38[keys38[i]].way[1])
  assert.ok(used37(c))
  assert.equal(spend37(c,'family',0),false);assert.equal(spend37(c,'room',i),false)
 }
 assert.equal(spend37(player(),'room',7),false)
 assert.equal(spend37(player({energy:0}),'room',4),false)
})
test('rules of a close dressing room work once per match and stay in bounds',()=>{
 const c=player({energy:50,morale:50}),m=room38(c)
 c.ties=[50,50,50,0,0];for(const k of keys38)m.people[k].tie=70
 roundRoom38(c,{...lost,rating:5})
 assert.equal(c.morale,54);assert.equal(c.energy,51)
 roundRoom38(c,{...won,assists:1,rating:8})
 assert.deepEqual(c.ties.slice(0,3),[50,51,51])
 for(const k of keys38)m.people[k].tie=100;c.morale=c.energy=100;c.ties=[100,100,100,0,0]
 roundRoom38(c,{...won,assists:2,goals:3})
 assert.ok([c.morale,c.energy,...c.ties,...keys38.map(k=>m.people[k].tie)].every(x=>x<=100))
 // Without contact even a friend becomes just a colleague.
 const d=player();room38(d);for(let i=0;i<200;i++){d.played++;roundRoom38(d,{...won,goals:1})}
 assert.ok(keys38.every(k=>room38(d).people[k].tie>=20&&room38(d).people[k].tie<=40),JSON.stringify(room38(d).people))
})
test('every dressing room scene names real people and moves the right bond',()=>{
 for(const key of Object.keys(chains38))chains38[key].lines.forEach((_,j)=>{
  for(const i of [0,1]){
   const c=player({age:25,story:id37(key,j)}),html=storyPanel(c)
   assert.doesNotMatch(html,/[{}]|undefined|NaN/)
   const effects=scene37(c.story).line[3+i*2],before=Object.fromEntries(keys38.map(k=>[k,room38(c).people[k].tie]))
   assert.ok(chooseStory(c,i))
   for(const k of keys38)assert.equal(room38(c).people[k].tie-before[k],effects[mates38[k].code]||0,key+j)
   assert.equal(kin37(c).album.length,0)
  }
 })
})
test('the bet over boots is settled by the next match',()=>{
 for(const goals of [0,1]){
  const c=player({energy:60}),m=room38(c);c.ties[1]=50
  c.story=id37('zaklad',0);chooseStory(c,0)
  assert.ok(m.bet);const tie=m.people.zartownis.tie
  roundRoom38(c,{...won,goals})
  assert.equal(m.bet,undefined)
  assert.equal(c.ties[1],goals?55:50);assert.equal(c.energy,goals?60:57);assert.ok(m.people.zartownis.tie>tie)
 }
})
test('interviews: four different attitudes, a photo and a gain for each answer',()=>{
 assert.ok(scenes38.length>=32)
 for(const story of scenes38){
  const list=talk38(story[0])
  assert.equal(choices38(story),4)
  assert.equal(new Set(list.map(a=>a.tone)).size,4,story[1]);assert.equal(new Set(list.map(a=>a.text)).size,4)
  for(const a of list){assert.ok(tones38[a.tone],a.tone);assert.ok(Object.values(a.effects).reduce((x,y)=>x+y,0)>=2,story[1])}
  for(let i=0;i<4;i++){
   const c=player({story:story[0],morale:50});c.ties=[50,50,50,50,50]
   const html=storyPanel(c);assert.ok(html.includes('choice3')&&!html.includes('choice4'))
   assert.doesNotMatch(html,/[{}]|undefined|NaN/)
   assert.equal(chooseStory(c,4),false);assert.ok(chooseStory(c,i));assert.equal(chooseStory(c,i),false)
   assert.equal(c.voice38.said.at(-1).text,list[i].text)
   for(const [code,n] of Object.entries(list[i].effects)){const j='TDKPS'.indexOf(code);if(j>=0)assert.equal(c.ties[j],50+n)}
  }
 }
})
test('the reporter picks the moment, waits seven matches and never repeats in a season',()=>{
 const c=player({played:20}),ids=[]
 c.voice38={at:0,medals:0,tones:{},said:[],seen:{},total:0}
 for(let i=0;i<60;i++){
  c.played++;const id=pickVoice38(c,i%2?lost:{...won,goals:2,score:[3,0]})
  if(id)ids.push([c.played,id])
 }
 assert.ok(ids.length>=6)
 assert.ok(ids.every(([n],i)=>!i||n-ids[i-1][0]>=7))
 assert.equal(new Set(ids.map(x=>x[1])).size,ids.length)
 assert.equal(moments38[Math.floor((ids[0][1]-6000)/10)],'gwiazda')
 // A medal always comes first.
 const d=player({played:20});d.voice38={at:0,medals:0,tones:{},said:[],seen:{},total:0};d.world.medals=1;d.world.end=true
 assert.equal(moments38[Math.floor((pickVoice38(d,lost)-6000)/10)],'trofeum')
})
test('attitudes build one image, opposite ones wash it out, the reporter remembers',()=>{
 const c=player(),say=tone=>{const s=scenes38.find(s=>talk38(s[0]).some(a=>a.tone===tone));c.story=s[0];const i=talk38(s[0]).findIndex(a=>a.tone===tone);assert.ok(chooseStory(c,i));return s[0]}
 assert.equal(image38(c),undefined)
 say('pokora');say('pokora');assert.equal(image38(c),undefined);const id=say('pokora')
 assert.equal(image38(c).image,'Skromny')
 c.story=id;assert.match(storyPanel(c),/Ostatnio w takiej chwili/);c.story=undefined
 for(let i=0;i<4;i++)say('pewnosc')
 assert.equal(image38(c).image,'Pewny siebie');assert.deepEqual(c.voice38.images,['pokora','pewnosc'])
 const k=c.ties[2]=50;roundVoice38(c,{...won,goals:1});assert.equal(c.ties[2],k+2)
 roundVoice38(c,won);assert.equal(c.ties[2],k+1)
})
test('a promise from an interview is settled in the next match',()=>{
 const find=claim=>{for(const s of scenes38){const i=talk38(s[0]).findIndex(a=>a.claim?.[0]===claim);if(i>=0)return [s[0],i]}}
 for(const claim of ['gol','wygrana'])for(const kept of [true,false]){
  const c=player({morale:50}),[id,i]=find(claim);c.story=id
  assert.match(storyPanel(c),/Obietnica · /)
  chooseStory(c,i);c.voice38.tones={};c.ties[2]=50;c.morale=50
  roundVoice38(c,claim==='gol'?{...lost,goals:+kept}:kept?won:lost)
  assert.equal(c.ties[2],kept?56:45);assert.equal(c.morale,kept?54:50);assert.equal(c.voice38.claim,undefined)
 }
})
test('derbies are symmetric and only between clubs that exist',()=>{
 let pairs=0
 for(let a=0;a<teamData.length;a++){
  assert.equal(derby38(a,a),false)
  for(let b=a+1;b<teamData.length;b++)if(derby38(a,b)){pairs++;assert.ok(derby38(b,a));assert.equal(teamData[a][3],teamData[b][3])}
 }
 assert.ok(pairs>=20,String(pairs))
 const c=player();stake38(c)
})
test('a season of reports mixes family, dressing room and interviews without a deadlock',()=>{
 const count={v:0,room:0,home:0,other:0}
 let seed=77;const rnd=()=>(seed=seed*48271%2147483647)/2147483647
 for(let n=0;n<4;n++){
  const c=player({cash:500});c.number=n
  for(let i=1;i<=180;i++){
   c.played=i;c.season=1+Math.floor(i/45);c.age=15+c.season;c.week=i%45;c.world.tenure=i;c.energy=80
   const r={seed:i*31+n,score:rnd()<.5?[2,1]:[0,1],goals:rnd()<.4?1+(rnd()<.3):0,assists:0,shots:4,minutes:90,rating:6}
   round37(c,r,{form:c.form,ties:[...c.ties]});roundRoom38(c,r);roundVoice38(c,r);c.story=undefined;storyRound(c,r)
   if(c.story==null)continue
   const id=c.story
   count[id>=6000?'v':id>=5000?chains37[scene37(id).key].room?'room':'home':'other']++
   assert.doesNotMatch(storyPanel(c),/[{}]|undefined|NaN/)
   assert.ok([0,1,2,3].some(k=>chooseStory(c,k)),String(id))
  }
  assert.ok(badges(c).every(b=>b.id))
 }
 console.log(JSON.stringify(count))
 assert.ok(count.v>=40&&count.room>=20&&count.home>=20&&count.other>=60,JSON.stringify(count))
})
