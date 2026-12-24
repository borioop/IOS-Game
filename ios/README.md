# ONE TOUCH na iPhonie

Aplikacja pokazuje grę z folderu `ios/Web` w systemowym WKWebView. Strony, obrazy i dźwięki są osobnymi plikami. Swift podaje je przez własny adres `onetouch://game/`, bo strona otwarta wprost z dysku nie może czytać sąsiednich plików. Widok gry mieści się w bezpiecznym obszarze SwiftUI, a tło wypełnia cały ekran. Gra działa w pionie na iPhonie z iOS 16.4 lub nowszym. Na iPadzie uruchomi się w oknie iPhone’a.

## Uruchomienie na Macu

1. Zainstaluj Xcode 26 lub nowszy z symulatorem iOS. Apple przyjmuje do App Store tylko aplikacje zbudowane w tej wersji.
2. Otwórz `ios/Szatnia.xcodeproj`. Folder `ios/Web` jest już w repozytorium, więc Node.js nie jest potrzebny. Po zmianie kodu gry zbuduj go ponownie w katalogu głównym:

   ```sh
   node build-app.mjs
   ```

3. Wybierz schemat **Szatnia**, symulator iPhone’a i **Product → Run**.
4. Na fizycznym urządzeniu włącz tryb deweloperski, podłącz je do Maca i zaakceptuj parowanie. Dodaj konto Apple w ustawieniach Xcode. W **Signing & Capabilities** wybierz swój zespół i dostępny identyfikator pakietu zamiast roboczego `pl.borioop.Szatnia`. Wybierz urządzenie jako cel i naciśnij ⌘R. Zachowaj identyfikator między kolejnymi testami tej samej kariery.

## Kontrola bez Maca

Po każdej zmianie w katalogu `ios` GitHub buduje aplikację w Xcode 26 i uruchamia ją dwa razy w symulatorze (`.github/workflows/iphone.yml`). Skrypt `ios/check.js` sprawdza zapis po ponownym uruchomieniu, otwiera mecz, mierzy klatki i odczytuje dźwięki. Wynik i zrzuty ekranu są w zakładce **Actions**. Symulator nie zastąpi telefonu: nie pokaże prawdziwej płynności, pamięci, baterii ani wibracji.

## Zapis i kontrola na urządzeniu

Kod gry korzysta z `window.szatniaStorage` w aplikacji i z `localStorage` w przeglądarce. Interfejs udostępnia `getItem`, `setItem` oraz `removeItem`. Prywatne wywołanie `prompt` trafia synchronicznie do delegata WebKit. Ramka meczu korzysta z interfejsu strony nadrzędnej. Każdy klucz ma własny plik w `Application Support/saves`, zastępowany atomowo, więc zapis akcji w meczu nie przepisuje karier. Kopię poprzedniego stanu kariery trzyma sama gra pod kluczem z końcówką `.bak`. Usunięcie aplikacji usuwa karierę.

- W trybie samolotowym rozpocznij karierę i doprowadź do meczu. Obróć ekran i sprawdź, czy pola dotykowe pozostają dostępne przy wycięciu i wskaźniku Home.
- Po zakończonej akcji zamknij aplikację i uruchom ją ponownie. Porównaj stan meczu, wynik, nagrody i numer akcji. Powtórz podczas gestu i po wypłacie. Sprawdź również przejście w tło oraz wznowienie gry.
- W wersji Debug włącz inspektor WWW na urządzeniu i wybierz **Safari → Develop → urządzenie → index.html**. Sprawdź błędy konsoli, dostępność `window.szatniaStorage` oraz zapis i ponowny odczyt próbnego klucza po zamknięciu procesu.
- Do pomiarów wybierz **Product → Profile** na fizycznym iPhonie. W Instruments sprawdź start, czasy klatek i alokacje. Zbierz p95 czasu klatki w meczu i czasy od dotknięcia do reakcji obrazu oraz dźwięku. Porównaj z sekcją 34 specyfikacji. Test JS sprawdza jedynie protokół z atrapą delegata.

Podpis, płynność, pamięć, dźwięk, wibracje i praca w tle wymagają sprawdzenia na prawdziwym iPhonie.
