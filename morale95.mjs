// v95: morale in one place: how much there is, one word for it, what it does right now and what
// moved it lately. The figures come from the rules of the match, the training and the rest.
import {spirit63} from './growth35.mjs'
export const word95=m=>m>=85?'Znakomite':m>=70?'Dobre':m>=40?'Stabilne':m>=20?'Słabe':'Bardzo słabe'
const signed=(n,d=0)=>(n<0?'−':'+')+Math.abs(n).toLocaleString('pl-PL',{minimumFractionDigits:d,maximumFractionDigits:d})
export function gives95(c){
  const s=spirit63(c),drill=Math.round(10*s),rest=Math.round(2*s)
  return [['Celność zagrań',signed(c.morale*.1,1)+' / 10 pkt'],['Punkty z treningu',drill?signed(drill)+'%':'bez zmian'],['Odpoczynek między meczami',rest?signed(rest)+'% energii':'bez zmian']]
}
// Called before every save. What moved since the last one gets its reason: after a match from
// the list the match keeps, otherwise from the newest line of the journal.
const keep=4
export function track95(c){
  if(!c?.world)return
  const m=c.mood95??={v:c.morale,list:[]},match=c.stage==='report'&&c.report?.why47&&m.at!==c.report.seed
  // The line that names morale, or the first one that is not only a number or a medal.
  const at=c.log.indexOf(m.line),fresh=c.log.slice(0,at<0?8:at),line=fresh.find(t=>/morale/i.test(t))||fresh.find(t=>!/^(Odznaki|Wypłata|Sponsorzy|Agent)|^\S+ [+−]\d/.test(t))
  let left=Math.round((c.morale-m.v)*10)/10
  if(match){
    m.at=c.report.seed
    const i=c.ties.length+1
    for(const x of c.report.why47)if(x.i===i){m.list.unshift([x.d,x.t]);left=Math.round((left-x.d)*10)/10}
  }
  if(left&&!match)m.list.unshift([left,line?line.split(/ [·•] /)[0]:'Twoja decyzja'])
  m.list.length=Math.min(keep,m.list.length)
  m.v=c.morale;m.line=c.log[0]||''
}
export const moves95=c=>(c.mood95?.list||[]).map(([d,text])=>[text,signed(d,Number.isInteger(d)?0:1)])
