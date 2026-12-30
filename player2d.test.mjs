import test from 'node:test'
import assert from 'node:assert/strict'
import {armFront,anchor,fieldBody,keeperBody,pose,moves} from './player2d.mjs'
import {pose as keeperPose,startSave} from './keeper.mjs'
import {joys39} from './joy39.mjs'

test('Rear view keeps both arms under the shirt through every stride, including the yaw wrap',()=>{
  for(const yaw of [Math.PI-.42,Math.PI,Math.PI+.42,-Math.PI,3*Math.PI]){
    for(let i=0;i<120;i++){
      const p=fieldBody(i/60,{yaw,speed:1,phase:i/40})
      for(const {s,shoulder,elbow,hand} of p.arms){
        assert.equal(armFront(yaw,s),0)
        assert.ok(Math.abs(shoulder[0]-p.trunk[0])<22)
        assert.ok((elbow[0]-p.trunk[0])*s<0)
        assert.ok((hand[0]-p.trunk[0])*s<0)
      }
    }
  }
  for(const s of [-1,1]){
    assert.equal(armFront(s*Math.PI/2,s),0)
    assert.equal(armFront(-s*Math.PI/2,s),1)
    assert.equal(armFront(0,s),1)
  }
})
test('Motion follows distance and rejoins the current gait after contact',()=>{
  const opt={speed:.65,phase:.375,yaw:1.6}
  const a=fieldBody(2.199,opt),b=fieldBody(2.201,opt)
  assert.ok(Math.abs(a.lean-b.lean)<.001)
  for(const action of ['pass','drive','curl','loft','volley','header']){
    const p=fieldBody(2.199,opt,action,.40999)
    for(const i of [0,1]){
      const delta=p.arms[i].hand.map((x,j)=>x-a.arms[i].hand[j])
      assert.ok(Math.hypot(...delta)<.001,action)
    }
  }
})
test('Keeper gloves coincide with the physical contacts during dives, parries and catches',()=>{
  for(const type of ['catch','parry','punch','tip','foot'])for(const side of [-1,1])for(const dive of [0,.5,1]){
    const g={x:.25,y:1.15,dive:side*dive,side,landing:.32*dive}
    startSave(g,{x:side*.8,z:1.35,y:1.16},type)
    g.save.age=.15
    const rig={limbs:[]}
    const parts=keeperPose(g,{},rig)
    const project=([x,z])=>[190+x*23,200-z*23*1.22]
    const {base,body}=keeperBody(1,rig,project,.23,type)
    for(const arm of body.arms){
      const target=project(parts.find(p=>p.glove&&p.side===arm.s).from)
      const delta=anchor(body,arm.hand).map((x,i)=>base[i]+x*.23-target[i])
      assert.ok(Math.hypot(...delta)<1e-8)
    }
  }
})
test('Every career celebration has an animation and all joint paths stay finite',()=>{
  assert.deepEqual(joys39.map(j=>j.id).sort(),moves.filter(m=>m.group===3).map(m=>m.id).sort())
  for(const {id,duration} of moves)for(let i=0;i<=120;i++){
    const p=pose(id,duration*i/120,{yaw:i*Math.PI/60})
    for(const limb of [...p.arms,...p.legs])for(const point of Object.values(limb)){
      if(Array.isArray(point))assert.ok(anchor(p,point).every(Number.isFinite),id)
    }
  }
})
test('Frontal sleeves stay behind the chest while the forearms can swing forward',()=>{
  for(const s of [-1,1]){
    assert.equal(armFront(0,s,true),0)
    assert.equal(armFront(0,s),1)
    assert.equal(armFront(-s*Math.PI/2,s,true),1)
    assert.equal(armFront(Math.PI,s,true),0)
    for(const yaw of [-.6,0,.6]){
      let last
      for(let i=0;i<=120;i++){
        const p=fieldBody(i/120,{yaw,phase:i/120,speed:1})
        const arm=p.arms.find(a=>a.s===s)
        assert.ok((arm.elbow[0]-p.trunk[0])*s>19)
        if(last)assert.ok(Math.hypot(...arm.hand.map((x,j)=>x-last[j]))<2)
        last=arm.hand
      }
    }
  }
})
test('On an iPhone a player in a match is shaded without a single colour transition, and the editor keeps them',async()=>{
  const before=[globalThis.strips90,globalThis.Path2D]
  globalThis.strips90=true
  globalThis.Path2D=class{moveTo(){}lineTo(){}closePath(){}}
  try{
    const phone=await import('./player2d.mjs?iphone')
    const count=(id,look)=>{
      const n={fades:0,fills:0,bad:0}
      const c=new Proxy({fills:0},{get:(o,k)=>k in o?o[k]:(...a)=>{
        if(k==='createLinearGradient'){n.fades++;return {addColorStop(){}}}
        if(k==='fill')n.fills++
        if(['moveTo','lineTo','quadraticCurveTo','translate','scale','ellipse'].includes(k)&&!a.every(Number.isFinite))n.bad++
      },set:(o,k,v)=>{if(k==='fillStyle'&&/NaN|undefined/.test(v))n.bad++;o[k]=v;return true}})
      const {duration}=moves.find(m=>m.id===id)
      for(let i=0;i<12;i++)phone.drawPlayer(c,phone.pose(id,duration*i/12,{yaw:i*Math.PI/6}),{shirt:'#286be5',trim:'#ffffff',pants:'#102743',skin:'#b16846',hair:'#1f1923',boots:'#ff3158',...look},'night')
      return n
    }
    for(const id of ['run','drive','slizg','kolyska','hurt','catch'])for(const compact of [0,.5,1])for(const cut of [0,2,3]){
      const n=count(id,{compact,cut})
      assert.equal(n.fades,0,id+' '+compact+' '+cut)
      assert.equal(n.bad,0,id+' '+compact+' '+cut)
      assert.ok(n.fills>200)
    }
    assert.ok(count('idle',{cut:0}).fades>0)
  }finally{[globalThis.strips90,globalThis.Path2D]=before}
})
