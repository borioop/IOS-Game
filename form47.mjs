// v47: why every number after a match changed, form as a wave over the last
// five matches, runs and slumps, and what kind of footballer the player is.
import {form55} from './count55.mjs'
const cap=x=>Math.max(0,Math.min(100,x))
const names=['trener','drużyna','kibice','partnerka','sponsorzy']
// Notes every change of the relations, energy and morale with its reason. Call
// the returned function after each step: what moved since the last call is
// written down under that reason.
export function why47(c,r){
  const list=r.why47=[]
  let last=[...c.ties,c.energy,c.morale]
  return (reason,skip)=>{
    const now=[...c.ties,c.energy,c.morale]
    if(!skip)now.forEach((v,i)=>{
      const d=Math.round((v-(last[i]??v))*10)/10
      if(!d)return
      const same=list.find(x=>x.i===i&&x.t===reason)
      if(same)same.d=Math.round((same.d+d)*10)/10
      else list.push({i,d,t:reason})
    })
    last=now
  }
}
// ---- Form: the last five ratings, the newest counts most ----
const share=[5,4,3,2,1]
export function wave47(c){
  const recent=(c.history||[]).filter(h=>Number.isFinite(h.rating)).slice(-5).reverse()
  const mean=share.reduce((n,w,i)=>n+w*(recent[i]?.rating??6),0)/15
  return Math.max(-10,Math.min(10,Math.round((mean-6)*6)))
}
// A run: three matches with a goal or a rating of 8. A slump: three below 6.
export function run47(c){
  const list=(c.history||[]).filter(h=>Number.isFinite(h.rating))
  const count=rule=>{let n=0;while(n<list.length&&rule(list.at(-1-n)))n++;return n}
  const hot=count(h=>h.goals>0||h.rating>=8),cold=count(h=>h.rating<6&&!h.goals)
  return hot>=3?{kind:'passa',n:hot}:cold>=3?{kind:'kryzys',n:cold}:null
}
export function roundRun47(c,r,was,note){
  const now=run47(c)
  if(now?.kind==='passa'){
    c.ties[2]=cap(c.ties[2]+1)
    note('Passa · '+now.n+'. mecz z rzędu')
    c.log.push('Passa · '+now.n+' '+form55(now.n,'mecz','mecze','meczów')+' z golem lub oceną 8,0 · kibice +1')
  }
  if(now?.kind==='kryzys'){
    c.ties[0]=cap(c.ties[0]-1)
    note('Kryzys · '+now.n+'. słaby mecz')
    c.log.push('Kryzys · '+now.n+' '+form55(now.n,'słaby mecz','słabe mecze','słabych meczów')+' · trener −1')
  }
  if(was?.kind==='kryzys'&&!now&&r.rating>=8){
    c.morale=cap(c.morale+10)
    note('Koniec kryzysu wielkim meczem')
    c.log.push('Koniec kryzysu · morale +10')
  }
  if(now)r.run47=now
}
// ---- Eight bars that grow only from what happened on the pitch ----
export const styles47=[
  {id:'short',name:'Krótkie podania',rule:'Celne podania do 15 m',gives:'do celności krótkich podań',gain:'passing'},
  {id:'long',name:'Długie podania',rule:'Celne podania powyżej 15 m',gives:'do celności długich podań',gain:'passing'},
  {id:'finish',name:'Wykończenie',rule:'Gole i celne strzały z pola karnego',gives:'do strzałów z pola karnego',gain:'finishing'},
  {id:'range',name:'Strzały z dystansu',rule:'Gole i celne strzały spoza pola karnego',gives:'do strzałów spoza pola karnego',gain:'finishing'},
  {id:'head',name:'Gra głową',rule:'Celne główki i gole głową',gives:'do gry głową',gain:'heading'},
  {id:'cross',name:'Dośrodkowania',rule:'Celne wrzutki z bocznych stref',gives:'do celności dośrodkowań',gain:'passing'},
  {id:'set',name:'Stałe fragmenty',rule:'Celne strzały i wrzutki ze stojącej piłki',gives:'do strzałów i wrzutek ze stojącej piłki',gain:'free'},
  {id:'dribble',name:'Drybling',rule:'Minięci obrońcy',gives:'do dryblingu',gain:'dribbling'}
]
export const steps47=[10,30,70,150,300]
export const level47=n=>steps47.filter(x=>n>=x).length
// Which bar a good action feeds. A short set piece is a short pass.
export function kind47(a){
  if(!a.ok&&!a.goal)return null
  if(a.kind==='dribble')return 'dribble'
  if(a.kind==='header')return 'head'
  if(a.kind==='pass'){
    if(a.restart&&a.distance>15)return 'set'
    if(a.wide)return 'cross'
    return a.distance>15?'long':'short'
  }
  if(!['shot','volley'].includes(a.kind))return null
  if(a.restart)return 'set'
  return a.distance>17?'range':'finish'
}
export function count47(c,r){
  const s=c.style47??={},up=[]
  for(const a of r.actions||[]){
    const k=kind47(a)
    if(!k)continue
    const old=level47(s[k]||0)
    s[k]=(s[k]||0)+(a.goal?2:1)
    if(level47(s[k])>old)up.push(k)
  }
  for(const k of new Set(up)){
    const x=styles47.find(v=>v.id===k)
    c.log.push(x.name+' · poziom '+level47(s[k])+' z 5')
  }
  return up
}
// Every level is worth one hundredth of the attribute, in that kind of action.
export function bonus47(c){
  const s=c.style47||{},of=k=>level47(s[k]||0)*.01
  return {short:of('short'),long:of('long'),finish:of('finish'),range:of('range'),head:of('head'),cross:of('cross'),set:of('set'),dribble:of('dribble')}
}
export const reasons47=(r,i)=>(r.why47||[]).filter(x=>x.i===i)
export const name47=i=>names[i]
