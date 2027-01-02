import {form55} from './count55.mjs'
import {activeStyle30} from './character.mjs'
import {art36} from './panorama.mjs'
import {comfort54,joy54} from './risk54.mjs'
import {sponsors93,goals93,season93,first93,stay93,newDeals93} from './sponsors93.mjs'
import {legacy95,top83,gain95,rows95,uses95} from './legacy95.mjs'
import {goods68,text68,parts94,has68,give68,gain74,most74,rest74,take96,walk96,show96,part96,floor96} from './goods68.mjs'
export function cashLabel(value){
  return Math.round(Number(value)*100).toLocaleString('pl-PL')+' zł'
}
// Prices in club credits, durations in appearances. Old saves have no shop.
export const boots=[
  ['Podstawowe',0,0,'Bez premii • niezniszczalne',{}],
  ['Sprinter',4,20,'Szybkość +8, technika −2',{speed:8,acceleration:8,technique:-2}],
  ['Młot',5,23,'Siła +8, szybkość −2',{strength:8,speed:-2,acceleration:-2}],
  ['Pędzel',6.5,26,'Technika +8, siła −2',{technique:8,strength:-2}],
  ['Uniwersalne',8,28,'Wszystkie atrybuty +3',{all:3}],
  ['Kontrola',10,33,'Technika +4, opanowanie +6',{technique:4,composure:6}],
  ['Podkręcenie',13.5,38,'Technika +4, wolne +8, siła −2',{technique:4,free:8,strength:-2}],
  ['Mistrzowskie',28,60,'Siła +9, technika +7, opanowanie +5',{strength:9,technique:7,composure:5}],
  ['Wkręty',7,28,'W deszczu i na śniegu technika +8, szybkość +6 • na suchym bez premii',{technique:8,speed:6,acceleration:6}],
  ['Snajper',18,42,'Siła +5, opanowanie +8',{strength:5,composure:8}]
]
// v63: the colour of each pair on the pitch, the same as in its photo.
export const shoe63=['','#92e41c','#e0212a','#21cfc6','#e2e7f2','#8a30dd','#fb6e14','#edbd2b','#c6e86a','#1f6bff']
// v50: long studs hold on a wet pitch and do nothing on a dry one.
export const studs50=8
export const wet50=sky=>['rain','storm','snow','wet'].includes(sky)
// v48: three levels of quality in every line, opened by the star level. The
// bonus grows, the price too. No pair gives more than 12 points to a skill.
export const quality48=c=>(c.highStar||0)>=7?2:(c.highStar||0)>=4?1:0
export function boot48(c,i,q=c.shop?.pairs[i]?.q??quality48(c)){
  const [name,price,duration,detail,buffs]=boots[i]
  if(!i)return {name,price,duration,detail,buffs,q:0}
  const better=n=>n>0?Math.min(12,Math.round(n*[1,1.25,1.5][q])):n
  return {q,name:name+['',' II',' III'][q],price:price*[1,1.5,2.2][q],duration:duration+q*5,
    detail:detail.replace(/\+(\d+)/g,(_,n)=>'+'+better(Number(n))),buffs:Object.fromEntries(Object.entries(buffs).map(([k,v])=>[k,better(v)]))}
}
const drinks=[
  ['Izotonik',.35,20,''],
  ['Koncentracja',.7,20,' • opanowanie +6, jedna umiejętność nie osłabnie'],
  ['Charyzma',.7,20,' • trener, drużyna i kibice +2 po meczu'],
  ['Komplet',1.2,25,' • efekty Koncentracji i Charyzmy'],
  ['Koktajl',1.5,35,' • +5 energii po trzech meczach, uraz krótszy o tydzień'],
  ['Shake mistrza',2.4,45,' • morale +5 po meczu']
]
const life=[
  ['phone','Telefon',5,'Oferty sponsorów jak przy +10 do relacji z kibicami'],
  ['bike','Rower',6,'Energia +2 po meczu'],
  ['home','Bursa klubowa',18,'Energia +6 po meczu'],
  ['flat','Mieszkanie',3500,'Energia +8 po meczu zamiast bonusu bursy'],
  ['art','Galeria',2500,'Sponsorzy +2 po meczu z aktywną umową']
]
// Permanent unlocks retain their purchase history. The current item in a
// collection supplies the effect. Only personal equipment needs servicing.
const collections=[
  ['personal','Osobiste',[['Słuchawki',15],['Konsola',35],['Laptop',75],['Studio muzyczne',150],['Aparat',240],['Chronograf',420],['Studio gamingowe',850],['Sala kinowa',1600]]],
  ['road','Pojazdy',[['Skuter',35],['Motocykl',75],['Auto miejskie',110],['Auto sportowe',300],['Limuzyna',700],['Kolekcja aut',1000],['Jacht',16000],['Odrzutowiec',55000]]],
  ['estate','Nieruchomości',[['Bungalow',4500],['Dom z ogrodem',7500],['Willa wakacyjna',12500],['Rezydencja',23000],['Hotel',35000],['Prywatna wyspa',50000],['Penthouse',65000],['Zamek',95000]]],
  ['wear','Garderoba',[['Dres',20],['Dżinsy i bluza',45],['Zimowy płaszcz',120],['Garnitur',320],['Smoking',900],['Kolekcja projektanta',2400]]]
]
// v50: every personal thing also does one small thing of its own. It stops when
// the set needs a repair.
const perks50=['Opanowanie +3 na wyjeździe','Podania w kole za 10% energii','Klub zniesie jedną odmowę więcej w negocjacjach','Kibice +1 po twoim golu',
  'Kibice +1 po wygranej','Sponsorzy +1 po wygranej','Więź z Igorem słabnie dopiero po 14 meczach','Morale +2 po porażce']
