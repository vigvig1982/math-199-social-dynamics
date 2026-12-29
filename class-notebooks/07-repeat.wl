(* Retry on the same network *)
BlockRandom[SeedRandom[199];
  Module[{edges = {{1,2},{1,3},{2,4},{3,4},{4,5},{5,6},{5,7},{7,8}},p = 0.5,step,counts},step = Function[s,Union[s,Flatten[Select[edges,Function[e,Length[Intersection[s,e]]==1 && RandomReal[]<p]]]]];
  counts = Table[Length[Nest[step,{1},5]],{200}];
  {Counts[counts],N[Mean[counts]],MinMax[counts]}]]

(* Random connections *)
BlockRandom[SeedRandom[199];
  Module[{n = 20,q = 0.1,links},links = Subsets[Range[n],{2}];
  {q*Binomial[n,2],Table[Length[Select[links,Function[e,RandomReal[]<q]]],{20}]}]]
