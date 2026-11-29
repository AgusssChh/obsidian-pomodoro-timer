const drawChart=(body,series,labels,type,metric,c)=>{
  const metrics=v06ChartKeys(metric), valueLabel=k=>k==='focus'?c.workName:c.restName, color=k=>k==='focus'?c.accent:c.restColor;
  body.createEl('h3',{text:type==='pie'?'Time by label':'Activity chart'});
  const entries=type==='pie'?labels.filter(x=>v06ChartValue(x[1],metric)>0):series;
  if(type==='table'){
    const t=body.createEl('table',{cls:'gt06-chart-table'}),header=t.createEl('tr');header.createEl('th',{text:'Period'});for(const k of metrics)header.createEl('th',{text:valueLabel(k)});if(metrics.length===2)header.createEl('th',{text:'Total'});
    for(const [n,v] of entries){const tr=t.createEl('tr');tr.createEl('td',{text:n});for(const k of metrics)tr.createEl('td',{text:humanDuration(v[k]||0)});if(metrics.length===2)tr.createEl('td',{text:humanDuration(v06ChartValue(v,metric))});}return;
  }
  if(!entries.length){body.createEl('p',{text:'No sessions in this period'});return;}
  const host=body.createDiv({cls:'gt06-chart-host'}),legend=host.createDiv({cls:'gt06-chart-legend'});
  if(type!=='pie')for(const k of metrics){const item=legend.createSpan(),swatch=item.createSpan({cls:'gt06-swatch'});swatch.style.background=color(k);item.createSpan({text:valueLabel(k)});}
  const canvas=host.createDiv({cls:'gt06-chart-canvas'}),svg=v06SVG(canvas,'svg',{viewBox:'0 0 340 218',preserveAspectRatio:'xMidYMid meet',role:'group','aria-label':type==='pie'?'Time by label chart':'Focus and rest activity chart'});
  const elem=(tag,attrs,txt)=>{const e=v06SVG(svg,tag,attrs);if(txt!==undefined)e.textContent=txt;return e;};
  const tooltip=canvas.createDiv({cls:'gt06-chart-tooltip'});tooltip.hidden=true;tooltip.setAttribute('role','status');
  const showInfo=(n,v,x,y)=>{
    tooltip.empty();tooltip.createEl('strong',{text:n});for(const k of metrics){const row=tooltip.createDiv({cls:'gt06-tip-row'}),dot=row.createSpan({cls:'gt06-swatch'});dot.style.background=color(k);row.createSpan({text:valueLabel(k)});row.createEl('b',{text:humanDuration(v[k]||0)});}if(metrics.length===2){const total=tooltip.createDiv({cls:'gt06-tip-total'});total.createSpan({text:'Total'});total.createEl('b',{text:humanDuration(v06ChartValue(v,metric))});}
    tooltip.hidden=false;
    const box=svg.getBoundingClientRect(),parent=canvas.getBoundingClientRect();
    // The viewbox and CSS preserve a fixed aspect ratio; the CTM handles any letterboxing.
    const matrix=svg.getScreenCTM?.();let left=box.left-parent.left+x/340*box.width,top=box.top-parent.top+y/218*box.height;
    if(matrix&&typeof svg.createSVGPoint==='function'){const p=svg.createSVGPoint();p.x=x;p.y=y;const q=p.matrixTransform(matrix);left=q.x-parent.left;top=q.y-parent.top;}
    const tw=tooltip.offsetWidth,th=tooltip.offsetHeight;const limit=Math.max(0,parent.width-tw-4);
    tooltip.style.left=Math.max(0,Math.min(limit,left+(left+tw+12<=parent.width?10:-tw-10)))+'px';tooltip.style.top=Math.max(0,Math.min(Math.max(0,parent.height-th),top-th-8))+'px';
  };
  const hide=()=>{tooltip.hidden=true;};
  if(type==='pie'){
    const total=entries.reduce((n,x)=>n+v06ChartValue(x[1],metric),0),circ=2*Math.PI*70,colors=[c.accent,c.restColor,'#a394c3','#d1a45d','#df776d','#8c99a8'];let offset=0;
    for(const [i,[n,v]] of entries.entries()){
      const len=v06ChartValue(v,metric)/total*circ,swatch=c.labels?.[n]?.color||colors[i%colors.length];
      const arc=elem('circle',{cx:170,cy:100,r:70,fill:'none',stroke:swatch,'stroke-width':33,'stroke-dasharray':`${len} ${circ-len}`,'stroke-dashoffset':-offset,transform:'rotate(-90 170 100)',tabindex:0,role:'button','aria-label':n+': '+humanDuration(v06ChartValue(v,metric))});offset+=len;
      const show=()=>showInfo(n,v,170,95);arc.addEventListener('pointerenter',show);arc.addEventListener('focus',show);arc.addEventListener('click',show);arc.addEventListener('pointerleave',hide);arc.addEventListener('blur',hide);arc.addEventListener('keydown',e=>{if(e.key==='Escape')hide();if(e.key==='Enter'||e.key===' '){e.preventDefault();show();}});
      const b=legend.createEl('button',{cls:'gt06-legend-item'});const s=b.createSpan({cls:'gt06-swatch'});s.style.background=swatch;b.createSpan({text:n+' · '+Math.round(v06ChartValue(v,metric)/total*100)+'%'});b.onclick=show;b.onpointerenter=show;b.onpointerleave=hide;
    }
    elem('text',{x:170,y:100,'text-anchor':'middle',fill:'currentColor','font-size':15,'font-weight':600},humanDuration(total));elem('text',{x:170,y:118,'text-anchor':'middle',fill:'currentColor','font-size':9,opacity:.7},metrics.length===2?'Combined':valueLabel(metrics[0]));return;
  }
  const x0=45,x1=332,y0=15,y1=182,w=(x1-x0)/entries.length;
  const high=Math.max(1,...entries.flatMap(([,v])=>metrics.map(k=>Number(v[k])||0))),magnitude=10**Math.floor(Math.log10(high/4)),step=[1,2,2.5,5,10].map(n=>n*magnitude).find(n=>n>=high/4)||high/4,max=step*4;
  const y=v=>y1-Math.max(0,Number(v)||0)/max*(y1-y0),center=i=>x0+(i+.5)*w;
  for(let i=0;i<=4;i++){const yy=y(step*i);elem('line',{x1:x0,x2:x1,y1:yy,y2:yy,stroke:'currentColor',opacity:.11});elem('text',{x:x0-4,y:yy+3,'text-anchor':'end','font-size':8,fill:'currentColor',opacity:.75},humanDuration(step*i));}
  elem('line',{x1:x0,x2:x0,y1:y0,y2:y1,stroke:'currentColor',opacity:.2});elem('line',{x1:x0,x2:x1,y1:y1,y2:y1,stroke:'currentColor',opacity:.2});
  const barX=(i,j)=>center(i)+(j-(metrics.length-1)/2)*w*.38;
  for(const [j,k] of metrics.entries()){
    if(type==='line')elem('polyline',{points:entries.map(([,v],i)=>`${center(i)},${y(v[k])}`).join(' '),stroke:color(k),fill:'none','stroke-width':2,'stroke-linejoin':'round','stroke-linecap':'round'});
    entries.forEach(([,v],i)=>{const yy=y(v[k]);if(type==='line')elem('circle',{cx:center(i),cy:yy,r:2.4,fill:color(k)});else elem('rect',{x:barX(i,j)-w*(metrics.length===2?.16:.32),y:yy,width:w*(metrics.length===2?.32:.64),height:Math.max(0,y1-yy),rx:1,fill:color(k)});});
  }
  entries.forEach(([n],i)=>{if(entries.length<=12||i%Math.ceil(entries.length/8)===0||i===entries.length-1)elem('text',{x:center(i),y:198,'text-anchor':'middle','font-size':8,fill:'currentColor',opacity:.8},n);});
  const vertical=elem('line',{stroke:'currentColor','stroke-dasharray':'2 3',opacity:.7,'stroke-width':.8,'pointer-events':'none'}),horizontal=elem('line',{stroke:'currentColor','stroke-dasharray':'2 3',opacity:.7,'stroke-width':.8,'pointer-events':'none'}),dot=elem('circle',{r:3.5,stroke:'var(--background-primary)','stroke-width':1.5,'pointer-events':'none'});
  const cross=[vertical,horizontal,dot];const clear=()=>{cross.forEach(e=>e.style.display='none');hide();};clear();
  const inspect=(i,k)=>{const [n,v]=entries[i],xx=type==='line'?center(i):barX(i,metrics.indexOf(k)),yy=y(v[k]);for(const [el,attrs] of [[vertical,{x1:xx,x2:xx,y1:y0,y2:y1}],[horizontal,{x1:x0,x2:x1,y1:yy,y2:yy}],[dot,{cx:xx,cy:yy,fill:color(k)}]]){for(const [a,b] of Object.entries(attrs))el.setAttribute(a,String(b));el.style.display='';}showInfo(n,v,xx,yy);};
  const pointOf=ev=>{const matrix=svg.getScreenCTM?.();if(matrix&&typeof svg.createSVGPoint==='function'){const p=svg.createSVGPoint();p.x=ev.clientX;p.y=ev.clientY;return p.matrixTransform(matrix.inverse());}const rect=svg.getBoundingClientRect();return {x:(ev.clientX-rect.left)/rect.width*340,y:(ev.clientY-rect.top)/rect.height*218};};
  let pinned=null;const hits=[];
  entries.forEach(([n,v],i)=>{const hit=elem('rect',{x:x0+i*w,y:y0,width:w,height:y1-y0,fill:'transparent',tabindex:0,role:'button','aria-label':n+' · '+metrics.map(k=>valueLabel(k)+': '+humanDuration(v[k]||0)).join(' · ')});hits.push(hit);
    const nearest=ev=>{const p=pointOf(ev);return metrics.reduce((a,k)=>{const distance=k=>Math.abs(p.y-y(v[k]))+(type==='line'?0:Math.abs(p.x-barX(i,metrics.indexOf(k))));return distance(k)<distance(a)?k:a;},metrics[0]);};
    hit.addEventListener('pointermove',ev=>inspect(i,nearest(ev)));hit.addEventListener('pointerenter',ev=>inspect(i,nearest(ev)));hit.addEventListener('pointerleave',()=>{if(pinned)inspect(...pinned);else clear();});hit.addEventListener('focus',()=>inspect(i,metrics[0]));hit.addEventListener('blur',()=>{if(pinned)inspect(...pinned);else clear();});hit.addEventListener('click',ev=>{pinned=[i,nearest(ev)];inspect(...pinned);});hit.addEventListener('keydown',ev=>{if(ev.key==='Escape'){pinned=null;clear();}else if(ev.key==='ArrowRight'||ev.key==='ArrowLeft'){ev.preventDefault();hits[Math.max(0,Math.min(hits.length-1,i+(ev.key==='ArrowRight'?1:-1)))]?.focus();}else if(ev.key==='Enter'||ev.key===' '){ev.preventDefault();pinned=[i,metrics[0]];inspect(...pinned);}});
  });
};
