import test from 'node:test'
import assert from 'node:assert/strict'
import fs from 'node:fs'
import {reaction88} from './game.mjs'
import {pose as bodyPose} from './player2d.mjs'
import {stage89,frame89,aside89,near89,joyStart89} from './stage89.mjs'
const hero={x:4,y:17,team:'home'},mate={x:-9,y:9,team:'home'},rival={x:4.4,y:18.5,team:'away'},keeper={x:4.1,y:18,team:'keeper'}
const scene=more=>({hero,last:hero,time:10,phase:'flight',players:[hero,mate,rival],...more})
test('v89 the camera waits for the ball in the net, then finds the scorer',()=>{
  const goal=t=>stage89(scene({finish:'Gol!',goalTime:10-t}))
  assert.equal(goal(.3),null)
  assert.equal(goal(.5),null)
  assert.ok(joyStart89<.5&&joyStart89>.3)
  let last=0
  for(let t=.51;t<2.3;t+=.02){const g=goal(t);assert.ok(g.ease>=last);last=g.ease;assert.equal(g.who,hero)}
  assert.equal(last,1)
  assert.equal(stage89(scene({finish:'Gol!',enemyShot:true,goalTime:8})),null)
  assert.equal(stage89(scene({finish:'Gol!',goalTime:8,practice:1})),null)
})
test('v89 a goal of a partner shows him, an assist shows you',()=>{
  assert.equal(stage89(scene({finish:'Gol!',goalTime:8,last:mate})).who,mate)
  assert.equal(stage89(scene({finish:'Asysta!',assist:true,goalTime:8,last:mate})).who,hero)
  assert.equal(stage89(scene({finish:'Gol!',goalTime:8,last:rival})).who,hero)
})
test('v89 a miss, a tired moment and an injury have their own picture, nothing else has',()=>{
  for(const kind of ['miss','tired','hurt']){
    const s=scene({phase:'end',reaction88:kind,whistle88:9})
    assert.equal(stage89(s).kind,kind);assert.equal(stage89(s).ease,1)
    assert.equal(stage89({...s,phase:'out'}),null)
    assert.equal(stage89({...s,whistle88:10}),null)
  }
  assert.equal(stage89(scene({phase:'end',reaction88:null,whistle88:9})),null)
})
test('v89 the picture never shows anything outside the drawn pitch',()=>{
  for(const [w,h] of [[320,568],[390,844],[430,932],[744,1133],[1366,1024]])for(let i=0;i<400;i++){
    const feet=[w*((i*.618)%1.3-.15),h*((i*.414)%1.2-.1)],from={scale:1+i%7*.2,x:0-(i%5)*9,y:(i%3)*20}
    const s={size:.35,feet:.77,after:i%4,ease:1},f=frame89(s,from,feet,30+i%60,w,h)
    assert.ok(f.x<=1e-9&&f.y<=1e-9&&f.x+f.scale*w>=w-1e-6&&f.y+f.scale*h>=h-1e-6)
    const start=frame89({...s,ease:0},from,feet,60,w,h)
    assert.deepEqual([start.scale,start.x,start.y],[from.scale,from.x,from.y])
  }
})
test('v89 whoever stands in front steps aside, the keeper and the hero do not',()=>{
  const s={who:hero,ease:1}
  assert.ok(Math.abs(rival.x+aside89(s,rival)-hero.x)>=2.59)
  assert.equal(aside89({...s,ease:0},rival),0)
  assert.equal(aside89(s,hero),0);assert.equal(aside89(s,keeper),0);assert.equal(aside89(null,rival),0)
  assert.equal(aside89(s,{x:4,y:10,team:'away'}),0)
})
test('v89 the replay is close until the contact and wide soon after it',()=>{
  assert.equal(near89(900,1000),1);assert.equal(near89(1000,1000),1);assert.equal(near89(1480,1000),0)
})
test('v89 a goal is celebrated even when the action ended with an injury',()=>{
  const s={phase:'end',finish:'Gol!'}
  assert.equal(reaction88(s,true,.9),null)
  assert.equal(reaction88({...s,enemyShot:true},true,.9),'hurt')
  assert.equal(reaction88({phase:'end'},true,.2),'hurt')
})
test('v89 every celebration starts and ends on the ground, without a jump to the side',()=>{
  for(const id of ['slizg','taniec','serce','cisza','skrzyzowane','skok-w-trybuny','salto','kolyska','choragiewka']){
    let last
    for(let t=0;t<=2.6;t+=1/60){
      const b=bodyPose(id,t,{yaw:0}),x=b.root[0]
      if(last!=null)assert.ok(Math.abs(x-last)<9,id+' '+t.toFixed(2)+' '+(x-last))
      last=x
    }
    const low=t=>Math.max(...bodyPose(id,t,{yaw:0}).legs.map(l=>bodyPose(id,t,{yaw:0}).root[1]+l.ankle[1]))
    assert.ok(Math.abs(low(2.6)-low(0))<14,id+' lands '+low(2.6)+' '+low(0))
  }
})
// The owner of the game asked for it in these words: the feel of the strike may not change.
test('v89 live the ball leaves in the frame of the contact, as in package 88',()=>{
  const main=fs.readFileSync(new URL('./main.mjs',import.meta.url),'utf8'),view=fs.readFileSync(new URL('./view.mjs',import.meta.url),'utf8')
  assert.match(main,/if\(mark\.age<\.16\)/)
  assert.doesNotMatch(main.replaceAll('swing.state.windup88',''),/windup88/)
  assert.doesNotMatch(view,/state\.windup88\s*=[^=]/)
})
