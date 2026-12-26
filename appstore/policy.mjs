// The policy for a public page, where players of both phones read it: the subjects that
// Apple and Google handle differently stand there twice, one version after the other.
import {policy51,droidPolicy71} from '../legal51.mjs'
const phones={pl:['iPhone i iPad','Android'],en:['iPhone and iPad','Android']}
export const both71=(lang,say)=>policy51.flatMap(one=>{
 const other=droidPolicy71[one[0]]
 return (other?[one,other]:[one]).map(([a,b],i)=>[say(a)+(other?' · '+phones[lang][i]:''),say(b)])
})
