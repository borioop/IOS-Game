// v96, second set of extras: the partner joins the close ones from 70 points, trophies are counted
// per place, the people of the career and the promises read like the family album, the type is explained.
import test from 'node:test'
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {load,begin,step,options} from './bot90.mjs'
import {held96,view96,people96,joined96,waits96,join96} from './peak96.mjs'
import {kin37} from './kin37.mjs'
import {honours52,trophyRoom52} from './scene52.mjs'
import {team52,trophy52} from './gala52.mjs'
import {people21} from './memory21.mjs'
import {journal25} from './promises22.mjs'
import {styles30} from './character.mjs'
const g=await load(new URL('.',import.meta.url).pathname),file=n=>readFileSync(new URL(n,import.meta.url),'utf8')
function career(seed=3){
 const o=options({seed,skill:2,style:'stay'}),c=begin(g,{seed})
 for(let i=0;i<60;i++){
  step(g,c,o)
  const f=c.world&&c.stage==='hub'&&!c.event&&!g.absent(c)&&g.upcoming(c)
  if(i>3&&f&&!f.national&&!f.neutral88)return c
 }
 throw Error('no match found')
}
test('v96: a new partner does not take the set of the close ones away; she joins at 70 and stays in',()=>{
 const c=career(),k=kin37(c);delete c.life;k.family=k.friend=100
 assert.ok(held96(c).home)
 // A relationship starts at 22 points: the set is still the family and the friend.
 c.life={since:c.season,turn:0};k.partner={name:'Ola',trait:0,job:'x'};c.ties[3]=22
 assert.equal(joined96(c),false);assert.ok(held96(c).home,'kept');assert.deepEqual(people96(c,'home').map(x=>x[0]),['Rodzina','Igor'])
 let v=view96(c).find(p=>p.id==='home');assert.equal(v.full+' / '+v.all,'2 / 2');assert.deepEqual(v.wait,['Ola',22])
 c.ties[3]=join96-1;assert.equal(joined96(c),false);assert.deepEqual(waits96(c),['Ola',69])
 // At 70 she is in: the set is kept while she is at 90 or above, and she is at 70.
 c.ties[3]=join96;assert.ok(joined96(c));assert.equal(c.life.in96,1);assert.equal(waits96(c),null)
 assert.ok(!held96(c).home,'with her at 70 the set is lost');v=view96(c).find(p=>p.id==='home');assert.equal(v.full+' / '+v.all,'2 / 3');assert.equal(v.wait,null)
 // She stays in when the bond falls again, and the set needs her at 100 to come back.
 c.ties[3]=40;assert.ok(joined96(c));assert.equal(people96(c,'home').length,3)
 c.ties[3]=100;assert.ok(held96(c).home)
 // The end of the relationship clears the mark: the next partner starts outside.
 c.life={};assert.equal(joined96(c),false);assert.equal(people96(c,'home').length,2)
 c.life={since:c.season,turn:0};c.ties[3]=30;assert.equal(joined96(c),false)
 // A save from before: an engagement or a marriage means the bond was there.
 const old=JSON.parse(JSON.stringify(c));old.life={since:1,engaged:1};old.ties[3]=55;assert.ok(joined96(old))
 const wed=JSON.parse(JSON.stringify(c));wed.life={since:1,married:1};wed.ties[3]=10;assert.ok(joined96(wed))
 const none={world:{},ties:[0,0,0,0,0]};assert.equal(joined96(none),false);assert.equal(waits96(none),null)
 assert.match(file('hub.mjs'),/p\.wait\?'<div class="wait96">'/)
})
test('v96: trophies are counted per place, and every cup and super cup is a trophy of the team',()=>{
 const year=(season,team,honors)=>({season,team,honors})
 const c={nationality:0,world:{stars:4,loyalty:[]},archive:[
  year(1,'Klub A',['Puchar kraju · Niemcy','Mistrzostwo · Liga Niemiecka 1','Król strzelców · Liga Niemiecka 1']),
  year(2,'Klub A',['Puchar kraju · Niemcy','Mistrzostwo · Liga Niemiecka 1','Superpuchar Elity','Liga Elity']),
  year(3,'Klub B',['Puchar kraju · Anglia','Puchar ligi · Anglia','Mistrzostwo · Liga Angielska 1','Król strzelców · Liga Angielska 1','Król strzelców · Puchar kraju · Anglia']),
  year(4,'Klub C',['Puchar kraju · Brazylia','Wielki Puchar Południa · Ameryka Południowa','Superpuchar Południa · Ameryka Południowa','Puchar Dwóch Oceanów · Ameryka Południowa','Mistrzostwo · Liga Brazylijska 1']),
  year(5,'Klub D',['Wielki Puchar Północy · Ameryka Północna','Puchar kraju · USA','Spadek','Mistrzostwo · Liga Kolumbijska 3 · 1'])]}
 const html=trophyRoom52(c,s=>'Sezon '+s),[cups,own]=html.split('<h3>Wyróżnienia</h3>')
 // v96 (owner): a national cup, league cup or super cup is one statue per country, so its tile is named with its place.
 const tiles=part=>Object.fromEntries([...part.matchAll(/<figure class="tile52">.*?<\/figure>/g)].map(m=>{
  const b=m[0].match(/<b>(.*?)<\/b>/)[1],where=(m[0].match(/class="where96">(.*?)<\/span><small>|class="where96">(.*?)<\/span><\/figcaption>/)||[]).slice(1).find(Boolean)?.replace(/<[^>]+>/g,'').replaceAll('\u00a0',' ')
  return [/^(Puchar kraju|Puchar ligi|Superpuchar)$/.test(b)&&where?b+' · '+where:b,{n:+(m[0].match(/<em>× (\d+)<\/em>/)?.[1]||1),where}]}))
 const t=tiles(cups),o=tiles(own)
 // Nothing is lost: every honour of the archive stands on a shelf, with its number.
 const total=c.archive.flatMap(a=>a.honors).filter(h=>h!=='Spadek').length
 assert.equal([...Object.values(t),...Object.values(o)].reduce((n,x)=>n+x.n,0)-4,total,'all counted (4 are the matches of the career)')
 for(const [k,n] of [['Niemcy',2],['Anglia',1],['Brazylia',1],['USA',1]])assert.equal(t['Puchar kraju · '+k]?.n,n,k)
 assert.deepEqual(t['Mistrzostwo'],{n:5,where:'Liga Niemiecka 1 ×2, Liga Angielska 1, Liga Brazylijska 1, Liga Kolumbijska 3'})
 assert.ok(t['Puchar ligi · Anglia']);assert.equal(t['Liga Elity'].n,1)
 for(const name of ['Superpuchar Elity','Superpuchar Południa','Wielki Puchar Południa','Wielki Puchar Północy','Puchar Dwóch Oceanów'])assert.ok(t[name],name+' is a trophy of the team')
 assert.equal(t['Wielki Puchar Południa'].where,'Ameryka Południowa')
 assert.deepEqual(o['Król strzelców'],{n:3,where:'Liga Niemiecka 1, Liga Angielska 1, Puchar kraju · Anglia'})
 assert.equal(o['Zawodnik meczu'].n,4)
 assert.doesNotMatch(html,/i inne/);assert.doesNotMatch(file('scene52.mjs'),/' i inne'/)
 // The shelf of one season counts the same way.
 // (One statue per country: Germany twice, England once.)
 assert.match(honours52(['Puchar kraju · Niemcy','Puchar kraju · Niemcy','Puchar kraju · Anglia']),/<span>Niemcy<\/span>.*<em>× 2<\/em>.*<span>Anglia<\/span>/)
 for(const name of ['Superpuchar Elity','Superpuchar · Niemcy','Wielki Puchar Północy · Ameryka Północna','Letni Puchar · Ameryka Północna','Puchar Dwóch Oceanów · Ameryka Południowa']){assert.ok(team52(name),name);assert.notEqual(trophy52(name),'klucz',name+' has a statue of its own kind')}
 for(const name of ['Król strzelców · Puchar kraju · Anglia','Kryształowa Piłka','Zawodnik turnieju · Puchar kraju · Anglia','Jedenastka sezonu'])assert.ok(!team52(name),name)
 // No word of a caption is cut in the middle any more.
 const css=file('hub.template');assert.match(css,/\.tile52 b\{font-size:clamp\(13px,13\.2cqw,18px\);overflow-wrap:break-word\}/);assert.doesNotMatch(css.match(/\n\.tile52 figcaption\{[^\n]*/)[0].replace(/^.*?\.tile52 span\{/,''),/^$/)
})
test('v96: the people of the career and the promises are built like the family album',()=>{
 const c={arcs21:{6:{name:'Artur <b>',trust:70,path:[{j:0,index:0,season:1,played:4}],season:1,club:'Klub'},1:{name:'Ola',trust:80,path:[0,1,3,5].map(j=>({j,index:0,season:1,played:9})),season:1,club:'Klub'}},
  journal25:[{i:1,won:true,met:3,season:1,played:12,count:6,lost:0,result:'Dotrzymana',choice:'Opłać montaż'},{i:0,won:false,met:1,season:2,played:44,count:1,lost:6,result:'Złamana',due:46}],kept22:1}
 const people=people21(c),vows=journal25(c)
 for(const html of [people,vows]){assert.match(html,/^<section class="people21"><details class="album37 (folk|vows)96"><summary><div class="pano cast24">/);assert.match(html,/class="memory37/)}
 assert.match(people,/Poznane osoby · 2 \/ \d+/);assert.equal(people.split('<details class="one96"').length-1,2)
 assert.match(people,/<small>[^<]+ · Rozdziały 1 \/ 4<\/small><strong>Artur &lt;b&gt;<\/strong><span class="bond96" role="img" aria-label="Więź 70 \/ 100">/)
 assert.match(vows,/Dotrzymane · 1/);assert.equal(vows.split('class="memory37"').length-1,2)
 assert.ok(vows.indexOf('Złamana')<vows.indexOf('Dotrzymana'),'the newest first');assert.match(vows,/<em>Powrót do rozmowy · występ nr 46<\/em>/);assert.match(vows,/<em>Opłać montaż<\/em>/)
 const hub=file('hub.mjs')
 assert.doesNotMatch(hub,/class="tags37"/);assert.match(hub,/mile\('klucze','Dom','Własny kąt','Energia \+1 po każdym meczu'\)/)
 assert.match(file('hub.template'),/main\.pitch87 \.room38>\.guide\{margin:0 15px\}/)
})
test('v96: the type says what it asks for and what it pays, and the summary says when the bonus did not come',()=>{
 const hub=file('hub.mjs'),career=file('career.mjs')
 assert.match(hub,/Twój typ to styl z najwyższym paskiem z 10 ostatnich występów\./);assert.match(hub,/<small>Warunek w meczu<\/small><strong>'\+active\.rule/);assert.match(hub,/Tylko dla Twojego typu, za każdy taki mecz/)
 assert.match(hub,/Brąz za 1 mecz z premią stylu, srebro za 5, złoto za 20\./)
 assert.match(career,/earnStyle30\(c,r,style,game\.national\);if\(style&&!r\.style30\)r\.miss96=\{name:style\.name,full:!!style\.hit\(r,c,game\.national\)\}/)
 // The rules themselves are the ones from before.
 assert.deepEqual(styles30.map(s=>[s.reward,s.argument||0,s.appeal||0]),[['Drużyna +2',0,0],['Morale +3',0,0],['Trener +2',2,0],['Kibice +3',0,4],['Drużyna +3',3,0],['Morale +4',2,0],['Sponsorzy +2',0,7],['Energia +3%',0,0]])
 // A played match leaves one of the two marks whenever a type was active, never both.
 const o=options({seed:5,skill:2,style:'stay'}),c=begin(g,{seed:5});let seen=0,both=0
 for(let i=0;i<260;i++){step(g,c,o);const r=c.report;if(r?.miss96||r?.style30){seen++;if(r.miss96&&r.style30)both++;if(r.miss96){assert.ok(styles30.some(s=>s.name===r.miss96.name));assert.equal(typeof r.miss96.full,'boolean')}}}
 assert.ok(seen>0,'a type was active in some match');assert.equal(both,0)
})
