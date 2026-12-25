# ONE TOUCH v63: uporządkowany profil, klub z dzieciństwa i dokończony plan

## Profil
- **Sześć działów z paskiem na górze:** Rekordy, Rozwój, Charakter, Ludzie, Liczby, Medale. Pasek zostaje na ekranie i pokazuje, gdzie jesteś.
- **Rekordy i statystyki są zaraz pod potencjałem**, a „Twoje liczby” pod „Ludźmi mojej kariery”.
- Długie listy (historia występów, transfery, obietnice, zmiany) otwierają się dopiero po dotknięciu.
- Przegląd projektu znalazł 27 luźnych sekcji na 8760 pikselach, trzy różne odstępy od krawędzi, banery raz węższe, raz na całą szerokość, i białą kropkę legendy przy niebieskim słupku. Wszystko poprawione, wygląd gry został ten sam.

## Klub z dzieciństwa
To pierwszy klub, z którym podpiszesz kontrakt. Nie ma już osobnego wyboru w połowie kariery. Rezerwy wielkich klubów nie składają ofert szesnastolatkowi, więc zawsze jest do czego wracać.

## Ostatni sezon i pożegnania
- Od 34. roku życia możesz ogłosić **ostatni sezon**. Kibice i szatnia reagują, na wyjazdach komentator żegna cię słowem, a ostatni mecz u siebie ma swoją oprawę. Możesz zmienić zdanie; kibice to zapamiętają.
- Odchodząc z klubu, wybierasz **rundę honorową** albo **list do kibiców**. Jeśli kiedyś wrócisz, trybuny zaczną od lepszych stosunków.
- Koniec kariery ma własną stronę: kluby po kolei, trofea, najlepsze gole, potem nowa kariera albo galeria.

## Mecz i sprzęt
- Buty w meczu mają kolor modelu, który nosisz. Sponsor butów daje parę i płaci tylko za mecze w niej rozegrane.
- **Ochraniacze** zmniejszają ryzyko urazu o 20% na 40 meczów. Opaski na nadgarstki to tylko wygląd.
- Trening wraca tam, gdzie go przerwano, nawet po zamknięciu gry.

## Klub i świat
- **Twój terminarz:** sześć najbliższych meczów.
- Prezes klubu i agent mają nazwiska. Rekordowy transfer klubu, ligi albo świata trafia do historii.
- Medali jest 1174.

## Zakupy (niewidoczne do czasu umowy z Apple)
- Dotknięcie pieniędzy na górze otwiera konto z **One Touch Pro** (29,99 zł, na zawsze: podwójna wypłata, drugi trening, izotonik każdego dnia, bez reklam) i trzema paczkami pieniędzy (4,99, 14,99 i 29,99 zł).
- Umiejętności nie da się kupić. Symulacja całych karier: z paczkami i bez nich OVR różni się najwyżej o 2 punkty.
- Reklam, których nikt nie wybrał, nadal nie ma.

## Zostawione świadomie
- Pierwszy kontakt z piłką jest zawsze udany, a poziom gwiazdy nie spada.
- Puchar ligi jest tylko w Anglii.
- W serii karnych nie wybierasz kolejności strzelców.

## Sprawdzenie
`release63.test.mjs` pilnuje reguł, `release63-smoke.cjs` przechodzi profil, zakupy, terminarz i koniec kariery na 320, 390 i 820 px po polsku i po angielsku. `ios/StoreTests.swift` kupuje wszystko na symulatorze. Robi to osobne zadanie `store.yml` na iOS 26.2, bo próbny sklep Apple nie działa w symulatorach 26.3–26.5.

Wynik: 525 z 525 testów reguł, 62 z 62 testów w przeglądarce, 4 z 4 próbnych zakupów. Wersja 63.14.1 jest w TestFlight.
