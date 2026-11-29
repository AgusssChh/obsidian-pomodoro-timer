#!/usr/bin/env python3
"""Goodtime Room v9 offline converter. The input database is always read-only."""
import argparse
import csv
import datetime as dt
import json
import math
import pathlib
import sqlite3
import sys
from collections import Counter, defaultdict

DEFAULT_LABEL = 'PRODUCTIVITY_DEFAULT_LABEL'
SESSION_COLS = {'id','timestamp','duration','interruptions','labelName','notes','isWork','isArchived'}
UTC = dt.timezone.utc


def timezone(value):
    if not value:
        return None
    if value.upper() in ('Z', 'UTC'):
        return UTC
    if value[0] in '+-':
        h, m = map(int, value[1:].split(':'))
        if not (0 <= h <= 14 and 0 <= m < 60 and (h < 14 or m == 0)):
            raise ValueError('Offset must be within ±14:00')
        return dt.timezone(dt.timedelta(minutes=(h*60+m)*(1 if value[0]=='+' else -1)))
    from zoneinfo import ZoneInfo
    return ZoneInfo(value)


def parse_end(value, tz=None):
    if isinstance(value, (int,float)) and not isinstance(value,bool):
        if not math.isfinite(value):
            raise ValueError('Invalid timestamp')
        return round(value*(1000 if abs(value)<1e12 else 1)), False
    text = str(value).strip()
    t = dt.datetime.fromisoformat(text.replace('Z','+00:00'))
    if t.tzinfo is None:
        if tz is None:
            raise ValueError('Naive timestamp; supply --timezone=-03:00 or a verified IANA zone')
        t = t.replace(tzinfo=tz)
    minute = t.second == 0 and t.microsecond == 0
    return round(t.timestamp()*1000), minute


def boolean(v):
    if v is None or v is False or v == 0 or str(v).lower() in ('false','0',''):
        return False
    if v is True or v == 1 or str(v).lower() in ('true','1'):
        return True
    raise ValueError('Invalid boolean: '+str(v))


def iso(ms):
    return dt.datetime.fromtimestamp(ms/1000,UTC).isoformat(timespec='milliseconds').replace('+00:00','Z')


def label_for_db(value):
    if value is None or value == '':
        return DEFAULT_LABEL
    if not isinstance(value,str):
        raise ValueError('Label must be a string')
    return value


def open_source(path):
    if not path.is_file():
        nearby = ', '.join(p.name for p in sorted(path.parent.glob('*.db'))[:10]) or 'none'
        raise ValueError(f'Database not found: {path.resolve()}\nDatabase files in that folder: {nearby}\nUse the actual backup filename, not the example placeholder.')
    con = sqlite3.connect(path.resolve().as_uri()+'?mode=ro',uri=True)
    con.row_factory=sqlite3.Row
    version=con.execute('PRAGMA user_version').fetchone()[0]
    columns={r['name'] for r in con.execute('PRAGMA table_info(localSession)')}
    if version!=9 or columns!=SESSION_COLS:
        con.close()
        raise ValueError(f'Unsupported schema: user_version={version}; this release supports verified Room v9 only')
    if con.execute('PRAGMA integrity_check').fetchone()[0]!='ok' or con.execute('PRAGMA foreign_key_check').fetchone():
        con.close()
        raise ValueError('Database integrity or foreign key check failed')
    return con


def load_history(path):
    if not path or not path.is_file():
        raise ValueError(f'History file not found: {path}')
    if path.suffix.lower()=='.csv':
        with path.open(encoding='utf-8-sig',newline='') as f:
            return list(csv.DictReader(f))
    data=json.loads(path.read_text(encoding='utf-8-sig'))
    unit=data.get('duration_unit','minutes') if isinstance(data,dict) else 'minutes'
    if unit!='minutes':
        raise ValueError('Expected duration_unit minutes')
    rows=data.get('sessions') if isinstance(data,dict) else data
    if not isinstance(rows,list):
        raise ValueError('Expected an array or {"sessions": [...]}')
    return rows


def end_of(row,kind):
    return row['timestamp']+(row['duration']*60000 if kind=='start' else 0)


def to_export(row,kind):
    return dict(end=iso(end_of(row,kind)),duration=row['duration'],interruptions=row['interruptions'],label='' if row['labelName']==DEFAULT_LABEL else row['labelName'],notes=row['notes'],is_break=not bool(row['isWork']),is_archived=bool(row['isArchived']),source='Goodtime',end_precision='millisecond')


def match_fields(row):
    return (row['duration'],row['interruptions'],row['labelName'],row['notes'],row['isArchived'])


def incoming_values(r):
    duration=float(r['duration']); interruptions=float(r.get('interruptions',0)); label=label_for_db(r.get('label',r.get('labelName','')))
    notes=r.get('notes','') or ''; archived=boolean(r.get('is_archived',r.get('archived',False))); work=int(not boolean(r.get('is_break',False)))
    if not isinstance(notes,str) or not math.isfinite(duration) or not 0<duration<=10080 or not math.isfinite(interruptions) or interruptions<0 or not interruptions.is_integer():
        raise ValueError('Invalid duration, interruption minutes or notes')
    return duration,int(interruptions),label,notes,int(archived),work


