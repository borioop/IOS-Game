import {activeStyle30} from './character.mjs'
import {perk50} from './shop.mjs'
import {starRating,team,recordFee} from './world.mjs'
import {counters54,odds54,fee54} from './risk54.mjs'
import {hash31} from './transfers31.mjs'

export const terms={salary:'Pensja',bonus:'Gol',assist:'Asysta',win:'Wygrana',clean:'Czyste konto',years:'Dodatkowy sezon',fee:'Za podpis',streak:'Trzy wygrane z rzędu',release:'Swoboda transferu'}
export function eligibility(c){
  const w=c.world
  if(!w||w.loan)return 'Rozmowy są dostępne w macierzystym klubie.'
  if(w.retry>c.played)return 'Wróć po kolejnych meczach · pozostało '+(w.retry-c.played)
  if(starRating(c)<=(w.signedSR??1))return 'Zdobądź kolejną gwiazdkę. Przy podpisie miałeś '+(w.signedSR??1)+' / 10.'
  return ''
}
// v51: talks that can start now and cost nothing. Below 55 the coach takes the
// request badly, so it is not advertised. Talks already open can be finished.
export const talks51=c=>!!c.world?.talk||!!c.world&&!eligibility(c)&&c.ties[0]>=55
export const cost54=key=>key==='salary'||key==='release'?3:key==='fee'||key==='win'?2:1
export function raise22(c,key){
 if(key==='years'||key==='release')return 1
 return Math.max(key==='fee'?3:1,Math.round(c.salary*(key==='fee'?1.5:key==='salary'?.15:.06)))
}
export function negotiate(c,action,key,index){
  const w=c.world
  if(!w||c.stage!=='hub'||c.event||c.seed!=null)return
  const t=w.talk
  if(action==='open'){
    if(t||eligibility(c))return
    if(c.ties[0]<55){
      c.ties[0]=Math.max(0,c.ties[0]-2)
      w.notice='Trener oczekuje 55 pkt zaufania. Przedwczesna prośba kosztuje 2 pkt.'
      w.retry=c.played+3
      return
    }
    const games=(c.history||[]).filter(g=>g.team===team(w.me)&&g.season===c.season)
    const goals=games.reduce((s,g)=>s+g.goals,0)
    const agent=!!c.shop?.staff.agent
    const cards=[['Gole w sezonie · '+goals,goals>=6?3:goals>=2?2:1],['Forma · '+c.form,c.form>=5?3:c.form>0?2:1],
      ['Staż w klubie · '+w.tenure,w.tenure>=25?3:w.tenure>=10?2:1],['Zawodnik meczu · '+w.stars,w.stars>=3?3:w.stars?2:1]]
    if(c.targets22)cards.push(['Zrealizowane cele trenera · '+c.targets22,Math.min(3,1+c.targets22)])
    const style=activeStyle30(c)
    if(style?.argument)cards.push([style.name+' · osobowość',style.argument])
    if(c.kin37?.done.studia)cards.push(['Dyplom uczelni',3])
    if(agent)cards.push(['Agent · analiza rynku',3])
    const room=2+Math.floor(w.power[w.me]/35)
    // v54: the club has read the papers too. It answers some of the cards.
    w.talk={cards,agent,patience:perk50(c,2)?4:3,full:perk50(c,2)?4:3,room,counters:counters54(c,cards,room),changes:{},fair54:true,message:'Wybierz warunek i argument. Każdej karty możesz użyć raz.'}
    delete w.notice
    return
  }
  if(!t)return
  if(action==='accept'){
    const a=t.changes
    if(Object.keys(a).length){
      c.salary+=a.salary||0;c.bonus+=a.bonus||0
      w.terms??={}
      for(const field of ['assist','win','clean','streak','release'])w.terms[field]=(w.terms[field]||0)+(a[field]||0)
      w.until=(w.until??c.season+1)+(a.years||0)
      const fee=(a.fee||0)+(a.years?t.extra54||0:0)
      c.cash+=fee
      recordFee(c,fee)
      w.signedSR=starRating(c)
      c.deals55=(c.deals55||0)+1
      w.notice='Podpisano aneks do kontraktu.'
      c.log.unshift(w.notice)
    }
    delete w.talk
    return
  }
  if(action!=='bid'||!Object.hasOwn(terms,key)||!t.cards[index]||t.changes[key]||key==='release'&&w.terms?.release||key==='clean'&&c.role!=='Obrońca')return
  const cost=cost54(key)
  const strength=t.cards[index][1]
  t.cards[index]=null
  const full=raise22(c,key),chance=t.fair54?odds54(c,t,cost,strength):Number(strength>=cost)
  // The same answer after a restart: only another card or another day changes it.
  const roll=hash31(c.number||0,c.season,c.played,index*11+key.length*7+key.charCodeAt(0)),half=roll>=chance&&roll<chance+.18&&full>1&&!['years','release'].includes(key)
  if(t.room>=cost&&(roll<chance||half)){
    t.changes[key]=half?Math.max(1,Math.round(full/2)):full
    if(key==='years')t.extra54=fee54(c.salary)
    t.room-=cost
    t.message=(half?'Klub idzie na kompromis · ':'Klub zgadza się na zmianę · ')+terms[key]+'. Podpisz aneks, by zaczęła obowiązywać.'
  }else{
    t.message=t.room<cost?'Klub odmawia. Na to nie ma już budżetu.':strength<cost?'Za słaby argument. Klub czeka na lepsze wyniki.':'Argument dobry, ale prezes mówi nie. Spróbuj inną kartą.'
    if(!--t.patience){
      c.ties[0]=Math.max(0,c.ties[0]-10)
      w.notice='Klub zerwał rozmowy. Trener −10. Wróć po 4 meczach.'
      w.retry=c.played+4
      delete w.talk
    }
  }
}
export function premiums(c,r){
  const a=c.world?.terms||{}
  return (r.score[0]>r.score[1]&&(c.world?.streak||0)%3===2?a.streak||0:0)+(a.assist||0)*r.assists+(r.score[0]>r.score[1]?a.win||0:0)+(c.role==='Obrońca'&&!r.score[1]?a.clean||0:0)
}
