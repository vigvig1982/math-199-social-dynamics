(* Three orbits *)
Module[{a,b,c},a = NestList[Function[x,2*x+1],1,20];
  b = NestList[Function[x,4*x*(1-x)],0.2,20];
  c = NestList[Function[x,x/2],0.3,50];
  {a,Map[PrimeQ,a],ListLinePlot[b,DataRange->{0,20},AxesLabel->{"step","state"}],ListLinePlot[c,DataRange->{0,50},PlotRange->All]}]

(* Quarter turns *)
Module[{v = {{-1,1},{0,2},{1,1}}},Graphics[Table[{Opacity[0.45],Triangle[Map[Function[p,1.15^(-k)*Dot[RotationMatrix[k*Pi/2],p]],v]]},{k,0,5}],Axes->True,PlotRange->3]]

(* Two extensions *)
{FullSimplify[4*Sin[Pi*t]^2*(1-Sin[Pi*t]^2)==Sin[2*Pi*t]^2],MandelbrotSetPlot[]}
