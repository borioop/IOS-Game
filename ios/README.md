# ONE TOUCH na iPhonie

Aplikacja pokazuje grę z folderu `ios/Web` w systemowym WKWebView. Strony, obrazy i dźwięki są osobnymi plikami. Swift podaje je przez własny adres `onetouch://game/`, bo strona otwarta wprost z dysku nie może czytać sąsiednich plików. Gra wypełnia cały ekran, a strony same omijają wycięcie i pasek Home przez `env(safe-area-inset-…)`. Podczas meczu ekran nie gaśnie, a gest od dołu trzeba powtórzyć, żeby wyjść z gry. Gra działa w pionie na iPhonie z iOS 16.4 lub nowszym. Na iPadzie uruchomi się w oknie iPhone’a.

## Bez Maca: TestFlight z przeglądarki

Zmiana pliku `ios/TESTFLIGHT` uruchamia `.github/workflows/testflight.yml`. Mac w chmurze GitHuba buduje grę, a Apple podpisuje ją przy wysyłce. Potrzebne są płatne konto Apple Developer i trzy sekrety w **Settings → Secrets and variables → Actions**:

| Nazwa | Co wkleić |
|---|---|
| `ASC_KEY_ID` | „Key ID” klucza z App Store Connect |
| `ASC_ISSUER_ID` | „Issuer ID” znad tabeli kluczy |
| `ASC_KEY` | cała treść pliku `.p8` |

Klucz zespołowy musi mieć rolę **Admin**, bo inny nie pozwala Apple podpisać paczki. `ios/testflight.mjs` sprawdza sekrety, rejestruje identyfikator `pl.borioop.Szatnia` i po polsku mówi, czego brakuje. Bez sekretów gra tylko się buduje, a niepodpisana paczka `Szatnia.zip` trafia do szkicu wydania (**Releases**, widoczne tylko dla właściciela).

Tę paczkę można podpisać i wysłać bez Maca i bez sekretów w GitHubie. Klucz zostaje wtedy na komputerze, który wysyła:

```sh
node ios/send.mjs <folder>        # podpis i wysyłka do TestFlight
node ios/send.mjs <folder> sign   # sam podpis, bez wysyłki
node ios/center.mjs <folder>      # osiągnięcia i rankingi Game Center
node ios/testers.mjs <folder>     # grupa testowa w TestFlight z właścicielem konta
node ios/testers.mjs <folder> <adres>  # znajomy; mail wychodzi po zatwierdzeniu wersji testowej przez Apple
node ios/store.mjs <folder>       # szkic strony w App Store: opisy i plakaty
```

W folderze muszą być `Szatnia.zip` i `key.json` z polami `id`, `issuer` i `file` (ścieżka do pliku `.p8`), a w systemie program `rcodesign`. Folder trzymaj poza repozytorium. `ios/center.mjs` można uruchamiać wiele razy: dopisuje tylko to, czego brakuje. Obrazki robi `python3 appstore/gamecenter/make.py`.

## Uruchomienie na Macu

1. Zainstaluj Xcode 27 lub nowszy z App Store i otwórz go raz, żeby dograł składniki iOS. Od kwietnia 2027 Apple przyjmuje do App Store tylko aplikacje zbudowane w tej wersji.
2. W Terminalu wklej:

   ```sh
   git clone --depth 1 -b claude/exciting-darwin-yw845j https://github.com/borioop/IOS-Game.git ~/Desktop/ONE-TOUCH && open ~/Desktop/ONE-TOUCH/ios/Szatnia.xcodeproj
   ```

   Folder `ios/Web` jest już w repozytorium, więc Node.js nie jest potrzebny. Po zmianie kodu gry zbuduj go ponownie w katalogu głównym poleceniem `node build-app.mjs`.
3. **Symulator:** u góry okna wybierz iPhone'a i naciśnij ⌘R.
4. **Prawdziwy iPhone:**
   - W **Xcode → Settings → Accounts** dodaj swoje konto Apple. Do prób wystarczy darmowe, a taka instalacja działa 7 dni.
   - Kliknij niebieską ikonę **Szatnia** po lewej, potem **Signing & Capabilities**, i w polu **Team** wybierz siebie. Jeśli identyfikator `pl.borioop.Szatnia` jest zajęty, dopisz coś na końcu. Nie zmieniaj go później, bo gra straci zapisy.
   - Podłącz telefon kablem i potwierdź zaufanie. Na iPhonie włącz **Ustawienia → Prywatność i ochrona → Tryb dewelopera**.
   - Wybierz telefon u góry okna i naciśnij ⌘R. Przy pierwszym razie zaufaj sobie w **Ustawienia → Ogólne → VPN i zarządzanie urządzeniem**.

Nowszą wersję pobierze:

   ```sh
   git -C ~/Desktop/ONE-TOUCH pull --rebase --autostash
   ```

## Kontrola bez Maca

Po każdej zmianie w katalogu `ios` GitHub buduje aplikację w Xcode 27 i 26 i uruchamia ją dwa razy w symulatorze (`.github/workflows/iphone.yml`). Skrypt `ios/check.js` sprawdza pełny ekran i wycięcie, zapis po ponownym uruchomieniu, otwiera mecz, mierzy klatki i odczytuje dźwięki. Wynik i zrzuty ekranu są w zakładce **Actions**. Symulator nie zastąpi telefonu: nie pokaże prawdziwej płynności, pamięci, baterii ani wibracji.

## Zapis i kontrola na urządzeniu

Kod gry korzysta z `window.szatniaStorage` w aplikacji i z `localStorage` w przeglądarce. Interfejs udostępnia `getItem`, `setItem` oraz `removeItem`. Prywatne wywołanie `prompt` trafia synchronicznie do delegata WebKit. Ramka meczu korzysta z interfejsu strony nadrzędnej. Każdy klucz ma własny plik w `Application Support/saves`, zastępowany atomowo, więc zapis akcji w meczu nie przepisuje karier. Kopię poprzedniego stanu kariery trzyma sama gra pod kluczem z końcówką `.bak`. Usunięcie aplikacji usuwa karierę.

- W trybie samolotowym rozpocznij karierę i doprowadź do meczu. Sprawdź, czy nic nie chowa się pod wycięciem i paskiem Home. Pociągnij strzałkę aż do dolnej krawędzi: gra ma zostać na ekranie.
- Po zakończonej akcji zamknij aplikację i uruchom ją ponownie. Porównaj stan meczu, wynik, nagrody i numer akcji. Powtórz podczas gestu i po wypłacie. Sprawdź również przejście w tło oraz wznowienie gry.
- W wersji Debug włącz inspektor WWW na urządzeniu i wybierz **Safari → Develop → urządzenie → index.html**. Sprawdź błędy konsoli, dostępność `window.szatniaStorage` oraz zapis i ponowny odczyt próbnego klucza po zamknięciu procesu.
- Do pomiarów wybierz **Product → Profile** na fizycznym iPhonie. W Instruments sprawdź start, czasy klatek i alokacje. Zbierz p95 czasu klatki w meczu i czasy od dotknięcia do reakcji obrazu oraz dźwięku. Porównaj z sekcją 34 specyfikacji. Test JS sprawdza jedynie protokół z atrapą delegata.

Podpis, płynność, pamięć, dźwięk, wibracje i praca w tle wymagają sprawdzenia na prawdziwym iPhonie.
