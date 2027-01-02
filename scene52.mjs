// The pages of gala52.mjs: the scene after a final, the gala, the season's
// awards and the trophy room. The rules live in gala52.mjs.
import {nations} from './world.mjs'
import {home83} from './tour83.mjs'
import {scene52,trophy52,team52,own52,mid52} from './gala52.mjs'
import {choices52,lines88} from './laurels88.mjs'
import {count31} from './transfers31.mjs'
import {nth82} from './lang44.mjs'
const safe=x=>String(x).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;')
const dec=n=>Number(n).toFixed(1).replace('.',',')
const goals=n=>count31(n,'gol','gole','goli'),assists=n=>count31(n,'asysta','asysty','asyst')
const pic52=name=>['t52-'+trophy52(name),...[mid52(name),own52(name)].filter(Boolean).map(n=>'t52-'+n)].join(' ')
export const statue52=name=>'<i class="statue52 '+pic52(name)+'" aria-hidden="true"></i>'
// Paper in the colours of the club. paper68.mjs lets it fall.
const paper=colors=>'<canvas class="paper52" data-colors="'+colors.join(',')+'" aria-hidden="true"></canvas>'
const asks={cup:'Medal jest już na szyi. Co robisz?',title:'Trofeum czeka na środku. Co robisz?',up:'Murawa należy do was. Co robisz?',lost:'Srebrny medal ciąży. Co robisz?'}
function answers(c,s,btn){
 const list=choices52(c,s)
 if(s.said!=null||!list.length)return (s.said?'<div class="said52"><p>'+s.said+'</p><small>'+safe(s.fx)+'</small></div>':'')+btn('scene52x','Dalej','primary')
 return '<h3>'+(s.kind==='gala'?s.place?'Kamera szuka twojej twarzy':'Masz minutę na scenie. Co robisz?':asks[s.kind])+'</h3><div class="picks52">'+list.map((x,i)=>btn('answer52x'+i,'<b>'+x.text+'</b><small>'+safe(lines88(c,x).join(' · '))+'</small>')).join('')+'</div>'
}
function galaPage(c,s,btn,colors,since){
 const mine=s.top[s.place],own=s.place===0&&s.open,crystal=s.label==='Kryształowa Piłka'
 const row=(p,i)=>'<li class="'+(p.me?'me52':'')+(s.open&&!i?' first52':'')+'">'+(s.open?'<em>'+(i+1)+'</em>':'')+'<span><b>'+safe(p.name)+'</b><small class="club52">'+safe(p.team)+'</small><small>'+goals(p.g)+' · '+assists(p.a)+'<span class="mark52"> · ocena '+dec(p.r)+'</span></small></span>'+(s.open?'<strong>'+p.votes+'<small>głosów</small></strong>':'')+'</li>'
 // Before the envelope is opened the order must not give the winner away.
 const list=s.open?s.top:s.top.slice().sort((a,b)=>a.name<b.name?-1:1)
 return '<div class="scene52 gala52'+(own?' won52':'')+(crystal?'':' minor52')+'"'+since+'><i class="art52 s52-'+(own&&crystal?'galawin':'gala')+'" aria-hidden="true"></i>'+(crystal?'':'<i class="big52 '+pic52(s.label)+'" aria-hidden="true"></i>')+(own?paper(colors):'')+
  '<div class="head52"><small>Gala sezonu</small><h1>'+(s.open?own?'Nagroda jest twoja':safe(s.top[0].name):safe(s.label))+'</h1>'+(s.open?'<p>'+safe(s.label)+'</p>':'<p>Trzy nazwiska, jedna koperta. Jesteś wśród nominowanych.</p>')+'</div>'+
  '<div class="foot52">'+(s.word&&!s.open?'<p class="word52">'+(s.word.kept?'Rok temu była zapowiedź przed kamerami. Dziś masz lepsze miejsce.':'Rok temu była zapowiedź przed kamerami. Wszyscy ją pamiętają.')+'</p>':'')+
  '<ol class="podium52">'+list.map(row).join('')+'</ol>'+(s.open?answers(c,s,btn):btn('open52','Otwórz kopertę','primary'))+'</div></div>'
}
export function scenePage52(c,s,{btn,badge,colors,at=0}){
 const since=' style="--since68:-'+at.toFixed(2)+'s"'
 if(s.kind==='gala')return galaPage(c,s,btn,colors,since)
 const [,photo,title]=scene52(s.name),lost=s.kind==='lost'
 const part=[...(s.goals?[goals(s.goals)]:[]),...(s.assists?[assists(s.assists)]:[]),...(s.rating?['ocena '+dec(s.rating)]:[])].join(' · ')
 const line=s.kind==='title'?count31(s.points,'punkt','punkty','punktów')+' · przewaga '+count31(s.ahead,'punkt','punkty','punktów')+' · '+goals(s.goals)+' · '+assists(s.assists):
  s.kind==='up'?'Miejsce w tabeli: '+s.place+'. Od nowego sezonu gracie ligę wyżej':
  s.absent?'Finał bez ciebie na boisku. Medal jest także twój':part
 const score=s.score?'<div class="score52">'+[0,1].map(i=>'<span class="'+(i===s.mine?'own52':'')+'">'+badge(s.ids[i])+'<small>'+safe(s.teams[i])+'</small></span>').join('<b>'+s.score.join(' : ')+(Array.isArray(s.pens)?'<small>Karne '+s.pens.join(' : ')+'</small>':'')+'</b>')+'</div>':''
 return '<div class="scene52'+(lost?' lost52':' won52')+'"'+since+'><i class="art52 s52-'+(lost?'srebro':photo)+'" aria-hidden="true"></i>'+(lost?'':paper(colors))+
  '<div class="head52"><small>'+safe(s.name.replace(/^Mistrzostwo · /,''))+'</small><h1>'+(lost?'Srebro':s.kind==='title'&&s.up?'Mistrzostwo i awans':title)+'</h1>'+(s.team?'<p>'+safe(s.team)+'</p>':'')+'</div>'+
  '<div class="foot52">'+score+(line?'<p class="line52">'+line+'</p>':'')+answers(c,s,btn)+'</div></div>'
}
// Tiles with the photo of every honour of the season. One award won in five
// competitions is one statue with a counter, not five pictures of it.
// v96: a cup won in one country only shows the photo of that country's cup (Puchar ligi · Anglia), not the common one.
const tile=(head,where='',n=1,label='',pic=head)=>'<figure class="tile52">'+statue52(pic)+'<figcaption><b>'+safe(head)+'</b>'+(where?'<span class="where96">'+where+'</span>':'')+(label?'<small>'+safe(label)+'</small>':'')+'</figcaption>'+(n>1?'<em>× '+n+'</em>':'')+'</figure>'
function shelf52(rows){
 const found=new Map()
 for(const [name,label] of rows){
  // v96: every country's cup, league cup and super cup has a photo of its own, so each country is a statue of its own.
  const [head,...rest]=name.split(' · '),where=rest.filter(x=>x.length>1).join(' · '),key=/^(Puchar kraju|Puchar ligi|Superpuchar)$/.test(head)&&rest[0]?head+' · '+rest[0]:head,x=found.get(key)||{n:0,where:new Map(),head}
  x.n++;x.label=label;if(where)x.where.set(where,(x.where.get(where)||0)+1)
  found.set(key,x)
 }
 return [...found].sort((a,b)=>team52(b[0]+' ·')-team52(a[0]+' ·'))
}
// v96: every place with its count: a cup won twice in one country and once in another reads
// "Niemcy ×2, Anglia". Before, the caption named two places and hid the rest behind "and others".
const one96=(h,x)=>x.where.size===1?h+' · '+[...x.where.keys()][0]:h,places=x=>[...x.where].map(([name,n])=>'<span>'+safe(name)+(n>1&&x.where.size>1?'<i>\u00a0×'+n+'</i>':'')+'</span>').join(', ')
export function honours52(honors){
 const list=shelf52(honors.filter(h=>h!=='Spadek').map(h=>[h]))
 return (honors.includes('Spadek')?'<p class="down52">Spadek do niższej ligi</p>':'')+(list.length?'<div class="shelf52">'+list.map(([,x])=>tile(x.head,places(x),x.n,'',one96(x.head,x))).join('')+'</div>':honors.length?'':'<p>Sezon bez wyróżnień</p>')
}
export const winners52=(winners,name)=>'<div class="names52">'+Object.entries(winners).map(([k,v])=>'<div class="'+(v===name?'me52':'')+'">'+statue52(k)+'<span><small>'+safe(k)+'</small><b>'+safe(v)+'</b></span></div>').join('')+'</div>'
// The greatest ones stay on the shelf as shadows until they are won.
const greats=c=>[['Kryształowa Piłka',/^Kryształowa Piłka/],['Mistrzostwa świata',/^Mistrzostwa świata/],[home83(c),RegExp('^'+home83(c))],['Liga Elity',/^Liga Elity/],['Puchar kraju',/^Puchar kraju/]]
export function trophyRoom52(c,season){
 // v83: a cup won with the country belongs to the country, not to the club of that season.
 const w=c.world,land=nations[c.nationality]||'',all=shelf52((c.archive||[]).flatMap(a=>a.honors.filter(h=>h!=='Spadek').map(h=>[h,season(a.season)+' · '+(/Mistrzostwa |Liga Reprezentacji|Liga Ameryki Północnej/.test(h)?land:a.team)])))
 const cups=all.filter(([h])=>team52(h+' ·')),own=all.filter(([h])=>!team52(h+' ·')),row=([,x])=>tile(x.head,places(x),x.n,x.label,one96(x.head,x))
 const missing=greats(c).filter(([name,test])=>name&&!all.some(([h])=>test.test(h)))
 const votes=(c.archive||[]).filter(a=>a.vote52).map(a=>a.vote52)
 const shelf=(title,list)=>list.length?'<h3>'+title+'</h3><div class="shelf52">'+list.join('')+'</div>':''
 return shelf('Trofea drużyny',cups.map(row))+
  shelf('Wyróżnienia',[...(w.stars?[tile('Zawodnik meczu','<span>Kariera</span>',w.stars)]:[]),...own.map(row),...(w.loyalty||[]).map(x=>tile(x,'<span>Klub</span>'))])+
  (votes.length?'<p class="vote52">Najlepsze miejsce w głosowaniu na Kryształową Piłkę: <b>'+nth82(Math.min(...votes))+'</b></p>':'')+
  shelf('Do zdobycia',missing.map(([name])=>'<figure class="tile52 dark52">'+statue52(name)+'<figcaption><b>'+name+'</b></figcaption></figure>'))
}
