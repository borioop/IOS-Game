# Raport: limity w sklepie i premie za relacje (v96)

Oba punkty są wdrożone i zapisane w repozytorium. Nic nie poszło jeszcze do TestFlight – to wejdzie do paczki 96.

## Część 1. Sklep: do limitu dochodzi się dopiero po kupieniu wszystkiego

### Było / jest

„Było” liczone ze starych liczb na kartach: ile najtańszych rzeczy wystarczało do pełnego limitu.

| Korzyść | Limit (bez zmian) | Rzeczy, które ją dają | Było: limit po kupieniu | Jest: limit po kupieniu |
|---|---|---|---|---|
| Regeneracja po meczu | 16 | 92 | 6 najtańszych (7%) | wszystkich 92 |
| Atrakcyjność dla sponsorów | 30 | 59 | 24 (41%) | wszystkich 59 |
| Morale po wygranej | 8 | 18 | 8 (44%) | wszystkich 18 |
| Morale po porażce | 8 | 19 | 8 (42%) | wszystkich 19 |
| Kibice | 5 | 36 | 5 (14%) | wszystkich 36 |
| Drużyna | 4 | 20 | 4 (20%) | wszystkich 20 |
| Punkty z treningu | 15% | 21 | 15 (71%) | wszystkich 21 |

Jak to teraz działa:

- Każda rzecz ma swój udział w limicie, zależny od jej starej liczby. Droższe rzeczy dają więcej.
- Gra liczy dokładnie (w tysięcznych), ale na ekranie są tylko całe liczby. Nigdzie nie ma „+0,2”.
- Karta pokazuje „Masz / limit” i pasek „Droga do limitu”, więc od razu widać, ile jeszcze brakuje.
- Limity zostały takie same. Mecz nie zrobił się łatwiejszy ani trudniejszy – wydłużyła się tylko droga.

### Co zmieniła krytyczna recenzja planu

| Plan | Co było nie tak | Co zrobiłem |
|---|---|---|
| Jedna korzyść na półkę | Za ubogo: nieruchomości i pojazdy dają dziś po 4 różne rzeczy, zniknęłyby 3 z 4 | Każda korzyść ma własną drogę do limitu, rzeczy zachowują swoje korzyści |
| Waga według ceny | Pierwsze, tanie zakupy młodego gracza nie dawałyby nic | Waga według starej liczby na karcie; pierwsze zakupy nadal czuć |
| Stare kariery | Gracz z wieloma zakupami straciłby większość premii | Stara wartość zostaje jako dolna granica, dopóki zakupy jej nie przebiją |
| Ułamki | Regeneracja „+0,17” wyglądałaby źle | Reszta przechodzi na następny mecz, na ekranie zawsze całe liczby |

Bez zmian, zgodnie z ustaleniami: prezenty i efekty „od razu”, Dziedzictwo, sztab, zdjęcia, wysokość kart, sortowanie po cenie.

Do wiadomości: nowa kariera zbiera atrakcyjność dla sponsorów z rzeczy wolniej niż dotąd. To jest cel tej zmiany, ale warto to sprawdzić w grze.

## Część 2. Premie za relacje na 100

Premie „Od 70 pkt” za każdą osobę zostały bez zmian. Doszło sześć nowych.

### Było / jest

| Relacja | Było przy 100 | Jest: nazwa premii | Co daje |
|---|---|---|---|
| Trener | nic | Indywidualny plan | Punkty z treningu +10% |
| Drużyna | nic | Grają pod ciebie | Celność partnerów +3 pkt (mecze klubu) |
| Kibice | nic | Nazwisko na trybunach | Morale +3 po meczu u siebie |
| Sponsorzy | nic | Twarz marki | Wypłaty sponsorów +10% |
| Komplet bliskich (rodzina, Igor, partnerka) | nic | Dom za plecami | Energia +3 po każdym meczu |
| Komplet szatni (5 kolegów) | nic | Szatnia idzie za tobą | Jedna akcja więcej w meczu klubu |

Na ekranie:

- Relacje: każdy z czterech kafelków pokazuje swoją premię i napis „Premia aktywna” albo „Premia przy 100 pkt”.
- Życie: nad bliskimi i nad szatnią jest karta kompletu z paskiem na każdą osobę i licznikiem, np. „4 / 5”.
- Baner „Klub i dom / Relacje” ze średnią jest usunięty.

### Co zmieniła krytyczna recenzja planu

| Plan | Co wyszło w pomiarach | Co zrobiłem |
|---|---|---|
| Premia działa tylko przy równych 100 | Jedna porażka zdejmuje kibicom 3 pkt, sponsorom 6. Premie byłyby prawie martwe | Zdobywasz przy 100, trzymasz, dopóki nic nie spadnie poniżej 90 |
| Trener: dodatkowa akcja | Trener od 85 pkt już daje akcję – byłoby to samo dwa razy | Trener daje punkty z treningu, akcję daje komplet szatni |
| Sześć premii | Ryzyko dublowania premii „Od 70 pkt” | Sześć różnych korzyści, żadna nie powtarza premii od 70 pkt |
| Wypłata premii | Można by ją zdobyć i stracić w tym samym meczu | Liczy się stan przed meczem, premia jest wypłacana raz |

### Pomiary (bot, 30 karier po 3 sezony)

Ile czasu kariery premia jest w ręku:

| Premia | Słaby bot (ok. 50% wygranych) | Bot na poziomie dobrego gracza |
|---|---|---|
| Trener | 13% | 75% |
| Drużyna | 29% | 83% |
| Kibice | 26% | 82% |
| Sponsorzy | 1% | 39% |
| Komplet bliskich | 69% | 73% |
| Komplet szatni | 53% | 58% |

- Dobry gracz pierwszy raz dochodzi do 100 u trenera, drużyny i kibiców około 22.–27. meczu, u sponsorów około 62.
- Komplet bliskich: pierwszy raz około 37. meczu. Komplet szatni: około 43.; udaje się w 78 ze 120 sezonów.
- Przy równych 100 (stary plan) ten sam dobry gracz miałby premię trenera przez 44% czasu, a sponsorów przez 9%.

Drogi do 100 nie zmieniałem: obie są osiągalne w sezonie, a nie są darmowe.

### Co warto wiedzieć

- Sponsorzy to najtrudniejsza premia: porażka zdejmuje 6 pkt, wygrana daje 3.
- Partnerka liczy się do kompletu bliskich, gdy jest w życiu gracza. Nowy związek zaczyna od 22 pkt, więc komplet wypada, dopóki ona nie dojdzie do 100. Bot rzadko doprowadzał ją do 70 w trzy sezony. Jeśli w grze będzie to drażnić, mogę liczyć ją do kompletu dopiero od 70 pkt.
- Transfer zeruje komplet szatni – nowi koledzy, nowa praca.
- Stare kariery dostają od razu premie, na które zasługują. Nic innego się w nich nie zmienia.

## Sprawdzone

- Testy sklepu (6) i premii (5): zielone, tak samo testy tłumaczeń na 10 języków.
- Przeglądarka: telefon 320 i 390 px, iPad pionowo i poziomo; polski, angielski, niemiecki, turecki. Nic nie jest ucięte.
- Strona gry urosła o 7 tys. znaków (0,3%); podniosłem o tyle limit wagi w teście.
