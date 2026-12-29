// Combine models, figures, studio, the recorded table and this file in check.py. Only Node's standard library is used.
const assert=require('node:assert/strict');
function close(a,b){assert(Math.abs(a-b)<1e-8,[a,b].join(' vs '))}
assert.equal(logEntries.flat().length,9);
assert.equal(new Set(logEntries.flat()).size,8);
assert.deepEqual(traits(15,0,199).p,traits(2000,0,199).p.slice(0,15));
assert(traits(2,3,5).check([0,.7,0,.8,.2]));
assert(!traits(2,3,5).check([1,.69,1,.99,.01]));
assert.deepEqual(orbit(0,4),[1,3,7,15,31]);close(orbit(2,2)[2],.9216);close(orbit(3,4)[4][1][1],2/1.15**4);
close(feedback(0,0,1,2)[1][0],1);
for(const w of [0,.5,1])for(const [x,y,u] of feedback(.3,.6,w,50).slice(1)){assert(x>=-1&&x<=1&&y>=0&&y<=1&&u>=0&&u<1.2)}
for(const b of [true,false])for(const g of [true,false]){
 const a=adjacency(b,g);assert.equal(sum(a.degree),2*a.edges.length);
 assert.equal(a.components,b?(g?1:2):(g?2:3));for(let i=0;i<7;i++)for(let j=0;j<7;j++)assert.equal(a.matrix[i][j],a.matrix[j][i])
}
assert.deepEqual(adjacency(true,false).degree,[2,2,3,3,2,2,0]);
assert.deepEqual(spread(5,true).map(z=>z.length),[1,3,4,5,7,8]);
assert.equal(spread(8,false)[8].length,4);
for(let k=1;k<=8;k++)for(const b of [true,false])assert.equal(spread(8,b,k)[8].length,b?8:4);
assert.equal(repeat(5,true,1,25,1).mean,8);assert.equal(repeat(5,true,0,25,1).mean,1);
assert.equal(sum(repeat(5,false,.5,500,2).freq),500);
const board=(i,t)=>life(i,t,false).xy.map(a=>a.join(',')).sort();
assert.deepEqual(board(1,1),board(1,0));assert.notDeepEqual(board(2,1),board(2,0));assert.deepEqual(board(2,2),board(2,0));
assert.deepEqual(board(3,4),life(3,0,false).xy.map(([x,y])=>[x+1,y+1].join(',')).sort());
let R=life(0,80,false);assert.equal(R.history[0],5);assert(!R.touched);
console.log('R-pentomino',R.history.filter((_,k)=>k%10===0),R.area);
assert(birds(500,true,199).inside<=birds(500,false,199).inside);
for(let i=0;i<6;i++){
 close(opinions(.15,1)[1][i],[.15,.2,.25,.75,.8,.85][i]);
 close(opinions(1,1)[1][i],.5);close(opinions(.15,2)[2][i],i<3?.2:.8);
}
let c=cooperate(true,3,1);
assert.equal(c.score[3],15);assert.equal(c.score[7],10);assert.equal(c.next[7],1);
assert.equal(sum(cooperate(false,2,1).score),30);
for(let k=0;k<128;k++){let s=series(7,i=>(k>>i)&1);assert.equal(cooperate(false,2,5,s).s.length,7)}
for(const d of [true,false])for(let growth of [0,.015,.03]){
 const r=economy(100,d,growth,42);
 assert.equal(r.edges.length,230);assert.equal(new Set(r.edges.map(e=>e.join('-'))).size,230);
 assert(r.maxError<1e-7);assert.equal(sum(r.counts),100);assert(r.ordered[0]>=0);
 if(r.floor===0)close(r.total,r.history[0].total*(1+growth)**100)
}
assert.equal(ranking(.2,false)[0].i,2);assert.equal(ranking(.2,true)[0].i,3);
assert.deepEqual(exposure(.25,true,2),exposure(.25,false,2));assert.notDeepEqual(exposure(.25,true,3)[3],exposure(.25,false,3)[3]);
assert.deepEqual(exposure(0,true,15)[15],exposure(0,true,15)[0]);
for(const a of [0,.1,.5,1])assert(exposure(a,true,30).flat().every(x=>x>=-1&&x<=1));
assert.deepEqual(society(true,199).counts,society(false,199).counts);
assert.equal(sum(society(false,199).counts),100);assert.equal(society(true,199).remaining,0);
assert.deepEqual(R.history.filter((_,i)=>[0,4,20,40,80].includes(i)),[5,8,32,33,67]);
assert.deepEqual(R.areas.filter((_,i)=>[0,4,20,40,80].includes(i)),[9,16,96,176,817]);
assert.equal(life(4,4,false).area,0);assert.equal(life(5,80,false).area,0);
for(let q of [0,4])assert.deepEqual(life(q,80,false,121).history,life(q,80,false,81).history);
assert.deepEqual(classRows.flatMap((r,i)=>r[0]>.6?[i+1]:[]),[1,2,8,14]);
for(const sample of [0,1,2])for(const test of [0,1,2,3]){
 const a=traitSample({sample,n:15,test,seed:199});close(a.k,a.p.filter(a.check).length);close(a.history[14],a.k/15);
}
assert.equal(tip(.5),.5);assert(tip(.49)<.49&&tip(.51)>.51);
assert.deepEqual(orbit(0,4).map(prime199),[false,true,true,false,true]);
conf([0,0,.3,.6,1],.4).forEach((x,i)=>close(x,[.1,.1,9/40,19/30,.8][i]));
close(sum(conf([.1,.2,.4],.25))/3,41/180);
assert.equal(bandInfo(0)[3],6);assert.equal(bandInfo(.15)[3],2);assert.equal(bandInfo(1)[3],1);
assert.equal(graphRun(20,199,0).parts.length,20);assert.equal(graphRun(20,199,1).edges.length,190);
for(let n of [20,700])assert(graphRun(n,199,null).adj.every(z=>z.size>=1));
assert.deepEqual(cooperate(false,2,1).score,[-4,16,0,-6,8,16,0]);
let finals=Array(8).fill(0);
for(let k=0;k<128;k++){
 let p=series(7,i=>(k>>i)&1),bounds=129;
 while(bounds-->0){let q=cooperate(false,2,1,p).next;if(p.join()===q.join())break;p=q}
 assert(bounds>=0);finals[sum(p)]++
}
assert.deepEqual(finals,[118,0,0,0,3,2,0,5]);
assert.equal(cooperate(true,3,1,null,true).next[7],0);
console.log('15 model checks passed, including all 128 seven-player starting states.');
