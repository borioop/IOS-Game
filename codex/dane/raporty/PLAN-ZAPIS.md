# Plan: zapis kariery bez limitu iCloud, bez utraty żadnej funkcji

## W skrócie

- **Problem nie leży w wielkości zapisu, tylko w tym, gdzie go trzymamy.** Kariery trafiają dziś do iCloud przez tzw. „schowek klucz–wartość” Apple. To miejsce na drobne ustawienia i Apple daje tam **1 MB na całą aplikację**, bez względu na to, ile miejsca gracz ma w iCloud. Gry menedżerskie, o których piszesz, zapisują kariery jako **pliki** w iCloud gracza. Tam limitem jest jego własne miejsce w iCloud (co najmniej 5 GB za darmo), a nie 1 MB.
- Jedna kariera po 20 sezonach zajmuje u nas około **0,3 MB**. To mało jak na grę z 85 ligami. Problem w tym, że trzy takie kariery razem prawie wypełniają ten 1 MB.
- **Zalecenie:**
  1. Przenieść zapis kariery z „schowka” do pliku w iCloud gracza. Sufit znika.
  2. Równolegle odchudzić zapis o 10–15% bez utraty funkcji, dla szybkości i zapasu.
  3. Dodać testy wielkości dla 10 i 20 sezonów przy każdym etapie lig.
- Od Ciebie potrzebne są **dwa kliknięcia na developer.apple.com** (opis niżej). Resztę zrobię sam.

## 1. Pomiary (dzisiejsza gra: 85 lig, 1465 klubów, 239 rozgrywek)

Trzy kariery grane przez bota, zapisywane w najcięższym momencie każdego sezonu. „xz” to kompresja LZMA, taka sama jak ta, którą stosuje iPhone przed wysłaniem do iCloud.

| Kariera | Sezon 1 | Sezon 5 | Sezon 10 | Sezon 20 |
|---|---|---|---|---|
| Brazylia, zostaje w klubie | 134 KB | 204 KB | 242 KB | 290 KB |
| Anglia, pnie się w górę | 135 KB | 202 KB | 242 KB | 301 KB |
| Polska, często zmienia klub | 157 KB | 199 KB | 242 KB | 301 KB |

**Limit iCloud dla trzech karier:** 960 000 bajtów.

| Stan | 3 kariery po 10 sezonach | 3 kariery po 20 sezonach |
|---|---|---|
| Dziś (etapy 1–3) | ok. 76% | **ok. 94%** |
| Po etapie 4 (Azja: +288 klubów, +19 lig) i etapie 5 (turnieje świata), szacunek | ok. 94% | **ok. 115%, nie mieści się** |

Obecny test sprawdza tylko 10. sezon, dlatego nie widział, że długie kariery już dziś dochodzą do ściany. Gdy miejsca brakuje, gra nie traci kariery na telefonie, ale **kopia w iCloud przestaje się odświeżać**.

### Co zajmuje miejsce (kariera „Anglia”, 20. sezon, 301 KB po kompresji)

| # | Część zapisu | KB (xz) | Rośnie z czasem? | Co to jest |
|---|---|---|---|---|
| 1 | Statystyki bieżącego sezonu wszystkich rozgrywek | 112 | nie, rośnie z liczbą lig | gole, asysty, oceny, „gwiazdy” i MVP każdego zawodnika w każdej z 239 rozgrywek |
| 2 | Księga zawodników | 70 | tak, ok. 3,5 KB na sezon | historia zawodników świata, potrzebna do rekordów, transferów i „Ludzi mojej kariery” |
| 3 | Dawne sezony | 29 | tak, ok. 1,5 KB na sezon | zwycięzcy, miejsca i najlepsi w każdej lidze w każdym roku |
| 4 | Lista rozgrywek bieżącego sezonu | 21 | nie | nazwy, zasady, kluby i etapy 239 lig i pucharów |
| 5 | Składy | 19 | trochę | kto gra w którym klubie |
| 6 | Mecze i terminarz | 15 | trochę | |
| 7 | Medale: lista zdobytych i lista powiadomień | 8 | trochę | te same nazwy zapisane dwa razy |
| 8 | Fabuła, kwoty transferów, archiwum, reszta | ok. 27 | mało | |

Statystyki są już zapisane prawie bez nadmiaru. Sprawdziłem inne kodowanie zer i nic nie dało, bo kompresja już sobie z nimi radzi. **Samym odchudzaniem nie zmieścimy etapów 4 i 5 w 1 MB.** To jest powód zmiany miejsca zapisu.

## 2. Odchudzanie bez utraty funkcji

