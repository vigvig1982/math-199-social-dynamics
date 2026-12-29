(* Read one table *)
BlockRandom[SeedRandom[199];
  Module[{p = RandomReal[{0,1},{15,5}]}, {MatrixForm[p],MatrixPlot[p],Count[Map[Function[r,Part[r,1]>0.6],p],True],Count[Map[Function[r,Part[r,2]>=0.4],p],True]}]]

(* One row, three tests *)
BlockRandom[SeedRandom[199];
  Module[{p = RandomReal[{0,1},{2000,5}],hits}, hits = Map[Function[r,Boole[Part[r,1]>0.6]],p];
  {ListLinePlot[Accumulate[hits]/Range[2000],PlotRange->{0,1},AxesLabel->{"n","share"}],N[Count[Map[Function[r,Part[r,5]>=0.6],p],True]/2000],N[Count[Map[Function[r,Part[r,2]>=0.7 && Part[r,4]>=0.8 && Part[r,5]<=0.2],p],True]/2000]}]]
