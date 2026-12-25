import {due25,follow25,echoes25,promises22,offer22,terms22,promise22} from './promises22.mjs'
import {scenes21,arcInfo,flagMoments,pickArc,trustChange,resolveArc,arcPayment,intro21} from './memory21.mjs'
import {rememberChoice,styles30} from './character.mjs'
import {medals27} from './records27.mjs'
import {lifestyle,cashLabel} from './shop.mjs'
import {panorama} from './panorama.mjs'
import {episodes,chapters,nextChapter} from './episodes.mjs'
import {mate38,medalsRoom38} from './room38.mjs'
import {scenes38,talk38,tone38,claim38,pickVoice38,resolveVoice38,recallVoice38,medalsVoice38} from './voice38.mjs'
import {medalsJoy39} from './joy39.mjs'
import {medalsStage39} from './stage39.mjs'
import {medalsWorld40} from './world40.mjs'
import {medals43} from './dare43.mjs'
import {first49,panel49,choose49,pick49} from './events49.mjs'
import {first50,panel50,choose50,pick50} from './gear50.mjs'
import {medals52} from './gala52.mjs'
import {medals49,meta49,prize49} from './medals49.mjs'
import {medals55} from './medals55.mjs'
import {tell55,times55} from './repeat55.mjs'
import {openLate49} from './world.mjs'
import {kin37,scenes37,scene37,pick37,resolve37,recall37,text37,act37,medals37} from './kin37.mjs'
// Stable ids follow appendix A. Changes are certain, with limits applied before display.
export const stories=[
 [101,'Po meczu z liderem klasyfikacji strzelców reporter pyta o rywalizację.','Doceń rywala',{M:4},'Zapowiedz rewanż',{K:5,T:-2},c=>!!c.pressRival],
 [3,'Rywal o miejsce chce poznać twój sposób na pressing.','Pokaż na boisku',{D:6,E:-5},'Omów plan z trenerem',{T:3}],
 [4,'Ktoś schował ci buty w lodówce.','Zrób zdjęcie na pamiątkę',{M:4},'Rozśmiesz szatnię',{D:3}],
 [5,'Weteran zaprasza na analizę twoich zagrań.','Przynieś nagrania',{T:6,E:-4},'Porozmawiaj na spacerze',{M:3},c=>c.age<=20],
 [7,'Dwóch kolegów chce wykonywać karne.','Poproś o listę wykonawców',{T:4},'Zaproponuj rotację',{D:4}],
 [8,'Kapitan kończy dziś 28 lat.','Zmontuj film z życzeniami',{D:6,E:-5},'Zadzwoń do niego',{M:3}],
 [9,'Klubowy czat budzi cię w nocy.','Wycisz telefon',{E:7},'Ustalcie godziny ciszy',{D:3}],
 [12,'Nowy stoper nie zna jeszcze języka.','Przygotuj słownik komend',{D:7,E:-6},'Połącz go z tłumaczem klubu',{T:3}],
 [13,'Ostry wślizg wywołał kłótnię na treningu.','Pogódź kolegów',{D:6,E:-3},'Zawołaj sztab',{T:4}],
 [14,'Część drużyny chce bojkotować odprawę.','Poproś trenera o rozmowę',{T:5},'Zbierz uwagi zespołu',{D:6,E:-4}],
 [15,'Skrzydłowy nie trafił do siatki od miesiąca.','Poćwiczcie razem',{D:6,E:-6},'Przypomnij mu najlepsze akcje',{M:4}],
 [18,'Kontuzjowany kolega tęskni za boiskiem.','Odwiedź go po zajęciach',{D:6,E:-4},'Wyślij mu skrót meczu',{M:3}],
 [19,'Kapitan oddaje ci głos na odprawie.','Wyróżnij rezerwowych',{D:4},'Przypomnij plan gry',{T:4}],
 [21,'Wieczór planszówek przeciąga się do późna.','Rozegraj finał',{D:5,E:-5},'Wróć wcześniej do domu',{E:8}],
 [23,'Dietetyk szuka ochotnika do pokazu.','Ugotuj coś dla zespołu',{D:6,E:-4},'Ułóż własne menu',{E:5}],
 [24,'Wszyscy zakładają najpierw lewą skarpetę.','Dołącz do rytuału',{D:3},'Wymyśl własny rytuał',{M:4}],
 [25,'Napastnik uderza nawet z linii końcowej.','Umówcie znak do podania',{D:4},'Przygotuj analizę dla sztabu',{T:6,E:-4}],
 [26,'Legenda klubu żegna się z boiskiem.','Poprowadź szpaler',{D:4},'Przeczytaj list od trybun',{K:5}],
 [28,'Portal pisze o odejściu twojego kolegi.','Wesprzyj go prywatnie',{D:4},'Odeślij pytania do klubu',{T:3}],
 [29,'Boczny obrońca chce poćwiczyć wrzutki.','Nabiegaj na piłkę',{D:6,E:-7},'Nagraj próby do analizy',{T:3}],
 [30,'Na obozie zostało wolne popołudnie.','Poprowadź grę terenową',{D:7,E:-7},'Wybierz spokojny spacer',{E:6}],
 [31,'Trener pyta o twoją rolę.','Poproś o większą odpowiedzialność',{T:5},'Zaoferuj pomoc młodszym',{D:4}],
 [32,'Na boisku zostały pachołki po treningu.','Zrób dodatkową serię',{T:6,E:-6},'Pomóż zebrać sprzęt',{D:3}],
 [33,'Zepsuł się tramwaj i spóźnisz się na trening.','Uprzedź trenera',{T:3},'Zorganizuj wspólny dojazd',{D:6,E:-4}],
 [34,'Analityk przesłał nagrania rywali.','Zaznacz luki w obronie',{T:6,E:-5},'Podziel pracę z kolegami',{D:3}],
 [38,'Asystent proponuje zmianę ustawienia stóp.','Przećwicz nowy ruch',{T:5,E:-4},'Obejrzyj demonstrację',{M:3}],
 [40,'Sztab zbiera pomysły na rzut wolny.','Rozrysuj wariant',{T:4},'Uzgodnij sygnał z partnerami',{D:4}],
 [42,'Na tablicy pojawił się niski blok.','Weź podpowiedzi na siebie',{D:4},'Zapytaj o moment doskoku',{T:4}],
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
 [81,'Grupa dzieci czeka na autografy.','Podpisz wszystkie koszulki',{K:7,E:-5},'Zaproś drużynę do zdjęcia',{D:4}],
 [86,'Klub zbiera sprzęt dla lokalnej szkółki.','Pomóż w sortowaniu',{K:6,E:-4},'Zorganizuj zbiórkę w szatni',{D:4}],
 [90,'Szkoła organizuje dzień sportu.','Poprowadź rozgrzewkę',{K:7,E:-6},'Nagraj lekcję o odpoczynku',{M:4}],
 [97,'Trybuny wymyśliły dla ciebie przyśpiewkę.','Podziękuj pod sektorem',{K:5},'Zaśpiewaj w autokarze',{D:4}]
]
stories.push(...episodes,...chapters,...scenes21,...promises22,...echoes25)
const paid=[
 ['W szkółce brakuje piłek na sobotni turniej.','Kup komplet piłek','Poprowadź rozgrzewkę'],
 ['Analityk przygotował nagranie twoich ostatnich podań.','Zamów analizę','Przejrzyj akcje z trenerem'],
 ['Kibice organizują pierwszy wyjazd juniorów.','Opłać autokar','Pomóż w zbiórce'],
 ['Bramkarz zbiera drużynę na wspólny wieczór.','Zarezerwuj kręgielnię','Przynieś planszówki'],
 ['Dom rodzinny wymaga pilnej naprawy.','Opłać ekipę','Pomóż w dzień wolny'],
 ['Klub szuka patrona turnieju dziewcząt.','Ufunduj nagrody','Zostań sędzią finału']
]
paid.forEach(([q,a,b],i)=>stories.push([800+i,q,a,{PLN:-1,...[{K:6},{M:5},{K:8},{D:7},{M:8},{K:7}][i]},b,{E:-4,T:2},c=>c.cash>=1]))
stories.push(...scenes37,...scenes38)
// Every story has two answers, an interview has four.
const answer=(story,i)=>i<2?[story[2+i*2],story[3+i*2]]:[story[4+i*2],story[5+i*2]]
export const choices38=story=>story[8]?4:2
const labels={P:'Partnerka',T:'Trener',D:'Drużyna',K:'Kibice',M:'Morale',E:'Energia',S:'Sponsorzy',R:'Rodzina',F:'Igor'}
function options(c,i,apply=false){
  const story=stories.find(s=>s[0]===c.story)
  if(!story||!(i>=0&&i<choices38(story)))return
  const [text,gains]=answer(story,i)
  const effects=Object.entries(gains).map(([code,n])=>{
    if(code==='PLN'){
      if(apply)arcPayment(c,n)
      return (n<0?'−':'+')+Math.round(Math.abs(n)*100).toLocaleString('pl-PL')+' zł'
    }
    if(code==='P'&&!c.life?.since)return ''
    const j='TDKPS'.indexOf(code),kin=code==='R'||code==='F',mate='ZLWYN'.includes(code)&&mate38(c,code)
    if('ZLWYN'.includes(code)&&!mate)return ''
    const target=mate||(kin?kin37(c):j<0?c:c.ties), key=mate?'tie':kin?code==='R'?'family':'friend':j>=0?j:code==='M'?'morale':'energy'
    const old=target[key]??0, next=Math.min(100,Math.max(0,old+n))
    if(apply)target[key]=next
    return next===old?'':(mate?.name||labels[code])+' '+(next>old?'+':'−')+Math.abs(next-old)
  })
  const shown=effects.filter(Boolean)
  if(!shown.some(v=>v.includes('+'))&&Object.values(gains).some(n=>n>0)){
    // A capped benefit becomes a one-match buffer, spent after the next appearance.
    const key=i===0?'fans':'morale'
    shown.push(i===0?'Ochrona relacji z kibicami w następnym meczu':'Ochrona morale w następnym meczu')
    if(apply)c.support=key
  }
  if(arcInfo(c.story))shown.push('Więź +'+trustChange(c,i))
  const lasting=act37(c.story,i)?.[1]||claim38(c.story,i)
  if(lasting)shown.push(lasting)
  return text+' · '+(shown.join(', ')||'Bez dodatkowych kosztów')
}
export function storyPanel(c){
  if(c.story>=first50)return panel50(c)
  if(c.story>=first49)return panel49(c)
  const story=stories.find(s=>s[0]===c.story)
  if(!story)return ''
  const headline=c.story===101&&c.pressRival?'„'+c.pressRival.replace(/[<>&]/g,'')+' czy ty? Kto zdobędzie koronę?” – pyta reporter.':text37(c,story[1])
  const recall=recall37(c)||recallVoice38(c)
  return '<div class="box">'+(recall?'<div class="person21"><p>'+recall+'</p></div>':'')+intro21(c,headline)+(terms22(c)?'<div class="promise22 pledgeIntro24"><small>CEL　 /　 NAGRODA</small>'+terms22(c).replace('Obietnica · ','').replace(' występów. ',' występów.<br>')+'</div>':'')+Array.from({length:choices38(story)},(_,i)=>{
    const locked=blocked(c,story,i),tone=tone38(c.story,i)
    return '<button data-id="choice'+i+'" '+(tone?'class="say38 t-'+talk38(c.story)[i].tone+'" ':'')+(locked?'disabled':'')+'>'+options(c,i).replace(' · ','<small>'+(tone?'<b>'+tone+'</b>':''))+(locked?' · Za mało środków':'')+'</small></button>'
  }).join('')+'</div>'
}
function blocked(c,story,i){
 const cost=story&&answer(story,i)[1]?.PLN||0
 return cost<0&&c.cash!=null&&c.cash< -cost
}
export function chooseStory(c,index){
  if(c.story>=first49){
    if(!(c.story>=first50?choose50:choose49)(c,index))return false
    delete c.story
    openLate49(c)
    collect(c)
    return true
  }
  const chosen=stories.find(s=>s[0]===c.story)
  if(!chosen||!(index>=0&&index<choices38(chosen))||blocked(c,chosen,index))return false
  if(c.world&&arcInfo(c.story)&&c.arcs21?.[arcInfo(c.story).i]?.next!==c.story)return false
  if(c.story>=4100&&c.story<5000&&!follow25(c,index))return false
  const result=options(c,index,true)
  if(!result)return false
  rememberChoice(c,answer(chosen,index)[1])
  if(c.story===13&&index===0)c.peace=true
  c.log.unshift(result)
  if(talk38(c.story))resolveVoice38(c,index)
  else if(scene37(c.story))resolve37(c,index)
  else if(c.story>=4000)promise22(c,index)
  else if(arcInfo(c.story))resolveArc(c,index)
  else if(c.story>=2000){
    const part=(c.story-2000)%3
    if(!part){
      ;(c.startedThreads??=[]).push((c.story-2000)/3)
      c.pendingChapter={id:c.story+1+index,due:c.played+2}
    }else{
      if(c.story>=2048&&c.story<2072){
       const m=c.character20??={}
       m.finals=(m.finals||0)+1
      }
      delete c.pendingChapter
      c.finishedThreads=(c.finishedThreads||0)+1
    }
  }
  delete c.story
  collect(c)
  return true
}

