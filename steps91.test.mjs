// v91: the last steps after a goal. With the ball in the net everybody used to freeze, kept
// his speed and went on with it 1.15 s later: in the middle of a close-up a man in the
// background made one strange step forward.
import test from 'node:test'
import assert from 'node:assert/strict'
import {act,create,update} from './game.mjs'
import {generate,proceed} from './match.mjs'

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
