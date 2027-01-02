# Zasady dla propozycji nowych lig (gra piłkarska: kariera jednego zawodnika)

To jest PLAN. Niczego nie zmieniaj w /home/user/IOS-Game. Pisz tylko do katalogu, w którym leży ten plik.
Pliki pomocnicze obok: `goscie.json` (zagraniczne kluby, które gra już ma: nazwa n, barwy a/b, siła p, miejsca s),
`obecne-ligi.txt` (sześć krajów, które już są w grze, wzór stylu nazw, siły i pojemności), `nazwy.json` (wszystkie zajęte nazwy).

## Nazwy klubów (najważniejsze)
- Tylko zmyślone. Wzór: miasto albo region w zapisie miejscowym (łacińskie litery) + jedno, najwyżej dwa słowa w miejscowym języku,
  które kojarzą się z miejscem: zabytek, rzemiosło, rzeka, góra, kuchnia, przemysł, przyroda. Np. Eindhoven Gloeilamp, Lisboa Azulejo, Praha Orloj,
  İstanbul Kule, Glasgow Cranes, Paris Lumière, Hamburg Speicher, Żyrafa Tychy. Najwyżej 26 znaków.
- NIE WOLNO: nazwy prawdziwego klubu, jego przydomka, przydomka kibiców, skrótu, patrona, sponsora, nazwy stadionu ani motywu herbu
  (np. żadnych Lions/Dragons/Eagles, jeśli prawdziwy klub z tego miasta tak się nazywa; żadnych United, City, Rovers, Rangers, Celtic, Real, Sporting, Racing,
  Dynamo, Olympic, Athletic, Union, FC, SC, AFC). W USA, Kanadzie i Australii nazwa „miasto + przydomek" nie może istnieć w ŻADNYM sporcie zawodowym
  ani uniwersyteckim, także dawniej. Wątpliwe nazwy sprawdź w wyszukiwarce.
- Żadnych słów obraźliwych, politycznych, religijnie drażliwych, hazardu, alkoholu, narkotyków, broni, wojen (gra jest od 9 lat). Kraje i miasta bez terenów spornych.
- Nazwa ma brzmieć naturalnie dla miejscowego kibica: poprawna gramatyka i znaki diakrytyczne.
- Rezerwy dużych klubów (jeśli naprawdę grają na tym poziomie): nazwa pierwszej drużyny + „ II" (albo „ B", „ U23"). Najwyżej kilka.
- Kluby z `goscie.json` zostają co do litery: ta sama nazwa, barwy, siła i miejsca (jeśli s jest puste, uzupełnij). Mają "old":true.

## Skład lig
- Trzy poziomy. Oprzyj się na prawdziwej liczbie klubów i prawdziwych miastach w sezonie 2026/27 (albo ostatnim potwierdzonym). Sprawdź to w wyszukiwarce.
- Dzisiejszy silnik gry: liga albo grupa ma parzystą liczbę drużyn, 10–24, i gra mecz i rewanż. Przy 10–12 drużynach zaplanuj 3 albo 4 rundy
  (12 drużyn: 33 kolejki, 10 drużyn: 36). Grupa z 15 drużynami jest dopuszczalna tylko tam, gdzie tak jest naprawdę (jedna drużyna pauzuje).
- Najwyżej 2 grupy na poziomie (wyjątkowo poziom 1 w dwóch konferencjach/strefach). Gdzie naprawdę jest więcej, przytnij do 2 grup i napisz to w "uwagi".
- Jeśli w kraju trzeci poziom jest amatorski, regionalny albo nie istnieje, albo nie ma spadków, zaproponuj wersję do gry i napisz uczciwie, co jest zmyślone.

