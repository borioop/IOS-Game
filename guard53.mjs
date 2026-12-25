// v53: what a defender does in front of his own goal. The rules of five moments:
// heading a cross away, clearing a loose ball, blocking a shot, marking a striker
// and cutting out a pass. The goal behind them stands at y=105.
import {stepBall} from './physics.mjs'
import {against53,dice53,at53} from './real53.mjs'
const clamp=(x,a=0,b=1)=>Math.max(a,Math.min(b,x))
export const HOME53=105
// How far the ball is from our goal.
export const home53=b=>Math.hypot(b.x,HOME53-b.y)
const SAFE=24
// Turns the end of a moment into what it meant for the team: `good` says whether
// the danger is over. A ball that stays near the goal ends in a rival's shot.
export function judge53(s){
  const g=s.guard53
  if(!g||g.done)return s
  g.done=true
  const b=s.ball,msg=s.message,far=home53(b)
  const ours=!!(s.receiver||s.chainNext),behind=b.y>HOME53-.2
  if(g.blocked)return finish(s,true,'Zablokowany strzał!')
  if(g.fate)return enemy(s,g.fate,{goal:'Gol dla rywali',save:'Nasz bramkarz broni!',wide:'Strzał rywala obok bramki'}[g.fate])
  // A short header into a crowd in front of the goal helps nobody.
  if(ours&&g.kind==='head'&&s.receiver&&home53(s.receiver)<17&&s.defenders.some(p=>Math.hypot(p.x-s.receiver.x,p.y-s.receiver.y)<5))return roll(s,'Rywal wygrywa drugą piłkę',.4)
  if(ours)return finish(s,true,g.kind==='head'?'Główka do partnera!':g.kind==='clear'?'Czyste wyjście z obrony!':'Przechwyt i celne podanie!')
  if(behind&&Math.abs(b.x)<3.66&&b.z<2.44&&!g.shot)return enemy(s,'goal','Piłka wpada do naszej bramki')
  if(behind)return finish(s,g.won,'Wybite na rzut rożny')
  if(Math.abs(b.x)>33.9)return finish(s,true,'Wybite na aut!')
  if(far>SAFE)return finish(s,true,g.kind==='cut'||g.kind==='mark'?g.won?'Przechwyt!':'Rywale grają dalej':'Wybite daleko od bramki!',g.kind==='cut'||g.kind==='mark'?!g.won:false)
  return roll(s,/odebrał/.test(msg)?'Rywal zabiera ci piłkę pod bramką':g.won?'Strata pod własną bramką':'Rywal dochodzi do strzału',.4)
}
function finish(s,good,text,bad){
  s.guard53.good=!!good&&!bad
  s.message=text
  return s
}
function roll(s,text,distance){
  const chance=against53(s.real53||{attack:50,own:50},distance)*(s.guard53.shot?.9:.72)
  const n=dice53(s.seed??1,s.minute||1,61)
  return enemy(s,n<chance?'goal':n<chance+(1-chance)*.6?'save':'wide',text)
}
function enemy(s,outcome,text){
  s.guard53.good=false
  s.enemyOutcome=outcome
  s.message=text
  s.events.push({minute:s.minute,result:'guard',outcome})
  return s
}
// ---- the block ----
// The shooter needs a moment. How soon the player reads the direction depends on
// his Vision, how fast he gets there on his Pace.
export const READ53=1.55
// A better striker hides his shot longer.
export const tell53=s=>READ53-.3-.4*clamp(s.vision50??.6)+.2*at53(s.real53?.attack??50)
export const seen53=s=>s.guard53?.shot?clamp((s.elapsed-tell53(s))/.12):0
export function line53to(s){
  const g=s.guard53,b=g.from,k=(s.hero.y-b.y)/(HOME53-b.y)
  return b.x+(g.shot.x-b.x)*k
}
// A runner who picked the right way goes to the nearest place where he can be
// first on the pass; the wrong way is only the wrong way.
export function cut53to(s,stats){
  const {hero:h,ball:b,target:t}=s
  let best=null
  for(let k=.06;k<1.7;k+=.06){
    const x=b.x+b.vx*k,y=b.y+b.vy*k,need=Math.max(0,Math.hypot(x-h.x,y-h.y)-.45)/stats.speed+.12
    if(need<=k){best={x,y};break}
  }
  if(!best)return t
  const ax=t.x-h.x,ay=t.y-h.y,bx=best.x-h.x,by=best.y-h.y,n=Math.hypot(ax,ay)*Math.hypot(bx,by)
  if(Math.hypot(bx,by)<.5)return best
  return n&&(ax*bx+ay*by)/n>.5-.35*stats.vision?best:t
}
export function block53(s,dt,stats){
  const {ball:b,hero:h,guard53:g}=s,{shot}=g,t=s.elapsed
  const [shooter]=s.defenders
  const move=(p,x,y,speed,pull)=>{
    const dx=x-p.x,dy=y-p.y,d=Math.hypot(dx,dy),want=Math.min(speed,d*6)
    const ax=(d?dx/d*want:0)-p.vx,ay=(d?dy/d*want:0)-p.vy,a=Math.hypot(ax,ay),k=a>pull*dt?pull*dt/a:1
    p.vx+=ax*k;p.vy+=ay*k;p.x+=p.vx*dt;p.y+=p.vy*dt
  }
  // Run up to the ball, then through it.
  if(t<READ53)move(shooter,b.x-.1,b.y-(t<READ53-.45?1.7:.35),t<READ53-.45?2.2:5.4,16)
  else move(shooter,shooter.x,shooter.y,.5,9)
  const way=line53to(s)
  if(s.target){
    // The way he chose; on the right side he stops in the line of the shot.
    const side=Math.sign(s.target.x-h.x)
    g.side??=side
    const right=g.side===Math.sign(way-h.x)||Math.abs(way-h.x)<.12
    move(h,right?way:h.x+g.side*2,g.y0-.25,stats.speed*.92,stats.acceleration*1.25,dt)
  }else move(h,h.x,g.y0,1,12)
  h.x=clamp(h.x,-33,33)
  if(s.homeKeeper&&!g.fate)move(s.homeKeeper,clamp(b.x*.16,-1.6,1.6),HOME53-1.7,2.4,8)
  if(t<READ53)return
  if(!g.gone){
    g.gone=true
    const dx=shot.x-b.x,dy=HOME53-b.y,d=Math.hypot(dx,dy)
    Object.assign(b,{vx:dx/d*shot.speed,vy:dy/d*shot.speed,vz:shot.rise,z:.11,spin:0})
    s.fx?.push({kind:'kick',x:b.x,y:b.y,z:b.z,contactKind:'shot',power:.9,lift:.1,team:'away'})
    s.events.push({minute:s.minute,number:shooter.number,kind:'enemyShot'})
  }
  stepBall(b,dt,0)
  if(Math.abs(b.y-h.y)<.42&&Math.abs(b.x-h.x)<.4+.3*stats.reach&&b.z<2.05){
    g.blocked=true
    h.slide=Math.abs(b.x-h.x)>.45?1:0
    s.fx?.push({kind:'block',x:b.x,y:b.y,z:b.z,power:1})
    Object.assign(b,{vx:b.vx*.3+(b.x<h.x?-3:3),vy:-Math.abs(b.vy)*.42,vz:3.4})
    s.events.push({kind:'tackle53',minute:s.minute,number:h.number})
    return 'end'
  }
  if(!g.fate&&b.y>h.y+.9){
    // Past the last man: from here the goal, the keeper or the post decides.
    const chance=against53(s.real53||{attack:50,own:50})*.95,n=dice53(s.seed??1,s.minute||1,61)
    g.fate=n<chance?'goal':n<chance+(1-chance)*.62?'save':'wide'
    const time=Math.max(.05,(HOME53-b.y)/Math.max(6,b.vy)),k=s.homeKeeper
    if(g.fate==='wide')b.vx=((shot.x<0?-1:1)*(4.3+dice53(s.seed??1,62))-b.x)/time
    g.at=g.fate==='save'?b.x+b.vx*time*.8:k?k.x+(b.x+b.vx*time>k.x?-.5:.5):0
  }
  if(g.fate&&s.homeKeeper)move(s.homeKeeper,clamp(g.at,-3.6,3.6),HOME53-1.2,g.fate==='save'?9.5:4,60)
  if(g.fate==='save'&&b.y>HOME53-1.7){
    s.fx?.push({kind:'glove',x:b.x,y:b.y,z:b.z,power:.8,save:'parry'})
    Object.assign(b,{vx:b.x<0?-6:6,vy:-4,vz:2.6})
    return 'end'
  }
  if(b.y>HOME53+.35)return 'end'
}