def verify_export(rows,history,tz=None):
    """Score both timestamp interpretations with minute-level matching.
    For naive exports without --timezone, infer fixed offsets from matching records.
    This is evidence, not a timezone assignment for other dates or DST periods.
    """
    fields=defaultdict(list)
    for row in rows:
        fields[(row['duration'],row['interruptions'],row['labelName'],row['notes'],row['isArchived'],row['isWork'])].append(row)
    scores=Counter(); valid=0
    for r in history:
        try:
            dur,intr,label,notes,archive,work=incoming_values(r)
            candidates=fields[(dur,intr,label,notes,archive,work)]
            value=r.get('end',r.get('timestamp'))
            parsed=dt.datetime.fromisoformat(str(value).replace('Z','+00:00')) if not isinstance(value,(int,float)) else None
            naive=parsed is not None and parsed.tzinfo is None
            t,_=parse_end(value,tz or UTC)
            valid+=1; matches=set()
            for row in candidates:
                for kind in ('end','start'):
                    expected=end_of(row,kind)
                    if naive and tz is None:
                        off=(t//60000-expected//60000)
                        if abs(off)<=840 and off%15==0: matches.add((kind,off))
                    elif t//60000==expected//60000:
                        matches.add((kind,None))
            scores.update(matches)
        except (TypeError,ValueError,KeyError,OverflowError):
            continue
    result=[]
    for (kind,offset),count in scores.most_common(8):
        off=None if offset is None else f'{"+" if offset>=0 else "-"}{abs(offset)//60:02d}:{abs(offset)%60:02d}'
        result.append(dict(timestamp_kind=kind,offset=off,matched=count))
    return dict(export_rows=len(history),valid_rows=valid,candidates=result,warning='Fixed-offset inference only; verify time zone and DST separately.')


def merge_plan(rows,history,labels,kind,tz=None,round_duration=False,create_labels=False):
    labels=set(labels)
    exact=defaultdict(list); minutes=defaultdict(list); inserts=[]
    report={'new':0,'duplicates':0,'minute_precision_duplicates':0,'conflicts':0,'rounded':0,'skipped':[], 'conflict_details':[], 'rounding_details':[], 'labels_to_create':[]}
    def register(row):
        exact[(row['timestamp'],row['isWork'])].append(row)
        minutes[(end_of(row,kind)//60000,row['isWork'])].append(row)
    for row in rows: register(row)
    for i,r in enumerate(history,1):
        try:
            dur,intr,label,notes,archive,work=incoming_values(r)
            t,minute_boundary=parse_end(r.get('end',r.get('timestamp')),tz)
            precision=r.get('end_precision')
            source=r.get('source','')
            # Goodtime CSV/JSON history has truncated end times. Exact native times remain distinct.
            coarse=precision=='minute' or (precision not in ('millisecond','second') and minute_boundary and (source in ('','Goodtime','Legacy Obsidian')))
            rounded=math.floor(dur+.5)
            if not dur.is_integer() and not round_duration: raise ValueError('Fractional duration; --round-duration required')
            if rounded<1:raise ValueError('Duration rounds to zero')
            if (label,archive) not in labels:
                if not create_labels or any(n==label for n,a in labels):
                    raise ValueError('Label/archive pair missing or conflicts with existing label; create it in Goodtime or preview --create-labels')
            ts=t-(rounded*60000 if kind=='start' else 0)
            values=(rounded,intr,label,notes,archive)
            group=exact.get((ts,work),[])
            # Minute-resolution inputs can match precisely timestamped database sessions.
            minute_group=minutes.get((t//60000,work),[]) if coarse else []
            matches=[row for row in group if match_fields(row)==values]
            if matches:
                report['duplicates']+=1;continue
            if group:
                report['conflicts']+=1;report['conflict_details'].append({'row':i,'reason':'Exact timestamp/type with different fields'});continue
            if minute_group:
                compatible=[row for row in minute_group if match_fields(row)==values]
                if len(compatible)==1:
                    report['duplicates']+=1;report['minute_precision_duplicates']+=1;continue
                report['conflicts']+=1;report['conflict_details'].append({'row':i,'reason':'Ambiguous minute match' if len(compatible)>1 else 'Same end minute/type with changed metadata'});continue
            # If an exact incoming Goodtime session matches a previously truncated row,
            # do not insert silently. Exact native sessions in the same minute can coexist.
            if source=='Goodtime' and not coarse:
                candidates=[row for row in minutes.get((t//60000,work),[]) if end_of(row,kind)%60000==0 and match_fields(row)==values]
                if candidates:
                    report['conflicts']+=1;report['conflict_details'].append({'row':i,'reason':'Possible older truncated duplicate; review original backup'});continue
            if not dur.is_integer():
                report['rounded']+=1;report['rounding_details'].append({'row':i,'original_minutes':dur,'stored_minutes':rounded,'difference_seconds':round((rounded-dur)*60,3)})
            if (label,archive) not in labels:
                labels.add((label,archive));report['labels_to_create'].append({'name':label,'is_archived':bool(archive)})
            row=dict(timestamp=ts,duration=rounded,interruptions=intr,labelName=label,notes=notes,isWork=work,isArchived=archive)
            register(row);inserts.append((ts,rounded,intr,label,notes,work,archive));report['new']+=1
        except (ValueError,TypeError,KeyError,OverflowError) as e:
            report['skipped'].append({'row':i,'reason':str(e)})
    return inserts,report


def write_db(source,output,inserts,new_labels=()):
    # Exclusive creation; never overwrite input or previous output.
    with output.open('xb'):pass
    dest=None
    try:
        dest=sqlite3.connect(output);source.backup(dest);dest.execute('PRAGMA foreign_keys=ON')
        with dest:
            if new_labels:
                template=dest.execute('SELECT * FROM localLabel WHERE name=?',(DEFAULT_LABEL,)).fetchone()
                if template is None:raise ValueError('Cannot create labels without Goodtime default label template')
                columns=[r[1] for r in dest.execute('PRAGMA table_info(localLabel)')]
                if not {'name','isArchived','orderIndex'}.issubset(columns):raise ValueError('Unsupported label schema')
                for item in new_labels:
                    values=dict(zip(columns,template));values.update(name=item['name'],isArchived=int(item['is_archived']),orderIndex=9223372036854775807)
                    sql='INSERT INTO localLabel ('+','.join(chr(34)+k.replace(chr(34),chr(34)*2)+chr(34) for k in columns)+') VALUES ('+','.join('?' for _ in columns)+')'
                    dest.execute(sql,[values[k] for k in columns])
            dest.executemany('INSERT INTO localSession(timestamp,duration,interruptions,labelName,notes,isWork,isArchived) VALUES (?,?,?,?,?,?,?)',inserts)
            if dest.execute('PRAGMA foreign_key_check').fetchone() or dest.execute('PRAGMA integrity_check').fetchone()[0]!='ok':raise ValueError('Output integrity check failed')
        dest.close()
    except BaseException:
        if dest:dest.close()
        output.unlink(missing_ok=True);raise


def main(argv=None):
    p=argparse.ArgumentParser(description=__doc__)
    p.add_argument('action',choices=['inspect','extract','merge'])
    p.add_argument('database',type=pathlib.Path)
    p.add_argument('history',nargs='?',type=pathlib.Path)
    p.add_argument('--timestamp-kind',choices=['start','end'])
    p.add_argument('--output',type=pathlib.Path)
    p.add_argument('--round-duration',action='store_true')
    p.add_argument('--create-labels',action='store_true',help='Explicitly permit missing labels to be copied from the default label profile; archived-name conflicts are skipped')
    p.add_argument('--csv','--verify-export',dest='verify_export',type=pathlib.Path,help='CSV or JSON exported from the same Android database')
    p.add_argument('--timezone',help='Timezone for naive input, e.g. --timezone=-03:00; exact ISO timestamps ignore this option')
    p.add_argument('--report',type=pathlib.Path,help='Optional new JSON report file (never overwritten)')
    a=p.parse_args(argv)
    try:
        tz=timezone(a.timezone)
        if a.action!='inspect' and not a.timestamp_kind:raise ValueError('Specify --timestamp-kind after verifying the backup; supplied v9 fixture used end.')
        con=open_source(a.database)
        try:
            rows=list(con.execute('SELECT * FROM localSession'))
            labels={(x[0],x[1]) for x in con.execute('SELECT name,isArchived FROM localLabel')}
            if a.action=='inspect':
                report={'schema':9,'sessions':len(rows),'labels':len(labels),'integrity':'ok','foreign_keys':'ok','filename':a.database.name}
                if a.verify_export:report['verification']=verify_export(rows,load_history(a.verify_export),tz)
            elif a.action=='extract':
                output=a.output or a.history
                if not output:raise ValueError('Specify output JSON path')
                with output.open('x',encoding='utf8') as f:json.dump({'duration_unit':'minutes','sessions':[to_export(r,a.timestamp_kind) for r in rows]},f,indent=2,ensure_ascii=False)
                report={'extracted':len(rows),'output':str(output)}
            else:
                inserts,report=merge_plan(rows,load_history(a.history),labels,a.timestamp_kind,tz,a.round_duration,a.create_labels)
                report['original_sessions']=len(rows);report['result_sessions']=len(rows)+len(inserts)
                report['dry_run']=a.output is None
                if a.output:
                    write_db(con,a.output,inserts,report['labels_to_create']);report['output']=str(a.output);report['integrity']='ok'
            print(json.dumps(report,indent=2,ensure_ascii=False))
            if a.report:
                with a.report.open('x',encoding='utf8') as f:json.dump(report,f,indent=2,ensure_ascii=False)
        finally:con.close()
    except (OSError,ValueError,sqlite3.Error,KeyError,TypeError) as e:
        print(f'Goodtime: {e}',file=sys.stderr);return 2
    return 0

if __name__=='__main__':sys.exit(main())
