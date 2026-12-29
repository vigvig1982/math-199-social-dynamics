// Additional investigations from the notebooks, printouts and classroom labs.
const classRows=WEEK_TWO_TABLE;
function traitSample(v){
 const sample=traits(v.n,v.test,v.seed);
 if(v.sample===1)return sample;
 const p=v.sample===0?classRows:sample.p;
 let k=0,h=p.map((r,i)=>{if(sample.check(r))k++;return k/(i+1)});
 if(v.sample===2){
  const r=stream(v.seed);h=[];
  for(let n=1;n<=v.n;n++){
   k=0;
   for(let i=0;i<n;i++){
    const a=r(),b=r(),c=r(),d=r(),f=r();
    if(n===v.n)p[i]=[a,b,c,d,f];
    if(v.test===0?a>.6:v.test===1?b>=.4:v.test===2?f>=.6:b>=.7&&d>=.8&&f<=.2)k++;
   }
   h.push(k/n)
  }
 }
 return {p,k,target:sample.target,history:h,check:sample.check}
}
function traitChart(p,check,v){
 let a=p.slice(0,15),s=label(50,24,'First '+a.length+' rows',ink,'start',19);
 let size=18;
 a.forEach((r,i)=>{let x=40+(i>7?295:0),y=70+23*(i%8);s+=label(x+14,y+15,i+1,ink,'end',16);
 if(i%8===0)s+=add([...'OCEAN'],(n,j)=>label(x+49+36*j,58,n));
 s+=add(r,(z,j)=>rect(x+31+36*j,y,34,size,'hsl(174 42% '+(94-71*z)+'%)'));
 if(check(r))s+=label(x+228,y+16,'✓',clay,'middle',21)
 });
 return svg(s,'Darker cells show larger scores. A tick marks a qualifying row.',268)+'<p class="legend">Darker cells indicate higher values. A check marks a qualifying person. Inspect the numbers for the full table.</p>';
}
function trialStats(f){
 const n=sum(f),p=f.flatMap((c,i)=>Array(c).fill(i+1));
 return 'Median '+((p[Math.floor((n-1)/2)]+p[Math.floor(n/2)])/2)+' · range '+p[0]+'–'+p.at(-1)+'. ';
}
const catLabels=['Financial','Ethnic','Political','Religious','Age','Gender code','Marital','Occupation','Education'];
const categories=[['Working class','Middle class','Upperclass'],['Minority','Mixed','Majority'],['Left','Right'],['Muslim','Christian','Atheist'],['0–10','11–20','21–30','31–40','41–50','51–60','61–70','71–80','>80'],ids(10).map(String),['Married','Not Married'],['Part time','Full time','Unemployed'],['HS','College','Graduate']];
function categoryChart(a,v){
 const row=a.data[v.person-1];
 return bars(a.counts,['Working','Middle','Upper'],'Rows','Financial group')+table(['Field','Individual '+v.person,'Classroom choices'],categories.map((r,i)=>[catLabels[i],r[row[i]-1]||'Unassigned',r.join(' · ')]));
}
function family(v){
 const p=[[-1,1],[0,2],[1,1]],rotate=(a,t,z=1)=>a.map(([x,y])=>[z*(x*Math.cos(t)-y*Math.sin(t)),z*(x*Math.sin(t)+y*Math.cos(t))]);
 const poly=(a,c,o)=>'<polygon points="'+a.map(([x,y])=>(310+84*x)+','+(196-84*y)).join(' ')+'" fill="'+c+'" fill-opacity="'+o+'" stroke="'+c+'" stroke-width="1.1"/>';
 let g=line(115,196,505,196)+line(310,9,310,383);
 if(v.rule===4){
  let rows=[];
  for(let k=-100;k<=100;k++){
   const z=v.factor**(-k),q=rotate(p,k*Math.PI/v.turn,z/v.factor**100);
   g+=poly(q,colors[(k+102)%6],.24);
   rows.push([k,dec(k/v.turn,3)+'π',dec(z,6)])
  }
  return recap('201 triangles · '+v.turn*2+' turns per full cycle','Scale a = '+v.factor+' and angle step π/'+v.turn+'. Fitted to the largest triangle. Very small copies overlap at this resolution.',svg(g,'Triangle family with 201 scaled and rotated copies',390),table(['k','Angle','Scale'],rows));
 }
 if(v.rule===8){
  let q=rotate(p,v.angle*Math.PI/180);
  return recap('Turn through '+v.angle+'°','Original in teal, image in rust. Track the top point at ('+q[1].map(z=>dec(z)).join(', ')+').',svg(g+poly(p,pine,.26)+poly(q,clay,.45),'Original and rotated triangles',390),table(['Vertex','x′','y′'],q.map((r,i)=>[i+1,...r.map(z=>dec(z,6))])));
 }
 const pts=series(v.t+1,k=>rotate([[1,1]],k)[0]);
 g+=dot(310,196,84*Math.sqrt(2),'none',pine)+add(pts,([x,y])=>dot(310+84*x,196-84*y,3,pine));
 let [x,y]=pts.at(-1);g+=line(310,196,310+84*x,196-84*y,clay,3)+dot(310+84*x,196-84*y,7,clay);
 return recap('k = '+v.t+' radians','Current vector ('+dec(x,6)+', '+dec(y,6)+'). The square of its length is '+dec(x*x+y*y)+'.',svg(g,'Rotated vectors end on a circle of radius square root of two',390),table(['k','x','y','Length'],pts.map(([x,y],i)=>[i,dec(x,6),dec(y,6),dec(Math.hypot(x,y),6)])));
}
function prime199(x){
 if(x<2||!Number.isInteger(x))return false;
 for(let i=2;i*i<=x;i++)if(x%i===0)return false;
 return true
}
function curve199(fn,a,b,name){
 const xx=series(501,i=>a+(b-a)*i/500),yy=xx.map(fn),low=Math.min(...yy),hi=Math.max(...yy);
 const sx=x=>69+(x-a)*513/(b-a),sy=y=>187-(y-low)*146/(hi-low);
 let s=label(16,20,name,ink,'start',18)+line(sx(0),41,sx(0),187,ink)+line(69,sy(0),582,sy(0),ink);
 for(let i=0;i<=4;i++){let x=a+(b-a)*i/4;s+=label(sx(x),211,dec(x,3))}
 for(let y of [low,hi])s+=label(57,sy(y)+4,dec(y,2),ink,'end');
 return svg(s+'<polyline points="'+add(xx,(x,i)=>sx(x)+','+sy(yy[i])+' ')+'" stroke="'+pine+'" stroke-width="3" fill="none"/>',name+' on '+dec(a)+' to '+dec(b),223)
}
function tip(x){return x*x*(3-2*x)}
const conf=(v,e)=>v.map(x=>{let m=v.filter(y=>Math.abs(x-y)<=e+1e-12);return sum(m)/m.length});
const width=x=>Math.max(...x)-Math.min(...x);
function bandInfo(e){
 const a=opinions(e,21),x=a[20],next=a[21],w=width(x),d=Math.max(...x.map((z,i)=>Math.abs(z-next[i]))),tol=1e-8;
 const n=1+x.slice(1).filter((z,i)=>z-x[i]>tol).length;
 return [dec(e),dec(w,6),dec(d,6),n,w<=tol?'Consensus':d<=tol?'Stationary groups':'Still changing']
}
function opinionSummary(){return '<p class="legend">Same six people · 20 updates · tolerance 10⁻⁸</p>'+table(['ε','Spread','Next change','Bands','Status'],[0,.15,.25,.45,1].map(bandInfo))}
function confidence(v){
 if(v.view===5){
 const r=stream(v.seed),a=series(30,()=>Math.floor(r()*1001)/1000),h=seq(a,v.t,x=>conf(x,v.e)),z=h.at(-1),sorted=z.slice().sort((x,y)=>x-y),bands=1+sorted.slice(1).filter((x,i)=>x-sorted[i]>1e-8).length;
 const d=Math.max(...conf(z,v.e).map((p,i)=>Math.abs(p-z[i])));
 return recap(bands+' bands · spread '+dec(width(z),6),'Round '+v.t+'. Largest next change '+dec(d,6)+'. The sample uses thousandths, with a separate browser random generator. Keep the seed fixed to compare thresholds.',plot(a.map((_,i)=>h.map(row=>row[i])),'Opinion','Round',0,1),table(['Round',...ids(30)],h.map((row,i)=>[i,...row.map(x=>dec(x,7))])))
 }
 if(v.view===6){
 const w=v.w1+v.w2,m=w?(.4*v.w1+.8*v.w2)/w:null,h=seq(.2,v.t,x=>w?v.self*x+(1-v.self)*m:x);
 return recap('Listener at '+dec(h.at(-1),6),w?'The two incoming opinions stay at 0.4 and 0.8. Their weighted mean is '+dec(m,6)+'.':'Both weights are zero. The listener keeps the initial value.',plot([h,h.map(()=>.4),h.map(()=>.8)],'Opinion','Round',0,1),table(['Round','Listener','From 0.4','From 0.8'],h.map((x,i)=>[i,dec(x,7),v.w1,v.w2])))
 }
 if(v.view===3){
 let rows=series(101,i=>bandInfo(i/100));
 return recap('101 thresholds · 20 updates','Each point uses the original six shares. The horizontal axis counts hundredths of ε. The table includes a check for further movement.',plot([rows.map(a=>+a[1])],'Final spread','100 × ε',0,1),table(['ε','Spread','Next change','Bands','Status'],rows))
 }
 const a=v.view===1?[0,0,.3,.6,1]:v.view===2?[.1,.2,.4]:[.1,.9],h=seq(a,v.t,x=>v.view===4?x.map((y,i)=>v.self*y+(1-v.self)*x[1-i]):conf(x,v.e)),last=h.at(-1);
 return recap('Spread '+dec(width(last))+' · mean '+dec(sum(last)/last.length,5),'Round '+v.t+' positions are '+last.map(z=>dec(z,5)).join(', ')+'.',plot(a.map((_,i)=>h.map(r=>r[i])),'Opinion','Round',0,1),table(['Round',...ids(a.length)],h.map((r,i)=>[i,...r.map(z=>dec(z,6))])));
}
function lifePicture(a,tag,span,center){
 const u=265/span,ox=310-(center[0]+.5)*u,oy=165-(center[1]+.5)*u;
 let g=label(310,22,tag,ink,'middle',21);
 for(let j=0;j<=span;j++){g+=line(177.5+u*j,32.5,177.5+u*j,297.5,'#d3ddd6',.8)+line(177.5,32.5+u*j,442.5,32.5+u*j,'#d3ddd6',.8)}
 g+=add(a.xy,([i,j])=>rect(ox+u*i+.32,oy+u*j+.32,u-.64,u-.64,pine));
 return g
}
const boardCache=new Map();
function boardAt(kind,k,extra,size){
 const key=[kind,k,extra,size].join('.');
 if(!boardCache.has(key))boardCache.set(key,life(kind,k,extra,size));
 return boardCache.get(key)
}
function lifeStudy(v){
 let size=v.larger?121:81,half=(size-1)/2,pair=v.shape===5,k=pair?0:v.shape===6?5:v.shape,t=v.t;
 const run=(x,j)=>boardAt(x,j,v.extra,size),a=run(k,t),b=run(4,t);
 let fields=pair?[a,b]:[a],span=pair?13:Math.max(13,2*Math.max(...[a.x0,a.x1,a.y0,a.y1].map(z=>Math.abs(z-half)))+5);
 if(pair)span=Math.max(span,2*Math.max(...fields.flatMap(f=>[f.x0,f.x1,f.y0,f.y1]).map(z=>Math.abs(z-half)))+3);
 let g=pair?'<g transform="translate(-151,5)">'+lifePicture(a,'Original · '+a.xy.length,span,[half,half])+'</g><g transform="translate(151,5)">'+lifePicture(b,'Center removed · '+b.xy.length,span,[half,half])+'</g>':lifePicture(a,'Generation '+t,span,[half,half]);
 const pic=svg(g,'Generation '+t+' live cell positions',318,620);
 const counts=fields.map(f=>f.xy.length).join(' / '),areas=fields.map(f=>f.area).join(' / ');
 const tab=table(['t','N','A',...(pair?['Changed N','Changed A']:[]),'Edge yet'],[...new Set([0,4,20,40,80,t])].sort((a,b)=>a-b).map(j=>{
 const z=run(k,j),y=pair?run(4,j):null;return [j,z.xy.length,z.area,...(pair?[y.xy.length,y.area]:[]),z.touched||y?.touched?'Yes':'No']}));
 const snapshots=pair?'<details class="snapshots"><summary>Compare snapshots at 0, 20 and 80</summary>'+[0,20,80].map(j=>{
 const left=run(0,j),right=run(4,j),width=Math.max(13,2*Math.max(...[left,right].flatMap(f=>[f.x0,f.x1,f.y0,f.y1]).map(z=>Math.abs(z-half)))+3);
 return '<p class="legend">Generation '+j+' · '+width+' × '+width+' window</p>'+svg('<g transform="translate(-151,5)">'+lifePicture(left,'Original · '+left.xy.length,width,[half,half])+'</g><g transform="translate(151,5)">'+lifePicture(right,'Center removed · '+right.xy.length,width,[half,half])+'</g>','Paired seed comparison, generation '+j,318,620)
 }).join('')+'</details>':'';
 return recap(counts+' alive · area '+areas,size+' × '+size+', generation '+t+'. '+(fields.some(f=>f.touched)?'An edge was reached. Compare a larger board.':'No edge contact yet.')+(pair?' Solid tracks the original. Dashed tracks the center removed.':''),pic+plot(fields.map(f=>f.history),'Live cells N','Generation',0)+plot(fields.map(f=>f.areas),'Box area A','Generation',0)+snapshots,tab)
}
function graphRun(n,seed,q,allowSelf=false){
 const rand=stream(seed),adj=series(n,()=>new Set());let edges=[];
 const connect=(a,b)=>{if(a===b||adj[a].has(b))return;adj[a].add(b);adj[b].add(a);edges.push([a,b])};
 if(q===null)for(let i=0;i<n;i++){let j=Math.floor(rand()*(n-Number(!allowSelf)));connect(i,j+Number(!allowSelf&&j>=i))}
 else for(let i=0;i<n;i++)for(let j=i+1;j<n;j++)if(rand()<q)connect(i,j);
 let group=Array(n).fill(-1),level=Array(n).fill(0),parts=[];
 for(let i=0;i<n;i++)if(group[i]===-1){
 const b=[i];group[i]=parts.length;
 for(let j=0;j<b.length;j++)for(let z of adj[b[j]])if(group[z]===-1){group[z]=group[i];level[z]=level[b[j]]+1;b.push(z)}
 parts.push(b)
 }
 return {parts,adj,edges,level,group}
}
function randomScene(v,news){
 let n=news?300:v.graph===2?20:v.size===1?700:20,q=v.graph===2?v.chance:null;
 const a=graphRun(n,v.seed,q,news),loc=Array(n);
 let idx=0;for(let g of a.parts)for(let z of g){const t=idx++*2.39996,d=Math.sqrt(idx/n);loc[z]=[310+287*d*Math.cos(t),171+143*d*Math.sin(t)]}
 let active=i=>a.group[i]===0&&a.level[i]<=v.t;
 let g=add(a.edges,([i,j])=>line(...loc[i],...loc[j],n>30?'#b4cfc7':'#7b9f9b',n>30?.65:1.6));
 g+=add(loc,([x,y],i)=>dot(x,y,n>30?2.7:12,news?(active(i)?clay:'#96b0ac'):colors[a.group[i]%6])+(n>30?'':label(x,y+5,i+1,'#fff','middle',14)));
 const info=news?a.parts[0].filter(active).length+' of 300 informed':a.edges.length+' unique edges · '+a.parts.length+' components';
 let rows=news?table(['Round','Reach'],series(Math.max(...a.parts[0].map(i=>a.level[i]))+1,j=>[j,a.parts[0].filter(i=>a.level[i]<=j).length])):table(['Drawing','Seed','Edges','Components','Isolated'],series(20,j=>{let z=graphRun(n,v.seed+j,q);return [j+1,v.seed+j,z.edges.length,z.parts.length,z.adj.filter(s=>s.size===0).length]}));
 return recap(info,news?'Person 1 can ultimately reach '+a.parts[0].length+' people including themselves. Highlighted points are informed.':'The drawing uses the displayed seed. Inspect the numbers for 20 drawings using consecutive seeds. '+(q===null?'Each person chose another. Mutual choices merge.':'Expected edges '+dec(q*190)+'.'),svg(g,info,345)+(news?plot([series(v.t+1,j=>a.parts[0].filter(i=>a.level[i]<=j).length)],'People reached','Round',0,a.parts[0].length):''),rows);
}
function census(cost){
 let rows=series(128,n=>{
 let s=series(7,i=>(n>>i)&1),origin=s.join(''),first=new Map(),j=0;
 while(!first.has(s.join(''))){first.set(s.join(''),j++);s=cooperate(false,cost,1,s).next}
 let m=first.get(s.join(''));return [origin,m,j-m,j-m===1?sum(s):'Cycle',s.join(''),sum(cooperate(false,cost,5,Array.from(origin,Number)).s)]
 });
 let barsBy=series(8,i=>rows.filter(a=>a[3]===i).length),cyc=128-sum(barsBy);
 return recap((128-cyc)+' reach fixed profiles','Of 128 starting profiles, '+cyc+' enter longer cycles. Here 1 denotes cooperation. Preperiod counts updates before the first recurring state.',bars(barsBy,series(8,i=>i),'Starting profiles','Cooperators in the fixed profile'),table(['Initial state','Preperiod','Period','Final C','First repeated','Round 5 C'],rows))
}
let lastEconomy;
function wealthScene(v){
 const key=[v.equal,v.growth,v.seed].join('/');
 if(lastEconomy?.key!==key){
  const e=economy(100,v.equal,v.growth,v.seed),r=stream(v.seed);
  let pos=series(100,i=>[50+500*r(),24+300*r()]);
  for(let k=0;k<99;k++){
   let f=pos.map(([x,y])=>[(310-x)*.022,(185-y)*.027]);
   function pull(i,j,a){for(let m=0;m<2;m++){let h=(pos[j][m]-pos[i][m])*a;f[i][m]+=h;f[j][m]-=h}}
   for(let i=0;i<100;i++)for(let j=i+1;j<100;j++){let dx=pos[i][0]-pos[j][0],dy=pos[i][1]-pos[j][1];pull(i,j,-52/(dx*dx+dy*dy+1))}
   for(let [i,j] of e.edges)pull(i,j,.032);
   pos.forEach((p,i)=>f[i].forEach((q,j)=>p[j]+=Math.max(-7,Math.min(7,q))*(1-k/110)))
  }
  for(let j of [0,1]){let b=pos.map(p=>p[j]),lo=Math.min(...b),hi=Math.max(...b);pos.forEach(p=>p[j]=19+(p[j]-lo)/(hi-lo)*(j?320:582))}
  lastEconomy={e,key,pos,max:Math.max(...e.history.map(s=>s.ordered[99]))}
 }
 const {e,pos,max}=lastEconomy,a=e.history[v.t],who=v.person-1,scale=(1+v.growth)**v.t;
 const col=['#cb5544','#3274ba','#188254'],names=['Worker','Middle','Owner'];
 let g=add(e.edges,([i,j])=>line(...pos[i],...pos[j],i===who||j===who?clay:'#b5c7c0',i===who||j===who?2:1));
 g+=add(pos,([x,y],i)=>{let r=2+13*(Math.sqrt(a.balances[i]+10)-Math.sqrt(10))/(Math.sqrt(max+10)-Math.sqrt(10)),k=a.roles[i];return dot(x,y,r,col[k],ink,.75)+(k?dot(x,y,r*(k===1?.22:.28),k===1?'white':'#ffd659'):'')});
 g+=dot(...pos[who],17,'none',ink,2);
 const hist=e.history.slice(0,v.t+1),b=[0,0,0,0,0,0];a.ordered.forEach(x=>b[Math.min(5,Math.floor(x/100))]++);
 const legend='<div class="legend">'+a.counts.map((z,i)=>'<span style="border-left:6px solid '+col[i]+'">'+names[i]+' '+z+'</span>').join('')+'</div>';
 return recap('Top ten hold '+pct(a.share),'At step '+v.t+', total '+dec(a.total,2)+'. Cutoffs '+dec(115*scale,2)+' and '+dec(230*scale,2)+'. Agent '+v.person+' is in the '+names[a.roles[who]].toLowerCase()+' group with '+dec(a.balances[who],2)+' units.',svg(g,'One hundred agents with roles and resources. Ring marks the selected agent.',365)+legend+bars(b,['0','100','200','300','400','500+'],'Agents','Balance · bin lower bound')+plot([hist.map(h=>h.share)],'Share held by top ten','Step',0,1),table(['Step','Total','Top ten','Median','Floor added','Worker','Middle','Owner'],hist.map((h,i)=>[i,dec(h.total,2),pct(h.share),dec((h.ordered[49]+h.ordered[50])/2,2),i?dec(Math.max(0,h.total-(1+v.growth)*hist[i-1].total),5):0,...h.counts])))
}
function studio(id,v){
 if(id==='rules'){
  if([4,7,8].includes(v.rule))return family(v);
  if(v.rule===5){
   const a=[.49,.50,.51].map(x=>seq(x,v.t,tip));
   return recap('Two sides of 0.5','The three starts are 0.49, 0.50 and 0.51. The middle value is fixed. Rounding near an endpoint can make further movement invisible.',curve199(tip,-2,2,'f(x) = 3x² − 2x³')+plot(a,'State','Step',0,1),table(['k','From 0.49','From 0.5','From 0.51'],a[0].map((_,k)=>[k,...a.map(b=>dec(b[k],7))])))
  }
  if(v.rule===6){let a=seq(7.2,v.t,x=>Math.sin(2*Math.PI*x)**2);return recap('g iterated from 7.2','The table includes the starting value. The trace begins with the first returned value. Floating-point orbits can differ across systems.',curve199(x=>Math.sin(2*Math.PI*x)**2,0,2*Math.PI,'g(t) = sin²(2πt)')+plot([a.slice(1)],'Return value','Iteration',0,1,1),table(['k','Value'],a.map((x,i)=>[i,dec(x,10)])))}
  if(v.rule===9)return mandel(v);
 }
 if(id==='graph'&&v.graph!==0)return randomScene(v,false);
 if(id==='news'&&v.large)return randomScene(v,true);
 if(id==='life')return lifeStudy(v);
 if(id==='opinion'&&v.view!==0)return confidence(v);
 if(id==='cooperate'&&!v.game&&v.allStarts)return census(v.cost7);
 if(id==='wealth')return wealthScene(v)
}
function mandel(v){
 let x=0,y=0,rows=[[0,0,0]],escape=0;
 for(let j=1;j<=v.t;j++){[x,y]=[x*x-y*y+v.re,2*x*y+v.im];rows.push([j,dec(x,6),dec(y,6)]);if(x*x+y*y>4){escape=j;break}}
 return recap(escape?'Escapes by step '+escape:'No escape through step '+v.t,'Each pixel follows z² + c from 0. Dark points have not escaped within the limit. The ring marks c = '+v.re+(v.im<0?' − ':' + ')+Math.abs(v.im)+'i. A finite test can leave membership open.','<canvas width="600" height="500" class="fractal" aria-label="Parameter plane with the selected complex parameter"></canvas><p class="legend">Real part −2 to 1 · Imaginary part −1.25 to 1.25</p>',table(['Step','Real','Imaginary'],rows))
}
function paintC(c,v){
 if(!c)return;
 const ctx=c.getContext('2d'),img=ctx.createImageData(600,500);
 for(let j=0;j<500;j++)for(let i=0;i<600;i++){
 const a=i/200-2,b=1.25-j/200;let x=0,y=0,k=0;
 while(k<v.t&&x*x+y*y<=4){const u=x*x-y*y+a;y=2*x*y+b;x=u;k++}
 const s=Math.min(1,k/(v.t*.5)),p=(j*600+i)*4;
 img.data.set(x*x+y*y<=4?[15,51,60,255]:[245-189*s,209-74*s,139-17*s,255],p)
 }
 ctx.putImageData(img,0,0);ctx.beginPath();ctx.arc((v.re+2)*200,(1.25-v.im)*200,8,0,2*Math.PI);ctx.lineWidth=5;ctx.strokeStyle='#11262f';ctx.stroke();ctx.lineWidth=2.5;ctx.strokeStyle='#fff';ctx.stroke();
}
