// v63: the end of a career and what is ahead. The player may announce the last
// season himself, every ground says goodbye in its own way, and the career ends
// with a page about it, not with the settings.
import {hash31} from './transfers31.mjs'
import {art36 as art63} from './panorama.mjs'
import {team,info,leaguePairs90,upcoming,person63,groupPairs83,firstLeg83,bar90,pool96,summerPairs97} from './world.mjs'
import {enter90,step90,rounds90} from './lands90.mjs'
import {friendly83} from './tour83.mjs'
import {ground50} from './side50.mjs'
import {nobody90} from './finals88.mjs'
const cap=n=>Math.max(0,Math.min(100,n))
export const from63=34
export const lastYear63=c=>c.last63?.season===c.season
export const canLast63=c=>!!c.world&&c.age>=from63&&!lastYear63(c)&&c.stage==='hub'&&!c.event&&c.seed==null&&!c.world.end
export function announce63(c){
 if(!canLast63(c))return false
 c.last63={season:c.season,age:c.age}
 c.ties[2]=cap(c.ties[2]+10);c.ties[1]=cap(c.ties[1]+5);c.morale=cap(c.morale+5)
 c.log.unshift('Ostatni sezon ogłoszony · kibice +10, drużyna +5')
 return true
}
// One more year after all. The goodbye cannot be taken back for free.
export function stay63(c){
 if(!c.last63||c.last63.season>=c.season)return false
 delete c.last63
 c.ties[2]=cap(c.ties[2]-10)
 c.log.unshift('Grasz dalej mimo pożegnania · kibice −10')
 return true
}
const quiet63=['Gospodarze wręczają ci koszulkę z podpisami obu drużyn.','Spiker rywali czyta twoje liczby. Trybuny słuchają w ciszy, a potem klaszczą.','Kapitan rywali prosi o wspólne zdjęcie przed pierwszym gwizdkiem.','Chłopiec do podawania piłek trzyma kartkę: „Dziękuję, że grałeś”.']
// The first line of the commentary in the announced season, once per opponent and ground.
export function goodbye63(c,f=upcoming(c)){
 if(!f||f.national||f.neutral88)return ''
 const name=team(f.opponent),met=(c.history||[]).filter(h=>h.against===name)
 if(!lastYear63(c)){
  const b=c.byes63?.findLast(x=>x.id===f.opponent)
  if(!b||f.home||met.some(h=>h.season>b.season))return ''
  return b.kind==='letter'?'Na trybunie wisi powiększony fragment twojego listu. Dawni kibice biją brawo.':'Dawni kibice pamiętają twoją rundę honorową. Zamiast gwizdów są brawa.'
 }
 if(met.some(h=>h.season===c.season&&h.ground50!=='neutral'&&!!h.away50===!f.home))return ''
 if(f.home){
  const left=c.world.calendar.filter(([,i])=>c.world.events[i]===f.t).length
  return f.t.kind==='league'&&left<=2?'To może być twój ostatni mecz przed własną publicznością. Cały stadion stoi.':''
 }
 const goals=met.reduce((n,h)=>n+(h.goals||0),0),ground=info(c.world,f.opponent).stadium.replace(/^Stadion · /,'')
 return ground+': '+(c.moves26?.some(m=>m.from===f.opponent)?'Twój dawny klub wiesza na trybunie transparent z twoim nazwiskiem.':
  goals>=5?'Strzelasz im od lat, a trybuny i tak biją brawo na pożegnanie.':quiet63[Math.floor(hash31(f.opponent,c.season,63)*quiet63.length)])
}
export function lastPanel63(c,btn){
 if(lastYear63(c))return '<div class="last63 on"><small>Ostatni sezon</small><strong>Ogłoszony</strong><p>Każdy stadion żegna cię po swojemu. Po sezonie zakończysz karierę albo zmienisz zdanie.</p></div>'
 return canLast63(c)?'<div class="last63"><small>Od 34. roku życia</small><strong>Ostatni sezon</strong><p>Możesz ogłosić, że to twój ostatni sezon. Kibice +10, drużyna +5 i pożegnanie na każdym stadionie. Zmiana zdania kosztuje kibice −10.</p>'+btn('last63','Ogłaszam ostatni sezon')+'</div>':''
}
// ---- Goodbye to a club ------------------------------------------------------
// After signing for somebody else: a lap of honour or a letter to the fans. The old
// club remembers it when the player comes to its ground and when he comes back.
const byes63={lap:'Runda honorowa',letter:'List do kibiców'}
export const canBye63=c=>c.stage==='report'&&!!c.world?.market?.signed&&!c.world.market.signed.loan&&!c.world.loan&&!c.world.market.fold&&!c.world.market.bye63
export function clubBye63(c,kind){
 if(!canBye63(c)||!byes63[kind])return false
 c.world.market.bye63=kind
 ;(c.byes63??=[]).push({id:c.world.me,kind,season:c.season})
 if(kind==='lap')c.morale=cap(c.morale+6)
 else c.ties[4]=cap(c.ties[4]+4)
 c.log.unshift(byes63[kind]+' · '+team(c.world.me))
 return true
}
export const welcome63=(c,id)=>{const b=c.byes63?.findLast(x=>x.id===id);return b?b.kind==='letter'?20:10:0}
export function byePanel63(c,{btn,panorama,esc}){
 const kind=c.world?.market?.bye63,name=esc(team(c.world.me))
 if(kind)return panorama(kind==='lap'?'runda-honorowa':'list-do-kibicow',byes63[kind],name,'cast24')+'<p>'+(kind==='lap'?'Obchodzisz boisko dookoła, a trybuny śpiewają twoje nazwisko. Tego nikt ci nie zabierze.':'Twój list wisi na bramie stadionu. Kibice robią mu zdjęcia i podpisują się pod spodem.')+'</p>'
 return canBye63(c)?'<h3>Pożegnanie z klubem</h3>'+btn('byeclub63lap','<strong>Runda honorowa</strong><span>Morale +6. Po powrocie do klubu kibice zaczynają 10 pkt wyżej.</span>','friendly offerPic '+art63('runda-honorowa'))+btn('byeclub63letter','<strong>List do kibiców</strong><span>Sponsorzy +4. Po powrocie do klubu kibice zaczynają 20 pkt wyżej.</span>','friendly offerPic '+art63('list-do-kibicow')):''
}
// ---- The whole career on one page ------------------------------------------
export function clubs63(c){
 const list=[]
 for(const h of c.history||[]){
  if(!h.score||!h.team||['national','qual'].includes(h.kind))continue
  let x=list.find(y=>y.team===h.team)
  if(!x)list.push(x={team:h.team,from:h.season,n:0,g:0,a:0})
  x.to=h.season;x.n++;x.g+=h.goals||0;x.a+=h.assists||0
 }
 return list
}
export function honours63(c){
 const all=new Map()
 for(const y of c.archive||[])for(const h of y.honors||[])if(h!=='Spadek')all.set(h,(all.get(h)||0)+1)
 return [...all].sort((a,b)=>b[1]-a[1])
}
export const goals63=(c,n=3)=>(c.history||[]).filter(h=>h.best?.distance>0).sort((a,b)=>b.best.distance-a.best.distance).slice(0,n)
export function epilogue63(c,{esc,row}){
 const clubs=clubs63(c),won=honours63(c),far=goals63(c),list=a=>a.map(([name,n])=>row(esc(name),'× '+n)).join('')
 return (clubs.length?'<h3>Kluby</h3><table class="split63"><tr><th></th><th>Mecze</th><th>Gole</th><th>Asysty</th></tr>'+clubs.map(x=>'<tr><td>'+esc(x.team)+'<small>'+(x.from===x.to?'Sezon '+x.from:'Sezony '+x.from+'–'+x.to)+'</small></td><td>'+x.n+'</td><td><b>'+x.g+'</b></td><td><b>'+x.a+'</b></td></tr>').join('')+'</table>':'')+
  (won.length?'<h3>Trofea i wyróżnienia</h3>'+list(won.slice(0,8))+(won.length>8?'<details><summary>Pozostałe wyróżnienia · '+(won.length-8)+'</summary>'+list(won.slice(8))+'</details>':''):'')+
  (far.length?'<h3>Najlepsze gole</h3>'+far.map(h=>row(h.best.distance+' m · '+esc(h.against||'')+'','Sezon '+h.season+(h.best.minute?' · '+h.best.minute+'′':''))).join(''):'')
}
// ---- The next matches -------------------------------------------------------
// The league and the league phase in Europe have a fixed order. A cup shows its day,
// the opponent comes with the draw.
export function ahead63(c,n=6){
 const w=c.world,list=[],round=new Map()
 for(const [date,i] of w?.calendar||[]){
  const t=w.events[i],k=round.get(i)??t.round
  round.set(i,k+1)
  // v95: the next season of a league from spring to autumn has no clubs yet.
  if(t.year95&&k>=rounds90(t))continue
  const national=['national','qual'].includes(t.kind),me=national?w.nation:w.me
  if(national&&!t.real83?!t.ids.includes(me):!(t.losers84&&k===t.round?t.losers84:t.alive?.length?t.alive:t.ids).includes(me))continue
  // v90: a club that rests or joins later has no match on this day.
  if((t.play90||t.bar90)&&k<enter90(t,me))continue
  // v83: the groups of the national teams are drawn before the first match.
  const drawn=t.friendly83?friendly83(w,t,k,groupPairs83):t.real83&&k<t.phase?groupPairs83(t,k):t.pool96&&k<t.phase?pool96(t,k):t.summer96&&k<t.phase?summerPairs97(t,k):null
  // v90: the return of a tie that is being played has the same two clubs.
  const back=k===t.round?t.first:k===t.round+1&&t.pairs?.length&&firstLeg83(t)?t.pairs:null
  const now=t.pairs?.length&&k===t.round?t.pairs:back?back.map(([a,b])=>[b,a]):t.kind==='league'?leaguePairs90(t,k):t.draw27?.[k]||drawn,pair=now?.find(p=>p.includes(me))
  if(now&&!pair)continue
  list.push({date,name:t.name,opponent:pair?.find(id=>id!==me),home:pair?pair[0]===me:null,...(pair?{}:t.kind==='league'?{wait90:'Podział tabeli'}:t.bar90?{wait90:bar90(t,step90(t,k).step)}:{}),...(pair&&ground50({t,me,opponent:pair.find(id=>id!==me),home:pair[0]===me,neutral88:k===t.round&&nobody90(t)})==='neutral'?{neutral88:true}:{})})
  if(list.length===n)break
 }
 return list
}
// The people on the other side of the table, the same for the whole career.
export const boss63=(c,id=c.world.me)=>person63(hash31(id,17,63))
export const agent63=c=>person63(hash31(c.number||0,c.origin||0,c.skin||0,41))
