# ONE TOUCH v18 • Alpha do testów kariery

## Co przetestować

1. W szatni wybierz Graj mecz. Porównaj datę, gospodarza, miejsca ligowe, siłę, frekwencję i warunki z pierwszą minutą. Późniejszy wiatr i opady mogą się zmienić. Zdjęcia wybierane są z 16 scen. Mgła i mokra murawa korzystają z wariantów bazowych. Noc ma dodatkowe przyciemnienie. Daty są symulowane.
2. Po golu z rozgrywanej akcji dotknij powtórki, żeby ją pominąć. Powtórka obejmuje końcówkę lotu. Gole z samego komentarza nie mają nagrania.
3. Trening kosztuje 18 energii przy rozpoczęciu. Jedna sesja na kolejkę ligową obejmuje również okres pomiędzy meczami pucharowymi. Wynik 0/3 daje 0 punktów. Przerwanie sesji zużywa limit.
4. Styl życia, Pojazdy i Nieruchomości mają niezależne zakupy podstawowe i po osiem kolejnych poziomów. Poziomy wymagają poprzedniego zakupu i odpowiednio sezonów 1, 1, 2, 3, 5, 7, 10, 14. Licznik sumuje zakupy. Sklep pokazuje następny krok. Odrzutowiec kosztuje 5,5 mln zł. Nie każdy produkt ma już osobne zdjęcie. Cztery oferty sponsorów zmieniają marki na progach statusu 3 i 6. Podpisane umowy zachowują markę.
5. Przy przejęciu opaski sprawdź szatnię i role w klubie i kadrze. Nieudany odbiór nie losuje kartki. Dotychczasowe zawieszenia mogą obowiązywać.
6. Sprawdź historie pięciu ostatnich spotkań, nagłówki podsumowania i płatne decyzje. Dodano sześć płatnych sytuacji. Po części spotkań nie ma dylematu.

## Wyniki

158 testów Node przeszło. Chromium sprawdziło szerokości 320, 375, 393, 430, 768 i 1920 px. Przycisk gry mieścił się nad nawigacją. Test kalendarza potwierdził spotkanie polskiego trzecioligowca w krajowym pucharze. Wolny los może przesunąć pierwszy mecz. Puchar ligi pozostaje w Anglii. Nowy mundial obejmuje 48 ekip, 12 grup i 103 mecze bez meczu o brąz. Rozpoczęte starsze turnieje zachowują format.

Płaskie karne pod kątem 0,29 radiana, po 100 prób na ustawienie, dały 83 gole przy pełnej mocy i 70 przy mocy 70%. Przy trafionym kierunku było odpowiednio 23 i 10 goli na 40. To jeden scenariusz, nie średnia skuteczność graczy.

Trzy symulacje po 20 sezonów zakończyły się z OVR 44,6 / 50,4 / 64,4. Najlepszy bot wszedł do najwyższej ligi w wieku 18 lat. Salda pozostały nieujemne. Wyniki w balance.json używają wewnętrznych jednostek po 100 zł. Pole ad oznacza skumulowaną bazę wypłat, nie przychody reklamowe. Boty nie zastępują testów manualnych. Pensje i premie są modelem gry. Brakuje weryfikacji płac, wydatków u najbogatszych graczy i wpływu kumulacji regeneracji. Spadek cech zaczyna się po trzydziestce, koniec kariery następuje po sezonie w wieku 40 lat.

## Przed betą

- Dźwięki B strzału, podania i bloku są z wcześniejszego odsłuchu. Brak dostępu do generowania ElevenLabs. 29 promptów i skrypt eleven.py są gotowe. Nowe przyśpiewki, reakcje widowni, rękawice i aluminium wymagają nagrań oraz odsłuchu przed włączeniem.
- Do weryfikacji na iPhonie pozostają deszcz i drybling przy ruchu kamery, płynność powtórek, pamięć, audio po wznowieniu i bezpieczny zapis. Nie ma gwarancji przeniesienia lokalnego zapisu po zmianie adresu HTML.
- Siły części klubów skorygowano, pozostałe są modelowane. Nazwiska w nowych karierach korzystają z lokalnych pul sześciu krajów. Nazwy obiektów w grze pochodzą od drużyn. Frekwencja jest symulowana. Brakuje pojemności Scafati. Reguły awansów, kwalifikacji europejskich, losowań i przerw zimowych nadal wymagają osobnego opracowania dla federacji.
- Przed TestFlight konieczne są Mac z aktualnym Xcode, identyfikator aplikacji, zespół Apple Developer, podpis, test na urządzeniu, kontrola danych prywatności i szyfrowania oraz archiwum w App Store Connect. Projekt iOS pozostaje nieskompilowany. Kopia lokalna nie zastępuje iCloud. Należy sprawdzić migrację starszych slotów i odzyskanie po przerwanym zapisie.
- Otwarte pozostają pełna lokalizacja, dostępność, samouczek, Game Center, wyzwania, powiadomienia i decyzja o monetyzacji. Przed premierą potrzebny jest również przegląd oznaczeń marek we wszystkich starszych grafikach.
