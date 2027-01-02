// v90: a career in a third of the room, with nothing lost. The heavy parts of a career are
// lists in which most of a line follows from another one: a table from the results, the
// matches of a round from the draw, a rating from goals and wins. Only what does not follow
// is written, as letters, column by column, because the phone packs equal things best when
// they stand together. Everything else stays the JSON it has always been.
//
// The rules of the draw, of a table and of the numbers of players stand here once more.
// They belong to the FORM of the file and must never change, even when the game does.
// The writer checks every line against them, so a career that follows other rules, or has
// a shape nobody expected, is written plainly in that part.
import {world90,version90,player90,stateDraw96} from './lands90.mjs'

// ---- Numbers as letters ------------------------------------------------------
// 91 letters that JSON leaves alone. The first 78 stand for themselves, the others open
// a number of two, four or six letters. Anything else does not fit and throws.
const base=91,letter=v=>v<57?v+35:v+36,digit=x=>x<92?x-35:x-36
function put(out,v){
 if(v>=0&&v<78&&v===(v|0)){out.push(letter(v));return}
 need(Number.isInteger(v)&&v>=78&&v<base**5)
 v-=78
 if(v<910){out.push(letter(78+Math.floor(v/base)),letter(v%base));return}
 const n=v<2*base**3?3:5
 out.push(letter(n===3?88+Math.floor(v/base**3):90))
 for(let k=base**(n-1);k>=1;k/=base)out.push(letter(Math.floor(v/k)%base))
}
// All numbers of a column, and the same one after another.
function numbers(text){
 const list=[],n=text.length
 for(let i=0;i<n;){
  const v=digit(text.charCodeAt(i++))
  if(v<78)list.push(v)
  else if(v<88)list.push(78+(v-78)*base+digit(text.charCodeAt(i++)))
  else{
   let sum=v===90?0:v-88
   for(let k=v===90?5:3;k;k--)sum=sum*base+digit(text.charCodeAt(i++))
   list.push(78+sum)
  }
 }
 return list
}
const reader=text=>{const list=numbers(text);let i=0;return ()=>list[i++]}
const text=out=>{let s='';for(let i=0;i<out.length;i+=8192)s+=String.fromCharCode.apply(null,out.slice(i,i+8192));return s}
const fold=v=>v<0?-2*v-1:2*v,unfold=v=>v%2?-(v+1)/2:v/2
const need=ok=>{if(!ok)throw Error()}
const columns=names=>Object.fromEntries(names.split(' ').map(k=>[k,[]]))
const texts=out=>Object.fromEntries(Object.entries(out).map(([k,v])=>[k,text(v)]))
const readers=part=>Object.fromEntries(Object.entries(part).map(([k,v])=>[k,reader(v)]))

// ---- Players -----------------------------------------------------------------
// Everybody was born in a club, at one of its eleven places. After twenty seasons the next
// one stands there: his turn, counted from the one who should stand there this season.
const people=[[1,0,536],[1000001,536,692],[2000001,692,2692]],size=[5896,1e6,22000]
const due=(k,index,season)=>k===1?0:Math.floor((index*13%20+season-1)/20)
function born(id,season){
 const k=id<1000001?0:id<2000001?1:2,n=id-people[k][0],index=n%size[k],club=people[k][1]+Math.floor(index/11)
 need(id>0&&Number.isInteger(id)&&club<people[k][2])
 return [club,fold(due(k,index,season)-Math.floor(n/size[k]))*11+index%11]
}
function person(club,x,season){
 const k=club<536?0:club<692?1:2,index=(club-people[k][1])*11+x%11
 return people[k][0]+index+(due(k,index,season)-unfold(Math.floor(x/11)))*size[k]
}

