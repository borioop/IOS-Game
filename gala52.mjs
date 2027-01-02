// v52: a trophy, a lost final and the best player of the year get a scene of
// their own. Before, a won final was one line of text in the report.
import {champs83} from './tour83.mjs'
const cap=n=>Math.max(0,Math.min(100,Math.round(n)))
// The picture of every honour, a photo of the t52 family.
const art=[[/^Mistrzostwo( ·|$)/,'tarcza'],[/^Mistrzostwa stanowe/,'puchar'],[/^Puchar kraju/,'puchar'],[/^Puchar ligi/,'misa'],[/^Liga Elity/,'kolumna'],[/^Puchar Kontynentu/,'zagle'],[/^Puchar Odkrywców/,'kompas'],[/^Wielki Puchar/,'kolumna'],[/^Puchar Dwóch Oceanów/,'zagle'],[/^Superpuchar/,'misa'],[/^(\S+ )?Puchar /,'puchar'],
 [/^Mistrzostwa świata/,'piramida'],[/^Mistrzostwa (Europy|Ameryki|Afryki|Azji|Oceanii)/,'gwiazda'],[/^(Dywizja|Liga (Reprezentacji|Ameryki)) ?/,'pierscienie'],[/^Awans/,'schody'],[/^Kryształowa Piłka/,'krysztal'],[/^Kryształowy But/,'but'],
 [/^Król strzelców/,'siatka'],[/^Najlepszy asystent/,'strzala'],[/^Lider kanadyjskiej/,'strzaly'],[/^Młody zawodnik/,'lisc'],[/^Najlepszy w klubie/,'opaska'],[/^Najlepszy w lidze/,'laur'],[/^Piłkarz roku/,'obelisk'],
 [/^Jedenastka świata/,'globus'],[/^Jedenastka sezonu/,'jedenastka'],[/^Zawodnik turnieju/,'kwiat'],[/^Zawodnik meczu/,'szklana'],[/^Gol sezonu/,'kometa'],[/^Nagroda kibiców/,'szalik'],
 [/^Odkrycie sezonu/,'skala'],[/^Powrót roku/,'kintsugi'],[/^Nagroda za pomoc innym/,'dlonie'],[/^Nagroda fair play/,'gwizdek']]
export const trophy52=name=>art.find(([test])=>test.test(name))?.[1]??'klucz'
// v96: a trophy that still shares its picture gets a file name of its own, t52-<name>.webp (grafiki-trofea/GRAFIKI-TROFEA.md).
// Until that photo is in assets the class has no rule and the shared picture shows; a national super cup shows
// the super cup of a country first (mid52). bundle.mjs writes the shared rules first, then these.
const plain96=s=>s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'').replaceAll('ł','l').replace(/[^a-z0-9]+/g,'-').replace(/^-|-$/g,'')
// The two trophies of the north with photos named by the owner (grafiki-trofea/GRAFIKI-TROFEA.md).
const named96={'Letni Puchar Dwóch Lig':'gwiezdna-wieza','Puchar Kanady':'zloty-kielich'}
export const own52=name=>named96[name]||['misa','kolumna','zagle','puchar'].includes(trophy52(name))&&!/^(Liga Elity|Puchar Kontynentu)$/.test(name)?plain96(name.replace(/ · Ameryka \S+$/,'').replace(/^Mistrzostwa stanowe · /,'stanowe ')):''
export const mid52=name=>/^Superpuchar · /.test(name)?'superpuchar-kraju':''
// v96: the great cups of both Americas and every super cup are trophies of the team as well.
export const team52=name=>/^(Mistrzostwo ·|(\S+ )?Puchar |Superpuchar|Liga Elity|Mistrzostwa |Dywizja|Liga (Reprezentacji|Ameryki)|Awans)/.test(name)
// Awards for the season as a person. They bring no money and move no transfer.
export const minor52=['Gol sezonu','Nagroda kibiców','Odkrycie sezonu','Powrót roku','Nagroda za pomoc innym','Nagroda fair play','Jedenastka świata']

// ---- The scene after the last whistle ----
const scenes=[[/^Mistrzostwo ·/,'tytul','Mistrzowie'],[/^Puchar kraju/,'puchar','Puchar jest wasz'],[/^Puchar ligi/,'misa','Puchar ligi jest wasz'],[/^Superpuchar ·/,'misa','Superpuchar jest wasz'],[/^Liga Elity/,'elita','Najlepsi w Europie'],
 [/^Puchar Kontynentu/,'zagle','Kontynent jest wasz'],[/^Puchar Odkrywców/,'kompas','Odkryliście drogę na szczyt'],[/^Mistrzostwa świata/,'swiat','Mistrzowie świata'],
 ...champs83.map(([cup,t])=>[RegExp('^'+cup),'gwiazda',t]),[/^(Dywizja|Liga (Reprezentacji|Ameryki)) ?/,'pierscienie','Pierwsi wśród narodów'],[/^Awans/,'awans','Awans']]
export const scene52=name=>scenes.find(([test])=>test.test(name))||scenes[1]
export const push52=(c,scene)=>{(c.scenes52??=[]).push(scene);if(c.scenes52.length>4)c.scenes52.shift()}
export function open52(c){const s=c.scenes52?.[0];if(s?.kind!=='gala'||s.open)return false;s.open=true;return true}
// The gala waits for the end of the season, a cup is lifted before the report.
export const due52=(c,late)=>{const s=c.scenes52?.[0];return s&&(s.kind!=='gala'||late)?s:undefined}

