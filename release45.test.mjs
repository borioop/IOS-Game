import {test} from 'node:test'
import assert from 'node:assert/strict'
import {readFileSync,existsSync} from 'node:fs'
import {precipitation,safe45} from './weather.mjs'

const file=name=>readFileSync(new URL(name,import.meta.url),'utf8')
const swift=file('ios/SzatniaApp.swift'),plist=file('ios/Info.plist'),project=file('ios/Szatnia.xcodeproj/project.pbxproj')
const png=name=>{const b=readFileSync(new URL(name,import.meta.url));return {width:b.readUInt32BE(16),height:b.readUInt32BE(20),alpha:b[25]===4||b[25]===6}}

test('v45: the app uses nothing that Apple wants declared in the privacy manifest',()=>{
  // Rewards.swift remembers one flag of the app itself: reason CA92.1.
  const manifest=file('ios/PrivacyInfo.xcprivacy');assert.match(file('ios/Rewards.swift'),/UserDefaults/)
  assert.match(manifest,/NSPrivacyAccessedAPICategoryUserDefaults<\/string>\s*<key>NSPrivacyAccessedAPITypeReasons<\/key>\s*<array>\s*<string>CA92\.1</);assert.equal(manifest.match(/NSPrivacyAccessedAPIType</g).length,1)
  assert.doesNotMatch(file('ios/Rewards.swift'),/systemUptime|mach_absolute_time|creationDate|modificationDate|volumeAvailableCapacity|activeInputModes/)
  assert.doesNotMatch(swift,/systemUptime|mach_absolute_time|UserDefaults|AppStorage|creationDate|modificationDate|volumeAvailableCapacity|activeInputModes/)
})

test('v45: the game fills the screen and the match holds back the edges',()=>{
  assert.match(swift,/\.ignoresSafeArea\(\)/);assert.match(swift,/\.statusBarHidden\(\)/)
  assert.match(swift,/\.defersSystemGestures\(on: stage\.match \? \.vertical : \[\]\)/)
  // Hiding the home bar would switch the line above off.
  assert.doesNotMatch(swift,/persistentSystemOverlays/)
  assert.match(swift,/isIdleTimerDisabled = match/)
  const hub=file('hub.mjs')
  for(const name of swift.matchAll(/contentController\.add\(context\.coordinator, name: "(\w+)"\)/gi))
    assert.ok((hub+file('view.mjs')).includes('messageHandlers?.'+name[1]+'?.postMessage'),name[1])
  assert.match(hub,/arena\.hidden=false\n(?:  .*\n){0,4}  stage45\(true\)/);assert.match(hub,/arena\.hidden=true\n  stage45\(false\)/)
})

test('v45: launch screen, languages, category and version',()=>{
  for(const [key,value] of [['UIColorName','Launch'],['UIImageName','Logo'],['LSApplicationCategoryType','public.app-category.sports-games'],['CFBundleDisplayName','One-Touch']])
    assert.match(plist,new RegExp('<key>'+key+'</key>\\s*<string>'+value+'</string>'))
  // A phone in a third language gets English, not Polish.
  assert.match(project,/developmentRegion = en;/);assert.match(plist,/<string>pl<\/string>\s*<string>en<\/string>/)
  assert.equal(project.match(/MARKETING_VERSION = \d+\.\d+(\.\d+)?;/g).length,4);assert.equal(project.match(/CURRENT_PROJECT_VERSION = \d+;/g).length,4)
  const art='ios/Assets.xcassets/',logo=JSON.parse(file(art+'Logo.imageset/Contents.json')).images
  assert.deepEqual(logo.map(i=>png(art+'Logo.imageset/'+i.filename).width),[260,520,780])
  assert.ok(existsSync(new URL(art+'Launch.colorset/Contents.json',import.meta.url)))
  // The App Store refuses an icon with transparency.
  assert.deepEqual(png(art+'AppIcon.appiconset/Icon.png'),{width:1024,height:1024,alpha:false})
})

test('v45: the box with the weather keeps below the cutout',()=>{
  const at=(top,h)=>{
    let y;const c=new Proxy({},{get:(_,k)=>k==='measureText'?()=>({width:200}):k==='fillText'?(t,x,v)=>{y=v}:()=>{},set:()=>true})
    safe45(top);precipitation(c,402,h,{sky:'rain',temp:9,wind:2,time:'day'},true,0);safe45(0);return y
  }
  assert.equal(at(0,667),667*.07+1);assert.equal(at(NaN,667),667*.07+1)
  assert.ok(at(62,874)-14>=62);assert.ok(at(50,812)-14>=50)
})