// ---- Lines of players --------------------------------------------------------
// A list 'club.player' → numbers. Lines of one club that follow each other are one run.
// A man is named by his place among those of the team who have not been named yet, so a
// team in its usual order is a row of zeros. 11 is the player himself, 12 somebody else.
let club=0,man=0
function split(key){
 let v=0,from=0
 club=-1
 for(let i=0;i<key.length;i++){
  const x=key.charCodeAt(i)
  if(x===46&&club<0&&i){club=v;v=0;from=i+1}
  else{need(x>47&&x<58&&(v||i===from));v=v*10+x-48}
 }
 need(club>=0&&from<key.length)
 man=v
}
const squad=(rosters,club)=>Array.isArray(rosters?.[club])?rosters[club]:[]
// Writes the names and gives back the runs, [club, from, to], and the place of every man.
function names(o,keys,rosters,season,code){
 const runs=[],places=[],left=[]
 let run=null,team=null
 for(let i=0;i<keys.length;i++){
  split(keys[i])
  if(run?.[0]!==club){
   if(run)put(o.count,run[2]-run[1])
   runs.push(run=[club,i,i]);team=squad(rosters,club)
   put(o.club,code(club));left.length=0
   for(let j=0;j<11;j++)left.push(j)
  }
  run[2]=i+1
  let at=0
  if(man)while(at<left.length&&team[left[at]]!==man)at++
  if(!man){o.man.push(letter(11));places.push(11)}
  else if(at<left.length){
   o.man.push(letter(at));places.push(left[at])
   for(;at<left.length-1;at++)left[at]=left[at+1]
   left.pop()
  }else{
   const [home,x]=born(man,season)
   o.man.push(letter(12));put(o.home,home===club?0:home+1);put(o.other,x);places.push(x%11)
  }
 }
 if(run)put(o.count,run[2]-run[1])
 put(o.runs,runs.length)
 return [runs,places]
}
// The same the other way: `cache` keeps the keys of a team, which stand in many lists.
function named(r,cache,rosters,season,clubOf){
 const runs=[],places=[],keys=[],left=[]
 for(let n=r.runs();n;n--){
  const club=clubOf(r.club()),own=cache[club]??=squad(rosters,club).map(id=>club+'.'+id),from=keys.length
  left.length=0
  for(let j=0;j<11;j++)left.push(j)
  for(let k=r.count();k;k--){
   let at=r.man()
   if(at<11){
    const j=left[at]
    keys.push(own[j]);places.push(j)
    for(;at<left.length-1;at++)left[at]=left[at+1]
    left.pop()
   }else if(at===11){keys.push(club+'.0');places.push(11)}
   else{
    const home=r.home(),x=r.other()
    keys.push(club+'.'+person(home?home-1:club,x,season));places.push(x%11)
   }
  }
  runs.push([club,from,keys.length])
 }
 return [runs,places,keys]
}

