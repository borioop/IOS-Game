// Highlight catalogue. A setup is a kind of situation plus one value of each
// of its parameters: where the hero stands, how rivals and partners stand,
// how high the ball is, which side a cross comes from, the wall, pressing and
// how the ball arrives in the close-up. One setup number always gives the same
// starting picture; the match draws setups at random.
import {create} from './game.mjs'
import {form55} from './count55.mjs'
import {cover50} from './keeper.mjs'
import {setupDuel} from './duel.mjs'
import {setupStage} from './chain.mjs'
import {DEEP33,MID33} from './plays33.mjs'
import {fillSquad} from './squad.mjs'
import {holdLine31,onScreen31} from './frame31.mjs'
import {tight53,wall53} from './real53.mjs'

const clamp=(x,a,b)=>Math.max(a,Math.min(b,x))
const grid=(a,b,step)=>{
  const out=[]
  for(let v=a;v<=b+1e-9;v+=step)out.push(Math.round(v*100)/100)
  return out
}
export const set=(p,x,y)=>Object.assign(p,{x:clamp(x,-33,33),y:clamp(y,1.3,103),vx:0,vy:0,jump:0})
const sideName=side=>side<0?'z lewej':'z prawej'
// The keeper stands on or near his line, closer than any outfield player may.
const keep=(g,x,y)=>Object.assign(g,{x,y,vx:0,vy:0})

function generator(seed){
  return ()=>{
    seed=(seed+0x6d2b79f5)|0
    let x=Math.imul(seed^(seed>>>15),1|seed)
    x^=x+Math.imul(x^(x>>>7),61|x)
    return ((x^(x>>>14))>>>0)/4294967296
  }
}

// Directions from the hero: a metres towards the goal centre, b to the side.
function toward(h,a,b){
  const d=Math.hypot(h.x,h.y)||1,fx=-h.x/d,fy=-h.y/d
  return [h.x+fx*a-fy*b,h.y+fy*a+fx*b]
}

// Nobody stands on top of someone else or on the ball. The hero never
// moves and the wall stands shoulder to shoulder on purpose. Partners (and
// everyone at a penalty) only step sideways or back, rivals sideways or
// towards their goal: nobody who is onside, or outside the box, leaves it.
export function spread(s){
  const field=[...s.mates,...s.defenders]
  const order=[s.hero,...field.filter(p=>p.wall),...field.filter(p=>!p.wall&&!p.extra),...field.filter(p=>p.extra&&!p.wall)]
  for(let k=0,moved=true;k<12&&moved;k++){
    moved=false
    for(let i=1;i<order.length;i++){
      const p=order[i]
      for(let j=-1;j<i;j++){
        const q=j<0?s.ball:order[j]
        if(p.wall&&q.wall)continue
        const min=j<0?1.05:1.2
        let dx=p.x-q.x,dy=p.y-q.y
        const d=Math.hypot(dx,dy)
        if(d>=min)continue
        if(p.team==='home'||s.penalty)dy=Math.max(0,dy)
        // A rival already behind the ball may step back: that never moves
        // the offside limit, which is then the ball.
        else if(p.y<=s.ball.y+.1)dy=Math.min(0,dy)
        if(Math.hypot(dx,dy)<.01){dx=p.x>=q.x?1:-1;dy=0}
        const n=Math.hypot(dx,dy),push=min-d+.02
        p.x=clamp(p.x+dx/n*push,-33,33)
        p.y=clamp(p.y+dy/n*push,1.3,103)
        moved=true
      }
    }
  }
}

// Partners start onside: not past both the ball and the second-last rival.
export function onside(s){
  const line=[s.keeper,...s.defenders].map(p=>p.y).sort((a,b)=>a-b)[1]
  const limit=Math.min(52.5,line,s.ball.y)
  for(const p of s.mates)if(p.y<limit+.3)p.y=limit+.3+(p.number%3)*.4
}

// Rarely an extra rival is squeezed between two partners and never comes to
// rest. He then waits behind the ball.
function untangle(s){
  const seen=onScreen31(s),others=[s.hero,...s.mates,...s.defenders]
  let moved=false
  for(const p of s.defenders){
    if(!p.extra)continue
    const stuck=others.some(q=>q!==p&&Math.hypot(p.x-q.x,p.y-q.y)<1.25)
    const hidden=p.y<s.ball.y&&!seen(p,.3)&&!s.defenders.some(q=>q.y<p.y&&seen(q,.3))
    if(!stuck&&!hidden)continue
    p.y=s.ball.y+5+(p.number%5)*1.9
    moved=true
  }
  return moved
}

// Pressing must leave time to pull the arrow: the closer the rivals start,
// the slower they close in. The nearest needs at least 1.6 s to reach the ball.
export function fairPress(s){
  if(!s.pressing)return s
  const [fast,slow]=s.pressSpeed||[3.85,2.45]
  const d=s.defenders.map(p=>Math.hypot(p.x-s.ball.x,p.y-s.ball.y)).sort((a,b)=>a-b)
  s.pressSpeed=[Math.min(fast,Math.max(.3,(d[0]-.69)/1.6)),Math.min(slow,Math.max(.25,(d[1]-.69)/2.3))]
  return s
}

