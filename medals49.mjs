// v49: the medals of Appendix B that no other module kept. A medal counts only
// what a match or a decision really records. None needs luck in a game of
// chance, a purchase or an advert.
import {styles47,level47} from './form47.mjs'
import {owned94,have93,all93,rank48} from './shop.mjs'
const clubGame=h=>h.team&&!['national','qual'].includes(h.kind)
// What the count starts from. A career older than this version cannot prove
// that it never drank or never changed boots.
const book49=c=>c.feats49??={from:c.season,...(c.played>1?{old:true}:{}),wage:c.salary}
export function feats49(c,r,game,stake,before,star,where){
 const s=book49(c),add=(key,n=1)=>{if(n)s[key]=(s[key]||0)+n},top=(key,n)=>{if(n>(s[key]||0))s[key]=n},once=(key,on)=>{if(on)s[key]=1}
 const list=r.actions||[],goals=list.filter(x=>x.goal),[a,b]=r.score,won=a>b
 const cup=!!stake&&stake.kind==='final',derby=!!stake&&['derby','klasyk'].includes(stake.kind)
 // Goals and the state of the match.
 for(const g of goals){
  const to=g.to
  if(to&&to[0]===1&&!to[1])add('opener')
  if(to&&won&&to[0]===b+1)add('winner')
  if(to&&to[1]-to[0]>=2&&a>=b)once('back',true)
  if(g.gesture?.lift>.42&&g.kind==='shot')add('lob')
  if(g.sharp)add('sharp')
  if(g.solo==='dribble')add('solo')
  if(g.solo==='tackle')add('steal')
  if(g.post)add('postGoal')
  if(g.minute<=6&&!g.added)add('early')
 }
 if(cup)add('finalGoal',r.goals)
 if(derby)add('derbyGoal',r.goals)
 if(r.goals>=3&&(goals.filter(g=>g.minute<=45).length>=3||goals.filter(g=>g.minute>45).length>=3))add('half')
 if(c.played===1&&r.goals>=3)once('debut3',true)
 if(goals.filter(g=>g.restart==='free').length>1)once('twoFree',true)
 // Passes.
 for(const x of list){
  if(x.kind==='pass'&&x.ok){
   if(x.distance>=25)add('long')
   if(x.key)add('key')
   if(x.wide)add('cross')
   if(x.assist&&x.restart==='corner')add('cornerAssist')
   if(x.assist&&x.restart==='free')add('freeAssist')
   if(x.assist&&x.wide)add('crossAssist')
  }
  if(x.kind==='dribble'&&x.ok)add('dribble')
  if(x.kind==='header'&&x.ok)add('header')
  if(x.restart==='free'&&x.kind==='shot'&&x.ok)add('freeOn')
  if(x.post)add('post')
  if(x.restart==='penalty'){s.pens=x.goal?(s.pens||0)+1:0;top('pensBest',s.pens)}
 }
 top('passGame',r.completedPasses||0)
 top('dribbleGame',list.filter(x=>x.kind==='dribble'&&x.ok).length)
 once('post3',list.filter(x=>x.post).length>=3)
 // One season: a free kick, a penalty and a header.
 const set=s.set?.season===c.season?s.set:s.set={season:c.season}
 for(const g of goals){if(['free','penalty'].includes(g.restart))set[g.restart]=1;if(g.kind==='header')set.header=1}
 if(set.free&&set.penalty&&set.header&&!set.done){set.done=1;add('trio')}
 // The player of the match.
 s.starRun=star?(s.starRun||0)+1:0;top('starBest',s.starRun)
 const mvp=s.mvp?.season===c.season?s.mvp:s.mvp={season:c.season,n:0}
 if(star){mvp.n++;top('starYear',mvp.n);once('starFinal',cup);once('starDebut',c.played===1)}
 // Results.
 if(a-b>=5)add('five')
 if(cup&&(won||r.pens47?.tally?.[0]>r.pens47?.tally?.[1])){
  add('finals')
  once('plainFinal',!c.shop?.wear)
  once('tired',star&&before.energy<=35)
  once('pensFinal',!!r.pens47?.tally)
 }
 if(derby){s.derbyRun=won&&r.goals?(s.derbyRun||0)+1:0;top('derbyBest',s.derbyRun)}
 // The national team.
 if(game.national){
  once('capGoal',c.world.caps<=1&&r.goals>0)
  once('capYoung',c.world.caps<=1&&c.age<20)
  if(r.goals>=3)add('capTriple')
  if(/^Mistrzostwa świata/.test(game.t.name)&&game.t.kind==='national')add('worldGoal',r.goals)
  if(where.captain)add('capCaptain')
 }else{
  ;(s.lands??={})[where.land]=1
  ;(s.tiers??={})[where.tier]=1
  if(where.captain){(s.bands??={})[game.me]=1;once('youngCaptain',c.age<=18)}
  if(c.ties[2]>=100)(s.loved??={})[game.me]=1
 }
 // Seasons without a gap. A year counts only when it was played whole.
 const y=(s.years??={})[c.season]??={n:0}
 y.n++
 if(r.injury)y.hurt=1
 if(c.morale<70)y.sad=1
 if(c.ties[0]<85)y.coach=1
 if(r.drinkUsed||c.shop?.drink!=null)s.drank=1
 if(c.shop?.wear)s.boots=1
 // Boots, staff, weather and positions.
 for(const [i,p] of Object.entries(c.shop?.pairs||{})){
  if(p.left>0)(s.lines??={})[i]=1
  if(p.left>0&&p.q)top('quality',p.q)
 }
 if(c.shop?.wear&&c.shop.pairs[c.shop.wear]?.left===1)add('pairs')
 for(const key of ['agent','coach','physio','psy','cook92','media92'])if(rank48(c,key)===2)(s.experts??={})[key]=1
 ;(s.roles??={})[c.role]=1
 if(['rain','snow','heat'].includes(where.sky))(set.sky??={})[where.sky]=1
 top('skies',Object.keys(set.sky||{}).length)
 top('cash',c.cash)
 if(s.wage)top('raise',c.salary/s.wage)
}
const honors=(c,test)=>(c.archive||[]).filter(a=>a.honors.some(h=>test(h,a)))
const champion=a=>a.tier===1&&a.honors.some(h=>h.startsWith('Mistrzostwo ·'))
export function medals49(c,family){
 const s=c.feats49||{},ev=c.ev49||{},years=c.archive||[],games=c.history||[],tab=name=>{family.tab=name}
 const size=x=>Object.keys(x||{}).length
 tab('Mecz')
 family('Gole otwierające wynik',s.opener,[1,10,50,100])
 family('Gole zwycięskie',s.winner,[1,10,50,100])
 family('Gole lobem',s.lob,[1,10,25])
 family('Gole z ostrego kąta',s.sharp,[1,10])
 family('Gole po własnym dryblingu',s.solo,[1,10,25])
 family('Odbiór i gol w jednej akcji',s.steal,[1,5,15])
 family('Gole w pierwszych sześciu minutach',s.early,[1,5,15])
 family('Gole w finałach',s.finalGoal,[1,3,8])
 family('Gole w derbach i klasykach',s.derbyGoal,[1,5,10,25])
 family('Hat-trick w jednej połowie',s.half,[1,5])
 family('Asysty z rzutów rożnych',s.cornerAssist,[1,10,25])
 family('Asysty z rzutów wolnych',s.freeAssist,[1,10])
 family('Asysty po dośrodkowaniu',s.crossAssist,[1,10,25])
 family('Podania na min. 25 metrów',s.long,[10,50,250])
 family('Kluczowe podania',s.key,[10,50,250])
 family('Celne dośrodkowania',s.cross,[10,50,250])
 family('Celne podania w meczu',s.passGame,[4,7,10])
 family('Udane dryblingi',s.dribble,[10,50,200,500,1000])
 family('Udane dryblingi w meczu',s.dribbleGame,[2,3,4])
 family('Celne główki',s.header,[10,50,200])
 family('Wolne w światło bramki',s.freeOn,[10,50,100])
 family('Karne bez pudła z rzędu',s.pensBest,[3,5,10])
 family('Wygrane pięcioma golami',s.five,[1,5,15])
 family('Wygrane finały',s.finals,[1,3,8,15])
 tab('Umiejętności')
 for(const x of styles47)family('Styl gry · '+x.name,level47(c.style47?.[x.id]||0),[1,3,5])
 family('Wszystkie style gry',Math.min(...styles47.map(x=>level47(c.style47?.[x.id]||0))),[1,3,5])
 family('Style osobowości w grze',size(c.style30),[2,4,8])
 tab('Sezon')
 const grade={}
 for(const h of games)if(Number.isFinite(h.rating)&&h.season<c.season)(grade[h.season]??=[]).push(h.rating)
 const full=Object.values(grade).filter(l=>l.length>=20),mean=l=>l.reduce((n,x)=>n+x,0)/l.length
 family('Zawodnik meczu w jednym sezonie',s.starYear,[3,10,20])
 family('Zawodnik meczu z rzędu',s.starBest,[2,3,5])
 family('Sezony ze średnią 7,0',full.filter(l=>mean(l)>=7).length,[1,5,10])
 family('Sezony ze średnią 8,0',full.filter(l=>mean(l)>=8).length,[1,5])
 family('Sezon bez oceny poniżej 6',full.filter(l=>Math.min(...l)>=6).length)
 family('Wolny, karny i główka w jednym sezonie',s.trio,[1,3])
 family('Lider punktacji kanadyjskiej',honors(c,h=>h.startsWith('Lider kanadyjskiej')).length,[1,3])
 family('Król strzelców i asystent w jednym sezonie',years.filter(a=>a.honors.some(h=>h.startsWith('Król strzelców')||h.startsWith('Kryształowy But'))&&a.honors.some(h=>h.startsWith('Najlepszy asystent'))).length)
 let run=0,best=0,last
 for(const a of years){run=champion(a)?(last===a.season-1?run+1:1):0;if(run)last=a.season;best=Math.max(best,run)}
 family('Tytuły mistrza z rzędu',best,[2,3,5])
 family('Mistrzostwo z różnymi klubami',new Set(years.filter(champion).map(a=>a.team)).size,[2,3])
 family('Mistrz tuż po awansie',years.filter((a,i)=>champion(a)&&years[i-1]?.team===a.team&&years[i-1].honors.includes('Awans')).length)
 const league={}
 for(const h of games)if(h.kind==='league'&&h.season<c.season)(league[h.season]??=[]).push(h)
 family('Sezon ligowy bez porażki',Object.values(league).filter(l=>l.length>=20&&l.every(h=>h.score[0]>=h.score[1])).length)
 const victims={}
 for(const h of games)if(h.kind==='league'&&h.goals)(victims[h.season]??=new Set()).add(h.against)
 family('Pokonani bramkarze w jednym sezonie ligi',Math.max(0,...Object.values(victims).map(x=>x.size)),[5,10,15])
 const whole=(test)=>Object.entries(s.years||{}).filter(([n,y])=>n<c.season&&y.n>=20&&test(y)).length
 family('Sezony bez kontuzji',whole(y=>!y.hurt),[1,3,8])
 family('Sezony z morale od 70',whole(y=>!y.sad),[1,3])
 tab('Klub')
 let stay=0,home=0,prev
 for(const a of years){stay=a.team===prev?stay+1:1;prev=a.team;home=Math.max(home,stay)}
 family('Sezony z rzędu w jednym klubie',home,[3,5,10,15])
 const teams=games.filter(clubGame).map(h=>h.team),back=teams.length&&teams.at(-1)===teams[0]&&teams.some(t=>t!==teams[0])
 family('Znów w pierwszym klubie',!!back)
 family('Z najniższej ligi na szczyt z jednym klubem',years.some((a,i)=>a.tier===1&&years.slice(0,i).some(x=>x.tier>=3&&x.team===a.team)&&years.slice(years.findIndex(x=>x.team===a.team),i).every(x=>x.team===a.team)))
 family('Opaska w różnych klubach',size(s.bands),[1,2,3])
 family('Ulubieniec trybun w różnych klubach',size(s.loved),[1,2,3])
 family('Sezony z zaufaniem trenera od 85',whole(y=>!y.coach),[1,3,6])
 tab('Kariera')
 family('Kraje, w których grasz w lidze',size(s.lands),[2,3,5])
 family('Szczeble ligowe z występem',size(s.tiers),[2,3])
 family('Sezony z golem',new Set(games.filter(h=>h.goals).map(h=>h.season)).size,[3,8,12,15])
 family('Mistrzostwo po trzydziestym piątym roku życia',years.filter(a=>champion(a)&&c.age-(c.season-a.season)>=35).length)
 family('Dziesiąta gwiazda przed dwudziestym trzecim rokiem życia',(c.highStar||0)>=10&&c.age<23)
 family('Pensja wyższa od pierwszej (razy)',s.raise,[5,10,50,100])
 family('Stan konta w zł',(s.cash||0)*100,[100000,1000000,5000000,10000000])
 tab('Kadra')
 family('Pierwszy mecz w kadrze z golem',!!s.capGoal)
 family('Kadra przed dwudziestym rokiem życia',!!s.capYoung)
 family('Hat-trick w kadrze',s.capTriple,[1,3])
 family('Gole na mistrzostwach świata',s.worldGoal,[1,5,10])
 family('Kapitan kadry',s.capCaptain,[1,10,25])
 family('Zawodnik turnieju',honors(c,h=>h.startsWith('Zawodnik turnieju')).length,[1,3])
 tab('Styl życia')
 family('Garderoba',owned94(c,'wear'),[1,3,6,20,40])
 family('Dla bliskich',owned94(c,'gift'),[1,5,15,40])
 family('Różne modele butów',size(s.lines),[1,3,5,7])
 family('Zużyte pary butów',s.pairs,[1,10,25,50])
 family('Jakość butów',s.quality,[1,2])
 family('Eksperci w sztabie',size(s.experts),[1,2,4,6])
 family('Wizyty u fryzjera i tatuażysty',c.visits48,[1,5,15])
 family('Tatuaże',c.look48?.ink?.length,[1,3,4])
 family('Cały styl życia',have93(c),[all93(c)])
 tab('Fabuła')
 family('Przeżyte wydarzenia',ev.seen,[10,50,100,250,500])
 family('Różne wydarzenia',size(ev.book),[25,50,100,150])
 family('Działy wydarzeń',size(ev.tags),[4,8,12])
 family('Obietnice spełnione na boisku',ev.kept,[1,5,15,30])
 family('Udane ryzyko',ev.lucky,[1,10,30])
 family('Odrzucone pokusy',ev.flags?.odmowa,[1,3,5])
 family('Zgłoszona próba ustawienia meczu',!!ev.flags?.zglosil||!!c.arcs21?.[9]?.path.some(p=>p.j===0&&p.index===0))
 family('Przyznanie się po niesłusznym golu',(ev.flags?.fair||0)+(ev.flags?.fairplay||0),[1,3])
 family('Mural z twoją twarzą',!!ev.flags?.mural)
 family('Własna biografia',!!ev.flags?.ksiazka)
 // The past careers of the same player on the same phone.
 const past=c.past49||{}
 tab('Kariera')
 family('Ukończone kariery',past.done,[1,3,5])
 family('Pozycje w kolejnych karierach',new Set([...(past.roles||[]),c.role]).size,[2,3,4])
 family('Kraje startu w kolejnych karierach',new Set([...(past.lands||[]),c.nationality??0]).size,[2,3,5])
 const clean=on=>s.from!=null&&!s.old&&!on?c.season-1:0
 family('Sezony od początku kariery bez napoju',clean(s.drank),[1,5,10])
 family('Sezony od początku kariery w podstawowych butach',clean(s.boots),[1,5,10])
 tab('')
 family.secret=true
 for(const [name,on] of [
  ['Hat-trick w debiucie',s.debut3],['Trzy razy w słupek lub poprzeczkę w jednym meczu',s.post3],['Od słupka do siatki',s.postGoal],['Pięćdziesiąt razy w słupek lub poprzeczkę',s.post>=50],
  ['Dwa gole z wolnych w jednym meczu',s.twoFree],['Gol przy trzech golach straty i mecz bez porażki',s.back],['Finał wygrany po karnych',s.pensFinal],
  ['Finał wygrany w podstawowych butach',s.plainFinal],['Najlepszy w finale na ostatnich nogach',s.tired],['Trzy derby z rzędu z golem i wygraną',s.derbyBest>=3],
  ['Opaska przed dziewiętnastymi urodzinami',s.youngCaptain],['Zawodnik meczu w debiucie',s.starDebut],['Zawodnik meczu w finale',s.starFinal],
  ['Mecz na każdej pozycji',size(s.roles)>=4],['Deszcz, śnieg i upał w jednym sezonie',s.skies>=3],
  ['Awans i spadek z tym samym klubem',years.some(a=>a.honors.includes('Awans')&&years.some(x=>x.team===a.team&&x.honors.includes('Spadek')))]
 ])family(name,!!on)
 family.secret=false
}
// Medals for medals come last: they look at the whole list.
export function meta49(list,family,tabs){
 const won=list.filter(b=>b.won).length
 family.tab='Kariera'
 family('Zdobyte medale',won,[25,50,100,250,500])
 for(const t of tabs)if(t!=='Kariera'){
  const own=list.filter(b=>b.tab===t)
  family.tab=t
  family('Komplet działu · '+t,own.length>0&&own.every(b=>b.won))
 }
 family.tab=''
}
// A small prize once per medal, by its metal.
export const prize49={'Brąz':1,'Srebro':2,'Złoto':4,'Platyna':8,'Legenda':15}
// What the phone remembers of the careers that are over.
export const past49=records=>({done:records.length,roles:[...new Set(records.map(p=>p.role))],lands:[...new Set(records.map(p=>p.nationality??0))]})
