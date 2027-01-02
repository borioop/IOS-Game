import test from 'node:test'
import assert from 'node:assert/strict'
import {readFileSync,readdirSync} from 'node:fs'
import {matchFiles44,careerFiles44,texts44,read44} from './extract44.mjs'
import {words44} from './words44.mjs'
import {nth44} from './rules44.mjs'
import {set44,say44,coin44,keep44,watch44} from './lang44.mjs'
import {ratio44,kit44} from './ease44.mjs'
import {teams,countries} from './season26.mjs'
import {rookie} from './career.mjs'
import {badges} from './stories.mjs'
import {info} from './world.mjs'
import {publisher51} from './legal51.mjs'
import {newClubs90,stateOf96} from './lands90.mjs'
const entries=words44.trim().split('\n').map(l=>l.split('|'))
const files=[...new Set([...matchFiles44,...careerFiles44])]
const lists=[...read44('./world.mjs').matchAll(/\['(\p{L}+(?: \p{L}+){7,})','(\p{L}+(?: \p{L}+){7,})'\]/gu)].map(m=>[m[1].split(' '),m[2].split(' ')])
const people=lists.flat(2)
// Polish and English share these: brands, names, abbreviations and class names.
const same=new Set([...people,'Instagram','Facebook','Android',...publisher51.split(' '),...teams.flatMap(t=>t[0].split(/\s+/)),
 // v96: the names of the small clubs of Brazil and of its states stay as they are in every language.
 ...newClubs90.filter(t=>t[6]==='B').flatMap(t=>t[0].split(/[\s-]+/)),...stateOf96.flatMap(s=>s.state.split(/\s+/)),
 ...'ONE TOUCH One Touch Infinity Showman Sprinter Orbit Aero U mln zł Zreal Drink Stock Pack Boot Fix Deal Hire Shoot Arrears Life Maintain Pads Bands'.split(' '),
 ...'Tier Base Legacy Marek Eryk Damian Nowak Kania Kuba Iga Witek Adrian Lena Artur Anita Nadia Bruno Maks Julia Klara Olga Nina Hania Sara Weronika Igor Kapsel Zosia Staś Zuza Maja BÓR ŚWI Polski English'.split(' '),
 ...'Vega Rocha Brandt Marchand Conti Vos Demir Pratama Carter Port Sokół Brzeg Hel Iskra Piła Bór Puck Świt Toruń Leon Leo Noa Luis Alex Sam Omar Tiago Max Adam Eric Emil Ian Noah Rui'.split(' ')])
