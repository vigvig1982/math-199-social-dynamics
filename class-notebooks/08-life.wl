(* One synchronous generation *)
Module[{a = {{0,0,0},{1,1,1},{0,0,0}},b},b = ListCorrelate[{{1,1,1},{1,0,1},{1,1,1}},ArrayPad[a,1]];
  {MatrixForm[b],MatrixForm[MapThread[Function[{x,k},Boole[k==3 || (k==2 && x==1)]],{a,b},2]]}]

(* The five-cell experiment *)
Module[{seed = {{0,1,1},{1,1,0},{0,1,0}},step,h,measure},step = Function[a,MapThread[Function[{x,k},Boole[k==3 || (k==2 && x==1)]],{a,ListCorrelate[{{1,1,1},{1,0,1},{1,1,1}},ArrayPad[a,1]]},2]];
  h = NestList[step,ArrayPad[seed,39],80];
  measure = Function[a,Module[{p = Position[a,1]},If[p=={},{0,0,False},{Length[p],Apply[Times,Map[Function[v,Max[v]-Min[v]+1],Transpose[p]]],Min[Flatten[p]]==1 || Max[Flatten[p]]==Length[a]}]]];
  {ArrayPlot[Last[h]],Map[measure,Take[h,{1,81,10}]],ListLinePlot[Map[Function[a,Total[Flatten[a]]],h],DataRange->{0,80},AxesLabel->{"time","live"}]}]

(* Compare both seeds at the five workshop times *)
Module[{seed = {{0,1,1},{1,1,0},{0,1,0}},step,h,measure,j,stats,times},step = Function[a,MapThread[Function[{x,k},Boole[k==3 || (k==2 && x==1)]],{a,ListCorrelate[{{1,1,1},{1,0,1},{1,1,1}},ArrayPad[a,1]]},2]];
  h = NestList[step,ArrayPad[seed,39],80];
  j = NestList[step,ArrayPad[ReplacePart[seed,{2,2}->0],39],80];
  measure = Function[a,Module[{p = Position[a,1]},If[p=={},{0,0,False},{Length[p],Apply[Times,Map[Function[v,Max[v]-Min[v]+1],Transpose[p]]],Min[Flatten[p]]==1 || Max[Flatten[p]]==Length[a]}]]];
  stats = Map[Function[history,Map[measure,history]],{h,j}];
  times = {0,4,20,40,80};
  {Prepend[Table[{t,Part[stats,1,t+1,1],Part[stats,1,t+1,2],Part[stats,2,t+1,1],Part[stats,2,t+1,2]},{t,times}],{"t","N","A","changed N","changed A"}],MemberQ[Flatten[Part[stats,All,All,3]],True],GraphicsGrid[Table[ArrayPlot[Part[history,t+1],PlotLabel->Row[{"t = ",t}]],{history,{h,j}},{t,{0,20,80}}]],Table[ListLinePlot[Part[stats,All,All,i],DataRange->{0,80},PlotRange->All,PlotLegends->{"R","center removed"},AxesLabel->{"time",Part[{"population","area"},i]}],{i,2}]}]
