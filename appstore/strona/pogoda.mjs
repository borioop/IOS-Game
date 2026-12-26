// The small films of goals in different weather on the web page, cut from ../filmy/nagraj.cjs:
// node appstore/strona/pogoda.mjs <folder en> <folder pl> [name-language regexp] → docs/film/p-*
import {readFileSync,existsSync} from 'node:fs'
import {spawnSync} from 'node:child_process'
const [en,pl,only0]=process.argv.slice(2),only=only0&&new RegExp(only0),out=new URL('../../docs/film/',import.meta.url).pathname
const list={wies:'09-1',slonce:'02-3',ulewa:'31-3',snieg:'06-3',mgla:'22-3',zachod:'19-1',noc:'11-2'}
for(const [lang,dir] of [['en',en],['pl',pl]])for(const [name,id] of Object.entries(list)){
 const src=dir+'/'+id+'.mp4';if(only&&!only.test(name+'-'+lang))continue;if(!existsSync(dir+'/'+id+'.json')){console.log('brak',lang,name);continue}
 const {marks}=JSON.parse(readFileSync(dir+'/'+id+'.json')),from=22,to=Math.min(marks.replay-4,marks.net+118),to2=out+'p-'+name+'-'+lang
 const run=a=>{const r=spawnSync('ffmpeg',['-v','error','-y',...a],{encoding:'utf8'});if(r.status)throw Error(r.stderr.slice(0,400))}
 run(['-i',src,'-vf',`trim=start_frame=${from}:end_frame=${to},setpts=PTS-STARTPTS,scale=540:960:flags=lanczos`,'-an','-c:v','libx264','-preset','medium','-crf','29','-maxrate','900k','-bufsize','1800k','-profile:v','high','-pix_fmt','yuv420p','-movflags','+faststart',to2+'.mp4'])
 run(['-i',src,'-vf',`trim=start_frame=${from},scale=540:960:flags=lanczos`,'-frames:v','1','-c:v','libwebp','-quality','74',to2+'.webp'])
 console.log('ok',lang,name,((to-from)/60).toFixed(1)+' s')
}