// ---- Matches -----------------------------------------------------------------
// Who should play next, two clubs at a time: the rounds of a league, the draw of a European
// cup, the ladder of a cup. Anything else is written with both clubs.
function* fixtures(e){
 const {ids,rule90,late90,draw27}=e
 if(e.kind==='league'){
  const a=ids.length%2?[-1,...ids]:ids,half=a.length-1,after=late90?rule90.split.after:Infinity
  for(let k=0;half>0;k++){
   if(k>=after){
    if(!late90[k-after])return
    yield* late90[k-after]
   }else for(let i=0,turn=k%half,back=Math.floor(k/half)%2===1;i<a.length/2;i++){
    const at=j=>a[j?(j-1-turn+half)%half+1:0],x=at(i),y=at(half-i)
    if(x>=0&&y>=0)yield ((i||turn)%2===1)!==back?[y,x]:[x,y]
   }
  }
 }else if(draw27)for(const round of draw27)yield* round
 else if(e.state96)for(const round of stateDraw96(e.state96,ids))yield* round
 // The highest power of two is counted in whole numbers: a logarithm may differ between phones.
 else if(e.kind==='cup')for(let alive=ids,step=0;alive.length>1;step++){
  const n=e.play90?e.play90[step]:2*(alive.length-2**(31-Math.clz32(alive.length-1))),won=[]
  if(!(n>1))return
  for(let i=0;i<n;i+=2)won.push(yield [alive[i],alive[i+1]])
  alive=won.concat(alive.slice(n))
 }
}
// The results of every club: matches, won, drawn, goals, goals against, clean sheets, form.
// Clubs stand in the order of their first match.
const marks=' ZPR'
function tally(games,n){
 const all=new Map(),of=id=>{let l=all.get(id);if(!l)all.set(id,l=[0,0,0,0,0,0,0]);return l}
 for(let i=0;i<n;i++){
  const [a,b,x,y]=games[i]
  for(let turn=0;turn<2;turn++){
   const l=of(turn?b:a),g=turn?y:x,h=turn?x:y
   l[0]++;l[3]+=g;l[4]+=h
   if(g>h)l[1]++;else if(g===h)l[2]++
   if(!h)l[5]++
   l[6]=(l[6]*4+(g>h?1:g<h?2:3))&1023
  }
 }
 return all
}
const forms=[],form=x=>forms[x]??=[256,64,16,4,1].map(k=>marks[Math.floor(x/k)%4]).join('').trim()
// The line of a club in a table, as the game keeps it: nothing where nothing was.
function row([n,won,drawn,g,h,,f]){
 const lost=n-won-drawn,line=[3*won+drawn,g,h,form(f)]
 if(n)line.push(won||null)
 if(drawn||lost)line.push(drawn||null)
 if(lost)line.push(lost)
 return line
}
const zero=[0,0,0,0,0,0,0]
// Stage 3 C2: `late` are all games of a cup whose table counts only its groups. A club that came in after them
// (a third of the main cup of a continent) has an empty line there, as the game gives it one.
function tableOf(ids,all,late){
 const table={}
 for(const id of ids)table[id]=row(all.get(id)||zero)
 for(const [id,l] of all)if(!table[id])table[id]=row(l)
 if(late)for(const id of late.keys())if(!table[id])table[id]=row(zero)
 return table
}
// v96: the summer cup of the north gives a point more to the winner of the penalties after a level group game.
// The event keeps those winners in order (pens96), so its table follows from the results and them.
const shoot=(e,table)=>{if(Array.isArray(e.pens96))for(const id of e.pens96)if(Array.isArray(table[id]))table[id][0]++;return table}
const before=(e,count)=>Array.isArray(e.pre96)&&e.group?Math.min(count,e.pre96.reduce((sum,n)=>sum+n/2,0)):0
const sameTable=(a,b)=>{
 const keys=Object.keys(a)
 return keys.length===Object.keys(b).length&&keys.every(k=>Array.isArray(b[k])&&a[k].length===b[k].length&&a[k].every((v,i)=>v===(b[k][i]??null)))
}
// What the ratings of a man add up to, before luck: 62.5 for a match, 5 for a win, 12 for a
// goal and 8 for an assist. Only the difference is written.
const mean=(games,won,g,a)=>Math.floor(62.5*games)+5*won+12*g+8*a
const eventColumns='games counted runs swap goals pens club count man home other plain g a star rate days clean'
function writeEvent(o,e,rosters,season){
 const {games,stats}=e,draw=fixtures(e),seats=new Map(),seat=id=>{if(!seats.has(id))seats.set(id,seats.size);return seats.get(id)}
 need(Array.isArray(games)&&Array.isArray(e.ids)&&stats&&typeof stats==='object'&&!Array.isArray(stats)&&e.table)
 for(const id of e.ids){need(Number.isInteger(id)&&id>=0);seat(id)}
 let known=draw.next().value,odd=0,late=0
 const swaps=[],pens=[]
 for(let i=0;i<games.length;i++){
  const game=games[i],[a,b,x,y,p]=game
  need(game.length===5&&(p==null||p===a||p===b)&&a!==b)
  if(!known||known[0]!==a||known[1]!==b){
   for(const id of [a,b])if(!seats.has(id)){need(Number.isInteger(id)&&id>=0);seat(id);swaps.push([-1,id])}
   swaps.push([i-odd,seat(a),seat(b)]);odd=i+1
  }
  put(o.goals,(x+y)*(x+y+1)/2+y);need(x>=0&&y>=0&&Number.isInteger(x)&&Number.isInteger(y))
  if(p!=null){pens.push(2*(i-late)+(p===b?1:0));late=i+1}
  known=known&&draw.next(p??(x>y?a:b)).value
 }
 put(o.games,games.length)
 put(o.swap,swaps.length)
 for(const s of swaps)for(const v of s)put(o.swap,v+1)
 put(o.pens,pens.length);for(const v of pens)put(o.pens,v)
 // A table that does not follow from the results stays as it is.
 const all=tally(games,games.length),rows=Object.values(e.table)
 const n=e.group?rows.reduce((sum,l)=>sum+(l?.[4]||0)+(l?.[5]||0)+(l?.[6]||0),0)/2:games.length
 // v96: a cup with rounds before its groups: the table counts the games after them.
 const skip=before(e,games.length)
 const follows=Number.isInteger(n)&&skip+n<=games.length&&sameTable(shoot(e,skip?tableOf(e.ids,tally(games.slice(skip),n),all):tableOf(e.ids,n===games.length?all:tally(games,n),n===games.length?null:all)),e.table)
 put(o.counted,follows?n+1:0)
 // The lines of the players: the clubs in the order of their first match.
 const order=[...all.keys()],place=new Map(order.map((id,i)=>[id,i])),lines=Object.values(stats)
 let next=0
 const [runs,places]=names(o,Object.keys(stats),rosters,season,id=>{
  const at=place.get(id),code=order[next]===id?0:at+1
  next=at+1
  return code
 })
 for(const [id,from,to] of runs){
  const [games,won,,,,clean]=all.get(id)
  let usual=true
  for(let i=from;i<to;i++)if(lines[i][2]!==games||lines[i][5]!==(places[i]===10?clean:0))usual=false
  o.plain.push(letter(usual?0:1))
  for(let i=from;i<to;i++){
   const l=lines[i],g=l[0],a=l[1],m=l[2]
   need(l.length===6&&Number.isInteger(l[3]))
   put(o.g,g);put(o.a,a);put(o.star,l[4])
   // 0 stands for a line without a rating.
   put(o.rate,l[3]?fold(l[3]-mean(m,Math.round(won*m/games),g,a))+1:0)
   if(!usual){put(o.days,m);put(o.clean,l[5])}
  }
 }
 return follows
}
function readEvent(r,cache,e,rosters,season){
 const draw=fixtures(e),seats=e.ids.slice(),games=[],swaps=[],pens=[]
 const count=r.games()
 for(let n=r.swap(),at=0;n;n--){
  const x=r.swap()
  if(!x)seats.push(r.swap()-1)
  else{at+=x-1;swaps.push([at++,seats[r.swap()-1],seats[r.swap()-1]])}
 }
 for(let n=r.pens(),at=0;n;n--){const x=r.pens();at+=x>>1;pens.push([at++,x&1])}
 let known=draw.next().value,s=0,q=0
 for(let i=0;i<count;i++){
  let pair=known
  if(swaps[s]?.[0]===i)pair=swaps[s++].slice(1)
  const [a,b]=pair,v=r.goals(),sum=Math.floor((Math.sqrt(8*v+1)-1)/2),y=v-sum*(sum+1)/2,x=sum-y
  const p=pens[q]?.[0]===i?pens[q++][1]?b:a:null
  games.push([a,b,x,y,p])
  known=known&&draw.next(p??(x>y?a:b)).value
 }
 e.games=games
 const all=tally(games,count),n=r.counted()-1
 const skip=before(e,count)
 if(n>=0)e.table=shoot(e,skip?tableOf(e.ids,tally(games.slice(skip),n),all):tableOf(e.ids,n===count?all:tally(games,n),n===count?null:all))
 const order=[...all.keys()],stats=e.stats={}
 let next=0
 const [runs,places,keys]=named(r,cache,rosters,season,code=>order[(next=code||next+1)-1])
 for(const [id,from,to] of runs){
  const [games,won,,,,clean]=all.get(id),usual=!r.plain()
  for(let i=from;i<to;i++){
   const g=r.g(),a=r.a(),star=r.star(),rate=r.rate(),m=usual?games:r.days(),c=usual?places[i]===10?clean:0:r.clean()
   stats[keys[i]]=[g,a,m,rate&&unfold(rate-1)+mean(m,Math.round(won*m/games),g,a),star,c]
  }
 }
}
function writeEvents(w,season){
 const o={kind:[],...columns(eventColumns)},core=[]
 for(const e of w.events){
  const before=Object.values(o).map(v=>v.length)
  try{
   const follows=writeEvent(o,e,w.rosters,season)
   core.push({...e,games:0,stats:0,...(follows?{table:0}:{})});put(o.kind,1)
  }catch{
   // This one stands in the file as it is.
   Object.values(o).forEach((v,i)=>v.length=before[i])
   core.push(e);put(o.kind,0)
  }
 }
 return [texts(o),core]
}
function readEvents(part,cache,w,season){
 const r=readers(part)
 for(const e of w.events)if(r.kind())readEvent(r,cache,e,w.rosters,season)
}

