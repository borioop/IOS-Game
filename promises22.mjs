import {panorama,art36} from './panorama.mjs'
import {contextArt} from './episodes.mjs'
import {cashLabel} from './shop.mjs'

// A promise follows the player through transfers. Only appearances count.
const list=[
 ['Wspólny czas','obietnica-0','Po kolacji znów odbierasz telefon od agenta. Pada pytanie, kiedy ostatnio mieliście wieczór tylko dla siebie.','Zarezerwuj dwa wieczory','Wyłącz telefon na dziś',{P:3},'Spotkania we dwoje',2,4,c=>c.life?.since],
 ['Ostatnie podanie','obietnica-1','Młody napastnik po treningu pokazuje ci trzy akcje, w których miał wolne pole. Prosi o więcej piłek.','Weź na siebie rozegranie','Przećwiczcie ruch bez piłki',{D:3},'Celne podania',6,3,(c,r)=>r.passes>0],
 ['Druga szansa','obietnica-2','Fizjoterapeutka zaznacza w kalendarzu pierwsze mecze po leczeniu. Proponuje dziennik obciążeń.','Zachowaj zapas energii','Skup się na leczeniu',{M:3},'Występy zakończone z energią min. 40%',2,3,(c,r)=>r.injury],
 ['Własne boisko','obietnica-3','Wychowankowie chcą obejrzeć twój mecz. Przed wyjazdem planują zbiórkę na remont szatni.','Wesprzyj lokalny futbol','Przekaż koszulkę na aukcję',{K:3},'Inwestycje w akademię lub fundację',1,6,c=>c.season>=3&&(c.shop?.life?.foundation||0)<10&&c.cash>=40*((c.shop?.life?.foundation||0)+1)],
 ['Po drugiej stronie','obietnica-4','Po przegranym meczu rywal wysyła ci zdjęcie wyniku. W szatni zapada cisza.','Poprowadź zespół do dwóch zwycięstw','Pogratuluj rywalowi',{T:3},'Wygrane',2,5,(c,r)=>r.score[0]<r.score[1]],
 ['Głos trybun','obietnica-5','Dzieci z sektora rodzinnego chcą wybrać twój najlepszy występ miesiąca. Reporterka proponuje małe wyzwanie.','Podejmij wyzwanie','Zaproś dzieci na trening',{K:3},'Oceny co najmniej 7,5',2,4,c=>c.played>9],
 ['Na posterunku','obietnica-6','Kapitan pokazuje nagranie z końcówki. Zabrakło jednego kroku, by przeciąć podanie.','Obiecaj więcej wygranych pojedynków','Zaproponuj zmianę krycia',{D:3},'Wygrane pojedynki',3,5,(c,r)=>r.duels>0],
 ['Nowy lider','obietnica-7','Weteran prosi cię o pomoc z młodymi skrzydłowymi. Chce, żebyś pokazał im, jak zagrać ostatnie podanie.','Postaw sobie cel asyst','Poprowadź odprawę',{M:3},'Asysty',2,6,c=>c.age>=29],
 ['Pod flagą','obietnica-8','Selekcjoner szuka kogoś, komu może zaufać w ważnych momentach. Pyta o regularność także poza kadrą.','Zagraj równo w klubie i kadrze','Poproś o analizę występu',{T:2},'Oceny co najmniej 7,0',3,5,(c,r)=>r.summary?.national],
 ['Pucharowy wieczór','obietnica-9','Po meczu pucharowym kibice rozwijają transparent z twoim numerem. Prosisz o mikrofon.','Zapowiedz udział przy dwóch golach','Podziękuj za doping',{K:3},'Gole i asysty',2,5,(c,r)=>c.history?.at(-1)?.kind==='cup']
]
export const promises22=list.map(([name,pic,q,a,b,e],i)=>{
 contextArt[4000+i]=[name,pic]
 return [4000+i,q,a,{M:1},b,e]
})
export function offer22(c,r){
 if(waiting25(c)||!r.summary||c.world?.end||c.pledge22||c.played<3||c.played-(c.asked22??-10)<6||c.age>=40)return
 const i=[2,8,0,9,3,7,6,1,4,5].find(i=>!c.offered22?.includes(i)&&list[i][9](c,r))
 if(i==null)return
 c.asked22=c.played
 ;(c.offered22??=[]).push(i)
 return 4000+i
}
function stake(c){return Math.max(2,Math.round((c.salary||1)*1.5))}
export function terms22(c){
 const e=waiting25(c)
 if(e&&e.id===c.story&&!e.won)return 'Druga próba · '+list[e.i][6]+' × '+list[e.i][7]+' w ciągu kolejnych '+list[e.i][8]+' występów. Sukces przywraca utracone zaufanie. Bez premii i dodatkowej kary.'
 const row=list[c.story-4000]
 if(!row)return ''
 return 'Obietnica · '+row[6]+' × '+row[7]+' w ciągu kolejnych '+row[8]+' występów. '+(c.story===4000?'Relacja +10 lub −5.':'Za sukces +'+cashLabel(stake(c))+' i zaufanie +5. Za porażkę zaufanie −3.')+(c.story===4008?' Liczy się zaufanie selekcjonera.':'')
}
export function promise22(c,index){
 const i=c.story-4000
 if(index||!list[i])return
 c.pledge22={i,count:0,remaining:list[i][8],reward:stake(c),met:c.life?.month??c.life?.since}
}
export function status22(c){
 const p=c.pledge22
 if(!p)return ''
 const [title,,,,,,label,target]=list[p.i]
 const reward=p.retry?'Druga próba · odzyskaj zaufanie':p.i===0?'Relacja +10':'+'+cashLabel(p.reward)+' · '+(p.i===8?'Selekcjoner':'Trener')+' +5'
 return '<article class="pledge24">'+panorama(list[p.i][1],title,'Obietnica · pozostałe mecze '+p.remaining,'cast24')+
 '<div class="promise22"><strong>'+label+'</strong><b>'+Math.min(target,p.count)+' / '+target+'</b><progress max="'+target+'" value="'+p.count+'"></progress><small>'+reward+'</small></div></article>'
}
export function check22(c,r){
 const p=c.pledge22
 if(!p)return 0
 const [title,,,,,,,target]=list[p.i]
 const ended=p.i===0&&(!c.life?.since||p.met!==(c.life.month??c.life.since))
 const extra=[0,r.completedPasses,!r.injury&&c.energy>=40,0,r.score[0]>r.score[1],r.rating>=7.5,r.wonDuels,r.assists,r.rating>=7,(r.goals||0)+(r.assists||0)]
 p.count+=Number(extra[p.i]||0)
 p.remaining--
 const won=p.count>=target&&!ended
 if(!won&&p.remaining>0&&!ended)return 0
 const gain=p.retry?(won?p.recover:0):p.i===0?(won?10:-5):(won?5:-3)
 const obj=p.i===8?c.world:c.ties,key=p.i===8?'trust':p.i===0?3:0
 const old=obj[key]
 if(!ended)obj[key]=Math.max(0,Math.min(100,old+gain))
 const delta=obj[key]-old
 r.promiseArt=list[p.i][1]
 r.promiseResult=title+' · '+(ended?'Koniec związku':won?'Dotrzymujesz słowa':'Nie udało się')+(delta?' · '+(p.i===8?'Selekcjoner':p.i===0?'Relacja':'Trener')+' '+(delta>0?'+':'')+delta:'')
 if(won)c.kept22=(c.kept22||0)+1
 if(won&&p.retry)c.repaired25=(c.repaired25||0)+1
 const entry={i:p.i,won,met:p.met,season:c.season,played:c.played,count:p.count,lost:Math.max(0,-delta),result:(p.retry?'Druga próba · ':'')+r.promiseResult.slice(title.length+3)+(won&&p.reward&&p.i!==0?' · +'+cashLabel(p.reward):'')}
 if(!ended&&!p.retry){entry.due=c.played+2;entry.id=4100+p.i*2+Number(!won)}
 ;(c.journal25??=[]).push(entry)
 delete c.pledge22
 return won&&p.i!==0?p.reward:0
}

