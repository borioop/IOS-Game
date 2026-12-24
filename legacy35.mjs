// v35 cards on the club page: companies and the club from the player's childhood.
import {panorama} from './panorama.mjs'
import {account,standings,team} from './world.mjs'
import {leagues} from './season26.mjs'
import {base31} from './ratings31.mjs'
import {cashLabel} from './shop.mjs'
import {firms35,homePower35,homes35,plans35,profit35,top35,work35} from './money35.mjs'
const round=n=>Math.round(n*100)/100
const free=c=>c.world&&c.stage==='hub'&&!c.event&&c.seed==null
function pay(c,price){
  c.cash=round(c.cash-price)
  const y=account(c)
  y.expenses=round(y.expenses+price)
}
// Where the childhood club stands today.
export function home35(c){
  const w=c.world,id=c.home35?.id
  if(id==null)return null
  const d=w.events.slice(0,leagues.length).findIndex(t=>t.ids.includes(id))
  return {id,name:team(id),league:leagues[d]?.[0]||'',place:d<0?0:standings(w.events[d]).indexOf(id)+1,playing:w.me===id}
}
function homeLock(c){
  const h=c.home35
  if(homePower35(c,h.id,0)>=86)return 'Wszystkie projekty gotowe'
  if(c.season<3)return 'Od sezonu 3'
  if(h.season===c.season)return 'Następny projekt w przyszłym sezonie'
  return ''
}
export function legacyAction35(c,id){
  if(!free(c))return false
  const [,what,key,plan]=id.split('-')
  if(what==='home'){
    const club=homes35(c)[Number(key)]
    if(c.home35||club==null)return false
    c.home35={id:club,level:0,spent:0}
    c.morale=Math.min(100,c.morale+5)
    c.log.unshift('Klub z dzieciństwa · '+team(club))
    return true
  }
  if(what==='work'){
    if(!c.home35||homeLock(c))return false
    const [name,price]=work35(c.home35.level)
    if(c.cash<price)return false
    pay(c,price)
    const h=c.home35
    h.level++;h.spent+=price;h.season=c.season
    c.ties[2]=Math.min(100,c.ties[2]+3)
    c.morale=Math.min(100,c.morale+4)
    c.log.unshift(team(h.id)+' · '+name.toLowerCase())
    return true
  }
  const firm=firms35.find(f=>f.id===key)
  if(!firm)return false
  if(what==='firm'){
    if(c.firms35?.[key]||c.season<firm.season||c.cash<firm.price)return false
    pay(c,firm.price)
    ;(c.firms35??={})[key]={level:0,plan:'pay',earned:0}
    c.log.unshift(firm.name+' · twoja firma')
    return true
  }
  const f=c.firms35?.[key]
  if(what!=='plan'||!f||!plans35[plan]||plan==='grow'&&f.level>=top35||plan==='face'&&c.ties[2]<70)return false
  f.plan=plan
  return true
}
const button=(id,label,style,off)=>'<button type="button" data-id="'+id+'" class="'+style+'" '+(off?'disabled':'')+'>'+label+'</button>'
const stat=(name,value)=>'<div><small>'+name+'</small><b>'+value+'</b></div>'
export function homePanel35(c){
  if(!c.world)return ''
  const h=c.home35
  if(!h)return '<article class="card26 home35">'+panorama('boisko-wiejskie','Klub z dzieciństwa','Komu kibicujesz od zawsze?','cast24')+'<div class="body26"><p>Wybierz mały klub, od którego wszystko się zaczęło. Gdy zarobisz, pomożesz mu wspinać się przez ligi, a na koniec kariery możesz w nim zagrać. Wyboru nie da się zmienić.</p>'+
    homes35(c).map((id,i)=>button('w35-home-'+i,'<strong>'+team(id)+'</strong><small>'+(leagues.find(l=>l[3].includes(id))?.[0]||'')+'</small>','pick35')).join('')+'</div></article>'
  const now=home35(c),lock=homeLock(c),[name,price]=work35(h.level),short=!lock&&c.cash<price
  const next=homePower35({home35:{...h,level:h.level+1}},h.id,0),power=c.world.power[h.id]
  return '<article class="card26 home35">'+panorama(h.level>=7?'klub-po-remoncie':'boisko-wiejskie',now.name,'Klub z dzieciństwa','cast24')+'<div class="body26"><div class="stats26">'+
    stat('Liga',now.league)+stat('Miejsce',now.place||'—')+stat('Siła',power)+'</div>'+
    '<div class="ticks26 works35">'+Array.from({length:Math.max(8,h.level)},(_,i)=>'<i class="'+(i<h.level?'hit':'')+'"></i>').join('')+'</div>'+
    (now.playing?'<p>Grasz tam, gdzie wszystko się zaczęło.</p>':'')+
    (homePower35(c,h.id,0)>=86?'<p>Klub ma już wszystko, co mogą dać pieniądze. Reszta zależy od piłkarzy.</p>':
    '<p><b>'+name+'</b>. Kibice +3, morale +4. Od nowego sezonu siła klubu co najmniej '+next+'. Awans musi wywalczyć na boisku.</p>'+
    button('w35-work',lock||(short?'Brakuje '+cashLabel(price-c.cash):'Sfinansuj · '+cashLabel(price)),'primary',!!lock||short))+
    '<p>Od 30. roku życia dostaniesz stąd ofertę każdego lata.'+(h.spent?' Twoje wsparcie do tej pory: '+cashLabel(h.spent)+'.':'')+'</p></div></article>'
}
export function firmsPanel35(c){
  if(!c.world)return ''
  return firms35.map((firm,i)=>{
    const f=c.firms35?.[firm.id],pic=['restauracja','butik','szkolka'][i]
    if(!f){
      const lock=c.season<firm.season?'Od sezonu '+firm.season:c.cash<firm.price?'Brakuje '+cashLabel(firm.price-c.cash):''
      return '<article class="card26 firm35">'+panorama(pic,firm.name,cashLabel(firm.price),'cast24')+'<div class="body26"><p>'+firm.text+'. Zysk na start '+cashLabel(profit35(firm,0))+' na sezon, po rozbudowie '+cashLabel(profit35(firm,top35))+'.</p>'+
        button('w35-firm-'+firm.id,lock||'Kup firmę','primary',!!lock)+'</div></article>'
    }
    return '<article class="card26 firm35">'+panorama(pic,firm.name,'Twoja firma','cast24')+'<div class="body26"><div class="stats26">'+
      stat('Rozwój',f.level+' / '+top35)+stat('Zysk na sezon',cashLabel(profit35(firm,f.level)))+stat('Zarobiono',cashLabel(f.earned||0))+'</div>'+
      '<p>Wybierz plan na ten sezon. Rozliczymy go po ostatniej kolejce.</p>'+
      Object.entries(plans35).map(([key,p])=>{
        const off=key==='grow'&&f.level>=top35||key==='face'&&c.ties[2]<70
        return button('w35-plan-'+firm.id+'-'+key,'<strong>'+p.name+'</strong><b>'+(key==='grow'?(f.level>=top35?'Komplet':cashLabel(profit35(firm,f.level+1))+' / sezon'):'+'+cashLabel(profit35(firm,f.level,key)))+'</b><small>'+p.text+'</small>','pick35'+(f.plan===key?' on':''),off)
      }).join('')+'</div></article>'
  }).join('')
}
// Lines for the summary of the season.
export function yearRows35(c,row){
  const g=c.world?.close22,y=g?.year35,h=home35(c)
  return (g?.talent35?row('Potencjał',g.talent35.from===g.talent35.to?g.talent35.to:g.talent35.from+' → '+g.talent35.to):'')+
    (y?.lines||[]).map(([name,gain,plan])=>row(name,plan==='grow'?'Rozbudowa':'+'+cashLabel(gain))).join('')+
    (y?.bill?row('Utrzymanie domów i pojazdów','−'+cashLabel(y.paid)+(y.paid<y.bill?' · zaległość '+cashLabel(y.bill-y.paid):'')):'')+
    (h&&!h.playing?row(h.name,h.league+' · '+h.place+'. miejsce'):'')
}
