// v43: challenges inside the career. The coach gives a task for every match and
// three people offer a challenge for the season. A duel is played against the
// real numbers of another footballer. The medals and titles come from both.
import {crown83,title83} from './tour83.mjs'
import {athlete,upcoming,teamData,team,division,title,standings,tools40} from './world.mjs'
import {rounds90} from './lands90.mjs'
import {coach40} from './world40.mjs'
import {units41} from './rival41.mjs'
import {derby38} from './stakes38.mjs'
import {kin37} from './kin37.mjs'
import {cashLabel} from './shop.mjs'
import {panorama,art36} from './panorama.mjs'
import {briefs43,briefText43,briefDone43} from './brief43.mjs'
const cap=(n,max=100)=>Math.max(0,Math.min(max,Math.round(n)))
const mix=(...n)=>{let h=2166136261;for(const x of n)h=Math.imul(h^(x|0),16777619)>>>0;return Math.imul(h^h>>>15,2246822519)>>>0}

// ---- The task for one match ----
export function brief43(c){
 const f=upcoming(c)
 if(!c.world||f?.opponent==null)return
 if(c.brief43?.at===c.played&&c.brief43.me===f.me)return c.brief43
 const units=units41(c,f.opponent),bench=c.ties[0]<(c.world.role31?.need??42),role=c.role
 const front=['Napastnik','Skrzydłowy'].includes(role),mid=role==='Pomocnik',back=role==='Obrońca'
 const strong=c.world.power[f.opponent]-c.world.power[f.me],own=c.ability.reduce((a,b)=>a+b,0)/5
 const more=own>=70?1:0
 const weights={dystans:bench?0:units.keeper<60?4:1,cel:front?4:mid?1:0,gol:front?3:0,start:bench||back?0:strong>4?1:2,asysta:mid?4:front?2:1,
  klepka:mid?3:back?3:1,pewnosc:units.defence>=60?3:1,powietrze:front&&!bench?1:back?1:0,zero:back&&!bench?5:0,spokoj:back||derby38(f.me,f.opponent)?3:0,zmiana:bench?9:0}
 const last=c.briefs43?.last||[],pool=briefs43.filter(b=>weights[b.id]&&(!last.includes(b.id)||b.id==='zmiana'))
 let n=mix(c.played,c.season,f.me,f.opponent,c.number)%pool.reduce((s,b)=>s+weights[b.id],0)
 const pick=pool.find(b=>(n-=weights[b.id])<0)||pool[0]
 const need={cel:2+more,klepka:(back||mid?3:2)+more,pewnosc:3}[pick.id]||1
 return c.brief43={at:c.played,me:f.me,id:pick.id,need,who:f.national?'Selekcjoner':coach40(c,tools40)?.name}
}
export function briefPanel43(c,esc){
 const b=brief43(c),t=briefText43(b)
 if(!t)return ''
 const run=c.briefs43?.run||0
 return '<div class="brief43 '+art36('odprawa')+'"><small>'+(b.who==='Selekcjoner'?'Odprawa selekcjonera':'Odprawa · '+esc(b.who))+'</small><strong>'+t.title+'</strong><span>'+t.goal+'</span><b>'+(run%3===2?'Trener +2, drużyna +3':'Trener +2')+'</b></div>'
}
function closeBrief(c,r,b,national){
 if(!b)return
 const s=c.briefs43??={done:0,run:0,best:0,last:[]},t=briefText43(b),got=briefDone43(b,r),ok=got>=b.need
 s.last=[...s.last,b.id].slice(-2)
 s.run=ok?s.run+1:0;s.best=Math.max(s.best,s.run)
 const gains=[]
 if(ok){
  s.done++
  if(national)c.world.trust=cap(c.world.trust+2)
  else c.ties[0]=cap(c.ties[0]+2)
  gains.push((national?'Selekcjoner':'Trener')+' +2')
  if(s.run%3===0){c.ties[1]=cap(c.ties[1]+3);gains.push('drużyna +3 za trzecie z rzędu')}
 }
 r.brief43={title:t.title,goal:t.goal,ok,got,need:b.need,gain:gains.join(', ')}
}

