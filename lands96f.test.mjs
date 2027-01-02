// Stage 3, phase D: the save with the leagues of two more continents still fits the clouds.
// iCloud holds 960 000 bytes for three careers and the gallery together (ios/Cloud.swift, LZMA of
// the small text of save90); Google takes 2 900 000 for one career (Play.kt, gzip of the same text).
// The phone itself keeps the plain text in a file, without a limit.
// node --test lands96f.test.mjs
import test from 'node:test'
import assert from 'node:assert/strict'
import {gzipSync} from 'node:zlib'
import {load,play} from './bot90.mjs'
import {leagues} from './lands90.mjs'
import {tools40} from './world.mjs'
const country=tools40.country
import {write90,read90,disk90,short90} from './save90.mjs'
const here=new URL('.',import.meta.url).pathname,g=await load(here)
// Measured with xz -6 on these very careers: LZMA is 0.835 to 0.845 of gzip.
const lzma=.85,icloud=960000,google=2900000
test('v96: ten seasons in Brazil, at the heaviest moment of each season, fit the clouds',()=>{
 const peak={};let n=0,last=null
 const {c}=play(g,{seed:7,origin:18,nationality:3,seasons:10,style:'stay'},(name,c)=>{
  if(![1,3,6,10].includes(c.season)||n++%6)return
  const small=write90(c),z=gzipSync(small).length
  if(z>(peak[c.season]?.[0]||0))peak[c.season]=[z,small.length,disk90(c).length]
  if(c.season===10)last=disk90(c)
 })
 console.log('season: gzip of the small text, small text, plain text',JSON.stringify(peak))
 assert.equal(c.world.divisions.length,85)
 // The copy opens to the same letters in the middle of the tenth season.
 assert.equal(disk90(read90(write90(read90(last)))),last)
 // Seasons grow slowly, and the tenth is the heaviest asked of.
 for(const s of [1,3,6,10])assert.ok(peak[s],'season '+s)
 assert.ok(peak[1][0]<peak[10][0])
 // Google: one career against its own limit.
 assert.ok(peak[10][0]<.12*google,'gzip '+peak[10][0])
 // iCloud: three such careers at their heaviest take about 72 % of the room (measured: 231 thousand
 // bytes of LZMA each). Before the book was made shorter it was 86 % and the tenth season was the edge.
 // (Audit of stage 3: the cup of 64 clubs in Argentina, the groups of Colombia and the longer years add about
 // eleven thousand bytes of LZMA a career: 75 % of the room, so the line is at 78 %.)
 assert.ok(3*peak[10][0]*lzma<.78*icloud,'three careers '+Math.round(3*peak[10][0]*lzma))
 // (Europe by the book: twelve super cups, cups with groups and the pots of two more draws add about three
 // thousand bytes: 76 % of the room. The line of 78 % above stays the limit.)
 // (The qualifying of the south, v96: 47 and 48 clubs, three two-leg rounds and 24 more guests: about 1,300 bytes at
 // the same moment of the same career; this career now meets its heaviest moment later, 293 thousand. The 78 % stays the limit.)
 assert.ok(peak[10][0]<296000,'gzip '+peak[10][0])
 // The plain text of the phone.
 assert.ok(peak[10][2]<3400000,'plain '+peak[10][2])
 // The book: nobody is left who has only played far away below the first level and stands on no list.
 const w=c.world,short=short90(c,tools40)
 // (The summer after the cut writes a first line for the men who changed clubs: a few hundred of
 // thousands, and the next cut takes them.)
 assert.ok(short.low.size<.1*Object.keys(w.records).length,'low '+short.low.size)
 // Every man of the player's own country who has a number keeps his line, whatever the level.
 const home=country(w.me),lines=Object.keys(w.records)
 const near=lines.filter(k=>country(parseInt(k))===home).length,far=lines.length-near
 assert.ok(near>800,'near '+near);assert.ok(far>3000,'far '+far)
 // First-level clubs abroad keep their squads in the book.
 const tops=w.divisions.flatMap((ids,d)=>leagues[d][2]===1&&country(ids[0])!==home?ids:[])
 for(const club of tops.filter((x,i)=>i%9===0))assert.ok(lines.some(k=>k.startsWith(club+'.')&&!k.endsWith('.0')),'club '+club)
})
test('v96: a career of package 95 keeps every line of its book',()=>{
 // Stage 2 has 64 leagues: trim40 is not lean there and short90 gives no `low` lines to delete.
 const c={world:{divisions:Array(21).fill([]),records:{},version:2},season:3}
 assert.equal(short90(c,tools40).low.size,0)
})
