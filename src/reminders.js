// Notification delivery is separate from audio and session-file creation.
const createReminders=(plugin,O)=>{
  const entries=new Map(),token=ctx=>ctx.startTime==null?'':String(ctx.mode)+':'+String(ctx.startTime);
  const open=file=>{if(!file)return;const ws=plugin.app.workspace,active=ws.getActiveViewOfType?.(O.MarkdownView)?.leaf,recent=ws.getMostRecentLeaf?.(),leaf=active||(recent?.view?.getViewType?.()==='markdown'?recent:null)||ws.getLeaf(false);return Promise.resolve(leaf.openFile(file)).catch(console.warn);};
  const linkedNotice=(text,action,ms=7000)=>{if(typeof document==='undefined'||!document.createDocumentFragment)return new O.Notice(text,ms);const fragment=document.createDocumentFragment(),span=document.createElement('span');span.textContent=text;span.style.cursor='pointer';span.addEventListener('click',action);fragment.appendChild(span);return new O.Notice(fragment,ms);};
  const notify=(state,text)=>{const entry={file:null,clicked:false};const k=token(state);if(k){entries.set(k,entry);if(entries.size>40)entries.delete(entries.keys().next().value);}const click=()=>{if(entry.file)open(entry.file);else entry.clicked=true;};
    if(plugin.getSettings().useSystemNotification)try{const N=require('electron').remote.Notification,n=new N({title:'Pomodoro Timer',body:text,silent:true});n.on('click',()=>{click();n.close();});n.show();return;}catch(e){console.warn('System notification unavailable',e);}
    linkedNotice(text,click);
  };
  const saved=(ctx,file)=>{const e=entries.get(token(ctx));if(e){e.file=file;if(e.clicked)open(file);}linkedNotice('Pomodoro saved: '+file.path,()=>open(file));};
  return {notify,saved,open};
};
