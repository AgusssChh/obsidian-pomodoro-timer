"""Experimental Goodtime Room v9 backup converter; never modifies source."""
import argparse, sqlite3, json, datetime as dt, pathlib, math
P=argparse.ArgumentParser(description=__doc__); P.add_argument('action',choices=['inspect','extract','merge']); P.add_argument('database',type=pathlib.Path); P.add_argument('history',nargs='?',type=pathlib.Path); P.add_argument('--timestamp-kind',choices=['start','end']); P.add_argument('--output',type=pathlib.Path); P.add_argument('--round-duration',action='store_true'); a=P.parse_args()
if not a.database.is_file(): P.error('Database missing')
if a.action!='inspect' and not a.timestamp_kind:P.error('Specify verified --timestamp-kind start or end')
source=sqlite3.connect(a.database.resolve().as_uri()+'?mode=ro',uri=True); source.row_factory=sqlite3.Row
cols={'id','timestamp','duration','interruptions','labelName','notes','isWork','isArchived'}
if source.execute('PRAGMA user_version').fetchone()[0]!=9 or {x['name'] for x in source.execute('PRAGMA table_info(localSession)')}!=cols: P.error('Unsupported schema; expected exact Room v9 localSession columns')
if source.execute('PRAGMA integrity_check').fetchone()[0]!='ok':P.error('Source integrity check failed')
rows=list(source.execute('SELECT * FROM localSession')); labels={(x[0],x[1]) for x in source.execute('SELECT name,isArchived FROM localLabel')}
def iso(ms):return dt.datetime.fromtimestamp(ms/1000,dt.timezone.utc).isoformat(timespec='milliseconds').replace('+00:00','Z')
def extract(r):return dict(end=iso(r['timestamp']+(r['duration']*60000 if a.timestamp_kind=='start' else 0)),duration=r['duration'],interruptions=r['interruptions'],label=r['labelName'],notes=r['notes'],is_break=not bool(r['isWork']),is_archived=bool(r['isArchived']))
def exclusive_json(path,data):
    with path.open('x',encoding='utf8') as f:json.dump(data,f,indent=2,ensure_ascii=False)
if a.action=='inspect':print(json.dumps({'schema':9,'sessions':len(rows),'labels':sorted(labels),'sample':[dict(x) for x in rows[:5]]},indent=2))
elif a.action=='extract':
    out=a.output or a.history
    if not out:P.error('Specify output JSON path')
    exclusive_json(out,{'sessions':[extract(r) for r in rows]})
else:
    if not a.history:P.error('Specify enriched history JSON')
    data=json.loads(a.history.read_text()); data=data if isinstance(data,list) else data['sessions']; existing={}; inserts=[]; report={'new':0,'duplicates':0,'conflicts':0,'skipped':[],'rounded':0}
    for r in rows:existing.setdefault((r['timestamp'],r['isWork']),[]).append(tuple(r[k] for k in ['duration','interruptions','labelName','notes','isArchived']))
    for i,r in enumerate(data):
        try:
            dur=float(r['duration']); interruptions=float(r.get('interruptions',0)); label=r.get('label',''); notes=r.get('notes',''); archived=r.get('is_archived',False); br=r.get('is_break',False)
            if not isinstance(archived,bool) or not isinstance(br,bool) or not isinstance(label,str) or not isinstance(notes,str) or not math.isfinite(dur) or not 0<dur<=10080 or not math.isfinite(interruptions) or interruptions<0 or not interruptions.is_integer():raise ValueError('Invalid fields')
            end=dt.datetime.fromisoformat(r['end'].replace('Z','+00:00')); assert end.tzinfo is not None,'Timezone required'
            if not dur.is_integer():
                if not a.round_duration:raise ValueError('Fractional duration; explicit rounding required')
                rounded=math.floor(dur+.5)
                if rounded<1:raise ValueError('Duration rounds to zero')
                report['rounded']+=1
            else:rounded=int(dur)
            if (label,int(archived)) not in labels:raise ValueError('Label/archive pair missing in backup')
            timestamp=round(end.timestamp()*1000)-(rounded*60000 if a.timestamp_kind=='start' else 0); work=int(not br); values=(rounded,int(interruptions),label,notes,int(archived)); group=(timestamp,work)
            if group in existing:
                if values in existing[group]:report['duplicates']+=1
                else:report['conflicts']+=1
                continue
            existing[group]=[values];inserts.append((timestamp,*values[:4],work,values[4]));report['new']+=1
        except (ValueError,TypeError,KeyError,AssertionError,OverflowError) as e:report['skipped'].append({'row':i+1,'reason':str(e)})
    print(json.dumps(report,indent=2))
    if a.output:
        # Exclusive reservation prevents accidental overwrite, including of source.
        with a.output.open('xb'):pass
        try:
            dest=sqlite3.connect(a.output); source.backup(dest);dest.execute('PRAGMA foreign_keys=ON');
            with dest:
                dest.executemany('INSERT INTO localSession(timestamp,duration,interruptions,labelName,notes,isWork,isArchived) VALUES (?,?,?,?,?,?,?)',inserts)
                if dest.execute('PRAGMA foreign_key_check').fetchone():raise ValueError('Foreign key check failed')
                if dest.execute('PRAGMA integrity_check').fetchone()[0]!='ok':raise ValueError('Output integrity check failed')
            dest.close()
        except BaseException:
            try:dest.close()
            except Exception:pass
            a.output.unlink(missing_ok=True);raise
source.close()
