// Each prompt accepts one of six distinct choice pairs. No name swaps counted.
const formats=[
 ['Analiza',[
 'Sztab pyta, co zmienić przy wyjściu spod pressingu.',
 'Po przerwie rywale zamykali środek. Trener szuka odpowiedzi.',
 'Na odprawie brakuje pomysłu na kontrę po odbiorze.',
 'Trener chce skrócić czas od przyjęcia do podania.',
 'Sztab szuka sposobu na grę pod wiatr.',
 'Na filmie widać zbyt duże odstępy między formacjami.'
 ],[['Rozrysuj rozwiązanie na tablicy',{T:4}],['Zostań z kolegami na boisku',{D:6,E:-5}],['Przejrzyj nagrania z analitykiem',{T:6,E:-4}],['Zapytaj kapitana o jego doświadczenie',{D:3,M:2}]]],
 ['Z trybun',[
 'Szkółka z okolicy walczy o nowe boisko. Jak pomożesz?',
 'Rodzice młodych piłkarzy zapraszają na piknik charytatywny.',
 'Klub kibica świętuje rocznicę. Jesteś gościem honorowym.',
 'Kibice z małej miejscowości organizują dzień klubu.',
 'Szkoła obok stadionu zbiera fundusze na sprzęt sportowy.',
 'Na osiedlu rusza turniej ulicznej piłki. Proszą o wsparcie.'
 ],[['Podaruj podpisaną koszulkę',{K:4}],['Zaproś całą szatnię',{D:4,K:2,E:-3}],['Nagraj krótkie zaproszenie',{K:2,M:2}],['Spędź popołudnie na miejscu',{K:7,E:-6}]]],
 ['W szatni',[
 'Młody rezerwowy ma dość siedzenia na ławce.',
 'Nowy obrońca wciąż gubi się przy zmianach krycia.',
 'Jeden z kolegów mówi, że nikt nie słucha jego podpowiedzi.',
 'Bramkarz nie może przestać myśleć o straconych golach.',
 'Kolega czyta o sobie złośliwe komentarze w internecie.',
 'Zawodnik z akademii boi się odezwać na odprawie.'
 ],[['Zostań z nim po treningu',{D:6,E:-3}],['Poproś kapitana o wsparcie',{D:3}],['Zaproponuj rozmowę ze sztabem',{T:4}],['Opowiedz o własnych wątpliwościach',{M:3,D:2}]]],
 ['Na antenie',[
 'Reporter pyta, czego nie widać z wysokości trybun.',
 'W radiu pada pytanie o drogę do pierwszego składu.',
 'Prowadzący pyta, co daje ci spokój w końcówce meczu.',
 'Ktoś z widowni pyta, jak radzisz sobie z presją.',
 'W klubowym podcaście rozmawiacie o piłkarskiej odwadze.',
 'Masz minutę, by opowiedzieć o pracy poza boiskiem.'
 ],[['Opowiedz o radach trenera',{T:4}],['Wspomnij o dopingu',{K:4}],['Oddaj mikrofon koledze',{D:5}],['Opowiedz o pierwszym błędzie',{M:4,K:1}]]],
 ['Odpoczynek',[
 'Autokar wrócił późno w nocy. Rano masz wolne.',
 'Na obozie zwolniło się popołudnie.',
 'Deszcz odwołał zajęcia na murawie. Jak odpoczniesz?',
 'Fizjoterapeutka zaleca spokojniejszy dzień.',
 'W hotelu czeka cię kilka godzin bez zajęć.',
 'Dostajesz wolne po intensywnym mikrocyklu.'
 ],[['Wybierz drzemkę',{E:7}],['Idź na spacer z kolegami',{D:4,E:2}],['Zadzwoń do bliskich',{M:6}],['Wybierz sesję rozciągania',{T:2,E:4}]]],
 ['Przygotowania',[
 'Na dodatkowych zajęciach ćwiczycie ostatnie podanie.',
 'Przed sparingiem sztab testuje nowy schemat rożnego.',
 'Na bocznym boisku trwa trening pojedynków.',
 'Trener organizuje krótki konkurs celności.',
 'Zostaje kwadrans na pracę nad słabszą nogą.',
 'Na koniec zajęć trener proponuje kilka powtórzeń gry z pierwszej piłki.'
 ],[['Zrób pełną serię',{T:6,E:-6}],['Pomóż najmłodszym',{D:5,E:-3}],['Zadbaj o regenerację',{E:4}],['Spróbuj wariantu z kapitanem',{D:3,T:2,E:-4}]]],
 ['Po zwycięstwie',[
 'Po wygranej kibice długo zostają na stadionie.',
 'Zwycięstwo świętuje też sektor rodzinny.',
 'Po końcowym gwizdku z trybun leci twoje nazwisko.',
 'Dzieci z akademii proszą o pamiątkę po zwycięstwie.',
 'Klub chce uwiecznić radość po ostatnim gwizdku.',
 'Po zwycięstwie spiker wywołuje cię na środek boiska.'
 ],[['Zabierz całą drużynę do zdjęcia',{D:5}],['Oddaj koszulkę najmłodszym',{K:5}],['Podziękuj sztabowi',{T:4}],['Zrób rundę honorową',{K:6,M:2,E:-4}]],(_,r)=>r.score[0]>r.score[1]],
 ['Po stracie punktów',[
 'Po meczu w szatni panuje niezręczna cisza.',
 'Kibice pytają, dlaczego nie udało się wygrać.',
 'Stacja telewizyjna szuka przyczyn słabego wyniku.',
 'W autobusie trwa spór o niewykorzystane okazje.',
 'W sieci pojawia się ostra krytyka gry zespołu.',
 'Klubowa kamera czeka na twój komentarz do wyniku.'
 ],[['Weź odpowiedzialność',{K:5,M:-2}],['Stań w obronie zespołu',{D:5}],['Poproś o wspólną analizę',{T:4}],['Daj emocjom opaść',{M:4}]],(_,r)=>r.score[0]<=r.score[1]],
 ['Po godzinach',[
 'Dawny trener zaprasza na rocznicę szkółki.',
 'Przyjaciele organizują spotkanie po latach.',
 'Rodzina planuje weekend za miastem.',
 'Sąsiedzi z rodzinnego miasta szykują małą uroczystość.',
 'Koledzy z podwórka chcą odtworzyć wasze pierwsze zdjęcie.',
 'Twoja szkoła zaprasza na otwarcie nowej sali.'
 ],[['Pojedź osobiście',{M:7,E:-5}],['Połącz się na żywo',{M:3}],['Weź ze sobą kolegę z drużyny',{D:4,M:3,E:-4}],['Prześlij pamiątki z klubu',{K:3,M:1}]]],
 ['Klubowe media',[
 'Klub kręci film z dnia meczowego.',
 'Ekipa dokumentalna pyta, komu poświęcić kolejny odcinek.',
 'Fotograf planuje serię zdjęć zza kulis.',
 'Na jubileusz klubu powstaje album o ludziach wokół drużyny.',
 'Lokalna gazeta szuka bohaterów szatni.',
 'Telewizja chce pokazać pracę osób, które rzadko trafiają na ekran.'
 ],[['Przedstaw ludzi od sprzętu',{D:4}],['Pokaż pracę analityków',{T:4}],['Zaproś wolontariuszy z trybun',{K:5}],['Oprowadź ekipę po akademii',{K:4,T:2,E:-4}]]]
]
export const episodes=[]
export const contextArt={}
for(const [group,[name,prompts,choices,gate]] of formats.entries()){
 for(const [q,question] of prompts.entries()){
   const topic=group*6+q
   for(let a=0;a<4;a++)for(let b=a+1;b<4;b++){
     const id=1000+episodes.length
     episodes.push([id,question,...choices[a],...choices[b],gate,topic])
     contextArt[id]=[name,'temat-'+topic]
   }
 }
}

