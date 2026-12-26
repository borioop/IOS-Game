// v38: interviews. An answer is an attitude, never right or wrong. The same words
// work differently after a hat-trick and after a defeat. Repeated attitudes build
// a public image, and reporters remember what was said before.
import {contextArt} from './episodes.mjs'
import {stake38} from './stakes38.mjs'
import {watchers31} from './world.mjs'
const cap=(n,max=100)=>Math.max(0,Math.min(max,Math.round(n)))
export const tones38={
 pokora:{name:'Pokora',image:'Skromny',rule:'Po wygranej drużyna +1'},
 pewnosc:{name:'Pewność siebie',image:'Pewny siebie',rule:'Po golu kibice +2, bez gola −1'},
 zespol:{name:'Zespół',image:'Głos szatni',rule:'Po porażce drużyna +2'},
 szczerosc:{name:'Szczerość',image:'Szczery do bólu',rule:'Po porażce kibice +2'},
 dystans:{name:'Dystans',image:'Tajemniczy',rule:'Po meczu energia +1'}
}
// What each attitude does in a given moment.
const effects={
 trofeum:{pokora:{D:4,T:3},pewnosc:{K:6,S:2},zespol:{D:7},szczerosc:{M:6,K:2},dystans:{E:5,M:2}},
 gwiazda:{pokora:{D:4,T:2},pewnosc:{K:7,D:-2},zespol:{D:6},szczerosc:{M:4,K:3},dystans:{E:4,M:1}},
 porazka:{pokora:{K:4,T:1},pewnosc:{M:5,K:-3},zespol:{D:5},szczerosc:{K:5,T:-2},dystans:{E:4,K:-2}},
 posucha:{pokora:{T:5},pewnosc:{M:4,K:2},zespol:{D:5},szczerosc:{K:4,M:2,T:-1},dystans:{E:4,M:2,K:-2}},
 plotki:{pokora:{T:4,K:2},pewnosc:{M:5,S:2,T:-3},zespol:{D:4,K:3},szczerosc:{S:4,M:3,K:-3},dystans:{E:4,S:2}},
 lawka:{pokora:{T:5},pewnosc:{M:5,T:-2},zespol:{D:6},szczerosc:{K:4,M:2,T:-3},dystans:{E:4,T:1}},
 przed:{pokora:{T:3,D:2},pewnosc:{K:5},zespol:{D:5},szczerosc:{M:3,K:2},dystans:{E:4,T:1}},
 zwyciestwo:{pokora:{T:3,D:2},pewnosc:{K:4,M:2},zespol:{D:5},szczerosc:{K:3,M:2},dystans:{E:4}}
}
// A line: question, then four answers. A sign after the attitude marks a promise
// about the next match: ! is a goal, + is a win.
const moments={
 trofeum:{title:'Wywiad z medalem',pic:'wywiad-trofeum',when:(c,r)=>(c.world.medals||0)>(c.voice38.medals??0),lines:[
  ['Trofeum jest wasze. Komu je dedykujesz?','pokora','Ludziom, którzy piorą nasze stroje','zespol','Całej szatni, od bramkarza po kucharza','szczerosc','Tacie, który woził mnie na treningi','pewnosc','Wszystkim, którzy we mnie nie wierzyli'],
  ['Co powiedziałbyś dziś sobie sprzed pięciu lat?','szczerosc','Przestań się tak bać','pewnosc','Miałeś rację','pokora','Nie opuszczaj żadnego treningu','dystans','Kup większą półkę'],
  ['Ile jeszcze takich wieczorów przed tobą?','pewnosc','Dopiero się rozkręcam','pokora','Ten wystarczy mi na długo','zespol','Tyle, ile wywalczymy razem','dystans','Dziś liczę tylko konfetti'],
  ['Gdzie dziś zaśnie twój medal?','szczerosc','Pod poduszką, jak mleczny ząb','pokora','U mojego pierwszego trenera','zespol','W szatni, obok pozostałych','dystans','W pralce, jeśli zapomnę go zdjąć']]},
 gwiazda:{title:'Wywiad po meczu życia',pic:'wywiad-gwiazda',when:(c,r)=>r.goals>=2&&r.score[0]>r.score[1],lines:[
  ['Strzelasz, a wszyscy patrzą tylko na ciebie. Kto jest dziś bohaterem?','pokora','Miałem szczęście do piłek','pewnosc','Przyzwyczajcie się do tego widoku','zespol','Cała jedenastka i ławka','dystans','Zapytajcie bramkarza rywali'],
  ['Trybuny skandowały twoje nazwisko przez dziesięć minut. Co wtedy czujesz?','pewnosc','Że jestem u siebie','szczerosc','Że zaraz się rozpłaczę','pokora','Że muszę wrócić do obrony','zespol','Że powinni skandować jedenaście nazwisk'],
  ['Eksperci porównują cię do legend. Słusznie?','pokora','Legendy mają puchary, ja mam jeden dobry wieczór','pewnosc','Za rok porównacie legendy do mnie','szczerosc','Nie. Jeszcze nie','dystans','Nie mam telewizora'],
  ['Obrońcy rywali prosili dziś o litość. Co im mówiłeś?','pokora','Że też miewam takie dni','pewnosc','Że to dopiero pierwsza połowa sezonu','szczerosc','Nic. Brakowało mi tchu','dystans','Pytałem o drogę na parking'],
  ['Przed tobą kolacja, a w telefonie tysiąc wiadomości. Komu odpiszesz pierwszemu?','szczerosc','Mamie. Zawsze mamie','zespol','Koledze, który dziś nie grał','pokora','Trenerowi, że będę jutro wcześniej','pewnosc','Sobie. Dobra robota']]},
 porazka:{title:'Wywiad po porażce',pic:'wywiad-porazka',when:(c,r)=>r.score[0]<r.score[1],lines:[
  ['Ta porażka boli dziś całe miasto. Czyja to wina?','pokora','Moja. Trzeba było strzelić','zespol','Przegrywamy razem','szczerosc','Graliśmy po prostu słabo','pewnosc+','W następnym meczu wygramy'],
  ['Część kibiców wyszła przed końcem. Co im powiesz?','pokora','Przepraszam. Zasłużyli na więcej','szczerosc','Na ich miejscu też bym wyszedł','zespol','Potrzebujemy ich do ostatniej minuty','pewnosc+','Następnym razem nikt nie wyjdzie wcześniej'],
  ['Trener milczał przez całą drugą połowę. Wiesz dlaczego?','dystans','To pytanie do trenera','szczerosc','Bo nie było czego chwalić','pokora','Bo popełniłem za dużo błędów','zespol','Powiemy to sobie w szatni, nie tutaj'],
  ['Jak wygląda autokar po takim meczu?','szczerosc','Jak poczekalnia u dentysty','zespol','Ktoś w końcu się odezwie i wszystko sobie powiemy','dystans','Ma koła i kierownicę','pokora','Siedzę z przodu i oglądam swoje błędy'],
  ['Prowadziliście grę, a punkty jadą do rywala. Da się to wytłumaczyć?','pokora','Rywal zrobił mniej błędów','szczerosc','Nie. I to boli najbardziej','pewnosc+','Wytłumaczę to wygraną w następnym meczu','zespol','Zabrakło nam jednego wspólnego kroku']]},
 posucha:{title:'Wywiad bez goli',pic:'wywiad-posucha',when:(c,r)=>(c.voice38.dry||0)>=6&&c.role!=='Obrońca',lines:[
  ['Piłka nie chce wpaść od tygodni. Co ci się śni?','szczerosc','Słupek. Zawsze ten sam słupek','pokora','Nic. Po dodatkowych treningach śpię jak kamień','pewnosc!','Gol w następnym meczu','dystans','Kolacja'],
  ['Dziennikarze liczą ci mecze bez gola. Ty też liczysz?','szczerosc','Codziennie rano','zespol','Liczę punkty drużyny','dystans','Nie umiem liczyć tak daleko','pewnosc!','Licznik stanie w następnym meczu'],
  ['Dawny napastnik radzi ci odpocząć od pierwszego składu. Rozważasz to?','pokora','Zrobię to, co powie trener','pewnosc!','Zapytajcie go po następnym meczu','szczerosc','Boję się, że ma rację','zespol','Zagram tam, gdzie potrzebuje mnie drużyna'],
  ['Bramkarze ligi żartują, że mogą przy tobie czytać gazetę. Słyszałeś?','pewnosc!','Niech w następnym meczu otworzą na sporcie','dystans','Jaką gazetę?','pokora','Zapracowałem na ten żart','szczerosc','Słyszałem. Nie śpię przez to']]},
 lawka:{title:'Wywiad z ławki',pic:'wywiad-lawka',when:(c,r)=>(r.minutes??90)<50,lines:[
  ['Większość meczu oglądasz z ławki. Jak to znosisz?','pokora','Muszę lepiej trenować','szczerosc','Źle','zespol','Stamtąd też można pomagać','pewnosc','Trener wie, gdzie siedzę'],
  ['Kamera pokazała twoją minę przed wejściem na boisko. Byłeś zły?','szczerosc','Tak. Każdy by był','dystans','Słońce świeciło mi w oczy','pokora','Na siebie, nie na trenera','zespol','Martwiłem się o wynik'],
  ['Twój rywal o miejsce gra coraz lepiej. Boisz się o skład?','zespol','Dobrze, że jest nas dwóch','pewnosc','Niech on się boi','pokora','Podglądam go i się uczę','dystans','Boję się tylko pająków']]},
 plotki:{title:'Pytania o transfer',pic:'wywiad-plotki',when:c=>!c.world.request&&watchers31(c).clubs.length>0&&c.played-(c.voice38.seen?.plotki??-99)>=16,lines:[
  ['Twoje nazwisko łączą z innym klubem. Zostajesz?','pokora','Mam tu umowę i robotę do wykonania','pewnosc','Duże kluby dzwonią do dobrych piłkarzy','zespol','Najpierw dokończymy ten sezon','dystans','Telefon mam wyciszony'],
  ['Twojego agenta widziano na lotnisku. Dokąd leciał?','dystans','Pewnie na wakacje','szczerosc','Rozmawia z klubami. Taka jest jego praca','zespol','Ja latam tylko z drużyną','pokora','Nie jestem aż tak ważny'],
  ['Kibice boją się, że cię stracą. Uspokoisz ich?','pokora','Ten herb dał mi szansę','szczerosc','Niczego nie mogę obiecać','pewnosc','Chcę grać o najwyższe cele','zespol','Zapytajcie szatnię, czy wyglądam na spakowanego']]},
 przed:{title:'Wywiad przed wielkim meczem',pic:'wywiad-przed',when:c=>!c.world.end&&!!stake38(c),lines:[
  ['Wszyscy mówią o waszym następnym meczu. Śpisz spokojnie?','szczerosc','Nie. Od wczoraj oglądam sufit','pewnosc+','Śpię jak ktoś, kto wygra','pokora','Rywal nie da nam spać na boisku','zespol','W autokarze wszyscy żartują. To dobry znak'],
  ['Kapitan rywali mówi, że niewiele o tobie słyszał. Odpowiesz mu?','pewnosc+','Przedstawimy się wynikiem','dystans','Nie czytałem','pokora','Ma prawo. Muszę dać mu powód','zespol','Niech zapyta o nas po meczu'],
  ['Kto jest faworytem następnego meczu?','pokora','Oni. I dobrze','pewnosc+','My','szczerosc','Dowiemy się po pierwszym kwadransie','zespol','Ci, którzy dłużej będą biegać razem'],
  ['Jaki masz rytuał przed takim meczem?','szczerosc','Dzwonię do taty i obaj udajemy spokój','dystans','Szukam kluczy do mieszkania','zespol','Siadamy w kole i nikt nic nie mówi','pokora','Czyszczę buty sam, jak w akademii']]},
 zwyciestwo:{title:'Wywiad po gwizdku',pic:'wywiad-zwyciestwo',when:(c,r)=>r.score[0]-r.score[1]===1,lines:[
  ['Wygrywacie jednym golem, a ty schodzisz bez głosu. Kto tak krzyczał?','zespol','Cała obrona','szczerosc','Ja. Ze strachu','dystans','Mewy nad stadionem','pokora','Trener. Ja tylko powtarzałem'],
  ['Trener nazwał to wymęczoną wygraną. Zgadzasz się?','pokora','Trener widzi więcej','pewnosc','Wygrana to wygrana','szczerosc','Męczyliśmy się okropnie','zespol','Męczyliśmy się razem'],
  ['Co przesądziło o wygranej?','zespol','Rezerwowi dali nam siłę','pewnosc','Moje nerwy ze stali','pokora','Jeden centymetr i trochę szczęścia','dystans','Dobre śniadanie'],
  ['Ostatnie minuty trwały chyba godzinę. Patrzyłeś na zegar?','szczerosc','Co dziesięć sekund','pokora','Trener kazał patrzeć na piłkę','pewnosc','Zegar patrzył na mnie','zespol','Patrzyliśmy na siebie'],
  ['Zdjęcie po gwizdku pokazuje cię na kolanach. Co wtedy mówiłeś?','dystans','Szukałem soczewki, a nie noszę soczewek','szczerosc','„Nareszcie”','pokora','„Dziękuję”. Do kogoś z góry','zespol','Wołałem chłopaków, żeby pomogli mi wstać']]}
}
export const moments38=Object.keys(moments)
export const scenes38=[]
const claims={'!':['gol','Obietnica · gol w następnym meczu: kibice +6, morale +4. Bez gola: kibice −5'],'+':['wygrana','Obietnica · wygrana w następnym meczu: kibice +6, morale +4. Bez niej: kibice −5']}
const answers={}
moments38.forEach((key,k)=>moments[key].lines.forEach(([q,...rest],j)=>{
 const id=6000+k*10+j
 const list=[0,1,2,3].map(i=>{
  const [,tone,sign]=/^(\w+)([!+]?)$/.exec(rest[i*2])
  return {tone,claim:claims[sign],text:rest[i*2+1],effects:effects[key][tone]}
 })
 answers[id]=list
 // The first two answers sit where every story keeps them, the others follow.
 scenes38.push([id,q,list[0].text,list[0].effects,list[1].text,list[1].effects,undefined,undefined,list[2].text,list[2].effects,list[3].text,list[3].effects])
 contextArt[id]=[moments[key].title,moments[key].pic]
}))
export const talk38=id=>answers[id]
export const tone38=(id,i)=>tones38[answers[id]?.[i]?.tone]?.name||''
export const claim38=(id,i)=>answers[id]?.[i]?.claim?.[1]||''
const state=c=>c.voice38??={at:0,medals:c.world?.medals||0,tones:{},said:[],seen:{},total:0}
// The image comes from the attitude that clearly leads.
export function image38(c){
 const list=Object.entries(c.voice38?.tones||{}).sort((a,b)=>b[1]-a[1])
 const [top,next]=list
 return top&&top[1]>=24&&top[1]>=(next?.[1]||0)*1.2?{id:top[0],...tones38[top[0]]}:undefined
}
export function pickVoice38(c,r){
 if(!c.world)return
 const v=state(c),game=!r.summary?.national
 if(v.season!==c.season)Object.assign(v,{season:c.season,asked:[]})
 // One question is never asked twice in a season, and the oldest one comes first.
 const next=k=>{
  const base=6000+moments38.indexOf(k)*10,ids=moments[k].lines.map((_,j)=>base+(j+(c.number||0))%moments[k].lines.length)
  return ids.filter(id=>!v.asked.includes(id)&&(v.times?.[id]||0)<4).sort((a,b)=>(v.seen[a]||0)-(v.seen[b]||0))[0]
 }
 const key=c.played-v.at>=7&&!r.injury&&moments38.find(k=>(!c.world.end||k==='trofeum')&&(game||!['lawka','plotki'].includes(k))&&moments[k].when(c,r)&&next(k))
 v.medals=c.world.medals||0
 if(!key)return
 const id=next(key)
 v.at=c.played;v.seen[key]=v.seen[id]=c.played;v.asked.push(id);(v.times??={})[id]=(v.times[id]||0)+1
 return id
}
export function resolveVoice38(c,index){
 const a=answers[c.story]?.[index]
 if(!a)return false
 const v=state(c),before=image38(c)?.id
 for(const k of Object.keys(v.tones))v.tones[k]=Math.round(v.tones[k]*9)/10
 v.tones[a.tone]=Math.round(((v.tones[a.tone]||0)+10)*10)/10
 v.total++
 v.said=[...v.said,{key:moments38[Math.floor((c.story-6000)/10)],text:a.text,season:c.season}].slice(-60)
 if(a.claim)v.claim=a.claim[0]
 const now=image38(c)
 if(now&&now.id!==before){(v.images??=[]).includes(now.id)||v.images.push(now.id);c.log.unshift('Tak widzą cię media · '+now.image+'. '+now.rule)}
 return true
}
// A reporter quotes the last answer given in the same situation.
export function recallVoice38(c){
 if(!answers[c.story])return ''
 const key=moments38[Math.floor((c.story-6000)/10)],last=c.voice38?.said.filter(s=>s.key===key).at(-1)
 return last?'Ostatnio w takiej chwili, sezon '+last.season+' · „'+last.text+'”':''
}
export function roundVoice38(c,r){
 if(!c.world)return
 const v=state(c),[a,b]=r.score
 v.dry=r.goals?0:(v.dry||0)+1
 const move=(i,n)=>{c.ties[i]=cap(c.ties[i]+n)}
 const image=image38(c)
 if(image){
  let note=''
  if(image.id==='pokora'&&a>b){move(1,1);note='drużyna +1'}
  else if(image.id==='pewnosc'){move(2,r.goals?2:-1);note='kibice '+(r.goals?'+2':'−1')}
  else if(image.id==='zespol'&&a<b){move(1,2);note='drużyna +2'}
  else if(image.id==='szczerosc'&&a<b){move(2,2);note='kibice +2'}
  else if(image.id==='dystans'){c.energy=cap(c.energy+1);note='energia +1'}
  if(note)c.log.push('Wizerunek · '+image.image+': '+note)
 }
 if(v.claim){
  const kept=v.claim==='gol'?r.goals>0:a>b
  move(2,kept?6:-5)
  if(kept){c.morale=cap(c.morale+4);v.kept=(v.kept||0)+1}
  c.log.push(kept?'Słowo z wywiadu dotrzymane · kibice +6, morale +4':'Gazety cytują twoją obietnicę z wywiadu · kibice −5')
  delete v.claim
 }
}
export function medalsVoice38(c,family){
 const v=c.voice38||{}
 family('Przed mikrofonem',v.total,[5,20,50,100])
 family('Słowo z wywiadu',v.kept,[1,3,10])
 family('Wizerunki w mediach',v.images?.length,[1,3,5])
}
