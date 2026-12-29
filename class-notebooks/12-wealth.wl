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

(* Replay the network with the original visual encoding *)
BlockRandom[SeedRandom[42];
  Module[{n = 100,g,w0,adj,role,flow,step,h,growth = 0.015,equal = False,pos,edges,maxW},g = RandomGraph[{n,230}];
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
  pos = 20*Map[Rescale,Transpose[GraphEmbedding[g,"SpringElectricalEmbedding"]]];
  pos = Transpose[pos];
  edges = Map[Function[e,Line[Part[pos,Apply[List,e]]]],EdgeList[g]];
  maxW = Max[Flatten[Part[h,All,1]]];
  Manipulate[Module[{w = Part[h,k+1,1],r,radii,colors},r = role[w,k];
  radii = Map[Function[x,Rescale[Sqrt[x+10],{Sqrt[10],Sqrt[maxW+10]},{0.035,0.45}]],w];
  colors = {RGBColor[0.9,0.25,0.2],RGBColor[0.2,0.55,0.9],RGBColor[0.1,0.85,0.3]};
  Graphics[{{LightGray,Thin,edges},Table[{Part[colors,Part[r,i]],EdgeForm[Black],Disk[Part[pos,i],Part[radii,i]],Which[Part[r,i]==3 && Part[radii,i]>0.055,{Yellow,Disk[Part[pos,i],0.28*Part[radii,i]]},Part[r,i]==2 && Part[radii,i]>0.055,{White,Disk[Part[pos,i],0.22*Part[radii,i]]},True,Nothing]},{i,n}]},PlotRange->All,PlotRangePadding->0.5,ImageSize->560,PlotLabel->Column[{Row[{"t = ",k,"   Workers ",Count[r,1],"   Middle ",Count[r,2],"   Owners ",Count[r,3]}],Row[{"Total ",Round[Total[w],0.1],"   Owner cutoff ",Round[230*(1+growth)^k,0.1]}]}]]],{k,0,100,1},SaveDefinitions->True]]]
