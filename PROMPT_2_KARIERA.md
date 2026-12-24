# PROMPT 2 — WSZYSTKO WOKÓŁ BOISKA
## Kariera, zależności, ekonomia, życie zawodnika, świat rozgrywek

> Wklej całość do agenta. Prompt 1 (gameplay) jest wykonany i zaakceptowany. Ten dokument jest kompletną specyfikacją reszty gry.

---

# CZĘŚĆ I — ZASADY

## 0. Rola i tryb pracy

Jesteś dyrektorem gry, głównym projektantem systemów, inżynierem ekonomii, programistą, projektantem interfejsu i szefem QA w jednej osobie. Pracujesz autonomicznie: audyt → decyzja → implementacja → test → poprawka → następny system.

- Nie kończysz na planie ani dokumencie: każdy etap kończy się grywalną wersją.
- Nie pytasz o zgodę przy decyzjach technicznych wewnątrz etapu — ale **zatrzymujesz się na każdej bramce akceptacji** (sekcja 36).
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
- **Globalny ranking kariery jest ODŁOŻONY** — nie buduj go teraz (sekcja 30). Buduj lokalny Rekord Kariery.
- **Klasyfikacje strzelców i asystentów** w każdej lidze i na świecie — obowiązkowe (sekcja 21a). W NSS tego brakowało.
- **Zdarzeń i osiągnięć ma być bardzo dużo** — pełne katalogi w Załącznikach A i B są częścią specyfikacji.
- Nazwy klubów, lig i rozgrywek pozostają fikcyjne.
- Jedyne reklamy: dobrowolne, nagradzane. Po każdym meczu wybór „odbierz" albo „podwój za reklamę".
- Premiera na iOS.
- **Własny silnik**: wszystko piszemy sami, bez gotowych silników gier i cudzych bibliotek (sekcja 34).

## 4a. Świadome odejścia od NSS — nie kopiujemy jego wad

Zachowujemy **systemy i zależności**, ale nie liczby 1:1 i nie błędy projektowe. Tam, gdzie niżej w dokumencie pada wartość z NSS, traktuj ją jako tło, a obowiązuje ta tabela.

| Wada NSS | Nasze rozwiązanie |
|---|---|
| Energia jako ściana: bez płatnych napojów nie da się grać co mecz | Energia odnawia się sama do poziomu pozwalającego grać każdy mecz; napoje to taktyczne wzmocnienie |
| Ceny napojów rosną szybciej niż płaca | Własna krzywa cen związana z płacą: napój podstawowy zawsze ≈ 30–40% wypłaty za mecz |
| Buty +40 zastępują trening, najlepsze za realne pieniądze | Buty dają najwyżej +12 i mają **specjalizacje z kompromisem**; wszystko za walutę gry |
| Trener: 55–100% bez różnicy, potem nagła ławka | Płynna skala: każda strefa relacji coś daje lub zabiera |
| Negocjacje to ślepe „wyżej–niżej" | Minigra oparta na argumentach z prawdziwych statystyk bohatera |
| Porażka w negocjacjach może zabrać opaskę | Opaska zależy tylko od relacji, stażu i formy |
| Trzy błędy w treningu = stracona cała energia | Zawsze częściowy postęp; perfekcja daje premię |
| Zanik umiejętności karze za przerwę i kontuzję | Zanik ma podłogę (80% szczytu) i jest wstrzymany w czasie kontuzji |
| Partnerka jako dren i pułapka | Związek w pełni opcjonalny, kosztuje czas, daje realne korzyści; nowoczesny, bez stereotypów |
| Zdarzenia „gwarantowanej straty" | Każde zdarzenie ma co najmniej jedną opcję z sensownym zyskiem; kompromisy zamiast kar |
| Celowe oblewanie wywiadu jako exploit | Wywiad to wybór postawy z przewidywalnymi skutkami, bez opcji „zero" |
| Bramkarz „na szynach" | Bramkarz ustawia się na dwusiecznej kąta; liczy się piłkarska logika |
| Poziom gwiazdy rośnie nieczytelnie | Jawny wzór, pasek postępu i lista brakujących warunków |
| Styl życia to puste trofea | Każdy przedmiot ma mały, konkretny efekt i powiązane zdarzenia |
| Kasyno i stajnia jako główny ujście pieniędzy | Nowe ujścia: zaplecze treningowe, fundacja, inwestycje w klub z młodości (sekcja 31) |
| Statystyki bez kontekstu ligi | Tabele strzelców i asystentów ligi, rozgrywek i świata (sekcja 21a) |
| Wymuszane reklamy, śledzenie | Tylko dobrowolne reklamy nagradzane |
| Powtarzanie finału przez zamknięcie aplikacji | Atomowy zapis; przerwany moment wraca do stanu sprzed gestu (bez kary) |
| Zbyt łatwa późna kariera (wyniki 6:0) | Docelowe średnie goli na mecz dla każdej klasy rozgrywkowej, skalowanie rywali |

**Budżet modyfikatorów.** Na jedną efektywną umiejętność działają najwyżej trzy warstwy widoczne dla gracza: baza, buty, „stan dnia" (forma + morale + energia zebrane w jeden wskaźnik gotowości). Suma premii poza bazą nigdy nie przekracza ±20%. Pod-oceny i przedmioty działają wyłącznie na tolerancję błędu w swoim typie akcji, nie na moc.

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

**Blokada „save-scummingu"** `[R]`. W mobilnym NSS gracze wymuszali zamknięcie aplikacji przed końcem finału, żeby powtórzyć mecz. U nas to krytyczna luka dla wiarygodności Rekordu Kariery i tabel strzelców. Wymagania:
- ziarno meczu i `MatchSetup` zapisane trwale **przed** pierwszym gwizdkiem; mecz oznaczony jako „rozpoczęty";
- każdy rozstrzygnięty moment dopisywany do dziennika natychmiast (przed animacją wyniku);
- po ponownym uruchomieniu gra wraca dokładnie do stanu po ostatnim rozstrzygniętym momencie — tego samego meczu, z tym samym ziarnem; moment przerwany w trakcie gestu wraca do stanu sprzed gestu z tym samym ziarnem (bez kary dla gracza, bez możliwości zmiany wylosowanej sytuacji);
- zmiana zegara urządzenia, przywrócenie kopii zapisu i reinstalacja nie cofają rozpoczętego meczu w Rekordzie Kariery;
- to samo dotyczy negocjacji, zdarzeń losowych, minigier treningowych i ekranu wypłaty.

## 7a. Jawny zakres zmian w silniku meczu

„Nie przepisuj gameplayu" nie znaczy „nie dotykaj". Kariera wymaga konkretnych rozszerzeń silnika. To **osobny, wyceniony zakres** (Etap 1), a nie praca przy okazji. Najpierw zrób inwentaryzację: dla każdej pozycji oznacz „jest i działa / jest częściowo / brak" i pokaż właścicielowi przed implementacją.

**A. Prawdopodobnie już istnieje w prototypie — zweryfikuj i tylko podłącz do `MatchSetup`:**
strzał i podanie gestem, piłka w ruchu (wolej, główka), rzut karny, rzut rożny, rzut wolny, wiatr, deszcz, drybling/pojedynek, przechwyt, bramkarz reagujący na tor, relacja tekstowa.

**B. Parametryzacja (silnik musi zacząć słuchać danych zamiast stałych):**
- długość strzałki i pasek mocy zależne od Siły; rotacja od Techniki; liczba podświetlonych partnerów od Wizji; zasięg dobiegu od Szybkości; stabilność celownika od Rzutów wolnych;
- osobne oceny obrony, pomocy i bramkarza rywala → prędkość i opóźnienie obrońców, reakcja i zasięg bramkarza;
- jakość partnerów; energia w trakcie meczu; wskaźnik gotowości (forma + morale + energia);
- generator okazji sterowany pozycją, zaangażowaniem, relacją z drużyną i siłą obu zespołów.

**C. Nowe mechaniki boiskowe (realna nowa praca):**
1. **Korekta lotu po strzale** (cecha butów „Podkręcenie").
2. **Ustawianie partnerów przez kapitana** przed zagraniem.
3. **Zestaw akcji obrońcy i defensywnego pomocnika** (odbiór, blok, krycie, wybicie) — pełnoprawne, nie symboliczne.
4. **Trzy stopnie zaangażowania** zmieniane w trakcie meczu i napój w przerwie.
5. **Ustawienie bramkarza na dwusiecznej kąta** i wyższa wartość wycofania z ostrego kąta.
6. **Seria rzutów karnych**, dogrywka, wejście z ławki w drugiej połowie, zmiana i kontuzja w trakcie.
7. **Pięć minigier treningowych** i minigra próbna na tej samej fizyce.
8. **Pełny `MatchReport`** z klasyfikacją każdej akcji (długość podania, strefa strzału, typ) dla pod-ocen i punktów meczowych.
9. **Zapis i wznowienie meczu** od ostatniego rozstrzygniętego momentu.

**Zasady tego zakresu:**
- każda zmiana ma test regresji: istniejące scenariusze dają te same wyniki co przed zmianą przy domyślnych danych;
- nowa mechanika wchodzi za flagą i jest oceniana **w grze przez właściciela** (bramka Etapu 1), zanim cokolwiek z kariery na niej stanie;
- jeśli mechanika z listy C okaże się niegrywalna, zgłoś to i zaproponuj uproszczenie zamiast wciskać ją na siłę.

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
- **Trener** (własna, płynna skala zamiast progów NSS): 85–100% — pewny skład, pierwszeństwo do stałych fragmentów i opaski, zgoda na rozmowy o kontrakcie; 65–84% — skład; 45–64% — rotacja (część meczów z ławki); 25–44% — ławka; poniżej 25% — poza kadrą meczową i lista transferowa. Zmiany stref zapowiadane rozmową z trenerem, nigdy z zaskoczenia; decyduje o opasce, zgodzie na nowy kontrakt, liście transferowej.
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
- Paski pokazują „jakim piłkarzem jesteś" na profilu i w rekordzie kariery.
- Błędne zagrania nie cofają paska (inaczej niż relacje) — to zapis doświadczenia.
- Typ zagrania jest rozpoznawany z raportu meczu (długość, miejsce, kontekst), więc `MatchReport` musi nieść te dane dla każdej akcji.

### 10.6. Osobne liczniki rozgrywek `[W]`
Gole, asysty, występy, tytuły Zawodnika Meczu i trofea liczone **osobno** dla: ligi, pucharów krajowych, rozgrywek kontynentalnych i kadry narodowej, w ujęciu meczu, sezonu i kariery. Na tych licznikach opierają się osiągnięcia, nagrody sezonu, statusy u kibiców i klasyfikacje.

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
- Sesja = **3 próby**, wynik 1–3 gwiazdki. W NSS trzy błędy oznaczały zero przyrostu i straconą energię `[W]` — **u nas zawsze jest postęp**: 0 udanych prób = mały przyrost i reset zegara o połowę; 3 udane = pełny przyrost + premia „perfekcyjna sesja". Przyrost zależy od tego, w której próbie się udało (np. dojście do progu 60 wymaga sukcesu w pierwszej próbie) `[R]`.
- Koszt energii stały, niezależny od liczby wykorzystanych prób (ok. 40% paska na początku) `[R]`.
- Trudność rośnie z poziomem: do połowy paska łatwo, potem minigry stają się naprawdę wymagające `[R]` — ale uczciwie: zawsze wykonalne dobrym gestem.
- **Zegar zaniku**: każda umiejętność nietrenowana długo zaczyna słabnąć, ale **nigdy poniżej 80% swojego szczytu** i **nie podczas kontuzji**. Trening resetuje zegar. Dodatkowo pięć umiejętności ma w meczu drobny pasywny przyrost z faktycznego użycia (grasz długie piłki → Siła rośnie powoli sama).
- **Tygodniowy plan treningowy**: gracz może ustawić fokus (jedna umiejętność rozwijana pasywnie w tle) zamiast klikać każdą sesję ręcznie.
- Darmowe ćwiczenia bez przyrostu i kosztu (także do przetestowania butów przed zakupem `[W]`).

## 15. Energia i napoje `[W]`

- Pasek 0–100%. Regeneracja po meczu i między tygodniami; trener personalny ją przyspiesza.
- **Uczciwość ponad NSS:** sam odpoczynek wystarcza do normalnej gry co mecz. Napoje przyspieszają i dają premie, nie odblokowują. (Energia w NSS to najczęstsza skarga graczy — „ustawiona ekonomia", „powinna odnawiać się z czasem" `[R]`.)
- Napoje za walutę gry; cena rośnie z SR:

| Napój | Efekt | Cena (własna krzywa) |
|---|---|---|
| Izotonik | +energia | ≈ 0,35 × płaca za mecz |
| Koncentracja | +energia, stabilniejszy celownik w najbliższym meczu, reset zegara jednej umiejętności | ≈ 0,7 × |
| Charyzma | +energia, premia do zmian relacji w najbliższym meczu | ≈ 0,7 × |
| Komplet | wszystkie trzy efekty | ≈ 1,2 × |
| Regeneracja (koktajl) | przyspiesza powrót po kontuzji i odbudowę energii przez tydzień | ≈ 1,5 × |

Tło z NSS `[W]`: ceny 3×SR−1 / 5×SR−1 / 7×SR−1 rosły szybciej niż płaca i były główną skargą graczy — **nie kopiuj tej krzywej**. Limit: najwyżej dwa napoje na mecz (przed i w przerwie), żeby nie dało się „przepić" słabej formy.

- Zapas w ekwipunku; użycie przed meczem, **w przerwie**, przed treningiem.
- Odkrywalna strategia zamiast arbitrażu cen z NSS: pakiety hurtowe ze zniżką i promocje sponsora napojów.
- Darmowy napój za dobrowolną reklamę `[W]` (drugi i ostatni punkt reklamowy w grze).

## 16. Relacje `[O][W][R]`

Pięć pasków 0–100%: **Trener, Drużyna, Kibice, Partner/Partnerka, Sponsorzy**. Po powołaniu osobno: **Selekcjoner, Drużyna narodowa, Kibice kadry**.

- **Minigra relacyjna** — w NSS „pary" (memory) `[R]`: dobry wynik podnosi wybraną relację, kosztuje sporo energii. Zaprojektuj własną, ładną minigrę o tej samej funkcji (pamięć/refleks, 30–45 sekund), z wyborem relacji, na którą idzie nagroda.
- **Aktywności**: wyjście z drużyną (+Drużyna, −energia, ryzyko gniewu trenera przed meczem), dodatkowy trening u trenera (+Trener, −energia), spotkanie z kibicami (+Kibice), wydarzenie sponsora (+Sponsorzy, pieniądze, −energia).
- **Partnerka**: pojawia się, gdy poziom stylu życia przekroczy próg `[R]`. Randki: drinki, weekendowy wyjazd, kwiaty — co kilka tygodni `[R]`. Zaniedbany partner krytykuje w prasie trenera i kolegów; przy relacji bliskiej zera odchodzi. Daje premię do regeneracji i morale `[K]`. W pełni opcjonalny — brak związku nie karze sportowo. Zawodnik jest zawsze mężczyzną, a jego partnerka zawsze kobietą (decyzja właściciela). W NSS związek był drenem, którego społeczność radziła unikać `[W]` — **u nas to pełnoprawna, nowoczesna linia fabularna**: poznanie, randki, wspólne zamieszkanie, zaręczyny, ślub, dzieci (opcjonalnie), kryzysy. Daje premię regeneracji, stabilniejsze morale po porażkach i własne zdarzenia; kosztuje czas. Obok związku: **rodzina i przyjaciele z dzieciństwa** jako osobne źródło zdarzeń i wsparcia.
- **Wywiady = wybór postawy** (pokorna, pewna siebie, zespołowa, szczera, wymijająca) z przewidywalnym kierunkiem skutków i ryzykiem zależnym od kontekstu (po porażce pewność siebie drażni kibiców, po hat-tricku ich porywa). Bez exploita „obleję celowo".
- **Osobowość publiczna**: powtarzane postawy budują etykietę (Skromny, Lider, Showman, Buntownik, Profesjonalista), która otwiera własne zdarzenia, typy sponsorów i reakcje szatni.
- Każda zmiana ma uzasadnienie: „−6 Drużyna: strzał z ostrego kąta przy wolnym partnerze, 67'".

## 17. Kontrakty `[W]`

- Kontrakt = **płaca za mecz – premia za gol – premia za asystę** (np. 2-1-0), plus premie za zwycięstwo, czyste konto (obrońca), trofea `[K]`, długość w sezonach.
- Po awansie na wyższą gwiazdkę, przy dobrej relacji z trenerem, można poprosić o nową umowę. Jeśli trener nie jest gotów: relacja lekko spada, ale **mówi, czego oczekuje** `[R]`.
- **Negocjacje — własna minigra „Argumenty"** (w NSS było to ślepe „wyżej–niżej" na 4 trafienia `[W]`; nie kopiuj). Bohater ma 3–5 kart argumentów generowanych z **prawdziwych danych kariery** (gole w sezonie, tytuły Zawodnika Meczu, zainteresowanie innych klubów, staż, opaska, forma). Klub ma kontrargumenty (wiek, kontuzje, słaba seria, budżet). Gracz wybiera, o co walczy (płaca, premia za gol, za asystę, za zwycięstwo, długość, klauzula odejścia, podpis) i którą kartą; pasek cierpliwości klubu spada przy przelicytowaniu. W każdej chwili można przyjąć bieżącą ofertę.
  - Zerwanie rozmów: −Trener (umiarkowanie), blokada ponownych rozmów na kilka tygodni. **Opaski nie traci się przez negocjacje.**
  - Agent dodaje karty i odkrywa limit budżetu klubu.