// A badge is a permanent collectible title with one small prize.
// Every medal lies in one drawer. The names decide which.
const drawers43=[
 ['Ukryte',/^$/],
 ['Kadra',/kadry|Kadra|^Reprezentacja|reprezentacji|^Mistrzostwo (świata|Europy)/],
 ['Fabuła',/historie|Obietnic|obietnic|honoru|Ludzie mojej|Bliskie więzi|Po latach|Wątki|Rozwiąż|mikrofonem|wywiadu|mediach|zaufanie/],
 ['Relacje',/^(Trener|Drużyna|Kibice|Pierwsza randka|Wspólny dom|Zaręczyny|Ślub|Wszystkie relacje|Rocznice|Czas we dwoje|Bliscy|Album|Wieczory|We troje|Dom dla|Najlepszy przyjaciel|Swój człowiek|Przyjaciele|Rodzinne|Trenerzy)/],
 ['Styl życia',/^(Sponsorzy|Cele sponsorów|Pełny sztab|Poziom stylu|Akademia|Fundacja|Wychowankowie|Klub z dzieciństwa|Powrót do domu|Własne|Pensje|Premie za podpis|Wpłaty|Pojazdy|Kolekcja|Nieruchomości|Matura|Dyplom|Prawo jazdy|Licencja|Nowe języki)/],
 ['Umiejętności',/^(Szybkość|Siła|Technika|Wizja|Wolne|Wszechstronność|Sesje|Perfekcyjne sesje|Forma|Morale|Praca z fizjo|Powrót po urazie|W dobrej kondycji|Poziom gwiazdy|Premie za styl)/],
 ['Klub',/^(Wierność|Podpisz|Zdobądź trzy|Ukończ|Nowy rozdział|Zgranie w klubie|Z opaską|Kluby z|Cele trenera|Gole byłym|Zadania)/],
 ['Sezon',/sezon|Sezon|^(Nagroda|Powrót roku|Jedenastka świata|Podium|Mistrz|Awans|Krajowy|Liga Elity|Puchar (Kontynentu|Odkrywców)|Dublet:|Potrójna|Kryształow|Gracz|Najlepszy asystent|Młody|Król|Trofea|Pucharowe|Wielkie europejskie)/],
 ['Kariera',/karier|^(Weteran|Występy|Debiut|Pierwsze zwycięstwo|Zawodnik meczu|Minuty|Po trzydziestce|Gole po trzydziestym|Mecze z premią|Celne podania|Wygrane pojedynki|Odbiory|Najdalszy)/]
]
export const tabs43=['Mecz','Sezon','Kariera','Klub','Kadra','Umiejętności','Relacje','Styl życia','Fabuła','Ukryte']
const tab43=name=>drawers43.find(([,test])=>test.test(name))?.[0]||'Mecz'
const sum44=v=>v>=1000000?(v/1000000).toLocaleString('pl-PL',{maximumFractionDigits:1})+' mln zł':Math.round(v).toLocaleString('pl-PL')+' zł'
export function badges(c){
  const list=[]
  function family(name,n,limits=[1]){
    for(const [i,goal] of limits.entries()){
      const id=name+'-'+goal
      const value=Math.min(goal,Math.max(0,Number(n)||0))
      const won=value===goal||c.badgeBook?.[id]===true
      // Medals for money keep their id and show amounts in the chosen currency.
      const money=name.endsWith(' w zł')
      const title=(money?name.slice(0,-5):name)+(limits.length>1?' · '+(money?sum44(goal):goal):'')
      list.push({id,title,won,value,goal,money,tab:family.secret?'Ukryte':family.tab||tab43(name),secret:!!family.secret,level:['Brąz','Srebro','Złoto','Platyna','Legenda'][Math.min(i,4)]})
    }
  }
  family('Weteran',(c.archive||[]).length,[15,20])
  family('Ukończ testy',c.trial!=null)
  family('Zdobądź trzy oferty',c.trial>=3)
  family('Podpisz kontrakt',c.club!=null)
  if(c.world){
    family('Wierność klubowi',c.world.tenure,[100,250,500])
    family('Reprezentacja',c.world.caps,[1,10,25,50,100,150])
    family('Trofea',c.world.medals,[1,5,10,20,30])
    family('Król strzelców',c.archive?.filter(a=>a.honors.some(h=>h.startsWith('Król strzelców'))).length,[1,3,5])
  }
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
  family('Gole w sezonie',c.storyStats?.goals,[10,20,30,40,50,60])
  family('Asysty w sezonie',c.storyStats?.assists,[10,15,20,30])
  ;['Szybkość','Siła','Technika','Wizja','Wolne'].forEach((name,i)=>family(name,c.ability[i],[25,50,75,90,100]))
  family('Wszechstronność',Math.min(...c.ability),[50,75,90,100])
  ;['Trener','Drużyna','Kibice'].forEach((name,i)=>family(name,c.ties[i],[100]))
  family('Morale',c.morale,[100])
  family('Zakończone historie',c.finishedThreads,[1,3,6,10,16])
  const training=c.sessions||{},shop=c.shop,life=shop?.life||{},career=c.totals||{}
  family('Występy w karierze',c.played,[50,100,250,500,750,1000])
  family('Sezony zawodowe',c.season-1,[5,10,15,20])
  family('Poziom gwiazdy',c.highStar,[2,3,4,5,6,7,8,9,10])
  family('Sesje treningowe',training.count,[10,50,200,500])
  family('Perfekcyjne sesje',training.perfect,[5,25,100])
  family('Perfekcyjne sesje z rzędu',training.streak,[10])
  family('Celne podania',career.passes,[25,100,500,1000,2500,5000,10000])
  family('Wygrane pojedynki',career.duels,[10,50,100,250])
  family('Odbiory',career.tackles,[10,50,100])
  family('Najdalszy gol w metrach',Math.max(0,...(c.history||[]).map(h=>h.best?.distance||0)),[20,25,30,35])
  family('Zawodnik meczu',c.world?.stars,[1,5,25,100])
  family('Sponsorzy jednocześnie',Object.keys(shop?.deals||{}).length,[1,2,3,4])
  family('Cele sponsorów',career.campaigns,[1,5,20,50])
  family('Pełny sztab',Object.keys(shop?.staff||{}).length,[4])
  family('Poziom stylu życia',lifestyle(c),[5,10,15,20])
  family('Akademia juniorów',life.academy,[1,3,5])
  family('Fundacja sportowa',life.foundation,[1,3,5])
  family('Pierwsza randka',!!c.life?.since)
  family('Wspólny dom',!!c.life?.home)
  family('Zaręczyny',!!c.life?.engaged)
  family('Ślub',!!c.life?.married)
  family('Wszystkie relacje na 100%',c.ties.length===5&&c.ties.every(v=>v>=100))
  family('Forma',c.form,[10])
  family('Praca z fizjoterapeutą',c.rehabs22,[1,3,5])
  family('Odzyskane zaufanie',c.repaired25,[1,3,5])
  family('Słowo honoru',c.kept22,[1,3,5,8,10])
  family('Cele trenera',c.targets22,[1,3,5,10,15])
  family('Powrót po urazie',c.well22?.returns,[1,3,5])
  family('Rocznice razem',c.anniversaries22,[1,3,5,10])
  family('Czas we dwoje',c.dates22,[5,25,50,100,200])
  family('W dobrej kondycji',c.well22?.best,[5,10,20,30,40])
  family('Po trzydziestce',c.well22?.senior,[10,50,100,200,300])
  family('Wychowankowie i fundacja',Math.min(life.academy||0,life.foundation||0),[1,3,5,10])
  family('Klub z dzieciństwa',c.home35?.level,[1,4,8])
  family('Powrót do domu',!!c.home35?.back)
  family('Własne firmy',Object.keys(c.firms35||{}).length,[1,2,3])
  family('Własne zaplecze',['gym35','spa35','pitch35','video35'].filter(k=>life[k]).length,[1,2,4])
  family('Gole dla kadry',c.stats22?.international,[1,5,15,30,50])
  family('Pucharowe zwycięstwa',c.stats22?.cups,[1,5,10,25,50])
  family('Wielkie europejskie noce',c.stats22?.europe,[1,5,10,20,40])
  family('Mecze z premią za wygraną',c.stats22?.wins,[1,10,25,50,100])
  family('Nowy rozdział w klubie',c.moves22,[1,3,5])
  const people=Object.values(c.arcs21||{})
  family('Ludzie mojej kariery',people.length,[1,3,6,10,14])
  family('Bliskie więzi',people.filter(x=>x.trust>=75).length,[1,3,5,10])
  family('Długie historie',c.finals21,[1,3,5,10,14])
  family('Po latach',Math.max(0,...people.map(x=>(x.path.at(-1)?.season||0)-x.season)),[1,3,5,10])
  const m=c.character20||{}
  for(const [key,title] of Object.entries({clean:'Bez niecelnego podania (min. 3)',creator:'Asysta i odbiór w meczu',aerial:'Gole głową',volley:'Gole z woleja',captain:'Z opaską na boisku',team:'Mecze z co najmniej 2 asystami'})){
    family(title,m[key],[1,5,10,25,50])
  }
  family('Zgranie w klubie',m.bestClub,[65,75,85,95])
  family('Zgranie reprezentacji',m.bestNation,[65,75,85,95])
  family('Wątki osobowości',m.finals,[1,3,5,8])
  medals27(c,family)
  medals37(c,family)
  medalsRoom38(c,family)
  medalsVoice38(c,family)
  medalsJoy39(c,family)
  medalsStage39(c,family)
  medalsWorld40(c,family)
  medals43(c,family)
  if(c.world)for(const style of styles30)family('Premie za styl · '+style.name,c.style30?.[style.name],[1,5,20])
  medals49(c,family)
  medals52(c,family)
  medals55(c,family)
  meta49(list,family,tabs43)
  return list
}
export function collect(c){
  c.badgeBook??={}
  const unlocked=badges(c).filter(b=>b.won&&!c.badgeBook[b.id])
  if(c.stage==='report'&&c.report&&unlocked.length)c.report.earned=[...(c.report.earned||[]),...unlocked.map(b=>b.id)]
  if(unlocked.length)c.badgeNotice=[...(c.badgeNotice||[]),...unlocked.map(b=>b.title)]
  for(const b of unlocked)c.badgeBook[b.id]=true
  if(!unlocked.length)return
  c.log.unshift('Odznaki · '+unlocked.map(b=>b.title).join(', '))
  // The three medals for signing are a start, not a win: they pay nothing.
  if(!c.world||!c.played)return
  // v49: every medal pays once. The prize belongs to the pay of the match that won it.
  const prize=unlocked.reduce((n,b)=>n+prize49[b.level],0),year=c.finances?.at(-1),sum=c.stage==='report'?c.report?.summary:null
  c.cash=Math.round((c.cash+prize)*100)/100
  if(year?.season===c.season)year.awards=Math.round((year.awards+prize)*100)/100
  if(sum){
    const line=sum.benefits.find(([name])=>name==='Nagrody za medale')
    if(line)line[1]+=prize
    else sum.benefits.push(['Nagrody za medale',prize])
    sum.total=Math.round((sum.total+prize)*100)/100
    sum.after.cash=c.cash
  }
}
export function storyRound(c,r){
  if(c.storyStats?.season!==c.season)c.storyStats={season:c.season,seen:[],goals:0,assists:0}
  const s=c.storyStats
  if(s.week===(c.world?c.played:c.week))return
  s.week=c.world?c.played:c.week
  s.goals+=r.goals
  s.assists+=r.assists
  c.bestGoals=Math.max(c.bestGoals||0,r.goals)
  c.bestAssists=Math.max(c.bestAssists||0,r.assists)
  c.goalRun=r.goals?(c.goalRun||0)+1:0
  c.assistRun=r.assists?(c.assistRun||0)+1:0
  if(r.goals&&r.assists)c.dualGames=(c.dualGames||0)+1
  if(r.goals>=3)c.triples=(c.triples||0)+1
  if(r.score[0]>r.score[1])c.firstWin=true
  const totals=c.totals??={}
  for(const [key,n] of Object.entries({passes:r.completedPasses,duels:r.wonDuels,tackles:(r.tackles||0)+(r.guards53||0),campaigns:r.campaigns?.length})){
    totals[key]=(totals[key]||0)+(n||0)
  }
  collect(c)
  if(c.story!=null||r.promiseResult)return
  if(r.injury)c.rehabStory=true
  flagMoments(c,r)
  const echo=due25(c)
  if(echo){c.story=echo;return}
  const now=pick49(c,r,true)
  if(now){c.story=now;return}
  // v55: life off the pitch keeps its place also in the first, crowded seasons.
  if(c.played-(c.ev49?.calm??-9)>=6&&!(c.played>=c.pendingChapter?.due)){
    const calm=pick49(c,r,false)
    if(calm){c.story=calm;return}
  }
  const home=pick37(c,r)
  if(home){c.story=home;return}
  const talk=pickVoice38(c,r)
  if(talk){c.story=talk;return}
  if(!c.pendingChapter||c.played<c.pendingChapter.due){
    const saga=pickArc(c,r)
    if(saga){c.story=saga;return}
  }
  if(!c.pendingChapter||c.played<c.pendingChapter.due){
    const pledge=offer22(c,r)
    if(pledge){c.story=pledge;return}
  }
  const chapter=nextChapter(c,r)
  if(chapter){c.story=chapter;return}
  const item=pick50(c,r)
  if(item){c.story=item;return}
  const event=pick49(c,r,false)
  if(event){c.story=event;return}
  if(c.world&&c.played%3===0&&!r.injury)return
  // Six pairings share a topic. Once shown, hold all of them until next season.
  const seen=new Set(s.seen.map(id=>id>=1000?1000+Math.floor((id-1000)/6):id))
  const pool=stories.filter(([id,,,,,,gate,topic])=>id<2000&&!seen.has(topic==null?id:1000+topic)&&times55(c,'s'+(topic??id))<3&&(!gate||gate(c,r)))
  if(!pool.length)return
  const seed=Math.imul((r.seed|0)^Math.imul(c.week,127)^Math.imul(c.season,563),2654435761)>>>0
  const special=pool.find(row=>row[0]===101)||pool.find(row=>row[0]===56)
  const fresh=pool.filter(([id])=>!c.readStories?.includes(id))
  const options=fresh.length?fresh:pool
  const originals=options.filter(([id])=>id<1000)
  const choices=originals.length&&seed%3===0?originals:options
  const purchase=c.played%5===2&&pool.find(([id])=>id>=800&&id<806)
  c.story=(special||purchase||choices[(seed>>>4)%choices.length])[0]
  c.readStories=[...(c.readStories||[]),c.story].slice(-300)
  s.seen.push(c.story)
  tell55(c,'s'+(stories.find(row=>row[0]===c.story)?.[7]??c.story))
}
const metals={Brąz:'#ec9960',Srebro:'#ccdef6',Złoto:'#ffd343',Platyna:'#64f2db',Legenda:'#d29bff'}
function medal(level,title=''){
 const shape=/Siła/.test(title)?'M12 30h5v12h-5zM19 26h4v20h-4zM23 34h6v4h-6zM29 26h4v20h-4zM35 30h5v12h-5z':
 /Wolne/.test(title)?'M12 44V26h28v18h-3V29H15v15zM17 46q7-17 17-13l-2-3 5 5-7 2 3-3Q21 36 17 46':
 /Szybkość/.test(title)?'M28 21 15 38h9l-3 13 16-20h-10z':
 /Technika/.test(title)?'M26 22 39 32 34 47H18L13 32ZM26 29 20 34 22 41H30L32 34Z':
 /Wizja|Asysty/.test(title)?'M10 36Q26 15 42 36Q26 57 10 36M20 36a6 6 0 1 0 12 0a6 6 0 1 0-12 0':
 /Morale|Wierność|Kibice/.test(title)?'M26 48 14 35Q10 22 26 29Q42 22 38 35Z':
 /Gole|Hat-trick/.test(title)?'M26 22a14 14 0 1 0 .1 0M26 26a10 10 0 1 0 .1 0M26 31a5 5 0 1 0 .1 0':
 'm26 21 4 10 11 1-8 7 2 10-9-6-9 6 2-10-8-7 11-1z'
 return '<svg class="medal" viewBox="0 0 52 60" aria-hidden="true"><path fill="#336aad" d="M5 2h13l13 22H18z"/><path fill="#77baff" d="M34 2h13L34 24H21z"/><path fill="currentColor" d="M26 13 44 20 50 38 40 55 26 59 12 55 2 38 8 20Z"/><circle cx="26" cy="36" r="19" fill="#121d35" stroke="#fff9"/><path fill="currentColor" fill-rule="evenodd" d="'+shape+'" /><path fill="#fff5" d="M8 20 26 13 44 20 26 17Z"/></svg>'
}
export function achievement(b){
 const hidden=b.secret&&!b.won
 return '<div class="milestone '+(b.won?'earned':'')+'" data-tab="'+b.tab+'" style="--metal:'+metals[b.level]+'">'+medal(b.level,b.title)+
   '<div><small>'+b.level+'</small><strong>'+(hidden?'Ukryty medal':b.title.split(' · ')[0])+'</strong><meter aria-hidden="true" min="0" max="'+b.goal+'" value="'+(b.won?b.goal:b.value)+'"></meter></div>'+
   '<b>'+(b.won?'✓ '+(b.money?sum44(b.goal):b.goal):hidden?'?':b.money?sum44(b.value)+' / '+sum44(b.goal):b.value+' / '+b.goal)+'</b></div>'
}
export function trophiesPanel(c){
 const all=badges(c)
 return '<div class="trophyCase"><div class="row">Zdobyte medale <b>'+all.filter(b=>b.won).length+' / '+all.length+'</b></div>'+
 '<div class="tabs43" role="group" aria-label="Dział medali">'+['Wszystkie',...tabs43].map((name,i)=>'<button type="button" data-id="drawer43x'+i+'" aria-pressed="'+!i+'">'+name+'</button>').join('')+'</div>'+panorama('ukryte-medale','Znajdziesz je na boisku','Ukryte medale','cast24 secret43')+
 Object.entries(metals).map(([level,color],i)=>{
   const items=all.filter(b=>b.level===level).sort((a,b)=>a.won-b.won||b.value/b.goal-a.value/a.goal)
   const n=items.filter(b=>b.won).length
   return '<details style="--metal:'+color+'" '+(i===0&&n===0?'open':'')+'><summary>'+medal(level)+'<strong>'+level+'</strong><b>'+n+' / '+items.length+'</b></summary><p class="prize49">Nagroda za każdy medal · '+cashLabel(prize49[level])+'</p>'+items.map(achievement).join('')+'</details>'
 }).join('')+'</div>'
}

