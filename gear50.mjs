// v50: what the player owns comes back in life. The team, the family or a sponsor
// asks about one thing: it works, it is worn out or it is not there yet.
import {hash31} from './transfers31.mjs'
import {shelf50,own50,cashLabel,scene50} from './shop.mjs'
import {contextArt} from './episodes.mjs'
import {effects49,fill49,state49} from './events49.mjs'
import {arcPayment} from './memory21.mjs'
export const first50=8000
// name, who asks, question, yes, effects
export const asks50=[
 ['Telefon','Szatnia','Kapitan zakłada grupę drużyny. Do tej pory ustalenia docierały do ciebie jako ostatnie, razem z gazetą.','Dołącz do grupy',{D:4}],
 ['Rower','Trener','Trener przygotowania fizycznego zaprasza na przejażdżkę. Trzydzieści kilometrów, podobno po płaskim.','Jedź ze sztabem',{T:4,E:-4}],
 ['Bursa klubowa','Szatnia','Kolega z rezerw spóźnił się na ostatni autobus. Pyta o nocleg na twojej podłodze.','Przenocuj go',{D:4}],
 ['Mieszkanie','Szatnia','Drużyna szuka miejsca na wspólne oglądanie hitu kolejki. Wszyscy patrzą na ciebie.','Zaproś ich do siebie',{D:6,E:-4}],
 ['Galeria','Pieniądze','Sponsor pyta, czy może pokazać gościom twoje obrazy. Obiecuje nie poprawiać ram.','Urządź wieczór dla gości',{S:6,E:-3}],
 ['Słuchawki','Szatnia','Didżej szatni złapał grypę. Ktoś musi wybrać muzykę przed rozgrzewką.','Podłącz się i graj',{D:5}],
 ['Konsola','Szatnia','Szatnia urządza turniej na konsoli. Gospodarzem zostaje ten, kto ją ma.','Zrób turniej u siebie',{D:6,E:-3}],
 ['Laptop','Trener','Analityk przysłał dwadzieścia minut nagrań rywala. Na telefonie widać tylko trawę.','Obejrzyj wszystko',{T:5,E:-2}],
 ['Studio muzyczne','Kibice','Drużyna chce nagrać piosenkę dla szpitala dziecięcego. Śpiewać nie umie nikt.','Nagrajcie ją u ciebie',{K:6,D:2,E:-4}],
 ['Aparat','Media','Klubowy fotograf zachorował, a kibice czekają na zdjęcia zza kulis.','Zrób zdjęcia w szatni',{K:5,E:-2}],
 ['Chronograf','Pieniądze','Sponsor zaprasza na kolację. W zaproszeniu dwa razy podkreślił słowo „punktualnie”.','Przyjdź co do minuty',{S:6,E:-3}],
 ['Studio gamingowe','Bliscy','Igor zapisał was na charytatywny turniej gier. Transmisja rusza za godzinę.','Usiądź obok Igora',{F:8,K:3,E:-4}],
 ['Sala kinowa','Trener','Trener chce pokazać drużynie film o wielkim finale. Klubowy rzutnik właśnie zaczął dymić.','Otwórz salę dla drużyny',{T:3,D:5,E:-3}],
 ['Skuter','Szatnia','Kolega z ataku utknął na stacji. Trening za dwadzieścia minut, a jego torba jest większa od niego.','Podwieź go',{D:4}],
 ['Motocykl','Kibice','Miasto prosi cię o udział w paradzie krwiodawców. Kask obowiązkowy, uśmiech mile widziany.','Pojedź w paradzie',{K:6,E:-3}],
 ['Auto miejskie','Szatnia','Trzech juniorów potrzebuje podwózki na sparing. Jeden ma chorobę lokomocyjną.','Zawieź juniorów',{D:4,T:2,E:-3}],
 ['Auto sportowe','Szatnia','Kapitan bierze ślub i szuka auta. Twoje jako jedyne pasuje do kwiatów.','Zawieź parę młodą',{D:6,E:-2}],
 ['Limuzyna','Trener','Klub wita gości z ligi. Prosi o limuzynę, bo w autokarze pachnie maścią na stłuczenia.','Pożycz limuzynę',{T:5}],
 ['Kolekcja aut','Kibice','Muzeum miasta chce wystawić twoje auta przez weekend. Bilety pójdą na szkółkę.','Otwórz wystawę',{K:6,E:-2}],
 ['Jacht','Pieniądze','Sponsor chce omówić nową kampanię na wodzie. Prosi, żeby morze było spokojne.','Zabierz go w rejs',{S:7,E:-4}],
 ['Odrzutowiec','Szatnia','Mgła uziemiła samolot drużyny. Do odprawy zostało czternaście godzin.','Zabierz drużynę',{D:7,T:3,E:-3}],
 ['Bungalow','Bliscy','Zuza szuka miejsca na wakacje z trzema koleżankami. Twój bungalow stoi pusty.','Daj jej klucze',{R:8}],
 ['Dom z ogrodem','Szatnia','Drużyna planuje grilla. Potrzebny jest ogród i ktoś, kto umie rozpalić węgiel.','Rozpal grilla',{D:6,E:-4}],
 ['Willa wakacyjna','Bliscy','Rodzice mają rocznicę ślubu. Od lat opowiadają o tygodniu nad morzem.','Zaproś ich do willi',{R:10}],
 ['Rezydencja','Kibice','Hotel odwołał salę dzień przed galą dla kibiców. Klub ma dwieście krzeseł i ani jednej ściany.','Otwórz rezydencję',{K:7,E:-5}],
 ['Hotel','Zasady','Autokar rywali zepsuł się pod miastem. Dwudziestu pięciu piłkarzy potrzebuje łóżek.','Daj im pokoje',{K:5,S:3}],
 ['Prywatna wyspa','Trener','Trener szuka miejsca na spokojny obóz. Bez zasięgu, bez kamer i bez kebaba.','Zorganizuj obóz',{T:7,D:3,E:-4}],
 ['Penthouse','Media','Telewizja prosi o wywiad z widokiem na całe miasto. Ekipa ma trzy kamery i jedną drabinę.','Zaproś ekipę',{K:4,S:4,E:-3}],
 ['Zamek','Kibice','Szkoła pyta o lekcję historii na zamku. Dzieci chcą zobaczyć smoka albo chociaż piłkarza.','Przyjmij klasę',{K:8,E:-4}],
 ['Dres','Kibice','Osiedlowy turniej prosi cię o pierwsze kopnięcie. Strój ma być swojski.','Przyjdź w dresie',{K:4,E:-2}],
 ['Dżinsy i bluza','Kibice','Dawna szkoła zaprasza na spotkanie. Dyrektor prosi, żeby nie przychodzić w korkach.','Odwiedź szkołę',{K:5,E:-2}],
 ['Zimowy płaszcz','Media','Klub kręci film świąteczny. Śnieg jest sztuczny, ale płaszcz ma być prawdziwy.','Zagraj w filmie',{K:6,E:-3}],
 ['Garnitur','Szatnia','Kapitan prosi o zastępstwo na kolacji z władzami miasta. Przemówienie ma być krótkie.','Załóż garnitur i idź',{D:4,T:3,E:-3}],
 ['Smoking','Kibice','Bal charytatywny szuka prowadzącego. Strój wieczorowy, dowcipy własne.','Poprowadź bal',{K:5,S:4,E:-4}],
 ['Kolekcja projektanta','Media','Dom mody zaprasza cię na wybieg. Zapewnia, że jest prosty i nie ma na nim spalonych.','Przejdź się po wybiegu',{S:6,K:3,E:-4}]
]
asks50.forEach((a,i)=>contextArt[first50+i]=[a[0],scene50(a[0])])
export const ask50=story=>{const a=asks50[story-first50];return a&&{name:a[0],tag:a[1],q:a[2],yes:a[3],fx:a[4]}}
const thing=(c,name)=>shelf50(c).find(x=>x.name===name)
const half=fx=>Object.fromEntries(Object.entries(fx).map(([k,v])=>[k,k==='E'?v:Math.ceil(v/2)]))
// The same question has different answers: ready, worn out or missing.
export function answers50(c){
 const a=ask50(c.story),x=thing(c,a.name)
 const no={text:'Wymów się',fx:{D:-2,E:3}},bill=(text,price,fresh)=>({text,fx:a.fx,price,buy:fresh==null?0:fresh?2:1})
 if(x.worn)return [bill('Napraw i pomóż',x.repair,false),bill('Kup nowy zestaw na 100 meczów',x.repair*4,true),no]
 if(!x.owned)return [...(x.open?[bill('Kup i pomóż',x.price,false)]:[]),{text:'Pożycz od kolegi',fx:{...half(a.fx),M:-2}},no]
 return [{text:a.yes,fx:a.fx},no]
}
export const state50=c=>{const x=thing(c,ask50(c.story).name);return x.worn?'Do naprawy':x.owned?'W dobrym stanie':'Jeszcze tego nie masz'}
export function panel50(c){
 const a=ask50(c.story)
 return '<div class="box"><p class="gear50"><b>'+state50(c)+'</b></p><b>'+fill49(c,a.q)+'</b>'+answers50(c).map((x,i)=>{
  const short=x.price>c.cash
  return '<button data-id="choice'+i+'" class="answer49" '+(short?'disabled':'')+'>'+x.text+'<small>'+[...effects49(c,x.fx),...(x.price?['−'+cashLabel(x.price)]:[])].join(', ')+'</small>'+(short?'<small class="lock49">Za mało środków</small>':'')+'</button>'
 }).join('')+'</div>'
}
export function choose50(c,index){
 const a=ask50(c.story),x=answers50(c)[index]
 if(!x||x.price>c.cash)return false
 if(x.price)arcPayment(c,-x.price)
 if(x.buy)own50(c,thing(c,a.name),x.buy===2)
 const got=effects49(c,x.fx,true)
 if(x.price)got.push('−'+cashLabel(x.price))
 c.log.unshift(x.text+' · '+(got.join(', ')||'Bez dodatkowych kosztów'))
 c.gear50??={at:c.played,book:{}}
 c.gear50.n=(c.gear50.n||0)+Number(x.text!=='Wymów się')
 return true
}
// About three or four questions a season. A thing comes back after three seasons.
export function pick50(c,r){
 if(!c.world||c.world.end||c.stage!=='report'&&c.stage!=='hub')return
 const s=c.gear50??={at:c.played,book:{}},e=state49(c)
 if(c.played-s.at<8||c.played-e.at<2)return
 const list=asks50.map((a,i)=>[thing(c,a[0]),i]).filter(([x])=>x&&(x.owned||x.open&&x.price<=c.cash*.3)&&!(c.season-(s.book[x.name]??-9)<3))
 if(!list.length)return
 // Things the player already has come first, a worn set before all others.
 const rank=([x,i])=>(x.worn?0:x.owned?1:2)+hash31(r.seed|0,i,c.played)*1.6
 const [x,i]=list.map(p=>[p,rank(p)]).sort((a,b)=>a[1]-b[1])[0][0]
 s.at=e.at=c.played
 s.book[x.name]=c.season
 return first50+i
}
