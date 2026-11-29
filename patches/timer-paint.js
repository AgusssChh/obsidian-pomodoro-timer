const flowStatus=plugin.addStatusBarItem(),flowPanels=new Set();
const v06SVG=(parent,name,attrs)=>{const e=parent.ownerDocument.createElementNS('http://www.w3.org/2000/svg',name);for(const [k,v] of Object.entries(attrs))e.setAttribute(k,String(v));parent.appendChild(e);return e;};
const v06ButtonState=(b,icon,tip,active=false)=>{if(b.dataset.icon!==icon){O.setIcon(b,icon);b.dataset.icon=icon;}b.setAttribute('aria-label',tip);b.dataset.gtTip=tip;b.setAttribute('aria-pressed',String(active));b.classList.toggle('is-active',active);};
const paintFlow=()=>{
  const flowText=flow.mode==='idle'?'Flow: idle':`${flowSuspended?'Flow paused':flow.mode==='rest'?config.restName:config.workName} ${v06Time(flow.mode==='rest'?flow.budget:flow.work)}`;
  flowStatus.setText(flowText);
  for(const p of flowPanels){
    const mode=p.mode,isFlow=mode==='flow',m=v06ClockModel(mode,timer?.state,flow,flowSuspended,config);
    p.el.classList.toggle('gt06-compact',Boolean(config.compactUI));p.el.style.setProperty('--gt06-clock-size',(config.compactUI?config.compactClockSize:config.clockSize)+'px');p.el.style.setProperty('--gt06-digit-size',m.size+'px');p.el.style.setProperty('--gt06-clock-color',m.color);p.el.style.setProperty('--gt06-clock-font',m.font||'inherit');
    p.ring.style.display=m.ring?'':'none';p.clock.classList.toggle('gt06-no-ring',!m.ring);const weight={thin:3,normal:6,thick:10}[config.ringWeight]||6;p.track.setAttribute('stroke-width',String(weight));p.arc.setAttribute('stroke-width',String(weight));p.arc.setAttribute('stroke-dasharray',`${m.fraction*100} 100`);p.arc.setAttribute('stroke',m.color);p.digits.setText(m.time);p.phase.setText(m.title);p.status.setText(m.state);
    p.secondary.hidden=!isFlow;p.secondaryLabel.setText(m.secondaryLabel);p.secondaryTime.setText(m.secondary);p.used.hidden=!isFlow||!config.showRestUsed;p.usedLabel.setText(config.restName+' used');p.usedTime.setText(m.used);
    if(p.extra){p.extra.hidden=!config.showTasks;p.extra.style.display=config.showTasks?'':'none';p.extra.classList.toggle('gt06-compact',Boolean(config.compactUI));}
    const nativeActive=Boolean(timer?.state?.inSession),nativeRunning=Boolean(timer?.state?.running),working=flow.mode==='work'&&!flowSuspended;
    v06ButtonState(p.tasks,'list-checks',config.showTasks?'Hide tasks':'Show tasks',config.showTasks);p.tasks.disabled=!p.extra;
    v06ButtonState(p.finish,isFlow?'square':'rotate-ccw',isFlow?'Finish and save segment':'Reset Pomodoro');p.finish.disabled=isFlow?flow.mode==='idle':!nativeActive;
    v06ButtonState(p.play,isFlow?(working?'pause':'play'):(nativeRunning?'pause':'play'),isFlow?(flowSuspended?'Resume recovered timer':working?'Pause / rest':flow.mode==='rest'?'Resume focus':'Start focus'):(nativeRunning?'Pause':'Start / resume'));
    p.play.disabled=isFlow?nativeActive:flow.mode!=='idle';
    v06ButtonState(p.next,isFlow?'coffee':'skip-forward',isFlow?(flow.mode==='rest'?'Resume focus':'Switch to rest'):'Next Pomodoro phase');p.next.disabled=isFlow?flow.mode==='idle'||flowSuspended:flow.mode!=='idle';
    v06ButtonState(p.optionsButton,'settings-2',p.options.hidden?'Show options':'Hide options',!p.options.hidden);
    p.optionsButton.setAttribute('aria-expanded',String(!p.options.hidden));
    p.navPom.classList.toggle('mod-cta',!isFlow);p.navFlow.classList.toggle('mod-cta',isFlow);p.navPom.setAttribute('aria-pressed',String(!isFlow));p.navFlow.setAttribute('aria-pressed',String(isFlow));
    p.flowOptions.hidden=!isFlow;p.pomoOptions.hidden=isFlow;
    p.taskCaption.setText((plugin.tracker?.task?.path?v06NoteName(plugin.tracker.task.path):config.followNote&&plugin.tracker?.file?.path?v06NoteName(plugin.tracker.file.path):'No task note')+(plugin.tracker?.task?.blockLink?' · '+(plugin.tracker.task.description||plugin.tracker.task.name||'Selected task'):''));
  }
};
