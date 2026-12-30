// v50: what every number does right now. The figures come from the same rules
// the match, the shop and the calendar use.
import {setup,duties,recovery,trustNeeded31} from './career.mjs'
import {zone50,zones50} from './bond50.mjs'
import {starRating,division,call62} from './world.mjs'
import {leagues} from './lands90.mjs'
import {potential35} from './growth35.mjs'
import {chemistry} from './character.mjs'
import {spirit63} from './growth35.mjs'
import {seen50} from './choice47.mjs'
import {joy67} from './gauge67.mjs'
import {tired53,spin53,force65} from './real53.mjs'
const dec=(n,d=1)=>n.toLocaleString('pl-PL',{minimumFractionDigits:d,maximumFractionDigits:d})
const signed=(n,d=1)=>(n<0?'−':'+')+dec(Math.abs(n),d)
export function sense50(c){
 const w=c.world,a=c.ability,need=trustNeeded31(c),zone=zones50[zone50(c.ties[0],need)]
 const ovr=a.reduce((x,y)=>x+y,0)/a.length,mates=seen50(a[3]/100),club=duties(c,false)
 const tired=Math.max(0,100-Math.min(100,c.energy+recovery(c)))
 const next=w&&c.seed==null&&c.stage==='hub'?setup(c):null
 return [
  ['Relacje',[
   ...(w?[['Średnia relacji',joy67(c).value+'%','Średnia relacji w klubie i w domu. Najsłabsza: '+joy67(c).weak+' '+joy67(c).low]]:[]),
   ['Trener',c.ties[0],zone.name+'. '+zone.rule],
   ['Drużyna',c.ties[1],'Daje '+dec(c.ties[1]*.03)+' z 3 akcji w meczu. Zgranie i ostatnie wyniki zmieniają celność partnerów o '+signed(w?chemistry(c,false).support*8:0)+' pkt'],
   ['Kibice',c.ties[2],'Przyciągają kluby i lepszych sponsorów. U siebie zmieniają frekwencję o '+signed((c.ties[2]-50)*.16,0)+'%'],
   ...(c.life?.since?[['Partnerka',c.ties[3]||0,(c.ties[3]||0)>=70?'Po urazie wracasz z morale wyższym o 4 dodatkowe punkty':(c.ties[3]||0)<30?'Związek wisi na włosku. Znajdź dla niej czas':'Od 70 pkt pomaga wrócić po urazie, poniżej 30 pkt grozi rozstaniem']]:[]),
   ['Sponsorzy',c.ties[4]||0,(c.ties[4]||0)<33?'Poniżej 33 pkt marka zrywa umowę':'Im wyżej, tym większa wypłata sponsora po meczu']
  ]],
  ['Dyspozycja',[
   ['Energia',c.energy+'%',tired>40?'Zaczniesz mecz ze zmęczeniem '+tired+'%. Biegasz wolniej o '+Math.round(45*tired53(tired/100))+'%':'Zaczniesz mecz w pełni sił. Zmęczenie czuć poniżej 60%'],
   ['Forma',c.form>0?'+'+c.form:c.form<0?'−'+-c.form:0,'Celność zagrań '+signed(c.form*.6)+' pkt, technika i podania '+signed(c.form*.6)+'%. Liczy się pięć ostatnich ocen'],
   ['Morale',c.morale,'Celność zagrań '+signed(c.morale*.1)+' z 10 pkt, trening '+signed(10*spirit63(c),0)+'%, odpoczynek '+signed(Math.round(2*spirit63(c)),0)+'% energii'],
   ...(next?[['Najbliższy mecz',next.limit,'Tyle masz w nim akcji. Decydują drużyna, OVR i zaangażowanie']]:[])
  ]],
  ['Umiejętności',[
   ['Szybkość',a[0],'Biegasz do '+dec(5+4*(.38+a[0]*.006))+' m/s. Pomaga w dryblingu i dobiegu'],
   ['Siła',a[1],'Najmocniejszy strzał i podanie to '+Math.round(100*force65(.38+a[1]*.006))+'% skali'],
   ['Technika',a[2],'Podkręcasz piłkę na '+Math.round(100*spin53(.38+a[2]*.006))+'%. Im wyższa, tym łatwiej trafić czysto w piłkę. '+(club.penalty?'Wykonujesz rzuty karne':'Rzuty karne dostaniesz od '+club.best+' pkt')],
   ['Wizja',a[3],(mates>98?'Widzisz wszystkich partnerów':mates===1?'Widzisz jednego partnera':'Widzisz partnerów: '+mates)+'. Im wyższa, tym celniejsze podania'],
   ['Wolne',a[4],club.free?'Wykonujesz rzuty wolne':'Rzuty wolne dostaniesz od '+club.best+' pkt']
  ]],
  ['Kariera',[
   ['OVR',Math.round(ovr),'Dokłada '+dec(ovr*.049)+' akcji w meczu i ustala twoją rolę w nowym klubie'+(w&&leagues[division(w)]?.[2]<3?'. Kadrę otwiera OVR '+call62:'')],
   ['Potencjał',potential35(c),'Do tego poziomu dojdziesz treningiem i grą'],
   ...(w?[['Gwiazda','★ '+starRating(c),'Podnosi pensję i przyciąga kluby. Od ★ 8 rywale pilnują cię mocniej']]:[])
  ]]
 ]
}
