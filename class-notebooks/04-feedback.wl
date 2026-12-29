(* State, measurement and return *)
Module[{x = 0.3,u = 0.6,y},Table[x = Cos[x^2+u^2];
  y = Sin[x^2];
  u = Cosh[y/(1+y)];
  {x,y,u},{k,1,20}]]

(* A reproducible random start *)
BlockRandom[SeedRandom[199];
  Module[{x0 = RandomReal[],u0 = RandomReal[],run},run = Function[w,Module[{x = x0,u = u0,y},Table[x = Cos[x^2+u^2];
  y = Sin[x^2];
  u = (1-w)*u0+w*Cosh[y/(1+y)];
  x,{k,1,50}]]];
  {x0,u0,ListLinePlot[Map[run,{0,0.5,1}],PlotLegends->{"fixed","half","full"},AxesLabel->{"step","state"}]}]]

(* Class table with a movable horizon *)
BlockRandom[SeedRandom[199];
  With[{a = RandomReal[],b = RandomReal[]},Manipulate[Module[{x = a,u = b,y},MatrixForm[Table[x = Cos[x^2+u^2];
  y = Sin[x^2];
  u = Cosh[y/(1+y)];
  {k,x,y,u},{k,1,n}]]],{n,2,50,1}]]]