// Keep the players the highlight needs, place them, then fill both teams to
// eleven around the new ball position.
export function restage(s,place,after){
  s.mates=s.mates.filter(p=>!p.extra)
  s.defenders=s.defenders.filter(p=>!p.extra)
  s.homeKeeper=null
  place()
  spread(s)
  fillSquad(s)
  after?.()
  return s
}

// Rival layouts around the hero: [towards goal, sideways] in metres.
const SHOT_DEF=[
  [[3.6,2.6],[7,-4],[-3,6]],
  [[4,0],[2.4,-3.2],[-3.5,1.5]],
  [[3.2,-2],[3.2,2],[7.5,.5]],
  [[5,-4.2],[5,0],[5,4.2]],
  [[-2.2,-1.6],[-2.6,1.8],[7,0]],
  [[.3,1.6],[5.5,1.8],[7,-3]],
  [[2.6,.9],[3.4,-1.1],[6.5,3.6]],
  [[6,-1.4],[6.4,1.3],[1.2,-3.4]]
]
const SHOT_MATES=[[[5,-8],[4,8]],[[6,1.5],[1,-12]],[[-6,-3],[8,7]],[[2,-5.5],[9,4]]]
const HEAD_DEF=[
  [[-.9,-1.2],[3.6,.6],[-4.2,2.4]],
  [[1,-1.2],[-3.4,.9],[4.6,2]],
  [[-1.1,.9],[1.2,-1.3],[5,1.2]],
  [[0,-2.3],[-3,1.6],[3.5,1.6]],
  [[-2.6,.2],[2.6,.2],[0,4]],
  [[-1.2,-.5],[1.4,-.3],[-5,-1]],
  [[.4,-1.4],[2.8,1.5],[-2.7,-2.4]],
  [[-3.2,-.6],[3.1,-.8],[.5,3.4]]
]
const VOLLEY_DEF=[
  [[4,2.5],[7,-3.5],[-2.5,5]],
  [[3.2,-1.6],[3.4,2],[8,0]],
  [[-2,-1.8],[5.5,.5],[6,-5]],
  [[1.6,1.4],[6,-2],[8,3]],
  [[4.6,0],[5.2,-2.4],[-1.8,2.4]],
  [[2.4,2.6],[2.2,-2.9],[8.5,1]]
]
const PASS_DEF=[
  [[3.5,0],[8,-6],[9,6]],
  [[2.6,-1.8],[6,3],[11,-2]],
  [[5,-3.5],[5,3.5],[10,0]],
  [[-2.5,1.5],[6,-1],[12,4]],
  [[4,2.2],[4.4,-2.4],[13,1]],
  [[7,0],[9,-8],[9,8]]
]
const PASS_MATES=[[[9,-9],[10,8]],[[14,-2],[4,-14]],[[6,10],[16,-5]],[[11,-5],[12,5]],[[3,9],[15,3]]]
const CHASERS=[[[-1.2,2.6],[2,3.4]],[[1.4,2.8],[-3,4.5]],[[0,3.2],[4,5.5]],[[-2.6,2.2],[-4,5]]]
// Where partners wait for a corner from the left (mirrored for the right).
const SPOTS=[[-4,6],[1,8],[3.5,5.5],[0,11],[-1.5,15],[5,9.5]]
const PAIRS=[]
for(let i=0;i<SPOTS.length;i++)for(let j=i+1;j<SPOTS.length;j++)PAIRS.push([i,j])

// Partners arriving for a ball pulled back from the goal line.
const PULL=[[0,10],[4,12.5],[-4,12],[7.5,9],[1,16.5]]
const PULLS=[]
for(let i=0;i<PULL.length;i++)for(let j=i+1;j<PULL.length;j++)PULLS.push([i,j])
// Two runners in a counter-attack: [towards goal, sideways].
const RUNS=[[[-1.5,-9],[-1,8]],[[-.8,-6],[-3,11]],[[-2,7],[-4,-12]],[[-1,-12],[-1.5,13]]]
const COVER=[[[8,1.5],[13,-5]],[[10,-3],[11,4]],[[6.5,0],[14,1]],[[9,-6],[9.5,5]]]
// Rivals and partners fighting for the ball after a corner.
const CROWD=[
  {away:[[-3,4.4],[2.4,6.8],[-1,9.6],[5,4.8]],home:[[-4.6,6.4],[3.6,8.6]]},
  {away:[[0,3.2],[3.2,5.4],[-3.6,7],[.8,11]],home:[[2.2,4.6],[-5.4,9.2]]},
  {away:[[-5.4,3.6],[5.6,3.4],[0,7.2],[-2.6,11.4]],home:[[-1.8,5.2],[5,7.4]]},
  {away:[[1.6,3.8],[-1.6,6],[4.6,8.4],[-5.2,8]],home:[[4.2,5.6],[-3.4,10.4]]}
]
const behind=(s,y)=>{
  let k=0
  for(const p of s.defenders)if(p.extra&&p.y<y+2)p.y=y+4+(k++%4)*2.4
}

function placeLayout(s,layout,list,from){
  layout.forEach(([a,b],i)=>{if(list[i])set(list[i],...toward(from,a,b))})
}

