import { test } from 'node:test'
import assert from 'node:assert/strict'
import { profile, defaults } from './attributes.mjs'

const outputs = { speed:'speed', acceleration:'acceleration', vision:'vision', stamina:'effort', positioning:'reach' }
const kinds = { passing:'pass', dribbling:'dribble', heading:'header' }
for (const attribute of Object.keys(defaults)) {
  test('attribute response: ' + attribute, () => {
    const value = n => profile({
      angle:-.5, pressure:.5, timing:.7, attrs:{ [attribute]:n }
    }, kinds[attribute] ?? 'shot')[outputs[attribute] ?? 'skill']
    const direction = attribute === 'stamina' ? -1 : 1
    assert.ok(direction * (value(1)-value(.5)) > 0)
    assert.ok(direction * (value(.5)-value(0)) > 0)
  })
}
test('poor timing still costs at maximum ability, weak foot does not affect headers', () => {
  const state = { angle:-1, skill:1, attrs:Object.fromEntries(Object.keys(defaults).map(k=>[k,1])) }
  assert.ok(profile({...state,timing:0},'shot').skill < profile(state,'shot').skill)
  assert.equal(profile(state,'header').skill,profile({...state,attrs:{...state.attrs,weakFoot:0}},'header').skill)
})
