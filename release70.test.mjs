import test from 'node:test'
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {names70,nets70,proud70,ask70,tasks70,done70,strip70,seen70,refuse70,page70,panel70,review70} from './fans70.mjs'
const day=864e5,now=Date.UTC(2027,2,10,18),names={instagram:'a',facebook:'d',tiktok:'b',x:'c'}
const read=f=>readFileSync(new URL(f,import.meta.url),'utf8')

test('the rating is asked after a really good evening only',()=>{
  const good={score:[2,1],rating:7.9,goals:1,assists:0}
  assert.ok(proud70(good))
  for(const bad of [{score:[1,1]},{score:[1,2]},{rating:7.4},{goals:0},{skipped:true}])assert.equal(proud70({...good,...bad}),false,JSON.stringify(bad))
  assert.equal(proud70(undefined),false)
})
test('never on the first days and at most three times in a year',()=>{
  const c={played:10},visits=[1,2,3]
  assert.ok(ask70(c,null,visits,now))
  assert.equal(ask70({played:9},null,visits,now),false)
  assert.ok(!ask70(c,null,[1,2],now));assert.ok(!ask70(c,null,null,now))
  let kept,asked=0
  for(let d=0;d<365;d++)if(ask70(c,kept,visits,now+d*day)){kept={t:now+d*day};asked++}
  assert.equal(asked,3)
})
test('no name of a profile: no task, no strip, only the rating in the settings',()=>{
  const none={instagram:'',facebook:'',tiktok:'',x:''},btn=(id,label)=>'<b '+id+'>'+label+'</b>'
  assert.deepEqual(tasks70(none,null,now),[]);assert.equal(strip70({played:99},none,null,now),false)
  assert.ok(!panel70(none,null,now,{btn}).includes('fans70'));assert.ok(panel70(none,null,now,{btn}).includes('rate70'))
  assert.equal(tasks70({...none,tiktok:'b'},null,now).length,2)
  for(const n of Object.values(names70))assert.match(n,/^[\w.]*$/)
})
test('profiles once, the goal of the week every week and on another profile',()=>{
  let kept
  assert.equal(tasks70(names,kept,now).length,5)
  for(const id of ['instagram','facebook','tiktok','x','week'])kept=done70(kept,id,now)
  assert.ok(tasks70(names,kept,now).every(t=>t.done))
  const next=tasks70(names,kept,now+7*day);assert.deepEqual(next.filter(t=>!t.done).map(t=>t.id),['week'])
  assert.equal(new Set([0,7,14,21].map(d=>tasks70(names,null,now+d*day).at(-1).net)).size,4)
})
test('the strip does not nag',()=>{
  const c={played:15}
  assert.ok(strip70(c,names,null,now));assert.equal(strip70({played:14},names,null,now),false)
  const seen=seen70(null,now);assert.equal(strip70(c,names,seen,now+6*day),false);assert.ok(strip70(c,names,seen,now+7*day))
  let no=refuse70(null,now);assert.equal(strip70(c,names,no,now+20*day),false);assert.ok(strip70(c,names,no,now+21*day))
  no=refuse70(no,now);assert.equal(strip70(c,names,no,now+900*day),false)
})
test('likes and ratings are never paid for',()=>{
  const btn=(id,label)=>label,html=page70(names,null,now,{btn,panorama:(...a)=>a.join(' ')})+panel70(names,null,now,{btn})
  assert.ok(!/nagrod|premi|zł|pensj|\+\d/i.test(html),html)
  const hub=read('hub.mjs')
  for(const id of ["id==='rate70'","id==='fans70'","id==='fans70no'","id.startsWith('fan70')"]){
    const from=hub.indexOf(id);assert.ok(from>0,id)
    assert.ok(!/cash|energy|collect/.test(hub.slice(from,hub.indexOf('else if',from+10))),id)
  }
})
test('the phone opens only our profiles and the store',()=>{
  const swift=read('ios/SzatniaApp.swift'),hosts=JSON.parse('['+swift.match(/\[("www\.instagram[^\]]+)\]/)[1]+']')
  for(const url of [...Object.values(nets70).map(n=>n.url('one.touch')),review70()]){const u=new URL(url);assert.equal(u.protocol,'https:');assert.ok(hosts.includes(u.host),url)}
  assert.match(swift,/AppStore\.requestReview\(in: scene\)/)
})
