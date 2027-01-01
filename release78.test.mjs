// v78: five more languages. node --test release78.test.mjs
import test from 'node:test'
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {words44} from './words44.mjs'
import {words78} from './words78.mjs'
import {made78,frames78,pairs78,tongues78} from './lang78.mjs'
import {grammar78,ending82} from './grammar78.mjs'
import {set44,say44,keep44,crest44,langs78} from './lang44.mjs'
import {teams,countries} from './season26.mjs'
const entries=words44.trim().split('\n').map(l=>l.split('|')),flat=t=>t.replace(/[\u00a0\u202f]/g,' ')
const money=/(?<!\p{L})zł(?!\p{L})/gu,digits=t=>(t.match(/\d+/g)||[]).sort().join()
test('v78: the game carries the languages of the folder lang78',()=>{
 assert.equal(readFileSync(new URL('words78.mjs',import.meta.url),'utf8'),made78(),'run node lang78.mjs')
 assert.deepEqual(langs78.map(l=>l[0]),['en',...tongues78,'pl'])
 assert.deepEqual(Object.keys(grammar78),tongues78)
})
for(const k of tongues78)test('v78: '+k+' is complete and clean',()=>{
 const all=new Map(pairs78(k)),own=words78[k].words.split('\n')
 assert.equal(own.length,words44.split('\n').length)
 assert.deepEqual(entries.filter(e=>!all.get(e[0])).map(e=>e[0]),[])
 for(const [pl,t] of all){
  assert.doesNotMatch(t,/[|`\\«»"“‟]/,pl+' → '+t)
  if(!/Staś|Świt|Sokół|Piła|Bór|Toruń|Śmigło|Wacław/.test(t))assert.doesNotMatch(t.replaceAll('zł',''),/[ąćęłńśźż]/,pl+' → '+t)
  // „1/8 finału” is a word in every language: Achtelfinale, oitavas de final.
  const plain=s=>digits(s.replace(/1\/8/g,'').replace(/8es de finale/g,'').replace(/(?:[İi]lk|Haftanın|Sezonun|Dünyanın) 11|[Ss]on 16/g,''))
  // Whoever starts „od 1. minuty” is „titular” in Spanish and Portuguese.
  // Stage 3 C1: the round of 32 is '1/16 finału' in Polish and a word of its own, with or without figures, elsewhere.
  if(!/\{/.test(pl)&&!(pl==='Od 1. minuty'&&/titular/i.test(t))&&pl!=='Zaczynacie od 1/16 finału')assert.equal(plain(t),plain(pl),pl+' → '+t)
  assert.equal((t.match(money)||[]).length,(pl.match(money)||[]).length,pl+' → '+t)
  assert.equal((t.match(/„/g)||[]).length,(t.match(/”/g)||[]).length+((pl.match(/„/g)||[]).length-(pl.match(/”/g)||[]).length),pl+' → '+t)
 }
 // A phrase with gaps uses only gaps that its Polish text has.
 for(const [pl,t] of all)if(pl.includes('{')){const n=pl.match(/\{#?\}/g)?.length||0;for(const [,i] of t.matchAll(/\{(\d)/g))assert.ok(+i<=n,pl+' → '+t);assert.doesNotMatch(t,/\{#?\}/,t)}
})
test('v78: he plays, she is his partner, in every language',()=>{
 const wrong={es:/\b(novio|marido|su prometido|futbolista femenina|jugadora)\b/i,pt:/\b(namorado|marido|noivo|jogadora)\b/i,de:/\b(dein Freund, mit dem du zusammen|Ehemann|Verlobter|Spielerin)\b/i,fr:/\b(petit ami|copain de vie|mari|fiancé|joueuse)(?!\p{L})/iu,it:/\b(fidanzato|marito|giocatrice)\b/i,
  nl:/\b(je vriendje|echtgenoot|je man|verloofde man|voetbalster|speelster)\b/i,tr:/(erkek arkadaş|kocan|kadın futbolcu)/i,id:/\b(suami|suamimu|pemain wanita|pesepak bola wanita)\b/i}
 for(const k of tongues78)for(const [pl,t] of pairs78(k))assert.doesNotMatch(k==='nl'&&/rywal|obrońc/i.test(pl)?t.replace(/\bje man\b/gi,''):t,wrong[k],pl+' → '+t) // in Dutch "your man" is also the opponent you mark
})
test('v78: names of clubs, players and the hero stay as they are',()=>{
 for(const k of tongues78){
  set44(k,'EUR')
  const own=new Set(entries.map(e=>e[0]))
  for(const [t] of teams)if(!own.has(t))assert.equal(say44(t),t,k)
  for(const name of ['Maj Gol','Jan Podanie','Mecz Sezon']){keep44(name);assert.equal(say44(name),name);assert.ok(say44('Zdobywca · '+name).endsWith(name))}
 }
})
test('v78: dates, ordinals, money and table heads of every language',()=>{
 const want={
  es:['Puesto 17 · objetivo: 12.º','7 de julio de 2026','9 nov','12.500 €','−63 €','0,3 M €','Octavos de final','PJ','60.000','«','»'],
  pt:['17º lugar · meta: 12º','7 de julho de 2026','9 nov','€ 12.500','−€ 63','€ 0,3 mi','Oitavas de final','J','60.000','“','”'],
  de:['Platz 17 · Ziel: Platz 12','7. Juli 2026','9. Nov.','12.500 €','−63 €','0,3 Mio. €','Achtelfinale','Sp','60.000','„','“'],
  fr:['17e place · objectif : 12e','7 juillet 2026','9 nov.','12 500 €','−63 €','0,3 M €','Huitièmes de finale','J','60 000','« ',' »'],
  it:['17º posto · obiettivo: 12º','7 luglio 2026','9 nov','12.500 €','−63 €','0,3 mln €','Ottavi di finale','G','60.000','«','»'],
  nl:['17e plaats · doel: 12e plaats','7 juli 2026','9 nov','€ 12.500','−€ 63','€ 0,3 mln.','Achtste finale','GS','60.000','“','”'],
  tr:['17. sıra · hedef: 12. sıra','7 Temmuz 2026','9 Kas','€12.500','−€63','€0,3 mn','Son 16 turu','O','60.000','“','”'],
  id:['Peringkat 17 · target: peringkat 12','7 Juli 2026','9 Nov','€12.500','−€63','€0,3 juta','16 besar','MN','60.000','“','”']}
 for(const k of tongues78){
  set44(k,'EUR')
  assert.deepEqual(['17. miejsce · cel 12.','7 lipca 2026','9 lis','50 000 zł','−250 zł','1,2 mln zł','1/8','M'].map(t=>flat(say44(t))),want[k].slice(0,8),k)
  assert.ok(flat(say44('60\u00a0000 widzów')).startsWith(want[k][8]),k)
  const said=flat(say44('Wybierasz „Snajper” i grasz'));assert.ok(said.includes(want[k][9])&&said.includes(want[k][10]),said)
  // The first and only season, two seasons, and the counter that is not a cup round.
  assert.match(say44('Umowa na 1 sez.'),/temporada$|Saison$|saison$|stagione$|seizoen$|sezon$|musim$/);assert.match(say44('Umowa na 2 sez.'),/temporadas$|Saisons$|saisons$|stagioni$|seizoenen$|sezon$|musim$/)
  assert.match(say44('Faza ligowa · 1/8'),/ · 1\/8$/)
 }
 set44('pl','PLN')
})
test('v78: every country and league has a crest of two or three letters',()=>{
 for(const k of tongues78){set44(k,'EUR');for(const x of countries){const n=typeof x==='string'?x:x[0];assert.match(crest44(n),/^[\p{L}]{1,3}$/u,k+' '+n)}}
 set44('pl','PLN')
})
test('v82: a Turkish ending follows the last vowel, also of a number',()=>{
 const say=(...w)=>w.map(([v,k])=>v+ending82(v,k)).join(' ')
 assert.equal(say(['Ali','in'],['Umut','den'],['Barış','i'],['Yağız','e'],['Marc','de'],['12','e'],['2026','de'],['40','de'],['3','de']),'Ali’nin Umut’tan Barış’ı Yağız’a Marc’ta 12’ye 2026’da 40’ta 3’te')
})
test('v82: capitals of the Turkish and the Dutch alphabet',()=>{
 set44('tr','EUR');assert.match(say44('ENERGIA'),/^ENERJİ$/);set44('pl','PLN')
})
test('long German names in the cabinet break with a hyphen',()=>{
 assert.match(readFileSync(new URL('./hub.template',import.meta.url),'utf8'),/html\[lang=de\] \.tile52 b\{[^}]*hyphens:auto/)
})
test('v88: counters and the marks of home and away speak the language of the phone',()=>{
 const away={en:'(A)',de:'(A)',es:'(F)',fr:'(E)',it:'(T)',pt:'(F)',nl:'(U)',tr:'(D)',id:'(T)'},home={en:'(H)',de:'(H)',es:'(C)',fr:'(D)',it:'(C)',pt:'(C)',nl:'(T)',tr:'(İ)',id:'(K)'}
 for(const k in away){set44(k,'EUR');assert.equal(say44('1 · Planty Kraków (W)'),'1 · Planty Kraków '+away[k]);assert.equal(say44('34 · Żyrafa Tychy (D)'),'34 · Żyrafa Tychy '+home[k]);assert.doesNotMatch(say44('Zadanie dnia · 0 z 2'),/ z /)}
 set44('pl','PLN')
})
