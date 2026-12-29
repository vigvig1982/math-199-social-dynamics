 // Banks with long shadows and cut-paper stands of spruce.
 use(near);
 path('M0 285 Q310 160 555 394 Q823 435 891 525 L1020 528 Q947 562 798 561 Q735 579 851 603 Q906 616 943 657 Q984 690 1040 760 H0Z','#271d2b');
 path('M1600 301 Q1391 347 1335 483 L1246 527 Q1259 549 1408 564 Q1411 581 1368 592 Q1276 610 1243 690 L1187 760 H1600Z','#211e2e');
 grove([[0,303],[535,320],[726,456],[840,512],[976,532]],39,92,.9,[0,2,3,4]);
 grove([[1262,542],[1341,499],[1490,406],[1600,316]],36,85,.94,[0,1,2,4]);
 for(let i=0;i<51;i++){let x=r(322,819);pine(x,525,r(66,193),'#181b29')}
 for(let i=0;i<18;i++){let x=r(1305,1619);pine(x,544,r(40,167)*(x-1170)/313,'#211b29')}
 grove([[0,267],[556,401],[717,527],[873,604]],49,69,.75,[2,4,0]);
 grove([[1308,579],[1414,536],[1642,385]],49,58,.83,[1,4,0,2]);
 path('M0 145 Q410 279 484 365 Q745 481 779 582 Q831 640 971 671 L1042 760 H0Z','#151928');
 path('M1600 366 Q1510 493 1437 553 Q1298 590 1278 690 L1217 760 H1600Z','#1f1827');
 for(let i=0;i<120;i++){
  const j=i%2,y=r(558,764),x=(j?1358:838)+(j?-1:1)*(r(-45,66)+(y-546)*.48),w=r(4,26);
  if(j&&x<1194||!j&&x>1060)continue;
  poly([x-w,y,x-w*.64,y-w*.26,x+w*.43,y-w*.32,x+w,y,x+w*.26,y+.11*w,x-w*.8,y+.16*w],'#1b1a2a');line(x-w*.64,y-w*.26,x+w*.43,y-w*.32,'#d77135',1);
 }
 for(let i=0;i<560;i++){
  let j=i%2,y=r(577,777),x=j?1420-r(-66,86)-(y-578)*.6:824+r(-70,72)+(y-611)*.53,d=r(7,85);
  ctx.beginPath();ctx.moveTo(x,y);ctx.quadraticCurveTo(x+r(-10,15),y-d*.74,x+r(-30,30),y-d);stroke(pick(['#211922','#2f1c21','#47222b','#9b4325','#ee832c']),r(.6,2.1))
 }
 const outline='M0 5 L-6 6.4 -5.4 4.7 -12 0.9 -10.3 0.1 -11 -4.2 -7.7 -3.4 -6 -5.5 -4.1 -1.6 -5.5 -10.6 -2.8 -9.3 0 -15 2.8 -9.3 5.4 -10.5 4.1 -1.8 6.2 -5.9 7.6 -3.4 11.1 -4.2 10.2 0.2 12.4 1.1 5.2 4.9 6.3 6.7 Z';
 const maple=new Path2D(outline);
 const lobes=new Path2D('M0 4 L0 -14 2.5 -9 5 -10 3.7 -1 6 -2 11 -3 9 0 11 1 5 4 Z');
 const palette=['#ffb42a','#e74309','#ff7519','#f89819','#be2108','#ffce4d','#e85608','#f39116','#ffc14b','#d42c06'];
 function leaf(x,y,s,t,c,foreshorten=1,hi=false){
  ctx.save();ctx.translate(x,y);ctx.rotate(t);ctx.scale(s*foreshorten,s);
  ctx.fillStyle=c;ctx.fill(maple);
  ctx.fillStyle='#50102132';ctx.fill(lobes);
  line(0,4,0,11,c,.75);
  if(hi){
   line(0,5,0,-11,'#ffd580a6',.51);line(0,4,8,-1,'#ffed9f7f',.47);line(0,4,-9,-1,'#fff59e70',.46);
   ctx.strokeStyle='#ffc14b7a';ctx.lineWidth=.45;ctx.stroke(maple)
  }
  ctx.restore()
 }
 function cluster(x,y,d,light){
  for(let j=0;j<39;j++){
   let a=r(0,tau),b=d*sqrt(U()),h=r(.13,.5)*d/24;
   leaf(x+b*cos(a),y+b*sin(a)*.72,h,r(-3,3),pick(light?palette:['#1c1720','#381822','#581520','#731813','#911b0c','#be2b06']),r(.43,1.14))
  }
 }
 use(limbs);
 function branch(x,y,theta,len,w,k,lit){
  let a=x+len*cos(theta),b=y+len*sin(theta),dx=-sin(theta),dy=cos(theta);
  poly([x+dx*w,y+dy*w,a+dx*w*.52,b+dy*w*.52,a-dx*w*.52,b-dy*w*.52,x-dx*w,y-dy*w],'#211522');
  if(w>1)line(x+dx*w,y+dy*w,a+dx*w*.49,b+dy*w*.49,'#933126',w*.12);
  if(k<2){
   if(U()>.14)cluster(a,b,r(22,50),lit&&U()>.23);
   return
  }
  branch(a,b,theta+r(-.42,.27),len*r(.59,.88),w*.64,k-1,lit);
  branch(a,b,theta+pick([-1,1])*r(.53,1.08),len*r(.44,.76),w*.55,k-1,lit);
  if(k>2)branch(x+(a-x)*.6,y+(b-y)*.6,theta+r(.33,.76),len*.53,w*.5,k-1,lit)
 }
 branch(1635,459,4.47,201,28,5,true);
 branch(1586,278,4.02,163,18,5,true);
 branch(1611,183,3.57,187,14,5,true);
 branch(1424,116,3.6,108,7,4,true);
 branch(1630,620,3.95,133,17,4,true);
 branch(333,-22,.47,151,20,5,true);
 branch(507,-68,.56,147,19,5,true);
 branch(93,-43,1.72,173,17,4,true);
 branch(-14,683,-.45,155,27,5,true);
 branch(720,797,-.88,106,28,4,true);
 for(let i=0;i<130;i++){
  let x=U()<.55?r(1450,1630):r(0,744),y=r(-35,48);
  if(x>1480&&U()<.6)y=r(0,172);
  cluster(x,y,r(17,45),U()<.55)
 }
 for(let i=0;i<75;i++){
  let x=i%2?r(0,900):r(1344,1622);cluster(x,r(699,818),r(35,77),U()<.27)
 }
 for(let i=0;i<65;i++){
  let x=i%2?r(1500,1644):r(439,732);
  leaf(x,r(-52,111),r(.62,2.32),r(-2,2),pick(palette),r(.64,1),true)
 }
 // A single stable grain layer avoids temporal sparkle.
 use(still);paint(sky);paint(back);paint(water);paint(near);paint(limbs);
 let data=ctx.getImageData(0,0,W,H),q=data.data;
 for(let p=0;p<q.length;p+=4){let v=(U()+U()-1)*8;for(let j=0;j<3;j++)q[p+j]+=v}
 ctx.putImageData(data,0,0);
 const glints=Array.from({length:155},(_,i)=>{let y=r(riv+1,H),x=sun+(U()+U()-1)*(34+(y-riv)*.52);return {x,y,l:r(1,17),v:r(.29,1.5),o:r(0,tau),f:pick([2,3,4,5,6])}});
 const drift=Array.from({length:67},(_,i)=>({x:r(480,1793),z:r(0,1),y:r(0,1),rot:r(0,tau),spin:pick([2,3,4,5]),amp:r(24,68),c:pick(palette),f:pick([1,1,2]),offset:r(0,tau)}));
 function paintFrame(t){
  use(view);paint(still);let a=t*tau;
  // Distinct layers of wavelets move in opposite directions on the river.
  for(let y=riv+3;y<H;y+=2){
   let j=(y-riv)/(H-riv),half=111-38*j;
   let shift=(sin(y*.67+a*2)+.66*cos(y*1.13-a*3))*(1+2.25*j);
   ctx.drawImage(still,sun-half+shift,y,2*half,2,sun-half,y,2*half,2);
  }
  for(let {x,y,l,v,o,f} of glints){
   let p=o+f*a;ctx.globalAlpha=.42+.39*sin(p);oval(x+sin(p)*6,y+.67*cos(p),l*(.78+.32*cos(p)),v,'#fffac3');
  }
  ctx.globalAlpha=1;
  // The flock travels in a shallow V, with different wing phases.
  for(let i=0;i<9;i++){
   let j=Math.ceil(i/2),s=i%2?-1:1,phase=(t+.76)%1,x=1689-1170*phase+j*29,y=370-123*phase+s*(18+9*j)+j*6+sin(a+i)*5;
   let k=sin(a*22+i*3.1),w=(1.3-.13*j),v=4*k;
   ctx.globalAlpha=min(1,phase*8,(1-phase)*8)*.85;
   ctx.beginPath();ctx.moveTo(x-8*w,y+v);ctx.quadraticCurveTo(x-w*5,y-3+v,x,y+1);
   ctx.quadraticCurveTo(x+w*2,y+v-3,x+8*w,y+v*.84);stroke('#341f35',1.47)
  }
  ctx.globalAlpha=1;
  for(let i=0;i<38;i++){
   let x=500+(i*201.7)%1070+16*sin(2*a+i),y=364+(i*53)%375+15*cos(a+i*1.4),z=sin(3*a+i)*.5+.5;
   if(x>972&&x<1240)continue;
   ctx.globalAlpha=z*.86;haze(x,y,9,9,'#ffb42d81');circle(x,y,i%2?.92:1.68,'#ffe79a')
  }
  // Each maple keyframe describes a falling, rolling leaf in a crosswind.
  for(let d of drift){
   let p=(d.y+t*d.f)%1,o=d.offset+p*2*tau,phi=d.rot+d.spin*tau*p;
   let x=d.x-305*p+d.amp*cos(o)+17*sin(phi),y=-85+941*p+14*sin(o)+5*sin(3*o);
   let s=.19+1.71*d.z*d.z;
   ctx.globalAlpha=.58+.4*d.z;
   leaf(x,y,s,phi*.5+.73*cos(o),d.c,.14+.86*abs(cos(phi*1.5)),d.z>.38)
  }
  ctx.globalAlpha=1;
  return view
 }
 return paintFrame
}
