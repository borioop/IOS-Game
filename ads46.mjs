// v46: the only two places where an advert gives something: the wages of a
// match and one drink a day. Both wait for a tap, a refusal takes nothing away.
import {account} from './world.mjs'
const cents=n=>Math.round(n*100)/100
// Wages, goals, assists and the win. Sponsors, the armband, fees, prizes and
// companies are never doubled.
export function offer46(c){
  const r=c.report
  return c.stage==='report'&&c.world&&r&&!r.skipped&&!r.pay46&&c.rewardBase>0?cents(c.rewardBase):0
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
export const day46=(d=new Date())=>[d.getFullYear(),d.getMonth()+1,d.getDate()].join('-')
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
