import test from 'node:test'
import assert from 'node:assert/strict'
import {rookie,sign,settle,setup,resume} from './career.mjs'
import {upcoming} from './world.mjs'
import {stake38,stakes38} from './stakes38.mjs'
import {joys39,joy39,pickJoy39,chosen39,roundJoy39,signature39,picks96} from './joy39.mjs'
import {speeches39,speak39,spoken39,decider39,roundStage39} from './stage39.mjs'
import {kin37} from './kin37.mjs'
import {chooseStory} from './stories.mjs'
import {photoNames} from './bundle.mjs'
const files=photoNames()
const player=(o={})=>{
 const c=Object.assign(rookie('Jan Lis','Napastnik',9),{trial:4,stage:'offer',nationality:0,origin:0})
 sign(c,0);c.event=false;c.cash=500
 return Object.assign(c,o)
}
const league={home:true,t:{kind:'league'}},away={...league,home:false}
const goal={score:[2,0],goals:1,assists:0},none={score:[0,0],goals:0,assists:0}
test('eight celebrations, each with a photo and its own way to earn it',()=>{
 assert.equal(joys39.length,8)
 assert.equal(new Set(joys39.map(x=>x.need)).size,8)
 for(const x of joys39)assert.ok(files.includes(x.id),x.id)
 const c=player();c.ties=[50,50,50,0,0];kin37(c).family=50
 assert.deepEqual(joy39(c).open,['slizg'])
 assert.equal(pickJoy39(c,1),false)
 const rows=[['taniec',()=>c.ties[1]=65],['serce',()=>kin37(c).family=70],['skrzyzowane',()=>c.bestGoals=3],['skok-w-trybuny',()=>c.ties[2]=75],['salto',()=>c.goals=50],['kolyska',()=>kin37(c).kid={name:'Zosia'}]]
 for(const [id,earn] of rows){assert.ok(!joy39(c).open.includes(id),id);earn();assert.ok(joy39(c).open.includes(id),id)}
 roundJoy39(c,goal,league);assert.ok(!c.joy39.open.includes('cisza'))
 roundJoy39(c,goal,away);assert.ok(c.joy39.open.includes('cisza'))
 // Earned once, kept for good.
 c.ties=[0,0,0,0,0];assert.equal(joy39(c).open.length,8)
 assert.ok(pickJoy39(c,joys39.findIndex(x=>x.id==='cisza')));assert.equal(chosen39(c).id,'cisza')
 // v92: the dance with a corner flag became the dance with the team, also in an old save.
 const old=player();old.joy39={pick:'choragiewka',open:['slizg','choragiewka'],used:{choragiewka:7}}
 assert.equal(joy39(old).pick,'taniec');assert.deepEqual(old.joy39.open,['slizg','taniec']);assert.equal(old.joy39.used.taniec,7);assert.equal(old.joy39.used.choragiewka,undefined)
 c.seed=5;assert.equal(pickJoy39(c,0),false)
})
test('the effect comes once per match and only after a goal',()=>{
 const fresh=id=>{const c=player({morale:50,energy:50,life:{since:1}});c.ties=[50,50,50,50,50];c.joy39={pick:id,open:joys39.map(x=>x.id),used:{}};c.log=[];return c}
 for(const x of joys39){
  const c=fresh(x.id),before=JSON.stringify([c.ties,c.morale,c.energy])
  roundJoy39(c,none,league);assert.equal(JSON.stringify([c.ties,c.morale,c.energy]),before)
  const k=kin37(c).family
  roundJoy39(c,{...goal,goals:3},league)
  assert.ok(JSON.stringify([c.ties,c.morale,c.energy])!==before||kin37(c).family>k,x.id)
  assert.equal(c.joy39.used[x.id],1)
  assert.ok(c.ties.every((n,i)=>Math.abs(n-50)<=4))
 }
 const c=fresh('cisza');roundJoy39(c,goal,away);assert.equal(c.ties[2],53)
 roundJoy39(c,goal,league);assert.equal(c.ties[2],51)
})
test('v96: no celebration brings a card, also after many jumps into the stands',()=>{
 for(const x of joys39){
  const c=player();c.ties=[50,50,50,0,0];c.joy39={pick:x.id,open:joys39.map(x=>x.id),used:{}};c.health={bans:{},yellow:2};c.log=[]
  for(let i=0;i<9;i++)roundJoy39(c,goal,league)
  assert.equal(c.health.yellow,2,x.id);assert.deepEqual(c.health.bans,{});assert.ok(!c.log.some(s=>/kartk/i.test(s)));assert.doesNotMatch(x.gain,/kartk/i)
 }
 const c=player();c.ties=[50,50,50,0,0];c.joy39={pick:'skok-w-trybuny',open:['skok-w-trybuny'],used:{}};c.log=[];roundJoy39(c,goal,league);assert.equal(c.ties[2],54)
})
test('a repeated celebration becomes a signature',()=>{
 const c=player();c.ties=[50,50,50,0,0];c.log=[];c.joy39={pick:'slizg',open:['slizg'],used:{slizg:signature39-1}}
 roundJoy39(c,goal,league);assert.equal(c.ties[2],51);assert.ok(c.log.some(s=>s.startsWith('Znak firmowy')))
 roundJoy39(c,goal,league);assert.equal(c.ties[2],53)
})
test('in a derby every relation moves twice, for better and for worse',()=>{
 const c=player();c.log=[];c.ties=[55,48,60,10,10]
 roundStage39(c,goal,{kind:'derby',title:'Derby',pic:'derby'},{ties:[50,50,50,10,10]})
 assert.deepEqual(c.ties,[60,46,70,10,10])
 c.ties=[99,2,50,0,0];roundStage39(c,goal,{kind:'klasyk',title:'Klasyk'},{ties:[90,10,50,0,0]})
 assert.deepEqual(c.ties.slice(0,3),[100,0,50])
 roundStage39(c,goal,{kind:'szczyt',title:'x'},{ties:[0,0,0,0,0]});assert.deepEqual(c.ties.slice(0,3),[100,0,50])
 assert.deepEqual(c.stakes39.derby,{played:1,won:1})
})
test('the speech is settled by the result of this one match',()=>{
 const stake={kind:'final',title:'Finał'}
 for(const [i,score,ties,morale] of [[0,[1,0],[50,50,56],50],[0,[0,1],[50,50,47],50],[0,[1,1],[50,50,50],50],[1,[1,0],[50,56,50],50],[1,[0,1],[50,47,50],50],[2,[0,1],[50,50,50],54]]){
  const c=player({morale:50,played:9});c.log=[];c.ties=[50,50,50,0,0];c.speech39={i,at:8}
  roundStage39(c,{...none,score},stake,{ties:[50,50,50]})
  assert.deepEqual(c.ties.slice(0,3),ties);assert.equal(c.morale,morale);assert.equal(c.speech39,undefined)
 }
 const c=player();assert.equal(speak39(c,9),false)
 if(!decider39(stake38(c)))assert.equal(speak39(c,0),false)
 assert.equal(speeches39.length,3)
})
test('seasons with stakes: full grounds, headlines, decisions and a clean save',()=>{
 const seen={},open=new Set();let seed=11,spoke=0
 const rnd=()=>(seed=seed*48271%2147483647)/2147483647
 for(let n=0;n<2;n++){
  let c=player({ability:[40,40,40,40,40]})
  for(let k=1;k<420&&c.stage==='hub';k++){
   c.seed=undefined;const f=upcoming(c),stake=stake38(c,f)
   if(stake){
    seen[stake.kind]=(seen[stake.kind]||0)+1
    assert.ok(files.includes(stake.pic)&&stake.title&&stake.text)
    const cfg=setup({...c,seed:k});assert.equal(cfg.stake39.title,stake.title);assert.equal(cfg.tifo39.length,2)
    if(cfg.capacity)assert.ok(cfg.attendance>=cfg.capacity*.94&&cfg.attendance<=cfg.capacity)
    if(speak39(c,k%3)){spoke++;assert.equal(spoken39(c),k%3)}
   }else assert.equal(setup({...c,seed:k}).stake39,undefined)
   pickJoy39(c,k%9);c.seed=k
   const g=rnd()<.5?1+(rnd()<.3):0,a=g+(rnd()<.4?1:0),b=rnd()<.5?Math.floor(rnd()*3):0
   assert.ok(settle(c,{seed:k,success:3,goals:g,assists:0,score:[a,b],rating:7,energyUsed:20,shots:4,minutes:90}))
   assert.equal(c.report.stake39?.kind,stake?.kind);if(stake)assert.ok(c.report.stake39.verdict)
   assert.ok(c.ties.every(x=>x>=0&&x<=100)&&!c.log.some(s=>/undefined|NaN/.test(s)),c.log.join('|'))
   if(c.story!=null)[0,1].some(i=>chooseStory(c,i))
   if(k%40===0)c=JSON.parse(JSON.stringify(c))
   resume(c)
  }
  for(const id of c.joy39.open)open.add(id)
 }
 assert.ok(Object.keys(seen).length>=5,JSON.stringify(seen));assert.ok(spoke>=5);assert.ok(open.size>=6,[...open].join())
 assert.ok(Object.keys(seen).every(k=>stakes38.includes(k)))
})

