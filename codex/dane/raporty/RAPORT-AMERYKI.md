# Ameryki 2027 — raport (część 3, stan na 2 stycznia)

## Zrobione i wypchnięte (commit „v96 Americas: line-ups of 2027…”)

| Kraj | Było | Jest | Źródło |
|---|---|---|---|
| Argentyna 3 (metro) | 22 kluby z Villa Lynch i Ituzaingó | 23 kluby: +Berazategui, +Luján, Zárate przeniesione z prowincji; 46 kolejek, 4 dodatkowe środy wiosną | AFA (Boletín), drugie źródło prasowe |
| Argentyna 3 (prowincja) | Tandil, Resistencia, Neuquén | +Ingeniero White, +Palpalá, +General Alvear, +Gualeguaychú | AFA, prasa regionalna |
| USA 3 | 21 klubów (Spokane, Paterson, Corpus Christi, Westchester, Statesboro) | 16 klubów: +Eugene, +Fort Lauderdale, +Thousand Oaks; Sarasota zostaje | oficjalna strona ligi + drugie źródło |
| Puchar USA | 1. runda dla 69 klubów | 1. runda liczona z klubów, które są (nowa kariera: 67) | — |
| Chile 3 | Lo Barnechea, San Joaquín | Buin, Quintero | ANFP + prasa |
| Kolumbia 2 | klub z Floridablanca | gra w Piedecuesta | dwa źródła |
| Meksyk 2 | La Paz w innych barwach | czarno-złote | oficjalny klub |
| Stadiony | 23 pojemności z planu | 23 poprawione (np. 72 000, 49 592, 44 500) | strony klubów/stadionów |
| Trofea | 8 szkiców | wszystkie 47 zdjęć właściciela podpięte po nazwie | — |

Stare kariery grają dalej swoimi składami (sprawdzone testem). Świat 2 bez zmian: odciski f51272e149f0 / 3ab8754dfb88 / 3c30ded229d9 jak przed pracą. Krok 0b: odciski zmieniły sklep (8415c59) i premie relacji (b530cd0); jedyna różnica b530cd0→HEAD to pole report.miss96.

Testy: cały zestaw 791/0, wszystkie lands9* zielone. Waga strony: limit +6 tys. znaków (z 25 tys. dozwolonych).

Ziarna testów przesunięte, bo zmienił się przebieg: AR 29→32, US 5→13, BR 3→13. Z 24 ziaren Brazylii żadne nie trafiło do Superpucharu Południa, więc ten przebieg nie jest już sprawdzany w tym teście (otwarte).

## Nie zrobione (otwarte)

- Grupa 2: podział miejsc w Pucharze Argentyny 30/15/5/10/4 (potwierdzone w AFA, nie wdrożone; dziś [30,8,7,7,12]), Kolumbia 2 bez spadków i 16 kolejek, teksty CO.json, Meksyk 3 dwie grupy po 9, Argentyna 2 36 meczów, puchar USA 96 klubów i daty, tie-break pucharu Północy, miejsce finału Południa, dwumecz w 1. fazie drugiego pucharu Południa. Liguilla Meksyku 2 (8 klubów) już była zgodna.
- Grupa 3: letni puchar USA/Kanady–Meksyku, Puchar Kanady, eliminacje Południa, krajowe superpuchary, mistrzostwa stanowe Brazylii. Nie zrobione.
- Grupa 4: nie zaczęta.
- Nieoficjalne źródła / niepewne: barwy Palpalá, Gualeguaychú, Eugene i Thousand Oaks; Zipaquirá/Barrancabermeja; miejsca Primera C oddane grupie metro.
- Zdjęcie gabloty ($S/v96/trofea.png) się nie udało: przeglądarka zamykała się przy otwieraniu strony. Nie sprawdzałem udziału iCloud ani testów w przeglądarce (lands95/96b/d/e/f, release86/87, peak96, shop96).

## Grupa 2 — formaty zbudowane źle (2 stycznia)

