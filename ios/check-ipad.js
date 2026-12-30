// The same as check.js, on an iPad: do the pages use the width of the screen?
const wait=ms=>new Promise(r=>setTimeout(r,ms))
const until=async(what,test)=>{for(let i=0;i<200;i++){const v=test();if(v)return v;await wait(100)}throw Error('Brak: '+what)}
const click=async id=>(await until(id,()=>document.querySelector('[data-id="'+id+'"]'))).click()
const out={width:innerWidth,height:innerHeight,screen:[screen.width,screen.height]}
if(innerWidth<700)throw Error('Nie iPad: '+innerWidth)
await click('settings');await click('demo')
for(const page of ['club','train','shop','profile']){
  await click(page);await wait(500)
  if(document.documentElement.scrollWidth>innerWidth)throw Error('Szerokość: '+page+' '+document.documentElement.scrollWidth)
  out[page]=new Set([...document.querySelectorAll('main>section>*,.part33>*')].map(e=>Math.round(e.getBoundingClientRect().left/40))).size
}
// An overloaded simulator may not hand a picture back in time: until() asks again.
const painted=c=>{let d;try{d=c.width&&c.getContext('2d').getImageData(0,0,c.width,c.height).data}catch{}let n=0;if(d)for(let i=3;i<d.length;i+=40)n+=d[i]>200;return n}
out.studio=(await until('postać w Profilu',()=>{const l=[...document.querySelectorAll('.studio88 canvas')];return l.length>1&&l.every(c=>painted(c)>40)&&l})).length
if(!(out.profile>1&&out.train>1))throw Error('Kolumny: '+JSON.stringify(out))
return JSON.stringify(out)
