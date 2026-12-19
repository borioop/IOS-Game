# Lot i kontakty piłki

Moduł `physics.mjs` nie zna wyniku meczu ani zamiaru gracza. Cel nie przyciąga piłki. `kick` ustala prędkość początkową, a `stepBall` aktualizuje stan w metrach i sekundach. Oś x biegnie w prawo, atak w stronę malejącego y, z jest wysokością środka piłki. Początek układu leży pośrodku linii bramkowej.

## Uderzenie

Kąt poziomy w radianach liczony od kierunku ataku ma znak dodatni w prawo. Moc p, umiejętność s, zmęczenie f i uniesienie l należą do [0,1]. Prędkość w m/s to (B + Gp)(0,8 + 0,2s)(1 − 0,24f). Składowa pionowa wynosi v sin α, pozioma v cos α. Parametry dobrano dla prototypu, nie pochodzą z pomiaru sprzętu sportowego.

| Kontakt | B | G | α w radianach |
| --- | ---: | ---: | --- |
| Strzał | 10 | 24 | 0,66l |
| Podanie | 4 | 20 | 0,8l |
| Prowadzenie | 3 | 5 | 0 |
| Główka | 8 | 14 | 0,6(l − 0,25) |

Główka zachowuje wysokość kontaktu powyżej 0,8 m. W izolowanym ćwiczeniu bez dośrodkowania przyjmuje 1,75 m. Rotacja boczna σ jest bezwymiarowa. Wartość gestu od −1 do 1 jest mnożona przez (0,6 + 0,4s), dla prowadzenia wynosi zero.

## Integracja

Euler półjawny aktualizuje najpierw prędkość. Krok dzieli się na równe części nie dłuższe niż 1/120 s i odpowiadające do 5 cm drogi przy prędkości początkowej. Dla prędkości względem powietrza u = (vx − wiatr, vy, vz) opór daje −0,012 |u| u. W locie dochodzi grawitacja 9,81 m/s² oraz uproszczony efekt Magnusa 0,32 σ (−uy, ux, 0). Rotacja zanika wykładniczo ze stałą 0,55/s. Na trawie współczynnik skrętu spada do 0,055, zanik rośnie do 3/s, opóźnienie toczenia wynosi 2,35 m/s². Kontakt z murawą zachowuje 91% prędkości poziomej i odbija 53% pionowej przy prędkości opadania ponad 1,25 m/s. Słabsze odbicia gasną.

## Rozstrzygnięcia

- Piłka ma promień 11 cm. Słupki i poprzeczka są kapsułami o promieniu 6 cm ustawionymi wokół światła 7,32 × 2,44 m. Korekta penetracji wypycha środek po normalnej, składowa normalna zmienia znak z mnożnikiem 0,72. Zdarzenie `post` obejmuje też poprzeczkę i pozwala kontynuować grę.
- `goal` pojawia się raz, gdy cała piłka przekroczy linię wewnątrz bramki. Dalsza integracja tłumi ruch na trzech rodzajach powierzchni siatki. Z tyłu przy y = −1,65 m piłka napina tłumioną sprężynę. Wizualizacja dodaje falę rozchodzącą się od miejsca kontaktu. Boki i dach odbijają 20% prędkości normalnej. Nie symulujemy włókien.
- `miss` oznacza przekroczenie linii poza światłem bramki lub wyjście z wycinka |x| ≤ 34,11 m, y ≤ 40 m. `stopped` wymaga kontaktu z podłożem i prędkości poniżej 0,04 m/s. Kontakty z ludźmi rozstrzyga warstwa rozgrywki.
- Model nie uwzględnia odkształcenia piłki ani rotacji wokół osi poziomej. Przy stycznych kontaktach z ramą wynik może zależeć od kroku. Przed rozgrywką rankingową należy ustalić jeden zegar symulacji i zweryfikować powtórki.

## Kalibracja

Przy 18 m, mocy 0,85, umiejętności 0,85, bez zmęczenia i wiatru, proste uderzenie z uniesieniem 0,25 przecina linię na wysokości ok. 0,90 m. Uniesienie 0,35 daje 2,09 m, a 0,40 przenosi piłkę nad poprzeczką. Przy uniesieniu 0,25 i pełnej dodatniej rotacji odchylenie wynosi ok. 1,64 m w prawo. Pomiary uzyskano przy 60 aktualizacjach/s bez zawodników. Regresje uruchamia polecenie `node --test physics.test.mjs`.

## Opadający strzał („spadający liść”)

Kontakt daleko pod środkiem piłki nie wyrzuca jej już stromo w górę. Powyżej ustawienia podbicia 0,35 kąt wybicia rośnie wolniej (współczynnik 0,55), więc maksymalny kąt strzału spada z ok. 38° do ok. 27°. Mocny strzał (moc powyżej 0,4) z podbiciem powyżej 0,3 dostaje parametr `dip` od 0 do 1. Po 0,16 s lotu piłka traci unoszenie: dodatkowe przyspieszenie w dół narasta płynnie przez 0,42 s do `dip` × 19 m/s². Piłka najpierw się wznosi, a potem gwałtownie opada. Z 22 m przy pełnym podbiciu szczyt lotu wynosi ok. 5 m zamiast kilkunastu. Odbicie od murawy kończy efekt.
