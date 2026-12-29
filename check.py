"""Structural checks for the course, plus numerical checks if Node is available."""
from pathlib import Path
import os,json,re,zipfile,subprocess,shutil,tempfile
from html.parser import HTMLParser
os.chdir(Path(__file__).resolve().parent)
class Scan(HTMLParser):
 def __init__(self):
  super().__init__()
  self.ids=[];self.links=[];self.chapters=[]
 def handle_starttag(self,tag,attrs):
  a=dict(attrs)
  if a.get('id'):self.ids.append(a['id'])
  if a.get('href'):self.links.append(a['href'])
  if a.get('data-key'):self.chapters.append(a['data-key'])
def scan(s):
 p=Scan();p.feed(s)
 assert len(set(p.ids))==len(p.ids)
 assert all(h[1:] in p.ids for h in p.links if h.startswith('#'))
 return p
def balanced(src):
 stk=[]
 for t in re.findall(r'"(?:\\.|[^"\\])*"|[\[\]{}()]',src):
  if t.startswith('"'):continue
  if t in '([{':stk.append(t)
  else:assert stk.pop()=={')':'(',']':'[','}':'{'}[t],t
 assert not stk
D=Path('delivery')
public=json.loads((D/'publish.json').read_text('utf8'))
assert all(Path(f).is_file() for f in public.values())
for k in public:
 assert not Path(k).is_absolute() and '..' not in k and 'instructor' not in k.lower()
student=D/'MATH_199_Students.zip'
with zipfile.ZipFile(student) as z:
 assert z.testzip() is None
 assert not any('INSTRUCTOR' in x for x in z.namelist())
 for ext,count in [('.nb',39),('.wl',17)]:assert len([n for n in z.namelist() if n.endswith(ext)])==count
 html=z.read('Math_for_Social_Dynamics.html').decode()
 import base64
 clip=Path('assets/autumn.mp4').read_bytes()
 assert clip[4:8]==b'ftyp' and b'avc1' in clip and b'soun' not in clip[:1800]
 assert html.count('data:video/mp4;base64,'+base64.b64encode(clip).decode('ascii'))==1
 assert 'data:image/webp;base64,'+base64.b64encode(Path('assets/evening.webp').read_bytes()).decode('ascii') in html
 assert all('id="'+v+'"' in html for v in ['sd-film','sd-showgraph','sd-scene'])
 b=scan(html)
 assert len(b.chapters)==15
 for h in scan(z.read('Start.html').decode()).links:
  path,_,frag=h.partition('#')
  assert path in z.namelist(),path
  if frag:assert frag in b.ids
 for href in b.links:
  if not href.startswith(('https://','#')):assert href in z.namelist(),href
  if '/main/class-notebooks/' in href:
   assert 'class-notebooks/'+href.split('/main/class-notebooks/')[1] in z.namelist()
 for n in z.namelist():
  if '/records/' in n:continue
  if n.endswith(('.wl','.nb')):
   src=z.read(n).decode()
   balanced(src)
   if n.endswith('.nb') and '/records/' not in n:
    assert 'Notebook[{' in src and 'Cell[BoxData[' in src and 'Default.nb' in src
   assert not re.search(r'(InitializationCell|NotebookEventActions|FrontEndExecute|RunProcess|URLRead|CloudPut|ExternalEvaluate|ToExpression|SystemOpen)',src)
 for a in json.loads(Path('src/records.json').read_text('utf8')):
  raw=z.read('class-notebooks/records/'+a['key']+'.nb').decode().replace(chr(13),'')
  expected=[v[2] for v in a['entries'] if v[0]=='code']
  assert raw.count('Evaluatable->False')==len(expected) and all(box in raw for box in expected)
  assert 'InitializationCell' not in raw
  main=z.read(next(n for n in z.namelist() if n.startswith('class-notebooks/%02d-' % a['ch']) and n.endswith('.nb'))).decode().replace(chr(13),'')
  assert all(box in main for box in expected) and 'CellGroupData' in main
 for k,n in [('08-life',7),('10-opinion',9)]:
  assert z.read('class-notebooks/'+k+'.nb').decode().count('"Program"')==n
 assert 'VignonFractal' in html and '0.49' in html and '0.51' in html
 assert html.count('class="seminar"')==15
 from html import escape
 records=json.loads(Path('src/records.json').read_text('utf8'))
 assert sum(t[0]=='code' for rec in records for t in rec['entries'])==83
 assert sum(t[0]=='text' for rec in records for t in rec['entries'])==22
 for rec in records:
  page=html.split('<article class="lesson"')[rec['ch']].split('</article>')[0]
  part=page.split('/records/'+rec['key']+'.nb"',1)[1].split('</details>')[0]
  for t in rec['entries']:
   part=part.split(escape(t[1]),1)[1]
 for key,items in json.loads(Path('src/handouts.json').read_text('utf8')).items():
  script=z.read('class-notebooks/records/'+key+'.wl').decode().replace(chr(13),'')
  for code in items:assert escape(code) in html and code in script
 print('All 83 inputs, 22 text cells and 16 workshop blocks accounted for.')
for path in [D/'MATH_199_Teaching_Kit.zip']:
 if path.exists():
  with zipfile.ZipFile(path) as z:assert z.testzip() is None and z.read(student.name)==student.read_bytes()
print('Reader, notebook structures, ZIP integrity and local links passed.')
if shutil.which('node'):
 with tempfile.TemporaryDirectory() as d:
  p=Path(d)/'run.cjs'
  p.write_text('\n'.join(Path(a).read_text('utf8') for a in ['src/models.js','src/figures.js','src/studio.js','checks.js']).replace('WEEK_TWO_TABLE',Path('src/classdata.json').read_text('utf8')),'utf8')
  subprocess.run(['node',str(p)],check=True)
else:print('Node not found. Numerical checks skipped.')
