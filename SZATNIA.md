# ONE TOUCH · Szatnia

Plik `career.html` zawiera całą grę, grafikę i font Barlow Condensed z licencją w assets/LICENSE. Do gry użyj przeglądarki z obsługą Canvas i lokalnego zapisu. Na komputerze można podać katalog przez `python3 -m http.server 8084 --bind 127.0.0.1` i otworzyć http://127.0.0.1:8084/career.html. Zapis przeglądarki zależy od adresu i profilu. Przed usunięciem danych witryny pamiętaj, że nie ma synchronizacji z serwerem.

- **Rozpocznij karierę** otwiera kreator. W dryblingu jeden na jednego prowadź zawodnika palcem, omiń obrońcę i przekrocz linię. Testy i trening używają tych samych akcji co mecz. W próbach kopnięcia naciągnij strzałkę w kierunku przeciwnym do celu, puść i dotknij piłki. Każde ćwiczenie ma trzy próby.
- **Ustawienia** pod kołem zębatym zawierają trzy zapisy i tryb próbny z gotowym kontraktem. Wróć do ustawień i wybierz zapis, aby wyjść z trybu próbnego.
- **Styl życia** otwiera zakupy, sponsorów i sztab. **Klub** ma sześć działów: Cele, Umowa, Rola, Kadra, Relacje i Finanse. Pasek na górze przewija do wybranego działu. **Trening** rozwija pięć cech. **Klub → Rozgrywki** zawiera tabelę, terminarz i klasyfikacje. **Profil** zawiera odznaki i historię występów.
- Po ostatniej kolejce przejrzyj oferty przed rozpoczęciem nowego sezonu. Możesz zostać w klubie lub zakończyć karierę i przenieść zapis do galerii w ustawieniach.

## Budowanie

Node.js 22 lub nowszy. Uruchom w katalogu repozytorium.

```sh
node build-career.mjs
node build-app.mjs
node --test
node engine-smoke.cjs
node career-smoke.cjs
node start-smoke.cjs
node ui-smoke.cjs
node world-smoke.cjs
node release34-smoke.cjs
node release35-smoke.cjs
node release36-smoke.cjs
node release361-smoke.cjs
node release37-smoke.cjs
node release38-smoke.cjs
node release39-smoke.cjs
node release40-smoke.cjs
node release41-smoke.cjs
```

Testy przeglądarkowe wymagają Playwright i Chromium. Osobna komenda `node build.mjs` generuje sam mecz bez kariery, a `node build-app.mjs` pliki aplikacji w `ios/Web`. Uruchomienie na urządzeniu opisuje [ios/README.md](ios/README.md).

## Zakres tej wersji

Pierwsza polska liga regionalna ma sześć zespołów. Rozgrywasz dziesięć kolejek. Zmiana klubu jest dostępna na koniec sezonu. Rezerwowy wchodzi w 46. minucie. Poziom trudny wzmacnia bramkarza i pressing oraz przyspiesza utratę umiejętności. Rekordy są lokalne. Zapisy treningowe powstają po ukończeniu całego ćwiczenia.

Dalszy zakres z PROMPT_2_KARIERA.md obejmuje m.in. kolejne kraje i poziomy ligowe, puchary, reprezentację, wygląd postaci, negocjacje, rozszerzenie zdarzeń i życia prywatnego, kontuzje, pożegnalny mecz, powtórki, pełne testy ekonomii na botach i dobrowolne reklamy. Wymaga też weryfikacji na urządzeniach iOS. Brak hazardu i rankingu sieciowego.

## Wersja 4

Trening korzysta z mechaniki meczowej. Próby odbywają się na osobnym boisku, a szóstą pozycją testów jest ręcznie uruchamiany sparing. Dolny pasek jest dostępny po podpisaniu kontraktu, poza boiskiem.

Kwoty są prezentowane w złotych. Jedna dawna jednostka odpowiada 100 zł. Opaskę można uzyskać po 20 meczach i osiągnięciu 80 punktów relacji zarówno z trenerem, jak i z drużyną. W przeciwnym razie do wykonywania karnych lub wolnych trzeba dorównać poziomowi najlepszego kolegi w klubie odpowiednio techniką lub wolnymi. To uproszczone porównanie z ogólną oceną kolegów. Trening zawsze pozwala ćwiczyć wolne.

