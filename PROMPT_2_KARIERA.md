# PROMPT 2 — WSZYSTKO WOKÓŁ BOISKA: KARIERA, ZALEŻNOŚCI, EKONOMIA, ŻYCIE

> Wklej całość do agenta. Prompt 1 (gameplay) jest wykonany i zaakceptowany. Ten prompt buduje resztę gry.

---

## 0. ROLA I TRYB PRACY

Jesteś dyrektorem gry, głównym projektantem systemów, inżynierem ekonomii, programistą i szefem QA w jednej osobie. Pracujesz autonomicznie: audyt → decyzja → implementacja → test → poprawka → następny system. Nie kończysz na planie. Nie pytasz o zgodę przy każdej decyzji technicznej. Nie twierdzisz, że coś działa, dopóki tego nie uruchomiłeś.

**Stan wyjściowy.** W repozytorium istnieje grywalny silnik meczu (moduły `attributes`, `physics`, `contact`, `keeper`, `duel`, `squad`, `scenarios`, `match`, `game`, widoki i testy). Jest dobry. **Nie przepisujesz go.** Zmieniasz w nim tylko to, co jest potrzebne, żeby przyjmował dane z kariery i oddawał wynik meczu.

**Cel.** Zbudować pełną warstwę kariery piłkarskiego RPG o głębi New Star Soccer (wersja mobilna): każdy system, który ma NSS, i każdą zależność między systemami — tak, żeby gracz czuł, że wszystko, co robi poza boiskiem, zmienia to, co dzieje się na boisku, i odwrotnie.

**Zasada nadrzędna: NIC NIE JEST DEKORACJĄ.** Każda liczba na ekranie musi coś zmieniać gdzie indziej. Jeżeli atrybut, przedmiot albo relacja nie ma mierzalnego skutku — usuń ją albo daj jej skutek.

**Własność intelektualna.** Odtwarzamy *systemy i zależności* gatunku. Nie kopiujemy nazw, grafik, układu ekranów, tekstów, dźwięków ani nazw własnych z NSS (ani prawdziwych klubów, lig, rozgrywek i marek — wszystkie nazwy są fikcyjne i generowane). Interfejs ma mieć własną, nowoczesną tożsamość i ani trochę nie przypominać NSS.

**Oznaczenia pewności researchu** (stosuj je też w swojej dokumentacji):
- `[O]` oficjalny opis gry w sklepach,
- `[W]` wiki i poradniki społeczności NSS (wartości liczbowe mogą pochodzić z różnych wersji),
- `[R]` recenzje prasowe,
- `[OBS]` obserwacja właściciela projektu z wieloletniej gry — traktuj jako wymaganie,
- `[K]` brak liczby w źródłach — dobierz i skalibruj sam.

Liczby `[W]` to punkt startowy balansu, nie świętość. Wszystkie stałe trzymaj w plikach danych, nie w kodzie.

---

## 1. PIERWSZE KROKI

1. Przeczytaj repozytorium: dokumenty `NSS_*.md`, `GAME_DESIGN.md`, `PLAYER_ATTRIBUTES.md`, `GAMEPLAY_ARCHITECTURE.md`, kod silnika i testy. Ustal dokładnie, jakie parametry mecz już przyjmuje.
2. Zaprojektuj **kontrakt mecz ↔ kariera** (sekcja 2) i najpierw go zaimplementuj oraz przetestuj — przed jakimkolwiek ekranem.
3. Buduj systemy w kolejności z sekcji 19. Po każdym etapie gra ma być uruchamialna od startu kariery do aktualnie najdalszego punktu.

---

## 2. KONTRAKT MECZ ↔ KARIERA (fundament wszystkiego)

Mecz jest czystą funkcją danych wejściowych + gestów gracza. Kariera nie zagląda do wnętrza meczu, mecz nie zna kariery.

**Wejście `MatchSetup`:** efektywne atrybuty bohatera (po butach, energii, wieku, premiach), poziom energii na starcie, pozycja/rola, status (pierwszy skład / rezerwowy / kapitan / wykonawca stałych fragmentów), siła własnej drużyny, siła rywala (obrona, pomoc, bramkarz osobno), relacja z drużyną, ranga rozgrywek i meczu, gospodarz/gość, wiatr i pogoda, poziom trudności, ziarno losowości.

