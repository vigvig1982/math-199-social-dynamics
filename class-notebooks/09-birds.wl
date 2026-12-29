(* Positions and directions *)
BlockRandom[SeedRandom[199];
  Module[{u = RandomReal[{0,1},50],a = RandomReal[{0,2*Pi},50],v = RandomReal[{-1,1},{50,2}],pos,p,q},pos = Function[r,Transpose[{r*Cos[a],r*Sin[a]}]];
  p = pos[u];
  q = pos[Sqrt[u]];
  {First[p],First[v],Map[Function[z,Count[Map[Function[b,Norm[b]<=0.5],z],True]],{p,q}],GraphicsRow[Map[Function[z,Graphics[{Circle[],Circle[{0,0},0.5],Point[z]},PlotRange->1.05]],{p,q}]]}]]

(* One red point and a second drawing of forty *)
BlockRandom[SeedRandom[199];
  Module[{disk,make,p,q},disk = RegionPlot[x^2+y^2<=1,{x,-2,2},{y,-2,2},GridLines->Automatic];
  make = Function[n,Table[With[{r = RandomReal[],t = RandomReal[{0,2*Pi}]},{r*Cos[t],r*Sin[t]}],{n}]];
  p = First[make[1]];
  q = Map[Point,make[40]];
  {Show[disk,Graphics[{Red,Point[p]}]],Show[disk,Graphics[q]]}]]