export const perk50=(c,i)=>(c.shop?.life?.personal||0)>i&&c.shop.life.durability>0
const seasons50={estate:[5,6,8,10,12,14,16,18],other:[1,1,2,3,5,7,10,14]}
// Everything the player has or could buy next, for the questions about things.
export function shelf50(c){
  const l=bag(c).life,list=life.map(([id,name,price])=>({id,name,price,owned:!!l[id],open:c.season>=(id==='flat'?4:id==='art'?14:1)&&!(id==='home'&&l.flat)}))
  for(const [key,,items] of collections)items.forEach(([name,price],j)=>{
    const lvl=l[key]||0
    list.push({id:key,j,name,price,owned:j<lvl,worn:key==='personal'&&j<lvl&&!(l.durability>0),repair:money((items[lvl-1]?.[1]||0)*.2),open:j<=lvl&&c.season>=(seasons50[key]||seasons50.other)[j]})
  })
  return list
}
export function own50(c,x,fresh){
  const l=(c.shop??=blank()).life
  if(x.j==null)l[x.id]=true
  else if(!x.owned)l[x.id]=x.j+1
  if(x.id==='personal')l.durability=fresh?100:50
}
export function base68(c){
  const l=bag(c).life
  return life.filter(([key])=>l[key]).length+(l.road||0)+(l.estate||0)+(l.personal||0)+(l.wear||0)
}
export const lifestyle=c=>base68(c)+has68(c.shop?.life).length
export const allBase68=life.length+collections.reduce((n,[,,items])=>n+items.length,0)
export const allStyle48=allBase68+goods68.length
// v93: one measure of the lifestyle, the same on the shelves, on top of the page and in the
// dressing room: everything the shop will ever sell. The projects of the legacy count level by level.
const legacy93=legacy95.map(x=>x[0])
export const all93=c=>allStyle48+base35.length+legacy93.length*top83
export function have93(c){
  const l=c.shop?.life||{}
  return lifestyle(c)+base35.filter(([key])=>l[key]).length+legacy93.reduce((n,key)=>n+Math.min(l[key]||0,top83),0)
}
export const share93=(have,all)=>have?Math.max(1,Math.floor(100*have/all)):0
export const part68=c=>share93(have93(c),all93(c))
// v94: how many things of one shelf the player has, for the medals: the first series,
// the things sold one by one and what came later.
const early94={estate:['home','flat'],road:['bike'],personal:['phone','art']}
export function owned94(c,shelf){
  const l=c.shop?.life||{}
  return (shelf==='base'?base35.filter(([key])=>l[key]).length:l[shelf]||0)+(early94[shelf]||[]).filter(key=>l[key]).length+has68(l,shelf).length
}
// v96: one sentence for every shelf with lasting effects.
const share96='Udział na karcie to część drogi do limitu, którą daje rzecz. Limit osiągasz dopiero wtedy, gdy masz wszystko, co daje dany efekt. Pasek pokazuje, ile drogi już za tobą.'
const shelves93=['Styl życia','Pojazdy','Nieruchomości','Garderoba','Dla bliskich','Zaplecze','Dziedzictwo']
// What the player has of one shelf: [bought, of all].
export function shelf93(c,title,rows){
  if(!shelves93.includes(title))return null
  if(title==='Dziedzictwo')return [have93({shop:{life:Object.fromEntries(legacy93.map(k=>[k,c.shop?.life?.[k]]))}}),legacy93.length*top83]
  return [rows.filter(r=>r.id==='buyMaintain'||/^(Posiadasz|Podarowane)$/.test(r.lock)).length,rows.length]
}
// What the shelf gives now, next to the most it can give. v95: everything lasting that is sold
// there, not only the main thing. A limit counts what the player has on all the shelves.
const shelf95={Nieruchomości:'estate',Pojazdy:'road','Styl życia':'personal',Garderoba:'wear',Zaplecze:'base'}
const main94={estate:'rest',road:'rest',personal:'win',wear:'appeal',base:'drill'}
const gains94=[['rest','Energia po meczu'],['appeal','Atrakcyjność dla sponsorów'],['win','Morale po wygranej'],['loss','Morale po porażce'],['cheer','Kibice po wygranej'],['squad','Drużyna po wygranej'],['drill','Punkty z treningu']]
const sold95=Object.fromEntries(Object.values(shelf95).map(key=>[key,gains94.filter(([what])=>what===main94[key]||goods68.some(g=>g[1]===key&&g[5][what])).sort((a,b)=>(b[0]===main94[key])-(a[0]===main94[key]))]))
const gain94=(c,key)=>{
  const now=key==='rest'?homeRest54(c):gain74(c.shop?.life,key),all=key==='rest'?comfort54:most74[key],sign=key==='drill'?'%':''
  return [show96(now,all)+sign,'+'+all+sign,...(now>=all?[100,100]:walk96(c.shop?.life,key,!!c.shop?.arrears35))]
}
const uses94=(c,title)=>{
  const list=sold95[shelf95[title]]?.map(([key,label])=>[label,...gain94(c,key)])
  return list?'<div class="uses95"><small>Masz / limit <em>Droga do limitu</em></small>'+list.map(([label,now,all,walk,read])=>'<div class="use94'+(now===all?' full95':'')+'"><span>'+label+'</span> <b>'+now+' / '+all+' <em>'+read+'%</em></b><i class="walk96" style="--n:'+walk+'%" aria-hidden="true"></i></div>').join('')+'</div>':''
}
const own93=x=>{
  if(!x)return ''
  const n=share93(...x)
  return '<div class="own93"><span>Kupione</span> <b>'+x[0]+' / '+x[1]+'</b><strong>'+n+'%</strong><i style="--n:'+n+'%"></i></div>'
}
// v48: three contracts for everyone who works with the player.
const ranks48=['','Pro','Ekspert'],terms48=[50,100,150],from48=[0,4,7]
// v87: the same promises as rows of a card. `work48` stays the one sentence of them.
const gains87={
  agent:q=>[['Pensja, gole i umowy','+'+(q+1)*10+'%'],['Minimum',cashLabel(1)]],
  coach:q=>[['Trening · wynik od 2/3','+'+(25+q*10)+'% pkt'],['Energia przed meczem','+'+(1+q)],['Ostrzega przed spadkiem umiejętności.']],
  physio:q=>[['Energia po meczu','+'+(4+q*2)]],
  psy:q=>[['Morale po meczu','+'+(3+q)],['Limit morale',joy54]],
  cook92:q=>[['Energia po meczu','+'+(2+q)]],
  media92:q=>[['Kibice po wygranej','+'+(1+q)]]
}
export const rank48=(c,key)=>c.shop?.staff?.[key]?c.shop.rank48?.[key]||0:-1
const work48={agent:q=>'+'+(q+1)*10+'% wypłaty z pensji, goli i umów, min. '+cashLabel(1),coach:q=>'Punkty z treningu +'+(25+q*10)+'% przy wyniku co najmniej 2/3 • energia +'+(1+q)+' przed każdym meczem • ostrzega, zanim umiejętność osłabnie',
  physio:q=>'Energia +'+(4+q*2)+' po meczu',psy:q=>'Morale +'+(3+q)+' po meczu, do poziomu '+joy54,cook92:q=>'Energia +'+(2+q)+' po meczu',media92:q=>'Kibice +'+(1+q)+' po wygranej'}
