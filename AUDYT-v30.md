# ONE TOUCH v30

Dominujący styl sprzed meczu decyduje o premii. Po spotkaniu styl może się zmienić. Zapis przechowuje liczbę faktycznie przyznanych premii. Przy limicie 100 nie przyznajemy pustej premii ani medalu. Starsza kariera zachowuje historię stylu i zbiera premie od aktualizacji.

| Styl | Warunek | Efekt | Poza meczem |
|---|---|---|---|
| Lider | Asysta lub 3 celne podania | Drużyna +2 | |
| Indywidualista | Gol przy minimum 2 strzałach | Morale +3 | |
| Profesjonalista | Ocena od 7,5 | Trener +2 | Argument 2 pkt |
| Showman | 2 udane dryblingi lub gol głową albo z woleja | Kibice +3 | Atrakcyjność +4 |
| Lojalny | Wygrana klubowa po 10 występach | Drużyna +3 | Argument 3 pkt |
| Buntownik | Gol lub asysta bez wygranej | Morale +4 | Argument 2 pkt |
| Ulubieniec trybun | Gol lub asysta z aktywnym sponsorem | Sponsorzy +2 | Atrakcyjność +7 |
| Pracoholik | 2 udane odbiory | Energia +3 | |

Po 1, 5 i 20 premiach każdego stylu gracz zdobywa medal. Łącznie 552 progi. Argumenty pojawiają się przy otwieraniu negocjacji. Zmiana stylu nie przerywa aktywnych umów sponsorskich.

## Weryfikacja

- `node --test` sprawdza m.in. limity, ponowne rozliczenie zapisu, karty negocjacyjne i dostęp do sponsorów.
- `node release30-smoke.cjs 320` oraz `node release30-smoke.cjs 390` sprawdzają profil i raport w Chromium.
- Do sprawdzenia na urządzeniu pozostają Safari, WKWebView, pamięć i opóźnienie dotyku. Potrzebne są też porównania częstotliwości nagród między pozycjami w wielosezonowych karierach.
