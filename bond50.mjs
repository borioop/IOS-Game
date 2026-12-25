// v50: the coach says it before he does it, and a ring of passes with the
// dressing room.
import {hash31} from './transfers31.mjs'
import {room38,keys38} from './room38.mjs'
const cap=x=>Math.max(0,Math.min(100,x))
// ---- The trust of the coach -------------------------------------------------
export const zones50=[
 {name:'Lista transferowa',rule:'Klub szuka ci wypożyczenia albo nowej drużyny',
  down:['„Szukamy ci klubu, w którym będziesz grał. Możesz jeszcze zmienić moje zdanie. Najlepiej golem.”','„Nie ma cię w moich planach. Plany czasem się zmieniają, gdy ktoś mocno pobiega.”']},
 {name:'Ławka rezerwowych',rule:'Wchodzisz w trakcie meczu',
  down:['„W sobotę zaczniesz na ławce. Jest wygodna, więc się nie przyzwyczajaj.”','„Dziś zaczyna ktoś inny. Patrz uważnie, bo wejdziesz w najgorszym momencie. Dla nich.”'],
  up:['„Zdejmuję cię z listy. Ławka to też miejsce w drużynie, tylko trzeba z niej wstać.”','„Zostajesz. Zacznij od ławki, a potem mnie do niej zniechęć.”']},
 {name:'Pierwszy skład',rule:'Grasz od początku, ale zapas zaufania jest mały',
  down:['„Grasz dalej, tylko mam w zeszycie drugie nazwisko. Na razie ołówkiem.”','„Jeszcze jeden taki miesiąc i usiądziemy razem na ławce. Ja tam pracuję.”'],
  up:['„Od dziś wychodzisz w pierwszym składzie. Koszulkę wyprasowałem osobiście.”','„Masz miejsce. Teraz spraw, żebym nie musiał o nim myśleć.”']},
 {name:'Pewne miejsce',rule:'Jeden słabszy mecz niczego nie zmienia',
  down:['„Spokojnie, grasz. O rzutach wolnych znowu decyduje trening, nie sympatia.”','„Nadal na ciebie liczę. Po prostu przestałem o tym mówić na głos.”'],
  up:['„Twoje nazwisko wpisuję jako drugie. Pierwszy zawsze jest bramkarz.”','„Skład układam od ciebie. Nie mów reszcie, bo też chcą być pierwsi.”']},
 {name:'Zawodnik trenera',rule:'Próg rzutów wolnych i karnych niższy o 10 pkt',
  up:['„Przy wolnych już nie pytam, kto strzela. Pytam tylko, w który róg.”','„Prezes chciał wiedzieć, kogo nigdy bym nie sprzedał. Odpowiedź zajęła mi sekundę.”']}
]
export const ease50=10
export const bounds50=need=>[0,30,need,Math.min(84,need+14),85]
export function zone50(trust,need){
 return bounds50(need).findLastIndex(x=>trust>=x)
}
// Bad news never waits, so nobody lands on the bench by surprise. Good news and
// small swings keep a few matches between them.
export function talk50(c,need){
 const now=zone50(c.ties[0],need),s=c.zone50,club=c.world?.me
 if(!s||s.club!==club){c.zone50={at:now,club,said:c.played};return}
 if(now===s.at)return
 const down=now<s.at,urgent=down&&now<2
 if(!urgent&&c.played-s.said<(now===3||s.at===3&&now===2?6:3))return
 const lines=zones50[now][down?'down':'up'],from=s.at
 Object.assign(s,{at:now,said:c.played,n:(s.n||0)+1})
 return {from,to:now,line:lines[s.n%lines.length]}
}
// ---- The ring ---------------------------------------------------------------
// Five teammates from the real squad pass the ball around you. Remember the
// order and call it. One chance between two matches, about half a minute.
export const cost50=15
export const rounds50=[3,4,5,6,7]
export const gains50=[1,2,3,5,6,8]
export const who50=[
 [0,'Trener','Trener liczy podania i udaje, że nie jest pod wrażeniem',0],
 [1,'Drużyna','Kto się pomyli, ten zbiera piłki po treningu',1],
 [2,'Kibice','Otwarty trening. Dzieci podpowiadają głośniej niż asystent',2],
 [4,'Sponsorzy','Goście sponsora stoją przy linii i filmują każde podanie',4]
]
const turn=c=>c.played+(c.missed||0)
export const ring50=c=>c.world?keys38.map(k=>({key:k,name:room38(c).people[k].name})):[]
export function shut50(c,k){
 if(!c.world||c.stage!=='hub'||c.event||c.seed!=null)return 'Dostępne między meczami'
 if(c.rondo50?.turn===turn(c))return 'Następne po meczu'
 if(c.energy<cost50)return 'Potrzebujesz '+cost50+'% energii'
 if(k===4&&!Object.keys(c.shop?.deals||{}).length)return 'Potrzebujesz umowy ze sponsorem'
 return c.ties[k]>=100?'Maksymalny poziom':''
}
// The energy goes first. Whoever closes the game in the middle gets what he had.
export function open50(c,k){
 if(!who50.some(x=>x[0]===k)||shut50(c,k))return false
 c.energy-=cost50
 c.rondo50={...c.rondo50,turn:turn(c),k,open:0}
 return true
}
export function calls50(c,round){
 const list=[]
 for(let i=0;list.length<rounds50[round];i++){
  const n=hash31(c.rondo50.turn,c.number||0,round*31+i)*5|0
  if(n!==list.at(-1))list.push(n)
 }
 return list
}
export function close50(c,score=c.rondo50?.open){
 const s=c.rondo50
 if(s?.open==null)return null
 delete s.open
 const full=Math.max(0,Math.min(rounds50.length,score||0)),old=c.ties[s.k]
 c.ties[s.k]=cap(old+gains50[full])
 s.n=(s.n||0)+1
 if(full===rounds50.length)s.best=(s.best||0)+1
 const gain=c.ties[s.k]-old,name=who50.find(x=>x[0]===s.k)[1]
 s.last={k:s.k,score:full,gain}
 c.log.unshift('Podania w kole · '+full+' / '+rounds50.length+' · '+name.toLowerCase()+' +'+gain)
 return s.last
}
