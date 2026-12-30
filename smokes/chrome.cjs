// Preloaded by the browser checks on GitHub (see .github/workflows/smokes.yml).
// The scripts name /usr/bin/chromium; here Playwright brings its own. The test page is one
// file of 73 MB, so opening it may take up to 90 s; every other limit stays.
const {chromium}=require('playwright'),launch=chromium.launch.bind(chromium)
const calm=p=>{p.setDefaultNavigationTimeout(90000);return p}
chromium.launch=async o=>{
 const b=await launch({...o,executablePath:undefined}),context=b.newContext.bind(b),page=b.newPage.bind(b)
 b.newContext=async o=>{const x=await context(o);x.on('page',calm);return x}
 b.newPage=async o=>calm(await page(o))
 return b
}
