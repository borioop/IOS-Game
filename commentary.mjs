import {at31,noClock31,end31} from './clock31.mjs'
import {turn50} from './side50.mjs'
const told50=score=>turn50(score).join(' – ')
// Text commentary between highlights. Each line carries the score after it,
// so the feed can reveal goals one at a time.
const pick=(random,list)=>list[Math.floor(random()*list.length)%list.length]
const line=(minute,text,score,tone='info',added=0)=>({minute,...(added?{added}:{}),text,score:score.slice(),tone})

const HOME_CHANCE=['Nasz napastnik uderza z dystansu. Tuż obok słupka!','Bramkarz rywali łapie dośrodkowanie z prawej strony.',
  'Po naszym rzucie rożnym obrońcy wybijają piłkę.','Strzał głową nad poprzeczką.','Szybka kontra, ale skrzydłowy był na spalonym.',
  'Przewrotka! Piłka przelatuje wysoko nad bramką.','Mocny strzał z dystansu! Bramkarz wybija na róg.',
  'Dwójkowa akcja na lewej stronie. Ostatnie podanie jest za mocne.','Nasz pomocnik szuka okienka. Piłka mija bramkę o centymetry!',
  'Poprzeczka! Bramkarz rywali tylko odprowadził piłkę wzrokiem.','Zamieszanie pod bramką rywali. Obrońca wybija sprzed linii!',
  'Prostopadłe podanie za obronę. Bramkarz jest szybszy.','Niskie dośrodkowanie przecina pole karne. Nikt nie zamyka akcji.',
  'Rzut wolny z boku. Nasz stoper uderza głową prosto w bramkarza.','Skrzydłowy schodzi do środka i strzela. Zablokowany.',
  'Wysoki odbiór i szybki strzał. Bramkarz broni na raty.','Domagamy się karnego. Sędzia każe grać dalej.']
const AWAY_CHANCE=['Rywale atakują lewą stroną, nasz bramkarz broni.','Strzał rywali z dwudziestu metrów, wysoko nad bramką.',
  'Groźnie pod naszą bramką! Obrońca wybija na aut.','Rzut wolny dla rywali, piłka zatrzymuje się na murze.',
  'Rywale trafiają w słupek! Mamy szczęście.','Nasz obrońca blokuje strzał rywala w ostatniej chwili.',
  'Napastnik rywali ucieka na wolne pole. Nasz bramkarz wychodzi i zdąża.','Rożny dla rywali. Piłkę wybija nasz kapitan.',
  'Mocne dośrodkowanie rywali. Główka przelatuje obok słupka.','Strzał po rykoszecie! Nasz bramkarz zmienia kierunek i łapie.',
  'Rywale rozgrywają na małej przestrzeni. Ratuje nas wślizg.','Uderzenie z ostrego kąta. Boczna siatka.',
  'Długa piłka za plecy naszej obrony. Chorągiewka w górze.','Trzy strzały rywali w jednej akcji. Wszystkie zablokowane!']
const HOME_GOAL=['GOL! Napastnik zamyka akcję na dalszym słupku!','GOL! Z dystansu, tuż pod poprzeczkę!',
  'GOL! Obrońca wygrywa pojedynek w powietrzu i trafia głową po rożnym!','GOL! Skrzydłowy mija bramkarza i trafia do pustej bramki!',
  'GOL! Dobitka z pięciu metrów! Najszybciej zareagował nasz napastnik.','GOL! Płaski strzał przy słupku kończy piękną wymianę podań!',
  'GOL! Rzut wolny nad murem i piłka w siatce!','GOL! Kontra trzech na dwóch rozegrana wzorowo!']
const AWAY_GOAL=['Gol dla rywali. Napastnik wykorzystuje błąd obrony.','Rywale trafiają po szybkiej kontrze.',
  'Gol dla rywali. Strzał przy samym słupku.','Gol dla rywali po stałym fragmencie gry.',
  'Gol dla rywali. Główka z bliska po dośrodkowaniu.','Gol dla rywali. Dobitka po obronionym strzale.',
  'Gol dla rywali. Uderzenie z dystansu wpada pod poprzeczkę.']
