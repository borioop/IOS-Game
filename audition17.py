"""Standalone audition only. Writes no runtime assets."""
from pathlib import Path
import numpy as np,base64,json,io
from scipy.signal import butter,sosfilt,fftconvolve
from scipy.io.wavfile import write
rng=np.random.default_rng(177)
S=24000
old=json.loads(Path('sounds.mjs').read_text().split('=',1)[1])
def noise(n,lo,hi):
 x=sosfilt(butter(2,[lo,hi],fs=S,btype='bandpass',output='sos'),rng.normal(size=n))
 return x/(x.std()+1e-8)
def peak(x):return x/max(abs(x).max(),1e-8)
def hit(k,i):
 t=np.arange(int(.53*S))/S
 def layer(low,high,decay,start=0):
  a=np.maximum(0,t-start)
  return noise(len(t),low,high)*np.exp(-a/decay)*(1-np.exp(-a/.0015))
 def thud(f,d):
  return np.sin(2*np.pi*f*(t+.006*(1-np.exp(-t/.007))))*np.exp(-t/d)*(1-np.exp(-t/.002))
 scale=rng.uniform(.94,1.05)
 # Short compression followed by the broad, damped shell response
 x=thud([79,105,87][i]*scale,[.021,.015,.029][i])+layer(75,245,.028)*.52
 x+=layer(230,540,.015)*.32
 if k=='kick':x+=layer(350,[880,1750,1160][i],.012,.003)*[.34,.55,.31][i]+layer(650,2700,.022)*.09
 if k=='soft':x=.55*x+layer(210,980,.012)*.26
 if k=='glove':x=x*.53+layer(250,1420,.017)*.64+layer(450,2150,.012,[.012,.021,.032][i])*.35
 if k=='body':x=.68*x+layer(105,430,.032)*.57+layer(520,1580,.041)*.11
 if k in ('bar','post'):
  f=(154 if k=='bar' else 217)*scale
  x+=layer(230,1900,.013)*.59+layer(f*.89,f*1.12,[.043,.063,.078][i])*.41+layer(530,840,.028)*.14
 if i==2:
  echo=layer(90,1200,.055,.048)
  x+=fftconvolve(x,echo/np.linalg.norm(echo))[:len(t)]*.28
 return peak(x)
def rain(i):
 t=np.arange(S*5)/S
 x=noise(len(t),130,550)*.08+noise(len(t),850,5900)*.10
 x*=.7+.3*np.sin(t*2.7)
 for j in range([750,1600][i]):
  p=rng.integers(0,len(t)-1400);a=t[:1400]
  f=rng.uniform(300,3600)
  drop=noise(len(a),f*.6,f*1.85)*np.exp(-a/rng.uniform(.003,.014))
  x[p:p+len(a)]+=drop*rng.uniform(.03,.46)
 x+=noise(len(t),56,170)*.14*np.exp(-((t-3.1)/.8)**2)
 return peak(x)
def crowd(away):
 t=np.arange(S*5)/S
 x=noise(len(t),105,480)*.18+noise(len(t),550,1250)*.07
 x*=1-(.83 if away else .2)*np.clip((t-1)*7,0,1)*np.clip((5-t)/2,0,1)
 y=np.zeros_like(t)
 for j in range(125):
  p=rng.uniform(1,1.8);a=np.maximum(t-p,0)
  f=rng.uniform(145,355)*(1+.39*np.sin(a*2.4)*np.exp(-a)+.06*np.sin(t*rng.uniform(4,11)))
  phi=np.cumsum(f*2*np.pi/S)
  v=sum(np.sin(phi*n)*(.18+np.exp(-((n*f-780)/255)**2)) for n in range(1,6))
  y+=v*(1-np.exp(-a/.15))*np.exp(-a/rng.uniform(.5,2.1))
 y+=noise(len(t),320,2600)*4*np.exp(-((t-2.2)/1.07)**2)
 return (x+peak(y)*(.36 if away else 1.8))*.39
def url(x):
 x[:120]*=np.linspace(0,1,120);x[-2500:]*=np.linspace(1,0,2500)
 buf=io.BytesIO();write(buf,S,(np.clip(x,-1,1)*29000).astype('<i2'))
 return 'data:audio/wav;base64,'+base64.b64encode(buf.getvalue()).decode()
html="""<!doctype html><html lang="pl"><meta charset=utf-8><meta name="viewport" content="width=device-width,initial-scale=1"><title>One Touch · Odsłuch</title>
<style>body{background:#060e22;color:white;font:16px system-ui;max-width:640px;margin:auto;padding:20px}h1{font:italic 900 29px Arial;color:#dfff42}section{border-bottom:1px solid #264365;padding:14px 0}button{background:#193458;color:white;border:1px solid #31547c;border-radius:9px;padding:13px;font-weight:bold;margin:4px 5px 4px 0}button.on{color:#071429;background:#dcff40}p{line-height:1.55;color:#bed3ec}h2{font-size:18px;margin:6px 0}audio{width:100%}footer{position:sticky;bottom:0;background:#060e22;padding:12px 0}</style><h1>ONE TOUCH / ODSŁUCH</h1><p>Każdy przycisk odtwarza próbkę. Porównaj trzy uderzenia w serii. A · miękko i blisko &nbsp; B · krótko i wyraźnie &nbsp; C · z przestrzenią stadionu.</p>"""
for k,title in zip(['kick','soft','glove','body','bar','post','rain','crowd'],['Strzał','Podanie','Rękawice bramkarza','Blok obrońcy','Poprzeczka','Słupek','Deszcz','Gol po pierwszej sekundzie']):
 html+='<section><h2>'+title+'</h2>'
 variants={}
 if k in old:variants['v16']=np.concatenate([np.frombuffer(base64.b64decode(v),'<i2')/32768 for v in old[k]])
 if k=='rain':variants={'Mżawka':rain(0),'Ulewa':rain(1)}
 elif k=='crowd':variants={'U siebie':crowd(False),'Na wyjeździe':crowd(True)}
 else:
  for i,key in enumerate('ABC'):variants[key]=np.concatenate([hit(k,i) for _ in range(3)])
 for name,x in variants.items():
  html+='<button data-src="'+url(x)+'">'+name+'</button>'
 html+='</section>'
html+="""<footer><audio controls></audio><div id="status"></div></footer><script>const a=document.querySelector('audio');document.querySelectorAll('button').forEach(b=>b.onclick=()=>{document.querySelector('.on')?.classList.remove('on');b.className='on';a.src=b.dataset.src;a.play();document.querySelector('#status').textContent=b.parentNode.firstChild.textContent+' · '+b.textContent})</script></html>"""
Path('Odsłuch.html').write_text(html)
