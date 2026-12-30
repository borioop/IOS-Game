// v90: with the new countries switched off a career is, byte for byte, the one package 88 plays.
// The hashes of whole saves were recorded from package 88 with the same bot.
import test from 'node:test'
import assert from 'node:assert/strict'
import {createHash} from 'node:crypto'
globalThis.LANDS90=0
const {load,play}=await import('./bot90.mjs'),g=await load(new URL('.',import.meta.url).pathname)
const kept=[
 ['3d9ad7305b42','204c204acebe','8f67cc11a1af','790aa1ea35ca'],
 ['79bfefa722e3','48abfcf82f95','01b0179c9947','5954d5d9357c'],
 ['5c456b8b6b73','bd5719679c2c','5b6480fd1f6c','c727fafddc8f'],
 ['e220e73b63c7','f36306f566b7','09159c2233a1','34f598168c79'],
 ['fe9c331af19d','fe05b69f630e','bb79d135f326','db9242d79bc0'],
 ['964e2121e0c4','71823a5d340c','5ca3787a33df','cd2439b4dd8f']
]
test('v90: the same careers as before when the new countries are switched off',()=>{
 assert.equal(g.hub.lands90?.on90??false,false)
 for(const [origin,marks] of kept.entries()){
  const now=[]
  play(g,{seed:origin*20+1,origin,nationality:origin,seasons:2},(name,c)=>{if(name==='end'||name==='season')now.push(createHash('sha256').update(JSON.stringify(c)).digest('hex').slice(0,12))})
  assert.deepEqual(now,marks,'origin '+origin)
 }
})
