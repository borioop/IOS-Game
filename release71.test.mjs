import {pace71} from './pace71.mjs'
import { test } from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync, existsSync } from 'node:fs'
import { runInNewContext } from 'node:vm'
import { names71, droid71, large71 } from './phone71.mjs'
import { review70 } from './fans70.mjs'
import { policyHere71 } from './legal51.mjs'
import { products } from './ios/products.mjs'

const file = path => readFileSync(new URL(path, import.meta.url), 'utf8')
const root = 'android/app/src/main/'
const kotlin = name => file(root + 'java/pl/borioop/onetouch/' + name + '.kt')
const bridge = file(root + 'assets/bridge.js')
const apple = /iCloud|Game Center|App Store|iPhone|iPad|Apple|iOS/

const onAndroid = work => {
  globalThis.otPhone71 = {large: true}
  try { return work() } finally { delete globalThis.otPhone71 }
}

// The page with the phone behind it: the same protocol as in ios/bridge.test.mjs.
function launch(store = new Map(), {haptics = true, broken = {}} = {}) {
  const said = [], events = []
  const world = () => {
    const vars = {}, listeners = {}
    const w = {
      vars, innerWidth: 390,
      Event: class { constructor(type) { this.type = type } },
      addEventListener: (type, f) => (listeners[type] ||= []).push(f),
      dispatchEvent: e => { events.push(e.type); (listeners[e.type] || []).forEach(f => f(e)) },
      requestAnimationFrame: f => f()
    }
    w.document = {defaultView: w, documentElement: {classList: {toggle() {}}, style: {setProperty: (k, v) => vars[k] = v}}, addEventListener: (type, f) => (listeners[type] ||= []).push(f)}
    return w
  }
  const transfer = ([op, key, value]) => {
    if (broken.now) throw Error('disk')
    if (op === 'read') return store.get(key) ?? null
    if (op === 'write') store.set(key, value)
    else store.delete(key)
    return null
  }
  const main = world()
  main.window = main.top = main
  main.OneTouchPhone = {
    start: () => JSON.stringify({haptics, large: false, edges: [40, 24, 390]}),
    ask(id, port, body) {
      said.push([port, JSON.parse(body)])
      queueMicrotask(() => {
        if (port !== 'save') return main.otReply71(id, true, 'on')
        try { transfer(JSON.parse(body)); main.otReply71(id, true, true) } catch { main.otReply71(id, false, 'save') }
      })
    },
    save(parts) {
      said.push(['now', JSON.parse(parts)])
      try { return JSON.stringify({value: transfer(JSON.parse(parts))}) } catch { return JSON.stringify({error: true}) }
    },
    impact: kind => said.push(['impact', kind]), match: on => said.push(['match', on]), drawn: () => said.push(['drawn'])
  }
  runInNewContext(bridge, Object.assign(main, {JSON, Map, Set, Promise, Error, Object, String, Math}))
  const match = world()
  match.window = match
  match.top = main
  runInNewContext(bridge, Object.assign(match, {JSON, Map, Set, Promise, Error, Object, String, Math}))
  return {main, match, said, events, store, broken}
}
const calm = () => new Promise(done => setTimeout(done, 5))

test('v71: the page gets the phone it knows from the iPhone', async () => {
  const {main, match, said} = launch()
  assert.deepEqual(Object.keys(main.webkit.messageHandlers).sort(), ['impact', 'match', 'phone', 'reward', 'save'])
  assert.equal(match.webkit, main.webkit)
  assert.equal(match.szatniaStorage, main.szatniaStorage)
  assert.equal(await main.webkit.messageHandlers.phone.postMessage({do: 'nudge.state'}), 'on')
  match.webkit.messageHandlers.impact.postMessage('net')
  match.webkit.messageHandlers.match.postMessage(true)
  assert.deepEqual(said.slice(-3), [['phone', {do: 'nudge.state'}], ['impact', 'net'], ['match', true]])
  assert.equal('impact' in launch(new Map(), {haptics: false}).main.webkit.messageHandlers, false)
})

