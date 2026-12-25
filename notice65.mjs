// v65: the banner of a new achievement tells at a glance what kind it is. The place
// and the size stay the same; the picture, the sign and the colour change.
export const tones65={'Brąz':'#f0a36b','Srebro':'#cfe0f5','Złoto':'#ffd24a','Platyna':'#6cf0d6','Legenda':'#d3a4ff'}
const order=Object.keys(tones65)
// The section of the medal → [photo, sign].
export const looks65={
  'Mecz':['trzeci-gol','mecz'],'Sezon':['mistrzostwo','gablota'],'Kariera':['rekordy','rekordy'],'Klub':['klub','cele'],'Kadra':['mundial','kadra'],
  'Umiejętności':['silownia','rozwoj'],'Relacje':['kapitanowie','relacje'],'Styl życia':['kolekcja-aut','majatek'],'Fabuła':['ksiazka','ludzie'],'Ukryte':['ukryte-medale','charakter']}
const star=/^Poziom gwiazdy-(\d+)$/
// The most important of the medals won at once: a new star first, then the rarest metal.
export function notice65(list,titles){
  const won=titles.map(t=>list.find(b=>b.title===t)).filter(Boolean)
  const rank=b=>star.test(b.id)?100+Number(star.exec(b.id)[1]):order.indexOf(b.level)
  const best=won.reduce((a,b)=>!a||rank(b)>rank(a)?b:a,null)
  const more=titles.length>1?titles.length:0
  if(!best)return {kind:'plain',title:titles[0],label:'Osiągnięcie zdobyte',art:'osiagniecia',sign:'gablota',tone:tones65['Złoto'],more}
  if(star.test(best.id))return {kind:'star',title:'★ '+star.exec(best.id)[1]+' / 10',label:'Nowy poziom gwiazdy',art:'gwiazda',sign:'rozwoj',tone:'#ffd24a',more}
  const [art,sign]=looks65[best.tab]||['osiagniecia','gablota']
  return {kind:best.level==='Legenda'?'legend':'medal',title:best.title,label:best.level+' · '+best.tab,art,sign,tone:tones65[best.level]||'#dbff41',more}
}
