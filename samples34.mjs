// v34: where the bytes of a sound come from. The single-file build carries every
// take as base64 text. In the app a take is a path and the file is read when needed.
const files=new Map()
const isFile=take=>take.startsWith('./')
export function request34(take){
 if(!isFile(take)||files.has(take))return
 files.set(take,null)
 fetch(take).then(r=>r.ok?r.arrayBuffer():Promise.reject(Error(r.status)))
   .then(b=>files.set(take,new Uint8Array(b)),e=>console.warn('Brak dźwięku',take,e))
}
// Undefined while the file is on its way. The bytes are handed over once:
// the caller keeps the decoded sound, nothing keeps the file.
export function bytes34(take){
 if(!isFile(take)){
   const raw=atob(take),out=new Uint8Array(raw.length)
   for(let i=0;i<out.length;i++)out[i]=raw.charCodeAt(i)
   return out
 }
 request34(take)
 const bytes=files.get(take)
 if(!bytes)return
 files.delete(take)
 return bytes
}
// 16-bit samples at 24 kHz, channels interleaved.
export function pcm34(audio,take,channels=1){
 const bytes=bytes34(take)
 if(!bytes)return
 const from=new Int16Array(bytes.buffer),buf=audio.createBuffer(channels,from.length/channels,24000)
 for(let ch=0;ch<channels;ch++){
   const to=buf.getChannelData(ch)
   for(let j=0,i=ch;j<to.length;j++,i+=channels)to[j]=from[i]/32768
 }
 return buf
}
