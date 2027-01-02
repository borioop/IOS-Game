# Grafiki trofeów (paczka 96)

Dziś kilka trofeów dzieli to samo zdjęcie (na przykład wszystkie puchary kraju mają ten sam puchar, a wszystkie superpuchary tę samą misę). Każde trofeum z tej listy ma już w grze **własną nazwę pliku**. Dopóki pliku nie ma, gra pokazuje dotychczasowe wspólne zdjęcie, więc nic się nie psuje. Gdy wrzucisz plik, gra sama zacznie go używać po następnej budowie.

## Jak ma wyglądać zdjęcie

- Kwadrat **384 × 384**, format WEBP (może być większy kwadrat w PNG lub JPG, przytnę i zmniejszę).
- Styl jak obecne trofea (`assets/t52-*.webp`): jedno trofeum na środku, **na czarnym kamiennym cokole**, ciemnogranatowe tło, punktowe światło z góry, odbicie w ciemnej, lśniącej podłodze.
- Trofeum zajmuje mniej więcej środkowe 60% wysokości, z wolnym miejscem dookoła (gra przycina brzegi w kółko i w kwadrat).
- Bez napisów, logo, flag, herbów i kopii prawdziwych pucharów. Kształt ma być nasz, nie podobny do znanego trofeum.
- Nazwa pliku z tabeli, na przykład `t52-puchar-kraju-polska.webp` (bez przedrostka „w-”, tak jak w Twoich ośmiu gotowych plikach).

## Już gotowe (8 plików w `grafiki-trofea/`)

| Plik | Trofeum |
|---|---|
| `t52-superpuchar-elity.webp` | Superpuchar Elity |
| `t52-superpuchar-poludnia.webp` | Superpuchar Południa |
| `t52-wielki-puchar-poludnia.webp` | Wielki Puchar Południa |
| `t52-wielki-puchar-polnocy.webp` | Wielki Puchar Północy |
| `t52-puchar-dwoch-oceanow.webp` | Puchar Dwóch Oceanów |
| `t52-superpuchar-kraju.webp` | wspólne zdjęcie superpucharów krajowych, dopóki kraj nie ma własnego |
| `t52-gwiezdna-wieza.webp` | Letni Puchar Dwóch Lig (USA i Meksyk) — podłączone w v96 |
| `t52-zloty-kielich.webp` | Puchar Kanady — przypisane, trofeum dojdzie razem z pucharem Kanady |

Tych plików nie trzeba robić ponownie. Nazwy w tabelach poniżej są do nich dopasowane.

## Gdzie je dać

Do folderu `grafiki-trofea/` w tym repozytorium albo do rozmowy.

## Styl do wklejenia w generator

Wklej opis z tabeli, a po nim:

```text
Photorealistic studio photo of a single football trophy standing on a black stone plinth, centered, dark navy blue background, soft spotlight from above, glossy dark floor reflection, no text, no logo, no flag, square 1:1
```

## Puchary kraju (23)

