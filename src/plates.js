// Vector plates for the book. Decorative scenery is independent of the eight-vertex graph.
const pass=(d,fill,stroke='none',w=1)=>'<path d="'+d+'" fill="'+fill+'" stroke="'+stroke+'" stroke-width="'+w+'"/>';
const xyCover=[[88,193],[204,72],[238,259],[350,151],[487,156],[585,56],[639,225],[758,131]];
const repeatMark=(n,f)=>series(n,f).join('');
function scenery(){
 const r=stream(1987),x=n=>Math.round(n*r()),gold='#ffcf83';
 const stars=repeatMark(154,i=>{let u=x(870),v=x(262);return i%22?dot(u,v,.3+r()*1.12,i%4?'#729998':gold):pass('M'+u+' '+(v-6)+'l1 5 5 1-5 1-1 5-1-5-5-1 5-1Z',gold)});
 function building(u,y,w,h,c){
 let a=rect(u,y-h,w,h,c)+pass('M'+(u-1)+' '+(y-h)+'l'+(1+w*.5)+' -'+Math.floor(w*.55)+' '+(w/2+1)+' '+Math.floor(w*.55)+'Z',c);
 for(let k=4;k<w-3;k+=5)for(let j=4;j<h-3;j+=6)if(r()>.5)a+=rect(u+k,y-j-2,2.25,3.2,r()>.28?'#edb979':'#fbebbb');
 return a
 }
 function tree(u,y,h,col){return '<g transform="translate('+u+' '+y+') scale('+(h/80)+')">'+pass('M-1 0v-10l-19 2 13-17-9 2 10-16-7 3 10-19-5 2 8-27 8 27-5-2 10 19-7-3 10 16-9-2 13 17-19-2V0Z',col)+'</g>'}
 let s='<svg viewBox="0 0 850 485" preserveAspectRatio="none" width="100%" height="100%" aria-hidden="true"><defs><linearGradient id="sd-night" x2="0" y2="1"><stop stop-color="#0c2832"/><stop offset=".39" stop-color="#185160"/><stop offset=".63" stop-color="#548282"/><stop offset=".8" stop-color="#edb87e"/><stop offset="1" stop-color="#123b47"/></linearGradient><linearGradient id="sd-river" x2="0" y2="1"><stop stop-color="#74a19b"/><stop offset="1" stop-color="#0c2832"/></linearGradient><radialGradient id="sd-moon"><stop stop-color="#ffdd99" stop-opacity=".54"/><stop offset="1" stop-color="#f9dd9c" stop-opacity="0"/></radialGradient><linearGradient id="sd-fade"><stop stop-color="#0c2832"/><stop offset=".45" stop-color="#0c2832" stop-opacity="0"/></linearGradient></defs>';
 s+=rect(0,0,850,485,'url(#sd-night)')+stars+dot(481,296,144,'url(#sd-moon)')+dot(481,296,43,'#ffdda2');
 s+=repeatMark(6,i=>dot(481,296,50+i*10,'none','#ffffff24',.8));
 s+=repeatMark(42,i=>{let u=x(870),v=208+x(116);return line(u,v,u+4+x(81),v,'#f5e6bf40',.7)});
 s+=pass('M0 333L128 260 177 292 205 282 290 325 402 278 457 306 475 300 533 315 610 283 646 303 746 245 765 252 850 205V423H0Z','#4b7c7c');
 s+=pass('M0 239Q98 242 180 298T357 322L391 337 473 321Q507 311 568 330Q621 314 677 298T744 277L850 251V403H0Z','#346570');
 s+=pass('M0 319L68 275 189 305 256 294 357 350 510 351 692 317 764 286 850 301V397H0Z','#215461');
 s+=repeatMark(98,i=>{let a=i*9;return tree(a,369-Math.abs(a-455)*.14,x(33)+8,'#215461')});
 s+=rect(0,360,850,125,'url(#sd-river)');
 s+=repeatMark(182,i=>{let v=x(124),u=250+x(485);return line(u,361+v,u+x(34)+3,361+v,i%4?'#b3e1ce54':'#16465088',.55+r())});
 s+=repeatMark(48,i=>{let u=481+Math.floor((r()-.5)*(35+i));return line(u-6,361+2*i,u+x(22)+3,361+2*i,'#ffcf8d',r()*2)});
 // The arched viaduct is part of the landscape. The experimental bridge is the dashed link above it.
 for(let i=0;i<6;i++)s+=pass('M'+(354+42*i)+' 364v-26h42v26h-4q-1-22-17-22t-17 22Z','#123641');
 s+=rect(347,333,270,5,'#143944')+line(349,333,613,333,'#ffc47f',1.7);
 for(let i=0;i<7;i++)s+=rect(354+42*i,323,2,10,'#153c48')+dot(355+42*i,323,2.2,gold);
 s+=pass('M0 338L226 320Q364 306 406 370L330 389 409 428 527 485H0Z','#123e49')+pass('M850 280L716 330 646 322 550 370Q661 370 688 395L573 427 507 485H850Z','#113844');
 for(let i=0;i<12;i++){let a=83+i*25;s+=building(a,336+.19*(a-255),21+x(8),12+x(27),'#163b43')}
 for(let i=0;i<9;i++)s+=building(611+i*30,349-i*6,24+x(7),14+x(27),'#10323e');
 s+=building(303,345,35,61,'#102f39')+rect(309,263,23,33,'#102f39')+pass('M305 266l15-22 16 22Z','#102f39')+line(320,246,320,233,gold,1)+dot(320,233,2,gold)+dot(320,277,7,'#ffd28e')+pass('M320 272v5l4 2','none','#254651',1.3);
 for(let i=0;i<32;i++){let a=x(338);s+=tree(a,360+(a-200)*.14,26+x(62),'#0f323d')}
 s+=pass('M0 320C219 286 202 372 337 361Q284 393 401 425T615 485H0Z','#0a2732');
 s+=pass('M850 317Q727 344 636 396L703 413Q617 438 508 485H850Z','#0a2732');
 for(let i=0;i<29;i++){let a=657+x(210);s+=tree(a,421-(a-645)*.32,x(99)+21,'#0a2732')}
 s+=repeatMark(25,i=>tree(x(273),462,80+x(100),'#0a2732'));
 s+=rect(0,0,850,485,'url(#sd-fade)')+'</svg>';
 return s
}
function starGraph(t,b){
 const history=spread(t,b),a=history[t],last=history[t-1]||[],fresh=a.filter(z=>!last.includes(z));let out='';
 for(const [i,j] of newsEdges){
 if(!b&&i===4)continue;
 const [x,y]=xyCover[i-1],[u,v]=xyCover[j-1],dy=i===4?30:i===1&&j===3?-12:Math.sign(v-y)*16;
 let path='M'+x+' '+y+'Q'+(x+u)/2+' '+((y+v)/2-dy)+' '+u+' '+v;
 const lit=a.includes(i)&&a.includes(j);
 out+='<path d="'+path+'" fill="none" stroke="'+(lit?'#ffce78':'#98c8c7')+'" stroke-width="'+(lit?3:2.2)+'" '+(i===4?'stroke-dasharray="8 6"':'')+'/>';
 if(lit&&fresh.includes(j))out+='<path class="arrival" d="'+path+'" fill="none" pathLength="1" stroke="#fff8db" stroke-width="5"/>';
 }
 xyCover.forEach(([x,y],i)=>{
 const hit=a.includes(i+1),newly=fresh.includes(i+1);
 out+='<g transform="translate('+x+' '+y+')">'+(newly?dot(0,0,39,'#ffbe6533','#ffcd7d',1.6)+'<circle class="ring" r="39" fill="none" stroke="#ffe3a8" stroke-width="3"/>':'')+
 dot(0,0,28,hit?'#f9d38b':'#103544',hit?'#fce7b3':'#9bcec9',2.5)+label(0,8,i+1,hit?'#112e35':'#f7fcf7','middle',25)+'</g>'
 });
 return svg(out,'Round '+t+'. People informed: '+a.join(', '),485,850)
}
function partArt(i){
 const col=['#174b4b','#223e61','#93422c'][i],ivory='#f8eac7',och='#ffc977';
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
