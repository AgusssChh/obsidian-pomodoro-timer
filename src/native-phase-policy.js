// Pure checkpoint and phase-switch rules. Timer persistence and vault writes live
// in the bridge controller, so pending phases have stable timestamps for retries.
const NativePhasePolicy=(()=>{
  const valid=s=>s&&['WORK','BREAK'].includes(s.mode)&&s.inSession&&Number.isFinite(s.elapsed)&&s.elapsed>=0&&Number.isFinite(s.count)&&s.count>0&&Number.isFinite(s.startTime);
  const stash=(state,task,checkpoint,savedAt)=>({state:{mode:state.mode,elapsed:state.elapsed,count:state.count,duration:state.duration,startTime:state.startTime,inSession:true,running:false},task:task?{...task,goodtimeFrozen:true}:null,checkpoint:checkpoint?{...checkpoint}:null,savedAt});
  const validPending=p=>p&&valid(p.state)&&Number.isFinite(p.savedAt)&&p.savedAt>=p.state.startTime;
  const resume=(current,p)=>({...current,...p.state,running:false});
  const nextMode=s=>s.breakLen===0?'WORK':s.mode==='WORK'?'BREAK':'WORK';
  const fresh=(s,mode)=>({...s,mode,duration:mode==='WORK'?s.workLen:s.breakLen,count:(mode==='WORK'?s.workLen:s.breakLen)*60000,inSession:false,running:false,startTime:null,elapsed:0});
  const remaining=p=>{if(!validPending(p))return null;const {state,checkpoint,savedAt}=p,c=checkpoint?.start===state.startTime?checkpoint:null,ms=Math.max(0,state.elapsed-(c?.elapsed||0));if(ms<1000)return null;return {mode:state.mode,startTime:state.startTime,task:p.task||{},elapsed:ms,count:ms,duration:ms/60000,goodtimeCountPrimary:!c,goodtimeSegment:{duration:ms/60000,begin:savedAt-ms,end:savedAt}};};
  return {valid,stash,validPending,resume,nextMode,fresh,remaining};
})();
