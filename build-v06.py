#!/usr/bin/env python3
"""Build v0.6 from the published v0.5 bundle without modifying the checkout."""
import argparse
import json
import re
import shutil
import subprocess
import tempfile
import zipfile
from pathlib import Path

HERE = Path(__file__).resolve().parent
BASE_MARKER = '/* Goodtime bridge for AmadeusJJ v0.5-beta */'
NEW_MARKER = '/* Goodtime Bridge v0.6.0-beta; source-targeted upgrade */'
COMMIT = '686b6140116a663ecf8b3f9e84c52eed0eeaa8bb'

class BuildError(Exception):
    pass

def read_patch(name):
    return (HERE / 'patches' / name).read_text(encoding='utf-8').strip() + '\n'

def once(text, old, new):
    count = text.count(old)
    if count != 1:
        raise BuildError(f'Expected one source anchor, found {count}: {old[:130]!r}')
    return text.replace(old, new, 1)

def span(text, start, end, replacement):
    if text.count(start) != 1:
        raise BuildError(f'Ambiguous or missing start anchor: {start[:130]!r}')
    i = text.index(start)
    j = text.find(end, i + len(start))
    if j < 0:
        raise BuildError(f'Missing end anchor {end[:130]!r} after {start[:100]!r}')
    return text[:i] + replacement + text[j:]

