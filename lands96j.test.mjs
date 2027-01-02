// v96, group 3 of the Americas: the competitions that were missing, in their real form of 2027.
// node --test lands96j.test.mjs
import test from 'node:test'
import assert from 'node:assert/strict'
import {load,play} from './bot90.mjs'
import {lands} from './lands90.mjs'
const here=new URL('.',import.meta.url).pathname,g=await load(here)
// An event keeps its days in the calendar: every day it was ever given is gathered while it lives.
const seen=(origin,seed,seasons,pick)=>{const found=new Map();play(g,{seed,origin,nationality:3,seasons},(name,c)=>{const w=c.world;(w?.events||[]).forEach((e,i)=>{if(!pick(e))return
 const key=e.name+'#'+e.ids?.join(','),was=found.get(key),days=w.calendar.filter(x=>x[1]===i).map(x=>x[0])
 found.set(key,{...structuredClone(e),dates:[...new Set([...(was?.dates||[]),...days])].sort((a,b)=>a-b)})})});return [...found.values()]}
test('super cups of Brazil, Chile and Colombia open the year as the federations set them',()=>{
 const all=seen(18,3,2,e=>/^Superpuchar · (Brazylia|Chile|Kolumbia)$/.test(e.name))
 const br=all.filter(e=>e.name==='Superpuchar · Brazylia'),cl=all.filter(e=>e.name==='Superpuchar · Chile'),co=all.filter(e=>e.name==='Superpuchar · Kolumbia')
 assert.ok(br.length&&cl.length&&co.length,all.map(e=>e.name).join())
 // Brazil: one match on 24 January (day 282), the champion against the cup winner, on neutral ground.
 for(const e of br){assert.equal(e.ids.length,2);assert.deepEqual(e.play90,[2]);assert.equal(e.super96,1);assert.ok(e.dates.includes(282))}
 // Chile: four clubs, two semi-finals on 19-20 January and the final on 24 January, all in one town.
 for(const e of cl){assert.equal(e.ids.length,4);assert.deepEqual(e.play90,[4,2]);assert.equal(e.super96,1);assert.ok(e.dates.includes(274)&&e.dates.includes(282))}
 // Colombia: the two champions of the year over two legs, 20 and 27 January.
 for(const e of co){assert.equal(e.ids.length,2);assert.equal(e.super96,2);assert.deepEqual(e.legs95,[2]);assert.ok(e.dates.includes(272)&&e.dates.includes(286))}
})
