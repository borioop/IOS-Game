// Careers saved before v42 hold club and competition names as plain text. The
// old names are recognised by their hashes, so none of them ships with the game.
import {teams} from './season26.mjs'
const clubs42='0ify49a1q27zxp0ax1wog0lme4v80ttbv700f9enj414dhf0p12e0o2y0o8iq0q0lh7a841wyle0i1xhwdfi0fvymyq1svv9zb0donbdb073g42h0z5b5f90xrpyrz0mg4ma708e4h6i1o1l9ne10o90lv1pv7i140r6i8rd1vbel6o0173e0i1wt4qk50vfushu1hp25j71gxe8rv1l21i1w1gzz77h0xk0pa80s3fvhs0l6ck0z1vo9o3q0fqt1z11bp80s01p7rj0h0s880270jg18zj1xuuqy10xx5c5b1rjirml0venwc11700pk112ppzda00prlnr05fue0k10x101z0sr1j2z0mr1mz20s9p8ek0zq8ai41b9c2jb0voxbeu0139mws142wxrw0ho10sm1f9xn9i1doyebn1pvt0ye138qo4l0hbz84i0vqkjnb09j69x21oq8rmx1tp12kh1dbrg9o1pv2lik0ssdw1a10blcxn04nd37m18qcoam1vssyev1pzsdd611ike1u0wb19et1qbxy4h11o0hr617xtsb11cwlwcj0ywwhe603mt3rk1dnybmd05x8r8n1yrokx71ci6n7n1wiyf7m0yeks140ebd7iq14i2re90aqymc20o5fu2605oe8081qkvfm81yf5ad71hjm1z61db4pp503mh79n0p23rcx0u87ps61puedsx0hrich20mpiile1x4y8uo10ltahc1o7fcm01rnelit0tzm7fs0xuizcy0mpzhn61kadvki1mfn3420yafqqj07wp61j0iiaso509cld1l0ov0x1s10flv730rier6017nj3xz0xtt44p16c5otv08rmf420imtob10ofmwu20kab12t130vujm16p8gcn1s1tztg1q7ngev12wj4g415dkcjt0bj6o3o0dzf18n0xljhu71u17qjc1ek2urb0bap5bz0j6av130oj3dud1336os51ivegy302v7l670d2ulxn0rjf8jj0mvn0iz0ycs6x50g57wto06q7ycg1p83eh81d2ezc40756spg0s92s0h1id76uo09vjxph16pzlkf0t62lf21qorkub00e9gop0y92z1l0j5o1091y5xfnt0b5u37o0bs6h0g08yc6ga1nn9fb40vs19nj1k1f4yr05k5msb13aiu8t0gogczn1hjp2rw0yrjx591c92ajl0dw0umx138w0kx1xoslps15i5crl0jizine1gpe7v11hdbv8c0v53hbr0qctoh219oxfzq02czs6y0j0f8as107g5210d1l3ij0stqfdb1g04mxt1dhs3rr10lsfvy1er7qqd1j3ow7z0p0uvgd1ftpghx1ljk3jv1lngk561ux4lg609o26zp04aeaap09f9q4t0a1jv7n0nc1rs11171i7f1uyiwkr18c3xod1imu5461uybjfg1f92gu21tbuo4j0ywapxb1x9oy6l12jdi8q0aduscn10yh6c903bkrvb1qb1sdp0t9rkp70tfp8mf0rcltpw1yiy8ko09ozubh0pdib3v1smq13x0h0q8n30w8ofzs16s1njs0foxqib08ost161w24xe10zxpl9e0dk02061yg1n0014wnqhq03fm8041mmltsp0nqot0k18lye7r140kr7r1kavk5z0lzeh471gqm6kd0d2vm4z16xrgrl0lc7oxq15jh7851vpxuw90ltmoyi1x80zna070nysv1o0m4n60by9kji0qt0uqn1wubsgc1us52th0zgavf10s2qx2h1nv8ah90oscz160nr7mpf0t2nrgq0qoahxy19wktyn0dgs9mv1rtdekn02e0wb80zwi9ke17jpzdq0ipfu6j1efagk30z2lx6x1q5o3b211z4w9u1xklaz90m3hjn91y0hbxr0fek6aw1a8x1g80njrebo12tz2nx052f6b80vgqsjg1ukh7yj1d1ssyf1ajnfvi1toj03n0nomkwt0u7evpb12aj1ak047qk1a0xw503503m8qcn11rjaoj0olttki1rcib9g0eixwzv1x8bsak134gc731gffihu0oxwuvj0j4owiq1v8obx71t0h1io0gm4ioh067xevy08c535o179rqjd1jlmztm1fdtn8q1s8lppi0ogjrfx0qrr0681oy5xcx151wdfz088ttiw0tit7ky00af9jh0mrk2rq1n6gdas1nkfphd1ubhbz81vi8gc11bo8zbe0adaq54077sh5j0lbwxye1si7eck0dqs8bs1v4fvot0gn0onv0nd1j221hbm5kp0z7qtj20wht8il1xdtfnk1w9v7pl03x4n3u0vlypgl02qj2re1ebbml51yjzjjt150u21y0iv9wkd1nq3hje03vkepw166usrt0k7lq2b1ptyn2g0btqcpc1v1sq8q0sk0zfp03sznim19aib2s1i7jigu0ycbh550t0mgid1gtx91g0g3h9661l7c7fu0ssoqfy071jvei0itsryg1wi1ydo1cnktb711ydf9y0yjg9g817yqylv0ep02nh01wiviy1eyi5yk0jebns01q4ki541x5l8ft0grdl7914f6jkg1d02h0y02px8p10n4m0s50rddwrz1rmdvjm10hb8150cjymg81maac6902zrcdr057x2jd12be6hz0shzfjv0n5isvg0fek6v4188c9qk0jan1q11lvjsnh1l3cqy901ilyp50fmjrxx0bpua550g14izs0fqa1se0ezsxnk06f282j140hx1b0xfyhc11kb4v2l070y7s61thehor0dhl70b0dnl3mj1jatm9g1khtuhs1ibhm5h1a1d4pa0u6m37z15tflyy030obf51sq9wen0muamie0qxxhwa0t17nls03covrg0z44b4d1as16e60o45hxt01f29k90p4bh2k1hnrun40exlbf40s1iw3r0cgabt207ro0600gkl6qi0vluy0e1lddca00bwp0r61nvs4wx16lsv8008m33my1jv1g501wy1ze00quwdpt0uwxmc911kdz9h1o274nb0h2eqt105rwa8o079aph1140ls4409au4xf11kidug0wg4ikw0gj63dv1ok8nyw0uv3luw1mnbpi315wok541hcc6mg0akxjkb1bo0nzj1ecftmz04s8evj1ck2jor060a76715z900j0anoy2b0n8w9ts1i8p2y60nj9e241mhpves1hp9fnr02z8kqv0es7ib00bv39l11au4wfk1ce1yyq0k1gv411bpnubz1gs73vj151cutm1jwix8x12ym9k7'
const events42={'1djzqyq':'Liga Włoska 1',
 '1da059r':'Liga Włoska 2',
 '1d00jks':'Liga Włoska 3',
 '0lfxzxj':'Liga Polska 3',
 '1sk2mxj':'Liga Polska 2',
 '0lvwhik':'Liga Polska 1',
 '05jssl1':'Liga Elity',
 '00dgqn1':'Liga Elity',
 '180sv9w':'Puchar Kontynentu',
 '0fnldlg':'Puchar Odkrywców',
 '1n7ixae':'Liga Reprezentacji',
 '1dg7j1i':'Kryształowa Piłka',
 '1ful9ce':'Kryształowy But'}
