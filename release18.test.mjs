import test from 'node:test'
import assert from 'node:assert/strict'
import {create,act,update} from './game.mjs'
import {climate,skyCell} from './weather.mjs'
test('low corner penalties can be saved on a correct dive',()=>{
 for(const power of [.7,1]){
  const goals=[0,0],shots=[0,0]
  for(let seed=0;seed<100;seed++){
   const s=create(8)
   s.seed=seed
   act(s,{kind:'shot',angle:.29,power,lift:0})
   const correct=Number(s.penaltyGuess.side===1)
   for(let j=0;j<125;j++)update(s,1/120)
   shots[correct]++
   goals[correct]+=s.score[0]
  }
  assert.ok(goals[1]>0&&goals[1]/shots[1]<.8)
  assert.ok(goals[0]/shots[0]>goals[1]/shots[1])
 }
})
test('all four stadium rows follow the same weather fronts',()=>{
 for(const cfg of [{venue:'village'},{venue:'town'},{venue:'stadium'},{theme:'cup'}]){
  const scenes=new Set()
  for(let seed=0;seed<200;seed++){
   const w=climate(seed,1)
   assert.deepEqual(w,climate(seed,1))
   scenes.add(skyCell(w,cfg))
  }
  assert.equal(scenes.size,4)
 }
})
