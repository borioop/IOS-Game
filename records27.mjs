import {form55} from './count55.mjs'
import {panorama} from './panorama.mjs'
import {cashLabel} from './shop.mjs'
const esc=x=>String(x).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;')

// v50: the longest goal and the longest completed pass, with the match they fell in.
// Passes are kept since v50, goals since the first version.
export const longest50=(actions,test)=>(actions||[]).filter(a=>test(a)&&a.distance>0).sort((a,b)=>b.distance-a.distance)[0]
export const farGoal50=a=>!!a.goal
export const farPass50=a=>a.kind==='pass'&&!!a.ok
export function far50(c,season){
 const top=key=>(c.history||[]).filter(h=>h[key]?.distance>0&&(season==null||h.season===season)).reduce((a,h)=>!a||h[key].distance>a[key].distance?h:a,null)
 const of=key=>{const h=top(key);return h&&{distance:h[key].distance,minute:h[key].minute,season:h.season,against:h.against||''}}
 return {goal:of('best'),pass:of('pass50')}
}
function farPanel50(c){
 const all=far50(c),now=far50(c,c.season)
 const tile=(label,x,y)=>'<div><small>'+label+'</small><b>'+(x?x.distance+' m':'—')+'</b>'+(x?'<span>'+(x.against?esc(x.against)+' · ':'')+'sezon '+x.season+(x.minute?' · '+x.minute+'′':'')+'</span><em>'+(y?'W tym sezonie '+y.distance+'\u00a0m':'W tym sezonie jeszcze nie')+'</em>':'<span>Czeka na pierwszy wpis</span>')+'</div>'
 return '<div class="far50">'+tile('Najdalszy gol',all.goal,now.goal)+tile('Najdalsze podanie',all.pass,now.pass)+'</div>'
}

