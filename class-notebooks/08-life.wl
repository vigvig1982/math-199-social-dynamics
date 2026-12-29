(* One synchronous generation *)
Module[{a = {{0,0,0},{1,1,1},{0,0,0}},b},b = ListCorrelate[{{1,1,1},{1,0,1},{1,1,1}},ArrayPad[a,1]];
  {MatrixForm[b],MatrixForm[MapThread[Function[{x,k},Boole[k==3 || (k==2 && x==1)]],{a,b},2]]}]

(* The five-cell experiment *)
Module[{seed = {{0,1,1},{1,1,0},{0,1,0}},step,h,measure},step = Function[a,MapThread[Function[{x,k},Boole[k==3 || (k==2 && x==1)]],{a,ListCorrelate[{{1,1,1},{1,0,1},{1,1,1}},ArrayPad[a,1]]},2]];
  h = NestList[step,ArrayPad[seed,39],80];
  measure = Function[a,Module[{p = Position[a,1]},If[p=={},{0,0,False},{Length[p],Apply[Times,Map[Function[v,Max[v]-Min[v]+1],Transpose[p]]],Min[Flatten[p]]==1 || Max[Flatten[p]]==Length[a]}]]];
  {ArrayPlot[Last[h]],Map[measure,Take[h,{1,81,10}]],ListLinePlot[Map[Function[a,Total[Flatten[a]]],h],DataRange->{0,80},AxesLabel->{"time","live"}]}]
