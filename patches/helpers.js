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
