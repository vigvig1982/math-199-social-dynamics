/* Evening on the river. Original loop for Math for Social Dynamics.
   Scene coordinates are 1600 by 760. All motion is periodic in t from 0 to 1. */
function autumnScene(){
 const W=1600,H=760,tau=2*Math.PI,sun=1139,sy=388,riv=528;
 let n=532295;
 const U=()=>{n=(Math.imul(1664525,n)+1013904223)>>>0;return n/4294967296},
 r=(x,y)=>x+U()*(y-x),pick=a=>a[Math.floor(U()*a.length)],
 {sin,cos,pow,floor,sqrt,abs,min,max}=Math;
 function sheet(w=W,h=H){const a=document.createElement('canvas');a.width=w;a.height=h;return a}
 const view=sheet(),sky=sheet(),back=sheet(),near=sheet(),reflection=sheet(),water=sheet(),limbs=sheet(),still=sheet();
 let ctx;function use(c){ctx=c.getContext('2d');ctx.lineCap='round';ctx.lineJoin='round'}
 const fill=c=>{ctx.fillStyle=c;ctx.fill()},stroke=(c,z)=>{ctx.strokeStyle=c;ctx.lineWidth=z;ctx.stroke()},
 rect=(x,y,w,h,c)=>{ctx.fillStyle=c;ctx.fillRect(x,y,w,h)},
 oval=(x,y,a,b,c,rot=0)=>{ctx.beginPath();ctx.ellipse(x,y,a,b,rot,0,tau);fill(c)},
 circle=(x,y,a,c)=>oval(x,y,a,a,c),
 poly=(p,c)=>{ctx.beginPath();for(let i=0;i<p.length;i+=2)ctx.lineTo(p[i],p[i+1]);ctx.closePath();fill(c)},
 line=(x,y,j,k,c,w=.8)=>{ctx.beginPath();ctx.moveTo(x,y);ctx.lineTo(j,k);stroke(c,w)},
 path=(s,c)=>{ctx.fillStyle=c;ctx.fill(new Path2D(s))},
 paint=(tex,x=0,y=0)=>ctx.drawImage(tex,x,y),
 grad=(g,stops)=>{for(let [a,b] of stops)g.addColorStop(a,b);return g},
 vertical=(y1,y2,stops)=>grad(ctx.createLinearGradient(0,y1,0,y2),stops),
 haze=(x,y,a,b,c)=>{ctx.save();ctx.translate(x,y);ctx.scale(a,b);
 circle(0,0,1,grad(ctx.createRadialGradient(0,0,0,0,0,1),[[0,c],[1,c.slice(0,7)+'00']]));ctx.restore()};
 function fog(x,y,a,b,c){for(let i=0;i<17;i++){const q=r(-.99,.99);oval(x+a*q,y+r(-.27,.27)*b,a*r(.2,.55),r(.5,1)*b*(1-q*q),c,-.044)}}
 function rough(arr,x){
  let j=1;while(j<arr.length-1&&arr[j][0]<x)j++;
  let [u,v]=arr[j-1],[a,b]=arr[j];return v+(b-v)*(x-u)/(a-u)
 }
 // Sky and the pools of light below the cloud banks.
 use(sky);
 rect(0,0,W,H,vertical(0,riv,[[0,'#102638'],[.18,'#284055'],[.39,'#775472'],[.55,'#d0786c'],[.71,'#ffb56d'],[.95,'#ffde9c'],[1,'#ffefc3']]));
 haze(sun,392,633,326,'#ff9a3b9c');haze(sun,sy,449,228,'#ffd574b8');
 for(let i=0;i<140;i++){let x=r(100,1600),y=r(5,247),s=r(.35,1.55);
  circle(x,y,s,pick(['#fffacfb5','#ffdab461','#fffde789']));if(i%21===0){line(x-4,y,x+4,y,'#ffeece9c',.7);line(x,y-5,x,y+5,'#ffe7c5af',.7)}
 }
 for(let i=0;i<50;i++){
  let x=r(-120,1650),y=r(15,343),w=r(39,239),h=r(1,10);
  fog(x,y+h*.4,w,h*.24,'#ffd39218');
  fog(x,y,w,h,y>220?'#fff2bf09':'#15183209');
 }
 for(let i=0;i<190;i++){
  let x=r(0,W),y=r(182,451);
  oval(x,y,r(4,92),r(.22,1.3),pick(['#fedc9a55','#ffd2ad61','#ffefce2e']),-.034)
 }
 for(let i=0;i<10;i++){
  let x=r(450,1590);
  poly([sun-8,sy+6,sun+7,sy-6,x+r(30,145),-10,x,-10],vertical(0,390,[[0,'#ffda9000'],[.76,'#fffdd409'],[1,'#fff4c111']]))
 }
 haze(sun,sy,199,164,'#ffcf74e3');haze(sun,sy,89,84,'#fff4adad');
 circle(sun,sy,43,'#fff6c2');circle(sun,sy,39,'#fff7d3');
 for(let i=0;i<3;i++)oval(sun+r(-42,56),sy+r(-15,33),r(38,121),r(1,2),'#fffae8bf',-.032);
 function hill(points,c0,c1,amp,forest){
  let high=min(...points.map(a=>a[1])),p=[];
  for(let x=-5;x<W+8;x+=2){
   let y=rough(points,x)+amp*(.39*sin(x/8.3)+.32*sin(x/20)+.16*cos(x/3.22)+r(-.17,.17));
   p.push(x,y);if(forest){let h=forest*r(.28,1);poly([x-1-h*.2,y+4,x,y-h,x+1+h*.2,y+4],c0)}
  }
  p.push(W+4,riv+3,-5,riv+3);poly(p,vertical(high,riv,[[0,c0],[1,c1]]));
 }
 use(back);
 hill([[0,385],[430,264],[616,277],[741,326],[776,319],[857,360],[943,344],[1001,370],[1078,397],[1132,412],[1195,385],[1242,393],[1332,332],[1369,338],[1492,275],[1600,263]],'#9b6371','#fba273',7,0);
 hill([[0,340],[530,285],[721,348],[767,371],[813,363],[921,403],[968,400],[1057,418],[1110,450],[1196,418],[1239,414],[1319,377],[1378,375],[1464,334],[1600,287]],'#754d61','#d77b60',7,5);
 haze(sun,427,381,100,'#ffd88c9c');
 hill([[0,450],[365,317],[568,321],[692,388],[835,408],[873,399],[938,433],[1049,465],[1112,478],[1179,473],[1250,429],[1364,412],[1438,383],[1478,386],[1600,311]],'#593b53','#a55251',6,8);
 haze(sun,467,420,83,'#ffb65994');
 hill([[0,464],[539,358],[733,422],[826,444],[901,443],[971,459],[1039,483],[1162,510],[1245,464],[1338,444],[1458,395],[1600,351]],'#57394a','#8a4144',4,10);
 const canopy=[['#601e29','#a03022','#d04a1f','#f38629','#ffb649'],['#773028','#ac3c1a','#d55a17','#f39520','#ffc455'],['#422332','#702433','#982c24','#c8421e','#ea5c24'],['#583039','#7b3531','#ab4b2c','#c47228','#ef9130'],['#321f30','#502235','#802027','#ab2418','#ef5d1c']];
 function pine(x,y,h,c){
  let w=h*r(.11,.25);
  line(x,y,x,y-h,c,h*.022);
  for(let k=0;k<21;k++){let p=k/22,v=y-h+p*h*.94,u=w*(.04+p)*r(.4,1.08);
   poly([x-.01*h,v-h*.06,x-u,v+h*.047,x,v+h*r(.01,.056),x+u*r(.54,1.09),v+h*.05,x,v-h*.074],c)
  }
 }
 // Broken, lit edges on the crowns give each tree a different silhouette.
 function crown(x,y,d,p,detail=1){
  let side=x<sun?1:-1;
  oval(x,y,d,d*.87,p[0]);
  for(let i=0;i<13*detail;i++){
   let t=r(0,tau),a=cos(t)*r(.58,1),b=sin(t)*r(.56,.89);
   oval(x+d*a,y+d*b,d*r(.18,.43),d*r(.16,.36),p[b<-.24?1:0]);
  }
  for(let i=0;i<28*detail;i++){
   let a=r(-.96,.96),b=r(-1,.63)*sqrt(1-a*a),j=x+d*a,k=y+d*b,l=d*r(.08,.31);
   let idx=min(3,max(0,floor(1.3-b*1.1+side*a*.8+r(-.45,.9))));
   oval(j,k,l,l*r(.57,1.02),p[idx]);
   for(let h=0;h<11;h++){
    let u=r(-1,1),v=r(-1,.8)*sqrt(1-u*u);
    oval(j+u*l*1.2,k+v*l*1.16,l*r(.1,.39),l*r(.09,.26),p[min(4,max(0,idx+(v<-.36?1:0)-(U()<.19?1:0)))],r(-.9,.9))
   }
  }
 }
 function grove(profile,h,count,detail,level){
  const lo=profile[0][0],hi=profile.at(-1)[0];
  for(let i=0;i<count;i++){
   let x=r(lo,hi),y=rough(profile,x)+r(-.34,.34)*h,d=r(.29,.88)*h;
   if(U()<.16)pine(x,y+d,d*r(2,3.6),pick(['#352c3e','#382636','#422636']));
   else crown(x,y,d,canopy[pick(level)],detail)
  }
 }
 grove([[0,420],[688,415],[914,458],[1022,491],[1101,513],[1218,500],[1366,432],[1600,350]],15,355,.32,[1,2,3,4]);
 haze(1113,488,424,90,'#ffb95987');
 for(let i=0;i<23;i++)fog(r(772,1460),r(450,525),r(54,217),r(1.7,4),'#ffe0a608');
 function house(x,y,w,h,c){
  let peak=h*r(.26,.69),wall=pick(['#8d4536','#a4553f','#693d43','#684044','#b5704b']);
  rect(x-w*.53,y-h,w,h,c);rect(x-w*.53,y-h,w*.38,h,wall);rect(x+w*.08,y-h-peak*.9,w*.09,peak,c);
  poly([x-w*.6,y-h,x-w*.32,y-h-peak,x+w*.27,y-h-peak,x+w*.54,y-h],c);
  poly([x-w*.53,y-h,x-w*.32,y-h-peak*.85,x-w*.09,y-h],wall);
  line(x-w*.58,y-h,x-w*.32,y-h-peak,'#ffc174',.9);line(x-w*.32,y-h-peak,x+w*.26,y-h-peak,'#d98450',.85);
  for(let j=0;j<5;j++)for(let k=0;k<(h>23?3:2);k++)if(U()>.26)rect(x-w*.46+j*w*.19,y-h+3+k*h*.28,max(1.4,w*.067),h*.14,pick(['#ffda85','#f2913c','#ffc969','#2c2839']))
 }
 function tower(x,y,s){
  ctx.save();ctx.translate(x,y);ctx.scale(s,s);
  const d='#292137',lit='#c0683a',ink='#222236';
  rect(-59,-47,118,47,'#733d34');poly([-64,-46,-48,-69,48,-69,65,-46],d);
  line(-48,-69,48,-69,'#ffa959',1.4);rect(-47,-74,7,14,d);rect(42,-76,6,15,d);
  for(let i=-5;i<6;i++)for(let j=0;j<3;j++)rect(i*10-2,j*13-40,4,7,pick(['#ffe6a5','#f6ae62','#241f31']));
  rect(-17,-76,34,76,d);rect(9,-78,8,76,lit);
  poly([-20,-71,0,-87,20,-71],ink);rect(-14,-103,28,28,ink);rect(8,-103,6,28,lit);
  rect(-17,-106,34,4,d);rect(-11,-124,22,18,d);
  for(let i=-1;i<=1;i++)rect(i*6-1.4,-120,2.9,12,'#f9b358');
  rect(-14,-125,28,3,d);
  poly([-14,-125,-7,-136,0,-169,7,-136,14,-125],ink);
  line(0,-164,0,-178,d,1.8);circle(0,-178,1.8,'#ffcc73');
  circle(-3,-91,8,'#ffdd92');circle(-3,-91,6.6,'#fff0b8');line(-3,-91,-3,-96,ink,1.45);line(-3,-91,1,-89,ink,1.45);
  ctx.restore();
 }
 rect(0,511,W,18,'#462337');
 for(let i=0;i<21;i++){let x=465+i*26;house(x,526-.19*abs(x-998),r(19,40),r(17,36),'#42273a')}
 for(let i=0;i<12;i++)house(1241+i*22,518-i*6,r(22,31),r(15,36),'#422538');
 tower(864,509,1);
 grove([[405,389],[700,438],[777,473],[839,507],[899,500],[948,501],[1020,514]],27,77,.67,[0,1,2,4]);
 grove([[1224,521],[1290,491],[1440,421],[1610,387]],29,64,.76,[0,1,2,4]);
 for(let i=0;i<9;i++)house(944+i*13,527-i*.45,r(14,21),r(9,14),'#382435');
 // Low stone viaduct with light catching the upper rim.
 rect(947,490,381,9,'#281e2b');rect(947,490,381,1.7,'#ffb55e');
 for(let i=0;i<6;i++){
  let x=952+62*i;
  ctx.beginPath();ctx.moveTo(x,495);ctx.lineTo(x,529);ctx.lineTo(x+6,529);ctx.bezierCurveTo(x+6,492,x+56,492,x+56,529);ctx.lineTo(x+62,529);ctx.lineTo(x+62,495);ctx.closePath();fill('#302032');
  ctx.beginPath();ctx.moveTo(x+6,527);ctx.bezierCurveTo(x+7,492,x+55,491,x+56,527);stroke('#eb8c49',1.6);
  if(i<5){rect(x+55,521,14,7,'#251d2a');rect(x+56,519,13,2,'#854032')}
 }
 for(let i=0;i<7;i++){
  let x=952+62*i;line(x,490,x,475,'#282031',2);rect(x-2,473,4,6,'#ffebaf');circle(x,473,2.5,'#fff7c4');haze(x,474,12,12,'#ffc458cf')
 }
 for(let i=0;i<62;i++)line(952+6*i,489,952+6*i,484,'#352438',1);
 line(952,484,1324,484,'#352438',1.2);
 haze(sun,sy,226,205,'#ffb14752');haze(sun,488,161,64,'#ffba4961');
 // River underpainting and broken reflections of the far shore.
 use(reflection);paint(sky);paint(back);
 use(water);rect(0,riv,W,H-riv,vertical(riv,H,[[0,'#ed9161'],[.22,'#bd6352'],[.59,'#75435a'],[1,'#30334a']]));
 for(let j=0;j<H-riv;j++){
  let k=j/(H-riv),v=1+k*2;
  ctx.globalAlpha=.8-k*.48;
  ctx.drawImage(reflection,250,riv-1-Math.round(j*.89),1350,1,250+r(-6,6)*v,riv+j,1350,1)
 }
 ctx.globalAlpha=1;
 haze(sun,615,149,223,'#ffb758e0');haze(sun,646,61,231,'#ffdd7db3');
 for(let i=0;i<1860;i++){
  let x=r(638,1554),y=r(riv,H),le=r(1,21)*(1+(y-riv)/144);
  oval(x,y,le,r(.28,1.13),pick(['#fee2a463','#ffbc7427','#28163248','#33172d30','#fff0bf39']))
 }