const QUIET=['Spokojne rozegranie w środku pola.','Żółta kartka dla rywala za faul taktyczny.','Rywale dłużej utrzymują się przy piłce.',
  'Trener każe drużynie podejść wyżej.','Wymiana podań na naszej połowie.','Sędzia przerywa grę, zawodnik rywali potrzebuje pomocy.',
  'Kibice głośno dopingują drużynę.','Zmiana w zespole rywali.','Długa piłka w pole karne. Bramkarz łapie bez kłopotów.',
  'Walka o każdy metr w środku pola.','Aut na wysokości pola karnego rywali. Bez zagrożenia.','Trener rywali macha rękami przy linii.',
  'Tempo siada. Obie drużyny łapią oddech.','Nasz boczny obrońca podłącza się do ataku.','Rywale ustawiają się niżej.',
  'Faul w środku pola. Sędzia uspokaja obu kapitanów.']
const CHASE=['Gramy już prawie całym zespołem na połowie rywali!','Trener wpuszcza dodatkowego napastnika.','Trybuny niosą nas do przodu. Potrzebujemy gola!','Długa piłka w pole karne. Szukamy wyrównania!']
const PROTECT=['Pilnujemy wyniku. Rywale podchodzą coraz wyżej.','Trener wpuszcza obrońcę i każe trzymać linię.','Szanujemy piłkę przy linii bocznej. Czas gra dla nas.','Rywale rzucają wszystkie siły do ataku!']
const LEVEL=['Jeden gol rozstrzygnie ten mecz.','Obie drużyny ruszają po zwycięstwo!','Nerwowo na ławkach. Nikt nie chce się cofnąć.']
// A completed pass, by what made it good (see linked33 in chain.mjs).
const PASSED33={
  'NAD PRESSINGIEM':['Lob nad rywalem prosto do partnera! Pressing rozbity.','Miękko, górą, nad doskakującym rywalem. Gramy dalej!'],
  'ZA PLECY OBRONY':['Dorzucasz piłkę za plecy obrony. Partner jest szybszy!','Podcinka nad linią obrony i partner wychodzi na wolne pole!'],
  'W ULICZKĘ':['Prostopadłe podanie rozcina obronę!','Piłka w uliczkę! Partner wbiega za stoperów.'],
  'PRZERZUT':['Długi przerzut na drugą stronę. Całe skrzydło otwarte!','Zmieniasz stronę gry jednym zagraniem!'],
  'PRZEZ DWIE LINIE':['Podanie przez dwie linie rywali! Pół drużyny minięte.','Mocne podanie między liniami i rywale muszą się wracać!'],
  'PODANIE GÓRĄ':['Miękka piłka górą spada partnerowi pod nogi.','Dobre podanie górą. Partner opanowuje piłkę.'],
  'KRÓTKO I CELNIE':['Krótko do partnera i wychodzimy spod pressingu.','Szybkie rozegranie na małej przestrzeni. Gramy dalej!'],
  other:['Celne podanie! Gramy dalej.','Dokładnie do partnera. Akcja nabiera tempa!']
}
// v53: what a man did in front of his own goal (see guard53.mjs).
const GUARD53={
  'Zablokowany strzał!':['Rzucasz się pod strzał i blokujesz piłkę ciałem!','Blok! Piłka odbija się od ciebie i niebezpieczeństwo mija.'],
  'Główka do partnera!':['Wygrywasz pojedynek w powietrzu i zgrywasz piłkę do partnera.','Czysta główka prosto do kolegi. Wychodzimy z opresji.'],
  'Czyste wyjście z obrony!':['Pod presją znajdujesz partnera. Spokojnie wychodzimy spod bramki.','Żadnej paniki. Celne podanie spod własnej bramki.'],
  'Przechwyt i celne podanie!':['Czytasz podanie, zabierasz piłkę i od razu uruchamiasz partnera!','Przechwyt i pierwsze podanie do przodu. Tak zaczynają się kontry.'],
  'Przechwyt!':['Przecinasz podanie. Akcja rywali skończona.'],
  'Wybite daleko od bramki!':['Wybijasz piłkę daleko poza pole karne.','Mocne wybicie. Obrona może się wreszcie wysunąć.'],
  'Wybite na aut!':['Wybijasz piłkę na aut. Bezpiecznie.'],
  'Wybite na rzut rożny':['Ratujesz sytuację kosztem rzutu rożnego.'],
  'Rywale grają dalej':['Rywale mijają cię podaniem i grają dalej.','Podanie przechodzi obok. Trzeba wracać.'],
  good:['Niebezpieczeństwo zażegnane.'],bad:['Rywale utrzymują się przy piłce.']
}
const GUARD_LOST53={head:'Piłka zostaje w polu karnym i rywal składa się do strzału…',clear:'Tracisz piłkę pod własną bramką i rywal strzela…',
  mark:'Napastnik jest przy piłce pierwszy i strzela…',cut:'Tracisz piłkę i rywal rusza na bramkę…',other:'Rywal dochodzi do strzału…'}
