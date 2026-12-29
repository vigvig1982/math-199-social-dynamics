const pine='#096a65',clay='#b33d20',ink='#173639',ochre='#926127';
const colors=[pine,clay,'#46549c','#956515','#994477','#17658a'];
const dec=(x,n=3)=>String(Number(x.toFixed(n))),pct=x=>dec(100*x,2)+'%';
const svg=(body,desc,h=254,w=620)=>'<svg class="art" viewBox="0 0 '+w+' '+h+'" role="img" aria-label="'+desc+'">'+body+'</svg>';
const line=(x,y,u,v,c='#bccdc7',width=1,d='')=>'<line x1="'+x+'" y1="'+y+'" x2="'+u+'" y2="'+v+'" stroke="'+c+'" stroke-width="'+width+'" stroke-dasharray="'+d+'"/>';
const dot=(x,y,r,c,stroke='none',sw=2)=>'<circle cx="'+x+'" cy="'+y+'" r="'+r+'" fill="'+c+'" stroke="'+stroke+'" stroke-width="'+sw+'"/>';
const label=(x,y,s,c=ink,anchor='middle',size=16)=>'<text x="'+x+'" y="'+y+'" text-anchor="'+anchor+'" font-size="'+size+'" fill="'+c+'">'+s+'</text>';
const rect=(x,y,w,h,c)=>'<rect x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'" fill="'+c+'"/>';
const table=(cols,rows)=>'<div class="scrolltable" tabindex="0" role="region" aria-label="'+cols[0]+' table"><table><thead><tr>'+cols.map(c=>'<th scope="col">'+c+'</th>').join('')+'</tr></thead><tbody>'+rows.map(row=>'<tr>'+row.map((a,i)=>i===0?'<th scope="row">'+a+'</th>':'<td>'+a+'</td>').join('')+'</tr>').join('')+'</tbody></table></div>';
const add=(arr,what)=>arr.map(what).join('');
function nodes(pos,edges,names,on,em,desc,bridge,cover=false){
 let g='';
 if(cover){
 g=series(12,i=>'<ellipse cx="145" cy="120" rx="'+(50+i*13)+'" ry="'+(32+i*11)+'" transform="rotate(-32 145 120)" fill="none" stroke="#78b3aa" stroke-width=".8" opacity=".35"/>').join('');
 g+=series(10,i=>'<ellipse cx="490" cy="149" rx="'+(53+i*13)+'" ry="'+(28+i*12)+'" transform="rotate(31 490 149)" fill="none" stroke="#c8c2a7" opacity=".24"/>').join('');
 }
 for(const [a,b] of edges){
 const crossing=bridge&&bridge[0]===a&&bridge[1]===b;
 g+=line(...pos[a-1],...pos[b-1],crossing?(cover?'#ffb484':clay):cover?'#8bbdb5':'#78a49f',crossing?4:2.6,crossing?'9 5':'');
 }
 pos.forEach(([x,y],i)=>{
 const active=on.includes(i+1),isNew=em.includes(i+1);
 const fill=active?(cover?'#f4ecce':pine):(cover?'#19484a':'#fffdf7'),txt=active?(cover?ink:'#fff'):(cover?'#e6f8ef':ink);
 if(isNew)g+=dot(x,y,30,'none',cover?'#ffaf80':clay,3);
 g+=dot(x,y,22,fill,active?fill:cover?'#9fbfb8':pine,2.6)+label(x,y+7,names[i],txt,'middle',20);
 });
 return svg(g,desc,257);
}
function plot(lines,yname,xname,low,high,x0=0){
 const all=lines.flat(),lo=low??Math.min(...all),hi=high??Math.max(...all),top=hi===lo?lo+1:hi;
 const n=lines[0].length,x=i=>79+517*i/Math.max(1,n-1),y=z=>197-151*(z-lo)/(top-lo);
 let g=label(10,19,yname,ink,'start')+label(594,246,xname,ink,'end');
 for(let j=0;j<=2;j++){
 let z=lo+(top-lo)*j/2,fmt=Math.abs(z)>99999?z.toExponential(1):dec(z,3);
 g+=line(79,y(z),596,y(z))+label(70,y(z)+6,fmt,ink,'end',15)
 }
 for(const i of new Set([0,Math.floor((n-1)/2),n-1]))g+=label(x(i),219,i+x0);
 lines.forEach((arr,j)=>{
 const c=colors[j%6];
 g+='<polyline points="'+add(arr,(z,i)=>x(i)+','+y(z)+' ')+'" stroke="'+c+'" stroke-width="2.7" stroke-linejoin="round" fill="none" '+(j%2?'stroke-dasharray="7 4"':'')+'/>';
 if(n<32)g+=add(arr,(z,i)=>dot(x(i),y(z),3.6,c));
 });
 return svg(g,yname+' by '+xname+'. Final values '+lines.map(a=>dec(a.at(-1))).join(', '));
}
function bars(values,names,yname,xname){
 let top=Math.max(...values,1),d=556/values.length,g=label(14,20,yname,ink,'start')+line(32,188,595,188)+label(310,244,xname);
 values.forEach((a,i)=>{let x=33+i*d,h=a/top*133;
 g+=rect(x+.14*d,188-h,.72*d,h,i%2?'#347e79':pine)+label(x+d/2,181-h,dec(a,2))+label(x+d/2,212,names[i])});
 return svg(g,yname+' by '+xname+'. '+values.map((v,i)=>names[i]+' = '+dec(v,2)).join(', '));
}
const ids=n=>series(n,i=>i+1), letters='abcdefg'.split('');
const recap=(head,desc,graph,data='')=>({head,desc,graph,data});
function render(id,v){
 const {t,seed,bridge}=v;
 if(id==='puzzle'||id==='news'){
 const isLog=id==='puzzle',links=isLog||bridge,src=isLog?1:v.source;
 const h=spread(t,links,src),a=h[t],fresh=a.filter(i=>!h[t-1]?.includes(i)),messages=logEntries.slice(0,t+1).flat();
 return recap(a.length+' of 8 informed · '+pct(a.length/8),isLog?'The log reads '+messages.join(' → ')+'. Repeated IDs count once.':'K('+t+') = {'+a.join(', ')+'}. '+(fresh.length?'New arrivals include '+fresh.join(', ')+'.':'No new recipients. The set is stable.'),nodes(newsPos,newsEdges.filter(e=>links||e[0]!==4),ids(8),a,fresh,'Informed people '+a.join(', '),[4,5]),table(['Round','First informed','Total'],h.map((s,j)=>[j,s.filter(z=>!h[j-1]?.includes(z)).join(', ')||'—',s.length])));
 }
 if(id==='traits'){
 const {p,k,history,target,check}=traits(v.n,v.test,seed);
 return recap(k+' of '+v.n+' qualify · '+pct(k/v.n),'Expected share '+pct(target)+'. Solid line shows the running share. The dashed line marks the model probability. The first five rows are rounded after testing.',plot([history,history.map(()=>target)],'Proportion','Rows included',0,1,1),table(['ID','O','C','E','A','N','Meets rule'],p.slice(0,5).map((a,i)=>[i+1,...a.map(z=>dec(z,2)),check(a)?'Yes':'No'])));
 }
 if(id==='rules'){
 let h=orbit(v.rule,t);
 if(v.rule===3){
 let g=line(120,148,500,148)+line(310,8,310,287);
 h.forEach((a,i)=>{g+='<polygon points="'+add(a,([x,y])=>(310+63*x)+','+(148-63*y)+' ')+'" fill="'+colors[i%6]+'" fill-opacity=".28" stroke="'+colors[i%6]+'" stroke-width="2"/>'});
 return recap((t+1)+' triangles','At k = '+t+', the top vertex of the original triangle has moved to ('+h[t][1].map(z=>dec(z)).join(', ')+'). Each step rotates counterclockwise.',svg(g,'Triangle orbit around the origin',295));
 }
 return recap('x('+t+') = '+dec(h[t],7),'Step 0 is the initial value. '+(v.rule===0?'The first composite after the starting value occurs at step 3.':'The numbers below are rounded for display.'),plot([h],'State','Step',0,v.rule===2?1:undefined),table(['Step','State'],h.map((x,j)=>[j,dec(x,9)])));
 }
 if(id==='feedback'){
 let a=feedback(v.x,v.u,v.weight,t);
 return recap('State '+dec(a[t][0],5),'Solid shows the state. Dashed shows the input. The measurement first appears after one update.',plot([a.map(z=>z[0]),a.map(z=>z[2])],'Value','Step',-1,1.2),table(['Step','State x','Reading y','Input u'],a.map((z,i)=>[i,...z.map(s=>s===null?'—':dec(s,5))])));
 }
 if(id==='graph'){
 const a=adjacency(bridge,v.extra),pos=[[50,172],[136,43],[208,172],[355,172],[426,43],[508,172],[569,52]];
 return recap(a.edges.length+' edges · '+a.components+' component'+(a.components===1?'':'s'),'The degrees are '+a.degree.join(', ')+'. The row totals add to '+sum(a.degree)+'.',nodes(pos,a.edges,letters,[3,4],[],'Two triangles and vertex g. Degrees '+a.degree.join(', '),[3,4]),table(['Vertex',...letters,'Degree'],a.matrix.map((r,i)=>[letters[i],...r,a.degree[i]])));
 }
 if(id==='repeat'){
 const a=repeat(t,bridge,v.prob,v.n,seed);
 return recap('Mean reach '+dec(a.mean)+' of 8',a.freq[7]+' of '+v.n+' trials reached everyone by round '+t+'. Each column counts runs ending at that size.',bars(a.freq,ids(8),'Trials','People informed'),table(['Informed','Trials','Share'],a.freq.map((s,j)=>[j+1,s,pct(s/v.n)])));
 }
 if(id==='life'){
 const a=life(v.shape,t,v.extra),d=Math.min(24,270/Math.max(11,a.x1-a.x0+5,a.y1-a.y0+5)),x=310-(a.x0+a.x1+1)*d/2,y=146-(a.y0+a.y1+1)*d/2;
 let g='';for(let i=0;i<=81;i++){let u=x+i*d,z=y+i*d;if(u>=95&&u<=525)g+=line(u,9,u,282,'#d2dfd8',.7);if(z>=9&&z<=282)g+=line(95,z,525,z,'#d2dfd8',.7)}
 g+=add(a.xy,([i,j])=>rect(x+d*i+.35,y+d*j+.35,d-.7,d-.7,pine));
 return recap(a.xy.length+' alive · area '+a.area,'Generation '+t+'. '+(a.touched?'The live pattern has reached an edge. Enlarge the board for a check.':'No edge contact so far.')+' The view recenters at each step. Coordinates below start at zero.',svg(g,'Live cells at generation '+t+': '+a.xy.length,292)+plot([a.history],'Live cells','Generation',0),table(['Left','Right','Top','Bottom'],[a.xy.length?[a.x0,a.x1,a.y0,a.y1]:['—','—','—','—']]));
 }
 if(id==='birds'){
 const a=birds(v.n,v.area,seed);
 let g=dot(310,165,151,'#e3eee5',pine)+dot(310,165,75.5,'#fff6dc',ochre)+line(159,165,461,165)+line(310,14,310,316);
 g+=add(a.z,([x,y,r])=>dot(310+151*x,165-151*y,v.n>100?2.6:4,r<=.5?clay:pine));
 return recap(a.inside+' inside · '+pct(a.inside/v.n),'Expected count '+v.n*(v.area ? .25 : .5)+'. The inner circle has radius 0.5. The outer disk has radius 1.',svg(g,a.inside+' of '+v.n+' birds in the inner disk',330),table(['Bird','x','y','Direction x','Direction y'],a.z.slice(0,4).map(([x,y,r,u,w],i)=>[i+1,...[x,y,u,w].map(z=>dec(z))])));
 }
 if(id==='opinion'){
 const a=opinions(v.e,t),last=a[t];
 return recap('Spread '+dec(Math.max(...last)-Math.min(...last),5),'Round '+t+' outdoor shares: '+last.map(x=>dec(x,4)).join(', ')+'. Overlapping traces indicate equal opinions.',plot(series(6,i=>a.map(b=>b[i])),'Outdoor share','Round',0,1),table(['Round',...ids(6)],a.map((b,i)=>[i,...b.map(z=>dec(z,4))])));
 }
 if(id==='cooperate'){
 let eight=v.game===1,cost=eight?v.cost8:v.cost7;
 let a=cooperate(eight,cost,t),pos=eight?[[46,75],[159,39],[148,215],[207,121],[345,183],[343,54],[487,49],[551,180]]:[[46,65],[97,202],[243,49],[254,208],[399,60],[432,208],[568,122]];
 let cc=x=>x?'C':'D';
 return recap(sum(a.s)+' cooperating · '+(a.s.length-sum(a.s))+' defecting','Round '+t+'. Filled vertices cooperate. Scores '+(eight?'include all rounds so far.':'use this round alone.')+' The final column previews the next decision.',nodes(pos,a.edges,ids(a.s.length),a.s.flatMap((s,i)=>s?[i+1]:[]),[],'Strategies '+a.s.map(cc).join(', ')),table(['Agent','Choice','Score','Copies strategy'],a.s.map((s,i)=>[i+1,cc(s),a.score[i],cc(a.next[i])]))+table(['Round','Profile','Number C'],a.hist.map((z,i)=>[i+1,z.s.map(cc).join(' '),sum(z.s)])));
 }
 if(id==='wealth'){
 let a=economy(t,v.equal,v.growth,seed),q=a.history[0],b=[0,0,0,0,0,0];
 a.ordered.forEach(x=>b[Math.min(5,Math.floor(x/100))]++);
 return recap('Top ten hold '+pct(a.share),'Total '+dec(a.total,2)+' units. Initial total '+dec(q.total,2)+'. Counts by ascending role are '+a.counts.join(', ')+'. Combined floor correction '+dec(a.floor,5)+' units.',bars(b,['0','100','200','300','400','500+'],'People','Balance · lower bound of each bin')+plot([a.history.map(h=>h.share)],'Share held by top ten','Step',0,1),table(['Step','Total','Top ten','Median'],a.history.map((h,i)=>[i,dec(h.total,2),pct(h.share),dec((h.ordered[49]+h.ordered[50])/2,2)]).filter(a=>a[0]%10===0||a[0]===t)));
 }
 if(id==='score'){
 const a=ranking(v.x,v.last),name=i=>'ABCDE'[i];
 return recap('Item '+name(a[0].i)+' wins · score '+dec(a[0].score),'The bars keep the original order. The table sorts from highest to lowest score, including the tie rule.',bars(contentPositions.map(c=>1-Math.abs(v.x-c)/2),[...'ABCDE'],'Similarity','Item'),table(['Rank','Item','Position','Score'],a.map((p,i)=>[i+1,name(p.i),p.c,dec(p.score)])));
 }
 if(id==='exposure'){
 const a=exposure(v.alpha,false,t),b=exposure(v.alpha,true,t),range=a=>Math.max(...a)-Math.min(...a);
 return recap('Ranges '+dec(range(a[t]))+' and '+dec(range(b[t])),'Solid shows nearest every round. Dashed shows center every third round. Both begin at a range of 1.8.',plot([a.map(range),b.map(range)],'Reader range','Round',0,2),table(['Policy',...ids(6)],[['Nearest',...a[t].map(z=>dec(z))],['Third',...b[t].map(z=>dec(z))]])+table(['Round','Nearest range','Third range'],a.map((z,i)=>[i,dec(range(z),5),dec(range(b[i]),5)])));
 }
 if(id==='society'){
 const a=society(v.fix,seed);
 return recap(a.remaining+' flagged rows','The raw draw has '+a.flags+' flags. The saved class example had financial counts 33, 38, 29. Here are all 100 new rows. A zero means unassigned.',bars(a.counts,['Working','Middle','Upper'],'Rows','Financial group'),table(['ID','Fin','Eth','Pol','Rel','Age','Gen','Mar','Occ','Edu'],a.data.map((row,i)=>[i+1,...row])));
 }
 throw Error('Unknown lab');
}
