// v60: the game read aloud, the phone's own text size and contrast.
import {test} from 'node:test'
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {panorama} from './panorama.mjs'
const file=n=>readFileSync(new URL(n,import.meta.url),'utf8')

test('v60: pictures with a title are headings, small numbers are not',()=>{
  assert.match(panorama('rynek','Klub','Tag','major'),/<strong role="heading" aria-level="1">Klub</)
  for(const kind of ['minor','cast24'])assert.match(panorama('rynek','Klub','Tag',kind),/aria-level="2">Klub</)
  assert.match(panorama('rynek','+3','Trener','delta '),/<strong>\+3</)
  for(const n of [5,75,'goods 3','rynek'])assert.match(panorama(n,'A','B','major'),/role="heading"/)
})

test('v60: a bar next to its number is silent, the parts of the match have names',()=>{
  for(const name of ['hub.mjs','stories.mjs','dare43.mjs'])for(const m of file(name).matchAll(/<meter[^>]*/g))assert.match(m[0],/aria-hidden="true"/,name)
  const match=file('index.html')
  assert.match(match,/<canvas role="img" aria-label="Boisko">/);assert.match(match,/<ol aria-live="polite" aria-label="Komentarz">/)
  assert.match(file('hub.mjs'),/<nav aria-label="Menu gry">/)
})

test('v60: the settings of the phone count until the player decides',()=>{
  const hub=file('hub.mjs')
  assert.match(hub,/function wants60\(key\)\{return read\(key\)\?\?/)
  assert.doesNotMatch(hub,/!!read\('ot\.(big|contrast)'\)/)
})
