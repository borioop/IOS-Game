# ONE TOUCH v70 i v71: ocena, profile i pełna wersja na Androida

## v70: ocena i społeczność
- Prośba o ocenę to okienko systemu po bardzo dobrym meczu, najwyżej trzy razy w roku i nigdy w pierwszych dniach. W Ustawieniach jest przycisk „Oceń grę”.
- Karta „Bądź z nami” prowadzi do profili na Instagramie, TikToku i X. Pokaże się, gdy w `names70` (`fans70.mjs`) staną ich nazwy. Za ocenę i obserwowanie nie ma nagrody: zakazują tego oba sklepy i regulaminy portali.

## v71: Android
Ta sama gra, ten sam kod meczu i kariery. Różni się tylko to, co daje telefon:

| Funkcja | iPhone | Android |
|---|---|---|
| Kopia kariery i drugie urządzenie | iCloud | Gry Google Play, zapisane gry |
| 44 osiągnięcia i 4 rankingi | Game Center | Gry Google Play |
| One Touch Pro i trzy paczki | StoreKit | Google Play |
| Podwójna wypłata, reklama między meczami, zgoda | AdMob | AdMob |
| Przypomnienia, widżet, prośba o ocenę, wibracje | tak | tak |
| Tablet, obrót ekranu | iPad | tablet i telefon składany |

- Android 8 i nowsze. Gra waży tyle samo co na iPhonie i działa bez internetu.
- Przycisk i gest „wstecz”: zamyka okno, wraca do szatni, a w meczu najpierw ostrzega. Mecz zostaje zapisany.
- Na słabszym telefonie boisko samo traci trochę ostrości, żeby nie gubić klatek (`pace71.mjs`). iPhone rysuje jak dotąd.
- Małe telefony i telefony składane mają dopasowaną szatnię: przycisk meczu niczego nie zasłania.
- Stary składnik WebView: gra prosi o jego aktualizację zamiast pokazać pusty ekran.
- Gra nie czyta identyfikatora reklamowego telefonu.

## Dopisek: Facebook
Karta „Bądź z nami” ma też Facebooka. Nazwy profili wpisuje się w `names70` (`fans70.mjs`), bez nazwy zadanie się nie pokazuje.

## Google Play
Opis, grafiki i narzędzia czekają w `android/` i `appstore/play`. Krok po kroku: `android/GOOGLE_PLAY.md`.

## Wersja 1.0 do App Store (72)

- Profile w grze i na stronie: Instagram `playonetouchgame`, TikTok `playonetouch`, X `playonetouch`. Facebook na razie bez profilu, więc jego zadanie się nie pokazuje.
- Numer wersji `1.0`, taki sam jak w App Store Connect. Reklamy prawdziwe.
