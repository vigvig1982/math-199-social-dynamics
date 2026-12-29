(* Rank five items *)
Module[{x = 1/5,items = {-1,-2/5,0,2/5,1},scores},scores = 1-Abs[x-items]/2;
  {scores,MaximalBy[Range[5],Function[j,Part[scores,j]]],First[MaximalBy[Range[5],Function[j,Part[scores,j]]]]}]
