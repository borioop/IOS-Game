// The careers of the store pictures. The game's own career.mjs (appstore/galeria) lets nobody choose the club or the
// country of the hero, and gra/ is read only: so its star() is taken from there as it is, with two more arguments.
//   star(name,rounds,start,seasons,homes,nationality)   homes = the clubs he may sign for, first come first served
//   nationality = his country (nations of the game: 0 Poland, 1 England … 25 the Netherlands, 49 Turkey, 55 Brazil); a country without a league starts in England
import {readFileSync,writeFileSync,mkdirSync} from 'node:fs'
import {join,dirname} from 'node:path'
import {fileURLToPath,pathToFileURL} from 'node:url'
const here=dirname(fileURLToPath(import.meta.url)),GRA=join(here,'gra'),dir=join(here,'robocze','kariera');mkdirSync(dir,{recursive:true})
const url=f=>pathToFileURL(join(GRA,f)).href,swap=(t,list)=>{for(const [a,b] of list){if(!t.includes(a))throw Error('kariera.mjs: not in the game: '+a);t=t.replace(a,b)}return t}
const make=(from,to,list)=>{let t=swap(readFileSync(join(GRA,from),'utf8'),list).replace(/from '((?:\.\.?\/)+)([^']+)'/g,(m,up,f)=>`from '${f==='bot35.mjs'?'./bot35-'+process.pid+'.mjs':url(f)}'`);writeFileSync(join(dir,to),t);return import(pathToFileURL(join(dir,to)).href)}
await make('bot35.mjs','bot35-'+process.pid+'.mjs',[['seasons,start=1){','seasons,start=1,nation35=0){'],['trial:4,nationality:0}','trial:4,nationality:nation35,origin:nation35<6?nation35:1}']])
export const {star,spell,young}=await make('appstore/galeria/career.mjs','career-'+process.pid+'.mjs',[
 ['start=4,seasons=3){','start=4,seasons=3,own=[],nation35=0){'],['career35(players35.great,seasons,start)','career35(players35.great,seasons,start,nation35)'],['offer.id=homes.find(','offer.id=[...own,...homes].find(']])