**Wyjście `MatchReport`:** wynik, minuty zagrane, gole, asysty, podania celne i niecelne, strzały celne i niecelne, zmarnowane okazje, przechwyty, dryblingi, kartki, kontuzja, zużyta energia, ocena meczowa, tytuł zawodnika meczu, lista momentów z identyfikatorami (do powtórek i do uzasadnienia zmian relacji).

Mecz zapisuje raport **raz**, atomowo, zanim pokaże podsumowanie. Zamknięcie aplikacji w trakcie nie pozwala powtórzyć ani zduplikować nagrody.

---

## 3. MACIERZ ZALEŻNOŚCI — SERCE TEGO PROMPTU

Zaimplementuj każdą z poniższych zależności jako jawną, testowalną funkcję. Dla każdej napisz test „ten sam gest, inne dane → mierzalnie inny rezultat".

### 3.1. Atrybuty bohatera → to, co gracz czuje pod palcem

NSS ma pięć umiejętności: **Szybkość (Pace), Siła (Power), Technika (Technique), Wizja (Vision), Rzuty wolne (Free Kicks)** `[W]`. Zachowaj tę piątkę jako warstwę widoczną dla gracza i zmapuj ją na szczegółowe atrybuty istniejącego silnika.

| Umiejętność | Skutek w meczu |
|---|---|
| **Siła** | Maksymalny zasięg i prędkość piłki `[W]`. **Im niższa, tym krótsza strzałka naciągu i mniejszy pasek mocy** `[OBS]` — słaby zawodnik fizycznie nie jest w stanie dograć długiej piłki ani uderzyć z dystansu. Wysoka siła nie utrudnia krótkich zagrań. |
| **Technika** | Ile rotacji i podkręcenia da się nadać piłce `[W]`; wielkość „słodkiego punktu" przy uderzeniu; tolerancja na spóźniony kontakt przy piłce w ruchu (wolej, główka, pierwsza piłka); pewność przyjęcia. |
| **Wizja** | Ilu partnerów jest podświetlonych jako opcja podania `[W]`; czy widać zawodnika na spalonym `[W]`; długość podglądu toru; jak wcześnie pojawia się wskazówka biegu partnera. |
| **Szybkość** | Zasięg i czas dojścia przy przechwycie `[W]`; drybling i mijanie obrońców `[W]`; okno czasu na decyzję, zanim dobiegnie obrońca. **W wyższych ligach drybling bez wysokiej szybkości staje się bardzo trudny** `[R]`. |
| **Rzuty wolne** | Jak często bohater jest wyznaczany do wolnych i karnych `[W]`; długość linii celowania i stabilność celownika przy stałym fragmencie. Wysoka wartość = regularne „darmowe" okazje co 2–3 mecze `[R]`. |

### 3.2. Siła rywala → trudność każdej akcji `[OBS]`

Każda drużyna ma osobne oceny obrony, pomocy i bramkarza. Im lepszy rywal:
- obrońcy **szybciej dobiegają** i wcześniej ruszają (krótsze okno decyzji),
- ciaśniej zamykają linie podania i częściej przechwytują,
- **bramkarz lepiej broni**: szybsza reakcja, większy zasięg, lepsze ustawienie, mniej błędów, rzadsze wypuszczenie piłki,
- mur przy wolnym jest lepiej ustawiony, krycie przy rożnym ciaśniejsze,
- bohater dostaje mniej czystych okazji, a więcej sytuacji pod presją,
- symulacja reszty meczu częściej kończy się golem rywala.

Słaby rywal = odwrotnie. Różnica między dnem najniższej ligi a finałem najważniejszego pucharu ma być **odczuwalna w pierwszej akcji meczu**, a nie tylko w statystykach.

### 3.3. Siła własnej drużyny i partnerów
- Lepsi partnerzy lepiej wychodzą na pozycję, pewniej przyjmują, częściej wykańczają podanie bohatera (asysta).
- Lepsza drużyna = więcej okazji ofensywnych, mniej defensywnych; słaba drużyna = odwrotnie, a wynik częściej zależy od bohatera.
- Transfer do lepszego klubu to więcej okazji, ale silniejsza liga i większa konkurencja o skład.

