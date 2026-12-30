// v91: the last steps after a goal. With the ball in the net everybody used to freeze, kept
// his speed and went on with it 1.15 s later: in the middle of a close-up a man in the
// background made one strange step forward.
import test from 'node:test'
import assert from 'node:assert/strict'
import {act,create,update} from './game.mjs'
import {generate,proceed} from './match.mjs'
import {dance91,stage89} from './stage89.mjs'
import {joys39} from './joy39.mjs'

const camera=1.1 // seconds after the goal: the camera has reached the scorer
function after(s,run){
  const from=s.players.map(p=>[p.x,p.y]),was=s.players.map(p=>[p.x,p.y]),last=s.players.map(()=>0),begun=s.time
  for(let f=0;f<240;f++){
    update(s,1/120)
    s.players.forEach((p,i)=>{if(Math.hypot(p.x-was[i][0],p.y-was[i][1])*120>.2)last[i]=s.time-begun;was[i]=[p.x,p.y]})
  }
  run(s,from,last)
}
test('v91 after a goal the players run out their last steps at once and stand before the camera has come',()=>{
  let goals=0,ran=0
  for(let seed=0;seed<24;seed++)for(let s=generate(seed,0),k=0;s&&k<40;k++){
    const i=seed+k
    if(s.phase==='run'){s.playing=true;for(let f=0;f<1200&&s.phase==='run';f++){s.target={x:4*Math.sin(f/90+i),y:14+4*Math.cos(f/70+i)};update(s,1/120)}}
    for(let j=0;j<20&&s.phase!=='end';j++){
      if(s.phase==='aim')assert.ok(act(s,{kind:s.ball.z>1?'header':['shot','pass','shot','shot'][(i+j)%4],angle:j>3?1.4:Math.atan2((i%5-2)*1.3-s.ball.x,s.ball.y),power:.6+(i%5)/12,lift:(i%4)/9,spin:0}))
      for(let f=0;f<2400&&['flight','catch','out'].includes(s.phase)&&s.goalTime==null;f++)update(s,1/120)
      if(s.goalTime!=null)break
    }
    if(s.goalTime!=null){
      goals++;const speeds=s.players.map(p=>Math.hypot(p.vx,p.vy))
      after(s,(s,from,last)=>s.players.forEach((p,i)=>{
        if(p.team==='keeper')return
        assert.ok(last[i]<camera-.1,'seed '+seed+', player '+p.number+' still moves '+last[i].toFixed(2)+' s after the goal')
        if(p===s.hero||p===s.last&&p.team==='home')assert.deepEqual([p.x,p.y],from[i],'whoever celebrates stays where he scored')
        else if(speeds[i]>3){ran++;assert.ok(Math.hypot(p.x-from[i][0],p.y-from[i][1])>.4,'nobody stops dead')}
      }))
    }
    s=s.phase==='end'&&proceed(s)
  }
  assert.ok(goals>40&&ran>20,goals+' goals, '+ran+' runners')
})
test('v91 a goal of the rivals: their scorer slows down like everybody else',()=>{
  const s=create(1),rival=s.players.find(p=>p.team==='away')
  for(const p of s.players)if(p.team!=='keeper')Object.assign(p,{x:p.x<0?-25:25})
  Object.assign(rival,{x:4,y:9,vx:2,vy:-5});Object.assign(s.keeper,{x:9,y:1})
  Object.assign(s,{phase:'flight',kind:'shot',elapsed:0,enemyShot:true,last:rival,cooldown:9,passOnly:false,chain:undefined,penalty:undefined})
  Object.assign(s.ball,{x:0,y:4,z:.5,vx:0,vy:-22,vz:1,spin:0})
  for(let f=0;f<120&&s.goalTime==null;f++){Object.assign(rival,{vx:2,vy:-5});update(s,1/120)}
  assert.ok(s.goalTime!=null)
  after(s,(s,from,last)=>{const i=s.players.indexOf(rival);assert.ok(last[i]>.3&&last[i]<camera-.1,'he moves for '+last[i].toFixed(2)+' s')})
})
test('v91 whoever has jumped comes down again: after a header, in a wall, after a goal and after a whistle',()=>{
  for(const end of ['goal','whistle','out','play'])for(const who of ['hero','mate','rival']){
    const s=create(1),p=who==='hero'?s.hero:who==='mate'?s.mates.find(p=>!p.gk):s.defenders[0]
    for(const q of s.players)if(q.team!=='keeper')Object.assign(q,{x:q.x<0?-25:25,y:30})
    Object.assign(s,{phase:'flight',kind:'shot',elapsed:.7,last:s.hero,cooldown:9,passOnly:false,chain:undefined,penalty:undefined,scenario:0})
    Object.assign(s.ball,{x:12,y:25,z:3,vx:0,vy:-9,vz:4,spin:0})
    if(end==='goal'){Object.assign(s.ball,{x:0,y:-.6,z:.5,vx:0,vy:-4,vz:0,inNet:true});s.goalTime=s.time;s.finish='Gol!';s.elapsed=0;s.last=who==='rival'?s.hero:p}
    if(end==='whistle')Object.assign(s,{phase:'end',message:'Koniec akcji'})
    if(end==='out')Object.assign(s,{phase:'out',outTime:0})
    p.jump=.32
    let up=0;for(let f=0;f<60;f++){update(s,1/120);if(p.jump>0)up=f/120}
    assert.equal(p.jump,0,who+' stays in the air: '+end)
    if(who!=='rival')assert.ok(up>.15,'he does not drop like a stone')
  }
})
test('v91 the others land while the hero takes aim, he alone waits in the air for a ball at his head',()=>{
  for(const aiming of [false,true]){
    const s=create(1),mate=s.mates.find(p=>!p.gk),wall=s.defenders.slice(0,3)
    Object.assign(s,{phase:'aim',aiming});Object.assign(s.ball,{z:1.95});s.hero.jump=.25;mate.jump=.32
    for(const d of wall)Object.assign(d,{jump:.45,pressing:aiming})
    const heights=[]
    for(let f=0;f<72;f++){update(s,1/120);heights.push(mate.jump)}
    assert.equal(s.phase,'aim');assert.equal(mate.jump,0);assert.ok(wall.every(d=>d.jump===0));assert.equal(s.hero.jump,.25)
    assert.ok(heights[12]>.15,'he comes down, he does not drop')
  }
})
test('v91 every partner celebrates in his own way, the same goal always the same',()=>{
  const seen={},hero={number:9,team:'home'}
  for(let seed=1;seed<900;seed++)for(const away of [false,true]){
    const mate={number:2+seed%10,team:'home'},s={hero,last:mate,seed:seed*7919,minute:1+seed%90,finish:'Gol!',goalTime:1,time:9,appearance:{joy:'serce',away}}
    const id=dance91(s,mate);seen[id]=(seen[id]||0)+1
    assert.equal(dance91(structuredClone(s),structuredClone(mate)),id)
    assert.ok(id!=='cisza'||away,'nobody hushes his own crowd')
    assert.notEqual(dance91(s,hero),id,'the hero beside him does something else')
    assert.equal(stage89(s).size,['salto','skok-w-trybuny'].includes(id)?.27:.35,'room above his head for a jump')
  }
  assert.deepEqual(Object.keys(seen).sort(),joys39.map(x=>x.id).sort())
  for(const [id,n] of Object.entries(seen))assert.ok(n>40&&n<420,id+' '+n)
  // Partner and minute the same, another goal: another celebration.
  const other=new Set();for(let k=1;k<61;k++){const mate={number:7,team:'home'};other.add(dance91({hero,last:mate,seed:k*7919,minute:30,appearance:{joy:'serce',away:false}},mate))}
  assert.ok(other.size>4,[...other].join())
  // The hero keeps the one chosen in the career, also in a match left in an older package.
  assert.equal(dance91({hero,last:hero,appearance:{joy:'kolyska'}},hero),'kolyska')
  assert.equal(dance91({hero,last:hero},hero),'taniec');assert.equal(dance91({hero,last:hero,assist:true,appearance:{joy:'serce'}},hero),'taniec')
  assert.ok(dance91({hero,last:null},hero))
})
