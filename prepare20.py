from pathlib import Path
import numpy as np,sys,json,base64,subprocess
from scipy.io.wavfile import read
from scipy.signal import butter,sosfilt,resample_poly
keys={'gol na wyjezdzie':'away','gospodarze':'roar','nieudany strzal nietrafienie':'miss','przerwa':'half','deszcz':'rain','silny wiatr':'wind','zima':'winter','przyspiewka ole':'chant0',**{'przyspiewka '+str(i):'chant'+str(i-1) for i in [2,3,4]}}
samples={}
html=Path('../shared/ONE-TOUCH-Studio19.html').read_text().replace('19','20',1).replace('ONE TOUCH <b>/ 19','ONE TOUCH <b>/ 20')
pos=html.index('<article>')
old=html[pos:]
html=html[:pos]+'<h2>Trybuny i pogoda</h2>'
for name,key in keys.items():
 f=next(Path(sys.argv[1]).rglob(name+'.wav'))
 r,x=read(f)
 x=x.astype(float).mean(axis=1)/32768
 x=resample_poly(sosfilt(butter(2,70,fs=r,btype='high',output='sos'),x),24000,r)
 if key in ['rain','wind','winter']:
  k=24000
  a=np.linspace(0,np.pi/2,k)
  x=np.concatenate([x[k:-k],x[-k:]*np.cos(a)+x[:k]*np.sin(a)])
 else:
  x=x[max(0,np.argmax(abs(x)>.04*abs(x).max())-240):]
  x[:120]*=np.linspace(0,1,120)
  k=4800 if key=='half' else 18000
  x[-k:]*=np.linspace(1,0,k)
 assert x.std()>.00001
 x=np.tanh(x*(.15/x.std()))
 pcm=(x*32767).astype('<i2').tobytes()
 enc=lambda b:base64.b64encode(b).decode()
 samples[key]=[enc(pcm)]
 mp3=subprocess.check_output(['ffmpeg','-loglevel','error','-f','s16le','-ar','24000','-ac','1','-i','-','-b:a','112k','-f','mp3','-'],input=pcm)
 html+=f'<article><b>{name.capitalize()}</b><audio controls preload="none" src="data:audio/mpeg;base64,{enc(mp3)}"></audio></article>'
 print(key,round(len(x)/24000,2))
Path('match20.mjs').write_text('export const newSounds='+json.dumps(samples)+'\n')
Path('../shared/ONE-TOUCH-Studio20.html').write_text(html+'<h2>Kontakty i stadiony</h2>'+old+'<script>document.addEventListener("play",e=>document.querySelectorAll("audio").forEach(a=>{if(a!==e.target)a.pause()}),true)</script>')