| Trofeum w grze | Plik | Co ma przedstawiać | Opis do generatora | Dziś pokazuje |
|---|---|---|---|---|
| Puchar kraju · Polska | `t52-puchar-kraju-polska.webp` | Puchar kraju: białe i czerwone złoto, smukły kielich z orlim skrzydłem jako uchwytem | National cup trophy: slender white-gold chalice with one eagle-wing handle, red enamel ring | `t52-puchar` |
| Puchar kraju · Anglia | `t52-puchar-kraju-anglia.webp` | Puchar kraju: wysoki srebrny puchar ze spiralnym uchem i różą z kutego srebra na szczycie | National cup trophy: tall silver cup with one spiral handle and a forged silver rose on top | `t52-puchar` |
| Puchar kraju · Hiszpania | `t52-puchar-kraju-hiszpania.webp` | Puchar kraju: złoty puchar z szeroką czaszą i falującymi uszami jak wachlarz | National cup trophy: gold wide-bowl cup with fan-shaped wavy handles | `t52-puchar` |
| Puchar kraju · Włochy | `t52-puchar-kraju-wlochy.webp` | Puchar kraju: srebrna gwiazda z trzema łukami na marmurowej kolumnie | National cup trophy: silver three-arched star on a white marble column | `t52-puchar` |
| Puchar kraju · Niemcy | `t52-puchar-kraju-niemcy.webp` | Puchar kraju: ciężki srebrny kielich z grubymi pierścieniami i czarną podstawą | National cup trophy: heavy silver goblet with thick stacked rings, black base | `t52-puchar` |
| Puchar kraju · Francja | `t52-puchar-kraju-francja.webp` | Puchar kraju: smukła srebrna wieża z liliami z kutego metalu | National cup trophy: slender silver spire with forged lily ornaments | `t52-puchar` |
| Puchar kraju · Holandia | `t52-puchar-kraju-holandia.webp` | Puchar kraju: miedziany puchar w kształcie tulipana | National cup trophy: copper tulip-shaped cup | `t52-puchar` |
| Puchar kraju · Szkocja | `t52-puchar-kraju-szkocja.webp` | Puchar kraju: stary srebrny puchar z oplotem z ostów | National cup trophy: antique silver cup wrapped in forged thistles | `t52-puchar` |
| Puchar kraju · Turcja | `t52-puchar-kraju-turcja.webp` | Puchar kraju: złoty kielich z półksiężycowymi uszami | National cup trophy: gold goblet with crescent-shaped handles | `t52-puchar` |
| Puchar kraju · Portugalia | `t52-puchar-kraju-portugalia.webp` | Puchar kraju: puchar z brązu z motywem żagla i liny | National cup trophy: bronze cup with sail and rope motif | `t52-puchar` |
| Puchar kraju · Belgia | `t52-puchar-kraju-belgia.webp` | Puchar kraju: trzy splecione srebrne wstęgi tworzące czaszę | National cup trophy: three braided silver ribbons forming a bowl | `t52-puchar` |
| Puchar kraju · Austria | `t52-puchar-kraju-austria.webp` | Puchar kraju: srebrny puchar z górskimi szczytami na pokrywie | National cup trophy: silver cup with mountain peaks on the lid | `t52-puchar` |
| Puchar kraju · Szwajcaria | `t52-puchar-kraju-szwajcaria.webp` | Puchar kraju: kanciasty stalowy puchar z krzyżowym wycięciem | National cup trophy: angular steel cup with a cross-shaped cutout | `t52-puchar` |
| Puchar kraju · Dania | `t52-puchar-kraju-dania.webp` | Puchar kraju: srebrna czasza na trzech łabędzich szyjach | National cup trophy: silver bowl on three swan-neck legs | `t52-puchar` |
| Puchar kraju · Szwecja | `t52-puchar-kraju-szwecja.webp` | Puchar kraju: niebiesko-złota kryształowa czara | National cup trophy: blue-tinted crystal bowl with gold rim | `t52-puchar` |
| Puchar kraju · Norwegia | `t52-puchar-kraju-norwegia.webp` | Puchar kraju: srebrny puchar z motywem fal i fiordu | National cup trophy: silver cup with wave and fjord relief | `t52-puchar` |
| Puchar kraju · Rumunia | `t52-puchar-kraju-rumunia.webp` | Puchar kraju: złoty puchar z rzeźbionym dębowym liściem | National cup trophy: gold cup with carved oak leaves | `t52-puchar` |
| Puchar kraju · Irlandia | `t52-puchar-kraju-irlandia.webp` | Puchar kraju: srebrny puchar z trójlistną koniczyną na uszach | National cup trophy: silver cup with three-leaf clover handles | `t52-puchar` |
| Puchar kraju · Brazylia | `t52-puchar-kraju-brazylia.webp` | Puchar kraju: złoty puchar z tropikalnymi liśćmi i zielonym kamieniem | National cup trophy: gold cup with tropical leaves and a green gemstone | `t52-puchar` |
| Puchar kraju · Argentyna | `t52-puchar-kraju-argentyna.webp` | Puchar kraju: srebrny puchar z promieniami słońca na czaszy | National cup trophy: silver cup with sun rays engraved on the bowl | `t52-puchar` |
| Puchar kraju · USA | `t52-puchar-kraju-usa.webp` | Puchar kraju: wysoki stalowy puchar z gwiazdą na szczycie | National cup trophy: tall brushed-steel cup topped with a star | `t52-puchar` |
| Puchar kraju · Kolumbia | `t52-puchar-kraju-kolumbia.webp` | Puchar kraju: złoty puchar w stylu dawnego złotnictwa, z filigranem | National cup trophy: gold cup in ancient goldsmith style with filigree | `t52-puchar` |
| Puchar kraju · Chile | `t52-puchar-kraju-chile.webp` | Puchar kraju: miedziany puchar z górskim grzbietem na podstawie | National cup trophy: copper cup with a mountain ridge base | `t52-puchar` |

