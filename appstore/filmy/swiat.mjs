// The grounds, clubs and skies of the short films for social media.
import {star} from '../galeria/career.mjs'
import {setup} from '../../career.mjs'
import {info,team} from '../../world.mjs'
import {scene65} from '../../stakes38.mjs'
import {climate} from '../../weather.mjs'
import {generate} from '../../match.mjs'
import {outfit53} from '../../real53.mjs'
export const [W,H]=[405,720]
// me, rival, ground, competition, sky, hour, what is at stake, at home
export const looks={
 zachod:[4,42,'stadium',null,'clear','Zachód','derby',1],
 noc:[315,320,'stadium',null,'clear','Noc','top',1],
 ulewa:[269,261,'stadium',null,'storm','Noc','title',1],
 roz:[184,154,'stadium',null,'rain','Noc','derby',1],
 snieg:[6,10,'town',null,'snow','Rano','',1],
 wies:[46,62,'village',null,'clear','Rano','',1],
 mgla:[102,98,'town',null,'mist','Rano','',1],
 kaluze:[67,50,'village',null,'wet','Zachód','',1],
 snieznanoc:[369,377,'stadium',null,'snow','Noc','derby',1],
 deszczwies:[290,292,'village',null,'rain','Rano','',1],
 europa:[321,80,'stadium','world','clear','Noc','final',1],
 zima:[271,264,'town',null,'snow','Zachód','',1],
 mglanoc:[311,313,'stadium','cup','mist','Noc','cup',1],
 wieswieczor:[113,99,'village',null,'clear','Zachód','',1],
 miastonoc:[322,257,'town','cup','clear','Noc','cup',1],
 poranek:[312,317,'stadium',null,'clear','Rano','',1],
 deszczzachod:[24,31,'town',null,'rain','Zachód','',1],
 finalwdeszczu:[153,160,'stadium','world','storm','Zachód','final',1],
 mglazachod:[159,177,'stadium',null,'mist','Zachód','top',1],
 mokranoc:[256,253,'stadium',null,'wet','Noc','derby',1],
 sniegwies:[358,357,'village',null,'snow','Zachód','',1],
 deszcznoc:[47,30,'town','cup','rain','Noc','cup',1],
 miasto:[338,336,'town',null,'clear','Zachód','',1],
 burzamiasto:[132,134,'town',null,'storm','Noc','derby',1],
 srebro:[78,80,'stadium','cup','clear','Zachód','final',1],
 // The second set of films: other clubs, grounds and skies.
 mglawies:[28,33,'village',null,'mist','Rano','',1],
 burzawies:[277,281,'village',null,'storm','Zachód','',1],
 wiesnoc:[178,176,'village',null,'clear','Noc','',1],
 sniegwiesnoc:[276,285,'village',null,'snow','Noc','',1],
 mokrawies:[92,86,'village',null,'wet','Rano','',1],
 miastorano:[84,81,'town',null,'clear','Rano','',1],
 miastomgla:[36,38,'town',null,'mist','Noc','',1],
 miastosnieg:[361,371,'town',null,'snow','Noc','derby',1],
 miastodeszcz:[465,419,'town',null,'rain','Rano','',1],
 miastokaluze:[307,308,'town',null,'wet','Zachód','',1],
 miastoulewa:[259,280,'town',null,'storm','Rano','',1],
 miastopuchar:[187,188,'town','cup','clear','Noc','cup',1],
 rzeka:[415,429,'stadium',null,'clear','Zachód','derby',1],
 ciesnina:[420,468,'stadium',null,'storm','Noc','derby',1],
 huta:[251,265,'stadium',null,'mist','Noc','derby',1],
 stolica:[306,314,'stadium',null,'clear','Noc','title',1],
 poludnie:[165,163,'stadium',null,'clear','Rano','top',1],
 port:[156,179,'stadium',null,'wet','Noc','top',1],
 londyn:[3,19,'stadium',null,'rain','Noc','derby',1],
 sniegtytul:[16,18,'stadium',null,'snow','Noc','title',1],
 fiord:[427,473,'stadium',null,'snow','Rano','',1],
 finalnoc:[452,416,'stadium','world','clear','Noc','final',1],
 finaldeszcz:[250,157,'stadium','world','rain','Noc','final',1],
 pucharmgla:[365,376,'stadium','cup','mist','Zachód','cup',1],
 burzatop:[455,471,'stadium',null,'storm','Zachód','top',1],
 deszczrano:[13,8,'stadium',null,'rain','Rano','derby',1],
 mokryzachod:[69,68,'stadium',null,'wet','Zachód','derby',1],
 finalkaluze:[423,435,'stadium','cup','wet','Zachód','final',1]
}
export const second=Object.keys(looks).slice(25)
const seats={village:3200,town:16000,stadium:64000}
const skies={}
export function sky(name,hour,wind=4){
 const key=name+hour+wind;if(skies[key])return skies[key]
 for(let i=1;i<9e4;i++)for(const m of [5,40,80]){const w=climate(i,m);if(w.sky===name&&w.hour===hour&&Math.abs(w.wind)<=wind)return skies[key]=w}
 throw Error(name+hour)
}
let base
// The very match the career page would start, with other clubs on another ground.
export function config(look,seed){
 const [me,opp,venue,theme,,,stake,home]=looks[look]
 base??=(()=>{const c=star('Alex Fox',8,4,8);c.seed=77;return {c,g:JSON.parse(JSON.stringify(setup(c)))}})()
 const {c,g}=base,a=info(c.world,me),b=info(c.world,opp),m=structuredClone(g)
 for(const k of ['rivalStar','calm53','brief43','bye63','stake39','joy39','place'])delete m[k]
 const codes=[me,opp].map(id=>team(id).slice(0,3).toUpperCase())
 const cup=stake==='final'
 return {...m,seed,limit:6,entry:0,fatigue:0,healthEnabled:false,atHome:!!home,away50:!home,wet50:false,neutral50:cup,
  venue,theme,teams:codes,capacity:seats[venue],attendance:Math.round(seats[venue]*(stake?1:.86)),final32:cup,
  clubs28:[{name:team(me),colors:[a.color,a.accent]},{name:team(opp),colors:[b.color,b.accent]}],
  kit:{home:a.color,homeTrim:a.accent,away:b.color,awayTrim:b.accent,styles:[me%4,opp%4]},
  ...(stake?{tifo39:[a.color,a.accent]}:{}),
  crowd65:scene65({stake:stake&&stake!=='final'?{kind:stake}:null,love:95,national:false,neutral:cup,final:cup}),
  rights:{...m.rights,captain:false,edge:.1},challenge:.12,curl47:false}
}
// The changes made to a fresh highlight, the same in the search and in the film.
export function dress(s,w,{minute,score}={}){
 s.weather=s.ball.surface=w;s.wind=w.wind
 if(s.real53)s.real53.wet=['rain','wet','storm','snow'].includes(w.sky)
 if(minute){s.minute=minute;s.added=0}
 if(score)s.score=score.slice()
 return s
}
// What main.mjs does at the beginning of a highlight.
export function begin(career){
 const s=generate(career.seed,0,career.limit,career.entry,career.rights)
 s.kit=career.kit;s.venue=career.venue;s.initialDuel=s.phase==='run'?(s.defending?'tackle':'dribble'):null;s.initialRestart=s.restart
 s.captain31=!!career.rights?.captain;s.vision50=career.vision;s.leftFoot=career.leftFoot
 outfit53(s,career,{practicing:false,workRate:'medium',fatigue:0})
 const former=s.hero.number,twin=s.players.find(p=>p!==s.hero&&p.team==='home'&&p.number===career.number);if(twin)twin.number=former;s.hero.number=career.number
 s.tifo39=career.tifo39
 return s
}
