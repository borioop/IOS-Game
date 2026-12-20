import { test } from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { runInNewContext } from 'node:vm'

const swift = readFileSync(new URL('./SzatniaApp.swift', import.meta.url), 'utf8')
const script = swift.match(/static let script = """([\s\S]*?)"""/)[1]

function launch(store) {
  const window = {
    prompt(name, text) {
      assert.equal(name, 'szatnia.storage.v1')
      const [op,key,value] = JSON.parse(text)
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
  assert.equal(next.getItem('slot1'),null)
  assert.ok(next.getItem('ot.match.12'))
})

test('failed native I/O does not look like a missing slot', () => {
  const window = {prompt:()=>null}
  window.top = window
  runInNewContext(script,{window})
  assert.throws(()=>window.szatniaStorage.getItem('slot1'),/niedostępny/)
  assert.throws(()=>window.szatniaStorage.setItem('slot1','a'),/niedostępny/)
})
