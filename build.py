"""Rebuild the reader, class notebooks, and teaching bundles with Python 3.10+."""
from pathlib import Path
from html import escape as esc
import os,json,re,base64,zipfile
from src.boxes import text,wl_cell
os.chdir(Path(__file__).resolve().parent)
S=Path('src')
D=Path('delivery')
D.mkdir(exist_ok=True)
B=Path('book')
N=Path('class-notebooks')
site='https://vignonoussa.com/math-for-social-dynamics-ebook/'
repo='https://github.com/vigvig1982/math-199-social-dynamics'
raw=repo+'/raw/refs/heads/main/'
name='Math for Social Dynamics'
author='Vignon S. Oussa'
book='Math_for_Social_Dynamics.html'
read=lambda p:Path(p).read_text('utf8')
def out(p,s):
 p=Path(p)
 p.parent.mkdir(parents=True,exist_ok=True)
 p.write_text(s,encoding='utf8',newline='\n')
def b64(b):return base64.b64encode(b).decode('ascii')
L=[]
for f in ['lessons','second','final']:
 for record in read(S/(f+'.txt')).strip().split('\n---\n'):
  a=record.splitlines()
  key,title,lab,source=a[0].split('|')
  n=len(L)+1
  x={'i':n,'k':key,'title':title,'lab':lab,'source':source,'stem':f'{n:02}-{key}','id':'sd-'+key}
  x.update(dict(zip(['ask','lead','formula','worked','try','check','hint','answer','task','note'],a[1:11],strict=True)))
  assert all(a[j].startswith('>') and a[j+2].startswith('=') for j in range(11,len(a),3))
  x['cells']=[(a[j][1:],a[j+1],a[j+2][1:]) for j in range(11,len(a),3)]
  L.append(x)
assert len(L)==15 and len({x['k'] for x in L})==15
groups=['People & rules','Networks & patterns','Choices & societies']
prompts=[
 ('IDs received in two rounds','{Length[{1,2,3,4,4}],DeleteDuplicates[{1,2,3,4,4}]}','Add a record, then calculate reach as a fraction.'),
 ('Generate a single table','BlockRandom[SeedRandom[199];RandomReal[{0,1},{15,5}]]','Select column 1 with Part. Count values above 0.6.'),
 ('Start the orbit','NestList[Function[x,2*x+1],1,4]','Replace the function with halving. Start from 0.3.'),
 ('Compute one new state','Cos[0.3^2+0.6^2]','Apply the reading and return functions to the result.'),
 ('A row of the matrix','{0,0,1,0,1,1,0}','Which vertex is this? Confirm its degree with Total.'),
 ('The first wave','Union[{1},{2,3}]','Add the next neighborhoods with Union.'),
 ('Two contact attempts','BlockRandom[SeedRandom[199];Table[RandomReal[]<0.5,{2}]]','Change the seed and record the number of successes.'),
 ('Read a seed','MatrixForm[{{0,1,1},{1,1,0},{0,1,0}}]','Count the neighbors of the center and of the top left corner.'),
 ('One position','Module[{r = 0.25,a = Pi/3},{r*Cos[a],r*Sin[a]}]','Change r to the square root of 0.25. Where does the point move?'),
 ('One listener','Mean[{1/10,2/10}]','Build the list heard by the second listener.'),
 ('One income calculation','Module[{benefit = 8,cost = 2},benefit-cost]','Change the expression to the payoff against a defector.'),
 ('One payment','Min[0.025*80,2.5]','Subtract the payment from one balance and add it to another.'),
 ('A score','1-Abs[1/5-0]/2','Test the item at 2/5 and explain the tie.'),
 ('One reader','(1-1/4)*0.6+1/4*0.4','Choose a different response weight. Compare the first three rounds.'),
 ('Draw one person','BlockRandom[SeedRandom[199];Map[Function[n,RandomChoice[Range[n]]],{3,3,2,3,9,10,2,3,3}]]','Put the generator inside Table and count the first column.')]
def format_wl(s):
 # Break statements where the previous expression has already ended.
 parts=s.split(';')
 return ';\n  '.join(x.strip() for x in parts)
