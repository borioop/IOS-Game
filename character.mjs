// Only use decisions made in this save. Earlier careers start with neutral chemistry.
const traits=[
 ['Lider','Asysty, odbiory i wsparcie kolegów'],
 ['Indywidualista','Samodzielne wykończenie akcji'],
 ['Profesjonalista','Celne zagrania i zaufanie trenera'],
 ['Showman','Wygrane dryblingi i efektowne gole'],
 ['Lojalny','Stałość w klubie i pomoc drużynie'],
 ['Buntownik','Decyzje wbrew trenerowi'],
 ['Ulubieniec trybun','Bramki i kontakt z kibicami'],
 ['Pracoholik','Regularne treningi i walka o piłkę']
]
const cap=x=>Math.max(0,Math.min(100,Math.round(x)))
export function character(c){
 const m=c.character20||{},games=m.games||[]
 const values=traits.map(([title,hint],i)=>{
  const sum=games.reduce((s,g)=>s+g[i],0)
  return {title,hint,value:cap((sum*100)/(Math.max(4,games.length)*4)+(m.decisions?.[i]||0))}
 })
 const top=values.reduce((a,b)=>a.value>=b.value?a:b)
 const lead=games.length>=3&&top.value>=20?top.title:'Szukasz swojego stylu'
 return {values,lead}
}
export function rememberChoice(c,e){
 if(!c.world)return
 const m=c.character20??={}
 const changes=[e.D>0,0,e.T>0,0,e.D>0&&e.E<0,e.T<0,e.K>0,e.E<0]
 m.decisions=changes.map((yes,i)=>Math.min(25,(m.decisions?.[i]||0)*.9+(yes?5:0)))
}
export function chemistry(c,national){
 const id=national?c.world.nation:c.world.me
 const series=c.character20?.units?.[id]||[]
 const trust=national?c.world.trust:c.ties[1]
 const score=cap(50+(trust-50)*.4+series.reduce((a,b)=>a+b,0))
 return {id,score,support:(score-50)/50}
}
export function rememberGame(c,r,national,captain){
 const m=c.character20??={}
 const {id,score}=chemistry(c,national)
 const {passes=0,completedPasses:ok=0,shots=0,onTarget=0,assists=0,goals=0,tackles=0,wonDuels=0}=r
 const quality=(ok+onTarget)/Math.max(1,passes+shots)
 const trained=(c.sessions?.count||0)>(m.sessions||0)
 m.sessions=c.sessions?.count||0
 for(const [key,n] of Object.entries({clean:passes>=3&&passes===ok,creator:assists>0&&tackles>0,team:assists>=2,captain:!!captain,
  aerial:(r.actions||[]).filter(a=>a.goal&&a.kind==='header').length,volley:(r.actions||[]).filter(a=>a.goal&&a.kind==='volley').length})){
  m[key]=(m[key]||0)+Number(n)
 }
 const flair=(r.actions||[]).some(a=>a.goal&&['header','volley'].includes(a.kind))
 const game=[assists*2+tackles+Math.min(2,ok)+(captain?1:0),shots>passes?2+goals+onTarget:0,
   Math.round(quality*3)+(trained?1:0),2*Math.max(0,wonDuels-tackles)+(flair?3:0),
   Math.min(4,Math.floor(c.world.tenure/25)),0,goals*2+assists+(r.rating>=8?1:0),(trained?3:0)+tackles]
 m.games=[...(m.games||[]),game.map(v=>Math.min(4,v))].slice(-10)
 const units=m.units??={}
 const link=assists?6:ok>=2&&ok*4>=passes*3?5:ok>0&&ok*2>=passes?2:tackles?2:passes>=3&&ok===0?-3:0
 units[id]=[...(units[id]||[]),link].slice(-6)
 const notes=assists?['Po twojej asyście łatwiej nam się zrozumieć.','Widziałeś mój ruch, zanim ruszyłem. Świetne podanie!']:
 link===5?['Trzymamy tempo. Pokażę ci się wcześniej przy następnej akcji.','Dobrze rozdzielasz piłkę. Szukaj mnie między liniami.']:
 link<0?['Kilka podań nam uciekło. Spróbujmy krócej.','Zacznijmy od prostych piłek po ziemi.']:
 tackles?['Twój odbiór dał nam chwilę oddechu.']:goals?['Następnym razem też szukamy cię pod bramką.']:
 ok?['Dobra wymiana. Kolejnym razem spróbujmy z pierwszej piłki.']:[]
 r.unit20={id,score,national,lead:character(c).lead,note:notes[c.played%notes.length]||''}
}