test('v71: a save survives the end of the app and never makes the match wait', async () => {
  const store = new Map(), one = launch(store)
  assert.equal(one.main.szatniaStorage.getItem('slot1'), null)
  one.main.szatniaStorage.setItem('slot1', 'Zażółć ⚽\n"test"')
  one.match.szatniaStorage.setItem('ot.match.12', 'stan')
  for (let i = 0; i < 5; i++) one.match.szatniaStorage.setItem('ot.match.12', 'stan ' + i)
  assert.equal(one.main.szatniaStorage.getItem('ot.match.12'), 'stan 4')
  await calm()
  assert.equal(one.said.filter(([port]) => port === 'now').length, 1, 'only the first read may wait')
  const two = launch(store).main.szatniaStorage
  assert.equal(two.getItem('slot1'), 'Zażółć ⚽\n"test"')
  assert.equal(two.getItem('ot.match.12'), 'stan 4')
  two.removeItem('slot1')
  await calm()
  assert.equal(launch(store).main.szatniaStorage.getItem('slot1'), null)
})

test('v71: the game learns that a phone without space saves nothing', async () => {
  const one = launch(), s = one.main.szatniaStorage
  s.setItem('a', '1')
  await calm()
  one.broken.now = true
  s.setItem('a', '2')
  await calm()
  assert.throws(() => s.setItem('a', '3'))
  assert.throws(() => s.sureItem('b', '1'))
  one.broken.now = false
  assert.equal(s.getItem('b'), null)
  s.sureItem('b', '2')
  assert.deepEqual([one.store.get('b'), s.getItem('b')], ['2', '2'], 'a sure write is on the disk at once')
  assert.equal(s.getItem('a'), '1')
  s.setItem('a', '4')
  assert.equal(one.store.get('a'), '4')
  s.setItem('a', '5')
  await calm()
  assert.equal(one.store.get('a'), '5')
})

test('v71: both pages know the cutout and the bar of the system, also after the phone turns', () => {
  const {main, match, events} = launch()
  assert.deepEqual({...main.vars}, {'--sat': '40px', '--sab': '24px'})
  assert.deepEqual({...match.vars}, {'--sat': '40px', '--sab': '24px'})
  main.otEdges71.set(0, 0, 780)
  assert.deepEqual({...match.vars}, {'--sat': '0px', '--sab': '0px'})
  assert.ok(events.includes('resize'), 'the match measures the cutout again')
  // Large letters: the page is narrower than the screen, so its pixels are bigger.
  main.otEdges71.set(40, 20, 780)
  assert.equal(main.vars['--sat'], '20px')
})

