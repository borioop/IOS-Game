// v50: the host always stands on the left and the visitor on the right, the way
// television shows it. The rules keep every score as [ours, theirs]; only what
// the player sees is turned. The match page takes its seat once, the career says
// each time whether the match was away.
export const seat50={away:false}
export const turn50=(pair,away=seat50.away)=>away?[pair[1],pair[0]]:[pair[0],pair[1]]
// The final tournaments of the national teams are played on neutral ground.
// A tournament has one country for all its matches. Only the host is at home there.
export const neutral83=t=>!!t.neutral83||t.round>=t.phase&&!t.duel83&&!t.legs83&&!t.homes84
// v83: the host of a tournament is at home there, everybody else is not.
// v84: countries that host together are all at home in the groups. After them only the first one is.
// v88: `ground83` is a country that only receives the last matches, so it is at home in them.
export const atHome84=(t,id,group=t.round<t.phase)=>id===t.host83||!group&&t.round>=t.phase&&id===t.ground83||group&&!!t.hosts84?.includes(id)
const guests83=({t,me,opponent})=>neutral83(t)&&!atHome84(t,me)&&!atHome84(t,opponent)
// v88: `neutral88` is set by the calendar for the final of a club cup.
export const ground50=f=>f?.neutral88||(f?.t?.real83?guests83(f):f?.t?.kind==='national'&&f.t.phase===3)?'neutral':f?.home?'home':'away'
export const where50={home:'U siebie',away:'Wyjazd',neutral:'Neutralny teren'}
