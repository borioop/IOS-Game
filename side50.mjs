// v50: the host always stands on the left and the visitor on the right, the way
// television shows it. The rules keep every score as [ours, theirs]; only what
// the player sees is turned. The match page takes its seat once, the career says
// each time whether the match was away.
export const seat50={away:false}
export const turn50=(pair,away=seat50.away)=>away?[pair[1],pair[0]]:[pair[0],pair[1]]
// The final tournaments of the national teams are played on neutral ground.
export const ground50=f=>f?.t?.kind==='national'&&f.t.phase===3?'neutral':f?.home?'home':'away'
export const where50={home:'U siebie',away:'Wyjazd',neutral:'Neutralny teren'}