export const KINDS=[
  {name:'shot',base:0,weight:14,max:2,
    dims:{x:grid(-15,15,2.5),y:grid(11,31,2),def:SHOT_DEF.length,mates:SHOT_MATES.length,press:2,delivery:3},
    build(s,o){
      restage(s,()=>{
        set(s.hero,o.x,o.y)
        Object.assign(s.ball,{x:o.x,y:o.y-.55,z:.11})
        placeLayout(s,SHOT_DEF[o.def],s.defenders,s.hero)
        placeLayout(s,SHOT_MATES[o.mates],s.mates,s.hero)
        keep(s.keeper,clamp(o.x*.1,-1.5,1.5),1.15)
      })
      s.pressing=!!o.press
      s.delivery=o.delivery
      const m=Math.round(Math.hypot(o.x,o.y))
      s.message=m>=24?'Strzał z dystansu · '+m+' m':'Znajdź lukę · '+m+' m od bramki'
      s.intro=(o.press?'Rywale doskakują, a piłka trafia do ciebie ':'Piłka trafia do ciebie ')+m+' '+form55(m,'metr','metry','metrów')+' od bramki.'
    }},
  {name:'header',base:3,weight:7,max:2,
    dims:{x:grid(-7,7,1.75),y:grid(5,13,1.6),height:3,side:2,def:HEAD_DEF.length},
    build(s,o){
      const side=o.side?1:-1,[z,jump]=[[1.75,.05],[1.95,.25],[2.2,.5]][o.height]
      restage(s,()=>{
        set(s.hero,o.x,o.y)
        s.hero.jump=jump
        Object.assign(s.ball,{x:o.x,y:o.y-.95,z})
        HEAD_DEF[o.def].forEach(([dx,dy],i)=>set(s.defenders[i],o.x+dx*side,o.y+dy))
        set(s.mates[0],-side*5,5.5)
        set(s.mates[1],side*3,15.5)
        keep(s.keeper,clamp(o.x*.2,-2,2),1.15)
      })
      // The cross comes from one wing: the close-up ball arrives from that side.
      s.received={vx:-side*12,vy:-1.5,vz:-2.2,spin:side*.4}
      s.message='Główka · dośrodkowanie '+sideName(side)
      s.intro='Dośrodkowanie '+sideName(side)+' w pole karne!'
    }},
  {name:'volley',base:9,weight:7,max:2,
    dims:{x:grid(-9,9,3),y:grid(8,23,3),height:4,side:2,def:VOLLEY_DEF.length},
    build(s,o){
      const side=o.side?1:-1,z=[.5,.66,.8,.95][o.height]
      restage(s,()=>{
        set(s.hero,o.x,o.y)
        Object.assign(s.ball,{x:o.x+.25,y:o.y-1.25,z})
        placeLayout(s,VOLLEY_DEF[o.def],s.defenders,s.hero)
        placeLayout(s,SHOT_MATES[o.def%3],s.mates,s.hero)
        keep(s.keeper,clamp(o.x*.1,-1.5,1.5),1.15)
      })
      s.received={vx:-side*9,vy:-2,vz:-3.2,spin:side*.3}
      s.message=(z<.6?'Półwolej':'Wolej')+' · piłka spada '+sideName(side)
      s.intro='Piłka odbita '+sideName(side)+' spada przed tobą!'
    }},
  {name:'free',base:4,weight:5,max:2,
    dims:{x:[-14,-10,-6,-3,0,3,6,10,14],d:grid(17,31,2),wall:4,keeper:2},
    build(s,o){
      const side=o.x>0?1:-1,size=o.wall+2
      restage(s,()=>{
        Object.assign(s.ball,{x:o.x,y:o.d,z:.11})
        set(s.hero,o.x,o.d+.55)
        // The wall stands 9.15 m away, on the line to the near post.
        const tx=side*1.6-o.x,ty=-o.d,len=Math.hypot(tx,ty),wx=tx/len,wy=ty/len
        while(s.defenders.length<size){
          const number=[6,7][s.defenders.length-3]
          s.defenders.push({team:'away',number,x:0,y:0,vx:0,vy:0,jump:0,dive:0})
        }
        for(let i=0;i<s.defenders.length;i++){
          const p=s.defenders[i]
          if(i<size){
            const k=(i-(size-1)/2)*.62+side*.3
            set(p,o.x+wx*9.15-wy*k,o.d+wy*9.15+wx*k)
            p.wall=true
          }else{
            // A wall of two leaves a defender to mark in the box.
            set(p,side*2,7)
            p.extra=true
          }
        }
        set(s.mates[0],-side*5,Math.max(7,o.d-11))
        set(s.mates[1],side*8,Math.max(9,o.d-9))
        keep(s.keeper,-side*(o.keeper?1.3:.6),1)
      })
      s.message='Rzut wolny · '+Math.round(Math.hypot(o.x,o.d))+' m · mur '+size
      const far=Math.round(Math.hypot(o.x,o.d))
      s.intro='Rzut wolny dla nas, '+far+' '+form55(far,'metr','metry','metrów')+' od bramki. W murze '+size+' rywali.'
    }},
  {name:'pass',base:1,weight:6,max:2,
    dims:{x:grid(-18,18,6),y:[24,28,32,36],def:PASS_DEF.length,press:2,mates:PASS_MATES.length},
    build(s,o){
      restage(s,()=>{
        set(s.hero,o.x,o.y)
        Object.assign(s.ball,{x:o.x,y:o.y-.55,z:.11})
        placeLayout(s,PASS_DEF[o.def],s.defenders,s.hero)
        placeLayout(s,PASS_MATES[o.mates],s.mates,s.hero)
      })
      s.pressing=!!o.press
      s.message=o.press?'Rywal doskakuje · zagraj szybko':'Zagraj na wolne pole'
      s.intro=o.press?'Rywale naciskają przed polem karnym!':'Masz piłkę przed polem karnym i chwilę czasu.'
    }},
  {name:'breakaway',base:0,weight:5,max:2,
    dims:{x:grid(-9,9,3),y:grid(12,22,2.5),keeper:3,chase:CHASERS.length},
    build(s,o){
      const side=o.x>0?1:-1
      restage(s,()=>{
        set(s.hero,o.x,o.y)
        Object.assign(s.ball,{x:o.x,y:o.y-.55,z:.11})
        CHASERS[o.chase].forEach(([dx,dy],i)=>set(s.defenders[i],o.x+dx,o.y+dy))
        set(s.defenders[2],-side*12,o.y+8)
        set(s.mates[0],side*7,o.y+4)
        set(s.mates[1],-side*10,o.y+10)
        // The keeper comes off his line towards the ball.
        const ky=[2.5,4.5,6.5][o.keeper]
        keep(s.keeper,clamp(s.ball.x*ky/s.ball.y,-3,3),ky)
      },()=>{
        // Everyone else is beaten: rivals start behind the hero.
        let k=0
        for(const p of s.defenders)if(p.extra&&p.y<o.y+2)p.y=o.y+5+(k++%4)*2.5
      })
      s.pressing=true
      s.pressSpeed=[2.6,2]
      s.message='Sam na sam z bramkarzem'
      s.intro='Przebijasz się przez obronę i biegniesz sam na bramkarza!'
    }},
  {name:'corner',base:6,weight:5,max:2,
    dims:{side:2,pair:PAIRS.length,def:4,keeper:2},
    build(s,o){
      // side: the corner flag the kick is taken from. Spots are drawn for the
      // left flag and mirrored with m for the right one.
      const side=o.side?1:-1,m=-side
      restage(s,()=>{
        s.hero.x=34*side
        s.ball.x=33.5*side
        const [a,b]=PAIRS[o.pair].map(i=>SPOTS[i])
        set(s.mates[0],a[0]*m,a[1])
        set(s.mates[1],b[0]*m,b[1])
        const [m0,m1]=s.mates
        const layouts=[
          [[m0.x,m0.y-1.1],[m1.x,m1.y-1.1],[-3.5*m,2.5]],
          [[-3*m,4.2],[0,4.6],[3*m,4.2]],
          [[m0.x,m0.y-1.1],[0,5],[-1*m,12]],
          [[-3.8*m,3],[4*m,4],[0,8.5]]
        ]
        layouts[o.def].forEach(([x,y],i)=>set(s.defenders[i],x,y))
        keep(s.keeper,[-.8,.4][o.keeper]*m,1.15)
      })
      s.message='Rzut rożny '+sideName(side)
      s.intro='Rzut rożny dla nas '+sideName(side)+'.'
    }},
  {name:'intercept',base:5,weight:5,max:2,
    dims:{lane:[15,18,21,24],dir:2,speed:[8.5,10,11.5],hero:[-2,0,2],slope:[-3,0,3]},
    build(s,o){
      const dir=o.dir?1:-1
      restage(s,()=>{
        const [receiver,passer,deep]=s.defenders
        set(passer,-dir*8,o.lane)
        set(receiver,dir*8,o.lane-.5+o.slope)
        set(deep,dir*2,o.lane-7)
        Object.assign(s.ball,{x:-dir*7,y:o.lane,z:.11,vx:dir*o.speed,vy:o.speed*(o.slope-.5)/16,vz:0})
        set(s.hero,o.hero,o.lane+3)
        set(s.mates[0],-9,o.lane+8)
        set(s.mates[1],9,o.lane+10)
      })
      s.last=s.defenders[1]
      s.message='Przechwyć podanie'
      s.intro='Rywale wyprowadzają piłkę spod swojej bramki. Czytaj podanie!'
    }},
  {name:'penalty',base:8,weight:2,max:1,
    dims:{keeper:[.58,.68,.78,.88],shift:[-4,-2,0,2,4],wind:[-1.2,0,1.2]},
    build(s,o){
      for(const p of s.players){
        if(p===s.hero||p===s.keeper||p.gk)continue
        p.x=clamp(p.x+o.shift,-32,32)
        const arc=Math.abs(p.x)<9.15?11+Math.sqrt(9.15**2-p.x**2)+.7:0
        if(Math.abs(p.x)<20.9&&p.y<Math.max(17.3,arc))p.y=Math.max(17.3,arc)+(p.number%3)*.6
      }
      s.keeper.skill=o.keeper
      s.wind=o.wind
      s.message='Rzut karny'
      s.intro='Faul w polu karnym! Sędzia wskazuje na jedenasty metr.'
    }},
  {name:'dribble',base:2,weight:7,max:2,
    dims:{side:2,variation:12,shift:[-1.8,-.9,0,.9,1.8],depth:[-1,0,1]},
    build(s,o){
      s.duelPreset={side:o.side?1:-1,variation:o.variation/11,shift:o.shift,depth:o.depth}
      setupDuel(s)
      s.intro='Przed tobą ostatni obrońca. Mijaj go!'
    }},
  {name:'defend',base:7,weight:7,max:2,
    dims:{side:2,variation:12,shift:[-1.2,-.6,0,.6,1.2],depth:[-.8,0,.8]},
    build(s,o){
      s.duelPreset={side:o.side?1:-1,variation:o.variation/11,shift:o.shift,depth:o.depth}
      setupDuel(s)
      s.intro='Kontra rywali! Dwóch na jednego, jesteś ostatni.'
    }},
  {name:'chainMid',base:1,weight:5,max:1,
    dims:{play:MID33.length,side:2,x:[-7,-3.5,0,3.5,7],press:2},
    build(s,o){
      setupStage(s,1,o.x,o)
      if(o.press)s.pressSpeed=s.pressSpeed.map(v=>v*1.25)
      fairPress(s)
    }},
  {name:'chainDeep',base:1,weight:5,max:1,
    dims:{play:DEEP33.length,side:2,x:[-7,-3.5,0,3.5,7],press:2},
    build(s,o){
      setupStage(s,0,o.x,o)
      if(o.press)s.pressSpeed=s.pressSpeed.map(v=>v*1.25)
      fairPress(s)
    }},
  {name:'cross',base:1,weight:6,max:2,
    dims:{side:2,x:[16.5,19.5,22.5,25.5],y:[6,9.5,13,17,21],pair:PAIRS.length,def:3},
    build(s,o){
      // Open play on the wing: two partners attack the spots in the box.
      const side=o.side?1:-1,m=-side
      restage(s,()=>{
        set(s.hero,side*o.x,o.y)
        Object.assign(s.ball,{x:side*o.x,y:o.y-.55,z:.11})
        const [a,b]=PAIRS[o.pair].map(i=>SPOTS[i]),[m0,m1]=s.mates
        set(m0,a[0]*m,a[1])
        set(m1,b[0]*m,b[1])
        set(s.defenders[0],side*(o.x-3.1),Math.max(2.5,o.y-2.4))
        const cover=[[[m0.x-side*.9,m0.y-1.3],[m1.x+side,m1.y-1.2]],[[2.5*side,4.4],[-2.8*side,5.2]],[[3.6*side,3],[m1.x,m1.y-1.5]]][o.def]
        cover.forEach(([x,y],i)=>set(s.defenders[i+1],x,y))
        keep(s.keeper,side*.8,1.15)
      })
      s.pressing=o.def===2
      s.message='Dośrodkuj '+sideName(side)
      s.hint31='Dośrodkuj do partnera w polu karnym'
      s.intro='Uciekasz '+(side<0?'lewym':'prawym')+' skrzydłem. W polu karnym czekają partnerzy!'
    }},
  {name:'cutback',base:1,weight:5,max:1,
    dims:{side:2,x:[7.5,9.5,11.5,14],y:[3,4.4,5.8,7.4],pair:PULLS.length,def:3},
    build(s,o){
      const side=o.side?1:-1,m=-side
      restage(s,()=>{
        set(s.hero,side*o.x,o.y)
        Object.assign(s.ball,{x:side*o.x,y:o.y-.55,z:.11})
        const [a,b]=PULLS[o.pair].map(i=>PULL[i])
        set(s.mates[0],a[0]*m,a[1])
        set(s.mates[1],b[0]*m,b[1])
        const layout=[
          [[side*(o.x-3),o.y+.8],[0,4.5],[-2*side,7.6]],
          [[side*(o.x-2.6),Math.max(1.6,o.y-1.4)],[1.5*side,6.6],[-4*side,5]],
          [[side*(o.x+1.4),o.y+2.2],[side*2.4,3.4],[0,8]]
        ][o.def]
        layout.forEach(([x,y],i)=>set(s.defenders[i],x,y))
        keep(s.keeper,side*2.1,.9)
      })
      s.message='Wycofaj piłkę albo strzelaj'
      s.hint31='Wycofaj piłkę do partnera albo strzelaj'
      s.intro='Dochodzisz do linii końcowej '+sideName(side)+'. Partnerzy wbiegają na jedenasty metr!'
    }},
  {name:'rebound',base:0,weight:5,max:2,
    dims:{x:grid(-7.5,7.5,2.5),y:grid(6,14,2),keeper:4,def:4},
    build(s,o){
      const g=[[-2.4,1.5],[-1.3,3],[1.3,3],[2.4,1.5]][o.keeper]
      restage(s,()=>{
        set(s.hero,o.x,o.y)
        Object.assign(s.ball,{x:o.x,y:o.y-.55,z:.11})
        placeLayout(s,[[[2.6,1.7],[4,-2.6],[-2,2.8]],[[3.4,0],[-1.6,-2.2],[1.5,4.2]],[[1.8,-2.3],[5,2],[-3,.6]],[[4.2,1.2],[4,-1.8],[-2.4,-2.6]]][o.def],s.defenders,s.hero)
        placeLayout(s,[[[1.5,-6],[-2,6.5]],[[-1,-7.5],[2,5.5]]][o.def%2],s.mates,s.hero)
        keep(s.keeper,...g)
      })
      s.rebound=true
      s.pressing=true
      s.received={vx:Math.sign(o.x-g[0]||1)*7,vy:4,vz:2,spin:0}
      s.message='Dobitka · bramkarz źle ustawiony'
      s.intro='Strzał partnera, bramkarz odbija piłkę wprost pod twoje nogi!'
    }},
  {name:'overload',base:1,weight:6,max:2,
    dims:{x:grid(-10,10,4),y:[20,23.5,27,31],runs:RUNS.length,def:COVER.length,keeper:2},
    build(s,o){
      restage(s,()=>{
        set(s.hero,o.x,o.y)
        Object.assign(s.ball,{x:o.x,y:o.y-.55,z:.11})
        RUNS[o.runs].forEach(([a,b],i)=>set(s.mates[i],o.x+b,o.y-a))
        COVER[o.def].forEach(([a,b],i)=>set(s.defenders[i],o.x*.6+b,o.y-a))
        set(s.defenders[2],o.x+(o.x>0?-3:3),o.y+4)
        keep(s.keeper,clamp(o.x*.1,-1,1),o.keeper?3.6:1.15)
      },()=>behind(s,o.y))
      s.pressing=true
      s.pressSpeed=[2.6,1.8]
      s.chain={stage:1}
      s.counter31=true
      s.message='Kontra · trzech na dwóch'
      s.hint31='Kontra 3 na 2 · strzelaj albo podaj'
      s.intro='Kontra! Trzech na dwóch, rywale nie zdążyli wrócić.'
    }},
  {name:'lob',base:0,weight:3,max:1,
    dims:{x:grid(-12,12,4),y:[23,27,31,35],out:[7,9.5,12,14.5],def:4},
    build(s,o){
      restage(s,()=>{
        set(s.hero,o.x,o.y)
        Object.assign(s.ball,{x:o.x,y:o.y-.55,z:.11})
        placeLayout(s,[[[-2.4,-2],[5,6],[-4,3]],[[5,4.5],[5,-5],[-3,1]],[[-2,2.4],[7,-7],[-5,-2]],[[6,3.4],[-2.6,-1.4],[9,-6]]][o.def],s.defenders,s.hero)
        placeLayout(s,SHOT_MATES[o.def%3],s.mates,s.hero)
        keep(s.keeper,o.x*o.out/o.y,o.out)
      },()=>behind(s,o.y))
      s.pressing=true
      s.message='Bramkarz daleko od bramki · spróbuj lobu'
      s.hint31='Bramkarz wyszedł · przelobuj go'
      const far=Math.round(Math.hypot(o.x,o.y))
      s.intro='Bramkarz rywali wyszedł daleko przed bramkę. Masz piłkę, '+far+' '+form55(far,'metr','metry','metrów')+'!'
    }},
  {name:'angle',base:0,weight:5,max:1,
    dims:{side:2,x:[8,10.5,13,15.5],y:[4,6,8,10.5],def:4,keeper:2},
    build(s,o){
      const side=o.side?1:-1
      restage(s,()=>{
        set(s.hero,side*o.x,o.y)
        Object.assign(s.ball,{x:side*o.x,y:o.y-.55,z:.11})
        const layout=[
          [[-1.5,2.2],[3.6,-2.4],[8,3.2]],[[3.2,1.6],[-2.2,-1.4],[7,-1]],
          [[-2.4,.4],[5.4,1.4],[4.4,-3.2]],[[4.4,-1.4],[-1.8,2.6],[9,0]]
        ][o.def]
        placeLayout(s,layout,s.defenders,s.hero)
        set(s.mates[0],-side*4.6,o.y+1.4)
        // v50: the cut-back is on: a partner shows himself where the lane is open.
        let best=-1
        for(const [x,y] of [[2,8],[2,6.5],[4,8],[0,7],[4,6.5],[0,9],[6,9]]){
          const free=Math.min(2.6,...s.defenders.map(p=>lane50(s.ball,{x:side*x,y:o.y+y},p)))
          if(free>best+.15){best=free;set(s.mates[1],side*x,o.y+y)}
        }
        keep(s.keeper,side*[1.7,2.5][o.keeper],[1.6,.9][o.keeper])
      })
      s.pressing=o.def%2===0
      s.message='Ostry kąt · '+Math.round(Math.hypot(o.x,o.y))+' m od bramki'
      s.hint31='Ostry kąt · strzelaj albo szukaj partnera'
      s.intro='Wpadasz w pole karne '+sideName(side)+'. Ostry kąt, bramkarz pilnuje krótkiego słupka.'
    }},
  {name:'freeCross',base:4,weight:4,max:1,
    dims:{side:2,x:[17,21,25,29],y:[6,11,16,21,27],pair:PAIRS.length,wall:2},
    build(s,o){
      const side=o.side?1:-1,m=-side,size=o.wall+1,x=side*o.x
      restage(s,()=>{
        Object.assign(s.ball,{x,y:o.y,z:.11})
        set(s.hero,x,o.y+.55)
        const len=Math.hypot(side*3-x,o.y),wx=(side*3-x)/len,wy=-o.y/len
        const [a,b]=PAIRS[o.pair].map(i=>SPOTS[i]),[m0,m1]=s.mates
        set(m0,a[0]*m,a[1])
        set(m1,b[0]*m,b[1])
        s.defenders.forEach((p,i)=>{
          if(i<size){
            const k=(i-(size-1)/2)*.62
            set(p,x+wx*9.15-wy*k,o.y+wy*9.15+wx*k)
            p.wall=true
          }else{
            const q=i===2?m0:m1
            set(p,q.x+side*.6,q.y-1.3)
          }
        })
        keep(s.keeper,side*.4,1.15)
      })
      s.message='Rzut wolny z boku · dośrodkuj'
      s.hint31=s.message
      s.intro='Rzut wolny '+sideName(side)+', przy linii bocznej. Partnerzy ustawiają się w polu karnym.'
    }},
  {name:'cornerHeader',base:3,weight:5,max:1,
    dims:{side:2,x:grid(-6,6,2),y:[5,6.6,8.4,10.4],height:3,crowd:CROWD.length},
    build(s,o){
      const side=o.side?1:-1,[z,jump]=[[1.75,.05],[1.95,.25],[2.2,.5]][o.height],crowd=CROWD[o.crowd]
      restage(s,()=>{
        set(s.hero,o.x,o.y)
        s.hero.jump=jump
        Object.assign(s.ball,{x:o.x,y:o.y-.95,z})
        set(s.defenders[0],o.x-side*1.4,o.y-1)
        set(s.defenders[1],o.x+side*1.8,o.y+1.2)
        set(s.defenders[2],side*3.4,2.2)
        set(s.mates[0],-side*7,o.y+4)
        set(s.mates[1],side*2.5,14.5)
        keep(s.keeper,clamp(o.x*.2,-1.2,1.2),1.15)
      },()=>{
        // Both teams come up for the corner.
        s.defenders.filter(p=>p.extra).slice(0,4).forEach((p,i)=>set(p,crowd.away[i][0]*side,crowd.away[i][1]))
        s.mates.filter(p=>p.extra).slice(0,2).forEach((p,i)=>set(p,crowd.home[i][0]*side,crowd.home[i][1]))
      })
      s.received={vx:-side*12,vy:-1.5,vz:-2.2,spin:side*.4}
      s.message='Główka po rożnym '+sideName(side)
      s.intro='Rzut rożny dla nas! Partner dośrodkowuje '+sideName(side)+', wyskakujesz w tłoku.'
    }}
]
const size=dim=>Array.isArray(dim)?dim.length:dim
for(const k of KINDS){
  k.keys=Object.keys(k.dims)
  k.count=k.keys.reduce((n,key)=>n*size(k.dims[key]),1)
}
export const TOTAL=KINDS.reduce((n,k)=>n+k.count,0)

