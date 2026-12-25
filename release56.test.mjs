// v56: the English version read screen by screen.
import test from 'node:test'
import assert from 'node:assert/strict'
test('v56: scoreboard codes and crests in English',async()=>{
 const {set44,say44,crest44,code44}=await import('./lang44.mjs'),{teams}=await import('./season26.mjs')
 set44('en','EUR')
 for(const t of teams){const k=code44(t[0]),x='BRI　0 – 0　'+k+'　Karne';assert.equal(say44(x),'BRI　0 – 0　'+k+'　Penalties')}
 assert.deepEqual([crest44('Hiszpania'),code44('Hiszpania'),crest44('Bośnia i Hercegowina')],['S','SPA','BH'])
 assert.equal(say44('Wspólny dom · 5 mies.'),'Home together · 5 months')
 assert.equal(say44('Trener +2, drużyna +3 za trzecie z rzędu'),'Coach +2, team +3 for the third in a row')
 set44('pl','PLN');assert.equal(crest44('Hiszpania'),'H')
})
