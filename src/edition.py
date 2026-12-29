"""Pair the classroom record with the edited investigations."""
from pathlib import Path
from html import escape as e
from collections import Counter
import json,re
from .boxes import text
get=lambda s:Path('src/'+s).read_text('utf8')
records=json.loads(get('records.json'))
workshops=json.loads(get('handouts.json'))
panels={'life':['Define the simultaneous update','Center the seeds','Five validation checks','Population, area and edges','Snapshots and plots','Remove the center and compare','Optional file export'],'opinion':['Enter six shares','Validate the inputs','Make one update','Plot the trajectories','Measure spread, movement and bands','Compare five thresholds','Sweep 101 thresholds','Try 30 synthetic opinions','Optional file export']}
groups=['People & rules','Networks & patterns','Choices & societies']
def enrich(L):
 data={}
 for file in ['studies','studies2']:
  for raw in get(file+'.txt').strip().split('\n---\n'):
   rows=raw.splitlines()
   key=rows[0]; i=2; pages=[]; more=[]
   while i<len(rows) and not rows[i].startswith('>'):
    title,body=rows[i].split('|',1)
    pages.append((title,body));i+=1
   while i<len(rows):
    assert rows[i].startswith('>') and rows[i+2].startswith('=')
    more.append((rows[i][1:],rows[i+1],rows[i+2][1:]));i+=3
   data[key]=[rows[1].split('|'),pages,more]
 assert set(data)==set(x['k'] for x in L)
 for x in L:
  aim,pages,extra=data[x['k']]
  x.update(aim=aim,pages=pages,record=[a for a in records if a['ch']==x['i']])
  x['cells']+=extra
  if x['k']=='traits':
   printed=get('classdata.json').strip().replace('[','{').replace(']','}')
   x['cells'].append(('Reproduce the printed Week 2 table','Module[{p = '+printed+',flags},flags = Map[Function[r,First[r]>0.6],p];{MatrixForm[p],MatrixPlot[p,Mesh->True],Part[p,5],Pick[Range[15],flags,True],Count[flags,True]/Length[p]}]','The printed precision gives rows 1, 2, 8 and 14. Compare their fraction with a fresh draw.'))
  if x['k']=='life':
   x['try']='Check the block, blinker and glider. Make a prediction for the R seed and the same seed without its center. Use the paired view to compare population and enclosing area at the five classroom times.'
   x['task']='Mini Project 3 · Compare the original R and its four-cell variant at 0, 4, 20, 40 and 80. Capture the paired table. Use snapshots and a labeled metric plot to explain a global pattern. For a separate threshold experiment keep the initial seed fixed and allow births at 6 as well as 3.'
   x['note']='This workshop uses a finite board with a dead exterior. The population and extent use the entire board. The plots below the boards show the history so far. The alternative birth condition and the larger board are extensions.'
  if x['k']=='traits':x['try']='Begin with the saved Week 2 sample. Compare a running sample with a new table for each size up to 2,000. Change the test while keeping the five columns together.'
  if x['k']=='society':x['note']='The original nine lists are shown with their exact classroom labels in the experiment and in the source record. They are artificial categories. A marked education entry becomes unassigned in the optional consistency check. Neither the flag nor its repair was in the classroom generator.'
  if x['k']=='rules':x['try']='Try the six triangles, then the printout’s 201 triangles. Compare the trajectories starting just below and above 0.5. The initial value is included at step zero.'
def appendices(x):
 groups=[]
 def fold(rows):
  groups.append('Cell[CellGroupData[{\n'+',\n'.join(rows)+'\n},Closed]]')
 for a in x['record']:
  copies=[text('Classroom record / '+a['file'],'Section'),text('Original input boxes in reading order. These display cells preserve the exploratory work. Use the edited inputs above for evaluation.')]
  for t in a['entries']:
   copies.append(text(t[1]) if t[0]=='text' else 'Cell['+t[2]+', "DisplayFormula", Evaluatable->False]')
  fold(copies)
 if x['k'] in panels:
  k=x['k']
  copies=[text('Complete workshop / '+str(len(panels[k]))+' blocks','Section'),text('This reading copy preserves the original sequence. Copy each block into a new input cell and evaluate the blocks in order in a fresh notebook. You can also open records/'+k+'.wl. The last block is optional and writes files. Review filenames and choose a new folder before saving.')]
  for i,(label,code) in enumerate(zip(panels[k],workshops[k],strict=True)):
   copies.extend([text(str(i+1)+' / '+label,'Subsection'),text(code,'Program')])
  fold(copies)
 return groups
