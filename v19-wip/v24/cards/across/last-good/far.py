# A big part of a card that is not needed in the first minute lives in a second file. ONE LINE in your edits.py (after s is read, before s is written):
#   sys.path.insert(0,N+'/cards/across');from far import far;s=far(s,'NAME',[H+'/far/a.js',H+'/far/b.js'],sys.argv[2])
# Your files are written exactly as if they stood in the game: every word of the game (YOU, G, scene, say, K, S ...) can be read, called and set, also functions you wrap (tap=function...). The last statement of the file is `return {...}`: what you give out.
# In the page:  ACR.load('NAME').then(m=>m.start())   · ACR.ready('NAME') = already there · ACR.get('NAME') = only fetch it (the page does that by itself, quietly, a minute after the start) · it rejects when there is no net after 3 tries (six seconds); the next call tries again
import os,subprocess,json,sys
D=os.path.dirname(os.path.abspath(__file__));END="BOOT.done();// V20 speed: all is built, the clock may run"
def far(s,name,files,out):
    O=os.path.dirname(os.path.abspath(out));t=os.path.join(O,'.far-in.html')
    if '// ==== V24 LOADER ====' not in s:
        assert s.count(END)==1;s=s.replace(END,"// ==== V24 LOADER ====\n"+open(D+'/loader.js',encoding='utf8').read().strip()+"\n// ==== V24 LOADER END ====\n"+END)
    open(t,'w',encoding='utf8').write(s);q=subprocess.run(['node',D+'/far-pack.js',t,name,O]+list(files),capture_output=True,text=True);os.remove(t)
    if q.returncode:raise SystemExit(q.stderr[-1500:] or 'far failed')
    j=json.loads(q.stdout);s=s.replace(END,"ACR.F.%s={u:'%s',W:%s};\n"%(name,j['u'],j['get'])+END);print('far %s: %s, %d bytes raw, %d gzip, %d brotli, %d words'%(name,j['u'],j['raw'],j['gz'],j['br'],j['words']));return s