const staff=[
  ['agent','Agent'],
  ['coach','Trener osobisty'],
  ['physio','Fizjoterapeutka'],
  ['psy','Psycholog'],
  ['cook92','Kucharz'],
  ['media92','Menedżerka mediów']
]
// The person changes with the rank, so the name of the job follows the photo.
const who62={coach:{2:'Trenerka osobista'},physio:{1:'Fizjoterapeuta'}}
const sponsors=[
  ['Ziarno • piekarnia',30,.5],
  ['Fala • napoje',45,1],
  ['Północ • odzież',65,1.5],
  ['Orbit • elektronika',85,2],
  ['Kolec • buty',50,1],
  ['Szyk • moda',60,1],
  ['Rosa • kosmetyki',70,1.25],
  ['Klejnot • biżuteria',80,1.5],
  ...sponsors93.map(([name,,min,pay])=>[name,min,pay])
]
const deals48=4
// v54: the partner from the drinks industry sells his own goods cheaper.
const promo85=s=>s?.deals?.[1]&&!s.brands?.[1]?.8:1
export const drink85=(c,i=0)=>money(c.salary*drinks[i][1]*promo85(c.shop))
// v63: the boot brand sends its own pair, a new one when it wears out, and pays
// only for matches played in it.
export const pair63=4
function supply63(c){
  const s=c.shop,q=quality48(c),old=s.pairs[pair63],fresh=boot48(c,pair63,Math.max(q,old?.left>0?old.q||0:0))
  s.pairs[pair63]={left:fresh.duration,...(fresh.q?{q:fresh.q}:{})}
  s.wear=pair63
}
// v77: a contract lasts twenty matches, so its target and its bonus are twice as
// large. One signed before keeps its ten matches and its old target.
export const span77=20
const campaigns=[
  ['Występy',8,()=>1],
  ['Wygrane pojedynki',5,r=>r.wonDuels||0],
  ['Zwycięstwa',4,r=>Number(r.score[0]>r.score[1])],
  ['Gole i asysty',6,r=>(r.goals||0)+(r.assists||0)],
  ['Celne strzały',12,r=>r.onTarget||0],
  ['Oceny od 7,0',5,r=>Number(r.rating>=7)],
  ['Celne podania',25,r=>r.completedPasses||0],
  ['Oceny od 8,5',2,r=>Number(r.rating>=8.5)],
  ...sponsors93.map((_,j)=>goals93[j%goals93.length])
]
const target77=(s,i)=>{const [name,limit,score]=campaigns[i],times=s.deals[i]&&!s.span77?.[i]?1:2;return [name,limit*times,score,times]}
const money=n=>Math.round(n*100)/100
// Local partners guarantee a minimum fee while entry-level wages are low.
export function sponsorFee(c,base){
  if(!c.world)return base
  const indexed=base*(1+.13*(c.salary-1))
  // v54: a happy partner pays a fifth more, a cool one a tenth less.
  return money(Math.min(indexed,base*c.salary*.08)*(.7+Math.max(33,c.ties[4]||0)/200)*(1+gain95(c.shop?.life,'brands')/100)*(c.b96?.brands?1.1:1))
}
// Facilities at home. Small, permanent and mostly about keeping the level.
const base35=[
  ['gym35','Siłownia domowa',600,3,'Umiejętności słabną dopiero po 18 meczach bez treningu, nie po 12'],
  ['spa35','Gabinet odnowy',1500,5,'Energia po meczu · udział '+part96('rest',3)+'%'],
  ['pitch35','Boisko treningowe',4000,7,'Punkty z treningu +10%'],
  ['video35','Analityk wideo',9000,9,'Doświadczenie z meczów +20%']
]
// Houses and cars cost 3% of their price a season.
const keep35=price=>price<100?0:Math.round(price*.03)
export function upkeep35(c){
  const l=c.shop?.life||{}
  const owned=collections.filter(([key])=>key==='road'||key==='estate').flatMap(([key,,items])=>items.slice(0,l[key]||0).map(i=>i[1]))
  if(l.flat)owned.push(3500)
  owned.push(...has68(l).filter(g=>g[1]==='road'||g[1]==='estate').map(g=>g[3]))
  return owned.reduce((sum,price)=>sum+keep35(price),0)
}
const cap=n=>Math.min(100,Math.max(0,n))
// v96: `f96` marks a career that starts with the new count of the lasting effects.
const blank=()=>({wear:0,pairs:{},life:{f96:0},staff:{},deals:{}})
// A save from an older version may lack a drawer of the shop. The first screen looks
// into all of them, so they are filled in here.
const bag=c=>{
  if(!c.shop)return blank()
  for(const [key,empty] of Object.entries(blank()))c.shop[key]??=empty
  floor96(c.shop.life)
  return c.shop
}

export const bag85=c=>{c.shop??=blank();return bag(c)}

