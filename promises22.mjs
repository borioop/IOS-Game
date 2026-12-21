import {panorama} from './panorama.mjs'
import {contextArt} from './episodes.mjs'
import {cashLabel} from './shop.mjs'

// A promise follows the player through transfers. Only appearances count.
const list=[
 ['Wspólny czas',80,'Po kolacji znów odbierasz telefon od agenta. Pada pytanie, kiedy ostatnio mieliście wieczór tylko dla siebie.','Zarezerwuj dwa wieczory','Wyłącz telefon na dziś',{P:3},'Spotkania we dwoje',2,4,c=>c.life?.since],
 ['Ostatnie podanie',72,'Młody napastnik po treningu pokazuje ci trzy akcje, w których miał wolne pole. Prosi o więcej piłek.','Weź na siebie rozegranie','Przećwiczcie ruch bez piłki',{D:3},'Celne podania',6,3,(c,r)=>r.passes>0],
 ['Druga szansa',79,'Fizjoterapeutka zaznacza w kalendarzu pierwsze mecze po leczeniu. Proponuje dziennik obciążeń.','Zachowaj zapas energii','Skup się na leczeniu',{M:3},'Występy zakończone z energią min. 40%',2,3,(c,r)=>r.injury],
 ['Własne boisko',75,'Wychowankowie chcą obejrzeć twój mecz. Przed wyjazdem planują zbiórkę na remont szatni.','Wesprzyj lokalny futbol','Przekaż koszulkę na aukcję',{K:3},'Inwestycje w akademię lub fundację',1,6,c=>c.season>=3&&c.cash>=40*((c.shop?.life?.foundation||0)+1)],
 ['Po drugiej stronie',76,'Po przegranym meczu rywal wysyła ci zdjęcie wyniku. W szatni zapada cisza.','Poprowadź zespół do dwóch zwycięstw','Pogratuluj rywalowi',{T:3},'Wygrane',2,5,(c,r)=>r.score[0]<r.score[1]],
 ['Głos trybun',77,'Dzieci z sektora rodzinnego chcą wybrać twój najlepszy występ miesiąca. Reporterka proponuje mały zakład.','Podejmij wyzwanie','Zaproś dzieci na trening',{K:3},'Oceny co najmniej 7,5',2,4,c=>c.played>9],
 ['Na posterunku',83,'Kapitan pokazuje nagranie z końcówki. Zabrakło jednego kroku, by przeciąć podanie.','Obiecaj więcej wygranych pojedynków','Zaproponuj zmianę krycia',{D:3},'Wygrane pojedynki',3,5,(c,r)=>r.duels>0],
 ['Nowy lider',85,'Weteran prosi cię o pomoc z młodymi skrzydłowymi. Chce, żebyś pokazał im, jak dać ostatnie podanie.','Postaw sobie cel asyst','Poprowadź odprawę',{M:3},'Asysty',2,6,c=>c.age>=29],
 ['Pod flagą',78,'Selekcjoner szuka kogoś, komu może zaufać w ważnych momentach. Pyta o regularność także poza kadrą.','Zagraj równo w klubie i kadrze','Poproś o analizę występu',{T:2},'Oceny co najmniej 7,0',3,5,(c,r)=>r.summary?.national],
 ['Pucharowy wieczór',82,'Po meczu pucharowym kibice rozwijają transparent z twoim numerem. Prosisz o mikrofon.','Zapowiedz udział przy dwóch golach','Podziękuj za doping',{K:3},'Gole i asysty',2,5,(c,r)=>c.history?.at(-1)?.kind==='cup']
]
export const promises22=list.map(([name,pic,q,a,b,e],i)=>{
 contextArt[4000+i]=[name,pic]
 return [4000+i,q,a,{M:1},b,e]
})
export function offer22(c,r){
 if(!r.summary||c.world?.end||c.pledge22||c.played<3||c.played-(c.asked22??-10)<6||c.age>=40)return
 const i=[2,8,0,9,3,7,6,1,4,5].find(i=>!c.offered22?.includes(i)&&list[i][9](c,r))
 if(i==null)return
 c.asked22=c.played
 ;(c.offered22??=[]).push(i)
 return 4000+i
}
function stake(c){return Math.max(2,Math.round((c.salary||1)*1.5))}
export function terms22(c){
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
 const reward=p.i===0?'Relacja +10':'+'+cashLabel(p.reward)+' · '+(p.i===8?'Selekcjoner':'Trener')+' +5'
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
 const gain=p.i===0?(won?10:-5):(won?5:-3)
 const obj=p.i===8?c.world:c.ties,key=p.i===8?'trust':p.i===0?3:0
 const old=obj[key]
 if(!ended)obj[key]=Math.max(0,Math.min(100,old+gain))
 const delta=obj[key]-old
 r.promiseArt=list[p.i][1]
 r.promiseResult=title+' · '+(ended?'Koniec związku':won?'Dotrzymujesz słowa':'Nie udało się')+(delta?' · '+(p.i===8?'Selekcjoner':p.i===0?'Relacja':'Trener')+' '+(delta>0?'+':'')+delta:'')
 if(won)c.kept22=(c.kept22||0)+1
 delete c.pledge22
 return won&&p.i!==0?p.reward:0
}
