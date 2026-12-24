// v48: the look of the player. The barber and the tattooist change it at any
// time. It is seen in the match and gives no advantage at all.
export const cuts48=['Klasyczna','Wygolone boki','Loki','Długie','Kok','Irokez','Na łyso']
export const beards48=['Gładko','Kilkudniowy','Broda','Wąsy']
export const inks48=['Przedramię','Rękaw','Szyja','Łydka']
export const look48=c=>({cut:0,beard:0,ink:[],...(c?.look48||{})})
const paid=(c,rate,least)=>Math.max(least,Math.round(c.salary*rate*100)/100)
export const barber48=c=>paid(c,.5,.5)
export const tattoo48=c=>paid(c,3,3)
// What the match page needs to draw him.
export const sight48=c=>{const l=look48(c);return {cut48:l.cut,beard48:l.beard,ink48:l.ink}}
// One visit: a haircut, a beard, a colour or a new tattoo.
export function style48(c,kind,value){
 if(c.stage!=='hub'||c.seed!=null||c.event)return false
 const l=look48(c),price=kind==='ink'?tattoo48(c):barber48(c)
 if(c.cash<price)return false
 if(kind==='cut'&&cuts48[value]&&l.cut!==value)l.cut=value
 else if(kind==='beard'&&beards48[value]&&l.beard!==value)l.beard=value
 else if(kind==='ink'&&inks48[value]&&!l.ink.includes(value))l.ink=[...l.ink,value]
 else if(kind==='hair'&&typeof value==='string'&&value!==c.hair)c.hair=value
 else return false
 c.look48=l
 c.cash=Math.round((c.cash-price)*100)/100
 c.visits48=(c.visits48||0)+1
 const year=c.finances?.at(-1)
 if(year?.season===c.season)year.expenses+=price
 c.log.unshift((kind==='ink'?'Tatuażysta · '+inks48[value]:'Fryzjer · '+(kind==='cut'?cuts48[value]:kind==='beard'?beards48[value]:'nowy kolor')))
 return true
}
const skull='M21 46L20 30Q45 0 70 30L69 46L64 30Q45 18 26 31Z'
const tops=[
 '<path d="M22 46L18 24L24 25L22 17L45 7L42 11Q69 4 72 26L68 45L61 28Q49 34 29 31Z"/><path fill="#fff2" d="M22 27L51 11L43 19L62 13Q45 27 22 27"/>',
 '<path opacity=".45" d="'+skull+'"/><path d="M25 31L23 15L44 4L42 9Q66 5 66 30Q52 20 43 25Q33 30 25 31Z"/>',
 '<g>'+[[24,33,7],[23,23,8],[31,14,8.5],[43,10,9],[55,12,8.5],[65,20,8.5],[67,32,7],[38,20,8],[53,21,8]].map(([x,y,r])=>'<circle cx="'+x+'" cy="'+y+'" r="'+r+'"/>').join('')+'</g>',
 '<path d="M16 70L15 30Q19 4 46 5Q75 5 75 32L74 70Q68 68 66 60L64 32Q46 24 27 33L24 60Q22 68 16 70Z"/>',
 '<circle cx="45" cy="6" r="9"/><path d="M21 44Q19 13 45 11Q71 13 69 44L63 29Q45 18 27 29Z"/>',
 '<path opacity=".3" d="'+skull+'"/><path d="M36 27L33 4L40 9L45 0L50 9L57 4L54 27Q45 20 36 27Z"/>',
 '<path fill="#fff3" d="M33 19Q43 10 53 14Q42 16 36 24Z"/>']
const chins=['','<path opacity=".34" d="M25 50L27 62Q45 86 63 62L65 50Q61 64 45 65Q29 64 25 50Z"/>',
 '<path d="M23 48L26 63Q45 95 64 63L67 48Q62 60 45 58Q28 60 23 48Z"/>','<path d="M33 57Q39 51 45 54Q51 51 57 57Q51 60 45 57Q39 60 33 57Z"/>']
// The portrait of the creator and of the salon. Colours come from --skin and --hair.
export function face48(l){
 return '<svg viewBox="0 0 90 114" aria-hidden="true"><circle cx="45" cy="58" r="44" fill="#204879"/><path fill="var(--skin)" d="M33 59H57V80L73 85L45 108L17 85L33 80Z"/><path d="M33 63H57V77Q44 84 33 72" fill="#451b2050"/>'+
  (l.ink?.includes(2)?'<path fill="none" stroke="#22344c" stroke-width="2" opacity=".75" d="M35 78L39 85L43 79L47 86L51 79L55 84M38 90L45 97L52 90"/>':'')+
  '<path fill="#126beb" d="M0 114L6 91Q9 84 30 79Q45 101 60 79Q81 84 84 91L90 114Z"/><path stroke="#deff40" stroke-width="4" fill="none" d="M29 79Q45 104 61 79"/><g fill="var(--skin)"><ellipse cx="22" cy="47" rx="5" ry="8"/><ellipse cx="68" cy="47" rx="5" ry="8"/><path d="M21 31Q45 0 69 31L65 58Q45 89 25 58Z"/></g><g fill="var(--hair)">'+
  chins[l.beard||0]+tops[l.cut||0]+'</g><path stroke="#251924" stroke-width="3" stroke-linecap="round" d="M33 44V46M57 44V46M29 39L36 38M54 38L61 39"/><path fill="none" stroke="#351c2177" stroke-width="2" d="M46 46L43 52H47"/><path fill="none" stroke="'+(l.beard===2?'#e8b9a0aa':'#351c2177')+'" stroke-width="2" d="M39 60Q45 63 51 60"/></svg>'
}
