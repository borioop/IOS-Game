// Text commentary between highlights. Each line carries the score after it,
// so the feed can reveal goals one at a time.
const pick=(random,list)=>list[Math.floor(random()*list.length)%list.length]
const line=(minute,text,score,tone='info')=>({minute,text,score:score.slice(),tone})

const HOME_CHANCE=['Nasz napastnik uderza z dystansu. Tuż obok słupka!','Bramkarz rywali łapie dośrodkowanie z prawej strony.',
  'Po naszym rzucie rożnym obrońcy wybijają piłkę.','Strzał głową nad poprzeczką.','Szybka kontra, ale skrzydłowy był na spalonym.',
  'Przewrotka! Piłka przelatuje wysoko nad bramką.','Mocny strzał z dystansu! Bramkarz wybija na róg.']
const AWAY_CHANCE=['Rywale atakują lewą stroną, nasz bramkarz broni.','Strzał rywali z dwudziestu metrów, wysoko nad bramką.',
  'Groźnie pod naszą bramką! Obrońca wybija na aut.','Rzut wolny dla rywali, piłka zatrzymuje się na murze.',
  'Rywale trafiają w słupek! Mamy szczęście.','Nasz obrońca blokuje strzał rywala w ostatniej chwili.']
const HOME_GOAL=['GOL! Napastnik zamyka akcję na dalszym słupku!','GOL! Z dystansu, tuż pod poprzeczkę!',
  'GOL! Obrońca wygrywa pojedynek w powietrzu i trafia głową po rożnym!','GOL! Skrzydłowy mija bramkarza i trafia do pustej bramki!']
const AWAY_GOAL=['Gol dla rywali. Napastnik wykorzystuje błąd obrony.','Rywale trafiają po szybkiej kontrze.',
  'Gol dla rywali. Strzał przy samym słupku.','Gol dla rywali po stałym fragmencie gry.']
const QUIET=['Spokojne rozegranie w środku pola.','Żółta kartka dla rywala za faul taktyczny.','Rywale dłużej utrzymują się przy piłce.',
  'Trener każe drużynie podejść wyżej.','Wymiana podań na naszej połowie.','Sędzia przerywa grę, zawodnik rywali potrzebuje pomocy.',
  'Kibice głośno dopingują drużynę.','Zmiana w zespole rywali.']

// Simulates the minutes between two highlights. Mutates score.
export function simulate(random,from,to,score,edge=0){
  const lines=[]
  for(let minute=from+1;minute<to;minute++){
    if(minute===46){
      lines.push(line(45,'Przerwa. Wynik '+score.join(' – ')+'.',score,'half'))
      lines.push(line(46,'Rozpoczyna się druga połowa.',score))
    }
    if(random()<.11){
      const side=random()<.5+edge*.24?0:1,goal=random()<.17+(side?-1:1)*edge*.075
      if(goal)score[side]++
      const text=pick(random,goal?(side?AWAY_GOAL:HOME_GOAL):(side?AWAY_CHANCE:HOME_CHANCE))
      lines.push({...line(minute,text,score,goal?(side?'against':'goal'):'info'),side})
    }else if(random()<.05)lines.push(line(minute,pick(random,QUIET),score))
  }
  if(!lines.length && to-from>1)lines.push(line(Math.floor((from+to)/2),pick(random,QUIET),score))
  return lines
}

