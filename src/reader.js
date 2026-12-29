const book=document.querySelector('#sd199'),one=(q,p=book)=>p.querySelector(q),all=(q,p=book)=>Array.from(p.querySelectorAll(q));
const stack=all('.lesson'),home=one('#sd-home'),reader=one('#sd-reader');
const range=(key,title,value,min,max,step=1)=>({key,title,value,min,max,step});
const choice=(key,title,value,options)=>({key,title,value,options});
const toggle=(key,title,value)=>({key,title,value,toggle:true});
const seed=range('seed','Random seed',199,1,999),bridge=toggle('bridge','Keep the bridge',true),round=(n,k=12,start=0)=>range('t','Round',n,start,k);
const config={
 puzzle:[round(2,5)],
 traits:[choice('test','Condition',0,['O > 0.6','C ≥ 0.4','N ≥ 0.6','C ≥ 0.7, A ≥ 0.8, N ≤ 0.2']),range('n','People',15,1,2000),seed],
 rules:[choice('rule','Update',0,['Double and add 1','Halve','Quadratic','Rotate and shrink']),range('t','Steps',5,0,20)],
 feedback:[range('x','First state',.3,0,1,.05),range('u','First input',.6,0,1,.05),range('weight','Return weight',1,0,1,.05),range('t','Steps',12,2,50)],
 graph:[bridge,toggle('extra','Connect g to a',false)],
 news:[round(2,8),bridge,range('source','Starting person',1,1,8)],
 repeat:[range('prob','Chance per contact',.5,0,1,.05),round(5),range('n','Trials',200,20,500,20),seed,bridge],
 life:[choice('shape','Seed pattern',0,['R-pentomino','Block','Blinker','Glider']),range('t','Generation',0,0,80),toggle('extra','Also allow birth at 6',false)],
 birds:[range('n','Birds',50,10,500,10),toggle('area','Uniform by area',false),seed],
 opinion:[range('e','Tolerance ε',.15,0,1,.05),round(1)],
 cooperate:[choice('game','Network',0,['Seven · best including self','Eight · best neighbor']),round(1,25,1),range('cost7','Cost γ with benefit 8',2,1,7),range('cost8','Cost γ with benefit 5',3,1,4)],
 wealth:[range('t','Steps',10,0,100),toggle('equal','Equal shares of the pool',false),range('growth','Growth per step',.015,0,.03,.005),range('seed','Random seed',42,1,999)],
 score:[range('x','Reader position',.2,-1,1,.05),toggle('last','Last item wins ties',false)],
 exposure:[range('alpha','Response α',.25,0,1,.05),round(3,30)],
 society:[toggle('fix','Flag and recode education',false),seed]
};
function init(a) {
 if(a.dataset.loaded)return;
 const id=a.dataset.key,settings=config[id],form=one('.controls',a),chart=one('.chart',a),live=one('.reading',a),data=one('.raw',a);
 form.innerHTML=settings.map(c=>'<label class="'+(c.toggle?'switch':'param')+'">'+(c.toggle?'<input type="checkbox" name="'+c.key+'" '+(c.value?'checked':'')+'> '+c.title:'<span>'+c.title+'</span>'+(c.options?'<select name="'+c.key+'">'+c.options.map((s,i)=>'<option value="'+i+'">'+s+'</option>').join('')+'</select>':'<output aria-hidden="true"></output><input name="'+c.key+'" type="range" value="'+c.value+'" min="'+c.min+'" max="'+c.max+'" step="'+c.step+'">'))+'</label>').join('');
 let answer;
 const get=k=>one('[name="'+k+'"]',form);
 function draw(){
 let v={};for(const c of settings){const el=get(c.key);v[c.key]=c.toggle?el.checked:+el.value}
 if(id==='cooperate'){get('cost7').parentNode.hidden=!!v.game;get('cost8').parentNode.hidden=!v.game}
 if(id==='rules'){get('t').max=v.rule===3?5:v.rule===1?50:20;v.t=+get('t').value}
 for(const c of settings){let o=one('output',get(c.key).parentNode);if(o)o.textContent=v[c.key]}
 answer=render(id,v);
 chart.innerHTML=answer.graph;
 live.innerHTML='<strong>'+answer.head+'</strong><span>'+answer.desc+'</span>';
 data.innerHTML=answer.data;
 data.parentNode.hidden=!answer.data;
 one('.capture',a).onclick=()=>{
 const note=one('textarea',a);
 const text=settings.filter(c=>!get(c.key).parentNode.hidden).map(c=>c.title+' = '+(c.options?c.options[v[c.key]]:v[c.key])).join(', ')+'\n'+answer.head+'. '+answer.desc;
 note.value+=(note.value?'\n\n':'')+text+'\n';note.focus()
 };
 }
 form.oninput=draw;
 one('.reset',a).onclick=()=>{for(const c of settings){let el=get(c.key);if(c.key==='t')el.max=c.max;if(c.toggle)el.checked=c.value;else el.value=c.value}draw()};
 draw();a.dataset.loaded='true';
}
function front(){
 const t=+one('#sd-clock').value,b=one('#sd-bridge').checked,h=spread(t,b),z=h[t],f=z.filter(i=>!h[t-1]?.includes(i));
 one('#sd-map').innerHTML=nodes(newsPos,newsEdges.filter(e=>b||e[0]!==4),ids(8),z,f,'The informed set is '+z.join(', '),[4,5],true);
 one('#sd-tick').textContent=t;
 one('#sd-total').textContent=z.length+' / 8 informed';
 one('#sd-mapnote').textContent=!b&&t>2?'Without the bridge, the message stops at person 4.':t===0?'Person 1 has the news. Who hears it next?':t===2?'Two messengers reach 4. The count rises by one.':t===3?'The message crosses the bridge from 4 to 5.':t===5?'Everyone has heard it. Remove the bridge and compare.':'First arrivals this round include '+f.join(' and ')+'.';
}
one('#sd-clock').oninput=one('#sd-bridge').oninput=front;
one('#sd-startover').onclick=()=>{one('#sd-clock').value=0;one('#sd-bridge').checked=true;front()};front();
function route(focus=false){
 let key=location.hash.slice(1),current=stack.find(a=>a.id===key),section=one('#sd-index');
 home.hidden=!!current;reader.hidden=!current;
 for(const a of stack)a.hidden=a!==current;
 for(const a of all('.side a')){if(a.hash==='#'+key)a.setAttribute('aria-current','page');else a.removeAttribute('aria-current')}
 if(current)init(current);
 const destination=current?one('h1',current):key==='sd-index'?section:key==='sd-resources'?one('#sd-resources'):home;
 if(focus||key){destination.focus({preventScroll:true});destination.scrollIntoView({block:'start'})}
}
addEventListener('hashchange',()=>route(true));route();
function saveText(filename,s){
 const u=URL.createObjectURL(new Blob([s],{type:'text/plain;charset=utf-8'}));let a=document.createElement('a');a.href=u;a.download=filename;book.appendChild(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(u),1500);
}
for(const b of all('.copy'))b.onclick=async()=>{let code=one('code',b.parentNode).textContent;
 try{await navigator.clipboard.writeText(code);b.textContent='Copied';setTimeout(()=>b.textContent='Copy code',1700)}
 catch{let r=document.createRange();r.selectNodeContents(one('code',b.parentNode));getSelection().removeAllRanges();getSelection().addRange(r);b.textContent='Selected · use Copy'}};
for(const b of all('.save'))b.onclick=()=>{
 let entries=stack.map(a=>[one('h1',a).textContent,one('textarea',a).value]).filter(z=>z[1].trim()).map(z=>z.join('\n')).join('\n\n');
 if(!entries){one('.notice',b.parentNode).textContent='Write a note or capture a run first.';return}
 saveText('MATH-199-journal.txt','Math for Social Dynamics · Modeling journal\n\n'+entries);one('.notice',b.parentNode).textContent='Journal prepared for download.';
};
let wasOpen=[];
addEventListener('beforeprint',()=>{wasOpen=all('details').filter(d=>!d.open);wasOpen.forEach(d=>{if(!d.classList.contains('records'))d.open=true});stack.forEach(init)});
addEventListener('afterprint',()=>wasOpen.forEach(d=>d.open=false));
one('#sd-print').onclick=()=>window.print();
book.dataset.ready='true';
