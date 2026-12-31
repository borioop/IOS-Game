// What the next match is about. Derbies are fixed pairs of clubs (rivals88.mjs), the rest
// follows the calendar and the table.
import {upcoming,standings,moves90} from './world.mjs'
import {left90,reserve90,step90,climbs90} from './lands90.mjs'
import {classic88,derby88} from './rivals88.mjs'
export const derby38=derby88
const kinds={
 final:['Finał','Jeden mecz i jeden puchar','final'],
 braz:['Mecz o trzecie miejsce','Zwycięzca wraca do domu z medalem','swiatla'],
 kadra:['Baraż reprezentacji','Przegrany obejrzy ten turniej w telewizji','moneta'],
 baraz:['Baraż','Ten mecz decyduje, w której lidze zagracie za rok','moneta'],
 derby:['Derby','Od rana liczą się tylko dwa kolory','derby'],
 klasyk:['Klasyk','Na ten mecz czeka cały kraj','derby'],
 mistrz:['Mecz o mistrzostwo','Tytuł jest w zasięgu jednego dobrego wieczoru','mistrzostwo'],
 awans:['Mecz o awans','Wyższa liga jest o krok','oprawa'],
 utrzymanie:['Mecz o utrzymanie','Porażka może kosztować was ligę','utrzymanie'],
 polfinal:['Półfinał','Do finału został jeden rywal','swiatla'],
 szczyt:['Mecz na szczycie','Dwie najlepsze drużyny w tabeli','kapitanowie']
}
const pack=kind=>({kind,title:kinds[kind][0],text:kinds[kind][1],pic:kinds[kind][2]})
export const stakes38=Object.keys(kinds)
export function stake38(c,f=c.world&&upcoming(c)){
 if(!f||f.opponent==null)return
 const {t,me,opponent}=f,w=c.world
 // v90: over two legs. The club from above can lose its league in every tie, the others win
 // theirs only in the last one. v95: some last ones are a single match.
 if(t.bar90){
  if(t.bar90.prize==='euro')return {...pack('baraz'),text:t.alive.length===2?'Ten mecz decyduje o miejscu w Pucharze Odkrywców':'Zwycięzca gra dalej o miejsce w Europie'}
  const {step,legs}=step90(t),above=t.bar90.seats[t.ids.indexOf(me)]?.[0]===t.upper
  return {...pack('baraz'),text:above||t.alive.length===2?legs<2?'Ten mecz decyduje, w której lidze zagracie za rok':'Od tego dwumeczu zależy, w której lidze zagracie za rok':'Mecz i rewanż. Zwycięzca dwumeczu gra dalej'}
 }
 if(t.kind==='playoff')return pack('baraz')
 if(t.real83&&t.kind==='qual'&&!t.friendly83&&t.round>=t.phase)return pack('kadra')
 if(t.kind!=='league'){
  const ties=t.round<t.phase?0:t.pairs?.length
  if(t.losers84)return pack('braz')
  if(ties===1)return pack('final')
  if(!f.national&&derby38(me,opponent))return pack(classic88(me,opponent)?'klasyk':'derby')
  return ties===2?pack('polfinal'):undefined
 }
 if(derby38(me,opponent))return pack(classic88(me,opponent)?'klasyk':'derby')
 const order=standings(t),n=order.length,place=order.indexOf(me),rival=order.indexOf(opponent)
 const left=left90(t,me),pts=i=>t.table[order[i]]?.[0]??0,mine=pts(place)
 const {top,up,drop:danger}=moves90(w,w.events.indexOf(t))
 if(left<=6){
  const reach=left*2
  if(top){
   if(place<3&&(place?pts(0)-mine<=reach:mine-pts(1)<=3*left))return pack('mistrz')
  }else{
   // v90: a reserve side does not go up, so it takes nobody's place.
   const able=order.filter(id=>!reserve90(id)||climbs90(w.events.indexOf(t))),at=able.indexOf(me),of=i=>t.table[able[i]]?.[0]??0
   if(at<up?mine-of(up)<=3*left:of(up-1)-mine<=reach&&at<up+4)return pack('awans')
  }
  if(danger){
   const safe=n-danger-1
   if(place>safe?pts(safe)-mine<=reach:place>safe-4&&mine-pts(safe+1)<=reach)return pack('utrzymanie')
  }
 }
 if(t.round>=9&&place<2&&rival<2)return pack('szczyt')
}
// v65: what the career tells the match page. Only plain values: it travels as text.
export const scene65=({stake,love=50,national=false,neutral=false,final=false})=>({kind:stake?.kind||(final?'final':''),love,national,neutral})