// ---- The book of records -----------------------------------------------------
// Men of one place are alike wherever they play, so their goals stand together, and each
// number is the difference from what the lines before promise. `guess` says how much of
// one number comes with another one.
const guess=()=>{let sum=0,all=0;return {of:x=>all?Math.round(x*sum/all):0,saw(v,x){sum+=v;all+=x}}}
// What a number of a line leans on: goals, assists and clean sheets on the matches, the
// awards on goals and assists, the best season on the goals.
const leans=[['g',0,l=>l[2]],['a',1,l=>l[2]],['clean',5,l=>l[2]],['star',4,l=>3*l[0]+l[1]],['best',6,l=>l[0]]]
const byPlace=(places,go)=>{
 const groups=Array.from({length:12},()=>[])
 places.forEach((j,i)=>groups[j].push(i))
 for(const group of groups){const [g,a,clean,star,best]=leans.map(guess);go(group,[g,a,clean,star,best])}
}
// The average of a rating to two places. few90 rounds the book of foreign clubs to it.
const hundredths=(rate,m)=>Math.round(10*rate/Math.max(1,m)),rated=(k,m)=>Math.round(k*m/10)
function writeRecords(w,season){
 const o=columns('runs club count man home other round m rate off g a clean star best'),lines=Object.values(w.records)
 need(typeof w.records==='object'&&!Array.isArray(w.records))
 let last=-1
 const [runs,places]=names(o,Object.keys(w.records),w.rosters,season,club=>{const d=fold(club-last-1);last=club;return d}),seen=[]
 for(const [club,from,to] of runs){
  const luck=seen[club]??=[200,100]
  let odd=0
  for(let i=from;i<to;i++){const [,,m,rate]=lines[i];need(lines[i].length===7&&lines[i].every(Number.isInteger));if(rated(hundredths(rate,m),m)!==rate)odd++}
  // A club with few exact ratings has two places for all, and what is missing for these.
  const round=2*odd<to-from
  o.round.push(letter(round?1:0))
  for(let i=from;i<to;i++){
   const [g,a,m,rate]=lines[i],extra=12*g+8*a,rest=rate-extra-60*m
   put(o.m,m)
   if(round){put(o.rate,fold(hundredths(rate,m)-hundredths(extra+60*m+Math.round(m*luck[0]/luck[1]),m)));put(o.off,fold(rate-rated(hundredths(rate,m),m)))}
   else put(o.rate,fold(rest-Math.round(m*luck[0]/luck[1])))
   luck[0]+=rest;luck[1]+=m
  }
 }
 byPlace(places,(group,guesses)=>leans.forEach(([k,n,x],j)=>{
  for(const i of group){const l=lines[i],lean=x(l);put(o[k],fold(l[n]-guesses[j].of(lean)));guesses[j].saw(l[n],lean)}
 }))
 return texts(o)
}
function readRecords(part,cache,w,season){
 const r=readers(part),records={}
 let last=-1
 const [runs,places,keys]=named(r,cache,w.rosters,season,d=>last+=unfold(d)+1),lines=keys.map(()=>[0,0,r.m(),0,0,0,0]),seen=[]
 byPlace(places,(group,guesses)=>leans.forEach(([k,n,x],j)=>{
  for(const i of group){const l=lines[i],lean=x(l);l[n]=unfold(r[k]())+guesses[j].of(lean);guesses[j].saw(l[n],lean)}
 }))
 for(const [club,from,to] of runs){
  const round=r.round(),luck=seen[club]??=[200,100]
  for(let i=from;i<to;i++){
   const l=lines[i],[g,a,m]=l,extra=12*g+8*a+60*m,more=Math.round(m*luck[0]/luck[1])
   l[3]=round?rated(unfold(r.rate())+hundredths(extra+more,m),m)+unfold(r.off()):unfold(r.rate())+extra+more
   luck[0]+=l[3]-extra;luck[1]+=m
   records[keys[i]]=l
  }
 }
 return records
}

