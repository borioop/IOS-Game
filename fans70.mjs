// v70: asking for a rating and the tasks of the community.
//
// The rating is asked by the window of the phone itself (ios/SzatniaApp.swift). The
// rules of the store: no window of our own, nothing given in return, at most three
// times in a year. So the game asks only after a really good evening, once in four
// months, and never on the first days.
//
// The tasks of the community send the player to our profiles. They give no money and
// no items: Instagram, Facebook, TikTok and X forbid paying for likes and followers, and a
// profile that does it can be taken down.
import {names71,droid71} from './phone71.mjs'
const day=864e5
// The names of our profiles, the only place to change them. The game and the website
// (appstore/strona/build.mjs) read them from here. No name: no task and no link.
export const names70={instagram:'playonetouchgame',facebook:'',tiktok:'playonetouch',x:'playonetouch'}
export const nets70={
  instagram:{name:'Instagram',pic:'gol-instagram',url:n=>'https://www.instagram.com/'+n+'/',follow:'Obserwuj nas na Instagramie',why:'Codziennie nowe gole i podania z boiska.'},
  facebook:{name:'Facebook',pic:'gol-facebook',url:n=>'https://www.facebook.com/'+n,follow:'Obserwuj nas na Facebooku',why:'Gole, rozmowy z graczami i nowości.'},
  tiktok:{name:'TikTok',pic:'gol-tiktok',url:n=>'https://www.tiktok.com/@'+n,follow:'Obserwuj nas na TikToku',why:'Krótkie filmy z najładniejszych akcji.'},
  x:{name:'X',pic:'gol-x',url:n=>'https://x.com/'+n,follow:'Obserwuj nas na X',why:'Nowości o grze i pytania do graczy.'}
}
export const review70=()=>droid71()?'https://play.google.com/store/apps/details?id=pl.borioop.onetouch':'https://apps.apple.com/app/id6852058819?action=write-review'

// A good evening: a win, a goal or an assist and a high mark.
export function proud70(r){
  return !!r&&!r.skipped&&r.score?.[0]>r.score?.[1]&&r.rating>=7.5&&r.goals+r.assists>0
}
// kept: {t: the last question}. visits: the last openings of the game (nudge57.mjs).
export function ask70(c,kept,visits,now=Date.now()){
  return c.played>=10&&visits?.length>=3&&now-(kept?.t||0)>=122*day
}

const week70=now=>Math.floor((now/day+3)/7)
// One task for every profile, once, and one that comes back every week.
export function tasks70(names,kept,now=Date.now()){
  const mine=Object.keys(nets70).filter(k=>names[k]),week=week70(now)
  if(!mine.length)return []
  const turn=mine[week%mine.length]
  return [
    ...mine.map(k=>({id:k,pic:nets70[k].pic,net:nets70[k].name,title:nets70[k].follow,text:nets70[k].why,url:nets70[k].url(names[k]),done:!!kept?.done?.[k]})),
    {id:'week',pic:'gol-week',net:nets70[turn].name,title:'Polub gola tygodnia',text:'Otwórz najnowszy film i zostaw serce. Nowe zadanie co tydzień.',url:nets70[turn].url(names[turn]),done:kept?.week===week}
  ]
}
export function done70(kept,id,now=Date.now()){
  return id==='week'?{...kept,week:week70(now)}:{...kept,done:{...kept?.done,[id]:1}}
}
// The strip of the locker room: after fifteen matches, when something is still to do.
// Opened: quiet for a week. Refused: quiet for three weeks, refused twice: for good.
export function strip70(c,names,kept,now=Date.now()){
  return c.played>=15&&!(kept?.no>=2)&&now>=(kept?.until||0)&&tasks70(names,kept,now).some(t=>!t.done)
}
export const seen70=(kept,now=Date.now())=>({...kept,until:now+7*day})
export const refuse70=(kept,now=Date.now())=>({...kept,no:(kept?.no||0)+1,until:now+21*day})

const count=list=>list.filter(t=>t.done).length+' / '+list.length
export const invite70=btn=>'<div class="invite57 fans57"><span><small>Bądź z nami</small>Zobacz najładniejsze gole z gry?</span>'+btn('fans70','Zobacz')+btn('fans70no','Nie')+'</div>'
export function panel70(names,kept,now,{btn}){
  const list=tasks70(names,kept,now)
  return '<h3>Bądź z nami</h3><div class="pair70">'+(list.length?btn('fans70','Zadania społeczności<small>Zrobione '+count(list)+'</small>'):'')+btn('rate70','Oceń grę<small>'+names71().store+'</small>')+'</div>'
}
export function page70(names,kept,now,{btn,panorama}){
  const list=tasks70(names,kept,now)
  return panorama('gol-meczu','Bądź z nami','Zadania społeczności · '+count(list),'major')+
    '<p class="note63">Pokazujemy najładniejsze akcje z gry. Każde polubienie pomaga nam trafić do kolejnych graczy.</p>'+
    '<div class="fans70">'+list.map(t=>'<article class="'+(t.done?'done70':'')+'"><i aria-hidden="true" class="art36 a-'+t.pic+'"></i><div><small>'+t.net+(t.done?' · zrobione':'')+'</small><h4>'+t.title+'</h4><p>'+t.text+'</p>'+btn('fan70'+t.id,t.done?'Otwórz ponownie':'Otwórz '+t.net,t.done?'':'primary')+'</div></article>').join('')+'</div>'+
    btn('home','Do szatni','primary')
}
