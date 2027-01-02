import test from 'node:test'
import assert from 'node:assert/strict'
import {mkdtempSync,readFileSync,readdirSync,existsSync,rmSync} from 'node:fs'
import {execFileSync} from 'node:child_process'
import {tmpdir} from 'node:os'
import {join} from 'node:path'
import {hits19,beds19} from './match19.mjs'
import {newSounds} from './match20.mjs'
import {clips65} from './match65.mjs'
import {hits32,clips32,loops32} from './match32.mjs'
import {bank} from './sounds.mjs'
import {approved} from './approved.mjs'
import {bytes34,pcm34} from './samples34.mjs'
import {stadiumMix} from './stadiumAudio.mjs'

const dir=mkdtempSync(join(tmpdir(),'ot34-'))
execFileSync(process.execPath,[new URL('build-app.mjs',import.meta.url).pathname,dir])
test.after(()=>rmSync(dir,{recursive:true}))
const text=f=>readFileSync(join(dir,f),'utf8')

test('the app build ships every sound of the game, sample for sample',()=>{
 const all=[['match19',{...hits19,...beds19}],['match20',newSounds],['match32',{...hits32,...clips32,...loops32}],['match65',clips65],['sounds',bank],['approved',approved]]
 let n=0
 for(const [name,sounds] of all)for(const [key,takes] of Object.entries(sounds))for(const [i,take] of takes.entries()){
  const mp3=take.mp3||key in clips32&&name==='match32'||name==='match65'
  const file='sounds/'+name+'-'+key+'-'+i+(mp3?'.mp3':'.pcm')
  assert.ok(readFileSync(join(dir,file)).equals(Buffer.from(take.mp3||take,'base64')),file)
  assert.ok(text('match.html').includes('"./'+file+'"'),file)
  n++
 }
 assert.equal(readdirSync(join(dir,'sounds')).length,n)
})
test('the pages of the app are light and every image they name is there',()=>{
 // The five languages of v78 are plain text, read only when chosen. They do not slow the start
 // (measured with a processor six times slower), so the limit holds for the game without them.
 // v84: twenty thousand letters more for the groups and the rules of the national teams.
 // v87: the new look went 80 letters over 1.65e6. The start, measured on a processor six times slower,
 // stayed the same as in package 86 (1.61 s and 1.62 s), so there is room for one more hundredth.
 // v88: 43 thousand letters more for the finals, the transfer fees and the choices after a trophy.
 // Measured the same way on a quiet machine: package 87 starts in 1.81 s, this one in 1.83 s.
 // The safe copies of the careers went a few hundred letters over 1.7e6: 0.2% more than the measured page.
 // v90: 33 thousand letters more for the leagues of the Netherlands and Scotland: 80 clubs, the rules
 // read from data and their texts. Measured in turns with package 88 on a busy machine, median of
 // five starts with a career of twenty seasons: 4.70 s before, 4.51 s now, so nothing to see.
 // v95: 66 thousand letters more for ten countries: 528 clubs, their rules, names and texts.
 // Stage 3 A: 36 thousand letters more for six countries of the Americas: 408 clubs, their names and rules.
 // Stage 3 B1: 5 thousand letters more for tournaments, title play-offs, zones and divisions.
 const words=readFileSync(new URL('words78.mjs',import.meta.url),'utf8').length
 for(const f of ['index.html','match.html']){
  const html=text(f)
  // Stage 3 C1: 3 thousand letters more for cups by calendar year and cups with groups.
  // Stage 3 C2: 13 thousand letters more for 46 guest clubs, four cups of the two continents and their rules.
  // Stage 3 D: 24 thousand letters more: the rules of 21 leagues and 10 cups of the Americas in words (Polish and
  // English; the other eight languages are not counted here), zones, divisions, averages and continental places.
  // Audit of stage 3: 7 thousand letters more: the derby rounds and the groups of the title in Argentina and
  // Colombia, the ten neutral towns of Argentina's cup, the fixed brackets of the continents and their words.
  // v96: 7 thousand letters more (a third of a percent): the premiums of the relations, their cards, the rule
  // and their words in Polish and English, and the road to the limits of the shop.
  // v96, Europe by the book: 31 thousand letters more (1.6 %): the real play-offs of eighteen countries, twelve
  // super cups, cups with groups, the calendar and the pots of the three cups of Europe, the line-ups of 2027
  // and their words in Polish and English.
  // v96, extras 2: 13 thousand letters more (two thirds of a percent): the celebration for home and away, the album of people and promises,
  // the cards of life off the pitch, the type explained and the trophies counted per place.
  // v96, the Americas of 2027: 6 thousand letters more (a third of a percent): eleven clubs, the line-ups, grounds
  // and shirts of 2027, the first round of the USA cup sized to its clubs, and one rule for each of the 47 photos
  // of trophies (the photos are files beside the page and weigh nothing here).
  // v96, the Americas group 3: 3.5 thousand letters more (a fifth of a percent): the super cups of Brazil, Chile and Colombia,
  // the summer cup of both northern leagues with its podium in the cup of the north, one statue per country in the trophy room.
  // v96, the Americas group 3 part 2: 2.3 thousand letters more (a tenth of a percent): Canada's cup and its ten clubs,
  // the real eighteen of the first summer cup, its neutral knock-out and the super cup of Chile in one town.
  // v96, the qualifying of the south: 6.5 thousand letters more (a third of a percent): three two-leg rounds before the
  // groups, the beaten of the last round into the second cup, its first stage by country, and 24 more guest clubs.
  // v96, the state championships of Brazil: 7.7 thousand letters more (two fifths of a percent): seven states in their
  // form of 2027, four kinds of first phase, the ladder from the table, and 48 small clubs made from their towns.
  // v96, the tab Życie: 4 thousand letters more (a fifth of a percent): the switch of relations, private life and
  // the lifestyle, its dots and the part that is remembered.
  assert.ok(html.length-(f==='index.html'?words:0)<2.0385e6,f+' '+html.length)
  assert.ok(!/ASSET\(|data:(image|font)/.test(html),f)
  for(const [,name] of html.matchAll(/assets\/([\w.-]+)/g))assert.ok(existsSync(join(dir,'assets',name)),name)
 }
 assert.ok(text('match.html').includes('window.otCareer=parent.otMatch34'))
})
test('the committed app folder matches the sources',()=>{
 const web=new URL('ios/Web/',import.meta.url).pathname
 for(const d of ['.','assets','sounds']){
  assert.deepEqual(readdirSync(join(web,d)).sort(),readdirSync(join(dir,d)).sort())
  for(const f of readdirSync(join(dir,d)))if(/\./.test(f))assert.ok(readFileSync(join(web,d,f)).equals(readFileSync(join(dir,d,f))),'node build-app.mjs · '+f)
 }
})

// A browser that reads files a moment later, as the app does.
function app(){
 const log=[],waits=[],real=globalThis.fetch
 globalThis.fetch=take=>new Promise(done=>waits.push(()=>done({ok:true,arrayBuffer:async()=>{const b=readFileSync(join(dir,take));return b.buffer.slice(b.byteOffset,b.byteOffset+b.length)}})))
 const audio={currentTime:0,createGain:()=>({gain:{setTargetAtTime(){},cancelScheduledValues(){}},connect(){}}),
  createBuffer:(n,size,rate)=>{const data=Array.from({length:n},()=>new Float32Array(size));return {duration:size/rate,getChannelData:i=>data[i]}},
  createBufferSource:()=>({connect(){},stop(){this.stopped=true},start(){log.push(this)}})}
 return {audio,log,done(){globalThis.fetch=real},async load(){while(waits.length){waits.splice(0).forEach(f=>f());await new Promise(r=>setTimeout(r,20))}}}
}
test('a sound from a file: nothing until it is read, then the same samples, once',async()=>{
 const a=app()
 try{
  const take='./sounds/match19-kick-0.pcm'
  assert.equal(pcm34(a.audio,take),undefined)
  await a.load()
  const from=pcm34(a.audio,take).getChannelData(0),embedded=pcm34(a.audio,hits19.kick[0]).getChannelData(0)
  assert.deepEqual(from,embedded)
  assert.equal(bytes34(take),undefined) // read again only on demand
  await a.load()
 }finally{a.done()}
})
test('the stadium keeps quiet while its recording is read and then answers the goal',async()=>{
 const a=app(),read=p=>'./sounds/'+p
 // The app build of the same module, with paths in place of samples.
 const swap=(o,name)=>{for(const k in o)o[k]=o[k].map((v,i)=>read(name+'-'+k+'-'+i+'.pcm'))}
 const kept=[{...beds19},{...newSounds}]
 swap(beds19,'match19');swap(newSounds,'match20')
 const play=(t,score,cue)=>{a.audio.currentTime=t;stadiumMix(a.audio,{}, {sky:'sun',wind:0},score,{venue:'town',seed:0,atHome:true,theme:''},cue)}
 try{
  play(0,[0,0],'sync');play(.02,[0,0],'half')
  assert.equal(a.log.length,0)
  await a.load()
  play(.05,[0,0],'sync')
  assert.equal(a.log.length,1);assert.equal(a.log[0].buffer.getChannelData(0).length,1776*240)
  play(3,[1,0],'crossed')
  assert.equal(a.log.length,2)
  assert.equal(a.log[1].buffer.getChannelData(0)[2000],Buffer.from(kept[1].roar[0],'base64').readInt16LE(4000)/32768)
 }finally{Object.assign(beds19,kept[0]);Object.assign(newSounds,kept[1]);a.done()}
})
