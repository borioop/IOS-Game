import test from 'node:test'
import assert from 'node:assert/strict'
import {cue,createSound} from './sound.mjs'
import {create,act,update} from './game.mjs'

test('kick sounds change with power',()=>{
  const names=[.1,.4,.7,.95].map(power=>cue({kind:'kick',strike:'shot',power}).name)
  assert.deepEqual(names,['kickTap','kickSoft','kickFirm','kickRocket'])
  assert.equal(cue({kind:'kick',strike:'pass',power:.3}).name,'passShort')
  assert.equal(cue({kind:'kick',strike:'pass',power:.8}).name,'passLong')
  assert.equal(cue({kind:'kick',strike:'header',power:.8}).name,'header')
  assert.equal(cue({kind:'kick',strike:'volley',power:.8}).name,'volley')
})

test('every ball contact has its own sound',()=>{
  const kinds=['ground','post','bar','net','sideNet','roofNet','catch','block','steal','trap','dribble','tackle','burst','goal']
  const names=kinds.map(kind=>cue({kind,power:.6}).name)
  assert.equal(new Set(names).size,kinds.length)
  const saves=['parry','tip','punch','foot'].map(save=>cue({kind:'glove',save,power:.6}).name)
  assert.equal(new Set([...names,...saves]).size,kinds.length+saves.length)
  assert.equal(cue({kind:'goal'},{enemy:true}).name,'concede')
  assert.equal(cue({kind:'ground',power:.01}),null)
  assert.equal(cue({kind:'unknown'}),null)
})

test('the engine names each kick so the mixer can voice it',()=>{
  const s=create(0)
  act(s,{kind:'shot',angle:0,power:.9})
  update(s,1/120)
  const kick=s.fx.find(e=>e.kind==='kick')
  assert.equal(cue(kick).name,'kickRocket')
})

test('without Web Audio the mixer stays silent and harmless',()=>{
  const sound=createSound({})
  sound.unlock()
  sound.scene('match')
  sound.fx({kind:'post',power:1})
  sound.crowd(.8)
  sound.heartbeat(true)
  sound.heartbeat(false)
  assert.equal(sound.stats.post,1)
  assert.equal(sound.peak(),0)
})
