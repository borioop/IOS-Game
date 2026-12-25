// Pass-only moments of build-up play: what the picture on the pitch is when
// the ball comes to the hero. Every play is a real situation with its own way
// out. Places are [sideways, metres ahead] from the ball for m=1 and are
// mirrored for m=-1. The shirt nearest to a place takes it, everyone else keeps
// the team shape and stays out of the lanes that lead to an `open` partner.
// The first rival presses. `open:2` is the partner who asks for the ball and
// `run` is where a partner goes once the ball is played to him: nobody moves
// before the kick.
const clamp=(x,a,b)=>Math.max(a,Math.min(b,x))
export const DEEP33=[
  {name:'dwojka',message:'Dwóch na tobie, podaj',
    intros:['Dwóch napastników rusza do pressingu. Bramkarz gra do ciebie!','Rywale podchodzą wysoko. Dwóch zamyka ci środek!'],
    home:[{at:[-14,9],open:1},{at:[.4,16],open:1},{at:[14,8],open:1},{at:[7,28]}],
    away:[{at:[-3.8,6.6]},{at:[4,7]},{at:[2.8,20]},{at:[-9.5,17]},{at:[12.5,18.5]}],speed:[2.4,2.1]},
  {name:'nad',message:'Zagraj górą nad rywalem',high:true,
    intros:['Napastnik rywali wyrasta tuż przed tobą. Z przodu ktoś jest wolny!','Wszystkie krótkie podania zamknięte. Trzeba zagrać nad pressingiem!'],
    home:[{at:[1.2,26],open:2},{at:[-14,15]},{at:[13.5,14]}],
    away:[{at:[.2,3.9]},{at:[-6.8,8.5]},{at:[6.6,8.2]},{at:[-12.4,13]},{at:[12,12.2]},{at:[-6,31]},{at:[8,32]}],speed:[2.1,1.4]},
  {name:'przerzut',message:'Zmień stronę gry',wide:-10,
    intros:['Rywale zagęścili jedną stronę boiska. Na drugiej jest wolne pole!','Pół drużyny rywali przy tobie. Boczny obrońca macha po drugiej stronie!'],
    home:[{at:[23,9],open:2},{at:[-6,13]},{at:[7,19],open:1}],
    away:[{at:[1.4,6.4]},{at:[-5.6,8.4]},{at:[4.6,10.4]},{at:[-3.2,14.4]},{at:[9.6,20.6]},{at:[13,14]}],speed:[2.3,1.7]},
  {name:'linia',message:'Wyjdź spod linii',wide:-24.5,up:4,
    intros:['Pressing przy linii bocznej. Rywale chcą cię zamknąć w narożniku!','Boczny sektor i trzech rywali wokół. Szybka decyzja!'],
    home:[{at:[-1.5,18],open:1},{at:[13,10],open:1},{at:[8,24],open:2}],
    away:[{at:[3.6,5.2]},{at:[8,4]},{at:[4.4,14.4]},{at:[16.6,14]},{at:[2,25]}],speed:[2.4,1.8]},
  {name:'linie',message:'Zagraj między linie',
    intros:['Rywale stoją w dwóch liniach. Między nimi czeka nasz rozgrywający!','Jest dziura między pomocą a obroną rywali. Zagraj tam!'],
    home:[{at:[.6,21],open:2},{at:[-15,13],open:1},{at:[15.5,17]}],
    away:[{at:[1.8,6.8]},{at:[-10.4,12.6]},{at:[-4.9,13.4]},{at:[5.7,13]},{at:[11,12.4]},{at:[-6,30]},{at:[5,31]}],speed:[2.2,1.4]},
  {name:'odbior',message:'Uruchom kontrę',
    intros:['Odbiór pod naszą bramką! Rywale zostali wysoko, skrzydłowy już rusza.','Przejmujemy rzut rożny rywali. Kontra!'],
    home:[{at:[13,16],run:[2,12],open:2},{at:[-6,24],run:[1,9],open:1},{at:[-13,8],open:1}],
    away:[{at:[3.6,5.4]},{at:[-9,-2.5]},{at:[8.5,-3.5]},{at:[-15,-1]},{at:[2.6,37]},{at:[-9,39]},{at:[20,39]}],speed:[2.6,1.8]}
]
export const MID33=[
  {name:'uliczka',message:'Zagraj w uliczkę',
    intros:['Napastnik ustawia się między stoperami. Czeka na prostopadłe podanie!','Masz chwilę w środku pola. Między stoperami jest korytarz!'],
    home:[{at:[.6,25.6],run:[.8,12],open:2},{at:[-14,19],run:[2,11],open:1},{at:[14,13],open:1}],
    away:[{at:[2.2,6.8]},{at:[-6.6,12]},{at:[7,12.6]},{at:[-5.2,27]},{at:[6.2,27.2]},{at:[-15.5,26.6]},{at:[16,26.4]}],speed:[2.2,1.4]},
  {name:'strona',message:'Przerzuć na drugą stronę',wide:-11,
    intros:['Rywale przesunęli się za piłką. Skrzydłowy po drugiej stronie jest sam!','Tłok po naszej stronie. Długi przerzut otworzy całe skrzydło!'],
    home:[{at:[25,11],run:[0,8],open:2},{at:[-5,12],open:1},{at:[8,17]}],
    away:[{at:[1.8,6]},{at:[-8.4,9.4]},{at:[4.4,11.2]},{at:[-1.4,15.4]},{at:[9.6,19]},{at:[14.6,19.4]}],speed:[2.4,1.8]},
  {name:'obieg',message:'Wypuść obiegającego',
    intros:['Skrzydłowy schodzi do środka i ciągnie obrońcę. Boczny obrońca rusza na obieg!','Dwóch na jednego przy linii. Wypuść obiegającego!'],
    home:[{at:[17.5,6],run:[1.5,17],open:2},{at:[10.6,12],open:1},{at:[-3,24]},{at:[-8.5,10],open:1}],
    away:[{at:[3,6.4]},{at:[11.4,14.4]},{at:[4,16]},{at:[-5.4,17]},{at:[17,27.4]},{at:[-3.6,26.4]}],speed:[2.2,1.5]},
  {name:'kontra',message:'Kontra 4 na 3, podaj',
    intros:['Kontra! Czterech naszych na trzech rywali!','Przechwyt w środku pola i mamy przewagę. Skrzydła są wolne!'],
    home:[{at:[-13.5,9],run:[2,16],open:2},{at:[13.5,11],run:[-1,16],open:1},{at:[.5,17],run:[0,8],open:1}],
    away:[{at:[2.4,5.6]},{at:[-6.5,21]},{at:[1.6,24]},{at:[8.6,21.6]},{at:[-9,-6]},{at:[8,-7]},{at:[-2,-9]},{at:[16,-5]}],speed:[2.7,2]},
  {name:'krycie',message:'Znajdź wolnego partnera',
    intros:['Rywale kryją jeden na jednego. Kto się urwał?','Każdy nasz ma swojego obrońcę. Prawie każdy.'],
    home:[{at:[-9,11]},{at:[4.6,11]},{at:[16.5,8.5],open:2},{at:[1,22]}],
    away:[{at:[.4,5]},{at:[-8,9.4]},{at:[3.8,9.3]},{at:[.6,20.2]},{at:[12.4,18]},{at:[-14,20]}],speed:[2.4,1.4]},
  {name:'zaplecy',message:'Dorzuć za plecy obrony',high:true,
    intros:['Linia obrony rywali stoi prawie na środku boiska. Za nią same wolne metry!','Napastnik pokazuje na wolne pole za obroną. Dorzuć mu górą!'],
    home:[{at:[.8,17],run:[.4,14],open:2},{at:[-16,14.6],run:[4,13],open:1},{at:[12,8],open:1}],
    away:[{at:[.6,5]},{at:[-6.4,10]},{at:[6.4,10.4]},{at:[-13.4,18.6]},{at:[-4.6,19.4]},{at:[4.8,19.2]},{at:[13.6,18.4]}],speed:[2.1,1.4]},
  {name:'trojkat',message:'Szybko znajdź trzeciego',
    intros:['Dwóch rywali doskakuje w środku pola. Trzeci partner jest wolny!','Mała gra w środku. Jedno podanie rozrywa pressing!'],
    home:[{at:[-9,5.4],open:1},{at:[8.4,8.6],open:1},{at:[-.8,17.6],open:2},{at:[-15,17]}],
    away:[{at:[-3.8,5.6]},{at:[3.9,6]},{at:[4.4,13.6]},{at:[-6.4,13.4]},{at:[12.6,14]}],speed:[2.5,2.3]}
]
export const plays33=stage=>stage?MID33:DEEP33

