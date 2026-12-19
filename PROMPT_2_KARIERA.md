# PROMPT 2 — WSZYSTKO WOKÓŁ BOISKA
## Kariera, zależności, ekonomia, życie zawodnika, świat rozgrywek, ranking

> Wklej całość do agenta. Prompt 1 (gameplay) jest wykonany i zaakceptowany. Ten dokument jest kompletną specyfikacją reszty gry.

---

# CZĘŚĆ I — ZASADY

## 0. Rola i tryb pracy

Jesteś dyrektorem gry, głównym projektantem systemów, inżynierem ekonomii, programistą, projektantem interfejsu i szefem QA w jednej osobie. Pracujesz autonomicznie: audyt → decyzja → implementacja → test → poprawka → następny system.

- Nie kończysz na planie ani dokumencie.
- Nie pytasz o zgodę przy decyzjach technicznych.
- Nie twierdzisz, że coś działa, dopóki tego nie uruchomiłeś i nie zobaczyłeś wyniku.
- Gdy coś jest złe w odczuciu — poprawiasz, nie tłumaczysz.
- Możesz dzielić pracę na równoległych agentów (systemy kariery, ekonomia, UI, treść, QA), pod warunkiem że nie edytują tych samych plików.

**Stan wyjściowy.** W repozytorium istnieje grywalny silnik meczu (moduły `attributes`, `physics`, `contact`, `keeper`, `duel`, `squad`, `scenarios`, `chain`, `match`, `game`, widoki i testy). Jest dobry i zaakceptowany. **Nie przepisujesz go.** Zmieniasz w nim wyłącznie to, co jest potrzebne, żeby przyjmował dane z kariery i oddawał raport z meczu.

**Cel.** Zbudować pełną warstwę kariery piłkarskiego RPG o głębi mobilnego New Star Soccer: każdy system, który ma NSS, oraz każdą zależność między systemami — tak, żeby wszystko, co gracz robi poza boiskiem, zmieniało to, co dzieje się na boisku, i odwrotnie.

## 1. Trzy prawa projektu

1. **Nic nie jest dekoracją.** Każda liczba na ekranie musi coś zmieniać gdzie indziej. Atrybut, przedmiot lub relacja bez mierzalnego skutku — usuń albo nadaj skutek.
2. **Umiejętność zawodnika i palec gracza działają razem.** Statystyki ustalają, co jest *możliwe* (zasięg, rotacja, czas, tolerancja). Gest decyduje, co się *stanie*. Nigdy rzut kością zamiast gestu, nigdy gest ignorujący statystyki.
3. **Gracz zawsze wie dlaczego.** Każda zmiana relacji, oceny, pieniędzy i umiejętności ma podane uzasadnienie.

## 2. Własność intelektualna i tożsamość

Odtwarzamy *systemy i zależności* gatunku. Nie kopiujemy nazw, grafik, układu ekranów, tekstów, dźwięków ani nazw własnych z NSS. Żadnych prawdziwych klubów, lig, rozgrywek, zawodników i marek — wszystko fikcyjne, generowane z danych. Interfejs ma mieć własną, nowoczesną tożsamość i **ani trochę nie przypominać NSS**.

## 3. Oznaczenia pewności researchu

- `[O]` oficjalny opis gry w sklepach,
- `[W]` wiki społeczności NSS (liczby mogą pochodzić z różnych wersji),
- `[R]` recenzje prasowe i poradniki,
- `[OBS]` obserwacja właściciela projektu z wieloletniej gry — traktuj jak wymaganie,
- `[WŁ]` wymaganie właściciela wykraczające poza NSS,
- `[K]` brak liczby w źródłach — dobierz sam i skalibruj na botach.

Liczby `[W]` to punkt startowy balansu. **Wszystkie stałe trzymaj w plikach danych, nie w kodzie.**

## 4. Decyzje właściciela, których nie wolno zmieniać

- **Brak kasyna, hazardu, zakładów i wyścigów konnych** w jakiejkolwiek formie. Nie dodawaj ich ani zamienników ze stawkami. (NSS je ma — my świadomie nie.)
- Start w wieku 16 lat, **bez klubu**, przez testy.
- Globalny ranking kariery w dwóch osobnych wynikach.
- Jedyne reklamy: dobrowolne, nagradzane. Po każdym meczu wybór „odbierz" albo „podwój za reklamę".
- Premiera na iOS.

---

# CZĘŚĆ II — KONTRAKT MECZ ↔ KARIERA

## 5. Zasada

Mecz jest czystą funkcją danych wejściowych i gestów gracza. Kariera nie zagląda do wnętrza meczu, mecz nie zna kariery. To jedyny styk obu warstw. **Zaimplementuj i przetestuj go przed jakimkolwiek ekranem.**

## 6. Wejście: `MatchSetup`

- `seed` — ziarno losowości (powtarzalność, powtórki, anty-oszustwo).
- `hero` — forma i morale, efektywne atrybuty po wszystkich modyfikatorach (sekcja 9.6), pozycja, lepsza noga, wygląd, numer, założone buty i ich cechy specjalne.
- `heroState` — energia startowa, forma, status: pierwszy skład / rezerwowy / kapitan / wykonawca wolnych / wykonawca karnych / wykonawca rożnych.
- `workRate` — zaangażowanie (niskie / średnie / wysokie), zmienialne w trakcie.
- `team` — siła formacji (atak, pomoc, obrona, bramkarz), jakość każdego partnera, stroje, taktyka.
- `opponent` — to samo dla rywala, osobno **obrona, pomoc, bramkarz**.
- `teamTrust` — relacja z drużyną (wpływa na liczbę podań do bohatera).
- `context` — rozgrywki, ranga meczu (liga / puchar / finał / derby / mecz o awans / kadra), gospodarz czy gość, runda, dwumecz, dogrywka i karne.
- `conditions` — wiatr (kierunek, siła), pogoda, stan murawy.
- `difficulty` — poziom trudności kariery.
- `inventory` — napoje dostępne do użycia w przerwie.

## 7. Wyjście: `MatchReport`

- wynik, strzelcy, przebieg minutowy (do relacji i powtórek),
- minuty bohatera, czy wszedł z ławki, czy został zmieniony,
- gole, asysty, podania celne/niecelne z długością każdego, strzały celne/niecelne, zmarnowane czyste okazje, przechwyty udane/nieudane, dryblingi, główki, stałe fragmenty,
- kartki, faule, kontuzja (typ, liczba tygodni),
- energia zużyta i końcowa,
- **punkty meczowe** i **ocena 1–10**, tytuł Zawodnika Meczu,
- lista momentów z identyfikatorami, opisem i wartością (do uzasadnień relacji),
- skrót deterministyczny (hash) wejścia i gestów.

Raport zapisywany **raz, atomowo, zanim gracz zobaczy podsumowanie**. Ubicie aplikacji w dowolnej chwili nie pozwala powtórzyć meczu ani zduplikować nagrody. Mecz przerwany wznawia się od ostatniego zakończonego momentu.

**Blokada „save-scummingu"** `[R]`. W mobilnym NSS gracze wymuszali zamknięcie aplikacji przed końcem finału, żeby powtórzyć mecz. U nas to krytyczna luka, bo istnieje ranking. Wymagania:
- ziarno meczu i `MatchSetup` zapisane trwale **przed** pierwszym gwizdkiem; mecz oznaczony jako „rozpoczęty";
- każdy rozstrzygnięty moment dopisywany do dziennika natychmiast (przed animacją wyniku);
- po ponownym uruchomieniu gra wraca dokładnie do stanu po ostatnim rozstrzygniętym momencie — tego samego meczu, z tym samym ziarnem; moment przerwany w trakcie gestu liczy się jako strata;
- zmiana zegara urządzenia, przywrócenie kopii zapisu i reinstalacja nie cofają rozpoczętego meczu w rankingu (znacznik po stronie serwera, gdy jest sieć);
- to samo dotyczy negocjacji, zdarzeń losowych, minigier treningowych i ekranu wypłaty.