// The panel and the transaction handler use the same availability checks.
// Rebuild at purchase time so an old button cannot bypass the current price.
const games87=n=>n+' '+form55(n,'mecz','mecze','meczów')
const left87=n=>'Do końca umowy · '+games87(n)
export function catalog(c){
  const s=bag(c),groups=[]
  let rows
  function group(title,help){
    rows=[]
    groups.push({title,help,rows})
  }
  function item(id,name,detail,price,action,lock,apply){
    rows.push({id:'buy'+id,name,detail,price,action,lock,apply})
  }
  const promo=promo85(s)
  group('Napoje','Jeden napój przed każdym meczem i jeden w przerwie. Działa od razu. Cena zależy od pensji.'+(promo<1?' Sponsor napojów daje ci 20% zniżki.':''))
  drinks.forEach(([name,rate,energy,effect],i)=>{
    const price=drink85(c,i)
    item('Drink'+i,name,'Energia +'+energy+effect,price,'Wypij',
      s.drink!=null?(s.drink===i?'Wypito':'Limit'):!i&&c.energy>=100?'Pełna energia':'',()=>{
        c.energy=cap(c.energy+energy)
        s.drink=i
        if(i===1||i===3)refresh54(c)
        if(i===4){
          s.tonic54=3
          const h=c.health
          if(h?.injury&&h.until!=null&&!h.tonic54){h.until-=10;h.tonic54=true}
        }
      })
  })
  item('Stock','Izotonik do torby','W zapasie: '+(s.stock||0)+' • wypij w szatni lub w przerwie',money(c.salary*.35*promo),'Do torby','',()=>{
    s.stock=(s.stock||0)+1
  })
  item('Pack','Zgrzewka izotoników','Pięć sztuk w cenie czterech',money(c.salary*1.4*promo),'Do torby','',()=>{
    s.stock=(s.stock||0)+5
  })
  rows.sort((a,b)=>a.price-b.price)
  group('Buty','Ceny rosną wraz z umiejętnościami i pensją. Lepsze wersje otwierają się od 4. i 7. gwiazdy. Przez ostatnie 3 mecze premia maleje. Każdą parę można naprawić raz.')
  boots.forEach((_,i)=>{
    const p=s.pairs[i]
    const owned=!i||p?.left>0
    let {name,price,duration,detail,q}=boot48(c,i,owned?undefined:quality48(c))
    const repair=i&&p&&!p.repaired&&p.left<duration
    const development=Math.max(0,(c.ability.reduce((a,b)=>a+b,0)/c.ability.length-20)/100)
    price=money(Math.max(price*(1+development*.7+Math.min(2,Math.max(0,c.salary-2)*.08)),c.salary*price/28*1.2))
    const count=(c.goals||0)+(c.assists||0)
    const gate=owned?'':i===7&&count<10?'Gole + asysty w karierze · '+count+'/10':
      i===6&&c.ability[4]<25?'Rzuty wolne · '+c.ability[4]+'/25':
      i===5&&c.played<5?'Występy · '+c.played+'/5':''
    item('Boot'+i,name,(gate?'Odblokuj · '+gate+' • ':'')+detail+(i?' • mecze: '+(p?.left??duration)+'/'+duration:''),owned?0:price,
      owned?'Załóż':'Kup',s.wear===i?'Na nogach':gate?'Zamknięte':'',()=>{
        if(!owned)s.pairs[i]=q?{left:duration,q}:{left:duration}
        s.wear=i
        if(s.gone62)delete s.gone62.boots
      })
    if(repair){
      const extra=Math.min(10,duration-p.left)
      item('Fix'+i,'Szewc • '+name,'Trwałość +'+extra,Math.ceil(price/4),'Napraw','',()=>{
        p.left+=extra
        p.repaired=true
      })
    }
  })
  // v63: shin pads protect, wristbands are only for the look.
  item('Pads63','Ochraniacze',s.pads63?'Mecze: '+s.pads63+'/40':'Ryzyko kontuzji −20% przez 40 meczów',money(Math.max(12,c.salary*1.5)),'Kup',s.pads63>10?'W torbie':'',()=>{s.pads63=40})
  item('Bands63','Opaski na nadgarstki',s.bands63?'Widać je na boisku'+(s.bands63.on?' · na rękach':''):'Tylko dla wyglądu, widać je na boisku',s.bands63?0:15,s.bands63?s.bands63.on?'Zdejmij':'Załóż':'Kup','',()=>{s.bands63={on:!s.bands63?.on}})
  // v95: his own pairs first, each with its repair, then what is for sale, the cheapest first.
  const pair95=r=>/^buyFix/.test(r.id)||r.action==='Załóż'?0:r.lock?2:1
  rows.sort((a,b)=>pair95(a)-pair95(b)||(pair95(a)?a.price-b.price:0))
  const style=activeStyle30(c)
  group('Sponsorzy',(style?.appeal?style.name+' · atrakcyjność +'+style.appeal+'. ':'')+'Atrakcyjność dla marek uwzględnia kibiców, telefon, styl życia i fundację. Najwyżej cztery umowy naraz, każda na 20 meczów. Stawka zależy od pensji, marki i relacji. Wygrana daje +3 do relacji, porażka −6. Każdy cel płaci raz w trakcie umowy. Poniżej 33 marki odchodzą i wracają dopiero po 15 meczach. Nowa umowa podnosi relację co najmniej do 45. Od 2. sezonu co sezon zgłaszają się nowe marki.')
  const appeal=appeal54(c)+(style?.appeal||0)+gain95(s.life,'appeal')+c.ties[2]+(s.life.phone?10:0)+(s.life.wear||0)+Math.floor(base68(c)/2)+Math.floor(gain74(s.life,'appeal'))
  groups.at(-1).summary='Aktywne umowy · '+Object.keys(s.deals).length+' / '+deals48
  const news93=newDeals93(c)
  sponsors.forEach(([name,min,pay],i)=>{
    const from=season93(i)
    if(i>=first93&&!s.deals[i]&&(!c.world||c.season>=from+stay93))return
    const tier=i>=first93?0:s.brands?.[i]??Math.min(2,Math.floor((c.highStar||0)/3))
    if(tier)name=[[],['Rytm • audio','Puls • sport','Biegun • turystyka','Piksel • gry'],['Aero • lotnictwo','Prąd • motoryzacja','Horyzont • podróże','Zenit • zegarki']][tier][i]||name
    const [goal,limit,,times]=target77(s,i),done=s.targets?.[i]||0
    const rate=sponsorFee(c,pay*(1+tier*.3))
    const details=c.world?' · '+(done>=limit?'Cel wykonany':goal+' '+done+'/'+limit+' · premia '+cashLabel(money(rate*times))):''
    item('Deal'+i,name,'+'+cashLabel(rate)+' za mecz'+(s.deals[i]?'':' • atrakcyjność '+appeal+'/'+min)+(i===4?' • daje parę „'+boots[pair63][0]+'” i płaci tylko za mecze w niej':'')+details,0,'Podpisz',
      s.deals[i]?left87(s.deals[i]):c.season<from?'Od sezonu '+from:s.block54?.[i]>c.played?'Marka obrażona · wróci za '+(s.block54[i]-c.played)+' spotk.':appeal<min?'Brak oferty':Object.keys(s.deals).length>=deals48?'Limit 4 umów':'',()=>{
        ;(s.brands??={})[i]=tier
        ;(s.names??={})[i]=name
        s.deals[i]=span77
        ;(s.span77??={})[i]=true
        if(i===4){s.kit63=true;supply63(c)}
        ;(s.targets??={})[i]=0
        c.ties[4]=Math.max(45,c.ties[4])
      })
    rows.at(-1).duration=s.deals[i]?0:span77
    rows.at(-1).order93=s.deals[i]?0:c.season<from?4:news93.includes(name)?1:rows.at(-1).lock?3:2
    rows.at(-1).rate93=rate
    rows.at(-1).facts=[
      ['Stawka za mecz','+'+cashLabel(rate)],
      !s.deals[i]&&['Atrakcyjność',appeal+' / '+min],
      c.world&&[goal,done>=limit?'Cel wykonany':done+' / '+limit],
      c.world&&done<limit&&['Premia','+'+cashLabel(money(rate*times))],
      i===4&&['Buty „'+boots[pair63][0]+'” w pakiecie. Płatne tylko mecze w tej parze.']
    ]
  })
  // Contracts first, then the new brands, then the best pay.
  rows.sort((a,b)=>a.order93-b.order93||b.rate93-a.rate93)
  group('Sztab','Umowa na 50 meczów. Od 4. gwiazdy dostępny jest poziom Pro na 100 meczów, od 7. Ekspert na 150. Ceny rosną razem z pensją.')
  for(const [key,name] of staff)ranks48.forEach((rank,q)=>{
    const hired=s.staff[key],mine=hired&&(s.rank48?.[key]||0)===q
    if((c.highStar||0)<from48[q]&&!mine)return
    item('Hire'+key+(q||''),(who62[key]?.[q]||name)+(rank?' • '+rank:''),work48[key](q),money(Math.max(Math.min(75,25+5*c.salary),c.salary*(key==='agent'?5:4))*[1,3.4,7][q]),'Zatrudnij',
      mine?left87(hired):hired?'Masz umowę':'',()=>{s.staff[key]=terms48[q];if(s.gone62)delete s.gone62[key];if(q)(s.rank48??={})[key]=q;else if(s.rank48)delete s.rank48[key]})
    rows.at(-1).facts=[['Czas umowy',games87(terms48[q])],...gains87[key](q)]
  })
  const staff95=r=>!r.lock?1:r.lock==='Masz umowę'?2:0
  rows.sort((a,b)=>staff95(a)-staff95(b)||a.price-b.price)
  // v68: bought once, in any order. What opened this season stands first, then the rest
  // that is for sale, what waits for a later season and what the player already owns.
  const goods=shelf=>{
    if(c.world)for(const [key,where,name,price,season,does] of goods68)if(where===shelf){
      item('own68'+key,name,text68(does),price,shelf==='gift'?'Podaruj':'Kup',
        s.life[key]?shelf==='gift'?'Podarowane':'Posiadasz':c.season<season?'Od sezonu '+season:does.love&&!c.life?.since?'Wymaga związku':'',()=>{s.life[key]=true;give68(c,does)})
      rows.at(-1).parts=parts94(does)
    }
  }
  // v95: what can be bought now stands first, from the cheapest, then what waits, then what he owns.
  const done=r=>/^(Posiadasz|Podarowane)$/.test(r.lock)?3:r.lock?.startsWith('Od sezonu')?2:r.lock?1:0
  const byPrice95=(a,b)=>done(a)-done(b)||a.price-b.price
  for(const [key,title,items] of collections){
    const cost35=has68(s.life,key).reduce((n,g)=>n+(key==='road'||key==='estate'?keep35(g[3]):0),0)+keep35(key==='estate'&&s.life.flat?3500:0)+items.slice(0,key==='personal'||key==='wear'?0:s.life[key]||0).reduce((n,i)=>n+keep35(i[1]),0)
    group(key==='personal'?'Styl życia':title,'Każdy zakup zostaje w kolekcji.'+(key==='personal'?' W serii działa najlepszy zdobyty bonus. Każda rzecz dokłada własny drobny efekt. Morale z rzeczy rośnie najwyżej do '+joy54+'.':key==='wear'?' W serii działa najlepszy zdobyty bonus.':' Rower i dach nad głową dają energię od razu, jak dotąd.')+' '+share96+(key==='personal'||key==='wear'?'':' Utrzymanie to 3% ceny na sezon, na razie '+cashLabel(cost35)+'.'))
    if((key==='road'||key==='estate'))groups.at(-1).summary='Utrzymanie · '+cashLabel(cost35)+' / sezon'
    if(key==='estate'&&s.arrears35)item('Arrears','Zaległe utrzymanie','Domy i pojazdy nie dają regeneracji, dopóki rachunek czeka',s.arrears35,'Zapłać','',()=>{delete s.arrears35})
    for(const [id,name,price,detail] of life){
      if((id==='bike'?'road':['home','flat'].includes(id)?'estate':'personal')!==key)continue
      const season=id==='flat'?4:id==='art'?14:1
      item('Life'+id,name,detail,price,'Kup',s.life[id]?'Posiadasz':c.season<season?'Od sezonu '+season:'',()=>{s.life[id]=true})
      rows.at(-1).parts=[['Na stałe',detail]]
    }
    const lvl=s.life[key]||0
    if(c.world)items.forEach(([name,price],j)=>{
      const season=(seasons50[key]||seasons50.other)[j]
      const detail=key==='personal'?'Morale po meczu +'+(j+1)+' przez 50 występów • '+perks50[j]:key==='wear'?'Atrakcyjność dla sponsorów +'+(j+1):'Energia po meczu · udział '+part96('rest',1)+'%'
      if(key==='personal'&&j===lvl-1&&!s.life.durability){
        item('Maintain',name,'Posiadasz · odnów na 50 spotkań',money(price*.2),'Odnów','',()=>{s.life.durability=50})
        return
      }
      const lock=j<lvl?'Posiadasz':c.season<season?'Od sezonu '+season:j>lvl?'Najpierw kup · '+items[j-1][0]:''
      item('Tier'+key+j,name,detail,price,'Kup',lock,()=>{
        s.life[key]=j+1
        if(key==='personal')s.life.durability=50
      })
      if(key!=='personal')rows.at(-1).parts=[['Na stałe',detail]]
    })
    goods(key)
    rows.sort(byPrice95)
  }
  if(c.world){
    group('Dla bliskich','Prezenty działają od razu i zbliżają do ludzi, którzy są z tobą poza boiskiem.')
    goods('gift')
    rows.sort(byPrice95)
  }
  if(c.world){
    group('Zaplecze','Twoje własne miejsce do pracy. Kupujesz raz, działa do końca kariery. '+share96)
    for(const [key,name,price,season,detail] of base35){
      item('Base'+key,name,detail,price,'Kup',s.life[key]?'Posiadasz':c.season<season?'Od sezonu '+season:'',()=>{s.life[key]=true})
      rows.at(-1).parts=[['Na stałe',detail]]
    }
    goods('base')
    rows.sort(byPrice95)
  }
  if(c.world&&c.season>=3){
    group('Dziedzictwo','Rozwijasz lokalny futbol, a każdy poziom daje ci premię na stałe. Poziomy 5 i 10 dokładają drugą. Premie działają do końca kariery w każdym klubie i nie wliczają się do limitów innych półek.')
    for(const [key,name,cost,,,gift] of legacy95){
      // v83: the card says how far it goes. A career from before the limit keeps what it has built.
      const level=s.life[key]||0,facts=rows95(s.life,key)
      item('Legacy'+key,name,facts.map(f=>f.join(' ')).join(' • '),cost*(Math.min(level,top83-1)+1),level?'Rozbuduj':'Zbuduj',level>=top83?'Najwyższy poziom':'',()=>{
        s.life[key]=level+1
        if(c.pledge22?.i===3)c.pledge22.count++
        c.morale=cap(c.morale+(gift.mood||0))
        c.ties[2]=cap(c.ties[2]+(gift.fans||0))
      })
      rows.at(-1).facts=facts
      rows.at(-1).level95=level
    }
    rows.sort((a,b)=>(a.lock?1:0)-(b.lock?1:0)||a.price-b.price)
  }
  return groups
}

