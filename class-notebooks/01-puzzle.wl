(* Counting once *)
Module[{log = {1,2,3,4,4}}, {Length[log], DeleteDuplicates[log], Length[DeleteDuplicates[log]]/8}]