// ---- The squads --------------------------------------------------------------
function writeRosters(w,season){
 const o=columns('size home place'),{rosters}=w
 need(Array.isArray(rosters))
 for(let club=0;club<rosters.length;club++){
  const team=rosters[club]
  need(team==null||Array.isArray(team))
  put(o.size,team?team.length+1:0)
  if(team)for(let j=0;j<team.length;j++){
   const [home,x]=born(team[j],season)
   put(o.home,home===club?0:home+1);put(o.place,x-x%11+(x-j%11+11)%11)
  }
 }
 return texts(o)
}
function readRosters(part,season){
 const r=readers(part)
 return Array.from({length:part.size.length},(_,club)=>{
  const n=r.size()
  return n?Array.from({length:n-1},(_,j)=>{const home=r.home(),x=r.place();return person(home?home-1:club,x-x%11+(x+j)%11,season)}):null
 })
}

// ---- The archive of the world ------------------------------------------------
// One row of a season: a competition, its winner and the three best men with their numbers.
function writeYears(w,season){
 const o=columns('rows name winner best home place'),list=[],known=new Map(),odd=[],years=[]
 need(Array.isArray(w.history))
 for(const year of w.history){
  need(Array.isArray(year.history))
  years.push({...year,history:0});put(o.rows,year.history.length)
  let last=-1
  for(const line of year.history){
   const before=Object.values(o).map(v=>v.length)
   try{
    const [name,winner,...best]=line
    need(line.length===5&&typeof name==='string'&&best.every(b=>b===null||b.length===2))
    if(!known.has(name)){known.set(name,list.length);list.push(name)}
    put(o.name,fold(known.get(name)-last-1)+1)
    need(winner===null||Number.isInteger(winner)&&winner>=0);put(o.winner,winner===null?0:winner+1)
    best.forEach((b,j)=>{
     const same=b&&j===2&&b[0]===best[0]?.[0]
     put(o.best,b?2*b[1]+1+(same?1:0):0);need(!b||Number.isInteger(b[1])&&b[1]>=0&&Number.isInteger(b[0]))
     if(b&&!same){
      // The player himself has the number 0.
      const [home,x]=b[0]?born(b[0],season):[0,0]
      put(o.home,b[0]?home+1:0);if(b[0])put(o.place,x)
     }
    })
    last=known.get(name)
   }catch{Object.values(o).forEach((v,j)=>v.length=before[j]);put(o.name,0);odd.push(line)}
  }
 }
 return {...texts(o),list,odd,years}
}
function readYears({list,odd,years,...part},season){
 const r=readers(part)
 let at=0
 for(const year of years){
  let last=-1
  year.history=Array.from({length:r.rows()},()=>{
   const code=r.name()
   if(!code)return odd[at++]
   last+=unfold(code-1)+1
   const winner=r.winner(),line=[list[last],winner?winner-1:null]
   for(let j=0;j<3;j++){
    const v=r.best()
    if(!v){line.push(null);continue}
    const same=v%2===0,home=same?0:r.home()
    line.push([same?line[2][0]:home?person(home-1,r.place(),season):0,(v-1)>>1])
   }
   return line
  })
 }
 return years
}

