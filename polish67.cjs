// v67: the game starts in English. The scripts that open a page with the Polish locale
// check the Polish texts, so they choose the language the way a player would.
const playwright=require('playwright'),launch=playwright.chromium.launch.bind(playwright.chromium)
const choose=()=>{try{if(localStorage.getItem('ot.lang')==null)localStorage.setItem('ot.lang','"pl"')}catch{}}
playwright.chromium.launch=async o=>{
 const b=await launch(o)
 for(const kind of ['newContext','newPage']){
  const open=b[kind].bind(b)
  b[kind]=async(o={})=>{const x=await open(o);if(o.locale==='pl-PL')await x.addInitScript(choose);return x}
 }
 return b
}
module.exports=playwright