| Zmiana | Oszczędność (20. sezon) | Ryzyko | Stare zapisy |
|---|---|---|---|
| Medale jako numery z katalogu, a nie pełne nazwy; lista powiadomień jako znaczniki przy medalach, a nie druga kopia nazw | ok. 6 KB | małe | przeliczane przy pierwszym otwarciu |
| Lista rozgrywek: nazwy, zasady i rodzaj brane z definicji lig (i tak są w grze); kluby ligi jako odwołanie do składu ligi; „kto jeszcze gra” tylko tam, gdzie różni się od składu | ok. 7 KB | małe; test porówna zapis przed i po, litera po literze | jak wyżej |
| Dawne sezony: miejsca klubów w ligach, w których gracz nigdy nie grał, zapisane zwięźlej (numery, nie pełne wpisy) | ok. 5 KB | małe | jak wyżej |
| Księga zawodników: bez zawodników, którzy zakończyli kariery, nie grali z graczem ani przeciw niemu i nie są na żadnej liście rekordów | ok. 15–25 KB | średnie; najpierw przegląd wszystkich ekranów, które czytają księgę | stare zostają, przycinanie od następnego lata |
| **Razem** | **ok. 30–45 KB na karierę (10–15%)** | | |

Nie proponuję zaokrąglania ocen, wycinania statystyk innych lig ani skracania historii. To byłaby utrata funkcji.

Cel po odchudzeniu: ok. 255–270 KB po 20 sezonach dziś i ok. 320 KB po etapach 4 i 5.

## 3. Nowe miejsce zapisu: plik w iCloud gracza

**Jak to będzie działać:**
- Karierę zapisujemy jako plik w ukrytym folderze gry w iCloud gracza. Tak zapisują swoje dane gry menedżerskie i aplikacje do dokumentów.
- W „schowku” zostaje tylko krótka karta kariery (imię, sezon, klub, data), po 1–2 KB na karierę.
- Limit przestaje być 1 MB na grę. Staje się nim miejsce w iCloud gracza: minimum 5 GB, a kariera zajmuje 0,3 MB.

**Co musisz kliknąć (ok. 3 minuty, raz):** na developer.apple.com → Certificates, Identifiers & Profiles:
1. **Identifiers → „+” → iCloud Containers → Continue**. Opis: `One Touch saves`, identyfikator: `iCloud.pl.borioop.Szatnia` → Register.
2. **Identifiers → App IDs → pl.borioop.Szatnia → iCloud** (jest już zaznaczone) **→ Configure/Edit → zaznacz `iCloud.pl.borioop.Szatnia` → Continue → Save**. Apple może ostrzec, że profile podpisu trzeba odnowić. Zrobię to sam przez klucz API, tak jak dotąd.

Tego nie da się zrobić kluczem API: Apple nie udostępnia w nim tworzenia kontenerów iCloud, tylko włączanie samej usługi iCloud, a ją już mamy.

**Co zmienię w grze:**
- Uprawnienia aplikacji: usługa „iCloud Documents” i identyfikator kontenera. Obecny „schowek” zostaje.
- Nowy `Cloud.swift`: zapis pliku z tą samą kompresją i odczyt, który w razie potrzeby najpierw ściąga plik z iCloud.
- **Przeniesienie starych kopii:** przy pierwszym uruchomieniu nowej wersji każda kariera z „schowka” trafia do pliku. Potwierdzam zgodność sumą kontrolną i dopiero wtedy usuwam ją ze „schowka”, zostawiając kartę. Nic nie ginie, nawet gdy przeniesienie przerwie brak sieci.
- **Dwa urządzenia naraz:** gdy iCloud ma dwie wersje pliku, wybieramy nowszą według tej samej zasady, którą gra stosuje już dziś (`cloud57`). Drugą wersję zamykamy.
- **Bez internetu:** plik zapisuje się lokalnie w folderze iCloud, a system wysyła go, gdy wróci sieć. Gracz nic nie zauważa.
- **Gracz ma wyłączony iCloud Drive:** gra działa jak dziś. Karta i kariera zostają w „schowku”, dopóki się mieszczą, a gra pokaże komunikat, że pełna kopia wymaga iCloud Drive.
- **Prywatność i App Store:** dane zostają w iCloud gracza, my ich nie zbieramy. Etykieta prywatności się nie zmienia, nowych zgód nie ma. To standardowy sposób zapisu i nie grozi odrzuceniem.
- **Alternatywa: CloudKit (baza w iCloud gracza).** Też liczy się do miejsca gracza, ale przed każdą zmianą struktury wymaga „wdrożenia schematu” w panelu CloudKit. To Twoje kliknięcie za każdym razem albo osobny token. Pliki są prostsze.

**Android:** Google pozwala na 3 MB na jeden zapis w Grach Google Play, a u nas każda kariera to osobny zapis. Po 20 sezonach zajmuje ok. 357 KB (12% limitu), po etapach 4 i 5 ok. 450 KB (ok. 15%). Na Androidzie problemu nie ma.

## 4. Kolejność

1. **Teraz, przed etapem 4:**
   - Ty: dwa kliknięcia opisane wyżej.
   - Ja: zapis w pliku iCloud z przeniesieniem starych kopii i testami; sprawdzenie na Twoim iPhonie w TestFlight.
   - Po tym sufit 1 MB przestaje obowiązywać.
