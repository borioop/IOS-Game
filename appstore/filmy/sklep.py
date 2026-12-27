# Films for the App Store page (App Preview): moments recorded by nagraj.cjs and the
# life off the pitch by kariera.cjs, joined as Apple asks: H.264 High 4.0, 30 frames,
# 10-12 Mb/s, stereo AAC 256 kb/s, 15-30 seconds.
# python3 appstore/filmy/sklep.py <folder with recordings> <out> [ip|pad] [en|pl|de|es|fr|it|pt]
import subprocess, sys, os, json
S,OUT,kind,lang=sys.argv[1:5];R=os.path.join(os.path.dirname(os.path.abspath(__file__)),'../../')
os.makedirs(OUT,exist_ok=True);clip=lambda c:f'{S}/{kind}-{lang}/{c}.mp4';snd=R+'ios/Web/sounds/'
size='886:1920' if kind=='ip' else '1200:1600'
length=lambda f:float(subprocess.run(['ffprobe','-v','error','-select_streams','v','-show_entries','stream=duration','-of','csv=p=0',f],capture_output=True,text=True).stdout.strip().split('\n')[0].strip(','))
end=['-c:v','libx264','-profile:v','high','-level:v','4.0','-preset','fast','-b:v','11M','-minrate','10M','-maxrate','12M','-bufsize','12M','-x264-params','nal-hrd=cbr:force-cfr=1','-pix_fmt','yuv420p','-r','30','-colorspace','bt709','-color_primaries','bt709','-color_trc','bt709','-c:a','aac','-b:a','256k','-ar','48000','-ac','2','-movflags','+faststart']
def join(name,clips):
    a=['ffmpeg','-y','-v','error'];f=''
    for i,c in enumerate(clips):
        d=length(clip(c));a+=['-i',clip(c)]
        f+=f'[{i}:v]scale={size},setsar=1,fps=30[v{i}];[{i}:a]aresample=48000,aformat=channel_layouts=stereo,apad,atrim=0:{d:.3f},afade=t=in:d=0.08,afade=t=out:st={d-.22:.3f}:d=0.22[a{i}];'
    f+=''.join(f'[v{i}][a{i}]' for i in range(len(clips)))+f'concat=n={len(clips)}:v=1:a=1[v][a]'
    subprocess.run(a+['-filter_complex',f,'-map','[v]','-map','[a]']+end+[f'{OUT}/{name}-{kind}-{lang}.mp4'],check=True)
def life(name):
    # Quiet stands far away, and the whole ground when the cup goes up.
    v=f'{S}/kar-{kind}-{lang}.mp4';d=length(v);cup=d-104/30
    f=(f'[0:v]scale={size},setsar=1,fps=30[v];[1:a]aresample=48000,aformat=channel_layouts=stereo,atrim=0:{d:.3f},volume=0.5,lowpass=f=1400,afade=t=in:d=0.8,afade=t=out:st={cup:.3f}:d=0.5[q];'
       f'[2:a]aresample=48000,aformat=channel_layouts=stereo,adelay={int(cup*1000)}:all=1,volume=0.9[r];[q][r]amix=inputs=2:duration=longest:normalize=0,apad,atrim=0:{d:.3f},afade=t=out:st={d-.7:.3f}:d=0.7[a]')
    subprocess.run(['ffmpeg','-y','-v','error','-i',v,'-stream_loop','-1','-i',snd+os.environ['CISZA'],'-i',snd+os.environ['PUCHAR'],'-filter_complex',f,'-map','[v]','-map','[a]']+end+[f'{OUT}/{name}-{kind}-{lang}.mp4'],check=True)
if 'gole' in sys.argv[5:] or len(sys.argv)<6:join('1-gole',['06-3','01-1','07-3'])
if 'podania' in sys.argv[5:] or len(sys.argv)<6:join('2-podania',['12-2','19-2','03-2'])
if 'kariera' in sys.argv[5:] or len(sys.argv)<6:life('3-kariera')