// Everything that opened this season and is not in the player's hands yet.
export function news68(c){
  if(!c.world||c.season<2)return []
  const l=c.shop?.life||{}
  return [...life.filter(([id])=>!l[id]&&(id==='flat'?4:id==='art'?14:1)===c.season).map(x=>x[1]),
    ...collections.flatMap(([key,,items])=>items.filter((_,j)=>j>=(l[key]||0)&&(seasons50[key]||seasons50.other)[j]===c.season).map(x=>x[0])),
    ...base35.filter(([key,,,season])=>!l[key]&&season===c.season).map(x=>x[1]),
    ...goods68.filter(g=>g[4]===c.season&&!l[g[0]]).map(g=>g[2])]
}

const escapeHtml=value=>String(value).replaceAll("&","&amp;").replaceAll("<","&lt;").replaceAll(">","&gt;")
export function drinkFromBag(c){
  if(c.stage!=='hub'||c.seed!=null||c.event||c.energy>=100||!c.shop?.stock||c.shop.drink!=null)return false
  const gain=Math.min(20,100-c.energy)
  c.shop.stock--
  c.shop.drink=0
  c.energy+=gain
  c.log.unshift('Izotonik z torby · energia +'+gain+'%')
  return true
}
// Items outside the photo sheet of the shop have photos of their own.
const photos36={...Object.fromEntries(goods68.map(g=>[g[2],g[6]])),Ochraniacze:'ochraniacze','Opaski na nadgarstki':'opaski-reka','Zgrzewka izotoników':'zgrzewka','Studio muzyczne':'studio','Kolekcja aut':'kolekcja-aut',Galeria:'obrazy','Siłownia domowa':'silownia','Gabinet odnowy':'odnowa','Boisko treningowe':'boisko','Analityk wideo':'analityk','Bursa klubowa':'bursa',Mieszkanie:'mieszkanie',
  Kucharz:'n-kucharz','Menedżerka mediów':'n-media','Centrum młodych talentów':'n-talenty','Szkółki w całym kraju':'n-szkolki','Fundusz dla szpitali':'n-fundusz','Stadion dla rodzinnego miasta':'n-stadion-miasta','Shake mistrza':'n-szejk',
  Agent:'agent','Akademia juniorów':'akademia','Fundacja sportowa':'fundacja','Zaległe utrzymanie':'naprawa',
  'Rytm • audio':'rytm','Puls • sport':'puls','Biegun • turystyka':'biegun','Piksel • gry':'piksel','Aero • lotnictwo':'aero','Prąd • motoryzacja':'prad','Horyzont • podróże':'horyzont','Zenit • zegarki':'zenit','Kolec • buty':'kolec','Szyk • moda':'szyk','Rosa • kosmetyki':'rosa','Klejnot • biżuteria':'klejnot',
  ...Object.fromEntries(sponsors93.map(b=>[b[0],b[1]])),
  Dres:'dres','Dżinsy i bluza':'bluza','Zimowy płaszcz':'plaszcz',Garnitur:'garnitur',Smoking:'smoking','Kolekcja projektanta':'projektant'}
