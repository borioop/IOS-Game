// Clubs that cannot stand each other. Derbies are fixed pairs.
import {derbies90} from './lands90.mjs'
const derbies=[
 // England
 [0,19],[8,13],[14,15],[16,18],[1,20],[40,42],[35,63],[17,58],[21,24],[32,36],[11,31],[5,9],[30,41],[4,7],[27,53],
 // Spain
 [70,80],[71,75],[72,82],[69,81],[77,83],[73,86],[101,103],[98,106],[76,99],
 // Italy
 [157,161],[158,167],[159,165],[156,186],[163,246],[236,184],[182,224],
 // Germany
 [251,265],[260,277],[261,264],[261,304],[295,304],[262,263],[262,269],[250,278],[274,285],
 // France
 [311,324],[310,313],[308,309],[306,321],[331,335],[317,332],[334,307],
 // Poland
 [360,373,374,400],[366,389],[376,382],[365,395],[361,362,391,398],[378,381],[377,383],[385,405],[393,406],[369,411],
 // The countries of v90
 ...derbies90.map(([a,b])=>[a,b])
]
// These two clubs divide a whole country.
const classics=[[13,15],[71,80],[157,158],[250,251],[306,307],[365,366],...derbies90.filter(d=>d[2]).map(([a,b])=>[a,b])]
const meet=(list,a,b)=>a!==b&&list.some(g=>g.includes(a)&&g.includes(b))
export const classic88=(a,b)=>meet(classics,a,b)
export const derby88=(a,b)=>meet(derbies,a,b)||classic88(a,b)