W tej wersji jedna liga korzysta z trzech opraw. Na początku przeważają lokalne murawy, co trzeci mecz pierwszego sezonu trafia na obiekt miejski. Po pierwszym sezonie standardem jest obiekt miejski, a od trzeciego sezonu po zdobyciu mistrzostwa pojawia się duży stadion. Ilustracje są współdzielone przez zdarzenia o podobnym temacie.

## Wersja 5

Saldo w nagłówku jest informacyjne. Kup izotonik do torby w zakładce Styl życia → Napoje. Przy niepełnej energii użyj go w Szatni lub zachowaj na przerwę. Szatnia pokazuje też zaufanie trenera i drużyny. Klub → Drużyna zawiera szczegóły.

Grafiki pochodzą z czterech arkuszy przedmiotów i sześciu arkuszy zdjęć. Dla każdej sytuacji fabularnej wybrano odrębny motyw. Klub → Rozgrywki → Galeria rozgrywek prezentuje również oprawy planowanych trybów. Aktywna liga zmienia zdjęcia w zależności od obiektu, sezonu i kolejki. Liczba wariantów jest skończona.

## Wersja 7

Środkowa zakładka Graj otwiera szatnię. Kolor koszulki zmienia się po transferze. Od drugiego sezonu zmienia się oświetlenie szafki, a po zdobyciu mistrzostwa pojawiają się złote akcenty i puchary. Posiłek z drużyną jest dostępny raz między meczami.

## Wersja 8 · sezon 2026/27

W kreatorze wybierz kraj akademii oraz reprezentację. Pierwszy wybór decyduje o ofertach po sparingu. Drugi określa kadrę, w której możesz zadebiutować. W starszych zapisach sezon rozpoczęty w Lidze Północnej kończy się na dawnych zasadach. Następny sezon wprowadza zawodnika do nowej piramidy w Polsce. Zapis działa tylko w tym samym profilu i pod tym samym adresem.

**Klub → Rozgrywki** zawiera 21 tabel dla 18 lig. Przesuń tabelę w bok, by zobaczyć komplet statystyk. Pod tabelą otwórz koszulki albo terminarz i rozwiń numer kolejki. W szatni Dom lub Wyjazd oznacza gospodarza. W samym silniku wynik gracza jest zawsze pierwszy. OVR to średnia wszystkich pięciu cech, SR wynika z relacji.

W pliku season26.mjs zapisano dane dostarczone dla 2026/27. Kolejność drużyn w teams określa ich stałe identyfikatory. Składy i kolory są propozycją użytkownika, w tym barwy wskazane jako niepewne. Nazwy źródłowe i oficjalne znaki klubów nie są wyświetlane. Zastosowano cztery autorskie wzory z dwoma kolorami. Przy podobnych kolorach zmienia się kolejność barw rywala.

Terminarze są generowane. Każdy klub ligowy gra u siebie i na wyjeździe z każdym rywalem. W Europie 36 zespołów rozgrywa po 8 lub 6 spotkań, potem baraże i dwumecze do finału. W kolejnych sezonach o miejscach decydują tabele oraz współczynniki. Zespoły spoza sześciu krajów wracają w swoich europejskich rozgrywkach. Poza nimi w grze występują 54 reprezentacje z załącznika. Eliminacje i 32-zespołowy turniej światowy korzystają obecnie tylko z tej puli.

Awanse, baraże, przydział miejsc europejskich, puchar krajowy (w Anglii dodatkowo puchar ligi), kalendarz kadry i ekonomia wykorzystują wspólne reguły gry. Nie odwzorowują każdego regulaminu federacji. Remis po dwumeczu lub w meczu pucharowym rozstrzyga symulacja karnych. Nie ma jeszcze pełnego systemu negocjacji kartami ani osobnego edytora lig.

## Wersja 37 · życie prywatne

