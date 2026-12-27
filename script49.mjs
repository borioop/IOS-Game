// v49: 162 more things that can happen to a footballer. Appendix A of the plan.
// One line per event: when it may come up, the question and the answers.
// fx: sure effects (T coach, D room, K fans, P partner, S sponsors, M morale, E energy,
// R family, F friend, L Z W Y N mates, V national coach, A0-A4 skills, $ pay for matches).
// risk + bad: what a bad roll brings instead. goal: a promise for the next match.
// later, over: what comes back after some matches. mods: the next matches differ.
export const script49=[
{key:'mikolaj',tag:'Szatnia',mode:'gap3',hot:1,when:({winter})=>winter,title:'Tajny Mikołaj',
 q:'Losujecie karteczki z czapki. Na twojej jest tylko jedno słowo: trener.',
 answers:[
  {text:'Kup mu porządną walizkę na wyjazdy',fx:{T:5,$:-2}},
  {text:'Wręcz mu gwizdek z jego imieniem',fx:{T:7,D:4},risk:.3,bad:{T:-3},ok:'Gwizdek wisi odtąd na jego szyi',no:'Trener nie ma dziś nastroju do żartów'},
  {text:'Upiecz piernik w kształcie boiska',fx:{D:4,M:3,E:-2}}
 ]},
{key:'wspollokator',tag:'Szatnia',mode:'once',when:({age,tenure})=>age<22&&age>=18&&tenure<=14,title:'Dwa pokoje, jedna kuchnia',
 q:'{kolega} szuka kogoś do podziału czynszu. Ma wygodną kanapę i bardzo głośną perkusję.',
 answers:[
  {text:'Wprowadź się do niego',fx:{D:7,$:4,E:-4}},
  {text:'Zostań u siebie',fx:{E:4,M:2}}
 ]},
{key:'podwozka',tag:'Szatnia',mode:'gap3',when:({life})=>life.road>=3,title:'Warsztat czynny do piątku',
 q:'{kolega} oddał auto do naprawy. Mieszka po drugiej stronie miasta i wstaje pół godziny później niż ty.',
 answers:[
  {text:'Woź go przez cały tydzień',fx:{D:7,E:-4}},
  {text:'Umów się z drugim kierowcą na zmianę',fx:{D:4,E:-1}}
 ]},
{key:'zaproszenie',tag:'Szatnia',mode:'gap3',when:({life})=>life.personal>=2,title:'Turniej na konsoli',
 q:'Szatnia ustala, u kogo odbędzie się turniej na konsoli. Wszyscy patrzą na ciebie.',
 answers:[
  {text:'Zaproś wszystkich do siebie',fx:{D:8,E:-6}},
  {text:'Zagraj jeden mecz i wracaj spać',fx:{D:3,E:2}}
 ]},
{key:'awaria',tag:'Szatnia',mode:'gap3',when:({life})=>life.road>=1,title:'Auto nie zapala',
 q:'Kontrolki gasną jedna po drugiej. Za godzinę masz być na odprawie.',
 answers:[
  {text:'Wezwij pomoc drogową',fx:{T:3,$:-1}},
  {text:'Biegnij osiem kilometrów',fx:{T:5,K:3,E:-8}},
  {text:'Zadzwoń po kolegę z drużyny',fx:{D:4,T:-1}}
 ]},
{key:'miesien',tag:'Trener',mode:'gap2',hot:1,when:({E,stake})=>E<62&&stake,title:'Coś kłuje w udzie',
 q:'Trzy dni do meczu, o którym mówi całe miasto. Przy rozciąganiu coś kłuje cię w udzie.',
 answers:[
  {text:'Powiedz o tym lekarzowi',fx:{T:3,E:8},mods:[{n:1,bench:1}]},
  {text:'Zagraj mimo bólu',fx:{T:8,M:2},mods:[{n:1,hurt:6}]}
 ]},
{key:'rotacja',tag:'Trener',mode:'gap2',hot:1,when:({nextCup,E})=>nextCup&&E<75,title:'Magnes obok boiska',
 q:'W pucharze trener chce dać ci odpocząć. Na tablicy twój magnes leży obok boiska.',
 answers:[
  {text:'Obejrzyj ten mecz z trybun',fx:{T:3,E:10},off:1},
  {text:'Poproś o grę',fx:{M:3},goal:['rate7',{T:7},{T:-3}]}
 ]},
{key:'kara',tag:'Trener',mode:'now gap2',when:({yellow,nat})=>yellow&&!nat,title:'Koperta od kierownika',
 q:'Kierownik drużyny podaje ci rachunek za żółtą kartkę. Sporo jak na jedno słowo do sędziego.',
 answers:[
  {text:'Zapłać bez dyskusji',fx:{T:4,$:-2}},
  {text:'Odwołaj się',fx:{M:5,T:1},risk:.45,bad:{T:-4,$:-2},ok:'Trener oddaje ci rachunek i mruga',no:'Odwołanie kosztowało więcej niż kartka'},
  {text:'Wpłać podwójnie na szkółkę',fx:{K:8,$:-4}}
 ]},
{key:'opaska',tag:'Trener',mode:'gap3',when:({captain,T,tenure,next})=>!captain&&T>=50&&tenure>=5&&next&&!next.national,title:'Opaska na jeden mecz',
 q:'Kapitan skręcił kostkę. Trener kładzie opaskę na twojej szafce.',
 answers:[
  {text:'Załóż ją',fx:{M:2},goal:['win',{T:7,D:5},{M:-5}]},
  {text:'Wskaż starszego kolegę',fx:{D:8}}
 ]},
{key:'pochwala',tag:'Trener',mode:'now gap2',when:({rating,T,won})=>rating>=8&&T>=55&&won,title:'Trener mówi tylko o tobie',
 q:'Na konferencji trener od dziesięciu minut mówi tylko o tobie. Dziennikarze odwracają głowy w twoją stronę.',
 answers:[
  {text:'Podziękuj drużynie',fx:{D:6}},
  {text:'Ukłoń się',fx:{M:6}},
  {text:'Oddaj pochwałę sztabowi',fx:{T:4,E:2}}
 ]},
{key:'krytyka',tag:'Trener',mode:'now gap2',when:({rating,nat})=>rating<5.6&&!nat,title:'Od niego wymagam więcej',
 q:'„Od niego wymagam więcej” – mówi trener przed kamerami. Radio powtarza to co godzinę.',
 answers:[
  {text:'Odpowiedz na boisku',fx:{M:1},goal:['rate7',{T:9,M:5},{T:-2}]},
  {text:'Odpowiedz w gazecie',fx:{K:5,T:-8}},
  {text:'Zapukaj do jego gabinetu',fx:{T:5,E:-2}}
 ]},
{key:'testy',tag:'Trener',mode:'gap2',when:({early,season})=>early&&season>1,title:'Stara bieżnia',
 q:'Nowy sezon, stara bieżnia. Fizjolog podkręca tempo i patrzy, kto zejdzie pierwszy.',
 answers:[
  {text:'Zejdź jako ostatni',fx:{T:4,A0:.5,E:-10}},
  {text:'Trzymaj równe tempo',fx:{T:2,E:-3}},
  {text:'Biegnij obok najmłodszych',fx:{D:5,E:-6}}
 ]},
{key:'wolne',tag:'Trener',mode:'gap3',when:({season})=>season>1,title:'Krawat już kupiony',
 q:'Kuzynka bierze ślub w dzień treningu. Mama kupiła ci już krawat.',
 answers:[
  {text:'Poproś trenera o wolne',fx:{R:8,M:4},need:'T60'},
  {text:'Wyślij prezent i zostań',fx:{T:4,R:2,$:-2}},
  {text:'Jedź bez pytania',fx:{R:8,M:5,T:-10}}
 ]},
{key:'posada',tag:'Trener',mode:'gap2',when:({bad,round})=>bad&&round>=8,title:'Kawa u prezesa',
 q:'Prezes zaprasza cię na kawę. Pyta, czy szatnia stoi jeszcze za trenerem.',
 answers:[
  {text:'Stań za nim murem',fx:{T:9,D:3}},
  {text:'Powiedz, że gracie dla klubu',fx:{D:4,K:2}},
  {text:'Przyznaj, że pora na zmianę',fx:{M:4,K:3,T:-10}}
 ]},
{key:'plan-sily',tag:'Trener',mode:'gap3',when:({early})=>!early,title:'Kartka dłuższa niż ty',
 q:'Trener przygotowania rozpisał ci program siły. Kartka jest dłuższa niż ty.',
 answers:[
  {text:'Zacznij od jutra',fx:{T:2},over:[6,{E:-2},{A1:1,T:3}]},
  {text:'Weź połowę',fx:{},over:[4,{E:-1},{A1:.5}]},
  {text:'Zostań przy swoim planie',fx:{E:4}}
 ]},
{key:'krycie',tag:'Trener',mode:'gap2',hot:1,when:({nextHard})=>nextHard,title:'Ktoś musi go pilnować',
 q:'{nastepny} ma zawodnika, którego nikt nie umie zatrzymać. Trener patrzy na ciebie.',
 answers:[
  {text:'Weź go na siebie',fx:{T:2},goal:['duel2',{T:8,D:4},{T:-3}]},
  {text:'Zaproponuj krycie na zmianę',fx:{D:4,T:1}}
 ]},
{key:'cisza-prasa',tag:'Trener',mode:'now gap3',when:({lost,star})=>lost&&star>=3,title:'Telefon o 22:10',
 q:'Klub zakazał wywiadów. O 22:10 dzwoni dziennikarz i obiecuje, że nie poda nazwiska.',
 answers:[
  {text:'Odłóż słuchawkę',fx:{T:4}},
  {text:'Opowiedz mu wszystko anonimowo',fx:{$:5,K:2},risk:.5,bad:{$:5,T:-12},ok:'Nikt się nie domyślił',no:'Wszyscy poznali cię po ulubionym powiedzonku'},
  {text:'Zaproś go na otwarty trening',fx:{K:3,T:1}}
 ]},
{key:'okladka',tag:'Media',mode:'gap4',when:({star})=>star>=4,title:'Wanna pełna piłek',
 q:'Magazyn chce cię na okładce. Pomysł fotografa: ty, wanna i dwieście piłek.',
 answers:[
  {text:'Wejdź do wanny',fx:{S:6,K:6,E:-5,T:-2}},
  {text:'Zaproponuj zdjęcie na starym boisku',fx:{K:5,M:2,E:-2}},
  {text:'Odmów, jutro trening',fx:{T:5}}
 ]},
{key:'ranking',tag:'Media',mode:'once',when:({age,star})=>age<=21&&star>=3,title:'Czterdziesty dziewiąty',
 q:'Portal umieszcza cię wśród pięćdziesięciu największych talentów. Jesteś czterdziesty dziewiąty.',
 answers:[
  {text:'Udostępnij z dopiskiem „Jeszcze 48”',fx:{K:6,S:3}},
  {text:'Powiedz, że to tylko lista',fx:{T:5}},
  {text:'Powieś listę w szafce',fx:{M:2},goal:['goal',{M:7},{M:-2}]}
 ]},
{key:'paparazzi',tag:'Media',mode:'gap3',when:({star})=>star>=4,title:'Zdjęcie z tortem',
 q:'W gazecie jest twoje zdjęcie z nocy przed meczem. Trzymasz tort, a obok śpiewa mama.',
 answers:[
  {text:'Pokaż całe zdjęcie z mamą',fx:{K:5,R:4}},
  {text:'Przeproś trenera, zanim zapyta',fx:{T:5,M:-1}},
  {text:'Nie komentuj',fx:{M:4},risk:.5,bad:{T:-5,S:-4},ok:'Jutro gazeta pisze już o kimś innym',no:'Milczenie wygląda jak przyznanie się'}
 ]},
{key:'talent-show',tag:'Media',mode:'gap4',when:({K,star})=>K>=60&&star>=5,title:'Patelnie w powietrzu',
 q:'Telewizja zaprasza cię do jury programu z talentami. Pierwszy uczestnik żongluje patelniami.',
 answers:[
  {text:'Zasiądź w jury',fx:{K:9,S:5,E:-8,T:-3}},
  {text:'Nagraj krótkie pozdrowienia',fx:{K:3,M:1}},
  {text:'Zostań na treningu strzałów',fx:{T:4,A2:.3,E:-3}}
 ]},
{key:'wpadka',tag:'Media',mode:'now gap3',when:({lost,star})=>lost&&star>=3,title:'Filmik godzinę po porażce',
 q:'Telefon sam opublikował stary filmik. Tańczysz na nim godzinę po dzisiejszej porażce.',
 answers:[
  {text:'Usuń go i przeproś',fx:{T:4,K:-1}},
  {text:'Nagraj wyjaśnienie z dystansem',fx:{K:7,M:2},risk:.35,bad:{K:-6},ok:'Kibice nauczyli się twojego tańca',no:'Nikomu nie było dziś do śmiechu'},
  {text:'Zadzwoń do kapitana i wyjaśnij',fx:{D:5}}
 ]},
{key:'trik',tag:'Media',mode:'gap3',when:({star})=>star>=2,title:'Kosz na pranie',
 q:'W sieci krąży wyzwanie: piłka z dachu autokaru prosto do kosza na pranie.',
 answers:[
  {text:'Nagraj swoją próbę',fx:{K:9,S:4},risk:.45,bad:{K:3,M:-4},ok:'Kosz się przewraca, internet szaleje',no:'Piłka trafia kierownika drużyny. Mem żyje tydzień'},
  {text:'Zaproś do próby całą szatnię',fx:{D:6,K:2,E:-2}},
  {text:'Zrób sobie wolny wieczór',fx:{E:5}}
 ]},
{key:'felieton',tag:'Media',mode:'gap2',when:({dry,role})=>dry>=4&&role!=='Obrońca',title:'Tytuł na pół strony',
 q:'Felietonista pisze, że ta liga jest dla ciebie za szybka. Tytuł zajmuje pół strony.',
 answers:[
  {text:'Odpowiedz golem',fx:{M:1},goal:['goal',{K:9,M:6},{K:-2}]},
  {text:'Napisz mu uprzejmy list',fx:{K:4,T:-1}},
  {text:'Wytnij artykuł na pamiątkę',fx:{M:4}}
 ]},
{key:'konferencja-kadra',tag:'Kadra',mode:'now gap3',when:({nat})=>nat,title:'Kto jest liderem?',
 q:'Konferencja kadry, pierwsze pytanie z sali: kto jest liderem tej drużyny?',
 answers:[
  {text:'Kapitan',fx:{V:5}},
  {text:'Ten, kto dziś biegał najwięcej',fx:{V:3,K:2}},
  {text:'Ja',fx:{K:8,M:5},risk:.5,bad:{V:-6},ok:'Sala bije brawo',no:'Selekcjoner przestaje się uśmiechać'}
 ]},
{key:'plebiscyt',tag:'Media',mode:'now gap2',when:({rating,star})=>rating>=7.5&&star>=3,title:'Głosowanie do północy',
 q:'Jesteś w trójce do nagrody piłkarza miesiąca. Głosują kibice, a głosowanie kończy się o północy.',
 answers:[
  {text:'Poproś kibiców o głos',fx:{M:8,K:4,S:3},risk:.4,bad:{K:2,M:-2},ok:'Statuetka stoi na lodówce',no:'Zabrakło jedenastu głosów'},
  {text:'Poproś o głosy na kolegę',fx:{D:8,K:2}},
  {text:'Idź spać',fx:{E:5,T:2}}
 ]},
{key:'pieniadze',tag:'Media',mode:'gap2',when:({moved,tenure})=>moved&&tenure<=8,title:'Kwota co do złotówki',
 q:'Dziennikarz zna kwotę z twojej umowy co do złotówki. Pyta, czy jesteś jej wart.',
 answers:[
  {text:'Powiedz, że grasz dla klubu',fx:{K:5}},
  {text:'Powiedz, że na nią pracujesz',fx:{M:6,K:-2}},
  {text:'Przekaż szkółce dwie wypłaty',fx:{K:9,$:-2}}
 ]},
{key:'stare-zdjecie',tag:'Media',mode:'gap4',hot:1,when:({stakeKind})=>stakeKind==='derby',title:'Szalik rywala',
 q:'Przed derbami ktoś znajduje twoje zdjęcie z dzieciństwa. Masz na sobie szalik rywala.',
 answers:[
  {text:'Przyznaj się z uśmiechem',fx:{K:5,M:2}},
  {text:'Zrzuć winę na wujka',fx:{K:7},risk:.4,bad:{K:-6},ok:'Wujek potwierdza na antenie',no:'Wujek zaprzecza na antenie'},
  {text:'Oddaj szalik na aukcję dla szpitala',fx:{K:6,E:-2}}
 ]},
{key:'sedzia',tag:'Media',mode:'now gap2',when:({lost,nat})=>lost&&!nat,title:'Dziesięć metrów od sędziego',
 q:'Uważasz, że sędzia się dziś pomylił. Mikrofon jest przy tobie, a on stoi dziesięć metrów dalej.',
 answers:[
  {text:'Powiedz to głośno',fx:{K:7,$:-4,T:-2}},
  {text:'Ugryź się w język',fx:{T:4}},
  {text:'Podziękuj mu za mecz',fx:{T:5,K:-3,M:2}}
 ]},
{key:'zagranica',tag:'Media',mode:'gap3',when:({star,abroad})=>star>=4&&!abroad,title:'Redakcja z innego kraju',
 q:'Dzwoni redakcja z innego kraju. Pyta, czy widzisz siebie w tamtejszej lidze.',
 answers:[
  {text:'Zostaw drzwi otwarte',fx:{M:3,K:-3},act:['pull','6']},
  {text:'Powiedz, że masz tu robotę',fx:{K:6}},
  {text:'Opowiedz im o swoim mieście',fx:{S:3,K:3}}
 ]},
{key:'na-zywo',tag:'Media',mode:'gap2',when:({dry,star})=>dry>=3&&star>=2,title:'Pierwsze pytanie na żywo',
 q:'Rozmowa na żywo z kibicami. Pierwsze pytanie: „Kiedy wreszcie zaczniesz grać?”',
 answers:[
  {text:'Odpowiedz szczerze',fx:{K:5,M:3}},
  {text:'Zażartuj',fx:{K:8},risk:.35,bad:{K:-5},ok:'Autor pytania prosi o koszulkę',no:'Żart brzmiał lepiej w głowie'},
  {text:'Pokaż swój plan treningów',fx:{T:3,K:2}}
 ]},
{key:'ksiazka',tag:'Media',mode:'once',when:({age,star})=>age>=28&&star>=6,title:'Okładka bez środka',
 q:'Wydawca kładzie na stole pustą książkę z twoim nazwiskiem. Pyta, jak szczera ma być.',
 answers:[
  {text:'Napisz wszystko',fx:{$:12,K:5},set:'ksiazka',risk:.4,bad:{$:12,D:-7,T:-4},ok:'Szatnia czyta ją na głos w autokarze',no:'Rozdział o szatni nikogo tam nie rozbawił'},
  {text:'Napisz wersję dla dzieci',fx:{$:5,K:4},set:'ksiazka'},
  {text:'Odłóż to na emeryturę',fx:{M:3,T:2}}
 ]},
{key:'szpital-wizyta',tag:'Kibice',mode:'gap3',when:({played})=>played>=6,title:'Kacper zna wszystkie gole',
 q:'Ośmioletni Kacper leży w szpitalu i zna wszystkie twoje gole. Pielęgniarka pisze, że pyta o ciebie codziennie.',
 answers:[
  {text:'Pojedź do niego jeszcze dziś',fx:{K:7,M:6,E:-5}},
  {text:'Wyślij koszulkę i nagranie',fx:{K:4,M:2}},
  {text:'Obiecaj mu gola',fx:{K:2},goal:['goal',{K:9,M:9},{M:-5}]}
 ]},
{key:'sektorowka',tag:'Kibice',mode:'gap3',when:({K})=>K>=75,title:'Płótno na całą trybunę',
 q:'Na trybunie rozwijają płótno wielkości boiska do siatkówki. To twoja twarz, tylko nos trochę za duży.',
 answers:[
  {text:'Podziękuj golem',fx:{M:2},goal:['goal',{K:8,M:5},{K:-1}]},
  {text:'Pomóż im je zwinąć po meczu',fx:{K:6,E:-3}},
  {text:'Poproś o płótno całej drużyny',fx:{D:7,K:2}}
 ]},
{key:'gwizdy',tag:'Kibice',mode:'gap2',when:({dry,K})=>dry>=3&&K<55,title:'Oddaj koszulkę',
 q:'Przy zmianie słychać gwizdy. Ktoś w pierwszym rzędzie trzyma kartkę: „Oddaj koszulkę”.',
 answers:[
  {text:'Zdejmij ją i mu oddaj',fx:{K:7,E:-1}},
  {text:'Bij trybunom brawo',fx:{K:4,M:2}},
  {text:'Odpowiedz przy następnym golu',fx:{M:3},goal:['goal',{M:8,K:6},{K:-5}]}
 ]},
{key:'fanklub',tag:'Kibice',mode:'gap3',when:({tenure})=>tenure>=5,title:'Zupa i jedno trudne pytanie',
 q:'Klub kibica zaprasza cię w piątek do swojej świetlicy. Obiecują zupę i jedno trudne pytanie.',
 answers:[
  {text:'Zostań do ostatniego pytania',fx:{K:9,E:-6}},
  {text:'Wpadnij z dwoma kolegami',fx:{K:5,D:3,E:-4}},
  {text:'Zaproś ich na trening',fx:{K:3,T:2}}
 ]},
{key:'eskorta',tag:'Kibice',mode:'gap3',when:({next})=>next&&next.home&&!next.national,title:'Urodzinowe życzenie',
 q:'Dziewczynka z dziecięcej eskorty mówi, że w dniu następnego meczu ma urodziny. Chciałaby gola.',
 answers:[
  {text:'Obiecaj jej gola',fx:{K:2},goal:['goal',{K:9,M:9},{M:-6}]},
  {text:'Obiecaj jej koszulkę',fx:{K:5,M:2}}
 ]},
{key:'kibic-boisko',tag:'Kibice',mode:'now gap4',when:({K,star})=>K>=65&&star>=3,title:'Chłopak w kapciach',
 q:'W ostatniej minucie na murawę wbiegł chłopak w kapciach. Chce zdjęcia, a ochrona jest trzy kroki za nim.',
 answers:[
  {text:'Zrób sobie z nim zdjęcie',fx:{K:9,$:-2}},
  {text:'Odprowadź go do ochrony',fx:{K:4,T:3}}
 ]},
{key:'bojkot',tag:'Kibice',mode:'gap3',when:({bad,round})=>bad&&round>=10,title:'Trybuna milczy',
 q:'Trybuna milczy od pierwszego gwizdka. Na płocie wisi żądanie zmiany zarządu.',
 answers:[
  {text:'Podejdź i ich wysłuchaj',fx:{K:9,T:-3}},
  {text:'Powiedz, że gracie dla wszystkich',fx:{D:3,K:3}},
  {text:'Zaproś obie strony do szatni',fx:{K:6,T:5},need:'D70'}
 ]},
{key:'mural',tag:'Kibice',mode:'once',when:({K,tenure,flag})=>K>=80&&tenure>=30&&!flag.mural,title:'Cztery piętra',
 q:'Miasto chce namalować cię na ścianie kamienicy. Cztery piętra, od piwnicy po dach.',
 answers:[
  {text:'Zgódź się',fx:{K:7,M:5},set:'mural'},
  {text:'Poproś o mural całej drużyny',fx:{D:9,K:4},set:'mural'}
 ]},
{key:'byly-klub',tag:'Kibice',mode:'gap2',hot:1,when:({oldClub})=>oldClub,title:'Dawne trybuny',
 q:'W następnym meczu grasz przeciw dawnemu klubowi. Tam wciąż pamiętają twoją przyśpiewkę.',
 answers:[
  {text:'Obiecaj, że nie będziesz świętować',fx:{M:3},goal:['goal',{M:7,K:2},{M:-1}]},
  {text:'Świętuj za dwóch',fx:{K:2},goal:['goal',{K:9,D:3},{K:-3}]},
  {text:'Zajrzyj do dawnej szatni',fx:{M:5,E:-1}}
 ]},
{key:'wyjazd',tag:'Kibice',mode:'now gap2',when:({away,nat})=>away&&!nat,title:'Pełny sektor gości',
 q:'Czterystu kibiców przyjechało za wami na wyjazd. Ochrona już gasi światła.',
 answers:[
  {text:'Podejdź i oddaj koszulkę',fx:{K:8,E:-1}},
  {text:'Kup im wszystkim herbatę na drogę',fx:{K:9,$:-2}},
  {text:'Zejdź pod prysznic',fx:{E:5,K:-3}}
 ]},
{key:'hejt',tag:'Kibice',mode:'now gap1',when:({red})=>red,title:'Telefon brzęczy bez przerwy',
 q:'Po czerwonej kartce telefon nie przestaje brzęczeć. Nikt nie pisze miłych rzeczy.',
 answers:[
  {text:'Oddaj go kierownikowi na tydzień',fx:{M:7,E:3}},
  {text:'Odpowiedz najostrzejszemu',fx:{K:7},risk:.5,bad:{K:-6},ok:'Kończycie rozmowę o piłce o drugiej w nocy',no:'Twoja odpowiedź jest już na koszulkach'},
  {text:'Przeczytaj drużynie najlepsze obelgi',fx:{D:5,M:3}}
 ]},
{key:'senior',tag:'Kibice',mode:'gap4',when:({tenure})=>tenure>=8,title:'Ten sam termos od sześćdziesięciu lat',
 q:'Pan Henryk chodzi na mecze od sześćdziesięciu lat. Zawsze to samo miejsce i ten sam termos.',
 answers:[
  {text:'Zaproś go na trening',fx:{K:8,T:2,E:-2}},
  {text:'Obejrzyj z nim mecz rezerw',fx:{K:6,M:5,E:-2}},
  {text:'Załatw mu krzesełko z tabliczką',fx:{K:9,$:-2}}
 ]},
{key:'murawa',tag:'Kibice',mode:'gap3',when:({tier})=>tier===3,title:'Kartoflisko',
 q:'Boisko wygląda jak kartoflisko. Klub zbiera na nową murawę.',
 answers:[
  {text:'Dołóż się do zbiórki',fx:{K:8,$:-5}},
  {text:'Zorganizuj mecz pokazowy',fx:{K:6,D:3,E:-6}},
  {text:'Zgłoś się do grabienia',fx:{K:5,T:2,E:-4}}
 ]},
{key:'ultrasi',tag:'Kibice',mode:'now gap2',when:({lost,wasDerby})=>lost&&wasDerby,title:'Dwudziestu pod bramą',
 q:'Po derbach pod bramą czeka dwudziestu ludzi. Nie przyszli po autografy.',
 answers:[
  {text:'Wyjdź do nich sam',fx:{K:11},risk:.4,bad:{K:-7,M:-4},ok:'Po godzinie częstują cię kanapką',no:'Rozmowa kończy się po jednym zdaniu'},
  {text:'Wyjdź z kapitanem',fx:{K:4,D:3}},
  {text:'Zostaw to klubowi',fx:{E:3,M:1}}
 ]},
{key:'rocznica-klubu',tag:'Kibice',mode:'once',when:({tenure})=>tenure>=12,title:'Wełniana koszulka',
 q:'Klub kończy sto lat. Dostajesz koszulkę z wełny i prośbę o krótkie przemówienie.',
 answers:[
  {text:'Powiedz coś od serca',fx:{K:7,M:3,E:-2}},
  {text:'Oddaj głos pani z pralni',fx:{D:6,K:5}},
  {text:'Zagraj w wełnie sparing legend',fx:{K:6,E:-4,D:3}}
 ]},
{key:'obelga',tag:'Kibice',mode:'now gap3',when:({away,nat})=>away&&!nat,title:'Zna twój numer buta',
 q:'Kibic rywali krzyczał ci nad uchem przez cały mecz. Zna nawet twój numer buta.',
 answers:[
  {text:'Zaproś go na herbatę',fx:{K:6,E:-1}},
  {text:'Podziękuj mu za uwagę',fx:{M:5}},
  {text:'Obiecaj mu gola w następnym meczu',fx:{M:1},goal:['goal',{M:8,K:5},{M:-2}]}
 ]},
{key:'piekarnia',tag:'Pieniądze',mode:'once',when:({star,deals})=>star<=3&&!deals,title:'Drożdżówki bez limitu',
 q:'Piekarnia z twojej ulicy chce zostać sponsorem. Daje niewiele, za to drożdżówki bez limitu.',
 answers:[
  {text:'Zostań jej twarzą',fx:{S:5,K:3,$:2}},
  {text:'Poczekaj na większą firmę',fx:{S:9},risk:.5,bad:{S:-2,M:-1},ok:'Po tygodniu dzwoni hurtownia sprzętu',no:'Telefon milczy, a drożdżówki pachną'},
  {text:'Weź drożdżówki dla szatni',fx:{D:5,E:2}}
 ]},
// v85: photo sessions for sponsors left the game, so this one is never asked. The line
// stays, because saved careers know the events by their place in the list.
{key:'zdjecia',tag:'Pieniądze',mode:'gap2',when:()=>false,title:'Sesja, która potrwa godzinę',
 q:'Sponsor zaplanował zdjęcia na dzień przed meczem. Obiecuje, że potrwają godzinę. Zawsze tak mówi.',
 answers:[
  {text:'Przyjdź i się uśmiechaj',fx:{$:4,S:5,E:-7}},
  {text:'Przełóż na dzień po meczu',fx:{S:2,T:1}},
  {text:'Zaproś fotografa na trening',fx:{S:5,T:-2}}
 ]},
{key:'kartony-49',tag:'Pieniądze',mode:'gap3',when:({deals,life})=>deals&&life.boots,title:'Dziesięć kartonów butów',
 q:'Producent butów przysłał dziesięć kartonów. Ty wciąż grasz w swojej starej parze.',
 answers:[
  {text:'Załóż nową parę',fx:{S:8},mods:[{n:1,skill:-.015}]},
  {text:'Zostań przy starych',fx:{M:4,S:-3}},
  {text:'Doradź im przy podeszwie',fx:{S:4,E:-3}}
 ]},
{key:'parowka',tag:'Pieniądze',mode:'gap4',when:({star})=>star>=4,title:'Rola życia',
 q:'Scenariusz reklamy: przebrany za parówkę wykonujesz rzut karny.',
 answers:[
  {text:'Zagraj to z pełną powagą',fx:{$:9,S:5,K:-4}},
  {text:'Poproś o inny kostium',fx:{$:7,S:4,K:2},risk:.4,bad:{S:-4},ok:'Zostajesz musztardą. To awans',no:'Reżyser dzwoni do kogoś innego'},
  {text:'Podziękuj i wróć na trening',fx:{T:4}}
 ]},
{key:'punkt-siodmy',tag:'Pieniądze',mode:'gap3',when:({deals,star})=>deals&&star>=4,title:'Punkt siódmy umowy',
 q:'Sponsor przysyła pismo. Twoje ostatnie nocne zdjęcie łamie punkt siódmy umowy.',
 answers:[
  {text:'Przeproś osobiście',fx:{S:6,E:-2}},
  {text:'Wyślij agenta',fx:{S:5,M:3},need:'agent'},
  {text:'Zaproponuj dzień dla dzieci pracowników',fx:{S:8,E:-6}}
 ]},
{key:'pewny-interes',tag:'Pieniądze',mode:'gap5',when:({cash})=>cash>=60,title:'Doradca w białych butach',
 q:'Doradca w białych butach obiecuje dwadzieścia procent zysku w miesiąc. Podpisać trzeba dziś.',
 answers:[
  {text:'Pokaż papiery prawniczce',fx:{M:5,$:-1},say:'Prawniczka znalazła trzy fałszywe pieczątki',set:'oszustwo'},
  {text:'Podpisz od ręki',fx:{$:10},risk:.85,bad:{$:-15,M:-6},ok:'Pieniądze naprawdę wróciły. Nikt nie wie jak',no:'Numer doradcy już nie istnieje'},
  {text:'Odprowadź go do drzwi',fx:{M:3,T:1}}
 ]},
{key:'podatki',tag:'Pieniądze',mode:'gap3',when:({season,flag})=>season>=3&&!flag.ksiegowa,title:'Pomyłka o jedno zero',
 q:'Księgowy pomylił się o jedno zero. Urząd pisze uprzejmie, ale grubą czcionką.',
 answers:[
  {text:'Zapłać od razu z odsetkami',fx:{M:3,$:-4}},
  {text:'Zatrudnij porządną księgową',fx:{M:4,$:-6},set:'ksiegowa',say:'Takie listy już nie przyjdą'},
  {text:'Poproś urząd o raty',fx:{M:-3,S:-2}}
 ]},
{key:'prowizja',tag:'Pieniądze',mode:'gap3',when:({agent})=>agent,title:'Kawa na lotniskach',
 q:'Agent chce wyższej prowizji. Mówi, że ceny kawy na lotniskach są straszne.',
 answers:[
  {text:'Zgódź się',fx:{M:2,$:-3},act:['pull','5']},
  {text:'Zaproponuj premię od wyniku',fx:{M:4,S:3},risk:.3,bad:{M:-3},ok:'Agent zamawia dużą kawę',no:'Agent nie odbiera przez trzy dni'},
  {text:'Kup mu termos',fx:{M:5}}
 ]},
{key:'wizytowka',tag:'Pieniądze',mode:'gap4',when:({agent,star})=>agent&&star>=3,title:'Wizytówka w bucie',
 q:'Obcy agent zostawił wizytówkę w twoim bucie. Obiecuje klub, o którym marzysz.',
 answers:[
  {text:'Spotkaj się z nim',fx:{M:4},act:['pull','10'],risk:.5,bad:{T:-6,M:-3},ok:'Tym razem to nie były tylko obietnice',no:'Trener widział was przez szybę kawiarni'},
  {text:'Oddaj wizytówkę swojemu agentowi',fx:{M:3,S:3}}
 ]},
{key:'premia-awans',tag:'Pieniądze',mode:'now! gap2',hot:1,when:({justUp,early})=>justUp&&early,title:'Awans szybszy niż konto',
 q:'Klub awansował szybciej niż jego konto. Prezes prosi, żebyście poczekali na premię.',
 answers:[
  {text:'Poczekaj',fx:{D:3,K:5},later:[8,{$:6},'Prezes wypłaca zaległą premię za awans']},
  {text:'Poproś o wypłatę teraz',fx:{$:5,T:-4}},
  {text:'Przekaż premię pracownikom klubu',fx:{K:9,D:4}}
 ]},
{key:'zaleglosci',tag:'Pieniądze',mode:'gap4',when:({tier,round})=>tier===3&&round>=6,title:'Trzeci mecz bez premii',
 q:'Trzeci mecz bez premii dla drużyny. Magazynier pożycza wam na autobus.',
 answers:[
  {text:'Przyłącz się do protestu szatni',fx:{D:9,T:-6},later:[3,{$:4},'Klub wyrównuje zaległe premie']},
  {text:'Graj dalej',fx:{K:7},later:[6,{$:4},'Klub wyrównuje zaległe premie']},
  {text:'Zaproś magazyniera na kolację',fx:{D:6,$:-1}}
 ]},
{key:'kokarda',tag:'Pieniądze',mode:'gap4',when:({star,life})=>star>=3&&life.road<5,title:'Czerwona kokarda',
 q:'Dealer płaci za jedno zdjęcie w nowym aucie. Obok stoi już czerwona kokarda.',
 answers:[
  {text:'Pozuj z kokardą',fx:{$:4,S:4,K:-1}},
  {text:'Poproś o auto dla szkółki',fx:{K:8}},
  {text:'Przyjedź na zdjęcia rowerem',fx:{K:4,M:3,E:-1}}
 ]},
{key:'wlamanie',tag:'Pieniądze',mode:'gap4',when:({life,flag})=>(life.flat||life.estate)&&!flag.alarm,title:'Uchylone drzwi',
 q:'Wracasz z wyjazdu, a drzwi są uchylone. Zniknęła półka z pucharami z juniorów.',
 answers:[
  {text:'Załóż porządny alarm',fx:{M:4,$:-4},set:'alarm'},
  {text:'Szukaj pucharów z kibicami',fx:{K:5,M:7},risk:.5,bad:{K:3,M:-3},ok:'Puchary wracają w reklamówce. Były na targu',no:'Znalazła się tylko półka'}
 ]},
{key:'poreczenie',tag:'Pieniądze',mode:'gap4',when:({tenure,cash})=>tenure>=8&&cash>=40,title:'Podpis pod kredytem',
 q:'{kolega} kupuje mieszkanie i prosi cię o poręczenie kredytu. Długopis już trzyma w ręce.',
 answers:[
  {text:'Podpisz',fx:{D:9},risk:.25,bad:{D:4,$:-12},ok:'Kolega spłaca raty co do dnia',no:'Bank dzwoni do ciebie, nie do niego'},
  {text:'Znajdź mu doradcę',fx:{D:4,M:1}},
  {text:'Powiedz wprost, że nie podpiszesz',fx:{M:4,D:-2}}
 ]},
{key:'gra-wideo',tag:'Pieniądze',mode:'gap5',when:({star})=>star>=5,title:'O trzy punkty wolniejszy',
 q:'Wydawca gry chce cię na okładce. W grze masz Szybkość o trzy punkty niższą niż w życiu.',
 answers:[
  {text:'Stań na okładce',fx:{$:7,K:5,E:-2}},
  {text:'Zgódź się, jeśli poprawią Szybkość',fx:{$:7,K:6,M:5},risk:.5,bad:{S:-2,M:-1},ok:'Dodali ci nawet jeden punkt gratis',no:'Okładkę dostał bramkarz'},
  {text:'Oddaj miejsce legendzie klubu',fx:{K:7,T:2}}
 ]},
{key:'mecz-gwiazd',tag:'Pieniądze',mode:'gap3',when:({star})=>star>=5,title:'Mecz, w którym nikt nie broni',
 q:'Mecz gwiazd wypada w dniu, w którym miałeś odpoczywać. Płacą dobrze i nikt tam nie broni.',
 answers:[
  {text:'Zagraj cały mecz',fx:{$:7,K:4,E:-12}},
  {text:'Zagraj połowę na cel charytatywny',fx:{K:7,E:-6}},
  {text:'Zostań w domu',fx:{E:9}}
 ]},
{key:'dwie-umowy',tag:'Pieniądze',mode:'gap4',when:({deals})=>deals>=2,title:'Dwie firmy, dwie stopy',
 q:'Dwie firmy chcą ubrać twoje stopy. Jedna płaci więcej, druga robi wygodniejsze buty.',
 answers:[
  {text:'Weź pieniądze',fx:{$:9,S:2}},
  {text:'Weź wygodę',fx:{S:4},mods:[{n:4,skill:.015}]}
 ]},
{key:'debiutancka-koszulka',tag:'Pieniądze',mode:'once',when:({goalsAll})=>goalsAll>=40,title:'Plama z trawy',
 q:'Kolekcjoner chce kupić koszulkę z twojego debiutu. Wciąż ma plamę z trawy.',
 answers:[
  {text:'Sprzedaj ją',fx:{$:8,M:-2}},
  {text:'Oddaj ją do muzeum klubu',fx:{K:9}},
  {text:'Wystaw ją na aukcję dla szpitala',fx:{K:7,M:4}}
 ]},
{key:'klucz-miasta',tag:'Pieniądze',mode:'once',when:({K,star})=>K>=65&&star>=4,title:'Klucz, który niczego nie otwiera',
 q:'Burmistrz wręcza ci klucz do miasta i czek na wybrany cel. Klucz niczego nie otwiera.',
 answers:[
  {text:'Wybierz szkołę',fx:{K:7,M:3}},
  {text:'Wybierz schronisko dla zwierząt',fx:{K:5,M:5}},
  {text:'Wybierz boisko na osiedlu',fx:{K:6,D:3}}
 ]},
{key:'szyld',tag:'Pieniądze',mode:'once',when:({cash,season})=>cash>=50&&season>=3,title:'Szyld już zamówiony',
 q:'Tata chce otworzyć sklep sportowy z twoim nazwiskiem. Szyld już zamówił.',
 answers:[
  {text:'Zainwestuj',fx:{R:9,$:-6},later:[20,{$:10},'Sklep rodziców wychodzi na plus']},
  {text:'Pomóż przy otwarciu',fx:{R:6,K:2,E:-4}},
  {text:'Poproś, żeby jeszcze poczekał',fx:{M:3,R:-2}}
 ]},
{key:'falszywy-profil',tag:'Pieniądze',mode:'gap4',when:({star})=>star>=4,title:'Zbiórka na zdrowe kolano',
 q:'Ktoś podszywa się pod ciebie i zbiera pieniądze na leczenie twojego kolana. Kolano masz zdrowe.',
 answers:[
  {text:'Nagraj ostrzeżenie od razu',fx:{K:6,E:-1}},
  {text:'Zgłoś sprawę policji i bankowi',fx:{K:3,M:3}},
  {text:'Oddaj ludziom ich pieniądze',fx:{K:11,$:-4}}
 ]},
{key:'koperta-prezesa',tag:'Pieniądze',mode:'gap2',when:({lastYear,T,loan})=>lastYear&&T>=50&&!loan,title:'Umowa i koperta',
 q:'Prezes kładzie na stole gotową umowę na kolejny rok. Obok leży koperta z premią.',
 answers:[
  {text:'Podpisz bez targów',fx:{$:8,T:4},act:['stay']},
  {text:'Poproś o czas do namysłu',fx:{M:3},act:['pull','4']}
 ]},
{key:'skaut',tag:'Kariera',mode:'gap1',when:({star,next})=>star>=2&&next&&!next.national,title:'Człowiek z notesem',
 q:'W sektorze gości siedzi człowiek z notesem. {kolega} przysięga, że to skaut większego klubu.',
 answers:[
  {text:'Zagraj pod jego notes',fx:{M:2},goal:['rate8',{M:6},{M:-2}],act:['pull','6','won']},
  {text:'Zagraj dla drużyny',fx:{D:5,T:3}}
 ]},
{key:'okno-24',tag:'Kariera',mode:'now! gap3',hot:1,when:({afterWinter,star,loan})=>afterWinter&&star>=3&&!loan,title:'Dwadzieścia minut do północy',
 q:'Za dwadzieścia minut zamyka się okno transferowe. Dzwoni agent: jest klub, ale trzeba decydować teraz.',
 answers:[
  {text:'Poproś o szczegóły',fx:{M:2},act:['window','late']},
  {text:'Zostań tu, gdzie jesteś',fx:{K:6,T:4}}
 ]},
{key:'radio-prezes',tag:'Kariera',mode:'gap4',when:({star,round,loan})=>star>=5&&round>=6&&!loan,title:'Oferta z radia',
 q:'Prezes odrzucił ofertę za ciebie i nic ci nie powiedział. Dowiadujesz się z radia.',
 answers:[
  {text:'Przyjmij to spokojnie',fx:{T:5,K:5}},
  {text:'Poproś publicznie o zgodę na odejście',fx:{M:3,K:-9,T:-4},act:['window','pull']},
  {text:'Poproś o podwyżkę',fx:{M:4},act:['raise'],risk:.5,bad:{T:-4},ok:'Prezes podpisuje, nie patrząc na kwotę',no:'Prezes włącza radio głośniej'}
 ]},
{key:'zza-miedzy',tag:'Kariera',mode:'gap4',when:({hasDerby,star,loan})=>hasDerby&&star>=4&&!loan,title:'Inny szalik',
 q:'Dzwoni dyrektor odwiecznego rywala. Oferuje dużo i pyta, czy umiesz zmienić szalik.',
 answers:[
  {text:'Posłuchaj oferty',fx:{M:2,K:-6},act:['window','derby']},
  {text:'Odłóż słuchawkę i powiedz o tym kibicom',fx:{K:10}},
  {text:'Odłóż słuchawkę i milcz',fx:{T:4,M:2}}
 ]},
{key:'daleko',tag:'Kariera',mode:'gap4',when:({star,age,loan})=>star>=5&&age>=26&&!loan,title:'Samolot wyślą sami',
 q:'Klub z niższej ligi za granicą płaci trzy razy tyle co twój. Samolot wyślą po ciebie sami.',
 answers:[
  {text:'Zobacz ich ofertę',fx:{M:2},act:['window','far']},
  {text:'Powiedz, że chcesz grać z najlepszymi',fx:{K:5,T:4}}
 ]},
{key:'odstepne',tag:'Kariera',mode:'gap4',when:({agent,release,loan,season})=>agent&&!release&&!loan&&season>1,title:'Wyjście awaryjne',
 q:'Agent chce wpisać do umowy niską kwotę odstępnego. „To jak wyjście awaryjne” – mówi.',
 answers:[
  {text:'Wpisz ją',fx:{M:3,T:-3},act:['release']},
  {text:'Zostań bez niej',fx:{T:5,K:2}}
 ]},
{key:'testy-medyczne',tag:'Kariera',mode:'gap2',when:({moved,tenure})=>moved&&tenure<=6,title:'Ślad na zdjęciu',
 q:'Lekarz nowego klubu znajduje na zdjęciu ślad starego urazu. Pyta, kiedy to było.',
 answers:[
  {text:'Opowiedz wszystko po kolei',fx:{T:5,M:1}},
  {text:'Poproś o dodatkowe badania',fx:{E:8,$:-1},mods:[{n:10,hurt:.6}]}
 ]},
{key:'dach',tag:'Kariera',mode:'gap5',when:({star,tier,loan,tenure})=>star>=4&&tier>=2&&!loan&&tenure>=10,title:'Dach nad trybuną',
 q:'Klub potrzebuje pieniędzy na dach trybuny. Prezes mówi wprost: najwięcej wart jesteś ty.',
 answers:[
  {text:'Zgódź się na sprzedaż',fx:{M:2,K:-4},act:['window','sell']},
  {text:'Zostań i zagraj za ten dach',fx:{K:9,T:2}},
  {text:'Dołóż się do dachu',fx:{K:12,$:-10}}
 ]},
{key:'druga-ojczyzna',tag:'Kadra',mode:'once',when:({caps,age,season,other})=>caps===0&&age<=22&&season>=2&&other,title:'Akt urodzenia babci',
 q:'Dzwoni selekcjoner innej kadry: {kraj}. Znalazł akt urodzenia twojej babci.',
 answers:[
  {text:'Zagraj dla kraju babci',fx:{M:4,R:3},act:['nation']},
  {text:'Zostań przy swojej kadrze',fx:{V:8,K:5}}
 ]},
{key:'umowa-w-gipsie',tag:'Kariera',mode:'now gap3',when:({r,lastYear,loan})=>r.injury&&lastYear&&!loan,title:'Noga w górze',
 q:'Leżysz z nogą w górze, a klub przysyła umowę na rok. Stawka ta sama, uśmiechy trochę mniejsze.',
 answers:[
  {text:'Podpisz i śpij spokojnie',fx:{M:7},act:['stay']},
  {text:'Zaczekaj, aż wrócisz na boisko',fx:{M:2},goal:['rate7',{T:7,M:5},{M:-3}]}
 ]},
{key:'krzeslo',tag:'Kariera',mode:'once',when:({age,T})=>age>=33&&T>=60,title:'Drugie krzesło',
 q:'Trener proponuje ci drugie krzesło obok swojego. Dalej grasz, ale po treningu rozkładasz pachołki.',
 answers:[
  {text:'Przyjmij krzesło',fx:{T:10,D:5},over:[10,{E:-1},{T:4,D:4}],set:'asystent'},
  {text:'Zostań tylko piłkarzem',fx:{E:4,M:4}}
 ]},
{key:'jeszcze-rok',tag:'Kariera',mode:'gap1',hot:1,when:({age,winter})=>age>=34&&winter,title:'Ten sam telefon co zimą',
 q:'Zima, kolana i ten sam co roku telefon od taty: jeszcze jeden sezon czy już koniec?',
 answers:[
  {text:'Jeszcze jeden',fx:{M:7,T:2}},
  {text:'Pomyślę o tym latem',fx:{K:9,D:4}},
  {text:'Zapytaj o to kolana',fx:{E:7}}
 ]},
{key:'goraczka',tag:'Zdrowie',mode:'gap2',hot:1,when:({winter,next})=>winter&&next,title:'Trzydzieści osiem i dwie kreski',
 q:'Termometr pokazuje trzydzieści osiem i dwie kreski. Mecz tuż-tuż, a herbata stygnie.',
 answers:[
  {text:'Zostań w łóżku',fx:{E:14,M:2},off:1},
  {text:'Zagraj mimo gorączki',fx:{T:6,E:-9},mods:[{n:1,skill:-.02}]}
 ]},
{key:'kostka',tag:'Zdrowie',mode:'gap2',when:({next})=>next,title:'Puchnie, ale powoli',
 q:'Na treningu ktoś stanął ci na kostce. Puchnie, ale powoli.',
 answers:[
  {text:'Lód i dwa dni spokoju',fx:{E:7,T:-1}},
  {text:'Owiń ją i trenuj dalej',fx:{T:4,A2:.3},mods:[{n:2,hurt:3}]}
 ]},
{key:'zabieg',tag:'Zdrowie',mode:'gap3',hot:1,when:({back,next})=>back&&next,title:'Dwa plany na jednej kartce',
 q:'Uraz wraca przy każdym sprincie. Lekarz rysuje dwa plany: zabieg i przerwa albo leczenie w biegu.',
 answers:[
  {text:'Zrób zabieg',fx:{E:20,M:2},off:3,mods:[{n:25,hurt:.4}]},
  {text:'Lecz się i graj',fx:{T:5,M:2},mods:[{n:8,hurt:2}]}
 ]},
{key:'gumy',tag:'Zdrowie',mode:'gap1',hot:1,when:({back})=>back,title:'Najnudniejsze ćwiczenia',
 q:'Fizjoterapeutka rozkłada gumy, piłkę i stoper. Mówi, że nudne ćwiczenia są najlepsze.',
 answers:[
  {text:'Zrób wszystko co do sekundy',fx:{T:3,E:-4},mods:[{n:10,hurt:.5}]},
  {text:'Zrób tylko te, które lubisz',fx:{E:4,M:3}}
 ]},
{key:'ile-minut',tag:'Zdrowie',mode:'now gap1',hot:1,when:({back,next})=>back&&next,title:'Ile minut dasz radę?',
 q:'Pierwszy mecz po przerwie za tobą. Trener pyta, ile minut dasz radę w następnym.',
 answers:[
  {text:'Całe dziewięćdziesiąt',fx:{T:5,M:2},mods:[{n:1,hurt:2.5}]},
  {text:'Pół godziny na początek',fx:{E:8,M:1},mods:[{n:1,bench:1}]}
 ]},
{key:'sufit',tag:'Zdrowie',mode:'gap1',hot:1,when:({stakeKind})=>stakeKind==='final',title:'Sto dwanaście pęknięć',
 q:'Przed tobą finał, a sufit w hotelu ma dokładnie sto dwanaście pęknięć.',
 answers:[
  {text:'Zaparz melisę i czytaj',fx:{M:5,E:4}},
  {text:'Obudź kolegę do rozmowy',fx:{D:6,E:-3}},
  {text:'Obejrzyj finał sprzed lat',fx:{M:8,E:-4}}
 ]},
{key:'waga',tag:'Zdrowie',mode:'gap3',when:({early,season})=>early&&season>1,title:'Trzy kilogramy wakacji',
 q:'Po wakacjach waga pokazuje trzy kilogramy więcej. Babcia mówi, że nareszcie wyglądasz zdrowo.',
 answers:[
  {text:'Biegaj przed śniadaniem',fx:{T:2},over:[4,{E:-2},{A0:.5,T:2}]},
  {text:'Przejdź na dietę klubu',fx:{T:4,E:3,M:-3}},
  {text:'Zostaw to sezonowi',fx:{M:5,R:3,A0:-.5}}
 ]},
{key:'wkladki',tag:'Zdrowie',mode:'gap4',when:({early})=>!early,title:'Stopa na kartonie',
 q:'Fizjoterapeutka odrysowuje twoją stopę na kartonie. Nowe wkładki trzeba rozchodzić.',
 answers:[
  {text:'Zacznij je nosić',fx:{T:1},mods:[{n:2,skill:-.015},{n:25,hurt:.6}]},
  {text:'Zostań przy starych',fx:{M:2,E:2}}
 ]},
{key:'badania',tag:'Zdrowie',mode:'gap2',when:({season})=>season>1,title:'Płuca jak dzwon',
 q:'Wyniki badań: płuca jak dzwon, żelazo trochę poniżej normy.',
 answers:[
  {text:'Jedz według kartki od lekarza',fx:{T:1},over:[8,{E:1},{}]},
  {text:'Poproś babcię o buraki',fx:{R:5,E:4}}
 ]},
{key:'wstrzas',tag:'Zdrowie',mode:'now gap4',when:({duelsLost,next})=>duelsLost&&next,title:'Wynik pamiętasz, minuty nie',
 q:'W polu karnym zderzyliście się głowami. Pamiętasz wynik, ale nie pamiętasz minuty.',
 answers:[
  {text:'Daj się zbadać',fx:{T:4,E:12},off:1},
  {text:'Zapytaj, kiedy możesz wrócić',fx:{M:3,E:12},off:1,say:'Po wstrząsie mózgu decyduje lekarz. To jedyna decyzja bez dyskusji'}
 ]},
{key:'ciezkie-nogi',tag:'Zdrowie',mode:'gap1',when:({inSeason})=>inSeason>=40,title:'Nogi ważą tyle co autokar',
 q:'Masz za sobą już {n} meczów w tym sezonie. Nogi ważą tyle co autokar.',
 answers:[
  {text:'Poproś o wolny mecz',fx:{E:18,M:2},off:1},
  {text:'Zaciśnij zęby',fx:{T:6,D:2},mods:[{n:5,hurt:2.5}]},
  {text:'Skróć treningi',fx:{E:7,T:-1}}
 ]},
{key:'joga',tag:'Zdrowie',mode:'gap4',when:({tenure})=>tenure>=3,title:'Pozycja gołębia',
 q:'Klub zatrudnił instruktorkę jogi. Stoper już utknął w pozycji gołębia.',
 answers:[
  {text:'Zapisz się na miesiąc',fx:{M:2},over:[4,{E:-1},{M:4}],mods:[{n:25,hurt:.6}]},
  {text:'Uwolnij stopera',fx:{D:6}}
 ]},
{key:'mlot-kowadlo',tag:'Kadra',mode:'now! gap1',when:({nat,r})=>nat&&r.injury,title:'Trzy telefony i ani jednego do ciebie',
 q:'Uraz przytrafił ci się na kadrze. Klub dzwoni do federacji, federacja do klubu, a nikt do ciebie.',
 answers:[
  {text:'Wracaj leczyć się w klubie',fx:{T:8,V:-4}},
  {text:'Zostań z lekarzem kadry',fx:{V:8,T:-4}},
  {text:'Połącz ich w jednej rozmowie',fx:{T:5,V:5},risk:.4,bad:{T:-3,V:-3},ok:'Po godzinie wymieniają się przepisami',no:'Obie strony odkładają słuchawkę'}
 ]},
{key:'proszek',tag:'Zdrowie',mode:'gap5',when:({star})=>star>=2,title:'Koktajl na wszystko',
 q:'W paczce od nieznanej firmy jest koktajl w proszku „na wszystko”. Na etykiecie brakuje połowy składu.',
 answers:[
  {text:'Zanieś go lekarzowi klubu',fx:{T:7,M:1},say:'Koktajl był dawno po terminie',set:'czysty'},
  {text:'Wyrzuć go do kosza',fx:{M:3,E:1}},
  {text:'Wypij jedną szklankę',fx:{E:9},risk:.6,bad:{E:-9,T:-6,M:-3},badoff:1,ill:1,ok:'To był zwykły koktajl bananowy',no:'Ból brzucha. Opuszczasz mecz'}
 ]},
{key:'czwartek',tag:'Zdrowie',mode:'gap3',when:({age})=>age>=32,title:'Mecz kończy się w czwartek',
 q:'Po trzydziestce mecz kończy się dopiero w czwartek. Fizjoterapeutka proponuje nowy plan.',
 answers:[
  {text:'Mniej treningów, więcej odnowy',fx:{T:-1},over:[12,{E:2},{}]},
  {text:'Trenuj jak dawniej',fx:{T:5,A1:.5,E:-6}}
 ]},
{key:'drugi-telefon',tag:'Zasady',mode:'now once',when:({lost,tenure,nat})=>lost&&tenure>=10&&!nat,title:'Drugi telefon',
 q:'{kolega} trzeci raz podał prosto do rywala i nie wyglądał na zdziwionego. Po meczu chowa drugi telefon.',
 answers:[
  {text:'Porozmawiaj z nim w cztery oczy',fx:{D:3},next:['drugi-telefon-2',5]},
  {text:'Zgłoś to klubowi',fx:{K:8,T:6,D:-5},set:'zglosil'},
  {text:'Poproś o pomoc kapitana',fx:{D:4,T:2},next:['drugi-telefon-2',5]}
 ]},
{key:'drugi-telefon-2',tag:'Zasady',mode:'follow',when:()=>false,title:'Co teraz?',
 q:'{kolega} oddaje ci drugi telefon. „Przyszli do mojego brata” – mówi. „Co teraz?”',
 answers:[
  {text:'Idźcie razem na policję',fx:{K:8,D:8,T:4},set:'zglosil'},
  {text:'Zaprowadź go do prezesa',fx:{T:7,D:5},set:'zglosil'}
 ]},
{key:'symulka',tag:'Zasady',mode:'gap3',when:({next,role})=>next&&!next.national&&role!=='Obrońca',title:'Wystarczy się przewrócić',
 q:'Obrońcy rywali łapią za koszulki. Ktoś z ławki szepcze, że w polu karnym wystarczy się przewrócić.',
 answers:[
  {text:'Graj każdą akcję do końca',fx:{K:4,M:2}},
  {text:'Powiedz na odprawie, że tak nie gracie',fx:{D:4,K:4,T:-2}},
  {text:'Przewróć się przy pierwszym kontakcie',fx:{T:4,M:4},risk:.6,bad:{K:-9,T:-3},ok:'Tym razem nikt nic nie powiedział',no:'Powtórka krąży po sieci z muzyką z baletu'}
 ]},
{key:'reka',tag:'Zasady',mode:'now gap5',when:({goals,nat})=>goals>=1&&!nat,title:'Czego nie widział sędzia',
 q:'Na powtórce widać to, czego nie widział sędzia. Przed twoim golem piłka musnęła ci rękę.',
 answers:[
  {text:'Przyznaj się przed kamerą',fx:{K:11,T:-3},set:'fairplay',say:'Dostajesz nagrodę fair play'},
  {text:'Powiedz o tym trenerowi',fx:{T:6,M:-1}},
  {text:'Milcz i licz na szczęście',fx:{M:4},risk:.5,bad:{K:-10,S:-5},ok:'Nikt nie obejrzał powtórki do końca',no:'Zdjęcie w powiększeniu jest na pierwszej stronie'}
 ]},
{key:'zegarek-49',tag:'Zasady',mode:'gap5',when:({star})=>star>=4,title:'Prezent bez zobowiązań',
 q:'W twojej szafce leży zegarek od obcego agenta. „Bez zobowiązań” – napisał trzy razy.',
 answers:[
  {text:'Odeślij go jeszcze dziś',fx:{M:3,T:3},set:'odmowa'},
  {text:'Oddaj go na aukcję dla szpitala',fx:{K:7},set:'odmowa'},
  {text:'Załóż go na rękę',fx:{$:8,M:2},next:['zegarek-50',6]}
 ]},
{key:'zegarek-50',tag:'Zasady',mode:'follow',when:()=>false,title:'Czy dobrze chodzi?',
 q:'Agent od zegarka siedzi w twojej kawiarni. Pyta, czy dobrze chodzi i czy porozmawiacie o umowie.',
 answers:[
  {text:'Oddaj mu równowartość i wyjdź',fx:{M:6,T:4,$:-8}},
  {text:'Posłuchaj go',fx:{M:2,T:-6,S:-4},act:['pull','7']}
 ]},
{key:'nocne-wyjscie',tag:'Zasady',mode:'gap2',when:({D,age,next})=>D>=40&&age>=18&&next,title:'Tylko jedna godzina',
 q:'Wieczór przed meczem drużyna pisze: „Tylko jedna godzina”. Jest 22:40.',
 answers:[
  {text:'Idź z nimi',fx:{D:9,E:-9},risk:.45,bad:{D:5,E:-9,T:-9},ok:'Wracacie przed północą. Prawie',no:'Trener też był głodny o tej porze'},
  {text:'Zostań w domu',fx:{T:4,E:5}},
  {text:'Zaproś ich na śniadanie po meczu',fx:{D:6,$:-1}}
 ]},
{key:'towarzyski',tag:'Kadra',mode:'gap2',hot:1,when:({caps,next})=>caps>=2&&next&&next.national,title:'Kolano na zawołanie',
 q:'Kadra gra za kilka dni. Wystarczyłoby powiedzieć, że boli cię kolano.',
 answers:[
  {text:'Jedź i zagraj',fx:{V:7,E:-4}},
  {text:'Poproś selekcjonera wprost o wolne',fx:{E:9,V:1},off:1,risk:.3,bad:{E:9,V:-5},ok:'Selekcjoner docenia szczerość',no:'W słuchawce zapada długa cisza'},
  {text:'Powiedz, że boli',fx:{E:10,M:1},off:1,risk:.5,bad:{V:-12,K:-5},badoff:1,ok:'Nikt o nic nie pyta',no:'Ktoś nagrał cię na rowerze'}
 ]},
{key:'przeciek-skladu',tag:'Zasady',mode:'gap4',when:({tenure,star})=>tenure>=4&&star>=2,title:'Skład godzinę wcześniej',
 q:'Dziennikarz proponuje pieniądze za skład podany godzinę wcześniej. Twierdzi, że robią to wszyscy.',
 answers:[
  {text:'Odmów i uprzedź trenera',fx:{T:7},set:'odmowa'},
  {text:'Podaj mu skład trampkarzy',fx:{K:4,M:5},set:'odmowa'},
  {text:'Sprzedaj skład',fx:{$:8},risk:.55,bad:{$:8,T:-16,D:-8},ok:'Przelew przychodzi bez tytułu',no:'Trener podał ci fałszywy skład. Tylko tobie'}
 ]},
{key:'trzy-kopniaki',tag:'Zasady',mode:'now gap3',when:({duelsLost,nat})=>duelsLost&&!nat,title:'Przeprosił trzy razy',
 q:'Ten sam obrońca kopnął cię trzy razy. Za każdym razem przepraszał z uśmiechem.',
 answers:[
  {text:'Odpowiadaj tylko golami',fx:{M:2},goal:['goal',{M:9,K:4},{M:-2}]},
  {text:'Pokaż nagranie trenerowi',fx:{T:5}},
  {text:'Poczekaj na niego w tunelu',fx:{M:6,D:2},risk:.6,bad:{K:-5,T:-4},badoff:1,ok:'Kończy się na wymianie spojrzeń',no:'Kamera w tunelu działała. Mecz zawieszenia'}
 ]},
{key:'prezent-sedziego',tag:'Zasady',mode:'now gap3',when:({penGoal,nat})=>penGoal&&!nat,title:'Prezent od sędziego',
 q:'Rzut karny, z którego strzeliłeś, był prezentem od sędziego. Wiesz to ty i całe trybuny.',
 answers:[
  {text:'Powiedz to głośno',fx:{K:8,T:-3},set:'fair'},
  {text:'Przeproś bramkarza rywali',fx:{K:4,M:3}},
  {text:'Ciesz się z wyniku',fx:{M:4,D:2}}
 ]},
{key:'alibi',tag:'Zasady',mode:'gap3',when:({tenure})=>tenure>=4,title:'Koło, którego nie było',
 q:'{kolega} zaspał na odprawę. Prosi, żebyś powiedział trenerowi, że razem zmienialiście koło.',
 answers:[
  {text:'Kryj go',fx:{D:9},risk:.4,bad:{D:4,T:-9},ok:'Trener pyta tylko, które koło',no:'Każdy z was wskazał inne koło'},
  {text:'Namów go, żeby się przyznał',fx:{T:4,D:1}},
  {text:'Budź go odtąd codziennie',fx:{D:7,E:-3}}
 ]},
{key:'wpis-kolegi',tag:'Zasady',mode:'gap4',when:({tenure})=>tenure>=6,title:'Nie da się tego bronić',
 q:'{kolega} napisał w sieci coś, czego nie da się bronić. Szatnia prosi, żebyś go poparł.',
 answers:[
  {text:'Odetnij się od wpisu',fx:{K:8,D:-3}},
  {text:'Namów go, żeby go skasował',fx:{D:5,K:3,E:-1}},
  {text:'Wyłącz telefon do rana',fx:{E:4,M:1}}
 ]},
{key:'teczka',tag:'Zasady',mode:'gap5',when:({star,loan})=>star>=5&&!loan,title:'Auto bez tablic',
 q:'Wysłannik innego klubu czeka na parkingu w aucie bez tablic. Ma teczkę i miętowe cukierki.',
 answers:[
  {text:'Zgłoś to klubowi',fx:{T:8,K:3},set:'odmowa'},
  {text:'Zajrzyj do teczki',fx:{M:2},act:['pull','12'],risk:.5,bad:{$:-6,T:-10},ok:'Nikt was nie widział',no:'Parking ma kamerę. Klub ma karę'},
  {text:'Weź tylko cukierka',fx:{M:5}}
 ]},
{key:'kolega-po-kontuzji',tag:'Zasady',mode:'gap4',when:({next})=>next&&!next.national,title:'Przyjaciel po drugiej stronie',
 q:'W następnym meczu naprzeciw ciebie stanie przyjaciel z juniorów. Dopiero wrócił po kontuzji kolana.',
 answers:[
  {text:'Graj twardo, ale czysto',fx:{T:6,M:1}},
  {text:'Zadzwoń do niego przed meczem',fx:{M:6}},
  {text:'Obiecaj sobie, że go oszczędzisz',fx:{M:4,K:2,T:-5}}
 ]},
{key:'cudza-asysta',tag:'Zasady',mode:'now gap3',when:({won,assists,goals})=>won&&!assists&&!goals,title:'Podanie, którego nie było',
 q:'Telewizja przypisała ci piękne podanie. Zagrał je {kolega} i właśnie to ogląda.',
 answers:[
  {text:'Sprostuj to na antenie',fx:{D:9,K:2}},
  {text:'Uśmiechnij się tajemniczo',fx:{K:5,S:3},risk:.6,bad:{D:-9},ok:'Kolega puszcza ci oko',no:'W szatni nikt nie podaje ci ręcznika'}
 ]},
{key:'jak-zaczac',tag:'Mecz',mode:'once',when:({played,next})=>played<=14&&next&&!next.national,title:'Pierwszy gwizdek czy ławka',
 q:'Trener pyta, jak wolisz zacząć następny mecz: od pierwszego gwizdka czy z ławki.',
 answers:[
  {text:'Od pierwszego gwizdka',fx:{M:2},mods:[{n:1,start:1}],goal:['rate7',{T:7,M:3},{T:-3}]},
  {text:'Z ławki, na zmęczonych rywali',fx:{E:6,T:2},mods:[{n:1,bench:1,skill:.03}]}
 ]},
{key:'ulewa',tag:'Mecz',mode:'gap3',when:({next,early})=>next&&!next.national&&!early,title:'Chmury nad stadionem',
 q:'Prognoza na następny mecz: ulewa od pierwszej minuty. Kierownik wykłada na stół dwa rodzaje korków.',
 answers:[
  {text:'Wkręć długie korki',fx:{T:1},mods:[{n:1,rain:1,skill:.02}]},
  {text:'Zostań przy krótkich i biegaj więcej',fx:{K:3,E:-3},mods:[{n:1,rain:1,limit:1}]}
 ]},
{key:'osiem-rak',tag:'Mecz',mode:'gap2',hot:1,when:({nextGK,role})=>nextGK&&role!=='Obrońca',title:'Bramkarz z ośmioma rękami',
 q:'Bramkarz drużyny {nastepny} jest w formie życia. Gazeta narysowała go z ośmioma rękami.',
 answers:[
  {text:'Zapowiedz, że go pokonasz',fx:{K:3},goal:['goal',{K:9,M:5},{K:-6}]},
  {text:'Obejrzyj wszystkie jego mecze',fx:{T:3,E:-3},mods:[{n:1,skill:.02}]},
  {text:'Dorysuj mu dziewiątą rękę',fx:{M:4,D:2}}
 ]},
{key:'ulubiony-rog',tag:'Mecz',mode:'gap2',hot:1,when:({oldClub,role})=>oldClub&&role!=='Obrońca',title:'Zna twój ulubiony róg',
 q:'W bramce rywali stanie dawny kolega. Zna twój ulubiony róg, bo razem zostawaliście po treningu.',
 answers:[
  {text:'Przećwicz drugi róg',fx:{T:2,E:-4},mods:[{n:1,skill:.02}]},
  {text:'Strzelaj tam co zawsze',fx:{M:2},goal:['goal',{M:9},{M:-2}]},
  {text:'Wyślij mu wasze stare zdjęcie',fx:{M:5}}
 ]},
{key:'jubileusz',tag:'Mecz',mode:'now! gap0',hot:1,when:({played,next})=>(played+1)%100===0&&next&&!next.national,title:'Bardzo duży tort',
 q:'Następny mecz będzie twoim {n}. w karierze. Klub szykuje opaskę i bardzo duży tort.',
 answers:[
  {text:'Załóż opaskę',fx:{K:3},goal:['win',{K:7,D:5},{M:-2}]},
  {text:'Podziel tort z pracownikami klubu',fx:{D:6,K:4}}
 ]},
{key:'minuta-ciszy',tag:'Mecz',mode:'once',when:({tenure,next})=>tenure>=6&&next&&!next.national,title:'Człowiek od bramy',
 q:'Odszedł pan, który przez czterdzieści lat otwierał wam bramę. Przed meczem będzie minuta ciszy.',
 answers:[
  {text:'Zagrajcie dla niego',fx:{D:4},goal:['win',{D:7,K:6},{M:-2}]},
  {text:'Zanieś rodzinie koszulkę z podpisami',fx:{D:5,K:4,M:1}}
 ]},
{key:'okragly-gol',tag:'Mecz',mode:'now! gap1',most:9,hot:1,when:({goalsAll})=>[49,99,199,299,399,499,749,999].includes(goalsAll),title:'Tekst już napisany',
 q:'Brakuje ci jednego gola do liczby {n}. Rzecznik klubu już napisał tekst.',
 answers:[
  {text:'Strzel go jak najszybciej',fx:{M:2},goal:['goal',{K:9,M:7},{M:-3}]},
  {text:'Poproś, żeby go skasował',fx:{D:3,T:4}}
 ]},
{key:'korona-kolegi',tag:'Mecz',mode:'gap1',hot:1,when:({crownMate})=>crownMate,title:'Korona dla kolegi',
 q:'{strzelec} walczy o koronę króla strzelców. Do końca sezonu zostało tylko kilka kolejek.',
 answers:[
  {text:'Obiecaj mu trzy podania',fx:{D:3},goal:['pass3',{D:9},{D:-2}]},
  {text:'Graj swoje',fx:{M:3,T:1}}
 ]},
{key:'korona-twoja',tag:'Mecz',mode:'gap1',hot:1,when:({crownMe})=>crownMe,title:'Kierownik słucha radia',
 q:'Walczysz o koronę króla strzelców. {lider} gra na innym stadionie, a kierownik słucha radia.',
 answers:[
  {text:'Goń go golami',fx:{M:2},goal:['goal',{K:9,M:8},{M:-4}]},
  {text:'Poproś, żeby wyłączył radio',fx:{M:4},mods:[{n:1,skill:.015}]}
 ]},
{key:'nizej',tag:'Mecz',mode:'gap3',when:({role,next})=>role!=='Obrońca'&&next&&!next.national,title:'Kto zagra w obronie?',
 q:'Środkowy obrońca pauzuje za kartki. Trener pyta, czy zagrasz trochę niżej niż zwykle.',
 answers:[
  {text:'Zagraj niżej',fx:{T:8,D:3},mods:[{n:1,limit:-1}]},
  {text:'Zostań z przodu',fx:{M:4,K:2,T:-3}}
 ]},
{key:'siedemnastolatek',tag:'Mecz',mode:'gap4',when:({next,tenure})=>next&&!next.national&&tenure>=3,title:'Siedemnaście lat i rękawice',
 q:'Bramkarz ma grypę. Zastąpi go siedemnastolatek, który wczoraj pisał próbną maturę.',
 answers:[
  {text:'Obiecaj mu pomoc w obronie',fx:{D:8,E:-4}},
  {text:'Powiedz mu, że jest gotowy',fx:{D:4,M:3}}
 ]},
{key:'cztery-pomylki',tag:'Mecz',mode:'now gap3',when:({yellow,won})=>yellow&&!won,title:'Cztery pomyłki',
 q:'Naliczyłeś sędziemu cztery pomyłki, a to tylko w pierwszej połowie. Za miesiąc znów prowadzi wasz mecz.',
 answers:[
  {text:'Skup się na piłce',fx:{M:4,T:3}},
  {text:'Wylicz je w wywiadzie',fx:{K:7,T:-2,$:-2}},
  {text:'Przywitaj go po imieniu',fx:{M:6,K:2},risk:.3,bad:{M:-2},ok:'Sędzia pamięta twojego najlepszego gola',no:'Sędzia ma inne imię'}
 ]},
{key:'komplet',tag:'Mecz',mode:'gap4',when:({tier,star,next})=>tier>=2&&star>=4&&next&&next.home,title:'Kasy zamknięte',
 q:'Wszystkie bilety sprzedane, kasy zamknięte. W tym mieście nikt nie pamięta, kiedy to się ostatnio zdarzyło.',
 answers:[
  {text:'Podziękuj miastu',fx:{K:7},mods:[{n:1,full:1}]},
  {text:'Wpuść dzieciaki spod płotu na swój koszt',fx:{K:10,$:-1},mods:[{n:1,full:1}]}
 ]},
{key:'pusty-stadion',tag:'Mecz',mode:'gap5',hot:1,when:({next,stake})=>next&&next.home&&!next.national&&!stake,title:'Słychać każde słowo',
 q:'Kara dla klubu: następny mecz bez publiczności. Będzie słychać każde słowo trenera.',
 answers:[
  {text:'Zbierzcie nagrania dopingu',fx:{K:7,E:-1},mods:[{n:1,empty:1}]},
  {text:'Ustalcie hasła na cichym stadionie',fx:{T:4,D:4},mods:[{n:1,empty:1}]}
 ]},
{key:'upal',tag:'Mecz',mode:'gap3',when:({early,next})=>early&&next,title:'Nie ma cienia',
 q:'Trzydzieści pięć stopni w cieniu, a na boisku nie ma cienia.',
 answers:[
  {text:'Zacznij następny mecz spokojnie',fx:{E:7},mods:[{n:1,limit:-1,heat:1}]},
  {text:'Ruszaj od pierwszej minuty',fx:{K:3,T:2,E:-6},mods:[{n:1,limit:1,heat:1}]},
  {text:'Załatw przerwy na wodę',fx:{D:4,E:3},mods:[{n:1,heat:1}]}
 ]},
{key:'czysty-wslizg',tag:'Mecz',mode:'now gap3',when:({tackles})=>tackles>=1,title:'Czysty wślizg, zła kostka',
 q:'Rywal zszedł z boiska po starciu z tobą. Wślizg był czysty, kostka już nie.',
 answers:[
  {text:'Odwiedź go w szpitalu',fx:{K:7,M:3,E:-3}},
  {text:'Wyślij mu wiadomość',fx:{K:4,M:1}},
  {text:'Powiedz prasie, że faulu nie było',fx:{T:3,K:-3}}
 ]},
{key:'trzeci-gol',tag:'Mecz',mode:'now gap3',when:({goals,won,nat})=>goals===2&&won&&!nat,title:'Dwa gole i cudzy karny',
 q:'Masz dwa gole, ale karnego w końcówce wziął {kolega}. W szatni pyta, czy się gniewasz.',
 answers:[
  {text:'Uściskaj go',fx:{D:8}},
  {text:'Powiedz, że następny jest twój',fx:{M:4,T:2,D:-1}},
  {text:'Umówcie się na serię jedenastek',fx:{D:4,A4:.3,E:-3}}
 ]},
{key:'nieznany-numer',tag:'Kadra',mode:'now! once',hot:1,when:({caps,next})=>caps===0&&next&&next.national,title:'Nieznany numer',
 q:'Nieznany numer dzwoni trzy razy. Za czwartym odbierasz: to selekcjoner.',
 answers:[
  {text:'Zadzwoń najpierw do rodziców',fx:{R:9,M:4}},
  {text:'Powiedz o tym w szatni',fx:{D:6,M:3}},
  {text:'Poproś o materiały o rywalu',fx:{V:6,E:-2}}
 ]},
{key:'mlodziezowka',tag:'Kadra',mode:'once',when:({age,caps})=>age<=21&&caps>=1,title:'Kapitan albo ławka',
 q:'Młodzieżówka jedzie na turniej i chce cię na kapitana. U seniorów czeka głównie ławka.',
 answers:[
  {text:'Zostań u seniorów',fx:{V:6,M:2}},
  {text:'Zagraj turniej młodzieżowy',fx:{K:6,M:4,A3:.5,E:-9}}
 ]},
{key:'hymn',tag:'Kadra',mode:'gap9',hot:1,when:({next,caps})=>next&&next.national&&caps<=5,title:'Druga zwrotka',
 q:'Do meczu kadry zostały dwa dni. Łapiesz się na tym, że nucisz hymn pod prysznicem.',
 answers:[
  {text:'Naucz się drugiej zwrotki',fx:{V:4,M:4}},
  {text:'Zadedykuj ten mecz rodzinie',fx:{R:3},goal:['rate7',{R:7,M:6},{M:-1}]}
 ]},
{key:'dwa-telefony',tag:'Kadra',mode:'gap2',hot:1,when:({next,caps,E})=>next&&next.national&&caps>=1&&E<80,title:'Dwa telefony naraz',
 q:'Klub prosi, żebyś odpuścił mecz kadry. W tej samej minucie na drugi telefon dzwoni selekcjoner.',
 answers:[
  {text:'Jedź na kadrę',fx:{V:7,K:2,T:-4}},
  {text:'Zostań w klubie',fx:{T:7,E:10,V:-6},off:1},
  {text:'Umów ich na wspólną rozmowę',fx:{T:4,V:4},risk:.4,bad:{T:-2,V:-2},ok:'Ustalają, że zagrasz godzinę',no:'Kończy się na dwóch głuchych telefonach'}
 ]},
{key:'bez-powolania',tag:'Kadra',mode:'now! gap1',hot:1,when:({caps,left})=>caps>=1&&left,title:'Lista bez nazwiska',
 q:'Lista powołanych na kadrę kończy się przed twoim nazwiskiem.',
 answers:[
  {text:'Odpowiedz formą',fx:{M:1},goal:['rate7',{V:8,M:4},{M:-2}]},
  {text:'Zadzwoń i zapytaj, czego brakuje',fx:{V:5}},
  {text:'Skomentuj to w radiu',fx:{K:5,M:2,V:-8}}
 ]},
{key:'chrapanie',tag:'Kadra',mode:'now gap4',when:({nat})=>nat,title:'Chrapie w rytmie hymnu',
 q:'Na zgrupowaniu dzielisz pokój z gwiazdą kadry. Chrapie w rytmie hymnu.',
 answers:[
  {text:'Zaprzyjaźnij się z nim',fx:{V:5,M:4,E:-3}},
  {text:'Kup zatyczki do uszu',fx:{E:6}},
  {text:'Wyzwij go na sto podbić piłki',fx:{V:3,M:5,E:-3}}
 ]},
{key:'numer-legendy',tag:'Kadra',mode:'once',when:({caps})=>caps>=15,title:'Nie spierz go',
 q:'Legenda kadry kończy karierę. Oddaje ci swój numer i prosi, żebyś go nie sprał.',
 answers:[
  {text:'Przyjmij numer',fx:{K:7,V:4,M:4}},
  {text:'Poproś o własny',fx:{M:7,V:2}}
 ]},
{key:'dentysta',tag:'Kadra',mode:'gap1',hot:1,when:({cupNext})=>cupNext,title:'Wszyscy mają dentystę',
 q:'Przed wami mecz mistrzostw. Pół kraju wpisało sobie w pracy na ten dzień wizytę u dentysty.',
 answers:[
  {text:'Obiecaj im gola',fx:{K:3},goal:['goal',{K:10,V:5},{K:-6}]},
  {text:'Wyłącz telefon do meczu',fx:{E:5,M:4}}
 ]},
{key:'kapsle',tag:'Kadra',mode:'now gap2',when:({nat,cup})=>nat&&cup,title:'Wieża z kapsli',
 q:'Dziesiąty dzień w hotelu. Ktoś ułożył wieżę z kapsli wyższą od bramkarza.',
 answers:[
  {text:'Zorganizuj turniej kapsli',fx:{V:4,M:4}},
  {text:'Poćwicz rzuty wolne',fx:{A4:.4,V:2,E:-4}},
  {text:'Zadzwoń do domu',fx:{R:5,M:5}}
 ]},
{key:'udo-kadra',tag:'Kadra',mode:'gap1',hot:1,when:({cupNext,E})=>cupNext&&E<55,title:'Lekarz rozkłada ręce',
 q:'Dwa dni do wielkiego meczu, a udo znowu ciągnie. Lekarz kadry rozkłada ręce.',
 answers:[
  {text:'Zagraj od początku',fx:{V:7,K:3},mods:[{n:1,start:1,hurt:5}]},
  {text:'Wejdź w drugiej połowie',fx:{V:3,E:6},mods:[{n:1,bench:1}]}
 ]},
{key:'parada',tag:'Kadra',mode:'now! gap0',when:({nat,trophy})=>nat&&trophy,title:'Autobus bez dachu',
 q:'Autobus bez dachu jedzie przez stolicę. Ktoś zakłada ci na głowę wieniec z papierowych kwiatów.',
 answers:[
  {text:'Zaśpiewaj do mikrofonu',fx:{K:9,S:6}},
  {text:'Weź na dach rodziców',fx:{R:9,M:4,K:3}},
  {text:'Pozwól dzieciom założyć medal',fx:{K:11,E:-2}}
 ]},
{key:'opaska-kadry-49',tag:'Kadra',mode:'once',when:({caps,V})=>caps>=18&&V>=70,title:'Czy będziesz spał spokojnie?',
 q:'Selekcjoner kładzie na stole opaskę kadry. Pyta tylko, czy będziesz spał spokojnie.',
 answers:[
  {text:'Powiedz, że tak',fx:{V:3},goal:['win',{V:7,K:5},{V:-2}]},
  {text:'Zapytaj o radę poprzedniego kapitana',fx:{V:6,M:2}}
 ]},
{key:'walizki',tag:'Kadra',mode:'gap2',when:({age,caps,quit})=>age>=31&&caps>=25&&!quit,title:'Kolejne walizki',
 q:'Kolejne zgrupowanie, kolejne walizki. W domu pytają, kiedy wreszcie zostaniesz na weekend.',
 answers:[
  {text:'Zakończ grę w kadrze',fx:{K:6,R:8,E:10},act:['quitnat'],next:['pozegnanie-kadra',4]},
  {text:'Zagraj jeszcze jeden turniej',fx:{V:8,M:3}}
 ]},
{key:'pozegnanie-kadra',tag:'Kadra',mode:'follow',when:()=>false,title:'Dziesięć ostatnich minut',
 q:'Federacja zaprasza cię na mecz pożegnalny. Na bilecie jest zdjęcie z twojego pierwszego zgrupowania.',
 answers:[
  {text:'Zagraj ostatnie dziesięć minut',fx:{K:12,M:8,E:-4},set:'benefis'},
  {text:'Wyprowadź na murawę dzieci z eskorty',fx:{K:9,R:6},set:'benefis'}
 ]},
{key:'emotikony',tag:'Bliscy',mode:'gap3',when:({star})=>star>=5,title:'Same emotikony',
 q:'Igor mówi, że odpisujesz mu tylko emotikonami. Ma rację.',
 answers:[
  {text:'Pojedź do niego bez zapowiedzi',fx:{F:10,E:-4}},
  {text:'Zaproś go na tydzień',fx:{F:8,D:2,$:-1}},
  {text:'Napisz mu długi list',fx:{F:5,M:3}}
 ]},
{key:'klucz-gabinetu',tag:'Trener',mode:'gap2',hot:1,when:({T})=>T>=90,title:'Druga szuflada',
 q:'Trener zostawia ci klucz do swojego gabinetu. „Kawa jest w drugiej szufladzie” – mówi.',
 answers:[
  {text:'Omawiajcie razem rywali',fx:{M:2},mods:[{n:3,skill:.01}]},
  {text:'Wstaw się za rezerwowymi',fx:{D:8,T:-2}}
 ]},
{key:'legitymacja',tag:'Trener',mode:'gap1',hot:1,when:({T})=>T<=25,title:'Jak numer z legitymacji',
 q:'Trener mówi ci „dzień dobry” tak, jakby czytał numer z legitymacji.',
 answers:[
  {text:'Przychodź godzinę przed treningiem',fx:{T:10,E:-7}},
  {text:'Zapytaj wprost, co jest nie tak',fx:{T:7,M:-1}},
  {text:'Poproś o pomoc kapitana',fx:{T:4,D:3}}
 ]},
{key:'wyszyty-numer',tag:'Szatnia',mode:'gap2',hot:1,when:({D})=>D>=90,title:'Miejsce z tyłu autokaru',
 q:'W autokarze trzymają ci miejsce z tyłu. Na oparciu ktoś wyszył twój numer.',
 answers:[
  {text:'Posadź tam debiutanta',fx:{T:4,K:3}},
  {text:'Zaproś wszystkich na grilla',fx:{M:7,$:-2}}
 ]},
{key:'suszarka',tag:'Szatnia',mode:'gap1',hot:1,when:({D})=>D<=25,title:'Szum suszarki',
 q:'Rozmowa w szatni urywa się, kiedy wchodzisz. Zostaje tylko szum suszarki.',
 answers:[
  {text:'Zapytaj, o co chodzi',fx:{D:9,M:-1}},
  {text:'Przynieś śniadanie dla wszystkich',fx:{D:7,$:-1}},
  {text:'Podawaj w następnym meczu',fx:{D:2},goal:['pass3',{D:10},{D:-2}]}
 ]},
{key:'przedszkole-49',tag:'Kibice',mode:'gap3',hot:1,when:({K})=>K>=90,title:'Trzech chłopców o twoim imieniu',
 q:'W miejskim przedszkolu trzech chłopców dostało imię po tobie. Pani myli ich na każdym apelu.',
 answers:[
  {text:'Odwiedź całą trójkę',fx:{M:8,E:-2}},
  {text:'Wyślij im małe koszulki',fx:{S:4,M:4,$:-1}}
 ]},
{key:'przecena',tag:'Kibice',mode:'gap1',hot:1,when:({K})=>K<=25,title:'Siedemdziesiąt procent taniej',
 q:'Sklep klubowy przecenił twoją koszulkę o siedemdziesiąt procent. Nadal leży.',
 answers:[
  {text:'Stań za ladą',fx:{K:10,E:-4}},
  {text:'Kup wszystkie dla szkółki',fx:{K:9,$:-3}},
  {text:'Zapracuj na pełną cenę',fx:{K:2},goal:['goal',{K:10},{K:-1}]}
 ]},
{key:'sala',tag:'Pieniądze',mode:'gap3',when:({S,deals})=>S>=85&&deals,title:'Mała sala z oknem',
 q:'Sponsor nazwał twoim nazwiskiem salę konferencyjną. Jest mała, ale ma okno.',
 answers:[
  {text:'Poprowadź w niej spotkanie',fx:{$:5,E:-3}},
  {text:'Poproś o wsparcie szkółki',fx:{K:7}}
 ]},
{key:'niestety',tag:'Pieniądze',mode:'gap1',when:({S,deals})=>S<=40&&deals,title:'Słowo „niestety”',
 q:'Sponsor prosi o spotkanie. W zaproszeniu jest słowo „niestety”.',
 answers:[
  {text:'Przyjdź z planem na pół roku',fx:{S:9,E:-3}},
  {text:'Zaproś go na następny mecz',fx:{S:2},goal:['rate7',{S:9},{S:-3}]}
 ]},
{key:'serduszka',tag:'Bliscy',mode:'gap2',when:({love,P})=>love&&P>=88,title:'Kalendarz na lodówce',
 q:'Na lodówce wisi kalendarz z twoimi meczami. Przy każdym {partner} narysowała serduszko.',
 answers:[
  {text:'Dopisz jej plany i wyjazdy',fx:{M:7}},
  {text:'Zabierz ją na weekend',fx:{M:9,E:3,$:-2}}
 ]},
{key:'szczyt',tag:'Tabela',mode:'now gap1',when:({place,round,nat})=>place===1&&round>=9&&!nat,title:'Tabela zdjęta ze ściany',
 q:'Jesteście na szczycie tabeli. Trener zdejmuje ją ze ściany, żeby nikt nie patrzył.',
 answers:[
  {text:'Schowaj ją do swojej szafki',fx:{T:5,M:2}},
  {text:'Postaw drużynie ciasto',fx:{D:7,$:-1}},
  {text:'Zrób jej zdjęcie na pamiątkę',fx:{M:5,K:2}}
 ]},
{key:'buraki',tag:'Tabela',mode:'now gap1',when:({down,round,nat})=>down&&round>=9&&!nat,title:'Kolor buraków',
 q:'Strefa spadkowa jest w tabeli czerwona. Kucharz przestał podawać buraki.',
 answers:[
  {text:'Zwołaj szatnię na rozmowę',fx:{D:7,T:2}},
  {text:'Zostań po treningu ze strzelcami',fx:{D:5,A2:.3,E:-5}},
  {text:'Obiecaj kibicom wygraną',fx:{K:2},goal:['win',{K:9},{K:-5}]}
 ]},
{key:'trzy-osiedla',tag:'Mecz',mode:'now gap2',when:({lateGoal,won})=>lateGoal&&won,title:'Słychać trzy osiedla dalej',
 q:'Twój gol w końcówce słychać było trzy osiedla dalej. Sąsiadka zadzwoniła na policję.',
 answers:[
  {text:'Zanieś jej kwiaty',fx:{K:6,M:3}},
  {text:'Obejrzyj go jeszcze raz z szatnią',fx:{D:6}},
  {text:'Zaśnij z piłką',fx:{M:8}}
 ]},
{key:'rece-bramkarza',tag:'Mecz',mode:'now gap2',when:({shots,goals,scored})=>shots>=4&&!goals&&scored<=1,title:'Najlepszy mecz jego życia',
 q:'Tyle strzałów i żadnego gola. Bramkarz rywali dziękuje ci za najlepszy mecz życia.',
 answers:[
  {text:'Zostań na sto strzałów',fx:{A2:.5,E:-7}},
  {text:'Wyrzuć ten mecz z głowy',fx:{M:6}},
  {text:'Zapytaj go, co widział',fx:{T:3,M:2}}
 ]},
{key:'getry',tag:'Mecz',mode:'now gap2',when:({run})=>run>=5,title:'Szczęśliwe getry',
 q:'Strzelasz mecz za meczem. Magazynier odmawia prania twoich getrów.',
 answers:[
  {text:'Graj w nich dalej',fx:{K:2},goal:['goal',{K:8,M:5},{M:-4}]},
  {text:'Wypierz je sam',fx:{D:5,M:2}}
 ]},
{key:'najwyzsza-nota',tag:'Media',mode:'now gap2',when:({rating})=>rating>=9.8,title:'Dziesiątka w gazecie',
 q:'Gazeta dała ci najwyższą możliwą ocenę. Tata kupił czternaście egzemplarzy.',
 answers:[
  {text:'Podpisz mu wszystkie',fx:{R:8,M:2}},
  {text:'Powieś jeden w szatni nad umywalką',fx:{D:6,M:3}}
 ]},
{key:'trojka',tag:'Media',mode:'now gap2',when:({rating})=>rating<=4.8,title:'Trójka z minusem',
 q:'Gazeta dała ci trójkę. Dziadek mówi, że w szkole przyjmował je z radością.',
 answers:[
  {text:'Zadzwoń do dziadka',fx:{R:6,M:4}},
  {text:'Przeanalizuj każdą minutę',fx:{T:6,E:-3}}
 ]},
{key:'rozbity-rywal',tag:'Mecz',mode:'now gap3',when:({margin,nat})=>margin>=3&&!nat,title:'Karton pod pachą',
 q:'Trener drużyny {rywal} stracił posadę zaraz po waszym meczu. Mija cię z kartonem pod pachą.',
 answers:[
  {text:'Ponieś mu karton do auta',fx:{K:5,M:3}},
  {text:'Zapytaj swojego trenera, jak się czuje',fx:{T:7}}
 ]},
// ---- v55: sixteen more, always at the end so that old saves keep their numbers ----
{key:'dlug-kolegi',tag:'Szatnia',mode:'gap5',when:({age,played,tenure})=>age<=23&&played>=16&&tenure>=8,title:'Kieszenie na wierzchu',
 q:'{kolega} od miesiąca je na twój rachunek. Dziś przy kasie znów wywraca kieszenie na drugą stronę.',
 answers:[
  {text:'Umorz dług za lekcje dryblingu',fx:{D:5,A2:.4}},
  {text:'Poproś o zwrot po najbliższej wypłacie',fx:{$:2,D:-2}},
  {text:'Niech spłaci go podaniem pod bramkę',goal:['goal',{D:6,M:4},{M:-2}],fx:{}}
 ]},
{key:'rekord-klubu',tag:'Mecz',mode:'now! gap1',hot:1,when:({markLeft,nat,next})=>markLeft>0&&markLeft<=2&&!nat&&next?.t.kind==='league',title:'Pusta rama',
 q:'W korytarzu wisi portret rekordzisty klubu. W jednym sezonie ligi miał {rekord}. Obok ktoś powiesił pustą ramę.',
 answers:[
  {text:'Powiedz głośno, że to będzie dziś',fx:{K:3},goal:['goal',{K:6,M:5},{K:-3,M:-3}]},
  {text:'Zdejmij ramę do końca sezonu',fx:{T:4,D:4,M:2}},
  {text:'Zadzwoń do rekordzisty',fx:{K:4,M:3}}
 ]},
{key:'przed-barazem',tag:'Mecz',mode:'now! gap1',hot:1,when:({stakeKind})=>stakeKind==='baraz',title:'Krąg na środku boiska',
 q:'Przed wami baraż. Trener woła wszystkich do kręgu i nagle brakuje mu słów. Cisza trwa o sekundę za długo.',
 answers:[
  {text:'Powiedz to, co wszyscy myślą',fx:{D:7,M:3}},
  {text:'Opowiedz najgorszy dowcip świata',fx:{D:9,M:5},risk:.3,bad:{T:-4},ok:'Śmieje się nawet trener',no:'Nikt się nie śmieje. Trener zakazuje dowcipów do lata'},
  {text:'Obiecaj gola',fx:{M:2},goal:['goal',{K:8,D:6,M:6},{K:-4,M:-3}]}
 ]},
{key:'numer-gwiazdy',tag:'Szatnia',mode:'gap5',when:({early,tenure,season,idol})=>early&&tenure>=15&&season>=2&&!!idol,title:'Ten sam numer',
 q:'{gwiazda} przychodzi z uśmiechem i z prośbą. Od dziecka marzy o numerze {numer}, a ten numer nosisz ty.',
 answers:[
  {text:'Zostaw numer i zaproś go na kolację',fx:{D:5,$:-1}},
  {text:'Rozstrzygnijcie to rzutami karnymi',fx:{D:6,M:5},risk:.35,bad:{D:4,M:-3},ok:'Numer zostaje na twoich plecach',no:'Przegrywasz, a on i tak oddaje ci koszulkę'},
  {text:'Powiedz, że babcia wyszyła go na szaliku',fx:{D:2,R:4}}
 ]},
{key:'samoboj',tag:'Mecz',mode:'now gap5',when:({lost,margin,nat,leak})=>lost&&margin===-1&&!nat&&!leak,title:'Od pleców do siatki',
 q:'Statystyk ogląda powtórkę trzeci raz. Zwycięski gol rywali wpadł po odbiciu od twoich pleców.',
 answers:[
  {text:'Postaw bramkarzowi obiad',fx:{D:5,$:-1}},
  {text:'Zażartuj z tego w wywiadzie',fx:{K:6,M:4},risk:.3,bad:{K:-4,T:-2},ok:'Twój żart obiega całą ligę',no:'Po porażce nikt nie ma ochoty na żarty'},
  {text:'Zostań na dodatkową grę obronną',fx:{T:5,E:-5}}
 ]},
{key:'pewny-cel',tag:'Mecz',mode:'now! gap1',hot:1,when:({fate})=>!!fate&&fate!=='spadek',title:'Radio w stołówce',
 q:'Ktoś liczy punkty na serwetce i nagle wszyscy krzyczą. Tego nikt już wam nie odbierze: {cel}.',
 answers:[
  {text:'Zatańcz na stole',fx:{D:8,M:6},risk:.3,bad:{D:4,E:-5,$:-1},ok:'Stół wytrzymał',no:'Stół nie wytrzymał. Rachunek trafia do ciebie'},
  {text:'Zadzwoń do domu',fx:{R:7,M:4}},
  {text:'Przypomnij o jutrzejszym treningu',fx:{T:7,D:-1}}
 ]},
{key:'pewny-spadek',tag:'Mecz',mode:'now! gap1',hot:1,when:({fate})=>fate==='spadek',title:'Rachunek się nie zgadza',
 q:'Punktów już nie wystarczy. Klub spada z ligi, a kibice wciąż stoją na trybunach.',
 answers:[
  {text:'Podejdź do nich bez słowa',fx:{K:8,M:-2}},
  {text:'Obiecaj, że następny mecz wygracie',fx:{K:4,D:3},goal:['win',{K:6,M:5},{K:-4}]},
  {text:'Zabierz młodszych do szatni',fx:{D:7,T:2}}
 ]},
{key:'rocznica-debiutu',tag:'Kariera',mode:'gap3',hot:1,when:({early,season,round})=>early&&round>=1&&[1,5,10,15].includes(season-1),title:'Świeczka w sali wideo',
 q:'Analityk puszcza nagranie twojego debiutu i stawia przed tobą babeczkę ze świeczką. Od tamtego meczu mija {lata}.',
 answers:[
  {text:'Pomyśl życzenie i nikomu nie mów',fx:{M:6}},
  {text:'Policz błędy z tamtego meczu',fx:{T:5,A2:.3}},
  {text:'Wyślij nagranie rodzicom',fx:{R:6,M:2}}
 ]},
{key:'nieznajomy',tag:'Zasady',mode:'gap5',when:({age,played,next})=>age>=18&&played>=45&&next&&!next.national,title:'Człowiek w kapturze',
 q:'W parku zaczepia cię człowiek w kapturze. Ma kopertę i jedno życzenie: żebyście nie wygrali następnego meczu.',
 answers:[
  {text:'Odejdź i od razu to zgłoś',fx:{K:4,T:4,M:2},set:'zglosil'},
  {text:'Odmów i nie mów o tym nikomu',fx:{M:-2},set:'odmowa',next:['szantaz',5]},
  {text:'Weź kopertę',fx:{$:10,M:-8},risk:.8,bad:{K:-25,T:-25,D:-15,S:-20},badoff:6,ok:'Nikt nic nie widział. Śpisz coraz gorzej',no:'Policja czekała za rogiem. Koperta trafia do akt, a ty na trybuny',next:['szantaz',5]}
 ]},
{key:'szantaz',tag:'Zasady',mode:'follow',when:()=>false,title:'Zdjęcie z parku',
 q:'Telefon dzwoni, zanim odpalisz silnik. Ktoś ma zdjęcie koperty z parku i chce pieniędzy za milczenie.',
 answers:[
  {text:'Jedź prosto na policję',fx:{K:5,T:5,M:4},set:'zglosil'},
  {text:'Opowiedz o wszystkim w klubie',fx:{T:6,D:4},set:'zglosil'},
  {text:'Zapłać za milczenie',fx:{$:-8,M:-4},risk:.6,bad:{$:-8,K:-12,T:-8},ok:'Telefon milczy. Na razie',no:'Pieniądze poszły, a zdjęcie i tak jest w gazecie'}
 ]},
{key:'strata-prowadzenia',tag:'Trener',mode:'now gap3',when:({led,won,nat})=>led&&!won&&!nat,title:'Puste wieszaki',
 q:'Prowadziliście i to nie wystarczyło. Trener wskazuje puste wieszaki i pyta, gdzie jest drużyna, która prowadziła.',
 answers:[
  {text:'Weź winę na siebie',fx:{T:5,D:6,M:-3}},
  {text:'Zaproponuj wspólną analizę wideo',fx:{T:6,E:-2}},
  {text:'Powiedz, że zabrakło sił',fx:{E:6,D:3},risk:.5,bad:{T:-6},ok:'Trener zmienia plan tygodnia',no:'Trener dopisuje wam dodatkowe biegi'}
 ]},
{key:'czolowka-strzelcow',tag:'Tabela',mode:'now gap2',when:({topNew})=>topNew,title:'Pierwsza trójka',
 q:'{kolega} podtyka ci telefon. W klasyfikacji strzelców ligi twoje nazwisko stoi już w pierwszej trójce.',
 answers:[
  {text:'Zrób zdjęcie ekranu',fx:{M:6}},
  {text:'Kup całej drużynie lody',fx:{D:6,$:-1}},
  {text:'Zapytaj, ile brakuje do pierwszego',fx:{},goal:['goal',{K:5,M:4},{M:-2}]}
 ]},
{key:'rekord-ligi',tag:'Tabela',mode:'now! once',hot:1,when:({leagueNew})=>leagueNew,title:'Stara skórzana piłka',
 q:'W tunelu czeka dawny napastnik ze starą skórzaną piłką. Nikt nie strzelił w jednym sezonie ligi więcej od niego. Do dziś.',
 answers:[
  {text:'Poproś, żeby podpisał się obok ciebie',fx:{K:9,M:5}},
  {text:'Oddaj piłkę do muzeum ligi',fx:{K:6,S:5}},
  {text:'Zapytaj, jak bił rzuty wolne',fx:{A4:.6,M:3}}
 ]},
{key:'lider-jesieni',tag:'Tabela',mode:'now! gap2',hot:1,when:({halfway,place,nat})=>halfway&&place===1&&!nat,title:'Karton na szafie',
 q:'Jesteście liderem na półmetku. Magazynier chowa na szafę karton i prosi, żeby nikt nie pytał, co jest w środku.',
 answers:[
  {text:'Zajrzyj, gdy nikt nie patrzy',fx:{M:7,D:3},risk:.4,bad:{D:-4},ok:'Koszulki mistrzów. Jest też twój numer',no:'Karton spada z hukiem. Szatnia mówi, że to pech'},
  {text:'Udawaj, że niczego nie widzisz',fx:{D:5}},
  {text:'Poproś trenera o mocniejszy trening',fx:{T:6,E:-4}}
 ]},
{key:'transfer-rywala',tag:'Media',mode:'gap3',when:({early,deal})=>early&&!!deal,title:'Samolot pełen fleszy',
 q:'Cała liga mówi o jednym transferze. {gracz} zmienia barwy, a na lotnisku czekają tłumy. Nowy klub: {klub}.',
 answers:[
  {text:'Życz mu powodzenia przed kamerą',fx:{K:4,S:3}},
  {text:'Zapytaj trenera, jak go zatrzymać',fx:{T:5}},
  {text:'Zapowiedz, że to wy będziecie wyżej',fx:{D:5,K:5},risk:.35,bad:{T:-5},ok:'Szatnia wiesza tę gazetę nad lodówką',no:'Rywale wieszają tę gazetę w swojej szatni'}
 ]}
]
