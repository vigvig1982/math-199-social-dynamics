(* Bounded confidence *)
Module[{v = {1,2,3,7,8,9}/10,e = 15/100,step},step = Function[x,Map[Function[a,Mean[Select[x,Function[b,Abs[a-b]<=e]]]],x]];
  N[NestList[step,v,5]]]

(* Self-weight in a conversation *)
Module[{s = 3/4,pair = {1/10,9/10}},NestList[Function[x,s*x+(1-s)*Reverse[x]],pair,5]]

(* The vanishing bridge and the shifted mean *)
Module[{step,p = {0,0,3/10,3/5,1},q = {1,2,4}/10},step = Function[{x,e},Map[Function[a,Mean[Select[x,Function[b,Abs[a-b]<=e]]]],x]];
  {step[p,2/5],Mean[q],Mean[step[q,1/4]]}]
