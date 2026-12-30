import test from 'node:test'
import assert from 'node:assert/strict'
import fs from 'node:fs'
import {reaction88} from './game.mjs'
import {pose as bodyPose} from './player2d.mjs'
import {stage89,frame89,aside89,joyStart89,banner90,netTime90,reel90} from './stage89.mjs'
const hero={x:4,y:17,team:'home'},mate={x:-9,y:9,team:'home'},rival={x:4.4,y:18.5,team:'away'},keeper={x:4.1,y:18,team:'keeper'}
const scene=more=>({hero,last:hero,time:10,phase:'flight',players:[hero,mate,rival],...more})
test('v89 the camera waits for the ball in the net, then finds the scorer',()=>{
  const goal=t=>stage89(scene({finish:'Gol!',goalTime:10-t}))
  assert.equal(goal(.1),null)
  assert.equal(goal(netTime90),null) // the replay may show every recorded moment without him
  assert.ok(joyStart89<.5&&joyStart89>.3)
  // The banner comes while the camera is on its way, long before the action is over (1.15 s).
  assert.ok(goal(banner90).ease<.1&&banner90<.5)
  let last=0
  for(let t=.32;t<2.3;t+=.02){const g=goal(t);assert.ok(g.ease>=last);last=g.ease;assert.equal(g.who,hero)}
  assert.equal(last,1)
  assert.equal(stage89(scene({finish:'Gol!',enemyShot:true,goalTime:8})),null)
  assert.equal(stage89(scene({finish:'Gol!',goalTime:8,practice:1})),null)
})
test('v90 the camera goes to whoever scored, after your pass too',()=>{
  assert.equal(stage89(scene({finish:'Gol!',goalTime:8,last:mate})).who,mate)
  assert.equal(stage89(scene({finish:'Asysta!',assist:true,goalTime:8,last:mate})).who,mate)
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
test('v90 once he has celebrated, nothing of it comes back',()=>{
  assert.equal(stage89(scene({finish:'Gol!',goalTime:8,told90:true})),null)
  assert.equal(stage89(scene({phase:'end',reaction88:'miss',whistle88:9,told90:true})),null)
})
test('v89 the picture never shows anything outside the drawn pitch',()=>{
  for(const [w,h] of [[320,568],[390,844],[430,932],[744,1133],[1366,1024],[844,390]])for(let i=0;i<400;i++){
    const now={x:w*((i*.618)%1.3-.15),y:h*((i*.414)%1.2-.1),tall:30+i%60},lift={scale:1+i%7*.2,down:(i%3)*20}
    const start={x:-(i%5)*9+lift.scale*now.x,y:lift.down+lift.scale*now.y,tall:lift.scale*now.tall,down:lift.down}
    const s={size:.35,feet:.77,after:i%4,ease:1},f=frame89(s,start,now,w,h)
    assert.ok(f.x<=1e-9&&f.y<=1e-9&&f.x+f.scale*w>=w-1e-6&&f.y+f.scale*h>=h-1e-6)
  }
})
test('v90 he leads the camera: a straight line to the middle, growing evenly, whatever the camera of the match does',()=>{
  const w=390,h=844,start={x:304,y:502,tall:112,down:0},s={size:.35,feet:.77,after:0}
  let was=null
  for(let k=0;k<=1.0001;k+=.02){
    // the match pans and zooms on its own in the meantime
    const own=Math.sin(Math.PI*Math.min(1,k)),now={x:260-65*k+12*own,y:430-60*k,tall:80+10*k-6*own},f=frame89({...s,ease:k},start,now,w,h)
    const seen={x:f.x+f.scale*now.x,y:f.y+f.scale*now.y,tall:f.scale*now.tall}
    if(k===0){assert.ok(Math.abs(seen.x-start.x)<1e-6&&Math.abs(seen.y-start.y)<1e-6&&Math.abs(seen.tall-start.tall)<1e-6)}
    else{
      assert.ok(seen.x<=was.x+1e-6&&seen.tall>=was.tall*.995,'k '+k.toFixed(2)+' '+JSON.stringify([was,seen]))
      assert.ok(Math.hypot(seen.x-was.x,seen.y-was.y)<14&&seen.tall/was.tall<1.05)
    }
    was=seen
  }
  assert.ok(Math.abs(was.x-w/2)<2&&Math.abs(was.y-h*.77)<2&&Math.abs(was.tall-h*.35)<2)
})
test('v89 whoever stands in front steps aside, the keeper and the hero do not',()=>{
  const s={who:hero,ease:1}
  assert.ok(Math.abs(rival.x+aside89(s,rival)-hero.x)>=2.59)
  assert.equal(aside89({...s,ease:0},rival),0)
  assert.equal(aside89(s,hero),0);assert.equal(aside89(s,keeper),0);assert.equal(aside89(null,rival),0)
  assert.equal(aside89(s,{x:4,y:10,team:'away'}),0)
  // Nobody disappears from the background: the owner wants the picture as it happened.
  for(let y=1;y<=16;y++)assert.equal(aside89(s,{x:3.6,y,team:'away'}),0)
  // His last steps carry him across: he stays on the side he went to.
  const runner={x:3.9,y:18,team:'away'};let was=null
  for(let k=0;k<40;k++){runner.x+=.05;const x=runner.x+aside89(s,runner);if(was!=null)assert.ok(Math.abs(x-was)<.06,k+' '+x+' '+was);was=x}
})
test('v90 the replay knows every moment between two recorded frames',()=>{
  const frame=(t,x,more={})=>({now:1000+t,camera:{offset:x/2,focus:.1*x},poses:[[3.1-(x>=1?6.2:0),{phase:x,vx:1,vy:x}],[null,null]],
    state:{time:t/1000,elapsed:t/1000,phase:'flight',ball:{x,y:20-x,z:.1*x,inNet:x>2,touch:null},players:[{x:x*2,y:5,team:'home',number:9},{x:-1,y:1,team:'keeper',dive:{t:x}}],...more}})
  const list=[0,1,2,3].map(i=>frame(i*16,i)),reel=reel90(list)
  assert.equal(reel.from,1000);assert.equal(reel.to,1048)
  let was=-1,steps=[]
  for(let t=995;t<=1060;t+=2.6){
    const f=reel.at(t),b=f.state.ball;assert.ok(b.x>=was-1e-9);steps.push(b.x-was);was=b.x
    assert.ok(Math.abs(b.y-(20-b.x))<1e-9&&Math.abs(f.state.players[0].x-2*b.x)<1e-9&&Math.abs(f.camera.offset-b.x/2)<1e-9)
    assert.ok(Math.abs(f.state.players[1].dive.t-b.x)<1e-9&&f.state.players[0].number===9)
  }
  assert.equal(was,3)
  // no picture stands still while the ball flies
  assert.ok(steps.slice(3,20).filter(d=>d<.05).length===0,steps.map(d=>d.toFixed(2)).join())
  // the face turns the short way round and does not spin
  assert.ok(Math.abs(Math.abs(reel.at(1008).poses[0][0])-Math.PI)<.1)
  // going back (a second look at the same goal) gives the same picture
  assert.ok(Math.abs(reel90(list).at(1024).state.ball.x-1.5)<1e-9)
})
test('v90 the order after a goal: the banner, the replay to the net, the match; the pitch is never frozen',()=>{
  const main=fs.readFileSync(new URL('./main.mjs',import.meta.url),'utf8'),view=fs.readFileSync(new URL('./view.mjs',import.meta.url),'utf8')
  assert.match(main,/state\.elapsed>netTime90/)
  assert.match(main,/state\.time-state\.goalTime>=banner90\)showJoy39\(\)/)
  assert.match(main,/function endReplay\(\)\{[^}]*advance\(\)/)
  assert.doesNotMatch(main,/frame\.near|after=2\.1/)
  assert.doesNotMatch(view,/recorded\.near/)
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
