// v78: how each new language writes numbers, money, dates, ordinals and quotation marks,
// and its letters in a league table. The words themselves are in words78.mjs.
const long='stycznia|lutego|marca|kwietnia|maja|czerwca|lipca|sierpnia|września|października|listopada|grudnia'.split('|')
const short='sty|lut|mar|kwi|maj|cze|lip|sie|wrz|paź|lis|gru'.split('|')
const months=(l,s)=>[l.split(' '),s.split(' ')]
const nbsp='\u00a0'
const amount=(locale,mln)=>v=>v.toLocaleString(locale,{maximumFractionDigits:mln?1:0})
// before: the sign of the currency stands before the number, tight without a space.
// dot: 12.500, otherwise 12 500. percent: Turkish writes %50.
const make=({locale,names,day,million,before,tight,dot=true,percent,quote,air,open,life,drill,nth,one=n=>n===1,rounds,side,table,ending})=>({
 // The bottom bar has room for one short word where Polish says „styl życia”.
 nth,one,rounds,life,drill,ending,
 money:(v,mln,sign)=>{const n=amount(locale,mln)(v)+(mln?nbsp+million:'');return before?sign+(tight?'':nbsp)+n:n+nbsp+sign},
 dates:(t,keep)=>t
  .replace(new RegExp('(\\d{1,2}) ('+long.join('|')+')(?!\\p{L})(?: (\\d{4}))?','gu'),(_,d,m,y)=>keep(day(d,names[0][long.indexOf(m)],y,true)))
  .replace(new RegExp('(\\d{1,2}) ('+short.join('|')+')(?!\\p{L})(?: (\\d{4}))?','gu'),(_,d,m,y)=>keep(day(d,names[1][short.indexOf(m)],y,false)))
  // A cup round, but not the counter "league phase · 1/8".
  .replace(/(?<!Faza ligowa · )(?<=^|· )1\/(2|4|8|16|32|64)(?: finału)?(?= ·|$)/g,(_,n)=>keep(rounds[n])),
 figures:t=>{if(dot)t=t.replace(/(\d)[\u00a0\u202f](?=\d{3}(?!\d))/g,'$1.');return percent?t.replace(/(?<![\d%])(\d[\d.,]*(?:–\d[\d.,]*)?)%/g,'%$1'):t},
 // French puts a space that never breaks before : ; ! and ?, Spanish opens what it closes
 // and writes 1.er and 3.er before the word that follows.
 quotes:t=>{if(open)t=t.replace(/(?<!\d)(\d*[13])\.º(?= (?:puesto|partido|gol|título|minuto|trofeo|año|lugar))/giu,(x,n)=>n.endsWith('11')?x:n+'.er');t=t.replace(/„\s?/g,quote[0]).replace(/\s?”/g,quote[1]);if(open)t=t.split(/(?<=[.!?…]»?) /).map(s=>['!¡','?¿'].reduce((s,[z,a])=>s.includes(z)&&!s.includes(a)?s.replace(/^[«\s]*/,x=>x+a):s,s)).join(' ')
  return air?t.replace(/(?<=[\p{L}\d)%€$£.…»])\s?([:;!?]+)(?=\s|$)/gu,(_,x)=>(x===':'?nbsp:'\u202f')+x):t},
 side,table
})
const rounds=(...r)=>Object.fromEntries([2,4,8,16,32,64].map((n,i)=>[n,r[i]]))
// v82: a Turkish case follows the last vowel that is heard, also in a number: 2026’da,
// 12’ye, Ali’nin, Umut’tan. Kinds: in (whose), i (whom), e (to), de (at), den (from).
const digits82='sıfır bir iki üç dört beş altı yedi sekiz dokuz'.split(' '),tens82=' on yirmi otuz kırk elli altmış yetmiş seksen doksan'.split(' ')
const heard82=v=>{
 const n=v.replace(/\D+$/,'').split(',').pop().replace(/\D/g,'')
 if(!n)return v
 const zeros=/0*$/.exec(n)[0].length
 if(zeros===n.length)return 'sıfır'
 return zeros>5?'milyon':zeros>2?'bin':zeros===2?'yüz':zeros?tens82[n.at(-2)]:digits82[n.at(-1)]
}
export function ending82(v,kind){
 // v90: a second team is read as well: II is iki, B is be, U23 is yirmi üç.
 const second=/ (?:(II)|(B)|U(\d+))$/.exec(v)
 const w=(second?second[1]?'iki':second[2]?'be':heard82(second[3]):/\d\D*$/.test(v)&&!/\p{L}/u.test(v)?heard82(v):v).toLocaleLowerCase('tr').replace(/[^\p{L}]+$/u,'')
 // Letters of foreign names sound like the Turkish ones next to them.
 const plain=[...w].map(x=>'aeıioöuü'.includes(x)?x:{â:'a',î:'i',û:'u',y:'y'}[x]||x.normalize('NFD')[0]).join('')
 const vowels=plain.replace(/y$/,'i').replace(/[^aeıioöuü]/g,''),last=vowels.at(-1)||'e',open=/[aeıioöuü]$/.test(plain.replace(/(?<=[^aeıioöuü])y$/,'i'))
 const back='aıou'.includes(last),wide=back?'a':'e',narrow=back?('ou'.includes(last)?'u':'ı'):('öü'.includes(last)?'ü':'i'),hard=/[fstkcçşhpxq]$/.test(plain)?'t':'d'
 const end={in:(open?'n':'')+narrow+'n',i:(open?'y':'')+narrow,e:(open?'y':'')+wide,de:hard+wide,den:hard+wide+'n'}[kind]||''
 return (/^\p{Ll}/u.test(v)?'':'’')+end
}
export const grammar78={
 es:make({locale:'es-ES',million:'M',quote:['«','»'],open:true,life:'Vida',nth:(n,f)=>n+(f?'.ª':'.º'),
  names:months('enero febrero marzo abril mayo junio julio agosto septiembre octubre noviembre diciembre','ene feb mar abr may jun jul ago sep oct nov dic'),
  day:(d,m,y,full)=>full?d+' de '+m+(y?' de '+y:''):d+' '+m+(y?' '+y:''),
  rounds:rounds('Semifinal','Cuartos de final','Octavos de final','Dieciseisavos de final','Treintaidosavos de final','Primera ronda'),
  side:'CF',table:{M:'PJ',Z:'G',R:'E',P:'P',CK:'PC'}}),
 pt:make({locale:'pt-BR',million:'mi',before:true,quote:['“','”'],life:'Vida',nth:(n,f)=>n+(f?'ª':'º'),one:n=>n<2,
  names:months('janeiro fevereiro março abril maio junho julho agosto setembro outubro novembro dezembro','jan fev mar abr mai jun jul ago set out nov dez'),
  day:(d,m,y,full)=>full?d+' de '+m+(y?' de '+y:''):d+' '+m+(y?' '+y:''),
  rounds:rounds('Semifinal','Quartas de final','Oitavas de final','16 avos de final','32 avos de final','Primeira fase'),
  side:'CF',table:{M:'J',Z:'V',R:'E',P:'D',CK:'JSG'}}),
 de:make({locale:'de-DE',million:'Mio.',quote:['„','“'],life:'Lifestyle',nth:n=>n+'.',
  names:months('Januar Februar März April Mai Juni Juli August September Oktober November Dezember','Jan. Feb. März Apr. Mai Juni Juli Aug. Sept. Okt. Nov. Dez.'),
  day:(d,m,y)=>d+'. '+m+(y?' '+y:''),
  rounds:rounds('Halbfinale','Viertelfinale','Achtelfinale','Sechzehntelfinale','2. Runde','1. Runde'),
  side:'HA',table:{M:'Sp',Z:'S',R:'U',P:'N',CK:'ZN'}}),
 fr:make({locale:'fr-FR',million:'M',dot:false,quote:['«'+nbsp,nbsp+'»'],air:true,life:'Vie',nth:(n,f)=>n+(Number(n)===1?f?'re':'er':'e'),one:n=>n<2,
  names:months('janvier février mars avril mai juin juillet août septembre octobre novembre décembre','janv. févr. mars avr. mai juin juil. août sept. oct. nov. déc.'),
  day:(d,m,y)=>(d==='1'?'1er':d)+' '+m+(y?' '+y:''),
  rounds:rounds('Demi-finale','Quarts de finale','Huitièmes de finale','Seizièmes de finale','32es de finale','64es de finale'),
  side:'DE',table:{M:'J',Z:'G',R:'N',P:'P',CK:'CS'}}),
 it:make({locale:'it-IT',million:'mln',quote:['«','»'],life:'Vita',nth:(n,f)=>n+(f?'ª':'º'),
  names:months('gennaio febbraio marzo aprile maggio giugno luglio agosto settembre ottobre novembre dicembre','gen feb mar apr mag giu lug ago set ott nov dic'),
  day:(d,m,y)=>(d==='1'?'1º':d)+' '+m+(y?' '+y:''),
  rounds:rounds('Semifinale','Quarti di finale','Ottavi di finale','Sedicesimi di finale','Trentaduesimi di finale','Primo turno'),
  side:'CT',table:{M:'G',Z:'V',R:'N',P:'P',CK:'PI'}}),
 nl:make({locale:'nl-NL',million:'mln.',before:true,quote:['“','”'],life:'Leven',nth:n=>n+'e',
  names:months('januari februari maart april mei juni juli augustus september oktober november december','jan feb mrt apr mei jun jul aug sep okt nov dec'),
  day:(d,m,y)=>d+' '+m+(y?' '+y:''),
  rounds:rounds('Halve finale','Kwartfinale','Achtste finale','Zestiende finale','Tweede ronde','Eerste ronde'),
  side:'TU',table:{M:'GS',Z:'W',R:'G',P:'V',CK:'CS'}}),
 tr:make({locale:'tr-TR',million:'mn',before:true,tight:true,percent:true,quote:['“','”'],life:'Yaşam',drill:'İdman',nth:n=>n+'.',one:()=>true,ending:ending82,
  names:months('Ocak Şubat Mart Nisan Mayıs Haziran Temmuz Ağustos Eylül Ekim Kasım Aralık','Oca Şub Mar Nis May Haz Tem Ağu Eyl Eki Kas Ara'),
  day:(d,m,y)=>d+' '+m+(y?' '+y:''),
  rounds:rounds('Yarı final','Çeyrek final','Son 16 turu','Son 32 turu','2. tur','1. tur'),
  side:'İD',table:{M:'O',Z:'G',R:'B',P:'M',CK:'GYM'}}),
 id:make({locale:'id-ID',million:'juta',before:true,tight:true,quote:['“','”'],life:'Hidup',nth:n=>'ke-'+n,one:()=>true,
  names:months('Januari Februari Maret April Mei Juni Juli Agustus September Oktober November Desember','Jan Feb Mar Apr Mei Jun Jul Agu Sep Okt Nov Des'),
  day:(d,m,y)=>d+' '+m+(y?' '+y:''),
  rounds:rounds('Semifinal','Perempat final','16 besar','32 besar','64 besar','Babak pertama'),
  side:'KT',table:{M:'MN',Z:'M',R:'S',P:'K',CK:'CS'}})
}
