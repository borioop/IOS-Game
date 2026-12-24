import {activeStyle30} from './character.mjs'
export function cashLabel(value){
  return Math.round(Number(value)*100).toLocaleString('pl-PL')+' zł'
}
// Prices in club credits, durations in appearances. Old saves have no shop.
const boots=[
  ['Podstawowe',0,0,'Bez premii • niezniszczalne',{}],
  ['Sprinter',4,20,'Szybkość +8, technika −2',{speed:8,acceleration:8,technique:-2}],
  ['Młot',5,23,'Siła +8, szybkość −2',{strength:8,speed:-2,acceleration:-2}],
  ['Pędzel',6.5,26,'Technika +8, siła −2',{technique:8,strength:-2}],
  ['Uniwersalne',8,28,'Wszystkie atrybuty +3',{all:3}],
  ['Kontrola',10,33,'Technika +4, opanowanie +6',{technique:4,composure:6}],
  ['Podkręcenie',13.5,38,'Technika +4, wolne +8, siła −2',{technique:4,free:8,strength:-2}],
  ['Mistrzowskie',28,60,'Siła +9, technika +7, opanowanie +5',{strength:9,technique:7,composure:5}]
]
const drinks=[
  ['Izotonik',.35,20,''],
  ['Koncentracja',.7,20,' • opanowanie +6'],
  ['Charyzma',.7,20,' • trener, drużyna i kibice +2 po meczu'],
  ['Komplet',1.2,25,' • efekty Koncentracji i Charyzmy'],
  ['Koktajl',1.5,35,' • dodatkowo +15 energii po meczu']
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
  ['personal','Osobiste','panels shot5',[['Słuchawki',15],['Konsola',35],['Laptop',75],['Studio muzyczne',150],['Aparat',240],['Chronograf',420],['Studio gamingowe',850],['Sala kinowa',1600]]],
  ['road','Pojazdy','clubArt shot1',[['Skuter',35],['Motocykl',75],['Auto miejskie',110],['Auto sportowe',300],['Limuzyna',700],['Kolekcja aut',1000],['Jacht',16000],['Odrzutowiec',55000]]],
  ['estate','Nieruchomości','clubArt shot0',[['Bungalow',4500],['Dom z ogrodem',7500],['Willa wakacyjna',12500],['Rezydencja',23000],['Hotel',35000],['Prywatna wyspa',50000],['Penthouse',65000],['Zamek',95000]]]
]
export function lifestyle(c){
  const l=bag(c).life
  return life.filter(([key])=>l[key]).length+(l.road||0)+(l.estate||0)+(l.personal||0)
}
const staff=[
  ['agent','Agent','+10% wypłaty z pensji, goli i umów, min. '+cashLabel(1)],
  ['coach','Trener osobisty','Punkty z treningu +25% przy wyniku co najmniej 2/3'],
  ['physio','Fizjoterapeuta','Energia +4 po meczu'],
  ['psy','Psycholog','Morale +3 po meczu']
]
const sponsors=[
  ['Ziarno • piekarnia',30,.5],
  ['Fala • napoje',45,1],
  ['Północ • odzież',65,1.5],
  ['Orbit • elektronika',85,2]
]
const campaigns=[
  ['Występy',8,()=>1],
  ['Wygrane pojedynki',5,r=>r.wonDuels||0],
  ['Zwycięstwa',4,r=>Number(r.score[0]>r.score[1])],
  ['Gole i asysty',6,r=>(r.goals||0)+(r.assists||0)]
]
const money=n=>Math.round(n*100)/100
// Local partners guarantee a minimum fee while entry-level wages are low.
function sponsorFee(c,base){
  if(!c.world)return base
  const indexed=base*(1+.13*(c.salary-1))
  return money(Math.min(indexed,base*c.salary*.08))
}
// Facilities at home. Small, permanent and mostly about keeping the level.
const base35=[
  ['gym35','Siłownia domowa',600,3,'Umiejętności słabną dopiero po 18 meczach bez treningu, nie po 12'],
  ['spa35','Gabinet odnowy',1500,5,'Energia +3 po meczu'],
  ['pitch35','Boisko treningowe',4000,7,'Punkty z treningu +10%'],
  ['video35','Analityk wideo',9000,9,'Doświadczenie z meczów +20%']
]
// Houses and cars cost 3% of their price a season.
const keep35=price=>price<100?0:Math.round(price*.03)
export function upkeep35(c){
  const l=c.shop?.life||{}
  const owned=collections.filter(([key])=>key!=='personal').flatMap(([key,,,items])=>items.slice(0,l[key]||0).map(i=>i[1]))
  if(l.flat)owned.push(3500)
  return owned.reduce((sum,price)=>sum+keep35(price),0)
}
const cap=n=>Math.min(100,Math.max(0,n))
const blank=()=>({wear:0,pairs:{},life:{},staff:{},deals:{}})
const bag=c=>c.shop||blank()

