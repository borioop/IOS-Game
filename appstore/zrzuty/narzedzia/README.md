# Jak powstają grafiki do sklepów

Grafiki to prawdziwe ekrany gry pocięte skośnymi liniami i jeden krótki napis. Nic nie jest domalowane.

1. Skopiuj ten folder poza projekt i wstaw obok niego zbudowaną grę (`ios/Web`) jako folder `gra`.
2. Zrób ujęcia: `ekrany.cjs`, `derby.cjs`, `mecz.cjs` (telefon), `ekrany-pad.cjs`, `mecz-pad.cjs` (iPad i składany telefon), `mecz-play.cjs` (Google Play), `szer-mecz.cjs`, `szer-plany.cjs` (szerokie). Trafiają do folderu `zrzuty`.
3. Złóż grafiki: `./run.sh zrob.cjs <język|all> [numer]`, z `PAD=1`, `DUO=1`, `PLAY=1` lub `PLAY=2` na początku dla innych rozmiarów. Banery i nagłówki robi `szerokie.cjs`.
4. Napisy leżą w `slowa/<język>.json` (polski i angielski w `zrob.cjs`), a układ każdego rozmiaru w `uklad`.

`lista.py` sprawdza rozmiary, `arkusze.py` składa arkusze do obejrzenia.
