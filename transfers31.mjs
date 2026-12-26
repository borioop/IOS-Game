// Transfer interest, squad roles and talks with a bidding club. Pure functions:
// world.mjs supplies the numbers, hub.mjs draws the cards.
const clamp=(x,a=0,b=100)=>Math.min(b,Math.max(a,x))
// 0..1, stable for the same inputs, so a watcher in autumn bids in winter.
export function hash31(...values){
  let h=0x811c9dc5
  for(const v of values){h=Math.imul(h^(v|0),0x01000193);h^=h>>>15;h=Math.imul(h,0x2c1b3c6d);h^=h>>>12}
  return (h>>>0)/4294967296
}
// Season output, 0 to 100. About one goal contribution a game is world class.
export function output31({role,goals=0,assists=0,clean=0,games=0,rating=6}){
  if(!games)return 0
  const made=role==='Obrońca'?clean*1.1+(goals+assists)*1.4:role==='Pomocnik'?goals*.95+assists*1.15:role==='Skrzydłowy'?goals*.95+assists*.9:goals+assists*.55
  const volume=clamp(made/games/1.05,0,1.35),marks=clamp((rating-5.8)/2.6,0,1.15)
  return Math.round(clamp(62*volume+38*marks)*Math.min(1,games/12))
}
// Strongest club that would seriously bid. League level counts first, then the
// numbers. Ability only nudges it: a prolific scorer is wanted before he is ready.
export function reach31({league,output,previous=null,honors=0,age=20,ability=20,caps=0}){
  const form=previous==null?output:.78*output+.22*previous
  // v54: age counts after everything else. Nobody builds a team around a man of 36.
  const youth=age<=21?3:age<=24?1:0,old=age>30?1.5*(age-30)+Math.max(0,age-33)*1.5:0
  const bonus=Math.min(8,honors)+Math.min(2,caps*.4)+clamp((ability-league+25)*.12,-3,4)
  return Math.round(clamp(clamp(league+Math.min(30,(form-30)*.34+bonus+youth),28,99)-old,28,99))
}
// What the coach can honestly promise. need: trust that earns a place in the
// starting eleven, trust: where the player begins.
export const roles31=[
  {name:'Podstawowy skład',short:'Od 1. minuty',trust:62,need:42,pay:1.1,entry:null},
  {name:'Walka o miejsce w składzie',short:'Od 1. minuty, trener obserwuje',trust:48,need:44,pay:1,entry:null},
  {name:'Zmiennik',short:'Start z ławki',trust:36,need:54,pay:.86,entry:[46,63]},
  {name:'Głęboka rezerwa',short:'Końcówki meczów',trust:30,need:62,pay:.72,entry:[58,74]}
]
// v80: a prize speaks before the numbers. Nobody signs the winner of the Crystal
// Football for his bench, whatever his level, and the best man of the top leagues or
// of a great tournament at least fights for a place in the first eleven.
export function fame31(honors=[],tier){
  const has=test=>honors.some(h=>test.test(h))
  return has(/^Kryształowa Piłka/)?3:has(/^(Kryształowy But|Zawodnik turnieju · (Liga Elity|Mistrzostwa ))/)||tier===1&&has(/^Piłkarz roku/)?2:tier===1&&has(/^(Najlepszy w lidze|Król strzelców)/)?1:0
}
export const famed31=(role,fame=0)=>fame===3?0:fame===2?Math.min(role,1):Math.max(0,role-fame)
export function role31(power,ability,output,fame=0){
  const gap=power-ability-output*.1
  return famed31(gap<=10?0:gap<=18?1:gap<=31?2:3,fame)
}
// Clubs in range, best match first: one from abroad, one from the same
// country, one that offers regular football, then the rest.
export function shortlist31(clubs,{reach,country,salt,ability,output,own=0,fame=0}){
  const rated=clubs.filter(c=>c.power<=reach).map(c=>({...c,role:role31(c.power,ability,output,fame)}))
  const list=rated.filter(c=>c.power>=reach-15)
    .map(c=>({...c,score:hash31(c.id,salt)*8-(reach-c.power)*.42}))
    .sort((a,b)=>b.score-a.score||a.id-b.id)
  const chosen=[]
  const take=club=>{if(club&&!chosen.some(c=>c.id===club.id))chosen.push(club)}
  take(list.find(c=>c.country!==country))
  // The honest alternative to a big badge: the best club where he plays now.
  if(!chosen.some(c=>c.role<2)){
    const regular=rated.filter(c=>c.role<2).sort((a,b)=>b.power-a.power||a.id-b.id)
    if(regular.length&&regular[0].power>=own-3)take(regular[Math.floor(hash31(salt,7)*Math.min(8,regular.length))])
  }
  const home=list.find(c=>c.country===country)
  if(home&&chosen.every(c=>c.country!==country))chosen.splice(1,0,home)
  for(const club of list)if(club.country!==country)take(club)
  for(const club of list)take(club)
  return chosen
}
export function count31(n,one,few,many){
  const d=n%10,h=n%100
  return n+' '+(n===1?one:d>1&&d<5&&(h<12||h>14)?few:many)
}
const crystal31=['Zdobywca Kryształowej Piłki nie siada u nas na ławce.','Z Kryształową Piłką w gablocie grasz od pierwszej minuty. Resztę ustawimy pod ciebie.','Najlepszy piłkarz świata nie musi nam niczego udowadniać. Koszulka już czeka.']
export function reason31({role,goals,assists,games,rating,honors=[],age,output},club,roleIndex){
  if(fame31(honors)===3)return crystal31[club.id%crystal31.length]
  const lines=[]
  if(role!=='Obrońca'&&goals>=12)lines.push(count31(goals,'gol','gole','goli')+' w '+count31(games,'meczu','meczach','meczach')+'. Takich liczb nie da się przeoczyć.')
  if(honors.some(h=>h.startsWith('Król strzelców')))lines.push('Król strzelców pasuje do naszego pomysłu na atak.')
  if(assists>=8)lines.push(count31(assists,'asysta','asysty','asyst')+' w sezonie. Szukamy kogoś, kto widzi więcej.')
  if(output>=60)lines.push('Średnia ocen '+rating.toFixed(1).replace('.',',')+' robi wrażenie na naszych skautach.')
  if(honors.includes('Awans'))lines.push('Pociągnąłeś swój klub do awansu. Chcemy mieć cię u siebie.')
  if(roleIndex>1&&age<=23)lines.push('Widzimy w tobie projekt na lata. Na początek uczysz się od lepszych.')
  if(roleIndex===0)lines.push('Potrzebujemy kogoś, kto od razu wejdzie do składu.')
  if(!lines.length)lines.push('Skauci oglądali cię kilka razy. Chcemy dać ci szansę.')
  return lines[Math.floor(hash31(club.id,games)*lines.length)]
}
// Talks with one club. A bid can succeed, meet halfway or fail. Three failures
// close the talks, but everything agreed so far stays on the table.
export const asks31={
  salary:{name:'Wyższa pensja',hard:46},
  bonus:{name:'Premia za gola',hard:34},
  fee:{name:'Kwota za podpis',hard:42},
  role:{name:'Ważniejsza rola',hard:58},
  years:{name:'Dłuższy kontrakt',hard:24}
}
export function gain31(o,key){
  if(key==='salary')return Math.max(1,Math.round(o.salary*.16))
  if(key==='bonus')return Math.max(1,Math.round(o.bonus*.35))
  if(key==='fee')return Math.max(2,Math.round(o.salary*4))
  return 1
}
export function available31(o,key){
  if(!asks31[key]||o.talk31?.closed||o.talk31?.done?.includes(key))return false
  if(o.loan)return key==='bonus'||key==='role'&&o.role>0
  return key==='role'?o.role>0:key==='years'?o.years<4:true
}
export function chance31(o,key,leverage){
  const agreed=(o.talk31?.done||[]).length
  return clamp(.52+(leverage-asks31[key].hard)*.0085-agreed*.12-(key==='role'?.06*o.role:0),.05,.93)
}
export function haggle31(o,key,leverage,roll){
  if(!available31(o,key))return false
  const talk=o.talk31??={patience:3,done:[],lines:[]}
  const chance=chance31(o,key,leverage),gain=gain31(o,key)
  const whole=roll<chance,half=!whole&&roll<chance+.22&&gain>1
  const got=whole?gain:half?Math.max(1,Math.round(gain/2)):0
  if(got){
    if(key==='role')o.role--
    else o[key]=(o[key]||0)+got
    if(key==='years')o.fee=(o.fee||0)+Math.max(3,Math.round(o.salary*4))
    talk.done.push(key)
    talk.text=half?'Spotkajmy się w połowie. Tyle możemy dać.':['Zgoda. Zależy nam na tobie.','Dobrze, wpisujemy to do umowy.','Prezes kiwa głową. Załatwione.'][talk.done.length%3]
    talk.tone='good'
  }else{
    talk.patience--
    talk.done.push(key)
    talk.closed=talk.patience<=0
    talk.text=talk.closed?'To nasza ostateczna oferta. Decyzja należy do ciebie.':key==='role'?'Miejsca w składzie nie rozdajemy na papierze. Wywalcz je na treningu.':'Na to budżet nie pozwala.'
    talk.tone='bad'
  }
  return true
}
