// v55: the same question at most once a season and only a few times in a career.
// Every family of stories keeps its own key in one small book: [times, last season].
export const fresh55=(c,key,most=4)=>{const x=c.told55?.[key];return !x||x[0]<most&&x[1]!==c.season}
export const times55=(c,key)=>c.told55?.[key]?.[0]||0
export function tell55(c,key){
 const x=(c.told55??={})[key]??=[0,0]
 x[0]++;x[1]=c.season
}
