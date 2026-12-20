import {cashLabel} from './shop.mjs'
// Allocate simulated goals from the actual changes in the league table.
const categories={goals:'Strzelcy',assists:'Asystenci',points:'Punktacja kanadyjska'}
const awards={goals:'Król strzelców',assists:'Najlepszy asystent',points:'Lider punktacji kanadyjskiej'}
function newLeague(c,clubs){
  const first=['Jan','Kamil','Marek','Eryk','Damian','Michał']
  const last=['Wójcik','Nowak','Kowal','Wilk','Kłos','Kania']
  const players=[{name:c.name,club:c.club,hero:true,goals:0,assists:0,points:0}]
  clubs.forEach((_,club)=>first.forEach((name,i)=>{
    const age=18+(club*5+i*7+c.season-1)%18
    players.push({name:name+' '+last[(club+i)%6],club,age,
      role:i<2?'Napastnik':i<5?'Pomocnik':'Obrońca',level:76-club*2-i,
      goals:0,assists:0,points:0})
  }))
  return {season:c.season,players,gf:clubs.map(()=>0),round:0}
}
function select(pool,weights,rand,exclude){
  const values=pool.map((p,i)=>p===exclude?0:p.level*weights[i])
  let n=rand()*values.reduce((a,b)=>a+b,0)
  return pool.find((_,i)=>(n-=values[i])<0)
}
export function recordRound(c,r,clubs){
  if(c.league?.season!==c.season)c.league=newLeague(c,clubs)
  const l=c.league
  if(l.round>c.week)return
  let seed=(r.seed^Math.imul(c.season,4177)^Math.imul(c.week+1,81233))>>>0
  const rand=()=>((seed=(Math.imul(seed,1664525)+1013904223)>>>0)/4294967296)
  const hero=l.players[0]
  l.scorers=[]
  c.table.forEach(({gf},id)=>{
    const team=l.players.filter(p=>!p.hero&&p.club===id)
    const goals=id===c.club?r.goals:0
    const assists=id===c.club?r.assists:0
    for(let i=0;i<gf-l.gf[id];i++){
      const scorer=i<goals?hero:select(team,[35,23,16,13,9,4],rand)
      const assist=i>=goals&&i<goals+assists?hero:
        rand()<.78?select(team,[9,15,28,21,19,8],rand,scorer):null
      scorer.goals++
      scorer.points++
      l.scorers.push(scorer.name)
      if(assist){assist.assists++;assist.points++}
    }
    l.gf[id]=gf
  })
  l.round=c.week+1
}
function leaders(players,key){
  const best=Math.max(...players.map(p=>p[key]))
  return players.filter(p=>best>0&&p[key]===best)
}
export function seasonEnd(c,clubs){
  if(c.week!==10||c.archive?.at(-1)?.season===c.season)return
  const l=c.league
  if(!l||l.season!==c.season)return
  const order=clubs.map((_,i)=>i).sort((a,b)=>{
    const x=c.table[a],y=c.table[b]
    return y.pts-x.pts||(y.gf-y.ga)-(x.gf-x.ga)||y.gf-x.gf
  })
  const hero=l.players[0]
  const honors=order[0]===c.club?['Mistrzostwo ligi']:[]
  const winners={}
  for(const key of Object.keys(categories)){
    const top=leaders(l.players,key)
    winners[key]=top.map(p=>p.name)
    if(top.includes(hero))honors.push(awards[key])
  }
  c.archive??=[]
  c.archive.push({season:c.season,club:c.club,champion:order[0],place:order.indexOf(c.club)+1,
    goals:hero.goals,assists:hero.assists,honors,winners,players:l.players.map(p=>({...p}))})
  const level=Math.min(4,Math.floor(hero.points/4))
  const candidates=order.filter(i=>i!==c.club)
  l.offers=candidates.slice(Math.max(0,3-level)).slice(0,level?2:1).map((club,i)=>({
    club,salary:2+level-i,bonus:1+i,place:order.indexOf(club)+1
  }))
}
export function transfer(c,id,clubs){
  const l=c.league
  if(c.stage!=='report'||c.week!==10||l?.season!==c.season||l.signed||!Number.isInteger(id))return false
  const offer=l.offers?.[id]
  if(!offer||!clubs[offer.club]||offer.club===c.club)return false
  l.signed=true
  c.club=offer.club
  c.salary=offer.salary
  c.bonus=offer.bonus
  c.ties.splice(0,3,54,50,35)
  c.log.unshift('Transfer · '+clubs[c.club])
  return true
}
const escapeText=value=>String(value).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;')
function boards(players,clubs){
  return Object.entries(categories).map(([key,title])=>{
    const sorted=players.slice().sort((a,b)=>b[key]-a[key])
    const hero=players[0]
    const rank=1+players.filter(p=>p[key]>hero[key]).length
    const rows=sorted.filter(p=>p.hero||p[key]>0).map(p=>{
      const name=escapeText(p.name)
      return '<tr><td>'+(p.hero?'<strong>'+name+' · Ty</strong>':name)+'</td><td>'+escapeText(clubs[p.club])+'</td><td>'+escapeText(p[key])+'</td></tr>'
    }).join('')
    return '<details><summary>'+title+' · '+rank+'. miejsce · strata '+(sorted[0][key]-hero[key])+'</summary><table><thead><tr><th>Zawodnik</th><th>Klub</th><th>'+(key==='points'?'G+A':key==='goals'?'G':'A')+'</th></tr></thead><tbody>'+rows+'</tbody></table></details>'
  }).join('')
}
export function leaguePanel(c,clubs){
  const l=c.league?.season===c.season?c.league:newLeague(c,clubs)
  const archive=c.archive||[]
  let html=''
  if(c.week===10&&c.stage==='report'&&l.offers){
    const prizes=archive.at(-1)?.honors??[]
    html+='<h3>Koniec sezonu</h3><p>'+escapeText(prizes.join(' · ')||'Sezon bez trofeów')+'</p>'
    if(l.signed)html+='<p>Nowy klub · '+escapeText(clubs[c.club])+'</p>'
    else html+='<p>Przejdź dalej, aby zostać w klubie. Po transferze relacje z trenerem, drużyną i kibicami wrócą do 54, 50 i 35.</p>'+l.offers.map((o,i)=>
      '<button data-id="transfer'+i+'">Podpisz · '+escapeText(clubs[o.club])+' ('+Number(o.place)+'.) · '+cashLabel(o.salary)+' za mecz + '+cashLabel(o.bonus)+' za gol</button>').join('')
  }
  html+='<h3>Wyścig o koronę · sezon '+Number(c.season)+'</h3>'+boards(l.players,clubs)
  if(l.scorers?.length)html+='<p>Gole w kolejce · '+escapeText(l.scorers.join(', '))+'</p>'
  if(archive.length){
    const totals=l.players.map(p=>({...p}))
    for(const entry of archive){
      if(entry.season===c.season)continue
      entry.players.forEach((p,i)=>{
        for(const key of Object.keys(categories))totals[i][key]+=p[key]
      })
    }
    html+='<details><summary>Cała kariera · obecne kluby</summary>'+boards(totals,clubs)+'</details>'
    html+='<h3>Archiwum ligi</h3>'+archive.slice().reverse().map(e=>
      '<details><summary>Sezon '+Number(e.season)+' · mistrz '+escapeText(clubs[e.champion])+'</summary><p>'+escapeText(clubs[e.club])+' · '+Number(e.place)+'. miejsce · '+Number(e.goals)+' G / '+Number(e.assists)+' A</p>'+
      Object.keys(categories).map(key=>'<p>'+awards[key]+' · '+escapeText(e.winners[key].join(', ')||'—')+'</p>').join('')+
      '<p>Twoje wyróżnienia · '+escapeText(e.honors.join(', ')||'—')+'</p></details>').join('')
  }
  return html
}