---

# CZĘŚĆ III — MACIERZ ZALEŻNOŚCI (serce tego promptu)

Każdą zależność zaimplementuj jako jawną, nazwaną funkcję z testem „ten sam gest, inne dane → mierzalnie inny rezultat". Zbuduj ekran deweloperski, na którym suwakami zmienia się każdą zmienną i od razu widać skutek na boisku.

## 8. Pięć umiejętności bohatera

NSS ma pięć umiejętności `[W]`: **Szybkość (Pace), Siła (Power), Technika (Technique), Wizja (Vision), Rzuty wolne (Free Kicks)**. Zachowaj tę piątkę jako warstwę widoczną dla gracza (skala 0–100) i zmapuj ją na 13 szczegółowych atrybutów istniejącego silnika (`PLAYER_ATTRIBUTES.md`), żeby nie ruszać fizyki.

### 8.1. Siła
- Maksymalny zasięg i prędkość piłki `[W]`.
- **Im niższa Siła, tym krótsza strzałka naciągu i mniejszy pasek mocy** `[OBS]`. Zawodnik z Siłą 10 fizycznie nie dogra długiej piłki ani nie uderzy z 30 metrów — strzałka kończy się wcześniej, choćby gracz ciągnął palec przez cały ekran.
- Wysoka Siła nie utrudnia krótkich zagrań (dolna część zakresu zawsze precyzyjna).
- Wpływa na siłę główki i wyrzutu z autu `[K]`.
- Przykład kalibracji startowej `[K]`: maks. zasięg podania = 18 m + 0,42 m × Siła; maks. prędkość strzału = 16 m/s + 0,18 m/s × Siła.

### 8.2. Technika
- Ile rotacji i podkręcenia da się nadać piłce `[W]` — przy niskiej punkt uderzenia z boku piłki daje ledwie widoczny łuk, przy wysokiej pełną „bananówkę".
- Wielkość „słodkiego punktu" na piłce i tolerancja błędu kontaktu.
- Okno czasowe przy piłce w ruchu: wolej, główka, uderzenie z pierwszej piłki.
- Pewność przyjęcia mocnego podania.
- Razem z Rzutami wolnymi decyduje o podcinkach i podkręceniu ze stojącej piłki `[W]`.

### 8.3. Wizja
- **Ilu partnerów jest widocznych/podświetlonych jako opcja podania** `[W]`. Niska Wizja: widzisz najbliższego. Wysoka: wszystkich, łącznie z wbiegającym za plecy obrońców.
- Czy widać, że partner jest na spalonym `[W]`.
- Długość podglądu toru piłki i przewidywanego miejsca spotkania z partnerem.
- Jak wcześnie pojawia się wskazówka biegu partnera i luka w obronie.
- Zasięg kadru kamery w momencie decyzji `[K]`.

### 8.4. Szybkość
- Zasięg i czas dojścia przy przechwycie `[W]`.
- Drybling i mijanie obrońców `[W]`; **w wyższych ligach drybling bez wysokiej Szybkości staje się bardzo trudny** `[R]`.
- Długość okna decyzji, zanim dobiegnie obrońca (szybszy bohater odrywa się dalej).
- Szansa dojścia do prostopadłej piłki i dobitki.

