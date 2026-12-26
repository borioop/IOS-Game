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
export const strong65=70
const cap=x=>Math.max(0,Math.min(100,Math.round(x)))
export function character(c){
 const m=c.character20||{},games=m.games||[]
 const values=traits.map(([title,hint],i)=>{
  const sum=games.reduce((s,g)=>s+g[i],0)
  return {title,hint,value:cap((sum*100)/(Math.max(4,games.length)*4)+(m.decisions?.[i]||0))}
 })
 const top=values.reduce((a,b)=>a.value>=b.value?a:b)
 // v65: with several strong styles the player says which one goes to the next match.
 const strong=values.filter(v=>v.value>=strong65).map(v=>v.title)
 const picked=strong.length>1&&strong.includes(m.pick65)?m.pick65:null
 const lead=games.length>=3&&top.value>=20?picked||top.title:'Szukasz swojego stylu'
 return {values,lead,strong:strong.length>1?strong:[]}
}
export function pick65(c,i){
 const name=traits[i]?.[0]
 if(!character(c).strong.includes(name))return false
 c.character20.pick65=name
 return true
}
export function rememberChoice(c,e){
 if(!c.world)return
 const m=c.character20??={}
 const changes=[e.D>0,0,e.T>0,0,e.D>0&&e.E<0,e.T<0,e.K>0,e.E<0]
 // v55: going against the coach is rare, so each time says more about the player.
 m.decisions=changes.map((yes,i)=>Math.min(i===5?50:25,(m.decisions?.[i]||0)*.9+(yes?i===5?12:5:0)))
}
// v63: the mood of the team: the last five results of the club, up to 5 points
// either way. A dressing room that wins plays better for everybody.
export function mates63(c){
 const club=c.world?.me,last=(c.history||[]).filter(h=>h.score&&!['national','qual'].includes(h.kind)&&h.club===c.club).slice(-5)
 return club==null?0:last.reduce((n,{score:[a,b]})=>n+Math.sign(a-b),0)
}
export function chemistry(c,national){
 const id=national?c.world.nation:c.world.me
 const series=c.character20?.units?.[id]||[]
 const trust=national?c.world.nation54?.crew??50:c.ties[1]
 const mood=national?0:mates63(c)
 const score=cap(50+(trust-50)*.4+series.reduce((a,b)=>a+b,0)+mood)
 return {id,score,support:(score-50)/50,mood}
}
export function rememberGame(c,r,national,captain){
 const m=c.character20??={}
 const {id,score}=chemistry(c,national)
 const {passes=0,completedPasses:ok=0,shots=0,onTarget=0,assists=0,goals=0,tackles:won=0,wonDuels=0}=r,tackles=won+(r.guards53||0)
 const quality=(ok+onTarget)/Math.max(1,passes+shots)
 const trained=(c.sessions?.count||0)>(m.sessions||0)
 m.sessions=c.sessions?.count||0
 for(const [key,n] of Object.entries({clean:passes>=3&&passes===ok,creator:assists>0&&tackles>0,team:assists>=2,captain:!!captain,
  aerial:(r.actions||[]).filter(a=>a.goal&&a.kind==='header').length,volley:(r.actions||[]).filter(a=>a.goal&&a.kind==='volley').length})){
  m[key]=(m[key]||0)+Number(n)
 }
 const flair=(r.actions||[]).some(a=>a.goal&&['header','volley'].includes(a.kind))
 const game=[assists*2+tackles+Math.min(2,ok)+(captain?1:0),shots>passes?2+goals+onTarget:0,
   Math.round(quality*3)+(trained?1:0),2*Math.max(0,wonDuels-won)+(flair?3:0),
   Math.min(4,Math.floor(c.world.tenure/25)),((goals||assists)&&r.score&&r.score[0]<=r.score[1]?3:0)+(r.selfish47?2:0)+(r.yellows?1:0),goals*2+assists+(r.rating>=8?1:0),(trained?3:0)+tackles]
 m.games=[...(m.games||[]),game.map(v=>Math.min(4,v))].slice(-10)
 const units=m.units??={}
 const link=assists?6:ok>=2&&ok*4>=passes*3?5:ok>0&&ok*2>=passes?2:tackles?2:passes>=3&&ok===0?-3:0
 units[id]=[...(units[id]||[]),link].slice(-6)
 const notes=assists?['Po twojej asyście łatwiej nam się zrozumieć.','Widziałeś mój ruch, zanim ruszyłem. Świetne podanie!']:
 link===5?['Trzymamy tempo. Pokażę ci się wcześniej przy następnej akcji.','Dobrze rozdzielasz piłki. Szukaj mnie między liniami.']:
 link<0?['Kilka podań nam uciekło. Spróbujmy krócej.','Zacznijmy od prostych piłek po ziemi.']:
 tackles?['Twój odbiór dał nam chwilę oddechu.']:goals?['Następnym razem też szukamy cię pod bramką.']:
 ok?['Dobra wymiana. Kolejnym razem spróbujmy z pierwszej piłki.']:[]
 r.unit20={id,score,national,lead:character(c).lead,note:notes[c.played%notes.length]||''}
}

