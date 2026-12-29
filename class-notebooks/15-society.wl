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

(* Use the nine classroom lists and retrieve labels *)
BlockRandom[SeedRandom[199];
  Module[{fields,person,society},fields = {{"Working class","Middle class","Upperclass"},{"Minority","Mixed","Majority"},{"Left","Right"},{"Muslim","Christian","Atheist"},{"0-10","11-20","21-30","31-40","41-50","51-60","61-70","71-80",">80"},Map[ToString,Range[10]],{"Married","Not Married"},{"Part time","Full time","Unemployed"},{"HS","College","Graduate"}};
  person = Map[Function[f,RandomChoice[f]],fields];
  society = Table[Map[Function[f,RandomChoice[f]],fields],{100}];
  {person,Dimensions[society],Counts[Part[society,All,1]]}]]
