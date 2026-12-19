import test from 'node:test'
import assert from 'node:assert/strict'
import {recordRound,seasonEnd,transfer,leaguePanel} from './league.mjs'
const clubs=['A','B','C','D','E','F']
function season(c={}){
  Object.assign(c,{name:'<img onerror=alert(1)>',season:(c.season||0)+1,week:0,club:c.club??0,
    stage:'report',ties:[77,99,66,2,3],log:[],table:clubs.map(()=>({gf:0,ga:0,pts:0}))})
  for(;c.week<10;c.week++){
    c.table.forEach((row,i)=>{
      row.gf+=i===c.club?4:1
      row.pts+=i===c.club?3:1
    })
    const r={goals:2,assists:2,seed:c.week}
    recordRound(c,r,clubs)
    recordRound(c,r,clubs)
  }
  seasonEnd(c,clubs)
  seasonEnd(c,clubs)
  return JSON.parse(JSON.stringify(c))
}
test('league totals reconcile with team goals and replayed rounds do not duplicate them',()=>{
  const c=season()
  const {players}=c.league
  assert.deepEqual(players,season().league.players)
  c.table.forEach((row,id)=>{
    const team=players.filter(p=>p.club===id)
    assert.equal(team.reduce((n,p)=>n+p.goals,0),row.gf)
    assert.ok(team.reduce((n,p)=>n+p.assists,0)<=row.gf)
  })
  assert.equal(players[0].points,40)
  assert.equal(c.archive.length,1)
  assert.equal(c.archive[0].honors.length,4)
  const html=leaguePanel(c,clubs)
  assert.ok(!html.includes('<img'))
  assert.match(html,/data-id="transfer0"/)
})
test('one summer transfer persists without changing historical results',()=>{
  const c=season()
  const before=JSON.stringify(c.archive[0])
  c.stage='hub'
  assert.equal(transfer(c,0,clubs),false)
  c.stage='report'
  assert.equal(transfer(c,-1,clubs),false)
  assert.equal(transfer(c,0,clubs),true)
  assert.notEqual(c.club,0)
  assert.equal(transfer(c,1,clubs),false)
  assert.equal(c.salary,c.league.offers[0].salary)
  const next=season(c)
  assert.equal(next.archive.length,2)
  assert.equal(JSON.stringify(next.archive[0]),before)
  assert.match(leaguePanel(next,clubs),/>80<\/td>/)
})