def notebook(x,starter):
 mode='Student investigation' if starter else 'Class notebook'
 cells=[text(x['title'],'Title'),text(f"MATH 199  /  {x['lab']}  /  {mode}",'Subtitle'),text(f"{author}  |  Bridgewater State University  |  {x['source']}"),text('Save a working copy. Use Shift+Enter in an input cell. Run each complete example in a fresh kernel. Change one setting and record what you expect first.'),text(x['ask'],'Section'),text(x['lead']),text(x['formula'],'Subsection'),text(x['try'])]
 if starter:
  title,code,follow=prompts[x['i']-1]
  cells.extend([text('My prediction and reason','Section'),text('Write here.'),text(title,'Subsection'),wl_cell(code),text(follow),text('My extension','Section'),text('Use a new input cell below. Keep the original example for comparison.'),wl_cell('{}'),text('Evidence','Section'),text('Describe your settings, a small calculation by hand, and a labeled result. Explain one change in words.')])
 else:
  cells.extend([text(x['worked']),text(x['note'])])
  for title,code,desc in x['cells']:
   cells.extend([text(title,'Section'),wl_cell(code),text(desc)])
  cells.extend([text('Check your reasoning','Section'),text(x['check']),text(x['hint']),text(x['answer'])])
 cells.extend([text('Modeling journal','Section'),text(x['task']),text('What did you revise and what remains uncertain?')])
 return '(* Content-type: application/vnd.wolfram.mathematica *)\nNotebook[{\n'+',\n'.join(cells)+'\n},StyleDefinitions->"Default.nb"]\n'
def reference(x):
 s=f"# {x['title']}\n\nMATH 199 · {x['lab']} · {x['source']} · {author}\n\n[Read and experiment]({site}#{x['id']}) · [Starter](starters/{x['stem']}.nb) · [Class notebook]({x['stem']}.nb) · [Wolfram source]({x['stem']}.wl)\n\n"
 s+=f"## {x['ask']}\n\n{x['lead']}\n\n**{x['formula']}**\n\n{x['worked']}\n\n{x['try']}\n\n{x['note']}\n\n"
 for title,code,desc in x['cells']:s+=f'## {title}\n\n~~~wolfram\n{format_wl(code)}\n~~~\n\n{desc}\n\n'
 return s+f"## Check\n\n{x['check']}\n\n<details><summary>Hint and explanation</summary>\n\n{x['hint']}\n\n{x['answer']}\n\n</details>\n\n## Modeling journal\n\n{x['task']}\n"
files=[]
for x in L:
 stem=x['stem']
 for dest,content in [('starters/'+stem+'.nb',notebook(x,True)),(stem+'.nb',notebook(x,False)),(stem+'.wl','\n\n'.join('(* '+title+' *)\n'+format_wl(code) for title,code,desc in x['cells'])+'\n'),(stem+'.md',reference(x))]:
  path=N/dest
  out(path,content); files.append(path)
indexrows='\n'.join(f"| {x['i']:02} | {x['lab']} | [{x['title']}]({x['stem']}.md) | [Starter](starters/{x['stem']}.nb) · [Class]({x['stem']}.nb) · [Code]({x['stem']}.wl) |" for x in L)
out(N/'README.md',f'''# MATH 199 class notebooks

Fifteen edited investigations from **{name}** by {author}. [Open the interactive book]({site}). Start with a prediction in a starter, work through the model and check the corresponding class notebook. Each source file contains independent expressions. Evaluate them individually to see each output. Keep the random seed outside any repetition loop.

| Week | Activity | Read | Download |
| --- | --- | --- | --- |
{indexrows}

[Where the material came from](../COURSE-MAP.md) · [Rebuild and reuse](../README.md)
''')
files.append(N/'README.md')
def menu(i,side=False):
 links=''.join(f'''<a href="#{a['id']}"><span class="count">{a['i']:02}</span>{esc(a['title'])}</a>''' for a in L[i*5:i*5+5])
 head=f'<span class="tag">Part {i+1}</span>'+(f'<h3>{groups[i]}</h3>' if not side else '')
 return '<section>'+head+links+'</section>'
