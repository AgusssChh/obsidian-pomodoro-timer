from pathlib import Path
import sys, shutil
p=Path(sys.argv[1])
s=p.read_text(encoding='utf-8')
for token in ('var PomodoroTimerPlugin = class','var Logger = class','continueAfterZero','require_main'):
    if token not in s: raise SystemExit('Unexpected base bundle: '+token)
if 'Goodtime bridge for AmadeusJJ' in s: raise SystemExit('Already patched')
b=p.with_name(p.name+'.before-goodtime')
if b.exists(): raise SystemExit('Backup already exists; refusing overwrite')
shutil.copy2(p,b)
ext=Path(__file__).with_name('goodtime-extension.js').read_text(encoding='utf-8')
t=p.with_name(p.name+'.tmp');t.write_text(s+'\n'+ext,encoding='utf-8');t.replace(p)
print('Patched:',p,'Backup:',b)
