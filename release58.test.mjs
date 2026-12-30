import test from 'node:test'
import assert from 'node:assert/strict'
import {away58,backPanel58} from './day58.mjs'
import {career35,players35} from './bot35.mjs'
const fresh=()=>career35(players35.good,1,1).c
test('after three days the career says where it stopped',()=>{
  const day=864e5;assert.equal(away58(0,9*day),0);assert.equal(away58(day,3.9*day),0);assert.equal(away58(day,4*day),3)
  const html=backPanel58(fresh(),5,{esc:x=>x,place:'4. miejsce',waits:['Trening','Życie']})
  for(const t of ['Witaj z powrotem','Ostatni mecz','4. miejsce','Trening · Życie'])assert.ok(html.includes(t),t)
})