const hired62={agent:['agent-pro','agent-ekspert'],coach:['trener-pro','trener-ekspert'],physio:['fizjo-pro','fizjo-ekspert'],psy:['psycholog-pro','psycholog-ekspert'],cook92:['n-kucharz-pro','n-kucharz-ekspert'],media92:['n-media-pro','n-media-ekspert']}
const slots=['Telefon','Laptop','Słuchawki','Konsola','Aparat','Chronograf','Studio gamingowe','Sala kinowa','Rower','Skuter','Motocykl','Auto miejskie','Limuzyna','Auto sportowe','Jacht','Odrzutowiec',
  ...collections[2][2].map(([name])=>name)]
// The picture of one thing as the header of a question about it.
export const scene50=name=>{const slot=slots.indexOf(name);return photos36[name]??'goods '+(1+slot%4*32.67)+'% '+(1+Math.floor(slot/4)*19.6)+'%'}
export function picture(id,name){
  if(photos36[name])return art36(photos36[name])
  const slot=slots.indexOf(name),n=Number(id.at(-1))
  // v76: a file of its own for every photo, so it fills a card of any height.
  if(slot>=0)return art36('k-rzecz'+slot)
  if(id.startsWith('buyBoot'))return n===9?art36('n-snajper'):n===studs50?art36('korki-deszcz'):art36('k-but'+n)
  if(id.startsWith('buyDrink'))return art36('k-napoj'+n)
  // v62: a photo of its own for every rank of the staff.
  const hired=/^buyHire([a-z]+(?:92)?)([12])$/.exec(id)
  if(hired)return art36(hired62[hired[1]][hired[2]-1])
  if(id.startsWith('buyDeal'))return art36('k-sztab'+(3+n))
  if(id.startsWith('buyHireagent'))return art36('agent')
  return art36({buyStock:'k-napoj5',buyHirecoach:'k-sztab0',buyHirephysio:'k-sztab1',buyHirepsy:'k-sztab2'}[id.replace(/\d$/,'')]||'k-sztab7')
}
const shelves={Garderoba:art36('garderoba'),Napoje:'shot2',Buty:art36('buty'),Sponsorzy:'shot4',Sztab:'shot5','Styl życia':art36('styl-zycia'),Pojazdy:'shot6',Nieruchomości:art36('nieruchomosci'),Zaplecze:art36('zaplecze'),'Dla bliskich':art36('dla-bliskich'),Dziedzictwo:art36('dziedzictwo')}
export function giftDrink46(c,why){
  c.shop??=blank()
  c.shop.stock=(c.shop.stock||0)+1
  c.log.unshift('Izotonik do torby · '+why)
}
// v81: whatever the player can still buy tells its price, also while it waits. The price
// stands first: after „Najpierw kup · Motocykl” it would read as the price of the motorcycle.
const waits81=/^(Od sezonu|Najpierw kup|Wymaga związku|Zamknięte)/
// `only`: the shelves of one chapter of the page.
// `swap`: another button for one card, { id of the card: html }.
function facts87(facts){
  return '<div class="facts87">'+facts.filter(Boolean).map(([label,value])=>'<div><span>'+escapeHtml(label)+'</span>'+(value==null?'':'<b>'+escapeHtml(String(value))+'</b>')+'</div>').join('')+'</div>'
}
export function shopPanel(c,only,swap={}){
  const fresh=[...news68(c),...newDeals93(c)]
  // v74: a shelf shows what the player can have now and what opens within two seasons.
  const later=r=>Number(/^Od sezonu (\d+)$/.exec(r.lock)?.[1]||0)>c.season+2
  return catalog(c).filter(g=>!only||only.includes(g.title)).map(({title,help,summary,rows:all})=>{
    const rows=all.filter(r=>!later(r)),more=all.length-rows.length
    const brief=!['Napoje','Buty'].includes(title)
    const rules=help+(more?' <b>Kolejne sezony: jeszcze '+more+'.</b>':'')
    const intro=brief?'<details class="guide"><summary>'+(summary||(title==='Sztab'?'Poziomy i czas umowy':title==='Dziedzictwo'?'Jak to działa?':more?'Bonusy i kolejne sezony':'Bonusy'))+'</summary><p>'+rules+'</p>'+(title==='Dziedzictwo'?facts87(uses95(c.shop?.life).map(([label,now,all])=>[label,now+' / '+all])):'')+'</details>':'<p>'+rules+'</p>'
    return (
    '<div class="shelf'+(brief?' brief87':'')+'"><div class="friendly '+shelves[title]+'"><strong>'+title+'</strong>'+
    '<div class="steps"><button class="step" aria-label="Poprzednia oferta">‹</button><output></output><button class="step" aria-label="Następna oferta">›</button></div></div>'+own93(shelf93(c,title,all))+uses94(c,title)+intro+
    '<div class="rail" tabindex="0" role="region" aria-label="'+title+'">'+
    rows.map(({id,name,detail,price,action,lock,facts,parts,duration,level95})=>
      '<div class="product"><div class="friendly offerPic '+picture(id,name)+'">'+(!/^(Posiadasz|Podarowane)$/.test(lock)&&fresh.includes(name)?'<i class="tag68">Nowe</i>':'')+'<strong>'+name+'</strong>'+
      (duration?'<small>'+duration+' meczów</small>':'')+(level95==null?'':'<i class="level95" aria-hidden="true">'+Array.from({length:top83},(_,i)=>'<b'+(i<level95?' class="on"':'')+'></b>').join('')+'</i>')+
      (facts?'</div>'+facts87(facts):parts?parts.map(([when,what],i)=>'<small class="part94'+(when==='Na stałe'?' on':'')+'"><b>'+when+'</b> <span>'+escapeHtml(what)+'</span></small>').join('')+'</div>':'<small>'+escapeHtml(detail)+'</small></div>')+
      (swap[id]||'<button class="primary'+(waits81.test(lock)?' wait81':'')+'" data-id="'+id+'" '+(lock||price>c.cash?'disabled':'')+'>'+
      (price&&waits81.test(lock)?cashLabel(price).replaceAll(' ','\u00a0')+' · '+escapeHtml(lock):escapeHtml(lock)||action+(price?' · '+cashLabel(price):''))+'</button>')+'</div>').join('')+'</div></div>')}).join('')
}

