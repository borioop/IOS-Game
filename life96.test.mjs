// v96: the bottom bar has Życie in the place of Styl życia. Its tab has a switch of three parts:
// Relacje and Prywatne (the two chapters that left the club) and the old lifestyle page.
// The browser side is in life96-smoke.cjs.
import {test} from 'node:test'
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {set44,say44,life78,drill82,langs78} from './lang44.mjs'
const file=name=>readFileSync(new URL(name,import.meta.url),'utf8')
const hub=file('hub.mjs'),css=file('hub.template')
const body=name=>{const i=hub.indexOf('function '+name+'(');assert.ok(i>=0,name);return hub.slice(i,hub.indexOf('\n}\n',i))}

test('v96: five buttons in the same order, Życie in the fourth place',()=>{
  const nav=body('nav')
  assert.match(nav,/\['Klub',drill82\(\),'Graj',life78\(\),'Profil'\]/)
  assert.match(nav,/\['club','train','home','shop','profile'\]/)
  set44('pl','PLN');assert.equal(life78(),'Życie')
  const life={en:'Life',es:'Vida',pt:'Vida',de:'Leben',fr:'Vie',it:'Vita',nl:'Leven',tr:'Yaşam',id:'Hidup',pl:'Życie'}
  assert.deepEqual(Object.keys(life).sort(),langs78.map(([k])=>k).sort())
  for(const [k,word] of Object.entries(life)){set44(k,'PLN');assert.equal(say44(life78()),word,k);assert.notEqual(say44(drill82()),'',k)}
  set44('pl','PLN')
})