const plural=n=>n===1?'minutę':n<5?'minuty':'minut'

// Simulates the minutes between two highlights. Mutates score. With a clock
// `from` and `to` are ticks, without one they are plain minutes.
export function simulate(random,from,to,score,edge=0,clock=noClock31){
  const lines=[],restart=46+clock.first,extra=90+clock.first+1
  for(let tick=from+1;tick<to;tick++){
    const {minute,added}=at31(tick,clock)
    if(tick===46&&clock.first)lines.push(line(45,'Sędzia dolicza '+clock.first+' '+plural(clock.first)+' do pierwszej połowy.',score))
    if(tick===extra&&clock.second)lines.push(line(90,'Sędzia dolicza '+clock.second+' '+plural(clock.second)+'.',score))
    if(clock.extra&&tick===91+clock.first+clock.second)lines.push(line(91,'Zaczyna się dogrywka.',score))
    if(clock.extra&&tick===106+clock.first+clock.second)lines.push(line(106,'Druga część dogrywki.',score))
    if(tick===restart){
      lines.push(line(45,'Przerwa. Wynik '+told50(score)+'.',score,'half',clock.first))
      lines.push(line(46,'Rozpoczyna się druga połowa.',score))
    }
    // The side that needs a goal late takes more risks.
    const lead=score[0]-score[1],push=minute>=70?-Math.sign(lead)*.07:0
    if(random()<.11){
      const side=random()<.5+edge*.24+push?0:1,goal=random()<.17+(side?-1:1)*edge*.075
      if(goal)score[side]++
      const text=pick(random,goal?(side?AWAY_GOAL:HOME_GOAL):(side?AWAY_CHANCE:HOME_CHANCE))
      lines.push({...line(minute,text,score,goal?(side?'against':'goal'):'info',added),side})
    }else if(random()<.05)lines.push(line(minute,pick(random,minute>=76&&random()<.7?(lead<0?CHASE:lead===1?PROTECT:lead?QUIET:LEVEL):QUIET),score,'info',added))
  }
  if(!lines.length && to-from>1){
    const {minute,added}=at31(Math.floor((from+to)/2),clock)
    lines.push(line(minute,pick(random,QUIET),score,'info',added))
  }
  return lines
}