// ---- The player's own matches ------------------------------------------------
// Lines of one kind as columns: whole numbers and words by their number in a list, the rest
// as JSON. Lines inside lines are columns once more. A list in the order of first use makes
// two columns that say the same, a club and its name, one and the same row of letters.
const flat=v=>typeof v==='string'||Number.isInteger(v)&&v>=0
function writeLines(rows){
 const shapes=new Map(),shape=[],cells={}
 for(const row of rows){
  need(row&&typeof row==='object'&&!Array.isArray(row))
  const keys=Object.keys(row).filter(k=>row[k]!==undefined),name=JSON.stringify(keys)
  if(!shapes.has(name))shapes.set(name,[shapes.size,keys])
  put(shape,shapes.get(name)[0])
  for(const k of keys)(cells[k]??=[]).push(row[k])
 }
 const rest={}
 for(const [k,list] of Object.entries(cells)){
  if(list.every(v=>v&&typeof v==='object'&&!Array.isArray(v)))rest[k]={lines:writeLines(list)}
  else if(list.every(flat)){
   const known=new Map(),out=[]
   for(const v of list){if(!known.has(v))known.set(v,known.size);put(out,known.get(v))}
   if(known.size*3<list.length||typeof list[0]==='string')rest[k]={list:[...known.keys()],at:text(out)}
   else{const own=[];for(const v of list)put(own,v);rest[k]={own:text(own)}}
  }else rest[k]={plain:list}
 }
 return {shapes:[...shapes.values()].map(([,keys])=>keys),shape:text(shape),cells:rest}
}
function readLines({shapes,shape,cells}){
 const next={}
 for(const [k,{lines,list,at,own,plain}] of Object.entries(cells)){
  const all=lines?readLines(lines):plain,r=all?null:reader(at??own)
  let i=0
  next[k]=all?()=>all[i++]:list?()=>list[r()]:r
 }
 const kind=reader(shape),out=[]
 // Every letter of `shape` is one line; a career never has more than 78 kinds of them.
 for(let i=0;i<shape.length;i++){const row={};for(const k of shapes[kind()])row[k]=next[k]();out.push(row)}
 return out
}

