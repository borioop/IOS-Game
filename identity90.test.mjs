// v90: with the new countries switched off a career is, byte for byte, the one package 88 plays.
// The hashes of whole saves were recorded from package 88 with the same bot, and again in package 92, which took out
// one celebration with its medal, split the threshold of penalties from free kicks and let a banned player train;
// with these three undone the saves were equal to the earlier ones in every other field.
import test from 'node:test'
import assert from 'node:assert/strict'
import {createHash} from 'node:crypto'
globalThis.LANDS90=0
const {load,play}=await import('./bot90.mjs'),g=await load(new URL('.',import.meta.url).pathname)
const kept=[
 ['3d9ad7305b42','204c204acebe','fd9d263c133e','32a3c78278f2'],
 ['79bfefa722e3','48abfcf82f95','01b0179c9947','5954d5d9357c'],
 ['27ff6b8f6860','0f785bca3b0a','390652e09493','a8a4dc379023'],
 ['209c943d18d8','08d0a0b54f06','4a5980ab6863','c91fcaf97c00'],
 ['fe9c331af19d','fe05b69f630e','bb79d135f326','db9242d79bc0'],
 ['09791cff0bdc','4fdcfb1210e6','371924f3a2c4','996c2590bc98']
]
test('v90: the same careers as before when the new countries are switched off',()=>{
 assert.equal(g.hub.lands90?.on90??false,false)
 for(const [origin,marks] of kept.entries()){
  const now=[]
  play(g,{seed:origin*20+1,origin,nationality:origin,seasons:2},(name,c)=>{if(name==='end'||name==='season')now.push(createHash('sha256').update(JSON.stringify(c)).digest('hex').slice(0,12))})
  assert.deepEqual(now,marks,'origin '+origin)
 }
})
