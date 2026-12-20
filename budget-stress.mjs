// Fixed sporting paths. Replay the same annual income and expenses in pairs.
// This isolates the optional reward without simulating extra sports results.
import {readFileSync,writeFileSync} from 'node:fs'
const runs=JSON.parse(readFileSync('balance.json'))
const rows=[]
for(const [i,run] of runs.entries()){
 for(let j=0;j<18;j++){
  const factor=.8+.4*j/17
  const wallets=[0,0]
  let previous={gross:0,ad:0,cash:0}
  const balances=[]
  for(const year of run.years){
    const income=year.gross-previous.gross
    const outlay=Math.max(0,income-year.cash+previous.cash)*factor
    for(const ads of [0,1])wallets[ads]+=income+ads*(year.ad-previous.ad)-outlay
    balances.push(wallets.map(x=>Math.round(x*100)))
    previous=year
  }
  rows.push({run:i,expenseFactor:factor,ratio10:balances[9][1]/balances[9][0],min:Math.min(...balances.flat()),balances})
 }
}
writeFileSync('budget-stress.json',JSON.stringify(rows))
console.log(rows.length*2,rows.filter(r=>r.min<0).length,rows.filter(r=>r.ratio10>1.5).length,Math.max(...rows.map(r=>r.ratio10)))