// Reconstruct records from real appearances, including saves made before v27.
export function records27(c){
 const seasons=new Map(),clubs=new Set(),stats={}
 let unbeaten=0,streak=0
 const add=(name,v=1)=>stats[name]=(stats[name]||0)+v
 const peak=(name,v)=>stats[name]=Math.max(stats[name]||0,v)
 for(const h of c.history||[]){
   if(!h.score)continue
   const [a,b]=h.score,g=h.goals||0,p=h.assists||0,r=h.rating||0
   const win=a>b,nt=['national','qual'].includes(h.kind)
   const year=seasons.get(h.season)||{season:h.season,g:0,p:0,n:0,w:0}
   year.g+=g;year.p+=p;year.n++;year.w+=Number(win)
   seasons.set(h.season,year)
   if(!nt&&h.team)clubs.add(h.team)
   if(win){
     add('Wygrane mecze')
     if(!b)add('Wygrane do zera')
     if(a-b>=3)add('Wygrane różnicą min. 3 goli')
     if(a-b===1&&g)add('Gole w wygranych jedną bramką',g)
     if(a-b===1&&p)add('Asysty w wygranych jedną bramką',p)
     if(r>=8)add('Wygrane z oceną 8+')
   }
   if(a===b&&g)add('Mecze z golem przy remisie')
   if(r>=9)add('Oceny od 9,0')
   if(r>=10)add('Perfekcyjne występy')
   if(g>=2)add('Dublety i więcej')
   if(g+p>=3)add('Udział w min. 3 golach')
   if(a>=2&&g+p===a)add('Udział we wszystkich golach (min. 2)')
   if(p&&!g)add('Mecze z asystą bez gola')
   if(h.minutes)add('Minuty na boisku',h.minutes)
   if(h.best?.distance>=20)add('Mecze z golem z 20 m lub dalej')
   peak('Seria zwycięstw',streak=win?streak+1:0)
   peak('Seria bez porażki',unbeaten=a>=b?unbeaten+1:0)
   const mode=nt?'Kadra':({league:'Liga',cup:'Puchar kraju lub ligi',world:'Europa'})[h.kind]
   if(mode){
     if(win&&(!['cup','world'].includes(h.kind)||!b))add(mode+' · wygrane')
     if(r>=8)add(mode+' · oceny 8+')
     if(p)add(mode+' · asysty',p)
     if(g&&!nt)add(mode+' · gole',g)
   }
 }
 const years=[...seasons.values()]
 for(const y of years){
   peak('Najwięcej wygranych w sezonie',y.w)
   peak('Występy w jednym sezonie',y.n)
   peak('Punkty kanadyjskie w sezonie',y.g+y.p)
 }
 const funds=c.finances||[]
 const sum=k=>Math.floor(funds.reduce((s,y)=>s+(y[k]||0),0)*100)
 const best=key=>years.reduce((a,y)=>y[key]>(a?.[key]||0)?y:a,null)
 return {stats,years,clubs:clubs.size,best,sum}
}
export function medals27(c,family){
 const {stats,clubs,sum}=records27(c)
 const common=[1,5,15,35,75],rare=[1,3,7,15,30]
 for(const name of ['Wygrane mecze','Wygrane do zera','Wygrane różnicą min. 3 goli','Gole w wygranych jedną bramką','Asysty w wygranych jedną bramką','Wygrane z oceną 8+','Mecze z golem przy remisie','Oceny od 9,0','Perfekcyjne występy','Dublety i więcej','Udział w min. 3 golach','Udział we wszystkich golach (min. 2)','Mecze z asystą bez gola','Mecze z golem z 20 m lub dalej'])
   family(name,stats[name],name==='Wygrane mecze'?[5,25,100,250,500]:common)
 for(const mode of ['Liga','Puchar kraju lub ligi','Europa','Kadra']){
   for(const action of ['wygrane','oceny 8+','asysty','gole']){
     if(mode==='Kadra'&&action==='gole')continue
     const key=mode+' · '+action
     family(key.replace(' · ',' — ')+(['Puchar kraju lub ligi','Europa'].includes(mode)&&action==='wygrane'?' do zera':''),stats[key],mode==='Liga'?[10,50,100,200,350]:rare)
   }
 }
 for(const [name,limits] of Object.entries({
   'Minuty na boisku':[900,4500,9000,27000,54000],
   'Seria zwycięstw':[2,4,6,9,12],'Seria bez porażki':[3,6,10,15,25],
   'Najwięcej wygranych w sezonie':[5,10,20,30,40],
   'Występy w jednym sezonie':[10,20,30,40,50],
   'Punkty kanadyjskie w sezonie':[5,15,30,50,75]
 }))family(name,stats[name],limits)
 family('Kluby z występem',clubs,[2,3,5,7,10])
 family('Rodzinne wyjazdy',c.savings23?.trips,[1,3,5,10,15])
 family('Pensje i premie w zł',sum('wages'),[10000,50000,250000,1000000,10000000])
 family('Premie za podpis w zł',sum('fees'),[100,1000,10000,50000,100000])
 family('Wpłaty do rezerwy w zł',sum('deposits'),[500,2500,10000,50000,250000])
 for(const [key,name] of [['road','Pojazdy'],['personal','Kolekcja osobista'],['estate','Nieruchomości']])
   family(name,c.shop?.life?.[key],[1,2,4,6,8])
 family('Decyzje po obietnicach',c.journal25?.filter(e=>e.choice&&e.choice!=='Koniec związku').length,[1,2,4,6,9])
 family('Sezony na podium',c.archive?.filter(y=>y.place>0&&y.place<=3).length,[1,3,5,10,15])
}
// v63: the whole career by competition, from the matches kept in the save.
export function split63(c){
 const names={league:'Liga',cup:'Puchary krajowe',world:'Europa'},rows=new Map()
 for(const h of c.history||[]){
  if(!h.score||h.minutes===0)continue
  const name=['national','qual'].includes(h.kind)?'Kadra':names[h.kind]
  if(!name)continue
  const r=rows.get(name)||rows.set(name,{name,n:0,g:0,a:0}).get(name)
  r.n++;r.g+=h.goals||0;r.a+=h.assists||0
 }
 return ['Liga','Puchary krajowe','Europa','Kadra'].map(n=>rows.get(n)).filter(Boolean)
}
function splitPanel63(c){
 const rows=split63(c)
 return rows.length<2?'':'<h4 class="line50">Według rozgrywek</h4><table class="split63"><tr><th></th><th>Mecze</th><th>Gole</th><th>Asysty</th></tr>'+rows.map(r=>'<tr><td>'+r.name+'</td><td>'+r.n+'</td><td><b>'+r.g+'</b></td><td><b>'+r.a+'</b></td></tr>').join('')+'</table>'
}
export function legacy27(c){
 const {years,stats,clubs,best,sum}=records27(c)
 if(!years.length)return ''
 const max=Math.max(1,...years.map(y=>y.g+y.p))
 const card=(k,label)=>'<div><small>'+label+'</small><b>'+(best(k)?.[k]||0)+'</b><small>'+(best(k)?'Sezon '+best(k).season:'—')+'</small></div>'
 return '<article class="card26 legacy27">'+panorama('rekordy','Rekordy kariery','Kluby · '+clubs+'　 /　 Wygrane · '+(stats['Wygrane mecze']||0),'cast24')+
 '<div class="body26">'+farPanel50(c)+'<h4 class="line50">Cała kariera</h4><div class="stats26 sum63">'+[['Mecze',c.played],['Gole',c.goals],['Asysty',c.assists]].map(([t,n])=>'<div><small>'+t+'</small><b>'+(n||0)+'</b></div>').join('')+'</div>'+splitPanel63(c)+'<h4 class="line50">Najlepsze sezony</h4><div class="stats26">'+card('g','Gole')+card('p','Asysty')+card('w','Wygrane')+'</div><div class="chart27">'+years.map(y=>'<div title="Sezon '+y.season+'"><i style="height:'+y.p/max*100+'%"></i><b style="height:'+y.g/max*100+'%"></b></div>').join('')+'</div><div class="sum26"><span>Sezon '+years[0].season+'</span><span><em>● Gole</em>　<i>● Asysty</i></span><span>'+years.at(-1).season+'</span></div>'+
 '<details><summary>Bilans kariery</summary>'+years.slice().reverse().map(y=>'<div class="sum26"><span>Sezon '+y.season+' · '+y.n+' wyst.</span><b>'+y.g+' G　'+y.p+' A</b></div>').join('')+'<p>Pensje i premie · '+cashLabel(sum('wages')/100)+'<br>Za podpis · '+cashLabel(sum('fees')/100)+'</p></details></div></article>'
}

