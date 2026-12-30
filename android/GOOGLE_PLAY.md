# One-Touch w Google Play, krok po kroku

Kto co robi: **TY** to rzeczy, które Google każe zrobić właścicielowi konta w przeglądarce. **JA** to rzeczy, które robi program z tego folderu, gdy dostanie klucz z kroku 4.

Najdłużej trwa krok 8. Nowe konto osobiste musi mieć **12 testerów przez 14 dni bez przerwy**, zanim Google w ogóle pozwoli wydać grę ([zasady Google](https://support.google.com/googleplay/android-developer/answer/14151465?hl=en)). Dlatego konto i lista testerów są pierwsze. Test wewnętrzny z kroku 5 do tych 14 dni się nie liczy, liczy się dopiero test zamknięty.

## 1. Konto (TY) · gotowe, Google zatwierdził je 28 grudnia 2026

1. Wejdź na https://play.google.com/console i zaloguj się kontem Google, którego używasz do AdMob.
2. Wybierz konto **osobiste** (Personal). Konto firmowe wymaga zarejestrowanej firmy i numeru D-U-N-S.
3. Nazwa dewelopera, którą widzą gracze: **Twoje imię i nazwisko, dokładnie tak jak w App Store**, żeby w obu sklepach było to samo. Na stronie „Informacje o Tobie”: strona internetowa `https://one-touch-game.pl`, inne konta Google → **Nie**, jeśli żadne inne nie otwierało Play Console. Kontakt dla graczy: `contact@one-touch-game.pl`. Strona: `https://one-touch-game.pl`.
4. Aplikacje: jedna, gra, z zakupami i reklamami. Zapłać 25 USD (raz na zawsze) i potwierdź tożsamość dokumentem.
5. Google sprawdza też, czy masz dostęp do **prawdziwego telefonu z Androidem 10 lub nowszym**: instalujesz na nim aplikację Google Play Console, logujesz się i dotykasz „Zweryfikuj” ([opis](https://support.google.com/googleplay/android-developer/answer/14316361?hl=en)). Telefon może być pożyczony. Emulator się nie liczy. Nie masz telefonu z Androidem? Wystarczy pożyczyć go na kilka minut. Premiery na iPhonie to nie wstrzymuje.
6. Zajrzyj do **Informacje o koncie → strona dewelopera** i sprawdź, które dane będą publiczne. Przy grze z zakupami Google może w Unii pokazać pełny adres. Zasady właśnie się zmieniają, więc liczy się to, co pokaże ten ekran.
7. **Zadeklaruj status przedsiębiorcy**: przedsiębiorca, tak samo jak w App Store. Numer telefonu da się potwierdzić dopiero po sprawdzeniu dokumentu i telefonu z Androidem.

## 2. Płatności (TY)

**Ustawienia → Profil płatności**: utwórz profil sprzedawcy i podaj **polskie konto w złotych** (IBAN od `PL`). Konta w euro z IBAN-em od `LT` Google przy polskim profilu nie przyjmuje, inaczej niż Apple. W Revolucie numer jest w szczegółach konta w złotych. Kod SWIFT też musi być polski: jego piąta i szósta litera to kraj, więc `REVOLT21` (`LT`, Litwa) nie przejdzie nawet z polskim numerem. [Zasada Google](https://support.google.com/adsense/answer/6025222?hl=en). Najpewniejsze jest zwykłe konto w polskim banku. Bez tego nie da się dodać zakupów. Przy okazji zapisz się do programu z niższą prowizją, jeśli Play Console go zaproponuje.

Publiczny profil sprzedawcy, gdy nie ma się firmy:

| Pole | Odpowiedź |
|---|---|
| Użyj informacji prawnych o firmie | nie zaznaczać |
| Imię i nazwisko, adres | swoje, razem z numerem mieszkania |
| Numer telefonu | puste, pole jest opcjonalne |
| Nazwa firmy | swoje imię i nazwisko, tak jak nazwa dewelopera |
| Witryna | `https://one-touch-game.pl` |
| Co sprzedaje Twoja firma | gry, a jeśli nie ma takiej opcji: oprogramowanie albo towary cyfrowe |
| Adres e-mail obsługi klienta | `contact@one-touch-game.pl` |
| Nazwa na wyciągu z karty | `ONE TOUCH` |

Przy zakupach w grze Google [pokazuje graczom pełny adres](https://support.google.com/googleplay/android-developer/answer/13634081?hl=en) z profilu płatności. [Status przedsiębiorcy](https://support.google.com/googleplay/android-developer/answer/17594752?hl=en) trzeba zadeklarować do 1 lutego 2027.

## 3. Aplikacja (TY)

**Utwórz aplikację**:

| Pole | Odpowiedź |
|---|---|
| Nazwa | One-Touch: Football Career |
| Nazwa pakietu (jeśli formularz o nią pyta) | `pl.borioop.onetouch`, co do litery. [Nie da się jej potem zmienić](https://support.google.com/googleplay/android-developer/answer/9859152?hl=en) |
| Język domyślny | English (United States) |
| Aplikacja czy gra | Gra |
| Bezpłatna czy płatna | Bezpłatna |
| Oświadczenia | zaznacz wszystkie |

## 4. Klucz dla mnie (TY)

1. Wejdź na https://console.cloud.google.com, u góry **Nowy projekt**, nazwa `One Touch`.
2. Otwórz kolejno trzy strony i na każdej kliknij **Włącz** (u góry musi być wybrany projekt `One Touch`): [Google Play Android Developer API](https://console.cloud.google.com/apis/library/androidpublisher.googleapis.com), [Google Play Game Services Publishing API](https://console.cloud.google.com/apis/library/gamesconfiguration.googleapis.com), [Google Play Game Services](https://console.cloud.google.com/apis/library/games.googleapis.com). Karta płatnicza nie jest potrzebna.
3. **IAM i administracja → Konta usługi → Utwórz konto usługi**, nazwa `wydawca`, dalej, gotowe.
4. Kliknij utworzone konto → **Klucze → Dodaj klucz → Utwórz nowy klucz → JSON**. Pobierze się plik. Gdyby Google odmówił, bo tworzenie kluczy jest wyłączone, zrób zrzut ekranu i napisz do mnie.
5. Skopiuj adres konta usługi (kończy się na `gserviceaccount.com`).
6. Play Console → **Użytkownicy i uprawnienia → Zaproś nowych użytkowników**, wklej ten adres, dodaj aplikację One-Touch i zaznacz wszystkie uprawnienia aplikacji. Zaproś.
7. Wyślij mi pobrany plik w rozmowie, tak jak wcześniej klucz Apple. Nie wysyłaj go nikomu innemu.

## 5. Gra, strona i zakupy

**Pierwszą paczkę wgrywasz TY**, bo dopiero z niej Google poznaje identyfikator `pl.borioop.onetouch` i zaczyna wpuszczać program:

1. Play Console → **Testuj i publikuj → Test wewnętrzny → Utwórz nową wersję**.
2. Przy pytaniu o podpisywanie zostaw domyślne podpisywanie przez Google.
3. Przeciągnij plik `one-touch.aab`, który dostałeś ode mnie. **Dalej → Zapisz i opublikuj**.
4. W zakładce **Testerzy** wpisz adres na opinie `contact@one-touch-game.pl` i dodaj **tylko swój adres Google**, telefon z Androidem nie jest do tego potrzebny. **Znajomych tu nie dodawaj:** kto dołączy do testu wewnętrznego, [nie może być w teście zamkniętym](https://support.google.com/googleplay/android-developer/answer/9845334?hl=en), a tylko zamknięty liczy się do 12 osób i 14 dni.

Resztę robię JA:

```bash
bash android/sign.sh <folder z kluczem> <rozpakowany android.zip> <folder na wynik>
node android/play.mjs <folder z google.json> send <folder na wynik>/one-touch.aab internal
node android/play.mjs <folder z google.json> page
node android/play.mjs <folder z google.json> goods
node android/play.mjs <folder z google.json> safety
node android/play.mjs <folder z google.json> closed 8701
```

Pierwsza linia podpisuje grę, druga ją wysyła, trzecia wstawia teksty w 12 językach (`android/page.mjs`) i grafiki w dziesięciu językach (`appstore/play`), czwarta tworzy One Touch Pro i trzy paczki z cenami jak w App Store, piąta wysyła formularz „Bezpieczeństwo danych”, a szósta robi z wgranej już paczki szkic testu zamkniętego. Paczkę buduje `.github/workflows/android.yml` i po udanych testach na emulatorach odkłada ją jako `android.zip` w szkicu wydania, którego nikt poza właścicielem nie widzi. Dopóki aplikacja jest nowa, Google przyjmuje od programu tylko szkic wersji, więc ostatni przycisk publikacji naciskasz TY.

Numer wersji (`versionCode` w `app/build.gradle.kts`) musi być wyższy przy każdej wysyłce. Pierwsza wysyłka: 8701, z 210 reprezentacjami do wyboru. 29 grudnia 2026 w teście zamkniętym: 8801, ta sama gra co paczka 88 w App Store, razem z poprawionymi opisami strony. Tego samego dnia wysłana: 8803, z Grami Google Play (osiągnięcia, rankingi, kopia kariery na koncie Google) i zapisem, który nie gubi meczów rozegranych bez internetu ani na telefonie bez wolnego miejsca. Następna: 9101, ta sama gra co paczka 91 na iPhone'a: nowe postacie i powtórki, Holandia i Szkocja, mniejszy zapis kariery; razem z nią idą nowe grafiki strony (`play.mjs page`). Numer 8804 ma jej odpowiednik do sklepu, z prawdziwymi reklamami. Następna wysyłka: od 8805.

## 6. Pytania o zawartość (TY)

Play Console → **Zasady i programy → Zawartość aplikacji**.

| Pytanie | Odpowiedź |
|---|---|
| Polityka prywatności | https://one-touch-game.pl/en/privacy/ |
| Dostęp do aplikacji | Wszystkie funkcje dostępne bez logowania |
| Reklamy | Tak |
| Grupa docelowa | 13–15, 16–17, 18 i więcej. Nie zaznaczać młodszych |
| Czy gra może przyciągać dzieci | Nie |
| Aplikacja z wiadomościami, zdrowotna, finansowa, rządowa | Nie |
| Identyfikator reklamowy | **Nie**. Gra zrezygnowała z niego w `AndroidManifest.xml` |

**Ocena treści** (ankieta IARC, kategoria: Gra):

| Temat | Odpowiedź |
|---|---|
| Przemoc, strach, treści seksualne, wulgaryzmy | Nie |
| Alkohol, tytoń, narkotyki | Nie |
| Hazard, symulowany hazard, losowe skrzynki | Nie |
| Gracze rozmawiają ze sobą albo wymieniają treści | Nie |
| Udostępnianie lokalizacji innym | Nie |
| Zakupy cyfrowe | Tak |
| Codzienne zadania lub nagrody (jeśli zapyta) | Tak: „Zadanie dnia”. Za opuszczony dzień nie ma żadnej kary |
| Oferty ograniczone czasem, płatne losowe przedmioty | Nie |

Znaczek wieku, który widzą gracze, wynika z tej ankiety, a nie z grupy docelowej. W Europie skala to 3, 7, 12, 16 i 18, więc nie ma tam 9. Od czerwca 2026 [codzienne zadania mogą dać PEGI 7](https://pegi.info/news/pegi-expands-age-rating-criteria-interactive-risk-categories). Grupa docelowa mówi tylko, dla kogo robimy grę. Zaznaczenie 9–12 lat włącza [zasady dla rodzin](https://support.google.com/googleplay/android-developer/answer/9893335?hl=en): pytanie o wiek na starcie i reklamy dla dzieci bez personalizacji, a tego gra dziś nie ma.

**Bezpieczeństwo danych** (wysyła program, `android/safety.mjs`; Google sprawdza odpowiedzi od razu). Gra niczego nie zbiera sama. Wpisujemy to, co robią zestawy Google: [reklamy](https://developers.google.com/admob/android/privacy/play-data-disclosure) i [Gry Google Play](https://developer.android.com/games/pgs/data-collection). Przed kolejną wysyłką porównaj z tymi stronami, bo Google je zmienia.

- Czy aplikacja zbiera lub udostępnia dane: **Tak**. Szyfrowane podczas przesyłania: **Tak**. Zakładanie konta w aplikacji: **Nie**. Dane można usunąć na żądanie: **Nie** (nie mamy serwera ani kopii danych).

| Rodzaj danych | Zbierane | Udostępniane | Czy konieczne | Cel |
|---|---|---|---|---|
| Lokalizacja → Przybliżona (z adresu IP) | tak | tak | tak | Reklamy, Analityka, Zapobieganie oszustwom |
| Aktywność w aplikacji → Interakcje | tak | tak | tak | Reklamy, Analityka, Zapobieganie oszustwom |
| Informacje o działaniu → Dzienniki awarii, Diagnostyka | tak | tak | tak | Reklamy, Analityka, Zapobieganie oszustwom |
| Identyfikatory urządzenia lub inne | tak | tak | tak | Reklamy, Analityka, Zapobieganie oszustwom |
| Dane osobowe → Identyfikatory użytkownika (gracz w Grach Google Play) | tak | nie | opcjonalne | Działanie aplikacji |
| Aktywność w aplikacji → Inne działania (osiągnięcia, wyniki, zapis kariery) | tak | nie | opcjonalne | Działanie aplikacji |

Kategoria w sklepie: **Gra → Sportowe**. Te odpowiedzi to moja propozycja, podpisuje się pod nimi właściciel konta.

## 7. Gry Google Play i reklamy

**Gry Google Play** (osiągnięcia, rankingi, zapis w chmurze). Play Console → gra → **Zwiększaj liczbę użytkowników → Usługi gier Play → Konfiguracja i zarządzanie → Konfiguracja**:

1. TY: **Utwórz nowy projekt w usługach gier Play** → projekt w chmurze `One Touch` z kroku 4 → niebieski przycisk na dole. Zrobione 29 grudnia 2026, numer projektu gry: `495935370044`. Druga opcja, istniejący projekt usług gier, ma pustą listę.
2. TY: skonfiguruj ekran zgody (typ zewnętrzny, nazwa One-Touch, adres `contact@one-touch-game.pl`), zakresy `games` i `games_lite`, potem opublikuj go od razu. Zakres Dysku nie jest potrzebny. Bez logo: z logo Google wymaga weryfikacji. Przycisk „Opublikuj aplikację” jest szary, dopóki w **Elementach marki** nie ma strony głównej (`https://one-touch-game.pl/en/`), polityki prywatności (`https://one-touch-game.pl/en/privacy/`) i autoryzowanej domeny `one-touch-game.pl`. Zrobione 29 grudnia 2026, stan: w wersji produkcyjnej.
3. TY: dodaj dane logowania **Android** z nowym klientem OAuth: pakiet `pl.borioop.onetouch`, SHA-1 klucza, którym Google podpisuje grę: `67:51:7E:09:A1:EE:83:7C:C9:88:56:00:16:57:D1:F2:E8:73:26:73` (odczytany z pliku 8801 od Google, zgodny z odciskiem SHA-256 z ich serwera). Drugi klucz, przesyłania, jest potrzebny tylko do gry instalowanej poza sklepem. Zrobione 29 grudnia 2026.
4. TY: edytuj właściwości → włącz **Zapisane gry** (Google włącza je do 24 godzin) i dodaj wszystkie języki gry: pl-PL, es-ES, es-419, pt-BR, de-DE, fr-FR, it-IT, nl-NL, tr-TR, id. Bez nich Google odrzuca nazwy rankingów i osiągnięć (sprawdzone: „The locale pl-PL … is not supported”). Na tym samym ekranie: nazwa, opis po angielsku, kategoria Sportowe, ikona 512×512 i grafika 1024×500 (te same co na stronie gry); bez nich projektu nie da się opublikować. Zapisane gry i te pola: zrobione 29 grudnia 2026. Firebase i Recall niepotrzebne.
5. TY: osiągnięcia → import → plik ZIP ode mnie → zapisz jako wersję roboczą. Zrobione 29 grudnia 2026: 44 osiągnięcia, 1000 punktów, 11 języków, wszystkie z obrazkiem (sprawdzone na serwerze Google).
6. JA: `node android/games.mjs link <folder> <numer projektu>` dodaje cztery rankingi i wpisuje numery do gry. Potem nowa wersja gry. Zrobione 29 grudnia 2026, wersja 8803 (dla wszystkich: 8804).
7. TY: **Konfiguracja → Sprawdź i opublikuj**. Zrobione 29 grudnia 2026: 44 osiągnięcia i 4 rankingi opublikowane (sprawdzone na serwerze Google), więc testerów nie trzeba osobno dopisywać. Każda późniejsza zmiana osiągnięć wymaga ponownej publikacji.
8. Do sprawdzenia na prawdziwym telefonie: logowanie, osiągnięcie po meczu i kariera przeniesiona na drugi telefon.

Źródła: https://developer.android.com/games/pgs/console/setup i https://developer.android.com/games/pgs/console/enable-features

**AdMob** (https://apps.admob.com):

1. TY: **Aplikacje → Dodaj aplikację → Android → jeszcze nie w sklepie**, nazwa One-Touch.
2. TY: dwie jednostki: **Z nagrodą** (nazwa `Podwojna wyplata`) i **Pełnoekranowa** (nazwa `Miedzy meczami`).
3. TY: wyślij mi zrzut z trzema numerami: aplikacji (z `~`) i obu jednostek (z `/`). JA wpisuję je do `codes.properties`.
4. TY: **Prywatność i wyświetlanie wiadomości** → wiadomość o zgodzie dla Europy → dodaj do niej aplikację na Androida i opublikuj.

Kroki 1–4 zrobione 28 grudnia 2026 (wiadomość o zgodzie według właściciela opublikowana także dla Androida; samo okienko zgody jeszcze niesprawdzone w grze, zrobić to przed premierą na `one-touch-store.aab`). Każda budowa daje teraz dwa pliki: `one-touch.aab` dla testerów (reklamy próbne) i `one-touch-store.aab` dla wszystkich (prawdziwe reklamy, numer wyższy o 1). Nie dawaj testerom drugiego: klikanie znajomych w prawdziwe reklamy może kosztować konto AdMob. Po premierze w AdMob: aplikacja na Androida → **Dodaj sklep**. Plik `app-ads.txt` na stronie jest wspólny z iPhone'em i już działa.

### Prowizja 15%

**Zrobione 29 grudnia 2026:** grupa kont utworzona, bez innych kont, opłata 15% aktywna. Profil płatności i konto bankowe też są zweryfikowane. Poniżej zostaje opis na przyszłość.

Google bierze 15% od pierwszego miliona dolarów rocznie, ale trzeba się zapisać: **Zarządzaj kontem → Szczegóły konta → Powiązane konta dewelopera → Utwórz grupę kont** (nazwa dewelopera, bez innych kont), a potem na tej samej stronie zapis do opłaty 15% i zgoda na warunki. Potrzebny jest profil płatności. Od 30 czerwca 2026 w Europie, Wielkiej Brytanii i USA składa się na to 10% opłaty za usługę i 5% za płatność. Źródła: https://support.google.com/googleplay/android-developer/answer/10627869 i https://support.google.com/googleplay/android-developer/answer/16954621

## 8. Test zamknięty, 14 dni (TY)

1. **Testuj i publikuj → Test zamknięty**, ścieżka Alpha, kraje: wszystkie.
2. **Testerzy → Utwórz listę e-mailową**: co najmniej 12 osób z telefonem z Androidem, lepiej 15–20, bo ktoś zawsze wypadnie. Potrzebny jest adres ich konta Google. Muszą to być prawdziwe osoby, które naprawdę grają. Google patrzy, czy testerzy używają gry, i potrafi odmówić, gdy test był tylko na papierze, więc kilka kont założonych przez jedną osobę to za duże ryzyko.
3. **Zanim ktokolwiek zagra (zrobione 28 grudnia 2026, lista „Znajomi” zaznaczona):** domek u góry po lewej → po prawej **Zarządzaj kontem** → **Testowanie licencji**, zaznaczona lista testerów. Nowe adresy dopisuje się już tylko do tej listy. [Według Google](https://support.google.com/googleplay/android-developer/answer/6062777?hl=en): Zarządzaj kontem → ustawienia aplikacji Play → ustawienia zarabiania → Testowanie licencji. Właściciel konta jest takim testerem zawsze. Bez tego zakupy w wersji testowej kosztują testerów [prawdziwe pieniądze](https://developer.android.com/google/play/billing/test/setup).
4. **Test jest otwarty od 28 grudnia 2026, 14:54** (Test zamknięty - Alpha: „Dostępna dla wybranych testerów”). Wyślij im link z karty **Testerzy**: `https://play.google.com/apps/testing/pl.borioop.onetouch`. Każda osoba klika „Zostań testerem”, instaluje grę z Google Play i zostaje zapisana przez 14 dni bez przerwy. Kto wypisze się i wróci, liczy swoje 14 dni od nowa. W dniu wniosku nadal musi być zapisanych co najmniej 12 osób.
   Gotowa wiadomość do wklejenia:

   > Cześć! Robię grę piłkarską One Touch i szukam osób z telefonem z Androidem, które pograją w nią przed premierą. Podaj mi adres Google, którego używasz w Google Play. Potem dostaniesz link: klikasz „Zostań testerem”, pobierasz grę i zostawiasz ją na telefonie przez dwa tygodnie. Reklamy i zakupy są próbne, nic nie kosztują. Każda uwaga pomaga!

5. Niech grają naprawdę i piszą uwagi. Google pyta potem, co zgłosili i co poprawiliśmy.
6. Po 14 dniach na pulpicie pojawi się **Poproś o dostęp do wersji produkcyjnej**. Odpowiedzi przygotuję z ich uwag.

## 9. Premiera razem z App Store

1. JA: wersja z prawdziwymi reklamami na ścieżkę `production`.
2. TY: **Przegląd publikowania → Zarządzane publikowanie: włączone**, potem wyślij do sprawdzenia. Gra czeka gotowa, aż naciśniesz przycisk. W App Store Connect wybierz ręczne wydanie. Dzięki temu oba sklepy startują tego samego dnia.
3. JA: na stronie one-touch-game.pl włączam oba przyciski sklepów (`live` w `appstore/strona/build.mjs`).

## Klucz przesyłania

Paczki podpisuje klucz `upload`. **Nie ma go w repozytorium**, właściciel dostał go w osobnym pliku. Gdyby zginął, Play Console → Integralność aplikacji → **Poproś o zresetowanie klucza przesyłania**. Gry w sklepie to nie psuje, bo tam podpisuje ją Google.
