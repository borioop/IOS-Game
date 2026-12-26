// Movement of one-touch-game.pl. The page is complete without this file.
const still=matchMedia('(prefers-reduced-motion:reduce)').matches,$=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)],clamp=v=>Math.max(0,Math.min(1,v))

// The bar at the top gets its button once the big one has left the screen.
const bar=$('.bar'),first=$('.hero .act')
if(first)new IntersectionObserver(([e])=>bar.classList.toggle('on',!e.isIntersecting&&e.boundingClientRect.top<innerHeight/2)).observe(first);else bar.classList.add('on')
// The button in the bar opens the shop of this phone.
const shop=$('a.go.small');if(shop?.dataset.google&&/Android/i.test(navigator.userAgent))shop.href=shop.dataset.google
const paint=()=>bar.classList.toggle('bg',scrollY>24);addEventListener('scroll',paint,{passive:true});paint()

// Films load when they come close and play only while they are seen.
const films=new IntersectionObserver(list=>{for(const {target:v,isIntersecting:on} of list){
 if(on&&!v.src&&v.offsetWidth)v.src=v.dataset.film
 if(on&&v.src&&!still)v.play().catch(()=>v.controls=true);else if(!on&&v.src)v.pause()
 if(on&&still)v.controls=true
}},{rootMargin:'120px'})
$$('video').forEach(v=>films.observe(v))

// Three steps, each lit while the film shows it.
const steps=$('.steps'),film=$('.play video')
if(steps&&film){
 const at=steps.dataset.marks.split(',').map(Number),rows=[...steps.children],show=()=>{const t=film.currentTime;rows.forEach((li,i)=>{const k=clamp((t-at[i])/(at[i+1]-at[i]));li.classList.toggle('on',t>=at[i]&&(t<at[i+1]||i===2));li.style.setProperty('--k',k)})}
 let run=0;const loop=()=>{show();run=film.paused?0:requestAnimationFrame(loop)}
 film.addEventListener('play',()=>{if(!run)loop()});if(still)rows.forEach(li=>li.classList.add('on'));else show()
}

// One career in one scroll: every scene cuts in on the slant.
const road=$('.road'),stage=$('.stage'),scenes=$$('.scene')
if(road&&!still){
 let seen=false,now=0,run=0
 const draw=()=>{
  const r=road.getBoundingClientRect(),long=r.height-stage.offsetHeight,goal=clamp(-r.top/long)*(scenes.length-1)*1.06
  now+=(goal-now)*.22;if(Math.abs(goal-now)<.0006)now=goal
  scenes.forEach((s,i)=>{if(!i)return s.classList.toggle('gone',now>=1.02);const p=clamp((now-(i-1)-.18)/.82);s.style.setProperty('--p',p*p*(3-2*p));s.classList.toggle('gone',p===0||now>=i+1.02)})
  run=seen||now!==goal?requestAnimationFrame(draw):0
 }
 new IntersectionObserver(([e])=>{seen=e.isIntersecting;if(seen&&!run)draw()}).observe(road)
}

// Wide screens turn a rail with buttons, phones with a finger.
$$('.rail').forEach(r=>{
 const box=document.createElement('div');box.className='turn';box.setAttribute('aria-hidden','true')
 for(const d of [-1,1]){const b=document.createElement('button');b.type='button';b.tabIndex=-1;b.textContent=d<0?'←':'→';b.onclick=()=>r.scrollBy({left:d*(r.firstElementChild.offsetWidth+28)*2,behavior:still?'instant':'smooth'});box.append(b)}
 r.after(box)
})

// What comes into view.
if(!still){
 const look=new IntersectionObserver(list=>{for(const e of list)if(e.isIntersecting){e.target.classList.add('in-view');look.unobserve(e.target)}},{rootMargin:'0px 0px -12% 0px'})
 $$('.play h2,.play .say>p,.play .phone,.choice .say>*,.ask,.goals .say>*,.life .say>*,.rail,.last .say>*').forEach(e=>{if(e.getBoundingClientRect().top>innerHeight*.9){e.classList.add('rise');look.observe(e)}})
}