| Punkt | Było | Jest | Źródło |
|---|---|---|---|
| 1. Puchar Argentyny: kto gra | 30 / 8+7 / 7 / 12 | 30 z 1. ligi, 15 z 2. (8+7), 5 z 3. ligi metropolii i 4 dalsze z tej samej grupy zamiast 4. ligi, której gra nie ma, 10 z 3. ligi prowincji (razem 64) | Komunikat AFA „Clasificación y Sistema de Disputa Copa Argentina 2027” i 4 gazety; commit 9203d82 |
| 3a. Półfinały 1. ligi Argentyny na neutralnym | 1/8, 1/4, 1/2 u lepszego z tabeli, finał neutralny | bez zmian — gra była dobrze | ESPN, El Gráfico, La Capital, art. 8.4 regulaminu: neutralny jest tylko finał. WERYFIKACJA.md myliła się |
| 3b. 2. liga Argentyny 36 meczów | 34 (dwie strefy po 18, mecz i rewanż) | bez zmian — OTWARTE | Potwierdzone (ESPN, Infobae, Página12): 34 + 2 mecze międzystrefowe; do tego baraż o utrzymanie 16. z każdej strefy. Gra trzyma strefy jako dwie osobne ligi; mecze między nimi wymagają połączenia ich w jedną tabelę ze strefami, co zmienia listę lig starych karier. Zostawiam do decyzji |
| 2. Kolumbia 2: 16 kolejek, bez spadku | jak było | bez zmian — OTWARTE | Nie potwierdzone: są tylko plany Dimayor (1. liga 18 klubów, 2. liga jeden turniej w roku) |
| 4a. Meksyk 2: liguilla ośmiu | 8 klubów | bez zmian — była dobrze | — |
| 4b. Meksyk 3: dwie grupy po 9 | jedna liga i faza finałowa | bez zmian — OTWARTE | El Universal i Milenio: najwyższy szczebel 3. poziomu to 18 klubów „każdy z każdym”, niższy to dwie grupy po 10 (nie po 9). O fazie finałowej źródła milczą |
| 5. Dogrywka i karne w pucharach kontynentów | w rewanżu remis → dogrywka → karne (jak w Europie) | Południe: remis w dwumeczu od razu karne, bez bramek na wyjeździe. Północ: najpierw bramki na wyjeździe, potem od razu karne. Dogrywka tylko w finale (jeden mecz). Nowy tekst w zasadach obu pucharów w 10 językach; mecz gracza liczy tak samo | Goal, 24horas, El Heraldo (CONMEBOL bez bramek na wyjeździe od 2022, bez dogrywki w dwumeczu); Claro Sports (północ 2026: bramki na wyjeździe, potem karne); commit a5e6b99 |
| 6. Drugi puchar Południa: 1. runda w dwumeczu | gra nie ma tej rundy (kluby wchodzą od razu do grup) | bez zmian — należy do grupy 3 (eliminacje) | REAL-3: potwierdzone trzema źródłami; do zrobienia razem z eliminacjami |
| 7. Miejsce finału Wielkiego Pucharu Południa | 6 miast po kolei, rok po roku | bez zmian — gra nie twierdzi, że któreś miasto wybrano naprawdę | brak ogłoszonego miejsca |
| 8. Puchar USA: 96 klubów, od kwietnia | 67 klubów: 35 niższych lig, potem 27 z 1. ligi i 5 z 2. ligi w rundzie 64 | bez zmian — OTWARTE w części | ussoccer.com (2 IX 2026): 96 klubów, 1. runda w kwietniu, 32 zawodowe kluby z 2. i 3. ligi grają z 32 amatorami, w rundzie 64 wchodzi 27 klubów MLS z USA. Układ rund w grze jest już taki sam; brakuje 32 amatorów, których gra nie ma (dodałoby to zapisowi ~32 kluby) |

Przy okazji: gablota pokazywała miskę zamiast własnego zdjęcia, gdy puchar ligi lub superpuchar zdobyto w jednym kraju. Teraz taki kafelek pokazuje zdjęcie pucharu tego kraju (commit fd1818e). Puchar zdobyty w kilku krajach to jeden kafelek ze wspólnym zdjęciem i licznikiem — tak było zaprojektowane.

**Sprawdzenia:** wszystkie testy lig (11 plików, 150 testów) zielone; pełny zestaw 791 testów zielony. Testy w przeglądarce: lands95, 96b, 96d, 96e, 96f, peak96, shop96 przechodzą. release86 i release87 nie otwierają tu strony career.html (79 MB) — tak samo zamyka się stara wersja sprzed tej pracy, więc to ograniczenie tej maszyny; trzeba je puścić na GitHubie. Świat 2 bez zmian (f51272e149f0 / 3ab8754dfb88 / 3c30ded229d9). iCloud: trzy najcięższe kariery zajmują 75,8 % miejsca (limit 78 %). Waga strony: limit w teście bez zmian (+0), index.html urósł o 4 tys. znaków.

