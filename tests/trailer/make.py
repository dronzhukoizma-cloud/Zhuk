import json,os,subprocess,shutil,glob
T='/tmp/claude-0/s/385024587255/scratchpad/tr/stills'
OUT='/home/user/laststation/promo'
C=json.load(open('clips.json'))
F=30
def run(a):subprocess.run(a,check=True)
for k,c in C.items():
    d=f'fr_{k}';shutil.rmtree(d,ignore_errors=True);os.makedirs(d)
    n=0;wins=[]
    for si,(sc,a,b,_) in enumerate(c['segs']):
        fs=sorted(glob.glob(f'{T}/{sc}_*.jpg'))[a:b];t0=n/F
        for f in fs:os.symlink(f,f'{d}/{n:05d}.jpg');n+=1
        wins.append((t0,n/F))
    dur=n/F;card=2.6;tot=dur+card
    inputs=['-framerate',str(F),'-i',f'{d}/%05d.jpg']
    for si in range(len(c['segs'])):inputs+=['-loop','1','-t',str(dur),'-framerate',str(F),'-i',f'ov_{k}_{si}.png']
    inputs+=['-loop','1','-t',str(card),'-i','card.png']
    fc=('[0:v]split=2[a][b];'
        '[a]scale=3413:1920,crop=1080:1920,boxblur=30:2,eq=brightness=-0.25[bg];'
        '[b]crop=1280:1080:320:0,scale=1080:911:flags=lanczos[g];'
        '[bg][g]overlay=0:520[v0];')
    last='v0'
    for si,(t0,t1) in enumerate(wins):
        a0=t0;fc+=f"[{si+1}:v]format=rgba,fade=t=in:st={a0:.2f}:d=0.3:alpha=1[o{si}];[{last}][o{si}]overlay=0:0:enable='between(t,{t0:.3f},{t1:.3f})'[v{si+1}];";last=f'v{si+1}'
    ci=len(c['segs'])+1
    fc+=f'[{last}]format=yuv420p,setsar=1[gv];[{ci}:v]scale=1080:1920,format=yuv420p,setsar=1,fade=t=in:d=0.5[cv];[gv][cv]concat=n=2:v=1:a=0,fade=t=in:d=0.4[v]'
    run(['ffmpeg','-y','-loglevel','error','-f','lavfi','-i',f"aevalsrc='0.22*sin(2*PI*55*t)*(0.6+0.4*sin(2*PI*0.25*t))+0.12*sin(2*PI*82.4*t)*(0.5+0.5*sin(2*PI*0.17*t))+0.07*sin(2*PI*110*t+3*sin(2*PI*0.5*t))+0.4*exp(-mod(t,1.2)*9)*sin(2*PI*48*t)*lte(t,{dur-0.3})':s=44100:d={tot}",'-af',f'lowpass=f=900,afade=t=in:d=1,afade=t=out:st={tot-2}:d=2,volume=1.6',f'm_{k}.wav'])
    run(['ffmpeg','-y','-loglevel','error',*inputs,'-i',f'm_{k}.wav','-filter_complex',fc,'-map','[v]','-map',f'{ci+1}:a','-c:v','libx264','-preset','slow','-crf','24','-tune','animation','-r','30','-c:a','aac','-b:a','128k','-shortest','-movflags','+faststart',f'{OUT}/short_{k}.mp4'])
    print(k,round(tot,1),'s')