Klub → Życie: rodzina, Igor, partnerka, dziecko i nauka. Jeden wolny wieczór między meczami. Zasady i sceny są w `kin37.mjs`. Nowe historie dopisuj na końcu `chains37`, bo numer sceny zależy od kolejności. Przegląd w przeglądarce: `node release37-smoke.cjs [folder]`.

## Wersja 38 · szatnia, wywiady i wizerunek

Klub → Relacje: pięciu kolegów z prawdziwego składu (`room38.mjs`). Wywiady i wizerunek są w `voice38.mjs`, a rozpoznawanie meczów o stawkę w `stakes38.mjs`. Historie szatni stoją na końcu `chains37`, dlatego każda nowa historia, także rodzinna, musi trafić za nie. Pytania dopisuj na końcu listy danej chwili, najwyżej dziesięć na chwilę. Przegląd w przeglądarce: `node release38-smoke.cjs [folder]`.

## Wersja 39 · cieszynki i mecze o stawkę

Cieszynki są w `joy39.mjs`, derby ×2 i przemowy w `stage39.mjs`. Strona meczu nie ma własnych zdjęć, więc `launch` przekazuje jej jedno, wybrane. Oprawę trybun rysuje `drawTifo39` w `view.mjs`. Przegląd w przeglądarce: `node release39-smoke.cjs [folder]`.

## Wersja 40 · świat przez dwadzieścia sezonów

Historie klubów, rynek, trenerzy i strona lata są w `world40.mjs`. Moduł nie importuje `world.mjs`, tylko dostaje od niego `tools40`, bo w paczce stoi przed nim. Siłę klubu zmienia `push40`, a stare rekordy skraca `trim40`. Przegląd: `node release40-smoke.cjs [folder]`.

## Wersja 41 · rywal, który ma nazwisko

`rival41.mjs` bierze bramkarza i czterech obrońców rywala z jego kadry i zamienia ich poziom na ruch: `hands41` i `spills41` w `keeper.mjs` oraz `rival41` w `game.mjs`. Testy przed kontraktem grają na starych wartościach. Przegląd: `node release41-smoke.cjs [folder]`.

## Wersja 42 · własny świat nazw

Nazwy klubów i rozgrywek są w `season26.mjs`, a kolejność na liście to stały numer klubu w zapisie. `names42.mjs` zmienia nazwy w starych zapisach i rozpoznaje je po skrócie. Przegląd: `node release42-smoke.cjs [folder]`.

## Wersja 43 · zadania, wyzwania sezonu i 100 nowych medali

- Przed każdym meczem trener daje jedno zadanie dobrane do roli, rywala i miejsca w składzie. Udane daje +2 zaufania, a każde trzecie z rzędu +3 u drużyny. Za nieudane nie ma kary.
- W pierwszej części sezonu w Klubie czekają trzy wyzwania od trzech osób. Można przyjąć jedno. Pojedynki liczą się z prawdziwych goli i asyst rywala w tej samej lidze.
- 100 nowych progów medalowych, w tym 12 ukrytych. Gablota ma dziesięć szuflad tematycznych.
- 15 tytułów pod nazwiskiem do zdobycia i wyboru w profilu.
- Przycisk „Rozpocznij mecz” jest zawsze widoczny nad dolnym menu.
- Szczegóły: `AUDYT-v43.md`.

## Wersja 44 · angielski, waluty i pomoc dla oczu

- Gra myśli i zapisuje po polsku. `lang44.mjs` podmienia teksty na gotowej stronie, dlatego język można zmienić w każdej chwili, a zapisów nie trzeba przerabiać. Mecz pożycza tłumacza od strony kariery przez `window.ot44`.
- Słownik to `words44.mjs`: jedna linia na kawałek, `Polski|English`. Zdania o innym szyku mają reguły w `rules44.mjs`.
- Po dopisaniu nowego tekstu w grze `release44.test.mjs` pokaże, czego brakuje w słowniku. Kawałki wycina `extract44.mjs`.
- Kod nie może czytać etykiet z ekranu, bo mogą być po angielsku. Polski oryginał daje `page44.origin(węzeł)`.
- Kwoty pisz zawsze jako „N zł” albo „N mln zł”. Przelicznik zamieni je na €, $ lub £.
- Pomoc dla oczu jest w `ease44.mjs`: kontrast i stroje rywala dla daltonistów. Większe litery robi `ease44()` w `hub.mjs`.
- Przegląd: `node release44-smoke.cjs [folder]`.