// A promise is resolved after later appearances, even across a season boundary.
export const threads=[
 ['Po godzinach',46,'Najmłodszy gracz akademii nie trafił decydującego karnego. Wciąż stoi na jedenastym metrze.',
 'Zostań z nim na boisku','Zabierz go na analizę',
 'Po wspólnym treningu chłopak prosi, żebyś stanął na bramce. Na trybunach jest już jego tata.',
 'Daj mu pięć prób','Poproś tatę, żeby też zagrał',
 'Na nagraniu widzicie, że bramkarz rusza przed strzałem. Chłopak chce pokazać to kolegom.',
 'Przygotujcie odprawę','Nagrajcie pokaz dla szkółki'],
 ['Domowy sektor',58,'Kibice z dawnego osiedla nie mogą dojechać na twój mecz. Ostatni autobus odjeżdża przed końcem.',
 'Załatw powrót z klubem','Zorganizuj wspólne oglądanie',
 'Pierwszy autokar wypełnił się w godzinę. Zostały dwa miejsca obok kierowcy.',
 'Zaproś wolontariuszy','Oddaj miejsca trenerom juniorów',
 'Na osiedlu obejrzało was sto osób. Dzieci chcą poznać drużynę.',
 'Wpadnij po treningu','Połączcie się z szatnią'],
 ['Drugi głos',52,'Lokalne radio proponuje ci stały kwadrans po meczu. Kapitan nie chce wynosić spraw z szatni.',
 'Opowiadaj o taktyce','Oddaj mikrofon kibicom',
 'Analiza pressingu jest hitem. Trener obawia się, że zdradzisz plan na derby.',
 'Omów archiwalne derby','Zaproś trenera do studia',
 'Na antenie kibic ostro krytykuje waszego stopera. Prowadzący czeka na odpowiedź.',
 'Wyjaśnij rolę obrońcy','Stań w obronie kolegi'],
 ['Stara klatka',50,'Na podwórku, gdzie zaczynałeś grać, zamykają boisko. Sąsiedzi skarżą się na hałas.',
 'Zaproponuj ciche godziny','Zbierz ekipę do remontu',
 'Ustaliliście godziny gry. Dwie grupy chcą ten sam termin tuż po szkole.',
 'Ułóż grafik z trenerem','Zagrajcie mieszany turniej',
 'Nowe siatki tłumią hałas. Brakuje kogoś do poprowadzenia pierwszych zajęć.',
 'Poprowadź rozgrzewkę','Zaproś młodą drużynę'],
 ['Partner z ławki',49,'Twój zmiennik od tygodnia wraca sam z treningu. Dziś czeka na ciebie przy wyjściu.',
 'Pobiegajcie razem','Zapytaj, co się stało',
 'Po kilku wspólnych biegach zmiennik proponuje wyścig. Jutro macie ciężki trening.',
 'Ustal krótkie odcinki','Zamień sprint na spacer',
 'Kolega przyznał, że myśli o odejściu. Właśnie dostał propozycję wypożyczenia.',
 'Omów z nim szanse gry','Pomóż mu porozmawiać z szatnią'],
 ['Przed kamerą',53,'Po twojej bramce dziennikarz pyta o gest w stronę ławki. Realizator nie pokazał, komu dziękujesz.',
 'Wskaż asystenta trenera','Opowiedz o rezerwowych',
 'Asystent prosi cię o pokazanie juniorom schematu, który dał wam bramkę.',
 'Rozrysuj ruch bez piłki','Pokaż akcję w pełnym tempie',
 'Rezerwowi przygotowali własną cieszynkę. Chcą ją przećwiczyć po zajęciach.',
 'Zostań na próbę','Zaproś całą jedenastkę'],
 ['W drodze',57,'Autokar utknął w korku. Do hotelu są jeszcze trzy godziny, a chłopaki nie mogą zasnąć.',
 'Zaproponuj quiz o klubie','Poproś o ciszę i zgaś światło',
 'Quiz wygrywa nowy obrońca. Nikt nie wiedział, że jego dziadek tu grał.',
 'Poszukajcie zdjęć w archiwum','Nagrajcie rozmowę z dziadkiem',
 'Po spokojnym powrocie kapitan chce na stałe wydzielić cichą strefę.',
 'Ustal zasady z kierownikiem','Oddaj swoje miejsce z przodu'],
 ['Własne tempo',55,'Trener przygotowania zauważa, że tracisz dynamikę w końcówkach. Możecie zmienić jeden element tygodnia.',
 'Dodaj sesję siłową','Zadbaj o sen',
 'Po sesjach siłowych łatwiej utrzymujesz piłkę. Sztab chce pokazać ćwiczenia juniorom.',
 'Poprowadź stację z obciążeniem','Przekaż plan szkoleniowcom',
 'Dziennik snu pokazuje słabe noce po wyjazdach. Lekarz prosi o konsultację.',
 'Omów plan podróży','Zaproś też kolegów z pokoju'],
 ['Za linią',51,'Po wichurze bramka na boisku szkółki leży na ziemi. W sobotę grają tu dzieci.',
 'Pomóż ekipie technicznej','Znajdź zapasowe boisko',
 'Bramki już stoją. Gospodarz obiektu przychodzi podziękować i prosi o zdjęcie.',
 'Zaproś całą ekipę','Zróbcie zdjęcie przed meczem dzieci',
 'Sąsiedni klub udostępnił murawę. Juniorzy chcą się odwdzięczyć.',
 'Zaproponuj rewanż u siebie','Zorganizuj wspólną lekcję'],
 ['Nowy adres',56,'Pierwszy wyjazd po zmianie klubu. Nie znasz jeszcze rytuałów drużyny.',
 'Usiądź obok kapitana','Pomóż przy bagażach',
 'Kapitan zdradził, że nowi układają trasę porannego spaceru. Tym razem pada.',
 'Zaplanuj krótką pętlę','Zaproponuj rozruch w hotelu',
 'Kierownik pamięta pomoc przy torbach. Zostawił ci do wyboru dwa numery na trening.',
 'Wybierz numer z debiutu','Ustąp pierwszeństwa juniorowi'],
 ['Z opaską',47,'Dwóch kolegów pokłóciło się o wykonanie wolnego. Jako kapitan musisz uspokoić sytuację.',
 'Zaproś obu na rozmowę','Ustal kolejność ze sztabem',
 'Po rozmowie obaj chcą spróbować rozegrania we dwóch. Brakuje tylko kogoś do muru.',
 'Stań w murze','Zorganizuj próbę z rezerwami',
 'Lista wykonawców jest gotowa. Jeden z pominiętych chce wiedzieć, jak na nią trafić.',
 'Ustal test celności','Pokaż mu nagranie treningu'],
 ['Wspólny weekend',44,'Macie pierwszy wolny weekend od miesiąca. W domu czekają dwie propozycje.',
 'Wróćcie w rodzinne strony','Zostańcie w mieście',
 'W rodzinnej miejscowości spotykasz pierwszego trenera. Zaprasza was na finał juniorów.',
 'Obejrzyjcie mecz razem','Wpadnij na wręczenie nagród',
 'Podczas spaceru trafiliście na uliczny turniej. Dzieci rozpoznają cię w tłumie.',
 'Rozdaj kilka autografów','Zaproponuj wspólne zdjęcie'],
 ['Druga skóra',48,'Pierwsze buty z debiutu zaczynają się rozpadać. Magazynier pyta, co z nimi zrobić.',
 'Oddaj je do klubowego muzeum','Zabierz je do domu',
 'Muzeum prosi o podpis pod gablotą. Masz miejsce na jedno zdanie.',
 'Podziękuj wychowawcom','Opisz pierwszy kontakt z piłką',
 'W pudełku znajdujesz kartkę z celami sprzed debiutu. Jeden punkt wciąż czeka.',
 'Dopisz nowy plan','Pokaż listę przyjacielowi'],
 ['Powrót do biegu',54,'Po urazie pierwszy raz kończysz pełny trening. Fizjoterapeuta proponuje dodatkowy test.',
 'Sprawdź zwroty','Wybierz spokojną regenerację',
 'Test pokazał niewielką różnicę między nogami. Sztab planuje kolejny tydzień.',
 'Dodaj ćwiczenia równowagi','Omów obciążenia z trenerem',
 'Po dniu odpoczynku czujesz się lepiej. Młodszy kolega przechodzi ten sam uraz.',
 'Towarzysz mu w rehabilitacji','Podziel się dziennikiem powrotu'],
 ['Po finale',59,'Klub chce pokazać trofeum poza stadionem. Masz wybrać pierwsze miejsce na trasie.',
 'Zabierz puchar do akademii','Odwiedź najstarszych kibiców',
 'Dzieci z akademii zrobiły własny puchar z kartonu. Wręczają ci go po spotkaniu.',
 'Postaw go w szatni','Zanieś go trenerowi juniorów',
 'Kibice przynieśli zdjęcie drużyny sprzed pół wieku. Rozpoznajesz na nim klubowego lekarza.',
 'Zaproś go na spotkanie','Nagraj z nim wspomnienie'],
 ['W barwach kraju','w-barwach-kraju','Po występie w kadrze wracasz tym samym samolotem co ligowy rywal. Obok niego jest wolne miejsce.',
 'Przysiądź się','Wróć z kolegami z klubu',
 'W czasie lotu wymieniliście się uwagami o grze w kadrze. Rywal przesłał ci dwa klipy.',
 'Przeanalizuj oba','Podziękuj i zaproś go na trening',
 'Koledzy z klubu proszą o pokazanie rozgrzewki reprezentacji.',
 'Poprowadź ją osobiście','Przekaż nagranie sztabowi']
]
threads.push(
 ['Głos szatni','glos-szatni','Dwóch kolegów kłóci się o krycie. Obaj chcą, żebyś zabrał głos.','Rozrysuj podział stref','Oddaj głos bramkarzowi',
 'Obrońcy przykleili twój szkic do szafki. Brakuje sygnału do zmiany krycia.','Ustal krótkie hasło','Przećwicz zmianę po treningu',
 'Bramkarz pierwszy raz prowadzi odprawę. Nikt mu nie przerywa.','Zaproponuj mu stałą rolę','Zaproś do rozmowy rezerwowych'],
 ['Ostatnie słowo','ostatnie-slowo','Napastnik pokazuje ci na nagraniu, że czekał na wycofanie. Widziałeś już tylko bramkę.','Ustal sygnał do podania','Pokaż, gdzie spodziewasz się dobitki',
 'W sparingu słyszysz wasze hasło. Obrońca też je rozpoznał.','Zmień hasło na gest','Zróbcie z tego pułapkę',
 'Po treningu kolega przynosi mapę twoich strzałów. Wie, gdzie najczęściej spada piłka.','Ćwiczcie dobitki','Oddaj mu pierwszą próbę'],
 ['Minuta szczegółów','minuta-szczegolow','Analityk nagrał każde twoje przyjęcie. W szatni zostało pięć minut.','Sprawdź ustawienie stóp','Przejrzyj ruch obrońcy',
 'Junior pyta, dlaczego przed przyjęciem stawiasz tak krótki krok.','Pokaż mu ćwiczenie','Nagrajcie zwolnione tempo',
 'Zauważyłeś, że stoper odwraca głowę przed podaniem.','Podziel się wskazówką','Ustal z trenerem wariant ataku'],
 ['Trybuny wstają','trybuny-wstaja','Juniorzy próbują twojego zwodu. Trener prosi o pokaz na otwartym treningu.','Zaproś do pojedynku obrońcę','Rozłóż zwód na trzy ruchy',
 'Obrońca odczytał każdy twój ruch. Dzieci chcą rewanżu.','Zamieńcie się rolami','Wymyślcie razem nowy zwód',
 'Jedna dziewczynka opanowała już wszystkie trzy ruchy.','Oddaj jej prowadzenie pokazu','Zaproponuj pokaz w duecie'],
 ['Klucz do szafki','klucz-do-szafki','Klub odnawia szatnię. Co ma zostać ze starej?','Zachowaj tabliczkę z nazwiskami','Uratuj drewnianą ławkę',
 'Pod tabliczką jest zdjęcie pierwszej drużyny sprzed wielu lat.','Odszukaj dawnych graczy','Odtwórzcie zdjęcie',
 'Na ławce odkrywasz podpis byłego kapitana.','Zaproś go na otwarcie','Przekaż ławkę do muzeum'],
 ['Pod prąd','pod-prad','Trener wycina z odprawy fragment, w którym bronisz własnej decyzji.','Poproś o rozmowę w cztery oczy','Powiedz drużynie, że się nie zgadzasz',
 'Trener daje ci dziesięć minut na pokazanie alternatywy.','Poprowadź ćwiczenie','Przynieś nagranie',
 'Koledzy chcą poprzeć cię na konferencji.','Weź odpowiedzialność na siebie','Poproś o wspólną odprawę'],
 ['Z pierwszego rzędu','z-pierwszego-rzedu','Kibice przygotowują sektor dla dzieci, które pierwszy raz przyjdą na mecz.','Nagraj powitanie','Zorganizuj spacer po stadionie',
 'Dzieci odpowiadają filmem z własnym dopingiem.','Pokaż film w szatni','Odeślij im podpisaną piłkę',
 'Podczas spaceru dzieci proszą o wejście do tunelu.','Ustawcie się jak przed meczem','Oddaj głos kapitanowi juniorów'],
 ['Ostatni gasi światło','ostatni-gasi-swiatlo','Po treningu zostajesz sam z workiem piłek. Fizjoterapeutka patrzy na zegarek.','Zamień strzały na rozciąganie','Zostań na pięć prób',
 'Po kilku dniach dołącza do ciebie połowa drużyny.','Zaproś fizjoterapeutę','Przygotuj plan w parach',
 'Trener widział dodatkowe próby. Chce znać twój plan odpoczynku.','Oddaj mu dziennik treningów','Zaplanuj wolny poranek'])