- Agent podnosi wszystkie składniki procentowo (sekcja 23).
- Start kariery to umowa typu 1-1-0 lub 2-1-0 (premia za asystę **zero**) `[W]` — dlatego pierwsza renegocjacja ma sens głównie po to, by zdobyć premię za asystę; później ryzyko rzadko się opłaca. Zachowaj ten dylemat.
- **Mikro-premie od trenera za kamienie milowe** `[R]`: drobna wypłata co 10 goli w klubie (oraz za inne progi `[K]`: asysty, serie bez porażki).

## 18. Transfery i kluby

- Okna transferowe: letnie i zimowe. Oferty przychodzą losowo, częściej przy dobrej formie, wysokich Kibicach, SR i aktywnych sponsorach `[W]`.
- Każda oferta: klub, liga, siła drużyny, rola, kontrakt, opłata za podpis (przez agenta), reakcja kibiców obecnego klubu.
- **Pułapka zbyt wczesnego awansu**: trudność w wyższych ligach rośnie szybciej niż umiejętności `[R]` — pokaż graczowi prognozę trudności.
- Wartość rynkowa rośnie z formą, SR, tytułami Zawodnika Meczu, trofeami i sponsorami `[R]`.
- Klub może wystawić bohatera na listę, wypożyczyć, nie przedłużyć umowy; bohater może prosić o transfer (−Kibice, −Trener) `[K]`.
- **Przywiązanie klubowe** `[W]`: progi **100 / 250 / 500 meczów** w jednym klubie awansują bohatera w hierarchii kibiców (ulubieniec → ikona → legenda klubu); każdy próg daje stałą premię Kibiców, odporność tej relacji na słabsze mecze, i osiągnięcie. Transfer zeruje status w starym klubie (zostaje w rekordzie kariery).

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

## 21a. Klasyfikacje strzelców i asystentów `[WŁ]` — w NSS tego brakowało

Bohater ma grać w żywym świecie, w którym widać, z kim się ściga.