def record_files(L,N,out):
 files=[];guide=['# Seminar source record','','The nine classroom notebooks are preserved here in reading order as display copies. Each includes all substantive input boxes and instructional text, including exploratory calculations. Session identifiers, blank cells, window settings, cached output and evaluation history are omitted. Use the paired class notebook for the edited runnable examples. The ebook includes a readable transcription of each record.','','| Original | Chapter | Input cells | Text cells | Reader |','| --- | --- | ---: | ---: | --- |']
 for a in records:
  x=L[a['ch']-1]
  num=Counter(t[0] for t in a['entries'])
  cells=[text(a['title'],'Title'),text('Classroom record  /  MATH 199  /  Vignon S. Oussa','Subtitle'),text('Display copy. Read inputs in order. Some steps were exploratory. Use the accompanying class notebook for the edited calculations.')]
  for entry in a['entries']:
   if entry[0]=='text':cells.append(text(entry[1]))
   else:cells.append('Cell['+entry[2]+', "DisplayFormula", Evaluatable->False]')
  file=a['key']+'.nb'
  path=N/'records'/file;files.append(path)
  out(path,'(* Content-type: application/vnd.wolfram.mathematica *)\nNotebook[{\n'+',\n'.join(cells)+'\n},StyleDefinitions->"Default.nb"]\n')
  guide.append(f"| [{a['file']}]({file}) | {a['ch']} | {num['code']} | {num['text']} | [Study](../{x['stem']}.md) |")
 guide+=['','The simple-rules printout has additional material on pages 9 and 144–146. The working edition restores the 201 triangles, the parameter sweep, the cubic tipping point and the 100 rotations. Week 2 includes the 15 rows printed in that lesson.','','## Workshop source','','These scripts collect the code blocks from the teaching activities in their original order. Evaluate one block at a time in a fresh notebook. Optional exports are provided as comments to avoid accidental file writes. Use a new folder and check the output names before opting in.']
 for key in panels:
  path=N/'records'/(key+'.wl');files.append(path)
  txt=[]
  for i,(title,code) in enumerate(zip(panels[key],workshops[key],strict=True)):
   txt.append(f'(* {i+1}. {title} *)\n'+(code if i<len(panels[key])-1 else '(*\n'+code+'\n*)'))
  out(path,'\n\n'.join(txt)+'\n')
  guide.append(f"- [{key.title()} workshop]({key}.wl) · {len(txt)} blocks")
 path=N/'records'/'README.md';out(path,'\n'.join(guide)+'\n');files.append(path)
 return files
def menu(L,i,side=False):
 links=''.join(f'''<a href="#{a['id']}"><span class="count">{a['i']:02}</span><span>{e(a['title'])}</span></a>''' for a in L[i*5:i*5+5])
 title=f'<span class="tag">Part {i+1}</span>'
 head=f'<div class="plate" data-plate="{i}" aria-hidden="true"></div><div class="part-title">{title}<h3>{groups[i]}</h3></div>' if not side else f'<span class="tag">{i+1} &nbsp; {groups[i]}</span>'
 return '<section>'+head+links+'</section>'
def codebox(title,code,desc='',copy=True):
 button='<button class="copy ghost">Copy code</button>' if copy else ''
 return f'<div class="example">{button}<h3>{e(title)}</h3><pre><code>{e(code)}</code></pre><p>{e(desc)}</p></div>'
def original(x,raw):
 s=''
 for a in x['record']:
  cells='';n=0
  for ent in a['entries']:
   if ent[0]=='code':
    n+=1;cells+=codebox('Input '+str(n),ent[1],copy=False)
   else:cells+='<p class="record-prose">'+e(ent[1])+'</p>'
  s+=f'''<details class="record"><summary>{e(a['file'])} · {n} input{"s" if n!=1 else ""}</summary><p class="small">Reading copy of the class work, including intermediate attempts. Matrices and powers are written in linear form. Use the edited examples above for calculations.</p><a href="{raw}class-notebooks/records/{a['key']}.nb">Original input boxes · .nb ↓</a>{cells}</details>'''
 if x['k'] in panels:
  key=x['k']
  rows=''.join(codebox(str(i+1)+' · '+title,code,'Only run this block after choosing a safe destination. Existing files with the same names may be replaced.' if i==len(panels[key])-1 else '') for i,(title,code) in enumerate(zip(panels[key],workshops[key])))
  s+=f'''<details class="record"><summary>Complete workshop · {len(panels[key])} Wolfram blocks</summary><p>Use a fresh notebook and run the blocks in order. The file export is optional.</p><a href="{raw}class-notebooks/records/{key}.wl">Download workshop source ↓</a>{rows}</details>'''
 if x['k']=='rules':
  s+='<details class="record"><summary>Printed continuation · pages 9 and 144–146</summary><p>The PDF revises the six-drawing study. The 201 scaled copies include enlargement at negative indices. Try one pair first. Rendering all 1,010 pictures can take time.</p>'+codebox('The parameter table, with explicit rotation matrices','VignonFractal[x_, y_] := Graphics[Table[Triangle[Map[Function[p, x^(-k) RotationMatrix[k Pi/y].p], {{-1,1},{0,2},{1,1}}]], {k,-100,100}]]\nVignonFractal[1.2, 2]\nTable[VignonFractal[a, n], {a, 1, 2, 0.01}, {n, 1, 10}]')+codebox('The two starting values and the last rotation table','f[x_] := 3 x^2 - 2 x^3\nPlot[f[x], {x, -2, 2}]\nNestList[f, 0.49, 20]\nListLinePlot[NestList[f, 0.49, 20]]\nNestList[f, 0.51, 20]\nListLinePlot[NestList[f, 0.51, 20]]\nTable[MatrixForm[N[RotationMatrix[k].{1,1}]], {k, 1, 100}]')+'</details>'
 return s