const ranks27=[
 [5,'Debiut','#de9465','M8 16h24l-12 13z'],
 [25,'Talent','#badbfa','M20 6 24 15 34 16 26 23 28 33 20 28 12 33 14 23 6 16 16 15Z'],
 [60,'Lider','#ffcf4c','M8 12l7 6 5-10 5 10 7-6-3 15H11zM11 29h18v2H11z'],
 [120,'Ikona','#52f5df','M20 6 32 17 20 34 8 17zm0 6-5 5 5 9 5-9z'],
 [200,'Legenda','#e1ff32','M8 10h24v4H8zM12 16h16q0 8-6 9v3h5v3H13v-3h5v-3q-6-1-6-9'],
 [300,'Nieśmiertelny','#eba4ff','M6 17 17 19 20 7 23 19 34 17 31 22 24 24 20 33 16 24 9 22z']
]
function seal27(i){
 const [,name,color,path]=ranks27[i]
 return '<svg viewBox="0 0 40 44" aria-label="'+name+'"><path fill="#07142d" stroke="'+color+'" stroke-width="2" d="M2 7 20 2 38 7V26L20 42 2 26Z"/><path fill="'+color+'" fill-rule="evenodd" d="'+path+'"/></svg>'
}
export function lockerSeal27(c){
 const count=Object.keys(c.badgeBook||{}).length
 const i=ranks27.findLastIndex(([n])=>count>=n)
 return i<0?'':'<g transform="translate(251 185) rotate(5)"><svg width="35" height="39" viewBox="0 0 40 44">'+seal27(i)+'</svg></g>'
}
export function rewards27(c){
 const n=Object.keys(c.badgeBook||{}).length
 const next=ranks27.find(([goal])=>goal>n)
 return '<article class="card26"><div class="body26"><div class="seals27">'+ranks27.map(([goal,name],i)=>'<div class="'+(goal<=n?'lit':'')+'">'+seal27(i)+'<b>'+goal+'</b></div>').join('')+'</div><p>'+(next?'Do odznaki „'+next[1]+'” brakuje '+(next[0]-n)+' '+form55(next[0]-n,'medalu','medali','medali')+'.':'Kolekcja odznak kompletna.')+' Najwyższa zdobyta odznaka zdobi twoją szatnię.</p></div></article>'
}
