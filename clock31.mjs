// Match clock. One tick is one minute of play, stoppage time included:
// 1..45, 45+1..45+first, 46..90, 90+1..90+second.
function noise(seed,n){
  let v=(seed+Math.imul(n,0x9e3779b9))>>>0
  v=Math.imul(v^(v>>>16),0x7feb352d);v=Math.imul(v^(v>>>15),0x846ca68b)
  return ((v^(v>>>16))>>>0)/4294967296
}
export function clock31(seed){
  return {first:1+Math.floor(noise(seed,311)*4.4),second:2+Math.floor(noise(seed,312)**1.4*6.6)}
}
export const noClock31={first:0,second:0}
// `extra` is the length of extra time in a knockout tie (v47), 91..120.
export function at31(tick,{first,second,extra=0}=noClock31){
  if(tick<=45)return {minute:tick,added:0}
  if(tick<=45+first)return {minute:45,added:tick-45}
  if(tick<=90+first)return {minute:tick-first,added:0}
  if(extra&&tick>90+first+second)return {minute:Math.min(90+extra,tick-first-second),added:0}
  return {minute:90,added:Math.min(Math.max(1,second),tick-90-first)}
}
export function tick31(minute,added=0,{first,second,extra=0}=noClock31){
  if(extra&&minute>90)return minute+first+second
  return minute>45?minute+first+added:minute+added
}
export function end31({first,second,extra=0}=noClock31){return 90+first+second+extra}
export function label31({minute,added}){return (minute||1)+(added?'+'+added:'')+'′'}
// How likely a highlight is in a given minute. Football opens up late, a side
// that trails throws everything forward, a side that is safe slows down.
function weight(tick,clock,lead){
  const {minute,added}=at31(tick,clock)
  let w=minute<=8?.8:minute<=35?1:minute<=45?1.1:minute<=52?.95:minute<=68?1.03:minute<=80?1.12:added?.95:1.22
  if(minute>=60)w*=lead<0?1.45:lead===0?1.15:lead===1?1.05:.62
  else if(lead<0)w*=1.12
  return w
}
// Next highlight after `from` when `left` highlights remain: the earliest of
// `left` random moments. Every match, and every score, gives another rhythm.
export function next31(random,from,left,score,clock){
  const end=end31(clock),last=Math.max(from+1,end-(left-1)),lead=score[0]-score[1]
  const start=Math.min(last,from+(left<=(end-from)/3?2:1))
  let total=0,found=last
  const weights=[]
  for(let t=start;t<=last;t++){const w=weight(t,clock,lead);weights.push(w);total+=w}
  let target=total*(1-(1-random())**(1/Math.max(1,left)))
  for(let i=0;i<weights.length;i++){target-=weights[i];if(target<0){found=start+i;break}}
  // A starter always touches the ball well before half-time.
  return from===0&&left>3&&found>38?14+Math.floor(random()*25):found
}
