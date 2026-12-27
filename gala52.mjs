// v52: a trophy, a lost final and the best player of the year get a scene of
// their own. Before, a won final was one line of text in the report.
import {champs83} from './tour83.mjs'
const cap=n=>Math.max(0,Math.min(100,Math.round(n)))
// The picture of every honour, a photo of the t52 family.
const art=[[/^Mistrzostwo( ·|$)/,'tarcza'],[/^Puchar kraju/,'puchar'],[/^Puchar ligi/,'misa'],[/^Liga Elity/,'kolumna'],[/^Puchar Kontynentu/,'zagle'],[/^Puchar Odkrywców/,'kompas'],
 [/^Mistrzostwa świata/,'piramida'],[/^Mistrzostwa (Europy|Ameryki|Afryki|Azji|Oceanii)/,'gwiazda'],[/^(Dywizja|Liga (Reprezentacji|Ameryki)) ?/,'pierscienie'],[/^Awans/,'schody'],[/^Kryształowa Piłka/,'krysztal'],[/^Kryształowy But/,'but'],
 [/^Król strzelców/,'siatka'],[/^Najlepszy asystent/,'strzala'],[/^Lider kanadyjskiej/,'strzaly'],[/^Młody zawodnik/,'lisc'],[/^Najlepszy w klubie/,'opaska'],[/^Najlepszy w lidze/,'laur'],[/^Piłkarz roku/,'obelisk'],
 [/^Jedenastka świata/,'globus'],[/^Jedenastka sezonu/,'jedenastka'],[/^Zawodnik turnieju/,'kwiat'],[/^Zawodnik meczu/,'szklana'],[/^Gol sezonu/,'kometa'],[/^Nagroda kibiców/,'szalik'],
 [/^Odkrycie sezonu/,'skala'],[/^Powrót roku/,'kintsugi'],[/^Nagroda za pomoc innym/,'dlonie'],[/^Nagroda fair play/,'gwizdek']]
export const trophy52=name=>art.find(([test])=>test.test(name))?.[1]??'klucz'
export const team52=name=>/^(Mistrzostwo ·|Puchar |Liga Elity|Mistrzostwa |Dywizja|Liga (Reprezentacji|Ameryki)|Awans)/.test(name)
// Awards for the season as a person. They bring no money and move no transfer.
export const minor52=['Gol sezonu','Nagroda kibiców','Odkrycie sezonu','Powrót roku','Nagroda za pomoc innym','Nagroda fair play','Jedenastka świata']

// ---- The scene after the last whistle ----
const scenes=[[/^Mistrzostwo ·/,'tytul','Mistrzowie'],[/^Puchar kraju/,'puchar','Puchar jest wasz'],[/^Puchar ligi/,'misa','Puchar ligi jest wasz'],[/^Liga Elity/,'elita','Najlepsi w Europie'],
 [/^Puchar Kontynentu/,'zagle','Kontynent jest wasz'],[/^Puchar Odkrywców/,'kompas','Odkryliście drogę na szczyt'],[/^Mistrzostwa świata/,'swiat','Mistrzowie świata'],
 ...champs83.map(([cup,t])=>[RegExp('^'+cup),'gwiazda',t]),[/^(Dywizja|Liga (Reprezentacji|Ameryki)) ?/,'pierscienie','Pierwsi wśród narodów'],[/^Awans/,'awans','Awans']]