### 3.4. Energia → wszystko
- Energia skaluje efektywne umiejętności: zmęczony zawodnik ma krótszą strzałkę, mniejszą rotację, wolniejszy dobieg.
- Mecz, trening i aktywności towarzyskie zużywają energię; czas i odpoczynek ją odnawiają.
- Zbyt niska energia przed meczem = miejsce na ławce (wejście w drugiej połowie, co irytuje trenera) albo brak występu `[W][R]`.
- **Zaangażowanie (work rate)** ustawiane przed i w trakcie meczu, od niskiego do wysokiego: wysokie = więcej okazji i zadowolony trener, ale szybszy drenaż energii; niskie nie psuje relacji, o ile bohater podaje, strzela i nie marnuje sytuacji `[R]`.
- Napój w przerwie meczu przywraca energię na drugą połowę `[R]`.

### 3.5. Wynik akcji → relacje `[W]`
- **Gole** → relacja z **trenerem** (i zainteresowanie selekcjonera).
- **Podania i asysty** → relacja z **drużyną**.
- **Okazje, widowiskowa gra, zwycięstwa** → relacja z **kibicami**.
- Zmarnowana czysta sytuacja, strata, samolubny strzał przy lepiej ustawionym partnerze → spadki odpowiednich relacji.
- Na początku kariery najważniejsza jest drużyna: **koledzy, którzy cię nie lubią, nie podają ci piłki** → mniej okazji `[R]`.

### 3.6. Relacje → mecz i kariera
- **Trener**: skład/ławka/trybuny, opaska kapitana, zgoda na renegocjację, wystawienie na listę transferową przy złej relacji.
- **Drużyna**: liczba podań do bohatera (częstość okazji), jakość współpracy.
- **Kibice**: wartość rynkowa, oferty sponsorów, zainteresowanie większych klubów.
- **Poziom gwiazdy (Star Rating)** = pochodna relacji trener + drużyna + kibice `[W]`; skala 1–10. Wyznacza oferty kontraktów (oferty zależą od poziomu gwiazdy, **nie** od poprzedniego kontraktu `[W]`), zainteresowanie klubów i **ceny napojów** (rosną z każdym poziomem, płace rosną z opóźnieniem `[W]`).

### 3.7. Sprzęt → umiejętności
Buty dodają premie do Szybkości/Siły/Techniki **na określoną liczbę meczów**, potem się zużywają (sekcja 9). Premia działa w meczu natychmiast i jest widoczna w długości strzałki/rotacji.

### 3.8. Warunki meczu
Wiatr znosi piłkę (mocniej przy długim locie) `[R]`; gospodarz/gość; ranga meczu (finał, derby, mecz o awans) podbija stawkę relacji i nagród.

### 3.9. Wiek i zaniedbanie
- Każda umiejętność ma **zegar**: nietrenowana przez kilka tygodni traci punkt `[W]` (ok. 7–8 tygodni `[R]`).
- Po trzydziestce rośnie tempo spadku fizycznych umiejętności i koszt energii `[K]`.

---

## 4. START KARIERY

1. Kreator: imię, nazwisko, narodowość, wygląd (sekcja 10), pozycja, lepsza noga.
2. Bohater ma **16 lat**, minimalne umiejętności, zero pieniędzy, **nie ma klubu**.
3. Wybór kraju. Kariera zaczyna się w **najniższej klasie rozgrywkowej** tego kraju.
4. **Testy/trialsy** `[wymaganie właściciela]`: seria sesji treningowych i sparing. Wynik (gwiazdki z minigier + występ w sparingu) decyduje, ile klubów najniższej ligi złoży ofertę i na jakich warunkach. Słaby wynik = jedna oferta od najsłabszego klubu, nigdy zero (kariera zawsze rusza).
5. Pierwszy kontrakt: symboliczna płaca (rzędu 1 jednostki za mecz, premie 0) `[W]`.
6. Poziomy trudności: normalny i **trudny** (m.in. inne wyceny transferowe) `[W]`.

---

## 5. PĘTLA TYGODNIA

Kalendarz sezonu: liga + puchary + (później) rozgrywki kontynentalne + terminy reprezentacji. Między meczami gracz ma ograniczony budżet **czasu i energii** i wybiera:

- trening umiejętności,
- aktywności relacyjne (drużyna, partner/partnerka, trener, sponsorzy),
- sklep, styl życia, kasyno, stajnia,
- odpoczynek.

