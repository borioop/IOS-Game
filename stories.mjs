// Stable ids follow appendix A. Changes are certain, with limits applied before display.
export const stories=[
 [3,'Rywal o miejsce chce poznać twój sposób na pressing.','Pokaż na boisku',{D:6,E:-5},'Omów plan z trenerem',{T:3}],
 [4,'Ktoś schował ci buty w lodówce.','Zrób zdjęcie na pamiątkę',{M:4},'Rozśmiesz szatnię',{D:3}],
 [5,'Weteran zaprasza na analizę twoich zagrań.','Przynieś nagrania',{T:6,E:-4},'Porozmawiaj na spacerze',{M:3},c=>c.age<=20],
 [7,'Dwóch kolegów chce wykonywać karne.','Poproś o listę wykonawców',{T:4},'Zaproponuj rotację',{D:4}],
 [8,'Kapitan kończy dziś 28 lat.','Zmontuj film z życzeniami',{D:6,E:-5},'Zadzwoń do niego',{M:3}],
 [9,'Klubowy czat budzi cię w nocy.','Wycisz telefon',{E:7},'Ustalcie godziny ciszy',{D:3}],
 [12,'Nowy stoper słabo zna polski.','Przygotuj słownik komend',{D:7,E:-6},'Połącz go z tłumaczem klubu',{T:3}],
 [13,'Ostry wślizg wywołał kłótnię na treningu.','Pogódź kolegów',{D:6,E:-3},'Zawołaj sztab',{T:4}],
 [14,'Część drużyny chce bojkotować odprawę.','Poproś trenera o rozmowę',{T:5},'Zbierz uwagi zespołu',{D:6,E:-4}],
 [15,'Skrzydłowy nie trafił do siatki od miesiąca.','Poćwiczcie razem',{D:6,E:-6},'Przypomnij mu najlepsze akcje',{M:4}],
 [18,'Kontuzjowany kolega tęskni za boiskiem.','Odwiedź go po zajęciach',{D:6,E:-4},'Wyślij mu skrót meczu',{M:3}],
 [19,'Kapitan oddaje ci głos na odprawie.','Wyróżnij rezerwowych',{D:4},'Przypomnij plan gry',{T:4}],
 [21,'Wieczór planszówek przeciąga się do późna.','Rozegraj finał',{D:5,E:-5},'Wróć wcześniej do domu',{E:8}],
 [23,'Dietetyk szuka ochotnika do pokazu.','Gotuj dla zespołu',{D:6,E:-4},'Ułóż własne menu',{E:5}],
 [24,'Wszyscy zakładają najpierw lewą skarpetę.','Dołącz do rytuału',{D:3},'Wymyśl własny rytuał',{M:4}],
 [25,'Napastnik uderza nawet z linii końcowej.','Umówcie znak do podania',{D:4},'Przygotuj analizę dla sztabu',{T:6,E:-4}],
 [26,'Legenda klubu żegna się z boiskiem.','Poprowadź szpaler',{D:4},'Przeczytaj list od trybun',{K:5}],
 [28,'Portal pisze o odejściu twojego kolegi.','Wesprzyj go prywatnie',{D:4},'Odeślij pytania do klubu',{T:3}],
 [29,'Boczny obrońca chce poćwiczyć wrzutki.','Nabiegaj na piłkę',{D:6,E:-7},'Nagraj próby do analizy',{T:3}],
 [30,'Na obozie zostało wolne popołudnie.','Poprowadź grę terenową',{D:7,E:-7},'Wybierz spokojny spacer',{E:6}],
 [31,'Trener pyta o twoją rolę.','Poproś o większą odpowiedzialność',{T:5},'Zaoferuj pomoc młodszym',{D:4}],
 [32,'Na boisku zostały pachołki po treningu.','Zrób dodatkową serię',{T:6,E:-6},'Pomóż zebrać sprzęt',{D:3}],
 [33,'Awaria tramwaju opóźnia twój przyjazd.','Uprzedź trenera',{T:3},'Zorganizuj wspólny dojazd',{D:6,E:-4}],
 [34,'Analityk przesłał nagrania rywali.','Zaznacz luki w obronie',{T:6,E:-5},'Podziel pracę z kolegami',{D:3}],
 [38,'Asystent proponuje zmianę ustawienia stóp.','Przećwicz nowy ruch',{T:5,E:-4},'Obejrzyj demonstrację',{M:3}],
 [40,'Sztab zbiera pomysły na rzut wolny.','Rozrysuj wariant',{T:4},'Uzgodnij sygnał z partnerami',{D:4}],
 [42,'Na tablicy pojawił się niski blok.','Przejmij komunikację',{D:4},'Zapytaj o moment doskoku',{T:4}],
 [45,'Fizjoterapeutka zaleca lżejszy dzień.','Zaplanuj drzemkę',{E:9},'Spędź czas z rodziną',{M:6}],
 [49,'Trener testuje grę trójką z tyłu.','Pomóż ustawić wahadła',{D:5},'Przygotuj raport po sparingu',{T:6,E:-4}],
 [53,'Psycholog pyta, co pomaga przed meczem.','Przećwicz wizualizację',{M:6},'Zaproś grupę na warsztat',{D:5}],
 [54,'Bramkarz potrzebuje kogoś do karnych.','Oddaj serię strzałów',{D:6,E:-6},'Zaplanuj ćwiczenie z trenerem',{T:3}],
 [55,'Pierwszy trener przysłał stare zdjęcia.','Zadzwoń z podziękowaniem',{M:5},'Odwiedź dawną szkółkę',{K:7,E:-5}],
 [56,'Po hat-tricku reporter pyta o sekret.','Podziękuj kolegom',{D:6},'Zadedykuj gole kibicom',{K:6},(_,r)=>r.goals>=3],
 [57,'Po porażce czeka na ciebie mikrofon.','Weź odpowiedzialność',{K:4},'Chroń kolegów przed krytyką',{D:5},(_,r)=>r.score[0]<r.score[1]],
 [61,'Kibice nagrywają podcast o kulisach meczów.','Przyjdź do studia',{K:7,E:-6},'Nagrajcie wspólne pozdrowienia',{D:4}],
 [62,'W sieci krąży fałszywy cytat z wywiadu.','Opublikuj sprostowanie',{K:4},'Poproś rzecznika o pomoc',{T:4}],
 [68,'Kamery dokumentalistów trafiają do klubu.','Przedstaw pracowników zaplecza',{D:4},'Oprowadź widzów po stadionie',{K:6,E:-4}],
 [72,'Radio pyta o początki twojej przygody z piłką.','Opowiedz o podwórku',{M:4},'Promuj lokalny turniej',{K:5}],
 [81,'Grupa dzieci czeka na autografy.','Podpisz wszystkie koszulki',{K:7,E:-5},'Zaproś do zdjęcia drużynę',{D:4}],
 [86,'Klub zbiera sprzęt dla lokalnej szkółki.','Pomóż w sortowaniu',{K:6,E:-4},'Zorganizuj zbiórkę w szatni',{D:4}],
 [90,'Szkoła organizuje dzień sportu.','Poprowadź rozgrzewkę',{K:7,E:-6},'Nagraj lekcję o odpoczynku',{M:4}],
 [97,'Trybuny wymyśliły dla ciebie przyśpiewkę.','Podziękuj pod sektorem',{K:5},'Zaśpiewaj w autokarze',{D:4}]
]
const labels={T:'Trener',D:'Drużyna',K:'Kibice',M:'Morale',E:'Energia'}
function options(c,i,apply=false){
  const story=stories.find(s=>s[0]===c.story)
  if(!story||![0,1].includes(i))return
  const effects=Object.entries(story[3+i*2]).map(([code,n])=>{
    const j='TDK'.indexOf(code)
    const target=j<0?c:c.ties, key=j>=0?j:code==='M'?'morale':'energy'
    const old=target[key], next=Math.min(100,Math.max(0,old+n))
    if(apply)target[key]=next
    return labels[code]+' '+(next>=old?'+':'')+(next-old)
  })
  return story[2+i*2]+' · '+effects.join(', ')
}
export function storyPanel(c){
  const story=stories.find(s=>s[0]===c.story)
  if(!story)return ''
  return '<div class="box"><b>'+story[1]+'</b><p>Pewne skutki</p>'+[0,1].map(i=>'<button data-id="choice'+i+'">'+options(c,i)+'</button>').join('')+'</div>'
}
export function chooseStory(c,index){
  const result=options(c,index,true)
  if(!result)return false
  if(c.story===13&&index===0)c.peace=true
  c.log.unshift(result)
  delete c.story
  collect(c)
  return true
}

