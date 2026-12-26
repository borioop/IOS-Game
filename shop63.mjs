// v63: what can be bought for real money (ios/Store.swift). The whole career is
// open without it. One Touch Pro replaces every advert of the game for good:
// the double wage, the second training and the drink of the day. A pack is a number
// of today's wages, so it means the same for a junior and for a star.
import {account} from './world.mjs'
import {cashLabel} from './shop.mjs'
const cents=n=>Math.round(n*100)/100
const home='pl.borioop.Szatnia.'
export const proId63=home+'pro'
// The numbers in the identifiers are only the names the App Store knows since v63.
// They cannot be changed there and nobody sees them. v66: 30, 120 and 360 wages.
export const packs63=[
 {id:home+'pensje10',wages:30,name:'30 pensji',pic:'portfel',plan:'4,99 zł'},
 {id:home+'pensje40',wages:120,name:'120 pensji',pic:'torba-pieniedzy',plan:'14,99 zł'},
 {id:home+'pensje120',wages:360,name:'360 pensji',pic:'skarbiec',plan:'29,99 zł',best:true}
]
export const worth63=(c,pack)=>cents(Math.max(1,c.salary)*pack.wages)
// The number of the transaction is kept in the same career as the money.
export function grant63(c,id,number){
 const pack=packs63.find(p=>p.id===id)
 if(!pack||!number||!c?.world||c.paid63?.includes(number))return 0
 const sum=worth63(c,pack),y=account(c)
 c.cash=cents(c.cash+sum)
 y.bought=cents((y.bought||0)+sum)
 ;(c.paid63??=[]).push(number)
 return sum
}
// ask: the port of the phone, store: the saves, career: the one on the screen or
// null, taken: is this number already in any saved career, saved: writes the career
// and says whether it worked, told: the page can be drawn again.
export function shop63({ask,store,career,taken,saved,told}){
 const flag='ot.pro63'
 let pro=false
 try{pro=store().getItem(flag)==='true'}catch{}
 const s={goods:[],busy:'',get pro(){return pro}}
 const own=yes=>{
  if(yes===pro)return
  pro=yes
  try{yes?store().setItem(flag,'true'):store().removeItem(flag)}catch{}
 }
 let turn=Promise.resolve(0)
 // One reading at a time: news of a purchase and the purchase itself come together.
 s.look=()=>turn=turn.then(async()=>{
  const now=await ask('store.state')
  if(!now)return 0
  s.goods=now.goods||[]
  own(!!now.pro)
  let sum=0
  for(const {id,number} of now.waiting||[]){
   if(!taken(number)){
    const c=career()
    if(!c)continue
    const got=grant63(c,id,number)
    if(!got||!saved())continue
    sum+=got
   }
   await ask('store.done',{number})
  }
  told(sum)
  return sum
 }).catch(()=>0)
 s.price=id=>s.goods.find(g=>g.id===id)?.price||''
 s.start=async()=>{await ask('store.start');return s.look()}
 s.buy=async id=>{
  if(s.busy)return 'none'
  s.busy=id
  const word=await ask('store.buy',{id})||'none'
  s.busy=''
  return {word,sum:word==='bought'?await s.look():0}
 }
 s.restore=async()=>{
  const ok=await ask('store.restore')===true
  await s.look()
  return ok
 }
 return s
}
// The price comes from the App Store in the money of the player, so the page must not
// convert it like the money of the game. v64: the whole shop is always there. Until the
// App Store answers, the buttons wait and `plan` (the price set for Poland) shows only
// to a player who reads Polish. `back` adds the way out of the page of its own.
export function shopPage63(c,s,{art,esc,polish,back}){
 const row=text=>'<li>'+text+'</li>',wait='Wkrótce'
 const tag=(id,plan)=>s.price(id)?'<b translate="no">'+esc(s.price(id))+'</b>':'<b class="wait64" translate="no">'+(polish?plan:'')+'</b>'
 const buy=(k,id,plan)=>'data-id="buy63x'+k+'" '+(s.price(id)?'':'disabled')
 const ready=s.goods.length>0
 const pro='<article class="pro63 '+art('dwie-wyplaty')+(s.pro?' on':'')+'"><small>'+(s.pro?'Kupione na zawsze':'Jeden zakup, na zawsze')+'</small><h3>One Touch Pro</h3><ul>'+
  row('Podwójna wypłata po każdym meczu')+row('Drugi trening przed każdym meczem')+row('Żadnych reklam między meczami')+'</ul><p>Wszystko bez reklam.</p>'+
  (s.pro?'<b class="have63">✓ Masz One Touch Pro</b>':'<button type="button" '+buy(0,proId63)+'><span>'+(s.price(proId63)?'Kup':wait)+'</span>'+tag(proId63,'9,99 zł')+'</button>')+'</article>'
 const packs=c?.world?packs63.map((p,i)=>'<button type="button" class="pack63 '+art(p.pic)+'" '+buy(i+1,p.id)+'><i aria-hidden="true"></i><strong>'+cashLabel(worth63(c,p))+'</strong><span>'+p.name+(p.best?'<em>najkorzystniej</em>':'')+'</span>'+(s.price(p.id)||polish?tag(p.id,p.plan):'<b class="wait64">'+wait+'</b>')+'</button>').join(''):''
 return '<div class="shop63">'+(back?'<h2>Sklep</h2>':'')+'<p class="lead63">Całą karierę przejdziesz bez płacenia. To tylko skróty.</p>'+
  (ready||s.pro?'':'<p class="soon64" role="status">Zakupy są chwilowo niedostępne. Włączą się same, gdy odpowie App Store.</p>')+pro+
  (packs?'<h3>Pieniądze do gry</h3><div class="packs63">'+packs+'</div><p class="note63">Za pieniądze kupisz buty, sztab i styl życia. Umiejętności zdobywasz tylko w meczach i na treningu.</p>':'<p class="note63">Paczki pieniędzy pojawią się tutaj, gdy zaczniesz karierę w klubie.</p>')+
  '<button type="button" class="quiet63" data-id="restore63">Przywróć zakupy</button>'+(back?'<button type="button" class="quiet63" data-id="home">Wróć</button>':'')+'</div>'
}
