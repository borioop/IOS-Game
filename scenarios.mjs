// Highlight catalogue. A setup is a kind of situation plus one value of each
// of its parameters: where the hero stands, how rivals and partners stand,
// how high the ball is, which side a cross comes from, the wall, pressing and
// how the ball arrives in the close-up. One setup number always gives the same
// starting picture; the match draws setups at random.
import {create} from './game.mjs'
import {setupDuel} from './duel.mjs'
import {setupStage} from './chain.mjs'
import {fillSquad} from './squad.mjs'

const clamp=(x,a,b)=>Math.max(a,Math.min(b,x))
const grid=(a,b,step)=>{
  const out=[]
  for(let v=a;v<=b+1e-9;v+=step)out.push(Math.round(v*100)/100)
  return out
}
const set=(p,x,y)=>Object.assign(p,{x:clamp(x,-33,33),y:clamp(y,1.3,103),vx:0,vy:0,jump:0})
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
function spread(s){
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
function onside(s){
  const line=[s.keeper,...s.defenders].map(p=>p.y).sort((a,b)=>a-b)[1]
  const limit=Math.min(52.5,line,s.ball.y)
  for(const p of s.mates)if(p.y<limit+.3)p.y=limit+.3+(p.number%3)*.4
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
function restage(s,place,after){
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
  [[.3,1.6],[5.5,1.8],[7,-3]]
]
const SHOT_MATES=[[[5,-8],[4,8]],[[6,1.5],[1,-12]],[[-6,-3],[8,7]]]
const HEAD_DEF=[
  [[-.9,-1.2],[3.6,.6],[-4.2,2.4]],
  [[1,-1.2],[-3.4,.9],[4.6,2]],
  [[-1.1,.9],[1.2,-1.3],[5,1.2]],
  [[0,-2.3],[-3,1.6],[3.5,1.6]],
  [[-2.6,.2],[2.6,.2],[0,4]],
  [[-1.2,-.5],[1.4,-.3],[-5,-1]]
]
const VOLLEY_DEF=[
  [[4,2.5],[7,-3.5],[-2.5,5]],
  [[3.2,-1.6],[3.4,2],[8,0]],
  [[-2,-1.8],[5.5,.5],[6,-5]],
  [[1.6,1.4],[6,-2],[8,3]]
]
const PASS_DEF=[
  [[3.5,0],[8,-6],[9,6]],
  [[2.6,-1.8],[6,3],[11,-2]],
  [[5,-3.5],[5,3.5],[10,0]],
  [[-2.5,1.5],[6,-1],[12,4]]
]
const PASS_MATES=[[[9,-9],[10,8]],[[14,-2],[4,-14]],[[6,10],[16,-5]]]
const CHASERS=[[[-1.2,2.6],[2,3.4]],[[1.4,2.8],[-3,4.5]],[[0,3.2],[4,5.5]]]
// Where partners wait for a corner from the left (mirrored for the right).
const SPOTS=[[-4,6],[1,8],[3.5,5.5],[0,11],[-1.5,15],[5,9.5]]
const PAIRS=[]
for(let i=0;i<SPOTS.length;i++)for(let j=i+1;j<SPOTS.length;j++)PAIRS.push([i,j])

function placeLayout(s,layout,list,from){
  layout.forEach(([a,b],i)=>{if(list[i])set(list[i],...toward(from,a,b))})
}

export const KINDS=[
  {name:'shot',base:0,weight:18,max:3,
    dims:{x:grid(-15,15,2.5),y:grid(11,31,2),def:6,mates:3,press:2,delivery:3},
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
      s.intro=(o.press?'Rywale doskakują, a piłka trafia do Ciebie ':'Piłka trafia do Ciebie ')+m+' metrów od bramki.'
    }},
  {name:'header',base:3,weight:10,max:3,
    dims:{x:grid(-7,7,1.75),y:grid(5,13,1.6),height:3,side:2,def:6},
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
  {name:'volley',base:9,weight:8,max:3,
    dims:{x:grid(-9,9,3),y:grid(8,23,3),height:4,side:2,def:4},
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
      s.intro='Piłka odbita '+sideName(side)+' spada przed Tobą!'
    }},
  {name:'free',base:4,weight:7,max:2,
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
      s.intro='Rzut wolny dla nas, '+Math.round(Math.hypot(o.x,o.d))+' metrów od bramki. W murze '+size+' rywali.'
    }},
  {name:'pass',base:1,weight:7,max:3,
    dims:{x:grid(-18,18,6),y:[24,28,32,36],def:4,press:2,mates:3},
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
    dims:{x:grid(-9,9,3),y:grid(12,22,2.5),keeper:3,chase:3},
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
  {name:'corner',base:6,weight:6,max:2,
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
    dims:{lane:[15,18,21,24],dir:2,speed:[8.5,10,11.5],hero:[-2,0,2]},
    build(s,o){
      const dir=o.dir?1:-1
      restage(s,()=>{
        const [receiver,passer,deep]=s.defenders
        set(passer,-dir*8,o.lane)
        set(receiver,dir*8,o.lane-.5)
        set(deep,dir*2,o.lane-7)
        Object.assign(s.ball,{x:-dir*7,y:o.lane,z:.11,vx:dir*o.speed,vy:0,vz:0})
        set(s.hero,o.hero,o.lane+3)
        set(s.mates[0],-9,o.lane+8)
        set(s.mates[1],9,o.lane+10)
      })
      s.last=s.defenders[1]
      s.message='Przechwyć podanie'
      s.intro='Rywale rozgrywają piłkę przed naszym polem karnym. Czytaj podanie!'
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
  {name:'dribble',base:2,weight:7,max:3,
    dims:{side:2,variation:12,shift:[-1.2,0,1.2]},
    build(s,o){
      s.duelPreset={side:o.side?1:-1,variation:o.variation/11,shift:o.shift}
      setupDuel(s)
      s.intro='Przed Tobą ostatni obrońca. Mijaj go!'
    }},
  {name:'defend',base:7,weight:7,max:3,
    dims:{side:2,variation:12,shift:[-.8,0,.8]},
    build(s,o){
      s.duelPreset={side:o.side?1:-1,variation:o.variation/11,shift:o.shift}
      setupDuel(s)
      s.intro='Kontra rywali! Dwóch na jednego, jesteś ostatni.'
    }},
  {name:'chainMid',base:1,weight:6,max:2,
    dims:{x:grid(-14,14,2),press:2},
    build(s,o){
      setupStage(s,1,o.x)
      if(o.press)s.pressSpeed=[2.8,1.8]
      s.intro='Przejmujemy piłkę w środku pola.'
    }},
  {name:'chainDeep',base:1,weight:5,max:1,
    dims:{x:grid(-14,14,2),press:2},
    build(s,o){
      setupStage(s,0,o.x)
      if(o.press)s.pressSpeed=[2.8,1.8]
      s.intro='Nasz bramkarz rozgrywa krótko. Wyprowadzamy piłkę od tyłu.'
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
export function setupOf(type,variant){
  let id=0
  for(let i=0;i<type;i++)id+=KINDS[i].count
  return id+(variant%KINDS[type].count)
}

// Builds the starting state of one setup. Wind, keeper form and the finish of
// partners stay continuous and come from the seed.
export function build(id,seed=0){
  const {type,kind,options}=decode(id)
  const random=generator(seed^0x3c6ef372)
  const s=create(kind.base)
  s.seed=seed>>>0
  Object.assign(s,{wind:(random()-.5)*4,attackSide:random()<.5?-1:1,finishAccuracy:random()})
  s.keeper.skill=.56+random()*.38
  kind.build(s,options)
  if(!s.duelPlayers){
    // Settle the full squads: apart, and partners onside in open play.
    spread(s)
    if(!s.restart||s.restart==='free'){
      onside(s)
      spread(s)
    }
  }
  if(!s.restart&&!s.chain&&kind.base!==5)s.keeper.x+=random()*.5-.25
  if(!s.duelPlayers)fairPress(s)
  Object.assign(s,{setup:id,type,options})
  return s
}

// A match is twelve highlights drawn at random: common situations more often,
// a penalty rarely, never the same kind twice in a row.
const plans=new Map()
export function plan(seed){
  seed>>>=0
  if(plans.has(seed))return plans.get(seed)
  const random=generator(seed^0x5bd1e995)
  const total=KINDS.reduce((n,k)=>n+k.weight,0)
  const used=new Map(),list=[]
  for(let i=0;i<12;i++){
    let type=0
    for(let tries=0;tries<60;tries++){
      let r=random()*total
      type=0
      while(r>=KINDS[type].weight){r-=KINDS[type].weight;type++}
      if(list.at(-1)?.type===type||(used.get(type)||0)>=KINDS[type].max)continue
      break
    }
    used.set(type,(used.get(type)||0)+1)
    list.push({type,setup:setupOf(type,Math.floor(random()*KINDS[type].count))})
  }
  if(plans.size>256)plans.delete(plans.keys().next().value)
  plans.set(seed,list)
  return list
}
