// v68: things of their own, next to the four collections. At least three new ones
// open in every season from the second one on, and the late ones cost enough for
// money to have somewhere to go. Each is bought once, in any order, and has a photo.
// [key, shelf, name, price in club credits, season, what it does, photo]
import {goods74} from './goods74.mjs'
import {goods92} from './goods92.mjs'
const first68=[
 ['ekspres','personal','Ekspres do kawy',60,2,{rest:1},'ekspres'],
 ['rowerIgora','gift','Rower dla Igora',90,2,{friend:10},'rower-igora'],
 ['wakacje','gift','Wakacje dla rodziców',160,2,{family:12},'wakacje-rodzicow'],
 ['kurtka','wear','Skórzana kurtka',220,2,{appeal:1},'skorzana-kurtka'],
 ['strojeZuzy','gift','Stroje dla drużyny Zuzy',250,3,{family:10},'stroje-zuzy'],
 ['sygnet','wear','Sygnet',380,3,{appeal:1},'sygnet'],
 ['kuchnia','gift','Nowa kuchnia dla rodziców',450,3,{family:14},'kuchnia-rodzicow'],
 ['akwarium','personal','Akwarium',300,4,{loss:1},'akwarium'],
 ['naszyjnik','gift','Naszyjnik dla partnerki',700,4,{love:12},'naszyjnik'],
 ['motorowka','road','Motorówka',900,4,{rest:1},'motorowka'],
 ['kamper','road','Kamper',1800,5,{rest:1},'kamper'],
 ['bilard','personal','Stół bilardowy',1400,6,{team:6},'bilard'],
 ['garniturMiara','wear','Garnitur na miarę',1600,6,{appeal:1},'garnitur-miara'],
 ['autoTaty','gift','Auto dla taty',2200,6,{family:16},'auto-taty'],
 ['sauna','base','Sauna w ogrodzie',2600,7,{rest:1},'sauna'],
 ['sneakersy','wear','Kolekcja sneakersów',2800,8,{appeal:1},'sneakersy'],
 ['rejs','gift','Rejs dla rodziny',3500,8,{family:16,mood:5},'rejs-rodziny'],
 ['kabriolet','road','Zabytkowy kabriolet',6000,8,{appeal:1,mood:6},'kabriolet'],
 ['winyle','personal','Kolekcja winyli',2000,9,{win:1},'winyle'],
 ['skuterWodny','road','Skuter wodny',4000,9,{rest:1},'skuter-wodny'],
 ['gory','estate','Domek w górach',9000,9,{rest:1,mood:6},'dom-w-gorach'],
 ['furgonetka','gift','Furgonetka dla Igora',5000,10,{friend:16},'furgonetka-igora'],
 ['kolia','gift','Kolia z szafirem',8000,11,{love:16},'kolia'],
 ['obraz','personal','Obraz dawnego mistrza',12000,11,{appeal:2},'obraz-mistrza'],
 ['zaglowka','road','Jacht żaglowy',14000,11,{mood:10},'zaglowka'],
 ['zegarki','wear','Kolekcja zegarków',9000,12,{appeal:2},'zegarki'],
 ['autokar','gift','Autokar dla juniorów',10000,12,{team:5,fans:8},'autokar-juniorow'],
 ['stadnina','estate','Stadnina koni',18000,12,{family:10,mood:6},'stadnina'],
 ['trofea','base','Sala trofeów',12000,13,{cheer:1},'sala-trofeow'],
 ['domZuzy','gift','Mieszkanie dla Zuzy',15000,13,{family:18},'dom-zuzy'],
 ['helikopter','road','Helikopter',26000,13,{rest:1,appeal:1},'helikopter'],
 ['stypendia','gift','Stypendia dla dzieci z osiedla',10000,15,{fans:10},'stypendia'],
 ['gokarty','estate','Tor kartingowy',22000,15,{team:10},'gokarty'],
 ['wyscigowka','road','Samochód wyścigowy',28000,15,{appeal:1,fans:6},'wyscigowka'],
 ['podroz','gift','Podróż dookoła świata we dwoje',16000,16,{love:18,mood:8},'podroz-swiat'],
 ['film','personal','Studio filmowe',24000,16,{appeal:2},'studio-filmowe'],
 ['latarnia','estate','Latarnia morska',34000,16,{mood:12},'latarnia'],
 ['boisko','gift','Boisko dla osiedla',18000,17,{fans:10,friend:8},'boisko-osiedle'],
 ['planetarium','personal','Prywatne planetarium',20000,17,{loss:1},'planetarium'],
 ['pociag','road','Zabytkowy pociąg',42000,17,{fans:8,mood:6},'pociag'],
 ['ogrod','estate','Ogród botaniczny',30000,18,{family:10,mood:8},'ogrod-botaniczny'],
 ['klinika','gift','Klinika dla dzieci',45000,18,{fans:15},'klinika'],
 ['podwodna','road','Łódź podwodna',60000,18,{mood:15},'lodz-podwodna'],
 ['biblioteka','gift','Biblioteka imienia babci',35000,19,{family:20},'biblioteka'],
 ['superjacht','road','Superjacht',90000,19,{team:12,mood:8},'superjacht'],
 ['wiezowiec','estate','Wieżowiec',120000,19,{appeal:3},'wiezowiec'],
 ['pomnik','gift','Pomnik pierwszego trenera',25000,20,{fans:10,friend:10},'pomnik-trenera'],
 ['kosmos','personal','Lot w kosmos',150000,20,{fans:12,mood:20},'lot-kosmos'],
 ['stadion','estate','Własny stadion',200000,20,{fans:20},'stadion']
]
// v94: a house or a car gives something for good, not only on the day it is bought, and so
// does every dearer thing of the other shelves. What it gives follows from its gesture, how
// much from its price. Computed from the list, so things bought earlier work as well.
export const lasting94=['rest','appeal','win','loss','cheer','squad','drill']
const home94={mood:'rest',family:'rest',friend:'rest',love:'rest',fans:'cheer',team:'squad',brand:'appeal',coach:'drill'}
const other94={...home94,mood:'win',family:'loss',friend:'loss',love:'loss'}
export function keep94([,shelf,,price,,does]){
 const home=shelf==='estate'||shelf==='road'
 if(shelf==='gift'||!home&&price<1000||lasting94.some(k=>does[k]))return does
 const what=(home?home94:other94)[Object.keys(does)[0]],n=price<15000?1:price<100000?2:3
 return {[what]:what==='appeal'?n+1:n,...does}
}
export const goods68=[...first68,...goods74,...goods92].map(g=>[...g.slice(0,5),keep94(g),...g.slice(6)])
// Lasting effects say when they work, a gesture says what it gives at once.
const words=[['rest',n=>'Energia po meczu +'+n],['appeal',n=>'Atrakcyjność dla sponsorów +'+n],['win',n=>'Morale +'+n+' po wygranej'],['loss',n=>'Morale +'+n+' po porażce'],['cheer',n=>'Kibice +'+n+' po wygranej'],['squad',n=>'Drużyna +'+n+' po wygranej'],['drill',n=>'Punkty z treningu +'+n+'%'],
 ['family',n=>'Rodzina +'+n],['friend',n=>'Igor +'+n],['love',n=>'Partnerka +'+n],['team',n=>'Drużyna +'+n],['fans',n=>'Kibice +'+n],['mood',n=>'Morale +'+n],['brand',n=>'Sponsorzy +'+n],['coach',n=>'Trener +'+n]]
