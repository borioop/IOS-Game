// v53: the pictures of the five defending moments of guard53.mjs. The catalogue of
// scenarios.mjs shows the rival's goal, these are played in front of our own.
import {create} from './game.mjs'
import {set,restage,spread} from './scenarios.mjs'
import {HOME53} from './guard53.mjs'
export const OWN53=['cut','mark','block','clear','head']
// Which one a role meets when the plan of the match asks for defending.
export function choose53(kind,role,roll){
  if(kind==='header')return role==='Obrońca'?'head':null
  if(kind!=='intercept')return null
  const share={Obrońca:[.28,.5,.76,1],Pomocnik:[.62,.72,.9,1]}[role]
  return share?OWN53[share.findIndex(x=>roll<x)]:null
}
function generator(seed){
  return ()=>{
    seed=(seed+0x6d2b79f5)|0
    let x=Math.imul(seed^(seed>>>15),1|seed)
    x^=x+Math.imul(x^(x>>>7),61|x)
    return ((x^(x>>>14))>>>0)/4294967296
  }
}
const sideName=side=>side<0?'z lewej':'z prawej'
export function buildOwn53(kind,seed=0,shape=[0,0]){
  const random=generator(seed^0x1d5c3a77),side=random()<.5?-1:1,between=(a,b)=>a+(b-a)*random()
  const s=create(kind==='head'?3:kind==='clear'?1:5,[shape[0],shape[1],random()*2-1])
  s.seed=seed>>>0
  Object.assign(s,{wind:(random()-.5)*3,attackSide:1,finishAccuracy:random(),guard53:{kind},restart:null,shotOnly:false})
  const own=d=>HOME53-d,[a,b,c]=s.defenders,[m,n]=s.mates
  if(kind==='head'){
    const x=between(-5,5),y=own(between(6,12)),[z,jump]=[[1.75,.05],[1.95,.25],[2.2,.5]][Math.floor(random()*3)]
    restage(s,()=>{
      set(s.hero,x,y);s.hero.jump=jump
      Object.assign(s.ball,{x,y:y-.95,z})
      set(a,x-side*1.5,y+.5);set(b,x+side*between(3,5),y-1.4);set(c,-side*between(8,12),y-5)
      set(m,x-side*between(4,6),y+1.6);set(n,side*between(12,18),y-between(12,18))
    })
    s.received={vx:-side*12,vy:1.5,vz:-2.2,spin:side*.4}
    s.message='Główka obronna · wybij '+sideName(side)
    s.hint31='Wybij głową daleko od bramki albo do partnera'
    s.intro='Dośrodkowanie rywali '+sideName(side)+'. Wyskakujesz we własnym polu karnym!'
  }else if(kind==='clear'){
    const x=between(-11,11),y=own(between(7,15))
    restage(s,()=>{
      set(s.hero,x,y)
      Object.assign(s.ball,{x,y:y-.55,z:.11})
      set(a,x+side*between(1.6,2.8),y-between(3,4.4));set(b,x-side*between(3.4,5),y-between(2.2,4));set(c,side*between(6,12),y-between(9,14))
      set(m,-side*between(13,19),y-between(4,10));set(n,side*between(2,9),y-between(17,24))
    })
    Object.assign(s,{passOnly:true,buildUp:true,pressing:true,pressSpeed:[2.4,1.9],kind:'pass'})
    s.message='Wybij piłkę'
    s.hint31='Wybij piłkę daleko albo zagraj do partnera'
    s.intro='Piłka spada pod twoje nogi we własnym polu karnym, a rywale już dobiegają!'
  }else if(kind==='block'){
    // He covers one half of the goal, the shot mostly goes for the other.
    const x=between(-8,8),y=own(between(17,24)),hy=y+between(6,7.6),half=random()<.5?-1:1,covers=half*between(.4,1.7)
    const at=random()<.12?covers:-half*between(1.9,3.3),hx=x+(covers-x)*(hy-y)/(HOME53-y)
    restage(s,()=>{
      set(s.hero,hx,hy)
      Object.assign(s.ball,{x,y,z:.11,vx:0,vy:0,vz:0})
      set(a,x-.5*side,y-3.1);set(b,x+side*between(7,10),y-1);set(c,-side*between(6,9),y+4)
      set(m,-side*between(6,9),hy+1.5);set(n,side*between(7,10),hy+.6)
    })
    Object.assign(s.guard53,{shot:{x:at,speed:21.5,rise:between(.6,3)},from:{x,y},y0:hy})
    s.last=a
    s.message='Zablokuj strzał'
    s.hint31='Przesuń palcem w stronę, w którą leci strzał'
    s.intro='Rywal składa się do strzału z '+Math.round(Math.hypot(x,HOME53-y))+' metrów. Jesteś ostatni przed bramkarzem!'
  }else{
    const mark=kind==='mark',lane=mark?own(between(8,13)):own(between(26,42)),px=-side*(mark?between(16,22):between(9,14)),rx=side*(mark?between(0,3):between(7,11))
    const slope=mark?0:between(-3,3),speed=mark?between(11,14):between(8.5,12)
    restage(s,()=>{
      // The passer, the man the ball is meant for, and one more runner.
      set(b,px,lane-(mark?between(2,6):0));set(a,rx,lane-.3+slope);set(c,side*between(9,14),lane-between(5,9))
      set(s.hero,mark?rx-side*between(-.4,1):between(-2,2),lane+(mark?between(1,1.8):between(3.2,4.6))+slope*.5)
      const dx=a.x-b.x,dy=a.y-b.y,d=Math.hypot(dx,dy)
      Object.assign(s.ball,{x:b.x+dx/d,y:b.y+dy/d,z:.11,vx:dx/d*speed,vy:dy/d*speed,vz:0})
      set(m,-side*between(7,12),lane+(mark?2:between(7,10)));set(n,side*between(8,13),lane+(mark?1:between(7,10)))
    })
    s.last=b
    s.message=mark?'Pilnuj napastnika':'Przechwyć podanie'
    s.hint31='Przesuń palcem w kierunku biegu'
    s.intro=mark?'Rywal dogrywa wzdłuż bramki. Wejdź przed napastnika!':'Rywale rozgrywają piłkę na naszej połowie. Czytaj podanie!'
  }
  spread(s)
  return s
}
