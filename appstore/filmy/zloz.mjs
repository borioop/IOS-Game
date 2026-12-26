// Puts the recorded moments together: a title, two or three moments, the last one with its replay
// and a card with the name of the game. SOLO=1 makes one clean moment of each day, without a title. node appstore/filmy/zloz.mjs <plan.json> <clips> <cards> <out> [worker] [workers]
import {readFileSync,existsSync,mkdirSync,renameSync} from 'node:fs'
import {join} from 'node:path'
import {spawnSync} from 'node:child_process'
const [plan,clips,cards,out,me=0,all=1]=process.argv.slice(2),F=60,CUT=16
mkdirSync(out,{recursive:true})
const sec=n=>(n/F).toFixed(4)
const solo=!!process.env.SOLO,list=JSON.parse(readFileSync(plan)).map(d=>solo?{...d,clips:d.clips.slice(-1)}:d)
for(const [i,d] of list.entries()){
 const name=(solo?'s':'')+String(d.day).padStart(2,'0')+'-'+d.id,to=join(out,name+'.mp4');if(i%all!==Number(me)||existsSync(to))continue
 if(!d.clips.every(m=>existsSync(join(clips,m.id+'.json'))))continue
 const parts=d.clips.map((m,k)=>{const j=JSON.parse(readFileSync(join(clips,m.id+'.json'))),last=k===d.clips.length-1
  // The first film frame shows the title, the next moments start with the finger on the screen.
  return {id:m.id,from:k?14:0,to:last?j.marks.end-4:Math.min(j.marks.replay-4,j.marks.net+140),touch:j.marks.touch}})
 const END=150,args=[],f=[];let at=0
 for(const p of parts){args.push('-i',join(clips,p.id+'.mp4'));p.at=at;at+=p.to-p.from}
 const n=parts.length,cuts=[...parts.slice(1).map(p=>p.at),at]
 // A card is shown for exactly so many frames, from the frame where it belongs.
 const card=(name,frames)=>{args.push('-loop','1','-framerate','60','-t',sec(frames),'-i',join(cards,name+'.png'));return args.filter(a=>a==='-i').length-1}
 const end=card('end',END),title=solo?0:card('t-'+d.id,96),tags=solo?[]:parts.map(p=>card('n-'+p.id,p.to-p.touch-8)),bands=cuts.map(()=>card('cut',CUT+1))
 const late=(k,frame,out)=>f.push(`[${k}:v]format=yuva420p,setpts=PTS-STARTPTS+${sec(frame)}/TB[${out}]`)
 parts.forEach((p,k)=>{
  f.push(`[${k}:v]trim=start_frame=${p.from}:end_frame=${p.to},setpts=PTS-STARTPTS,format=yuv420p[v${k}]`)
  const len=(p.to-p.from)/F;f.push(`[${k}:a]atrim=start=${sec(p.from)}:end=${sec(p.to)},asetpts=PTS-STARTPTS,afade=t=in:d=0.06,afade=t=out:st=${(len-.22).toFixed(3)}:d=0.22,aformat=sample_rates=48000:channel_layouts=stereo[a${k}]`)
 })
 f.push(`[${end}:v]format=yuv420p,setpts=PTS-STARTPTS[ve]`,`anullsrc=r=48000:cl=stereo,atrim=end=${sec(END)}[ae]`)
 f.push(parts.map((_,k)=>`[v${k}][a${k}]`).join('')+`[ve][ae]concat=n=${n+1}:v=1:a=1[w0][a]`)
 let w=0;const over=(img,x,y)=>{f.push(`[w${w}][${img}]overlay=x='${x}':y=${y}:eof_action=pass:format=auto[w${++w}]`)}
 if(!solo){late(title,0,'title');over('title','if(gt(n,84),-1200*pow((n-84)/12,3),0)',440)}
 // The number of the moment comes in once the ball is in the air.
 if(!solo)parts.forEach((p,k)=>{const from=p.at+p.touch-p.from+8;late(tags[k],from,'tag'+k);over('tag'+k,`if(lt(n,${from+12}),-520*pow(1-(n-${from})/12,3),0)`,220)})
 cuts.forEach((c,k)=>{const from=c-CUT/2;late(bands[k],from,'band'+k);over('band'+k,`1080-(n-${from})/${CUT}*3280`,0)})
 f.push(`[w${w}]trim=end_frame=${at+END},format=yuv420p[video]`,`[a]loudnorm=I=-13.5:TP=-1.2:LRA=11,aresample=48000[sound]`)
 const tmp=to.replace('.mp4','.part.mp4')
 const r=spawnSync('ffmpeg',['-v','error','-y',...args,'-filter_complex',f.join(';'),'-map','[video]','-map','[sound]','-r','60','-c:v','libx264','-preset',process.env.PRESET||'medium','-crf',process.env.CRF||'22','-maxrate','7500k','-bufsize','15M','-pix_fmt','yuv420p','-profile:v','high','-c:a','aac','-b:a','192k','-movflags','+faststart',tmp],{encoding:'utf8'})
 if(r.status){console.log('BŁĄD',name,r.stderr.slice(0,600));continue}
 renameSync(tmp,to);console.log('ok',name,((at+END)/F).toFixed(1)+' s')
}
