const book=document.querySelector('#sd199'),one=(q,p=book)=>p.querySelector(q),all=(q,p=book)=>Array.from(p.querySelectorAll(q));
const stack=all('.lesson'),home=one('#sd-home'),reader=one('#sd-reader');
const range=(key,title,value,min,max,step=1)=>({key,title,value,min,max,step});
const choice=(key,title,value,options)=>({key,title,value,options});
const toggle=(key,title,value)=>({key,title,value,toggle:true});
const seed=range('seed','Random seed',199,1,999),bridge=toggle('bridge','Keep the bridge',true),round=(n,k=12,start=0)=>range('t','Round',n,start,k);
const config={
 puzzle:[round(2,5)],
 traits:[choice('sample','Population',0,['Week 2 printout','Running sample','Fresh at each size']),choice('test','Condition',0,['O > 0.6','C ≥ 0.4','N ≥ 0.6','C ≥ 0.7, A ≥ 0.8, N ≤ 0.2']),range('n','People',15,1,2000),seed],
 rules:[choice('rule','Update',0,['Double and add 1','Halve','Quadratic','Rotate and shrink','VignonFractal','Cubic tipping point','Angle substitution','Rotate a vector','Turn a triangle','Mandelbrot explorer']),range('t','Steps',5,0,20),range('factor','Scale divisor a',1.2,1,2,.01),range('turn','Turn divisor n',2,1,10),range('angle','Angle in degrees',90,0,360),range('re','Real part',-1,-2,1,.01),range('im','Imaginary part',0,-1.25,1.25,.01)],
 feedback:[range('x','First state',.3,0,1,.05),range('u','First input',.6,0,1,.05),range('weight','Return weight',1,0,1,.05),range('t','Steps',12,2,50)],
 graph:[choice("graph","Graph model",0,["Two triangles","One choice each","Independent pairs"]),choice("size","People",0,["20","700"]),range("chance","Edge probability",.1,0,1,.01),seed,bridge,toggle('extra','Connect g to a',false)],
 news:[toggle("large","300-person version",false),seed,round(2,8),bridge,range('source','Starting person',1,1,8)],
 repeat:[range('prob','Chance per contact',.5,0,1,.05),round(5),range('n','Trials',200,20,500,20),seed,bridge],
 life:[choice('shape','Seed pattern',0,['R-pentomino','Block','Blinker','Glider','R without center','Paired R seeds','Empty board']),range('t','Generation',0,0,80),toggle('larger','121 × 121 board',false),toggle('extra','Also allow birth at 6',false)],
 birds:[range('n','Birds',50,1,500,1),toggle('area','Uniform by area',false),seed],
 opinion:[choice('view','Investigation',0,['Six listeners','Disappearing bridge','Shifted mean','Threshold sweep','Weighted pair','Thirty opinions','Two incoming links']),seed,range('w1','Link from 0.4',1,0,5),range('w2','Link from 0.8',3,0,5),range('e','Tolerance ε',.15,0,1,.01),round(1,40),range('self','Self-weight',.75,0,1,.05)],
 cooperate:[choice('game','Network',0,['Seven · best including self','Eight · best neighbor']),round(1,25,1),range('cost7','Cost γ with benefit 8',2,1,7),range('cost8','Cost γ with benefit 5',3,1,4),toggle('improve','Only copy a higher score',false),toggle('allStarts','Classify all 128 starts',false)],
 wealth:[range('t','Steps',0,0,100),toggle('equal','Equal shares of the pool',false),range('growth','Growth per step',.015,0,.03,.005),range('seed','Random seed',42,1,999),range('person','Inspect agent',1,1,100)],
 score:[range('x','Reader position',.2,-1,1,.05),toggle('last','Last item wins ties',false)],
 exposure:[range('alpha','Response α',.25,0,1,.05),round(3,30)],
 society:[range('person','Inspect person',1,1,100),toggle('fix','Flag and recode education',false),seed]
};
const presets={
 puzzle:[['Source only',{t:0}],['Two messengers',{t:2}],['Full log',{t:5}]],
 traits:[['Class sample',{sample:0}],['200 fresh tables',{sample:2,n:200}],['2,000 rows',{sample:1,n:2000}],['Joint test',{sample:1,n:2000,test:3}]],
 rules:[['Prime test',{rule:0,t:20}],['Six triangles',{rule:3,t:5}],['VignonFractal',{rule:4}],['Tipping point',{rule:5,t:20}],['Mandelbrot',{rule:9,t:35}]],
 feedback:[['Fixed input',{weight:0}],['Half return',{weight:.5}],['Class rule',{weight:1}]],
 graph:[['Remove c–d',{bridge:false}],['Join g',{extra:true}],['20 vertices',{graph:1}],['700 vertices',{graph:1,size:1}],['Random pairs',{graph:2}]],
 news:[['Arrival times',{t:5}],['Break the bridge',{bridge:false,t:5}],['300 people',{large:true,t:12}]],
 repeat:[['No contact succeeds',{prob:0}],['20 trials',{n:20}],['500 trials',{n:500}],['Certain success',{prob:1}]],
 life:[['Empty board',{shape:6,t:1}],['Block',{shape:1,t:1}],['Blinker',{shape:2,t:1}],['Glider',{shape:3,t:4}],['Remove the center',{shape:4}],['Paired seeds',{shape:5,t:20}],['At generation 80',{shape:5,t:80}]],
 birds:[['One point',{n:1}],['Forty points',{n:40}],['Class drawing',{n:50}],['Uniform area',{n:50,area:true}]],
 opinion:[['Six listeners',{t:20}],['Wider tolerance',{e:.45,t:20}],['Lost bridge',{view:1,e:.4,t:1}],['101 thresholds',{view:3}],['Weighted pair',{view:4}],['Thirty opinions',{view:5,e:.2,t:40}],['Two incoming links',{view:6,self:.2,t:1}]],
 cooperate:[['Seven players',{game:0}],['128 starts',{allStarts:true}],['Eight agents',{game:1}],['Strict improvement',{game:1,improve:true}]],
 wealth:[['Initial graph',{t:0}],['Class rule',{t:100}],['Equal shares',{equal:true,t:100}],['No growth',{growth:0,t:100}]],
 score:[['First wins',{x:.2}],['Last wins',{x:.2,last:true}],['Hand check',{x:-.5}]],
 exposure:[['No change',{alpha:0}],['Third round',{t:3}],['Twelve rounds',{t:12}],['Full response',{alpha:1,t:12}]],
 society:[['Original rules',{}],['Check the rows',{fix:true}],['Second draw',{seed:200}]]
};
const questions=[
 [1,'Yes, if messages repeat','No, if each person counts once','Only in a small group'],
 [2,'0.7','0.12','0.012'],[1,'Yes, all coordinates return','No, only its orientation returns','Yes, because the center is fixed'],
 [0,'The new state squared is in [0, 1]','Every input is zero','Cosine is always positive'],
 [2,'It adds one edge','It changes the degree sum','It changes the denominator'],
 [0,'One','Two','Three'],[1,'3/4','7/16','1/4'],[2,'The count always increases','The same cells must survive','Different shapes can have equal counts'],
 [1,'12.5 and 25','25 and 12.5','25 and 25'],[0,'Everyone moves to 0.5','The first row is fixed','Two groups remain'],
 [2,'Defectors cannot earn points','The payoff table is random','Only neighbors can be copied'],[1,'80 and 100','80.2 and 99.8','82 and 98'],
 [0,'No, the score measures position only','Yes, when the reader is neutral','Yes, because 1 is the maximum'],
 [1,'Yes, with the center policy','No, each update is a weighted mean','Yes, once α exceeds 0.5'],[2,'1/27 of a row','Exactly four rows','About 3.70 rows']
];
let timer,stopButton;
function stop(){clearInterval(timer);timer=null;if(stopButton){stopButton.textContent=stopButton.dataset.start;stopButton.setAttribute('aria-pressed','false');stopButton.setAttribute('aria-label',stopButton.dataset.playlabel);stopButton=null}}
function play(b,el,draw,delay){
 if(timer&&stopButton===b){stop();return}
 stop();stopButton=b;b.dataset.start=b.textContent;b.dataset.playlabel=b.getAttribute('aria-label')||b.textContent;b.textContent='Ⅱ';b.setAttribute('aria-label','Pause');b.setAttribute('aria-pressed','true');
 if(+el.value>=+el.max){el.value=el.min;draw()}
 timer=setInterval(()=>{el.stepUp();draw();if(+el.value>=+el.max)stop()},delay)
}
function init(a){
 if(a.dataset.loaded)return;
 const id=a.dataset.key,settings=config[id],form=one('.controls',a),chart=one('.chart',a),live=one('.reading',a),data=one('.raw',a),get=k=>one('[name="'+k+'"]',form);
 form.innerHTML=add(settings,c=>'<label class="'+(c.toggle?'switch':'param')+'">'+(c.toggle?'<input type="checkbox" name="'+c.key+'" '+(c.value?'checked':'')+'> '+c.title:'<span>'+c.title+'</span>'+(c.options?'<select name="'+c.key+'">'+add(c.options,(s,i)=>'<option value="'+i+'">'+s+'</option>')+'</select>':'<output aria-hidden="true"></output><input name="'+c.key+'" type="range" value="'+c.value+'" min="'+c.min+'" max="'+c.max+'" step="'+c.step+'">'))+'</label>');
 let answer,v,baseline=null;
 const hide=(k,off)=>{get(k).parentNode.hidden=off},active=c=>!get(c.key).parentNode.hidden;
 const desc=(c,vals)=>c.title+' = '+(c.options?c.options[vals[c.key]]:c.toggle?(vals[c.key]?'on':'off'):vals[c.key]);
 const display=()=>settings.filter(active).map(c=>desc(c,v)).join(' · ');
 const transport=one('.transport',a);
 if(get('t')){
  transport.innerHTML='<button aria-label="Previous step">−</button><button class="go" aria-label="Play steps" aria-pressed="false">▶ Play</button><button aria-label="Next step">+</button><span></span>';
  const [prev,go,next]=all('button',transport);
  go.onclick=()=>play(go,get('t'),draw,+get('t').max>30?220:770);
  prev.onclick=()=>{stop();get('t').stepDown();draw()};next.onclick=()=>{stop();get('t').stepUp();draw()};
 }
 function constrain(){
  for(let c of settings)get(c.key).parentNode.hidden=false;
  if(id==='traits'){hide('n',!v.sample);hide('seed',!v.sample);if(!v.sample)v.n=15}
  if(id==='cooperate'){hide('cost7',!!v.game);hide('cost8',!v.game);hide('improve',!v.game);hide('allStarts',!!v.game);hide('t',!v.game&&v.allStarts)}
  if(id==='rules'){
   const el=get('t');el.max=[20,50,20,5,20,20,20,100,20,100][v.rule];el.min=[6,9].includes(v.rule)?1:0;v.t=+el.value;
   for(let k of ['turn','factor'])hide(k,v.rule!==4);
   for(let k of ['re','im'])hide(k,v.rule!==9);
   hide('angle',v.rule!==8);hide('t',[4,8].includes(v.rule))
  }
  if(id==='graph'){hide('size',v.graph!==1);hide('seed',!v.graph);hide('chance',v.graph!==2);hide('bridge',!!v.graph);hide('extra',!!v.graph)}
  if(id==='news'){hide('seed',!v.large);hide('bridge',v.large);hide('source',v.large);get('t').max=v.large?60:8;v.t=+get('t').value}
  if(id==='opinion'){hide('e',[3,4,6].includes(v.view));hide('t',v.view===3);hide('self',![4,6].includes(v.view));hide('seed',v.view!==5);hide('w1',v.view!==6);hide('w2',v.view!==6)}
  transport.hidden=!get('t')||get('t').parentNode.hidden;
  if(!transport.hidden){one('span',transport).textContent=get('t').value+' / '+get('t').max;transport.firstElementChild.disabled=+get('t').value===+get('t').min;transport.children[2].disabled=+get('t').value===+get('t').max}
 }
 function draw(){
  v={};for(const c of settings){let el=get(c.key);v[c.key]=c.toggle?el.checked:+el.value}
  constrain();
  for(const c of settings){let el=get(c.key),o=one('output',el.parentNode);if(o){o.textContent=v[c.key];el.style.setProperty('--filled',100*(+el.value- +el.min)/(+el.max- +el.min)+'%')}}
  answer=render(id,v);chart.innerHTML=answer.graph;paintC(one('canvas',chart),v);
  live.innerHTML='<strong>'+answer.head+'</strong><span>'+answer.desc+'</span>';
  data.innerHTML=answer.data;data.parentNode.hidden=!answer.data;
  let before=one('.before',a),compare=one('.comparison',a);
  before.hidden=compare.hidden=one('.restore',a).hidden=one('.now .run-id',a).hidden=!baseline;
  one('.runs',a).classList.toggle('duo',!!baseline);
  one('.pin',a).textContent=baseline?'Unpin run':'Pin this run';
  if(baseline){
   const diff=settings.filter(c=>active(c)&&baseline.settings[c.key]!==v[c.key]).map(c=>desc(c,v)).join(' · ');
   compare.textContent=diff?'Current changes · '+diff:'Change a setting to compare the two runs.';
  }
 }
 function loadRun(p){
  stop();for(let c of settings){
   const el=get(c.key);if(c.key==='t'){el.max=id==='news'||id==='rules'?100:c.max;el.min=c.min}
   if(c.toggle)el.checked=p[c.key]??c.value;else el.value=p[c.key]??c.value
  }draw();
 }
 form.oninput=ev=>{
  stop();const name=ev.target.name;
  if(id==='opinion'&&name==='view'){get('e').value=[.15,.4,.25,.15,.15,.2,.15][+get('view').value];get('t').value=+get('view').value===5?40:1;get('self').value=+get('view').value===6?.2:.75}
  if(id==='rules'&&name==='rule'){get('t').max=100;get('t').value=[5,50,20,5,5,20,20,1,1,35][+get('rule').value]}
  draw()
 };
 one('.presets',a).innerHTML=add(presets[id],([s])=>'<button class="chip">'+s+'</button>');
 all('.chip',a).forEach((b,i)=>b.onclick=()=>loadRun(presets[id][i][1]));
 one('.reset',a).onclick=()=>{baseline=null;loadRun({})};
 one('.pin',a).onclick=()=>{
  stop();if(baseline)baseline=null;
  else{
   baseline={settings:{...v},desc:display(),answer};
   const before=one('.before',a);before.innerHTML='<span class="run-id">Pinned run</span><div class="reading"><strong>'+answer.head+'</strong><span>'+answer.desc+'</span></div><div class="chart">'+answer.graph+'</div><p class="small"></p>';
   paintC(one('canvas',before),v);one('p.small',before).textContent=baseline.desc;
  }draw();
 };
 one('.restore',a).onclick=()=>{if(baseline)loadRun(baseline.settings)};
 one('.capture',a).onclick=()=>{
  stop();const note=one('textarea',a);
  let s=display()+'\n'+answer.head+'. '+answer.desc;
  if(baseline)s='Pinned · '+baseline.desc+'\n'+baseline.answer.head+'. '+baseline.answer.desc+'\nCurrent · '+s;
  note.value+=(note.value?'\n\n':'')+s+'\n';note.focus();note.scrollIntoView({block:'center'})
 };
 one('.csv',a).onclick=()=>{
  const s=all('table',data).map(tb=>all('tr',tb).map(tr=>Array.from(tr.cells,c=>'"'+c.textContent.replace(/"/g,'""')+'"').join(',')).join('\r\n')).join('\r\n\r\n');saveText('MATH-199-'+id+'.csv','\uFEFF'+s,'text/csv')
 };
 const [answerId,...opts]=questions[stack.indexOf(a)];
 one('.quiz',a).innerHTML=add(opts,(s,i)=>'<button class="choice" aria-pressed="false"><b>'+'ABC'[i]+'</b>'+s+'</button>');
 all('.choice',a).forEach((b,i)=>b.onclick=()=>{
  all('.choice',a).forEach(q=>{q.setAttribute('aria-pressed',String(q===b));q.classList.remove('valid','retry')});
  let ok=i===answerId;
  b.classList.add(ok?'valid':'retry');
  one('.verdict',a).textContent=ok?'Correct. Compare your reasoning with the explanation.':'Try another answer. '+one('.challenge details p',a).textContent;
 });
 for(let b of all('[data-read]',a))b.onclick=()=>{let el=all('.record',a)[+b.dataset.read];el.open=true;one('summary',el).focus({preventScroll:true});el.scrollIntoView({block:'start'})};
 for(let b of all('[data-jump]',a))b.onclick=()=>{let el=one(b.dataset.jump,a);el.focus({preventScroll:true});el.scrollIntoView({block:'start'})};
 loadRun({});a.dataset.loaded='true';
}
/* AUTUMN_CONTROLS */
all('.plate').forEach(el=>el.innerHTML=partArt(+el.dataset.plate));
function front(){
 showGraph(true);
 const t=+one('#sd-clock').value,b=one('#sd-bridge').checked,h=spread(t,b),z=h[t],f=z.filter(i=>!h[t-1]?.includes(i));
 one('#sd-map').innerHTML=starGraph(t,b);one('#sd-tick').textContent=t;one('#sd-total').textContent=z.length+' / 8 informed';
 one('#sd-mapnote').textContent=!b&&t>2?'Without the bridge, the message stops at person 4.':t===0?'Person 1 has the news. Who hears it next?':t===2?'Two messengers reach 4. The count rises by one.':t===3?'The news crosses from 4 to 5.':t===5?'Everyone has heard it. Remove the bridge and compare.':'First arrivals this round include '+f.join(' and ')+'.';
 one('#sd-clock').style.setProperty('--filled',t*20+'%')
}
one('#sd-clock').oninput=one('#sd-bridge').oninput=()=>{stop();front()};
one('#sd-startover').onclick=()=>{stop();one('#sd-clock').value=0;one('#sd-bridge').checked=true;front()};
one('#sd-play').onclick=()=>{showGraph(true);play(one('#sd-play'),one('#sd-clock'),front,1400)};front();
const finder=one('#sd-finder'),query=one('#sd-query');
const searchDocs=stack.map(a=>[a.id,one('h1',a).textContent,a.textContent.replace(/\s+/g,' ')]);
function search(){
 const queryText=query.value.trim().toLowerCase(),rows=one('#sd-results');rows.replaceChildren();
 searchDocs.forEach(([id,title,text],i)=>{
  const j=text.toLowerCase().indexOf(queryText);if(j<0)return;
  const a=document.createElement('a');a.href='#'+id;
  const strong=document.createElement('strong');strong.textContent=String(i+1).padStart(2,'0')+'   '+title;
  const small=document.createElement('span');small.textContent=queryText?'…'+text.slice(Math.max(0,j-33),j+97)+'…':one('.ask',stack[i]).textContent;
  a.append(strong,small);a.onclick=()=>{finder.close();if(location.hash===a.hash)route(true)};rows.appendChild(a)
 });
 one('#sd-hits').textContent=rows.children.length?rows.children.length+' matching chapter'+(rows.children.length===1?'':'s'):'No matches. Try a shorter term.';
}
one('#sd-search').onclick=()=>{stop();finder.showModal();query.value='';search();query.focus()};
query.oninput=search;one('#sd-close').onclick=()=>finder.close();
one('#sd-type').onclick=()=>{const state=book.classList.toggle('bigger');one('#sd-type').setAttribute('aria-pressed',String(state));one('#sd-type').setAttribute('aria-label',state?'Restore reading size':'Increase reading size')};
let currentLesson=null;
function route(focus=false){
 stop();const key=location.hash.slice(1),current=stack.find(a=>a.id===key);
 currentLesson=current;home.hidden=!!current;reader.hidden=!current;syncFilm();book.classList.toggle('inside',!!current);
 for(const a of stack)a.hidden=a!==current;
 for(const a of all('.side a')){if(a.hash==='#'+key)a.setAttribute('aria-current','page');else a.removeAttribute('aria-current')}
 if(current){init(current);const nav=one('.side'),here=one('[aria-current]',nav);if(here)nav.scrollTop=Math.max(0,here.offsetTop-nav.clientHeight*.4)}
 const destination=current?one('.chhead',current):key==='sd-index'?one('#sd-index'):key==='sd-resources'?one('#sd-resources'):home;
 if(focus||key){destination.focus({preventScroll:true});if(current||destination===home)book.scrollIntoView({block:'start'});else destination.scrollIntoView({block:'start'})}
 meter()
}
function meter(){
 const s=currentLesson?Math.max(0,Math.min(1,(innerHeight-currentLesson.getBoundingClientRect().top)/currentLesson.offsetHeight)):0;
 one('.meter').style.transform='scaleX('+s+')'
}
addEventListener('scroll',meter,{passive:true});addEventListener('hashchange',()=>route(true));route();
document.addEventListener('visibilitychange',()=>{if(document.hidden)stop()});
function saveText(filename,s,kind='text/plain'){
 const u=URL.createObjectURL(new Blob([s],{type:kind+';charset=utf-8'}));let a=document.createElement('a');a.href=u;a.download=filename;book.appendChild(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(u),1400);
}
for(const b of all('.copy'))b.onclick=async()=>{let code=one('code',b.parentNode).textContent;
 try{await navigator.clipboard.writeText(code);b.textContent='Copied';setTimeout(()=>b.textContent='Copy code',1800)}
 catch{let r=document.createRange();r.selectNodeContents(one('code',b.parentNode));getSelection().removeAllRanges();getSelection().addRange(r);b.textContent='Selected · use Copy'}};
for(const b of all('.save'))b.onclick=()=>{
 let entries=stack.map(a=>[one('h1',a).textContent,one('textarea',a).value]).filter(z=>z[1].trim()).map(z=>z.join('\n')).join('\n\n');
 if(!entries){one('.notice',b.parentNode).textContent='Write a note or capture a run first.';return}
 saveText('MATH-199-journal.txt','Math for Social Dynamics · Modeling journal\n\n'+entries);one('.notice',b.parentNode).textContent='Journal prepared for download.';
};
addEventListener('beforeprint',()=>{stop();river.pause();stack.forEach(init)});addEventListener('afterprint',syncFilm);
one('#sd-print').onclick=()=>window.print();book.dataset.ready='true';
