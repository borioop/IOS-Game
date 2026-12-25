"""Turn raw ElevenLabs takes into the v32 sound bank. Only the sound itself
survives: silence and noise before the attack and after the decay are cut.

  python prepare.py RAW_DIR [--yamnet model.tflite] [--sheet sheet.html] [--bank ../match32.mjs]

RAW_DIR holds KEY_0.mp3, KEY_1.mp3 ... for the keys in sounds.json. Takes are
ranked by measurements; "use": [1,3] in sounds.json overrides the ranking.
"""
import argparse,base64,json,subprocess,sys,tempfile
from multiprocessing import Pool
from multiprocessing.pool import ThreadPool
from pathlib import Path
import numpy as np
from scipy.signal import butter,sosfilt,resample_poly

SR=24000
PAD=.25 # seconds of the loop repeated on both sides, so codec padding never matters
here=Path(__file__).parent

def decode(f,channels=1):
    raw=subprocess.check_output(['ffmpeg','-v','error','-i',str(f),'-ac',str(channels),'-ar',str(SR),'-f','f32le','-'])
    return np.frombuffer(raw,'<f4').astype(float).reshape(-1,channels)
def highpass(x,hz):return sosfilt(butter(2,hz,fs=SR,btype='high',output='sos'),x,axis=0)
def envelope(x,ms):
    """RMS over a centred window; one value per sample."""
    x=x if x.ndim==1 else np.sqrt((x**2).mean(1))
    n=max(1,int(SR*ms/1000))
    s=np.concatenate([[0],np.cumsum(x*x)])
    i=np.arange(len(x))
    lo=np.maximum(0,i-n//2);hi=np.minimum(len(x),i-n//2+n)
    return np.sqrt((s[hi]-s[lo])/(hi-lo))
def db(v):return 20*np.log10(max(v,1e-9))
def fade(x,start,stop):
    a,b=min(len(x),int(SR*start)),min(len(x),int(SR*stop))
    if a:x[:a]*=np.linspace(0,1,a)[:,None]
    if b:x[-b:]*=(np.linspace(1,0,b)**1.5)[:,None]
    return x
def onset(x):
    """First sample of the real sound: above the noise floor and near the peak level."""
    e=envelope(x,2)
    floor=np.percentile(e,10)
    return max(0,int(np.argmax(e>max(.07*e.max(),min(4*floor,.4*e.max()))))-int(.002*SR))
def tail(x,level):
    """End of the decay: the last moment the sound is above level dB of its peak."""
    e=envelope(x,20)
    limit=max(e.max()*10**(level/20),min(1.6*np.percentile(e,5),.05*e.max()))
    return int(len(e)-np.argmax(e[::-1]>limit))
def attack(x):
    """Start of a crowd reaction. Murmur before the burst is not part of it."""
    e=envelope(x,70)
    half=np.percentile(e,92)*.5
    rise=int(np.argmax(e>half))
    back=e[max(0,rise-int(.45*SR)):rise+1]
    # Walk back from the rise to its foot, never into the murmur before it.
    foot=len(back)-1
    while foot>0 and back[foot-1]<=back[foot] and back[foot]>half*.35:foot-=1
    return max(0,rise-(len(back)-1-foot))
def hits_in(x):
    """Separate impacts. One contact must not contain a second kick."""
    e=envelope(x,6);out=[];at=0;last=-SR
    while at<len(e):
        if e[at]>.45*e.max() and at-last>.12*SR and (not out or e[max(0,at-int(.05*SR)):at].min()<.35*e.max()):
            out.append(at);last=at
        elif e[at]>.45*e.max():last=at
        at+=24
    return len(out)
def sustain(x):
    """Level 0.12-0.3 s after the hit against its peak. Aluminium keeps ringing (v30 bank: about -15 dB);
    a take that is dead by then sounds like a kick, however clean it is."""
    e=envelope(x,20);k=e[int(.12*SR):int(.3*SR)]
    return float(20*np.log10(max(k.mean() if len(k) else 0,1e-9)/max(e.max(),1e-9)))
def blasts(x):
    """Start and end of every whistle tone."""
    e=envelope(x,25)>.25*envelope(x,25).max()
    edge=np.flatnonzero(np.diff(np.concatenate([[0],e.astype(int),[0]])))
    return [(int(a),int(b)) for a,b in zip(edge[::2],edge[1::2]) if b-a>.05*SR]
def whole_beats(x):
    """Shorten a pulse, so the loop crossfade meets it in step."""
    k=int(SR*min(1.5,len(x)/SR/6));e=envelope(x,40)[::240];e=e-e.mean()
    r=np.correlate(e,e,'full')[len(e)-1:];beat=(40+int(np.argmax(r[40:160])))*240
    return x[:k+(len(x)-k)//beat*beat]
def level(x,rms,peak=.84):
    """Impacts: loudest 30 ms sets the level, as in v19."""
    x=x*min(peak/max(abs(x).max(),1e-9),rms/max(envelope(x,30).max(),1e-9))
    return x
def glue(x):return np.tanh(x*(.15/max(x.std(),1e-9)))

def steps(x,longest,keep):
    """Cut a running loop into single footfalls; the game times them to the legs."""
    e=envelope(x,8);gap=int(.17*SR);peaks=[]
    for i in np.argsort(-e)[::1]:
        if e[i]<.3*e.max():break
        if all(abs(i-p)>gap for p in peaks):peaks.append(int(i))
    out=[]
    for p in sorted(peaks):
        lo=max(0,p-int(.05*SR));a=lo+int(np.argmax(e[lo:p+1]>.2*e[p]))
        y=x[a:a+int(longest*SR)].copy()
        if len(y)<.8*longest*SR:continue
        out.append(fade(level(y,.2,.7),.002,.08))
    # Even steps sound like one runner: keep those nearest the median loudness.
    m=np.median([envelope(y,30).max() for y in out]) if out else 0
    return sorted(out,key=lambda y:abs(envelope(y,30).max()-m))[:keep]
def seamless(x):
    """Overlap the tail with the head, so the end runs into the beginning."""
    k=int(SR*min(1.5,len(x)/SR/6));a=np.linspace(0,np.pi/2,k)[:,None]
    return np.concatenate([x[k:-k],x[-k:]*np.cos(a)+x[:k]*np.sin(a)])

class Ears:
    """Optional YAMNet check: what does a listener trained on real recordings hear?"""
    def __init__(self,path):
        import zipfile
        from ai_edge_litert.interpreter import Interpreter
        self.names=zipfile.ZipFile(path).read('yamnet_label_list.txt').decode().split('\n')
        self.net=Interpreter(str(path));self.net.allocate_tensors()
        self.i=self.net.get_input_details()[0]['index'];self.o=self.net.get_output_details()[0]['index']
    def __call__(self,x,n=4):
        y=resample_poly(x.mean(1),2,3).astype('f4');y=y/max(abs(y).max(),1e-6)*.7
        y=np.pad(y,(0,max(0,15600-len(y))));s=[]
        for p in range(0,len(y)-15599,7800):
            self.net.set_tensor(self.i,y[p:p+15600]);self.net.invoke();s.append(self.net.get_tensor(self.o)[0].copy())
        m=np.mean(s,0);return {self.names[k]:round(float(m[k]),2) for k in np.argsort(-m)[:n]}
BAD={'hit':['Ding','Bell','Glass','Shatter','Gunshot, gunfire','Speech','Music','Chink, clink'],
     'crowd':['Music','Musical instrument','Vehicle','White noise','Static'],
     'chant':['Musical instrument','Guitar','Synthesizer','White noise','Static'],
     'loop':['White noise','Static','Music','Speech'],'spot':['Music','White noise','Static'],'whistle':['Music','Bird'],'steps':['Speech','Music']}

METAL=['Ding','Bell','Chink, clink','Music'] # a struck pipe has a pitch

def process(key,s,x):
    """Returns the clean takes of one file, a penalty and what was measured."""
    kind=s['type'];note={};bad=0.
    if kind=='loop':
        x=highpass(x,s.get('highpass',60))
        y=glue(seamless(whole_beats(x) if key=='heartbeat' else x))
        seam=np.concatenate([y[-SR//2:],y[:SR//2]]);e=envelope(seam,20)
        note['szew dB']=round(float(db(e[SR//2-1200:SR//2+1200].mean())-db(envelope(y,20).mean())),1)
        return [y],abs(note['szew dB'])/6,note
    x=highpass(x,s.get('highpass',38 if kind in('hit','steps') else 65))
    if kind=='steps':
        out=steps(x,s['longest'],s['keep']);note['kroki']=len(out)
        return out,max(0,4-len(out)),note
    a=attack(x) if kind=='crowd' else onset(x)
    y=x[a:a+int(s['longest']*SR)].copy()
    y=y[:tail(y,{'hit':-48,'whistle':-34}.get(kind,-30))+int(.05*SR)]
    note.update(ucięto_ms=round(a/SR*1000),długość=round(len(y)/SR,2))
    if kind=='hit':
        note['uderzenia']=n=hits_in(y);bad+=2*(n-1)
        note['do szczytu ms']=p=round(int(np.argmax(envelope(y,2)))/SR*1000);bad+=max(0,p-60)/60
        if key in('post','bar'):
            note['wybrzmiewanie dB']=r=round(sustain(y));bad+=max(0,-22-r)/6
        fade(y,.002,min(.08,len(y)/SR/3));y=level(y,.26)
    elif kind=='whistle':
        if key!='whistleEnd' and blasts(y):
            # One clean blast: drop the chirps around the longest tone.
            lo,hi=max(blasts(y),key=lambda b:b[1]-b[0]);y=y[max(0,lo-int(.01*SR)):hi+int(.25*SR)].copy()
        note['gwizdki']=b=[round((v-u)/SR,2) for u,v in blasts(y)]
        bad+=2*abs(len(b)-(3 if key=='whistleEnd' else 1))
        fade(y,.003,.06);y=level(y,.24)
    else:
        lead=envelope(y[:int(.4*SR)],40).max()/max(envelope(y,40).max(),1e-9)
        note['atak']=round(float(lead),2)
        if kind=='crowd':bad+=max(0,.45-lead)*3
        fade(y,.006,min(1.2,len(y)/SR/4));y=glue(y)
    if len(y)<.07*SR:bad+=5
    return [y],bad,note

ears=None
def listen(path):
    global ears
    ears=Ears(path) if path else None
def measure(key,s,f):
    kind=s['type']
    out,bad,note=process(key,s,decode(f,2 if kind in('loop','chant','crowd') else 1))
    if ears and out:
        heard=ears(np.concatenate(out));note['słychać']=heard
        bad+=sum(3*v for k,v in heard.items() if k in BAD.get(kind,[]) and not(key in('post','bar') and k in METAL))
    return bad,int(f.stem.rsplit('_',1)[1]),out,note

def pcm(x):return base64.b64encode((np.clip(x,-1,1)*32767).astype('<i2').tobytes()).decode()
def mp3(x,rate):
    with tempfile.TemporaryDirectory() as d:
        out=Path(d,'a.mp3')
        subprocess.run(['ffmpeg','-v','error','-f','f32le','-ar',str(SR),'-ac',str(x.shape[1]),'-i','-','-b:a',rate,str(out)],input=x.astype('<f4').tobytes(),check=True)
        return base64.b64encode(out.read_bytes()).decode(),decode(out,x.shape[1])
def loop_mp3(x):
    """Periodic padding: any window as long as the loop is gapless, whatever the decoder trims."""
    k=int(PAD*SR);data,back=mp3(np.concatenate([x[-k:],x,x[:k]]),'88k')
    assert len(back)>=len(x)+k,'loop shorter than its window'
    return data

def encode(key,s,chosen,sheet):
    """Bank data of one sound, and its takes for the listening page."""
    kind=s['type'];final=[y for t in chosen for y in t[2]]
    if kind in('hit','steps','whistle'):data=[pcm(y[:,0]) for y in final]
    elif kind=='loop':data=[dict(seconds=len(y)/SR,mp3=loop_mp3(y)) for y in final]
    else:data=[mp3(y,'80k')[0] for y in final]
    listen=[(t[1],mp3(np.concatenate([np.pad(y,((0,SR//3),(0,0))) for y in t[2]]) if kind=='steps' else t[2][0],'112k')[0]) for t in chosen] if sheet else []
    return data,listen

if __name__=='__main__':
    ap=argparse.ArgumentParser();ap.add_argument('raw');ap.add_argument('--yamnet');ap.add_argument('--sheet');ap.add_argument('--bank');ap.add_argument("--only",help="comma separated keys");ap.add_argument("--list",default="sounds.json");ap.add_argument("--suffix",default="32")
    o=ap.parse_args()
    sounds=json.loads((here/o.list).read_text())["sounds"]
    if o.only:sounds={k:sounds[k] for k in o.only.split(',')}
    hits,clips,loops,rows,missing={},{},{},[],[]
    # Every take is independent, so all cores measure at once.
    jobs=[(key,s,f) for key,s in sounds.items() for f in sorted(Path(o.raw).glob(key+'_[0-9]*.mp3'))]
    measured={}
    with Pool(initializer=listen,initargs=(o.yamnet,)) as pool:
        for (key,_,_),take in zip(jobs,pool.starmap(measure,jobs)):measured.setdefault(key,[]).append(take)
    for key,s in sounds.items():
        kind=s['type'];takes=measured.get(key,[])
        if not takes:missing.append(key);continue
        takes.sort(key=lambda t:t[0])
        if 'use' in s:takes=sorted((t for t in takes if t[1] in s['use']),key=lambda t:s['use'].index(t[1]))
        chosen=[t for t in takes if t[2]][:1 if kind=='steps' else s['keep']]
        for bad,n,_,note in takes:print(f"{'✓' if any(n==t[1] for t in chosen) else ' '} {key}_{n} kara={bad:.2f} {note}")
        rows.append((key,s,chosen))
    if o.bank or o.sheet:
        # Encoding is the slow part, so it shares the cores as well.
        with ThreadPool() as pool:encoded=pool.starmap(encode,[(*r,bool(o.sheet)) for r in rows])
        for (key,s,_),(data,_) in zip(rows,encoded):{'loop':loops,'chant':clips,'crowd':clips,'spot':clips}.get(s['type'],hits)[key]=data
        rows=[(key,s,sheet) for (key,s,_),(_,sheet) in zip(rows,encoded)]
    if missing:print('BRAK:',', '.join(missing),file=sys.stderr)
    if o.bank:
        text=''.join('export const %s=%s\n'%(n,json.dumps(v)) for n,v in [(k+o.suffix,v) for k,v in [('hits',hits),('clips',clips),('loops',loops)] if v or o.suffix=='32'])
        Path(o.bank).write_text('// Generated by audio32/prepare.py. Do not edit.\nexport const LOOP_PAD=%s\n'%PAD+text)
        print('bank',round(len(text)/1e6,2),'MB')
    if o.sheet:
        group={'hit':'Kontakty i bramka','whistle':'Sędzia','steps':'Bieg','chant':'Przyśpiewki i napięcie','crowd':'Reakcje kibiców','loop':'Pogoda i tło','spot':'Pojedyncze odgłosy'}
        body=''
        for kind,title in group.items():
            part=[r for r in rows if r[1]['type']==kind]
            if part:body+='<h2>'+title+'</h2>'
            for key,s,takes in part:
                body+=f"<article><b>{s['label']}</b><small>{s['trigger']}</small>"+''.join(f"<div>{key} {n}<audio controls preload=none {'loop' if kind=='loop' else ''} src='data:audio/mpeg;base64,{d}'></audio></div>" for n,d in takes)+'</article>'
        Path(o.sheet).write_text('<!doctype html><html lang=pl><meta charset=utf-8><meta name=viewport content="width=device-width, initial-scale=1"><title>One Touch • Studio 32</title><style>body{background:#050e24;color:white;max-width:640px;margin:auto;padding:20px;font:16px system-ui}h1{font-style:italic;border-bottom:4px solid coral}h1 b{color:#dcff32}article{padding:16px;background:#102548;margin-bottom:10px;border-radius:12px}small{display:block;color:#a9c2e6;margin-top:3px}article div{margin-top:12px;font-size:13px;color:#a9c2e6}audio{display:block;width:100%;margin-top:5px}</style><h1>ONE TOUCH <b>/ 32</b></h1>'+body+'<script>document.addEventListener("play",e=>document.querySelectorAll("audio").forEach(a=>{if(a!==e.target)a.pause()}),true)</script></html>')
