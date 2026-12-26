import test from 'node:test'
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {closeup} from './strikeView.mjs'
import {UNDER67} from './physics.mjs'
import {set44,say44} from './lang44.mjs'

test('v69: the chip looks as it did in v66 and takes the place it has now',()=>{
 const source=readFileSync(new URL('strikeView.mjs',import.meta.url),'utf8'),part=source.slice(source.indexOf('if(contact?.chip67){'),source.indexOf("tag33(c,'PODCINKA',x"))
 assert.match(part,/setLineDash/);assert.match(part,/UDERZENIE/);assert.match(part,/y\+r\*UNDER67/);assert.doesNotMatch(part,/r\*1\.05/)
 assert.ok(UNDER67>.8&&UNDER67<.85,'the size the owner accepted');assert.equal(typeof closeup,'function')
 set44('en','PLN');assert.equal(say44('UDERZENIE'),'STRIKE');assert.equal(say44('PODCINKA'),'CHIP');set44('pl','PLN')
})