// ---- The challenge for a season ----
// Every target grows with what the player did a year ago.
const lastYear=(c,test)=>(c.history||[]).filter(h=>h.season===c.season-1&&!['national','qual'].includes(h.kind)&&test(h)).length
const more=(n,from,to)=>Math.max(from,Math.min(to,Math.round(n*1.1)+1))
const igor='Igor',vow=c=>c.age<18?'Zuza':igor
const vows=[
 {id:'daleko',title:'Gole z daleka',rule:n=>'Gole z 20 m lub dalej · '+n,need:c=>more(lastYear(c,h=>h.best?.distance>=20),2,8),gain:a=>a.goal&&a.distance>=20,say:'„Z naszego podwórka strzelało się przez dwa garaże. Pokaż im.”'},
 {id:'powietrze',title:'Głową i z woleja',rule:n=>'Gole głową lub z woleja · '+n,need:c=>more(((c.character20?.aerial||0)+(c.character20?.volley||0))/Math.max(1,c.season-1),2,10),gain:a=>a.goal&&['header','volley'].includes(a.kind),say:'„Pamiętasz, ile razy piłka lądowała u sąsiadki? Teraz ma lądować w siatce.”'},
 {id:'mecze',title:'Zawsze na liście',rule:n=>'Mecze z golem lub asystą · '+n,need:c=>more(lastYear(c,h=>h.goals+h.assists>0),c.role==='Obrońca'?5:8,28),round:r=>r.goals+r.assists>0,say:'„Wycinam z gazety każdy skrót, w którym jesteś. Zostało mi pół zeszytu.”'},
 {id:'oceny',title:'Wielkie wieczory',rule:n=>'Mecze z oceną 8,0 lub wyższą · '+n,need:c=>more(lastYear(c,h=>h.rating>=8),3,20),round:r=>r.rating>=8,say:'„Mama ocenia cię surowiej niż gazety. Zrób tak, żeby musiała się zgodzić.”'}
]
const league=c=>c.world.events[division(c.world)]
const line=(t,id)=>Object.entries(t.stats).reduce((s,[key,x])=>Number(key.split('.')[1])===id?[s[0]+x[0],s[1]+x[1]]:s,[0,0])
const points=(t,id)=>{const [g,a]=line(t,id);return g+a}
const many={2:'dwa razy',3:'trzy razy',4:'cztery razy'}
const spot=(c,t)=>standings(t).indexOf(c.world.me)+1
function rivals(c){
 const w=c.world,t=league(c),seat=Math.max(0,['Napastnik','Pomocnik','Obrońca'].indexOf(c.role))*3+2,role=c.role==='Skrzydłowy'?'Napastnik':c.role
 const mine=c.ability.reduce((a,b)=>a+b,0)/5
 const of=(club,skip)=>w.rosters[club].map((id,j)=>j===skip||!id?null:{id,club,...athlete(c,id)}).filter(p=>p&&!p.retired&&p.role===role)
 const mate=of(w.me,seat).sort((a,b)=>b.level-a.level||a.id-b.id)[0]
 // The star of the league that is within reach: not the best one for a rookie.
 const stars=t.ids.filter(id=>id!==w.me).flatMap(id=>of(id)).sort((a,b)=>b.level-a.level||a.id-b.id)
 const star=stars.find(p=>p.level<=mine+22)||stars.at(-1)
 return {mate,star}
}
// What a footballer usually brings in a league season.
function usual(c,p){
 let points=0,games=0
 for(const [key,x] of Object.entries(c.world.records))if(Number(key.split('.')[1])===p.id){points+=x[0]+x[1];games+=x[2]}
 return games>9?points/games*rounds90(league(c)):p.level>c.world.power[p.club]?14:9
}
function expected(c){
 const w=c.world,t=league(c)
 return t.ids.filter(id=>w.power[id]>w.power[w.me]).length+1
}
// Three people, each with a different idea for the season.
export function offers43(c){
 const w=c.world
 if(!w||w.end||w.loan||c.dare43||c.dareSeason43===c.season)return []
 const t=league(c)
 if(t?.kind!=='league'||t.round>.35*2*(rounds90(t)/2))return []
 const {mate,star}=rivals(c),turn=c.season+c.number,v=vows[turn%vows.length],place=expected(c),n=t.ids.length
 const derby=t.ids.find(id=>derby38(w.me,id)),goal=place>3?place-1:place
 const year=c.archive?.at(-1),mine=year?.season===c.season-1?year.goals+year.assists:0
 const list=[]
 if(turn%2&&star){
  // Once you leave the star behind, the papers ask for twice or three times as much.
  const times=Math.max(1,Math.min(4,Math.round(mine/usual(c,star))))
  list.push({kind:'gwiazda',times,who:star.name,rival:star.id,club:w.me,pic:'pojedynek-gwiazda',title:'Pojedynek sezonu',text:times>1?'Gazety piszą już tylko o jednym: czy uzbierasz '+many[times]+' tyle co '+star.name+' ('+team(star.club)+').':'Gazety ustawiły was obok siebie: ty i '+star.name+' ('+team(star.club)+').',rule:times>1?'Gole i asysty w lidze: ponad '+many[times]+' tyle co '+star.name:'Więcej goli i asyst w lidze niż '+star.name,win:'Kibice +8, sponsorzy +5',lose:'Kibice −3'})
 }
 else if(mate){
  const start=Math.max(0,Math.round(.85*(mine-usual(c,mate))))
  list.push({kind:'szatnia',start,who:mate.name,rival:mate.id,club:w.me,pic:'pojedynek-szatnia',title:'Pojedynek w szatni',text:mate.name+' stawia przy twojej szafce siatkę z piłkami. Przegrany nosi ją do końca lata.'+(start?' Po zeszłym sezonie chce forów: '+start+' na start.':''),rule:'Więcej goli i asyst w lidze niż '+mate.name+(start?' · fory: '+start:''),win:'Drużyna +7, morale +5',lose:'Morale −5'})
 }
 list.push({kind:'slowo',who:vow(c),vow:v.id,need:v.need(c),pic:c.age<18?'siostra-boisko':'slowo-igora',title:v.title,text:vow(c)+': '+v.say,rule:v.rule(v.need(c)),win:(c.age<18?'Rodzina':'Igor')+' +12, morale +6',lose:'Bez kary'})
 if(derby!=null&&turn%3===0)list.push({kind:'trybuna',who:'Trybuna',club:w.me,derby:true,pic:'wyzwanie-trybun',title:'Derby są nasze',text:'Bębniarz z pierwszego rzędu prosi tylko o jedno: żeby w tym roku miasto nosiło wasze kolory.',rule:'Gol lub asysta w wygranych derbach',need:1,win:'Kibice +10',lose:'Kibice −2'})
 else list.push({kind:'trener',who:coach40(c,tools40)?.name,club:w.me,goal,pic:'plan-trenera',title:goal===1?'Tytuł':'Miejsce '+goal+' lub wyżej',text:'Na papierze jesteście na '+place+'. miejscu z '+n+'. Trener '+coach40(c,tools40)?.name+(goal<place?' papierowi nie wierzy.':' chce, żeby papier mówił prawdę.'),rule:title(division(w))+' · miejsce '+goal+(goal>1?' lub wyżej':''),win:'Trener +10, premia '+bonus(c),lose:'Trener −3'})
 return list
}
const prize=c=>Math.max(5,Math.round(c.salary*3))
const bonus=c=>cashLabel(prize(c))
export function takeDare43(c,i){
 const x=offers43(c)[i]
 if(!x||c.stage!=='hub'||c.seed!=null)return false
 c.dare43={...x,season:c.season,at:c.played,value:0}
 c.dareSeason43=c.season
 c.log.unshift('Wyzwanie sezonu · '+x.title)
 return true
}
// Two numbers for a duel, one number and a target for the rest.
export function progress43(c,d=c.dare43){
 if(!d)return
 if(d.rival){const t=league(c);return {mine:points(t,0),theirs:points(t,d.rival)*(d.times||1)+(d.start||0)}}
 if(d.kind==='trener'){const t=league(c);return {place:t.round?spot(c,t):0,goal:d.goal}}
 return {value:Math.min(d.need,d.value),need:d.need}
}
// A drawn duel costs nobody anything.
function settleDare(c,won){
 const d=c.dare43,p=progress43(c),all=c.dares43??={won:0,lost:0,duels:0,list:[]},notes=[]
 const add=(i,n,name)=>{const old=c.ties[i];c.ties[i]=cap(old+n);notes.push(name+' '+(n>0?'+':'−')+Math.abs(c.ties[i]-old))}
 if(won==null)all.drawn=(all.drawn||0)+1
 else if(won){
  all.won++;if(d.rival)all.duels++
  if(d.kind==='gwiazda'){add(2,8,'Kibice');add(4,5,'sponsorzy')}
  if(d.kind==='szatnia'){add(1,7,'Drużyna');c.morale=cap(c.morale+5);notes.push('morale +5')}
  if(d.kind==='trybuna')add(2,10,'Kibice')
  if(d.kind==='trener'){add(0,10,'Trener');const n=prize(c);c.cash=Math.round((c.cash+n)*100)/100;notes.push('premia '+cashLabel(n))}
  if(d.kind==='slowo'){const k=kin37(c),key=d.who===igor?'friend':'family';k[key]=cap((k[key]??50)+12);c.morale=cap(c.morale+6);notes.push((d.who===igor?'Igor':'Rodzina')+' +12','morale +6')}
 }else{
  all.lost++
  if(d.kind==='gwiazda')add(2,-3,'Kibice')
  if(d.kind==='szatnia'){c.morale=cap(c.morale-5);notes.push('Morale −5')}
  if(d.kind==='trybuna')add(2,-2,'Kibice')
  if(d.kind==='trener')add(0,-3,'Trener')
 }
 const score=d.rival?p.mine+' : '+p.theirs:d.kind==='trener'?p.place+'. miejsce':p.value+' / '+p.need
 const end={season:d.season,title:d.title,who:d.who,kind:d.kind,won,score,gain:notes.join(', ')||(won==null?'Obaj przy swoim':'Nikt nie ma pretensji')}
 all.list=[...all.list,end].slice(-20)
 delete c.dare43
 c.log.push((won?'Wygrane':won==null?'Nierozstrzygnięte':'Przegrane')+' wyzwanie · '+d.title+(notes.length?' · '+end.gain:''))
 return end
}
// Before the league table moves: the counters that come from the player's own match.
export function roundDare43(c,r,game,b,before){
 feats(c,r,game,before)
 closeBrief(c,r,b,game.national)
 const d=c.dare43
 if(!d||game.national)return
 if(d.kind==='slowo'){
  const v=vows.find(v=>v.id===d.vow)
  d.value+=v.gain?(r.actions||[]).filter(v.gain).length:Number(!!v.round(r))
 }
 if(d.derby&&derby38(game.me,game.opponent)&&r.score[0]>r.score[1]&&r.goals+r.assists>0)d.value++
}
// After the whole matchday. Also runs for a match the player had to miss.
export function closeDare43(c,r){
 const d=c.dare43
 if(!d)return
 const w=c.world,moved=d.club!=null&&d.club!==w.me||d.season!==c.season
 if(moved){
  delete c.dare43
  if(r)r.dare43={title:d.title,pic:d.pic,moved:true}
  return
 }
 const p=progress43(c)
 const won=d.rival?w.end&&p.mine>p.theirs:d.kind==='trener'?w.end&&p.place>0&&p.place<=p.goal:p.value>=p.need
 if(won||w.end){
  const end=settleDare(c,d.rival&&p.mine===p.theirs?null:!!won)
  if(r)r.dare43={...end,pic:won?'wyzwanie-wygrane':end.won==null?d.pic:'wyzwanie-przegrane',over:true}
 }else if(r)r.dare43={title:d.title,who:d.who,pic:d.pic,...p}
}
// The challenge on the club page: three envelopes, the one that runs, or how it ended.
export function darePanel43(c,esc,btn){
 const d=c.dare43,photo=(x,tag)=>panorama(x.pic,x.title,tag,'cast24')
 const stakes=x=>'<p class="stakes43"><span><b>Wygrana</b>'+x.win+'</span><span><b>Porażka</b>'+x.lose+'</span></p>'
 if(d){
  const p=progress43(c),all=p.theirs!=null?p.mine+p.theirs:0
  return '<article class="dare43 on">'+photo(d,'Wyzwanie sezonu · '+esc(d.who||''))+'<div class="body43">'+
   (p.theirs!=null?'<div class="duel43"><span>Ty</span><b>'+p.mine+' : '+p.theirs+'</b><span>'+esc(d.who.split(' ').at(-1))+'</span></div><div class="share43" style="--share:'+(all?100*p.mine/all:50)+'%"></div>':
    '<div class="count43"><b>'+dareLine43(p)+'</b>'+(p.need?'<meter aria-hidden="true" max="'+p.need+'" value="'+p.value+'"></meter>':'')+'</div>')+
   '<p>'+esc(d.rule)+'</p>'+stakes(d)+'</div></article>'
 }
 const last=c.dares43?.list.at(-1)
 return last?.season===c.season?panorama(last.won?'wyzwanie-wygrane':'wyzwanie-przegrane',last.score+' · '+(last.won?'Wygrane':last.won==null?'Remis':'Przegrane'),last.title,'cast24'):''
}
// v61: a choice that waits stands first on the club page. What to do is the largest
// line of every card, and a season without a challenge is a choice as well.
export function chooser61(c,esc,btn){
 const list=offers43(c)
 if(!list.length)return ''
 return '<section class="choose61"><h2>Wybierz wyzwanie na ten sezon</h2><p>Weź jedno. Postęp liczy się sam w zwykłych meczach.</p><div class="dares43">'+list.map((x,i)=>
  '<article class="dare43"><i aria-hidden="true" class="'+art36(x.pic)+'"></i><div><small>'+esc(x.who||'')+' · '+(x.kind==='trener'?'Trener':x.title)+'</small><strong>'+esc(x.rule).replace(/^(.*) · (\d+)$/,'<b>$2 ×</b> $1')+'</strong></div><p>'+esc(x.text)+'</p>'+
  '<p class="stakes43"><span><b>Wygrana</b>'+x.win+'</span><span><b>Porażka</b>'+x.lose+'</span></p>'+btn('dare'+i,'Wybieram')+'</article>').join('')+'</div>'+btn('nodare61','W tym sezonie bez wyzwania','quiet61')+'</section>'
}
export const dareStrip61=(c,btn)=>offers43(c).length?btn('dares61','<span><small>Wyzwanie sezonu</small><strong>Czeka na twój wybór</strong></span><em>Wybierz →</em>','day58 dare61 '+art36('trzy-koperty')):''
export function passDare61(c){
 if(!offers43(c).length)return false
 c.dareSeason43=c.season
 return true
}
// The two lines of the report: the coach's task and the challenge.
export function report43(r){
 const b=r.brief43,d=r.dare43
 return (b?b.ok?panorama('zadanie-wykonane',b.goal,'Zadanie trenera wykonane','cast24','<span>'+b.gain+'</span>'):'<div class="brief43 lost"><small>Zadanie trenera</small><strong>'+b.goal+'</strong><b>'+(b.need>1?b.got+' / '+b.need:'Tym razem nie')+'</b></div>':'')+
  (d?d.moved?'':panorama(d.pic,d.over?d.score+' · '+(d.won?'Wyzwanie wygrane':d.won==null?'Remis':'Wyzwanie przegrane'):dareLine43(d),d.title,'cast24',d.over?'<span>'+d.gain+'</span>':d.theirs!=null?'<span>Gole i asysty w lidze</span>':''):'')
}
export function titlePanel43(c,news=[],tag=''){
 const s=openTitles43(c),now=title43(c)
 return '<section class="titles43">'+panorama('tytul',now||'Bez tytułu','Tytuł pod nazwiskiem','cast24')+
  '<details'+(news.length?' open':'')+'><summary>Wybierz tytuł <b>'+s.open.length+' / '+titles43.length+'</b></summary>'+titles43.map((t,i)=>{
   const open=s.open.includes(t.name)
   return '<button type="button" data-id="title43x'+i+'" aria-pressed="'+(t.name===now)+'" '+(open?'':'disabled')+'>'+(news.includes(t.name)&&t.name!==now?tag:'')+'<strong>'+t.name+'</strong><span>'+t.need+'</span></button>'
  }).join('')+'</details></section>'
}
export function dareLine43(p){
 return p.theirs!=null?p.mine+' : '+p.theirs:p.goal?(p.place?p.place+'. miejsce':'Przed startem')+' · cel '+p.goal+'.':p.value+' / '+p.need
}

