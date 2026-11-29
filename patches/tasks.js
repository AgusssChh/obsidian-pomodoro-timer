let nativeTask=null;
const v06MappedTag=(label,c)=>{const value=Object.prototype.hasOwnProperty.call(c.labels||{},label)?c.labels[label]?.tag:'';return String(value|| (label?'goodtime/'+String(label).trim().replace(/[^\p{L}\p{N}_/-]+/gu,'-'):'')).trim().replace(/^#+/,'');};
const taskFor=(task={},imported=false)=>{
  let t={...task};
  if(!imported){
    const selected=plugin.tracker?.task;
    if(selected?.path)t={...selected};
    else if(config.followNote!==false&&plugin.tracker?.file?.path)t={...DEFAULT_TASK,path:plugin.tracker.file.path,name:v06NoteName(plugin.tracker.file.path)};
    else t={...DEFAULT_TASK};
    const mapped=Object.prototype.hasOwnProperty.call(config.labels,config.defaultLabel)?config.labels[config.defaultLabel]:null;
    if(!t.path&&mapped?.path){t.path=mapped.path;t.name=mapped.name||v06NoteName(mapped.path);t.goodtimeExplicit=true;}
  }
  if(!t.path&&config.defaultTaskPath){t.path=config.defaultTaskPath;t.name=config.defaultTaskName||v06NoteName(t.path);t.goodtimeExplicit=true;}
  if(t.path&&(!t.name||String(t.name).includes('/')))t.name=v06NoteName(t.path);
  if(!imported){t.goodtimeLabel=config.defaultLabel||'';t.goodtimeTag=config.tagMode==='none'?'':config.tagMode==='manual'?config.defaultTag||'':v06MappedTag(config.defaultLabel,config);}
  return t;
};
