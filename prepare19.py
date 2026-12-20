"""Build the offline ElevenLabs bank and a standalone listening sheet from numbered WAV files."""
from pathlib import Path
import numpy as np,sys,json,base64,subprocess
from scipy.io.wavfile import read
from scipy.signal import butter,sosfilt,resample_poly
names='glove catch kick soft longPass volley trap dribble block header tackle'.split()
labels='Parada (do potwierdzenia)|Chwyt|Strzał|Krótkie podanie|Długie podanie|Wolej|Przyjęcie|Drybling|Blok|Główka|Odbiór'.split('|')
bank={}
beds={}
html='''<!doctype html><meta charset=utf-8><meta name=viewport content="width=device-width, initial-scale=1"><title>One Touch • Studio</title><style>body{background:#050e24;color:white;max-width:640px;margin:auto;padding:20px;font:bold 17px system-ui}h1{font-style:italic;border-bottom:4px solid coral}b{color:#dcff32}article{padding:16px;background:#102548;margin-bottom:10px;border-radius:12px}audio{display:block;width:100%;margin-top:10px}</style><h1>ONE TOUCH <b>/ 19</b></h1><p>Odsłuch • efekty przed miksem meczowym</p>'''
for f in sorted(Path(sys.argv[1]).rglob('*.wav'),key=lambda f:int(f.stem.rstrip('a')) if f.stem.rstrip('a').isdigit() else 1):
 n="1" if f.stem.startswith("A_single_realistic_f_#4") else f.stem
 if not n.rstrip('a').isdigit():continue
 num=int(n.rstrip('a'))
 r,x=read(f)
 x=x.astype(float)/32768
 crowd=num>=24
 x=sosfilt(butter(2,65 if crowd else 38,fs=r,btype='high',output='sos'),x,axis=0)
 x=resample_poly(x,24000,r,axis=0)
 if crowd:
  k=24000*2
  a=np.linspace(0,np.pi/2,k)[:,None]
  x=np.concatenate([x[k:-k],x[-k:]*np.cos(a)+x[:k]*np.sin(a)])
  x=np.tanh(x*(.15/x.std()))
  key='crowd'+str(num-24)
  label=['Małe boisko','Średni stadion','Duży stadion','Wielka arena'][num-24]
 else:
  key=names[num-1];label=labels[num-1]
  x=x.mean(axis=1)
  start=max(0,np.argmax(abs(x)>.055*abs(x).max())-96)
  x=x[start:start+int(24000*(.22 if num==8 else .55 if num in [2,11] else .4))]
  x[:72]*=np.linspace(0,1,72)
  x[-1440:]*=np.linspace(1,0,1440)**2
  rms=np.sqrt(np.max(np.convolve(x*x,np.ones(720)/720,'valid')))
  x*=min(.84/abs(x).max(),.26/rms)
  print(n,round(start/24),round(abs(x).max(),2))
 pcm=(x*32767).astype('<i2').tobytes()
 mp3=subprocess.check_output(['ffmpeg','-loglevel','error','-f','s16le','-ar','24000','-ac',str(2 if crowd else 1),'-i','-','-b:a','128k','-f','mp3','-'],input=pcm)
 assert len(mp3)>1000
 enc=lambda b:base64.b64encode(b).decode()
 if crowd:
  # PCM preserves sample-accurate loop points and avoids decoder delay.
  beds.setdefault(key,[]).append(enc(pcm))
 else:bank[key]=[enc(pcm)]
 html+=f'<article><b>{n}</b>　{label}<audio controls preload="none" src="data:audio/mpeg;base64,{enc(mp3)}"></audio></article>'
Path('match19.mjs').write_text('export const hits19='+json.dumps(bank)+'\nexport const beds19='+json.dumps(beds)+'\n')
Path('../shared/ONE-TOUCH-Studio19.html').write_text(html)
