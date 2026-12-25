import {activeStyle30} from './character.mjs'
import {perk50} from './shop.mjs'
import {starRating,team,recordFee} from './world.mjs'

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
      ['Staż w klubie · '+w.tenure,w.tenure>=25?3:w.tenure>=10?2:1],['Gracz meczu · '+w.stars,w.stars>=3?3:w.stars?2:1]]
    if(c.targets22)cards.push(['Zrealizowane cele trenera · '+c.targets22,Math.min(3,1+c.targets22)])
    const style=activeStyle30(c)
    if(style?.argument)cards.push([style.name+' · osobowość',style.argument])
    if(c.kin37?.done.studia)cards.push(['Dyplom uczelni',3])
    if(agent)cards.push(['Agent · analiza rynku',3])
    w.talk={cards,agent,patience:perk50(c,2)?4:3,full:perk50(c,2)?4:3,room:2+Math.floor(w.power[w.me]/35),changes:{},message:'Wybierz warunek i argument. Każdej karty możesz użyć raz.'}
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
      c.cash+=(a.fee||0)
      recordFee(c,a.fee)
      w.signedSR=starRating(c)
      w.notice='Podpisano aneks do kontraktu.'
      c.log.unshift(w.notice)
    }
    delete w.talk
    return
  }
  if(action!=='bid'||!Object.hasOwn(terms,key)||!t.cards[index]||t.changes[key]||key==='release'&&w.terms?.release||key==='clean'&&c.role!=='Obrońca')return
  const cost=key==='salary'||key==='release'?3:key==='fee'||key==='win'?2:1
  const strength=t.cards[index][1]
  t.cards[index]=null
  if(strength>=cost&&t.room>=cost){
    t.changes[key]=raise22(c,key)
    t.room-=cost
    t.message='Klub zgadza się na zmianę · '+terms[key]+'. Potwierdź aneks, by zaczęła obowiązywać.'
  }else{
    t.message=t.room<cost?'Klub odmawia ze względu na budżet.':'Za słaby argument. Trener chce lepszych wyników.'
    if(!--t.patience){
      c.ties[0]=Math.max(0,c.ties[0]-5)
      w.notice='Klub zerwał rozmowy. Trener −5. Wróć po 4 meczach.'
      w.retry=c.played+4
      delete w.talk
    }
  }
}
export function premiums(c,r){
  const a=c.world?.terms||{}
  return (r.score[0]>r.score[1]&&(c.world?.streak||0)%3===2?a.streak||0:0)+(a.assist||0)*r.assists+(r.score[0]>r.score[1]?a.win||0:0)+(c.role==='Obrońca'&&!r.score[1]?a.clean||0:0)
}