def lesson(x,L,raw,repo,format_wl):
 i=x['i'];st=x['stem']
 back=('#'+L[i-2]['id'],L[i-2]['title']) if i>1 else ('#sd-index','Contents')
 nxt=('#'+L[i]['id'],L[i]['title']) if i<len(L) else ('#sd-resources','Course files')
 cells=''.join(codebox(title,format_wl(code),desc) for title,code,desc in x['cells'])
 study=''.join('<section class="passage"><h3>'+e(t)+'</h3><p>'+e(p)+'</p></section>' for t,p in x['pages'])
 origin=''
 for index,a in enumerate(x['record']):
  n=sum(t[0]=='code' for t in a['entries'])
  origin+=f'<button data-read="{index}">{e(a["file"])} · {n} input{"s" if n!=1 else ""} ↓</button>'
 if x['k']=='rules':origin+='<button data-read="1">Printed continuation ↓</button>'
 if x['k'] in panels:origin+=f'<button data-read="0">Workshop · {len(panels[x["k"]])} blocks ↓</button>'
 if i in [13,14]:origin='This chapter develops a new example from the syllabus assignment.'
 if origin:origin='<div class="sources199"><b>Source</b>'+origin+'</div>'
 targets=''.join('<li>'+e(a)+'</li>' for a in x['aim'])
 return f'''<article class="lesson" id="{x['id']}" data-key="{x['k']}" hidden>
<div class="chhead" tabindex="-1"><span class="kicker">Chapter {i:02} &nbsp; / &nbsp; {x['lab']}</span>
<h1>{e(x['title'])}</h1><p class="ask">{e(x['ask'])}</p>
<div class="anchors"><button data-jump=".lab">Experiment ↓</button><button data-jump=".seminar">Seminar notes ↓</button><button data-jump=".workbook">Notebooks ↓</button><button data-jump=".notes">Journal ↓</button></div>{origin}</div>
<div class="prose"><ul class="targets">{targets}</ul><p class="lead">{e(x['lead'])}</p><div class="equation">{e(x['formula'])}</div><p>{e(x['worked'])}</p></div>
<section class="lab" aria-label="Interactive experiment" tabindex="-1"><div class="row"><span class="kicker">Experiment {i:02}</span><button class="ghost reset">Reset</button></div>
<p class="instruction">{e(x['try'])}</p><div class="presets" aria-label="Experiment settings"></div><div class="controls"></div><div class="transport"></div>
<div class="runs"><div class="before" hidden></div><div class="now"><span class="run-id" hidden>Current run</span><div class="reading" role="status"></div><div class="chart"></div></div></div>
<div class="comparison" hidden></div><div class="actions labactions"><button class="pin">Pin this run</button><button class="ghost restore" hidden>Restore pinned</button><button class="ghost capture">Add to journal</button></div>
<details class="records"><summary>Inspect the numbers</summary><button class="ghost csv">Download data</button><div class="raw"></div></details></section>
<div class="prose"><p class="aside">{e(x['note'])}</p>
<section class="seminar" tabindex="-1"><span class="kicker">From the seminar</span><h2>Work through the model</h2>{study}</section>
<section class="challenge"><span class="kicker">Check your reasoning</span><h2>{e(x['check'])}</h2>
<div class="quiz"></div><div class="verdict" role="status"></div>
<details><summary>Give me a hint</summary><p>{e(x['hint'])}</p></details>
<details><summary>Read the explanation</summary><p>{e(x['answer'])}</p></details></section>
<section class="workbook" tabindex="-1"><span class="kicker">{e(x['source'])}</span><h2>Back to the notebook</h2><p>Open a copy in Mathematica or Wolfram Cloud. Press Shift+Enter to run one input. Compare the rules and the distributions across tools. Random draws can differ.</p>
<div class="actions"><a href="{raw}class-notebooks/starters/{st}.nb">Starter .nb ↓</a><a href="{raw}class-notebooks/{st}.nb">Class notebook .nb ↓</a><a href="{repo}/blob/main/class-notebooks/{st}.wl">Source .wl</a></div>
<details class="worked-code"><summary>Edited Wolfram examples · {len(x['cells'])} calculation{"s" if len(x['cells'])!=1 else ""}</summary>{cells}</details>{original(x,raw)}</section>
<section class="notes" tabindex="-1"><span class="kicker">Write it down</span><h2>Modeling journal</h2><p class="assignment">{e(x['task'])}</p><label>Prediction, evidence and revision<textarea autocomplete="off" placeholder="I expected …  I checked …  I would change …"></textarea></label>
<p class="small">Notes stay in this open tab. Download them before closing or reloading. Nothing is submitted.</p><div class="actions"><button class="save">Download all notes</button><span class="notice" role="status"></span></div></section></div>
<nav class="ends" aria-label="Chapter navigation"><a href="{back[0]}">← {e(back[1])}</a><a href="#sd-index">Contents</a><a href="{nxt[0]}">{e(nxt[1])} →</a></nav></article>'''
