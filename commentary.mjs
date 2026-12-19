// Text commentary between highlights. Each line carries the score after it,
// so the feed can reveal goals one at a time.
const pick=(random,list)=>list[Math.floor(random()*list.length)%list.length]
const line=(minute,text,score,tone='info')=>({minute,text,score:score.slice(),tone})

const HOME_CHANCE=['Nasz napastnik uderza z dystansu, obok słupka.','Dośrodkowanie z prawej strony, bramkarz rywali łapie.',
  'Rzut rożny dla nas, obrońcy wybijają piłkę.','Strzał głową nad poprzeczką.','Szybka kontra, ale skrzydłowy był na spalonym.',
  'Nr 9 próbuje przewrotki, piłka leci wysoko nad bramką.','Bramkarz rywali wybija piłkę na róg po strzale nr 8.']
const AWAY_CHANCE=['Rywale atakują lewą stroną, nasz bramkarz broni.','Strzał rywali z dwudziestu metrów, wysoko nad bramką.',
  'Groźnie pod naszą bramką, obrońca wybija na aut.','Rzut wolny dla rywali, piłka zatrzymuje się na murze.',
  'Rywale trafiają w słupek! Mamy szczęście.','Nr 4 blokuje strzał rywala w ostatniej chwili.']
const HOME_GOAL=['GOL! Nr 9 wykańcza akcję zespołu!','GOL! Strzał nr 8 z dystansu wpada pod poprzeczkę!',
  'GOL! Nr 5 trafia głową po rzucie rożnym!','GOL! Nr 7 mija bramkarza i trafia do pustej bramki!']
const AWAY_GOAL=['Gol dla rywali. Napastnik wykorzystuje błąd obrony.','Rywale trafiają po szybkiej kontrze.',
  'Gol dla rywali. Strzał przy samym słupku.','Gol dla rywali po stałym fragmencie gry.']
const QUIET=['Spokojne rozegranie w środku pola.','Żółta kartka dla rywala za faul taktyczny.','Rywale dłużej utrzymują się przy piłce.',
  'Trener każe drużynie podejść wyżej.','Wymiana podań na naszej połowie.','Sędzia przerywa grę, zawodnik rywali potrzebuje pomocy.',
  'Kibice głośno dopingują drużynę.','Zmiana w zespole rywali.']

// Simulates the minutes between two highlights. Mutates score.
export function simulate(random,from,to,score){
  const lines=[]
  for(let minute=from+1;minute<to;minute++){
    if(minute===46){
      lines.push(line(45,'Przerwa. Wynik '+score.join(' – ')+'.',score,'half'))
      lines.push(line(46,'Rozpoczyna się druga połowa.',score))
    }
    if(random()<.11){
      const side=random()<.5?0:1,goal=random()<.17
      if(goal)score[side]++
      const text=pick(random,goal?(side?AWAY_GOAL:HOME_GOAL):(side?AWAY_CHANCE:HOME_CHANCE))
      lines.push(line(minute,text,score,goal?(side?'against':'goal'):'info'))
    }else if(random()<.05)lines.push(line(minute,pick(random,QUIET),score))
  }
  if(!lines.length && to-from>1)lines.push(line(Math.floor((from+to)/2),pick(random,QUIET),score))
  return lines
}

const number=p=>p?.number?'nr '+p.number:'partner'

