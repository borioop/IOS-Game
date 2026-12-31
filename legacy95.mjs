// v95: what the player builds for local football pays back for good. Every level adds to one
// thing the career counts anyway, levels 5 and 10 add a second one. The things of the shop have
// limits of their own: this comes on top of them. Works at once for levels bought earlier.
export const top83=10
// [key, name, price of the first level, what every level gives: [what, how much, unit],
//  what levels 5 and 10 give: [what, at 5, at 10], what a purchase does at once]
export const legacy95=[
  ['academy','Akademia juniorów',80,['drill',1,'%'],null,{mood:4}],
  ['foundation','Fundacja sportowa',40,['appeal',2,''],['cheer',1,2],{fans:3}],
  ['talent92','Centrum młodych talentów',600,['grads',2,'%'],['squad',1,2],{fans:3,mood:4}],
  ['schools92','Szkółki w całym kraju',1200,['brands',3,'%'],['win',1,2],{fans:3,mood:4}],
  ['hospital92','Fundusz dla szpitali',2000,['safe',-3,'%'],['rest',2,4],{fans:3,mood:4}],
  ['arena92','Stadion dla rodzinnego miasta',4000,['young',-4,'%'],['loss',2,4],{fans:3,mood:4}]
]
export const names95={drill:'Punkty z treningu',appeal:'Atrakcyjność dla sponsorów',grads:'Premia od wychowanków',brands:'Wypłaty sponsorów',safe:'Ryzyko kontuzji',young:'Spadek umiejętności z wiekiem',
  cheer:'Kibice po wygranej',squad:'Drużyna po wygranej',win:'Morale po wygranej',loss:'Morale po porażce',rest:'Energia po meczu'}
export const level95=(life,key)=>Math.min(top83,life?.[key]||0)
const step95=([,five,ten],n)=>n>=10?ten:n>=5?five:0
// How much of one thing all the levels give together.
export function gain95(life,what){
  let n=0
  if(life)for(const [key,,,[main,each],extra] of legacy95){
    const level=level95(life,key)
    if(main===what)n+=level*each
    if(extra?.[0]===what)n+=step95(extra,level)
  }
  return n
}
const sign=(n,unit)=>(n<0?'−':'+')+Math.abs(n)+unit
// The rows of a card: what the player has and what the next level makes of it.
export function rows95(life,key){
  const [,,,[main,each,unit],extra,gift]=legacy95.find(x=>x[0]===key),n=level95(life,key),full=n>=top83
  const move=(a,b,u)=>full||a===b?sign(a,u):a?sign(a,u)+' → '+sign(b,u):sign(b,u)
  const rows=[['Poziom',n+' / '+top83],[names95[main],move(n*each,(n+1)*each,unit)]]
  if(key==='academy')rows.push(['Drużyna po asyście',move(Math.min(3,n),Math.min(3,n+1),'')])
  if(extra){
    const a=step95(extra,n),b=step95(extra,n+1)
    rows.push([names95[extra[0]],a||b?move(a,b,''):'od poziomu 5'])
  }
  if(!full)rows.push(['Od razu',[gift.mood&&'Morale +'+gift.mood,gift.fans&&'Kibice +'+gift.fans].filter(Boolean).join(' · ')])
  return rows
}
// The most each kind can ever give, for the head of the shelf: [name, now, all].
export const uses95=life=>[...new Set(legacy95.flatMap(([,,,[main],extra])=>[main,extra?.[0]]))].filter(Boolean).map(what=>{
  const full=Object.fromEntries(legacy95.map(([key])=>[key,top83])),unit=legacy95.find(x=>x[3][0]===what)?.[3][2]||'',now=gain95(life,what)
  return [names95[what],now?sign(now,unit):'0'+unit,sign(gain95(full,what),unit)]
})
