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
 for ext,count in [('.nb',30),('.wl',15)]:assert len([n for n in z.namelist() if n.endswith(ext)])==count
 html=z.read('Math_for_Social_Dynamics.html').decode()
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
  if n.endswith(('.wl','.nb')):
   src=z.read(n).decode()
   balanced(src)
   if n.endswith('.nb'):
    assert 'Notebook[{' in src and 'Cell[BoxData[' in src and 'Default.nb' in src
   assert not re.search(r'(InitializationCell|NotebookEventActions|FrontEndExecute|RunProcess|URLRead|CloudPut|ExternalEvaluate|ToExpression|SystemOpen)',src)
for path in [D/'MATH_199_Teaching_Kit.zip']:
 if path.exists():
  with zipfile.ZipFile(path) as z:assert z.testzip() is None and z.read(student.name)==student.read_bytes()
print('Reader, notebook structures, ZIP integrity and local links passed.')
if shutil.which('node'):
 with tempfile.TemporaryDirectory() as d:
  p=Path(d)/'run.cjs'
  p.write_text('\n'.join(Path(a).read_text('utf8') for a in ['src/models.js','checks.js']),'utf8')
  subprocess.run(['node',str(p)],check=True)
else:print('Node not found. Numerical checks skipped.')
