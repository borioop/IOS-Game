// v40: a world that changes over twenty seasons. Clubs get owners, crises and
// golden generations, players move where their level fits, coaches come and go,
// and every summer leaves one page of news.
import {crown83,golden} from './tour83.mjs'
import {age55} from './count55.mjs'
import {leagues,clubsOf90,leagueEvents90,homeLeague90,reserve90,player90,year90,closed95,done95} from './lands90.mjs'
import {art36,panorama} from './panorama.mjs'
import {hash31} from './transfers31.mjs'
import {short90,tidy90} from './save90.mjs'
import {deal88,book88Deal,open88,rival88,money88} from './fees88.mjs'
const clamp=(x,a=0,b=100)=>Math.min(b,Math.max(a,x))
// Country and level of the league a club began in. Which clubs take part is asked from the
// career: one from before v90 plays with fewer leagues until its next season.
const home40=id=>{const l=leagues[homeLeague90(id)];return l?[l[1],l[2]]:[]}
const pool40=nation=>leagues.map((l,d)=>[l,d]).filter(([l])=>l[1]===nation)
// What pulls a club away from its usual level: points of strength and seasons.
export const kinds40={
 wlasciciel:{title:'Nowy właściciel',pic:'nowy-wlasciciel',push:15,years:6,text:'Inwestor obiecuje wielki klub w kilka lat'},
 kryzys:{title:'Kryzys finansowy',pic:'klub-w-kryzysie',push:-12,years:3,text:'Klub tnie wydatki i sprzedaje najlepszych'},
 pokolenie:{title:'Złote pokolenie',pic:'zlote-pokolenie',push:8,years:4,text:'Pięciu wychowanków naraz w pierwszym składzie'},
 upadlosc:{title:'Upadłość',pic:'zamknieta-brama',push:-9,years:4,text:'Klub zaczyna od nowa ligę niżej'},
 kadra:{title:'Złote pokolenie kadry',pic:'pokolenie-kadry',push:6,years:6,text:'Reprezentacja ma najlepszy rocznik od lat'}
}
export function saga40(w){return w.saga40??={clubs:{},drift:{},news:[],moments:[]}}
// Seen by the yearly change of strength: a story of the club and a slow drift.
export function push40(w,id){
 const s=w.saga40,x=s?.clubs[id]
 return s?(s.drift[id]||0)+(x?kinds40[x.kind].push:0):0
}
// A player grows until 24, holds his level and fades after 30. One in twenty is
// special and about one in eighty belongs to the best of his generation.
export function form40(id,age){
 const luck=(Math.imul(id,2654435761)>>>0)%1000
 const gift=luck<12?10:luck<60?5:0
 const curve=age<24?-Math.round((24-age)**1.35):age>30?-Math.round((age-30)**1.45):0
 return gift+curve
}
export const gem40=id=>(Math.imul(id,2654435761)>>>0)%1000<12
const group40=j=>j<3?0:j<6?1:j<10?2:3
// One summer or the change of a club level. The world gives its own dice.
function tell(c,s,kind,id,text,extra={}){
 s.news.push({kind,id,text,...extra})
 if(['wlasciciel','upadlosc','kadra','legenda'].includes(kind)||id===c.world.me)s.moments=[...s.moments,[c.season+1,kind,id,text]].slice(-60)
}
function begin(c,s,kind,id,text){
 if(id==null)return
 const old=s.clubs[id]
 s.clubs[id]={kind,since:c.season+1,until:c.season+1+kinds40[kind].years}
 if(old?.kind===kind)return
 tell(c,s,kind,id,text||kinds40[kind].text)
}
export function sagas40(c,h){
 const w=c.world,s=saga40(w),rnd=()=>h.rand(w),me=w.me,clubs40=clubsOf90(w)
 s.news=[]
 const tier=new Map(w.divisions.flatMap((ids,d)=>ids.map(id=>[id,leagues[d][2]])))
 const free=id=>!s.clubs[id]&&id!==w.loan?.id
 const pick=list=>list[Math.floor(rnd()*list.length)]
 // Results move the long drift a little: titles attract, relegation hurts.
 // v90: the champions are looked up once, not again for every club.
 const best=new Set(done95(w).map(t=>h.first(t)))
 for(const id of clubs40){
  const [,was]=home40(id)
  const won=best.has(id)
  s.drift[id]=Math.round(clamp((s.drift[id]||0)*.94+(rnd()-.5)*3.6+(won?.5:0)+(tier.get(id)>was?-.3:0),-9,9)*10)/10||0
 }
 for(const [id,x] of Object.entries(s.clubs))if(x.until<=c.season){
  delete s.clubs[id]
  // A quarter of the rich owners get bored and leave the bills behind.
  if(x.kind==='wlasciciel'&&rnd()<.25)begin(c,s,'kryzys',Number(id),'Właściciel się wycofał i zostawił rachunki')
 }
 const mine=!w.loan&&free(me)&&c.season>=3&&(c.season-(s.mine??-9))>=4
 let own=mine?rnd():1
 const claim=share=>{own-=share;return own<0&&(own=9,s.mine=c.season,true)}
 const strong=clubs40.filter(id=>free(id)&&id!==me&&tier.get(id)===1&&w.power[id]>=62)
 const middle=clubs40.filter(id=>free(id)&&id!==me&&tier.get(id)<=2&&w.power[id]<=88)
 begin(c,s,'wlasciciel',claim(.07)&&tier.get(me)<=3&&w.power[me]<=88?me:pick(middle))
 if(rnd()<.8)begin(c,s,'kryzys',claim(.05)?me:pick(strong.filter(free)))
 begin(c,s,'pokolenie',claim(.06)?me:pick(clubs40.filter(id=>free(id)&&id!==me)))
 // v80: after a title of the player's own country the golden generation is his.
 const crown=w.events.find(e=>crown83(e.name)&&e.winner===w.nation)
 if(c.season%2===0||crown){
  const nations=h.nations.filter(id=>!s.clubs[id]&&w.power[id]>=70)
  if(crown){
   s.clubs[w.nation]={kind:'kadra',since:c.season+1,until:c.season+1+kinds40.kadra.years}
   tell(c,s,'kadra',w.nation,golden(crown.name))
  }else begin(c,s,'kadra',rnd()<.12&&!s.clubs[w.nation]?w.nation:pick(nations))
 }
 // Bankruptcy happens below the top level. The club swaps places with the
 // strongest side of the level below, unless there is no level below.
 const euro=new Set((w.entries||[]).flat())
 const poor=clubs40.filter(id=>id!==w.me&&id!==c.home35?.id&&id!==w.loan?.id&&!euro.has(id)&&tier.get(id)===2&&!reserve90(id)&&!year90(w.divisions.findIndex(ids=>ids.includes(id))))
 const fold=w.fold40
 if(fold!=null||rnd()<.22){
  const id=fold??pick(poor),level=tier.get(id),[n]=home40(id)
  const from=w.divisions.find(ids=>ids.includes(id))
  const below=pool40(n).filter(([l])=>l[2]===level+1).flatMap(([,d])=>w.divisions[d]).filter(k=>k!==me&&!reserve90(k))
  if(below.length){
   const up=below.reduce((a,b)=>w.power[b]>w.power[a]?b:a),to=w.divisions.find(ids=>ids.includes(up))
   from[from.indexOf(id)]=up;to[to.indexOf(up)]=id
   delete s.clubs[id];begin(c,s,'upadlosc',id)
  }else{delete s.clubs[id];begin(c,s,'upadlosc',id,'Klub stracił licencję i buduje skład od zera')}
  delete w.fold40
 }
 return s
}
// Players outgrow their clubs. A better side of the same position group buys
// them and sends its weakest man the other way.
export function window40(c,h,own=null){
 const w=c.world,s=saga40(w),rnd=()=>h.rand(w),clubs40=clubsOf90(w)
 const cache=new Map(),look=id=>{let p=cache.get(id);if(!p)cache.set(id,p=h.athlete(c,id));return p}
 const sorted=clubs40.slice().sort((a,b)=>w.power[a]-w.power[b])
 const wanted=[]
 for(const club of clubs40)w.rosters[club].forEach((id,j)=>{
  const p=look(id)
  if(p.age>=18&&p.age<=31&&p.level>=w.power[club]+4)wanted.push([club,id,j,p])
 })
 for(let i=wanted.length-1;i>0;i--){const k=Math.floor(rnd()*(i+1));[wanted[i],wanted[k]]=[wanted[k],wanted[i]]}
 // v90: ninety deals for the first 414 clubs, and as many more as there are more clubs.
 const done=[],busy=new Set(),most=90*clubs40.length/414;let mine=0
 open88(w)
 for(const [club,id,j,p] of wanted){
  if(done.length>=most)break
  if(busy.has(id)||club===w.me&&mine>=1)continue
  const local=rnd()<.6,nation=h.country(club)
  const buyers=sorted.filter(k=>k!==club&&w.power[k]>=w.power[club]+3&&w.power[k]<=p.level+3&&(!local||h.country(k)===nation))
  if(!buyers.length)continue
  const to=buyers[Math.min(buyers.length-1,Math.floor(buyers.length*rnd()**.6))]
  if(to===w.me&&mine>=1)continue
  const slots=w.rosters[to].map((q,k)=>[q,k]).filter(([q,k])=>group40(k)===group40(j)&&!busy.has(q)&&look(q).level<p.level)
  if(!slots.length)continue
  const [out,at]=slots.reduce((a,b)=>look(b[0]).level<look(a[0]).level?b:a)
  w.rosters[to][at]=id;w.rosters[club][j]=out
  busy.add(id);busy.add(out)
  if(club===w.me||to===w.me)mine++
  // v88: the same market as for the player: a price, or nothing when a contract has run out.
  const luck=n=>hash31(id,c.season,n,88)
  const {fee}=deal88(w,{from:club,to,level:rival88(p.level),age:p.age,role:p.role,room:p.age<21?6:0,left:1+3*luck(1),noise:1+.3*luck(2),free:luck(3)<(p.age>27?.25:.06)})
  done.push({id,out,from:club,to,name:p.name,age:p.age,level:p.level,fee,top:book88Deal(w,to,fee).top})
 }
 // The three biggest deals of the summer and everything the player's own club did.
 const list=done.slice().sort((a,b)=>b.fee-a.fee||b.level-a.level)
 for(const d of list.filter((d,i)=>i<3||[d.from,d.to].includes(w.me)))
  tell(c,s,'transfer',d.to,d.name+', '+age55(d.age),{from:d.from,fee:d.fee,...(d.top>2?{top:3}:{})})
 // v88: the player's own move of this summer stands first.
 if(own?.sum88!=null)s.news.unshift({kind:'transfer',id:own.to,text:c.name+', '+age55(c.age),from:own.from,fee:own.sum88,...(own.top>2?{top:3}:{})})
 return done
}
// The best scorer among those who stop. His goals come from the record book.
export function legends40(c,gone){
 const w=c.world,s=saga40(w),sum=new Map()
 for(const [key,line] of Object.entries(w.records)){
  const id=Number(key.split('.')[1])
  if(gone.has(id))sum.set(id,(sum.get(id)||0)+line[0])
 }
 const best=[...sum].sort((a,b)=>b[1]-a[1])[0]
 if(best&&best[1]>=40)tell(c,s,'legenda',gone.get(best[0]).club,gone.get(best[0]).name+' kończy karierę. Gole · '+best[1])
}
// The record book keeps everyone who plays and the best of those who stopped. `lean`: men who
// stopped far away and are among the best nowhere leave it too. A name once gone never comes
// back, so this waits until there are more leagues than the clouds could hold otherwise.
export function trim40(c,h,lean=(c.world.divisions?.length||0)>64){
 const w=c.world,total=new Map(),shelf=new Map()
 const old=Object.entries(w.records).filter(([key])=>{const id=Number(key.split('.')[1]);return id>0&&(id<1000001||id>=player90)&&h.athlete(c,id).retired})
 for(const [key,line] of old){
  const [club,id]=key.split('.')
  const t=total.get(id)||[0,0,0];t[0]+=line[0];t[1]+=line[1];t[2]+=line[5];total.set(id,t)
  shelf.set(club,[...(shelf.get(club)||[]),[key,line]])
 }
 const keep=new Set(),short=short90(c,h)
 for(const rows of shelf.values())for(const [i,n,least] of [[0,2,25],[1,1,20],[5,1,25]])
  rows.sort((a,b)=>b[1][i]-a[1][i]).slice(0,n).forEach(([key,line])=>line[i]>=least&&keep.add(key))
 // v90: far away a man stays with all his lines or not at all, so his sums never change.
 const known=new Set([...keep].map(key=>key.split('.')[1]))
 for(const [key] of old){
  const id=key.split('.')[1],[g,a,clean]=total.get(id)
  if(!keep.has(key)&&(g<100&&a<70&&clean<80||lean&&short.gone.has(key)&&!known.has(id)))delete w.records[key]
 }
 // A short spell at a former club without numbers does not need a line.
 const now=new Set(w.rosters.flatMap((ids,club)=>(ids||[]).map(id=>club+'.'+id)))
 for(const [key,line] of Object.entries(w.records))
  if(!key.endsWith('.0')&&!now.has(key)&&line[0]+line[1]+line[5]<8)delete w.records[key]
 // v96: and the men of lower leagues far away who are on no list (see short90).
 if(lean)for(const key of short.low)delete w.records[key]
 tidy90(c,h,short.exact)
}
// Coaches. Each has one habit that changes how his trust grows.
export const styles40=[
 ['ojciec','Ojciec szatni','Po porażce zaufanie spada o połowę wolniej'],
 ['zamordysta','Twarda ręka','Ocena od 7,5: trener +1 · poniżej 6: trener −1'],
 ['taktyk','Taktyk','Cztery celne podania w meczu: trener +1'],
 ['odkrywca','Odkrywca talentów','Do 22 lat ocena od 7: trener +1'],
 ['wizjoner','Wizjoner','Gol lub asysta w wygranym meczu: trener +1']
]
export function coach40(c,h){
 const w=c.world
 if(!w)return
 let t=w.coach40
 if(t?.club!==w.me){
  const call=w.call40?.club===w.me?w.call40:null
  if(t)s40met(c,t)
  t=w.coach40={club:w.me,name:call?.name||h.person(c,w.me),style:call?.style??Math.floor(h.rand(w)*styles40.length),since:c.season,...(call?{friend:1}:{})}
  if(call){c.ties[0]=Math.max(c.ties[0],70);delete w.call40}
 }
 return t
}
function s40met(c,t){
 const list=c.coaches40??=[]
 list.push({name:t.name,club:t.club,from:t.since,to:c.season,trust:t.trust??c.ties[0]})
}
// A verdict after half a season or at the end of it. Expected place comes from
// the strength of the squads.
export function verdict40(c,h,winter){
 const w=c.world,t=coach40(c,h),s=saga40(w)
 if(!t||w.loan)return
 const d=w.divisions.findIndex(ids=>ids.includes(w.me)),year=year90(d)
 // v95: from spring to autumn the season ends in the winter, and the summer is its middle.
 const e=winter&&year?w.events.find(x=>x.closed95!=null&&x.ids.includes(w.me)):winter?w.events[d]:w.events.find(x=>x.kind==='league'&&x.ids.includes(w.me))
 if(!e)return
 const half=year?!winter:winter
 const place=h.table(e).indexOf(w.me)+1
 const expected=e.ids.filter(id=>w.power[id]>w.power[w.me]).length+1
 // v90: three places are a lot in a league of ten clubs, so the places count by its size.
 const roll=h.rand(w),bad=Math.round((place-expected)*(e.rule90?Math.max(1,18/e.ids.length):1))
 const fate=bad>=(half?7:5)?roll<(half?.6:.7)?'zwolniony':'' :half?'':bad<=-4&&roll<.35?'awans':roll<.13?'koniec':''
 if(!fate)return
 const old={...t},trust=c.ties[0]
 s40met(c,{...t,trust})
 w.coach40={club:w.me,name:h.person(c,w.me),style:Math.floor(h.rand(w)*styles40.length),since:c.season+(winter?0:1),fresh:1}
 c.ties[0]=Math.round(50+(trust-50)*.35)
 const text=old.name+(fate==='zwolniony'?' traci posadę. ':fate==='awans'?' odchodzi do silniejszego klubu. ':' kończy pracę w klubie. ')+'Nowy trener to '+w.coach40.name
 if(!winter)tell(c,s,'trener',w.me,text)
 c.log.unshift('Nowy trener · '+w.coach40.name+' · zaufanie '+trust+' → '+c.ties[0])
 // He remembers who played for him.
 if(fate==='awans'&&trust>=80){
  const better=clubsOf90(w).filter(id=>id!==w.me&&!reserve90(id)&&w.power[id]>=w.power[w.me]+4&&w.power[id]<=w.power[w.me]+14)
  if(better.length)w.call40={club:better[Math.floor(h.rand(w)*better.length)],name:old.name,style:old.style,season:c.season+1,trust}
 }
 return fate
}
export function roundCoach40(c,r,h,before){
 const t=coach40(c,h)
 if(!t)return
 const [a,b]=r.score,style=styles40[t.style][0],rating=r.rating||6
 let n=0
 if(style==='ojciec'&&a<b&&c.ties[0]<before.ties[0])n=Math.ceil((before.ties[0]-c.ties[0])/2)
 if(style==='zamordysta')n=rating>=7.5?1:rating<6?-1:0
 if(style==='taktyk'&&(r.completedPasses||0)>=4)n=1
 if(style==='odkrywca'&&c.age<=22&&rating>=7)n=1
 if(style==='wizjoner'&&a>b&&(r.goals||r.assists))n=1
 const now=clamp(c.ties[0]+n)
 if(now!==c.ties[0]){
  c.log.push(styles40[t.style][1]+' · '+t.name+' · trener '+(n>0?'+':'−')+Math.abs(now-c.ties[0]))
  c.ties[0]=now
 }
 t.trust=c.ties[0]
 if(c.ties[0]>=80&&!t.won){t.won=1;c.trusted40=(c.trusted40||0)+1}
}
export function medalsWorld40(c,family){
 family('Trenerzy w karierze',(c.coaches40?.length||0)+Number(!!c.world?.coach40),[3,6,10])
 family('Trenerzy, którzy ci zaufali',c.trusted40||0,[1,3,6])
}
// Scenes for the player's own club. They use the rules of the private stories.
const own=(c,kind)=>c.world?.saga40?.clubs[c.world.me]?.kind===kind&&c.world.saga40.clubs[c.world.me].since===c.season
export const chains40={
 inwestor40:{title:'Nowy właściciel',when:c=>own(c,'wlasciciel'),again:c=>c.world.saga40?.clubs[c.world.me]?.since,lines:[
  ['nowy-wlasciciel','Trzy czarne auta stoją pod szatnią. Nowy właściciel chce twojej twarzy na pierwszym plakacie projektu.','Zgódź się na sesję',{S:7,M:4,K:-3},'Zaproś go najpierw do szatni',{D:7,T:3},[1,10],[1,10]],
  ['hit-lata','Klub przedstawia kolejnego gracza na twoją pozycję. Kosztował więcej niż cały skład sprzed roku.','Przywitaj go i zostań po treningu',{T:7,D:4,E:-4},'Powiedz mediom, że miejsce trzeba wygrać',{M:6,K:4}]]},
 kryzys40:{title:'Puste konto klubu',when:c=>own(c,'kryzys'),again:c=>c.world.saga40?.clubs[c.world.me]?.since,lines:[
  ['prezes','Pensje spóźniają się drugi miesiąc. Prezes pyta, czy kadra poczeka do końca kwartału.','Przekonaj szatnię, żeby zaczekała',{D:7,K:6,M:-3},'Poproś o wypłatę zgodną z umową',{M:4,D:-3},[1,9],[1,9]],
  ['klub-w-kryzysie','Klub gasi światła po treningu, żeby oszczędzić na prądzie. Magazynier od miesiąca pracuje za darmo.','Zorganizuj zbiórkę w szatni',{D:8,K:5,PLN:-15},'Zagraj w pokazowym meczu dla kibiców',{K:9,E:-5}]]},
 pokolenie40:{title:'Pięciu z jednego rocznika',when:c=>own(c,'pokolenie'),again:c=>c.world.saga40?.clubs[c.world.me]?.since,lines:[
  ['zlote-pokolenie','Pięciu chłopaków z akademii wchodzi do szatni w tym samym tygodniu. Wszyscy znają twoje gole na pamięć.','Weź ich pod swoje skrzydła',{D:9,E:-3},'Zagrajcie na treningu pięciu na pięciu',{T:6,M:5}]]},
 trener40:{title:'Nowy trener',when:c=>!!c.world?.coach40?.fresh&&c.world.coach40.club===c.world.me,again:c=>c.world.coach40?.name+c.world.coach40?.since,lines:[
  ['nowy-trener','{trener} zaczyna od rozmów w cztery oczy. Pyta cię, co w tej drużynie trzeba zmienić.','Powiedz szczerze, co nie działa',{T:8,D:-2},'Poproś, żeby najpierw poznał ludzi',{D:6,T:3}],
  ['odejscie-trenera','Dawny trener zostawił na twoim krześle kartkę z ustawieniem, które ćwiczyliście tylko we dwóch.','Pokaż ją nowemu trenerowi',{T:9},'Zachowaj ją i zadzwoń do dawnego trenera',{M:7,F:2}]],
  start:c=>(c.coaches40?.at(-1)?.trust||0)>=70?1:0},
 telefon40:{title:'Telefon od trenera',when:c=>!!c.world?.call40&&c.world.call40.season<=c.season&&!c.world.call40.told,again:c=>c.world.call40?.name+c.world.call40?.season,lines:[
  ['telefon-trenera','{dawnytrener} prosi o kawę z dala od kamer. W nowym klubie brakuje mu kogoś, komu ufa. Zimą przyśle ofertę.','Powiedz, że wysłuchasz',{M:6,T:-4},'Powiedz, że tu masz jeszcze coś do zrobienia',{K:5,T:5}]]}
}
export function text40(c,text){
 const w=c.world
 return text.includes('trener}')?text.replace('{trener}',w?.coach40?.name||'Nowy trener').replace('{dawnytrener}',w?.call40?.name||c.coaches40?.at(-1)?.name||'Dawny trener'):text
}
// The page of news shown once, between two seasons.
export function summerPage40(c,h){
 const w=c.world,s=w.saga40,esc=h.esc,past=w.history.at(-1)?.history||[]
 // The season that has just ended may have had fewer leagues than the new one.
 const champions=past.filter(([name,id],d)=>id!=null&&leagues[d]?.[0]===name&&leagues[d][2]===1)
 const order=['upadlosc','trener','wlasciciel','kadra','pokolenie','kryzys','legenda']
 const mine=x=>x.id===w.me||x.from===w.me||x.kind==='kadra'&&x.id===w.nation
 // A title of the player's own country is the first news of the summer.
 const crown=x=>x.kind==='kadra'&&x.id===w.nation&&x.text.startsWith('Mistrzowie')
 const list=s.news.filter(x=>x.kind!=='transfer').sort((a,b)=>Number(crown(b))-Number(crown(a))||Number(mine(b))-Number(mine(a))||order.indexOf(a.kind)-order.indexOf(b.kind))
 const pics={trener:'nowy-trener',legenda:'koniec-kariery'},titles={trener:'Zmiana na ławce',legenda:'Koniec kariery'}
 const deals=s.news.filter(x=>x.kind==='transfer'),crest=id=>h.badge?h.badge(id):''
 return '<div class="lato40">'+panorama('lato-w-futbolu','Lato '+(2025+c.season),'Świat futbolu','major')+
  list.map(x=>'<article class="news40 '+art36(pics[x.kind]||kinds40[x.kind].pic)+(mine(x)?' mine40':'')+'"><small>'+(titles[x.kind]||kinds40[x.kind].title)+'</small><div class="club68">'+crest(x.id)+'<strong>'+esc(h.team(x.id))+'</strong></div><span>'+esc(x.text)+'</span></article>').join('')+
  (deals.length?'<div class="deals40">'+panorama('hit-lata','Transfery lata','Rynek','minor')+deals.map(x=>'<div class="'+(mine(x)?'mine40':'')+'"><b>'+esc(x.text)+(x.fee==null?'':'<em>'+(x.fee?money88(x.fee):'Wolny transfer')+'</em>')+'</b>'+(x.top?'<small>Rekord transferowy świata</small>':'')+'<span class="move68">'+crest(x.from)+'<span>'+esc(h.team(x.from))+'</span><i>→</i>'+crest(x.id)+'<span>'+esc(h.team(x.id))+'</span></span></div>').join('')+'</div>':'')+
  '<div class="champs40"><h3>Mistrzowie</h3>'+champions.concat(past.filter(x=>crown83(x[0])&&x[1]!=null)).map(x=>'<div>'+crest(x[1])+'<span>'+esc(x[0])+'</span><b>'+esc(h.team(x[1]))+'</b></div>').join('')+'</div></div>'
}
export function chronicle40(c,h){
 const s=c.world?.saga40
 if(!s?.moments.length)return ''
 const titles={trener:'Zmiana na ławce',legenda:'Koniec kariery',transfer:'Transfer'}
 return panorama('historia','Kronika świata','Wydarzenia lata','minor')+'<div class="chron40">'+s.moments.slice().reverse().slice(0,24).map(([season,kind,id,text])=>
  '<div><i>'+(2025+season)+'</i><b>'+h.esc(h.team(id))+'</b><span>'+(titles[kind]||kinds40[kind].title)+(['trener','legenda','transfer'].includes(kind)?' · '+h.esc(text):'')+'</span></div>').join('')+'</div>'
}