- **Każda liga i każde rozgrywki** (puchar krajowy, puchary kontynentalne, turnieje reprezentacyjne) mają na żywo tabele: **strzelcy, asystenci, punktacja kanadyjska (gole + asysty), średnia ocen, tytuły Zawodnika Meczu, czyste konta bramkarzy**.
- **Klasyfikacje światowe** sezonu: najlepsi strzelcy i asystenci wszystkich najwyższych lig razem, z wagą poziomu ligi (odpowiednik „złotego buta"), oraz tabela wszech czasów danego świata gry.
- **Klasyfikacje klubowe**: najlepsi strzelcy i asystenci w historii klubu, rekord goli w sezonie, rekord występów — bohater może je pobić.
- **Klasyfikacje reprezentacyjne**: strzelcy i asystenci wszech czasów kadry, królowie strzelców turniejów.
- Tabele zapełniają **generowani zawodnicy z imionami, wiekiem, klubem, pozycją i poziomem**, którzy strzelają w symulowanych meczach proporcjonalnie do siły swojej i drużyny, starzeją się, zmieniają kluby i kończą kariery. Najlepsi stają się rozpoznawalnymi rywalami bohatera (pojawiają się w zdarzeniach, prasie, plebiscytach i po drugiej stronie boiska).
- **Symulacja musi być wiarygodna**: docelowe średnie dla króla strzelców każdej klasy rozgrywkowej (np. 0,6–0,9 gola na mecz w najwyższej lidze `[K]`), tak aby wyścig z bohaterem był realny na każdym poziomie — ani bez szans, ani bez konkurencji.
- Po każdej kolejce: skrót „wyścig o koronę" (twoja pozycja, strata do lidera, kto strzelił w tej kolejce). Przed meczem z liderem klasyfikacji — specjalna zapowiedź i stawka w relacjach.
- Nagrody na koniec sezonu: król strzelców, najlepszy asystent, najlepszy w kanadyjskiej — ligi, rozgrywek, świata; premie w kontrakcie za zajęte miejsce; osiągnięcia; wpis do historii ligi.
- **Archiwum sezonów**: historia zwycięzców klasyfikacji i mistrzów w każdej lidze od początku kariery.
- Ekrany: tabela ligi, strzelcy, asystenci, kanadyjska, świat, historia; filtr „mój klub / mój kraj / moja pozycja / mój rocznik".

---

# CZĘŚĆ V — SKLEP, STYL ŻYCIA, WYGLĄD

## 22. Buty

NSS: premia do Szybkości/Siły/Techniki na liczbę meczów, do +40, najlepsze za realne pieniądze `[W]`. **U nas inaczej:** małe premie, wyraźne specjalizacje, kompromisy, wszystko za walutę gry. Własne nazwy, marki i projekty; buty widać na zawodniku.

| Linia | Premia | Kompromis | Trwałość | Dla kogo |
|---|---|---|---|---|
| Podstawowe (darmowe, niezniszczalne) | 0 | — | ∞ | start |
| Sprinter | Szybkość +6…+12 | Technika −2 | 20–40 meczów | skrzydłowy, napastnik |
| Młot | Siła +6…+12 | Szybkość −2 | 20–40 | strzały z dystansu |
| Pędzel | Technika +6…+12 | Siła −2 | 20–40 | rozgrywający |
| Uniwersalne | wszystkie +3…+6 | — | 25–45 | każdy |
| Kontrola | Technika +4, **większy słodki punkt, pewniejsze przyjęcie** | — | 30–50 | gra pod presją |
| Podkręcenie | Technika +4, **korekta lotu piłki po strzale** | mniejsza moc maksymalna | 30–50 | wolne, strzały techniczne |
| Mistrzowskie | dwie cechy specjalne, wszystkie +6 | wysoka cena, odblokowane osiągnięciami | 60 | późna kariera |

- Trzy poziomy jakości w każdej linii (dolna / środkowa / górna wartość premii), odblokowywane poziomem gwiazdy.
- Buty **nigdy nie zastępują treningu** — limit łącznej premii z butów to +12 na umiejętność.
- Zużycie widać; ostatnie 3 mecze premia słabnie. Naprawa u szewca przywraca część trwałości raz.
- Dwie pary w torbie: wybór pary w odprawie pod rywala i pogodę (np. korki na deszcz `[K]`).
- Sponsor obuwniczy daje własną linię za darmo w zamian za obowiązek gry w niej.
- Dodatki: ochraniacze (mniejsze ryzyko kontuzji), rękawiczki/opaski (kosmetyka).

## 23. Sztab `[W]`

Tło z NSS `[W]` — struktura do zachowania, wartości do własnej kalibracji; u nas dodatkowo fizjoterapeuta (krótsze kontuzje, niższe ryzyko) i psycholog (wolniejszy spadek morale, stabilniejszy celownik w meczach o stawkę).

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
- **Każdy przedmiot ma mały, konkretny efekt** (w NSS były to puste trofea): telefon — więcej ofert sponsorów; konsola — tańsze wyjścia z drużyną; auto — mniejszy koszt energii dojazdów na mecze wyjazdowe; lepszy dom — regeneracja; domowa siłownia — wolniejszy zanik; gabinet — lepsze karty w negocjacjach; sztuka i meble — prestiż u sponsorów premium. Efekty są małe, nie kumulują się w nieskończoność i mieszczą w budżecie modyfikatorów.
- wchodzi do lokalnego Rekordu Kariery jako osobna kolekcja.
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

## 27. Silnik zdarzeń

Zdarzeń ma być **bardzo dużo** — to one sprawiają, że żadne dwie kariery nie są takie same. Pełny katalog startowy jest w **Załączniku A** i jest częścią specyfikacji: zaimplementuj wszystkie pozycje jako dane, a potem dopisz własne do łącznej liczby co najmniej **400** na premierę.

Zasady silnika:
- Każde zdarzenie: warunki wystąpienia, waga, czas odnowienia, tekst PL/EN z wstawkami (imiona kolegów, nazwa klubu, rywal, wynik ostatniego meczu, miasto), 2–4 wybory, skutki natychmiastowe, skutki odroczone, flagi pamięci.
- **Pamięć**: gra pamięta wybory. Kolega, któremu pożyczyłeś, oddaje po miesiącach albo nie; dziennikarz, którego zbyłeś, pisze ostrzej; trener pamięta, że zagrałeś z urazem.
- **Łańcuchy**: wieloetapowe historie rozciągnięte na tygodnie lub sezony (Załącznik A, część 14).
- **Kontekst**: zdarzenia wynikają ze stanu gry — po hat-tricku, po czerwonej kartce, w derbowym tygodniu, w oknie transferowym, po kontuzji, w urodziny, po awansie.
- **Postacie stałe**: generowani koledzy z szatni (przyjaciel, rywal o miejsce, weteran-mentor, żartowniś, młodzik), trener, prezes, agent, dziennikarz, rodzina, partner — z imionami, cechami i własną relacją.
- **Uczciwość**: żadnych zdarzeń „wybierz, co stracisz" bez opcji z zyskiem; ryzyko zawsze opisane słowem (pewne / ryzykowne / bardzo ryzykowne).
- **Częstotliwość**: 1–3 na tydzień, nigdy to samo dwa razy w sezonie, rzadkie zdarzenia naprawdę rzadkie.
- **Etyka**: łapówki i ustawianie meczów istnieją jako pokusa z opcją zgłoszenia; brak hazardu.
- Wybory wpływają na relacje, morale, formę, energię, pieniądze, osobowość publiczną, kontuzje, powołania i przyszłe zdarzenia.

---

# CZĘŚĆ VII — OSIĄGNIĘCIA, STARZENIE, EMERYTURA

## 28. Osiągnięcia

NSS ma ok. 107 `[W]`. **My mamy wielokrotnie więcej** — pełny katalog startowy jest w **Załączniku B** (ok. 500 pozycji licząc progi) i jest częścią specyfikacji. Zaimplementuj wszystkie jako dane.

Zasady:
- Rodziny z progami (brąz / srebro / złoto / platyna / legenda) + unikatowe osiągnięcia fabularne + ukryte.
- Każde ma nazwę, opis, ikonę, rzadkość i nagrodę (waluta, przedmiot kosmetyczny, tytuł pod nazwiskiem, linia butów, celebracja po golu).
- Postęp widoczny na żywo; po meczu lista „najbliżej zdobycia".
- Osobne zakładki: mecz, sezon, kariera, klub, kadra, umiejętności, relacje, styl życia, fabuła, ukryte.
- **Gablota**: gracz wybiera 5 osiągnięć na wizytówkę zawodnika.
- Brak osiągnięć hazardowych.
- Osiągnięcia zasilają lokalny Rekord Kariery.

## 29. Starzenie i emerytura

- Kariera biegnie od 16 lat. Szczyt fizyczny ok. 24–29 `[K]`. Po 30.: szybszy zanik Szybkości i Siły, wolniejsza regeneracja, wyższy koszt energii; Wizja i Technika trzymają się dłużej.
- Emerytura z własnej woli w dowolnym momencie po sezonie albo gdy żaden klub nie złoży oferty `[K]`. Nie narzucaj sztywnego wieku bez powodu — niech wymusza ją spadek możliwości.
- **Pożegnanie**: mecz pożegnalny, podsumowanie kariery (kluby, statystyki, trofea, rekordy, najlepsze gole), zamrożony **Rekord Kariery** `[O]`.

## 30. Ranking globalny — ODŁOŻONY

Decyzja właściciela: **nie buduj teraz globalnego rankingu**, tablic online, Game Center ani backendu. Zamiast tego:

- **Lokalny Rekord Kariery**: pełny, zamrożony po emeryturze zapis (kluby, sezony, liczniki, trofea, nagrody, osiągnięcia, pod-oceny, najlepsze gole, kolekcja), z ekranem „Galeria karier" porównującym własne kariery gracza.
- Format rekordu i dziennik zdarzeń zaprojektuj tak, by w przyszłości dało się z nich policzyć wynik rankingowy bez zmiany zapisów (wersjonowanie, ziarna meczów, sumy kontrolne). To jedyne przygotowanie pod ranking na tym etapie.

---

# CZĘŚĆ VIII — EKONOMIA I MONETYZACJA

## 31. Pieniądze

- Jedna waluta miękka. Źródła: płaca za mecz, premie za gol/asystę/zwycięstwo, sponsorzy, opaska, opłata za podpis, nagrody sezonu i osiągnięć.
- Wydatki: napoje, buty, sztab, styl życia, wygląd, aktywności relacyjne, prezenty, kary.
- Tło z NSS `[W]`: płaca zbliżona do numeru gwiazdki, ceny napojów rosnące szybciej niż płaca. Zachowaj napięcie wyborów, usuń ścianę.
- **Ujścia pieniędzy w późnej karierze** (zamiast kasyna i stajni z NSS), każde z realnym skutkiem:
  - *Zaplecze osobiste*: domowa siłownia, gabinet odnowy, prywatne boisko treningowe, analityk wideo — trwałe, małe premie do treningu, regeneracji i zaniku.
  - *Fundacja i działalność charytatywna*: stałe wpłaty podnoszą Kibiców, otwierają zdarzenia i osiągnięcia.
  - *Klub z dzieciństwa*: finansowanie akademii i stadionu fikcyjnego klubu z rodzinnego miasta — klub awansuje w piramidzie przez lata, a bohater może tam zakończyć karierę.
  - *Biznesy*: restauracja, linia odzieżowa, szkółka piłkarska — stały, niski dochód po dużej inwestycji, własne zdarzenia. Bez losowości typu hazardowego: wynik zależy od decyzji, nie od rzutu.
  - *Rodzina*: dom dla rodziców, wsparcie rodzeństwa — morale i zdarzenia.

## 32. Reklamy `[WŁ]`

- **Po każdym meczu ekran wypłaty:** „Odbierz X" albo „Podwój — obejrzyj reklamę". Odmowa nigdy niczego nie zabiera; przyciski równej wielkości, bez odliczania i bez presji.
- Drugi punkt: darmowy napój za reklamę (limit dzienny).
- **Żadnych innych reklam.** Zero banerów, przerywników, wyskakujących ofert.

**Jak podwojenie ma nie rozwalić balansu** (to twarde reguły ekonomii, nie sugestie):
1. **Podwajane są tylko zarobki meczowe**: płaca za mecz + premie za gole, asysty i zwycięstwo. Nie podwaja się: sponsorów, opaski, opłat za podpis, nagród sezonu, premii za osiągnięcia, dochodów z biznesów.
2. Zarobki meczowe mają stanowić **ok. 40–50% całego dochodu** kariery. Gracz oglądający każdą reklamę ma więc łącznie ok. 1,4–1,5× tego co gracz bez reklam — nie 2×.
3. **Gra jest balansowana pod gracza bez reklam.** Każdy cel sportowy i każdy przedmiot wpływający na boisko musi być osiągalny bez reklam w rozsądnym czasie.
4. **Pieniądze nie kupują zwycięstw**: wszystko, co kupowalne i wpływa na mecz, mieści się w budżecie modyfikatorów (±20%, buty maks. +12). Przewaga gracza z reklamami to szybciej zdobyte udogodnienia i kolekcja, nie silniejszy zawodnik.
5. **Nadwyżka ma gdzie iść**: późne ujścia pieniędzy (zaplecze, fundacja, klub z dzieciństwa, biznesy, kolekcje) są praktycznie bez dna i dają prestiż, nie moc.
6. **Ceny rzeczy niezbędnych** (napój podstawowy, naprawa butów, agent amator) liczone od płacy bazowej, nie od stanu konta.
7. **Kryteria dla symulatora botów** (sekcja 33): gracz z reklamami osiąga kamienie milowe sportowe najwyżej o ok. 15% szybciej niż bez; po 10 sezonach różnica majątku ≤ 1,5×; odsetek karier bez reklam dochodzących do najwyższej ligi nie niższy niż z reklamami o więcej niż 5 punktów procentowych.
8. Wypłata pokazuje obie kwoty wprost i wyjaśnia, co jest podwajane.

**Technika:** dostawca reklam nagradzanych za interfejsem `platform.ads`; nagroda tylko po potwierdzeniu obejrzenia przez SDK; brak sieci lub brak reklamy = przycisk nieaktywny z wyjaśnieniem, gra działa dalej; ochrona przed podwójnym przyznaniem (identyfikator wypłaty); zgody prywatności i śledzenia zgodne z wymogami Apple; ustawienia treści reklam odpowiednie do kategorii wiekowej.

**Do decyzji właściciela, poza zakresem tego promptu:** jednorazowy zakup „stałe podwojenie bez reklam" jako drugie źródło przychodu. Architektura wypłaty ma to umożliwiać (flaga `permanentDouble`), ale sklepu z płatnościami nie buduj.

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
- **Technologia — decyzja właściciela: WŁASNY SILNIK. Wszystko piszemy sami, na tyle, na ile to możliwe.**
  - **Żadnych gotowych silników gier** (Unity, Unreal, Godot i podobne) i **żadnych cudzych bibliotek** do fizyki, renderowania, animacji, interfejsu, dźwięku, zapisu czy stanu. Fizyka piłki, bramkarz, sztuczna inteligencja, rysowanie, animacje, interfejs, system zdarzeń, zapis, lokalizacja, narzędzia do balansu — własny kod. Obecny prototyp już taki jest i jest punktem wyjścia.
  - **Jedyne dopuszczalne elementy zewnętrzne** (bo nie da się ich napisać samemu): systemowe mechanizmy Apple (wyświetlanie, dźwięk, dotyk, haptyka, pliki, powiadomienia), narzędzia do budowania paczki oraz SDK dostawcy reklam nagradzanych. Każdy inny zewnętrzny element wymaga wpisu w dzienniku decyzji z uzasadnieniem, dlaczego własna wersja jest niemożliwa — „szybciej" nie jest uzasadnieniem.
  - **Budowa silnika w warstwach:**
    1. *Rdzeń* — reguły meczu i kariery jako czysty kod bez dostępu do ekranu, dźwięku i systemu; uruchamialny w testach i w symulatorze botów.
    2. *Silnik prezentacji* — własne rysowanie boiska, zawodników, efektów i całego interfejsu, własne animacje, własny mikser dźwięku, własna obsługa gestów.
    3. *Warstwa `platform`* — jedyne miejsce styku z urządzeniem: obraz, dźwięk, dotyk, haptyka, zapis, reklamy, zgody. Dwie implementacje: do pracy na komputerze i na iOS.
    4. *Powłoka iOS* — **własna, cienka aplikacja w Swifcie** (bez gotowych powłok typu Capacitor czy Cordova), która uruchamia grę i udostępnia jej warstwę `platform`.
  - **Dwa poziomy „dołu" silnika:**
    - *Poziom 1 (start):* powłoka wyświetla grę przez systemowy widok WWW, rysowanie na Canvas 2D. Działa od razu z obecnym kodem.
    - *Poziom 2 (jeśli pomiar wypadnie źle):* własna natywna warstwa w Swifcie — rysowanie, dźwięk i dotyk bezpośrednio przez mechanizmy Apple; rdzeń i silnik prezentacji zostają bez zmian. Dzięki warstwie `platform` to wymiana jednego modułu, nie gry.
  - **Budżet wydajności** (mierzony, nie deklarowany): 60 kl./s na iPhonie sprzed 5 lat (120 kl./s tam, gdzie ekran pozwala), czas klatki p95 ≤ 16,7 ms w meczu, reakcja na dotyk ≤ 50 ms, opóźnienie dźwięku uderzenia ≤ 40 ms, start ≤ 2 s, paczka ≤ 60 MB, brak alokacji w pętli meczu, pauza i zapis przy przejściu w tło.
  - **Bramka techniczna** w Etapie 0: mecz w powłoce na fizycznym iPhonie z pomiarami. Niespełniony budżet płynności → optymalizacja własnego rysowania; niespełniony budżet dotyku lub dźwięku → Poziom 2. Przejście na cudzy silnik jest wykluczone.
  - **Własne narzędzia** jako część silnika: ekran suwaków, podgląd i edytor danych (zdarzenia, osiągnięcia, ligi, przedmioty), walidator katalogów, symulator botów, odtwarzacz powtórek z ziarna, profiler klatek.
  - Pion jako orientacja podstawowa, bezpieczne obszary, iPhone i iPad, pełna gra offline (tylko reklamy wymagają sieci).
  - Budowanie i podpisywanie paczki wymaga Maca z Xcode i konta deweloperskiego Apple — jeśli agent ich nie ma, przygotowuje kompletny projekt i instrukcję krok po kroku, a tę część zgłasza jako niewykonaną.
- Zapis w chmurze i synchronizacja urządzeń jako opcja architektoniczna.

## 35. Interfejs

- Własny język wizualny, zero podobieństwa do NSS.
- **Ekran-centrum** kariery: wszystko o jedno dotknięcie.
- Lista ekranów: kreator, testy, oferty, centrum, kalendarz, odprawa, mecz, podsumowanie, wypłata, trening (wybór + 5 minigier), relacje, sklep (buty, napoje, sztab, styl życia, wygląd), ekwipunek, profil zawodnika, kontrakt i negocjacje, transfery, tabele i terminarze, kadra, zdarzenie, osiągnięcia, klasyfikacje strzelców i asystentów (liga, rozgrywki, świat, historia), galeria karier, podsumowanie sezonu, emerytura i rekord kariery, ustawienia.
- Każda liczba ma podpowiedź „co to zmienia". Każda zmiana animuje się z uzasadnieniem.
- Samouczek wpleciony w testy — bez ścian tekstu.
- Dostępność: kontrast, wielkość tekstu, tryb dla daltonistów, haptyka, obsługa jedną ręką.
- Dźwięk: reakcje trybun zależne od rangi meczu, sygnały relacji i awansów.

---

# CZĘŚĆ X — WYKONANIE

## 36. Etapy z bramkami akceptacji

Pracujesz etapami. **Na końcu każdego etapu ZATRZYMUJESZ SIĘ**: oddajesz grywalną wersję, raport (co działa, co nie, wyniki testów, pomiary, otwarte ryzyka) i czekasz na akceptację właściciela. Nie zaczynasz następnego etapu bez niej. Wewnątrz etapu pracujesz autonomicznie, bez pytań o drobiazgi. Zakresu etapu nie poszerzasz „przy okazji".

**Etap 0 — Fundament techniczny** *(mały)*
- Inwentaryzacja repo i silnika (lista z 7a: jest / częściowo / brak).
- Warstwa `platform`, własna powłoka iOS w Swifcie z obecnym prototypem meczu, pomiar budżetu wydajności (obraz, dotyk, dźwięk) i decyzja Poziom 1 / Poziom 2.
- Struktura projektu, dane w plikach, lokalizacja PL/EN, zapis wersjonowany.
- **Bramka:** prototyp meczu działa w powłoce (albo kompletny projekt + instrukcja, jeśli brak Maca), raport pomiarów, lista zmian w silniku do zatwierdzenia.

**Etap 1 — Silnik gotowy na karierę**
- `MatchSetup` / `MatchReport`, parametryzacja (7a-B), nowe mechaniki (7a-C), ekran suwaków, testy A–H, T, V.
- **Bramka:** właściciel gra pojedyncze mecze z suwakami i czuje różnicę między słabym a mocnym zawodnikiem, słabym a mocnym rywalem. Każda nowa mechanika zaakceptowana albo uproszczona.

**Etap 2 — Pionowy przekrój: jeden sezon, jedna liga**
- Kreator, testy, oferty, pierwszy kontrakt, centrum kariery, pętla tygodnia, mecz, podsumowanie, wypłata (reklama zaślepiona).
- Trening (5 minigier), energia, napoje, relacje, punkty meczowe, poziom gwiazdy, forma i morale.
- Jedna liga z tabelą oraz klasyfikacją strzelców i asystentów.
- 40 zdarzeń i 60 osiągnięć z załączników.
- **Bramka:** właściciel rozgrywa pełny sezon od testów do ostatniej kolejki i chce zagrać następny. To najważniejsza bramka projektu — jeśli pętla nie wciąga, poprawiamy ją, zanim dojdzie cokolwiek nowego.

**Etap 3 — Głębia kariery**
- Sklep (buty, sztab, styl życia, wygląd), sponsorzy, kontrakty i negocjacje, transfery.
- Cały świat rozgrywek: piramidy, awanse i spadki, puchary, klasyfikacje światowe, archiwum sezonów.
- Reprezentacja, kapitan, nagrody sezonu, kontuzje i kartki.
- Zdarzenia do 250 + łańcuchy, osiągnięcia komplet z Załącznika B.
- **Bramka:** 5 sezonów ciągłej gry bez błędów blokujących; awans, transfer i powołanie przeżyte w praktyce.

**Etap 4 — Pełna kariera i ekonomia**
- Starzenie, emerytura, Rekord Kariery, galeria karier, późne ujścia pieniędzy.
- Symulator botów, balans (w tym kryteria reklam z sekcji 32), poziom trudny.
- Zdarzenia do 400+.
- **Bramka:** raport z symulacji 20-sezonowych karier spełnia kryteria; właściciel akceptuje krzywe.

**Etap 5 — Wydanie**
- Prawdziwe reklamy nagradzane, zgody, szlif interfejsu, dźwięk, haptyka, dostępność, samouczek, ikona i materiały sklepu, paczka iOS do testów zewnętrznych.
- **Bramka:** wersja testowa na urządzeniach, lista kontrolna wymogów sklepu.

Po każdym etapie gra jest uruchamialna od startu kariery do najdalszego gotowego punktu. Jeśli w trakcie etapu okaże się, że coś z wcześniejszego trzeba zmienić — zgłoś to w raporcie, nie przebudowuj po cichu.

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
- **R. Klasyfikacje.** Po 10 symulowanych sezonach tabele strzelców i asystentów każdej ligi mają wiarygodne rozkłady, a bohater-bot o średnich umiejętnościach kończy w górnej połowie, nie na pierwszym miejscu z automatu.
- **Y. Katalogi.** Wszystkie zdarzenia z Załącznika A i osiągnięcia z Załącznika B istnieją w danych, mają teksty PL/EN i przechodzą walidację (warunki osiągalne, skutki w budżecie).
- **T. Forma i morale.** Skrajne wartości dają mierzalnie inny zasięg, rozrzut i stabilność celownika; passa i kryzys uruchamiają opisane skutki.
- **U. Pod-oceny.** Krótkie rozegranie wolnego podnosi Krótkie podania, wrzutka z wolnego — Stałe fragmenty; podanie 10 m i 25 m trafiają do różnych pasków.
- **V. Ostry kąt.** Z tej samej pozycji przy linii końcowej wycofanie do partnera daje istotnie wyższą szansę gola niż strzał.
- **W. Save-scumming.** Ubicie aplikacji w 89. minucie finału i ponowne uruchomienie wraca do tego samego meczu z tym samym stanem.
- **X. Przedmiot i dylemat.** To samo zdarzenie daje inne wybory przy sprawnym, zużytym i brakującym przedmiocie.
- **S. Brak hazardu.** W danych i kodzie nie istnieje żadna mechanika stawek.

## 38. Zasady niepodlegające dyskusji

- Nie psuj i nie przepisuj działającego gameplayu; rozszerzaj go wyłącznie w zakresie 7a, z testami regresji.
- Nie przekraczaj bramki etapu bez akceptacji. Nie zmieniaj technologii poza regułą z sekcji 34.
- Własny silnik: żadnych gotowych silników gier ani cudzych bibliotek poza wyjątkami z sekcji 34.
- Nie buduj ekranu, zanim zależność pod spodem działa i ma test.
- Żadnych martwych statystyk i przedmiotów bez skutku.
- Żadnych prawdziwych nazw. Żadnych zasobów NSS. Żadnego podobieństwa interfejsu.
- Żadnego kasyna, hazardu, wyścigów.
- Żadnych płatnych blokad postępu. Żadnych wymuszonych reklam.
- Nie zgłaszaj sukcesu bez uruchomienia testów. Raportuj uczciwie, co nie działa.
- Gdy źródła NSS się różnią lub milczą (`[K]`), podejmij decyzję, zapisz ją w dzienniku decyzji i skalibruj na botach.

## 39. Pierwsze działanie

Przeczytaj repozytorium. Zrób inwentaryzację silnika według 7a i wypisz parametry, które mecz już przyjmuje. Zacznij od **Etapu 0** z sekcji 36 i **zatrzymaj się na jego bramce**. Nie przechodź do Etapu 1 bez akceptacji właściciela.

**ZBUDUJ. PRZETESTUJ. ZAGRAJ. POPRAW. POWTÓRZ.**

---

# ZAŁĄCZNIK A — KATALOG ZDARZEŃ (część specyfikacji)

**Legenda skutków:** T = Trener, D = Drużyna, K = Kibice, P = Partner, S = Sponsorzy, Sel = Selekcjoner, E = energia, M = morale, F = forma, $ = pieniądze (w wielokrotnościach płacy za mecz), „ryz." = wynik losowy z podaną szansą. Wartości to kierunek i rząd wielkości — skalibruj. Każde zdarzenie ma 2–4 wybory; poniżej zapis skrócony.

## A1. Szatnia i koledzy (30)
1. **Wkupne** (pierwszy tydzień w klubie) — szatnia czeka na pączki i piosenkę. Zaśpiewaj z pełnym zaangażowaniem → D++ M+. Kup tylko pączki → D+ $−. Odmów → D−−.
2. **Pożyczka** — kolega prosi o 3× płacy „do pierwszego". Pożycz → D+, po 6–10 tyg. zwrot z podziękowaniem (70%) albo wymówki (30%). Odmów grzecznie → 0. Pożycz i ogłoś to w szatni → D−.
3. **Rywal o miejsce** — nowy zawodnik na twojej pozycji. Pomóż mu się zaadaptować → D+ T+, ale rotacja. Trzymaj dystans → 0. Sabotuj plotką → ryz.: T−− D−−.
4. **Żart w szatni** — ktoś schował ci buty przed treningiem. Śmiej się → D+. Odegraj się lepszym żartem → D++ (ryz. T−). Wścieknij się → D−.
5. **Mentor** (wiek ≤ 20) — weteran proponuje wspólne zostawanie po treningu. Zgódź się → E− , trwała premia do jednej pod-oceny. Odmów → 0.
6. **Młodzik** (wiek ≥ 27) — 17-latek prosi o rady. Poświęć czas → D+ K+, łańcuch „Uczeń". Zbądź → D−.
7. **Kłótnia o karnego** — kolega chce strzelać zamiast ciebie. Oddaj → D++, jego gol liczy się jemu. Strzelaj sam → presja: gol = T+, pudło = D−− M−.
8. **Urodziny kapitana** — wyjście dzień przed meczem. Idź na godzinę → D+ E−. Zostań do końca → D++ E−− ryz. T−. Wyślij prezent → D+ $−.
9. **Grupa na komunikatorze** — przeciekł screen z żartem o trenerze. Przyznaj się, że to twoje → T− D++. Milcz → 0. Wskaż winnego → T+ D−−.
10. **Zakład o gola** (bez pieniędzy) — przegrany myje buty zwycięzcy. Przyjmij → kto strzeli więcej w najbliższym meczu: D+ M+ / M−. Odmów → 0.
11. **Podział premii** — drużyna głosuje, czy premię za awans dzielić po równo. Po równo → D++ $−. Według minut → 0. Według goli → $+ D−.
12. **Nowy kolega z zagranicy** — nie zna języka. Zostań jego przewodnikiem → D+ , później twoje asysty do niego łatwiejsze. Zignoruj → 0.
13. **Bójka na treningu** — dwóch kolegów skacze sobie do gardeł. Rozdziel → T+ D+ ryz. lekki uraz. Stań z boku → 0. Stań po stronie przyjaciela → D− T−.
14. **Klika** — część szatni buntuje się przeciw trenerowi. Dołącz → D+ T−−. Lojalność wobec trenera → T++ D−. Mediuj → wymaga wysokiej D: T+ D+.
15. **Gracz bez formy** — kolega prosi, byś częściej mu podawał. Obiecaj → cel na mecz: 3 podania do niego = D++. Odmów → D−.
16. **Tajny Mikołaj** — wylosowałeś trenera. Prezent z klasą → T+ $−. Żartobliwy → ryz. T+/T−. Najtańszy → 0.
17. **Wspólne mieszkanie** (pierwszy klub) — kolega proponuje dzielenie czynszu. Zgódź się → $+ co tydzień, D+, ale losowe zdarzenia imprezowe. Sam → 0.
18. **Kontuzja kolegi** — odwiedziny w szpitalu w dzień wolny. Jedź → D++ E−. Wyślij wiadomość → D+. Nic → D−.
19. **Kapitan prosi o głos** — przed derbami masz powiedzieć kilka słów. Motywująco → morale drużyny +. Taktycznie → jakość partnerów +. Odmów → D−.
20. **Kradzież numeru** — nowa gwiazda chce twój numer. Oddaj → D+ K−. Odmów → K+ ryz. D−. Sprzedaj za prezent → $+ D+.
21. **Wieczór gier** — turniej na konsoli (wymaga konsoli). Zorganizuj u siebie → D++ E−. Dołącz → D+. Odmów → 0.
22. **Samochód w warsztacie** — kolega prosi o podwózki przez tydzień (wymaga auta). Tak → D+ E−. Nie → 0.
23. **Dieta drużyny** — nowy dietetyk zakazuje słodyczy; koledzy przemycają pizzę. Jedz z nimi → D+ ryz. T−. Odmów → T+. Donieś → T+ D−−.
24. **Rytuał przedmeczowy** — szatnia ma przesąd (lewa skarpeta pierwsza). Uszanuj → D+. Wyśmiej → D−, a po porażce D−−.
25. **Egoista** — koledzy mówią ci wprost, że za mało podajesz (po meczu z 0 podań). Przeproś i obiecaj → cel: 5 podań. Broń się golami → T+ D−.
26. **Pożegnanie weterana** — ostatni mecz legendy klubu. Oddaj mu opaskę/karnego → D++ K++. Graj swoje → 0.
27. **Wspólny biznes** — kolega namawia na inwestycję w bar. Wejdź → $−−, łańcuch „Bar" (zysk albo kłopot zależnie od późniejszych decyzji). Odmów → 0.
28. **Plotka o transferze kolegi** — wiesz, że odchodzi. Zachowaj dla siebie → D+. Powiedz dziennikarzowi → $+ D−− gdy wyjdzie.
29. **Trening indywidualny w parze** — przyjaciel z szatni proponuje dodatkowe wrzutki. Tak → E−, pod-ocena Gra głową +. Nie → 0.
30. **Obóz integracyjny** — paintball/góry. Rywalizuj na całego → D+ ryz. uraz. Baw się spokojnie → D+ M+. Udawaj chorobę → E+ D−.

## A2. Trener i sztab (25)
31. **Rozmowa o roli** — trener pyta, gdzie czujesz się najlepiej. Twoja pozycja → 0. Gdzie zespół potrzebuje → T++ , 3 mecze na innej pozycji. Zażądaj gry z przodu → ryz. T−.
32. **Dodatkowy trening** — w dzień wolny. Przyjdź → T+ E−− , przyrost wybranej umiejętności. Odmów grzecznie → 0. Nie przyjdź bez słowa → T−−.
33. **Spóźnienie** — korek na odprawę. Zadzwoń i przeproś → T−(mało) $− kara. Zmyśl wymówkę → ryz. 50%: 0 / T−−.
34. **Analiza wideo** — trener pokazuje twoje błędy przy wszystkich. Przyjmij z pokorą → T+. Dyskutuj → ryz. T−/T+ (jeśli masz rację wg statystyk). Obraź się → T−− M−.
35. **Zagraj z urazem** — przed ważnym meczem czujesz mięsień. Zgłoś → mecz na ławce, T0. Zagraj na środkach → pełny mecz, ryz. 35% dłuższej kontuzji, T++. 
36. **Rotacja** — trener chce cię oszczędzić w pucharze. Zaakceptuj → E+ T+. Poproś o grę → zagrasz, T0 E−. 
37. **Nowy trener** (zmiana w klubie) — zaczynasz od neutralnej relacji. Pierwsze wrażenie: pracowitość → T+; pewność siebie → ryz.; dystans → 0.
38. **Asystent ma uwagi** — proponuje zmianę techniki strzału. Spróbuj → 3 mecze z mniejszą stabilnością, potem trwała premia. Odmów → 0.
39. **Kara finansowa** — za żółtą kartkę za dyskusje. Zapłać → $−. Odwołaj się → ryz.: zwrot / T−.
40. **Stały fragment** — trener szuka wykonawcy wolnych. Zgłoś się → test w minigrze: sukces = rola. Nie → 0.
41. **Opaska na próbę** — kapitan kontuzjowany. Przyjmij → presja: wygrana = T++ D+; porażka = M−. Wskaż starszego kolegę → D++.
42. **Taktyka defensywna** — trener każe ci wracać do obrony. Wykonaj → mniej okazji ofensywnych w meczu, T++. Graj swoje → okazje bez zmian, T−.
43. **Pochwała publiczna** — trener chwali cię w mediach. Podziękuj drużynie → D+ . Przyjmij → M+. 
44. **Krytyka publiczna** — trener mówi, że „musisz dać więcej". Odpowiedz na boisku (cel: ocena ≥ 7) → T++ M+. Odpowiedz w prasie → T−− K+.
45. **Fizjoterapeuta radzi przerwę** — przeciążenie. Posłuchaj → tydzień wolnego, ryzyko kontuzji ↓. Zignoruj → ryz. kontuzji ↑ przez miesiąc.
46. **Testy wydolnościowe** — początek sezonu. Daj z siebie wszystko → E−− T+ premia Szybkości. Oszczędzaj się → 0.
47. **Prośba o wolne** — rodzinna uroczystość w dniu treningu. Poproś → przy T ≥ 60 zgoda, M+. Wyjedź bez zgody → T−−.
48. **Trener zagrożony zwolnieniem** — prezes pyta szatnię o zdanie. Poprzyj → T++ ryz. gdy i tak odejdzie. Milcz → 0. Skrytykuj → nowy trener szybciej.
49. **Zmiana systemu** — z dwóch napastników na jednego. Walcz o miejsce (cel na 3 mecze) / poproś o grę na skrzydle / poproś o transfer.
50. **Indywidualny plan** — trener przygotowania oferuje program siły. Tak → Siła + przez sezon, E− przez miesiąc. Nie → 0.
51. **Odprawa przed derbami** — trener wyznacza ci krycie gwiazdy rywala. Przyjmij → więcej akcji defensywnych. Odmów → T−.
52. **Zakaz mediów** — klub zakazuje wywiadów po porażce; dziennikarz dzwoni. Odmów → T+. Porozmawiaj anonimowo → $+ ryz. T−−.
53. **Psycholog** — po serii pudeł proponuje sesje. Skorzystaj → M+ stabilniejszy celownik 5 meczów. Odmów → 0.
54. **Dodatkowe karne** — zostań po treningu ćwiczyć jedenastki. Tak → E− pod-ocena Stałe fragmenty +. Nie → 0.
55. **Trener z dzieciństwa** — pierwszy szkoleniowiec prosi o wizytę na turnieju dzieci. Jedź → K+ M+ E−. Wyślij koszulki → K+ $−.

## A3. Media i wywiady (25)
56. **Flash po hat-tricku** — „Jesteś najlepszy w lidze?" Skromnie → D+ K+. Pewnie → K++ D−. Zespołowo → D++.
57. **Flash po porażce** — „Kto zawinił?" Biorę to na siebie → D++ T+ K−. Sędzia → K+ ryz. kara. Wymijająco → 0.
58. **Pytanie o transfer** — „Chcesz odejść?" Jestem tu szczęśliwy → K++. Zobaczymy → oferty ↑ K−. Marzę o większym klubie → oferty ↑↑ K−− T−.
59. **Pytanie o trenera** — po posadzeniu na ławce. Szanuję decyzję → T+. Zasługuję na grę → K+ T−. Bez komentarza → 0.
60. **Okładka magazynu** — sesja lifestyle'owa. Zgódź się → S+ K+ E−. Odmów → T+ („skupiony na piłce”).
61. **Podcast kibiców** — godzinna rozmowa. Idź → K++ E−. Odmów → 0.
62. **Zmyślony cytat** — gazeta przypisuje ci słowa o koledze. Sprostuj publicznie → D+. Zignoruj → D−. Pozwij → $− K+ ryz.
63. **Ranking talentów** (wiek ≤ 21) — jesteś w „top 50 młodych". Udostępnij → K+ S+. Powiedz „to tylko lista” → T+.
64. **Dziennikarz-przyjaciel** — proponuje stały kontakt. Zgoda → lepsze nagłówki, czasem prośby o przecieki. Odmowa → 0.
65. **Zdjęcia z imprezy** — paparazzi przed meczem. Przeproś → T− K0. Wyjaśnij (urodziny mamy) → ryz. Zignoruj → T− S−.
66. **Program telewizyjny** — zaproszenie do talent show jako gość. Idź → K++ S+ E−− T−. Odmów → 0.
67. **Wywiad przed derbami** — „Co powiesz rywalom?" Szacunek → 0. Prowokacja → K++ , obrońcy rywala agresywniejsi w meczu. 
68. **Dokument o klubie** — kamery w szatni przez miesiąc. Bądź sobą → osobowość publiczna ↑. Graj pod kamerę → K+ D−.
69. **Media społecznościowe: wpadka** — post po porażce wygląda jak kpina. Usuń i przeproś → K−(mało). Broń → K−− . Zrzuć na agencję → S−.
70. **Media społecznościowe: wyzwanie** — viralowy trik piłkarski. Nagraj (minigra) → sukces K++ S+ / porażka mem, K+ M−.
71. **Felietonista cię skreśla** — „za słaby na tę ligę". Odpowiedz golem (cel) → K++ M+. Odpowiedz wpisem → K+ T−.
72. **Wywiad o dzieciństwie** — szczera historia → K++ M+. Bez prywatności → 0.
73. **Konferencja reprezentacji** — „Kto jest liderem kadry?" Kapitan → Sel+ D(kadra)+. Ja → ryz.
74. **Plebiscyt** — głosowanie na piłkarza miesiąca; możesz poprosić kibiców o głosy. Poproś → K+ szansa ↑. Nie → T+.
75. **Dziennikarz pyta o pieniądze** — po dużym kontrakcie. „Gram dla klubu" → K+. „Zasłużyłem" → K− D−. Przekaż część na cel → K++ $−.
76. **Cytat z dzieciństwa** — wyciągają, że kibicowałeś rywalowi. Zaprzecz → ryz. Przyznaj z humorem → K+. 
77. **Sędzia** — po spornym karnym. Krytykuj → kara $−− K+. Milcz → 0. Pochwal mimo wszystko → K− T+.
78. **Wywiad zagraniczny** — pytają o grę w ich lidze. Otwórz drzwi → oferty z tego kraju ↑. Zamknij → K+.
79. **Rozmowa na żywo z kibicami** — trudne pytanie o słabą formę. Szczerze → K+ M+. Żart → ryz. 
80. **Książka** (wiek ≥ 28, wysoka sława) — propozycja autobiografii. Szczera → $++ ryz. D− T−. Grzeczna → $+. Odmów → 0.

## A4. Kibice i społeczność (20)
81. **Autografy** — tłum po treningu. Zostań godzinę → K++ E−. Kilka podpisów → K+. Uciekaj → K−.
82. **Chory kibic** — prośba o odwiedziny w szpitalu. Jedź → K++ M+ E−. Wyślij koszulkę → K+.
83. **Transparent** — kibice wywiesili twój portret. Podziękuj golem (cel) → K++. Podziękuj wpisem → K+.
84. **Gwizdy** — po serii pudeł. Brawa dla trybun → K+. Gest uciszenia po golu → K−− M+. Nic → 0.
85. **Spotkanie z fanklubem** — wieczór w pubie kibiców. Idź → K++ E−. Odmów → K−.
86. **Akcja charytatywna** — licytacja koszulki. Oddaj z meczu, w którym strzeliłeś → K++. Zwykłą → K+.
87. **Dziecko z eskorty** — prosi o gola dla niego. Obiecaj → gol = K++ M++ ; brak = M−. Uśmiechnij się tylko → 0.
88. **Kibic na boisku** — wbiega po selfie. Zrób zdjęcie → K++ ryz. kara klubu. Odejdź → 0.
89. **Protest kibiców** — bojkot przeciw zarządowi. Poprzyj → K++ prezes−. Neutralnie → 0. Poprzyj zarząd → K−−.
90. **Lokalna szkoła** — lekcja WF z gwiazdą. Poprowadź → K+ M+ E−. Odmów → 0.
91. **Mural** — miasto chce namalować twój portret (status „ikona"). Zgoda → K+ . Poproś o mural drużyny → D++ K+.
92. **Były klub** — mecz przeciw dawnej drużynie. Nie ciesz się po golu → K(były)+ . Ciesz się → K(obecny)+ .
93. **Wyjazd kibiców** — 600 km za drużyną w środku tygodnia. Podejdź po meczu, oddaj koszulkę → K++. Zejdź do szatni → K−.
94. **Hejt w sieci** — fala po czerwonej kartce. Przerwa od mediów → M+. Odpowiedz → ryz. K−/K+. Zgłoś → 0.
95. **Kibic-senior** — 80-latek chodzi na mecze od 60 lat. Zaproś na trening → K++ zdarzenie prasowe.
96. **Zbiórka na stadion** (niższe ligi) — klub zbiera na murawę. Wpłać → K++ $−. Zorganizuj mecz pokazowy → K+ E−.
97. **Przyśpiewka** — kibice ułożyli piosenkę o tobie. Zatańcz po golu → K++. Skromnie pomachaj → K+.
98. **Konflikt z ultrasami** — żądają wyjaśnień po porażce w derbach. Wyjdź do nich → ryz. K++/K−. Zostaw to klubowi → 0.
99. **Rocznica klubu** — mecz w historycznych koszulkach; proszą o przemówienie. Wygłoś → K+ . 
100. **Kibic rywala** — obraża cię z trybun. Ignoruj → 0. Odpowiedz golem i gestem → K+ kara ryz. Zgłoś sędziemu → 0.

## A5. Partner, rodzina, przyjaciele (25)
101. **Poznanie** (styl życia ≥ próg lub zdarzenie losowe) — ktoś interesujący na imprezie klubowej/w kawiarni/na siłowni. Zagadaj → start relacji P. Odpuść → 0.
102. **Pierwsza randka** — kino / kolacja / spacer. Każda inny koszt E i $, różne premie P.
103. **Mecz czy rocznica** — rocznica wypada w dzień wyjazdu. Zaplanuj coś po powrocie → P+. Zapomnij → P−−. Prezent-niespodzianka → P++ $−.
104. **Wspólne mieszkanie** — propozycja. Zgoda → trwała premia regeneracji, nowe zdarzenia domowe. Za wcześnie → P−(mało).
105. **Zazdrość o czas** — „Widuję cię tylko w telewizji." Wolny wieczór razem → P++ E0 (odpoczynek liczy się normalnie). Obiecaj wakacje → P+ . Zbądź → P−−.
106. **Transfer za granicę** — partner ma tu pracę. Zostań → P++ oferta przepada. Jedźcie razem → P+ , partner szuka pracy (łańcuch). Związek na odległość → P− co miesiąc.
107. **Oświadczyny** (P ≥ 85, czas ≥ 2 sezony) — oświadcz się → ślub w przerwie między sezonami, trwałe M+. Poczekaj → 0.
108. **Ślub** — skromny / duży / medialny (S+ K+ $−−).
109. **Dziecko** (opcjonalnie, po ślubie) — narodziny: M++ na sezon, E− przez 2 miesiące (nieprzespane noce), celebracja „kołyska".
110. **Kryzys** (P < 40) — rozmowa / terapia par ($− czas) / rozstanie.
111. **Rozstanie** — M−− na miesiąc; wybór: rzuć się w trening (umiejętność +) / wyjdź z kolegami (D+) / odpocznij.
112. **Mama dzwoni** — „Nie zapomniałeś o babci?" Jedź w dzień wolny → M+ E−. Zadzwoń → M+(mało).
113. **Dom dla rodziców** (majątek ≥ próg) — kup → $−−− M++ trwałe, osiągnięcie. Później → 0.
114. **Brat/siostra w tarapatach** — prosi o pieniądze na długi. Pomóż → $−− M+. Pomóż pod warunkiem → łańcuch. Odmów → M−.
115. **Przyjaciel z podwórka** — chce bilety i wejście do szatni. Załatw → M+ ryz. T−. Bilety tak, szatnia nie → M+.
116. **Kuzyn-„menedżer"** — chce zarządzać twoją karierą. Zgódź się → gorsze negocjacje, M+ rodziny. Odmów → M−(mało).
117. **Stary trener juniorów choruje** — zbiórka. Wpłać i nagłośnij → K+ M+. Wpłać po cichu → M++.
118. **Zjazd klasowy** — w tygodniu meczowym. Jedź → M+ E−. Odmów → 0.
119. **Rodzina na trybunach** — pierwszy raz widzą cię na żywo. Mecz ze stawką morale: gol = M+++.
120. **Tęsknota za domem** (transfer zagraniczny, pierwszy sezon) — M− tygodniowo, dopóki: nauczysz się języka (czas) / sprowadzisz bliskich ($) / znajdziesz przyjaciół (D ≥ 70).
121. **Nauka języka** — kurs: E− przez 8 tygodni → D+ K+ trwałe w tym kraju.
122. **Pies** — adopcja: M+ trwałe, drobny koszt, zdarzenia spacerowe (regeneracja +).
123. **Wakacje** (przerwa między sezonami) — plaża (E pełna, M+) / obóz indywidualny (umiejętność +, E średnia) / podróż charytatywna (K+ M+).
124. **Święta** — mecz w święta: zostań z drużyną (D+) / krótki wypad do domu (M+ E−).
125. **Przyjaciel zazdrosny o sukces** — wyrzuca ci, że się zmieniłeś. Porozmawiaj szczerze → M+. Zerwij kontakt → M−.

## A6. Pieniądze, sponsorzy, agent (25)
126. **Pierwszy sponsor** — lokalna piekarnia oferuje grosze i darmowe bułki. Przyjmij → S+ . Czekaj na lepszego → ryz.
127. **Sesja zdjęciowa** — dzień przed meczem. Zrób → $+ S+ E−. Przełóż → S−(mało).
128. **Konflikt sponsorów** — producent butów zabrania grać w ulubionej parze. Graj w ich butach → S+ inna premia. Odmów → S−− utrata umowy.
129. **Reklama telewizyjna** — żenujący scenariusz. Zagraj → $++ K− (memy). Poproś o zmianę → ryz. Odmów → S−.
130. **Klauzula wizerunkowa** — po nocnym wyjściu sponsor grozi karą. Przeproś → S+. Negocjuj przez agenta → zależnie od poziomu agenta.
131. **Własna linia** (wysoka sława) — odzież/perfumy z twoim nazwiskiem. Wejdź → inwestycja, stały dochód, zdarzenia. Odmów → 0.
132. **Doradca inwestycyjny** — „pewny" interes z wysokim zwrotem. Sprawdź przez agenta → wychodzi oszustwo, 0. Wejdź bez sprawdzania → $−−. Odmów → 0.
133. **Podatki** — zaległość wynikła z błędu księgowego. Zapłać z odsetkami → $−. Zatrudnij księgowego → stały koszt, koniec takich zdarzeń.
134. **Agent chce podwyżki prowizji** — zgoda → lepsze oferty. Odmowa → ryz. odejście. Zmień agenta.
135. **Podbieranie przez innego agenta** — obiecuje wielki klub. Zmień → ryz. 50%: realna oferta / puste obietnice i T−. Zostań → lojalność: zniżka.
136. **Premia za awans** — klub ma kłopoty z wypłatą. Poczekaj → D+ K+ , wypłata później (80%). Żądaj teraz → $+ prezes−. Zrzeknij się → K+++.
137. **Zaległa pensja** (niższe ligi) — trzy mecze bez wypłaty. Strajk z drużyną → D++ T−. Graj dalej → K+. Rozwiąż kontrakt → wolny transfer.
138. **Samochód marzeń** — dealer daje zniżkę za zdjęcie. Kup → $− S+. Odmów → 0.
139. **Kradzież** — włamanie do domu, znika jeden przedmiot stylu życia. Ubezpieczenie (jeśli wykupione) zwraca. Zdarzenie zachęca do alarmu.
140. **Fundacja** — propozycja założenia własnej. Załóż → stały koszt, K+ trwałe, zdarzenia. Wspieraj istniejącą → jednorazowo.
141. **Kolega prosi o poręczenie kredytu** — zgoda → ryz. 25% spłacasz ty. Odmowa → D−(mało).
142. **Gra komputerowa** — wydawca chce twój wizerunek na okładce regionalnej. Zgoda → $+ K+.
143. **Mecz gwiazd / pokazowy** — w przerwie reprezentacyjnej. Zagraj → $+ K+ E− ryz. uraz. Odmów → E+.
144. **Stary kontrakt butów wygasa** — dwie oferty: więcej pieniędzy vs lepsze buty.
145. **Licytacja pamiątki** — ktoś chce kupić twoją pierwszą koszulkę. Sprzedaj → $+. Oddaj do muzeum klubu → K++.
146. **Dług u kolegi** (jeśli pożyczyłeś od niego wcześniej) — upomina się w złym momencie.
147. **Nagroda miasta** — gala i czek na cel charytatywny do wskazania.
148. **Biznes rodzinny** — rodzice chcą otworzyć sklep z twoim nazwiskiem. Zainwestuj → mały stały dochód, M+.
149. **Oszust podszywa się** — fałszywy profil zbiera pieniądze. Zareaguj szybko → K+. Zignoruj → K−.
150. **Premia lojalnościowa** — klub oferuje bonus za przedłużenie bez negocjacji. Weź → $+ T+. Negocjuj → minigra.

## A7. Transfery i kariera (20)
151. **Skaut na trybunach** — wiesz, że obserwuje cię większy klub. Mecz ze stawką: ocena ≥ 8 → oferta.
152. **Oferta w ostatnim dniu okna** — decyzja w jednej turze, bez rozmowy z trenerem.
153. **Klub blokuje transfer** — prezes odrzuca ofertę. Zaakceptuj → K+ T+. Poproś publicznie o zgodę → K−− oferta wraca. Strajk → kary.
154. **Wypożyczenie** — klub chce cię ograć w niższej lidze. Idź → pewny skład, szybszy rozwój. Zostań i walcz → ławka.
155. **Powrót do pierwszego klubu** (późna kariera) — niższa płaca, K+++ M++.
156. **Rywal zza miedzy** — oferta od odwiecznego rywala. Przyjmij → $++ K−−− w starym klubie, zdarzenia derbowe. Odmów → K++.
157. **Egzotyczna liga** — ogromne pieniądze, słaby poziom. Jedź → $+++ Sel− forma mniej widoczna. Odmów → 0.
158. **Klauzula odstępnego** — agent proponuje wpisanie niskiej. Zgoda → łatwiejszy transfer, prezes−.
159. **Testy medyczne** — wychodzi stary uraz. Ujawnij historię → ryz. niższa oferta. Zatajenie niemożliwe (uczciwość systemu).
160. **Dwie oferty naraz** — wielki klub z ławką vs średni z pewnym składem; pokazana prognoza minut i trudności.
161. **Prezes chce cię sprzedać** — klub potrzebuje pieniędzy. Zgódź się → podpis ×2. Zostań → K++ prezes−.
162. **Nowy właściciel** — bogaty inwestor: lepsi koledzy, większa konkurencja.
163. **Bankructwo klubu** (rzadkie, niższe ligi) — degradacja, wolny transfer dla wszystkich.
164. **Trener zabiera cię ze sobą** — odchodzi do większego klubu i chce cię tam (T ≥ 85).
165. **Zainteresowanie kadry innego kraju** (podwójne obywatelstwo, przed debiutem) — wybór reprezentacji na całą karierę.
166. **Przedłużenie w trakcie kontuzji** — klub oferuje gorsze warunki. Przyjmij bezpieczeństwo / zaryzykuj powrót do formy.
167. **Pożegnanie z klubem** — ostatni mecz przed transferem: runda honorowa, list do kibiców (K+ trwałe w rekordzie).
168. **Zmiana pozycji na stałe** (wiek ≥ 30) — trener proponuje cofnięcie do pomocy: mniej zależne od Szybkości.
169. **Propozycja grającego asystenta** (wiek ≥ 33) — mniej minut, T trwałe, przygotowanie do końca kariery.
170. **Ostatni kontrakt** — rok po roku; każda zima pytanie: jeszcze sezon czy koniec?

## A8. Zdrowie i ciało (15)
171. **Przeziębienie** — graj (E−, forma −) / odpocznij (mecz z trybun).
172. **Drobny uraz na treningu** — lód i gra / tydzień przerwy.
173. **Zabieg** — operacja teraz (6 tyg. przerwy, pełne zdrowie) / leczenie zachowawcze (gra z ryzykiem nawrotu).
174. **Rehabilitacja** — sumienna (minigry rehabilitacyjne, szybszy powrót) / minimalna.
175. **Powrót po kontuzji** — pierwszy mecz: trener pyta, ile minut dasz radę.
176. **Bezsenność przed finałem** — melisa i spokój (M+) / gra na konsoli do 3 rano (E−) / rozmowa z psychologiem.
177. **Waga po wakacjach** — dodatkowe treningi (E−) / dieta (M−) / zignoruj (Szybkość − przez miesiąc).
178. **Nowe wkładki do butów** — fizjo proponuje zmianę: 2 mecze adaptacji, potem mniej urazów.
179. **Badania okresowe** — wykryty niedobór: suplementacja = E+ trwałe.
180. **Wstrząs po zderzeniu** — protokół: zejdź z boiska (T+ zdrowie) / graj dalej (niedostępne — gra wymusza bezpieczeństwo, pokazuje dlaczego).
181. **Zmęczenie sezonem** — po 50 meczach: poproś o wolne / zaciśnij zęby (ryzyko kontuzji ↑).
182. **Joga/pilates** — nowe zajęcia: E− przez miesiąc, potem mniejsze ryzyko kontuzji.
183. **Uraz w kadrze** — klub wściekły na federację; ty między młotem a kowadłem.
184. **Zakazana substancja w suplemencie** — producent oferuje „cudowną" odżywkę. Sprawdź u lekarza klubu → odrzucona, T+. Weź bez sprawdzania → ryz. dyskwalifikacja.
185. **Wiek** (≥ 32) — ciało wolniej się regeneruje: zmień plan (mniej treningów, więcej odnowy) / trenuj jak dawniej.

## A9. Pokusy i dylematy moralne (15)
186. **Propozycja ustawienia meczu** — nieznajomy oferuje ×20 płacy za porażkę. Odmów → 0. **Zgłoś** → T+ K++ osiągnięcie. Przyjmij → $+++ , ryz. wykrycia rośnie z każdym razem: dyskwalifikacja, zerwane umowy, plama w Rekordzie Kariery.
187. **Kolega ustawia** — widzisz, że partner celowo psuje. Zgłoś → D− krótkoterminowo, K++ . Porozmawiaj z nim → łańcuch. Milcz → ryz.
188. **Symulowanie** — w polu karnym lekki kontakt. Padnij → ryz. karny / żółta kartka i K−. Graj dalej → K+.
189. **Ręka, której nie widział sędzia** — przyznaj się → gol anulowany, nagroda fair play K+++ . Milcz → gol, ryz. afera po meczu.
190. **Prezent od agenta rywala** — zegarek „bez zobowiązań". Zwróć → 0. Przyjmij → zdarzenie zwrotne.
191. **Nocne wyjście przed meczem** — wszyscy idą. Idź → D+ E−− ryz. T−−. Zostań → T+.
192. **Podrobiona kontuzja** — nie chcesz jechać na mecz towarzyski kadry. Udaj → Sel−− gdy wyjdzie. Jedź → E−.
193. **Przeciek składu** — dziennikarz płaci za skład przed meczem. Odmów → 0. Sprzedaj → $+ ryz. T−−−.
194. **Zemsta na boisku** — rywal sfaulował cię brutalnie. Oddaj → czerwona ryz. Odpowiedz golem (cel) → M++.
195. **Sędzia się pomylił na twoją korzyść** — karny z kapelusza. Strzelaj normalnie / celowo spudłuj (fair play K++ T−− D−).
196. **Przyjaciel prosi o kłamstwo** — alibi przed trenerem. Kryj → D+ ryz. T−. Odmów → D−.
197. **Niewłaściwy post** — kolega pisze coś obraźliwego; drużyna ma go poprzeć. Odetnij się → K+ D−. Milcz → 0.
198. **Oferta „pod stołem"** — klub kontaktuje się z tobą nielegalnie przed końcem umowy. Zgłoś / słuchaj (ryz. kara).
199. **Presja na grę przeciw przyjacielowi** — trener każe ostro go kryć po jego kontuzji. Graj twardo, fair → T+. Odpuść → T−.
200. **Wygodne kłamstwo w wywiadzie** — przypisać sobie asystę kolegi? → D−− gdy wyjdzie.

## A10. Boisko i dzień meczowy (20)
201. **Debiut** — trener pyta: od pierwszej minuty czy z ławki? Wybór zmienia presję i liczbę okazji.
202. **Derby** — tydzień podwyższonej stawki: wszystkie zmiany relacji ×2.
203. **Ulewa** — wybór butów w odprawie ma znaczenie.
204. **Bramkarz rywala w życiowej formie** — prasa: „nie puścił gola od 5 meczów". Cel: pokonaj go.
205. **Były kolega w bramce rywala** — zna twoje karne (pierwszy karny trudniejszy, chyba że zmienisz róg).
206. **Sto meczów** — jubileusz: opaska na ten mecz.
207. **Minuta ciszy / żałoba w klubie** — mecz o podwyższonym morale drużyny.
208. **Rekord w zasięgu** — brakuje gola do rekordu klubu: presja na celownik, wielka nagroda.
209. **Kolega goni koronę strzelców** — prosi o podania w ostatniej kolejce. Pomóż → D+++ . Graj dla siebie → twoje statystyki.
210. **Ty gonisz koronę** — ostatnia kolejka, rywal ma tyle samo goli; na żywo wiadomości z drugiego stadionu.
211. **Mecz o wszystko** — awans/spadek w ostatniej kolejce; wybór przemowy w szatni.
212. **Czerwona kartka kolegi w 10. minucie** — trener przesuwa cię do obrony (inne akcje).
213. **Zmiana bramkarza** — rezerwowy w bramce twojej drużyny: więcej akcji defensywnych.
214. **Sędzia kalosz** — pierwsza połowa pełna błędów; w przerwie wybór: skup się (M+) / protestuj (ryz. kartka).
215. **Seria rzutów karnych** — trener pyta, który chcesz strzelać: pierwszy (mniej presji) czy piąty (decydujący, większa chwała).
216. **Trybuny wyprzedane po raz pierwszy** (niższe ligi) — dzięki twojej sławie: K+ premia klubu.
217. **Pusty stadion** (kara dla klubu) — brak wsparcia trybun.
218. **Mecz na wysokości / w upale** — energia spada szybciej; wybór tempa.
219. **Kontuzja rywala po twoim wejściu** — przeproś i odwiedź (K+) / ignoruj (K−).
220. **Hat-trick w zasięgu przy karnym kolegi** — poprosić o piłkę?

## A11. Reprezentacja (15)
221. **Pierwsze powołanie** — telefon od selekcjonera; reakcja klubu, kibiców, rodziny.
222. **Kadra młodzieżowa czy seniorska** (wiek ≤ 21) — pewny skład w młodzieżówce vs ławka u seniorów.
223. **Hymn** — debiut: stawka morale.
224. **Konflikt klub–kadra** — klub nie chce cię puścić na mecz towarzyski. Jedź → Sel+ T−. Zostań → T+ Sel−.
225. **Pominięty w powołaniach** — milcz i pracuj (cel formy) / skomentuj (Sel−−).
226. **Współlokator na zgrupowaniu** — gwiazda kadry: zaprzyjaźnij się (D kadry+) / rywalizuj.
227. **Numer w kadrze** — legenda kończy karierę i proponuje ci swój numer.
228. **Turniej: mecz otwarcia** — cały kraj patrzy; K kadry ×2.
229. **Turniej: nuda w hotelu** — integracja (D+) / indywidualny trening / kontakt z bliskimi (M+).
230. **Turniej: kontuzja przed finałem** — ryzyko czy rozsądek.
231. **Powrót z medalem** — parada, przyjęcie u władz, S+++ .
232. **Odpadnięcie po twoim pudle** — fala krytyki; łańcuch „Odkupienie".
233. **Opaska kadry** — selekcjoner pyta, czy udźwigniesz.
234. **Zakończenie kariery reprezentacyjnej** (wiek ≥ 31) — więcej energii dla klubu vs kolejne turnieje.
235. **Mecz pożegnalny w kadrze** — jubileuszowy występ, K+++ w rekordzie.

## A12. Kamienie milowe i życie (15)
236. **18. urodziny** — pierwszy „dorosły" kontrakt, impreza z drużyną.
237. **Prawo jazdy** — odblokowuje pojazdy.
238. **Pierwsza wypłata** — na co? Prezent dla rodziców (M+) / buty / oszczędności.
239. **Pierwsze mieszkanie** — wyprowadzka z domu: M−(krótko) samodzielność+.
240. **Pierwszy gol zawodowy** — pamiątkowa piłka do gabloty.
241. **21. urodziny** — „koniec talentu, początek piłkarza": zdarzenie prasowe.
242. **Setny gol** — klub przygotowuje oprawę.
243. **30. urodziny** — rozmowa z trenerem przygotowania o zmianie planu.
244. **Matura / studia zaoczne** (wiek 18–22) — ucz się (E− przez okres, potem lepsze negocjacje i kariera po karierze) / odpuść.
245. **Kurs trenerski** (wiek ≥ 30) — przygotowanie do życia po piłce.
246. **Twoja ulica/boisko w rodzinnym mieście** — otwarcie obiektu twojego imienia.
247. **Spotkanie idola** — legenda, na której się wzorowałeś, chwali cię (M++).
248. **Uczeń cię przerasta** (łańcuch „Uczeń") — młodzik, któremu pomagałeś, zabiera ci miejsce albo dziękuje ci w wywiadzie.
249. **Ostatni mecz** — wybór: ogłoś wcześniej (trasa pożegnalna, K+++) / zrób to po cichu.
250. **Dzień po** — pierwsze śniadanie na emeryturze; podsumowanie kariery.

## A13. Zdarzenia kontekstowe-szablony (generują setki wariantów)
Każdy szablon podstawia rywala, kolegę, liczbę, miejsce w tabeli:
- **Po meczu**: hat-trick, gol w debiucie, gol w doliczonym czasie, asysta piętą, pudło z metra, czerwona kartka, obroniony karny, samobój, ocena 10, ocena < 4, seria 5 meczów z golem, 5 bez gola.
- **Tabela**: lider po 10 kolejkach, strefa spadkowa, awans matematyczny, mistrzostwo, baraże.
- **Klasyfikacje**: wejście do top 10 / top 3 strzelców, objęcie prowadzenia, strata prowadzenia w ostatniej kolejce, rekord ligi w zasięgu.
- **Rynek**: plotka o tobie, plotka o koledze, zwolnienie trenera rywala, wielki transfer w lidze.
- **Kalendarz**: urodziny, rocznica debiutu, rocznica ślubu, święta, pierwszy dzień obozu, ostatni dzień okna.
- **Przedmioty**: zużył się przedmiot powiązany z zaproszeniem (napraw / kup / odmów), nowy model butów sponsora, awaria auta.
- **Relacje**: przekroczenie progu w górę i w dół dla każdej z relacji (10 zdarzeń × 5 relacji).

## A14. Łańcuchy fabularne (wieloetapowe)
1. **Uczeń** — pomagasz młodzikowi → rywalizacja o skład → on odchodzi do giganta → spotkanie w finale.
2. **Odkupienie** — zmarnowany karny w wielkim meczu → fala krytyki → praca z psychologiem → ta sama sytuacja po latach.
3. **Bar** — inwestycja z kolegą → kłopoty → wybór: dopłać / sprzedaj / przejmij.
4. **Klub z dzieciństwa** — prośba o wsparcie → akademia → awanse → powrót na ostatni sezon.
5. **Rywal życia** — rówieśnik z innej drużyny: wyścig w klasyfikacjach, wspólna kadra, przyjaźń albo wrogość zależna od twoich wypowiedzi.
6. **Dziennikarz** — od pierwszego wywiadu do biografii; może cię zdradzić albo obronić.
7. **Trener-ojciec** — szkoleniowiec, który dał ci szansę, prosi po latach o lojalność w gorszym klubie.
8. **Kontuzja kariery** — długi uraz: rehabilitacja, zwątpienie, powrót, mecz powrotny.
9. **Związek** — od poznania do rodziny (A5).
10. **Korupcja** — pierwsza propozycja → presja → szantaż, jeśli raz uległeś → jedyne wyjście: zgłoszenie.
11. **Fundacja** — pojedyncza akcja → własna fundacja → nagroda społeczna.
12. **Kapitan** — z rezerwowego do lidera szatni: kryzys drużyny, bunt, pojednanie.
13. **Emigracja** — obcy kraj, język, samotność, adaptacja, status ulubieńca.
14. **Ostatni taniec** — ostatni sezon z ogłoszeniem z góry: każdy stadion żegna cię inaczej zależnie od historii.

---

# ZAŁĄCZNIK B — KATALOG OSIĄGNIĘĆ (część specyfikacji)

Zapis „a / b / c" oznacza osobne osiągnięcia-progi w jednej rodzinie. Nazwy robocze — nadaj własne, charakterne.

## B1. Pierwsze kroki (20)
Ukończ testy · Otrzymaj 3 oferty po testach · Podpisz pierwszy kontrakt · Pierwszy mecz · Pierwszy mecz w pierwszym składzie · Pierwszy gol · Pierwsza asysta · Pierwsze udane podanie długie · Pierwszy przechwyt · Pierwszy drybling · Pierwsza główka celna · Pierwszy gol z wolnego · Pierwszy karny · Pierwszy tytuł Zawodnika Meczu · Pierwsze zwycięstwo · Pierwsza wypłata · Pierwszy zakup · Pierwszy trening na 3 gwiazdki · Pierwsza gwiazdka poziomu · Pierwszy sezon ukończony.

## B2. Gole — kariera
Gole łącznie: 10 / 25 / 50 / 100 / 200 / 300 / 400 / 500 / 750 / 1000.
Gole w lidze: 10 / 50 / 100 / 200 / 300 / 500. Gole w pucharach krajowych: 5 / 15 / 30 / 50. Gole w pucharach kontynentalnych: 5 / 15 / 30 / 50 / 100. Gole w kadrze: 1 / 10 / 25 / 50 / 100.
Gole lewą nogą: 10 / 50 / 100. Prawą: 10 / 50 / 100. Głową: 5 / 25 / 50 / 100. Z dystansu: 5 / 25 / 50 / 100. Z wolnych: 1 / 10 / 25 / 50. Z karnych: 5 / 25 / 50. Z woleja: 1 / 10 / 25. Lobem: 1 / 10 / 25. Z pierwszej piłki: 10 / 50 / 100. Po solowym dryblingu: 1 / 10 / 25. Z ostrego kąta: 1 / 10. Gole w doliczonym czasie: 1 / 5 / 15. Gole zwycięskie: 10 / 50 / 100. Gole otwierające wynik: 10 / 50 / 100.

## B3. Gole — mecz i sezon
Dublet · Hat-trick · Hat-trick klasyczny (lewa, prawa, głowa) · 4 gole w meczu · 5 goli · Podwójny hat-trick · Hat-trick w jednej połowie · Hat-trick w debiucie · Hat-trick z ławki · Hat-tricki w karierze: 5 / 10 / 25 · Gol w 1. minucie · Gol bezpośrednio z rożnego · Gol z połowy boiska · Gol po rykoszecie od słupka · Gol i asysta w jednym meczu (1 / 25 / 100 razy) · Gol w każdym meczu miesiąca · Seria meczów z golem: 3 / 5 / 8 / 10 / 15 · Gole w sezonie ligowym: 10 / 20 / 30 / 40 / 50 · Gole w sezonie we wszystkich rozgrywkach: 20 / 40 / 60 · Gol przeciwko każdej drużynie ligi w jednym sezonie · Gol w finale · Gol w obu meczach dwumeczu · Gol w derbach: 1 / 5 / 10 · Gol byłemu klubowi · Gol w 18. urodziny.

## B4. Asysty i podania
Asysty łącznie: 10 / 25 / 50 / 100 / 200 / 300 / 500. Asysty w sezonie: 10 / 15 / 20 / 30. Asysty w meczu: 2 / 3 / 4. Hat-trick asyst w jednej połowie. Seria meczów z asystą: 3 / 5 / 8.
Podania celne łącznie: 100 / 500 / 1000 / 2500 / 5000 / 10 000. Podania w meczu: 5 / 10 / 15. Mecz ze 100% celności (min. 8 podań): 1 / 10 / 50. Długie podania celne: 50 / 250 / 1000. Prostopadłe otwierające: 10 / 50 / 200. Dośrodkowania celne: 25 / 100 / 500. Asysta głową · Asysta z rożnego: 1 / 10 / 25 · Asysta z wolnego: 1 / 10 · Asysta do tego samego kolegi 10 / 25 razy („duet") · Asysta bez patrzenia (podanie do partnera odkrytego dzięki Wizji) · Kluczowe podania: 50 / 250 / 1000.

## B5. Drybling, obrona, gra głową, stałe fragmenty
Udane dryblingi: 10 / 50 / 200 / 500 / 1000. Minięcie 3 rywali w jednej akcji. Dryblingi w meczu: 3 / 5.
Przechwyty: 10 / 50 / 200 / 500 / 1000. Przechwyt i gol w tej samej akcji. Odbiory bez faulu: 25 / 100 / 500. Blok strzału na linii: 1 / 10.
Główki celne: 10 / 50 / 200. Wygrane pojedynki w powietrzu: 25 / 100.
Wolne w światło bramki: 10 / 50 / 100. Gol z wolnego ponad murem, pod murem, obok muru. Dwa gole z wolnych w meczu. Karne z rzędu bez pudła: 5 / 10 / 25. Karny „podcinką". Zwycięski karny w serii. Komplet: gol z wolnego, karnego i rożnego w jednym sezonie.
Pod-oceny stylu gry: każdy z 8 pasków na poziomach 1 / 3 / 5 / 7 / 10 (40 osiągnięć) · Wszystkie paski na poziomie 5 · Wszystkie na 10.

## B6. Ocena i Zawodnik Meczu
Zawodnik Meczu: 1 / 10 / 25 / 50 / 100 / 200. W sezonie: 5 / 10 / 20. Z rzędu: 2 / 3 / 5. Ocena 10: 1 / 5 / 25. Maksymalna ocena 5 razy z rzędu. Średnia sezonu ≥ 7 / 8 / 9. Sezon bez oceny poniżej 6. Zawodnik Meczu w finale. Zawodnik Meczu w debiucie. Zawodnik Meczu przeciw byłemu klubowi. Zawodnik miesiąca: 1 / 5 / 15. Jedenastka kolejki: 1 / 10 / 50. Jedenastka sezonu: 1 / 3 / 5 / 10.

## B7. Klasyfikacje strzelców i asystentów
Wejdź do top 10 strzelców ligi · top 3 · lider po rundzie jesiennej · **Król strzelców ligi**: 1 / 3 / 5 razy · Król strzelców na każdym poziomie piramidy · Król strzelców w 3 różnych krajach · **Najlepszy asystent ligi**: 1 / 3 / 5 · Zwycięzca punktacji kanadyjskiej: 1 / 3 · Król strzelców i asyst w jednym sezonie · **Najlepszy strzelec świata** (klasyfikacja światowa): 1 / 3 / 5 · Najlepszy asystent świata: 1 / 3 · Król strzelców pucharu krajowego · pucharu kontynentalnego · turnieju reprezentacyjnego · mistrzostw świata · Wyprzedź lidera w ostatniej kolejce · Wygraj klasyfikację z przewagą 10+ goli · Najlepszy strzelec w historii klubu · Rekord goli klubu w sezonie · Najlepszy strzelec w historii kadry · Najlepszy strzelec w historii ligi · Rekord goli w sezonie ligi · Najmłodszy król strzelców w historii ligi · Najstarszy król strzelców.

## B8. Trofea klubowe
Awans: 1 / 3 / 5 · Awans z każdego poziomu piramidy · Od najniższej do najwyższej ligi w jednym klubie · Mistrzostwo najniższej ligi · Mistrzostwo kraju: 1 / 3 / 5 / 10 · Mistrzostwo w 2 / 3 / 5 krajach · Puchar krajowy: 1 / 3 / 5 · Puchar ligi · Superpuchar · Puchar kontynentalny trzeciego / drugiego / najwyższego poziomu · Najwyższy puchar kontynentalny: 1 / 3 / 5 · Dublet · **Potrójna korona** · Wszystkie trofea klubowe w jednym sezonie · Sezon bez porażki · Komplet zwycięstw u siebie · Komplet zwycięstw w lidze · Mistrzostwo z beniaminkiem · Mistrzostwo z 3 różnymi klubami · Utrzymanie w ostatniej kolejce · Obrona tytułu · 3 tytuły z rzędu · Mistrzostwo zapewnione twoim golem · Zwycięstwo w finale po serii karnych · Odrobienie 3 goli straty · Zwycięstwo w derbach: 1 / 10 / 25 · Zwycięstwo 5:0 i wyżej · Trofea łącznie: 5 / 10 / 20 / 30.

## B9. Reprezentacja
Powołanie · Debiut · Debiut przed 18. / 20. rokiem życia · Występy: 10 / 25 / 50 / 100 / 150 · Gol w debiucie · Hat-trick w kadrze · Awans na turniej kontynentalny · Awans na mistrzostwa świata · Gol na mistrzostwach świata · Gol w każdym meczu fazy grupowej · Wyjście z grupy · Ćwierćfinał / półfinał / finał · Medal · **Mistrzostwo kontynentu** · **Mistrzostwo świata** · Oba tytuły · Obrona tytułu · Najlepszy zawodnik turnieju · Najlepszy młody zawodnik turnieju · Kapitan kadry · Kapitan kadry w wieku ≤ 21 · Mistrzostwo jako kapitan · Zwycięstwa z kadrą: 10 / 25 / 50 · Gol w finale mistrzostw świata · Zwycięski karny w serii na turnieju · Mecz pożegnalny w kadrze.

## B10. Nagrody indywidualne
Młody zawodnik roku · Zawodnik roku klubu: 1 / 3 / 5 · Zawodnik roku klasy rozgrywkowej · Zawodnik roku ligi: 1 / 3 / 5 · Zawodnik roku kontynentu · **Zawodnik roku świata**: 1 / 3 / 5 · Podium plebiscytu światowego · Gol sezonu · Nagroda fair play · Nagroda kibiców · Odkrycie sezonu · Powrót roku (po kontuzji) · Nagroda za działalność społeczną · Miejsce w jedenastce świata: 1 / 5.

## B11. Długowieczność i lojalność
Występy łącznie: 50 / 100 / 250 / 500 / 750 / 1000 · Sezony zawodowe: 5 / 10 / 15 / 20 · Mecze w jednym klubie: 100 / 250 / 500 · Lata w jednym klubie: 5 / 10 / 15 · Ulubieniec / Ikona / Legenda klubu · **Cała kariera w jednym klubie** · Gra w 3 / 5 / 8 klubach · Gra w 2 / 3 / 5 krajach · Gra na każdym poziomie piramidy · Gol w 15 różnych sezonach · Gol po 35. roku życia · Mistrzostwo po 35. · Sezon bez opuszczonego meczu · 3 sezony bez kontuzji · Powrót do pierwszego klubu · Zakończenie kariery w klubie z dzieciństwa · Opaska w klubie · Opaska ≤ 18 lat · Opaska w 3 klubach · 100 meczów jako kapitan.

## B12. Umiejętności i trening
Każda z 5 umiejętności na 25 / 50 / 75 / 90 / 100 (25 osiągnięć) · Wszystkie na 50 / 75 / 90 / 100 · Sesje treningowe: 10 / 50 / 200 / 500 · Sesje perfekcyjne: 5 / 25 / 100 · 10 perfekcyjnych z rzędu · Każda minigra na najwyższym poziomie trudności · Trening przy silnym wietrze zaliczony perfekcyjnie · Sezon bez utraty punktu umiejętności · Odbudowa umiejętności po spadku · Forma +10 · Passa: 5 / 10 meczów · Wyjście z kryzysu wielkim meczem · Morale 100 · Sezon z morale ≥ 70 · Pełna energia przed finałem.

## B13. Relacje i osobowość
Każda z 5 relacji na 100% (5) · Wszystkie na 100% jednocześnie · Trener ≥ 85 przez cały sezon · Odbudowa relacji z < 25 do ≥ 85 · Drużyna 100% w pierwszym sezonie w nowym klubie · Kibice 100% w 3 klubach · Każda etykieta osobowości (5) · Poziom gwiazdy 2–10 (9) · Poziom 10 przed 23. rokiem życia · Poziom 10 utrzymany 3 sezony · Mistrz minigry relacyjnej: wynik perfekcyjny 1 / 10 / 50 · Wywiady: 25 / 100 · Rozwiązany konflikt w szatni · Mentor: doprowadź ucznia do pierwszego składu · Przyjaźń na całe życie (kolega z relacją maksymalną przez 5 sezonów).

## B14. Kontrakty, pieniądze, sponsorzy
Pierwsza podwyżka · Perfekcyjne negocjacje · 5 udanych negocjacji · Premia za asystę wynegocjowana po raz pierwszy · Płaca ×10 / ×50 / ×100 względem pierwszej · Pierwszy agent · Agent Ekspert · Trener personalny Ekspert · Pełny sztab · Pierwszy sponsor · Sponsor w każdej kategorii · Sponsor utrzymany 5 sezonów · Zarobki łącznie: progi · Gotówka w banku: 1 000 / 10 000 / 100 000 / 1 000 000 · Premia co 10 goli: 5 / 20 razy · Transfer: pierwszy · rekord klubu · rekord ligi · rekord świata · Powrót do klubu po latach · Podpis w ostatnim dniu okna · Odrzucenie oferty giganta z lojalności.

## B15. Styl życia i kolekcje
Pierwszy przedmiot / pojazd / nieruchomość · Przedmioty osobiste: 5 / 10 / komplet · Pojazdy: 3 / 7 / komplet · Nieruchomości: 3 / 7 / komplet · Najdroższy pojazd · Najdroższa nieruchomość · Komplet ubrań · Koszulki wszystkich swoich klubów · Koszulka kadry w gablocie · **100% stylu życia** · Buty: każda linia (8) · Komplet butów · Para mistrzowska · Zużyj 10 / 25 / 50 par · Wygraj finał w podstawowych butach · Każda fryzura · 3 / 5 tatuaży · Zaplecze osobiste: każdy element (4) i komplet · Własny biznes: pierwszy / 3 / wszystkie · Fundacja założona · Wpłaty charytatywne: progi · Dom dla rodziców · Klub z dzieciństwa: wsparcie / awans / najwyższa liga.

## B16. Fabuła i wybory
Zgłoś propozycję ustawienia meczu · Odmów 5 pokus · Nagroda fair play za przyznanie się do ręki · Ukończ każdy z 14 łańcuchów (14) · Wszystkie łańcuchy w jednej karierze · Związek: pierwsza randka / wspólne mieszkanie / zaręczyny / ślub / rodzina · Kariera singla z morale ≥ 70 · Nauka języka w 1 / 3 krajach · Studia ukończone · Kurs trenerski ukończony · Pies adoptowany · 100 / 250 / 500 zdarzeń przeżytych · 50 różnych zdarzeń w jednej karierze · Zobacz każde zdarzenie z kategorii A1–A12 (12) · Boisko twojego imienia · Mural · Biografia wydana · Trasa pożegnalna · Mecz pożegnalny przy pełnym stadionie.

## B17. Ukryte i kuriozalne (odkrywane, bez podpowiedzi)
Obij słupek 3 razy w jednym meczu · Słupki i poprzeczki w karierze: 10 / 50 / 100 · Słupek–poprzeczka–gol w jednej akcji · Pudło z jednego metra · Gol po odbiciu od sędziego · Gol plecami · Gol kolanem · Gol przy wietrze przeciwnym z ponad 30 m · Karny w poprzeczkę i dobitka · Dwie asysty tym samym rodzajem podania w 1 minucie · Wejście z ławki i gol w 10 sekund · Hat-trick przegranego meczu · Gol samobójczy i gol zwycięski w jednym meczu · Czerwona kartka w debiucie i hat-trick w następnym meczu · Mecz z 0 kontaktów zakończony zwycięstwem · Sezon z dokładnie 23 golami · Gol w urodziny · Gol w dniu ślubu · Gol z dedykacją dla dziecka z eskorty · Wygrana w derbach 3 razy z rzędu po twoim golu · Zmarnuj 5 czystych sytuacji i strzel zwycięskiego gola w doliczonym czasie · Zagraj mecz na każdej pozycji · Zagraj finał z minimalną energią i zdobądź tytuł Zawodnika Meczu · Pokonaj byłego kolegę-bramkarza z karnego · Wyprzedź swojego ucznia w klasyfikacji strzelców · Daj się wyprzedzić uczniowi i pogratuluj mu · Odrzuć transfer życia i zdobądź mistrzostwo z małym klubem · Awans i spadek z tym samym klubem · Trzy rzuty karne w jednym meczu · Zagraj w ulewie, śniegu i upale w jednym sezonie.

## B18. Meta
Zdobądź 50 / 100 / 250 / 500 osiągnięć · Komplet w każdej zakładce (osobno) · Ukończ karierę na poziomie trudnym · Ukończ 3 kariery · Kariera na każdej pozycji · Kariera rozpoczęta w 5 różnych krajach · Kariera bez ani jednego napoju · Kariera bez ani jednej reklamy · Kariera tylko w podstawowych butach · Galeria karier: 5 wpisów.