// The panel and the transaction handler use the same availability checks.
// Rebuild at purchase time so an old button cannot bypass the current price.
function catalog(c){
  const s=bag(c),groups=[]
  let rows
  function group(title,help){
    rows=[]
    groups.push({title,help,rows})
  }
  function item(id,name,detail,price,action,lock,apply){
    rows.push({id:'buy'+id,name,detail,price,action,lock,apply})
  }
  group('Napoje','Jeden napój przed każdym meczem i jeden w przerwie. Działa od razu. Cena zależy od pensji.')
  drinks.forEach(([name,rate,energy,effect],i)=>{
    const price=money(c.salary*rate)
    item('Drink'+i,name,'Energia +'+energy+effect,price,'Wypij',
      s.drink!=null?(s.drink===i?'Wypito':'Limit'):!i&&c.energy>=100?'Pełna energia':'',()=>{
        c.energy=cap(c.energy+energy)
        s.drink=i
      })
  })
  item('Stock','Izotonik do torby','W zapasie: '+(s.stock||0)+' • wypij w szatni lub w przerwie',money(c.salary*.35),'Do torby','',()=>{
    s.stock=(s.stock||0)+1
  })
  group('Buty','Ceny rosną wraz z umiejętnościami i pensją. Przez ostatnie 3 mecze premia maleje. Każdą parę można naprawić raz.')
  boots.forEach(([name,price,duration,detail],i)=>{
    const p=s.pairs[i]
    const owned=!i||p?.left>0
    const repair=i&&p&&!p.repaired&&p.left<duration
    const development=Math.max(0,(c.ability.reduce((a,b)=>a+b,0)/c.ability.length-20)/100)
    price=money(Math.max(price*(1+development*.7+Math.min(2,Math.max(0,c.salary-2)*.08)),c.salary*price/28*1.2))
    const count=(c.goals||0)+(c.assists||0)
    const gate=owned?'':i===7&&count<10?'Gole + asysty w karierze · '+count+'/10':
      i===6&&c.ability[4]<25?'Rzuty wolne · '+c.ability[4]+'/25':
      i===5&&c.played<5?'Występy · '+c.played+'/5':''
    item('Boot'+i,name,(gate?'Odblokuj · '+gate+' • ':'')+detail+(i?' • mecze: '+(p?.left??duration)+'/'+duration:''),owned?0:price,
      owned?'Załóż':'Kup',s.wear===i?'Na nogach':gate?'Blokada · '+cashLabel(price):'',()=>{
        if(!owned)s.pairs[i]={left:duration}
        s.wear=i
      })
    if(repair){
      const extra=Math.min(10,duration-p.left)
      item('Fix'+i,'Szewc • '+name,'Trwałość +'+extra,Math.ceil(price/4),'Napraw','',()=>{
        p.left+=extra
        p.repaired=true
      })
    }
  })
  const style=activeStyle30(c)
  group('Sponsorzy',(style?.appeal?style.name+' · atrakcyjność +'+style.appeal+'. ':'')+'Atrakcyjność dla marek uwzględnia kibiców, telefon, styl życia i fundację. Umowy na 10 meczów. Stawka zależy od pensji i marki. Wygrana daje +3 do relacji, porażka −6. Każdy cel płaci raz w trakcie umowy. Poniżej 33 umowy wygasają. Pierwsza umowa daje co najmniej 55.')
  const appeal=(style?.appeal||0)+Math.min(10,(s.life.foundation||0)*2)+c.ties[2]+(s.life.phone?10:0)+Math.floor(lifestyle(c)/2)
  sponsors.forEach(([name,min,pay],i)=>{
    const tier=s.brands?.[i]??Math.min(2,Math.floor((c.highStar||0)/3))
    if(tier)name=[[],['Rytm • audio','Puls • sport','Biegun • turystyka','Piksel • gry'],['Aero • lotnictwo','Prąd • motoryzacja','Horyzont • podróże','Zenit • zegarki']][tier][i]
    const [goal,limit]=campaigns[i],done=s.targets?.[i]||0
    const rate=sponsorFee(c,pay*(1+tier*.3))
    const details=c.world?' · '+(done>=limit?'Cel wykonany':goal+' '+done+'/'+limit+' · premia '+cashLabel(rate)):''
    item('Deal'+i,name,'+'+cashLabel(rate)+' za mecz'+(s.deals[i]?'':' • atrakcyjność '+appeal+'/'+min)+details,0,'Podpisz',
      s.deals[i]?'Mecze: '+s.deals[i]:appeal<min?'Brak oferty':'',()=>{
        ;(s.brands??={})[i]=tier
        ;(s.names??={})[i]=name
        s.deals[i]=10
        ;(s.targets??={})[i]=0
        c.ties[4]=Math.max(55,c.ties[4])
      })
  })
  group('Sztab','Każda umowa trwa 50 meczów. Ceny rosną razem z pensją.')
  for(const [key,name,detail] of staff){
    item('Hire'+key,name,detail,Math.max(Math.min(75,25+5*c.salary),c.salary*(key==='agent'?5:4)),'Zatrudnij',
      s.staff[key]?'Mecze: '+s.staff[key]:'',()=>{s.staff[key]=50})
  }
  for(const [key,title,pic,items] of collections){
    const cost35=keep35(key==='estate'&&s.life.flat?3500:0)+items.slice(0,key==='personal'?0:s.life[key]||0).reduce((n,i)=>n+keep35(i[1]),0)
    group(key==='personal'?'Styl życia':title,'Każdy zakup zostaje w kolekcji. W serii działa najlepszy zdobyty bonus.'+(key==='personal'?'':' Utrzymanie to 3% ceny na sezon, na razie '+cashLabel(cost35)+'.'))
    if(key==='estate'&&s.arrears35)item('Arrears','Zaległe utrzymanie','Domy i pojazdy nie dają regeneracji, dopóki rachunek czeka',s.arrears35,'Zapłać','',()=>{delete s.arrears35})
    for(const [id,name,price,detail] of life){
      if((id==='bike'?'road':['home','flat'].includes(id)?'estate':'personal')!==key)continue
      const season=id==='flat'?4:id==='art'?14:1
      item('Life'+id,name,detail,price,'Kup',s.life[id]?'Posiadasz':c.season<season?'Od sezonu '+season:'',()=>{s.life[id]=true})
    }
    const lvl=s.life[key]||0
    if(c.world)items.forEach(([name,price],j)=>{
      const season=(key==='estate'?[5,6,8,10,12,14,16,18]:[1,1,2,3,5,7,10,14])[j]
      const detail=key==='personal'?'Morale po meczu +'+(j+1)+' przez 50 występów':key==='road'?'Energia po meczu +'+(j+1):'Regeneracja po meczu +'+(j+1)
      if(key==='personal'&&j===lvl-1&&!s.life.durability){
        item('Maintain',name,'Posiadasz · odnów na 50 spotkań',money(price*.2),'Odnów','',()=>{s.life.durability=50})
        return
      }
      const lock=j<lvl?'Posiadasz':c.season<season?'Od sezonu '+season:j>lvl?'Najpierw kup · '+items[j-1][0]:''
      item('Tier'+key+j,name,detail,price,'Kup',lock,()=>{
        s.life[key]=j+1
        if(key==='personal')s.life.durability=50
      })
    })
    const cost=r=>r.id==='buyMaintain'?items[lvl-1][1]:r.price
    rows.sort((a,b)=>cost(a)-cost(b))
  }
  if(c.world){
    group('Zaplecze','Twoje własne miejsce do pracy. Kupujesz raz, działa do końca kariery.')
    for(const [key,name,price,season,detail] of base35)
      item('Base'+key,name,detail,price,'Kup',s.life[key]?'Posiadasz':c.season<season?'Od sezonu '+season:'',()=>{s.life[key]=true})
  }
  if(c.world&&c.season>=3){
    group('Dziedzictwo','Rozwijaj lokalny futbol. Każdy poziom to kolejny projekt. Wydatki nie zwiększają OVR.')
    for(const [key,name,cost] of [['academy','Akademia juniorów',80],['foundation','Fundacja sportowa',40]]){
      const level=s.life[key]||0
      item('Legacy'+key,name,'Poziom '+level+(key==='academy'?' • morale +4, po asyście drużyna +1 za poziom (do 3)':' • kibice +3, atrakcyjność dla sponsorów +2 za poziom (do 10)'),cost*(level+1),'Wesprzyj','',()=>{
        s.life[key]=level+1
        if(c.pledge22?.i===3)c.pledge22.count++
        if(key==='academy')c.morale=cap(c.morale+4)
        else c.ties[2]=cap(c.ties[2]+3)
      })
    }
  }
  return groups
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
function picture(id){
  if(id==='buyMaintain')return 'relations shot5'
  if(id.startsWith('buyTier'))return collections.find(([key])=>id==='buyTier'+key)[2]
  const n=Number(id.at(-1))
  if(id.startsWith('buyBoot'))return 'boots shot'+n
  if(id.startsWith('buyDrink'))return 'drinks shot'+n
  if(id.startsWith('buyDeal'))return 'staff shot'+(3+n)
  return ({buyLegacyacademy:'relations shot1',buyLegacyfoundation:'relations shot2',buyStock:'drinks shot5',buyHireagent:'drinks shot7',buyHirecoach:'staff shot0',
    buyHirephysio:'staff shot1',buyHirepsy:'staff shot2',buyLifephone:'relations shot5',
    buyLifebike:'relations shot6',buyLifehome:'relations shot7',buyLifeart:'drinks shot6'})[id]||'staff shot7'
}
// Vector miniatures for items which used to share another product's photo.
function miniature27(name){
 const art={
 'Studio muzyczne':'<path d="M7 64 96 53 115 68 23 84Z" fill="#466a90"/>'+[8,80].map(x=>'<rect x="'+x+'" y="17" width="31" height="46" rx="3" fill="#162137" stroke="#7195bf"/><circle cx="'+(x+15)+'" cy="46" r="11" fill="#081122" stroke="#ffa329" stroke-width="2"/><circle cx="'+(x+15)+'" cy="27" r="4" fill="#aac1de"/>').join('')+'<rect x="41" y="24" width="36" height="27" fill="#132643"/><path d="M43 40h6l2-8 3 14 4-18 4 17 2-9 4 4h6" fill="none" stroke="#51eaff"/><path d="M30 72 91 61" stroke="#eee" stroke-dasharray="4 1" stroke-width="10"/>',
 'Kolekcja aut':[0,1,2].map((i)=>'<g transform="translate('+[1,43,20][i]+' '+[4,20,40][i]+')"><path d="M3 21 18 17 30 6 55 6 68 16 77 19 77 31 3 31Z" fill="'+['#479cdf','#eb6b32','#ffce46'][i]+'"/><path d="M23 17 31 8H54L63 16Z" fill="#091833"/><path d="M4 23h10m54 0h8" stroke="#fff" stroke-width="3"/><circle cx="19" cy="30" r="7" stroke="#abbcdc" fill="#05122c"/><circle cx="62" cy="30" r="7" stroke="#abbcdc" fill="#05122c"/></g>').join(''),
 'Galeria':'<path fill="#405273" d="M0 0H120V70L0 90Z"/>'+[0,1,2].map(i=>'<g transform="translate('+(5+i*38)+' '+(10+i*4)+')"><rect width="32" height="46" fill="#0c1a31" stroke="#edb65f" stroke-width="2"/><circle cx="16" cy="'+(15+i*7)+'" r="11" fill="'+['#ef6940','#52d0ff','#ffe55c'][i]+'"/><path d="M1 43 12 23 18 33 31 19V45H1Z" fill="#236393"/></g>').join(''),
 'Siłownia domowa':'<path fill="#132c4e" d="M0 0H120V90H0Z"/><path fill="#0a1a33" d="M0 66H120V90H0Z"/><path stroke="#c8d6e8" stroke-width="4" d="M14 40H106"/>'+[20,30,84,94].map((x,i)=>'<rect x="'+x+'" y="'+(i%3?22:28)+'" width="7" height="'+(i%3?36:24)+'" rx="2" fill="'+(i%3?'#ff6938':'#dfff37')+'"/>').join('')+'<path stroke="#51749c" stroke-width="5" d="M44 42V72M76 42V72M36 73H52M68 73H84"/>',
 'Gabinet odnowy':'<path fill="#103554" d="M0 0H120V90H0Z"/><path fill="#e9f2fb" d="M12 42H108V52Q104 76 84 76H36Q16 76 12 52Z"/><path fill="#4fb7e8" d="M18 42H102V50H18Z"/>'+[34,58,82].map(x=>'<path d="M'+x+' 34Q'+(x-7)+' 26 '+x+' 18T'+x+' 5" fill="none" stroke="#bfe6ff" stroke-width="3" stroke-linecap="round"/>').join('')+'<path stroke="#8aa5c4" stroke-width="5" d="M30 76V84M90 76V84"/>',
 'Boisko treningowe':'<path fill="#123a5e" d="M0 0H120V40H0Z"/><path fill="#1f7d46" d="M0 40H120V90H0Z"/><path fill="#2a9455" d="M20 40H44L30 90H-4ZM68 40H92L110 90H76Z"/><path d="M34 48V20H86V48" fill="none" stroke="#fff" stroke-width="4"/><path d="M40 24V46M50 24V46M60 24V46M70 24V46M80 24V46M36 30H84M36 38H84" stroke="#c9d9e9" stroke-width=".8"/><circle cx="60" cy="72" r="7" fill="#fff"/><path d="M60 68l4 3-1.500 4.500h-5l-1.500-4.500z" fill="#14233d"/>',
 'Analityk wideo':'<rect x="8" y="8" width="104" height="62" rx="5" fill="#0a1a33" stroke="#7195bf" stroke-width="3"/><path fill="#1f7d46" d="M14 14H106V64H14Z"/><path d="M60 14V64M14 28H28V50H14M106 28H92V50H106" fill="none" stroke="#ffffff99" stroke-width="1.500"/><circle cx="60" cy="39" r="9" fill="none" stroke="#ffffff99" stroke-width="1.500"/><path d="M34 54Q48 20 84 30" fill="none" stroke="#dfff37" stroke-width="3" stroke-dasharray="5 4"/><circle cx="34" cy="54" r="4" fill="#ff6938"/><path d="M88 31l-9 4 1-9z" fill="#dfff37"/><path stroke="#7195bf" stroke-width="5" d="M60 70V80M42 82H78"/>',
 'Bursa klubowa':'<path fill="#123359" d="M5 6H114V84H5Z"/><path stroke="#b28553" stroke-width="5" d="M12 9V85M103 9V85M11 33H103M11 69H103"/>'+[18,54].map(y=>'<g transform="translate(15 '+y+')"><rect width="85" height="12" rx="4" fill="#eceff7"/><path fill="#3981ca" d="M22 0H85V15H22Z"/><path fill="#cee541" d="M58 0H64V15H58Z"/></g>').join('')+'<path stroke="#deb887" stroke-width="3" d="M80 24V85M96 24V85M80 43H96M80 54H96M80 76H96"/>',
 'Mieszkanie':'<path d="M0 0H120V79H0Z" fill="#162744"/><path d="M13 8H109V59H13Z" fill="#3176af"/><path d="M13 53V35H28V23H39V44H74V37H86V15H100V53Z" fill="#102442"/><path d="M42 8V57M82 8V57" stroke="#06162d" stroke-width="4"/><rect x="26" y="47" width="73" height="25" rx="6" fill="#ab552d"/><rect x="19" y="60" width="85" height="15" rx="4" fill="#ee9650"/><path d="M12 75V41" stroke="#edd9ab" stroke-width="3"/><path d="M2 45 7 28H18L23 45Z" fill="#ffe89c"/>'
 }[name]
 return art?'<svg class="mini27" viewBox="0 0 120 90" aria-hidden="true">'+art+'</svg>':''
}
export function shopPanel(c){
  return '<h2>Szatnia • '+cashLabel(c.cash)+'</h2>'+catalog(c).map(({title,help,rows},i)=>
    '<div class="shelf"><div class="friendly '+(i===1?'boots ':'')+({'Styl życia':'panels shot5',Pojazdy:'shot6',Nieruchomości:'clubArt shot0',Zaplecze:'session shot2'}[title]||'shot'+[2,3,4,5,6,0,1][i])+'"><strong>'+title+'</strong>'+
    '<div class="steps"><button class="step" aria-label="Poprzednia oferta">‹</button><output></output><button class="step" aria-label="Następna oferta">›</button></div></div><p>'+help+'</p>'+
    '<div class="rail" tabindex="0" role="region" aria-label="'+title+'">'+
    rows.map(({id,name,detail,price,action,lock})=>{
      const slot=({'Telefon':0,'Rower':8,'Mieszkanie':22,'Galeria':7})[name]??[2,3,1,6,4,5,6,7,9,10,11,13,12,13,14,15,16,17,18,19,20,21,22,23][collections.flatMap(r=>r[3]).findIndex(r=>r[0]===name)]
      const pic=miniature27(name)?'illustration art'+name.split(' ')[0]:slot==null?picture(id):'goods" style="--slot:'+(1+slot%4*32.67)+'% '+(1+Math.floor(slot/4)*19.6)+'%'
      return '<div class="product"><div class="friendly offerPic '+pic+'">'+miniature27(name)+'<strong>'+name+'</strong><small>'+escapeHtml(detail)+'</small></div>'+
      '<button class="primary" data-id="'+id+'" '+(lock||price>c.cash?'disabled':'')+'>'+
      (lock&&lock!=='Posiadasz'&&price&&id.startsWith('buyLife')?escapeHtml(lock)+' · '+cashLabel(price):escapeHtml(lock)||action+(price?' · '+cashLabel(price):''))+'</button></div>'}).join('')+'</div></div>').join('')
}

export function shopAction(c,id){
  if(c.stage!=='hub'||c.seed!=null)return false
  const first=!c.shop
  if(first)c.shop=blank()
  if(/^buyTier(personal|estate|road)$/.test(id))id+=c.shop.life[id.slice(7)]||0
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
  const factor=Math.min(1,(s.pairs[s.wear]?.left||0)/4)
  const buffs=boots[s.wear][4]
  const focus=s.drink===1||s.drink===3
  for(const key of Object.keys(config.attrs)){
    const delta=(buffs[key]??buffs.all??0)*factor+(key==='composure'&&focus?6:0)
    config.attrs[key]=Math.min(1,config.attrs[key]+delta*.011)
  }
  config.free=Math.min(1,config.free+(buffs.free??buffs.all??0)*factor*.011)
  return config
}

export function shopRound(c,r,pay=c.salary+c.bonus*r.goals){
  const s=c.shop
  if(!s)return
  const log=line=>c.log.push(line)
  if(r.drinkUsed&&s.stock>0)s.stock--
  if(s.wear){
    const p=s.pairs[s.wear]
    log(boots[s.wear][0]+' • pozostałe mecze: '+(--p.left))
    if(!p.left)s.wear=0
  }
  if(s.drink===2||s.drink===3){
    for(let i=0;i<3;i++)c.ties[i]=cap(c.ties[i]+2)
    log('Charyzma • trener, drużyna i kibice +2')
  }
  if(s.life.durability){
    c.morale=cap(c.morale+s.life.personal)
    if(--s.life.durability===0)log('Sprzęt osobisty wymaga odnowienia')
  }
  const recovery=(s.arrears35?0:(s.life.road||0)+(s.life.estate||0))+(s.life.spa35?3:0)+(s.drink===4?15:0)+(s.life.bike?2:0)+(s.life.home&&!s.life.flat?6:0)+
    (s.life.flat?8:0)+(s.staff.physio?4:0)
  delete s.drink
  if(recovery){
    log('Dodatkowa regeneracja +'+Math.min(100-c.energy,recovery))
    c.energy=cap(c.energy+recovery)
  }
  if(s.staff.psy)c.morale=cap(c.morale+3)
  if(s.life.academy&&r.assists>0)c.ties[1]=cap(c.ties[1]+Math.min(3,s.life.academy))
  let income=0,bonus=0
  const active=Object.keys(s.deals)
  if(active.length){
    const [a,b]=r.score
    const change=Math.sign(a-b)*(a>b?3:6)+(s.life.art?2:0)
    c.ties[4]=cap(c.ties[4]+change)
    for(const i of active){
      const rate=sponsorFee(c,sponsors[i][2]*(1+(s.brands?.[i]||0)*.3))
      income+=rate
      if(c.world){
        const [name,limit,score]=campaigns[i]
        const old=(s.targets??={})[i]||0
        const current=s.targets[i]=Math.min(limit,old+score(r))
        if(current===limit&&old<limit){
          bonus+=rate
          ;(r.campaigns??=[]).push(['Cel · '+(s.names?.[i]||sponsors[i][0]).split(' • ')[0],rate])
        }
      }
      if(--s.deals[i]===0||c.ties[4]<33){
        delete s.deals[i]
        if(s.brands)delete s.brands[i]
        if(s.targets)delete s.targets[i]
        log('Koniec umowy • '+(s.names?.[i]||sponsors[i][0]))
      }
    }
    log('Sponsorzy +'+cashLabel(income)+' • relacja '+c.ties[4])
  }
  if(c.report)c.report.sponsorPay=income
  if(s.staff.agent){
    const fee=Math.ceil((pay+income)/10)
    income+=fee
    log('Agent • premia +'+cashLabel(fee))
  }
  c.cash=money(c.cash+income+bonus)
  for(const key of Object.keys(s.staff))if(--s.staff[key]===0)delete s.staff[key]
}
