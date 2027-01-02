// v90: what the owner reported after playing package 89.
import test from 'node:test'
import assert from 'node:assert/strict'
import fs from 'node:fs'
import {career35,players35} from './bot35.mjs'
import {setup,settle,resume,absent,skip} from './career.mjs'
import {upcoming,accept,team} from './world.mjs'
import {chooseStory} from './stories.mjs'
import {gloves90,between90} from './view.mjs'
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
    // Long hair or a bun: always dark and with a beard.
    if(g.cut===3||g.cut===4)assert.ok(g.beard===2&&['#1b1721','#563326'].includes(g.hair),f)
    if(['#80452f','#49281f'].includes(g.skin))assert.equal(g.hair,'#1b1721')
  }
  assert.ok(faces.size>150,'different men '+faces.size);assert.ok(Math.max(...faces.values())<14)
  assert.ok(shirts.size>=5)
})
test('v90 a keeper never wears the colour of a team on the pitch, nor of the other keeper',()=>{
  // The measure itself, against published pairs, and what it is for: two reds are one colour.
  const near=(a,b,d)=>assert.ok(Math.abs(between90(a,b)-d)<.6,a+' '+b+' '+between90(a,b))
  near('#ffffff','#000000',100);near('#ff0000','#00ff00',86.6);near('#ff0000','#0000ff',52.9)
  for(const red of ['#e30613','#e2001a','#d4021d','#ef0107'])assert.ok(between90('#ff5252',red)<20)
  const colours=['#1258d9','#ffce20','#ff5749','#f7ffff','#d92032','#111111','#7b2037','#ff8a1f','#6a3fb5','#2fb7e8','#ff7bb0','#1d8a4f','#b42a32','#a0c9d4','#e30613','#e2001a','#ef0107','#78bcff','#f26522']
  for(const home of colours)for(const away of colours)for(let i=0;i<12;i++){
    const rival=gloves90('Rywal '+i,{home,away}),own=gloves90('My '+i,{home,away},rival.gkShirt)
    for(const [a,b] of [[rival.gkShirt,home],[rival.gkShirt,away],[own.gkShirt,home],[own.gkShirt,away],[own.gkShirt,rival.gkShirt]])assert.ok(between90(a,b)>20,[home,away,a,b].join())
  }
  // White halves or stripes, and a snowy pitch: no white keeper, as long as another shirt fits.
  for(let i=0;i<40;i++){
    assert.notEqual(gloves90('Klub '+i,{home:'#1258d9',homeTrim:'#ffffff',away:'#1d8a4f',awayTrim:'#111111',styles:[0,1]}).gkShirt,'#e6ecf5')
    assert.notEqual(gloves90('Klub '+i,{home:'#1258d9',away:'#1d8a4f'},undefined,true).gkShirt,'#e6ecf5')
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
    // Training and the match know the keeper of your club, also when your country plays next.
    assert.ok(g.training90.startsWith(team(c.world.me)+'/'));if(!f.national)assert.equal(g.gloves90[0],g.training90)
    assert.equal(g.gloves90.length,2);assert.notEqual(g.gloves90[0],g.gloves90[1])
    assert.ok(g.gloves90[1].startsWith(team(f.opponent)))
    const was=seen.get(f.opponent);if(was)assert.equal(was,g.gloves90[1]);seen.set(f.opponent,g.gloves90[1])
    c.seed=1+i
    settle(c,{seed:c.seed,score:[1,0],goals:1,assists:0,success:6,rating:7.4,completedPasses:6,passes:8,shots:3,energyUsed:20,actions:[],minutes:90,timeline:[]})
  }
  assert.ok(games>20&&seen.size>8,games+' '+seen.size)
  const men=[...seen.values()].map(k=>face(gloves90(k,{home:'#1258d9',away:'#ffce20'})))
  // v96: the season runs another way since the state championships of Brazil draw from the same dice: 21 looks
  // for 24 keepers there (two nations and a club pair repeat). The looks lean to a few skins (open point).
  assert.ok(new Set(men).size>=men.length-3,'nearly every opponent has another man in goal '+[...seen.values()].join())
  const main=fs.readFileSync(new URL('./main.mjs',import.meta.url),'utf8'),view=fs.readFileSync(new URL('./view.mjs',import.meta.url),'utf8')
  const pick=new Function('practicing','career',main.match(/const gloves=[^\n]+/)[0]+';return gloves()')
  const game={gloves90:['My/1','Oni/1'],training90:'My/1',clubs28:[{name:'My'},{name:'Oni'}]}
  assert.deepEqual(pick(false,game),['My/1','Oni/1']);assert.deepEqual(pick(true,game),['My/1','My/1'])
  assert.deepEqual(pick(false,{training90:'Próba Jan9'}),['Próba Jan9','Próba Jan9'])
  assert.deepEqual(pick(false,{clubs28:game.clubs28}),['My','Oni'])
  // Both a new action and a match opened again after a break get them.
  assert.match(main,/s\.gloves90=gloves\(\)/);assert.match(main,/s\.gloves90\?\?=gloves\(\)/)
  assert.match(view,/theirs90=\(\)=>gloves90\(state\.gloves90\?\.\[1\],state\.kit/)
})
test('v90 the dollar, the euro and the pound have rates of their own',()=>{
  const rate=k=>coins44[k][1]
  assert.equal(new Set(['PLN','EUR','USD','GBP'].map(rate)).size,4)
  // One euro is more than one dollar and less than one pound.
  assert.ok(rate('USD')>rate('EUR')&&rate('GBP')<rate('EUR'))
})
test('v90 the editor of the player in the profile has its heading',()=>{
  const css=fs.readFileSync(new URL('./studio88.css',import.meta.url),'utf8')
  assert.doesNotMatch(css,/#part-wyglad[^{}]*\.head33[^{}]*\{[^}]*(display:\s*none|clip-path|visibility|position:\s*absolute|height:\s*[01](px)?\b)/)
})

test('v90 a finger still tapping after the shot does not take the celebration or the replay away',()=>{
  const main=fs.readFileSync(new URL('./main.mjs',import.meta.url),'utf8')
  const body=/window\.addEventListener\('pointerdown',e=>\{\n( if\(!joyBox\.hidden\)[^]*?)\n\},true\)/.exec(main)[1]
  const run=(t,hidden,joyEnd,replayAt)=>{let ended=false,stopped=0;const r=new Function('performance','joyBox','joyEnd','replayAt','endReplay','e',body.replace(/return\}/,'return joyEnd}'))({now:()=>t},{hidden},joyEnd,replayAt,()=>ended=true,{stopImmediatePropagation(){stopped++},preventDefault(){}});return {joyEnd:r,ended,stopped}}
  // The banner stands for 2.3 seconds: a tap counts after the first 0.6.
  assert.deepEqual(run(1300,false,3300,0),{joyEnd:3300,ended:false,stopped:1});assert.equal(run(1700,false,3300,0).joyEnd,0)
  assert.deepEqual(run(1200,true,0,1000),{joyEnd:undefined,ended:false,stopped:1});assert.equal(run(1500,true,0,1000).ended,true)
  // Without a banner and a replay the tap belongs to the match.
  assert.equal(run(1500,true,0,0).stopped,0)
  assert.match(main,/!replayed&&!state\.submitted&&clips/)
})