// ---- The file ----------------------------------------------------------------
// Three texts can hold a career.
//  plain   the JSON of the career, as always. A career that still plays with the countries
//          of package 88 stays like this, and an older game goes on with it.
//  shut    the same JSON for a career with more countries, written at the same speed. Only
//          `archive` stands in a box: every game since package 28 walks through that list
//          first, stops there and leaves the file alone. Later games look at the version.
//  packed  the small one, for the cloud. Making it takes several times as long as JSON, so
//          it is not made after every match.
export const disk90=c=>version90(c)>2?JSON.stringify({...c,archive:{shut90:c.archive===undefined?0:c.archive}}):JSON.stringify(c)
// Every part on its own: one that does not fit stays in `core` as it is.
const writers={
 events(c,core){const [part,list]=writeEvents(c.world,c.season);core.world.events=list;return part},
 records(c,core){const part=writeRecords(c.world,c.season);core.world.records=0;return part},
 rosters(c,core){const part=writeRosters(c.world,c.season);core.world.rosters=0;return part},
 years(c,core){const part=writeYears(c.world,c.season);core.world.history=0;return part},
 matches(c,core){need(Array.isArray(c.history));const part=writeLines(c.history);need(part.shapes.length<78);core.history=0;return part}
}
const openers={
 rosters(part,c){c.world.rosters=readRosters(part,c.season)},
 events(part,c,cache){readEvents(part,cache,c.world,c.season)},
 records(part,c,cache){c.world.records=readRecords(part,cache,c.world,c.season)},
 years(part,c){c.world.history=readYears(part,c.season)},
 matches(part,c){c.history=readLines(part)}
}
// The first version of the world whose game can open the small text.
const since=4
// Part by part, so that the cloud can take a breath between them.
function* writing(c){
 if(!Array.isArray(c?.world?.events))return JSON.stringify(c)
 const parts={},core={...c,world:{...c.world}},v=Math.max(since,version90(c))
 for(const [name,write] of Object.entries(writers)){
  try{parts[name]=write(c,core)}catch{}
  yield
 }
 // `stage`, `ability` and the version stand at the top, where every game since package 57
 // looks for them: an older one finds a career there, from a world it does not know.
 return '{"lean90":'+v+','+JSON.stringify({stage:c.stage,ability:c.ability,world:{version:v},parts,core}).slice(1)
}
function* opening(text){
 const file=JSON.parse(text)
 if(!file?.lean90){
  const box=file?.archive?.shut90
  if(box===0)delete file.archive;else if(box!==undefined)file.archive=box
  return file
 }
 // One from a newer game comes back as it is, with the version that keeps it closed.
 if(file.lean90>world90)return file
 const cache=[]
 for(const [name,open] of Object.entries(openers))if(file.parts[name]){yield;open(file.parts[name],file.core,cache)}
 return file.core
}
const now=steps=>{let x;do x=steps.next();while(!x.done);return x.value}
const slowly=async(steps,rest)=>{for(;;){const x=steps.next();if(x.done)return x.value;await rest()}}
export const write90=c=>now(writing(c))
export const read90=text=>now(opening(text))
// ---- The cloud ---------------------------------------------------------------
// The text of the phone made small for the cloud, and the same text again. The small one is
// opened once before it leaves: if it does not give the same save to the letter, the save
// travels as it is.
export const pack90=async(text,rest,c=read90(text))=>{
 await rest()
 // Whatever goes wrong here must not keep the copy from being sent.
 const small=await slowly(writing(c),rest).catch(()=>text)
 return await unpack90(small,rest).catch(()=>null)===text?small:text
}
export const unpack90=async(text,rest)=>text.startsWith('{"lean90":')?disk90(await slowly(opening(text),rest)):text