// ---- Counters for medals that no other module keeps ----
function feats(c,r,game,before){
 const s=c.feats43??={},add=(key,n=1)=>{if(n)s[key]=(s[key]||0)+n},[a,b]=r.score
 const goals=(r.actions||[]).filter(x=>x.goal),late=goals.filter(x=>x.added||x.minute>=90)
 add('wolne',goals.filter(x=>x.restart==='free').length)
 add('karne',goals.filter(x=>x.restart==='penalty').length)
 add('glowa',goals.filter(x=>x.kind==='header').length)
 add('koncowka',late.length)
 add('poczatek',goals.filter(x=>x.minute<=15).length)
 if(r.minutes<90&&!r.injury&&!r.red)add('lawka',r.goals)
 if(c.world.stars!=null&&r.rating>=10)add('dziesiatka')
 const past=new Set((c.history||[]).slice(0,-1).filter(h=>h.team&&!['national','qual'].includes(h.kind)).map(h=>h.team))
 if(!game.national&&r.goals&&past.has(team(game.opponent)))add('byly',r.goals)
 if(c.age>=35)add('weteran',r.goals)
 // Hidden ones.
 const secret=(key,on)=>{if(on)s[key]=1}
 secret('debiut',c.played===1&&r.goals>0)
 secret('naMarne',r.goals>=3&&a<b)
 secret('resztki',r.goals>0&&before.energy<=20)
 secret('sekundy',a-b===1&&late.length>0)
 secret('upor',(r.shots||0)-(r.onTarget||0)>=4&&r.goals>0&&a>b)
 secret('joker',r.goals>=3&&r.minutes<90)
 secret('oslabienie',!!r.red&&a>b)
 secret('szostka',a-b>=6)
 secret('rezyser',r.assists>=3&&!r.goals)
 secret('prezent',goals.some(x=>x.distance>=35))
}
const honors=(c,test)=>(c.archive||[]).reduce((n,a)=>n+a.honors.filter(h=>test(h,a)).length,0)
export function medals43(c,family){
 const s=c.feats43||{},d=c.dares43||{},year=(c.archive||[])
 family('Zadania z odprawy',c.briefs43?.done,[1,10,40,100,250])
 family('Zadania z rzędu',c.briefs43?.best,[3,5,8])
 family('Gole z rzutów wolnych',s.wolne,[1,5,15,40])
 family('Gole z rzutów karnych',s.karne,[1,10,25,50])
 family('Gole w końcówce',s.koncowka,[1,5,15,40])
 family('Gole w pierwszym kwadransie',s.poczatek,[1,10,30,75])
 family('Gole po wejściu z ławki',s.lawka,[1,5,15])
 family('Gole byłym klubom',s.byly,[1,5,15])
 family('Gole po trzydziestym piątym roku życia',s.weteran,[1,10,30])
 family('Wyzwania sezonu',d.won,[1,3,6,10,15])
 family('Wygrane pojedynki sezonu z gwiazdą ligi',d.duels,[1,3,6])
 family('Mistrzostwo kraju',honors(c,(h,a)=>h.startsWith('Mistrzostwo ·')&&a.tier===1),[1,3,5,10])
 family('Mistrzostwo niższej ligi',honors(c,(h,a)=>h.startsWith('Mistrzostwo ·')&&a.tier>1),[1,2])
 family('Awans',honors(c,h=>h==='Awans'),[1,2,4])
 family('Krajowy puchar',honors(c,h=>h.startsWith('Puchar kraju')),[1,3,5,10])
 family('Liga Elity',honors(c,h=>h==='Liga Elity'),[1,3,5])
 family('Puchar Kontynentu',honors(c,h=>h==='Puchar Kontynentu'),[1,2])
 family('Puchar Odkrywców',honors(c,h=>h==='Puchar Odkrywców'),[1])
 family('Mistrzostwo świata',honors(c,h=>/^Mistrzostwa świata/.test(h)),[1,2])
 family(title83(c),honors(c,h=>crown83(h)&&!/świata/.test(h)),[1,2])
 family('Dublet: liga i puchar',year.filter(a=>a.tier===1&&a.honors.some(h=>h.startsWith('Mistrzostwo ·'))&&a.honors.some(h=>h.startsWith('Puchar kraju'))).length,[1,3])
 family('Potrójna korona',year.filter(a=>a.tier===1&&a.honors.some(h=>h.startsWith('Mistrzostwo ·'))&&a.honors.some(h=>h.startsWith('Puchar kraju'))&&a.honors.includes('Liga Elity')).length)
 family('Mistrz w różnych krajach',new Set(year.filter(a=>a.tier===1&&a.honors.some(h=>h.startsWith('Mistrzostwo ·'))).map(a=>a.honors.find(h=>h.startsWith('Mistrzostwo ·')))).size,[2,3,5])
 family('Kryształowa Piłka',honors(c,h=>h==='Kryształowa Piłka'),[1,3,5])
 family('Kryształowy But',honors(c,h=>h.startsWith('Kryształowy But')),[1,3])
 family('Najlepszy w klubie',honors(c,h=>h==='Najlepszy w klubie'),[1,3,6])
 family('Najlepszy w lidze',honors(c,h=>h==='Najlepszy w lidze'),[1,3,5])
 family('Jedenastka sezonu',honors(c,h=>h==='Jedenastka sezonu'),[1,3,5,10])
 family('Najlepszy asystent',honors(c,h=>h.startsWith('Najlepszy asystent')),[1,3,5])
 family('Młody zawodnik roku',honors(c,h=>h==='Młody zawodnik roku'))
 family.secret=true
 const goals={}
 for(const h of c.history||[])goals[h.season]=(goals[h.season]||0)+(h.goals||0)
 for(const [name,on] of [
  ['Gol w debiucie',s.debiut],['Hat-trick w przegranym meczu',s.naMarne],['Gol na ostatnich nogach',s.resztki],['Zwycięski gol po dziewięćdziesiątej',s.sekundy],
  ['Cztery pudła i zwycięski uśmiech',s.upor],['Hat-trick z ławki',s.joker],['Wygrana mimo czerwonej kartki',s.oslabienie],['Sześć goli różnicy',s.szostka],
  ['Reżyser: trzy asysty bez gola',s.rezyser],['Gol z drugiego końca miasta',s.prezent],
  ['Dokładnie 23 gole w sezonie',Object.entries(goals).some(([n,g])=>g===23&&n<c.season)],
  ['Siatka z piłkami',c.dares43?.list.some(x=>x.won===false&&x.kind==='szatnia')]
 ])family(name,!!on)
 family.secret=false
}

