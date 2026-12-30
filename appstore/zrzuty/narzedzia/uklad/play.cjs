// Google Play, 9:16. The stage under the words is 440 x 602 points of the game (the phone picture has 440 x 756), so every
// picture has the pieces of the phone picture in a lower crop. Its own captures come from rozmiary-play.sh: shorter screens of the
// match (02, 03, 04), the career at the full width of the app, 510 points (07, 08, 10), the man of 10 on a wider clip.
// Only two languages need an entry of their own: de a smaller label in 04, pl a shorter question in 10.
const APP=440/510,ST=602,y=v=>+(v/ST).toFixed(4) // y: points of the stage from the edge of the words -> its place, 0-1
module.exports={
 // the ball whole, the man from his hair to the words on his shirt
 '01':{czesci:[{at:[220,564],to:[.5,y(136)],k:1.005,nad:y(275)},{at:[220,392],to:[.506,y(305)],k:1.62,pod:y(275)}],nazwy:[{to:[.8,y(232)]}]},
 // the arrow with the ring, the ball with its two words, the goal with the keeper: each whole
 '02':{czesci:[{at:[220,747],to:[.5,y(200)],nad:y(200)},{at:[220,302],to:[.5,y(317.5)],pod:y(200),nad:y(435)},{at:[220,286],to:[.5,1],pod:y(435)}],nazwy:[{to:[.1,y(55)]},{to:[.1,y(252)]},{to:[.1,y(560)]}]},
 // one screen of 440 x 628 points
 '03':{czesci:[{at:[220,628],to:[.5,1.013]}]},
 // screens of 440 x 760 points; the third label hides the end of the strip with the time and the wind
 '04':{czesci:Array(4).fill({at:[220,81]}),chip:58,nazwy:[{to:[.145,y(28)]},{to:[.43,y(19)]},{to:[.7,y(9)]},{to:[.925,y(3)]}],
  de:{chip:50,nazwy:[{},{},{to:[.698,y(8)]},{}]}}, // the longest sunset, clear of its cuts
 '05':{czesci:[{to:[.5,y(112)],k:1.063,nad:y(224)},{at:[222,390],to:[.25,y(247)],k:1.24,pod:y(224),lewo:[.5,.08,.68]},{at:[173,618],to:[.75,y(485)],k:1.12,pod:y(224),prawo:[.5,.08,.68]}],
  nazwy:[{to:[.16,y(45)]},{to:[.2,y(562)]},{to:[.75,y(562)]}]},
 // the whole man
 '06':{czesci:[{to:[.5,y(292)],k:1.62},{to:[.5,y(292)],k:1.62}],nazwy:[{to:[.2,y(464)]},{to:[.81,y(464)]}]},
 '07':{czesci:[...[.13,.375,.63,.868].map(x=>({k:1.2,nad:y(252),to:[x,y(110)]})),{okno:[75,956],at:[255,90],to:[.5,y(262)],k:APP,pod:y(252)}]},
 // all four pieces of the phone picture
 '08':{czesci:[{okno:[267,501],at:[255,267],to:[.5,y(6)],k:APP,nad:y(227)},{okno:[57,239],at:[255,57],to:[.5,y(228.5)],k:APP,pod:y(227)},{okno:[357,430],at:[255,357],to:[.5,y(388)],k:APP},{okno:[554,720],at:[255,554],to:[.5,y(453)],k:APP}],nazwy:[{to:[.5,y(227)]}]},
 '10':{czesci:[{at:[220,390],to:[.5,0],k:1.12,nad:y(205)},{okno:[288,956],at:[255,288],to:[.5,y(205)],k:APP,pod:y(205)}],
  pl:{czesci:[{k:1.3,nad:y(233)},{to:[.5,y(233)],pod:y(233)}]}},
}