// Setup number -> kind and parameter values (mixed radix).
export function decode(id){
  id=((id%TOTAL)+TOTAL)%TOTAL
  let type=0
  while(id>=KINDS[type].count){id-=KINDS[type].count;type++}
  const kind=KINDS[type],options={}
  for(const key of kind.keys){
    const dim=kind.dims[key],n=size(dim)
    const i=id%n
    id=Math.floor(id/n)
    options[key]=Array.isArray(dim)?dim[i]:i
  }
  return {type,kind,options}
}
// How far a rival stands from the way of a pass.
function lane50(a,b,p){
  const dx=b.x-a.x,dy=b.y-a.y,t=clamp(((p.x-a.x)*dx+(p.y-a.y)*dy)/(dx*dx+dy*dy),0,1)
  return Math.hypot(a.x+t*dx-p.x,a.y+t*dy-p.y)
}
export function setupOf(type,variant){
  let id=0
  for(let i=0;i<type;i++)id+=KINDS[i].count
  return id+(variant%KINDS[type].count)
}

// Settle the full squads: apart, and partners onside in open play.
export function settled53(s){
  spread(s)
  if(s.restart&&s.restart!=='free')return s
  // Each step can disturb the one before: repeat until nobody moves.
  for(let k=0,last;k<10;k++){
    holdLine31(s)
    onside(s)
    spread(s)
    const now=s.players.reduce((n,p)=>n+p.x*3.7+p.y,0)
    if((now===last||k===6)&&!untangle(s))break
    last=now
  }
  return s
}
// v53: the back line of a career match. Good defenders stand on the toes of the
// player, poor ones a step away, and the wall grows with them.
export function line53(s,level,edge,roll){
  if(s.duelPlayers||s.guard53||s.chain&&!s.counter31||s.kind==='incoming')return s
  if(s.restart==='free'&&s.kind53==='free'){
    const want=wall53(level,Math.hypot(s.ball.x,s.ball.y),roll),wall=s.defenders.filter(p=>p.wall)
    const [a,b]=wall,dx=b.x-a.x,dy=b.y-a.y,mid={x:(wall[0].x+wall.at(-1).x)/2,y:(wall[0].y+wall.at(-1).y)/2}
    const spare=s.defenders.filter(p=>!p.wall).sort((p,q)=>Math.hypot(p.x-mid.x,p.y-mid.y)-Math.hypot(q.x-mid.x,q.y-mid.y))
    while(wall.length<want&&spare.length>3){const p=spare.shift();p.wall=true;delete p.extra;wall.push(p)}
    while(wall.length>want){const p=wall.pop();delete p.wall;p.extra=true;set(p,mid.x+(mid.x>0?-4:4),Math.max(5,mid.y-5))}
    wall.forEach((p,i)=>set(p,mid.x+dx*(i-(want-1)/2),mid.y+dy*(i-(want-1)/2)))
    s.message=s.message.replace(/mur \d/,'mur '+want)
    s.intro=s.intro.replace(/W murze \d/,'W murze '+want)
    return settled53(s)
  }
  if(s.restart)return s
  const k=tight53(level,edge)
  for(const p of s.defenders){
    if(p.extra||p.wall)continue
    const dx=p.x-s.hero.x,dy=p.y-s.hero.y,d=Math.hypot(dx,dy)
    // Never closer than an arm's length and nobody is dragged across the box.
    if(d>11)continue
    const n=Math.max(1.5,d*k)/d
    set(p,s.hero.x+dx*n,s.hero.y+dy*n)
  }
  return settled53(s)
}

