// v86: the red dot on the bottom bar: rare, only for something not seen yet, out after a visit.
import test from 'node:test'
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {rookie,sign} from './career.mjs'
import {fresh86,dot86,look86} from './fresh86.mjs'
import {joys39} from './joy39.mjs'
import {titles43,titlePanel43} from './dare43.mjs'
import {character,pick65} from './character.mjs'
import {news68} from './shop.mjs'
const make=(o={})=>{const c=Object.assign(rookie('Jan Lis','Napastnik',9),{trial:4,stage:'offer',nationality:0});sign(c,0);c.event=false;return Object.assign(c,o)}
const styles=(c,...on)=>{c.character20={games:Array.from({length:10},()=>Array.from({length:8},(_,i)=>on.includes(i)?4:0))}}
const lit=c=>[dot86(c,'profile'),dot86(c,'shop')]
test('v86: a new career and an old save start without a dot in the profile',()=>{
 assert.deepEqual(lit(make()),[false,false])
 const old=make({goals:120,triples:3});assert.equal(dot86(old,'profile'),false,'what was open before is not news')
 assert.deepEqual(lit(null),[false,false]);assert.deepEqual(lit({club:1}),[false,false])
})
test('v86: a new celebration lights the profile until it is entered, also after a reload',()=>{
 let c=make();dot86(c,'profile');c.goals=10;assert.ok(dot86(c,'profile'))
 c=JSON.parse(JSON.stringify(c));assert.ok(dot86(c,'profile'));assert.deepEqual(fresh86(c).joys,['choragiewka'])
 assert.deepEqual(look86(c,'shop').joys,['choragiewka']);assert.ok(dot86(c,'profile'),'the shop does not put out the profile')
 assert.deepEqual(look86(c,'profile').joys,['choragiewka'],'the page still knows what to mark');assert.equal(dot86(c,'profile'),false)
 assert.equal(dot86(JSON.parse(JSON.stringify(c)),'profile'),false,'it stays out')
})
test('v86: a new title lights it as well, the list marks the new one and not the chosen one',()=>{
 const c=make();dot86(c,'profile');c.kept22=5;assert.deepEqual(fresh86(c).titles,['Człowiek słowa']);assert.ok(dot86(c,'profile'))
 const news=look86(c,'profile').titles,html=titlePanel43(c,news,'<mark>Nowe</mark>');assert.match(html,/<details open>/);assert.equal(html.split('<mark>').length-1,1);assert.match(html,/<mark>Nowe<\/mark><strong>Człowiek słowa/)
 c.titles43.pick='Człowiek słowa';assert.doesNotMatch(titlePanel43(c,news,'<mark>'),/<mark>/)
 assert.doesNotMatch(titlePanel43(c),/<mark>|details open/)
})
test('v86: a choice of style is news once for every style, going up and down does not blink',()=>{
 const c=make();dot86(c,'profile');styles(c,0);assert.equal(dot86(c,'profile'),false,'one strong style is no choice')
 styles(c,0,1);assert.equal(character(c).strong.length,2);assert.equal(fresh86(c).styles.length,1,'only the one that can be chosen');assert.ok(dot86(c,'profile'))
 look86(c,'profile');assert.equal(dot86(c,'profile'),false)
 for(let i=0;i<5;i++){styles(c,0);assert.equal(dot86(c,'profile'),false);styles(c,0,1);assert.equal(dot86(c,'profile'),false)}
 pick65(c,1);assert.equal(dot86(c,'profile'),false,'a choice of the player is no news')
 styles(c,0,1,2);assert.ok(dot86(c,'profile'),'the third one is')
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
 assert.match(hub,/lit=i\?dot86\(c,id\):offers43\(c\)\.length>0/)
 // At most one light for each celebration, title and style in a whole career.
 assert.ok(joys39.length-1+titles43.length-1<=22)
})