export function shopAction(c,id){
  if(c.stage!=='hub'||c.seed!=null)return false
  const first=!c.shop
  if(first)c.shop=blank()
  if(/^buyTier(personal|estate|road|wear)$/.test(id))id+=c.shop.life[id.slice(7)]||0
  const row=catalog(c).flatMap(g=>g.rows).find(r=>r.id===id)
  if(!row||row.lock||!(row.price>=0&&row.price<=c.cash)){
    if(first)delete c.shop
    return false
  }
  row.apply()
  c.cash=money(c.cash-row.price)
  if(c.world){
    c.finances??=[]
    if(c.finances.at(-1)?.season!==c.season)c.finances.push({season:c.season,appearances:0,wages:0,awards:0,expenses:0})
    c.finances.at(-1).expenses+=row.price
  }
  c.log.unshift(row.name+' • '+row.action+(row.price?' −'+cashLabel(row.price):''))
  return true
}

export function shopSetup(c,config){
  const s=bag(c)
  config.inventory={...config.inventory,drinks:config.trial?0:s.stock||0}
  if(config.trial)return config
  config.boots63=shoe63[s.wear||0]
  config.bands63=!!s.bands63?.on
  // Studs are for a wet pitch: on a dry one they play like the free pair.
  const factor=s.wear===studs50&&!config.wet50?0:Math.min(1,(s.pairs[s.wear]?.left||0)/4)
  const {buffs}=boot48(c,s.wear)
  const focus=s.drink===1||s.drink===3
  for(const key of Object.keys(config.attrs)){
    const delta=(buffs[key]??buffs.all??0)*factor+(key==='composure'?(focus?6:0)+(config.away50&&perk50(c,0)?3:0):0)
    // v54: a point on the label is a point of the skill, not nearly two.
    config.attrs[key]=Math.min(1,config.attrs[key]+delta*.006)
  }
  config.free=Math.min(1,config.free+(buffs.free??buffs.all??0)*factor*.006)
  return config
}