## Siła (skala 1–99, wspólna dla świata)
Dziś: Anglia 74–94 / 64–74 / 43–54, Hiszpania 72–94 / 57–70 / 36–50, Niemcy 73–94 / 58–71 / 37–50, Francja 70–94 / 56–67 / 36–47, Polska 64–77 / 47–60 / 34–43.
Trzymaj się tych pasm (poziom 1 / 2 / 3), w środku pasma rozłóż jak w rzeczywistości, bez trzech klubów z rzędu o tej samej sile w czołówce:
Holandia 63–85 / 48–60 / 34–45; Portugalia 62–88 / 50–60 / 35–46; Belgia 64–82 / 49–60 / 33–43; Turcja 64–85 / 50–61 / 35–45;
Szkocja 56–77 / 42–53 / 31–40; Austria 60–76 / 44–56 / 31–40; Szwajcaria 61–76 / 45–56 / 31–40; Dania 62–79 / 46–57 / 32–41;
Szwecja 58–75 / 45–56 / 31–40; Norwegia 58–81 / 44–55 / 31–40; Rumunia 57–74 / 43–54 / 30–39; Irlandia 52–65 / 40–49 / 30–38;
USA 62–78 / 47–57 / 33–43; Meksyk 66–81 / 48–58 / 33–43; Argentyna 64–82 / 50–62 / 36–46; Brazylia 70–86 / 58–69 / 42–53;
Kolumbia 60–74 / 45–55 / 31–40; Chile 58–72 / 44–53 / 31–39; Japonia 64–78 / 52–62 / 38–48; Korea Południowa 61–76 / 46–57 / 32–41;
Chiny 55–70 / 41–51 / 30–38; Arabia Saudyjska 60–84 / 46–57 / 31–42; Australia 55–68 / 40–49 / 30–37; Indie 48–62 / 38–47 / 30–36.

## Barwy
Dwa kolory #RRGGBB (a = koszulka, b = dodatki), takie, z jakimi kojarzy się futbol w tym mieście. Muszą się wyraźnie różnić od siebie.
W jednej lidze nie więcej niż co trzeci klub w tej samej parze barw.

## Stadion
- s = liczba miejsc, realna dla obiektu, na którym w tym mieście gra klub tego poziomu.
- st = ZMYŚLONA nazwa stadionu w miejscowym języku, wzięta z przydomka klubu (np. Stadion Gloeilamp, Estádio do Azulejo, Kule Stadyumu), najwyżej 32 znaki.
  Nie może być nazwą prawdziwego stadionu ani sponsora.

## Plik kraju: kraje/<KOD>.json (UTF-8, poprawny JSON), KOD to dwie litery ISO (NL, PT, BE, TR, SC dla Szkocji, …)
{"country":"Holandia","code":"NL",
 "real":{"levels":"zwięźle po polsku: ile klubów i jak się awansuje/spada na poziomach 1–3 w 2026/27","season":"miesiące sezonu","cup":"zwięźle: krajowy puchar i ewentualny drugi puchar, bez nazw sponsorów","sources":[{"title":"…","url":"https://…"}]},
 "levels":[{"level":1,"name":"Liga Holenderska 1","groups":1,"teams":18,"rounds":34,"rules":"po polsku: awans, spadek, baraż w grze"}, …],
 "uwagi":"po polsku: co przycięte, co zmyślone",
 "clubs":[{"l":1,"g":1,"n":"…","a":"#RRGGBB","b":"#RRGGBB","p":85,"s":35000,"st":"…","old":true}, …]}
Kluby w kolejności: poziom, grupa, siła malejąco. "teams" to liczba drużyn w JEDNEJ grupie.
Nazwy lig w stylu gry: „Liga <przymiotnik kraju> <poziom>", przy grupach „ · 1", „ · 2" (konferencje USA: „ · Wschód", „ · Zachód").

Po zapisaniu uruchom: node sprawdz.mjs KOD — i popraw wszystko, co wypisze jako BŁĄD.
Wyszukiwarka: narzędzie WebSearch (załaduj przez ToolSearch), ogólne pytania o ligi; nie wpisuj nic o naszej grze ani jej twórcy. Stron nie da się otworzyć wprost.
