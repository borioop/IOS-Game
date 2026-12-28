// v87: one look of the club, the profile, the training and the lifestyle in every language.
import test from 'node:test'
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {rookie,sign} from './career.mjs'
import {catalog} from './shop.mjs'
import {dayPanel58} from './day58.mjs'
import {set44,say44,langs78} from './lang44.mjs'
const file=n=>readFileSync(new URL(n,import.meta.url),'utf8'),hub=file('hub.mjs'),css=file('hub.template')
const part=(from,to)=>{const i=hub.indexOf(from);assert.ok(i>=0,from);return hub.slice(i,hub.indexOf(to,i))}
const player=()=>{const c=Object.assign(rookie('Jan Lis','Napastnik',9),{trial:4,stage:'offer',nationality:0});sign(c,0);c.event=false;c.energy=100;return c}
const v87=css.slice(css.indexOf('/* v87 ·'))
test('v87: the look does not depend on the language',()=>{
 assert.doesNotMatch(hub+file('shop.mjs')+css,/designPL|cardPL|briefPL|pitchPL|viewportPL/)
 assert.match(hub,/root\.classList\.add\('pitch87'\)/)
 // The page cannot be pinched larger: it used to stay enlarged on the next page.
 assert.equal((hub.match(/viewport/g)||[]).length>0,true);assert.match(hub,/user-scalable=no/)
})
test('v87: the surname lies on the shirt itself, without a plate',()=>{
 const shirt=part('function shirt87','\nfunction ')
 assert.doesNotMatch(shirt,/<rect/);assert.match(shirt,/fill="#fff"|fill:#fff|fill="white"/);assert.match(shirt,/aria-hidden="true"/);assert.match(shirt,/toLocaleUpperCase\(lang\(\)\)/)
})
test('v87: growth stands under the trainings and nowhere else',()=>{
 assert.match(part('function trainingRoom','\nfunction '),/growth87\(\)/);assert.doesNotMatch(part('function profile63','\n}'),/growth87|starPanel|healthPanel|bars47/)
})
test('v87: the task of the day tells how to do it and can be found',()=>{
 const c=player(),tools={card87:(a,b,t,body,faq)=>t+body+faq,line87:(a,b)=>'<div class="line87"><span>'+a+'</span><b>'+b+'</b></div>',meter:()=>'',guide:(q,t)=>'<details>'+q+t+'</details>'}
 const html=dayPanel58(c,tools,new Date(2026,11,28,12))
 if(html){assert.match(html,/id="dzien87"/);assert.match(html.replace(/<details>[\s\S]*?<\/details>/g,''),/<p>[^<]{8,}<\/p>/);assert.match(html,/prize87/)}
 assert.match(hub,/querySelector\('#dzien87'\)/);assert.doesNotMatch(hub,/dayCard58/)
})
test('v87: an open fold is known by its Polish title, its shelf and its order',()=>{
 const fold=part('const plain87','function stay65');assert.match(fold,/page44\.origin/);assert.match(fold,/\.shelf/);assert.match(fold,/seen\[key\]/)
 // The refusal of the season challenge keeps the place on the page.
 assert.match(hub,/id==='nodare61'\)\{const y=stay65\(\)/)
})
test('v87: a sponsor says what it pays and asks for, an offended one that it will be back',()=>{
 const c=player();c.shop={wear:0,pairs:{},life:{},staff:{},deals:{},block54:{0:c.played+6}}
 const rows=catalog(c).flatMap(g=>g.rows),deals=rows.filter(r=>r.id.startsWith('buyDeal')),staff=rows.filter(r=>r.id.startsWith('buyHire'))
 assert.equal(rows.find(r=>r.id==='buyDeal0').lock,'Marka obrażona · wróci za 6 spotk.')
 for(const r of deals)assert.ok(r.facts.filter(Boolean).some(f=>f[0]==='Stawka za mecz'),r.name)
 for(const r of staff)assert.ok(r.facts.filter(Boolean).some(f=>f[0]==='Czas umowy'),r.name)
})
test('v87: the photo of a card with facts takes the free height, the rows do not',()=>{
 assert.match(v87,/\.product:has\(\.facts87\) \.offerPic\{flex:1 0 auto;min-height:124px/);assert.match(v87,/\.facts87\{[^}]*flex:none/)
})
test('v87: stronger contrast reaches the named colours',()=>{
 assert.match(v87,/\.contrast44 \.pitch87\{--soft87:#fff;--mute87:#fff\}/)
})
test('v87: the new texts speak every language',()=>{
 const texts=['Warunki spełnione','Do celu brakuje 7','Droga do 9. gwiazdy','Zadania w tym tygodniu','Co daje trzecie zadanie?','Zrobione','Nowe zadanie czeka jutro.','Rzuty wolne · twój wynik / próg','Stałe fragmenty w klubie','Stałe fragmenty w kadrze',
  'Zaufanie idzie za średnią pięciu ostatnich ocen.','Rotacja. Raz grasz od początku, raz wchodzisz z ławki','Bonusy i kolejne sezony','Bonusy','Marka obrażona · wróci za 6 spotk.','Do końca umowy · 14 meczów','Buty „Uniwersalne” w pakiecie. Płatne tylko mecze w tej parze.',
  'Trzecie zadanie w tygodniu daje dodatkowo 12 000 zł i izotonik do torby.','Cieszynka · Nowa','Charakter · Nowy','Twój tytuł · Nowy','Rozwój']
 for(const [k] of langs78)if(k!=='pl'){
  const lost=[];set44(k,'PLN',(t,left)=>{const stays=left.filter(w=>w.length>2&&t.includes(w));if(stays.length)lost.push(t+' → '+stays)})
  for(const t of texts){const said=say44(t);if(k!=='en'||!/^Zrobione/.test(t))assert.notEqual(said,t,k+': '+t);assert.doesNotMatch(said,/\b(Droga|gwiazdy|Zadania|meczów|brakuje|pakiecie|Rotacja)\b/,k+': '+said)}
  assert.deepEqual(lost,[],k)
 }
})