// Which picture fits when the attack moves on: near a touchline the ball can
// be switched or played down the line, in the centre it cannot.
export function choose33(stage,random,x){
  const list=plays33(stage),near=Math.abs(x)>6.5
  const pool=list.map((p,i)=>i).filter(i=>near?list[i].wide!=null||list[i].name!=='krycie':list[i].wide==null)
  return pool[Math.floor(random()*pool.length)%pool.length]
}

// The part of the pitch that has to be in the picture: the ball, the partners
// who call for it and, while there is room, the other ways out.
export function look33(s){
  const span=[s.ball.x,s.ball.x],wide=30
  const add=x=>{
    const a=Math.min(span[0],x),b=Math.max(span[1],x)
    if(b-a<=wide){span[0]=a;span[1]=b}
  }
  const mates=s.mates.filter(p=>p.open33)
  for(const p of mates)if(p.calls33){add(p.x);if(p.run33)add(p.run33.x)}
  for(const p of mates)add(p.x)
  return Math.round((span[0]+span[1])*50)/100
}

// Puts the players of a play in their places. Everyone is already on the pitch.
export function stage33(s,play,m,random){
  const b=s.ball,used=new Set([s.hero,s.keeper]),lanes=[],spots=[]
  const jolt=k=>(random()-.5)*k
  const take=(team,{at:[dx,dy]})=>{
    const x=clamp(b.x+m*dx+jolt(1.2),-32,32),y=clamp(b.y-dy+jolt(1.2),3,102)
    const p=team.filter(p=>!p.gk&&!used.has(p)).sort((p,q)=>Math.hypot(p.x-x,p.y-y)-Math.hypot(q.x-x,q.y-y))[0]
    if(!p)return null
    used.add(p)
    spots.push(p)
    return Object.assign(p,{x,y,vx:0,vy:0})
  }
  // The offside line belongs to the rivals of the play, so nobody else stands behind them.
  for(const o of play.away)take(s.defenders,o)
  for(const o of play.home){
    const p=take(s.mates,o)
    if(!p)continue
    if(o.run)p.run33={x:clamp(p.x+m*o.run[0],-32,32),y:clamp(p.y-o.run[1],6,102)}
    if(o.open)lanes.push(p)
    if(o.open===2)p.calls33=true
    if(o.open)p.open33=true
  }
  const deepest=Math.min(...play.away.map(o=>b.y-o.at[1]))
  for(const p of s.defenders){
    if(used.has(p))continue
    if(deepest<b.y&&p.y<deepest+.6)p.y=deepest+.6+(p.number%4)*.8
  }
  const rest=[...s.mates,...s.defenders].filter(p=>!p.gk&&!used.has(p))
  for(let k=0;k<14;k++){
    let moved=false
    for(const p of rest){
      // Stay out of the way of the passes this play is about.
      const room=p.team==='away'?4.5:2.6
      for(const q of lanes){
        const ax=q.x-b.x,ay=q.y-b.y,len=Math.hypot(ax,ay)
        const u=clamp(((p.x-b.x)*ax+(p.y-b.y)*ay)/(len*len),0,1.12)
        const side=((p.x-b.x)*ay-(p.y-b.y)*ax)/len,off=Math.hypot(p.x-b.x-u*ax,p.y-b.y-u*ay)
        if(off<room-.1){
          const push=(room-off)*(side<0?-1:1)
          p.x+=ay/len*push
          p.y-=ax/len*push
          moved=true
        }
      }
      for(const q of [s.hero,...spots,...rest]){
        if(q===p)continue
        const dx=p.x-q.x,dy=p.y-q.y,d=Math.hypot(dx,dy),min=q===s.hero?5.4:lanes.includes(q)?4.2:2.6
        if(d>=min)continue
        const n=d||1
        p.x+=(d?dx/n:1)*(min-d+.05)
        p.y+=(d?dy/n:0)*(min-d+.05)
        moved=true
      }
      p.x=clamp(p.x,-32.5,32.5)
      p.y=clamp(p.y,Math.max(3,p.team==='away'&&deepest<b.y?deepest+.4:3),102)
    }
    if(!moved)break
  }
  return s
}
