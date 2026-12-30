// v93: new brands arrive every season. Each row: name, photo, how attractive the player has
// to be, pay and the season it comes in. A brand keeps its offer for eight seasons, a signed
// contract runs to its end. The places 0 to 7 of a save belong to the first eight brands of
// shop.mjs, these follow from 8 on, so new ones may only be added at the end.
export const sponsors93=[
  ['Latawiec • zabawki','s-latawiec',43,1.5,2],
  ['Koszyk • markety','s-koszyk',47,1.6,2],
  ['Muszla • lody','s-muszla',51,1.7,2],
  ['Sowa • książki','s-sowa',48,1.65,3],
  ['Szprycha • rowery','s-szprycha',52,1.75,3],
  ['Listek • herbata','s-listek',56,1.85,3],
  ['Szept • słuchawki','s-szept',53,1.8,4],
  ['Igła • koszulki','s-igla',57,1.9,4],
  ['Kładka • aplikacje','s-kladka',61,2,4],
  ['Grzebień • fryzjerzy','s-grzebien',58,1.95,5],
  ['Kasztan • kawa','s-kasztan',62,2.05,5],
  ['Paproć • kosmetyki naturalne','s-paproc',66,2.15,5],
  ['Bocian • kurierzy','s-bocian',63,2.1,6],
  ['Płomyk • grille','s-plomyk',67,2.2,6],
  ['Soczewka • aparaty','s-soczewka',71,2.3,6],
  ['Kotwica • rejsy','s-kotwica',68,2.25,7],
  ['Szron • lodówki','s-szron',72,2.35,7],
  ['Zmierzch • okulary','s-zmierzch',76,2.45,7],
  ['Most • telefonia','s-most',73,2.4,8],
  ['Cegła • budownictwo','s-cegla',77,2.5,8],
  ['Drzemka • materace','s-drzemka',81,2.6,8],
  ['Skarbonka • bank','s-skarbonka',78,2.55,9],
  ['Parasol • ubezpieczenia','s-parasol',82,2.65,9],
  ['Klucz • hotele','s-klucz',86,2.75,9],
  ['Kamerton • sprzęt muzyczny','s-kamerton',83,2.7,10],
  ['Smok • filmy','s-smok',87,2.8,10],
  ['Grom • motocykle','s-grom',91,2.9,10],
  ['Wiatrak • zielona energia','s-wiatrak',88,2.85,11],
  ['Aksamit • garnitury','s-aksamit',92,2.95,11],
  ['Kometa • telewizja','s-kometa',96,3.05,11],
  ['Bursztyn • perfumy','s-bursztyn',93,3,12],
  ['Labirynt • komputery','s-labirynt',97,3.1,12],
  ['Turbina • silniki','s-turbina',98,3.15,13],
  ['Marmur • nieruchomości','s-marmur',102,3.25,13],
  ['Żagiel • jachty','s-zagiel',103,3.3,14],
  ['Impuls • auta elektryczne','s-impuls',107,3.4,14],
  ['Zorza • roboty','s-zorza',108,3.45,15],
  ['Albatros • linie lotnicze','s-albatros',112,3.55,15],
  ['Grawitacja • loty w kosmos','s-grawitacja',113,3.6,16],
  ['Pawilon • galerie sztuki','s-pawilon',117,3.7,16]
]
export const stay93=8
export const first93=8
export const goals93=[
  ['Gole',4,r=>r.goals||0],
  ['Asysty',3,r=>r.assists||0],
  ['Zwycięstwa',4,r=>Number(r.score[0]>r.score[1])],
  ['Celne podania',25,r=>r.completedPasses||0],
  ['Wygrane pojedynki',5,r=>r.wonDuels||0],
  ['Oceny od 7,0',5,r=>Number(r.rating>=7)],
  ['Celne strzały',12,r=>r.onTarget||0],
  ['Gole i asysty',6,r=>(r.goals||0)+(r.assists||0)],
  ['Oceny od 8,5',2,r=>Number(r.rating>=8.5)]
]
export const season93=i=>i<first93?1:sponsors93[i-first93][4]
// Brands that opened this season and have no contract yet.
export const newDeals93=c=>c.world&&c.season>1?sponsors93.filter((b,j)=>b[4]===c.season&&!c.shop?.deals?.[first93+j]).map(b=>b[0]):[]
