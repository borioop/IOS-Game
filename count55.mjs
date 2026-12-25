// v55: how a number changes the word after it in Polish: 1 mecz, 3 mecze, 5 meczów, 22 mecze.
export const form55=(n,one,few,many)=>n===1?one:n%10>1&&n%10<5&&(n%100<10||n%100>20)?few:many
export const age55=n=>n+' '+form55(n,'rok','lata','lat')
