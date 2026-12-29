(* Two policies *)
Module[{v = {-9,-6,-1,1,6,9}/10,items = {-5,-2,0,2,5}/5,a = 1/4,run},run = Function[alt,FoldList[Function[{x,t},Map[Function[z,(1-a)*z+a*If[alt && Mod[t,3]==0,0,First[MinimalBy[items,Function[c,Abs[z-c]]]]]],x]],v,Range[12]]];
  {N[run[False]],N[run[True]],ListLinePlot[Map[Function[history,Map[Function[x,Max[x]-Min[x]],history]],{run[False],run[True]}],DataRange->{0,12},PlotLegends->{"nearest","third"},AxesLabel->{"round","range"}]}]
