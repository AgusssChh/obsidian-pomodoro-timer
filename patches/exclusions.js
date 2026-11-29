const exclusionsPath=O.normalizePath(plugin.manifest.dir+'/goodtime-exclusions.json');
let exclusions=Object.create(null),exclusionsError=null;
try{if(await vault.adapter.exists(exclusionsPath)){const obj=JSON.parse(await vault.adapter.read(exclusionsPath));if(!obj||typeof obj!=='object'||Array.isArray(obj))throw Error('Invalid exclusions file');Object.assign(exclusions,obj);}}catch(e){exclusionsError=e;event('Exclusions read error',e.message);new O.Notice('Goodtime exclusions unavailable. Restore the file before importing.');}
const persistExclusions=async next=>{if(exclusionsError)throw exclusionsError;await vault.adapter.write(exclusionsPath,JSON.stringify(next,null,2));exclusions=Object.assign(Object.create(null),next);};
