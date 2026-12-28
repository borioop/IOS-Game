// What the next match is about. Derbies are fixed pairs of clubs (rivals88.mjs), the rest
// follows the calendar and the table.
import {upcoming,standings} from './world.mjs'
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
 const left=2*(n-1)-t.round,pts=i=>t.table[order[i]]?.[0]??0,mine=pts(place)
 const d=w.events.indexOf(t),offs=w.events.filter(e=>e.kind==='playoff')
 const up=offs.find(e=>e.d===d),down=offs.filter(e=>e.upper===d)
 if(left<=6){
  const reach=left*2
  if(!up){
   if(place<3&&(place?pts(0)-mine<=reach:mine-pts(1)<=3*left))return pack('mistrz')
  }else{
   const spots=up.direct
   if(place<spots?mine-pts(spots)<=3*left:pts(spots-1)-mine<=reach&&place<spots+4)return pack('awans')
  }
  const danger=down.reduce((s,e)=>s+e.direct,0)
  if(danger){
   const safe=n-danger-1
   if(place>safe?pts(safe)-mine<=reach:place>safe-4&&mine-pts(safe+1)<=reach)return pack('utrzymanie')
  }
 }
 if(t.round>=9&&place<2&&rival<2)return pack('szczyt')
}
// v65: what the career tells the match page. Only plain values: it travels as text.
export const scene65=({stake,love=50,national=false,neutral=false,final=false})=>({kind:stake?.kind||(final?'final':''),love,national,neutral})
