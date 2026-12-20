import test from 'node:test'
import assert from 'node:assert/strict'
import {impactKey,mixProfile} from './stadiumAudio.mjs'
import {hits19,beds19} from './match19.mjs'
test('11 contacts have audible samples within the first 12 ms',()=>{
 const keys=['glove','catch','kick','soft','longPass','volley','trap','dribble','block','header','tackle']
 for(const k of keys){
  const b=Buffer.from(hits19[k][0],'base64')
  const x=new Int16Array(b.buffer,b.byteOffset,b.length/2)
  assert.ok(x.slice(0,288).some(v=>Math.abs(v)>500),k)
  assert.ok(x.every(v=>Math.abs(v)<31000))
 }
 assert.equal(impactKey({kind:'kick',pass:true,power:.75}),'longPass')
 assert.equal(impactKey({kind:'kick',pass:true,power:.4}),'soft')
 assert.equal(impactKey({kind:'kick',contactKind:'header'}),'header')
 assert.equal(impactKey({kind:'kick',volley:true}),'volley')
 assert.equal(impactKey({kind:'steal'}),'tackle')
})
test('5 stereo beds for different hosts, fewer spectators and rain lower gain',()=>{
 assert.equal(Object.values(beds19).flat().length,5)
 for(const x of Object.values(beds19).flat())assert.equal(Buffer.from(x,'base64').length,1776*240*4)
 const g={venue:'town',attendance:8000}
 assert.equal(mixProfile(g,{}).tier,1)
 assert.equal(mixProfile({...g,theme:'world'},{}).tier,3)
 assert.ok(mixProfile(g,{sky:'rain'}).level<mixProfile(g,{}).level)
 assert.ok(mixProfile({...g,attendance:100},{}).level<mixProfile(g,{}).level)
})
