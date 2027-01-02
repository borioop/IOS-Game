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
// v96: recorded again after two rule changes, the only ones since the record before: the things of the shop lead
// to their limits more slowly (shop96) and full relations give premiums that a save keeps in b96 (peak96).
// v96, extras 2: recorded again: the report of a match now keeps one more field, miss96 (the type's premium was
// not earned and why). With career.mjs as before, every save was equal to the record above in every field.
const kept=[
 ['8fd5948df35d','61016feddaf0','34175ec075fe','a85ab9669296'],
 ['cedc2f910585','339b30a51953','7eba260af0b3','6d6270b4a459'],
 ['86a9debc5436','3ceaa2d44fdf','e524364aabb7','f08bdbfe6620'],
 ['e3a128a0a3a8','86dea7745064','5e8bfbd4bd9d','1515101567cf'],
 ['1f0adaf88b93','28811de40d46','357913340d2c','97c3622a2916'],
 ['67b033125efe','4d06f817cfd3','712ef9b9de0e','e91495b50e07']
]
test('v90: the same careers as before when the new countries are switched off',()=>{
 assert.equal(g.hub.lands90?.on90??false,false)
 for(const [origin,marks] of kept.entries()){
  const now=[]
  play(g,{seed:origin*20+1,origin,nationality:origin,seasons:2},(name,c)=>{if(name==='end'||name==='season')now.push(createHash('sha256').update(JSON.stringify(c)).digest('hex').slice(0,12))})
  assert.deepEqual(now,marks,'origin '+origin)
 }
})
