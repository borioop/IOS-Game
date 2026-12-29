import { test } from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { runInNewContext } from 'node:vm'

const swift = readFileSync(new URL('./SzatniaApp.swift', import.meta.url), 'utf8')
const script = swift.match(/static let script = """([\s\S]*?)"""/)[1]

function launch(store, asked = []) {
  const window = {
    webkit: {messageHandlers: {save: {postMessage([op,key,value]) {
      if (op === 'write') store.set(key,value)
      else if (op === 'remove') store.delete(key)
      else assert.fail(op)
      return Promise.resolve(true)
    }}}},
    prompt(name, text) {
      assert.equal(name, 'szatnia.storage.v1')
      const [op,key,value] = JSON.parse(text)
      asked.push(op+' '+key)
      if (op === 'read') return JSON.stringify(store.get(key) ?? null)
      if (op === 'write') store.set(key,value)
      else if (op === 'remove') store.delete(key)
      else assert.fail(op)
      return 'null'
    }
  }
  window.top = window
  runInNewContext(script, {window})
  const match = {top:window}
  runInNewContext(script, {window:match})
  assert.equal(match.szatniaStorage,window.szatniaStorage)
  return match.szatniaStorage
}

test('storage protocol shares the same records with the match and survives reload', () => {
  const store = new Map()
  const main = launch(store)
  assert.equal(main.getItem('slot1'),null)
  main.setItem('slot1','Zażółć ⚽\n"test"')
  main.setItem('ot.match.12',JSON.stringify({seed:12,goals:2}))
  const next = launch(store)
  assert.equal(next.getItem('slot1'),'Zażółć ⚽\n"test"')
  assert.deepEqual(JSON.parse(next.getItem('ot.match.12')),{seed:12,goals:2})
  main.removeItem('slot1')
  const third = launch(store)
  assert.equal(third.getItem('slot1'),null)
  assert.ok(third.getItem('ot.match.12'))
})

test('v61: a save never makes the match wait, because waiting stops its sound', () => {
  const store = new Map([['slot1','a']]), asked = []
  const match = launch(store,asked)
  assert.equal(match.getItem('slot1'),'a')
  for (let i = 0; i < 5; i++) {
    match.setItem('ot.match.12','stan '+i)
    assert.equal(match.getItem('ot.match.12'),'stan '+i)
    assert.equal(store.get('ot.match.12'),'stan '+i)
  }
  match.removeItem('ot.match.12')
  assert.equal(match.getItem('ot.match.12'),null)
  assert.equal(match.getItem('slot1'),'a')
  assert.deepEqual(asked,['read slot1'])
})

test('v61: after a failed write the game learns about it and nothing false is shown', async () => {
  const store = new Map([['slot1','stary']])
  let full = true
  const write = (key,value) => { if (full) return false; store.set(key,value); return true }
  const window = {
    webkit: {messageHandlers: {save: {postMessage: ([,key,value]) => write(key,value) ? Promise.resolve(true) : Promise.reject(Error('dysk'))}}},
    prompt(_, text) {
      const [op,key,value] = JSON.parse(text)
      if (op === 'read') return JSON.stringify(store.get(key) ?? null)
      return write(key,value) ? 'null' : null
    }
  }
  window.top = window
  runInNewContext(script,{window})
  const game = window.szatniaStorage
  game.setItem('slot1','nowy')
  await new Promise(done => setTimeout(done))
  // The disk still holds the old save and the game does not pretend otherwise.
  assert.equal(game.getItem('slot1'),'stary')
  assert.throws(()=>game.setItem('slot1','nowy'),/niedostępny/)
  assert.throws(()=>game.sureItem('slot2','pewny'),/niedostępny/)
  full = false
  assert.equal(game.getItem('slot2'),null)
  game.sureItem('slot2','pewny')
  assert.deepEqual([store.get('slot2'),game.getItem('slot2')],['pewny','pewny'])
  game.setItem('slot1','nowy')
  assert.equal(store.get('slot1'),'nowy')
  assert.equal(game.getItem('slot1'),'nowy')
})

test('failed native I/O does not look like a missing slot', () => {
  const window = {prompt:()=>null}
  window.top = window
  runInNewContext(script,{window})
  assert.throws(()=>window.szatniaStorage.getItem('slot1'),/niedostępny/)
  assert.throws(()=>window.szatniaStorage.getItem('slot1'),/niedostępny/)
})
