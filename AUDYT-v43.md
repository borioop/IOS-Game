# ONE TOUCH v43: zadania od trenera, wyzwania sezonu i nowe medale

To punkt v38 z pierwotnego planu: „Wyzwania, dodatkowe osiągnięcia i motywacja do powrotu”. Wszystko dzieje się wewnątrz kariery. Nie ma osobnego trybu ani wyzwań dziennych.

## Zadanie na mecz
- Trener klubu albo selekcjoner daje jedno z 11 zadań. Wybór zależy od pozycji, siły bramkarza i obrony rywala, derbów oraz tego, czy zaczynasz na ławce.
- Zadanie widać na plakacie meczu, trener przypomina je w przerwie, a wynik jest w raporcie.
- Udane: trener +2 (w kadrze selekcjoner +2). Trzecie z rzędu: drużyna +3. Nieudane: bez kary, tylko seria się kończy.
- To samo zadanie nie wraca w dwóch kolejnych meczach. Wyjątkiem jest zadanie dla rezerwowego.

## Wyzwanie sezonu
Do 35% sezonu w Klub → Cele leżą trzy koperty. Można przyjąć jedną.

| Kto | O co chodzi | Wygrana | Porażka |
|---|---|---|---|
| Kolega z drużyny | Więcej goli i asyst w lidze niż on. Po mocnym sezonie dajesz mu fory | Drużyna +7, morale +5 | Morale −5 |
| Gwiazda ligi | Więcej goli i asyst, a po mocnym sezonie dwa, trzy lub cztery razy więcej | Kibice +8, sponsorzy +5 | Kibice −3 |
| Siostra lub przyjaciel | Gole z daleka, z powietrza, regularność albo wysokie oceny | Rodzina lub przyjaciel +12, morale +6 | Bez kary |
| Trener | Miejsce w tabeli lepsze niż na papierze | Trener +10 i premia | Trener −3 |
| Trybuna | Gol lub asysta w wygranych derbach | Kibice +10 | Kibice −2 |

- Liczby rywala pochodzą z tej samej symulacji ligi, którą widać w tabeli strzelców.
- Cele rosną razem z Twoim poprzednim sezonem.
- Remis w pojedynku nic nie zmienia. Zmiana klubu kończy wyzwanie bez kary.

## Medale i tytuły
- 716 unikalnych progów, było 616. Nowe dotyczą między innymi stałych fragmentów, końcówek, goli z ławki, trofeów, dubletu, potrójnej korony i wyzwań.
- 12 medali jest ukrytych. Nazwa pokazuje się dopiero po zdobyciu.
- Gablota ma dziesięć szuflad: Mecz, Sezon, Kariera, Klub, Kadra, Umiejętności, Relacje, Styl życia, Fabuła i Ukryte.
- 15 tytułów pod nazwiskiem. Są tylko ozdobą i nie wzmacniają zawodnika.

## Sprawdzone
- `release43.test.mjs`, `release43-smoke.cjs` (390 i 320 px), pełny zestaw testów.
- Osiem sezonów trzech typów botów po sześć razy. Słaby wykonuje co ósme zadanie, dobry co czwarte, najlepszy prawie co drugie. Pojedynki najlepszego kończyły się wynikami takimi jak 64:62, 51:50 i 35:36.

## Czego nie wiem
- Trudność zadań i wyzwań oceniały boty, a nie ludzie.