// Houses, cars, a bike and the spa together: rest at home has a limit.
export function homeRest54(c){
  const s=c.shop,l=s?.life
  return l?rest74(l,!!s.arrears35):0
}
// Things and a psychologist help when it is bad. They do not make a champion's mood.
const cheer54=(now,n)=>now>=joy54?now:Math.min(joy54,now+n)
// The most neglected skill is as fresh as after a session.
function refresh54(c){
  const idle=c.ability.map((_,n)=>c.played-(c.lastTraining?.[n]??0)),n=idle.indexOf(Math.max(...idle))
  ;(c.lastTraining??={})[n]=c.played
}
const appeal54=c=>c.world?Math.round((c.form||0)*1.5):0
export function shopRound(c,r,pay=c.salary+c.bonus*r.goals){
  const s=c.shop
  if(!s)return
  const log=line=>c.log.push(line)
  if(r.drinkUsed&&s.stock>0)s.stock--
  const worn63=s.wear
  if(s.pads63&&!--s.pads63){delete s.pads63;log('Ochraniacze się zużyły')}
  if(s.wear){
    const p=s.pairs[s.wear]
    log(boot48(c,s.wear).name+' • pozostałe mecze: '+(--p.left))
    if(!p.left){
      if(s.wear===pair63&&s.kit63&&s.deals[4]>1){supply63(c);log('Kolec • nowa para na kolejne mecze')}
      else{s.wear=0;s.gone62={...s.gone62,boots:1}}
    }
  }
  if(s.drink===2||s.drink===3){
    for(let i=0;i<3;i++)c.ties[i]=cap(c.ties[i]+2)
    log('Charyzma • trener, drużyna i kibice +2')
  }
  if(s.drink===5)c.morale=cheer54(c.morale,5)
  if(s.life.durability){
    c.morale=cheer54(c.morale,s.life.personal+(perk50(c,7)&&r.score[0]<r.score[1]?2:0))
    if(perk50(c,3)&&r.goals)c.ties[2]=cap(c.ties[2]+1)
    if(perk50(c,4)&&r.score[0]>r.score[1])c.ties[2]=cap(c.ties[2]+1)
    if(perk50(c,5)&&r.score[0]>r.score[1]&&Object.keys(s.deals).length)c.ties[4]=cap(c.ties[4]+1)
    if(--s.life.durability===0)log('Sprzęt osobisty wymaga odnowienia')
  }
  const won68=r.score[0]>r.score[1],lost68=r.score[0]<r.score[1],lift68=won68?take96(s,'win')+gain95(s.life,'win'):lost68?take96(s,'loss')+gain95(s.life,'loss'):0
  if(lift68)c.morale=cheer54(c.morale,lift68)
  if(won68)c.ties[2]=cap(c.ties[2]+take96(s,'cheer')+gain95(s.life,'cheer')+(s.staff.media92?1+rank48(c,'media92'):0))
  if(won68)c.ties[1]=cap(c.ties[1]+take96(s,'squad')+gain95(s.life,'squad'))
  const recovery=take96(s,'rest',!!s.arrears35)+gain95(s.life,'rest')+(s.staff.physio?4+2*rank48(c,'physio'):0)+(s.staff.cook92?2+rank48(c,'cook92'):0)+(s.tonic54?5:0)
  if(s.tonic54&&!--s.tonic54)delete s.tonic54
  delete s.drink
  if(recovery){
    log('Dodatkowa regeneracja +'+Math.min(100-c.energy,recovery))
    c.energy=cap(c.energy+recovery)
  }
  if(s.staff.psy)c.morale=cheer54(c.morale,3+rank48(c,'psy'))
  if(s.life.academy&&r.assists>0)c.ties[1]=cap(c.ties[1]+Math.min(3,s.life.academy))
  let income=0,bonus=0
  const active=Object.keys(s.deals)
  if(active.length){
    const [a,b]=r.score
    const change=Math.sign(a-b)*(a>b?3:6)+(s.life.art?2:0)
    c.ties[4]=cap(c.ties[4]+change)
    for(const i of active){
      const rate=sponsorFee(c,sponsors[i][2]*(1+(s.brands?.[i]||0)*.3)),duty=i==='4'&&s.kit63&&worn63!==pair63
      if(duty){c.ties[4]=cap(c.ties[4]-3);log('Kolec • mecz w innych butach, bez wypłaty, relacja −3')}
      else income+=rate
      if(c.world){
        const [,limit,score,times]=target77(s,i),paid=money(rate*times)
        const old=(s.targets??={})[i]||0
        const current=s.targets[i]=Math.min(limit,old+score(r))
        if(current===limit&&old<limit){
          bonus+=paid
          ;(r.campaigns??=[]).push(['Cel · '+(s.names?.[i]||sponsors[i][0]).split(' • ')[0],paid])
        }
      }
      const left=c.ties[4]<33
      if(--s.deals[i]===0||left){
        // A brand that walks away does not come back next week.
        if(left)(s.block54??={})[i]=c.played+15
        delete s.deals[i]
        if(i==='4')delete s.kit63
        if(s.span77)delete s.span77[i]
        if(s.brands)delete s.brands[i]
        if(s.targets)delete s.targets[i]
        log('Koniec umowy • '+(s.names?.[i]||sponsors[i][0]))
      }
    }
    log('Sponsorzy +'+cashLabel(income)+' • relacja '+c.ties[4])
  }
  if(c.report)c.report.sponsorPay=income
  // v95: clubs share what they pay for the graduates of the centre.
  const grads95=money(pay*gain95(s.life,'grads')/100)
  if(grads95)log('Wychowankowie • premia +'+cashLabel(grads95))
  if(grads95&&c.report)c.report.grads95=grads95
  if(s.staff.agent){
    const fee=Math.ceil((pay+income)*(1+rank48(c,'agent'))/10)
    income+=fee
    log('Agent • premia +'+cashLabel(fee))
  }
  c.cash=money(c.cash+income+grads95+bonus)
  for(const key of Object.keys(s.staff))if(--s.staff[key]===0){delete s.staff[key];if(s.rank48)delete s.rank48[key];s.gone62={...s.gone62,[key]:1}}
}
