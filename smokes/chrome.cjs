// Preloaded by the browser checks. Large inline pages otherwise cross the Chromium
// debugging channel as a single base64 message (>100 MiB for career.html).
// Stream the exact bytes over loopback instead. Playwright keeps the original
// URL, origin, query and storage. No changes to the game or its offline assets.
const {chromium}=require('playwright'),launch=chromium.launch.bind(chromium)
const {createServer}=require('node:http'),{createReadStream}=require('node:fs')
const {resolve}=require('node:path'),{randomUUID}=require('node:crypto')
const career=resolve('career.html')
chromium.launch=async o=>{
 const b=await launch({...o,executablePath:process.env.CHROMIUM||undefined})
 const pending=new Map(),wired=new WeakSet()
 const server=createServer((req,res)=>{
  const data=pending.get(req.url)
  if(!data){res.writeHead(404);res.end();return}
  pending.delete(req.url)
  res.writeHead(200,{'Content-Type':'text/html; charset=utf-8','Cache-Control':'no-store'})
  if(data.body!=null)res.end(data.body)
  else {
   const stream=createReadStream(career)
   res.on('close',()=>stream.destroy())
   stream.on('error',e=>res.destroy(e)).pipe(res)
  }
 })
 await new Promise((ok,fail)=>server.once('error',fail).listen(0,'127.0.0.1',ok))
 server.unref()
 b.once('disconnected',()=>{pending.clear();server.close();server.closeAllConnections()})
 const wire=p=>{
  if(wired.has(p))return p
  wired.add(p)
  p.setDefaultNavigationTimeout(90000)
  const route=p.route.bind(p)
  p.route=(url,handle,options)=>route(url,(r,req)=>{
   const send=r.fulfill.bind(r)
   r.fulfill=data=>{
    if(req.method()!=='GET'||!req.url().startsWith('http://game.test/')||
       Object.keys(data).some(k=>!['path','body','contentType'].includes(k))||
       !(data.path&&resolve(data.path)===career||data.contentType==='text/html'&&data.body?.length>50e6))
     return send(data)
    const key='/'+randomUUID()
    pending.set(key,data)
    setTimeout(()=>pending.delete(key),90000).unref()
    return r.continue({url:'http://127.0.0.1:'+server.address().port+key})
   }
   return handle(r,req)
  },options)
  return p
 }
 const context=b.newContext.bind(b),page=b.newPage.bind(b)
 b.newContext=async o=>{const x=wire(await context(o));x.on('page',wire);return x}
 b.newPage=async o=>wire(await page(o))
 return b
}
