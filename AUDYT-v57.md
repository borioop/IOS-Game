# ONE TOUCH v57 i v58: kariera, do której się wraca

## v57: usługi iPhone'a
- **iCloud.** Każda kariera i galeria trafiają na prywatne konto gracza. Nowszy zapis wchodzi sam tylko wtedy, gdy na tym urządzeniu nic by nie przepadło. Gdy grano na dwóch urządzeniach, gra pokazuje oba zapisy i pyta: ten, z iCloud albo oba.
- **Game Center.** 44 osiągnięcia (razem 1000 punktów) i 4 rankingi: gole w karierze, gole w sezonie, najdalszy gol, trofea. Wszystko liczy się ze zwykłej kariery.
- **Przypomnienia.** Tylko za zgodą. Najwyżej trzy po wyjściu z gry: dzień później wielki mecz albo zadanie dnia, po trzech dniach niezałatwiona sprawa, po dziesięciu jedno zaproszenie. Zawsze o 18:12, kasowane przy otwarciu gry.

## v58: zadanie dnia
- Jedno na dzień, robione w zwykłych meczach, na treningu albo w wolny wieczór. Nagroda to +2 do relacji albo +4 do morale.
- Trzy zadania w tygodniu to izotonik. Opuszczony dzień niczego nie zabiera, nie ma żadnej serii.
- Zadanie wynika z daty, więc samo otwarcie gry nie zmienia zapisu.
- Po co najmniej trzech dniach przerwy gra pokazuje, gdzie stanęła kariera.

## Wysyłka bez Maca
`ios/send.mjs` podpisuje grę zbudowaną przez GitHuba i wysyła ją do TestFlight. Klucz właściciela nie trafia do repozytorium ani do GitHuba.

## Jeszcze niesprawdzone
iCloud, Game Center i powiadomienia przetestowano na udawanym telefonie. Prawdziwe działanie pokaże dopiero TestFlight.
