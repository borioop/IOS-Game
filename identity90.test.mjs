// v90: with the new countries switched off a career is, byte for byte, the one package 88 plays.
// The hashes of whole saves were recorded from package 88 with the same bot, and again in package 92, which took out
// one celebration with its medal, split the threshold of penalties from free kicks and let a banned player train;
// with these three undone the saves were equal to the earlier ones in every other field.
import test from 'node:test'
import assert from 'node:assert/strict'
import {createHash} from 'node:crypto'
globalThis.LANDS90=0
const {load,play}=await import('./bot90.mjs'),g=await load(new URL('.',import.meta.url).pathname)
// v96: recorded once more after the player of the match was fixed (nobody is rated above ten, so the count of
// such awards changed); with that one change undone the saves were equal to the earlier ones in every field.
const kept=[
 ['4175d67d9da3','66c8fa7f8b4f','d691c2aa8220','978daa5edb4e'],
 ['7a55f6430272','61093e5974a5','e113495bbc4e','81113e2a073a'],
 ['29a1f55616c1','c9da5525ce2a','3fa7837065c2','7e25786a7540'],
 ['3ff44c9e4ca9','2fad8bf6a051','32093666b0dd','dcae176b5055'],
 ['8569625e4b9f','500f2d5859c2','378401574d3e','c5d7d3257ca3'],
 ['5e0aca8bd856','fce86d136d7a','a8b73643179b','6fdc80743733']
]
test('v90: the same careers as before when the new countries are switched off',()=>{
 assert.equal(g.hub.lands90?.on90??false,false)
 for(const [origin,marks] of kept.entries()){
  const now=[]
  play(g,{seed:origin*20+1,origin,nationality:origin,seasons:2},(name,c)=>{if(name==='end'||name==='season')now.push(createHash('sha256').update(JSON.stringify(c)).digest('hex').slice(0,12))})
  assert.deepEqual(now,marks,'origin '+origin)
 }
})
