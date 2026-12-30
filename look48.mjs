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
