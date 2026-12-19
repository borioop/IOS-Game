// Prices in club credits, durations in appearances. Old saves have no shop.
const boots=[
  ['Podstawowe',0,0,'Bez premii • niezniszczalne',{}],
  ['Sprinter',4,20,'Szybkość +8, technika −2',{speed:8,acceleration:8,technique:-2}],
  ['Młot',4,20,'Siła +8, szybkość −2',{strength:8,speed:-2,acceleration:-2}],
  ['Pędzel',4,20,'Technika +8, siła −2',{technique:8,strength:-2}],
  ['Uniwersalne',8,25,'Wszystkie atrybuty +3',{all:3}],
  ['Kontrola',8,30,'Technika +4, opanowanie +6',{technique:4,composure:6}],
  ['Podkręcenie',8,30,'Technika +4, wolne +8, siła −2',{technique:4,free:8,strength:-2}],
  ['Mistrzowskie',28,60,'Wszystkie atrybuty +6 • po 10 golach lub asystach',{all:6}]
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
  ['home','Mieszkanie',18,'Energia +6 po meczu'],
  ['art','Galeria',12,'Sponsorzy +2 po meczu z aktywną umową']
]
const staff=[
  ['agent','Agent','+10% wypłaty z pensji, goli i umów, min. 1'],
  ['coach','Trener osobisty','Energia +6 po meczu'],
  ['physio','Fizjoterapeuta','Energia +4 po meczu'],
  ['psy','Psycholog','Morale +3 po meczu']
]
const sponsors=[
  ['Ziarno • piekarnia',30,.5],
  ['Fala • napoje',45,1],
  ['Północ • odzież',65,1.5],
  ['Orbit • elektronika',85,2]
]
const money=n=>Math.round(n*100)/100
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
  item('Stock','Izotonik na przerwę','W zapasie: '+(s.stock||0)+' • jeden na przerwę',money(c.salary*.35),'Do torby','',()=>{
    s.stock=(s.stock||0)+1
  })
  group('Buty','Kupiona para trafia na nogi. Przez ostatnie 3 mecze premia maleje. Każdą parę można naprawić raz.')
  boots.forEach(([name,price,duration,detail],i)=>{
    const p=s.pairs[i]
    const owned=!i||p?.left>0
    const repair=i&&p&&!p.repaired&&p.left<duration
    const locked=i===7&&c.goals+c.assists<10
    item('Boot'+i,name,detail+(i?' • mecze: '+(p?.left??duration)+'/'+duration:''),owned?0:price,
      owned?'Załóż':'Kup',s.wear===i?'Na nogach':locked?'Zablokowane':'',()=>{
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
  group('Sponsorzy','Umowy na 10 meczów. Wygrana daje +3 do relacji, porażka −6. Poniżej 33 umowy wygasają. Pierwsza umowa daje co najmniej 55.')
  const appeal=c.ties[2]+(s.life.phone?10:0)
  sponsors.forEach(([name,min,pay],i)=>{
    item('Deal'+i,name,'+'+pay+' za mecz • kibice '+min,0,'Podpisz',
      s.deals[i]?'Mecze: '+s.deals[i]:appeal<min?'Brak oferty':'',()=>{
        s.deals[i]=10
        c.ties[4]=Math.max(55,c.ties[4])
      })
  })
  group('Sztab','Każda umowa trwa 50 meczów.')
  for(const [key,name,detail] of staff){
    item('Hire'+key,name,detail,Math.min(75,25+5*c.salary),'Zatrudnij',
      s.staff[key]?'Mecze: '+s.staff[key]:'',()=>{s.staff[key]=50})
  }
  group('Styl życia','Stałe efekty • każdy zakup tylko raz.')
  for(const [key,name,price,detail] of life){
    item('Life'+key,name,detail,price,'Kup',s.life[key]?'Posiadasz':'',()=>{s.life[key]=true})
  }
  return groups
}

const escapeHtml=value=>String(value).replaceAll("&","&amp;").replaceAll("<","&lt;").replaceAll(">","&gt;")
export function shopPanel(c){
  return '<h2>Szatnia • '+money(c.cash)+' kr.</h2>'+catalog(c).map(({title,help,rows})=>
    '<details class="box"><summary><strong>'+title+'</strong></summary><p>'+help+'</p>'+
    rows.map(({id,name,detail,price,action,lock})=>
      '<div class="row"><div><strong>'+name+'</strong><br><small>'+escapeHtml(detail)+'</small></div>'+
      '<button class="primary" data-id="'+id+'" '+(lock||price>c.cash?'disabled':'')+'>'+
      (escapeHtml(lock)||action+(price?' · '+price:''))+'</button></div>').join('')+'</details>').join('')
}

export function shopAction(c,id){
  if(c.stage!=='hub'||c.seed!=null)return false
  const first=!c.shop
  if(first)c.shop=blank()
  const row=catalog(c).flatMap(g=>g.rows).find(r=>r.id===id)
  if(!row||row.lock||!(row.price>=0&&row.price<=c.cash)){
    if(first)delete c.shop
    return false
  }
  row.apply()
  c.cash=money(c.cash-row.price)
  c.log.unshift(row.name+' • '+row.action+(row.price?' −'+row.price:''))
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
    config.attrs[key]=Math.min(1,config.attrs[key]+delta*.006)
  }
  config.free=Math.min(1,config.free+(buffs.free??buffs.all??0)*factor*.006)
  return config
}

export function shopRound(c,r){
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
  const recovery=(s.drink===4?15:0)+(s.life.bike?2:0)+(s.life.home?6:0)+
    (s.staff.coach?6:0)+(s.staff.physio?4:0)
  delete s.drink
  if(recovery){
    log('Dodatkowa regeneracja +'+Math.min(100-c.energy,recovery))
    c.energy=cap(c.energy+recovery)
  }
  if(s.staff.psy)c.morale=cap(c.morale+3)
  let income=0
  const active=Object.keys(s.deals)
  if(active.length){
    const [a,b]=r.score
    const change=Math.sign(a-b)*(a>b?3:6)+(s.life.art?2:0)
    c.ties[4]=cap(c.ties[4]+change)
    for(const i of active){
      income+=sponsors[i][2]
      if(--s.deals[i]===0||c.ties[4]<33){
        delete s.deals[i]
        log('Koniec umowy • '+sponsors[i][0])
      }
    }
    log('Sponsorzy +'+income+' kr. • relacja '+c.ties[4])
  }
  if(s.staff.agent){
    const fee=Math.ceil((c.salary+c.bonus*r.goals+income)/10)
    income+=fee
    log('Agent • premia +'+fee)
  }
  c.cash=money(c.cash+income)
  for(const key of Object.keys(s.staff))if(--s.staff[key]===0)delete s.staff[key]
}
