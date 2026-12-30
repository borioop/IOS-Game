// v81: one rule for the price in the shop. Whatever the player does not have yet tells its
// price on the button, also while it waits for a season, a partner or an earlier purchase.
import test from 'node:test'
import assert from 'node:assert/strict'
import {career35,players35} from './bot35.mjs'
import {catalog,shopPanel,cashLabel} from './shop.mjs'
const plain=x=>x.replaceAll('\u00a0',' '),cash=x=>plain(cashLabel(x))
const base=career35(players35.good,2,1).c
const hub=(season,change)=>{const c=structuredClone(base);Object.assign(c,{event:false,stage:'hub',cash:9e4,season});for(const k of ['report','seed','story'])delete c[k];change?.(c);return c}
const cards=c=>{
 const rows=new Map(catalog(c).flatMap(g=>g.rows.map(r=>[r.id,r])))
 return [...shopPanel(c).matchAll(/<button class="([^"]+)" data-id="(buy[^"]+)"[^>]*>([^<]*)<\/button>/g)].map(m=>({look:m[1],text:plain(m[3]),row:rows.get(m[2])}))
}
test('v81: every card that waits begins with its own price, in every season',()=>{
 const kinds=new Set()
 for(let season=1;season<=20;season++)for(const {look,text,row} of cards(hub(season))){
  const kind=/^(Od sezonu|Najpierw kup|Wymaga związku|Zamknięte)/.exec(row.lock)?.[1]
  assert.equal(look.includes('wait81'),!!kind,row.name)
  if(!kind)continue
  // v93: a brand waits for its season too, but it pays the player, so it has no price.
  if(/^buyDeal/.test(row.id)){assert.equal(row.price||0,0);assert.equal(text,row.lock);continue}
  kinds.add(kind);assert.ok(row.price>0,row.name);assert.equal(text,cash(row.price)+' · '+row.lock)
 }
 for(const kind of ['Od sezonu','Najpierw kup','Wymaga związku'])assert.ok(kinds.has(kind),kind)
})
test('v81: what can be bought shows its price, what is owned or runs does not',()=>{
 for(const season of [2,7,15])for(const {text,row} of cards(hub(season,c=>{c.shop.life.road=2;c.shop.life.wear=1}))){
  if(!row.lock)assert.equal(text,row.action+(row.price?' · '+cash(row.price):''),row.name)
  if(/^(Posiadasz|Podarowane|Mecze|Masz umowę|Brak oferty|Na nogach)/.test(row.lock))assert.equal(text,row.lock,row.name)
 }
})