test('v71: Android has its own names and never speaks about Apple', () => {
  assert.equal(droid71(), false)
  assert.equal(names71().store, 'App Store')
  assert.match(review70(), /^https:\/\/apps\.apple\.com\//)
  onAndroid(() => {
    assert.equal(droid71(), true)
    assert.equal(large71(), true)
    for (const [key, text] of Object.entries(names71())) assert.doesNotMatch(text, apple, key)
    assert.match(review70(), /^https:\/\/play\.google\.com\/store\/apps\/details\?id=pl\.borioop\.onetouch/)
    assert.doesNotMatch(JSON.stringify(policyHere71()), apple)
    assert.match(JSON.stringify(policyHere71()), /Google Play/)
  })
  assert.doesNotMatch(JSON.stringify(policyHere71()), /Google Play/)
})

test('v71: every question of the page has an answer in the Android app', () => {
  const swift = ['SzatniaApp','Cloud','Center','Nudges','Store'].map(n=>file('ios/'+n+'.swift')).join(''), code = kotlin('Bridge')
  const asked = [...swift.matchAll(/case ("[a-z]+\.[a-z]+"(?:, "[a-z]+\.[a-z]+")*)/g)].flatMap(m => m[1].match(/[a-z]+\.[a-z]+/g))
  assert.ok(asked.length > 14, asked.length)
  for (const name of asked) assert.ok(code.includes('"' + name + '"'), name)
  for (const word of ['watch', 'prepare', 'rest', 'cancel', 'options', 'privacy']) assert.ok(kotlin('Rewards').includes('"' + word + '" ->'), word)
})

test('v71: the shop sells the same four things under names Google accepts', () => {
  const code = kotlin('Shop')
  for (const {id} of products) assert.ok(code.includes('"' + id + '" to "') || id.endsWith('.pro'), id)
  for (const [, name] of code.matchAll(/ to "([^"]+)"/g)) assert.match(name, /^[a-z0-9][a-z0-9_.]*$/)
})

test('v71: the app asks for nothing it does not need', () => {
  const manifest = file(root + 'AndroidManifest.xml')
  const kept = [...manifest.matchAll(/<uses-permission android:name="([^"]+)"( tools:node="remove")?/g)]
  assert.deepEqual(kept.filter(m => !m[2]).map(m => m[1].split('.').pop()).sort(), ['ACCESS_NETWORK_STATE', 'INTERNET', 'POST_NOTIFICATIONS', 'RECEIVE_BOOT_COMPLETED', 'VIBRATE'])
  assert.ok(kept.some(m => m[2] && m[1].endsWith('AD_ID')))
  assert.match(file('android/app/build.gradle.kts'), /applicationId = "pl\.borioop\.onetouch"/)
  // Only the careers travel with the backup of the phone.
  assert.deepEqual([...file(root + 'res/xml/backup.xml').matchAll(/path="([^"]+)"/g)].map(m => m[1]), ['saves/', 'saves/'])
  for (const bad of ['android/upload.jks', 'android/play.json']) assert.equal(existsSync(new URL(bad, import.meta.url)), false)
})

test('v71: Polish and English say the same things', () => {
  const names = path => [...file(root + path).matchAll(/<string name="(\w+)"(?! translatable="false")/g)].map(m => m[1]).sort()
  assert.deepEqual(names('res/values-pl/words.xml'), names('res/values/words.xml'))
})

test('v71: the public policy tells players of both phones what happens to their data', () => {
  for (const path of ['appstore/privacy.html', 'docs/prywatnosc/index.html']) {
    const text = file(path)
    for (const word of ['iPhone i iPad', '· Android', 'Gry Google Play', 'konto iCloud', 'kontem Google']) assert.ok(text.includes(word), path + ': ' + word)
  }
  assert.match(file('docs/en/privacy/index.html'), /iPhone and iPad[^]*· Android/)
})

test('v71: the advert library is started before it is told to keep no identifier of the player', () => {
  const ads = file('android/app/src/main/java/pl/borioop/onetouch/Rewards.kt')
  const begun = ads.indexOf('MobileAds.initialize(host)'), told = ads.indexOf('MobileAds.putPublisherFirstPartyIdEnabled(false)')
  assert.ok(begun > 0 && told > begun)
})

test('v71: a slow phone draws the pitch with fewer dots, a phone that saves its battery does not', () => {
  const play = (pace, gap) => { for (let i = 0; i < 120; i++) pace.seen(gap()); return pace.settle() }
  const quick = pace71()
  for (let i = 0; i < 5; i++) assert.equal(play(quick, () => 16.7), false)
  assert.equal(quick.ratio(), 2)
  // Slow, and every step helps. The next match starts where this one ended.
  const kept = {}, slow = pace71(kept)
  for (let i = 0; i < 6; i++) play(slow, () => 13 * slow.ratio())
  assert.equal(slow.ratio(), 1.6)
  assert.equal(pace71(kept).ratio(), 1.6)
  // Always 30 pictures a second: one attempt, then sharp for good.
  const saver = pace71()
  assert.equal(play(saver, () => 33.4), true)
  assert.equal(play(saver, () => 33.4), true)
  for (let i = 0; i < 5; i++) assert.equal(play(saver, () => 33.4), false)
  assert.equal(saver.ratio(), 2)
  // A few pictures or a long pause say nothing.
  const pause = pace71()
  for (let i = 0; i < 200; i++) pause.seen(900)
  assert.equal(pause.settle(), false)
  assert.match(file('main.mjs'), /if\(parent\.otPhone71\)pace=/)
})
