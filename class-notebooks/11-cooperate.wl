(* Seven players and all 128 starts *)
Module[{edges = {{1,2},{1,6},{2,3},{2,6},{2,4},{3,5},{3,6},{3,7},{4,5},{4,6},{5,6},{5,7},{6,7}},a,nbr,step,s = {1,0,0,1,0,0,0}},a = Normal[AdjacencyMatrix[Graph[Range[7],Map[Function[e,Apply[UndirectedEdge,e]],edges]]]];
  nbr = Function[i,Union[{i},Flatten[Position[Part[a,i],1]]]];
  step = Function[x,Module[{score = 8*Dot[a,x]-2*x*Map[Total,a]},Table[With[{top = MaximalBy[nbr[i],Function[j,Part[score,j]]]},If[MemberQ[Part[x,top],Part[x,i]],Part[x,i],Part[x,First[top]]]],{i,7}]]];
  {NestList[step,s,4],Counts[Map[Function[x,Total[Nest[step,x,4]]],Tuples[{0,1},7]]]}]

(* Eight players with a ledger *)
Module[{edges = {{1,4},{2,4},{2,7},{3,4},{3,5},{4,5},{4,6},{5,8},{6,7},{7,8}},a,step},a = Normal[AdjacencyMatrix[Graph[Range[8],Map[Function[e,Apply[UndirectedEdge,e]],edges]]]];
  step = Function[state,Module[{x = First[state],score},score = Last[state]+5*Dot[a,x]-3*x*Map[Total,a];
  {Table[Part[x,Min[MaximalBy[Flatten[Position[Part[a,i],1]],Function[j,Part[score,j]]]]],{i,8}],score}]];
  NestList[step,{{1,1,0,0,1,0,1,0},ConstantArray[0,8]},4]]

(* Two controls for convergence *)
{NestList[Reverse,{1,0},5],Table[{k,ConstantArray[2*(5-3)*k,3]},{k,0,5}]}

(* Continue past the fifth round *)
Module[{edges = {{1,2},{1,6},{2,3},{2,6},{2,4},{3,5},{3,6},{3,7},{4,5},{4,6},{5,6},{5,7},{6,7}},a,nbr,step,follow,rows,cost = 2},a = Normal[AdjacencyMatrix[Graph[Range[7],Map[Function[e,Apply[UndirectedEdge,e]],edges]]]];
  nbr = Function[i,Union[{i},Flatten[Position[Part[a,i],1]]]];
  step = Function[x,Module[{score = 8*Dot[a,x]-cost*x*Map[Total,a]},Table[With[{top = MaximalBy[nbr[i],Function[j,Part[score,j]]]},If[MemberQ[Part[x,top],Part[x,i]],Part[x,i],Part[x,First[top]]]],{i,7}]]];
  follow = Function[x,Module[{p = x,h = {},j},While[MemberQ[h,p]==False,h = Append[h,p];
  p = step[p]];
  j = First[FirstPosition[h,p]];
  {x,j-1,Length[h]-j+1,p,Total[p]}]];
  rows = Map[follow,Tuples[{0,1},7]];
  {Counts[Part[rows,All,3]],Counts[Part[Select[rows,Function[r,Part[r,3]==1]],All,5]],rows}]
