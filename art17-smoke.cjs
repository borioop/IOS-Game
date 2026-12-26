const {chromium}=require('./polish67.cjs')
const assert=require('node:assert/strict')
;(async()=>{
 const b=await chromium.launch({executablePath:'/usr/bin/chromium'})
 try{
 const p=await b.newPage({locale:'pl-PL'})
 const {panorama}=await import('./panorama.mjs')
 const css=require('fs').readFileSync('career.html','utf8').split('<style>')[1].split('</style>')[0]
 await p.setContent('<style>'+css+'</style><main><section>'+Array.from({length:72},(_,i)=>panorama(i,'Test','A','major')).join('')+'</section></main>')
 for(const width of [320,390,510]){
  await p.setViewportSize({width,height:844})
  const result=await p.evaluate(async()=>{
    const ratios=new Map()
    for(const strip of document.querySelectorAll('.strip')){
     const style=getComputedStyle(strip),bank=strip.classList[1]
     if(!ratios.has(bank)){
      const img=new Image()
      img.src=style.backgroundImage.slice(5,-2)
      await img.decode()
      ratios.set(bank,img.width/img.height)
     }
     const [w,h]=style.backgroundSize.split(' ').map(parseFloat)
     const actual=w*parseFloat(style.width)/(h*parseFloat(style.height))
     if(Math.abs(actual/ratios.get(bank)-1)>.01)return [bank,actual]
    }
    return document.querySelectorAll('.strip').length
  })
  assert.equal(result,72)
 }
 }finally{await b.close()}
})()