import {character} from './character.mjs'
const effects=[
 [{D:5,E:-4},{T:4,M:2}],[{K:6,E:-3},{D:4,M:2}],[{T:5},{K:5}],
 [{K:4,M:2},{D:5,E:-3}],[{D:6,E:-4},{M:5}],[{T:5},{D:5}],
 [{D:5},{E:6}],[{T:6,E:-5},{E:6}],[{D:5,E:-4},{K:5}],
 [{D:4},{T:4,M:2}],[{D:6,E:-3},{T:5}],[{M:6},{E:5}],
 [{K:6},{M:6}],[{T:4,E:-3},{E:6}],[{T:4,K:2},{K:6}],[{M:4,T:2},{D:5}]
]
effects.push([{T:4,D:3},{D:6}],[{D:5},{M:5}],[{T:5},{M:4}],[{K:6,E:-3},{D:4}],[{K:4},{D:5}],[{T:4},{D:5,T:-2}],[{K:4},{K:8,E:-5}],[{E:5},{M:5,E:-3}])
threads.push(
 ['Dwa domy','dwa-domy',
 'Po transferze dojazd do domu zajmuje pół dnia. Bliscy chcą wiedzieć, kiedy znów usiądziecie przy jednym stole.','Zaproś rodzinę na pierwszy weekend','Zarezerwuj stały wieczór na rozmowy',
 'Po weekendzie w nowym mieście mama zostawia ci stary album. Na ostatniej stronie jest miejsce na jedno zdjęcie.','Zabierz album do szatni','Zostaw miejsce na rodzinne zdjęcie',
 'Podczas rozmowy wideo brat zauważa puste ściany. Chce wysłać ci pamiątki z pierwszego klubu.','Poproś o zdjęcie drużyny','Wybierz szalik z pierwszego wyjazdu'],
 ['Pierwszy start w Europie','pierwszy-start',
 'Przed powrotem z europejskiego meczu rzecznik prosi o krótką relację. Masz czas na jedno ujęcie.','Pokaż pracę sztabu','Podejdź do sektora gości',
 'Nagranie z fizjoterapeutą ma więcej odsłon niż skrót meczu. Klub prosi o ciąg dalszy.','Nagraj przygotowanie do meczu','Oddaj kamerę pracownikom klubu',
 'Na filmie z trybun widać kibica z twoim pierwszym szalikiem. Odnalazł się w komentarzach.','Zaproś go na spotkanie z drużyną','Wyślij podpisaną piłkę'],
 ['Głos szatni','glos-mlodych',
 'Zespół ufa ci na boisku. Dwóch młodych graczy prosi, żebyś pomógł im wejść do rotacji.','Poprowadź dodatkowe ćwiczenie','Zabierz ich na rozmowę z kapitanem',
 'Na dodatkowym treningu wychodzi, że młodzi inaczej rozumieją sygnał do pressingu.','Przećwiczcie doskok do piłki','Ustalcie prosty gest',
 'Kapitan chce oddać młodym głos na odprawie. Obaj patrzą na ciebie.','Zacznij i przekaż im głos','Usiądź obok i pozwól im mówić'],
 ['Pierwsza koszulka kadry','pierwsza-koszulka',
 'Po debiucie ktoś prosi o twoją pierwszą reprezentacyjną koszulkę na aukcję. Rodzina liczyła na pamiątkę.','Przekaż koszulkę','Zostaw ją w domu',
 'Dochód z aukcji wystarczy na obóz młodzików. Organizatorzy pytają, czy znajdziesz czas na wizytę.','Poprowadź zajęcia','Nagraj dla nich wiadomość',
 'Bliscy oprawili koszulkę. Pierwszy trener zaprasza cię na jubileusz szkółki.','Wypożycz koszulkę na wystawę','Przywieź zdjęcia z debiutu'])
