import unittest,tempfile,pathlib,sqlite3,importlib.util,json
from datetime import datetime,timezone
spec=importlib.util.spec_from_file_location('converter',pathlib.Path(__file__).with_name('goodtime-db.py'));g=importlib.util.module_from_spec(spec);spec.loader.exec_module(g)
class BackupTests(unittest.TestCase):
    def setUp(self):
        self.tmp=tempfile.TemporaryDirectory();self.dir=pathlib.Path(self.tmp.name);self.p=self.dir/'original.db';c=sqlite3.connect(self.p)
        c.executescript('''PRAGMA user_version=9; CREATE TABLE localLabel(name TEXT PRIMARY KEY,isArchived INTEGER NOT NULL DEFAULT 0,orderIndex INTEGER NOT NULL DEFAULT 0,UNIQUE(name,isArchived)); CREATE TABLE localSession(id INTEGER PRIMARY KEY AUTOINCREMENT,timestamp INTEGER NOT NULL,duration INTEGER NOT NULL,interruptions INTEGER NOT NULL,labelName TEXT NOT NULL,notes TEXT NOT NULL,isWork INTEGER NOT NULL,isArchived INTEGER NOT NULL,FOREIGN KEY(labelName,isArchived) REFERENCES localLabel(name,isArchived));''')
        c.execute('INSERT INTO localLabel(name) VALUES (?)',(g.DEFAULT_LABEL,));c.execute('INSERT INTO localSession(timestamp,duration,interruptions,labelName,notes,isWork,isArchived) VALUES (?,?,?,?,?,?,?)',(1795897205123,25,0,g.DEFAULT_LABEL,'',1,0));c.commit();c.close();self.before=self.p.read_bytes();self.c=g.open_source(self.p);self.rows=list(self.c.execute('SELECT * FROM localSession'));self.labels={(g.DEFAULT_LABEL,0)}
    def tearDown(self):self.c.close();self.tmp.cleanup()
    def row(self,**kw):return dict(end=g.iso(1795897200000),duration=25,interruptions=0,label='',notes='',is_break=False,is_archived=False,source='Goodtime',**kw)
    def test_minute_match_and_sentinel(self):
        new,report=g.merge_plan(self.rows,[self.row()],self.labels,'end');self.assertEqual(new,[]);self.assertEqual(report['minute_precision_duplicates'],1)
    def test_changed_metadata_is_not_overwritten(self):
        row=self.row();row['notes']='changed';new,report=g.merge_plan(self.rows,[row],self.labels,'end');self.assertEqual(report['conflicts'],1);self.assertEqual(new,[])
    def test_roundtrip_and_source_preserved(self):
        row=self.row();row.update(end=g.iso(1795900800789),duration=2.519,source='Obsidian');a,r=g.merge_plan(self.rows,[row],self.labels,'end');self.assertEqual(len(a),0);self.assertEqual(len(r['skipped']),1);a,r=g.merge_plan(self.rows,[row],self.labels,'end',round_duration=True);self.assertEqual(r['rounded'],1);out=self.dir/'merged.db';g.write_db(self.c,out,a);self.assertEqual(self.p.read_bytes(),self.before);other=g.open_source(out);rows=list(other.execute('SELECT * FROM localSession'));self.assertEqual(len(rows),2);a,r=g.merge_plan(rows,[row],self.labels,'end',round_duration=True);self.assertEqual(len(a),0);self.assertEqual(r['duplicates'],1);other.close();self.assertRaises(FileExistsError,g.write_db,self.c,out,[])
    def test_label_creation_opt_in(self):
        row=self.row();row.update(end=g.iso(1795900800789),label='Synthetic',source='Obsidian');a,r=g.merge_plan(self.rows,[row],self.labels,'end',create_labels=True);self.assertEqual(r['labels_to_create'],[{'name':'Synthetic','is_archived':False}]);out=self.dir/'with-label.db';g.write_db(self.c,out,a,r['labels_to_create']);con=g.open_source(out);self.assertEqual(con.execute('SELECT count(*) FROM localLabel').fetchone()[0],2);con.close()
    def test_naive_offset(self):
        t,_=g.parse_end('2026-11-28T12:00',g.timezone('-03:00'));self.assertEqual(g.iso(t),'2026-11-28T15:00:00.000Z');self.assertRaises(ValueError,g.parse_end,'2026-11-28T12:00')
    def test_verify(self):
        row=self.row();row['end']=datetime.fromtimestamp(1795897200,timezone.utc).isoformat(timespec='minutes');r=g.verify_export(self.rows,[row]);self.assertEqual(r['candidates'][0]['timestamp_kind'],'end')
if __name__=='__main__':unittest.main(verbosity=2)
