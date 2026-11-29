if(typeof TimerView!=='undefined'){
  const originalOpen=TimerView.prototype.onOpen,originalClose=TimerView.prototype.onClose;
  const decorate=function(){
    if(this.plugin!==plugin||this.goodtimePanel)return;
    const el=this.contentEl,originalNodes=Array.from(el.childNodes),wrapper=el.createDiv({cls:'gt06-original'});
    for(const node of originalNodes)wrapper.appendChild(node);
    // Keep the original task component/store, but replace the inconsistent clock and toolbar.
    const extra=wrapper.querySelector('.pomodoro-extra');
    const ctx=this.component?.$$?.ctx;
    if(extra&&ctx&&ctx[5]!=='tasks'&&typeof ctx[13]==='function')ctx[13]('tasks');
    if(extra)extra.remove();wrapper.hidden=true;wrapper.style.display='none';
    const host=el.createDiv();this.goodtimePanel=mountFlow(host,this,extra);this.goodtimeNormal=wrapper;
    this.goodtimeRefreshSession=()=>this.goodtimePanel?.refill();
    this.goodtimeMode=mode=>{if(this.goodtimePanel){this.goodtimePanel.mode=mode;this.goodtimePanel.refill();paintFlow();}};
    this.goodtimeMode(config.timerMode==='flow'?'flow':'pomodoro');
  };
  TimerView.prototype.onOpen=async function(){await originalOpen.call(this);decorate.call(this);};
  for(const leaf of plugin.app.workspace.getLeavesOfType(VIEW_TYPE_TIMER))if(leaf.view.component)decorate.call(leaf.view);
  TimerView.prototype.onClose=async function(){flowPanels.delete(this.goodtimePanel);this.goodtimePanel=null;this.goodtimeMode=null;this.goodtimeNormal=null;this.goodtimeRefreshSession=null;await originalClose.call(this);this.contentEl.empty();};
  plugin.register?.(()=>{TimerView.prototype.onOpen=originalOpen;TimerView.prototype.onClose=originalClose;});
}
