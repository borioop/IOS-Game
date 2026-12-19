# Szatnia na iPhonie i iPadzie

Projekt uruchamia lokalny plik `career.html` w systemowym WKWebView. Widok gry mieści się w bezpiecznym obszarze SwiftUI. Tło wypełnia cały ekran. Domyślna orientacja to pion. Aplikacja obsługuje też oba położenia poziome, a na iPadzie dodatkowo odwrócony pion. Projekt wymaga iOS 16.4 lub nowszego.

## Uruchomienie na Macu

1. Zainstaluj Xcode 16 lub nowszy z obsługą iOS i Node.js 22. Uruchom Xcode i zainstaluj symulator iOS.
2. W katalogu głównym repozytorium wykonaj poniższe polecenia. Po każdej zmianie kodu gry ponownie wygeneruj HTML przed kompilacją w Xcode.

   ```sh
   node build-career.mjs
   node --test ios/bridge.test.mjs
   test -s career.html
   open ios/Szatnia.xcodeproj
   ```

3. Wybierz schemat **Szatnia**, następnie symulator iPhone’a i **Product → Run**. Powtórz na iPadzie. Xcode kopiuje gotowy HTML z katalogu nadrzędnego przez **Copy Bundle Resources**. Nie przenoś samego katalogu `ios` bez tego pliku.
4. Na fizycznym urządzeniu włącz tryb deweloperski, podłącz je do Maca i zaakceptuj parowanie. Dodaj konto Apple w ustawieniach Xcode. W **Signing & Capabilities** wybierz swój zespół i dostępny identyfikator pakietu zamiast roboczego `pl.borioop.Szatnia`. Wybierz urządzenie jako cel i naciśnij ⌘R. Zachowaj identyfikator między kolejnymi testami tej samej kariery.

Alternatywnie zbuduj aplikację dla symulatora bez podpisu i sprawdź obecność zasobu.

```sh
xcodebuild -project ios/Szatnia.xcodeproj -scheme Szatnia \
  -configuration Debug -destination 'generic/platform=iOS Simulator' \
  -derivedDataPath ios/DerivedData CODE_SIGNING_ALLOWED=NO build
test -s ios/DerivedData/Build/Products/Debug-iphonesimulator/Szatnia.app/career.html
```

## Zapis i kontrola na urządzeniu

Kod gry korzysta z `window.szatniaStorage` w aplikacji i z `localStorage` w przeglądarce. Interfejs udostępnia `getItem`, `setItem` oraz `removeItem`. Prywatne wywołanie `prompt` trafia synchronicznie do delegata WebKit. Wbudowana ramka meczu korzysta z interfejsu dokumentu nadrzędnego. Swift atomowo zastępuje plik `Application Support/szatnia-v1.json` przy każdej modyfikacji. Operacja dotyczy jednego wywołania. Nie obejmuje transakcji złożonych z kilku wywołań. Usunięcie aplikacji może usunąć całą karierę. Zapis nie chroni przed przywróceniem starej kopii ani reinstalacją.

- W trybie samolotowym rozpocznij karierę i doprowadź do meczu. Obróć ekran i sprawdź, czy pola dotykowe pozostają dostępne przy wycięciu i wskaźniku Home.
- Po zakończonej akcji zamknij aplikację i uruchom ją ponownie. Porównaj stan meczu, wynik, nagrody i numer akcji. Powtórz podczas gestu i po wypłacie. Sprawdź również przejście w tło oraz wznowienie gry.
- W wersji Debug włącz inspektor WWW na urządzeniu i wybierz **Safari → Develop → urządzenie → career.html**. Sprawdź błędy konsoli, dostępność `window.szatniaStorage` oraz zapis i ponowny odczyt próbnego klucza po zamknięciu procesu.
- Do pomiarów wybierz **Product → Profile** na fizycznym iPhonie. W Instruments sprawdź start, czasy klatek i alokacje. Zbierz p95 czasu klatki w meczu i czasy od dotknięcia do reakcji obrazu oraz dźwięku. Porównaj z sekcją 34 specyfikacji. Test JS sprawdza jedynie protokół z atrapą delegata.

Kompilacja, podpis, działanie WKWebView, obsługa tła i budżet wydajności wymagają weryfikacji na platformach Apple. Przed dystrybucją trzeba też przygotować ikonę i materiały sklepu.
