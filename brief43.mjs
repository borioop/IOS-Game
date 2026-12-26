// v43: one task from the coach for one match. Shared by the career, which picks
// it and pays for it, and by the match, which reminds the player at half-time.
const kick=a=>a.kind!=='pass'&&a.distance!=null
const count=(r,test)=>(r.actions||[]).filter(test).length
export const briefs43=[
 {id:'dystans',title:'Uderzaj z daleka',goal:()=>'Celny strzał z 18 m lub dalej',done:r=>count(r,a=>kick(a)&&a.ok&&a.distance>=18)},
 {id:'cel',title:'Zatrudnij bramkarza',goal:n=>'Celne strzały · '+n,done:r=>r.onTarget||0},
 {id:'gol',title:'Wykończ akcję',goal:()=>'Twój gol',done:r=>r.goals||0},
 {id:'start',title:'Zacznij od pierwszej minuty',goal:()=>'Twój gol do przerwy',done:r=>count(r,a=>a.goal&&a.minute<=45)},
 {id:'asysta',title:'Znajdź kolegę',goal:()=>'Asysta',done:r=>r.assists||0},
 {id:'klepka',title:'Graj piłką',goal:n=>'Celne podania · '+n,done:r=>r.completedPasses||0},
 {id:'pewnosc',title:'Nie oddawaj piłki',goal:n=>'Celne podania · '+n+', najwyżej jedno niecelne',done:r=>(r.passes||0)-(r.completedPasses||0)>1?0:r.completedPasses||0},
 {id:'powietrze',title:'Wejdź w pole karne',goal:()=>'Celny strzał głową lub z woleja',done:r=>count(r,a=>['header','volley'].includes(a.kind)&&a.ok)},
 {id:'zero',title:'Zamknij tyły',goal:()=>'Mecz bez straty gola',done:r=>r.score&&!r.score[1]?1:0,late:true},
 {id:'spokoj',title:'Zimna głowa',goal:()=>'Bez kartki i ocena od 6,8',done:r=>!r.yellows&&!r.red&&r.rating>=6.8?1:0,late:true},
 {id:'zmiana',title:'Wejdź i zmień mecz',goal:()=>'Gol lub asysta z ławki',done:r=>(r.goals||0)+(r.assists||0)}
]
const byId=Object.fromEntries(briefs43.map(b=>[b.id,b]))
export function briefText43(b){
 const x=byId[b?.id]
 return x&&{title:x.title,goal:x.goal(b.need)}
}
export const briefDone43=(b,r)=>Math.min(b.need,byId[b.id]?.done(r)||0)
// What the coach says in the break. A task judged at the end has no count yet.
export function briefHalf43(b,r){
 const x=byId[b?.id]
 if(!x)return ''
 const left=b.need-briefDone43(b,r)
 if(x.late)return 'Trener przypomina: '+x.goal(b.need).toLowerCase()+'.'
 return left<=0?'Zadanie trenera wykonane.':b.id==='start'?'Zadanie trenera przepadło, ale mecz trwa.':'Trener przypomina: '+x.goal(b.need).toLowerCase()+(b.need>1?'. Brakuje '+left:'')+'.'
}
