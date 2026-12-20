"""Generate offline samples. Rebuild only when changing sound design."""
import numpy as np
from scipy.signal import butter,sosfilt,fftconvolve
from scipy.io.wavfile import write
from pathlib import Path
import base64,json
rng=np.random.default_rng(140)
sr=24000
def band(x,lo,hi):
 return sosfilt(butter(2,[lo,hi],fs=sr,btype='bandpass',output='sos'),x)
def sample(kind):
 t=np.arange(sr)/sr
 def rustle(lo,hi,ms,at=0):
  a=t-at/1000
  return band(rng.normal(size=len(t)),lo,hi)*np.exp(-np.maximum(0,a)*1000/ms)*(a>=0)
 def mode(hz,ms,drop=.04):
  return np.sin(2*np.pi*hz*(t+drop*.008*(1-np.exp(-125*t))))*np.exp(-t*1000/ms)
 if kind in ('post','bar'):
  x=.95*rustle(200,4900,14)+.46*rustle(100,650,32)
  for hz,vol,d in [(188,.32,80),(392,.22,127),(741,.21,159),(1100,.11,202),(1967,.11,114),(3941,.12,57)]:
   x+=vol*mode(hz*(.81 if kind=='bar' else 1)*rng.uniform(.98,1.02),d,0)
 elif kind in ('kick','soft'):
  # Air displacement, leather compression, boot friction and a damped cavity.
  hard=kind=='kick'
  base=rng.uniform(76,88) if hard else rng.uniform(68,78)
  a=np.maximum(t-.017,0)
  swell=np.minimum(1,a/.005)*np.exp(-a/.049)
  phase=2*np.pi*base*(a+.013*(1-np.exp(-a/.012)))
  x=(np.sin(phase)+.36*np.sin(1.72*phase))*swell
  x+=rustle(80,380,58,14)*3.9+rustle(240,990,32,19)*1.12
  x+=rustle(400,2650,19,21)*(.33 if hard else .15)
  x+=rustle(120,1150,38)*.44+rustle(180,720,49,56)*.39
  x=band(x,52,1900 if hard else 1150)
 elif kind in ('net','sideNet','roofNet'):
  x=.27*rustle(130,660,65)+.08*rustle(1500,6500,116)
  for i in range(47):
   a=rng.exponential(59)
   x+=rng.uniform(.08,.38)*rustle(550,5300,3,a)*np.exp(-a/185)
 else:
  base={'kick':109,'soft':96,'ground':83,'catch':126,'glove':144}[kind]*rng.uniform(.94,1.06)
  x=.65*mode(base,36,.94)+.29*mode(base*2.08,23,.57)+.14*mode(base*3.1,14)
  x+=1.17*rustle(110,810,39)+.57*rustle(760,2300,15)+.25*rustle(2300,5900,6)
  if kind in ('catch','glove'):
   x+=.88*rustle(410,3400,17,11)+.54*rustle(260,1660,24,24)
  if kind in ('soft','ground'):x=band(x,50,kind=='soft' and 1850 or 830)
 x=np.tanh(x*1.12)
 # Diffuse short reflections and air absorption.
 ir=rustle(130,3900,93,26)
 x=x+(.32 if kind in ("soft","kick") else .19)*fftconvolve(x,ir/np.linalg.norm(ir))[:len(t)]
 x*=np.minimum(1,t*2600)
 x=x[:int(sr*(.88 if kind in ('post','bar') else .52))]
 x[-500:]*=np.linspace(1,0,500)
 return (x*29000/np.max(np.abs(x))).astype('<i2')
bank={k:[sample(k) for _ in range(3)] for k in ['kick','soft','ground','glove','catch','net','roofNet','sideNet','post','bar']}
if __name__=='__main__' and '--preview' in __import__('sys').argv:
 write('/tmp/kicks16.wav',sr,np.concatenate(bank['soft']+bank['kick']))
Path('sounds.mjs').write_text('export const bank='+json.dumps({k:[base64.b64encode(x).decode() for x in v] for k,v in bank.items()})+'\n')
