# ONE TOUCH v42: własny świat nazw

Opis gry mówi: „żadnych prawdziwych klubów, lig, rozgrywek, zawodników i marek”. Do v41 nazwy klubów tylko udawały wymyślone, a generator potrafił złożyć nazwisko prawdziwego piłkarza.

## Co się zmieniło
- **482 kluby mają nowe nazwy.** Zostało miasto, a przydomek jest własny i lokalny: Śmigło Świdnik, Koziołki Poznań, Barcelona Mosaico, München Isar, Napoli Vesuvio.
- **Rozgrywki:** Liga Elity, Puchar Kontynentu, Puchar Odkrywców i Dywizja Narodów. Ligi krajowe nazywają się tak samo w każdym kraju: Liga Polska 1, 2 i 3.
- **Nagrody:** Kryształowa Piłka i Kryształowy But.
- **Stadiony:** z danych zniknęły prawdziwe nazwy i sponsorzy. Pojemność została, a stadion nosi nazwę klubu.
- **Piłkarze:** nowe zestawy nazwisk dla sześciu krajów i reszty świata. Test łączy każde imię z każdym nazwiskiem i sprawdza, że żadna para nie jest na liście około 400 znanych piłkarzy.
- **Stare zapisy** przechodzą na nowe nazwy przy pierwszym otwarciu: historia meczów, trofea, nagrody i dziennik. Stare nazwy rozpoznajemy po skrócie, więc w pliku gry już ich nie ma.

## Co zostało bez zmian
- Miasta, państwa, siła drużyn, terminarz i awanse.
- Barwy klubów. Same kolory nie są nazwą ani znakiem, ale ostatnie słowo należy do prawnika.
- „Mistrzostwa świata” i „Mistrzostwa Europy” to opis turnieju, nie marka. To także powinien potwierdzić prawnik.

## Dla programisty
Kolejność klubów w `season26.mjs` to ich stały numer, więc nazwę można zmienić bez ruszania zapisów. Siła jest w `ratings31.mjs`, liczba miejsc w `venues.mjs`, przejście starych zapisów w `names42.mjs`. Nowe imię lub nazwisko sprawdza `release42.test.mjs`.

Lista znanych piłkarzy nie jest pełna. Zwykłe polskie nazwisko zawsze może trafić na kogoś z niższej ligi.
