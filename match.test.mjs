import test from 'node:test'
import assert from 'node:assert/strict'
import {act,update} from './game.mjs'
import {generate,proceed,fullTime,TYPES,seedFor} from './match.mjs'

// Plays one highlight with a simple bot: steering in duels, mixed strikes.
function resolve(s,i){
  if(s.phase==='run'){
    s.playing=true
    for(let f=0;f<1200&&s.phase==='run';f++){
      s.target={x:4*Math.sin(f/90+i),y:(s.defending?14:15)+4*Math.cos(f/70+i)}
      update(s,1/120)
    }
  }
  for(let j=0;j<20&&s.phase!=='end';j++){
    if(s.phase==='aim'){
      const kind=s.ball.z>1?'header':['pass','shot','pass','shot'][(i+j)%4]
      assert.ok(act(s,{kind,angle:j>3?1.4:Math.sin(i+j)*.5,power:.5+(i%6)/10,lift:(i%4)/10,spin:Math.cos(i)}))
    }
    for(let f=0;f<2400&&['flight','catch','out'].includes(s.phase);f++)update(s,1/120)
    assert.notEqual(s.phase,'flight')
    for(const p of [...s.players,s.ball])assert.ok(Number.isFinite(p.x+p.y+p.vx+p.vy))
  }
  assert.equal(s.phase,'end')
}

test('60 matches play every highlight type, keep time moving and reach full time',()=>{
  const seen=new Set()
  for(let seed=0;seed<60;seed++){
    let s=generate(seed,0),minute=0,actions=0,sameMinute=false
    assert.ok(s.feed?.length)
    while(s){
      assert.ok(s.minute>=minute)
      // A completed pass or a corner continues in the same minute.
      if(sameMinute)assert.equal(s.minute,minute)
      minute=s.minute
      seen.add(TYPES[s.type])
      resolve(s,actions++)
      assert.ok(actions<40)
      sameMinute=!!(s.chainNext&&s.chain?.stage<2)||s.followUp==='corner'
      const n=proceed(s)
      if(n){
        assert.ok(n.feed.length>0)
        for(const line of n.feed)assert.ok(line.text&&Number.isFinite(line.minute))
        assert.ok(n.score[0]>=s.score[0]&&n.score[1]>=s.score[1])
      }else{
        const end=fullTime(s)
        assert.equal(end.lines.at(-1).minute,90)
        assert.ok(end.score[0]>=s.score[0])
      }
      s=n
    }
  }
  assert.deepEqual([...seen].sort(),[...TYPES].sort())
})

test('The action picker finds a match that opens with any kind, a new one each time',()=>{
  for(const [type,kind] of TYPES.entries()){
    const seeds=new Set(),setups=new Set()
    for(const from of [0,1000,123456,4000000000,4294967290]){
      const seed=seedFor(kind,from)
      const s=generate(seed)
      assert.equal(s.type,type,kind)
      assert.equal(s.index,0)
      seeds.add(seed)
      setups.add(s.setup)
    }
    assert.ok(seeds.size>=4,kind)
    assert.ok(setups.size>=3,kind)
  }
  assert.equal(seedFor('nothing'),undefined)
})
