// v57: Game Center. Its achievements are chosen medals of the career, so the game
// counts everything once. The same list registers them at Apple (ios/center.mjs):
// Apple allows 100 of them, 1000 points together and 100 for one.
import {badges} from './stories.mjs'
import {records27,far50} from './records27.mjs'
// id, medal, points, photo, Polish name and text, English name and text
export const awards57=[
 ['debiut','Debiut w lidze-1',10,'debiut','Pierwszy gwizdek','Zagraj pierwszy mecz w lidze.','First whistle','Play your first league match.'],
 ['gol','Gole w karierze-1',10,'gol','Pierwszy gol','Strzel pierwszego gola w karierze.','First goal','Score your first career goal.'],
 ['asysta','Asysty w karierze-1',10,'asysta','Pierwsza asysta','Zalicz pierwszą asystę w karierze.','First assist','Make your first career assist.'],
 ['gole-100','Gole w karierze-100',20,'gol','Setka goli','Strzel 100 goli w karierze.','A hundred goals','Score 100 career goals.'],
 ['gole-500','Gole w karierze-500',30,'gol','Pięćset goli','Strzel 500 goli w karierze.','Five hundred goals','Score 500 career goals.'],
 ['gole-1000','Gole w karierze-1000',50,'gol','Tysięczny gol','Strzel 1000 goli w karierze.','The thousandth goal','Score 1000 career goals.'],
 ['asysty-100','Asysty w karierze-100',20,'asysta','Dyrygent','Zalicz 100 asyst w karierze.','The conductor','Make 100 career assists.'],
 ['asysty-300','Asysty w karierze-300',30,'asysta','Architekt','Zalicz 300 asyst w karierze.','The architect','Make 300 career assists.'],
 ['mecze-100','Występy w karierze-100',10,'mecz','Sto meczów','Zagraj 100 meczów.','A hundred matches','Play 100 matches.'],
 ['mecze-500','Występy w karierze-500',25,'mecz','Pięćset meczów','Zagraj 500 meczów.','Five hundred matches','Play 500 matches.'],
 ['hat-trick','Gole w meczu-3',15,'mecz','Hat-trick','Strzel 3 gole w jednym meczu.','Hat-trick','Score 3 goals in one match.'],
 ['piatka','Gole w meczu-5',25,'mecz','Pięć goli w meczu','Strzel 5 goli w jednym meczu.','Five in one match','Score 5 goals in one match.'],
 ['z-daleka','Najdalszy gol w metrach-30',25,'gol','Z trzydziestu metrów','Strzel gola z co najmniej 30 metrów.','From thirty metres','Score from 30 metres or more.'],
 ['glowa','Gole głową-25',15,'gol','Król powietrza','Strzel 25 goli głową.','King of the air','Score 25 headed goals.'],
 ['wolej','Gole z woleja-10',20,'gol','Z powietrza','Strzel 10 goli z woleja.','On the volley','Score 10 volleys.'],
 ['wolne','Gole z rzutów wolnych-15',25,'gol','Nad murem','Strzel 15 goli z rzutów wolnych.','Over the wall','Score 15 free kicks.'],
 ['karne','Karne bez pudła z rzędu-5',20,'gol','Zimna krew','Traf 5 rzutów karnych z rzędu.','Ice cold','Score 5 penalties in a row.'],
 ['zawodnik-meczu','Zawodnik meczu-25',20,'nagroda','Najlepszy na boisku','Zostań zawodnikiem meczu 25 razy.','Best on the pitch','Be player of the match 25 times.'],
 ['derby','Wygrane derby i klasyki-5',15,'mecz','Miasto jest nasze','Wygraj 5 derbów lub klasyków.','The city is ours','Win 5 derbies or classics.'],
 ['podania','Celne podania-1000',15,'asysta','Tysiąc podań','Zagraj 1000 celnych podań.','A thousand passes','Complete 1000 passes.'],
 ['dryblingi','Udane dryblingi-200',20,'mecz','Nie do zatrzymania','Wygraj 200 dryblingów.','Unstoppable','Complete 200 dribbles.'],
 ['odbiory','Odbiory-50',15,'mecz','Czysty odbiór','Zalicz 50 odbiorów.','Clean tackle','Win 50 tackles.'],
 ['awans','Awans-1',20,'puchar','Piętro wyżej','Wywalcz awans do wyższej ligi.','One floor up','Win promotion to a higher league.'],
 ['mistrz','Mistrzostwo kraju-1',25,'puchar','Mistrz kraju','Zdobądź mistrzostwo najwyższej ligi.','National champion','Win a top-flight title.'],
 ['mistrz-5','Mistrzostwo kraju-5',30,'puchar','Dynastia','Zdobądź 5 mistrzostw kraju.','Dynasty','Win 5 top-flight titles.'],
 ['puchar','Krajowy puchar-1',20,'puchar','Puchar w górę','Zdobądź krajowy puchar.','Cup aloft','Win a national cup.'],
 ['liga-elity','Liga Elity-1',35,'puchar','Szczyt Europy','Wygraj Ligę Elity.','Top of Europe','Win the Elite League.'],
 ['korona','Potrójna korona-1',40,'puchar','Potrójna korona','Zdobądź ligę, puchar i Ligę Elity w jednym sezonie.','The treble','Win the league, the cup and the Elite League in one season.'],
 ['strzelec','Król strzelców-1',20,'nagroda','Król strzelców','Zostań królem strzelców.','Top scorer','Finish as top scorer.'],
 ['krysztal','Kryształowa Piłka-1',40,'nagroda','Kryształowa Piłka','Zdobądź Kryształową Piłkę.','The Crystal Football','Win the Crystal Football.'],
 ['krysztal-3','Kryształowa Piłka-3',50,'nagroda','Trzy Kryształowe Piłki','Zdobądź Kryształową Piłkę 3 razy.','Three Crystal Footballs','Win the Crystal Football 3 times.'],
 ['kadra','Reprezentacja-1',15,'kadra','Powołanie','Zagraj w reprezentacji.','Called up','Play for your national team.'],
 ['kadra-100','Reprezentacja-100',25,'kadra','Klub stu','Zagraj 100 meczów w kadrze.','The hundred club','Win 100 caps.'],
 ['swiat','Mistrzostwo świata-1',40,'puchar','Mistrz świata','Wygraj mistrzostwa świata.','World champion','Win the World Championship.'],
 ['europa','Mistrzostwo Europy-1',30,'puchar','Mistrz Europy','Wygraj mistrzostwa Europy.','European champion','Win the European Championship.'],
 ['opaska','Z opaską na boisku-25',15,'klub','Kapitan','Zagraj 25 meczów z opaską kapitana.','Captain','Play 25 matches as captain.'],
 ['wiernosc','Wierność klubowi-250',20,'klub','Jeden herb','Zagraj 250 meczów w jednym klubie.','One badge','Play 250 matches for one club.'],
 ['slub','Ślub-1',15,'zycie','Najważniejsze „tak”','Weź ślub.','The biggest yes','Get married.'],
 ['album','Album rodzinny-30',15,'zycie','Album rodzinny','Zbierz 30 wspomnień z bliskimi.','Family album','Collect 30 family memories.'],
 ['dom','Dom dla rodziców-1',15,'zycie','Klucze dla mamy','Kup rodzicom dom.','Keys for Mum','Buy your parents a house.'],
 ['powrot','Powrót po urazie-1',10,'klub','Znowu na nogach','Wróć do gry po kontuzji.','Back on your feet','Return from an injury.'],
 ['komplet','Wszechstronność-90',30,'klub','Zawodnik kompletny','Podnieś wszystkie umiejętności do 90.','The complete player','Raise every skill to 90.'],
 ['gwiazda','Poziom gwiazdy-10',25,'nagroda','Dziesięć gwiazdek','Osiągnij najwyższy poziom gwiazdy.','Ten stars','Reach the highest star level.'],
 ['pozegnanie','Ukończone kariery-1',20,'klub','Ostatni gwizdek','Zakończ pierwszą karierę.','Final whistle','Finish your first career.']
].map(([id,medal,points,photo,pl,plText,en,enText])=>({id:'ot.'+id.replaceAll('-','_'),medal,points,photo,pl:[pl,plText],en:[en,enText]}))
// The four numbers people compare after a match. Higher is better in every one.
export const tables57=[
 {id:'ot.t.gole',pl:'Gole w karierze',en:'Career goals',max:5000,of:c=>c.goals||0},
 {id:'ot.t.sezon',pl:'Gole w jednym sezonie',en:'Goals in one season',max:300,of:c=>records27(c).best('g')?.g||0},
 {id:'ot.t.metry',pl:'Najdalszy gol w metrach',en:'Longest goal in metres',max:110,of:c=>far50(c).goal?.distance||0},
 {id:'ot.t.trofea',pl:'Trofea w karierze',en:'Career trophies',max:300,of:c=>c.world?.medals||0}
]
// Only what is better than anything sent before, from any of the careers.
export function report57(c,sent={}){
 const medals=new Map(badges(c).map(b=>[b.id,b])),achievements={},scores={}
 for(const a of awards57){
  const b=medals.get(a.medal)
  if(!b)continue
  const percent=b.won?100:Math.min(99,Math.floor(100*(b.value||0)/b.goal))
  if(percent>(sent[a.id]||0))achievements[a.id]=percent
 }
 for(const t of tables57){const v=Math.min(t.max,Math.round(t.of(c)));if(v>(sent[t.id]||0))scores[t.id]=v}
 return {achievements,scores}
}
