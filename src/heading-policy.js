// HeadingPolicy: pure Markdown section routing. No Obsidian dependencies.
const HeadingPolicy=(()=>{
  const levels={0:'No heading',1:'H1',2:'H2',3:'H3',4:'H4',5:'H5',6:'H6'};
  const level=value=>Number.isInteger(Number(value))&&Number(value)>=0&&Number(value)<=6?Number(value):0;
  const name=value=>String(value??'').replace(/[\r\n]+/g,' ').replace(/^\s*#{1,6}\s+/,'').replace(/\s+#+\s*$/,'').trim();
  const target=(heading,depth)=>{const n=name(heading),d=level(depth);return n&&d?{name:n,level:d}:null;};
  const upgrade=(config,old={})=>{for(const key of ['daily','task'])if(!Object.prototype.hasOwnProperty.call(old,key+'HeadingLevel'))config[key+'HeadingLevel']=old[key+'Section']?'2':'0';};
  const route=(settings,config,file,task)=>{
    if(settings.logFocused&&task?.path===file.path){
      if(task.goodtimeHeading===null)return null;
      if(task.goodtimeHeading&&typeof task.goodtimeHeading==='object')return target(task.goodtimeHeading.name,task.goodtimeHeading.level);
      return target(config.taskHeading,config.taskHeadingLevel);
    }
    const kind={DAILY:'daily',WEEKLY:'weekly',FILE:'file'}[settings.logFile];
    return kind?target(config[kind+'Heading'],config[kind+'HeadingLevel']):null;
  };
  const scan=lines=>{const headings=[],ignored=new Set();let fence=null,front=lines[0]?.replace(/^\uFEFF/,'').trim()==='---',comment=false;
    for(let i=0;i<lines.length;i++){
      const s=lines[i];if(front){ignored.add(i);if(i>0&&/^(---|\.\.\.)\s*$/.test(s))front=false;continue;}
      if(comment){ignored.add(i);if(s.includes('-->'))comment=false;continue;}
      if(fence){ignored.add(i);const m=s.match(/^ {0,3}(`{3,}|~{3,})[ \t]*$/);if(m&&m[1][0]===fence[0]&&m[1].length>=fence.length)fence=null;continue;}
      const m=s.match(/^ {0,3}(`{3,}|~{3,})/);if(m){ignored.add(i);fence=m[1];continue;}
      if(/^\s*<!--/.test(s)){ignored.add(i);if(!s.includes('-->'))comment=true;continue;}
      const h=s.match(/^ {0,3}(#{1,6})[ \t]+(.+?)\s*$/);if(h){headings.push({index:i,level:h[1].length,name:name(h[2])});continue;}
      // Setext H1/H2 headings are also returned by Obsidian's metadata cache.
      const underline=s.match(/^ {0,3}(=+|-+)[ \t]*$/),prior=lines[i-1];if(underline&&i>0&&!ignored.has(i-1)&&prior?.trim()&&!/^\s*(?:#{1,6}\s|[-*+]\s|\d+\.\s|[>|`~]|<!--)/.test(prior)&&!/^ {4,}|^\t/.test(prior)&&!headings.some(x=>x.index===i-1))headings.push({index:i-1,level:underline[1][0]==='='?1:2,name:prior.trim()});
    }
    if(fence||front||comment)throw Error('Log destination contains an unclosed code fence, frontmatter or comment');
    return {headings,ignored};
  };
  const insert=(old,line,section=null,table={})=>{
    const nl=old.includes('\r\n')?'\r\n':'\n',text=String(line??'').trim();if(!text)return old;
    const lines=old?old.split(/\r?\n/):[],{headings,ignored}=scan(lines);let start=-1,end=lines.length;
    if(typeof section==='string')section=target(section,2); // compatible helper API
    if(section){const hits=headings.filter(h=>h.name===section.name&&h.level===section.level);
      if(hits.length>1)throw Error('Multiple identical headings: '+section.name+' (H'+section.level+'). Choose a unique heading.');
      if(hits.length){start=hits[0].index;end=headings.find(h=>h.index>start)?.index??lines.length;}
      else{while(lines.length&&!lines.at(-1).trim())lines.pop();if(lines.length)lines.push('');start=lines.length;lines.push('#'.repeat(section.level)+' '+section.name);end=lines.length;}
    }
    while(end>start+1&&!lines[end-1].trim())end--;
    const isTable=table.header&&/^\|.*`gt:[a-f0-9]{8,32}`\s*\|\s*$/.test(text);
    const additions=text.split(/\r?\n/);
    if(isTable){let i=end-1;while(i>start&&/^\|.*\|\s*$/.test(lines[i])&&!ignored.has(i))i--;const own=lines[i+1]===table.header&&lines[i+2]===table.separator;
      if(!own){if(end>start+1&&lines[end-1]?.trim())additions.unshift('');additions.splice(additions[0]===''?1:0,0,table.header,table.separator);}
    }else if(end>start+1&&/^\|.*\|\s*$/.test(lines[end-1]))additions.unshift('');
    // Keep a blank line before a following heading, but no extra gaps between records.
    if(end<lines.length&&lines[end]?.trim())additions.push('');
    lines.splice(end,0,...additions);if(lines.at(-1)!=='')lines.push('');return lines.join(nl);
  };
  const relocate=(old,from,to,isSession,table={},removeEmpty=false)=>{
    if(from&&to&&from.name===to.name&&from.level===to.level)return {text:old,count:0};
    const nl=old.includes('\r\n')?'\r\n':'\n',lines=old.split(/\r?\n/),{headings,ignored}=scan(lines);
    let start=-1,end=lines.length,headingEnd=-1;
    if(from){const hits=headings.filter(h=>h.level===from.level&&h.name===from.name);if(hits.length>1)throw Error('Ambiguous source heading: '+from.name);if(!hits.length)return {text:old,count:0};start=hits[0].index;headingEnd=start+(/^ {0,3}#{1,6}\s/.test(lines[start])?1:2);end=headings.find(h=>h.index>start)?.index??lines.length;}
    const remove=new Set(),moved=[];
    for(let i=from?headingEnd:0;i<end;i++)if(!ignored.has(i)&&isSession(lines[i])){remove.add(i);moved.push(lines[i]);}
    if(!moved.length)return {text:old,count:0};
    // Remove only exact generated table header + separator if every contiguous row moved.
    if(table.header&&table.separator)for(let i=0;i<lines.length-2;i++)if(!ignored.has(i)&&lines[i]===table.header&&lines[i+1]===table.separator){let j=i+2;while(j<lines.length&&!ignored.has(j)&&/^\|.*\|\s*$/.test(lines[j]))j++;if(j>i+2&&Array.from({length:j-i-2},(_,k)=>i+2+k).every(k=>remove.has(k))){remove.add(i);remove.add(i+1);}}
    // Do not remove a heading that owns child sections, even if its direct content is empty.
    if(from&&removeEmpty&&lines.slice(headingEnd,end).every((l,j)=>!l.trim()||remove.has(headingEnd+j))){const following=headings.find(h=>h.index>start);if(!following||following.level<=from.level){for(let i=start;i<end;i++)remove.add(i);}}
    let text=lines.filter((_,i)=>!remove.has(i)).join(nl);for(const row of moved)text=insert(text,row,to,table);
    return {text,count:moved.length};
  };
  return {levels,level,name,target,upgrade,route,scan,insert,relocate};
})();
