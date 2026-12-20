"""Generate offline review assets. Run --generate with ELEVENLABS_API_KEY, then --pack after listening."""
import os,json,sys,urllib.request,base64,subprocess
from pathlib import Path
prompts={}
def add(key,text,seconds=1,loop=False):
 prompts[key]=dict(text=text+'. Natural location recording. No commentary, music or electronic tones.',duration_seconds=seconds,loop=loop,model_id='eleven_text_to_sound_v2')
for i,c in enumerate(['forty local supporters against a wire fence on an open village pitch','three thousand lively supporters in a small roofed stand','fifty thousand football supporters in a vast enclosed arena']):
 add('crowd'+str(i),c+', continuous lively match ambience, scattered applause, chatter, distant calls, steady intensity',12,True)
 for j,style in enumerate(['syncopated claps and a rising wordless terrace chant','alternating call and response, deep unison oh oh voices','foot stomps followed by jubilant la la singing']):
  add('chant%d_%d'%(i,j),c+', '+style+', original melody, clean release',7)
for k,s in dict(rain='steady rain on turf and vinyl seats, layered near droplets and roof patter',storm='heavy squall pounding corrugated stand roof, waves of rain on grass',wind='gusts through open terraces fluttering corner flags').items():add(k,s,10,True)
for k,s in dict(roar='home goal sudden enormous joyous crowd eruption with applause',away='home fans abruptly fall silent, distant away section celebrating').items():add(k,s,5)
for k,s in dict(kick='powerful instep through leather football, short punchy air thump',soft='short crisp side-foot pass',block='football hitting thigh and jersey, muffled slap',glove='latex goalkeeper gloves firmly parrying an inflated football, supple low rubber slap',catch='two padded latex gloves squeeze leather ball against chest, cloth rustle',post='ball strikes hollow aluminium goalpost, blunt short clank and dull tube vibration, no bell',bar='power shot into aluminium crossbar, brief low horizontal frame rattle, no bell',ground='football bounce on grass',net='football hitting loose nylon goal net',roofNet='football striking tight roof net',sideNet='ball brushing side net',whistle='referee whistle at kick off').items():
 add(k,'Isolated single pitch-side football sound, '+s+', no background crowd')
if '--generate' in sys.argv:
 Path('review').mkdir(exist_ok=True)
 for k,p in prompts.items():
  file=Path('review',k+'.mp3')
  if file.exists():continue
  req=urllib.request.Request('https://api.elevenlabs.io/v1/sound-generation',json.dumps(p).encode(),{'xi-api-key':os.environ['ELEVENLABS_API_KEY'],'Content-Type':'application/json'})
  with urllib.request.urlopen(req,timeout=120) as response:file.write_bytes(response.read())
elif '--pack' in sys.argv:
 bank={}
 for k in prompts:
  pcm=subprocess.check_output(['ffmpeg','-v','error','-i','review/'+k+'.mp3','-ac','1','-ar','24000','-f','s16le','-'])
  assert pcm
  bank[k]=[base64.b64encode(pcm).decode()]
 p=Path('stadiumAudio.mjs')
 p.write_text(p.read_text().replace('export const recordings={}','export const recordings='+json.dumps(bank)))
else:print(json.dumps(prompts,indent=2))