## Puchary ligi (4)

| Trofeum w grze | Plik | Co ma przedstawiać | Opis do generatora | Dziś pokazuje |
|---|---|---|---|---|
| Puchar ligi · Anglia | `t52-puchar-ligi-anglia.webp` | Puchar ligi (mniejszy, niski, szeroka misa): wysoki srebrny puchar ze spiralnym uchem i różą z kutego srebra na szczycie | Low wide league cup bowl, tall silver cup with one spiral handle and a forged silver rose on top | `t52-misa` |
| Puchar ligi · Szkocja | `t52-puchar-ligi-szkocja.webp` | Puchar ligi (mniejszy, niski, szeroka misa): stary srebrny puchar z oplotem z ostów | Low wide league cup bowl, antique silver cup wrapped in forged thistles | `t52-misa` |
| Puchar ligi · Portugalia | `t52-puchar-ligi-portugalia.webp` | Puchar ligi (mniejszy, niski, szeroka misa): puchar z brązu z motywem żagla i liny | Low wide league cup bowl, bronze cup with sail and rope motif | `t52-misa` |
| Puchar ligi · Chile | `t52-puchar-ligi-chile.webp` | Puchar ligi (mniejszy, niski, szeroka misa): miedziany puchar z górskim grzbietem na podstawie | Low wide league cup bowl, copper cup with a mountain ridge base | `t52-misa` |

## Superpuchary (14)

