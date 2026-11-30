// v0.6 pure helpers. Included inside the existing bridge IIFE.
const v06NoteName = path => String(path || '').replace(/\\/g,'/').split('/').pop().replace(/\.md$/i,'');
const v06Block = value => String(value || '').trim().match(/^\^?([A-Za-z0-9-]+)$/)?.[1] || '';
const v06TaskKey = r => JSON.stringify(r.taskPath ? ['note',r.taskPath,v06Block(r.taskBlock)] : ['label',r.label || 'Uncategorized']);
const v06TaskCaption = (k,rows=[]) => {
  let parts; try { parts=JSON.parse(k); } catch {return String(k);}
  if(parts[0]!=='note')return parts[1] || 'Uncategorized';
  const r=rows.find(x=>v06TaskKey(x)===k), name=v06NoteName(parts[1]);
  const task=r?.taskName && r.taskName!==name && r.taskName!==r.taskPath && r.taskName!==r.taskPath?.replace(/\.md$/i,'')?r.taskName:'';
  return name+(parts[2]?' · '+(task||'^'+parts[2]):'');
};
const v06Time = (ms, overtime=false) => {
  let n=Math.floor(Math.abs(Number.isFinite(ms)?ms:0)/1000);
  return (overtime?'+':'')+[Math.floor(n/3600),Math.floor(n/60)%60,n%60].map(x=>String(x).padStart(2,'0')).join(':');
};
const v06ClockModel = (mode,native,flow,suspended,c) => {
  const isFlow=mode==='flow', rest=isFlow?flow.mode==='rest':native?.mode==='BREAK';
  const shared=isFlow||c.sharedAppearance, color=rest?(shared?c.restColor:c.pomoRestColor):(shared?c.accent:c.pomoAccent);
  const count=Math.max(0,Number(native?.count)||0), elapsed=Math.max(0,Number(native?.elapsed)||0), remaining=count-elapsed;
  const time=isFlow?(rest?flow.budget:flow.work):Math.abs(remaining);
  return {rest,color,time:v06Time(time,!isFlow&&remaining<0),
    state:isFlow?(suspended?'Recovered · paused':flow.mode==='idle'?'Idle':'Running'):(native?.running?'Running':native?.inSession?'Paused':'Idle'),
    title:rest?c.restName:c.workName, secondary:isFlow?v06Time(rest?flow.work:flow.budget):'',
    secondaryLabel:rest?c.workName:(c.restName+' available'), used:v06Time(flow.rest),
    ring:(shared?c.flowFace:c.pomoFace)==='ring', font:shared?c.timerFont:c.pomoFont, size:shared?c.timerSize:c.pomoSize,
    fraction:isFlow?1:count?Math.max(0,Math.min(1,remaining/count)):0};
};
// Exclusions only affect future imports. Never erase or recycle session aliases.
const v06Excluded = (r, exclusions) => {
  if(Object.prototype.hasOwnProperty.call(exclusions,key(r)))return true;
  const candidates=Object.values(exclusions).map(x=>x.session).filter(Boolean).filter(p=>goodtimeSource(p)&&goodtimeSource(r)&&(coarse(p)||coarse(r))&&bucketKey(p)===bucketKey(r)&&sameSessionFields(p,r));
  return candidates.length===1;
};
const v06DeleteLine = (line,index,lookup,parseDate) => {
  // Only complete recognized list records or our own table rows; never checklist tasks or examples.
  if(/^\s*[-*+]\s+\[[ xX-]\]/.test(line))return null;
  if(!/^\s*[-*+]\s+/.test(line)&&!/^\|.*`gt:[a-f0-9]{8,32}`\s*\|\s*$/.test(line))return null;
  const refs=lineRef(line), markers=Array.from(line.matchAll(/<!-- goodtime:v1:([a-f0-9]+):([a-f0-9]+) -->/g));
  if(refs.length+markers.length>1)return null;
  if(refs.length===1){
    const m=refs[0]; if(!/^(?:\s*\|)?\s*$/.test(line.slice(m.index+m[0].length)))return null;
    const r=index[lookup.get(refToken(m))];return r||null;
  }
  if(markers.length===1){const m=markers[0];if(line.slice(m.index+m[0].length).trim())return null;try{const r=normalize(decode(m[2]));return key(r)===m[1]?r:null;}catch{return null;}}
  return legacyFromLine(line,parseDate);
};
const v06DeletionPlan = (files,selected,index,parseDate) => {
  const lookup=aliases(index), changes=[];
  for(const {path,old} of files){
    const nl=old.includes('\r\n')?'\r\n':'\n', lines=noteLines(old), remove=new Set(), removed=[];
    for(const [i,{line,skip}] of lines.entries()){
      const r=skip?null:v06DeleteLine(line,index,lookup,parseDate);
      if(r&&selected.has(key(r))){remove.add(i);removed.push({key:key(r),line});}
    }
    if(!removed.length)continue;
    // Remove only an exact generated table header when every one of its contiguous rows is selected.
    for(let i=0;i<lines.length-2;i++)if(!lines[i].skip&&!lines[i+1].skip&&lines[i].line===tableHeader&&lines[i+1].line===tableSeparator){
      let j=i+2;while(j<lines.length&&!lines[j].skip&&/^\|.*\|\s*$/.test(lines[j].line))j++;
      if(j>i+2&&Array.from({length:j-i-2},(_,k)=>i+2+k).every(k=>remove.has(k))){remove.add(i);remove.add(i+1);}
    }
    const out=lines.filter((_,i)=>!remove.has(i)).map(x=>x.line);
    changes.push({path,old,next:out.join(nl),removed});
  }
  return changes;
};
const v06BackupFolder = (folder,inbox) => {
  const clean=x=>String(x||'').replace(/\\/g,'/').replace(/^\/+|\/+$/g,'');
  const path=clean(folder), incoming=clean(inbox);
  if(!path||path.split('/').some(p=>!p||p==='.'||p==='..'||p.startsWith('.'))||/[<>:"|?*\x00-\x1f]/.test(path))throw Error('Choose a normal vault-relative backup folder');
  if(incoming&&(path===incoming||path.startsWith(incoming+'/')||incoming.startsWith(path+'/')))throw Error('Backup and import inbox folders must be separate');
  return path;
};
const v06InsertToken = (text,start,end,field) => {
  if(!/^[a-z_]+$/.test(field))throw Error('Invalid placeholder');
  const token='{{'+field+'}}';return {text:text.slice(0,start)+token+text.slice(end),caret:start+token.length};
};
const v06ChartKeys = metric => metric==='both'?['focus','rest']:metric==='rest'?['rest']:['focus'];
const v06ChartValue = (v,metric) => v06ChartKeys(metric).reduce((a,k)=>a+Math.max(0,Number(v[k])||0),0);
const csv = text => {
  const rows=[]; let row=[], field='', quoted=false;
  for(let i=0;i<text.length;i++){const c=text[i]; if(quoted){if(c==='"'&&text[i+1]==='"'){field+='"';i++;}else if(c==='"')quoted=false;else field+=c;}else if(c==='"'&&!field)quoted=true;else if(c===','){row.push(field);field='';}else if(c==='\n'){row.push(field.replace(/\r$/,''));rows.push(row);row=[];field='';}else field+=c;}
  if(quoted)throw Error('Unclosed CSV quote'); if(field||row.length){row.push(field.replace(/\r$/,''));rows.push(row);} const head=rows.shift()||[];
  return rows.filter(r=>r.some(Boolean)).map(r=>{if(r.length!==head.length)throw Error('CSV column count mismatch');return Object.fromEntries(head.map((h,i)=>[h.trim(),r[i]]));});
};
const bool=v=>{if(v==null||v===''||v===false||v===0||v==='0'||v==='false')return false;if(v===true||v===1||v==='1'||v==='true')return true;throw Error('Invalid boolean');};
const normalize=r=>{const raw=r.end??r.timestamp; const end=typeof raw==='number'|| /^\d{10,13}$/.test(String(raw)) ? Number(raw)*(Number(raw)<1e12?1000:1): Date.parse(raw); const duration=Number(r.duration); if(!Number.isFinite(end)||!Number.isFinite(duration)||duration<=0||duration>10080)throw Error('Invalid end or duration (minutes)'); const interruptions=Number(r.interruptions??0); if(!Number.isInteger(interruptions)||interruptions<0)throw Error('Invalid interruptions');return {end:new Date(end).toISOString(),duration,label:String(r.label??r.labelName??'').trim().normalize('NFC'),notes:String(r.notes??r.comment??''),interruptions,is_break:bool(r.is_break??r.isBreak),is_archived:bool(r.is_archived??r.isArchived??r.archived),...(r.source?{source:String(r.source)}:{}),...(r.taskPath?{taskPath:String(r.taskPath)}:{}),...(r.taskBlock?{taskBlock:String(r.taskBlock)}:{}),...(r.tag?{tag:String(r.tag)}:{}),...(r.taskName?{taskName:String(r.taskName)}:{}),...(TaskPolicy.normalized(r.secondaryTasks).length?{secondaryTasks:TaskPolicy.normalized(r.secondaryTasks)}:{}),...(["minute","second","millisecond"].includes(r.end_precision)?{end_precision:r.end_precision}:{})};};
const key=r=>Array.from(new TextEncoder().encode(JSON.stringify([r.end,r.duration,r.label,r.is_break])),b=>b.toString(16).padStart(2,'0')).join('');
const humanDuration=n=>{let sec=Math.round(n*60),h=Math.floor(sec/3600),m=Math.floor(sec%3600/60),ss=sec%60;return [h?h+'h':'',m?m+'m':'',ss?ss+'s':''].filter(Boolean).join(' ')||'0s';};
const refId=async r=>Array.from(new Uint8Array(await globalThis.crypto.subtle.digest('SHA-256',new TextEncoder().encode(key(r))))).map(b=>b.toString(16).padStart(2,'0')).join('').slice(0,32);
const refPattern=/\(gt-id:: ([a-f0-9]{32})\)|\^gt-([a-f0-9]{8,32})\b|`gt:([a-f0-9]{8,32})`/g;
const refToken=m=>m[1]||m[2]||m[3];
const aliases=index=>{const map=new Map();for(const [id,r] of Object.entries(index)){map.set(id,id);if(r._gtAlias){if(map.has(r._gtAlias)&&map.get(r._gtAlias)!==id)throw Error('Duplicate session alias '+r._gtAlias);map.set(r._gtAlias,id);}}return map;};
const shortAlias=(id,index)=>{if(index[id]?._gtAlias)return index[id]._gtAlias;const used=aliases(index);for(let n=8;n<=32;n+=2){const a=id.slice(0,n);if(!used.has(a)||used.get(a)===id)return a;}throw Error('Could not allocate session alias');};
const formatRef=(id,table=false)=>table?'`gt:'+id+'`':'^gt-'+id;
const lineRef=line=>Array.from(line.matchAll(refPattern)).filter(m=>/^(?:[ \t]*\|)?[ \t]*$/.test(line.slice(m.index+m[0].length))&&!/^\s*(?:[-+*]|\d+[.)])\s+\[[^\]]\]/.test(line));
const cleanValue=v=>String(v??'').replace(/[\r\n]+/g,' ').replace(/\^gt-[a-f0-9]{8,32}\b|`gt:[a-f0-9]{8,32}`|\(gt-id:: [a-f0-9]{32}\)/g,'').replace(/[<>|`]/g,' ').trim();
const tableHeader='| Date / time | Type | Duration | Label | Ref |';
const tableSeparator='| --- | --- | --- | --- | --- |';
const layoutTables=old=>{const nl=old.includes('\r\n')?'\r\n':'\n',out=[];let inTable=false,fence=null;for(const line of old.split(/\r?\n/)){const f=line.match(/^ {0,3}(`{3,}|~{3,})/);if(f){if(!fence)fence=f[1];else if(f[1][0]===fence[0]&&f[1].length>=fence.length)fence=null;out.push(line);inTable=false;continue;}if(fence){out.push(line);continue;}if(line===tableHeader){inTable=true;out.push(line);continue;}if(line===tableSeparator&&inTable){out.push(line);continue;}if(/^\|.*`gt:[a-f0-9]{8,32}`\s*\|\s*$/.test(line)){if(!inTable){if(out.length&&out[out.length-1].trim())out.push('');out.push(tableHeader,tableSeparator);}out.push(line);inTable=true;continue;}inTable=false;out.push(line);}return out.join(nl);};
const formatLine=(r,format,c,ref,datefmt)=>{const end=Date.parse(r.end),begin=end-r.duration*60000,icon=r.is_break?'☕':'🍅',type=r.is_break?c.restName:c.workName,label=cleanValue(r.label),tag=cleanValue(r.tag).replace(/^#+/,'').replace(/[^\p{L}\p{N}_/-]+/gu,'-'),duration=humanDuration(r.duration),f={type,icon,duration,duration_seconds:String(r.duration*60),begin:datefmt(begin,c.timeOnlyFormat),end:datefmt(end,c.timeOnlyFormat),date:datefmt(end,'YYYY-MM-DD'),label,tag:tag?'#'+tag:'',task:cleanValue(v06NoteName(r.taskPath)||r.taskName),task_name:cleanValue(r.taskName),task_block:v06Block(r.taskBlock),source:cleanValue(r.source),interruptions:humanDuration(r.interruptions),notes:cleanValue(r.notes),comment:cleanValue(r.notes),secondary_tasks:cleanValue(TaskPolicy.normalized(r.secondaryTasks).map(t=>t.name||v06NoteName(t.path)).join(', '))};let line;
 if(format==='table')return `| ${f.date} ${f.begin}–${f.end} | ${type} | ${duration} | ${label||'—'}${c.showLogComment&&f.notes?' · '+f.notes:''}${c.showLogTask&&f.task&&f.task!==label?' · '+f.task:''}${tag?' #'+tag:''}${c.showTaskBlockLink&&f.task_block?' · ^'+f.task_block:''} | ${ref} |`;
 if(format==='verbose')line=`- ${icon} (pomodoro::${r.is_break?'BREAK':'WORK'}) (duration:: ${duration}) (begin:: ${datefmt(begin,c.timeFormat)}) - (end:: ${datefmt(end,c.timeFormat)}) (label:: ${label}) (source:: ${f.source}) (interruptions:: ${r.interruptions})${f.notes?' (notes:: '+f.notes+')':''}`;
 else if(format==='simple')line=`- ${icon} ${label||type} — ${duration}`;
 else if(format==='minimal')line=`- ${f.end} · ${duration} · ${label||type}`;
 else if(format==='custom'){const template=String(c.logTemplate||'- {{icon}} {{label}} · {{duration}} | {{begin}}–{{end}}');if(/[\r\n]/.test(template))throw Error('Use a single-line custom template');line=template.replace(/\{\{(\w+)\}\}/g,(m,k)=>{if(!Object.prototype.hasOwnProperty.call(f,k))throw Error('Unknown template field '+k);return f[k];});if(lineRef(line).length)throw Error('Session references are appended automatically');if(!/^\s*[-*+]\s/.test(line))line='- '+line;}
 else line=`- ${icon} ${f.begin}–${f.end} · ${duration} · ${label||type}`;
 return line+(c.showLogComment&&f.notes&& !['verbose','custom'].includes(format)?' · '+f.notes:'')+(c.showLogTask&&f.task&&f.task!==label&&format!=='custom'?(format==='verbose'?' (task:: '+f.task.replace(/[()]/g,'')+')':' · '+f.task):'')+(tag&&!(format==='custom'&&String(c.logTemplate).includes('{{tag}}'))?' #'+tag:'')+(c.showTaskBlockLink&&f.task_block&&format!=='custom'?' · `^'+f.task_block+'`':'')+' '+ref;};
const marker=r=>'<!-- goodtime:v1:'+key(r)+':'+Array.from(new TextEncoder().encode(JSON.stringify(r)),b=>b.toString(16).padStart(2,'0')).join('')+' -->';
const decode=s=>JSON.parse(new TextDecoder().decode(Uint8Array.from(s.match(/../g),x=>parseInt(x,16))));
const parse=(text,unit='minutes',offset='local')=>{text=text.replace(/^\uFEFF/,'').trim();const raw=/^[\[{]/.test(text)?JSON.parse(text):csv(text);const rows=Array.isArray(raw)?raw:raw.sessions;if(!Array.isArray(rows))throw Error('Expected session array');const actualUnit=raw.duration_unit||unit;if(!['minutes','seconds','milliseconds'].includes(actualUnit))throw Error('Unsupported duration unit');if(offset!=='local'&&!/^[+-](?:0\d|1[0-4]):[0-5]\d$/.test(offset))throw Error('Use local or a UTC offset such as -03:00');return rows.map((r,i)=>{try{let end=r.end??r.timestamp;const naive=typeof end==='string'&&/^\d{4}-\d\d-\d\d[T ]\d\d:\d\d(?::\d\d(?:\.\d+)?)?$/.test(end);const minute=naive&&end.length===16;if(naive&&offset!=='local')end=end.replace(' ','T')+offset;const label=r.label??r.labelName??'';return normalize({...r,end,label:label==='PRODUCTIVITY_DEFAULT_LABEL'?'':label,duration:Number(r.duration)/(actualUnit==='seconds'?60:actualUnit==='milliseconds'?60000:1),end_precision:r.end_precision||(minute?'minute':undefined)});}catch(e){throw Error(`Row ${i+1}: ${e.message}`);}});};
const coarse=r=>r.end_precision==='minute'||(!r.end_precision&&(!r.source||r.source==='Goodtime'||r.source==='Unknown (older marker)')&&Date.parse(r.end)%60000===0);
const goodtimeSource=r=>!r.source||r.source==='Goodtime'||r.source==='Unknown (older marker)';
const canonLabel=r=>r.label==='PRODUCTIVITY_DEFAULT_LABEL'?'':r.label;
const sameSessionFields=(a,b)=>a.duration===b.duration&&canonLabel(a)===canonLabel(b)&&a.is_break===b.is_break;
const sameMetadata=(a,b,includeNotes=true)=>a.interruptions===b.interruptions&&(!includeNotes||a.notes===b.notes)&&a.is_archived===b.is_archived&&(!a.taskPath||!b.taskPath||a.taskPath===b.taskPath)&&(!a.taskBlock||!b.taskBlock||TaskPolicy.id(a.taskBlock)===TaskPolicy.id(b.taskBlock))&&(!a.secondaryTasks?.length||!b.secondaryTasks?.length||JSON.stringify(TaskPolicy.normalized(a.secondaryTasks).map(t=>[t.path,t.block]).sort())===JSON.stringify(TaskPolicy.normalized(b.secondaryTasks).map(t=>[t.path,t.block]).sort()));
const bucketKey=r=>Math.floor(Date.parse(r.end)/60000)+'|'+r.is_break;
const makeBuckets=rows=>{const buckets=new Map();for(const r of rows){const k=bucketKey(r);if(!buckets.has(k))buckets.set(k,[]);buckets.get(k).push(r);}return buckets;};
const classify=(r,seen,buckets,includeNotes=true)=>{const exact=seen.get(key(r));if(exact)return {kind:sameMetadata(exact,r,includeNotes)?'duplicate':'conflict',prior:exact,reason:'Changed metadata at identical identity'};const near=(buckets.get(bucketKey(r))||[]).filter(p=>p.end===r.end||(goodtimeSource(p)&&goodtimeSource(r)&&(coarse(p)||coarse(r))));if(!near.length)return {kind:'new'};const matches=near.filter(p=>sameSessionFields(p,r));if(matches.length===1&&near.length===1){const prior=matches[0];if(!sameMetadata(prior,r,includeNotes))return {kind:'conflict',prior,reason:'Same end minute, changed metadata'};return {kind:'duplicate',prior,upgrade:coarse(prior)&&!coarse(r),reason:'Compatible minute-precision record'};}return {kind:'conflict',prior:near.length===1?near[0]:null,reason:near.length>1?'Ambiguous minute match: no automatic replacement':'Possible changed duration or label'};};
const noteLines=text=>{let fence=null;const out=[];for(const line of text.split(/\r?\n/)){const m=line.match(/^ {0,3}(`{3,}|~{3,})/);if(m){if(!fence)fence=m[1];else if(m[1][0]===fence[0]&&m[1].length>=fence.length)fence=null;out.push({line,skip:true});}else out.push({line,skip:!!fence});}return out;};
const readCached=async(vault,file,cache)=>{const stamp=file.stat?`${file.stat.mtime}:${file.stat.size}`:null;const previous=cache?.get(file.path);if(stamp!==null&&previous?.stamp===stamp)return previous.text;const text=await vault.read(file);if(cache&&stamp!==null)cache.set(file.path,{stamp,text});return text;};
const safe=s=>String(s).replace(/[\r\n]+/g,' ').replace(/[<>()[\]|`]/g,' ').trim();
const records=async(vault,index={},cache)=>{const found=new Map(),lookup=aliases(index);for(const file of vault.getMarkdownFiles()){const content=await readCached(vault,file,cache);for(const {line,skip} of noteLines(content)){if(skip)continue;for(const m of line.matchAll(/<!-- goodtime:v1:([a-f0-9]+):([a-f0-9]+) -->/g)){const r=normalize(decode(m[2]));if(key(r)!==m[1])throw Error('Invalid Goodtime marker in '+file.path);if(!r.source)r.source=line.includes('(source:: Goodtime)')?'Goodtime':'Unknown (older marker)';found.set(m[1],r);}for(const m of lineRef(line)){const r=index[lookup.get(refToken(m))];if(!r)throw Error('Missing session metadata '+refToken(m)+' in '+file.path+'; restore goodtime-session-index.json');found.set(key(r),r);}}}return found;};
const durationFromText=text=>{const t=String(text).trim();if(!/^(?:\d+(?:\.\d+)?[hms]\s*)+$/.test(t))return NaN;let n=0;for(const m of t.matchAll(/(\d+(?:\.\d+)?)([hms])/g))n+=Number(m[1])*({h:60,m:1,s:1/60}[m[2]]);return n;};
const legacyFromLine=(line,dateParser)=>{if(lineRef(line).length||line.includes('goodtime:v1:')||!/^\s*[-*+]\s/.test(line))return null;const field=k=>line.match(new RegExp('\\('+k+'::\\s*([^)]*)\\)'))?.[1]?.trim()||'';const mode=field('pomodoro'),d=durationFromText(field('duration')),end=field('end');if(!['WORK','BREAK'].includes(mode)||!Number.isFinite(d)||!end)return null;const when=dateParser(end);if(!when)return null;const interruptions=Number(field('interruptions')||0);try{return normalize({end:when,duration:d,label:field('label'),notes:field('notes'),interruptions,is_break:mode==='BREAK',source:field('source')||'Legacy Obsidian',end_precision:/\d{2}:\d{2}:\d{2}/.test(end)?'second':'minute'});}catch(e){return null;}};
const columns=['end','duration','interruptions','label','notes','is_break','is_archived'];
const exportCsv=rows=>[columns.join(','),...rows.map(r=>columns.map(c=>'"'+String(r[c]).replace(/"/g,'""')+'"').join(','))].join('\r\n');
// Keep markers on the same physical line; insert into a single named section.
const insertLog=(old,line,heading='')=>HeadingPolicy.insert(old,line,heading,{header:tableHeader,separator:tableSeparator});
const compactLog=old=>{const nl=old.includes('\r\n')?'\r\n':'\n',lines=old.split(/\r?\n/),out=[];let fence=null,previous=false,pending=[];const marked=l=>/(?:<!-- goodtime:v1:[a-f0-9]+:[a-f0-9]+ -->|\(gt-id:: [a-f0-9]{32}\)|\^gt-[a-f0-9]{8,32}|`gt:[a-f0-9]{8,32}`\s*\|)[ \t]*$/.test(l);for(const l of lines){const f=l.match(/^ {0,3}(`{3,}|~{3,})/);if(f){if(!fence)fence=f[1];else if(f[1][0]===fence[0]&&f[1].length>=fence.length)fence=null;out.push(...pending,l);pending=[];previous=false;continue;}if(previous&&!fence&&!l.trim()){pending.push(l);continue;}const m=!fence&&marked(l);if(!(previous&&m))out.push(...pending);pending=[];out.push(l);previous=m;}out.push(...pending);return out.join(nl);};
const advanceFlow=(state,now)=>{const dt=Math.max(0,now-state.at);return {...state,at:now,work:state.work+(state.mode==='work'?dt:0),rest:state.rest+(state.mode==='rest'?dt:0),budget:state.mode==='work'?state.budget+dt/state.ratio:state.mode==='rest'?Math.max(0,state.budget-dt):state.budget};};
const totals=rows=>{const out={work:0,rest:0,count:0,interruptions:0,labels:new Map(),days:new Map()};for(const r of rows){if(r.is_break){out.rest+=r.duration;continue;}out.work+=r.duration;out.count++;out.interruptions+=r.interruptions;const label=r.label||'Uncategorized';out.labels.set(label,(out.labels.get(label)||0)+r.duration);const d=new Date(r.end),day=[d.getFullYear(),String(d.getMonth()+1).padStart(2,'0'),String(d.getDate()).padStart(2,'0')].join('-');out.days.set(day,(out.days.get(day)||0)+r.duration);}return out;};
const dayKey=d=>[d.getFullYear(),String(d.getMonth()+1).padStart(2,'0'),String(d.getDate()).padStart(2,'0')].join('-');
const analytics=rows=>{const result={focus:0,rest:0,workCount:0,interruptions:0,knownFocus:0,knownCount:0,knownInterruptions:0,tasks:new Map(),days:new Map(),sources:new Map()};const add=(map,key,r)=>{const v=map.get(key)||{focus:0,rest:0,count:0,interruptions:0};v[r.is_break?'rest':'focus']+=r.duration;if(!r.is_break){v.count++;v.interruptions+=r.interruptions;}map.set(key,v);};for(const r of rows){if(r.is_archived)continue;const source=r.source||'Unknown (older marker)';if(r.is_break)result.rest+=r.duration;else{result.focus+=r.duration;result.workCount++;result.interruptions+=r.interruptions;if(source==='Goodtime'){result.knownFocus+=r.duration;result.knownCount++;result.knownInterruptions+=r.interruptions;}}add(result.tasks,v06TaskKey(r),r);add(result.days,dayKey(new Date(r.end)),r);add(result.sources,source,r);}return result;};
if(typeof module!=='undefined'&&module.exports&&typeof PomodoroTimerPlugin==='undefined'){module.exports={HeadingPolicy,TaskPolicy,NativePhasePolicy,createTaskService,createTaskPanel,createReminders,v06NoteName,v06Block,v06TaskKey,v06TaskCaption,v06Time,v06ClockModel,v06Excluded,v06DeleteLine,v06DeletionPlan,v06BackupFolder,v06InsertToken,v06ChartKeys,v06ChartValue,parse,key,marker,normalize,exportCsv,insertLog,compactLog,advanceFlow,totals,analytics,humanDuration,refId,records,shortAlias,aliases,formatRef,formatLine,layoutTables,classify,makeBuckets,durationFromText,legacyFromLine,noteLines,readCached};return;}