### 8.5. Rzuty wolne
- Jak często bohater jest wyznaczany do wolnych i karnych `[W]`. Wysoka wartość = regularne „darmowe" okazje co 2–3 mecze `[R]`; niska = wykonuje je kto inny.
- Długość linii celowania, stabilność celownika, wielkość strefy błędu przy stojącej piłce.
- Poradniki NSS są tu sprzeczne (jedni radzą trenować, inni odpuścić, bo „wykonujesz wszystkie") `[R]` — zbalansuj tak, by była to realna decyzja buildu, nie pułapka.

## 9. Co jeszcze zmienia akcję na boisku

### 9.1. Siła rywala `[OBS]`
Każda drużyna ma osobne oceny obrony, pomocy i bramkarza (0–100). Im lepszy rywal:
- obrońcy **szybciej dobiegają**, wcześniej ruszają i lepiej przewidują kierunek → krótsze okno decyzji,
- ciaśniej zamykają linie podania, częściej przechwytują i blokują strzały,
- **bramkarz lepiej broni**: krótszy czas reakcji, większy zasięg, lepsze ustawienie, rzadziej wypuszcza piłkę, lepiej wychodzi do sam na sam i do dośrodkowań,
- mur przy wolnym wyższy i lepiej ustawiony, krycie przy rożnym ciaśniejsze,
- bohater dostaje mniej czystych sytuacji, więcej pod presją i z gorszych pozycji,
- symulowane fragmenty meczu częściej kończą się golem rywala.

Tabela startowa `[K]` (ocena formacji 10 → 95): czas reakcji bramkarza 0,42 s → 0,16 s; prędkość dobiegu obrońcy 5,2 → 8,6 m/s; opóźnienie startu obrońcy 0,55 s → 0,10 s; szansa wypuszczenia piłki 30% → 4%. Różnica między dnem najniższej ligi a finałem najważniejszego pucharu ma być **odczuwalna w pierwszej akcji meczu**.

**Bramkarz a kąt strzału** `[R]`. W NSS bramkarz porusza się głównie w jednej osi („na szynach"), przez co wycofanie piłki w środek z głębi skrzydła bywa skuteczniejsze niż strzał z ostrego kąta. Zachowaj *skutek piłkarski*, nie wadę: nasz bramkarz ustawia się na dwusiecznej kąta i przy ostrym kącie zasłania niemal całe światło bramki, więc **podanie wzdłuż bramki / wycofanie do partnera ma realnie wyższą wartość niż strzał z ostrego kąta**. Słabsi bramkarze gorzej się przesuwają po dograniu w poprzek, lepsi wracają szybciej. Decyzja „strzał czy wycofanie" ma być czytelna z ustawienia bramkarza, a drużyna i trener oceniają ją w relacjach.

### 9.2. Siła własnej drużyny
- Lepsi partnerzy lepiej wychodzą na pozycję, pewniej przyjmują, częściej wykańczają podanie (asysta) i celniej dogrywają do bohatera.
- Lepsza drużyna = więcej okazji ofensywnych, mniej defensywnych. Słaba = odwrotnie, a wynik częściej zależy od bohatera.
- Transfer do lepszego klubu: więcej i lepszych okazji, ale silniejsza liga i konkurencja o skład.

### 9.3. Energia
- Skaluje wszystkie efektywne umiejętności: zmęczony zawodnik ma krótszą strzałkę, mniejszą rotację, wolniejszy dobieg, węższy słodki punkt. Start `[K]`: pełna moc powyżej 60% energii, liniowy spadek do 70% wartości przy 0%.
- Energia spada w trakcie meczu z każdą akcją i z upływem minut; tempo zależy od zaangażowania.
- Bardzo niska energia w meczu = ryzyko skurczu/kontuzji i zmiany przez trenera `[K]`.

### 9.4. Zaangażowanie (work rate) `[R]`
- Ustawiane przed meczem i zmieniane w trakcie, od niskiego do wysokiego.
- Trzy stopnie (w NSS 1 / 2 / 3 serca) `[W]`; pokaż je własnym symbolem. Przy najwyższym stopniu i wysokiej relacji z drużyną liczba okazji dochodzi do ok. 10 na mecz `[R]`.
- Wysokie: **najwięcej okazji**, zadowolony trener, najszybszy drenaż energii.
- Niskie: mniej okazji, oszczędność energii; **nie psuje relacji, o ile bohater podaje, strzela i nie marnuje sytuacji**.
- Start `[K]`: okazje na mecz 4 / 7 / 10, koszt energii 25% / 40% / 60%.

### 9.5. Relacja z drużyną → liczba okazji
- Koledzy, którzy cię nie lubią, **nie podają ci piłki** `[R]`. Relacja 0–100% skaluje liczbę okazji mnożnikiem od ok. 0,5 do 1,25 `[K]`.
- Na początku kariery to najważniejsza relacja `[R]`.

### 9.6. Kolejność liczenia efektywnej umiejętności
`efektywna = clamp( (bazowa + buty + napój + cecha/perk) × forma × wiek × energia , 0 , limit )`
Limit ponad 100 możliwy tylko dzięki butom (premia ma być widoczna gołym okiem).

### 9.7. Buty
Premia do Szybkości/Siły/Techniki na określoną liczbę meczów (sekcja 22). Cechy specjalne:
- **Kontrola** — pewniejsze przyjęcie, większy słodki punkt.
- **Podkręcenie** — możliwość **korygowania toru piłki już po strzale** (dodatkowy ruch palcem w locie zakrzywia lot) `[R]`. To osobna, bardzo satysfakcjonująca mechanika — zaimplementuj ją w silniku jako opcjonalny „aftertouch" skalowany cechą buta.

### 9.8. Warunki
- **Wiatr** znosi piłkę, mocniej przy długim locie i wysokiej piłce `[R]`; pokazany przed akcją.
- Deszcz: szybsza, śliska piłka, trudniejsze przyjęcie `[K]`.
- Gospodarz/gość: głośność i wsparcie trybun, lekka premia formy u siebie `[K]`.
- Ranga meczu: większe wahania relacji i nagród, bardziej nerwowy celownik w finale przy niskim opanowaniu `[K]`.

### 9.9. Rola i status
- Pozycja zmienia miks momentów (sekcja 13.3).
- Rezerwowy gra tylko drugą połowę → połowa okazji, zirytowany trener `[W][R]`.
- **Kapitan** może przed zagraniem **ustawić partnerów na boisku** (wskazać im pozycję/bieg) — tworzy sobie asysty i wolne pole `[W]`.

### 9.10. Wiek i zaniedbanie
- Każda umiejętność ma **zegar zaniku**: nietrenowana przez ok. 7–8 tygodni traci punkt `[W][R]`.
- Po 30. roku życia zegary przyspieszają, rośnie koszt energii meczu, spada regeneracja `[K]`.

### 9.11. Forma i morale — fala nałożona na umiejętności `[WŁ]`
Dwa krótkoterminowe wskaźniki, które **realnie zmieniają grę na boisku** i dają sens „passie" i „kryzysowi":

- **Forma** (−10…+10) — średnia ważona ocen z ostatnich 5 meczów, nowsze liczą się mocniej. Wchodzi do wzoru z 9.6 jako mnożnik efektywnych umiejętności od ok. 0,92 do 1,08 `[K]`: w formie strzałka jest odrobinę dłuższa, słodki punkt większy, celownik stabilniejszy; w dołku odwrotnie.
- **Morale** (0–100) — nastrój zawodnika. Rośnie po golach, zwycięstwach, tytułach Zawodnika Meczu, awansie gwiazdki, dobrej relacji z partnerem i drużyną, nowym kontrakcie, powołaniu. Spada po porażkach, zmarnowanych czystych okazjach, ławce, konfliktach, krytyce w prasie, kontuzji. Wpływa na **opanowanie pod presją** (drżenie celownika i tolerancję błędu w meczach o stawkę, przy karnych i w końcówkach), tempo regeneracji energii i skuteczność treningu `[K]`.
- **Seria**: 3+ mecze z rzędu z golem lub oceną ≥ 8 = „passa" (dodatkowa premia Kibiców i zainteresowania klubów); 3+ słabe mecze = „kryzys" (trener częściej sadza na ławce, prasa pyta o formę). Wyjście z kryzysu jednym wielkim meczem daje skokową nagrodę morale.
- Fala jest **ograniczona i sprawiedliwa**: nigdy nie odbiera kontroli, dobry gest zawsze działa; zmienia margines, nie wynik. Oba wskaźniki widać w centrum kariery, w odprawie i w podsumowaniu meczu, z uzasadnieniem zmian.
- Morale drużyny (osobne, z wyników klubu) lekko zmienia jakość partnerów w akcjach `[K]`.
- Test odbiorczy: ten sam gest przy formie −10 i +10 → mierzalna różnica zasięgu i rozrzutu; przy morale 10 i 90 → inna stabilność celownika przy karnym w finale.

## 10. Od boiska do kariery

### 10.1. Punkty meczowe i ocena
- Każda akcja ma wartość punktową: gol, asysta, **podanie wyceniane długością — powyżej ok. 15 m liczy się jako „dobre"** `[R]`, kluczowe podanie, udany przechwyt, wygrany drybling, strzał celny, strzał obroniony, pudło, strata, zmarnowana czysta sytuacja (ujemne).
- Suma → ocena 1–10 i wybór Zawodnika Meczu.
- **Pierwszy mecz w klubie liczy się podwójnie** dla relacji (pierwsze wrażenie) `[R]`.

### 10.2. Wynik akcji → relacje `[W]`
- **Gole** → **Trener** (i uwaga selekcjonera).
- **Podania i asysty** → **Drużyna**.
- **Stworzone okazje, widowiskowość, zwycięstwa** → **Kibice**.
- Trenera obchodzi twój występ niezależnie od wyniku meczu; kibiców uspokaja tylko wygrywanie `[R]`.
- Samolubny strzał przy lepiej ustawionym partnerze → −Drużyna; strata w prostej sytuacji → −Trener; seria porażek → −Kibice.

### 10.3. Relacje → mecz i kariera
- **Trener** `[W]`: między 55% a 100% nie robi różnicy; **poniżej 50% — ławka**; **poniżej 10% — odsunięcie od składu**; decyduje o opasce, zgodzie na nowy kontrakt, liście transferowej.
- **Drużyna**: liczba okazji (9.5).
- **Kibice**: wartość rynkowa, sponsorzy, zainteresowanie większych klubów.
- **Sponsorzy**: poniżej ok. 1/3 zrywają umowy `[W]`; trzymaj powyżej 60%, by ich nie tracić `[W]`.
- **Partner/partnerka**: poniżej ok. 60% uderza publicznie w trenera i kolegów `[R]`.

### 10.4. Poziom gwiazdy (Star Rating, SR 1–10)
- Pochodna trzech relacji: **Trener + Drużyna + Kibice** `[W]`, podnoszona i obniżana po meczach.
- Wyznacza: **oferty kontraktów** (zależą od SR, a **nie** od poprzedniej umowy `[W]`), zainteresowanie klubów, ceny napojów i sztabu (rosną z SR, płace gonią z opóźnieniem `[W]`), dostępność sponsorów, próg powołań.
- Gracz widzi pasek postępu do następnej gwiazdki i listę „co cię dzieli".

### 10.5. Pod-oceny stylu gry `[W]`
Obok pięciu trenowanych umiejętności gra prowadzi **osiem pasków rosnących wyłącznie z faktycznych zagrań w meczach** (kumulatywnie, nie da się ich kupić ani wytrenować w minigrze):

| Pasek | Co go podnosi |
|---|---|
| Krótkie podania | celne podania do ok. 15 m |
| Długie podania | celne podania powyżej ok. 15 m, przerzuty, prostopadłe |
| Wykończenie | gole i celne strzały z pola karnego |
| Strzały z dystansu | gole i celne strzały spoza pola karnego |
| Gra głową | celne główki, gole i zgrania głową |
| Dośrodkowania | celne wrzutki z gry |
| Stałe fragmenty | wolne, rożne, karne — **krótkie rozegranie stałego fragmentu podbija Krótkie podania, a długa wrzutka lub strzał podbija Stałe fragmenty** `[R]` |
| Drybling | udane minięcia obrońców |

- Każdy pasek ma poziomy z progami; poziom daje **małą, trwałą premię dokładnie w tym typie akcji** (większy słodki punkt przy główce, stabilniejszy celownik z dystansu itd.) `[K]` oraz osiągnięcie.
- Paski pokazują „jakim piłkarzem jesteś" na profilu i w rekordzie kariery; wchodzą do Wyniku Sportowego.
- Błędne zagrania nie cofają paska (inaczej niż relacje) — to zapis doświadczenia.
- Typ zagrania jest rozpoznawany z raportu meczu (długość, miejsce, kontekst), więc `MatchReport` musi nieść te dane dla każdej akcji.

### 10.6. Osobne liczniki rozgrywek `[W]`
Gole, asysty, występy, tytuły Zawodnika Meczu i trofea liczone **osobno** dla: ligi, pucharów krajowych, rozgrywek kontynentalnych i kadry narodowej, w ujęciu meczu, sezonu i kariery. Na tych licznikach opierają się osiągnięcia, nagrody sezonu, statusy u kibiców i ranking.

---

# CZĘŚĆ IV — KARIERA

## 11. Start

1. **Kreator**: imię, nazwisko, narodowość, płeć postaci, wygląd (sekcja 24), pozycja, lepsza noga, numer.
2. Bohater ma **16 lat**, wszystkie umiejętności bardzo niskie, zero pieniędzy, **nie ma klubu** `[WŁ]`.
3. Wybór kraju; kariera rusza w **najniższej klasie rozgrywkowej** tego kraju.
4. **Testy** `[WŁ]`: 5 sesji (po jednej na umiejętność, w formie minigier treningowych — to jednocześnie samouczek sterowania) + **sparing próbny** (krótki mecz, 4–5 momentów). Wynik decyduje o liczbie i jakości ofert:
   - świetny: 3 oferty, w tym klub z czołówki najniższej ligi, lepsza płaca i miejsce w składzie,
   - średni: 2 oferty,
   - słaby: 1 oferta od najsłabszego klubu, start na ławce. **Nigdy zero** — kariera zawsze rusza.
   Każda oferta pokazuje: płacę, premie, rolę (skład/ławka), siłę drużyny, oczekiwania trenera.
5. Pierwszy kontrakt symboliczny: płaca 1 za mecz, premia za gol 0–1, za asystę 0 `[W]`.
6. Poziom trudności: **normalny** i **trudny** (silniejsi rywale, niższe wyceny, szybszy zanik) `[W]`.
7. Kilka slotów kariery `[R]`.

## 12. Pętla tygodnia

Ekran-centrum kariery pokazuje: najbliższy mecz, energię, pięć relacji, SR, pieniądze, zegary zaniku, powiadomienia. Między meczami gracz wydaje **energię** (nie ma osobnej waluty czasu) na:

- trening wybranej umiejętności,
- minigrę relacyjną i aktywności (drużyna, partner, sponsor),
- zakupy, wizytę u fryzjera/tatuażysty,
- odpoczynek (przejście do meczu).

Zdarzenia losowe pojawiają się 0–2 razy na tydzień. Potem odprawa → mecz → podsumowanie → wypłata → zmiany relacji → tabela. Cała pętla: 3–6 minut. Gdy energia jest zbyt niska na pełny mecz, ekran-centrum pokazuje wyraźne ostrzeżenie „Rezerwowy" `[W]`.

Kluczowa technika z NSS do zachowania `[W]`: przy energii 45–60% opłaca się najpierw zrobić trening (zużyć resztę), a dopiero potem wypić napój — ekonomia energii ma mieć takie małe, odkrywalne optymalizacje.

## 13. Mecz w karierze

### 13.1. Przebieg
- Odprawa: rywal i jego trzy oceny, tabela, ranga, pogoda i wiatr, rola bohatera, wybór zaangażowania, założone buty.
- Relacja tekstowa minuta po minucie; bohater wchodzi w kluczowych momentach `[O]`.
- Przerwa: możliwość wypicia napoju `[R]`, zmiana zaangażowania.
- Koniec: podsumowanie (sekcja 13.4).

### 13.2. Typy momentów
Podanie (do nogi, prostopadłe, dośrodkowanie), strzał (z miejsca, z biegu, sam na sam, z dystansu), piłka w ruchu (wolej, uderzenie z pierwszej piłki, główka), przechwyt, drybling, rzut wolny (strzał lub wrzutka), rzut karny, rzut rożny. Seria karnych po remisie w meczach pucharowych.

### 13.3. Miks według pozycji `[K]`
- Napastnik: 55% strzały/wykończenie, 25% podania, 10% główki, 10% reszta.
- Skrzydłowy: 35% dośrodkowania, 25% drybling, 25% strzały, 15% reszta.
- Pomocnik: 50% podania, 20% strzały z dystansu, 20% przechwyty, 10% stałe fragmenty.
- Obrońca: 50% przechwyty i odbiory, 30% podania, 20% główki przy stałych fragmentach.
Zmiana pozycji możliwa na prośbę trenera lub przy transferze.

### 13.4. Podsumowanie meczu
Wynik, ocena, Zawodnik Meczu, statystyki, **zmiany pięciu relacji z uzasadnieniem każdej**, postęp SR, energia, zużycie butów (−1 mecz), zegary zaniku, wypłata (płaca + premie + sponsorzy + opaska), a na końcu ekran wypłaty z wyborem „odbierz / podwój za reklamę" (sekcja 31).

### 13.5. Dyscyplina i zdrowie `[K]`
- Faule w odbiorze → żółte/czerwone kartki → zawieszenia (limit kartek w lidze).
- Kontuzje: lekkie (1–2 tygodnie), średnie (3–6), poważne (do końca sezonu). Ryzyko rośnie przy niskiej energii i wysokim zaangażowaniu. Rehabilitacja zatrzymuje zegary zaniku tylko częściowo.

## 14. Trening `[W]`

- Pięć minigier, po jednej na umiejętność, **na tej samej fizyce i sterowaniu co mecz**:
  - **Szybkość** — przeprowadź piłkę slalomem między pachołkami, nie dotykając ich; wyżej dochodzi limit czasu.
  - **Siła** — strzel bramkarzowi; pudło lub obrona = błąd.
  - **Technika** — zagraj piłkę między dwa słupki; słupek lub obok = błąd.
  - **Wizja** — traf piłką w stojącą na boisku figurę/cel.
  - **Rzuty wolne** — wolny nad murem w wyznaczoną strefę bramki `[K]`.
  - Na wyższych poziomach: wiatr, ruchome cele, mniejsze bramki, większe odległości, limit czasu.
  - **Wiatr działa także w treningu** `[W]`: od pewnego poziomu pojawia się w ćwiczeniach Siły, Techniki, Wizji i Rzutów wolnych, a limit czasu w Szybkości. Cały katalog zależności z boiska (wiatr, energia, buty, forma) obowiązuje w module treningowym tak samo jak w meczu.
- Sesja = **3 próby**. Wynik 1–3 gwiazdki zależnie od liczby błędów; **3 błędy = brak przyrostu**. Przyrost zależy od tego, w której próbie się udało (np. dojście do progu 60 wymaga sukcesu w pierwszej próbie) `[R]`.
- Koszt energii stały, niezależny od liczby wykorzystanych prób (ok. 40% paska na początku) `[R]`.
- Trudność rośnie z poziomem: do połowy paska łatwo, potem minigry stają się naprawdę wymagające `[R]` — ale uczciwie: zawsze wykonalne dobrym gestem.
- **Zegar zaniku**: udany trening resetuje zegar tej umiejętności; **nieudany nie resetuje**; napój z premią umiejętności resetuje `[W]`.
- Darmowe ćwiczenia bez przyrostu i kosztu (także do przetestowania butów przed zakupem `[W]`).

## 15. Energia i napoje `[W]`

- Pasek 0–100%. Regeneracja po meczu i między tygodniami; trener personalny ją przyspiesza.
- **Uczciwość ponad NSS:** sam odpoczynek wystarcza do normalnej gry co mecz. Napoje przyspieszają i dają premie, nie odblokowują. (Energia w NSS to najczęstsza skarga graczy — „ustawiona ekonomia", „powinna odnawiać się z czasem" `[R]`.)
- Napoje za walutę gry; cena rośnie z SR:

| Napój | Efekt | Cena |
|---|---|---|
| Klasyczny | energia | 3×SR − 1 (SR1 = 2, SR2 = 5) |
| Umiejętności | energia + premia umiejętności, reset zegara | 5×SR − 1 |
| Urok | energia + premia relacji | 5×SR − 1 |
| Złoty | energia + obie premie | 7×SR − 1 |
| Błyskawica | energia + potrójna premia umiejętności i relacji | najdroższy; pakiet ×4 |

- Zapas w ekwipunku; użycie przed meczem, **w przerwie**, przed treningiem.
- Opłaca się kupować zapas tuż przed awansem na kolejną gwiazdkę `[R]` — zachowaj tę odkrywalną strategię.
- Darmowy napój za dobrowolną reklamę `[W]` (drugi i ostatni punkt reklamowy w grze).

## 16. Relacje `[O][W][R]`

Pięć pasków 0–100%: **Trener, Drużyna, Kibice, Partner/Partnerka, Sponsorzy**. Po powołaniu osobno: **Selekcjoner, Drużyna narodowa, Kibice kadry**.

- **Minigra relacyjna** — w NSS „pary" (memory) `[R]`: dobry wynik podnosi wybraną relację, kosztuje sporo energii. Zaprojektuj własną, ładną minigrę o tej samej funkcji (pamięć/refleks, 30–45 sekund), z wyborem relacji, na którą idzie nagroda.
- **Aktywności**: wyjście z drużyną (+Drużyna, −energia, ryzyko gniewu trenera przed meczem), dodatkowy trening u trenera (+Trener, −energia), spotkanie z kibicami (+Kibice), wydarzenie sponsora (+Sponsorzy, pieniądze, −energia).
- **Partner/partnerka**: pojawia się, gdy poziom stylu życia przekroczy próg `[R]`. Randki: drinki, weekendowy wyjazd, kwiaty — co kilka tygodni `[R]`. Zaniedbany partner krytykuje w prasie trenera i kolegów; przy relacji bliskiej zera odchodzi. Daje premię do regeneracji i morale `[K]`. W pełni opcjonalny — brak związku nie karze sportowo. Wersja męska i żeńska. W NSS związek jest w praktyce **drenem energii i pieniędzy w dylematach** (społeczność wręcz radzi go unikać) `[W]` — u nas ma kosztować czas i pieniądze, ale dawać realną korzyść (regeneracja, morale), żeby był wyborem, a nie pułapką.
- **Wywiady = krótka minigra/wybór** `[W]`: udany daje premię do relacji, nieudany karę, „zerowy" nic nie zmienia.
- Każda zmiana ma uzasadnienie: „−6 Drużyna: strzał z ostrego kąta przy wolnym partnerze, 67'".

## 17. Kontrakty `[W]`

- Kontrakt = **płaca za mecz – premia za gol – premia za asystę** (np. 2-1-0), plus premie za zwycięstwo, czyste konto (obrońca), trofea `[K]`, długość w sezonach.
- Po awansie na wyższą gwiazdkę, przy dobrej relacji z trenerem, można poprosić o nową umowę. Jeśli trener nie jest gotów: relacja lekko spada, ale **mówi, czego oczekuje** `[R]`.
- **Negocjacje = minigra ryzyka**. W NSS „wyżej–niżej", maks. 4 trafienia, można przerwać i zabrać dotychczasowy wynik:
  - 2 trafienia: +1 płaca,
  - 3 trafienia: +1 płaca, +1 premia za gol,
  - 4 trafienia: +2 płaca, +1 gol, +1 asysta.
  - Porażka: **−20% Trener**, możliwe zerwanie rozmów, **nawet utrata opaski kapitana**.
  Zaprojektuj własną minigrę „pchnij szczęście" o tej samej strukturze ryzyka — nie kopię karcianą.
- Agent podnosi wszystkie składniki procentowo (sekcja 23).
- Start kariery to umowa typu 1-1-0 lub 2-1-0 (premia za asystę **zero**) `[W]` — dlatego pierwsza renegocjacja ma sens głównie po to, by zdobyć premię za asystę; później ryzyko rzadko się opłaca. Zachowaj ten dylemat.
- **Mikro-premie od trenera za kamienie milowe** `[R]`: drobna wypłata co 10 goli w klubie (oraz za inne progi `[K]`: asysty, serie bez porażki).

## 18. Transfery i kluby

- Okna transferowe: letnie i zimowe. Oferty przychodzą losowo, częściej przy dobrej formie, wysokich Kibicach, SR i aktywnych sponsorach `[W]`.
- Każda oferta: klub, liga, siła drużyny, rola, kontrakt, opłata za podpis (przez agenta), reakcja kibiców obecnego klubu.
- **Pułapka zbyt wczesnego awansu**: trudność w wyższych ligach rośnie szybciej niż umiejętności `[R]` — pokaż graczowi prognozę trudności.
- Wartość rynkowa rośnie z formą, SR, tytułami Zawodnika Meczu, trofeami i sponsorami `[R]`.
- Klub może wystawić bohatera na listę, wypożyczyć, nie przedłużyć umowy; bohater może prosić o transfer (−Kibice, −Trener) `[K]`.
- **Przywiązanie klubowe** `[W]`: progi **100 / 250 / 500 meczów** w jednym klubie awansują bohatera w hierarchii kibiców (ulubieniec → ikona → legenda klubu); każdy próg daje stałą premię Kibiców, odporność tej relacji na słabsze mecze, osiągnięcie i punkty rankingu. Transfer zeruje status w starym klubie (zostaje w rekordzie kariery).

## 19. Świat rozgrywek `[W]`

- Wiele krajów na wszystkich kontynentach; każdy z piramidą 1–4 klas. **Awanse, spadki, baraże** (np. 3 ostatnie spadają, 2 pierwsze awansują + zwycięzca baraży).
- Puchary krajowe (główny + ligowy), **trzy poziomy pucharów kontynentalnych** (faza grupowa + pucharowa; kwalifikacja przez miejsce w lidze i krajowy współczynnik).
- Reprezentacje: eliminacje, mistrzostwa kontynentów, **mistrzostwa świata** (32 drużyny, grupy + faza pucharowa). Są kraje grywalne tylko w kadrze (bez ligi).
- Wszystkie ligi symulowane co kolejkę (tabela, strzelcy, forma klubów). Kluby mają siłę, budżet, reputację, barwy, stadion — i zmieniają się między sezonami.
- Nazwy fikcyjne, generowane; struktura danych gotowa na coroczną aktualizację i edytor.

## 20. Reprezentacja i kapitan

- Powołanie: gole, forma, SR, sponsorzy podnoszą reputację u selekcjonera `[W]`.
- Mecze kadry wpadają w kalendarz i zużywają energię (konflikt klub–kadra).
- **Opaska kapitana** (klub i kadra osobno): stała wypłata co mecz + **ustawianie partnerów na boisku** `[W]`; można ją stracić po nieudanej negocjacji lub spadku relacji z trenerem.
- Wykonawca stałych fragmentów: zależny od umiejętności Rzuty wolne i statusu.

## 21. Sezon i nagrody

- Koniec sezonu: mistrzostwo/awans/spadek, premie, przegląd statystyk, zmiany w klubach, okno transferowe, starzenie.
- Nagrody `[W]`: młody zawodnik roku, zawodnik roku klubu, klasy rozgrywkowej, ligi, **świata**; król strzelców, najlepszy asystent, jedenastka sezonu `[K]`.
- Cele sezonu od trenera (np. liczba goli, miejsce w tabeli) z premią `[K]`.

---

# CZĘŚĆ V — SKLEP, STYL ŻYCIA, WYGLĄD

## 22. Buty `[W]`

Premia do Szybkość / Siła / Technika, trwałość w meczach; po zużyciu premia znika. Własne nazwy, marki i projekty; buty widoczne na zawodniku.

| Poziom | Sz | Si | Te | Mecze | Cecha |
|---|---|---|---|---|---|
| 1 | +5 | +5 | +5 | 5 | — |
| 2 | +10 | +5 | +10 | 7 | — |
| 3 | +15 | +20 | +20 | 15 | — |
| 4 | +20 | +20 | +15 | 15 | — |
| 5 | +25 | +25 | +25 | 25 | — |
| Super A | +20 | +20 | +20 | 30 | Kontrola |
| Super B | +30 | +30 | +30 | 45 | Podkręcenie |
| Super C | +40 | +40 | +40 | 100 | Kontrola |
| Super D | +40 | +40 | +40 | 150 | Kontrola + Podkręcenie |

- Punkt odniesienia cenowego: najlepsze zwykłe buty ok. 70 jednostek `[R]`; ceny rosną z SR `[K]`.
- Buty potrafią zastąpić sporą część treningu `[R]` — to celowe: gracz wybiera między inwestycją w trening a w sprzęt.
- W NSS najlepsze buty były za prawdziwe pieniądze (częsta skarga `[R]`) — **u nas wszystko da się zdobyć grą**.
- Dodatki `[K]`: ochraniacze (mniejsze ryzyko kontuzji), opaska/taśmy (kosmetyka).

## 23. Sztab `[W]`

| Poziom | Długość | Agent | Trener personalny |
|---|---|---|---|
| Amator | 50 meczów | +10% płaca, premia za gol, premia za asystę, sponsoring; opłata za podpis 1× płaca | +15% regeneracji po meczu, −15% kosztu energii treningu |
| Pro | 100 | +20%, podpis 2× | 20% / 20% |
| Ekspert | 150 | +30%, podpis 3× | 25% / 25% |

- Premia agenta **zaokrąglana w górę** (minimum +1) — opłaca się nawet przy groszowej płacy `[W]`.
- Trener personalny **ostrzega, zanim umiejętność straci punkt** `[W]`.
- Ceny rosną z SR (Amator ok. 30 na SR1 → 75 na SR10 `[W]`). W NSS wyższe poziomy były za realne pieniądze — u nas za walutę gry.

## 24. Styl życia `[W]`

Zakupy podnoszą **poziom stylu życia**. Trzy kategorie, ceny startowe z NSS, własne nazwy i grafiki:

- **Rzeczy osobiste** (5–150): tatuaż (5; jedyny przedmiot, który się nie zużywa), telefon (10), konsola (15), odtwarzacz muzyki (20), garnitur od projektanta, laptop, szafa grająca, srebrny łańcuch (65), złoty sygnet (70), spinki/kolczyki (75), zegarek (80), antyczne meble (100), obraz (150) i inne.
- **Pojazdy** (10–1000): rower (10) → skuter → motocykl → auta kolejnych klas → auto sportowe (110) → pojazd futurystyczny (120) → ciężarówka (130) → limuzyna (140) → helikopter (150) → jacht (175) → prywatny odrzutowiec (200) → czołg (250) → bolid (500) → myśliwiec (1000).
- **Nieruchomości** (25–5000): kawalerka (25) → bungalow (50) → dom (75) → … → willa wakacyjna (300) → … → rezydencja (800) → winnica (900) → zamek (1000) → hotel (1250) → prywatna wyspa (1500) → centrum handlowe (2500) → wieżowiec (5000).

Skutki:
- przedmioty osobiste **zużywają się** i z czasem tracą wartość stylu (trzeba odnawiać),
- wysoki styl przyciąga i utrzymuje partnera/partnerkę `[R]`,
- wpływa na oferty sponsorów i nagłówki prasowe `[K]`,
- lepszy dom = lekka premia regeneracji (bez kumulacji z liczbą domów) `[K]`,
- osiągnięcia „kup wszystkie pojazdy / nieruchomości" `[W]`,
- osobny Wynik Kolekcji w rankingu (sekcja 29).
- **Naprawa zamiast zakupu** `[R]`: zużyty przedmiot można naprawić taniej niż kupić nowy.
- **Pętla „posiadane przedmioty ↔ dylematy"** `[R]`: zdarzenia towarzyskie sprawdzają, co bohater ma. Zaproszenie od kolegów (wspólne granie, wyjazd autem, impreza w domu) da się przyjąć tylko, gdy odpowiedni przedmiot jest sprawny; jeśli jest zużyty — wybór: napraw, kup nowy albo odmów (−Drużyna). Każdy przedmiot stylu życia ma być powiązany z co najmniej jednym zdarzeniem.
- **Ubrania i koszulki** `[W]` jako osobna kolekcja (stroje codzienne, koszulki klubów, w których grałeś, koszulki kadry) z progiem „komplet".
- **Progi gotówki w banku** `[W]` jako osiągnięcia (np. 1 000 / 10 000 / 100 000).
- Licznik **„100% stylu życia"**: komplet ubrań, przedmiotów, pojazdów i nieruchomości.
Wskazówka balansu z NSS: większość stylu życia to cel na późną karierę `[R]`.

## 25. Wygląd zawodnika

Kreator i późniejsze zmiany: karnacja, twarz, fryzura, kolor włosów, zarost, tatuaże (kilka miejsc), płeć postaci, numer, sposób noszenia stroju. Usługi: fryzjer, tatuażysta. Strój zmienia się po transferze; buty i dodatki widać w meczu, profilu i powtórkach. Wygląd nie daje przewagi sportowej.

## 26. Sponsorzy `[W]`

- Kategorie: buty, napój sportowy, odzież sportowa, odzież codzienna, żywność, kosmetyki, zegarki, elektronika, biżuteria, samochody — po jednym sponsorze na kategorię.
- Oferty losowe; częstsze przy dobrej formie, wysokich Kibicach, publicznych występach.
- Wypłata co mecz; agent ją podnosi.
- **Łatwiej stracić niż zdobyć**: słabe wyniki i niska relacja kończą umowę.
- Sponsoring podnosi wartość transferową i reputację u selekcjonera.
- Obowiązki: sesje i wydarzenia (energia za pieniądze i relację).

---

# CZĘŚĆ VI — ZDARZENIA I NARRACJA

## 27. Silnik zdarzeń `[O][R]`

Zdarzenia z wagami zależnymi od stanu kariery (wiek, SR, relacje, pieniądze, forma, okno transferowe). Każde ma 2–3 wybory, **zawsze coś zmienia** i nigdy nie powtarza się zbyt często. Na start minimum 100 zdarzeń w danych, w kategoriach:

- **Wywiady pomeczowe i konferencje**: skromnie / arogancko / wymijająco; pytania o trenera, kolegów, transfer, kadrę.
- **Prasa**: nagłówki o formie, plotki transferowe, zdjęcia z nocnego wyjścia, ranking talentów.
- **Koledzy**: zaproszenie na miasto przed meczem, prośba o pożyczkę (oddadzą albo nie), konflikt w szatni, zakład o to, kto strzeli więcej (bez pieniędzy — o prestiż), urodziny, nowy zawodnik na twojej pozycji.
- **Trener**: dodatkowy trening, prośba o grę na innej pozycji, kara za spóźnienie, rozmowa o roli, rotacja składu.
- **Partner/partnerka**: prezenty, wyjazd, zazdrość, wypowiedź do prasy, wspólne zamieszkanie.
- **Sponsorzy**: sesja zdjęciowa, gala, klauzula wizerunkowa po skandalu.
- **Kibice**: autografy, akcja charytatywna, transparent, gwizdy po transferze do rywala.
- **Łapówki i ustawianie meczów** `[O]`: duża jednorazowa kwota za słaby występ. Wybory: odmów / przyjmij / zgłoś. Przyjęcie = realne ryzyko wykrycia → zawieszenie, zerwane umowy, załamanie relacji, plama w rekordzie kariery.
- **Zdrowie**: drobny uraz, przeziębienie, propozycja gry mimo bólu.
- **Zdarzenia „gwarantowanej straty"**: trzeba wybrać, którą relację poświęcić `[R]`.
- **Kamienie milowe**: 18. urodziny, setny mecz, pierwszy gol w kadrze, pożegnanie z klubem.

Format danych: warunki wystąpienia, waga, tekst (PL/EN), wybory, skutki natychmiastowe, skutki odroczone, flagi.

---

# CZĘŚĆ VII — OSIĄGNIĘCIA, STARZENIE, EMERYTURA, RANKING

## 28. Osiągnięcia `[W]`

NSS ma ok. 107. Zaimplementuj co najmniej tyle, z własnymi nazwami i ikonami:

- **Początki**: pierwszy kontrakt, pierwszy gol, pierwsza asysta, pierwszy transfer.
- **Mecz**: hat-trick, podwójny hat-trick, 10 podań w meczu, maksymalna ocena, maksymalna ocena 5 razy z rzędu.
- **Zawodnik Meczu**: 1 / 10 / 25 / 50 tytułów, 20 w jednym sezonie.
- **Sezon**: progi goli i asyst w sezonie klubowym.
- **Kariera**: 50 / 100 / 250 / 500 goli, progi asyst i podań, 250 / 500 / 1000 występów (klub + kadra).
- **Trofea**: mistrzostwo, puchar krajowy, puchar kontynentalny, **potrójna korona**, awans, mistrzostwo kontynentu i świata.
- **Nagrody indywidualne**: młody zawodnik roku, zawodnik roku klubu / klasy / ligi / świata, zawodnik roku świata ×3.
- **Lojalność**: lata i liczba meczów w jednym klubie.
- **Kapitan**: opaska w klubie, w kadrze, mistrzostwo jako kapitan, mundial jako kapitan.
- **Kadra**: powołanie, pierwszy gol, progi goli i zwycięstw.
- **Relacje**: 100% z trenerem, drużyną, kibicami, partnerem, sponsorami.
- **Umiejętności**: maksimum każdej z pięciu, maksimum wszystkich.
- **Styl życia**: pierwszy zakup, komplet pojazdów, komplet nieruchomości, komplet sponsorów.
- **Poziom gwiazdy**: każda gwiazdka 2–10.
- **Epizody boiskowe** `[W]`: gol bezpośrednio z rzutu rożnego, zwycięski gol w ostatniej minucie, liczba obić słupka/poprzeczki w jednym meczu i w karierze, progi udanych dryblingów, progi podań i asyst w jednym meczu.
- **Kapitan i wiek**: opaska w klubie lub kadrze w wieku ≤ 18 lat.
- **Drużynowe**: sezon bez porażki, komplet zwycięstw w lidze, mistrzostwo z 3 różnymi klubami, cała kariera w jednym klubie (zero transferów).
- **Osobno dla rozgrywek**: progi goli/asyst/występów w lidze, pucharach krajowych, rozgrywkach kontynentalnych i kadrze (sekcja 10.6).
- **Pod-oceny**: każdy poziom każdego z ośmiu pasków stylu gry (sekcja 10.5).
- **Przywiązanie**: 100 / 250 / 500 meczów w jednym klubie.
- **Kolekcja**: komplet ubrań/koszulek, 100% stylu życia, progi gotówki.
- Osiągnięć hazardowych z NSS (ruletka, blackjack, automaty, konie) **nie przenosimy**.

Każde osiągnięcie daje punkty do rankingu (sportowe do Wyniku Sportowego, pozostałe do Kolekcji) i drobną nagrodę.

## 29. Starzenie i emerytura

- Kariera biegnie od 16 lat. Szczyt fizyczny ok. 24–29 `[K]`. Po 30.: szybszy zanik Szybkości i Siły, wolniejsza regeneracja, wyższy koszt energii; Wizja i Technika trzymają się dłużej.
- Emerytura z własnej woli w dowolnym momencie po sezonie albo gdy żaden klub nie złoży oferty `[K]`. Nie narzucaj sztywnego wieku bez powodu — niech wymusza ją spadek możliwości.
- **Pożegnanie**: mecz pożegnalny, podsumowanie kariery (kluby, statystyki, trofea, rekordy, najlepsze gole), zamrożony **Rekord Kariery** `[O]`.

## 30. Ranking globalny `[WŁ]` — tego NSS nie ma

Dwa osobne wyniki:

**Wynik Sportowy (Legacy)** — jedyny, który decyduje o głównej tablicy:
- gole, asysty, występy, średnia ocen, tytuły Zawodnika Meczu,
- trofea ważone rangą rozgrywek i poziomem ligi,
- nagrody indywidualne, osiągnięcia sportowe, rekordy,
- kadra: występy, gole, turnieje,
- szczytowy poziom umiejętności i SR,
- pod-oceny stylu gry, statusy przywiązania klubowego, liczniki osobno dla ligi, pucharów, rozgrywek kontynentalnych i kadry,
- mnożnik trudności; kara za udowodnioną korupcję.

**Wynik Kolekcji i Stylu** — osobna tablica:
- buty, przedmioty, pojazdy, nieruchomości, sponsorzy, osiągnięcia pozasportowe, majątek.

Zasady:
- Zakupy nie mogą wynieść nikogo na szczyt głównej tablicy.
- Wynik rośnie przez całą karierę i jest widoczny na żywo („jesteś 1 482. na świecie wśród napastników").
- Po emeryturze rekord zostaje na stałe; gracz może mieć wiele karier w tablicy.
- Tablice: świat, kraj, liga startowa, pozycja, sezon rankingowy, wszech czasów, znajomi, emeryci.
- **Odporność na oszustwa**: wynik liczony z dziennika zdarzeń i raportów meczowych, deterministyczna weryfikacja wyrywkowa (ziarno + gesty), limity wiarygodności, podpisane zapisy, walidacja po stronie serwera. Na start Game Center; architektura gotowa na własny backend.

---

# CZĘŚĆ VIII — EKONOMIA I MONETYZACJA

## 31. Pieniądze

- Jedna waluta miękka. Źródła: płaca za mecz, premie za gol/asystę/zwycięstwo, sponsorzy, opaska, opłata za podpis, nagrody sezonu i osiągnięć.
- Wydatki: napoje, buty, sztab, styl życia, wygląd, aktywności relacyjne, prezenty, kary.
- Skala z NSS `[W]`: płaca zbliżona do numeru gwiazdki, ceny napojów rosną szybciej niż płaca → presja w środku kariery. Zachowaj napięcie, usuń ścianę.

## 32. Reklamy `[WŁ]`

- **Po każdym meczu ekran wypłaty:** „Odbierz X" albo „Podwój do 2X — obejrzyj reklamę". Odmowa nigdy niczego nie zabiera, przyciski równej wielkości, bez odliczania i bez sztucznej presji.
- Drugi punkt: darmowy napój za reklamę (z limitem dziennym).
- **Żadnych innych reklam.** Zero banerów, przerywników, wyskakujących ofert. (Natarczywe reklamy to dziś główna skarga na NSS `[R]`.)
- Dostawca reklam nagradzanych za interfejsem-adapterem; nagroda tylko po potwierdzeniu przez SDK; brak sieci = przycisk nieaktywny, gra działa dalej. Zgody prywatności i śledzenia zgodne z wymogami Apple.
- Gra musi być w pełni przechodzalna bez jednej reklamy.

## 33. Balans na botach

Zbuduj symulator karier bez renderowania: boty o trzech poziomach „umiejętności palca" × z reklamami/bez × normalny/trudny, po 20 sezonów, setki przebiegów. Raportuj: krzywe majątku, energii, umiejętności, SR, wieku wejścia do najwyższej ligi, liczby okazji na mecz, rozkład ocen, odsetek karier zakończonych w każdej klasie rozgrywkowej. Poprawiaj stałe, aż:
- słaby gracz dochodzi do środka piramidy, dobry do szczytu, świetny do nagród światowych,
- nikt nie utyka z powodu energii lub pieniędzy,
- żadna strategia nie dominuje (same buty, sam trening, sam work rate).

---

# CZĘŚĆ IX — TECHNIKA I INTERFEJS

## 34. Architektura

- Stan kariery jako jeden wersjonowany, serializowalny obiekt + dziennik zdarzeń; migracje między wersjami; autozapis po każdej decyzji; odporność na ubicie aplikacji; kilka slotów.
- Deterministyczna symulacja z ziarnem (ligi, zdarzenia, oferty).
- Warstwy: dane → reguły (czyste funkcje) → stan → prezentacja. Reguły testowalne bez UI.
- Cała treść (przedmioty, buty, zdarzenia, ligi, osiągnięcia, stałe balansu, teksty) w plikach danych.
- Lokalizacja od pierwszego dnia: polski i angielski.
- **iOS first**: iPhone i iPad, bezpieczne obszary, 60 kl./s, mała paczka, pełna gra offline (ranking i reklamy tylko online). Zdecyduj po audycie repo, czy pakujesz obecną technologię w natywną powłokę, czy migrujesz — uzasadnij pomiarem, nie modą.
- Zapis w chmurze i synchronizacja urządzeń jako opcja architektoniczna.

## 35. Interfejs

- Własny język wizualny, zero podobieństwa do NSS.
- **Ekran-centrum** kariery: wszystko o jedno dotknięcie.
- Lista ekranów: kreator, testy, oferty, centrum, kalendarz, odprawa, mecz, podsumowanie, wypłata, trening (wybór + 5 minigier), relacje, sklep (buty, napoje, sztab, styl życia, wygląd), ekwipunek, profil zawodnika, kontrakt i negocjacje, transfery, tabele i terminarze, kadra, zdarzenie, osiągnięcia, ranking, podsumowanie sezonu, emerytura i rekord kariery, ustawienia.
- Każda liczba ma podpowiedź „co to zmienia". Każda zmiana animuje się z uzasadnieniem.
- Samouczek wpleciony w testy — bez ścian tekstu.
- Dostępność: kontrast, wielkość tekstu, tryb dla daltonistów, haptyka, obsługa jedną ręką.
- Dźwięk: reakcje trybun zależne od rangi meczu, sygnały relacji i awansów.

---

# CZĘŚĆ X — WYKONANIE

## 36. Kolejność prac

1. Audyt repo, kontrakt `MatchSetup`/`MatchReport`, cała macierz zależności (sekcje 8–10) z testami i ekranem suwaków.
2. Model danych kariery, zapis, kalendarz, generator świata, symulacja lig.
3. Kreator, testy, oferty, pierwszy kontrakt, pętla tygodnia, podsumowanie meczu.
4. Trening (5 minigier), energia, napoje, zegary zaniku.
5. Relacje, minigra relacyjna, punkty meczowe, poziom gwiazdy.
6. Sklep: buty (z „aftertouch"), sztab, styl życia, wygląd.
7. Kontrakty, negocjacje, transfery, awanse/spadki, puchary.
8. Zdarzenia, wywiady, prasa, łapówki.
9. Sponsorzy.
10. Reprezentacja, kapitan (ustawianie partnerów), nagrody sezonu, osiągnięcia.
11. Starzenie, kontuzje, emerytura, rekord kariery, ranking.
12. Ekran wypłaty z reklamą nagradzaną, symulator botów, balans.
13. Szlif UI, dźwięk, lokalizacja, pakiet iOS.

Po każdym etapie gra jest uruchamialna od startu kariery do najdalszego gotowego punktu.

## 37. Testy odbiorcze

- **A. Strzałka.** Ten sam gest, Siła 10 vs 90 → mierzalnie inna maksymalna długość strzałki i zasięg.
- **B. Rywal.** Ta sama sytuacja i gest przeciw najsłabszej i najsilniejszej drużynie → inny czas dojścia obrońcy i inna skuteczność bramkarza na 1000 powtórzeń.
- **C. Energia.** 100% vs 20% → krótsza strzałka, mniejsza rotacja, wolniejszy dobieg.
- **D. Technika.** Ten sam punkt uderzenia → inna krzywizna lotu.
- **E. Wizja.** 10 vs 90 → inna liczba podświetlonych partnerów w tej samej sytuacji.
- **F. Rzuty wolne.** 10 vs 90 → inna liczba stałych fragmentów na sezon.
- **G. Buty.** Założenie zmienia efektywne umiejętności; po N meczach premia znika; „Podkręcenie" pozwala zakrzywić lot po strzale.
- **H. Relacja z drużyną.** 10% vs 90% → istotnie inna liczba okazji.
- **I. Trener.** <50% = ławka, <10% = poza składem.
- **J. Gol/podanie/okazja** zmieniają właściwą relację, z uzasadnieniem.
- **K. Zanik.** Nietrenowana umiejętność traci punkt; trening resetuje zegar, nieudany — nie.
- **L. Napoje.** Ceny zgodne ze wzorem dla każdego SR.
- **M. Negocjacje.** Każdy wynik minigry daje opisane skutki; porażka −20% Trener.
- **N. Kapitan.** Ustawienie partnera zmienia jego pozycję w akcji.
- **O. Zapis.** Ubicie aplikacji w dowolnym momencie nie duplikuje ani nie gubi nagrody.
- **P. Kariera bota.** 20 sezonów od testów do emerytury bez awarii, z raportem.
- **Q. Bez reklam.** Bot bez reklam dochodzi do najwyższej ligi.
- **R. Ranking.** Maksymalne zakupy bez osiągnięć sportowych nie dają wysokiego Wyniku Sportowego.
- **T. Forma i morale.** Skrajne wartości dają mierzalnie inny zasięg, rozrzut i stabilność celownika; passa i kryzys uruchamiają opisane skutki.
- **U. Pod-oceny.** Krótkie rozegranie wolnego podnosi Krótkie podania, wrzutka z wolnego — Stałe fragmenty; podanie 10 m i 25 m trafiają do różnych pasków.
- **V. Ostry kąt.** Z tej samej pozycji przy linii końcowej wycofanie do partnera daje istotnie wyższą szansę gola niż strzał.
- **W. Save-scumming.** Ubicie aplikacji w 89. minucie finału i ponowne uruchomienie wraca do tego samego meczu z tym samym stanem.
- **X. Przedmiot i dylemat.** To samo zdarzenie daje inne wybory przy sprawnym, zużytym i brakującym przedmiocie.
- **S. Brak hazardu.** W danych i kodzie nie istnieje żadna mechanika stawek.

## 38. Zasady niepodlegające dyskusji

- Nie psuj i nie przepisuj działającego gameplayu.
- Nie buduj ekranu, zanim zależność pod spodem działa i ma test.
- Żadnych martwych statystyk i przedmiotów bez skutku.
- Żadnych prawdziwych nazw. Żadnych zasobów NSS. Żadnego podobieństwa interfejsu.
- Żadnego kasyna, hazardu, wyścigów.
- Żadnych płatnych blokad postępu. Żadnych wymuszonych reklam.
- Nie zgłaszaj sukcesu bez uruchomienia testów. Raportuj uczciwie, co nie działa.
- Gdy źródła NSS się różnią lub milczą (`[K]`), podejmij decyzję, zapisz ją w dzienniku decyzji i skalibruj na botach.

## 39. Pierwsze działanie

Przeczytaj repozytorium. Wypisz parametry, które mecz już przyjmuje. Zaimplementuj `MatchSetup`/`MatchReport`, mapowanie pięciu umiejętności na atrybuty silnika, ekran suwaków i testy A–F. Potem idź kolejnością z sekcji 36 bez zatrzymywania. Na koniec każdego etapu krótki raport: co działa, co nie, co dalej.

**ZBUDUJ. PRZETESTUJ. ZAGRAJ. POPRAW. POWTÓRZ.**
