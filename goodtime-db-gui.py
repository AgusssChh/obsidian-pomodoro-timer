#!/usr/bin/env python3
"""Desktop file picker for the Goodtime v9 converter (Tkinter required)."""
import pathlib
import subprocess
import sys
import tkinter as tk
from tkinter import ttk, filedialog, messagebox
import threading

ROOT=pathlib.Path(__file__).resolve().parent
app=tk.Tk();app.title('Goodtime Bridge — native backup utility');app.geometry('840x640');app.minsize(580,460)
frame=ttk.Frame(app,padding=12);frame.pack(fill='both',expand=True);frame.columnconfigure(1,weight=1);frame.rowconfigure(10,weight=1)
db=tk.StringVar();history=tk.StringVar();zone=tk.StringVar();kind=tk.StringVar(value='end');rounding=tk.BooleanVar();labels=tk.BooleanVar();running=False;last_preview=None

def chooser(var,types):
    p=filedialog.askopenfilename(filetypes=types)
    if p:var.set(p)

def file_row(row,name,var,types):
    ttk.Label(frame,text=name).grid(row=row,column=0,sticky='w',pady=4)
    ttk.Entry(frame,textvariable=var).grid(row=row,column=1,sticky='ew',padx=5)
    ttk.Button(frame,text='Browse…',command=lambda:chooser(var,types)).grid(row=row,column=2,sticky='ew')

file_row(0,'Original Android database',db,[('SQLite backups','*.db'),('All files','*')]);file_row(1,'CSV / JSON history',history,[('History','*.csv *.json'),('All files','*')])
ttk.Label(frame,text='Timestamp meaning').grid(row=2,column=0,sticky='w');ttk.Combobox(frame,textvariable=kind,values=['end','start'],state='readonly').grid(row=2,column=1,sticky='w')
ttk.Label(frame,text='Naive timestamp timezone').grid(row=3,column=0,sticky='w');ttk.Entry(frame,textvariable=zone).grid(row=3,column=1,sticky='ew');ttk.Label(frame,text='e.g. -03:00 (blank = require explicit zone)').grid(row=4,column=1,sticky='w')
ttk.Checkbutton(frame,text='Allow explicit whole-minute rounding',variable=rounding).grid(row=5,column=1,sticky='w');ttk.Checkbutton(frame,text='Allow new labels using the default Goodtime profile',variable=labels).grid(row=6,column=1,sticky='w')
ttk.Label(frame,text='Inspect with matching export first. Preview before writing. The source database is never modified.',wraplength=720).grid(row=7,column=0,columnspan=3,sticky='w',pady=8)
buttons=ttk.Frame(frame);buttons.grid(row=8,column=0,columnspan=3,sticky='ew',pady=5)
status=ttk.Label(frame,text='Ready');status.grid(row=9,column=0,columnspan=3,sticky='w')
text=tk.Text(frame,wrap='word',height=18);text.grid(row=10,column=0,columnspan=3,sticky='nsew')
scroll=ttk.Scrollbar(frame,command=text.yview);scroll.grid(row=10,column=3,sticky='ns');text.configure(yscrollcommand=scroll.set)

def signature():return (db.get(),history.get(),kind.get(),zone.get(),rounding.get(),labels.get())

def command(action,write=False):
    global running,last_preview
    if running:return
    if not pathlib.Path(db.get()).is_file():messagebox.showerror('Missing backup','Choose the actual original database file.');return
    cmd=[sys.executable,str(ROOT/'goodtime-db.py'),action,db.get()]
    if action=='inspect':
        if history.get():cmd+=['--verify-export',history.get()]
    else:cmd+=['--timestamp-kind',kind.get()]
    if zone.get().strip():cmd+=['--timezone='+zone.get().strip()]
    if action=='merge':
        if not pathlib.Path(history.get()).is_file():messagebox.showerror('Missing history','Choose a history CSV or JSON file.');return
        cmd.insert(4,history.get())
        if rounding.get():cmd+=['--round-duration']
        if labels.get():cmd+=['--create-labels']
        if write and last_preview!=signature():messagebox.showwarning('Preview required','Preview the merge with these exact settings first.');return
    if action=='extract' or write:
        target=filedialog.asksaveasfilename(defaultextension='.json' if action=='extract' else '.db',filetypes=[('JSON','*.json')] if action=='extract' else [('SQLite backup','*.db')])
        if not target:return
        if pathlib.Path(target).exists():messagebox.showerror('Output exists','Choose a new filename.');return
        if write and not messagebox.askyesno('Create separate backup','Create a new merged database? Keep the original independent backup. Android restoration is not verified.'):return
        cmd+=['--output',target]
    sig=signature();running=True;status.configure(text='Running…');text.delete('1.0','end')
    def work():
        try:r=subprocess.run(cmd,capture_output=True,text=True,encoding='utf-8',errors='replace');out=r.stdout+r.stderr;code=r.returncode
        except Exception as e:out=str(e);code=1
        def done():
            global running,last_preview
            running=False;text.insert('1.0',out);status.configure(text='Completed' if code==0 else 'Error — review output')
            if action=='merge' and not write:last_preview=sig if code==0 else None
        app.after(0,done)
    threading.Thread(target=work,daemon=True).start()

for label,cb in [('Inspect / verify',lambda:command('inspect')),('Extract JSON',lambda:command('extract')),('Preview merge',lambda:command('merge')),('Create merged copy',lambda:command('merge',True))]:ttk.Button(buttons,text=label,command=cb).pack(side='left',padx=3)
app.mainloop()
