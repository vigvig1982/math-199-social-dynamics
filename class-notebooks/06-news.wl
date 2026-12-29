(* Eight people *)
Module[{g,step,sets},g = Graph[Range[8],Map[Function[e,Apply[UndirectedEdge,e]],{{1,2},{1,3},{2,4},{3,4},{4,5},{5,6},{5,7},{7,8}}],VertexLabels->"Name"];
  step = Function[s,Union[s,Flatten[Map[Function[i,AdjacencyList[g,i]],s]]]];
  sets = NestList[step,{1},5];
  {g,sets,Map[Length,sets]}]

(* A larger society *)
BlockRandom[SeedRandom[199];
  Module[{v = Range[300],g,step,history},g = SimpleGraph[Graph[v,Table[UndirectedEdge[i,RandomChoice[v]],{i,v}]]];
  step = Function[s,Union[s,Flatten[Map[Function[i,AdjacencyList[g,i]],s]]]];
  history = FixedPointList[step,{1},300];
  {Map[Length,history],Length[First[Select[ConnectedComponents[g],Function[z,MemberQ[z,1]]]]],Last[history]==Sort[First[Select[ConnectedComponents[g],Function[z,MemberQ[z,1]]]]]}]]

(* Inspect the unmerged neighborhoods *)
Module[{g,first,groups},g = Graph[Range[8],Map[Function[e,Apply[UndirectedEdge,e]],{{1,2},{1,3},{2,4},{3,4},{4,5},{5,6},{5,7},{7,8}}]];
  first = Sort[VertexList[NeighborhoodGraph[g,1]]];
  groups = Map[Function[i,Sort[VertexList[NeighborhoodGraph[g,i]]]],first];
  {first,groups,Length[Flatten[groups]],Union[Flatten[groups]]}]