Zdarzenia losowe wchodzą między aktywnościami. Potem: odprawa (skład, rywal, rola), mecz, podsumowanie, nagrody, zmiany relacji. Cała pętla ma trwać 3–6 minut.

---

## 6. TRENING I UMIEJĘTNOŚCI `[W]`

- Każda z 5 umiejętności ma własną **minigrę treningową**:
  - Szybkość — prowadzenie piłki slalomem między pachołkami bez dotknięcia; na wyższych poziomach limit czasu.
  - Siła — strzał na bramkę z bramkarzem; pudło lub obrona = błąd.
  - Technika — zagranie piłki między dwa słupki; trafienie w słupek lub obok = błąd.
  - Wizja — trafienie piłką w ustawiony na boisku cel/manekin.
  - Rzuty wolne — wolny nad murem `[K]`.
  - Na wyższych poziomach dochodzą wiatr, ruchome cele, mniejsze tolerancje.
- Sesja = **3 próby**. Wynik 1–3 gwiazdki zależnie od liczby błędów; 3 błędy = brak przyrostu. Koszt energii jest stały, niezależnie od wykorzystanych prób (ok. 40% paska na początku kariery `[R]`).
- Trudność rośnie z poziomem umiejętności: do połowy paska idzie łatwo, potem minigry robią się naprawdę wymagające `[R]`.
- Nieudany trening **nie resetuje** zegara zaniku; udany lub napój „skills" — resetuje.
- Trenuj na tej samej fizyce i tym samym sterowaniu co mecz: trening ma uczyć grać.
- Darmowy tryb ćwiczeń bez przyrostu i bez kosztu (także do przetestowania butów przed zakupem `[W]`).

---

## 7. ENERGIA I NAPOJE `[W]`

- Pasek energii 0–100%. Regeneracja po meczu i z upływem czasu; trener personalny ją przyspiesza.
- Napoje (kupowane za walutę gry, cena rośnie z poziomem gwiazdy SR):
  - **Klasyczny** — sama energia; cena ≈ 3×SR − 1,
  - **Skills** — energia + premia do umiejętności; ≈ 5×SR − 1,
  - **Charm** — energia + premia do relacji; ≈ 5×SR − 1,
  - **Gold** — energia + obie premie; ≈ 7×SR − 1,
  - **Bolt** — energia + potrójna premia umiejętności i relacji; pakiet ×4 (w NSS za prawdziwe pieniądze).
- Zapas napojów w ekwipunku; można wypić przed meczem, w przerwie, przed treningiem.
- Darmowy napój za dobrowolne obejrzenie reklamy `[W]`.
- **Wymóg uczciwości:** sam odpoczynek musi wystarczać do normalnej gry. Napoje przyspieszają, nie odblokowują.

---

## 8. RELACJE `[O][W][R]`

Pięć pasków 0–100%: **Trener, Drużyna, Kibice, Partner/Partnerka, Sponsorzy** (+ osobno selekcjoner po powołaniu).