// Resolve the match using the style held at kick-off. The result can change the next one.
export const styles30=[
 {art:'lider',rule:'Asysta lub 3 celne podania',reward:'Drużyna +2',target:1,amount:2,hit:r=>r.assists>0||r.completedPasses>=3},
 {art:'indywidualista',rule:'Gol po co najmniej 2 strzałach',reward:'Morale +3',amount:3,hit:r=>r.goals>0&&r.shots>=2},
 {art:'profesjonalista',rule:'Ocena co najmniej 7,5',reward:'Trener +2',target:0,amount:2,hit:r=>r.rating>=7.5,argument:2},
 {art:'showman',rule:'2 wygrane dryblingi lub gol głową albo z woleja',reward:'Kibice +3',target:2,amount:3,hit:r=>r.wonDuels-(r.tackles||0)>=2||r.actions?.some(a=>a.goal&&['header','volley'].includes(a.kind)),appeal:4},
 {art:'lojalny',rule:'Wygrana w klubie po 10 występach w jego barwach',reward:'Drużyna +3',target:1,amount:3,hit:(r,c,n)=>!n&&c.world.tenure>=10&&r.score[0]>r.score[1],argument:3},
 {art:'buntownik',rule:'Gol lub asysta mimo remisu albo porażki',reward:'Morale +4',amount:4,hit:r=>r.score[0]<=r.score[1]&&(r.goals>0||r.assists>0),argument:2},
 {art:'ulubieniec',rule:'Gol albo asysta przy aktywnej umowie sponsorskiej',reward:'Sponsorzy +2',target:4,amount:2,hit:(r,c)=>(r.goals>0||r.assists>0)&&Object.values(c.shop?.deals||{}).some(v=>v>0),appeal:7},
 {art:'pracoholik',rule:'Co najmniej 2 udane interwencje w obronie',reward:'Energia +3%',target:'energy',amount:3,hit:r=>(r.tackles||0)+(r.guards53||0)>=2}
].map((s,i)=>({...s,name:traits[i][0]}))
export function activeStyle30(c){
 if(!c.world)return
 const {lead}=character(c)
 return styles30.find(s=>s.name===lead)
}
export function earnStyle30(c,r,style,national){
 if(!style||r.style30||!style.hit(r,c,national))return
 const {name,target,amount}=style
 const key=target??'morale',obj=typeof key==='number'?c.ties:c
 const delta=Math.min(amount,100-obj[key])
 if(delta<=0)return
 obj[key]+=delta
 const record=c.style30??={}
 record[name]=(record[name]||0)+1
 r.style30={name,delta}
}