| Trofeum w grze | Plik | Co ma przedstawiać | Opis do generatora | Dziś pokazuje |
|---|---|---|---|---|
| Superpuchar Elity | `t52-superpuchar-elity.webp` | Superpuchar Elity: dwie złote tarcze stykające się krawędziami, gwiazda pośrodku | Two gold discs touching edge to edge with a star between them | `t52-misa` |
| Superpuchar · Polska | `t52-superpuchar-polska.webp` | Superpuchar (płaska tarcza lub niska plakieta na stojaku): białe i czerwone złoto, smukły kielich z orlim skrzydłem jako uchwytem | Flat plate trophy on a stand, slender white-gold chalice with one eagle-wing handle, red enamel ring | `t52-misa` |
| Superpuchar · Anglia | `t52-superpuchar-anglia.webp` | Superpuchar (płaska tarcza lub niska plakieta na stojaku): wysoki srebrny puchar ze spiralnym uchem i różą z kutego srebra na szczycie | Flat plate trophy on a stand, tall silver cup with one spiral handle and a forged silver rose on top | `t52-misa` |
| Superpuchar · Niemcy | `t52-superpuchar-niemcy.webp` | Superpuchar (płaska tarcza lub niska plakieta na stojaku): ciężki srebrny kielich z grubymi pierścieniami i czarną podstawą | Flat plate trophy on a stand, heavy silver goblet with thick stacked rings, black base | `t52-misa` |
| Superpuchar · Hiszpania | `t52-superpuchar-hiszpania.webp` | Superpuchar (płaska tarcza lub niska plakieta na stojaku): złoty puchar z szeroką czaszą i falującymi uszami jak wachlarz | Flat plate trophy on a stand, gold wide-bowl cup with fan-shaped wavy handles | `t52-misa` |
| Superpuchar · Włochy | `t52-superpuchar-wlochy.webp` | Superpuchar (płaska tarcza lub niska plakieta na stojaku): srebrna gwiazda z trzema łukami na marmurowej kolumnie | Flat plate trophy on a stand, silver three-arched star on a white marble column | `t52-misa` |
| Superpuchar · Francja | `t52-superpuchar-francja.webp` | Superpuchar (płaska tarcza lub niska plakieta na stojaku): smukła srebrna wieża z liliami z kutego metalu | Flat plate trophy on a stand, slender silver spire with forged lily ornaments | `t52-misa` |
| Superpuchar · Holandia | `t52-superpuchar-holandia.webp` | Superpuchar (płaska tarcza lub niska plakieta na stojaku): miedziany puchar w kształcie tulipana | Flat plate trophy on a stand, copper tulip-shaped cup | `t52-misa` |
| Superpuchar · Turcja | `t52-superpuchar-turcja.webp` | Superpuchar (płaska tarcza lub niska plakieta na stojaku): złoty kielich z półksiężycowymi uszami | Flat plate trophy on a stand, gold goblet with crescent-shaped handles | `t52-misa` |
| Superpuchar · Portugalia | `t52-superpuchar-portugalia.webp` | Superpuchar (płaska tarcza lub niska plakieta na stojaku): puchar z brązu z motywem żagla i liny | Flat plate trophy on a stand, bronze cup with sail and rope motif | `t52-misa` |
| Superpuchar · Belgia | `t52-superpuchar-belgia.webp` | Superpuchar (płaska tarcza lub niska plakieta na stojaku): trzy splecione srebrne wstęgi tworzące czaszę | Flat plate trophy on a stand, three braided silver ribbons forming a bowl | `t52-misa` |
| Superpuchar · Rumunia | `t52-superpuchar-rumunia.webp` | Superpuchar (płaska tarcza lub niska plakieta na stojaku): złoty puchar z rzeźbionym dębowym liściem | Flat plate trophy on a stand, gold cup with carved oak leaves | `t52-misa` |
| Superpuchar Południa · Ameryka Południowa | `t52-superpuchar-poludnia.webp` | Superpuchar Południa: srebrny krąg z południowym krzyżem z gwiazd | Silver ring holding a southern-cross of small stars | `t52-misa` |
| Superpuchar · Irlandia | `t52-superpuchar-irlandia.webp` | Superpuchar (płaska tarcza lub niska plakieta na stojaku): srebrny puchar z trójlistną koniczyną na uszach | Flat plate trophy on a stand, silver cup with three-leaf clover handles | `t52-misa` |

## Puchary obu Ameryk (3)

| Trofeum w grze | Plik | Co ma przedstawiać | Opis do generatora | Dziś pokazuje |
|---|---|---|---|---|
| Wielki Puchar Południa · Ameryka Południowa | `t52-wielki-puchar-poludnia.webp` | Wielki Puchar Południa: wysoki srebrny puchar z figurką piłkarza na szczycie i drewnianym cokołem | Tall silver cup with a small footballer figure on top, dark wooden plinth | `t52-kolumna` |
| Puchar Dwóch Oceanów · Ameryka Południowa | `t52-puchar-dwoch-oceanow.webp` | Puchar Dwóch Oceanów: dwie zachodzące na siebie fale z brązu i srebra | Two overlapping waves, one bronze one silver | `t52-zagle` |
| Wielki Puchar Północy · Ameryka Północna | `t52-wielki-puchar-polnocy.webp` | Wielki Puchar Północy: stalowa iglica z pierścieniem jak kompas | Steel spire pierced by a compass ring | `t52-kolumna` |

