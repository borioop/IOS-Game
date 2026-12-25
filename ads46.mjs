// v46: the only places where an advert gives something: the pay after a match and,
// since v62, a second training before the next match. Both wait for a tap, a refusal
// takes nothing away. The drink of the day was withdrawn by the owner in v65.
import {account} from './world.mjs'
import {trainingKey,sick54} from './career.mjs'
import {full35} from './growth35.mjs'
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
  return c.stage==='hub'&&!c.event&&c.seed==null&&!sick54(c)&&c.trainingKey===trainingKey(c)&&c.extra62!==trainingKey(c)&&[0,1,2,3,4].some(i=>!full35(c,i))
}
export function open62(c){
  if(!extra62(c))return false
  c.extra62=trainingKey(c)
  delete c.trainingKey
  c.ads46=(c.ads46||0)+1
  return true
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
    // Does the law of this country ask for a way to change the consent?
    options:()=>Promise.resolve(port.postMessage('options')).then(v=>v==='required',()=>false),
    privacy:()=>port.postMessage('privacy')
  }
}
