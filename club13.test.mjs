import {rookie,sign,arrivals,joinTeam} from './career.mjs'
import test from 'node:test'
import assert from 'node:assert/strict'
test('every arrival survives reload, all three choices apply only once',()=>{
 for(let i=0;i<arrivals.length;i++)for(let j=0;j<3;j++){
   const p=rookie('Jan','Napastnik',11)
   p.stage='offer'
   sign(p,1)
   p.arrival=i
   const c=JSON.parse(JSON.stringify(p))
   joinTeam(c,j)
   assert.equal(c.event,false)
   assert.ok(c.ties[[1,0,2][j]]>p.ties[[1,0,2][j]])
   const before=JSON.stringify(c)
   joinTeam(c,1)
   assert.equal(JSON.stringify(c),before)
 }
})