## Wersja 45 · iPhone od krawędzi do krawędzi

- Aplikacja zajmuje cały ekran. Każdy nowy element przyklejony do góry lub dołu musi liczyć `env(safe-area-inset-top)` albo `env(safe-area-inset-bottom)`. Napisy na kanwie biorą wysokość wycięcia z `safe45` w `weather.mjs`.
- `stage45(true/false)` mówi aplikacji, że trwa mecz. Swift nie gasi wtedy ekranu i opóźnia gesty od krawędzi.
- Numer wersji (`MARKETING_VERSION`, `CURRENT_PROJECT_VERSION`) jest w projekcie Xcode. Każde wysłanie do TestFlight potrzebuje wyższego numeru kompilacji.
- Przegląd: `node release45-smoke.cjs [folder]` udaje iPhone'a 17, 13 mini i SE. Uruchomienie na Macu: `ios/README.md`.

## Wersja 46 · dobrowolna reklama

- `ads46.mjs` to jedyne miejsce, które zna reklamy. `offer46(c)` mówi, ile można podwoić, `double46(c, ziarno)` płaci dokładnie raz. Nowe źródło dochodu z meczu dopisuj do `c.rewardBase` tylko wtedy, gdy ma się podwajać.
- Strona rozmawia z aplikacją przez `webkit.messageHandlers.reward` i dostaje jedno słowo: `earned`, `closed` albo `none`. Bez tego mostu ofert nie widać.
- `ios/Rewards.swift` kompiluje się także bez pakietu Google Mobile Ads, wtedy nie wystawia mostu. Numery reklam `ADMOB_APP` i `ADMOB_REWARD` są w projekcie, a wiersz „Reklamy:” w `ios/TESTFLIGHT` wybiera próbne albo prawdziwe.
- Kariera z reklamami: `career35({...players35.good, watch:true}, 10)`.

## Wersja 47 · Mecz według specyfikacji

Dogrywka i rzuty karne w pucharach (`pens47.mjs`, `extraTime47` w `match.mjs`), rodzaje sytuacji zależne od pozycji (`mix47` w `scenarios.mjs`), zaangażowanie i buty w odprawie, podkręcanie lotu i samolubne strzały (`choice47.mjs`), powody zmian, forma, passa i paski stylu gry (`form47.mjs`). Szczegóły: `AUDYT-v47.md`.

## Wersja 48 · Zawodnik, sklep i koniec kariery

- `look48.mjs`: fryzury, zarost, tatuaże, ceny i portret `face48`. Mecz dostaje je przez `sight48(c)`, a rysuje `view.mjs`.
- `career48.mjs`: plan tygodnia, ostrzeżenia trenera, nagrody za dziesiątki, zmiana pozycji, mecz pożegnalny, porównanie karier i prognoza ofert.
- Poziom butów trzyma para (`pairs[i].q`), poziom sztabu `shop.rank48`. Identyfikatory zakupów: `buyHire<kto>`, `buyHire<kto>1`, `buyHire<kto>2`.
- Mecz pożegnalny nie przechodzi przez `settle`. Nic, co się w nim dzieje, nie może trafić do statystyk.
- Przegląd: `node release48-smoke.cjs [folder]`.

## Wersja 49 · Decyzje i medale ze specyfikacji

- `script49.mjs`: 162 wydarzenia jako dane. Klucz wydarzenia to nazwa zdjęcia `assets/a36-<klucz>.webp`.
- `events49.mjs`: wybór wydarzenia (`pick49`), odpowiedzi (`panel49`, `choose49`), skutki po meczu (`round49`) i panele. Stan leży w `c.ev49`, numery historii zaczynają się od 7000.
- `medals49.mjs`: liczniki po meczu (`feats49`), medale (`medals49`), medale za medale (`meta49`) i nagrody (`prize49`). Szufladę ustawia `family.tab`.
- Mecz zapisuje w akcjach stan po golu (`to`), słupek (`post`), ostry kąt (`sharp`), gol po dryblingu lub odbiorze (`solo`) i asystę (`assist`).
- Przegląd: `node release49-smoke.cjs [folder]`.

