import {rookie,skills,clubs,offers,sign,rival,ranking,activity,setup,settle,resume,welcome,bench,recovery} from './career.mjs'
import {shopPanel,shopAction} from './shop.mjs'
import {storyPanel,chooseStory,trophiesPanel} from './stories.mjs'
import {leaguePanel,transfer} from './league.mjs'
import {shared} from './sound.mjs'
const sound=shared()
const exercises=['Drybling 1 na 1','Strzał na bramkę','Wolej','Podanie w środku pola','Rzut wolny']
let practice=null

const root=document.querySelector('main'),arena=document.querySelector('iframe')
const esc=x=>String(x).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;')
const btn=(id,label,style='',off=false)=>'<button type="button" data-id="'+id+'" class="'+style+'" '+(off?'disabled':'')+'>'+label+'</button>'
const paths=[
'M3 4L12 2L21 4V12Q21 18 12 22Q3 18 3 12Z M8 10L12 14L16 10',
'M2 9V15M5 6V18M5 12H19M19 6V18M22 9V15',
'M6 3H18V9A6 6 0 0 1 6 9Z M6 5H2Q2 12 7 12M18 5H22Q22 12 17 12M12 15V21M7 21H17',
'M16 7A4 4 0 1 1 8 7A4 4 0 1 1 16 7 M4 21A8 7 0 0 1 20 21Z',
'M20 8V5H4Q2 5 2 7V18Q2 20 4 20H20V16M2 8H21V16H15V12H21',
'M10 2H14L15 5L18 6L20 5L22 9L20 11V13L22 15L20 19L17 18L15 19L14 22H10L9 19L6 18L4 19L2 15L4 13V11L2 9L4 5L7 6L9 5Z M15.5 12A3.5 3.5 0 1 1 8.5 12A3.5 3.5 0 1 1 15.5 12']
const icon=i=>'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round"><path d="'+paths[i]+'"/></svg>'
const nav='<nav>'+['Klub','Trening','Liga','Profil'].map((s,i)=>btn(['club','train','league','profile'][i],icon(i)+s)).join('')+'</nav>'
const meter=v=>'<meter max="100" value="'+v+'"></meter>'
const row=(a,b)=>'<div class="row"><span>'+a+'</span><b>'+b+'</b></div>'
const store=()=>window.szatniaStorage||localStorage
let unavailable=false
function read(key){
  try{return JSON.parse(store().getItem(key))}catch{unavailable=true;return null}
}
const key=i=>'ot.szatnia.1.'+i
let slot=read('ot.slot')||1,c=read(key(slot)),page='home',demo=false
function save(){
  if(demo)return
  try{
    if(c)store().setItem(key(slot),JSON.stringify(c))
    store().setItem('ot.slot',JSON.stringify(slot))
    unavailable=false
  }catch{unavailable=true}
}
function example(){
  const p=rookie('Alex Nowak','Napastnik',10)
  Object.assign(p,{stage:'offer',trial:4})
  sign(p,0)
  return Object.assign(p,{cash:240,energy:82,week:2,event:false})
}
function crest(i){
  const color=['#1887fc','#b241ef','#18c18e','#fe4938','#309457','#ed9c1b'][i]
  const symbol=['M12 30Q17 26 23 30T35 30M23 27V11M20 14L14 24H20M26 16L32 24H26','M10 15L23 22L36 15L23 32Z','M11 22Q17 17 23 22T35 22M11 28Q17 23 23 28T35 28','M28 10L15 24H22L18 34L32 19H25Z','M23 11L13 28H33ZM23 28V34','M11 27H35M16 23A7 7 0 0 1 30 23M23 10V13'][i]
  return '<div><svg viewBox="0 0 46 48"><path d="M3 6L23 2L43 6V23Q43 37 23 46Q3 37 3 23Z" fill="'+color+'" stroke="white" stroke-width="2"/><path d="M7 10L23 6L39 10V23Q39 34 23 41Q7 34 7 23Z" fill="#061639"/><path d="'+symbol+'" fill="none" stroke="white" stroke-width="2.6"/></svg>'+clubs[i]+'</div>'
}
function locker(p){
  const last=esc(p.name.split(' ').at(-1).toUpperCase())
  return '<div class="locker"><svg viewBox="0 0 300 375" preserveAspectRatio="xMidYMid meet"><image href="data:image/webp;base64,ASSET(locker.webp)" width="300" height="375"/><g text-anchor="middle" transform="rotate(-1 150 190)" fill="#f3f6ff" opacity=".94" style="mix-blend-mode:screen"><text x="150" y="146" lengthAdjust="spacingAndGlyphs" textLength="'+Math.min(103,last.length*15)+'">'+last+'</text><text x="150" y="233" font-size="94" lengthAdjust="spacingAndGlyphs" textLength="'+(p.number<10?51:101)+'">'+p.number+'</text></g></svg><div class="identity"><h1>'+esc(p.name)+'</h1>'+p.role+' · '+p.age+' lat</div></div>'+
  '<div class="energy"><div>Energia <b>'+p.energy+'%</b></div>'+meter(p.energy)+'</div><div class="versus">'+crest(p.club)+'<i>VS</i>'+crest(rival(p))+'</div>'+
  btn(c?'play':'new',c?(p.seed!=null?'Wznów mecz':bench(c)?'Graj · rezerwa':'Graj mecz'):'Rozpocznij karierę','primary')+nav
}
function creator(){
  const select=(title,name,items)=>'<label>'+title+'<select name="'+name+'">'+items.map(s=>'<option>'+s+'</option>').join('')+'</select></label>'
  return '<h1>Twój debiut</h1><p>16 lat · Polska · bez klubu</p><form><label>Imię i nazwisko<input name="name" maxlength="24" required value="Alex Nowak"></label><label>Numer<input name="number" type="number" required min="1" max="99" value="10"></label>'+
  select('Pozycja','role',['Napastnik','Pomocnik','Obrońca'])+select('Lepsza noga','foot',['Prawa','Lewa'])+select('Poziom','level',['Normalny','Trudny'])+
  '<p>Pięć ćwiczeń i krótki sparing zdecydują, które kluby zaproponują Ci kontrakt.</p>'+btn('create','Idę na testy','primary')+'</form>'
}
function table(){
  return '<h2>Liga Północna</h2>Sezon '+c.season+' · rozegrano '+c.week+'/10<div class="box">'+ranking(c).map((t,i)=>row('<span class="'+(c.club===t.i?'hi':'')+'">'+(i+1)+'. '+t.name+'</span>',t.gf+'–'+t.ga+'　'+t.pts+' pkt')).join('')+'</div>'+leaguePanel(c,clubs)
}
const logs=()=>c.log.map(s=>'<p>'+esc(s)+'</p>').join('')
function history(p){
  return (p.history||[]).slice().reverse().map(m=>'<details><summary>S'+m.season+' · '+clubs[m.club]+' '+m.score.join('–')+' '+clubs[m.opponent]+'</summary>'+
    row('Gole / asysty',m.goals+' / '+m.assists)+row('Ocena',m.rating??'—')+(m.best?row('Najdalszy gol',m.best.distance+' m'):'')+'</details>').join('')
}
function gallery(){
  return (read('ot.gallery')||[]).map(p=>'<details><summary>'+esc(p.name)+' · '+p.played+' meczów · '+p.goals+' G / '+p.assists+' A</summary>'+
    p.archive.map(a=>row(clubs[a.club]+' · sezon '+a.season,a.place+'. miejsce')+esc(a.honors.join(' · '))).join('')+trophiesPanel(p)+history(p)+'</details>').join('')||'<p>Tu zobaczysz zakończone kariery.</p>'
}
function content(){
  if(page==='retire')return '<h1>Koniec kariery?</h1><p>Zapis trafi do galerii na tym urządzeniu. Nie będzie można wrócić do gry tym zawodnikiem.</p>'+btn('archive','Zakończ i zachowaj rekord')+btn('home','Gram dalej')

  if(page==='settings')return '<h1>Kariery</h1><p>Zapisy na tym urządzeniu</p>'+[1,2,3].map(i=>{
    const p=read(key(i))
    return btn('slot'+i,i+' · '+(p?esc(p.name)+' · sezon '+p.season:'Nowa kariera'),i===slot&&!demo?'hi':'')
  }).join('')+btn('demo','Wypróbuj Szatnię bez zapisu')+'<h3>Dźwięk</h3>'+btn('sound','Dźwięki meczu i kibice · '+(sound.on?'włączone':'wyłączone'))+'<h3>Galeria karier</h3>'+gallery()
  if(page==='new')return creator()
  if(c.stage==='trial'){
    const n=c.tests.length
    return '<h1>Testy klubowe</h1>'+skills.map((s,i)=>row(s+' · '+exercises[i],c.tests[i]!=null?c.tests[i]+'/3':i===n?'Teraz':'—')).join('')+'<p>Każde ćwiczenie to trzy próby. Po testach zagrasz cztery akcje w sparingu.</p>'+(n===5?btn('play','Sparing','primary'):btn('drill'+n,exercises[n],'primary'))
  }
  if(c.stage==='offer')return '<h1>Oferty kontraktu</h1><p>Sparing · '+c.report.score.join(' : ')+'</p>'+offers(c).map(i=>'<div class="box"><h2>'+clubs[i]+'</h2>'+row('Rola',i===1?'Rezerwa · od 34. min':'Pierwszy skład')+row('Pensja za mecz',i===0?2:1)+row('Premia za gol',i===1?0:1)+btn('sign'+i,'Podpisz','primary')+'</div>').join('')
  if(c.event)return '<h1>Pierwszy dzień</h1><p>Kapitan prosi o piosenkę na powitanie. Cała szatnia czeka.</p>'+btn('sing','Śpiewam · drużyna +10, morale +5')+btn('talk','Rozmawiam z kapitanem · drużyna +3')
  if(c.stage==='report'){
    const r=c.report
    return '<h1>Po meczu　'+r.score.join(' : ')+'</h1>'+row('Ocena',r.rating)+row('Gole / asysty',r.goals+' / '+r.assists)+row('Celne podania',r.completedPasses+' / '+r.passes)+row('Strzały celne',r.onTarget+' / '+r.shots)+row('Wygrane pojedynki',r.wonDuels+' / '+r.duels)+row('Zużyta energia',r.energyUsed+'%')+logs()+storyPanel(c)+(c.week===10?table():'')+(c.story==null?btn('continue',c.week===10?'Kolejny sezon':'Do szatni','primary'):'')+(c.week===10&&!demo&&!c.league.signed&&c.story==null?btn('retire','Zakończ karierę'):'')
  }
  if(page==='league')return table()
  if(page==='profile')return '<h1>'+esc(c.name)+'</h1>'+row(c.role+' · '+c.age+' lat',c.foot||'Prawa')+row('Mecze',c.played)+row('Gole / asysty',c.goals+' / '+c.assists)+row('Morale',c.morale)+row('Forma',c.form)+btn('shop','Sklep i sponsorzy')+trophiesPanel(c)+'<h3>Historia występów</h3>'+history(c)
  if(page==='shop')return shopPanel(c)
  if(page==='club')return '<h1>'+clubs[c.club]+'</h1>'+row('Pensja / premia za gol',c.salary+' / '+c.bonus)+row('Skład',bench(c)?'Rezerwa od 34. min':'Pierwszy skład')+row('Regeneracja przed meczem','+'+recovery(c)+'%')+'<p>Do pierwszego składu potrzebujesz 42 punktów zaufania trenera i 12% energii.</p><h3>Relacje</h3>'+['Trener','Drużyna','Kibice','Partner','Sponsorzy'].map((s,i)=>row(s,c.ties[i])+meter(c.ties[i])).join('')+btn('social','Posiłek z drużyną · −12% energii','',c.energy<12||c.ties[1]>=100)+btn('shop','Sklep i sztab')+logs()
  return '<h1>Trening</h1><p>Energia '+c.energy+'% · sesja kosztuje 18%. Zyskasz od 1 do 3 punktów zależnie od wyniku.</p>'+skills.map((s,i)=>btn('drill'+i,s+'　'+c.ability[i]+' · '+exercises[i]+meter(c.ability[i]),'',c.energy<18||c.ability[i]>=100)).join('')+logs()
}
function draw(){
  const home=page==='home'&&(!c||c.stage==='hub'&&!c.event)
  root.className=home?'home':''
  const head='<header>'+btn('home','ONE TOUCH','logo')+btn('shop',icon(4)+(c?.cash??0))+btn('settings',icon(5))+'</header>'
  root.innerHTML=head+(unavailable?'<small>Zapis niedostępny. Postęp jest tymczasowy.</small>':'')+(demo?'<small>Tryb próbny · bez zapisu</small>':'')+(home?locker(c||example()):'<section>'+(page!=='home'?btn('home','← Szatnia'):'')+content()+'</section>')
  for(const [id,title] of [['settings','Ustawienia'],['shop','Portfel i sklep']])root.querySelector('[data-id="'+id+'"]').setAttribute('aria-label',title)
  scrollTo(0,0)
}
function createPlayer(){
  const form=root.querySelector('form')
  if(!form||!form.reportValidity())return
  const data=Object.fromEntries(new FormData(form))
  c=rookie(data.name.trim()||'Alex Nowak',data.role,Number(data.number))
  Object.assign(c,{foot:data.foot,hard:data.level==='Trudny',tests:[]})
  page='home';save();draw()
}
root.onsubmit=e=>{
  e.preventDefault()
  createPlayer()
}
function play(){
  c.seed??=crypto.getRandomValues(new Uint32Array(1))[0]
  save()
  launch(setup(c))
}
function launch(options){
  const config=JSON.stringify(options).replaceAll('<','\\u003c')
  arena.srcdoc=engine.replace('<body>',()=>'<body><script>window.otCareer='+config+'<\/script>')
  root.hidden=true
  arena.hidden=false
}
addEventListener('message',e=>{
  const r=e.data?.otReport
  if(arena.hidden||e.source!==arena.contentWindow||!r)return
  const training=practice!=null
  if(training){
    if(r.seed!==practice.seed||!Number.isInteger(r.score)||r.score<0||r.score>3)return
    const n=practice.index
    if(c.stage==='trial'){
      c.tests.push(r.score)
      c.ability[n]+=r.score
    }else{
      activity(c,n,Math.max(1,r.score))
      c.log.unshift(exercises[n]+' · '+r.score+'/3')
    }
    practice=null
  }else if(!settle(c,r))return
  save()
  if(!training&&!unavailable)try{store().removeItem('ot.match.'+r.seed)}catch{}
  arena.hidden=true
  arena.removeAttribute('srcdoc')
  sound.scene('lobby')
  if(!training)sound.play(r.score[0]>r.score[1]?'win':r.score[0]<r.score[1]?'lose':'applause',.6)
  root.hidden=false
  page=training&&c.stage==='hub'?'train':'home';draw()
})
root.onclick=e=>{
  const id=e.target.closest('button')?.dataset.id
  if(!id)return
  if(id==='sound'){sound.toggle();return draw()}
  sound.play(id.startsWith('buy')?'coin':id.startsWith('sign')?'win':'click')
  if(id==='create')return createPlayer()
  const n=Number(id.match(/\d+$/)?.[0])
  if(id==='home'||id==='settings')page=id
  else if(id==='demo'){demo=true;c=example();page='home'}
  else if(id.startsWith('slot')){demo=false;slot=n;c=read(key(slot));page=c?'home':'new'}
  else if(!c)page='new'
  else if(id==='play')return play()
  else if(id.startsWith('drill')){
    const seed=crypto.getRandomValues(new Uint32Array(1))[0]
    practice={index:n,seed}
    return launch({...setup(c),seed,exercise:n})
  }
  else if(id.startsWith('sign'))sign(c,n)
  else if(id==='sing'||id==='talk')welcome(c,id==='sing')
  else if(id.startsWith('choice'))chooseStory(c,n)
  else if(id.startsWith('transfer'))transfer(c,n,clubs)
  else if(id==='retire')page='retire'
  else if(id==='archive'&&page==='retire'&&!demo){
    try{
      const records=read('ot.gallery')||[]
      store().setItem('ot.gallery',JSON.stringify([c,...records]))
      store().removeItem(key(slot))
      c=null;page='settings'
    }catch{unavailable=true;draw();return}
  }
  else if(id==='continue')resume(c)
  else if(c.stage!=='hub'||c.event||c.seed!=null)return
  else if(id==='social')activity(c,5)
  else if(id.startsWith('buy')){
    const open=Array.from(root.querySelectorAll('details'),el=>el.open),y=scrollY
    shopAction(c,id);save();draw()
    root.querySelectorAll('details').forEach((el,i)=>el.open=open[i])
    scrollTo(0,y);return
  }else page=id
  save();draw()
}
draw()