// Episodes use distinct IDs so a saved decision keeps its original outcome.
const returns25=[
 ['Na lodówce wiszą dwa bilety z waszych wieczorów. Co wpiszecie do kalendarza na kolejną wolną niedzielę?','Zarezerwuj stolik nad rzeką',{PLN:-2,P:7},'Zaplanuj spacer bez telefonów',{P:3,M:2},'Na stole czeka zimna kolacja. „Chcę widzieć cię w domu, a nie kolejne przeprosiny na ekranie”.'],
 ['Młody napastnik zaznaczył na nagraniu wszystkie twoje podania. Chce pokazać je juniorom.','Opłać montaż dla akademii',{PLN:-2,K:7},'Omów z nim ruch obrońców',{D:4},'Na odprawie kolega zatrzymuje obraz. Jest sam przed bramką. „Znowu mnie nie widziałeś?”'],
 ['Fizjoterapeutka pokazuje ci wykres obciążeń. Po urazie znów masz siłę na końcówki.','Zamów indywidualne badania',{PLN:-3,E:8},'Udostępnij dziennik drużynie',{D:4},'W dzienniku znów widać przeciążenia. Fizjoterapeutka odkłada plan szybszego powrotu.'],
 ['Na nowym boisku juniorzy malują pierwsze linie. Został jeden wolny weekend.','Ufunduj turniej otwarcia',{PLN:-4,K:9},'Poprowadź pierwszy trening',{D:4},'Na drzwiach szatni wciąż wisi kartka o zbiórce. Rodzice pytają, czy mogą na ciebie liczyć.'],
 ['Rywal odsyła zdjęcie tabeli. Tym razem gratuluje wam dwóch wygranych.','Zaproś go na wspólny obóz juniorów',{PLN:-3,K:8},'Oddaj głos kapitanowi',{D:4},'Rywal przypomina twoją zapowiedź zwycięstw. Mikrofony czekają przy wyjściu z szatni.'],
 ['Dzieci z rodzinnego sektora wybrały twój występ miesiąca. Jak odbierzesz nagrodę?','Kup dzieciom bilety na wyjazd',{PLN:-3,K:8},'Zabierz na scenę kolegów',{D:4},'Reporterka wraca z pustą kartą do głosowania. „Który występ mam pokazać dzieciom?”'],
 ['Kapitan puszcza powtórki twoich odbiorów. Młodzi obrońcy proszą o lekcję.','Zamów analizę pojedynków dla zespołu',{PLN:-2,D:7},'Pokaż ustawienie na odprawie',{T:4},'Na tablicy kapitan rysuje lukę w kryciu. Po twojej stronie znów zabrakło odbioru.'],
 ['Skrzydłowy po twojej asyście pierwszy przybiega ci podziękować. Chce zachować tę chwilę.','Podaruj mu oprawione zdjęcie',{PLN:-2,D:7},'Nagrajcie wspólny wywiad',{K:4},'Na treningu młodzi skrzydłowi tworzą pary bez ciebie. Weteran czeka na twoją reakcję.'],
 ['Selekcjoner włącza nagrania twoich występów. Prosi o materiał dla debiutantów.','Sfinansuj warsztaty dla młodzieży',{PLN:-4,K:9},'Opowiedz o presji debiutu',{M:4},'Dzwoni selekcjoner. „Potrzebuję regularności. Jeden dobry mecz mi nie wystarczy”.'],
 ['Kibice przynoszą do klubu transparent z twoim numerem. Chcą oddać go na aukcję.','Podbij stawkę na rzecz fundacji',{PLN:-4,K:9},'Dołóż podpis całej drużyny',{D:4},'Na trybunie zwinięto transparent. Kibice pamiętają, co zapowiedziałeś po pucharowym wieczorze.']
]
export const echoes25=returns25.flatMap(([win,a,x,b,y,loss],i)=>{
 const id=4100+i*2
 contextArt[id]=contextArt[id+1]=[list[i][0],list[i][1]]
 return [[id,win,a,x,b,y],[id+1,loss,'Poproś o drugą próbę',{M:1},'Przyznaj się do błędu i zamknij temat',{M:3}]]
})
function waiting25(c){
 return c.journal25?.find(e=>e.due!=null)
}
function separated25(c,e){
 return e.i===0&&(!c.life?.since||e.met!==(c.life.month??c.life.since))
}
export function due25(c){
 const e=waiting25(c)
 if(!e)return
 if(separated25(c,e)){delete e.due;e.choice='Koniec związku';return}
 if(!c.pledge22&&c.played>=e.due&&!c.world?.end)return e.id
}
export function follow25(c,index){
 const e=waiting25(c)
 if(!e||due25(c)!==c.story)return false
 e.choice=echoes25[e.id-4100][2+index*2]
 delete e.due
 if(!e.won&&!index){
   c.pledge22={i:e.i,count:0,remaining:list[e.i][8],reward:0,retry:true,recover:e.lost,met:e.met}
 }
 return true
}
export function journal25(c){
 const rows=c.journal25||[]
 if(!rows.length)return ''
 // v96: built like the family album: a banner with the count, then rows with a small photo,
 // an orange line and the outcome.
 return '<section class="people21"><details class="album37 vows96"><summary>'+panorama('obietnice','Historia obietnic','Dotrzymane · '+(c.kept22||0)+'　 /　 Drugie szanse · '+(c.repaired25||0),'cast24')+'</summary>'+
 rows.slice().reverse().map(e=>'<div class="memory37"><i aria-hidden="true" class="'+art36(list[e.i][1])+'"></i><div><small>Sezon '+e.season+' · Występ '+e.played+' · '+list[e.i][0]+'</small><strong>'+e.result+'</strong><p>'+list[e.i][6]+' · '+e.count+' / '+list[e.i][7]+'</p>'+(e.choice?'<em>'+e.choice+'</em>':e.due?'<em>Powrót do rozmowy · występ nr '+e.due+'</em>':'')+'</div></div>').join('')+'</details></section>'
}
