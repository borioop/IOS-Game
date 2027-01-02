// v86: the red dot on the bottom bar: rare, only for something not seen yet, out after a visit.
import test from 'node:test'
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {rookie,sign} from './career.mjs'
import {fresh86,dot86,look86} from './fresh86.mjs'
import {joys39} from './joy39.mjs'
import {news68} from './shop.mjs'
const make=(o={})=>{const c=Object.assign(rookie('Jan Lis','Napastnik',9),{trial:4,stage:'offer',nationality:0});sign(c,0);c.event=false;return Object.assign(c,o)}
const lit=c=>[dot86(c,'profile'),dot86(c,'shop')]
test('v86: a new career and an old save start without a dot in the profile',()=>{
 assert.deepEqual(lit(make()),[false,false])
 const old=make({goals:120,triples:3});assert.equal(dot86(old,'profile'),false,'what was open before is not news')
 assert.deepEqual(lit(null),[false,false]);assert.deepEqual(lit({club:1}),[false,false])
})
test('v86: a new celebration lights the profile until it is entered, also after a reload',()=>{
 let c=make();dot86(c,'profile');c.ties[1]=65;assert.ok(dot86(c,'profile'))
 c=JSON.parse(JSON.stringify(c));assert.ok(dot86(c,'profile'));assert.deepEqual(fresh86(c).joys,['taniec'])
 assert.deepEqual(look86(c,'shop').joys,['taniec']);assert.ok(dot86(c,'profile'),'the shop does not put out the profile')
 assert.deepEqual(look86(c,'profile').joys,['taniec'],'the page still knows what to mark');assert.equal(dot86(c,'profile'),false)
 assert.equal(dot86(JSON.parse(JSON.stringify(c)),'profile'),false,'it stays out')
})
test('v86: the shop is lit once a season, when there is something new',()=>{
 const c=make();assert.equal(dot86(c,'shop'),false);c.season=2;assert.ok(news68(c).length);assert.ok(dot86(c,'shop'))
 look86(c,'profile');assert.ok(dot86(c,'shop'));assert.ok(look86(c,'shop').shop);assert.equal(dot86(c,'shop'),false)
 c.season=3;assert.ok(dot86(c,'shop'))
})
test('v86: only these three pages are lit, medals never light anything',()=>{
 const hub=readFileSync(new URL('hub.mjs',import.meta.url),'utf8'),c=make();dot86(c,'profile')
 for(const page of ['home','train','club'])assert.equal(dot86({...structuredClone(c),season:4,goals:80},page),false,page)
 c.badgeNotice=['Pierwszy gol'];c.badgeBook={'Pierwszy gol':true};assert.equal(dot86(c,'profile'),false)
 // v96: the fourth button is Życie: lit when any of its parts waits, its lifestyle by the same dot86.
 assert.match(hub,/lit=!i\?offers43\(c\)\.length>0:id==='shop'\?Object\.values\(lifeWaits96\(c\)\)\.some\(Boolean\):dot86\(c,id\)/)
 assert.match(hub,/const lifeWaits96=c=>\(\{relacje:false,zycie:false,styl:dot86\(c,'shop'\)\}\)/)
 // At most one light for each celebration in a whole career.
 assert.ok(joys39.length-1<=22)
})
