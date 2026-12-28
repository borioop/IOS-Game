// v88: what the player does with a trophy, a prize or a lost final. Every kind of moment
// has a few roles, every role a few answers, and they take turns, so the same page does not
// come back every spring. Each answer leaves something behind that a full bar cannot
// swallow: the next matches, a skill, money or protected morale.
import {hash31} from './transfers31.mjs'
import {state49,effects49,mod49,guarded55} from './events49.mjs'
const sharp=(n=3)=>[{n,skill:.02}],more=(n=1)=>[{n,limit:1}],safe=(n=10)=>[{n,hurt:.6}],loud=(n=2)=>[{n,full:1}]
const x=(text,said,fx,mods,extra)=>({text,said,fx,...(mods?{mods}:{guard:true}),...extra})
const home=[
 x('Zadzwoń do domu','Po drugiej stronie nikt nie może wydusić słowa. Tobie też nie idzie.',{M:7,R:5}),
 x('Usiądź sam w kole środkowym','Trybuny są już puste. Przez minutę słychać tylko zraszacze.',{M:5},sharp()),
 x('Podziękuj trenerowi przed kamerami','„To był jego plan, co do minuty”. Trener udaje, że poprawia zegarek.',{T:8},more()),
 x('Wróć przed północą','Drużyna świętuje do rana, a ty śpisz osiem godzin. Nogi to docenią.',{E:10,T:3},safe()),
 x('Zadzwoń do Igora','Igor krzyczy tak głośno, że słyszy go pół szatni.',{F:8,M:4}),
 x('Zabierz kępkę trawy na pamiątkę','Chowasz ją do kieszeni dresu. W domu trafi do słoika z datą.',{M:6},sharp(2))
]
const squad=[
 x('Zostań na murawie z drużyną','Światła gasną, a wy dalej siedzicie na środku boiska.',{D:6},more()),
 x('Zawołaj rezerwowych do zdjęcia','Dziś nie podnieśli się z ławki. Na zdjęciu stoją w pierwszym rzędzie.',{D:8},sharp(2)),
 x('Postaw wszystkim kolację','O drugiej w nocy kucharz dosiada się do was z własnym talerzem.',{D:10,$:-1},more(2)),
 x('Zaśpiewaj w szatni pierwszy','Znasz tylko refren. Wystarcza na czterdzieści minut.',{D:6,M:3},sharp()),
 x('Zabierz trofeum do autobusu','Stoi na siedzeniu obok kierowcy. Zapięte pasem.',{D:5,K:2},loud()),
 x('Zrób zdjęcie całej szatni','W środku stoi magazynier. Bez niego nie byłoby w czym grać.',{D:7,T:2},safe())
]
const stands=[
 x('Oddaj medal dziecku z trybun','Chłopiec z pierwszego rzędu nie puści tego medalu do matury.',{K:7},loud()),
 x('Zanieś flagę pod sektor','Flaga jest większa niż ty. Wiatr robi resztę.',{K:6,M:2},loud(3)),
 x('Poprowadź doping','Dwie minuty przy bębnie. Megafonu nikt nie chce od ciebie odebrać.',{K:8},more()),
 x('Zejdź do kibiców za bramką','Wracasz bez głosu, za to z trzema szalikami.',{K:7},sharp(2)),
 x('Udziel wywiadu na murawie','Miały być dwie minuty, jest siedem. Cytaty krążą cały tydzień.',{S:6,$:1},loud()),
 x('Zrób rundę honorową','Przy trzecim narożniku ktoś podaje ci niemowlę do zdjęcia. Oddajesz je przy czwartym.',{K:6,D:2},loud())
]
// The captain is the one who gets the trophy first.
const captain=[
 x('Podnieś trofeum pierwszy','Metal jest zimny i cięższy, niż wyglądał w telewizji.',{M:6,K:3},sharp()),
 x('Oddaj trofeum koledze z obrony','„Ty pierwszy”. Stoper płacze i wcale się z tym nie kryje.',{D:7},more()),
 x('Podnieś trofeum z kontuzjowanym','Wchodzi na podium o kulach. To jego ręce idą w górę pierwsze.',{D:9},more(2)),
 x('Zanieś trofeum pod sektor','Podajesz je przez ogrodzenie. Wraca po dziesięciu minutach, całe w odciskach palców.',{K:8},loud(3)),
 x('Oddaj trofeum trenerowi','Broni się tylko chwilę. Potem trzyma je najdłużej ze wszystkich.',{T:8},safe()),
 x('Podnieś trofeum z debiutantem','Pierwszy sezon w seniorach i nie wie, co zrobić z rękami. Już wie.',{D:6,T:3},sharp())
]
const country=[
 x('Owiń się flagą','Nie zdejmiesz jej do rana, nawet w autobusie.',{K:7},loud()),
 x('Podziękuj selekcjonerowi','„Powołał mnie pan, kiedy inni pytali, po co”.',{V:8},sharp()),
 x('Zaśpiewaj z kibicami','Bez orkiestry i bez mikrofonu. Śpiewa cały wasz sektor.',{K:5,M:4},more())
]
const beaten=[
 [x('Podaj rękę każdemu rywalowi','Ich kapitan przytrzymuje dłoń dłużej. „Wrócicie tu”.',{K:4,T:1},loud()),
  x('Zrób rywalom szpaler','Dwa rzędy, brawa i zaciśnięte zęby. Stadion to widzi.',{K:6},sharp(2)),
  x('Podejdź do ich bramkarza','„Dobra robota”. Zdejmuje rękawicę, zanim poda ci rękę.',{K:4,M:2},sharp()),
  x('Zostań na ceremonii do końca','Patrzysz, jak podnoszą puchar. Ten obraz wróci na zimowych treningach.',{T:4},sharp(4))],
 [x('Zbierz kolegów w kole','Nikt nie mówi nic mądrego. Wystarczy, że stoicie razem.',{D:6}),
  x('Stań przed kamerami za drużynę','„Przegraliśmy wszyscy, ja też”. W szatni robi się trochę lżej.',{D:9,M:-3},more()),
  x('Podnieś kolegę z murawy','Płacze ci w ramię. Za rok będzie to opowiadał ze śmiechem.',{D:7,T:2},more()),
  x('Zaprowadź drużynę pod sektor','Trybuny śpiewają głośniej niż po golu. Kilku z was nie podnosi głowy.',{K:5,D:3},loud())],
 [x('Idź prosto do szatni','Medal ląduje na dnie torby. Drzwi zamykasz za sobą sam.',{M:4,K:-3}),
  x('Powieś medal w swojej szafce','Wisi na wysokości oczu. Ma przeszkadzać.',{M:3},sharp(4)),
  x('Obejrzyj finał jeszcze raz w nocy','O trzeciej znajdujesz sytuację, której nie zauważył nikt z was. Rano pokazujesz ją trenerowi.',{E:-4,A3:.3},sharp(2)),
  x('Zadzwoń do Igora','Igor nie mówi o meczu ani słowa. Właśnie dlatego do niego dzwonisz.',{F:8,M:3})]
]
const promoted=[
 [x('Daj się ponieść na ramionach','Z tej wysokości widać cały stadion. Ktoś z dołu mocno trzyma cię za but.',{K:7},loud()),
  x('Wskocz na ogrodzenie','Z tysiąca gardeł leci twoje nazwisko. Ogrodzenie trzyma, choć ledwo.',{K:8},sharp(2)),
  x('Rzuć koszulkę w trybuny','Łapie ją dziewczynka z czwartego rzędu. Za dziesięć lat przyniesie ją do podpisu.',{K:7,S:2},loud(3))],
 [x('Zostań na murawie z drużyną','Ktoś wycina kawałek trawy na pamiątkę. Potem robi to pół składu.',{D:6},more()),
  x('Wsiądź z drużyną do otwartego autobusu','Trasa ma trzy kilometry, a przejazd trwa cztery godziny.',{D:5,K:4},loud()),
  x('Zamów pizzę do szatni','Czterdzieści pudełek i jedna sałatka dla trenera. Dziś diety nikt nie pilnuje.',{D:9,$:-1},more(2))],
 [x('Zadzwoń do domu','Po drugiej stronie słychać tylko sąsiadów, którzy już wiedzą.',{M:7,R:5}),
  x('Zapytaj trenera o wyższą ligę','Trener wyciąga z kieszeni kartkę z planem. Nosił ją od marca.',{T:6},sharp(4)),
  x('Zachowaj bilet z tego meczu','Rząd 3, miejsce 14. W wyższej lidze za tę cenę nie wejdziesz nawet na parking.',{M:6},sharp(2))]
]
const podium=[
 [x('Pogratuluj zwycięzcy','Pierwszy wstajesz z fotela. Kamera to widzi.',{K:4,D:2},loud()),
  x('Zapytaj zwycięzcę o trening','Kwadrans rozmowy o jednym zwodzie. Kelnerzy omijają was szerokim łukiem.',{M:2,A2:.3},sharp()),
  x('Poproś zwycięzcę o autograf','Podpisuje program gali. Kartka zawiśnie naprzeciwko twojego łóżka.',{M:4},sharp(4))],
 [x('„Za rok wrócę tu po swoje”','Zdanie obiega wszystkie portale. Za rok ktoś je przypomni.',{M:5},sharp(2),{vow:true}),
  x('Wskaż fotel zwycięzcy','„Za rok tam siedzę”. Rano to zdjęcie jest na każdej okładce.',{K:3,M:3},loud(),{vow:true}),
  x('Zamów na przyszły rok dwa miejsca','„Drugie dla statuetki”, mówisz do kamery. Organizator się śmieje, ale zapisuje.',{M:6},undefined,{vow:true})],
 [x('Wyjdź przed bankietem','Taksówka czeka od kwadransa. Puste krzesło też ktoś sfotografował.',{E:6,K:-4,S:-3},safe()),
  x('Zadzwoń do trenera jeszcze dziś','Druga w nocy, a on odbiera od razu. „Za rok lecimy tam razem”.',{T:7,E:-4},sharp()),
  x('Zostań do ostatniego zdjęcia','Dłoń boli od uścisków, za to sponsorzy mają kalendarz na cały rok.',{S:7,$:1},loud())]
]
// Nobody books a seat for next year in his last season.
const farewell=[
 x('Życz powodzenia młodszym','Obaj nominowani mówią, że mieli twój plakat nad łóżkiem.',{M:6}),
 x('Pożegnaj się z mikrofonem','Miało być jedno zdanie. Rano wisi na transparencie pod stadionem.',{K:5,M:3},loud()),
 x('Zabierz wizytówkę ze stolika','Twoje nazwisko na kawałku kartonu. Lepszej pamiątki z tej gali nie będzie.',{M:6})
]
const family=[
 x('Podziękuj rodzinie','„Mamo, tato, to stanie u was na kredensie”.',{R:8,M:4}),
 x('Podziękuj ojcu za każdy wyjazd','„Tato, tysiące kilometrów starym autem. Dojechaliśmy”.',{R:9,M:2},sharp()),
 x('Zadedykuj nagrodę dziadkowi','„Pierwszą piłkę dostałem od niego. Do dziś leży u mnie w domu”.',{R:6,M:5},sharp(2)),
 x('Podziękuj mamie','„Prałaś moje stroje co wieczór. Dziś wyjątkowo przyszedłem czysty”.',{R:9,M:2},safe()),
 x('Zabierz rodzinę na scenę','Babcia pyta prowadzącego, czy jadł dziś coś ciepłego. Pierwszy raz nie wie, co powiedzieć.',{R:7,K:4},loud())
]
const bench=[
 x('Podziękuj trenerowi','„On uwierzył, kiedy inni patrzyli na zegarek”.',{T:8},more(2)),
 x('Wspomnij pierwszego trenera','„Kazał mi grać słabszą nogą, aż przestała być słabsza”.',{T:4,A2:.4},sharp()),
 x('Podziękuj całemu sztabowi','Wymieniasz nazwiska z pamięci. Masażysta pierwszy raz słyszy swoje w telewizji.',{T:5,D:3},safe(15)),
 x('Opowiedz o najgorszym treningu','„Chciałem wtedy odejść. Trener czekał na mnie następnego dnia o siódmej”.',{T:7},sharp(4)),
 x('Podziękuj akademii','„Tam nauczyli mnie patrzeć, zanim dostanę piłkę”.',{T:3,A3:.4},sharp())
]
const mates=[
 x('Zaproś na scenę drużynę','Siedmiu wbiega na scenę. Statuetka wraca bez zadrapania. Prawie.',{D:8,K:1},more(2)),
 x('Zaproś drużynę na kolację','Rachunek jest dłuższy niż twoje przemówienie.',{D:11,$:-2},more(3)),
 x('Wymień z nazwiska rezerwowych','Trzeci bramkarz odkłada widelec i rozgląda się, czy na pewno chodzi o niego.',{D:9},sharp()),
 x('Oddaj statuetkę do klubowej gabloty','Od jutra stoi przy wejściu. Młodzi z akademii robią sobie przy niej zdjęcia.',{D:5,K:5},loud(3)),
 x('Zadzwoń ze sceny do drużyny','Telefon przy mikrofonie, a w nim dwudziestu ludzi krzyczy naraz.',{D:7,M:3},sharp(4))
]
const partner=[
 x('Podziękuj partnerce','„Wiesz, ile kolacji zjadłaś beze mnie. Ta nagroda jest też twoja”.',{P:9}),
 x('Zaproś partnerkę na scenę','Sala wstaje. Ona szepcze, że następnym razem chce wiedzieć wcześniej.',{P:8,K:3},loud()),
 x('Oddaj partnerce statuetkę','„Trzymaj, ja mam dziś dwie lewe ręce”. Do końca wieczoru już ci jej nie oddaje.',{P:9},sharp()),
 x('Zatańcz z partnerką','Krok jest gorszy niż drybling. Nikt nie ma o to pretensji.',{P:7,M:4},safe())
]
const people=[
 x('Podziękuj kibicom','„Śpiewaliście także wtedy, gdy nie było o czym”.',{K:8},loud(3)),
 x('Zanuć przyśpiewkę z trybun','Fałszujesz. Najpierw dołącza jeden głos, potem cała sala.',{K:7,M:2},more()),
 x('Podziękuj tym z wyjazdów','„Widziałem was w deszczu, czterysta kilometrów od domu”.',{K:9},loud()),
 x('Pokaż do kamery klubowy szalik','Rano w klubowym sklepie nie ma już ani jednego.',{K:6,S:4},loud())
]
export const titles88={gala:'Gala sezonu',lost:'Po przegranym finale',up:'Po awansie',cup:'Po zdobyciu trofeum',title:'Po zdobyciu trofeum'}
const land=/^(Mistrzostwa |Dywizja|Liga (Reprezentacji|Ameryki))/
// A tournament belongs to the national coach: he gets the thanks and the trust.
const nation=list=>list.map(a=>a.text==='Oddaj trofeum trenerowi'?{...a,text:'Oddaj trofeum selekcjonerowi'}:a).filter(a=>a.text!=='Podziękuj trenerowi przed kamerami').map(a=>{if(!a.fx.T)return a;const {T,...fx}=a.fx;return {...a,fx:{...fx,V:T}}})
const chief=[...nation(captain),...country],men=nation(squad),alone=nation(home),lostAway=beaten.map(nation)
const goodbye=[podium[0],farewell,podium[2]].map(list=>list.filter(a=>!/(za|przyszły) rok/i.test(a.text+a.said)))
// The roles of this moment, in the order in which they stand on the screen.
function roles(c,s){
 if(s.kind==='gala')return s.place===0?[family,bench,mates,c.life?.since?partner:people]:c.last63?.season===c.season||c.age>=40?goodbye:podium
 if(s.kind==='lost')return land.test(s.name||'')?lostAway:beaten
 if(s.kind==='up')return promoted
 const first=s.captain&&!s.absent
 return land.test(s.name||'')?[first?chief:country,men,alone]:[first?captain:stands,squad,home]
}
// Moments that share their answers share the counter as well.
const family88=s=>s.kind==='gala'?s.place===0?'gala':'podium':s.kind==='title'?'cup':s.kind
// One tap with the medal already around the neck.
export function choices52(c,s){
 if(s.kind==='gala'&&s.top[s.place]?.me!==true)return []
 const n=c.turns88?.[family88(s)]||0
 return roles(c,s).map((list,r)=>list[(n+r%2*Math.floor(n/list.length)+Math.floor(97*hash31(c.number||0,c.origin||0,r)))%list.length])
}
// What the answer brings: the bars at once, the rest in the matches to come.
export const lines88=(c,x)=>[...effects49(c,x.fx),...(x.guard?[guarded55]:[]),...(x.mods||[]).map(mod49)]
export function answer52(c,i){
 const s=c.scenes52?.[0],x=s&&s.said==null&&choices52(c,s)[i]
 if(!x||s.kind==='gala'&&!s.open)return false
 s.said=x.said;s.fx=lines88(c,x).join(' · ')
 effects49(c,x.fx,true)
 if(x.guard)c.support='morale'
 for(const m of x.mods||[])state49(c).mods.push({...m,key:'scene88',title:titles88[s.kind]})
 if(x.vow)c.vow52={season:c.season,place:s.place,label:s.label}
 // The next moment of this kind has other answers.
 const turns=c.turns88??={},key=family88(s);turns[key]=(turns[key]||0)+1
 return true
}
export function close52(c){
 const s=c.scenes52?.[0]
 if(!s||s.said==null&&choices52(c,s).length)return false
 c.scenes52.shift();if(!c.scenes52.length)delete c.scenes52
 return true
}
export const all88=[home,squad,stands,captain,chief,country,farewell,...beaten,...promoted,...podium,family,bench,mates,partner,people]
