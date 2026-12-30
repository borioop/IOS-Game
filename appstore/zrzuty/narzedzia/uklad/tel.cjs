// The phone, 1320 x 2868: only what differs from the table of zrob.cjs in the other languages.
const EN8={czesci:[{okno:[248,512],to:[.5,.0235],k:1,nad:.404},{okno:[57,239],at:[220,57],to:[.5,.4233],pod:.404}],nazwy:[{to:[.5,.404]}]} // the names of the clubs in two lines, as in en
const EN10={czesci:[{to:[.5,.188],k:1.55,nad:.394},{to:[.5,.409],pod:.394}]}                                                                 // the question in four lines, as in en
module.exports={
 '01':{tr:{nazwy:[{to:[.818,.33]}]}},                                   // the widest label, clear of the ball
 '04':{it:{chip:48,nazwy:[{},{},{},{to:[.931,.007]}]},tr:{chip:45,nazwy:[{},{},{},{to:[.931,.007]}]},es:{chip:58},pt:{chip:58},nl:{chip:58},pl:{chip:58},de:{chip:50}}, // the names of the weather between the cuts, the last one clear of its cut
 '06':{es:{chip:62},pt:{chip:62}},                                    // long names of the small club, clear of the leg
 '08':{pt:EN8,nl:EN8,tr:EN8,id:EN8},
 '10':{de:EN10,es:EN10,fr:EN10,it:EN10,pt:EN10,tr:EN10,id:EN10,nl:{czesci:[{to:[.5,.158],k:1.38,nad:.35},{to:[.5,.365],pod:.35}]}}, // nl: five lines
}
