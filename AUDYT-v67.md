# ONE TOUCH v67: dawny strzał, wspólny z podaniem, i gra dla całego świata

## Strzał i podanie
- **Strzał wrócił do wersji sprzed v66.** Porównanie 7518 uderzeń ze starą grą nie pokazało żadnej różnicy.
- **Podanie używa dokładnie tego samego strzału**: ta sama strzałka, siła, rotacja i opadający liść.
- Podcinka leży niżej niż opadający liść: tylko na samym spodzie piłki, na środku. Pokazuje ją zielony łuk z napisem „PODCINKA” pod piłką.

## Szatnia i Profil
- Trzy wskaźniki: **Szczęście** (średnia relacji w klubie i w domu), **Skład** (od pierwszej minuty, ławka, trybuny, kapitan) i **Styl życia**. Dotknięcie prowadzi do miejsca, w którym można to poprawić.
- Napój stoi obok paska energii.
- Rekordy w Profilu są przed medalami.

## Rynek międzynarodowy
- Nowa gra zawsze startuje po angielsku. Kariera zaczęta wcześniej po polsku zostaje po polsku. Polski wybiera się jednym dotknięciem na pierwszym ekranie albo w Ustawieniach.
- Kraj akademii i reprezentacja podpowiadają się z kraju ustawionego w telefonie. Waluta to euro, funt albo dolar zależnie od kraju, a po wybraniu polskiego złoty. Gracz może je zmienić.
- Strona one-touch-game.pl otwiera się po angielsku, polska wersja jest pod `/pl/`.
- Szkic w App Store obejmuje 173 kraje. Bez Chin i Wietnamu, bo tam gra potrzebuje najpierw lokalnej licencji.
- Oficjalna nazwa w App Store: **One-Touch: Football Career**, w obu językach. Pod ikoną w telefonie: **One-Touch**. Logo i nazwa w grze bez zmian.

## Reklama między meczami
- Od drugiego sezonu, raz na pięć rozegranych meczów, po wyjściu z raportu. One Touch Pro ją usuwa.
- Reklama wczytuje się, gdy gracz czyta raport. Jeśli nie zdąży albo nie ma internetu, gra idzie dalej bez czekania.
- Kto właśnie obejrzał reklamę za podwójną wypłatę, ma jeszcze jeden mecz spokoju.
- W wersji do sklepu potrzebny jest nowy kod AdMob (jednostka pełnoekranowa). Do tego czasu testerzy widzą reklamę próbną, a w sklepie nie byłoby jej wcale.

## Sprawdzenie
`release67.test.mjs` pilnuje lotu piłki, podcinki i wskaźników, `release46.test.mjs` liczenia meczów do reklamy, a `break67-smoke.cjs` przechodzi pierwszy ekran w pięciu językach telefonu i całą reklamę między meczami.

Przeszło 557 z 557 testów automatycznych i 69 z 69 prób w przeglądarce (osiem po poprawce waluty i powtórzeniu). Symulator iPhone'a i iPada przeszedł na v66.
W TestFlight jest wersja 0.67.0 (67.23.1).
