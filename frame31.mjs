// What the match camera shows. The view draws with it, the highlight
// catalogue uses it to keep the last defender on the screen.
const clamp=(x,a,b)=>Math.max(a,Math.min(b,x))

// Frame a finish around both posts and the ball. Leave passing lanes open
// when a forward runner is inside the original attacking view.
export function shotFrame(state,w,span){
  const b=state.ball
  if(state.passOnly||state.restart==='corner'||state.phase==='run'||state.kind==='pass'||state.kind==='incoming')return {gain:1,depth:22}
  const distance=Math.hypot(b.x,b.y)
  const near=clamp((29-distance)/21,0,1)
  const targets=state.shotOnly||state.penalty?[]:(state.mates||[]).filter(p=>
    p!==state.hero&&!p.gk&&p.y<=b.y+3&&Math.abs(p.x-b.x)<15&&Math.abs(p.x)<14)
  const solo=targets.length?0:1
  const factor=clamp((33-distance)/10,0,1)*clamp((15-Math.abs(b.x))/8,0,1)
  const gain=1+factor*(.12+.32*near+solo*(.38+.53*near))
  const reach=Math.max(0,...targets.filter(p=>!p.extra).map(p=>Math.abs(p.x-b.x*.15)/(1-.012*clamp(p.y,0,30))))
  const fit=Math.min(w/(10+Math.abs(b.x)),span/8,(w/2-18)/Math.max(1,reach))
  const base=clamp(Math.min(w/31,span/14),8,42)
  return {gain:Math.min(gain,Math.max(1,fit/base)),depth:22-factor*near*(4+solo*6)}
}
export function layout31(w,h){
  const edge=Math.round(clamp(h*.17,76,176))
  const top=edge+clamp(h*.072,30,78)+Math.min(50,w*.032)
  return {edge,top,span:Math.max(96,h-top-(h<520?85:132))}
}
// Where the camera wants to be for this state. The view eases towards it.
export function camera31(state,w,h){
  const {hero,ball:b}=state,{span}=layout31(w,h)
  // Passing stages: a high, flatter broadcast view (weaker perspective) so most
  // of the pitch and both teams fit, with the centre circle reading as a circle.
  const pass=!!state.passOnly
  const frame=shotFrame(state,w,span)
  // The flag and far post share a nearly orthographic camera. Match the
  // pitch's two scales instead of projecting 22 m across a whole tall phone.
  const corner=state.restart==='corner'||state.fromCorner
  const wing=corner?clamp((Math.abs(b.x)-6)/23,0,1):0
  const tilt=pass?.006:.012-.009*wing
  let offset=clamp(b.y-25,0,80),depth=clamp(Math.max(hero.y,b.y)-offset+2,frame.depth,32)+clamp((offset-55)/14,0,1)*11
  const zoom=pass?clamp(Math.min(w/44.5,span/27),5.6,30):clamp(Math.min(w/31,span/14),8,42)*frame.gain
  if(pass){
    const ratio=.8,ahead=span*.66/(ratio*zoom)
    offset=clamp(b.y-ahead,0,80)
    const k=ratio*zoom*(1-tilt*(b.y-offset))/span
    depth=1/(k+tilt)
  }
  // v53: work in front of our own goal shows that goal, still and whole.
  const guard=!pass&&state.guard53&&state.guard53.kind!=='cut'?state.guard53:null
  if(guard){
    offset=clamp(Math.min(guard.from?.y??b.y,hero.y)-(guard.shot?13:15),0,80)
    depth=107-offset
  }
  // Near a corner flag (either side) the camera widens towards the goal.
  // Signed: negative on the left, positive on the right.
  if(wing){
    const framed=span/(Math.min(w/49,span/14)*.92+span*tilt)
    depth+=(framed-depth)*wing
  }
  const wide=pass?0:Math.sign(b.x)*clamp((Math.abs(b.x)-8)/25,0,1)*clamp(1-offset/8,0,1)
  // v33: a passing stage is framed around the ball and the partners who offer
  // themselves. Once the ball is on its way the picture travels with it.
  const eye=pass&&state.look33!=null?(state.phase==='aim'?state.look33:b.x*.75+state.look33*.25):null
  return {offset,depth,zoom,look:clamp(guard?.shot?b.x*.35+hero.x*.45:b.x,-26,26),wide,tilt,wing,...(eye==null?{}:{eye})}
}
// Ground projection of one camera position.
export function lens31({offset,depth,zoom:baseZoom,look,wide,tilt,eye},b,w,h,wing=0){
  const {top,span}=layout31(w,h)
  const magnify=y=>1/(1-clamp(y-offset,-90,.576/tilt)*tilt)
  const spread=Math.abs(wide)
  const zoom=(1-spread)*baseZoom+spread*Math.min(w/49,span/14)
  const safe=(w*.5-18)/(magnify(b.y)*zoom)
  const pan=eye!=null?clamp(eye,b.x-safe,b.x+safe):(14-wing)*wide+(1-spread)*Math.sign(look)*Math.max(Math.min(Math.abs(look),12)*.15,Math.abs(look)-safe)
  const ground=(x,y)=>[w/2+(x-pan)*zoom*magnify(y),top+span*(y-offset)*magnify(y)*(1/depth-tilt)]
  return {magnify,zoom,pan,ground}
}
// Is a player fully on the screen of a phone when the highlight opens?
export function onScreen31(state,w=390,h=844){
  const camera=camera31(state,w,h),{ground,zoom,magnify}=lens31(camera,state.ball,w,h,camera.wing)
  const {edge}=layout31(w,h)
  return (p,margin=.8)=>{
    const [x,y]=ground(p.x,p.y),m=margin*zoom*magnify(p.y)
    return x>=m&&x<=w-m&&y>=edge-4&&y<=h-90
  }
}
// The deepest rival sets the offside line. He must be on the screen, or a
// partner looks offside when he is not. A hidden full-back steps up to the
// last defender in the picture; a lone hidden one comes inside.
export function holdLine31(s){
  const seen=onScreen31(s)
  for(let k=0;k<6;k++){
    const deep=s.defenders.filter(p=>p.y<s.ball.y+.3).sort((a,b)=>a.y-b.y)
    if(!deep.length||seen(deep[0]))return s
    const anchor=deep.find(p=>seen(p))
    if(anchor){
      for(const p of deep)if(p.y<anchor.y+.3&&!seen(p))p.y=anchor.y+.35+(p.number%3)*.3
    }else{
      const p=deep[0],others=s.players.filter(q=>q!==p)
      const middle=s.ball.x*.6
      for(let i=0;i<60&&(!seen(p,1.2)||others.some(q=>Math.hypot(p.x-q.x,p.y-q.y)<1.7));i++)p.x+=Math.sign(middle-p.x||1)*.5
    }
  }
  return s
}