// ---- A shorter book ----------------------------------------------------------
// What follows changes the career itself, a little, and works only for one that has the new
// countries: the oracle and the careers of package 88 never see it. `h` are the tools40.
const wide=c=>version90(c)>2
// A club far away: not one the player has ever played for, not in the country he plays in
// or comes from, and no national team.
function abroad(c,h){
 const w=c.world,mine=new Set([w.me,w.loan?.id,c.home35?.id,...h.nations]),near=new Set([w.me,w.nation].map(h.country))
 for(const key in w.records)if(key.endsWith('.0'))mine.add(parseInt(key))
 near.delete(-1)
 const known=[]
 return club=>known[club]??=!mine.has(club)&&!near.has(h.country(club))
}
const bookOf=w=>Object.entries(w.records).map(([key,l])=>{const at=key.indexOf('.');return {key,club:+key.slice(0,at),id:+key.slice(at+1),l}})
// The page of the best of all time shows ten names, of the whole world, of one position, of
// the player's country or of his age. Twice as many are safe here.
const fame=20,lists=[s=>s[0],s=>s[1],s=>s[0]+s[1],s=>s[4],s=>s[3]/Math.max(1,s[2])]
function famous(self,men,keep,exact){
 const roles=new Set(men.map(m=>m.p.role)),groups=[men,...[...roles].map(r=>men.filter(m=>m.p.role===r)),men.filter(m=>m.p.country===self.country),men.filter(m=>m.p.age===self.age)]
 for(const group of groups)for(const sum of lists){
  const marks=Float64Array.from(group,m=>sum(m.s)),edge=marks.slice().sort().at(-fame)??0
  for(let i=0;i<marks.length;i++)if(marks[i]>=edge){keep.add(group[i].id);if(sum===lists[4])exact.add(group[i].id)}
 }
}
// gone: the lines of men who stopped and whom no page shows any more. They played far away
// and are among the best nowhere; trim40 still keeps the best of every club. exact:
// the men on a list of ratings. Theirs stay as they are.
export function short90(c,h){
 if(!wide(c))return {gone:new Set(),exact:new Set(),low:new Set()}
 const lines=bookOf(c.world),away=abroad(c,h),teams=new Set(h.nations),men=new Map(),keep=new Set(),exact=new Set()
 for(const x of lines)if(x.id){
  x.away=away(x.club)
  const team=teams.has(x.club)
  // Whoever played near the player stays with all his lines.
  if(!x.away&&!(team&&x.club!==c.world.nation))keep.add(x.id)
  if(team)continue
  let m=men.get(x.id)
  if(!m)men.set(x.id,m={id:x.id,s:[0,0,0,0,0],p:h.athlete(c,x.id)})
  for(let i=0;i<5;i++)m.s[i]+=x.l[i]
 }
 famous(h.athlete(c,0),[...men.values()],keep,exact)
 // v96: with the leagues of two more continents the book of three careers would not fit the
 // cloud. `low`: the lines of a man who has only ever played far away below the first level
 // (or for a guest club) and stands on no list. They are not carried: his club keeps its best
 // scorer (25 goals and more), and a man who plays on is written again from the next season
 // on. Whoever is near the player, famous or has played higher keeps every line, so no list
 // of a page changes.
 const low=new Set(),whole=new Map(),far=[],top={}
 if(h.far96)for(const x of lines)if(x.id){whole.set(x.id,(whole.get(x.id)??true)&&x.away&&!teams.has(x.club)&&(far[x.club]??=h.far96(c,x.club)));if(x.l[0]>=25)top[x.club]=Math.max(top[x.club]||0,x.l[0])}
 for(const x of lines)if(x.id&&whole.get(x.id)&&!keep.has(x.id)&&(x.id<1000001||x.id>=h.first96)&&x.l[0]!==top[x.club])low.add(x.key)
 return {exact,low,gone:new Set(lines.filter(x=>x.away&&!keep.has(x.id)&&men.get(x.id).p.retired).map(x=>x.key))}
}
// The book in one order, club by club and man by man as they stand in the team: then hardly
// a name has to be written. The rating of the others far away keeps two places, the pages
// show one.
export function tidy90(c,h,exact){
 if(!wide(c))return
 const w=c.world,away=abroad(c,h),lines=bookOf(w)
 for(const x of lines){
  const at=x.id?w.rosters[x.club]?.indexOf(x.id)??-1:-2
  x.at=at===-1?99:at
  if(x.l[2]&&away(x.club)&&!exact.has(x.id))x.l[3]=rated(hundredths(x.l[3],x.l[2]),x.l[2])
 }
 lines.sort((a,b)=>a.club-b.club||a.at-b.at||a.id-b.id)
 w.records=Object.fromEntries(lines.map(x=>[x.key,x.l]))
}
// Lines of a finished season without ratings and stars, in lower leagues and cups far away.
// Not in use: the pages of these leagues would lose two of their five lists.
export function light90(c,h){
 if(!wide(c))return
 const w=c.world,away=abroad(c,h)
 w.events.forEach((e,d)=>{
  if(d<w.divisions.length?h.level(d)>1:e.kind==='cup'&&e.ids.every(away))
   for(const key in e.stats)if(away(parseInt(key)))e.stats[key][3]=e.stats[key][4]=0
 })
}
