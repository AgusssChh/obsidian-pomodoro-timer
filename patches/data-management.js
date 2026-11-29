// All operations below are serialized by the existing run() queue.
const deletePath=O.normalizePath(plugin.manifest.dir+'/goodtime-delete-last.json');
const v06SessionCaption=r=>`${O.moment(r.end).format(config.timeFormat)} · ${r.is_break?config.restName:config.workName} · ${humanDuration(r.duration)} · ${r.label||'No label'}${r.taskPath?' · '+v06NoteName(r.taskPath):''}`;
const v06Modal=title=>{const m=new O.Modal(plugin.app);m.contentEl.createEl('h2',{text:title});return m;};
const v06AllNotes=async()=>{const out=[];for(const f of vault.getMarkdownFiles())out.push({path:f.path,old:await vault.read(f)});return out;};
const v06ValidatePlan=async plan=>{for(const x of plan){const f=vault.getAbstractFileByPath(x.path);if(!(f instanceof O.TFile)||await vault.read(f)!==x.old)throw Error('Note changed since preview: '+x.path);}};
const v06ApplyDeletion=async(plan,selected,blockImports)=>{
  if(!plan.length)throw Error('No recognized session lines selected');if(indexError)throw indexError;if(blockImports&&exclusionsError)throw exclusionsError;
  await v06ValidatePlan(plan);const ids=new Set(plan.flatMap(x=>x.removed.map(r=>r.key))),when=new Date().toISOString(),next={...exclusions},before={...exclusions};
  const matching=selected.filter(r=>ids.has(key(r)));const token=Date.now()+'-'+Math.random().toString(36).slice(2,8);
  if(blockImports)for(const r of matching)next[key(r)]={session:r,deletedAt:when,operation:token};
  const payload={schema:'goodtime-deletion-v1',operation:token,at:when,changes:plan,selected:matching,blocked:blockImports,exclusionsBefore:before,exclusionsAfter:next};
  const immutable=O.normalizePath(plugin.manifest.dir+'/goodtime-delete-'+token+'.json');
  await vault.adapter.write(immutable,JSON.stringify(payload));await vault.adapter.write(deletePath,JSON.stringify(payload));
  // A stale journal entry must not recreate a deliberately removed record.
  if(pending.some(x=>ids.has(x.id))){const previous=pending;pending=pending.filter(x=>!ids.has(x.id));try{await persistPending();}catch(e){pending=previous;throw e;}}
  let done=0;
  try{
    for(const x of plan){const f=vault.getAbstractFileByPath(x.path);await vault.process(f,text=>{if(text!==x.old)throw Error('Note changed during deletion: '+x.path);return x.next;});noteCache.delete(x.path);done++;}
    if(blockImports)await persistExclusions(next);
  }catch(e){event('Deletion partial',`${done}/${plan.length} notes: ${e.message}`);throw Error(`Deletion interrupted after ${done} notes. Backup: ${immutable}. Use Undo latest deletion. ${e.message}`);}
  event('Delete sessions',`${ids.size} identities, ${done} notes, exclusions ${blockImports}`);new O.Notice(`Removed ${ids.size} session identities from ${done} notes. Backup saved.`,9000);await v06RefreshDashboards();
};
const openDeletion=(initial=null)=>run(async()=>{
  const rows=await collect(),m=v06Modal('Manage session logs'),selected=new Set(initial?[key(initial)]:[]);let blockImports=true,query='',plan=null;
  m.contentEl.createEl('p',{text:'Deleting removes the selected complete log lines, not tasks or notes. Keep metadata and aliases for recovery. You can also prevent these records from returning in a later import.'});
  const status=m.contentEl.createEl('p',{cls:'gt06-help'}),list=m.contentEl.createDiv({cls:'gt06-delete-list'}),actions=m.contentEl.createDiv(),preview=m.contentEl.createDiv({cls:'gt06-delete-preview'});
  const invalidate=()=>{plan=null;preview.empty();status.setText(selected.size+' selected of '+rows.length);};
  const draw=()=>{list.empty();const found=rows.slice().reverse().filter(r=>!query||v06SessionCaption(r).toLowerCase().includes(query)||String(r.source||'').toLowerCase().includes(query));for(const r of found.slice(0,300)){const row=list.createEl('label',{cls:'gt06-delete-row'}),check=row.createEl('input',{attr:{type:'checkbox'}});check.checked=selected.has(key(r));check.onchange=()=>{if(check.checked)selected.add(key(r));else selected.delete(key(r));invalidate();};row.createSpan({text:v06SessionCaption(r)+' · '+(r.source||'Unknown')});}if(found.length>300)list.createEl('small',{text:'First 300 matches; narrow your search.'});};
  const search=new O.Setting(actions).setName('Search').addText(t=>t.setPlaceholder('Date, label, note or source').onChange(v=>{query=v.toLowerCase().trim();draw();}));
  // Keep search above the list without removing its event listeners.
  m.contentEl.insertBefore(actions,list);
  new O.Setting(actions).setName('Block re-import').setDesc('Recommended for test records. Uncheck if a later import should restore them.').addToggle(t=>t.setValue(true).onChange(v=>{blockImports=v;invalidate();}));
  new O.Setting(actions).addButton(b=>b.setButtonText('Clear selection').onClick(()=>{selected.clear();invalidate();draw();})).addButton(b=>b.setButtonText('Preview deletion').onClick(()=>run(async()=>{
    preview.empty();const chosen=rows.filter(r=>selected.has(key(r)));if(!chosen.length){status.setText('Select at least one session.');return;}
    plan=v06DeletionPlan(await v06AllNotes(),new Set(chosen.map(key)),index,parseLegacyDate);const count=plan.reduce((n,x)=>n+x.removed.length,0),matched=new Set(plan.flatMap(x=>x.removed.map(y=>y.key)));
    status.setText(`${matched.size} of ${chosen.length} identities matched · ${count} lines · ${plan.length} notes`);for(const x of plan.slice(0,25))preview.createEl('p',{text:x.path+' · '+x.removed.length+' lines'});if(matched.size!==chosen.length)preview.createEl('p',{text:'Unrecognized or missing lines are left untouched; reformat/migrate them first if needed.'});if(!plan.length)return;
    const approved=plan,blocked=blockImports;new O.Setting(preview).addButton(btn=>btn.setButtonText('Delete selected with backup').setWarning().onClick(()=>{if(plan!==approved)return;m.close();run(()=>v06ApplyDeletion(approved,chosen,blocked));}));
  })));
  draw();invalidate();m.open();
});
const undoDeletion=()=>run(async()=>{
  if(!await vault.adapter.exists(deletePath))return new O.Notice('No deletion backup found');const payload=JSON.parse(await vault.adapter.read(deletePath));if(payload.schema!=='goodtime-deletion-v1'||!Array.isArray(payload.changes))throw Error('Invalid deletion backup');const m=v06Modal('Undo latest session deletion');m.contentEl.createEl('p',{text:`Restore up to ${payload.changes.length} notes, only if their contents still exactly match the deletion output. Other notes and later edits are untouched.`});
  new O.Setting(m.contentEl).addButton(b=>b.setButtonText('Restore unchanged notes').setCta().onClick(()=>{m.close();run(async()=>{let done=0;const restored=new Set();for(const x of payload.changes){const f=vault.getAbstractFileByPath(x.path);if(!(f instanceof O.TFile))continue;await vault.process(f,text=>{if(text!==x.next)return text;done++;for(const r of x.removed)restored.add(r.key);return x.old;});noteCache.delete(x.path);}if(restored.size&&!exclusionsError){const next={...exclusions};for(const id of restored)if(next[id]?.operation===payload.operation){if(payload.exclusionsBefore[id])next[id]=payload.exclusionsBefore[id];else delete next[id];}await persistExclusions(next);}event('Undo deletion',`${done} notes`);new O.Notice(`Restored ${done}/${payload.changes.length} unchanged notes.`);await v06RefreshDashboards();});}));m.open();
});
const exclusionsDialog=()=>{const m=v06Modal('Import exclusions');m.contentEl.createEl('p',{text:'Removing an exclusion allows a later import to restore the session. It does not create a session by itself.'});const selected=new Set();if(exclusionsError){m.contentEl.createEl('p',{text:exclusionsError.message});m.open();return;}for(const [id,x] of Object.entries(exclusions).slice(0,500)){const row=m.contentEl.createEl('label',{cls:'gt06-delete-row'}),check=row.createEl('input',{attr:{type:'checkbox'}});check.onchange=()=>check.checked?selected.add(id):selected.delete(id);row.createSpan({text:x.session?v06SessionCaption(x.session):id});}if(Object.keys(exclusions).length>500)m.contentEl.createEl('small',{text:'Showing first 500 exclusions.'});new O.Setting(m.contentEl).addButton(b=>b.setButtonText('Allow selected to re-import').onClick(()=>{m.close();run(async()=>{const next={...exclusions};for(const id of selected)delete next[id];await vault.adapter.write(O.normalizePath(plugin.manifest.dir+'/goodtime-exclusions-backup-'+Date.now()+'.json'),JSON.stringify(exclusions));await persistExclusions(next);event('Exclusions cleared',selected.size);new O.Notice(`${selected.size} exclusions removed`);});}));m.open();};
const createBackup=async(manual=false)=>{
  const last=Date.parse(config.lastBackup||''),hours=Math.max(1,Math.min(168,Number(config.backupHours)||24));if(!manual&&(!config.autoBackup||(Number.isFinite(last)&&Date.now()-last<hours*3600000)))return;
  if(indexError)throw indexError;if(exclusionsError)throw exclusionsError;
  const folder=v06BackupFolder(config.backupFolder,config.folder),rows=await collect();let path='';for(const part of folder.split('/')){path=path?path+'/'+part:part;const f=vault.getAbstractFileByPath(path);if(!f)await vault.createFolder(path);else if(!(f instanceof O.TFolder))throw Error('Backup folder path is a file: '+path);}
  const stamp=new Date().toISOString().replace(/[:.]/g,'-')+'-'+Math.random().toString(36).slice(2,8),base=folder+'/focus-backup-'+stamp;
  const backup={schema:'goodtime-bridge-backup-v1',duration_unit:'minutes',createdAt:new Date().toISOString(),sessions:rows.map(({_gtAlias,...r})=>r),sessionIndex:index,exclusions,settings:{bridge:config,native:plugin.getSettings()},pending};
  await vault.create(base+'.json',JSON.stringify(backup,null,2));config.lastBackup=new Date().toISOString();await save();if(config.backupCsv)try{await vault.create(base+'.csv',exportCsv(rows));}catch(e){event('CSV backup failed',e.message);new O.Notice('JSON backup saved; optional CSV export failed: '+e.message);}event('Backup',base+'.json · '+rows.length+' sessions');if(manual)new O.Notice('Backup saved: '+base+'.json',8000);
};
const restoreBackupDialog=()=>{const picker=document.createElement('input');picker.type='file';picker.accept='.json';picker.onchange=()=>{const f=picker.files?.[0];if(!f)return;run(async()=>{
  if(indexError)throw Error('The current index cannot be read. Back up the corrupt index and restore a valid index file first.');const obj=JSON.parse(await f.text());if(obj.schema!=='goodtime-bridge-backup-v1'||!obj.sessionIndex||typeof obj.sessionIndex!=='object'||Array.isArray(obj.sessionIndex))throw Error('Choose a v0.6 backup JSON');
  const base=JSON.stringify(index),draft={...index};let added=0,conflicts=0,same=0;for(const [id,raw] of Object.entries(obj.sessionIndex)){try{const r=normalize(raw);if(!/^[a-f0-9]{32}$/.test(id)||await refId(r)!==id)throw Error('Invalid identity');const a=raw._gtAlias;if(a!==undefined&&(!/^[a-f0-9]{8,32}$/.test(a)||!id.startsWith(a)))throw Error('Invalid alias');const lookup=aliases(draft);if(draft[id]){if(a&&draft[id]._gtAlias!==a){if(!draft[id]._gtAlias&&(!lookup.has(a)||lookup.get(a)===id)){draft[id]={...draft[id],_gtAlias:a};added++;}else conflicts++;}else same++;continue;}if(lookup.has(id)||a&&lookup.has(a))throw Error('Alias collision');draft[id]={...r,...(a?{_gtAlias:a}:{})};added++;}catch(e){conflicts++;}}
  const m=v06Modal('Recover missing session metadata');m.contentEl.createEl('p',{text:`${added} missing entries or aliases can be restored; ${same} already present; ${conflicts} conflicts or invalid entries skipped. No Markdown, active timer, settings, or exclusions will be overwritten.`});new O.Setting(m.contentEl).addButton(b=>b.setButtonText('Merge metadata').setDisabled(!added).setCta().onClick(()=>{m.close();run(async()=>{if(JSON.stringify(index)!==base)throw Error('Index changed since preview; reopen backup');await persistIndex(draft);event('Metadata restored',added);new O.Notice(`${added} metadata entries restored`);await v06RefreshDashboards();});}));m.open();});};picker.click();};
const v06RefreshDashboards=async()=>{for(const leaf of plugin.app.workspace.getLeavesOfType('goodtime-focus-dashboard'))try{await drawDashboard(leaf.view);}catch(e){event('Dashboard refresh failed',e.message);}};
plugin.addCommand({id:'goodtime-manage-sessions',name:'Goodtime: Manage and delete sessions',callback:()=>openDeletion()});
plugin.addCommand({id:'goodtime-delete-undo',name:'Goodtime: Undo latest session deletion',callback:undoDeletion});
plugin.addCommand({id:'goodtime-backup-now',name:'Goodtime: Create history backup',callback:()=>run(()=>createBackup(true))});
plugin.addCommand({id:'goodtime-backup-recover',name:'Goodtime: Recover missing session metadata from backup',callback:restoreBackupDialog});
plugin.addCommand({id:'goodtime-exclusions',name:'Goodtime: Manage import exclusions',callback:exclusionsDialog});
plugin.registerInterval(window.setInterval(()=>{if(config.autoBackup)run(()=>createBackup(false));},60000));
