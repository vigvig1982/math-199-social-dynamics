(* Three orbits *)
Module[{a,b,c},a = NestList[Function[x,2*x+1],1,20];
  b = NestList[Function[x,4*x*(1-x)],0.2,20];
  c = NestList[Function[x,x/2],0.3,50];
  {a,Map[PrimeQ,a],ListLinePlot[b,DataRange->{0,20},AxesLabel->{"step","state"}],ListLinePlot[c,DataRange->{0,50},PlotRange->All]}]

(* Quarter turns *)
Module[{v = {{-1,1},{0,2},{1,1}}},Graphics[Table[{Opacity[0.45],Triangle[Map[Function[p,1.15^(-k)*Dot[RotationMatrix[k*Pi/2],p]],v]]},{k,0,5}],Axes->True,PlotRange->3]]

(* Two extensions *)
{FullSimplify[4*Sin[Pi*t]^2*(1-Sin[Pi*t]^2)==Sin[2*Pi*t]^2],MandelbrotSetPlot[]}

(* Plot a rule and iterate the trigonometric example *)
Module[{h = Function[x,4*x*(1-x)],g = Function[t,4*Sin[Pi*t]^2*(1-Sin[Pi*t]^2)]},{Plot[h[x],{x,0,1}],Plot[g[t],{t,0,2*Pi}],Rest[NestList[g,7.2,20]]}]

(* Rotate the initial triangle *)
Manipulate[With[{v = {{-1,1},{0,2},{1,1}}},Graphics[{Opacity[0.5],Triangle[v],Triangle[Map[Function[p,Dot[RotationMatrix[t],p]],v]]},Axes->True,GridLines->Automatic,PlotRange->3]],{t,0,2*Pi}]

(* VignonFractal from the extended printout *)
Module[{v = {{-1,1},{0,2},{1,1}},vf},vf = Function[{a,n},Graphics[Table[Triangle[Map[Function[p,a^(-k)*Dot[RotationMatrix[k*Pi/n],p]],v]],{k,-100,100}]]];
  {vf[1.2,2],Manipulate[vf[b,j],{b,1,2,0.01},{j,1,10,1},SaveDefinitions->True]}]

(* Tipping point and all three initial conditions *)
Module[{f = Function[x,3*x^2-2*x^3],h},h = Map[Function[s,NestList[f,s,20]],{0.49,0.5,0.51}];
  {Plot[f[x],{x,-2,2}],Factor[f[x]-x],h,ListLinePlot[h,DataRange->{0,20},PlotRange->{0,1},PlotLegends->{"0.49","0.50","0.51"}]}]

(* Rotation without scaling *)
Table[MatrixForm[N[Dot[RotationMatrix[k],{1,1}]]],{k,1,100}]

(* Build the extended parameter table *)
Module[{v = {{-1,1},{0,2},{1,1}},vf,full = False},vf = Function[{a,n},Graphics[Table[Triangle[Map[Function[p,a^(-k)*Dot[RotationMatrix[k*Pi/n],p]],v]],{k,-100,100}]]];
  If[full,Table[vf[a,n],{a,1,2,0.01},{n,1,10}],vf[1.2,2]]]
