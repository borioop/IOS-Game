import test from 'node:test'
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {widget68,date68} from './widget68.mjs'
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
  assert.deepEqual(keys(card),['energy','league','match','place','tasks','words']);for(const k of keys(card))assert.ok(swift.includes('var '+k)||/var place, league/.test(swift),k)
  assert.deepEqual(keys(card.words),fields('Words'));assert.deepEqual(keys(card.match),fields('Match'));for(const t of card.match.teams)assert.deepEqual(keys(t),fields('Team'));for(const t of card.tasks)assert.deepEqual(keys(t),fields('Chore'))
  assert.equal(card.match.teams.length,2);assert.equal(card.match.teams.filter(t=>t.mine).length,1);assert.ok(Number.isInteger(card.energy));for(const t of card.match.teams)assert.match(t.base+t.trim,/^#[0-9a-f]{6}#[0-9a-f]{6}$/i)
 }
})
test('v68: the host stands on the left and every coming day has its own task',()=>{
 const {c}=career35(players35.good,1,1),now=new Date(2026,11,28,23,50)
 c.world.calendar.length||assert.fail('no match');const f=upcoming(c),card=widget68(c,x=>x,now)
 if(f.opponent!=null)assert.equal(card.match.teams[f.home?0:1].name,team(f.me))
 assert.deepEqual(card.tasks.map(t=>t.date),['2026-12-28','2026-12-29','2026-12-30','2026-12-31','2027-01-01','2027-01-02','2027-01-03']);assert.equal(date68(now),'2026-12-28')
 assert.ok(card.tasks.every((t,i)=>t.goal&&(!i||t.goal!==card.tasks[i-1].goal)));assert.ok(JSON.stringify(card).length<3000)
 const before=JSON.stringify(c);widget68(c);assert.equal(JSON.stringify(c),before,'looking changes nothing')
 assert.equal(widget68(null),null);assert.equal(widget68(rookie('Jan Lis','Napastnik',9)),null)
})
