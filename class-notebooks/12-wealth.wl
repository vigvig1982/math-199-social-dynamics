(* Audit a single exchange *)
Module[{w = {80,100},d},d = (Last[w]-First[w])/100;
  {w+{d,-d},Total[w],Total[w]*1.015}]

(* One hundred people, one hundred steps *)
BlockRandom[SeedRandom[42];
  Module[{n = 100,g,w0,adj,role,flow,step,h,growth = 0.015,equal = False},g = RandomGraph[{n,230}];
  adj = Table[AdjacencyList[g,i],{i,n}];
  w0 = RandomVariate[LogNormalDistribution[4.5,0.45],n];
  role = Function[{w,t},Map[Function[z,Which[z>=230*(1+growth)^t,3,z>=115*(1+growth)^t,2,True,1]],w]];
  flow = Function[{a,b,x,y},Which[a==b,0.01*(y-x),a>b,-flow[b,a,y,x],b==2,-Min[0.025*x,2.5],a==1,-Min[0.045*x,4],True,-Min[0.035*x,3.5]]];
  step = Function[state,Module[{w = First[state],t = Part[state,2],r,d,raw,b,pool,weights,floor},r = role[w,t];
  d = Table[Total[Table[flow[Part[r,i],Part[r,j],Part[w,i],Part[w,j]],{j,Part[adj,i]}]],{i,n}];
  raw = w+d;
  b = Map[Function[z,Max[0,z]],raw];
  floor = Total[b]-Total[raw];
  pool = 0.012*Total[b]+growth*Total[w];
  b = 0.988*b;
  weights = If[equal,ConstantArray[1,n],Table[Switch[Part[r,i],1,0.6,2,1.5+0.01*Part[b,i],3,3+0.04*Part[b,i]],{i,n}]];
  {b+pool*weights/Total[weights],t+1,floor}]];
  h = NestList[step,{w0,0,0},100];
  {Histogram[{w0,First[Last[h]]},30],Counts[role[First[Last[h]],100]],Map[Function[s,Total[TakeLargest[First[s],10]]/Total[First[s]]],Take[h,{1,101,10}]],Total[Part[h,All,3]]}]]

(* Follow a payment through the pool *)
Module[{w = {80,150},b,pool,weights},b = w+{-2,2};
  pool = 0.012*Total[b]+0.015*Total[w];
  b = 0.988*b;
  weights = {0.6,1.5+0.01*Last[b]};
  {b,pool,weights,b+pool*weights/Total[weights],b+pool/2}]