def patch_extension(s):
    s = once(s, BASE_MARKER, NEW_MARKER)
    s = once(s, 'const csv = text => {', read_patch('helpers.js')+'const csv = text => {')
    # Export helpers for tests, leaving the original parser/identity exports intact.
    s = once(s, 'module.exports={parse,key,', 'module.exports={v06NoteName,v06Block,v06TaskKey,v06TaskCaption,v06Time,v06ClockModel,v06Excluded,v06DeleteLine,v06DeletionPlan,v06BackupFolder,v06InsertToken,v06ChartKeys,v06ChartValue,parse,key,')
    s = once(s, 'let config={', 'let config={showTasks:true,showRestUsed:false,clockSize:232,compactClockSize:152,ringWeight:"normal",autoBackup:false,backupFolder:"Goodtime/backups",backupHours:24,backupCsv:false,lastBackup:"",showLogTask:true,tagMode:"mapped",')
    s = once(s, 'dashboardMetric:"focus"', 'dashboardMetric:"both"')
    s = once(s, '};try{if(await vault.adapter.exists(configPath))Object.assign(config,JSON.parse(await vault.adapter.read(configPath)));}', '''};const bridgeDefaults=JSON.parse(JSON.stringify(config));try{if(await vault.adapter.exists(configPath)){const oldConfig=JSON.parse(await vault.adapter.read(configPath));Object.assign(config,oldConfig);if(!Object.prototype.hasOwnProperty.call(oldConfig,'tagMode')&&oldConfig.defaultTag)config.tagMode='manual';}}''')
    # Display the note basename but retain complete metadata and stable task IDs.
    s = once(s, 'task:cleanValue(r.taskName||r.taskPath)', 'task:cleanValue(v06NoteName(r.taskPath)||r.taskName),task_name:cleanValue(r.taskName),task_block:v06Block(r.taskBlock)')
    s = once(s, "${label||'—'}${tag?' #'+tag:''}", "${label||'—'}${c.showLogTask&&f.task&&f.task!==label?' · '+f.task:''}${tag?' #'+tag:''}")
    s = once(s, "return line+(tag&&!(format==='custom'&&String(c.logTemplate).includes('{{tag}}'))?' #'+tag:'')+' '+ref;", "return line+(c.showLogTask&&f.task&&f.task!==label&&format!=='custom'?(format==='verbose'?' (task:: '+f.task.replace(/[()]/g,'')+')':' · '+f.task):'')+(tag&&!(format==='custom'&&String(c.logTemplate).includes('{{tag}}'))?' #'+tag:'')+' '+ref;")
    s = span(s, 'add(result.tasks,r.taskPath?', 'add(result.days,', 'add(result.tasks,v06TaskKey(r),r);')
    s = span(s, 'let nativeTask=null;const taskFor=', 'const historical=', read_patch('tasks.js'))
    s = once(s, "taskName:task.name||task.description||''", "taskName:task.blockLink||task.blockId||task.id?(task.description||task.name||''):(v06NoteName(task.path)||task.name||task.description||'')")
    # Preserve original pending-write recovery and avoid replaying a removed journal entry.
    s = once(s, 'if(seen.has(item.id)||await writeNativeRaw(item.ctx))', 'if(seen.has(item.id)||Object.prototype.hasOwnProperty.call(exclusions,item.id)||await writeNativeRaw(item.ctx))')
    s = once(s, 'const importedRow=', read_patch('exclusions.js')+'const importedRow=')
    # No default native label/tag overrides on an imported record; an explicit mapping may add a tag.
    s = once(s, "tag:r.tag||(tag?'goodtime/'+tag:'')", "tag:r.tag||(config.tagMode==='none'?'':v06MappedTag(r.label,config))")
    s = once(s, "filename='manual')=>{const rows=parse", "filename='manual')=>{if(exclusionsError)throw exclusionsError;const rows=parse")
    s = once(s, 'let added=0,skipped=0,conflicts=0;const details=[],review=[];for(const r of rows){const id=key(r)', 'let added=0,skipped=0,conflicts=0,excluded=0;const details=[],review=[];for(const r of rows){if(v06Excluded(r,exclusions)){skipped++;excluded++;continue;}const id=key(r)')
    s = once(s, 'const report={added,skipped,conflicts,details,review}', 'const report={added,skipped,conflicts,excluded,details,review}')
    s = once(s, '${report.review.length} reviewable changes or precision upgrades.', '${report.review.length} reviewable changes or precision upgrades; ${report.excluded||0} intentionally excluded.')
    s = once(s, "&&/^(csv|json)$/i.test(f.extension)", "&&/^(csv|json)$/i.test(f.extension)&&!/^focus-backup-/i.test(f.name||f.path.split('/').pop())")
    s = once(s, "for(const format of ['csv','json'])this.addCommand", read_patch('data-management.js')+"for(const format of ['csv','json'])this.addCommand")
    s = span(s, 'const tab=this.settingTab;', 'let flow={', read_patch('settings.js'))
    s = span(s, 'const flowStatus=plugin.addStatusBarItem(),flowPanels=new Set();', 'const flowSwitch=next=>', read_patch('timer-paint.js'))
    s = span(s, 'const mountFlow=el=>', 'const applyProfile=name=>', read_patch('timer-view.js'))
    s = span(s, 'const applyProfile=name=>', 'const selectMode=', read_patch('profile.js'))
    s = span(s, "if(typeof TimerView!=='undefined'){const open=", 'const showFlow=async()=>', read_patch('decorate.js'))
    # Keep analytics periods, filters, and heatmap implementation; replace chart and history renderers.
    s = once(s, "el.empty();el.style.overflow='auto';el.createEl('h2',{text:'Focus dashboard'})", "el.empty();el.classList.add('gt06-dashboard');el.classList.toggle('gt06-compact',!!config.compactUI);el.style.overflow='auto';el.createEl('h2',{text:'Focus dashboard'})")
    s = once(s, "metric=config.dashboardMetric||'focus'", "metric=config.dashboardMetric||'both'")
    s = once(s, "const controls=el.createDiv(),body=el.createDiv();const draw=()=>", "const controls=el.createDiv({cls:'gt06-dashboard-controls'}),body=el.createDiv({cls:'gt06-dashboard-body'});const draw=()=>")
    s = span(s, 'const taskKey=r=>r.taskPath?', 'const available=rows.filter', 'const taskKey=v06TaskKey;')
    s = once(s, "bars('Per task / label',[...t.tasks].sort((a,b)=>b[1].focus-a[1].focus))", "bars('Per task / label',[...t.tasks].sort((a,b)=>b[1].focus-a[1].focus).map(([k,v])=>[v06TaskCaption(k,current),v]))")
    s = span(s, 'if(config.dashboardHistory){', ';let periodControl;', read_patch('history.js')+'}')
    s = once(s, "d.addOption('focus',config.workName).addOption('rest',config.restName)", "d.addOption('both',config.workName+' + '+config.restName).addOption('focus',config.workName).addOption('rest',config.restName)")
    s = once(s, 'd.addOption(t,t);d.onChange(v=>{taskFilter=v;draw();})', 'd.addOption(t,v06TaskCaption(t,rows));d.onChange(v=>{taskFilter=v;draw();})')
    s = span(s, 'const drawChart=(body,series,labels,type,metric,c)=>', 'plugin.registerView(dashboardType,', read_patch('chart.js'))
    s = once(s, 'Goodtime Bridge v0.5 beta loaded', 'Goodtime Bridge v0.6.0-beta loaded')
    s = once(s, "event('Startup','0.5 beta')", "event('Startup','0.6.0-beta')")
    return s

