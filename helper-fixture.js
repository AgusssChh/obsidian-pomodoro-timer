// Minimal independently implemented v0.5 helper contracts for isolated patch tests.
// The release builder runs test-v06.js against the real assembled bridge instead.
const fs=require('node:fs');const path=require('node:path');
const source=fs.readFileSync(path.join(__dirname,'patches/helpers.js'),'utf8');
const pre=`const key=r=>JSON.stringify([r.end,r.duration,r.label||'',!!r.is_break]);
const goodtimeSource=r=>String(r.source||'').toLowerCase()==='goodtime';
const coarse=r=>!!r.coarse;
const bucketKey=r=>r.end.slice(0,16);
const sameSessionFields=(a,b)=>a.duration===b.duration&&a.label===b.label&&a.is_break===b.is_break;
const aliases=index=>{const m=new Map();for(const [id,r] of Object.entries(index)){m.set(id,id);if(r._gtAlias)m.set(r._gtAlias,id);}return m;};
const lineRef=line=>Array.from(line.matchAll(/\\^gt-([a-f0-9]{8,32})|\\(gt-id::\\s*([a-f0-9]{32})\\)|\x60gt:([a-f0-9]{8,32})\x60/g));
const refToken=m=>m[1]||m[2]||m[3];
const noteLines=old=>{let fence=false;return old.split(/\\r?\\n/).map(line=>{if(/^\\s*\x60\x60\x60/.test(line)){fence=!fence;return {line,skip:true};}return {line,skip:fence};});};
const normalize=r=>r,decode=h=>JSON.parse(Buffer.from(h,'hex').toString()),legacyFromLine=()=>null;
const tableHeader='| Time | Duration | Label | Ref |',tableSeparator='|---|---|---|---|';`;
module.exports=new Function(pre+'\n'+source+'\nreturn {key,v06NoteName,v06Block,v06TaskKey,v06TaskCaption,v06Time,v06ClockModel,v06Excluded,v06DeleteLine,v06DeletionPlan,v06BackupFolder,v06InsertToken,v06ChartKeys,v06ChartValue};')();
