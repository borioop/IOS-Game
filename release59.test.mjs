// v59: the game on a tablet, the new logo and the icon in three looks.
import {test} from 'node:test'
import assert from 'node:assert/strict'
import {existsSync,readFileSync} from 'node:fs'
const file=n=>readFileSync(new URL(n,import.meta.url),'utf8'),bytes=n=>readFileSync(new URL(n,import.meta.url))
const png=n=>{const b=bytes(n);return{width:b.readUInt32BE(16),height:b.readUInt32BE(20),alpha:b[25]===4||b[25]===6}}

test('v59: the app is made for iPhone and iPad and turns with the iPad',()=>{
  const project=file('ios/Szatnia.xcodeproj/project.pbxproj'),plist=file('ios/Info.plist')
  assert.equal(project.match(/TARGETED_DEVICE_FAMILY = "1,2";/g).length,4)
  // Full screen only would shut the game out of windows and foldable screens.
  assert.doesNotMatch(plist,/UIRequiresFullScreen/)
  const pad=plist.split('UISupportedInterfaceOrientations~ipad')[1].split('</array>')[0]
  for(const way of ['Portrait','PortraitUpsideDown','LandscapeLeft','LandscapeRight'])assert.match(pad,new RegExp('Orientation'+way+'<'))
  const phone=plist.split('<key>UISupportedInterfaceOrientations</key>')[1].split('</array>')[0]
  assert.equal(phone.match(/Orientation/g).length,1)
})

test('v59: wide pages start only where a phone never gets',()=>{
  const wide='@media(min-width:640px) and (min-height:560px)'
  // v87: a block of rules may follow the part of the page it belongs to, but it asks for the same screen.
  for(const name of ['hub.template','index.html']){
    const asked=file(name).match(/@media[^{]*min-width:640px[^{]*min-height[^{]*/g)
    assert.ok(asked.length>=1,name);for(const query of asked)assert.equal(query.trim(),wide,name)
  }
  // The widest iPhone lying on its side is 956 by 440 points.
  assert.ok(440<560)
})

test('v59: the icon has a light, a dark and a tinted look without transparency',()=>{
  const dir='ios/Assets.xcassets/AppIcon.appiconset/',{images}=JSON.parse(file(dir+'Contents.json'))
  assert.deepEqual(images.map(i=>i.appearances?.[0].value||'light'),['light','dark','tinted'])
  for(const i of images)assert.deepEqual(png(dir+i.filename),{width:1024,height:1024,alpha:false},i.filename)
})

test('v59: the logo is a picture, its name stays for VoiceOver',()=>{
  const css=file('hub.template'),hub=file('hub.mjs')
  for(const name of ['logo.webp','logo-pion.webp']){assert.ok(css.includes('ASSET('+name+')'),name);assert.ok(bytes('assets/'+name).length<60000,name)}
  assert.match(hub,/class="logo"[^>]*>\s*ONE TOUCH/)
  for(const name of ['logo','logo-pion','logo-na-jasnym','logo-biale','znak'])for(const kind of ['svg','png'])assert.ok(existsSync(new URL('appstore/logo/'+name+'.'+kind,import.meta.url)),name+'.'+kind)
})
