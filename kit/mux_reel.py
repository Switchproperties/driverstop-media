"""python3 mux_reel.py <vid> <audio.wav> <out.mp4>: join the 4 scene files, add sound at -14 LUFS, check frame count."""
import subprocess, re, os, sys
vid, wav, out = sys.argv[1:4]
def frames(f): return int(subprocess.run(['ffprobe','-v','error','-count_frames','-select_streams','v:0','-show_entries','stream=nb_read_frames','-of','csv=p=0',f],capture_output=True,text=True).stdout.strip())
def lufs(f):
    o=subprocess.run(['ffmpeg','-hide_banner','-nostats','-i',f,'-af','ebur128=framelog=quiet','-f','null','-'],capture_output=True,text=True).stderr
    return float(re.findall(r'I:\s+(-?[\d.]+) LUFS',o)[-1])
os.makedirs('check', exist_ok=True)
open(f'check/{vid}_list.txt','w').write(''.join(f"file '../scenes/{vid}_{p}.mp4'\n" for p in 'abcd'))
subprocess.run(['ffmpeg','-y','-loglevel','error','-f','concat','-safe','0','-i',f'check/{vid}_list.txt','-c','copy',f'check/{vid}_v.mp4'],check=True)
g = round(-14 - lufs(wav), 1)
tmp = out + '.tmp.mp4'
subprocess.run(['ffmpeg','-y','-loglevel','error','-i',f'check/{vid}_v.mp4','-i',wav,'-map','0:v','-map','1:a','-c:v','copy','-af',f'volume={g}dB,alimiter=limit=0.95:level=false','-c:a','aac','-b:a','256k','-ar','48000','-movflags','+faststart','-shortest',tmp],check=True)
os.replace(tmp, out)
print(vid, 'frames', frames(out), 'lufs', lufs(out), 'MB', round(os.path.getsize(out)/1e6,1))