// What happened in the highlight, in the order it happened.
export function resultLines(s,score,random){
  const m=s.minute,out=[]
  const add=(text,tone)=>out.push(line(m,text,score,tone))
  const msg=s.message||''
  const save=s.events.find(e=>e.kind==='save')
  const caught=s.events.some(e=>e.kind==='catch')
  const shooter=s.last
  if(s.finish && !s.enemyShot){
    if(s.assist)add('ASYSTA! '+number(shooter).replace('nr','Nr')+' wykańcza Twoje podanie. '+score.join(' – '),'goal')
    else if(shooter && shooter!==s.hero)add('GOL! '+number(shooter).replace('nr','Nr')+' trafia po dobitce. '+score.join(' – '),'goal')
    else if(/karnego/.test(s.finish))add('GOL! Pewnie wykorzystany rzut karny. '+score.join(' – '),'goal')
    else if(/woleja/.test(s.finish))add('GOL! Fantastyczny wolej! '+score.join(' – '),'goal')
    else add('GOL! '+(/słupka|poprzeczki/.test(s.finish)?'Piłka odbija się od obramowania i wpada! ':'Trafiasz do siatki! ')+score.join(' – '),'goal')
    return out
  }
  if(save&&!caught)add({tip:'Bramkarz przenosi piłkę nad poprzeczką!',fingertip:'Bramkarz koniuszkami palców wybija piłkę za słupek!',
    punch:'Bramkarz wypiąstkowuje piłkę!',foot:'Bramkarz broni nogą!'}[save.save]||'Świetna parada bramkarza rywali!','you')
  if(caught)add('Bramkarz rywali pewnie łapie piłkę.','you')
  else if(msg==='Rzut rożny')add('Będzie rzut rożny.','you')
  else if(s.chainNext)add('Podajesz do '+number(s.receiver)+'. Celne podanie!','you')
  else if(msg==='Obok bramki')add(s.penalty?'Karny obok słupka! Zmarnowana szansa.':'Strzał obok bramki.','you')
  else if(msg==='Nad poprzeczką')add(s.penalty?'Karny nad poprzeczką! Zmarnowana szansa.':'Strzał nad poprzeczką.','you')
  else if(msg==='Poza boiskiem'||msg==='Piłka poza linią')
    add(['shot','header','volley','rebound'].includes(s.kind)||s.penalty?'Strzał mija bramkę.':'Piłka wychodzi poza boisko.','you')
  else if(msg==='Przechwyt rywali')add('Rywale przecinają podanie.','you')
  else if(msg==='Spalony')add('Chorągiewka w górze. Spalony.','you')
  else if(msg==='Odbiór rywala')add('Obrońca odbiera Ci piłkę wślizgiem.','you')
  else if(msg==='Obrońca zamyka drogę')add('Obrońca nie daje się minąć. Akcja wygasa.','you')
  else if(msg==='Udany odbiór!')add('Odbierasz piłkę! Świetna interwencja.','you')
  else if(msg==='Brak kontaktu')add('Nie trafiasz w piłkę. Akcja przepada.','you')
  else if(msg==='Rywal odebrał piłkę')add('Rywal doskakuje i odbiera Ci piłkę.','you')
  else if(msg==='Partner przejmuje piłkę')add(number(s.receiver).replace('nr','Nr')+' przejmuje piłkę i rozgrywa dalej.','you')
  else if(/Rywale cofają|Niecelne podanie rywali/.test(msg))add('Rywale tracą piłkę.','you')
  else if(msg==='Rywal mija Cię'){
    add('Nr '+(s.beatenBy||9)+' rywali mija Cię w pojedynku…','you')
    if(s.enemyOutcome==='goal'){
      score[1]++
      add(pick(random,['…i pewnie wykańcza. Gol dla rywali.','…strzela przy słupku. Gol dla rywali.'])+' '+score.join(' – '),'against')
    }else if(s.enemyOutcome==='save')add('…ale nasz bramkarz broni strzał!','info')
    else add('…i uderza obok bramki.','info')
  }else if(shooter&&shooter!==s.hero&&shooter.team==='home')add(number(shooter).replace('nr','Nr')+' uderza, ale bez gola.','you')
  else add('Akcja się rozmywa.','you')
  return out
}

export function chainLines(s,n){
  const who=number(s.receiver).replace('nr','Nr')
  const text=n.chain.stage===1?who+' przyjmuje i prowadzi piłkę przez środek pola. Akcja trwa dalej.'
    :who+' zagrywa do Ciebie pod pole karne!'
  return [line(s.minute,text,n.score,'you')]
}

// What the next highlight is, said just before it starts.
export function setupLines(s,score){
  return s.intro?[line(s.minute,s.intro,score,'info')]:[]
}

export function introLines(minute,score,random){
  return [line(0,'Sędzia rozpoczyna mecz.',score),...simulate(random,0,minute,score)]
}

export function endLines(score){
  const [a,b]=score
  const verdict=a>b?'Wygrywamy!':a<b?'Porażka.':'Remis.'
  return [line(90,'Koniec meczu. '+verdict+' Wynik '+a+' – '+b+'.',score,a>b?'goal':a<b?'against':'half')]
}