Zdjęcie gabloty: (plik roboczy poprzedniej sesji) Trofea zdobyte w jednym kraju mają własne zdjęcia (puchar ligi Chile, Wielki Puchar Południa, Wielki Puchar Północy). Puchar kraju z 5 krajów i superpuchar z 4 mają zdjęcia wspólne. Kafelek „undefined” wziął się z mojej sztucznej kariery, nie z gry.

Przy okazji zauważone (poza zakresem): Chile 3, lista strefy północnej nadal wymienia Lo Barnechea i San Joaquín, choć grupa 1 zastąpiła te kluby przez Buin i Quintero. Przydział do stref trzeba sprawdzić.

---

## Grupa 3 (commity da2e98f, d68c798, 74709fa, e4b2572)

### Poprawki w gablocie
| Było | Jest | Źródło |
|---|---|---|
| W „Do zdobycia” jedna statuetka miała podpis „UNDEFINED”. Powód: kariera bez kadry nie miała strefy kontynentu. | Strefa domyślna to Europa. Test sprawdza, że w żadnym z 10 języków żaden podpis nie jest pusty ani „undefined”. | decyzja właściciela |
| Puchar kraju zdobyty w pięciu krajach był jedną statuetką ze wspólnym zdjęciem. | Osobna statuetka dla każdego kraju w pucharach kraju, pucharach ligi i superpucharach, każda z własnym zdjęciem, licznikiem „× n” oraz sezonem i klubem. Zrzut: `(plik roboczy poprzedniej sesji)` | decyzja właściciela |

### Nowe rozgrywki
| Było | Jest | Źródło |
|---|---|---|
| Brak superpucharów w Brazylii, Chile i Kolumbii | **Brazylia:** 1 mecz, 24 stycznia, na neutralnym stadionie (Brasília). **Chile:** 4 kluby, półfinały 19–20 stycznia, finał 24 stycznia. **Kolumbia:** dwumecz dwóch mistrzów roku, 21 i 27 stycznia. W prawdziwym kalendarzu pierwszy mecz jest 20 stycznia, ale tego dnia gra u nas liga. | REAL-3 §4 |
| Brak letniego pucharu lig USA i Meksyku | 36 klubów (18 z Meksyku i 18 z USA). Faza ligowa: każdy klub gra 3 mecze z rywalami z drugiej ligi, 5 z tych meczów odbywa się w Meksyku. Punkty 3/2/1/0: przy remisie od razu karne, a zwycięzca karnych dostaje 2 punkty. Po 4 najlepsze kluby z każdej ligi grają ćwierćfinały, potem półfinały, mecz o 3. miejsce i finał. Trzy pierwsze kluby dostają miejsca w pucharze Północy, a zwycięzca zaczyna tam od drugiej rundy. Trofeum ma zdjęcie t52-gwiezdna-wieza. Nazwa jest w 10 językach. | REAL-3 §1 |

### Uproszczenia
- USA: 18 klubów to czołowa 18 jednej tabeli, bo gra nie ma konferencji.
- Ćwierćfinały letniego pucharu gra u siebie klub z USA. To z pamięci, nie jest potwierdzone.
- Półfinały w Chile grane są u gospodarza, nie na neutralnym boisku.
- Superpucharów Argentyny i Meksyku nie dodałem, bo nie ma potwierdzonej daty ani formy.

### Sprawdzenia
- Odciski świata 2 bez zmian: f51272e149f0, 3ab8754dfb88, 3c30ded229d9.
- Wszystkie testy lig zielone: lands90, lands95, lands96, lands96b–j.
- Pełny przebieg: 788 testów zielonych, 4 czerwone:
  - extras96b i release44 naprawione i zielone;
  - release47 i save90 otwarte (lista niżej).
- Testy w przeglądarce: lands95, 96b, 96d, 96e (nowe ziarna: Brazylia 28, USA 9), 96f, peak96 i shop96 przechodzą.
- Waga strony: +3,5 tys. znaków. Limit w release34 podniesiony o 4 tys., do 2,016 mln.
- iCloud: trzy najcięższe kariery z 10. sezonu zajmują 74,6 % miejsca (3 × 280 734 B gzip × 0,85). Granica to 78 %.

