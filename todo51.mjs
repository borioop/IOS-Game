// v51: what can still be done before the next match, for the first screen. Every
// one of these is optional and comes back after the match. The answers come from
// the same rules that open or close the buttons in training and in the club.
import {costs,outing,trainingKey,absent} from './career.mjs'
import {full35} from './growth35.mjs'
import {meal50} from './shop.mjs'
import {cost50,shut50} from './bond50.mjs'
import {used37} from './kin37.mjs'
const turn=c=>c.played+(c.missed||0)
// open: can be done now, tired: not enough energy, done: used up until the match.
// A thing that makes no sense today (an injury, a full bar) is not on the list.
export function todo51(c){
 if(!c.world||c.stage!=='hub'||c.event||c.seed!=null)return []
 const list=[],add=(id,name,cost,done)=>list.push({id,name,cost,state:done?'done':cost&&c.energy<cost?'tired':'open'})
 const hurt=c.health?.injury&&absent(c).startsWith(c.health.injury)
 const trained=c.trainingKey===trainingKey(c)
 if(trained||!hurt&&[0,1,2,3,4].some(i=>!full35(c,i)))add('train','Trening',costs.train,trained)
 const k=outing(c)[1],met=c.mealAt===turn(c)
 if(met||c.ties[k]<100||c.morale<100)add('meal','Spotkanie',meal50(c,k),met)
 const passed=c.rondo50?.turn===turn(c)
 if(passed||[0,1,2,4].some(i=>!shut50({...c,energy:100},i)))add('ring','Podania',cost50,passed)
 add('life','Bliscy',0,used37(c))
 return list
}
