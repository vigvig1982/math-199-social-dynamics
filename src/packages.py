"""Write student and instructor copies from explicit file lists."""
from pathlib import Path
from html import escape as esc
import json,zipfile,shutil
def bundle(dest,pairs):
 with zipfile.ZipFile(dest,'w',zipfile.ZIP_DEFLATED,compresslevel=9) as z:
  for name,path in pairs:
   info=zipfile.ZipInfo(str(name).replace('\\','/'),(2026,12,29,0,0,0))
   info.external_attr=0o644<<16
   z.writestr(info,Path(path).read_bytes(),compress_type=zipfile.ZIP_DEFLATED,compresslevel=9)
def package(L,files,document,out,book):
 D=Path('delivery')
 U=D/'Student'
 meta=json.loads(Path('offering.json').read_text('utf8'))
 headings=' · '.join(esc(str(meta[key])) for key in ('course','section','term') if meta.get(key))
 items=[]
 for n,m in enumerate(meta['meetings'],1):
  i=m['chapter']
  assert isinstance(i,int) and 1<=i<=len(L),'Invalid chapter'
  x=L[i-1]
  when=esc(m.get('date','')) or f'Meeting {n:02}'
  key=x['id'];s=x['stem']
  items.append(f'''<section style="border-top:1px solid #b7c8bd;padding:20px 0"><span class="tag">{when} · {x['lab']}</span>
<h2 style="font-size:28px;margin-top:7px"><a href="{book}#{key}">{esc(x['title'])}</a></h2>
<p style="margin:6px 0">{esc(m.get('focus',''))}</p><div class="actions small"><a href="class-notebooks/starters/{s}.nb" download>Starter .nb</a><a href="class-notebooks/{s}.nb" download>Class notebook .nb</a><a href="class-notebooks/{s}.wl" download>Source .wl</a><a href="class-notebooks/{s}.md">Text .md</a></div></section>''')
 body=f'''<div id="sd199"><main class="wrap" style="max-width:850px;padding:44px 0"><span class="tag">{headings}</span><h1>Math for Social Dynamics</h1>
<p>{esc(meta['instructor'])}</p><p style="margin:18px 0">Start with the book. Each chapter runs in a browser. Save a working copy of the starter and open it in Mathematica or upload it to Wolfram Cloud. Use Shift+Enter to run an input cell. Download your journal before leaving the reader.</p>
<div class="actions" style="margin:22px 0 36px"><a class="btn" href="{book}">Open the offline ebook →</a><a href="Projects.txt">Projects and writing guide</a><a href="Journal.txt" download>Journal template</a></div>
{''.join(items)}<p class="small">The experiments work without an internet connection. Links to the instructor’s website and GitHub are optional. All the notebooks in the list above are included locally.</p></main></div>'''
 out(U/'Start.html',document('Start · Math for Social Dynamics',body))
 out(U/'Journal.txt','MATH 199 · Modeling journal\n\n'+'\n\n'.join(f"{x['i']:02} / {x['title']}\n{x['task']}\n\nQuestion and prediction\n\nHand check\n\nSettings and seed\n\nChange and result\n\nEvidence and units\n\nInterpretation, limitation and revision\n\nSources and contributions\n" for x in L))
 out(U/'README.md','# Math for Social Dynamics\n\nExtract the whole ZIP, then open [Start.html](Start.html). Use the local notebook links on that page while offline. Download your journal before closing the book.\n\n[Course repository and editable source](https://github.com/vigvig1982/math-199-social-dynamics)\n')
 pairs=[('README.md',U/'README.md'),('Start.html',U/'Start.html'),('Journal.txt',U/'Journal.txt')]
 for name,p in [(book,'book/'+book),('Projects.txt','PROJECTS.md'),('COURSE-MAP.md','COURSE-MAP.md'),('FONT-LICENSES.txt','assets/FONT-LICENSES.txt')]+[(str(k),k) for k in files]:
  (U/name).parent.mkdir(parents=True,exist_ok=True)
  shutil.copyfile(p,U/name)
  pairs.append((name,U/name))
 # Keep the embedded notebook and source links local in the extracted student copy.
 url='https://github.com/vigvig1982/math-199-social-dynamics'
 offline=(U/book).read_text('utf8')
 for path in [url+'/raw/refs/heads/main/class-notebooks/',url+'/blob/main/class-notebooks/']:
  offline=offline.replace('href="'+path,'download href="class-notebooks/')
 offline=offline.replace(url+'/raw/refs/heads/main/MATH_199_Students.zip','Start.html').replace('Student collection ↓','Local course index →')
 offline=offline.replace(url+'/blob/main/COURSE-MAP.md','COURSE-MAP.md')
 offline=offline.replace(url+'/tree/main/class-notebooks/records','class-notebooks/records/README.md')
 out(U/book,offline)
 student=D/'MATH_199_Students.zip'
 bundle(student,pairs)
 srcs=['build.py','check.py','checks.js','offering.json','README.md','COURSE-MAP.md','PROJECTS.md','assets/FONT-LICENSES.txt','assets/newsreader.woff2','assets/source-sans.woff2','assets/evening.webp','assets/autumn.mp4','film/autumn.js','film/forest.js','film/render.cjs','film/mux.js']+['src/'+p for p in ['lessons.txt','second.txt','final.txt','frame.html','book.css','autumn.css','autumn.js','figures.js','models.js','reader.js','boxes.py','packages.py','edition.py','studies.txt','studies2.txt','records.json','classdata.json','handouts.json','studio.js','plates.js']]
 pub=[(p,p) for p in srcs+['book/'+book]+[f.as_posix() for f in files]]+[(student.name,student)]
 if Path('INSTRUCTOR.md').exists():
  kit=[('START-HERE.md','INSTRUCTOR.md'),(student.name,student),('Source/INSTRUCTOR.md','INSTRUCTOR.md')]+[('Source/'+p,p) for p in srcs]+[('Source/'+f.as_posix(),f) for f in files]+[('Source/book/'+book,'book/'+book),('Source/book/wordpress.html','book/wordpress.html')]
  bundle(D/'MATH_199_Teaching_Kit.zip',kit)
 (D/'publish.json').write_text(json.dumps({key:str(p).replace('\\','/') for key,p in pub},indent=2),'utf8')
 print('Built',len(L),'lessons and',len(pairs),'student files.')