test('v44: every Polish text of the sources has an English one',()=>{
 const left=[];let now
 set44('en','PLN',(t,lost)=>{
  const bad=lost.filter(w=>!same.has(w))
  if(bad.length&&(/[ąćęłńóśźżĄĆĘŁŃÓŚŹŻ]/.test(bad.join(''))||/^\p{Lu}\p{Ll}/u.test(bad[0])||/\p{Ll}{3,} \p{Ll}{3,} \p{Ll}/u.test(t)&&/[ąćęłńóśźż]/.test(t)))left.push(now+': '+t+' → '+bad)
 })
 let n=0
 for(const f of files)for(const t of texts44(read44('./'+f+'.mjs'))){now=f;n++;say44(t)}
 assert.ok(n>5000)
 // Lists of names and of weather zones are never shown as one text, and names42 keeps the old names of saved careers.
 assert.deepEqual(left.filter(l=>!/^(world|weather|names42|nations83): /.test(l)||/^nations83: (?!\S+ \S+ \S+ \S+ )/.test(l)),[])
})
test('v44: the texts of the two pages are translated too',()=>{
 const left=[];set44('en','PLN',(t,lost)=>{if(lost.some(w=>!same.has(w)))left.push(t+' → '+lost)})
 for(const page of ['index.html','hub.template']){
  const s=readFileSync(new URL(page,import.meta.url),'utf8').replace(/<(script|style)[\s\S]*?<\/\1>/g,'')
  for(const m of s.matchAll(/>([^<>]*\p{L}[^<>]*)</gu))say44(m[1].trim())
  for(const m of s.matchAll(/(?:aria-label|placeholder|title)="([^"]+)"/g))say44(m[1])
 }
 assert.deepEqual(left,[])
 // A text in the style sheet cannot be watched: it comes from a variable that watch44 fills.
 const css=readFileSync(new URL('index.html',import.meta.url),'utf8')+readFileSync(new URL('hub.template',import.meta.url),'utf8')
 assert.deepEqual([...css.matchAll(/content:'([^']*\p{L}{3}[^']*)'/gu)].map(m=>m[1]),[]);assert.match(css,/content:var\(--skip78,/)
})
test('v44: the dictionary is clean',()=>{
 assert.equal(new Set(entries.map(e=>e[0])).size,entries.length)
 assert.ok(entries.length>3700)
 for(const e of entries){
  assert.equal(e.length,2,e.join('|'));assert.ok(e[0]&&e[1])
  // Money stays in zł here, coin44 converts it.
  // Stage 3D: the second tournament of Colombia keeps its name inside a sentence too.
  if(!/Staś|Finalización/.test(e[1]))assert.doesNotMatch(e[1].replaceAll('zł',''),/[ąćęłńóśźż]/,e.join('|'))
 }
 // A figure must survive the translation.
 const digits=t=>(t.match(/\d+/g)||[]).sort().join()
 assert.deepEqual(entries.filter(e=>digits(e[0])!==digits(e[1])&&!/1\/8|1\/16|lub 2\./.test(e[0])),[])
})
test('v44: he plays, she is his partner',()=>{
 for(const [pl,en] of entries){
  assert.doesNotMatch(en,/\b(boyfriend|husband|fiancé|groom)\b/i,en)
  if(/partnerk|narzeczon|ukochan/i.test(pl))assert.doesNotMatch(en,/\b(he|him|his)\b/i,pl+'|'+en)
 }
})
test('v44: names of clubs, players and the hero are never translated',()=>{
 set44('en','GBP')
 assert.equal(lists.length,6)
 for(const n of people)for(const t of [n,n.toUpperCase(),'Alan '+n])assert.equal(say44(t),t)
 const nations=new Set(countries.map(x=>typeof x==='string'?x:x[0]))
 for(const [t,,] of teams)if(say44(t)!==t)assert.ok(entries.some(e=>e[0]===t),t)
 for(const name of ['Maj Gol','Jan Podanie','Mecz Sezon']){keep44(name);assert.equal(say44(name),name);assert.ok(say44('Zdobywca · '+name).endsWith(name))}
})
test('v44: figures, ordinals and grammar',()=>{
 set44('en','EUR')
 for(const [a,b] of [
  ['17. miejsce · cel 12.','17th place · target 12th'],['3. miejsce','3rd place'],['21. miejsce','21st place'],['11. miejsce','11th place'],
  ['Napastnik · 16 lat · Noga lewa','Forward · 16 years old · Left foot'],['Umowa na 2 sez.','Contract for 2 seasons'],
  ['1/4 · rewanż','Quarter-final · second leg'],['Puchar kraju · Polska · 1/8','National cup · Poland · Round of 16'],['Faza ligowa · 1/8','League phase · 1/8'],
  ['7,79 / 7,5','7.79 / 7.5'],['12 500 zł','€3,125'],['−250 zł','−€63'],['1,2 mln zł','€0.3M'],['9 lis','9 Nov'],['7 lipca 2026','7 July 2026'],['Oskar Lis','Oskar Lis']
 ])assert.equal(say44(a),b)
 assert.deepEqual([1,2,3,4,11,12,13,21,22,23,101,111].map(nth44),['1st','2nd','3rd','4th','11th','12th','13th','21st','22nd','23rd','101st','111th'])
})
test('v44: four currencies in both languages, and Polish with zł is untouched',()=>{
 set44('pl','PLN')
 for(const t of ['12 500 zł','Kariera · 7,5','„Tak”'])assert.equal(say44(t),t)
 set44('pl','EUR');assert.equal(say44('Pensja 12 000 zł za mecz').replace(/\s/g,' '),'Pensja 3000 € za mecz')
 set44('pl','GBP');assert.equal(say44('2,5 mln zł').replace(/\s/g,' '),'0,6 mln £')
 set44('en','PLN');assert.equal(coin44('12 500 zł'),'12,500 zł')
 set44('en','USD');assert.equal(say44('+8 zł za mecz'),'+$2 per match')
 set44('en','XYZ');assert.equal(say44('100 zł'),'100 zł')
 set44('pl','PLN')
})
test('v44: medals for money show an amount and keep their id',()=>{
 const c=Object.assign(rookie('Jan Lis','Napastnik',9),{})
 const money=badges(c).filter(b=>b.money)
 // v88: the three steps of the market value count in millions of euros now, so three fewer than before.
 assert.equal(money.length,14)
 assert.equal(badges(c).filter(b=>/^Wartość rynkowa w mln €-/.test(b.id)).map(b=>b.title.replace(/\u00a0/g,' ')).join(),'Wartość rynkowa · 10 mln €,Wartość rynkowa · 50 mln €,Wartość rynkowa · 150 mln €')
 for(const b of money){assert.match(b.id,/ w zł-\d+$/);assert.match(b.title,/ · [\d\s,]+(mln )?zł$/);assert.doesNotMatch(b.title,/w zł/)}
})
test('v44: in the colour-blind mode the teams differ by brightness',()=>{
 for(let i=0;i<teams.length;i+=3)for(let j=1;j<teams.length;j+=37){
  const a=teams[i],b=teams[j],kit={home:a[1],homeTrim:a[2],away:b[1],awayTrim:b[2],styles:[0,1]}
  if(!/^#[\da-f]{6}$/i.test(a[1]+'')||!/^#[\da-f]{6}$/i.test(b[1]+''))continue
  const k=kit44(kit)
  assert.ok(ratio44(k.home,k.away)>=3,[a[0],b[0],k.home,k.away].join())
  assert.equal(k.home,kit.home);assert.notEqual(k.away,k.awayTrim)
 }
})
test('v44: both pages carry the module, only the career carries the dictionary',()=>{
 const career=readFileSync(new URL('career.html',import.meta.url),'utf8'),match=readFileSync(new URL('one-touch.html',import.meta.url),'utf8')
 assert.ok(career.includes('Odprawa|')&&career.includes('ot44'))
 assert.ok(!match.includes('Odprawa|')&&match.includes('ot44'))
})
test('v91: a club that keeps its name keeps its letters in Turkish capitals',()=>{
 const p={lang:'',removeAttribute(){this.lang=''}},n={nodeType:3,data:'',parentNode:p,parentElement:p},root={nodeType:9,documentElement:{style:{setProperty(){}}},createTreeWalker:()=>({nextNode:()=>null})}
 let tell;class Eye{constructor(f){tell=f}observe(){}takeRecords(){return[]}}
 const show=(lang,text)=>{set44(lang);n.data=text;tell([{type:'characterData',target:n}]);return p.lang}
 set44('tr');watch44({document:root,MutationObserver:Eye})
 assert.equal(show('tr','Brighton Breakers'),'en');assert.equal(show('tr','Liga angielska 1'),'');assert.equal(show('tr','Leicester Hosiers'),'en');assert.equal(show('de','Leicester Hosiers'),'')
 set44('tr');assert.equal(say44('BRIGHTON BREAKERS'),'BRIGHTON BREAKERS');assert.match(say44('LIGA ANGIELSKA 1'),/^İNGİLTERE/)
 set44('pl')
})