def lesson(x):
 i=x['i']
 back=('#'+L[i-2]['id'],L[i-2]['title']) if i>1 else ('#sd-index','Contents')
 nxt=('#'+L[i]['id'],L[i]['title']) if i<len(L) else ('#sd-resources','Course files')
 cells=''.join(f'<div class="example"><button class="copy ghost">Copy code</button><h3>{esc(title)}</h3><pre><code>{esc(format_wl(code))}</code></pre><p>{esc(desc)}</p></div>' for title,code,desc in x['cells'])
 st=x['stem'];source=esc(x['source'])
 return f'''<article class="lesson" id="{x['id']}" data-key="{x['k']}" hidden>
<div class="tags"><span class="tag">Chapter {i:02} / {x['lab']}</span><span class="small">{source}</span></div>
<h1 tabindex="-1">{esc(x['title'])}</h1>
<p class="ask">{esc(x['ask'])}</p><p>{esc(x['lead'])}</p>
<div class="equation">{esc(x['formula'])}</div><p>{esc(x['worked'])}</p>
<section class="lab" aria-label="Interactive experiment"><div class="row"><span class="tag">Experiment {i:02}</span><button class="ghost reset">Reset</button></div>
<p>{esc(x['try'])}</p><div class="controls"></div><div class="reading" role="status"></div><div class="chart"></div>
<details class="records"><summary>Inspect the numbers</summary><div class="raw"></div></details><div class="actions"><button class="capture">Add this run to my journal</button></div></section>
<p>{esc(x['note'])}</p>
<section class="challenge"><span class="tag">Check your reasoning</span><h2>{esc(x['check'])}</h2>
<details><summary>Give me a hint</summary><p>{esc(x['hint'])}</p></details>
<details><summary>Read the explanation</summary><p>{esc(x['answer'])}</p></details></section>
<h2>Back to the notebook</h2><p class="small">Open a copy in Mathematica or Wolfram Cloud. Press Shift+Enter to run one cell. Random draws can differ between the book and Wolfram.</p>
<div class="actions"><a href="{raw}class-notebooks/starters/{st}.nb">Starter .nb ↓</a><a href="{raw}class-notebooks/{st}.nb">Class notebook .nb ↓</a><a href="{repo}/blob/main/class-notebooks/{st}.wl">Source .wl</a></div>
<details style="margin-top:18px"><summary>Read the Wolfram Language examples</summary>{cells}</details>
<section class="notes"><h2>Modeling journal</h2><p class="assignment">{esc(x['task'])}</p><label class="small">My prediction, evidence and revision<textarea autocomplete="off" placeholder="I expected …  I checked …  I would change …"></textarea></label>
<p class="small">Notes stay in this open tab. Download them before closing or reloading. The reader does not submit work.</p>
<div class="actions"><button class="save ghost">Download all notes</button><span class="notice" role="status"></span></div></section>
<nav class="ends" aria-label="Chapter navigation"><a href="{back[0]}">← {esc(back[1])}</a><a href="#sd-index">Contents</a><a href="{nxt[0]}">{esc(nxt[1])} →</a></nav></article>'''
css=read(S/'book.css')
for code,stem in [('SANS','source-sans'),('SERIF','newsreader')]:
 css=css.replace('DATA_'+code,'data:font/woff2;base64,'+b64(Path('assets/'+stem+'.woff2').read_bytes()))
js="(()=>{'use strict';\n"+'\n'.join(read(S/(f+'.js')) for f in ['models','figures','reader'])+'\n})();'
frame=read(S/'frame.html').replace('PARTS_MENU',''.join(menu(i) for i in range(3))).replace('SIDE_MENU',''.join(menu(i,True) for i in range(3))).replace('CHAPTERS_HERE',''.join(map(lesson,L))).replace('REPO_URL',repo)
def document(head,body):
 return '<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><title>'+esc(head)+'</title><style>'+css+'</style></head><body>'+body+'</body></html>'
out(B/book,document(name+' · MATH 199',frame+'<script>'+js+'</script>'))
# Encode the fixed, locally built script to protect its syntax from typographic filtering in WordPress.
loader='(function(){var el=document.createElement("script");el.textContent=new TextDecoder().decode(Uint8Array.from(atob("'+b64(js.encode())+'"),function(c){return c.charCodeAt(0)}));document.body.appendChild(el)})();'
out(B/'wordpress.html','<!-- wp:html -->\n<style>'+css+'</style>\n'+frame+'<script>'+loader+'</script>\n<!-- /wp:html -->')

from src.packages import package
package(L,files,document,out,book)