test('v96: one celebration for the home ground and one for the road',()=>{
 const c={seed:null,ties:[50,50,50,50,50],morale:50,energy:50,goals:0,log:[],joy39:{pick:'slizg',open:joys39.map(x=>x.id),used:{}}}
 const at=id=>joys39.findIndex(x=>x.id===id)
 // A career from before has one celebration: it is the one for both.
 assert.deepEqual(picks96(c),{home:'slizg',away:'slizg'});assert.equal(chosen39(c,'away').id,'slizg')
 assert.ok(pickJoy39(c,at('cisza'),'away'));assert.deepEqual(picks96(c),{home:'slizg',away:'cisza'})
 assert.ok(pickJoy39(c,at('salto'),'home'));assert.deepEqual(picks96(c),{home:'salto',away:'cisza'},'the road keeps its own')
 assert.deepEqual(['home','away','neutral',undefined].map(g=>chosen39(c,g).id),['salto','cisza','salto','salto'],'a neutral ground is the home choice')
 // The match takes the one for its ground and counts it for the signature.
 const play=game=>{const d=structuredClone(c);roundJoy39(d,{goals:1,score:[1,0]},game);return d}
 const home=play({home:true}),away=play({home:false}),final=play({home:false,neutral88:true})
 assert.deepEqual([home.joy39.used,away.joy39.used,final.joy39.used],[{salto:1},{cisza:1},{salto:1}])
 assert.equal(away.ties[2],53);assert.equal(home.ties[2],53);assert.equal(home.energy,47)
 // Without a side both change, as the bot and older code expect; a closed one is refused.
 assert.ok(pickJoy39(c,at('taniec')));assert.deepEqual(picks96(c),{home:'taniec',away:'taniec'})
 c.joy39.open=['slizg'];assert.equal(pickJoy39(c,at('salto'),'away'),false)
 // The flag dance of old saves becomes the team dance on the road as well.
 const old={seed:null,ties:[50,50,50,50,50],log:[],joy39:{pick:'slizg',away:'choragiewka',open:['slizg','choragiewka'],used:{}}}
 assert.deepEqual(picks96(old),{home:'slizg',away:'taniec'})
})
