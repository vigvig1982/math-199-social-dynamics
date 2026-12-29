(* Bounded confidence *)
Module[{v = {1,2,3,7,8,9}/10,e = 15/100,step},step = Function[x,Map[Function[a,Mean[Select[x,Function[b,Abs[a-b]<=e]]]],x]];
  N[NestList[step,v,5]]]

(* Self-weight in a conversation *)
Module[{s = 3/4,pair = {1/10,9/10}},NestList[Function[x,s*x+(1-s)*Reverse[x]],pair,5]]

(* The vanishing bridge and the shifted mean *)
Module[{step,p = {0,0,3/10,3/5,1},q = {1,2,4}/10},step = Function[{x,e},Map[Function[a,Mean[Select[x,Function[b,Abs[a-b]<=e]]]],x]];
  {step[p,2/5],Mean[q],Mean[step[q,1/4]]}]

(* Sweep the threshold and compare a second population *)
BlockRandom[SeedRandom[199];
  Module[{v = {1,2,3,7,8,9}/10,u,update,study,results},u = RandomInteger[{0,1000},30]/1000;
  update = Function[{p,e},Map[Function[a,Mean[Select[p,Function[b,Abs[b-a]<=e]]]],p]];
  study = Function[{p,e,n},Module[{z,change,width,bands},z = Nest[Function[x,update[x,e]],p,n];
  change = Max[Abs[update[z,e]-z]];
  width = Max[z]-Min[z];
  bands = 1+Count[Map[Function[d,d>1/10^8],Differences[Sort[z]]],True];
  {N[e],N[width],N[change],bands,Which[width<=1/10^8,"Consensus",change<=1/10^8,"Stationary groups",True,"Still changing"]}]];
  results = Table[study[v,e,20],{e,0,1,1/100}];
  {Part[results,{1,16,26,46,101}],ListPlot[Part[results,All,{1,2}],AxesLabel->{"tolerance","spread"}],study[u,1/5,40]}]]

(* Change one incoming link *)
Module[{s = 1/5,w = {1,3},p = {2/5,4/5}},NestList[Function[x,If[Total[w]==0,x,s*x+(1-s)*Dot[w,p]/Total[w]]],1/5,5]]