// A badge is a permanent collectible title. No impact on match pay.
export function badges(c){
  const list=[]
  function family(name,n,limits=[1]){
    for(const [i,goal] of limits.entries()){
      const id=name+'-'+goal
      const value=Math.min(goal,Math.max(0,Number(n)||0))
      const won=value===goal||c.badgeBook?.[id]===true
      const title=name+(limits.length>1?' · '+goal:'')
      list.push({id,title,won,value,goal,level:['Brąz','Srebro','Złoto','Platyna','Legenda'][Math.min(i,4)]})
    }
  }
  family('Ukończ testy',c.trial!=null)
  family('Zdobądź trzy oferty',c.trial>=3)
  family('Podpisz kontrakt',c.club!=null)
  family('Debiut w lidze',c.played)
  family('Pierwsze zwycięstwo',c.firstWin)
  family('Rozwiąż konflikt',c.peace)
  family('Gole w karierze',c.goals,[1,10,25,50,100,200,300,400,500,750,1000])
  family('Asysty w karierze',c.assists,[1,10,25,50,100,200,300,500])
  family('Gole w meczu',c.bestGoals,[2,3,4,5,6])
  family('Asysty w meczu',c.bestAssists,[2,3,4])
  family('Mecze z golem i asystą',c.dualGames,[1,25,100])
  family('Hat-tricki',c.triples,[5,10,25])
  family('Seria z golem',c.goalRun,[3,5,8,10,15])
  family('Seria z asystą',c.assistRun,[3,5,8])
  family('Gole w sezonie',c.storyStats?.goals,[10,20,30,40,50])
  family('Asysty w sezonie',c.storyStats?.assists,[10,15,20,30])
  ;['Szybkość','Siła','Technika','Wizja','Wolne'].forEach((name,i)=>family(name,c.ability[i],[25,50,75,90,100]))
  family('Wszechstronność',Math.min(...c.ability),[50,75,90,100])
  ;['Trener','Drużyna','Kibice'].forEach((name,i)=>family(name,c.ties[i],[100]))
  family('Morale',c.morale,[100])
  family('Forma',c.form,[10])
  return list
}
function collect(c){
  c.badgeBook??={}
  const unlocked=badges(c).filter(b=>b.won&&!c.badgeBook[b.id])
  for(const b of unlocked)c.badgeBook[b.id]=true
  if(unlocked.length)c.log.unshift('Odznaki · '+unlocked.map(b=>b.title).join(', '))
}
export function storyRound(c,r){
  if(c.storyStats?.season!==c.season)c.storyStats={season:c.season,seen:[],goals:0,assists:0}
  const s=c.storyStats
  if(s.week===c.week)return
  s.week=c.week
  s.goals+=r.goals
  s.assists+=r.assists
  c.bestGoals=Math.max(c.bestGoals||0,r.goals)
  c.bestAssists=Math.max(c.bestAssists||0,r.assists)
  c.goalRun=r.goals?(c.goalRun||0)+1:0
  c.assistRun=r.assists?(c.assistRun||0)+1:0
  if(r.goals&&r.assists)c.dualGames=(c.dualGames||0)+1
  if(r.goals>=3)c.triples=(c.triples||0)+1
  if(r.score[0]>r.score[1])c.firstWin=true
  collect(c)
  if(c.story!=null)return
  const pool=stories.filter(([id,,,,,,gate])=>!s.seen.includes(id)&&(!gate||gate(c,r)))
  if(!pool.length)return
  const seed=Math.imul((r.seed|0)^Math.imul(c.week,127)^Math.imul(c.season,563),2654435761)>>>0
  const special=pool.find(row=>row[0]===56)
  c.story=(special||pool[seed%pool.length])[0]
  s.seen.push(c.story)
}
export function trophiesPanel(c){
  const all=badges(c)
  const won=all.filter(b=>b.won)
  const pending=all.filter(b=>!b.won).sort((a,b)=>b.value/b.goal-a.value/a.goal)
  const render=b=>'<p>'+(b.won?'◆ ':'◇ ')+b.title+' · '+b.level+(b.won?'':' · '+b.value+'/'+b.goal)+'</p>'
  return '<div class="box"><b>Odznaki · '+won.length+'/'+all.length+'</b>'+
    (pending.length?'<h4>Najbliższe cele</h4>'+pending.slice(0,3).map(render).join(''):'')+
    '<details><summary>Zdobyte</summary>'+won.map(render).join('')+'</details>'+
    '<details><summary>Pozostałe</summary>'+pending.slice(3).map(render).join('')+'</details></div>'
}
