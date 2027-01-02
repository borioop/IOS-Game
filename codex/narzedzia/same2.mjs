// node same2.mjs <dir> <stage> <origin> <seed> <seasons>: a fingerprint of a career played by the bot.
import {createHash} from 'node:crypto'
const [dir,stage,origin,seed,seasons]=process.argv.slice(2)
globalThis.LANDS90=+stage
const {load,play}=await import(dir+'/bot90.mjs'),g=await load(dir)
const {c}=play(g,{seed:+seed,origin:+origin,nationality:3,seasons:+seasons})
let size='';try{const s=await import(dir+'/save90.mjs');size=s.write90(c).length}catch(e){size=e.message.slice(0,60)}
if(process.env.OUT)(await import("node:fs")).writeFileSync(process.env.OUT,JSON.stringify(c))
console.log(createHash('sha1').update(JSON.stringify(c)).digest('hex').slice(0,12),c.world.divisions.length,JSON.stringify(c).length,'stored',size)