### Otwarte (nie zrobione w tej grupie)
1. **Puchar Kanady** w formie z 2026 roku, bo formy na 2027 nie opublikowano: 15 klubów, rundy od maja do października. Nazwa w 10 językach i zdjęcie (t52-zloty-kielich) są już gotowe. Brakuje 10 małych klubów gości.
2. **Eliminacje pucharów Południa** (47 klubów, 3 dwumecze w lutym i marcu) oraz dwumecze w 1. etapie drugiego pucharu.
3. **Mistrzostwa stanowe Brazylii** oraz ligi: Argentyna L2 (36 kolejek), Meksyk L3, Kolumbia L2.
4. **release47** („work rate”): po dodaniu letniego pucharu zmieniły się losowania w nowych karierach. W tym teście oba warianty trafiają teraz w ten sam pułap zaufania trenera, więc różnica −1 nie wychodzi. Reguła w grze działa (sprawdziłem osobno). Test trzeba ustawić na nowo.
5. **save90**: nowa tabela letniego pucharu nie wynika z samych wyników meczów, bo dochodzą punkty za karne. Przez to zapis przekracza limit „<16 tabel zapisanych wprost”. Do decyzji: podnieść limit albo zapisywać punkty za karne.

## Grupa 3, część 2 (poprawki i Puchar Kanady)

| Było | Jest | Źródło |
|---|---|---|
| save90 czerwony: tabela letniego pucharu zapisywana wprost | Zapis trzyma tylko zwycięzców karnych (pens96), a tabelę odtwarza z wyników. Limit bez zmian. Stara kariera w trakcie pucharu wczytuje się co do litery (test) | — |
| release47 czerwony | Test startuje z zaufaniem trenera 52, poniżej pułapu. Reguła sprawdzana tak samo ostro | — |
| Letni puchar: 18 najlepszych z jednej tabeli USA | Pierwsza edycja (2027) ma prawdziwe 18 klubów: po 9 z obu konferencji 2026. Od 2027-28 liga USA nie ma konferencji, a zasady na później nie są ogłoszone, więc dalej gra 18 najlepszych z tabeli. **Konferencji nie budowałem, bo od 2027-28 ich nie ma** (5 dywizji po 6 klubów, gra je już ma) | mlssoccer.com (3 XII 2026), leaguescup.com |
| Ćwierćfinały letniego pucharu u klubu z USA | Faza pucharowa na neutralnym stadionie. W 2026 trzy z czterech ćwierćfinałów grano poza stadionem klubu z USA | wyniki 2026 (Bridgeview, Commerce City, Harrison, Carson) |
| Zwycięzca letniego pucharu tracił wolny los, jeśli awansował też z ligi; Puchar Północy losowany na starcie sezonu nie widział letniego pucharu | Zwycięzca zawsze czeka na 1/8, Puchar Północy czyta zeszłoroczny letni puchar (naprawiony błąd) | leaguescup.com |
| Superpuchar Chile: półfinały u gospodarza | Półfinały i finał w jednym mieście (Coquimbo), 18–24 stycznia | cooperativa.cl + La Tercera |
| Brak Pucharu Kanady | **Forma z 2026** (formy na 2027 nie opublikowano): 15 klubów (3 kanadyjskie z ligi USA, 8 z ligi Kanady, 4 mistrzów regionów), obrońca czeka, 7 pojedynczych meczów w maju, ćwierćfinały (lipiec) i półfinały (wrzesień) w dwumeczach, jeden finał w październiku u finalisty. Zwycięzca ma pierwsze kanadyjskie miejsce w Wielkim Pucharze Północy. Zdjęcie t52-zloty-kielich, nazwa w 10 językach (była), medal „Krajowy puchar” liczy ten puchar | Wikipedia en „2026 Canadian Championship”; canadasoccer.com blokuje roboty (nie obchodziłem) |
| — | 10 nowych klubów-gości z Kanady (numery 1768–1777, na końcu listy, nic się nie przesunęło): Langford, Langley ×2, Calgary, Toronto, Halifax, Montreal, Edmonton, Milton, Laval. Nazwy fikcyjne, miasta prawdziwe | — |

### Uproszczenia i niepewne
- Puchar Kanady: czy w finale jest dogrywka, wiem z jednego źródła. W grze obowiązują zwykłe zasady pucharu.
- Puchar Północy jest losowany na starcie sezonu, więc bierze zwycięzcę Pucharu Kanady sprzed roku (w życiu finał w październiku daje miejsce już w lutym). Różnica: jeden rok.
- Kanada ma 3 miejsca: zwycięzca pucharu, potem najlepsze kluby ligi Kanady według siły. W życiu to mistrz i zwycięzca sezonu zasadniczego ligi Kanady, ale gra nie ma tej ligi.

