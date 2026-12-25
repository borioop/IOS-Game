// v65: savings left the game: one account, no second pocket. Money put aside in an
// older save comes back once, with the profit of a sponsor programme still running.
const round=n=>Math.round(n*100)/100
const gone=/^(Rodzinne wyjazdy|Wpłaty do rezerwy w zł)-/
export function closeSavings65(c){
 if(!c)return 0
 const s=c.savings23,open=c.stage==='report'?c.report?.summary:null
 const gain=s?.plan27?.gain||0,back=round((s?.balance||0)+gain)
 if(s){
  c.cash=round((c.cash||0)+back)
  if(gain&&c.finances?.length)c.finances.at(-1).other=round((c.finances.at(-1).other||0)+gain)
  delete c.savings23
 }
 // The report on the screen counted the part put aside separately.
 if(open?.deposit!=null){
  if(open.deposit){open.total=round(open.total+open.deposit);open.after.cash=c.cash}
  delete open.deposit
 }
 for(const y of c.finances||[]){delete y.deposits;delete y.withdrawals}
 // Two medals counted savings and trips paid from them. Nobody can win them any more.
 for(const id of Object.keys(c.badgeBook||{}))if(gone.test(id))delete c.badgeBook[id]
 return back
}
