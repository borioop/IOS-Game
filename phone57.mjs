// v57: iCloud, Game Center and reminders of the iPhone. One port, one question,
// one answer (ios/SzatniaApp.swift). In a browser there is no port and the game
// shows none of this.
export function phone57(w){
 const port=w.webkit?.messageHandlers?.phone
 if(!port)return null
 return (what,more={})=>Promise.resolve(port.postMessage({do:what,...more})).catch(()=>null)
}
