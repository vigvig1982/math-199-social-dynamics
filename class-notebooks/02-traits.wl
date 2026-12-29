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

(* Reproduce the printed Week 2 table *)
Module[{p = {{0.881413, 0.181119, 0.722434, 0.82998, 0.209058}, {0.901363, 0.968294, 0.0807961, 0.476526, 0.10752}, {0.224585, 0.135859, 0.111739, 0.243507, 0.8152}, {0.186875, 0.86978, 0.490492, 0.437777, 0.15038}, {0.107833, 0.602624, 0.778685, 0.726556, 0.791605}, {0.0201371, 0.559071, 0.360266, 0.605496, 0.388032}, {0.482568, 0.0608308, 0.739329, 0.864174, 0.213626}, {0.640713, 0.658947, 0.416439, 0.0339206, 0.50341}, {0.474137, 0.749532, 0.0229643, 0.690056, 0.547794}, {0.318378, 0.814821, 0.802079, 0.210363, 0.299422}, {0.477544, 0.839059, 0.75452, 0.0151985, 0.342627}, {0.53444, 0.13974, 0.462637, 0.613941, 0.830663}, {0.0704187, 0.28123, 0.4561, 0.446802, 0.00143676}, {0.71524, 0.435339, 0.809127, 0.129313, 0.615899}, {0.428311, 0.633253, 0.567103, 0.880529, 0.51911}},flags},flags = Map[Function[r,First[r]>0.6],p];
  {MatrixForm[p],MatrixPlot[p,Mesh->True],Part[p,5],Pick[Range[15],flags,True],Count[flags,True]/Length[p]}]