def build(repo, output, zip_path=None, node='node'):
    repo, output = repo.resolve(), output.resolve()
    if repo == output or output.exists():
        raise BuildError('Output must be a new directory; source is never modified.')
    if zip_path and zip_path.exists():
        raise BuildError('ZIP output already exists.')
    main = (repo/'main.js').read_text(encoding='utf-8-sig')
    if main.count(BASE_MARKER) != 1:
        raise BuildError(f'Expected the unmodified v0.5 bridge in main.js from commit {COMMIT}.')
    pos=main.index(BASE_MARKER)
    core, bridge=main[:pos],main[pos:]
    if not bridge.rstrip().endswith('})();'):
        raise BuildError('Unexpected bridge ending; no files changed.')
    source=repo/'goodtime-extension.js'
    if source.exists() and source.read_text(encoding='utf-8-sig').strip()!=bridge.strip():
        print('Note: using the bridge embedded in main.js, which is the installed source of truth.')
    patched=patch_extension(bridge)
    manifest=json.loads((repo/'manifest.json').read_text(encoding='utf-8-sig'))
    if not isinstance(manifest.get('id'),str) or not manifest['id']:
        raise BuildError('Invalid plugin manifest.')
    manifest['version']='0.6.0'
    css=(repo/'styles.css').read_text(encoding='utf-8-sig')
    if not shutil.which(node):
        raise BuildError('Node.js is required for syntax checks and helper tests. Install Node 20 or newer, or pass --node PATH.')
    output.parent.mkdir(parents=True,exist_ok=True)
    with tempfile.TemporaryDirectory(prefix='gt06-build-',dir=output.parent) as tmp:
        stage=Path(tmp)/'release';stage.mkdir()
        (stage/'main.js').write_text(core+patched,encoding='utf-8')
        (stage/'goodtime-extension.js').write_text(patched,encoding='utf-8')
        (stage/'styles.css').write_text(css+'\n'+read_patch('appearance.css'),encoding='utf-8')
        (stage/'manifest.json').write_text(json.dumps(manifest,indent=2,ensure_ascii=False)+'\n',encoding='utf-8')
        # Public files only. No vault settings, session index, logs or databases are copied.
        for name in ['goodtime-db.py','goodtime-db-gui.py','test-db.py','LICENSE','LICENSE.md','LICENSE.txt']:
            if (repo/name).is_file(): shutil.copy2(repo/name,stage/name)
        for name in ['README.md','GUIDE.md','CHANGELOG.md','test-v06.js','.gitignore']:
            shutil.copy2(HERE/name,stage/name)
        for file in ['main.js','goodtime-extension.js','test-v06.js']:
            subprocess.run([node,'--check',str(stage/file)],check=True)
        subprocess.run([node,str(stage/'test-v06.js')],check=True)
        shutil.move(str(stage),str(output))
    if zip_path:
        zip_path.parent.mkdir(parents=True,exist_ok=True)
        with zipfile.ZipFile(zip_path,'x',zipfile.ZIP_DEFLATED) as z:
            for p in sorted(output.iterdir()):
                if p.is_file(): z.write(p,p.name)
    print(f'Built {output}\nSyntax and v0.6 helper tests passed. Actual Obsidian runtime validation is still required.')
    if zip_path: print(f'ZIP: {zip_path}')

def main_cli():
    p=argparse.ArgumentParser(description=__doc__)
    p.add_argument('--repo',type=Path,required=True,help='Local v0.5 repository or plugin source folder')
    p.add_argument('--output',type=Path,required=True,help='New release directory')
    p.add_argument('--zip',type=Path,help='Optional new ZIP output')
    p.add_argument('--node',default='node',help='Node.js executable')
    a=p.parse_args()
    try: build(a.repo,a.output,a.zip,a.node)
    except (BuildError,OSError,ValueError,subprocess.CalledProcessError) as e: p.exit(1,f'Build stopped: {e}\nSource files were not modified.\n')

if __name__=='__main__': main_cli()
