import test from 'node:test'
import assert from 'node:assert/strict'
import {kick,stepBall,rearPoint,roofPoint} from './physics.mjs'
import {rookie,setup} from './career.mjs'
test('a millimetre either way at either edge of either post',()=>{
 for(const side of [-1,1])for(const x of [3.549,3.551,3.889,3.891])for(let i=0;i<100;i++){
   const b={x:x*side,y:.22+i*.0005,z:.11,vx:0,vy:-35,vz:0,hits:[]}
   const event=stepBall(b,.02)
   assert.equal(b.hits.filter(e=>e.kind==='post').length,Number(x>3.55&&x<3.89))
   if(x===3.549)assert.equal(event,'goal')
   if(x===3.891)assert.equal(event,'miss')
 }
})
test('roof stretches, shares back edge, then settles',()=>{
 const b={x:.5,y:.15,z:2.26,vx:0,vy:-23,vz:4,spin:0,hits:[]}
 let peak=0,goals=0
 for(let i=0;i<150;i++){
   if(stepBall(b,1/120)==='goal')goals++
   peak=Math.max(peak,roofPoint(b,.5,.5)[2])
   assert.deepEqual(roofPoint(b,.5,1),rearPoint(b,.5,2.44))
 }
 assert.ok(peak>2.5)
 assert.equal(goals,1)
 assert.equal(b.hits.filter(e=>e.kind==='roofNet').length,1)
 assert.equal(roofPoint(b,.5,.5)[2],2.44)
 kick(b);assert.equal(b.roofImpact,null)
})
test('ground cord stays pinned and a high hit strains more of the rear panel',()=>{
 const depth=z=>{
   const b={x:0,y:-1.6,z,vx:0,vy:-22,vz:0,spin:0,inNet:true}
   for(let i=0;i<8;i++)stepBall(b,1/120)
   assert.equal(rearPoint(b,0,0)[1],-1.7)
   return -rearPoint(b,0,z+.25)[1]
 }
 assert.ok(depth(1.7)>depth(.11)+.2)
})
test('old difficulty flags no longer change match setup',()=>{
 const p=rookie('Jan','Napastnik',9)
 assert.deepEqual(setup({...p,hard:false}),setup({...p,hard:true}))
})