## Wersja 50 · Ostatnie braki ze specyfikacji i uwagi z gry

- `side50.mjs`: gospodarz po lewej, gość po prawej. Wynik w danych to zawsze `[nasz, rywala]`, obraca się tylko widok (`turn50`, `ground50`, `where50`).
- Cieszynka w `main.mjs`: `joyDue39`, `showJoy39`, `joyEnd`. Gdy widać baner, `frame()` nie rysuje boiska, a relacja rusza dopiero po nim.
- `records27.mjs`: `far50` zwraca najdalszy gol (`best`) i najdalsze podanie (`pass50`) z historii meczów, dla kariery albo sezonu.
- `bond50.mjs`: rozmowa trenera przed zmianą składu i podania w kole. `gear50.mjs`: pytania o 35 rzeczy. `sense50.mjs`: „Co to zmienia?”. `keeper.mjs`: ostry kąt (`tight50`, `cover50`, `block50`).
- Przegląd: `node release50-smoke.cjs [folder]`.

## Wersja 51 · Przed meczem i App Store

Karta Graj pokazuje opcjonalne akcje na tę kolejkę (`todo51.mjs`): trening, relacje i życie. Dotknięcie prowadzi prosto do akcji. Ustawienia mają stronę Prywatność i licencje (`legal51.mjs`). Materiały do sklepu są w `ios/APP_STORE.md` i `appstore/`. Szczegóły: `AUDYT-v51.md`.

## Wersja 52 · Wielka chwila

Wygrany finał, mistrzostwo, awans i przegrany finał mają scenę na cały ekran z jedną decyzją (`gala52.mjs` to zasady, `scene52.mjs` wygląd). Gala z kopertą czeka przed podsumowaniem sezonu. Gablota i podsumowanie pokazują zdjęcia nagród `assets/t52-*.webp`, a sceny zdjęcia `assets/s52-*.webp`.

## Wersja 53 · rywal ma swoją klasę

- `real53.mjs` zamienia siłę obu drużyn i zawodnika na metry, sekundy i szanse. Mecz bez kariery gra się po staremu.
- `own53.mjs` buduje pięć sytuacji pod własną bramką, a `guard53.mjs` rozstrzyga, co się stało z zagrożeniem.
- Strzał zapisuje się w chwili kopnięcia, więc zamknięcie gry go nie cofa.
- Zawodnika meczu wybiera `world.mjs` spośród wszystkich po policzeniu ocen.
- Opis i pomiary: `AUDYT-v53.md`. Testy: `release53.test.mjs`, `release53-smoke.cjs`.

## Wersja 54 · kariera z ryzykiem

`risk54.mjs` trzyma wszystkie progi: dokąd dążą paski relacji (`aims54`, `drift54`),
rotację i trybuny (`start54`, `left54`), minuty rezerwowego (`minutes54`), szanse
i odpowiedzi klubu w rozmowach (`odds54`, `counters54`), osobne paski kadry
(`bars54`, `enter54`, `leave54`) oraz wiek (`worth54`, `years54`, `fall54`,
`release54`, `silence54`). Losowość rozmów jest stała dla kariery, więc ponowne
uruchomienie gry niczego nie zmienia. Opis zmian: `AUDYT-v54.md`.

## Wersja 55 · wydarzenia, rekordy i medale

`repeat55.mjs` liczy, ile razy gracz widział dane pytanie, `record55.mjs` trzyma
rekordy (`marks55`, `season55`), los tabeli (`fate55`) i fakty z meczu potrzebne
medalom (`round55`), a `medals55.mjs` dopisuje medale z Załącznika B.
`count55.mjs` odmienia liczebniki. Nowe wydarzenia dopisuje się na końcu
`script49.mjs`, bo numer wydarzenia jest zapisany w karierze. Opis zmian:
`AUDYT-v55.md`.

## Wersja 56