export function nearest(c){
 const seen=new Set()
 return badges(c).filter(b=>!b.won&&!b.secret&&b.value>0)
 .sort((a,b)=>b.value/b.goal-a.value/a.goal)
 .filter(b=>{
  const name=b.title.split(' · ')[0]
  if(seen.has(name))return false
  seen.add(name);return true
 }).slice(0,3)
}
export function pinMedal(c,index){
 const b=badges(c)[index]
 if(!b?.won)return false
 const ids=c.pinned20??=[]
 if(ids.includes(b.id))ids.splice(ids.indexOf(b.id),1)
 else if(ids.length<5)ids.push(b.id)
 else return false
 return true
}
export function showcase(c,open=false){
 const list=badges(c),pinned=c.pinned20||[]
 const medals=pinned.map(id=>list.find(b=>b.id===id&&b.won)).filter(Boolean)
 return '<div class="traits20 display20"><small>GABLOTA　/　'+medals.length+' Z 5</small>'+
 '<div class="rack20">'+Array.from({length:5},(_,i)=>medals[i]?'<span style="color:'+metals[medals[i].level]+'">'+medal(medals[i].level,medals[i].title)+'</span>':'<span>☆</span>').join('')+'</div>'+
 medals.map(b=>'<div class="row"><span>'+b.title+'</span><b>'+b.level+'</b></div>').join('')+
 '<details '+(open?'open':'')+'><summary>Wybierz medale</summary>'+
 list.map((b,i)=>!b.won?'':'<button aria-pressed="'+pinned.includes(b.id)+'" data-id="pinMedal'+i+'" '+(!pinned.includes(b.id)&&medals.length>=5?'disabled':'')+'>'+b.title+' · '+b.level+'<b>'+(pinned.includes(b.id)?'−':'+')+'</b></button>').join('')+
 '</details></div>'
}
