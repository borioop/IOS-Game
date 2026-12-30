import test from 'node:test'
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {widget68} from './widget68.mjs'
import {career35,players35} from './bot35.mjs'
import {upcoming,team} from './world.mjs'
import {rookie} from './career.mjs'
import {cards68} from './ios/cards.mjs'
const swift=readFileSync(new URL('./ios/CareerCard.swift',import.meta.url),'utf8')
test('v68: the card has exactly the fields the iPhone reads',()=>{
 // The struct of the phone as {name:[fields, optional ones]}.
 const fields=name=>[...swift.match(new RegExp('struct '+name+': Codable, Equatable \\{([\\s\\S]*?)\\n {4,8}\\}'))[1].matchAll(/^\s*var ([^:=]+): [^=\n{]+$/gm)].flatMap(m=>m[1].split(',').map(x=>x.trim().replaceAll('`',''))).sort()
 const keys=x=>Object.keys(x).sort()
 for(const card of cards68().filter(Boolean)){
  assert.deepEqual(keys(card),['energy','last','league','match','place','words']);for(const k of keys(card))assert.ok(swift.includes('var '+k)||/var place, league/.test(swift),k)
  assert.deepEqual(keys(card.words),fields('Words'));assert.deepEqual(keys(card.match),fields('Match'));for(const t of card.match.teams)assert.deepEqual(keys(t),fields('Team'));assert.deepEqual(keys(card.last),fields('Last'))
  assert.equal(card.match.teams.length,2);assert.equal(card.match.teams.filter(t=>t.mine).length,1);assert.ok(Number.isInteger(card.energy));for(const t of card.match.teams)assert.match(t.base+t.trim,/^#[0-9a-f]{6}#[0-9a-f]{6}$/i)
 }
})
test('v68: the host stands on the left and the last score reads like the scoreboard',()=>{
 const {c}=career35(players35.good,1,1)
 c.world.calendar.length||assert.fail('no match');const f=upcoming(c),card=widget68(c,x=>x)
 if(f.opponent!=null)assert.equal(card.match.teams[f.home?0:1].name,team(f.me))
 const l=c.history.at(-1);assert.equal(card.last.score,(l.away50?[l.score[1],l.score[0]]:l.score).join(':'));assert.equal(card.last.rival,l.against)
 assert.ok(JSON.stringify(card).length<3000);assert.ok(!('tasks' in card))
 const before=JSON.stringify(c);widget68(c);assert.equal(JSON.stringify(c),before,'looking changes nothing')
 assert.equal(widget68(null),null);assert.equal(widget68(rookie('Jan Lis','Napastnik',9)),null)
})