effects.push([{M:6},{M:3,D:2}],[{T:5},{K:5}],[{D:6,E:-3},{T:3,D:2}],[{K:6},{M:6}])
export const chapters=[]
for(const [i,[name,pic,...scenes]] of threads.entries()){
 for(let j=0;j<3;j++){
  const id=2000+i*3+j,[q,a,b]=scenes.slice(j*3,j*3+3)
  const [left,right]=j?[[{T:5,E:-3},{D:4,M:2}],[{K:5,E:-3},{M:5,D:2}]][j-1]:effects[i]
  chapters.push([id,q,a,left,b,right])
  contextArt[id]=[name+' · '+(j?'Finał':'Część 1'),pic]
 }
}
export function nextChapter(c,r){
 if(!c.world)return
 if(c.pendingChapter){
  if(c.played>=c.pendingChapter.due)return c.pendingChapter.id
  return
 }
 const available=[0,1,2,3,4,6,7,8]
 if(c.played>=10)available.push(12)
 if(c.life?.since)available.unshift(11)
 if(c.world.tenure>=20&&c.ties[0]>=80&&c.ties[1]>=80)available.unshift(10)
 if(r.goals)available.unshift(5)
 if(c.world.tenure<5&&c.played>5)available.unshift(9)
 if(c.rehabStory&&!r.injury)available.unshift(13)
 if(c.world.medals)available.unshift(14)
 if(r.summary?.national)available.unshift(15)
 const style=character(c)
 if(c.character20?.games?.length>=3){
  const qualified=style.values.map((v,i)=>({...v,i})).filter(v=>v.value>=40||(v.i===5&&v.value>=10)||v.title===style.lead).sort((a,b)=>b.value-a.value)
  available.unshift(...qualified.map(v=>16+v.i))
 }
 if(c.moves26?.length&&c.world.tenure<=8)available.unshift(24)
 if(c.history?.at(-1)?.kind==='world')available.unshift(25)
 if(c.character20?.bestClub>=75&&style.lead==='Lider')available.unshift(26)
 if(r.summary?.national&&c.world.caps===1)available.unshift(27)
 const unseen=available.filter(i=>!c.startedThreads?.includes(i))
 if(!unseen.length||c.played<3)return
 const i=unseen[0]
 if(i<24&&c.played%5!==3&&![9,13,14,15].includes(i))return
 return 2000+i*3
}
