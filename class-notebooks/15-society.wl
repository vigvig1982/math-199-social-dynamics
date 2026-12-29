(* Generate rows and count *)
BlockRandom[SeedRandom[199];
  Module[{sizes = {3,3,2,3,9,10,2,3,3},p,flag,clean},p = Table[Map[Function[n,RandomChoice[Range[n]]],sizes],{100}];
  flag = Function[r,Part[r,5]==1 && Part[r,9]==3];
  clean = Map[Function[r,If[flag[r],ReplacePart[r,9->0],r]],p];
  {Take[p,5],Counts[Part[p,All,1]],Length[Select[p,flag]],Length[Select[clean,flag]],Part[p,All,1]==Part[clean,All,1]}]]

(* A final experiment with replication *)
BlockRandom[SeedRandom[199];
  Module[{n = 100,v,run},v = Range[n];
  run = Function[p,Module[{g,edges},edges = Select[Subsets[v,{2}],Function[e,RandomReal[]<p]];
  g = Graph[v,Map[Function[e,Apply[UndirectedEdge,e]],edges]];
  Length[First[Select[ConnectedComponents[g],Function[z,MemberQ[z,1]]]]]]];
  Table[With[{runs = Table[run[p],{20}]},{p,Median[runs],MinMax[runs],runs}],{p,{0.01,0.02,0.04}}]]]
