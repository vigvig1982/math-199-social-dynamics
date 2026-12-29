(* Read the classroom graph *)
Module[{g = Graph[{"a","b","c","d","e","f","g"},Map[Function[e,Apply[UndirectedEdge,e]],{{"a","b"},{"a","c"},{"b","c"},{"c","d"},{"d","e"},{"d","f"},{"e","f"}}],VertexLabels->"Name"]},{g,VertexDegree[g],EdgeCount[g],ConnectedComponents[g],MatrixForm[Normal[AdjacencyMatrix[g]]]}]

(* Twenty drawings *)
BlockRandom[SeedRandom[199];
  Module[{n = 20,v,graphs},v = Range[n];
  graphs = Table[SimpleGraph[Graph[v,Table[UndirectedEdge[i,RandomChoice[DeleteCases[v,i]]],{i,v}]]],{20}];
  {First[graphs],Map[EdgeCount,graphs],Map[Function[g,Length[ConnectedComponents[g]]],graphs]}]]