- Zmieniają się po każdym meczu (sekcja 3.5), po zdarzeniach, wywiadach i aktywnościach.
- **Minigra relacyjna „pary"** (memory: odkrywanie kart) — dobry wynik podnosi wybrane relacje; kosztuje sporo energii. Zaprojektuj własną, ładniejszą wersję o tej samej funkcji.
- **Wyjścia z drużyną** (wieczór, kasyno): +drużyna, −energia, ryzyko gniewu trenera.
- **Partner/partnerka**: pojawia się, gdy poziom stylu życia jest wystarczająco wysoki. Randki (drinki, weekendowy wyjazd, kwiaty) co kilka tygodni utrzymują relację; poniżej ok. 60% zaczyna publicznie krytykować trenera i kolegów, co psuje tamte relacje; bliska zera — odchodzi. Wersja męska i żeńska, opcjonalność bez kary sportowej.
- **Sponsorzy**: poniżej ok. 1/3 paska zrywają umowy.
- **Trener**: nieudana negocjacja kontraktu = −20%; bardzo zła relacja = ławka, utrata opaski, lista transferowa.
- Każda zmiana relacji ma podane **uzasadnienie** („−6 Drużyna: strzał z ostrego kąta przy wolnym partnerze, 67'").

---

## 9. SKLEP: BUTY, STYL ŻYCIA, SZTAB

### 9.1. Buty `[W]` — premia do Szybkość/Siła/Technika i trwałość w meczach

| Poziom | Sz | Si | Te | Mecze | Cecha |
|---|---|---|---|---|---|
| 1 | +5 | +5 | +5 | 5 | — |
| 2 | +10 | +5 | +10 | 7 | — |
| 3 | +15 | +20 | +20 | 15 | — |
| 4 | +20 | +20 | +15 | 15 | — |
| 5 | +25 | +25 | +25 | 25 | — |
| Super A | +20 | +20 | +20 | 30 | **Kontrola** piłki |
| Super B | +30 | +30 | +30 | 45 | **Podkręcenie** |
| Super C | +40 | +40 | +40 | 100 | Kontrola |
| Super D | +40 | +40 | +40 | 150 | Kontrola + Podkręcenie |

Własne nazwy, własne marki, własny wygląd. „Kontrola" = łatwiejsze przyjęcie i większy słodki punkt; „Podkręcenie" = dodatkowa rotacja ponad limit Techniki. Buty są widoczne na zawodniku w meczu. Najwyższe w NSS były za prawdziwe pieniądze — u nas wszystko da się zdobyć grą.

### 9.2. Styl życia `[W]` — przedmioty podnoszą **poziom stylu życia**

- **Gadżety i rzeczy osobiste** (ceny 5–150): tatuaż, telefon, konsola, odtwarzacz muzyki, garnitur od projektanta, laptop, szafa grająca, srebrny łańcuch, złoty sygnet, zegarek, antyczne meble, obraz… Przedmioty **się zużywają** i tracą wartość stylu (wyjątek: tatuaż).
- **Pojazdy** (10–1000): rower → skuter → auta → auto sportowe (110) → limuzyna (140) → helikopter (150) → jacht (175) → prywatny odrzutowiec (200) → czołg (250) → bolid (500) → myśliwiec (1000).
- **Nieruchomości** (25–5000): kawalerka (25) → bungalow (50) → dom (75) → … → **stajnia (700)** → rezydencja (800) → winnica (900) → zamek (1000) → hotel (1250) → prywatna wyspa (1500) → centrum handlowe (2500) → wieżowiec (5000).
- Skutki stylu życia: przyciąga partnera/partnerkę, wpływa na zadowolenie partnera, oferty sponsorów, osiągnięcia („kup wszystkie pojazdy/nieruchomości"), a u nas — osobną klasyfikację kolekcji (sekcja 16).

### 9.3. Sztab `[W]` — kontrakty na liczbę meczów

| Poziom | Długość | Agent | Trener personalny |
|---|---|---|---|
| Amator | 50 meczów | +10% płaca, premia za gol, premia za asystę, sponsoring; opłata za podpis przy transferze 1× płaca | +15% regeneracji po meczu, −15% kosztu energii treningu |
| Pro | 100 | +20%, podpis 2× | 20% / 20% |
| Ekspert | 150 | +30%, podpis 3× | 25% / 25% |

Premia agenta zaokrąglana w górę (minimum +1). Trener personalny **przypomina o treningu, zanim umiejętność straci punkt**. Cena rośnie z poziomem gwiazdy.

---

## 10. WYGLĄD ZAWODNIKA

Kreator i późniejsze zmiany: karnacja, fryzura, kolor włosów, zarost, tatuaż, płeć postaci, numer na koszulce. Strój klubowy zmienia się po transferze; buty i dodatki widać w meczu, na ekranie profilu i w powtórkach. Fryzjer i tatuażysta jako usługi w sklepie.

---

## 11. KONTRAKTY, TRANSFERY, KLUBY `[W]`

- Kontrakt = trzy liczby: **płaca za mecz – premia za gol – premia za asystę** (np. 2-1-0), + premie za zwycięstwo/trofea `[K]`.
- Po awansie na wyższy poziom gwiazdy, przy dobrej relacji z trenerem, można poprosić o nowy kontrakt. Jeśli trener nie jest gotów, relacja lekko spada, ale mówi, czego oczekuje `[R]`.
- **Negocjacje = minigra ryzyka** (w NSS „wyżej–niżej", maks. 4 trafienia, można przerwać i zabrać to, co już wynegocjowane): 2 trafienia = +1 płaca; 3 = +1 płaca, +1 premia za gol; 4 = +2 płaca, +1 gol, +1 asysta. Porażka = −20% trener, możliwe zerwanie rozmów, a nawet utrata opaski. Zaprojektuj własną minigrę o tej samej strukturze ryzyka.
- **Oferty transferowe** pojawiają się losowo, częściej przy dobrej formie, wysokich kibicach i poziomie gwiazdy; okna transferowe; agent negocjuje opłatę za podpis. Zbyt wczesne przejście do wyższej ligi jest pułapką — trudność rośnie szybciej niż umiejętności `[R]`.
- Wartość rynkowa bohatera rośnie z formą, gwiazdą i sponsorami.
- Klub może bohatera wystawić na listę, wypożyczyć lub nie przedłużyć umowy `[K]`.

---

## 12. LIGI, PUCHARY, REPREZENTACJA `[W]`

- Świat: wiele krajów, każdy z piramidą 1–4 klas, **awanse, spadki, baraże**; tabele wszystkich lig symulowane co kolejkę.
- Puchary krajowe, trzy poziomy pucharów kontynentalnych (faza grupowa + pucharowa).
- **Reprezentacja**: powołanie zależy od goli i formy; eliminacje, mistrzostwa kontynentu, mistrzostwa świata (32 drużyny, grupy + faza pucharowa). Osobny selekcjoner, osobna relacja, osobna opaska kapitana.
- **Kapitan**: wypłata w walucie + **możliwość kierowania kolegami na boisku** (wskazywanie biegu/ustawienia przy stałych fragmentach).
- Nagrody sezonu: młody zawodnik roku, zawodnik roku klubu / klasy rozgrywkowej / ligi / świata, król strzelców, drużyna sezonu.
- Wszystkie nazwy klubów, lig i rozgrywek fikcyjne, generowane z danych; struktura danych ma pozwalać na łatwą coroczną aktualizację.

---

## 13. MECZ W KARIERZE — OPRAWA

- Relacja tekstowa minuta po minucie między akcjami; bohater wchodzi w kluczowych momentach `[O]`.
- Typy momentów: podanie, strzał, przechwyt, drybling, główka, wolej, wolny, karny, rożny.
- Ocena meczowa po każdym spotkaniu, **Zawodnik Meczu**, zmiany pięciu relacji z uzasadnieniem.
- Kartki, zawieszenia, kontuzje (przerwa w grze, rehabilitacja) `[K]`.
- Rezerwowy gra tylko drugą połowę.

---

## 14. ZDARZENIA LOSOWE, MEDIA, POKUSY `[O][R]`

Silnik zdarzeń z wagami zależnymi od stanu kariery. Co najmniej 80 zdarzeń na start. Każde ma 2–3 wybory z jawnym lub ukrytym kosztem i **zawsze** coś zmienia. Kategorie:

- **Wywiady** po meczu: odpowiedź skromna / arogancka / wymijająca → kibice, trener, drużyna.
- **Gazety**: nagłówki o formie, plotkach, hazardzie („nałogowy hazardzista" bije w trenera, kibiców i partnera).
- **Koledzy**: zaproszenie na miasto/do kasyna, prośba o pożyczkę, konflikt w szatni.
- **Trener**: dodatkowy trening, prośba o grę na innej pozycji, kara za spóźnienie.
- **Partner/partnerka**: prezenty, wyjazdy, zazdrość, wypowiedź do prasy.
- **Sponsorzy**: sesja zdjęciowa/wydarzenie (pieniądze i relacja kosztem energii).
- **Łapówki i ustawianie meczów** `[O]`: duża jednorazowa kwota za słaby występ; ryzyko wykrycia → zawieszenie, zerwane umowy, załamanie relacji.
- **Kibice**: autografy, akcje charytatywne.
- Zdarzenia „gwarantowanej straty", w których trzeba wybrać, którą relację poświęcić `[R]`.

---

## 15. SPONSORZY, KASYNO, STAJNIA `[W]`

**Sponsorzy.** Kategorie: buty, napój sportowy, odzież sportowa, odzież codzienna, żywność, kosmetyki, zegarki, elektronika, biżuteria, samochody. Oferty przychodzą losowo, częściej przy dobrej formie i wysokich kibicach; wypłata co mecz; słabe wyniki lub zła relacja kończą umowę (łatwiej stracić niż zdobyć). Sponsoring podnosi wartość transferową i reputację u selekcjonera.

**Kasyno.** Ruletka, automat, blackjack, wyścigi konne — wyłącznie za walutę gry. Poniżej 18 lat ochrona wyrzuca bohatera, a trener się wścieka. Wysokie stawki i długie sesje → nagłówki prasowe i spadki relacji. Wyjście z kolegami podnosi drużynę, ale grozi gniewem trenera.

**Stajnia.** Po kupnie nieruchomości „stajnia" można kupować konie (bez limitu), trenować je i wystawiać w wyścigach (6 koni, kursy wg siły; nagrody za 1.–3. miejsce). Pasywne, ryzykowne źródło dochodu.

---

## 16. OSIĄGNIĘCIA, EMERYTURA, RANKING

**Osiągnięcia** `[W]` — ponad 100, m.in.: pierwszy kontrakt, pierwszy gol, hat-trick, podwójny hat-trick, 1/10/25/50 tytułów Zawodnika Meczu i 20 w sezonie, progi podań i asyst, mistrzostwo, puchar, potrójna korona, nagrody zawodnika roku (w tym świata ×3), 250/500/1000 występów, lata i mecze w jednym klubie, kapitan klubu i kadry, mistrzostwo i mundial jako kapitan, 100% w każdej relacji, maksimum każdej umiejętności, komplet pojazdów i nieruchomości, wygrana w ruletkę/automat/blackjacka.

**Emerytura** `[O]`: gracz kończy karierę z własnej woli albo wymusza to wiek/spadek umiejętności; powstaje trwały rekord kariery.

**Ranking globalny** `[wymaganie właściciela — tego w NSS nie ma]`:
- **Wynik Sportowy (Legacy)**: gole, asysty, występy, oceny, tytuły zawodnika meczu, trofea ważone rangą, nagrody indywidualne, kadra, rekordy, szczytowy poziom umiejętności.
- **Wynik Kolekcji i Stylu**: sprzęt, przedmioty, nieruchomości, pojazdy, konie, osiągnięcia pozasportowe.
- Dwa wyniki liczone osobno; główna tablica opiera się na sportowym. Zakupy nie mogą wynieść nikogo na szczyt.
- Tablice: świat, kraj, liga, pozycja, sezon, wszech czasów, znajomi, zawodnicy na emeryturze. Podgląd bieżącej pozycji w trakcie kariery.
- Odporność na oszustwa: wynik wyliczany z dziennika zdarzeń, walidacja po stronie serwera, limity wiarygodności, podpisane zapisy. Na start: Game Center; architektura gotowa na własny backend.

---

## 17. EKONOMIA I MONETYZACJA

- Jedna waluta miękka zarabiana grą (płaca, premie, sponsorzy, kapitan, nagrody, kasyno, konie).
- **Po każdym meczu ekran wypłaty:** „Odbierz" albo „Podwój, oglądając reklamę". Odmowa nigdy niczego nie zabiera. `[wymaganie właściciela]`
- Drugi dobrowolny punkt reklamy: darmowy napój (jak w NSS).
- **Żadnych innych reklam.** Żadnych banerów, pełnoekranowych przerywników, wymuszeń.
- Dostawca reklam nagradzanych przez interfejs-adapter; nagroda przyznawana tylko po potwierdzeniu obejrzenia przez SDK; brak sieci = przycisk nieaktywny, gra działa dalej.
- Ekonomia zbalansowana tak, by gracz bez jednej reklamy przeszedł całą karierę. Symuluj automatycznie 20-sezonowe kariery botów (słaby/średni/świetny gracz × z reklamami/bez) i raportuj krzywe majątku, energii i umiejętności.

---

## 18. TECHNIKA, INTERFEJS, ZAPIS

- **iOS first**: iPhone i iPad, pion i poziom wg decyzji z audytu, bezpieczne obszary, 60 kl./s, pełna gra offline (ranking i reklamy tylko online).
- Stan kariery jako jeden wersjonowany, serializowalny obiekt + dziennik zdarzeń; migracje; autozapis po każdej decyzji; odporność na ubicie aplikacji.
- Deterministyczna symulacja z ziarnem (ligi, zdarzenia, oferty) — testowalna.
- Cała treść (przedmioty, buty, zdarzenia, ligi, osiągnięcia, stałe balansu) w plikach danych.
- Lokalizacja od pierwszego dnia: polski i angielski.
- **UI**: własny język wizualny, zero podobieństwa do NSS. Jeden ekran-centrum kariery, z którego wszystko jest o jedno dotknięcie. Każda liczba ma podpowiedź „co to zmienia". Dostępność: kontrast, wielkość tekstu, tryb dla daltonistów, haptyka.

---

## 19. KOLEJNOŚĆ PRAC

1. Kontrakt mecz ↔ kariera + cała macierz zależności z sekcji 3, z testami.
2. Model danych kariery, zapis, kalendarz, symulacja lig.
3. Kreator, testy/trialsy, pierwszy kontrakt, pętla tygodnia, podsumowanie meczu.
4. Trening (5 minigier), energia, napoje, zanik umiejętności.
5. Relacje, minigra relacyjna, poziom gwiazdy.
6. Sklep: buty, styl życia, sztab, wygląd.
7. Kontrakty, negocjacje, transfery, awanse/spadki, puchary.
8. Zdarzenia losowe, wywiady, media, łapówki.
9. Sponsorzy, kasyno, stajnia.
10. Reprezentacja, kapitan, nagrody sezonu, osiągnięcia.
11. Starzenie, emerytura, rekord kariery, ranking.
12. Ekran wypłaty z reklamą nagradzaną, balans ekonomii na botach.
13. Szlif UI, dźwięk, lokalizacja, pakiet iOS.

---

## 20. TESTY ODBIORCZE

- **A. Strzałka.** Ten sam gest, Siła 10 vs 90 → mierzalnie inna maksymalna długość strzałki i zasięg piłki.
- **B. Rywal.** Ta sama sytuacja i gest przeciw najsłabszej i najsilniejszej drużynie → inny czas dojścia obrońcy i inna skuteczność bramkarza na 1000 powtórzeń.
- **C. Energia.** 100% vs 20% → krótsza strzałka, mniejsza rotacja, wolniejszy dobieg.
- **D. Buty.** Założenie butów zmienia efektywne umiejętności; po N meczach premia znika.
- **E. Relacja z drużyną.** 10% vs 90% → istotnie inna liczba okazji na mecz.
- **F. Gol/podanie/okazja** zmieniają właściwą relację, z uzasadnieniem w raporcie.
- **G. Zanik.** Nietrenowana umiejętność traci punkt po upływie zegara; trening go resetuje, nieudany — nie.
- **H. Negocjacje.** Każdy wynik minigry daje dokładnie opisane skutki, porażka −20% trener.
- **I. Zapis.** Ubicie aplikacji w dowolnym momencie nie duplikuje ani nie gubi nagrody.
- **J. Kariera bota.** 20 sezonów od trialsów do emerytury bez awarii, z raportem ekonomii.
- **K. Bez reklam.** Bot, który nigdy nie ogląda reklamy, dochodzi do najwyższej ligi.
- **L. Ranking.** Maksymalne zakupy bez osiągnięć sportowych nie dają wysokiego Wyniku Sportowego.

---

## 21. ZASADY NIEPODLEGAJĄCE DYSKUSJI

- Nie psuj i nie przepisuj działającego gameplayu.
- Nie buduj ekranów, zanim zależność pod spodem działa i ma test.
- Żadnych martwych statystyk, żadnych przedmiotów bez skutku.
- Żadnych prawdziwych nazw klubów, lig, zawodników, marek. Żadnych zasobów NSS.
- Żadnych płatnych blokad postępu. Żadnych wymuszonych reklam.
- Nie zgłaszaj sukcesu bez uruchomienia testów. Raportuj uczciwie, co nie działa.
- Gdy źródła NSS się różnią lub milczą (`[K]`), podejmij decyzję, zapisz ją i skalibruj na botach.

## 22. PIERWSZE DZIAŁANIE

Przeczytaj repozytorium, wypisz parametry, które mecz już przyjmuje, zaimplementuj `MatchSetup`/`MatchReport` i testy A–C z sekcji 20. Potem idź kolejnością z sekcji 19 bez zatrzymywania. Na koniec każdego etapu: co działa, co nie, co dalej.

**ZBUDUJ. PRZETESTUJ. ZAGRAJ. POPRAW. POWTÓRZ.**