// Builds the starting state of one setup. Wind, keeper form and the finish of
// partners stay continuous and come from the seed.
export function build(id,seed=0,shape=[0,0]){
  const {type,kind,options}=decode(id)
  const random=generator(seed^0x3c6ef372)
  const s=create(kind.base,[shape[0],shape[1],random()*2-1])
  s.seed=seed>>>0
  Object.assign(s,{wind:(random()-.5)*4,attackSide:random()<.5?-1:1,finishAccuracy:random()})
  s.keeper.skill=.56+random()*.38
  kind.build(s,options)
  if(!s.duelPlayers){
    settled53(s)
  }
  if(!s.restart&&!s.chain&&kind.base!==5){
    const step=random()*.5-.25
    if(s.penalty||s.duelPlayers||!cover50(s.keeper,s.ball))s.keeper.x+=step
  }
  if(!s.duelPlayers)fairPress(s)
  Object.assign(s,{setup:id,type,options})
  return s
}

// A match is twelve highlights drawn at random: common situations more often,
// a penalty rarely, never the same kind twice in a row.
const plans=new Map()
// v47: what a position does in a match, as shares of its moments.
const mix47={
  Napastnik:[[.55,'shot volley breakaway rebound lob angle penalty'],[.25,'pass cutback overload chainMid cross'],[.1,'header cornerHeader'],[.1,'dribble free defend intercept']],
  Skrzydłowy:[[.35,'cross cutback freeCross corner'],[.25,'dribble overload'],[.25,'shot angle breakaway rebound volley'],[.15,'pass chainMid defend intercept header penalty free']],
  Pomocnik:[[.48,'pass chainMid chainDeep overload cutback cross'],[.2,'shot volley'],[.2,'intercept defend'],[.12,'free corner freeCross penalty dribble']],
  Obrońca:[[.48,'defend intercept'],[.28,'pass chainDeep chainMid'],[.19,'cornerHeader header'],[.05,'free penalty shot']]
}
const weights47=Object.fromEntries(Object.entries(mix47).map(([role,groups])=>[role,KINDS.map(k=>{
  const [share,names]=groups.find(([,names])=>names.split(' ').includes(k.name))||[0,'']
  return share?119*share*k.weight/names.split(' ').reduce((n,name)=>n+KINDS.find(x=>x.name===name).weight,0):0
})]))
export const fits47=(name,role)=>!weights47[role]||weights47[role][KINDS.findIndex(k=>k.name===name)]>0
// v53: a strong side gives its player clear chances, a weak one makes him run
// after the ball. A man who takes the free kicks and penalties sees more of them.
const clear53=['breakaway','rebound','angle','overload','cutback','cross'],toil53=['defend','intercept','chainDeep']
export const tilt53=rights=>rights?.units53?{edge:Math.round((rights.edge||0)*3)/3,free:!!rights.free,penalty:!!rights.penalty}:undefined
function lean53(name,tilt){
  if(!tilt)return 1
  // A loose ball in front of an open goal is rarer than a pass into the box.
  if(clear53.includes(name))return (name==='rebound'?.5:name==='breakaway'?.8:1)*(1+.55*tilt.edge)
  if(toil53.includes(name))return 1-.5*tilt.edge
  if(name==='free')return tilt.free?1.9:1
  if(name==='penalty')return tilt.penalty?1.7:1
  return 1
}
export function plan(seed,role,tilt){
  seed>>>=0
  const own=weights47[role]?.map((n,i)=>n*lean53(KINDS[i].name,tilt)),key=own?role+seed+(tilt?[tilt.edge,tilt.free,tilt.penalty].join():''):seed
  if(plans.has(key))return plans.get(key)
  const weight=t=>own?own[t]:KINDS[t].weight,most=t=>own&&own[t]>16?3:KINDS[t].max
  const random=generator(seed^0x5bd1e995)
  const total=KINDS.reduce((n,_,t)=>n+weight(t),0)
  const used=new Map(),list=[]
  for(let i=0;i<12;i++){
    let type=0
    for(let tries=0;tries<60;tries++){
      let r=random()*total
      type=0
      while(type<KINDS.length-1&&r>=weight(type)){r-=weight(type);type++}
      if(!weight(type)||list.at(-1)?.type===type||(used.get(type)||0)>=most(type))continue
      break
    }
    used.set(type,(used.get(type)||0)+1)
    let setup=setupOf(type,Math.floor(random()*KINDS[type].count))
    // A midfielder shoots from a distance.
    if(role==='Pomocnik'&&KINDS[type].name==='shot')for(let k=0;k<30&&decode(setup).options.y<19;k++)setup=setupOf(type,Math.floor(random()*KINDS[type].count))
    // v53: against a better side the shots come from further out.
    else if(tilt?.edge&&KINDS[type].name==='shot'){
      const other=setupOf(type,Math.floor(random()*KINDS[type].count)),far=id=>decode(id).options.y
      if(random()<Math.abs(tilt.edge)&&(tilt.edge<0?far(other)>far(setup):far(other)<far(setup)))setup=other
    }
    list.push({type,setup})
  }
  if(plans.size>256)plans.delete(plans.keys().next().value)
  plans.set(key,list)
  return list
}