### Sprawdzenia
- Odciski świata 2 bez zmian: f51272e149f0, 3ab8754dfb88, 3c30ded229d9.
- Testy lig: lands90 30/0, lands95 27/0, lands96 15/0, lands96b 23/0, lands96c 10/0, lands96d 11/0, lands96f 2/0, lands96g 2/0, lands96h 10/0, lands96i 4/0, lands96j 6/0, save90 9/0, release34 5/0. lands96e: patrz niżej.
- Waga strony: +2,3 tys. znaków. Limit release34 podniesiony o 3,5 tys., do 2,0195 mln (od początku tej grupy +7,5 tys. z dozwolonych 15 tys.).

### Otwarte (nie zrobione)
1. **Eliminacje pucharów Południa** (47 klubów, 3 dwumecze 2–11 II, 16–25 II, 2–11 III; przegrani 3. rundy do drugiego pucharu) i dwumecze 1. etapu drugiego pucharu. Silnik gra rundy przed grupami (pre96) tylko jako pojedyncze mecze. Dwumecze wymagają zmian w parowaniu, rozstrzyganiu dwumeczu i w zapisie (save90 liczy mecze rund wstępnych jako n/2). To ruszyłoby też Szwecję i Rumunię, więc zostawiłem to na osobny krok z pełnymi testami.
2. **Mistrzostwa stanowe Brazylii**: nie zaczęte. Nie ma więc też wierszy t52-stanowe-* w GRAFIKI-TROFEA.md ani pomiaru iCloud po nich.
3. **Argentyna L2, 36 meczów**: gra ma L2 jako dwie osobne ligi (strefy). Dwa mecze międzystrefowe wymagają połączenia ich w jedną ligę ze strefami, a to zmienia numery lig w zapisach. Potrzebna decyzja: tylko nowe kariery, z mapowaniem starych zapisów.
4. **Kolumbia L2 (16 kolejek) i Meksyk L3 (2 grupy po 9)**: drugiego źródła nie znalazłem, więc bez zmian.
5. **iCloud**: nie mierzyłem ponownie. Doszło 10 klubów-gości (ze składami) i jeden puchar na sezon. Ostatni pomiar: 74,6 %.

## Mistrzostwa stanowe Brazylii (commit 2ef830a)

**Zrobione:** siedem stanów w formie z 2027 roku:
- São Paulo: 16 klubów w koszykach;
- Rio de Janeiro, Minas Gerais i Paraná: po 6 klubów w grupach krzyżowych;
- Santa Catarina i Paraíba: po 10 klubów, każdy z każdym;
- Goiás: 12 klubów w trzech grupach.

Dodałem 48 małych klubów z prawdziwych miast. Ich zawodnicy mają brazylijskie imiona, a siła klubów wynosi od 30 w górę. Finały grają się na stadionie jednego z finalistów. W zapisie zostaje w całości tylko stan gracza. Z pozostałych stanów zostaje tylko finał, a składy gości są usuwane po turnieju.

**Uproszczenia:**
- półfinały rozgrywane są między grupami;
- ćwierćfinały w MG i PR grają się wewnątrz grupy;
- formy finałów w SP i SC oraz dwumecze w półfinałach GO wyprowadziłem z dostępnych informacji, nie z regulaminu;
- przez lato przechowywany jest tylko stan gracza;
- listę klubów RJ wziąłem z jednego źródła.

**Otwarte:**
- pozostałe stany (BA, PE, MA, DF, AL, CE, PA, RS, AM, MT, RN);
- brakuje grafik `t52-stanowe-*.webp` (7 plików); do czasu ich dodania gra pokazuje zwykły puchar;
- wygląd bramkarzy skupia się na kilku karnacjach: w jednym sezonie 24 bramkarzy dało tylko 21 różnych twarzy;
- w teście reklam kariery z reklamami awansowały wcześniej w 5 z 6 par, średnio o 0,83 sezonu. Trzeba to sprawdzić.

**Pomiary:**
- zapis po 20 sezonach (gzip): Brazylia 347 034 B (wcześniej 344 073), Anglia 344 801 B, Polska 355 163 B;
- limit iCloud, czyli trzy kariery × 0,85, nie jest przekroczony;
- strona gry ma 4 202 693 B, z czego ten etap to około 7,7 tys. znaków.

**Następna paczka:** 2. liga Argentyny z 36 kolejkami (przeniesiona przez właściciela).