Razem: **44** zdjęcia, z czego 5 już jest (plus 3 pliki wyżej). Zostaje **39**. Nowe trofea z tego etapu (letni puchar USA i Meksyku, puchar Kanady, mistrzostwa stanowe Brazylii i inne) dopiszę na końcu pracy.

## Stan po v96 (podłączenie)

Wszystkie 47 zdjęć z tego folderu są w grze (assets/, iOS i Android przez budowanie). Gra pokazuje zdjęcie trofeum po jego nazwie; gdy zdjęcia nie ma, zostaje wspólny obraz.

- `t52-gwiezdna-wieza.webp` → letni puchar USA/Kanady–Meksyku (przypisane przez właściciela; podłączone w v96).
- `t52-zloty-kielich.webp` → Puchar Kanady (jw.).
- `t52-superpuchar-kraju.webp` → zapasowe dla superpucharu kraju bez własnego zdjęcia.

### Nowe trofea obu Ameryk — jeszcze bez zdjęć (do przygotowania)

- Mistrzostwa stanowe Brazylii — 7 stanów w grze (tabela niżej, brak zdjęć: gra pokazuje `t52-puchar`).

| Trofeum w grze | Plik | Co ma przedstawiać | Opis do generatora | Dziś pokazuje |
|---|---|---|---|---|
| Mistrzostwa stanowe · São Paulo | `t52-stanowe-sao-paulo.webp` | Mistrzostwa stanowe: smukły srebrny puchar z motywem: gałązka kawy | Slim silver cup on a dark base, engraved with a stylised coffee branch | `t52-puchar` |
| Mistrzostwa stanowe · Rio de Janeiro | `t52-stanowe-rio-de-janeiro.webp` | Mistrzostwa stanowe: smukły srebrny puchar z motywem: wzgórze jak Głowa Cukru | Slim silver cup on a dark base, engraved with a sugar-loaf hill | `t52-puchar` |
| Mistrzostwa stanowe · Minas Gerais | `t52-stanowe-minas-gerais.webp` | Mistrzostwa stanowe: smukły srebrny puchar z motywem: trójkąt górskiego grzbietu | Slim silver cup on a dark base, engraved with a triangle of a mountain ridge | `t52-puchar` |
| Mistrzostwa stanowe · Paraná | `t52-stanowe-parana.webp` | Mistrzostwa stanowe: smukły srebrny puchar z motywem: araukaria | Slim silver cup on a dark base, engraved with a araucaria pine | `t52-puchar` |
| Mistrzostwa stanowe · Santa Catarina | `t52-stanowe-santa-catarina.webp` | Mistrzostwa stanowe: smukły srebrny puchar z motywem: żaglówka | Slim silver cup on a dark base, engraved with a sailing boat | `t52-puchar` |
| Mistrzostwa stanowe · Goiás | `t52-stanowe-goias.webp` | Mistrzostwa stanowe: smukły srebrny puchar z motywem: słońce jak słonecznik | Slim silver cup on a dark base, engraved with a sunflower-like sun | `t52-puchar` |
| Mistrzostwa stanowe · Paraíba | `t52-stanowe-paraiba.webp` | Mistrzostwa stanowe: smukły srebrny puchar z motywem: kwiat kaktusa | Slim silver cup on a dark base, engraved with a cactus flower | `t52-puchar` |

- Krajowe superpuchary Brazylii, Argentyny, Meksyku, Kolumbii i Chile (dziś zapasowe `superpuchar-kraju`).
- Eliminacje pucharów Południa (jeśli mają mieć osobne trofeum — raczej nie).
