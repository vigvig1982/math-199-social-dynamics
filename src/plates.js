// The eight-vertex classroom graph sits above the independently paced movie.
const pass=(d,fill,stroke='none',w=1)=>'<path d="'+d+'" fill="'+fill+'" stroke="'+stroke+'" stroke-width="'+w+'"/>';
const xyCover=[[66,166],[189,66],[235,228],[365,136],[493,130],[600,48],[657,207],[779,135]];
const repeatMark=(n,f)=>series(n,f).join('');
function starGraph(t,b){
 const history=spread(5,b),a=history[t],last=history[t-1]||[],fresh=a.filter(z=>!last.includes(z));let out='';
 for(const [i,j] of newsEdges){
  if(!b&&i===4)continue;
  const [x,y]=xyCover[i-1],[u,v]=xyCover[j-1],dy=i===4?27:i===1&&j===3?-12:Math.sign(v-y)*16;
  const path='M'+x+' '+y+'Q'+(x+u)/2+' '+((y+v)/2-dy)+' '+u+' '+v;
  const lit=a.includes(i)&&a.includes(j),dash=i===4?'stroke-dasharray="8 6"':'';
  out+='<path d="'+path+'" fill="none" stroke="#141827b0" stroke-width="6.8" '+dash+'/>';
  out+='<path d="'+path+'" fill="none" stroke="'+(lit?'#ffcd68':'#ffe8d9')+'" stroke-width="'+(lit?3.6:2)+'" '+dash+'/>';
  if(lit)out+='<path class="courier" d="'+path+'" pathLength="100" style="animation-delay:-'+(5-history.findIndex(h=>h.includes(j)))*.74+'s" fill="none" stroke="#fffbea" stroke-linecap="round" stroke-width="6.8" stroke-dasharray="1 230"/>';
  if(lit&&fresh.includes(j))out+='<path class="arrival" d="'+path+'" fill="none" pathLength="1" stroke="#fff8db" stroke-width="5"/>';
 }
 xyCover.forEach(([x,y],i)=>{
  const id=i+1,hit=a.includes(id),newly=fresh.includes(id),round=history.findIndex(h=>h.includes(id)),
        name='Person '+id+(round<0?' · unreachable with bridge off':round===0?' · source':' · first reached in round '+round);
  out+='<g data-person="'+id+'" tabindex="0" role="button" aria-label="'+name+'" transform="translate('+x+' '+y+')"><title>'+name+'</title><g class="bead">'+
  dot(0,0,43,'transparent')+(newly?dot(0,0,39,'#ffbe653d','#ffe397',2.6)+'<circle class="ring" r="39" fill="none" stroke="#ffe3a8" stroke-width="3"/>':'')+
  dot(0,0,30,hit?'#ffda89':'#192737','#202032',3.6)+dot(0,0,27,'none',hit?'#fff0c0':'#ffd5a4',2.2)+label(0,8,id,hit?'#251829':'#fff5e1','middle',25)+'</g></g>'
 });
 return '<svg viewBox="0 0 850 282" class="art" role="group" aria-label="Round '+t+'. Select a person to see their first round. Informed people: '+a.join(', ')+'.">'+out+'</svg>'
}

function partArt(i){
 const col=['#9b3d26','#253d50','#69405a'][i],ivory='#f8eac7',och='#ffc977';
 let g=rect(0,0,440,137,col);
 if(i===0)g+=repeatMark(37,j=>{const theta=j*.094,r=181*.956**j;return '<path d="M'+[0,1,2].map(k=>[220+r*Math.cos(theta+2.094*k),68+r*Math.sin(theta+2.094*k)]).join('L')+'Z" stroke="'+(j%4?ivory:och)+'" fill="none" stroke-width="'+(j%4?.85:2.5)+'" opacity=".8"/>'});
 if(i===1){
 const r=stream(21),pos=series(54,j=>[j*8.6,69+55*Math.sin(j*.17)+r()*68-34]);
 g+=add(pos,([x,y],j)=>line(x,y,...pos[(j+2)%54],'#a2c4cd',1.3)+line(x,y,...pos[(j+7)%54],'#91afc887',.8));
 g+=add(pos,([x,y],j)=>dot(x,y,j%5?3:6,j%5?ivory:och))
 }
 if(i===2)g+=repeatMark(43,j=>{let z=j/42;return pass('M-1 '+(z*140)+'C110 '+(20+170*z)+' 105 '+(-78+z*110)+' 224 68S320 '+(230-214*z)+' 441 '+(1+z*135),'none',j%5?ivory:och,j%5?.7:2.7)});
 return svg(g,groupsText[i],137,440)
}
const groupsText=['Scaled triangles','A network of contacts','Paths of influence'];
