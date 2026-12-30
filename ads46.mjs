// v46: the only places where an advert gives something: the pay after a match, since
// v62 a second training before the next match and since v85 a drink for a player who has
// neither the energy nor the money for one. All wait for a tap, a refusal takes nothing
// away. The drink of every day was withdrawn by the owner in v65 and stays withdrawn.
import {account} from './world.mjs'
import {trainingKey,hurt92} from './career.mjs'
import {full35} from './growth35.mjs'
import {drink85,bag85} from './shop.mjs'
const cents=n=>Math.round(n*100)/100
// v65, decided by the owner: the whole sum of the pay screen is doubled. Wages,
// bonuses, sponsors, prizes, medals and the task of the day. A big evening is worth
// an advert, a small one is easy to pass by.
export function offer46(c){
  const r=c.report,s=r?.summary
  return c.stage==='report'&&c.world&&s&&!r.skipped&&!r.pay46?Math.max(0,cents(s.total+(r.day58?.cash||0))):0
}
// The seed of the match is the number of the payment: it can be paid once.
export function double46(c,seed){
  const extra=offer46(c)
  if(!extra||c.report.seed!==seed)return 0
  c.report.pay46=extra
  delete c.report.took46
  c.cash=cents(c.cash+extra)
  const y=account(c)
  y.ads=cents((y.ads||0)+extra)
  c.ads46=(c.ads46||0)+1
  return extra
}
// v62: the training of this round is done. One more is possible, for the same
// energy. The key of the round is kept, so it can be opened once.
export function extra62(c){
  return c.stage==='hub'&&!c.event&&c.seed==null&&!hurt92(c)&&c.trainingKey===trainingKey(c)&&c.extra62!==trainingKey(c)&&[0,1,2,3,4].some(i=>!full35(c,i))
}
export function open62(c){
  if(!extra62(c))return false
  c.extra62=trainingKey(c)
  delete c.trainingKey
  c.ads46=(c.ads46||0)+1
  return true
}
// v85, decided by the owner: at the start of a career the energy and the money can both be
// gone. Then, and only then, a drink can be had for an advert: the bag is empty, the
// cheapest one costs more than there is, and it counts as the one drink of this match.
export const thirst85=50
export function dry85(c){
  return c.stage==='hub'&&!!c.world&&!c.event&&c.seed==null&&c.energy<thirst85&&!c.shop?.stock&&c.shop?.drink==null&&c.cash<drink85(c)
}
export function sip85(c){
  if(!dry85(c))return false
  c.energy=Math.min(100,c.energy+20)
  bag85(c).drink=0
  c.ads46=(c.ads46||0)+1
  c.log.unshift('Izotonik · energia +20%')
  return true
}
// v67, decided by the owner: from the second season a short advert stands between two
// matches, once in five of them. One Touch Pro takes it away. A player who has just
// watched one to double the pay is left alone for one match more.
export const every67=5
export function due67(c){
  const r=c.report,n=(c.rest67||0)+1
  return c.stage==='report'&&c.season>1&&!!r&&!r.skipped&&n>=every67&&!(r.pay46&&n===every67)
}
// The report is closed: one match more since the last advert.
export function count67(c){
  if(c.stage==='report'&&c.season>1&&c.report&&!c.report.skipped)c.rest67=(c.rest67||0)+1
}
// The adverts of the phone. The page only asks and gets one word back:
// earned, closed (left too early), none (no advert) — see ios/Rewards.swift.
export function adverts46(w){
  const port=w.webkit?.messageHandlers?.reward
  if(!port)return null
  return {
    online:()=>w.navigator.onLine!==false,
    watch:()=>Promise.resolve(port.postMessage('watch')).catch(()=>'none'),
    cancel:()=>port.postMessage('cancel'),
    // The advert between matches: loaded early (ready), shown at the way on (closed).
    // What is not ready is skipped, nobody waits. `ask` means the consent comes first.
    prepare:()=>Promise.resolve(port.postMessage('prepare')).catch(()=>'none'),
    rest:()=>Promise.resolve(port.postMessage('rest')).catch(()=>'none'),
    // Does the law of this country ask for a way to change the consent?
    options:()=>Promise.resolve(port.postMessage('options')).then(v=>v==='required',()=>false),
    privacy:()=>port.postMessage('privacy')
  }
}