// ---- The gala ----
// A thousand votes go round by the square of the score, so a clear winner looks clear.
export function votes52(pool,score){
 const top=pool.slice(0,30),raw=top.map(p=>Math.max(0,score(p))**2),sum=raw.reduce((a,b)=>a+b,0)||1
 return top.map((p,i)=>({id:p.id,name:p.name,club:p.club,g:Math.round(p.record??p.g),a:p.raw52??Math.round(p.a),r:Math.round(p.r*10)/10,votes:Math.round(1000*raw[i]/sum),...(p.id?{}:{me:true})}))
}
// Only the most important table with the player in the first three is a gala.
export function gala52(c,tables){
 const list=tables.map(([label,votes])=>({label,votes,place:votes.findIndex(p=>p.me)}))
 const crystal=list.find(t=>t.label==='Kryształowa Piłka')
 const vow=c.vow52
 let word
 if(vow&&vow.season<c.season){
  const t=list.find(t=>t.label===vow.label),kept=!!t&&t.place>=0&&t.place<vow.place
  const was=[c.ties[2],c.morale]
  word={kept,label:vow.label};c.ties[2]=cap(c.ties[2]+(kept?7:-3));if(kept)c.morale=cap(c.morale+5)
  const moved=[['kibice',c.ties[2]-was[0]],['morale',c.morale-was[1]]].filter(x=>x[1]).map(([k,n])=>k+' '+(n>0?'+':'−')+Math.abs(n)).join(', ')
  delete c.vow52
  if(kept)c.vows52=(c.vows52||0)+1
  c.log.push((kept?'Obietnica z gali dotrzymana':'Obietnica z gali bez pokrycia')+(moved?' · '+moved:''))
 }
 const stage=list.find(t=>t.place>=0&&t.place<3&&t.votes.length>2)
 if(stage)push52(c,{kind:'gala',label:stage.label,season:c.season,place:stage.place,top:stage.votes.slice(0,3),...(word?{word}:{})})
 return {place:crystal&&crystal.place>=0?crystal.place+1:undefined,stage:stage?.label}
}

// ---- What the season remembers for the awards ----
const kinds={volley:9,header:3}
// How good a goal looked, 0–100: distance first, then the way it was struck.
export function beauty52(a){
 const far=Math.min(46,Math.max(0,(a.distance||0)-8)*1.9)
 const how=a.restart==='free'?8:a.restart==='corner'?18:a.restart==='penalty'?-25:0
 const bend=a.kind==='header'?0:Math.min(8,Math.abs(a.gesture?.spin||0)*10)
 return Math.max(0,Math.min(100,Math.round(34+far+how+bend+(kinds[a.kind]||0)+(a.solo?6:0))))
}
export const year52=c=>c.year52?.season===c.season?c.year52:c.year52={season:c.season,missed:0,back:[0,0],fair:fair(c),good:good(c)}
const fair=c=>(c.ev49?.flags?.fair||0)+(c.ev49?.flags?.fairplay||0)
const good=c=>(c.shop?.life?.foundation||0)+(c.shop?.life?.academy||0)
export function round52(c,r,game){
 const y=year52(c)
 if(y.missed>=4&&!game.national){y.back[0]++;y.back[1]=Math.round((y.back[1]+r.rating)*10)/10}
 for(const a of r.actions||[])if(a.goal){
  const q=beauty52(a)
  if(!(y.goal?.q>=q))y.goal={q,distance:a.distance||0,minute:a.minute,against:game.name}
 }
}
export function missed52(c,injured){if(injured)year52(c).missed++}
// A fixed roll per season and club, so a reload cannot change the vote.
const roll=(...n)=>{let x=n.reduce((h,v)=>Math.imul(h^v,0x9e3779b1)>>>0,0x5bd1e995);x^=x>>>15;x=Math.imul(x,0x85ebca6b)>>>0;x^=x>>>13;return (x>>>0)/4294967296}
export function awards52(c,{tier,games,average,rank,xi}){
 const y=year52(c),won=[],bar=68+(3-tier)*4+Math.round(18*roll(c.season,c.world.me,7))
 if(y.goal?.q>=bar)won.push('Gol sezonu')
 if(games>=20&&average>=7&&c.ties[2]>=85)won.push('Nagroda kibiców')
 if(c.age<=22&&games>=15&&rank<10&&!(c.archive||[]).some(a=>a.tier<=tier))won.push('Odkrycie sezonu')
 if(y.missed>=4&&y.back[0]>=10&&y.back[1]/y.back[0]>=7.3)won.push('Powrót roku')
 if(good(c)>y.good&&good(c)>=2)won.push('Nagroda za pomoc innym')
 if(fair(c)>y.fair)won.push('Nagroda fair play')
 if(xi)won.push('Jedenastka świata')
 return won
}
export function medals52(c,family){
 const all=(c.archive||[]),n=name=>all.filter(a=>a.honors.includes(name)).length
 family('Podium Kryształowej Piłki',all.filter(a=>a.vote52<=3).length,[1,3,5])
 family('Jedenastka świata',n('Jedenastka świata'),[1,5])
 family('Gol sezonu',n('Gol sezonu'),[1,3])
 for(const name of ['Nagroda kibiców','Odkrycie sezonu','Powrót roku','Nagroda za pomoc innym','Nagroda fair play'])family(name,n(name))
 family('Obietnica z gali',c.vows52)
}