export const scene52=name=>scenes.find(([test])=>test.test(name))||scenes[1]
export const push52=(c,scene)=>{(c.scenes52??=[]).push(scene);if(c.scenes52.length>4)c.scenes52.shift()}
// What happens on the pitch with the medal already around the neck. One tap.
export function choices52(c,s){
 if(s.kind==='gala'){
  if(s.top[s.place]?.me!==true)return []
  if(s.place===0)return [
   {text:'Podziękuj rodzinie',said:'„Mamo, tato, to stoi u was na kredensie”.',fx:{M:8,K:2}},
   {text:'Podziękuj trenerowi',said:'„On uwierzył, kiedy inni patrzyli na zegarek”.',fx:{T:8}},
   {text:'Zaproś na scenę drużynę',said:'Siedmiu wbiega na scenę. Statuetka wraca bez zadrapania. Prawie.',fx:{D:8,K:1}},
   ...(c.life?.since?[{text:'Podziękuj partnerce',said:'„Wiesz, ile kolacji zjadłaś beze mnie. Ta nagroda jest też twoja”.',fx:{P:9}}]:[{text:'Podziękuj kibicom',said:'„Śpiewaliście także wtedy, gdy nie było o czym”.',fx:{K:8}}])]
  return [
   {text:'Pogratuluj zwycięzcy',said:'Pierwszy wstajesz z fotela. Kamera to widzi.',fx:{K:4,D:2}},
   {text:'„Za rok wrócę tu po swoje”',said:'Zdanie obiega wszystkie portale. Za rok ktoś je przypomni.',fx:{M:5},vow:true},
   {text:'Wyjdź przed bankietem',said:'Taksówka czeka od kwadransa. Puste krzesło też ktoś sfotografował.',fx:{M:3,K:-4,S:-3}}]
 }
 if(s.kind==='lost')return [
  {text:'Podaj rękę każdemu rywalowi',said:'Ich kapitan przytrzymuje dłoń dłużej. „Wrócicie tu”.',fx:{K:4,T:1}},
  {text:'Zbierz kolegów w kole',said:'Nikt nie mówi nic mądrego. Wystarczy, że stoicie razem.',fx:{D:6}},
  {text:'Idź prosto do szatni',said:'Medal ląduje na dnie torby. Drzwi zamykasz za sobą sam.',fx:{M:4,K:-3}}]
 if(s.kind==='up')return [
  {text:'Daj się ponieść na ramionach',said:'Z tej wysokości widać dom, z którego kiedyś biegało się na te mecze.',fx:{K:7}},
  {text:'Zostań na murawie z drużyną',said:'Ktoś wycina kawałek trawy na pamiątkę. Potem robi to pół składu.',fx:{D:6}},
  {text:'Zadzwoń do domu',said:'Po drugiej stronie słychać tylko sąsiadów, którzy już wiedzą.',fx:{M:7}}]
 const lift=s.captain&&!s.absent
 const last=lift?{text:'Oddaj trofeum najstarszemu w drużynie',said:'„Ty pierwszy”. Najstarszy w szatni płacze i wcale się z tym nie kryje.',fx:{D:7}}:
  {text:'Zostań na murawie z drużyną',said:'Światła gasną, a wy dalej siedzicie na środku boiska.',fx:{D:6}}
 return [
  {text:lift?'Podnieś trofeum pierwszy':'Oddaj medal dziecku z trybun',said:lift?'Metal jest zimny i cięższy, niż wyglądał w telewizji.':'Chłopiec z pierwszego rzędu nie puści tego medalu do matury.',fx:lift?{M:6,K:3}:{K:7}},
  last,
  {text:'Zadzwoń do domu',said:'Po drugiej stronie nikt nie może wydusić słowa. Tobie też nie idzie.',fx:{M:7}}]
}
const fields={T:[0,'trener'],D:[1,'drużyna'],K:[2,'kibice'],P:[3,'partnerka'],S:[4,'sponsorzy']}
export function answer52(c,i){
 const s=c.scenes52?.[0],x=s&&s.said==null&&choices52(c,s)[i]
 if(!x||s.kind==='gala'&&!s.open)return false
 const text=[]
 for(const [k,n] of Object.entries(x.fx)){
  const old=k==='M'?c.morale:c.ties[fields[k][0]]||0,now=cap(old+n)
  if(k==='M')c.morale=now
  else c.ties[fields[k][0]]=now
  if(now!==old)text.push((k==='M'?'morale':fields[k][1])+' '+(now>old?'+':'−')+Math.abs(now-old))
 }
 if(x.vow)c.vow52={season:c.season,place:s.place,label:s.label}
 s.said=x.said;s.fx=text.join(' · ')||'bez zmian'
 return true
}
export function open52(c){const s=c.scenes52?.[0];if(s?.kind!=='gala'||s.open)return false;s.open=true;return true}
export function close52(c){
 const s=c.scenes52?.[0]
 if(!s||s.said==null&&choices52(c,s).length)return false
 c.scenes52.shift();if(!c.scenes52.length)delete c.scenes52
 return true
}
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
