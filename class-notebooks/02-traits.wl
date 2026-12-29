(* Read one table *)
BlockRandom[SeedRandom[199];
  Module[{p = RandomReal[{0,1},{15,5}]}, {MatrixForm[p],MatrixPlot[p],Count[Map[Function[r,Part[r,1]>0.6],p],True],Count[Map[Function[r,Part[r,2]>=0.4],p],True]}]]

(* One row, three tests *)
BlockRandom[SeedRandom[199];
  Module[{p = RandomReal[{0,1},{2000,5}],hits}, hits = Map[Function[r,Boole[Part[r,1]>0.6]],p];
  {ListLinePlot[Accumulate[hits]/Range[2000],PlotRange->{0,1},AxesLabel->{"n","share"}],N[Count[Map[Function[r,Part[r,5]>=0.6],p],True]/2000],N[Count[Map[Function[r,Part[r,2]>=0.7 && Part[r,4]>=0.8 && Part[r,5]<=0.2],p],True]/2000]}]]

(* Two rows, a mesh and four queries *)
BlockRandom[SeedRandom[199];
  Module[{examples = {{0.5,0.1,0.4,0.8,0.23},{0.2,0.3,0.9,0.8,0.7}},p,flags},p = RandomReal[{0,1},{15,5}];
  flags = Map[Function[x,x>0.6],Part[p,All,1]];
  {examples,Part[p,5],MatrixForm[p],MatrixPlot[p,Mesh->True],Part[p,All,1],flags,Count[flags,True],Count[flags,True]/Length[p],RandomInteger[{1,Length[p]}]}]]

(* Fresh populations at each size *)
BlockRandom[SeedRandom[199];
  Module[{pop,shares},pop = Function[n,RandomReal[{0,1},{n,5}]];
  shares = Table[With[{p = pop[m]},N[Count[Map[Function[x,x>0.6],Part[p,All,1]],True]/m]],{m,1,2000}];
  {Table[MatrixForm[pop[k]],{k,1,10}],Dimensions[pop[100]],ListPlot[Take[shares,200],AxesLabel->{"m","share"}],ListLinePlot[shares,PlotRange->{0,1},AxesLabel->{"m","share"}]}]]

(* Twenty repeated estimates of two events *)
BlockRandom[SeedRandom[199];
  Module[{estimate,runs},estimate = Function[test,Mean[Table[Mean[Table[With[{p = RandomReal[{0,1},{j,5}]},N[Count[Map[test,p],True]/j]],{j,1,m}]],{m,1,25}]]];
  runs = Table[{estimate[Function[r,Part[r,5]>=0.6]],estimate[Function[r,Part[r,2]>=0.7 && Part[r,4]>=0.8 && Part[r,5]<=0.2]]},{20}];
  {runs,Mean[runs],ListLinePlot[Transpose[runs],PlotRange->{0,1},AxesLabel->{"trial","share"}]}]]
