// Task identity, Markdown counter edits, and selection service. Inspired by the
// Tasks and multi-selection behavior of rupel190 and Barrel-Titor (MIT).
const TaskPolicy=(()=>{
  const id=value=>String(value??'').trim().replace(/^\^/,'').match(/^[A-Za-z0-9-]+$/)?.[0]||'';
  const anchors=line=>Array.from(String(line).matchAll(/(?:^|[ \t])\^([A-Za-z0-9-]+)(?=[ \t]|$)|\^(gt-task-[A-Za-z0-9-]+)(?=[ \t]|$)/g)).map(m=>({id:m[1]||m[2],start:m.index,end:m.index+m[0].length})).filter(m=>!String(line).slice(0,m.start).match(/\[\[[^\]]*$/));
  const block=line=>{const list=anchors(line);return list.length===1?list[0].id:'';};
  const canonical=line=>{const list=anchors(line);if(list.length>1)throw Error('Multiple block IDs on this task. Keep the historical IDs until you resolve the duplicate manually.');if(!list.length)return line;const a=list[0];return (line.slice(0,a.start).trimEnd()+' '+line.slice(a.end).trimStart()).trimEnd()+' ^'+a.id;};
  const isTask=line=>/^[\s>]*(?:[-+*]|\d+[.)])\s+\[[^\]\r\n]\](?:\s|$)/.test(line);
  const key=t=>JSON.stringify([t.path,id(t.blockLink||t.taskBlock)||'line:'+t.line]);
  const summary=t=>({path:String(t.path||''),block:id(t.blockLink||t.taskBlock||t.blockId||t.block),name:String(t.description||t.name||'')});
  const normalized=list=>Array.isArray(list)?list.filter(t=>t&&typeof t==='object'&&t.path&&id(t.block||t.blockLink||t.taskBlock)).map(t=>({path:String(t.path),block:id(t.block||t.blockLink||t.taskBlock),name:String(t.name||t.description||'')})).slice(0,100):[];
  const find=(lines,task,ignored=new Set())=>{
    const b=id(task.blockLink||task.taskBlock||task.block);let hits=[];
    if(b){const occurrences=lines.filter((line,i)=>!ignored.has(i)&&anchors(line).some(x=>x.id===b));if(occurrences.length>1)throw Error('Task block ID is ambiguous in its note.');hits=lines.flatMap((line,i)=>!ignored.has(i)&&isTask(line)&&anchors(line).some(x=>x.id===b)?[i]:[]);}
    else{const txt=String(task.text||'').replace(/\r$/,'');if(!txt)throw Error('Task source is unavailable. Re-select it in the file.');hits=lines.flatMap((line,i)=>!ignored.has(i)&&isTask(line)&&line===txt?[i]:[]);}
    if(hits.length!==1)throw Error(hits.length?'Task reference is ambiguous; select a uniquely identified task.':'Task changed or moved; select it again.');return hits[0];
  };
  const ensure=(old,task,makeId)=>{const nl=old.includes('\r\n')?'\r\n':'\n',lines=old.split(/\r?\n/),{ignored}=HeadingPolicy.scan(lines),i=find(lines,task,ignored);lines[i]=canonical(lines[i]);let b=block(lines[i]);
    if(!b){const used=new Set(lines.flatMap(line=>anchors(line).map(x=>x.id)));for(let attempt=0;attempt<30;attempt++){const next=id(makeId());if(next&&!used.has(next)){b=next;break;}}if(!b)throw Error('Could not allocate a unique task block ID');lines[i]=lines[i].replace(/[ \t]+$/,'')+' ^'+b;}
    return {text:lines.join(nl),task:{...task,line:i,text:lines[i],blockLink:' ^'+b}};
  };
  const increment=line=>{
    if(!isTask(line))throw Error('Not a checklist task');line=canonical(line);
    // Retain indentation, spacing, status, task metadata and Obsidian block ID.
    const field=/(\[|\()\s*🍅::\s*(\d*)\s*(?:\/\s*(\d+))?\s*(\]|\))/u;
    if(field.test(line))return line.replace(field,(_,open,actual,expected,close)=>open+'🍅:: '+(Number(actual||0)+1)+(expected!==undefined?'/'+expected:'')+close);
    const start=line.match(/^[\s>]*(?:[-+*]|\d+[.)])\s+\[[^\]\r\n]\]\s*/)?.[0].length||0;
    const body=line.slice(start);const metadata=body.search(/(?:^|[ \t])(?:[➕📅📆🗓✅❌🔁🛫⏳⌛🔺⏫🔼🔽⏬⏰🆔⛔]|[[(](?:due|scheduled|start|created|completion|done|cancelled|priority|repeat|recurrence|id|dependsOn)::|\^[A-Za-z0-9-]+[ \t]*$)/u);
    const pos=metadata<0?line.trimEnd().length:start+metadata;
    return line.slice(0,pos).trimEnd()+' [🍅:: 1]'+(pos<line.length?( /^\s/.test(line.slice(pos))?'':' ')+line.slice(pos):'');
  };
  const addReference=(old,task,ref,incrementCount=false)=>{const nl=old.includes('\r\n')?'\r\n':'\n',lines=old.split(/\r?\n/),{ignored}=HeadingPolicy.scan(lines),i=find(lines,task,ignored),token=ref.token;if(!/^[a-f0-9]{32}$/.test(token))throw Error('Invalid session reference token');const marker='<!-- gt-task-session:'+token+' -->';const prefix=lines[i].match(/^([ \t>]*)(?:[-+*]|\d+[.)])\s+/)?.[1]||'';const sub=prefix+'  ';let end=i+1;while(end<lines.length&&(lines[end].startsWith(sub)||!lines[end].trim()))end++;if(lines.slice(i+1,end).some(l=>l.endsWith(marker)))return old;lines[i]=incrementCount?increment(lines[i]):canonical(lines[i]);lines.splice(i+1,0,sub+'- '+ref.text+' '+marker);return lines.join(nl);};
  const filter=(tasks,status,query)=>tasks.filter(t=>{const s=String(t.status??' ');const done=Boolean(t.checked)&&![' ','/','-','>','!','?'].includes(s);return (status==='all'||status==='todo'&&!done||status==='completed'&&done||status==='progress'&&s==='/')&&String(t.name||t.description||t.text||'').toLowerCase().includes(query.toLowerCase());});
  return {id,block,anchors,canonical,isTask,key,summary,normalized,find,ensure,increment,addReference,filter};
})();
const createTaskService=(plugin,O)=>{
  const tracker=plugin.tracker,vault=plugin.app.vault,workspace=plugin.app.workspace;let selected=[],listeners=new Set(),busy=Promise.resolve(),noteMode="follow";
  const emit=()=>{for(const fn of listeners)fn();};
  const setPrimary=t=>{tracker.store.update(state=>({...state,task:t}));};
  const pin=(file,on=true)=>{noteMode=on?"pinned":"follow";tracker.store.update(state=>({...state,file:file||state.file,pinned:on}));};
  const chooseNote=file=>serial(async()=>{selected=[];noteMode=file?"pinned":"none";tracker.store.update(state=>({...state,file:file||undefined,pinned:true,task:undefined}));emit();});
  const commit=()=>{setPrimary(selected[0]);emit();};
  const serial=fn=>{const p=busy.then(fn);busy=p.catch(()=>{});return p;};
  const choose=(task,role='primary')=>serial(async()=>{const file=vault.getAbstractFileByPath(task.path);if(!(file instanceof O.TFile)||file.extension!=='md')throw Error('Task note unavailable');let result;
    await vault.process(file,text=>{result=TaskPolicy.ensure(text,task,()=> 'gt-task-'+Math.random().toString(36).slice(2,10));return result.text;});
    const t=result.task,k=TaskPolicy.key(t);selected=selected.filter(x=>TaskPolicy.key(x)!==k);if(role!=='primary'&&selected.length>=101)throw Error('Choose at most 100 secondary tasks');if(role==='primary'||!selected.length)selected.unshift(t);else selected.push(t);commit();return t;});
  const remove=t=>serial(async()=>{selected=selected.filter(x=>TaskPolicy.key(x)!==TaskPolicy.key(t));commit();});
  const clear=()=>serial(async()=>{selected=[];commit();});
  const promote=t=>serial(async()=>{const k=TaskPolicy.key(t),match=selected.find(x=>TaskPolicy.key(x)===k);if(match){selected=[match,...selected.filter(x=>TaskPolicy.key(x)!==k)];commit();}});
  const tasksFor=async file=>{if(!(file instanceof O.TFile)||file.extension!=='md')return [];const text=await vault.cachedRead(file),cache=plugin.app.metadataCache.getFileCache(file);return resolveTasks(plugin.getSettings().taskFormat,file,text,cache).map(t=>{const ids=TaskPolicy.anchors(t.text);return ids.length===1?{...t,blockLink:" ^"+ids[0].id}:t;});};
  const chooseProgress=async()=>{if(selected.length||noteMode==='none')return false;const file=tracker.file||workspace.getActiveFile();if(!(file instanceof O.TFile))return false;const list=(await tasksFor(file)).filter(t=>t.status==='/');if(!list.length)return false;await choose(list[0],'primary');for(const t of list.slice(1,101))await choose(t,'secondary');return true;};
  const increment=async task=>{const block=TaskPolicy.id(task?.blockLink||task?.blockId||task?.taskBlock);if(!block||!plugin.getSettings().enableTaskTracking)return false;const file=vault.getAbstractFileByPath(task.path);if(!(file instanceof O.TFile))return false;
    await vault.process(file,old=>{const nl=old.includes('\r\n')?'\r\n':'\n',lines=old.split(/\r?\n/),{ignored}=HeadingPolicy.scan(lines),i=TaskPolicy.find(lines,{blockLink:block},ignored);lines[i]=TaskPolicy.increment(lines[i]);return lines.join(nl);});return true;};
  const addSessionReference=async(task,ref,count=false)=>{const block=TaskPolicy.id(task.blockLink||task.blockId||task.block||task.taskBlock);if(!block)return false;const file=vault.getAbstractFileByPath(task.path);if(!(file instanceof O.TFile))throw Error('Associated task note missing: '+task.path);await vault.process(file,old=>TaskPolicy.addReference(old,{blockLink:block},ref,count));return true;};
  // The legacy tracker follows the current file and may clear its task. Keep
  // the explicit selection stable across file switches; avoid recursive updates.
  let syncing=false;const un=tracker.subscribe(state=>{if(syncing)return;const primary=selected[0];if(primary&&(!state.task||TaskPolicy.key(state.task)!==TaskPolicy.key(primary))){syncing=true;setPrimary(primary);syncing=false;}emit();});
  plugin.register(()=>{un();listeners.clear();});
  const refreshFile=async file=>{if(!selected.some(t=>t.path===file.path))return;const items=await tasksFor(file);let changed=false;selected=selected.map(t=>{if(t.path!==file.path)return t;const fresh=items.find(x=>TaskPolicy.id(x.blockLink)===TaskPolicy.id(t.blockLink));if(!fresh)return t;changed=changed||fresh.text!==t.text||fresh.line!==t.line;return {...fresh,name:t.name!==t.description?t.name:fresh.name};});if(changed)commit();};
  plugin.registerEvent(plugin.app.metadataCache.on('changed',file=>{if(file.extension==='md')refreshFile(file).catch(console.warn);}));
  const open=async task=>{const file=vault.getAbstractFileByPath(task.path);if(!(file instanceof O.TFile))throw Error('Task note no longer exists');const b=TaskPolicy.id(task.blockLink);if(b)await workspace.openLinkText(file.path.replace(/\.md$/i,'')+'#^'+b,'',false);else await workspace.getLeaf(false).openFile(file,{eState:{line:task.line}});};
  const fromEditor=async(editor,view)=>{const file=view?.file||workspace.getActiveFile();if(!file)throw Error('Open a Markdown note first');const line=editor.getCursor().line,raw=editor.getLine(line);if(!TaskPolicy.isTask(raw))throw Error('Place the cursor on a checklist task');const list=await tasksFor(file),known=list.find(t=>t.line===line&&t.text.replace(/\r$/,'')===raw);if(known)return known;
    const c=extractTaskComponents(raw);if(!c)throw Error('Unsupported task syntax');const d=DESERIALIZERS[plugin.getSettings().taskFormat].deserialize(c.body);return {path:file.path,fileName:file.name,line,text:raw,blockLink:c.blockLink,status:c.status,checked:c.status==='x'||c.status==='X',name:d.description,description:d.description,actual:0,expected:0};};
  const fromLink=async value=>{const s=String(value).trim().replace(/^\[\[/,'').replace(/\]\]$/,'').split('|')[0],m=s.match(/^(.*?)#\^([A-Za-z0-9-]+)$/);if(!m)throw Error('Use [[Note#^block-id]]');const current=workspace.getActiveFile(),file=m[1]?plugin.app.metadataCache.getFirstLinkpathDest(m[1],current?.path||''):current;if(!(file instanceof O.TFile))throw Error('Linked task note not found');const list=await tasksFor(file),hits=list.filter(t=>TaskPolicy.id(t.blockLink)===m[2]);if(hits.length!==1)throw Error('Link does not identify one checklist task');return hits[0];};
  const restore=snapshot=>serial(async()=>{if(!snapshot||selected.length)return false;const first=TaskPolicy.summary(snapshot),refs=[first,...TaskPolicy.normalized(snapshot.goodtimeSecondary)].filter(r=>r.path&&r.block),restored=[];for(const r of refs){const file=vault.getAbstractFileByPath(r.path);if(!(file instanceof O.TFile))continue;const list=await tasksFor(file),matches=list.filter(t=>TaskPolicy.id(t.blockLink)===r.block);if(matches.length===1)restored.push(matches[0]);}if(!restored.length||TaskPolicy.key(restored[0])!==JSON.stringify([first.path,first.block]))return false;selected=restored;commit();return true;});
  return {get selected(){return selected.slice();},get noteMode(){return noteMode;},chooseNote,chooseProgress,choose,remove,promote,clear,pin,tasksFor,increment,addSessionReference,open,fromEditor,fromLink,restore,subscribe(fn){listeners.add(fn);return ()=>listeners.delete(fn);}};
};
