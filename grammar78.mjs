// v78: how each new language writes numbers, money, dates, ordinals and quotation marks,
// and its letters in a league table. The words themselves are in words78.mjs.
const long='stycznia|lutego|marca|kwietnia|maja|czerwca|lipca|sierpnia|września|października|listopada|grudnia'.split('|')
const short='sty|lut|mar|kwi|maj|cze|lip|sie|wrz|paź|lis|gru'.split('|')
const months=(l,s)=>[l.split(' '),s.split(' ')]
const nbsp='\u00a0'
const amount=(locale,mln)=>v=>v.toLocaleString(locale,{maximumFractionDigits:mln?1:0})
// after: the sign of the currency follows the number. dot: 12.500, otherwise 12 500.
const make=({locale,names,day,million,before,dot=true,quote,air,open,life,nth,one=n=>n===1,rounds,table})=>({
 // The bottom bar has room for one short word where Polish says „styl życia”.
 nth,one,rounds,life,
 money:(v,mln,sign)=>{const n=amount(locale,mln)(v)+(mln?nbsp+million:'');return before?sign+nbsp+n:n+nbsp+sign},
 dates:(t,keep)=>t
  .replace(new RegExp('(\\d{1,2}) ('+long.join('|')+')(?!\\p{L})(?: (\\d{4}))?','gu'),(_,d,m,y)=>keep(day(d,names[0][long.indexOf(m)],y,true)))
  .replace(new RegExp('(\\d{1,2}) ('+short.join('|')+')(?!\\p{L})(?: (\\d{4}))?','gu'),(_,d,m,y)=>keep(day(d,names[1][short.indexOf(m)],y,false)))
  // A cup round, but not the counter "league phase · 1/8".
  .replace(/(?<!Faza ligowa · )(?<=^|· )1\/(2|4|8|16|32|64)(?= ·|$)/g,(_,n)=>keep(rounds[n])),
 figures:t=>dot?t.replace(/(\d)[\u00a0\u202f](?=\d{3}(?!\d))/g,'$1.'):t,
 // French puts a space that never breaks before : ; ! and ?, Spanish opens what it closes
 // and writes 1.er and 3.er before the word that follows.
 quotes:t=>{if(open)t=t.replace(/(?<!\d)(\d*[13])\.º(?= (?:puesto|partido|gol|título|minuto|trofeo|año|lugar))/giu,(x,n)=>n.endsWith('11')?x:n+'.er');t=t.replace(/„\s?/g,quote[0]).replace(/\s?”/g,quote[1]);if(open)t=t.split(/(?<=[.!?…]»?) /).map(s=>['!¡','?¿'].reduce((s,[z,a])=>s.includes(z)&&!s.includes(a)?s.replace(/^[«\s]*/,x=>x+a):s,s)).join(' ')
  return air?t.replace(/(?<=[\p{L}\d)%€$£.…»])\s?([:;!?]+)(?=\s|$)/gu,(_,x)=>(x===':'?nbsp:'\u202f')+x):t},
 table
})
const rounds=(...r)=>Object.fromEntries([2,4,8,16,32,64].map((n,i)=>[n,r[i]]))
export const grammar78={
 es:make({locale:'es-ES',million:'M',quote:['«','»'],open:true,life:'Vida',nth:(n,f)=>n+(f?'.ª':'.º'),
  names:months('enero febrero marzo abril mayo junio julio agosto septiembre octubre noviembre diciembre','ene feb mar abr may jun jul ago sep oct nov dic'),
  day:(d,m,y,full)=>full?d+' de '+m+(y?' de '+y:''):d+' '+m+(y?' '+y:''),
  rounds:rounds('Semifinal','Cuartos de final','Octavos de final','Dieciseisavos de final','Treintaidosavos de final','Primera ronda'),
  table:{M:'PJ',Z:'G',R:'E',P:'P',CK:'PC'}}),
 pt:make({locale:'pt-BR',million:'mi',before:true,quote:['“','”'],life:'Vida',nth:(n,f)=>n+(f?'ª':'º'),one:n=>n<2,
  names:months('janeiro fevereiro março abril maio junho julho agosto setembro outubro novembro dezembro','jan fev mar abr mai jun jul ago set out nov dez'),
  day:(d,m,y,full)=>full?d+' de '+m+(y?' de '+y:''):d+' '+m+(y?' '+y:''),
  rounds:rounds('Semifinal','Quartas de final','Oitavas de final','16 avos de final','32 avos de final','Primeira fase'),
  table:{M:'J',Z:'V',R:'E',P:'D',CK:'JSG'}}),
 de:make({locale:'de-DE',million:'Mio.',quote:['„','“'],life:'Lifestyle',nth:n=>n+'.',
  names:months('Januar Februar März April Mai Juni Juli August September Oktober November Dezember','Jan. Feb. März Apr. Mai Juni Juli Aug. Sept. Okt. Nov. Dez.'),
  day:(d,m,y)=>d+'. '+m+(y?' '+y:''),
  rounds:rounds('Halbfinale','Viertelfinale','Achtelfinale','Sechzehntelfinale','2. Runde','1. Runde'),
  table:{M:'Sp',Z:'S',R:'U',P:'N',CK:'ZN'}}),
 fr:make({locale:'fr-FR',million:'M',dot:false,quote:['«'+nbsp,nbsp+'»'],air:true,life:'Vie',nth:(n,f)=>n+(Number(n)===1?f?'re':'er':'e'),one:n=>n<2,
  names:months('janvier février mars avril mai juin juillet août septembre octobre novembre décembre','janv. févr. mars avr. mai juin juil. août sept. oct. nov. déc.'),
  day:(d,m,y)=>(d==='1'?'1er':d)+' '+m+(y?' '+y:''),
  rounds:rounds('Demi-finale','Quarts de finale','Huitièmes de finale','Seizièmes de finale','32es de finale','64es de finale'),
  table:{M:'J',Z:'G',R:'N',P:'P',CK:'CS'}}),
 it:make({locale:'it-IT',million:'mln',quote:['«','»'],life:'Vita',nth:(n,f)=>n+(f?'ª':'º'),
  names:months('gennaio febbraio marzo aprile maggio giugno luglio agosto settembre ottobre novembre dicembre','gen feb mar apr mag giu lug ago set ott nov dic'),
  day:(d,m,y)=>(d==='1'?'1º':d)+' '+m+(y?' '+y:''),
  rounds:rounds('Semifinale','Quarti di finale','Ottavi di finale','Sedicesimi di finale','Trentaduesimi di finale','Primo turno'),
  table:{M:'G',Z:'V',R:'N',P:'P',CK:'PI'}})
}