const hash42=text=>{
  let x=0x811c9dc5
  for(let i=0;i<text.length;i++)x=Math.imul(x^text.charCodeAt(i),0x01000193)>>>0
  return x.toString(36).padStart(7,'0')
}
let table
export function name42(text){
  table??=new Map([...clubs42.match(/.{7}/g).map((code,id)=>[code,teams[id][0]]),...Object.entries(events42)])
  return text.length>60?text:text.split(' · ').map(part=>table.get(hash42(part))||part).join(' · ')
}
// Renames every stored text once. The player's own name is left alone.
export function names42(p){
  if(p.names42)return p
  const walk=x=>{
    for(const key of Object.keys(x)){
      const v=x[key]
      if(typeof v==='string'){if(v.length>5)x[key]=name42(v)}
      else if(v&&typeof v==='object'){
        walk(v)
        if(!Array.isArray(v))for(const k of Object.keys(v)){
          const n=k.length>5?name42(k):k
          if(n!==k){v[n]=v[k];delete v[k]}
        }
      }
    }
  }
  const {name}=p
  walk(p)
  p.name=name
  p.names42=1
  return p
}
// v80: awards, medals and a title that a native reader could not guess. A save keeps
// them as text (an award may carry „ · …”, a medal its goal „-5”), so the old name moves on.
const old80=Object.entries({
  'Gracz klubu':'Najlepszy w klubie','Gracz ligi':'Najlepszy w lidze','Lider G+A':'Lider kanadyjskiej','Nagroda społeczna':'Nagroda za pomoc innym',
  'Kryształowy':'Zdobywca Kryształowej Piłki','Przyznanie się przed sędzią':'Przyznanie się po niesłusznym golu','Po latach':'Znajomość na lata',
  'Słowo honoru':'Dotrzymane obietnice','Twarze w mediach':'Wizerunki w mediach','W dobrej kondycji':'Mecze z rzędu z zapasem energii',
  'Pasek':'Styl gry','Wszystkie paski stylu':'Wszystkie style gry','Podania od 25 metrów':'Podania na min. 25 metrów',
  'Pierwsze podanie od 25 metrów':'Pierwsze podanie na min. 25 metrów','Podania otwierające strzał':'Kluczowe podania','Dziesiątki z rzędu':'Perfekcyjne występy z rzędu',
  'Linie butów':'Różne modele butów','Pensja większa od pierwszej (razy)':'Pensja wyższa od pierwszej (razy)','Kochany przez trybuny w różnych klubach':'Ulubieniec trybun w różnych klubach',
  'Korona strzelców w ostatniej kolejce':'Korona króla strzelców w ostatniej kolejce','Korona strzelców z przewagą dziesięciu goli':'Korona króla strzelców z przewagą dziesięciu goli',
  'Korony strzelców w różnych rozgrywkach':'Korony króla strzelców w różnych rozgrywkach','Pięćdziesiąt razy w obramowanie':'Pięćdziesiąt razy w słupek lub poprzeczkę',
  'Gol przy trzech golach straty i bez porażki':'Gol przy trzech golach straty i mecz bez porażki'
})
export function name80(s){
  for(const [from,to] of old80)if(s.startsWith(from)&&/^($| · |-\d+$)/.test(s.slice(from.length)))return to+s.slice(from.length)
  return s
}
export function names80(p){
  if(p.names80)return p
  const keys=o=>o&&Object.fromEntries(Object.entries(o).map(([k,v])=>[name80(k),v]))
  for(const a of p.archive||[]){
    a.honors=(a.honors||[]).map(name80)
    if(a.winners)a.winners=keys(a.winners)
  }
  if(p.badgeBook)p.badgeBook=keys(p.badgeBook)
  if(p.badgeNotice)p.badgeNotice=p.badgeNotice.map(name80)
  if(p.report?.earned)p.report.earned=p.report.earned.map(name80)
  if(p.log)p.log=p.log.map(l=>typeof l==='string'&&l.startsWith('Odznaki · ')?'Odznaki · '+l.slice(10).split(', ').map(name80).join(', '):l)
  if(p.titles43){
    p.titles43.open=(p.titles43.open||[]).map(name80)
    if(p.titles43.pick)p.titles43.pick=name80(p.titles43.pick)
  }
  if(p.vow52?.label)p.vow52.label=name80(p.vow52.label)
  p.names80=1
  return p
}
// v84: the competitions of the national teams have the names a supporter would use.
const old84=[[/Dywizja Narodów/g,'Liga Reprezentacji'],[/Dywizja Ameryki Północnej/g,'Liga Ameryki Północnej'],[/Eliminacje · Mistrzostwa (?=świata|Europy|Ameryki|Afryki|Azji|Oceanii)/g,'Eliminacje mistrzostw '],[/Baraże międzykontynentalne/g,'Baraże interkontynentalne']]
export const name84=s=>/Dywizja|Eliminacje|międzykont/.test(s)?old84.reduce((t,[a,b])=>t.replace(a,b),s):s
export function names84(p){
  if(p.names84)return p
  const walk=x=>{
    for(const key of Object.keys(x)){
      const v=x[key],to=Array.isArray(x)?key:name84(key)
      if(to!==key){delete x[key];x[to]=v}
      if(typeof v==='string')x[to]=name84(v)
      else if(v&&typeof v==='object')walk(v)
    }
  }
  const {name}=p
  walk(p)
  p.name=name
  p.names84=1
  return p
}
