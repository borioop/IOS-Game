// v65: on a tablet the cards of a page stand in columns that end on one line.
// A phone never gets here: every card stays where it was.
export const gap65=14
// Shares cards between n columns so that the longest is as short as it can be.
// Close calls go to the order of the page.
export function split65(heights,n,gap=gap65){
  const k=heights.length,load=Array(n).fill(0),now=[],start=heights.map((h,i)=>{let j=0;for(let c=1;c<n;c++)if(load[c]<load[j])j=c;load[j]+=h+gap;return j})
  const cost=at=>{const sum=Array(n).fill(0);let jump=0;at.forEach((c,i)=>{sum[c]+=heights[i]+gap;if(i&&c<at[i-1])jump++});return Math.max(...sum)+jump*6}
  let best=start,low=cost(start)
  if(n**k>7000)return best
  const step=i=>{
    if(i===k){const c=cost(now);if(c<low-.5){low=c;best=[...now]}return}
    const used=Math.max(-1,...now.slice(0,i))
    for(let c=0;c<Math.min(n,used+2);c++){now[i]=c;step(i+1)}
  }
  step(0)
  return best
}
// How much of the columns would stay empty.
export const waste65=(heights,at,n,gap=gap65)=>{const sum=Array(n).fill(0);at.forEach((c,i)=>sum[c]+=heights[i]+gap);const top=Math.max(...sum);return 1-sum.reduce((a,b)=>a+b,0)/(top*n)}
const order=new WeakMap()
// The cards of a box in the order of the page, whether they stand in columns or not.
export const kids65=box=>Array.from(box.children).flatMap(e=>e.classList.contains('cols65')?Array.from(e.children).flatMap(c=>Array.from(c.children)).sort((a,b)=>order.get(a)-order.get(b)):[e])
export const parent65=e=>e.parentElement?.classList.contains('col65')?e.parentElement.parentElement.parentElement:e.parentElement
export const wide65=matchMedia('(min-width:700px) and (min-height:560px)')
const half65=matchMedia('(min-width:900px) and (min-height:560px) and (orientation:landscape)')
const boxes='.part33,.life37,main[data-page=settings]>section,main[data-page=awards]>section,main[data-page=contract]>section,main.afterMatch>section'
export function columns65(root){
  for(const w of root.querySelectorAll('.cols65'))w.replaceWith(...kids65({children:[w]}))
  for(const e of root.querySelectorAll('.grow65'))e.classList.remove('grow65')
  // The coach's words stand over the choices when the match has two halves.
  const poster=root.querySelector('.poster361'),brief=poster?.parentElement.querySelector('.brief43')
  if(brief){
    if(wide65.matches&&half65.matches){if(poster.contains(brief)){brief.before(document.createElement('wbr'));poster.after(brief)}}
    else poster.querySelector(':scope wbr')?.replaceWith(brief)
  }
  if(!wide65.matches)return
  for(const box of root.ownerDocument.querySelectorAll(boxes)){
    if(box.querySelector(':scope>.decision,:scope>.poster361,:scope>form,:scope>.scene52'))continue
    const kids=Array.from(box.children).filter(e=>e.tagName!=='ASIDE'),wide=e=>getComputedStyle(e).columnSpan==='all',runs=[]
    let run=null
    const close=()=>{if(run)runs.push(run);run=null}
    for(let i=0;i<kids.length;i++){
      const e=kids[i]
      if(e.matches('.sub33')){
        // A heading with one card under it travels with the card.
        const next=kids[i+1],after=kids[i+2]
        if(next&&!wide(next)&&(!after||wide(after)||after.matches('.sub33'))){(run??=[]).push([e,next]);i++;continue}
      }
      if(e.matches('h4')&&kids[i+1]){(run??=[]).push([e,kids[++i]]);continue}
      // An explanation belongs to the card above it.
      if(e.matches('.guide,.tags37,.lonely37,.row')){if(run)run.at(-1).push(e);continue}
      if(wide(e))close();else (run??=[]).push([e])
    }
    if(run)runs.push(run)
    const most=box.clientWidth>=900?3:2
    for(let cards of runs){
      if(cards.length<2)continue
      const frame=document.createElement('div');frame.className='cols65'
      cards[0][0].before(frame)
      const fit=list=>{
        let pick=null
        for(let n=Math.min(most,list.length);n>1;n--){
          frame.style.setProperty('--cols',n);frame.replaceChildren(...list.map(c=>{const d=document.createElement('div');d.className='col65';d.append(...c);return d}))
          frame.classList.add('trial65')
          const heights=Array.from(frame.children,d=>d.getBoundingClientRect().height),at=split65(heights,n),lost=waste65(heights,at,n)
          if(!pick||lost<pick.lost-.08)pick={n,at,lost}
        }
        return pick
      }
      let pick=fit(cards)
      // A card left over at the end goes across the page instead of leaving a hole.
      if(cards.length>2&&pick.lost>.15){
        const rest=cards.slice(0,-1),last=cards.at(-1),other=fit(rest)
        if(other.lost<pick.lost-.08){pick=other;cards=rest;frame.after(...last)}
      }
      frame.classList.remove('trial65');frame.style.setProperty('--cols',pick.n)
      const cols=Array.from({length:pick.n},()=>{const d=document.createElement('div');d.className='col65';return d})
      cards.forEach((c,i)=>{c.forEach((e,k)=>order.set(e,i+k/10));cols[pick.at[i]].append(...c)})
      frame.replaceChildren(...cols)
      // The biggest card of a shorter column takes up what is left.
      for(const col of cols){
        const list=Array.from(col.children).filter(e=>!e.matches('.sub33,.guide,p,h3,h4,.row')&&!(e.tagName==='BUTTON'&&e.offsetHeight<70))
        list.sort((a,b)=>b.offsetHeight-a.offsetHeight)[0]?.classList.add('grow65')
      }
    }
  }
}