// What happened in the highlight, in the order it happened.
export function resultLines(s,score,random){
  const m=s.minute,out=[]
  const add=(text,tone)=>out.push(line(m,text,score,tone))
  const msg=s.message||''
  const save=s.events.find(e=>e.kind==='save')
  const caught=s.events.some(e=>e.kind==='catch')
  const shooter=s.last
  if(s.finish && !s.enemyShot){
    if(s.assist)add('ASYSTA! Partner trafia po Twoim podaniu. '+score.join(' – '),'goal')
    else if(shooter && shooter!==s.hero)add('GOL! Partner dopada do odbitej piłki i trafia! '+score.join(' – '),'goal')
    else if(/karnego/.test(s.finish))add('GOL! Pewnie wykorzystany rzut karny. '+score.join(' – '),'goal')
    else if(/woleja/.test(s.finish))add('GOL! Fantastyczny wolej! '+score.join(' – '),'goal')
    else add('GOL! '+(/słupka|poprzeczki/.test(s.finish)?'Piłka odbija się od obramowania i wpada! ':'Trafiasz do siatki! ')+score.join(' – '),'goal')
    return out
  }
  if(save&&!caught)add({tip:'Bramkarz przenosi piłkę nad poprzeczką!',fingertip:'Bramkarz koniuszkami palców wybija piłkę za słupek!',
    punch:'Bramkarz wypiąstkowuje piłkę!',foot:'Bramkarz broni nogą!'}[save.save]||'Świetna parada bramkarza rywali!','you')
  if(caught)add('Bramkarz rywali pewnie łapie piłkę.','you')
  else if(msg==='Rzut rożny')add('Będzie rzut rożny.','you')
  else if(s.chainNext)add('Celne podanie! Gramy dalej.','you')
  else if(msg==='Obok bramki')add(s.penalty?'Karny obok słupka! Zmarnowana szansa.':'Strzał obok bramki.','you')
  else if(msg==='Nad poprzeczką')add(s.penalty?'Karny nad poprzeczką! Zmarnowana szansa.':'Strzał nad poprzeczką.','you')
  else if(msg==='Poza boiskiem'||msg==='Piłka poza linią')
    add(['shot','header','volley','rebound'].includes(s.kind)||s.penalty?'Strzał mija bramkę.':'Piłka wychodzi poza boisko.','you')
  else if(msg==='Przechwyt rywali')add('Rywale przecinają podanie.','you')
  else if(msg==='Spalony')add('Chorągiewka w górze. Spalony.','you')
  else if(msg==='Odbiór rywala')add('Obrońca odbiera Ci piłkę wślizgiem.','you')
  else if(msg==='Obrońca zamyka drogę')add('Obrońca nie daje się minąć. Tracimy piłkę.','you')
  else if(msg==='Udany odbiór!')add('Odbierasz piłkę! Świetna interwencja.','you')
  else if(msg==='Brak kontaktu')add('Nie trafiasz w piłkę. Tracimy szansę.','you')
  else if(msg==='Rywal odebrał piłkę')add('Rywal doskakuje i odbiera Ci piłkę.','you')
  else if(msg==='Partner przejmuje piłkę')add('Partner przyjmuje piłkę i rozgląda się za kolejnym podaniem.','you')
  else if(/Rywale cofają|Niecelne podanie rywali/.test(msg))add('Rywale tracą piłkę.','you')
  else if(msg==='Rywal mija Cię'){
    add('Rywal mija Cię i wychodzi sam na sam…','you')
    if(s.enemyOutcome==='goal'){
      score[1]++
      add(pick(random,['…i pewnie wykańcza. Gol dla rywali.','…strzela przy słupku. Gol dla rywali.'])+' '+score.join(' – '),'against')
    }else if(s.enemyOutcome==='save')add('…ale nasz bramkarz broni strzał!','info')
    else add('…i uderza obok bramki.','info')
  }else if(shooter&&shooter!==s.hero&&shooter.team==='home')add('Partner uderza, ale nie zdobywa bramki.','you')
  else add('Koniec akcji. Wracamy do ustawienia.','you')
  return out
}

export function chainLines(s,n){
  const text=n.chain.stage===1?'Partner rusza z piłką środkiem boiska.'
    :'Piłka wraca do Ciebie tuż przed polem karnym!'
  return [line(s.minute,text,n.score,'you')]
}

// What the next highlight is, said just before it starts.
export function setupLines(s,score){
  return s.intro?[line(s.minute,s.intro,score,'info')]:[]
}

export function introLines(minute,score,random,edge){
  return [line(0,'Sędzia rozpoczyna mecz.',score),...simulate(random,0,minute,score,edge)]
}

export function endLines(score){
  const [a,b]=score
  const verdict=a>b?'Wygrywamy!':a<b?'Porażka.':'Remis.'
  return [line(90,'Koniec meczu. '+verdict+' Wynik '+a+' – '+b+'.',score,a>b?'goal':a<b?'against':'half')]
}
