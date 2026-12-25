import {test} from 'node:test'
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
const file=name=>readFileSync(new URL(name,import.meta.url),'utf8')

test('v61: the grass seen at the kick is drawn before the kick and only once',async()=>{
  const made=[]
  const pen=()=>new Proxy({},{get:(o,k)=>k in o?o[k]:String(k).startsWith('create')?()=>({addColorStop(){}}):()=>{},set:(o,k,v)=>(o[k]=v,true)})
  globalThis.document={createElement(){const c={getContext:pen};made.push(c);return c}}
  const {lawn61}=await import('./strikeView.mjs')
  const drawn=[],c={drawImage:(...a)=>drawn.push(a)}
  lawn61(c,390,844,'training');lawn61(c,390,844,'training')
  assert.equal(made.length,1)
  assert.equal(drawn.length,2)
  lawn61(c,390,844,'village')
  assert.equal(made.length,2)
  delete globalThis.document
  const main=file('main.mjs'),begin=main.slice(main.indexOf('function begin(s){'))
  assert.ok(begin.indexOf('lawn61(')>begin.indexOf('s.venue=')&&begin.indexOf('lawn61(')<begin.indexOf('start(s)'))
})

test('v61: contacts with the ball are made ready before they sound',()=>{
  const view=file('view.mjs'),sound=view.slice(view.indexOf('export function weatherSound'))
  assert.ok(sound.indexOf('warm61()')<sound.indexOf('stadiumMix('))
  // The keys are the ones the contact looks for.
  assert.match(view,/sound=pcm\(kind\+i,samples\[i\]\)/)
  assert.match(view,/pcm\('chime'\+kind\+n,bank\[kind\]\[n\]\)/)
  assert.match(view,/\['chimepost',bank\.post\],\['chimebar',bank\.bar\]/)
})

test('v61: the match opens without a question to the phone',()=>{
  const hub=file('hub.mjs'),launch=hub.slice(hub.indexOf('function launch(options){'))
  const asked=launch.indexOf("store().getItem('ot.match.'+config.seed)")
  assert.ok(asked>0&&asked<launch.indexOf("arena.src='match.html'"))
  assert.match(file('main.mjs'),/storageKey=career&&'ot\.match\.'\+career\.seed/)
})

test('v61: a challenge that waits is the first thing in the club, one tap from the first screen',async()=>{
  const {rookie,sign}=await import('./career.mjs'),{offers43,chooser61,dareStrip61,passDare61,darePanel43,takeDare43}=await import('./dare43.mjs')
  const make=()=>{const c=Object.assign(rookie('Jan Lis','Napastnik',9),{trial:4,stage:'offer',nationality:0,tests:[]});sign(c,0);c.event=false;return c}
  const btn=(id,text)=>'<button data-id="'+id+'">'+text+'</button>',esc=s=>s
  const c=make(),n=offers43(c).length,page=chooser61(c,esc,btn)
  assert.ok(n>=2)
  assert.equal(page.match(/Wybieram</g).length,n)
  assert.match(page,/<b>\d+ ×<\/b> /)
  assert.match(dareStrip61(c,btn),/data-id="dares61"/)
  assert.equal(darePanel43(c,esc,btn),'')
  // Taking one or none closes the question for the whole season.
  assert.ok(takeDare43(c,0));assert.equal(chooser61(c,esc,btn)+dareStrip61(c,btn),'');assert.match(darePanel43(c,esc,btn),/dare43 on/)
  const d=make();assert.equal(passDare61(d),true);assert.equal(chooser61(d,esc,btn)+dareStrip61(d,btn),'');assert.equal(d.dare43,undefined);assert.equal(passDare61(d),false)
  const hub=file('hub.mjs'),club=hub.slice(hub.indexOf('function clubPage33(){'))
  assert.ok(club.indexOf('chooser61(')<club.indexOf('jump33'))
})

test('v61: the phone does not take a write without a value for a failed one',()=>{
  const swift=file('ios/SzatniaApp.swift')
  assert.doesNotMatch(swift,/try\? await job\.value/)
  assert.match(swift,/case \.success: replyHandler\(true, nil\)/)
})