// What happened in the highlight, in the order it happened.
export function resultLines(s,score,random){
  const m=s.minute,out=[]
  const add=(text,tone)=>out.push(line(m,text,score,tone,s.added))
  const msg=s.message||''
  const save=s.events.find(e=>e.kind==='save')
  const caught=s.events.some(e=>e.kind==='catch')
  const shooter=s.last
  if(s.guard53?.done){
    if(s.enemyOutcome){
      const g=s.guard53,first=g.fate?'Rywal uderza obok ciebie…':GUARD_LOST53[g.kind]||GUARD_LOST53.other
      add(first,'you')
      if(s.enemyOutcome==='goal'){score[1]++;add(pick(random,['…i pewnie wykańcza. Gol dla rywali.','…strzela przy słupku. Gol dla rywali.'])+' '+told50(score),'against')}
      else if(s.enemyOutcome==='save')add('…ale nasz bramkarz broni strzał!','info')
      else add('…i uderza obok bramki.','info')
    }else add(pick(random,GUARD53[msg]||(s.guard53.good?GUARD53.good:GUARD53.bad)),'you')
    return out
  }
  if(s.finish && !s.enemyShot){
    if(s.assist)add('ASYSTA! Partner trafia po twoim podaniu. '+told50(score),'goal')
    else if(shooter && shooter!==s.hero)add('GOL! Partner dopada do odbitej piłki i trafia! '+told50(score),'goal')
    else if(/karnego/.test(s.finish))add('GOL! Pewnie wykorzystany rzut karny. '+told50(score),'goal')
    else if(/woleja/.test(s.finish))add('GOL! Fantastyczny wolej! '+told50(score),'goal')
    else add('GOL! '+(/słupka|poprzeczki/.test(s.finish)?'Piłka odbija się od obramowania bramki i wpada! ':'Trafiasz do siatki! ')+told50(score),'goal')
    return out
  }
  if(save&&!caught)add({tip:'Bramkarz przenosi piłkę nad poprzeczką!',fingertip:'Bramkarz koniuszkami palców wybija piłkę za słupek!',
    punch:'Bramkarz wypiąstkowuje piłkę!',foot:'Bramkarz broni nogą!'}[save.save]||'Świetna parada bramkarza rywali!','you')
  if(caught)add('Bramkarz rywali pewnie łapie piłkę.','you')
  else if(msg==='Rzut rożny')add('Będzie rzut rożny.','you')
  else if(s.chainNext)add(pick(random,PASSED33[s.pass33?.title]||PASSED33.other),'you')
  else if(msg==='Obok bramki')add(s.penalty?'Karny obok słupka! Zmarnowana szansa.':'Strzał obok bramki.','you')
  else if(msg==='Nad poprzeczką')add(s.penalty?'Karny nad poprzeczką! Zmarnowana szansa.':'Strzał nad poprzeczką.','you')
  else if(msg==='Poza boiskiem'||msg==='Piłka poza linią')
    add(['shot','header','volley','rebound'].includes(s.kind)||s.penalty?'Strzał mija bramkę.':'Piłka wychodzi poza boisko.','you')
  else if(msg==='Przechwyt rywali')add(s.loft33?'Rywal wygrywa głowę. Podanie przecięte.':'Rywale przecinają podanie.','you')
  else if(msg==='Bramkarz rywali uprzedza')add('Podanie za mocne. Bramkarz rywali wybiega i jest pierwszy.','you')
  else if(msg==='Spalony')add('Chorągiewka w górze. Spalony.','you')
  else if(msg==='Odbiór rywala')add('Obrońca odbiera ci piłkę wślizgiem.','you')
  else if(msg==='Obrońca zamyka drogę')add('Obrońca nie daje się minąć. Tracimy piłkę.','you')
  else if(msg==='Udany odbiór!')add('Odbierasz piłkę! Świetna interwencja.','you')
  else if(msg==='Brak kontaktu')add('Nie trafiasz w piłkę. Tracimy szansę.','you')
  else if(msg==='Rywal odebrał piłkę')add('Rywal doskakuje i odbiera ci piłkę.','you')
  else if(msg==='Partner przejmuje piłkę')add('Partner przyjmuje piłkę i rozgląda się za kolejnym podaniem.','you')
  else if(/Rywale cofają|Niecelne podanie rywali/.test(msg))add('Rywale tracą piłkę.','you')
  else if(msg==='Rywal mija cię'){
    add('Rywal mija cię i wychodzi sam na sam…','you')
    if(s.enemyOutcome==='goal'){
      score[1]++
      add(pick(random,['…i pewnie wykańcza. Gol dla rywali.','…strzela przy słupku. Gol dla rywali.'])+' '+told50(score),'against')
    }else if(s.enemyOutcome==='save')add('…ale nasz bramkarz broni strzał!','info')
    else add('…i uderza obok bramki.','info')
  }else if(shooter&&shooter!==s.hero&&shooter.team==='home')add('Partner uderza, ale nie zdobywa bramki.','you')
  else add('Koniec akcji. Wracamy do ustawienia.','you')
  return out
}

export function chainLines(s,n){
  // The next picture is said first when it has its own (v33).
  const text=n.intro||(n.chain.stage===1?'Partner rusza z piłką środkiem boiska.'
    :'Piłka wraca do ciebie tuż przed polem karnym!')
  return [line(s.minute,text,n.score,'you',s.added)]
}

// What the next highlight is, said just before it starts.
export function setupLines(s,score){
  return s.intro?[line(s.minute,s.intro,score,'info',s.added)]:[]
}

export function introLines(tick,score,random,edge,clock){
  return [line(0,'Sędzia rozpoczyna mecz.',score),...simulate(random,0,tick,score,edge,clock)]
}

// `tie`: how a knockout tie ended (v47), for matches longer than ninety minutes.
export function endLines(score,clock=noClock31,tie){
  const [a,b]=score
  if(tie)return [line(tie.short?90:120,'Koniec meczu'+(tie.pens?' po rzutach karnych':' po dogrywce')+'. '+(tie.legs?tie.won?'Gramy dalej!':'Odpadamy.':tie.won?'Wygrywamy!':'Porażka.')+' Wynik '+told50(score)+(tie.pens?', karne '+told50(tie.pens):'')+'.',score,tie.won?'goal':'against')]
  const verdict=a>b?'Wygrywamy!':a<b?'Porażka.':'Remis.'
  return [line(90,'Koniec meczu. '+verdict+' Wynik '+told50(score)+'.',score,a>b?'goal':a<b?'against':'half',clock.second)]
}