Grafiki do App Store robią skrypty z `appstore/galeria`. Skróty i herby
drużyn biorą język z `crest44` i `code44` w `lang44.mjs`, dlatego słownik stoi
w paczce przed `poster361.mjs`. Opis zmian: `AUDYT-v56.md`.

## Do wydania na iOS

1. Uruchomić grę na prawdziwym iPhonie i zmierzyć płynność, pamięć, baterię, dźwięk oraz wibracje (`ios/README.md`).
2. Uzupełnić kontakt i adresy, opublikować komunikat o zgodzie w AdMob i `app-ads.txt`, a potem zmienić „Reklamy: próbne” na „prawdziwe” (`ios/APP_STORE.md`).
3. Sprawdzić u prawnika barwy, miasta i nazwy turniejów, a angielskie teksty u osoby, dla której to język ojczysty.
4. Przeprowadzić testy w TestFlight, poprawić błędy i wysłać do recenzji.

## v57–v58
iCloud (`cloud57.mjs`), Game Center (`center57.mjs`), przypomnienia (`nudge57.mjs`), zadanie dnia i powrót po przerwie (`day58.mjs`). Opis: `AUDYT-v57.md`. Osiągnięcia i rankingi wpisuje do Apple `ios/center.mjs`, a ich 44 obrazki robi `appstore/gamecenter/make.py`.

## v59
Tablet i rozłożony telefon: blok `@media(min-width:700px) and (min-height:560px)` na końcu stylów w `hub.template` i mniejszy w `index.html`. Logo to `assets/logo.webp` i `assets/logo-pion.webp`, pliki do sklepu są w `appstore/logo`. Opis: `AUDYT-v59.md`.

## v60
Tytuły na zdjęciach są nagłówkami dla VoiceOver (`head60` w `panorama.mjs`), po zmianie strony fokus idzie na jej tytuł (`shown60`), a rozmiar tekstu i kontrast telefonu działają, dopóki gracz nie wybierze sam (`wants60`). Opis: `AUDYT-v60.md`.

## v61
Zapis w aplikacji idzie przez uchwyt `save` i nie zatrzymuje strony, bo `prompt()` w WebKit wycisza dźwięk. Pyta tylko pierwszy odczyt klucza. Murawę z bliska przygotowuje `lawn61`, dźwięki kontaktu `warm61`. Opis: `AUDYT-v61.md`. Czekające wyzwanie sezonu pokazują `dareStrip61` na pierwszym ekranie i `chooser61` na górze klubu.

## v62
Wypłata po meczu to obowiązkowy wybór (`pay62` i `wages62` w `hub.mjs`), drugi trening otwiera `open62` w `ads46.mjs`, a czekające sprawy zbiera `wait62` w `todo51.mjs`. Nagłówek jest przyklejony, jego wysokość to `--head`. Przypomnienia liczą porę w `hour62`. Opis: `AUDYT-v62.md`.

## v63
Profil składa się z sześciu działów (`profile63` i `chapters33` w `hub.mjs`), a klub z dzieciństwa to pierwszy podpisany klub (`home35` ustawia `startWorld`). Zakupy: reguły w `shop63.mjs`, telefon w `ios/Store.swift`, szkice produktów w `ios/products.mjs`. Ostatni sezon, pożegnania z klubami, podsumowanie kariery i terminarz są w `last63.mjs`. Ankietę wieku wpisuje `ios/rating.mjs`. Opis: `AUDYT-v63.md`.

## v64
Szatnia pokazuje wszystkie czekające sprawy w siatce (`todoStrip51`, `wait62`, `free64`), bez formy i morale. „Zbuduj zaufanie” to `trust64` w `hub.mjs`: dwie karty tej samej budowy, a wybór osoby jest na stronie minigry. Styl życia ma działy (`life64`), do których przeszły firmy i sklep. `shopPage63` rysuje sklep także wtedy, gdy App Store milczy; `ask64` pyta go ponownie. Testy: `release64.test.mjs`, `release64-smoke.cjs`.

