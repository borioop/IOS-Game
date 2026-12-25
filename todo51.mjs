// v51: what can still be done before the next match, for the first screen. Every
// one of these is optional and comes back after the match. The answers come from
// the same rules that open or close the buttons in training and in the club.
import {costs,outing,trainingKey,absent,rehabCost} from './career.mjs'
import {upcoming} from './world.mjs'
import {full35} from './growth35.mjs'
import {meal50,catalog} from './shop.mjs'
import {cost50,shut50} from './bond50.mjs'
import {used37} from './kin37.mjs'
import {talks51} from './contracts.mjs'
import {work64} from './legacy35.mjs'
const turn=c=>c.played+(c.missed||0)
// open: can be done now, tired: not enough energy, done: used up until the match.
// A thing that makes no sense today (an injury, a full bar) is not on the list.
// The meeting and the ring of passes both build trust, so they are one entry:
// `cost` holds the price of each one that is left, `go` is the place.
export function todo51(c){
 if(!c.world||c.stage!=='hub'||c.event||c.seed!=null)return []
 const state=(cost,done)=>done?'done':cost&&c.energy<cost?'tired':'open'
 const list=[],add=(id,name,cost,done)=>list.push({id,name,cost:[cost],go:id,state:state(cost,done)})
 const hurt=c.health?.injury&&absent(c).startsWith(c.health.injury)
 const trained=c.trainingKey===trainingKey(c)
 if(trained||!hurt&&[0,1,2,3,4].some(i=>!full35(c,i)))add('train','Trening',costs.train,trained)
 const ties=[],k=outing(c)[1],met=c.mealAt===turn(c)
 if(met||c.ties[k]<100||c.morale<100)ties.push(['meal',meal50(c,k),met])
 const passed=c.rondo50?.turn===turn(c)
 if(passed||[0,1,2,4].some(i=>!shut50({...c,energy:100},i)))ties.push(['ring',cost50,passed])
 if(ties.length){
  const now=['open','tired','done'].find(s=>ties.some(([,cost,done])=>state(cost,done)===s)),left=ties.filter(([,cost,done])=>state(cost,done)===now)
  list.push({id:'ties',name:'Relacje',cost:left.map(x=>x[1]).sort((a,b)=>a-b),go:left[0][0],state:now})
 }
 add('life','Wieczór',0,used37(c))
 if(talks51(c))add('contract','Umowa',0,false)
 return list
}
// v62: matters that wait only now and then: a brand with a contract, a photo
// session, a shorter break after an injury, boots, staff and bills. Each one is on
// the list only while the button behind it really works, so an empty wallet hides
// what cannot be paid for. `at` is the button in the shop.
export function wait62(c){
 if(!c.world||c.stage!=='hub'||c.event||c.seed!=null)return []
 const list=[],rows=catalog(c).flatMap(g=>g.rows),s=c.shop||{}
 const add=(id,name,note,go,at,state='open')=>list.push({id,name,note,go,at,cost:[0],state})
 const free=start=>rows.find(r=>r.id.startsWith(start)&&!r.lock&&r.price<=c.cash)
 const h=c.health,f=upcoming(c)
 if(h?.injury&&!h.rehab22&&f&&h.until>f.date+10&&c.cash>=rehabCost(c))add('rehab','Leczenie','Skróć','train')
 const deal=free('buyDeal'),shoot=rows.find(r=>r.id.startsWith('buyShoot')&&r.lock!=='Zdjęcia gotowe')
 if(deal)add('sponsor','Sponsor','Podpisz','shop',deal.id)
 if(shoot)add('shoot','Sesja',shoot.lock?'Mało sił':'Zdjęcia','shop',shoot.id,shoot.lock?'tired':'open')
 const fix=s.wear&&s.pairs[s.wear]?.left<=3&&free('buyFix'+s.wear)
 if(fix)add('boots','Buty','Napraw','shop',fix.id)
 else if(s.gone62?.boots&&rows.some(r=>/^buyBoot[1-9]/.test(r.id)&&!r.lock&&r.price<=c.cash))add('boots','Buty','Zużyte','shop',free('buyBoot').id)
 const left=Object.keys(s.gone62||{}).map(k=>k!=='boots'&&free('buyHire'+k)).find(Boolean)
 if(left)add('staff','Sztab','Zatrudnij','shop',left.id)
 const bill=free('buyArrears'),fresh=free('buyMaintain')
 if(bill)add('bill','Rachunek','Zapłać','shop',bill.id)
 if(fresh)add('renew','Sprzęt','Odnów','shop',fresh.id)
 if(work64(c))add('home','Dawny klub','Wesprzyj','club','w35-work')
 return list
}