2. **Razem z tym:** odchudzenie (medale, lista rozgrywek, dawne sezony), a potem, po przeglądzie ekranów, księga zawodników.
3. **Testy, które będą pilnować:**
   - Wielkość kariery po **10 i 20 sezonach** w trzech stylach gry, z osobnym progiem dla każdego etapu lig. Cel: ≤ 300 KB po 20 sezonach dziś i ≤ 350 KB po etapie 5.
   - Karty w „schowku” razem ≤ 10% z 1 MB.
   - Android ≤ 20% limitu Google.
   - Przeniesienie starej kopii ze „schowka” do pliku daje identyczną karierę, litera po literze.
   - Konflikt dwóch urządzeń i brak iCloud Drive: testy na podstawionej chmurze.

## Aneks techniczny

- **Pomiar:** `bot90.play` w kopii kodu z commita `e4b2572`, style `stay/climb/roam`, najcięższa próbka w sezonach 1/5/10/15/20 (co szósta chwila, jak w `lands96f.test.mjs`). Tekst z `write90`, kompresja `lzma preset 6`. Surowe dane: `$S/v96/zapis/snap-*.json`, `log-*.txt`. Stosunek xz/gzip wyniósł 0,84, zgodnie z założeniem 0,85 w teście.
- **Podział (xz, 20. sezon, en/pl):**

  | Część | KB |
  |---|---|
  | `parts.events` | 112 |
  | `parts.records` | 68–74 |
  | `parts.years` | 29 |
  | `core.world.events` | 21 (w tym `ids` 5,8, `alive` 3,2, `table` 2,3, `rule90` 1,4, `name` 1,0) |
  | `parts.rosters` | 19 |
  | `parts.matches` | 10–16 |
  | `saga40` | 5 |
  | `badgeBook` | 3,7 |
  | `badgeNotice` | 3,7 (te same nazwy co `badgeBook`) |
  | `fees88` | 3 |
  | `archive` | 3 |

  W `parts.events` największe są `rate` (36) i `goals` (19), a `g/a/star/man` mają po 8–14. Kodowanie rzadkie nie pomaga, bo LZMA już dobrze ściska zera.
- **Etap 4:** 288 klubów w 19 ligach (`$S/ligi/etap4/sklady2027.json`), czyli +19,7% klubów. Części proporcjonalne do świata (ok. 280 z 301 KB) rosną o ok. 20–25% razem z etapem 5.
- **Źródła (oficjalne):**
  - Apple, schowek klucz–wartość: „Your app can have no more than 1024 keys… The total amount of available storage space for all values is 1 megabyte.” https://developer.apple.com/documentation/foundation/nsubiquitouskeyvaluestore
  - Apple, CloudKit, baza prywatna: „Data in the private database counts toward the user's iCloud storage quota.” https://developer.apple.com/documentation/cloudkit/ckcontainer/privateclouddatabase
  - Apple, konfiguracja usług iCloud (schowek = 1 MB; iCloud Documents i CloudKit używają kontenerów): https://developer.apple.com/documentation/xcode/configuring-icloud-services
  - Apple, uprawnienie `com.apple.developer.icloud-services` (`CloudDocuments`/`CloudKit`): https://developer.apple.com/documentation/bundleresources/entitlements/com.apple.developer.icloud-services
  - Apple, `FileManager.url(forUbiquityContainerIdentifier:)` zwraca nil, gdy iCloud jest niedostępny; nie wywoływać na głównym wątku: https://developer.apple.com/documentation/foundation/filemanager/url(forubiquitycontaineridentifier:)
  - App Store Connect API: jest tylko `bundleIdCapabilities` (ICLOUD, `ICLOUD_VERSION`), brak zasobu kontenerów: https://developer.apple.com/documentation/appstoreconnectapi/bundle-id-capabilities
  - Google, zapisane gry: „each saved game file has a maximum size of 3 MB.” https://developer.android.com/games/pgs/savedgames
- **Zmiany w kodzie (do zrobienia):**
  - `ios/Szatnia.entitlements`: `com.apple.developer.icloud-container-identifiers`, `com.apple.developer.icloud-services=[CloudDocuments]`, `com.apple.developer.ubiquity-container-identifiers`.
  - `ios/Cloud.swift`: plik `<kontener>/Saves/<klucz>.otz` przez `NSFileCoordinator`; `NSMetadataQuery` i `startDownloadingUbiquitousItem` przy odczycie; `NSFileVersion` do rozstrzygania konfliktów; w schowku zostaje `head` oraz `drive:1`, rozmiar i suma.
  - `cloud57.mjs`: bez zmian w logice wyboru nowszej kopii; nowy stan „brak iCloud Drive”.
  - Profil podpisu: odnowiony przez API po kliknięciu 2.
