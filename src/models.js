// Pure classroom models. Each random experiment owns its stream.
const series=(n,f)=>Array.from({length:n},(_,i)=>f(i));
const sum=a=>a.reduce((x,y)=>x+y,0);
function stream(seed) {
  let a=seed>>>0;
  return ()=>{a=(a+0x6D2B79F5)>>>0;let z=Math.imul(a^(a>>>15),a|1); z^=z+Math.imul(z^(z>>>7),z|61);return ((z^(z>>>14))>>>0)/4294967296};
}
const seq=(s,k,f)=>{let h=[s];for(let i=1;i<=k;i++) h.push(f(h[i-1],i));return h};
const pairs=s=>s.split(' ').map(v=>[Number(v[0]),Number(v[1])]);
const newsEdges=pairs('12 13 24 34 45 56 57 78');
const newsPos=[[49,122],[151,47],[151,197],[251,122],[366,122],[466,47],[466,197],[574,197]];
const neighbors=(i,e)=>e.filter(a=>a.includes(i)).map(([x,y])=>x===i?y:x);
const logEntries=[[1],[2,3],[4,4],[5],[6,7],[8]];
function traits(n,type,seed) {
 const r=stream(seed),p=series(n,()=>series(5,r));
 const checks=[x=>x[0]>.6,x=>x[1]>=.4,x=>x[4]>=.6,x=>x[1]>=.7&&x[3]>=.8&&x[4]<=.2];
 let k=0;
 const history=p.map((x,i)=>{if(checks[type](x))k++;return k/(i+1)});
 return {p,k,history,target:[.4,.6,.4,.012][type],check:checks[type]};
}
function orbit(mode,n){
 if(mode===3)return seq([[-1,1],[0,2],[1,1]],n,v=>v.map(([x,y])=>[-y/1.15,x/1.15]));
 return seq([1,.3,.2][mode],n,[x=>2*x+1,x=>x/2,x=>4*x*(1-x)][mode]);
}
function feedback(x,u,w,t) {
 return seq([x,null,u],t,([a,b,c])=>{let d=Math.cos(a*a+c*c),y=Math.sin(d*d);return [d,y,(1-w)*u+w*Math.cosh(y/(1+y))]});
}
function adjacency(bridge,extra){
 const edges=pairs('12 13 23 45 46 56');
 if(bridge)edges.push([3,4]);if(extra)edges.push([1,7]);
 const matrix=series(7,i=>series(7,j=>Number(neighbors(i+1,edges).includes(j+1))));
 return {edges,matrix,degree:matrix.map(sum),components:3-Number(bridge)-Number(extra)};
}
function spread(t,bridge,source=1,p=1,r=()=>0){
 const e=newsEdges.filter(([a,b])=>bridge||a!==4||b!==5);
 return seq([source],t,a=>{let b=new Set(a);for(const [i,j] of e)if(a.includes(i)!==a.includes(j)&&r()<p){b.add(i);b.add(j)}return [...b].sort((x,y)=>x-y)});
}
function repeat(t,bridge,p,n,seed){
 const r=stream(seed),freq=Array(8).fill(0);let total=0;
 for(let i=0;i<n;i++){let k=spread(t,bridge,1,p,r)[t].length;freq[k-1]++;total+=k}
 return {freq,mean:total/n};
}
const seeds=[['011','110','010'],['11','11'],['000','111','000'],['010','001','111'],['011','100','010'],['000','000','000']];
function life(type,t,extra,size=81) {
 const m=seeds[type],off=Math.floor((size-m.length)/2);
 let cells=[];m.forEach((row,y)=>[...row].forEach((s,x)=>{if(s==='1')cells.push((y+off)*size+x+off)}));
 let touched=false,history=[],areas=[];
 for(let k=0;k<=t;k++){
 const xy=cells.map(z=>[z%size,Math.floor(z/size)]),xs=xy.map(v=>v[0]),ys=xy.map(v=>v[1]);
 const x0=xy.length?Math.min(...xs):(size-1)/2,x1=xy.length?Math.max(...xs):(size-1)/2,y0=xy.length?Math.min(...ys):(size-1)/2,y1=xy.length?Math.max(...ys):(size-1)/2;
 if(x0===0||x1===size-1||y0===0||y1===size-1)touched=true;
 history.push(cells.length);areas.push(xy.length?(x1-x0+1)*(y1-y0+1):0);
 if(k===t)return {areas,xy,x0,x1,y0,y1,touched,history,area:xy.length?(x1-x0+1)*(y1-y0+1):0};
 const live=new Set(cells),counts=new Map();
 for(const [x,y] of xy)for(let dx=-1;dx<=1;dx++)for(let dy=-1;dy<=1;dy++){
 if((!dx&&!dy)||x+dx<0||x+dx>=size||y+dy<0||y+dy>=size)continue;
 const b=(y+dy)*size+x+dx;counts.set(b,(counts.get(b)||0)+1);
 }
 cells=[];for(const [b,c] of counts)if(c===3||(c===2&&live.has(b))||(extra&&c===6&&!live.has(b)))cells.push(b);
 }
}
function birds(n,area,seed){
 const rand=stream(seed),z=series(n,()=>{let u=rand(),a=2*Math.PI*rand(),r=area?Math.sqrt(u):u;return [r*Math.cos(a),r*Math.sin(a),r,2*rand()-1,2*rand()-1]});
 return {z,inside:z.filter(p=>p[2]<=.5).length};
}
function opinions(e,t){
 return seq([.1,.2,.3,.7,.8,.9],t,v=>v.map(x=>{let a=v.filter(y=>Math.abs(x-y)<=e+1e-12);return sum(a)/a.length}));
}
function cooperate(eight,cost,round,initial,improve=false){
 const edges=pairs(eight?'14 24 27 34 35 45 46 58 67 78':'12 16 23 26 24 35 36 37 45 46 56 57 67');
 let s=initial|| (eight?[1,1,0,0,1,0,1,0]:[1,0,0,1,0,0,0]),ledger=s.map(()=>0);
 const ns=s.map((_,i)=>neighbors(i+1,edges).map(j=>j-1)),hist=[];
 for(let t=0;t<round;t++){
 const score=s.map((a,i)=>(eight?ledger[i]:0)+(eight?5:8)*sum(ns[i].map(j=>s[j]))-a*cost*ns[i].length);
 const next=s.map((a,i)=>{const cand=eight?ns[i]:[i,...ns[i]],best=Math.max(...cand.map(j=>score[j]));
 const top=cand.filter(j=>score[j]===best);if(eight&&improve&&best<=score[i])return a;
 return !eight&&top.some(j=>s[j]===a)?a:s[Math.min(...top)]});
 hist.push({s,score,next});ledger=score;s=next;
 }
 return {edges,hist,...hist[round-1]};
}
function economy(t,equal,growth,seed) {
 const r=stream(seed),size=100;
 const all=[]; for(let i=0;i<size;i++)for(let j=i+1;j<size;j++)all.push([i,j]);
 for(let i=0;i<230;i++){let j=i+Math.floor((all.length-i)*r());[all[i],all[j]]=[all[j],all[i]]}
 const edges=all.slice(0,230);
 let w=series(size,()=>Math.exp(4.5+.45*Math.sqrt(-2*Math.log(1-r()))*Math.cos(2*Math.PI*r()))),history=[],floor=0,maxError=0;
 function transfer(a,b,x,y){
 if(a===b)return .01*(y-x);
 if(a>b)return -transfer(b,a,y,x);
 return -(b===1?Math.min(.025*x,2.5):a===0?Math.min(.045*x,4):Math.min(.035*x,3.5));
 }
 for(let k=0;k<=t;k++){
 const scale=(1+growth)**k,roles=w.map(x=>x>=230*scale?2:x>=115*scale?1:0);
 const total=sum(w),ordered=[...w].sort((a,b)=>a-b),share=sum(ordered.slice(-10))/total;
 history.push({total,share,ordered,roles,balances:w,counts:[0,1,2].map(i=>roles.filter(a=>a===i).length)});
 if(k===t)break;
 let delta=w.map(()=>0);
 for(const [i,j] of edges){const flow=transfer(roles[i],roles[j],w[i],w[j]);delta[i]+=flow;delta[j]-=flow}
 const raw=w.map((x,i)=>x+delta[i]),clip=sum(raw.map(z=>Math.max(0,-z)));floor+=clip;
 const balance=raw.map(z=>Math.max(0,z)),pool=.012*sum(balance)+growth*total,post=balance.map(z=>.988*z);
 const weights=roles.map((a,i)=>equal?1:a===2?3+.04*post[i]:a===1?1.5+.01*post[i]:.6),den=sum(weights);
 w=post.map((x,i)=>x+pool*weights[i]/den);
 maxError=Math.max(maxError,Math.abs(sum(w)-(total*(1+growth)+clip)));
 }
 return {history,floor,maxError,edges,...history[t]};
}
const contentPositions=[-1,-.4,0,.4,1];
function ranking(x,last) {
 const data=contentPositions.map((c,i)=>({i,c,score:1-Math.abs(x-c)/2}));
 return data.sort((a,b)=>Math.abs(a.score-b.score)<1e-12?(last?b.i-a.i:a.i-b.i):b.score-a.score);
}
function exposure(alpha,third,t) {
 return seq([-.9,-.6,-.1,.1,.6,.9],t,(v,k)=>v.map(x=>(1-alpha)*x+alpha*(third&&k%3===0?0:ranking(x,false)[0].c)));
}
function society(fix,seed) {
 const r=stream(seed),data=series(100,()=>[3,3,2,3,9,10,2,3,3].map(n=>1+Math.floor(n*r())));
 const bad=v=>v[4]===1&&v[8]===3,flags=data.filter(bad).length;
 if(fix)data.forEach(v=>{if(bad(v))v[8]=0});
 return {data,flags,remaining:data.filter(bad).length,counts:[1,2,3].map(i=>data.filter(v=>v[0]===i).length)};
}
