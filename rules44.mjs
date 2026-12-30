// v44: phrases whose word order or grammar differs in English. They run before the
// dictionary, on the whole text of a node.
export const nth44=n=>n+(/1[123]$/.test(n)?'th':['th','st','nd','rd'][n%10]||'th')
const letters={M:'P',Z:'W',R:'D',P:'L',CK:'CS'}
const months={sty:'Jan',lut:'Feb',mar:'Mar',kwi:'Apr',maj:'May',cze:'Jun',lip:'Jul',sie:'Aug',wrz:'Sep',paź:'Oct',lis:'Nov',gru:'Dec'}
const long='stycznia January lutego February marca March kwietnia April maja May czerwca June lipca July sierpnia August września September października October listopada November grudnia December'.split(' ')
const rounds={2:'Semi-final',4:'Quarter-final',8:'Round of 16',16:'Round of 32',32:'Round of 64',64:'Round of 128'}
const bonds67={Trener:'coach',Drużyna:'team',Kibice:'fans',Sponsorzy:'sponsors',Rodzina:'family',Przyjaciel:'friend',Partnerka:'partner'}
export const rules44=[
 [/ \(([DW])\)$/,(_,x)=>x==='D'?' (H)':' (A)'],
 [/Poziom (\d+) z (\d+)/u,(_,a,b)=>'Level '+a+' of '+b],
 [/(?<![\d.,])(\d+) z (\d+)(?![\d.,]*\d)/gu,(_,a,b)=>a+' of '+b],
 [/Po zeszłym sezonie chce forów: (\d+) na start\./u,(_,n)=>'After last season he wants a head start of '+n+'.'],
 [/Średnia relacji w klubie i w domu\. Najsłabsza: (\p{L}+) (\d+)/u,(_,who,n)=>'The average of your bonds at the club and at home. The weakest: '+bonds67[who]+' '+n],
 // A cup round, but not the counter "league phase · 1/8".
 [/(?<!Faza ligowa · )(?<=^|· )1\/(2|4|8|16|32|64)(?: finału)?(?= ·|$)/g,(_,n)=>rounds[n]],
 // v84: a round of the qualifiers and a round of matches stand side by side.
 [/Runda (\d) · Kolejka (\d+)/g,(_,a,b)=>['First','Second','Third','Fourth','Fifth'][a-1]+' round · Matchday '+b],
 [/(\d) (sty|lut|mar|kwi|maj|cze|lip|sie|wrz|paź|lis|gru)(?!\p{L})/gu,(_,d,m)=>d+' '+months[m]],
 [new RegExp('(\\d) ('+long.filter((_,i)=>i%2===0).join('|')+')(?!\\p{L})','gu'),(_,d,m)=>d+' '+long[long.indexOf(m)+1]],
 // Column heads and results: matches, won, drawn, lost, clean sheets.
 [/^(M|Z|R|P|CK)$/,t=>letters[t]],
 [/(^|· )1\. siła ligi/g,'$1Strongest in the league'],
 [/(\d+)\. siła ligi/,(_,a)=>nth44(a)+' strongest in the league'],
 [/Na papierze jesteście na (\d+)\. miejscu z (\d+)\./,(_,a,b)=>'On paper you are '+nth44(a)+' of '+b+'.'],
 [/(\d+)\. poziom rozgrywkowy/g,(_,n)=>nth44(n)+' tier'],
 [/(\d) z (\d+)(?= pkt)/g,'$1 out of $2'],
 [/(?<=\p{L}) w (\d+) mecz(?:u|ach)(?!\p{L})/gu,(_,n)=>' in '+n+(n==='1'?' match':' matches')],
 [/(?<=^|· )(\d+ (?:gol|asyst)\p{L}*) w sezonie(?=$| ·)/gu,'$1 in a season'],
 [/(\d+)\. (miejsc[eu]|poziom)(?!\p{L})/gu,(_,n,what)=>nth44(n)+(what==='poziom'?' level':' place')],
 [/od (\d+) mecz\S* bez spotkania, więź słabnie/,'$1 matches apart, the bond is weakening'],
 [/· cel (\d+)\.(?!\d)/g,(_,n)=>'· target '+nth44(n)],
 [/(\d+) sez\./g,(_,n)=>n+(n==='1'?' season':' seasons')],
 [/(^|· )do końca (?=\d)/g,'$1until the end of '],
 [/(\d+)[ \u00a0](?:lata|lat|rok)(?=$|,| ·)/g,(_,n)=>n+(n>=15?' years old':n==='1'?' year':' years')],
 [/(\d+)[ \u00a0]lata\b/g,'$1 years'],
 [/Do odznaki „(.+?)” brakuje (\d+) medal[iu]\./,(_,x,n)=>n+(n==='1'?' more medal':' more medals')+' for the badge „'+x+'”.'],
 [/Do kolejnej gwiazdki brakuje: (.+)/,(_,x)=>'To reach the next star you need: '+x.replace(/(\d+) wyst\p{L}+/u,(_,m)=>m+(m==='1'?' more match':' more matches')).replace('średnia','an average of').replace('1. lub 2. liga','the 1st or 2nd tier').replace('1. liga','the 1st tier')],
 [/próba (\d) z 3/,'attempt $1 of 3'],
 [/Noga (prawa|lewa)/g,(_,s)=>(s==='prawa'?'Right':'Left')+' foot'],
 [/Ocena ogólna ([\d,]+) na 100/,'Overall rating $1 out of 100'],
 [/(\d+) mies\./g,(_,n)=>n+(n==='1'?' month':' months')],
 [/(\d+) wyst\./g,(_,n)=>n+(n==='1'?' app':' apps')],
 [/Średnia ocen ([\d,]+) robi wrażenie na naszych skautach/,'An average rating of $1 has impressed our scouts'],
 [/^(\d+) pensji$/,(_,n)=>n+' match wages'],
 [/^Poziom (\d)$/,'Level $1'],
 [/^(\d+) \/ (\d+) do poziomu (\d)$/,'$1 / $2 to level $3'],
 [/^Zaufanie \+(\d+) do \+(\d+)$/,'Trust +$1 to +$2'],
 [/^Do zdobycia \+(\d+) do \+(\d+)$/,'You can win +$1 to +$2'],
 [/^Droga do (\d+)\. gwiazdy$/,'Road to star $1'],
 [/^Do celu brakuje (\d+)$/,'$1 to go'],
 [/^Trzecie zadanie w tygodniu daje dodatkowo (.+) i izotonik do torby\.$/,'The third task of the week adds $1 and a sports drink for your bag.'],
 [/^Buty „(.+)” w pakiecie\. Płatne tylko mecze w tej parze\.$/,'“$1” boots included. Only matches in this pair are paid.'],
 [/Rzuty karne dostaniesz od (\d+) pkt/,'You take the penalties from $1 pts'],
 [/Rzuty wolne dostaniesz od (\d+) pkt/,'You take the free kicks from $1 pts'],
]