const say94=(does,on)=>words.filter(([k])=>does[k]&&on(k)).map(([k,say])=>say(does[k])).join(' • ')
export const text68=does=>say94(does,()=>true)
// The same in two parts: for good and at once.
export const parts94=does=>[['Na stałe',say94(does,k=>lasting94.includes(k))],['Od razu',say94(does,k=>!lasting94.includes(k))]].filter(([,text])=>text)
export const has68=(life,shelf)=>goods68.filter(g=>life?.[g[0]]&&(!shelf||g[1]===shelf))
export const sum68=(life,what,shelves)=>goods68.reduce((n,g)=>n+(life?.[g[0]]&&(!shelves||shelves.includes(g[1]))?g[5][what]||0:0),0)
// v74: with so many things the lasting ones stop adding up at some point.
export const most74={appeal:30,win:8,loss:8,cheer:5,squad:4,drill:15}
export const gain74=(life,what)=>Math.min(most74[what],sum68(life,what))
// What a gesture changes on the day it is bought.
export function give68(c,does){
 const cap=n=>Math.min(100,Math.max(0,Math.round(n))),k=c.kin37
 if(does.mood)c.morale=cap(c.morale+does.mood)
 for(const [what,i] of [['coach',0],['team',1],['fans',2],['love',3],['brand',4]])if(does[what])c.ties[i]=cap(c.ties[i]+does[what])
 if(k)for(const who of ['family','friend'])if(does[who])k[who]=cap(k[who]+does[who])
}
