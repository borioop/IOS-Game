// v90: what the owner reported after playing package 89.
import test from 'node:test'
import assert from 'node:assert/strict'
import fs from 'node:fs'
import {career35,players35} from './bot35.mjs'
import {setup,settle,resume,absent,skip} from './career.mjs'
import {upcoming,accept,team} from './world.mjs'
import {chooseStory} from './stories.mjs'
import {gloves90} from './view.mjs'
import {coins44} from './lang44.mjs'

const face=g=>[g.skin,g.hair,g.cut,g.beard].join()
test('v90 every club has a keeper of its own, and it is always the same man',()=>{
  const faces=new Map(),shirts=new Set(),kit={home:'#1258d9',away:'#ffce20'}
  for(let i=0;i<400;i++){
    const g=gloves90('Klub '+i,kit),f=face(g)
    faces.set(f,(faces.get(f)||0)+1);shirts.add(g.gkShirt)
    assert.equal(gloves90('Klub '+i,kit),g)
    // The shirts of the match change with the opponent, the man does not.
    assert.equal(face(gloves90('Klub '+i,{home:'#111111',away:'#e33131'})),f)
    if(g.cut===3)assert.ok(g.beard)
    if(['#80452f','#49281f'].includes(g.skin))assert.equal(g.hair,'#1b1721')
  }
  assert.ok(faces.size>150,'different men '+faces.size);assert.ok(Math.max(...faces.values())<14)
  assert.ok(shirts.size>=5)
})
test('v90 a keeper never wears the colour of a team on the pitch, nor of the other keeper',()=>{
  const rgb=h=>[1,3,5].map(i=>parseInt(h.slice(i,i+2),16)),far=(a,b)=>Math.hypot(...rgb(a).map((v,i)=>v-rgb(b)[i]))
  const colours=['#1258d9','#ffce20','#ff5749','#f7ffff','#d92032','#111111','#7b2037','#ff8a1f','#6a3fb5','#2fb7e8','#ff7bb0','#1d8a4f','#b42a32','#a0c9d4']
  for(const home of colours)for(const away of colours)for(let i=0;i<12;i++){
    const rival=gloves90('Rywal '+i,{home,away}),own=gloves90('My '+i,{home,away},rival.gkShirt)
    for(const [a,b] of [[rival.gkShirt,home],[rival.gkShirt,away],[own.gkShirt,home],[own.gkShirt,away],[own.gkShirt,rival.gkShirt]])assert.ok(far(a,b)>95,[home,away,a,b].join())
  }
  // A match saved by an older version knows no clubs: it still has a keeper.
  assert.ok(gloves90(undefined,undefined).skin)
})
test('v90 a whole season: other opponents, other keepers; the return match, the same one; in training your own',()=>{
  const {c}=career35(players35.great,2,3),seen=new Map();let games=0
  for(let i=0;i<120&&games<30;i++){
    if(c.stage==='report'){if(c.world.end)break;if(c.story!=null&&!chooseStory(c,0))chooseStory(c,1);if(c.world.market?.forced)accept(c,0);delete c.scenes52;resume(c)}
    if(absent(c)){skip(c);continue}
    const f=upcoming(c),g=setup(c);games++
    assert.equal(g.gloves90.length,2);assert.notEqual(g.gloves90[0],g.gloves90[1])
    assert.ok(g.gloves90[1].startsWith(team(f.opponent)))
    const was=seen.get(f.opponent);if(was)assert.equal(was,g.gloves90[1]);seen.set(f.opponent,g.gloves90[1])
    c.seed=1+i
    settle(c,{seed:c.seed,score:[1,0],goals:1,assists:0,success:6,rating:7.4,completedPasses:6,passes:8,shots:3,energyUsed:20,actions:[],minutes:90,timeline:[]})
  }
  assert.ok(games>20&&seen.size>8,games+' '+seen.size)
  const men=[...seen.values()].map(k=>face(gloves90(k,{home:'#1258d9',away:'#ffce20'})))
  assert.ok(new Set(men).size>=men.length-2,'nearly every opponent has another man in goal')
  const main=fs.readFileSync(new URL('./main.mjs',import.meta.url),'utf8'),view=fs.readFileSync(new URL('./view.mjs',import.meta.url),'utf8')
  assert.match(main,/s\.gloves90=career\.gloves90\|\|career\.clubs28/)
  assert.match(view,/\{\.\.\.gloves90\(state\.gloves90\?\.\[1\],state\.kit\)/)
})
test('v90 the dollar, the euro and the pound have rates of their own',()=>{
  const rate=k=>coins44[k][1]
  assert.equal(new Set(['PLN','EUR','USD','GBP'].map(rate)).size,4)
  // One euro is more than one dollar and less than one pound.
  assert.ok(rate('USD')>rate('EUR')&&rate('GBP')<rate('EUR'))
})
test('v90 the editor of the player in the profile has its heading',()=>{
  const css=fs.readFileSync(new URL('./studio88.css',import.meta.url),'utf8')
  assert.doesNotMatch(css,/#part-wyglad[^{}]*\.head33[^{}]*\{[^}]*display:\s*none/)
})
