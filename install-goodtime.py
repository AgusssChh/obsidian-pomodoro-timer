from pathlib import Path
import sys, shutil, subprocess, tempfile
if len(sys.argv)!=2: raise SystemExit('Usage: python install-goodtime.py /path/to/main.js')
p=Path(sys.argv[1]); raw=p.read_bytes(); s=raw.decode('utf-8')
marker='/* Goodtime bridge for AmadeusJJ'
if marker in s: s=s.split(marker,1)[0].rstrip()+'\n'
for token in ('var PomodoroTimerPlugin = class','var Logger = class','continueAfterZero','require_main','var PomodoroSettings','var Timer = _Timer'):
    if token not in s: raise SystemExit('Unexpected base bundle: '+token)
# Fix the existing infinite-mode state typo, if present.
s=s.replace('if (!s.continueAfterZero) {','if (!state.continueAfterZero) {')
ext=Path(__file__).with_name('goodtime-extension.js').read_text(encoding='utf-8')
b=p.with_name(p.name+'.before-goodtime-v031'); i=1
while b.exists(): b=p.with_name(p.name+'.before-goodtime-v031.'+str(i)); i+=1
shutil.copy2(p,b)
t=p.with_name(p.name+'.goodtime.tmp.js'); t.write_text(s+'\n'+ext,encoding='utf-8')
try:
    if shutil.which('node'): subprocess.run(['node','--check',str(t)],check=True)
    t.replace(p)
finally:
    if t.exists(): t.unlink()
print('Updated:',p,'Backup:',b)
