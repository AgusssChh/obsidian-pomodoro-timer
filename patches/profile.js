const applyProfile=name=>{
  const p=Object.prototype.hasOwnProperty.call(config.profiles||{},name)?config.profiles[name]:null;
  if(!p)return false;if(flow.mode!=='idle'||timer?.state?.inSession){new O.Notice('Finish active timers before applying a profile.');return false;}
  const work=Number(p.workLen),rest=Number(p.breakLen),ratio=Number(p.flowRatio);if(!Number.isFinite(work)||!Number.isFinite(rest)||!Number.isFinite(ratio)||work<1||work>1440||rest<0||rest>1440||ratio<1||ratio>100){new O.Notice('Invalid profile');return false;}
  const st={workLen:work,breakLen:rest};if(typeof p.autostart==='boolean')st.autostart=p.autostart;if(typeof p.continueAfterZero==='boolean')st.continueAfterZero=p.continueAfterZero;tab.updateSettings(st);
  Object.assign(config,{flowRatio:ratio,defaultLabel:p.label||'',defaultTag:p.tag||'',tagMode:['mapped','manual','none'].includes(p.tagMode)?p.tagMode:p.tag?'manual':'mapped'});
  if(['pomodoro','flow'].includes(p.mode))selectMode(p.mode);run(save);v06RefreshViews();new O.Notice('Profile applied: '+name);return true;
};