## v65
Dobry mecz nie obniża żadnego paska (`good65` w `risk54.mjs`). Trybuny: `crowd65.mjs` wybiera nagrania z `match65.mjs` według rangi meczu, frekwencji i miejsca, a `audio32/make65.py` je przygotowuje. Oszczędności zniknęły, `closeSavings65` oddaje pieniądze ze starszych zapisów. `stay65` w `hub.mjs` trzyma miejsce na stronie po wyborze. Reklama podwaja całą kwotę (`offer46`), a napój za reklamę wycofano. Osobowość wybiera `pick65` w `character.mjs`, baner osiągnięcia rysuje `notice65.mjs`. Strzał i podanie mają jedną siłę: `force65` w `real53.mjs`, strzałkę kieruje `heading65` w `contact.mjs`. Kolumny na tablecie układa `cols65.mjs`. Testy: `release65.test.mjs`, `release65-smoke.cjs`, `pad65-smoke.cjs`, `arrow65-smoke.cjs`. Opis: `AUDYT-v65.md`.

## v66
Wolny wieczór ma jedno pytanie i trzy pola (`doors66` i `eve66` w `hub.mjs`): bliscy, drużyna (`roomPanel38`) i nauka. Z Relacji prowadzi tam `roomLink66`. Terminarz (`ahead63Panel`) stoi w wynikach rozgrywek nad „Nasze wyniki”. Strzał, wolej i podanie mają jeden lot: `kick` w `physics.mjs` (`pace66`, `CHIP66`, dla wolnych `FREE66`), a nazwę podcince nadaje miejsce spadania (`name66` w `game.mjs`). Bramkarz wraca pod podcinkę w `under66`. Pierścień: `landing33`, `drops66`, `target33`. Testy: `release66.test.mjs`, `release66-smoke.cjs`, `chip66-smoke.cjs`. Opis: `AUDYT-v66.md`.

## v67
Lot piłki jest z wersji sprzed v66 i wspólny dla strzału i podania; podcinkę daje dopiero spód piłki (`CHIP67`, `UNDER67`, `WIDE67` w `physics.mjs`, `deep67` w `contact.mjs`). Wskaźniki szatni: `gauge67.mjs`. Gra startuje po angielsku (`lang` w `hub.mjs`), kraj podpowiada `land67`. Próby w przeglądarce z polskim ustawieniem wybierają polski przez `polish67.cjs`. Reklama między meczami: `due67` i `count67` w `ads46.mjs`, `prepare` i `rest` w `ios/Rewards.swift`, kod jednostki `ADMOB_BREAK`. Opis: `AUDYT-v67.md`.

## v68
Podcinka zaczyna się na linii `UNDER67` (0,82 promienia) w `physics.mjs`. Nowe rzeczy sklepu są w `goods68.mjs`, a `open68`, `part68` i `news68` w `shop.mjs` mówią, co już jest dostępne. Konfetti rysuje `paper68.mjs`. Widżet: kartę składa `widget68.mjs`, gra wysyła ją przy wyjściu (`card68` w `hub.mjs`, polecenie `widget.show`), a rysuje ją `ios/CareerCard.swift` w rozszerzeniu `SzatniaWidget` (`ios/Widget`). Rozszerzenie ma własny identyfikator, profil i podpis w `ios/send.mjs`. Opis: `AUDYT-v68.md`.

## v69
Podcinkę rysuje `closeup` w `strikeView.mjs` w stylu z v66 (przerywana linia, znaki „UDERZENIE” i „PODCINKA”) na polu z v68. Kod reklamy między meczami dla sklepu stoi w `ADMOB_BREAK` (Release).

## Strona one-touch-game.pl
Strona stoi w `docs/` i serwuje ją GitHub Pages z tej gałęzi. Buduje ją `node appstore/strona/build.mjs` (tekst w dwóch językach, prywatność z `legal51.mjs`, pomoc), wygląd jest w `style.css`, ruch w `site.js`. Po premierze zmień `live` na `true`: przyciski prowadzą wtedy do App Store. Zdjęcia: `obrazy.py`, nagrania meczu: `film.cjs`, obrazek do udostępniania: `og.cjs`. Przegląd: `node appstore/strona/sprawdz.cjs [folder]` i `site65.test.mjs`.