test('v96: the switch is a list of tabs of three parts, in ten languages',()=>{
  assert.match(hub,/const lifeParts96=\[\['relacje','Relacje'\],\['zycie','Prywatne'\],\['styl','Styl życia'\]\]/)
  const page=body('lifePage96')
  for(const bit of ['role="tablist"','aria-label="\'+life78()+\'"','role="tab"','aria-selected="\'+(id===now)+\'"','aria-controls="panel96"','role="tabpanel"','aria-labelledby="tab96\'+now+\'"'])assert.ok(page.includes(bit),bit)
  // The club and life tabs share the same active colour, underline and gradient.
  assert.match(css,/\.clubNav \.current,\.rankTabs \.selected,\.life96 \.on96\{color:var\(--lime\);border-color:var\(--lime\);background:linear-gradient/)
  assert.ok(page.includes('lifeIcon96(id)'))
  // A long word is never cut: smaller letters first, then a second line.
  assert.match(css,/\.life96 button\.two96>span\{white-space:normal;overflow-wrap:anywhere\}/)
  assert.doesNotMatch(css,/\.life96[^{}]*\{[^}]*(text-overflow:\s*ellipsis|overflow:\s*hidden)/)
  const words={en:['Relationships','Private','Lifestyle'],de:['Beziehungen','Privat','Lifestyle'],es:['Relaciones','Privado','Estilo de vida'],pt:['Relações','Pessoal','Estilo de vida'],fr:['Relations','Privé','Style de vie'],it:['Rapporti','Privato','Stile di vita'],nl:['Relaties','Privé','Levensstijl'],tr:['İlişkiler','Özel','Yaşam tarzı'],id:['Hubungan','Pribadi','Gaya hidup']}
  for(const [k,list] of Object.entries(words)){set44(k,'PLN');assert.deepEqual(['Relacje','Prywatne','Styl życia'].map(say44),list,k)}
  set44('pl','PLN')
})

test('v96: the part seen last is remembered on the phone, the lifestyle when nothing is',()=>{
  assert.match(body('keepLife96'),/store\(\)\.setItem\('ot\.life96',JSON\.stringify\(id\)\)/)
  assert.match(hub,/const lifePart96=\(\)=>\{const p=read\('ot\.life96'\);return lifeParts96\.some\(\(\[id\]\)=>id===p\)\?p:'styl'\}/)
  assert.match(body('openLife96'),/keepLife96\(id\);page='shop';save\(\);draw\(\)/)
  assert.match(hub,/else if\(id\.startsWith\('life96'\)\)\{const to=id\.slice\(6\);if\(!lifeParts96\.some\(\(\[k\]\)=>k===to\)\)return;openLife96\(to\)/)
})

test('v96: the club has no chapters Relacje and Życie any more, the tab Życie has their content',()=>{
  const club=body('clubPage33')
  assert.doesNotMatch(club,/\['relacje'|\['zycie'|privatePanel\(|moralePanel95\(|ties33\(|trust64\(/)
  for(const id of ['cele','umowa','rola','kadra','finanse'])assert.ok(club.includes("['"+id+"'"),id)
  const page=body('lifePage96')
  assert.match(page,/chapter33\(\['relacje','','Morale i relacje','Jak się czujesz i kto w ciebie wierzy',moralePanel95\(\)\+ties33\(\)\+coachPanel40\(\)\+trust64\(\)\]\)/)
  assert.match(page,/chapter33\(\['zycie','','Życie prywatne','Wolny wieczór: bliscy, drużyna albo nauka',privatePanel\(\)\]\)/)
  // Single pages: no row of chapters, only the lifestyle keeps its own.
  assert.equal(page.match(/chapters33\(/g).length,1)
  assert.match(page,/chapters33\('Działy stylu życia',life64\(\),at86\.part\)/)
  assert.match(hub,/if\(page==='shop'\)return lifePage96\(\)/)
})

test('v96: dots: each part by the old rule, the bottom bar when any part waits',()=>{
  assert.match(hub,/const lifeWaits96=c=>\(\{relacje:false,zycie:false,styl:dot86\(c,'shop'\)\}\)/)
  assert.match(body('nav'),/id==='shop'\?Object\.values\(lifeWaits96\(c\)\)\.some\(Boolean\)/)
  // Only the lifestyle part counts its goods as seen, the other two leave its dot lit.
  const page=body('lifePage96')
  assert.match(page,/if\(now==='styl'\)\{enter86\('shop'\)/)
  assert.match(page,/else\{enter86\('life'\)/)
})

test('v96: every old way to the two chapters opens the tab Życie on its part',()=>{
  // Dressing room gauges: Relacje (the weakest bond), Morale, Styl życia.
  assert.match(hub,/openLife96\(g\.part==='majatek'\?'styl':g\.part\)/)
  // The cards before the match: the ring of passes and the free evening.
  assert.match(hub,/if\(to==='ring'\|\|to==='life'\)\{openLife96\(to==='ring'\?'relacje':'zycie'\)/)
  // A matter of the shop (sponsor, boots, staff, bills) opens the lifestyle part.
  assert.match(hub,/if\(to==='shop'\)keepLife96\('styl'\)/)
  // Back from the ring of passes.
  assert.match(hub,/else if\(id==='ringBack'\)\{openLife96\('relacje'\)/)
  assert.doesNotMatch(hub,/#part-zycie'|page='club';draw\(\);root\.querySelector\('#ufnosc64'\)/)
})

test('v96: looking at Relacje or Prywatne leaves the dot of Styl życia lit, only its own part puts it out',async()=>{
  const {rookie,sign}=await import('./career.mjs'),{dot86,look86}=await import('./fresh86.mjs')
  const c=Object.assign(rookie('Jan Lis','Napastnik',9),{trial:4,stage:'offer',nationality:0});sign(c,0);c.event=false;c.season=2
  assert.ok(dot86(c,'shop'))
  look86(c,'life');assert.ok(dot86(c,'shop'),'relations and private life do not put out the lifestyle')
  look86(c,'shop');assert.equal(dot86(c,'shop'),false)
})

test('v96: the gauges of the dressing room lead only to parts the tab Życie knows',async()=>{
  const {bonds67}=await import('./gauge67.mjs'),{kin37}=await import('./kin37.mjs'),{rookie,sign}=await import('./career.mjs')
  const c=Object.assign(rookie('Jan Lis','Napastnik',9),{trial:4,stage:'offer',nationality:0});sign(c,0);c.life={since:1}
  kin37(c)
  assert.deepEqual([...new Set(bonds67(c).map(x=>x[2]))],['relacje','zycie'])
})