// ---- A title under the name ----
export const titles43=[
 ['Nadzieja podwórka','Od początku kariery',()=>true],
 ['Prawa ręka trenera','40 zadań z odprawy',c=>c.briefs43?.done>=40],
 ['Człowiek z charakterem','3 wygrane wyzwania sezonu',c=>c.dares43?.won>=3],
 ['Zwycięzca pojedynków','3 wygrane pojedynki sezonu',c=>c.dares43?.duels>=3],
 ['Kat derbów','5 wygranych derbów lub klasyków',c=>(c.stakes39?.derby?.won||0)+(c.stakes39?.klasyk?.won||0)>=5],
 ['Człowiek ostatniej minuty','5 goli w końcówce',c=>c.feats43?.koncowka>=5],
 ['Mistrz stałych fragmentów','15 goli z rzutów wolnych',c=>c.feats43?.wolne>=15],
 ['Król powietrza','20 goli głową',c=>c.feats43?.glowa>=20],
 ['Człowiek słowa','5 dotrzymanych obietnic',c=>c.kept22>=5],
 ['Reprezentant','25 meczów w kadrze',c=>c.world?.caps>=25],
 ['Obieżyświat','Występy w 5 klubach',c=>new Set((c.history||[]).filter(h=>h.team&&!['national','qual'].includes(h.kind)).map(h=>h.team)).size>=5],
 ['Legenda klubu','250 meczów w jednym klubie',c=>c.world?.tenure>=250||c.badgeBook?.['Wierność klubowi-250']],
 ['Mistrz kraju','Mistrzostwo najwyższej ligi',c=>honors(c,(h,a)=>h.startsWith('Mistrzostwo ·')&&a.tier===1)>0],
 ['Król strzelców','Korona króla strzelców',c=>honors(c,h=>h.startsWith('Król strzelców'))>0],
 ['Zdobywca Kryształowej Piłki','Kryształowa Piłka',c=>honors(c,h=>h==='Kryształowa Piłka')>0]
].map(([name,need,open])=>({name,need,open}))
export function openTitles43(c){
 const s=c.titles43??={open:[]}
 for(const t of titles43)if(!s.open.includes(t.name)&&t.open(c))s.open.push(t.name)
 return s
}
export function title43(c){
 const s=openTitles43(c)
 return s.open.includes(s.pick)?s.pick:''
}
export function pickTitle43(c,i){
 const s=openTitles43(c),t=titles43[i]
 if(!t||!s.open.includes(t.name))return false
 s.pick=s.pick===t.name?undefined:t.name
 return true
}
