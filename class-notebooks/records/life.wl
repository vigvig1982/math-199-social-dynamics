(* 1. Define the simultaneous update *)
ClearAll[LifeStep];
LifeStep[a_List?MatrixQ] := Module[{p, rows, cols},
  {rows, cols} = Dimensions[a];
  p = ArrayPad[a, 1, 0];
  Table[
    With[{n = Total[Flatten[p[[r ;; r + 2, c ;; c + 2]]]]
               - p[[r + 1, c + 1]]},
      Boole[n == 3 || (a[[r, c]] == 1 && n == 2)]
    ],
    {r, rows}, {c, cols}
  ]
];

(* 2. Center the seeds *)
ClearAll[PlaceSeed];
PlaceSeed[seed_, size_: 81] := Module[{a, d, start},
  d = Dimensions[seed];
  start = Floor[(size - d)/2] + 1;
  a = ConstantArray[0, {size, size}];
  a[[start[[1]] ;; start[[1]] + d[[1]] - 1,
     start[[2]] ;; start[[2]] + d[[2]] - 1]] = seed;
  a
];
block = {{1, 1}, {1, 1}};
blinker = {{0, 0, 0}, {1, 1, 1}, {0, 0, 0}};
glider = {{0, 1, 0}, {0, 0, 1}, {1, 1, 1}};
rSeed = {{0, 1, 1}, {1, 1, 0}, {0, 1, 0}};
size = 81;
steps = 80;

(* 3. Five validation checks *)
b = PlaceSeed[block, size];
o = PlaceSeed[blinker, size];
g = PlaceSeed[glider, size];
checks = <|
  "Empty stays empty" ->
    (LifeStep[ConstantArray[0, {5, 5}]] === ConstantArray[0, {5, 5}]),
  "Block is fixed" -> (LifeStep[b] === b),
  "Blinker changes after one step" -> (LifeStep[o] =!= o),
  "Blinker returns after two" -> (Nest[LifeStep, o, 2] === o),
  "Glider moves down and right after four" ->
    (Position[Nest[LifeStep, g, 4], 1] ===
     (# + {1, 1} & /@ Position[g, 1]))
|>;
checks
(* All five values should be True. *)

(* 4. Population, area and edges *)
ClearAll[Population, BoxArea, EdgeLiveQ];
Population[a_] := Total[Flatten[a]];
BoxArea[a_] := Module[{p = Position[a, 1]},
  If[p === {}, 0,
    Times @@ ((Max[#] - Min[#] + 1 &) /@ Transpose[p])]
];
EdgeLiveQ[a_] := MemberQ[
  Join[First[a], Last[a], a[[All, 1]], a[[All, -1]]], 1];
initial = PlaceSeed[rSeed, size];
history = NestList[LifeStep, initial, steps];
(* history[[t + 1]] is generation t; the initial state is t = 0. *)
sampleTimes = {0, 4, 20, 40, 80};
measurements = Table[
  {t, Population[history[[t + 1]]], BoxArea[history[[t + 1]]]},
  {t, sampleTimes}
];
measurementTable = Grid[
  Prepend[measurements, {"t", "Live cells N(t)", "Box area A(t)"}],
  Frame -> All];
boundaryTouched = AnyTrue[history, EdgeLiveQ];
(* If True, repeat on a larger grid before drawing conclusions. *)
Column[{measurementTable, Row[{"Boundary touched: ", boundaryTouched}]}]

(* 5. Snapshots and plots *)
snapshots = GraphicsRow[
  Table[ArrayPlot[history[[t + 1]],
    ColorRules -> {0 -> White, 1 -> Black}, Frame -> False,
    PlotLabel -> Row[{"t = ", t}]], {t, {0, 20, 80}}],
  ImageSize -> 900];
populationPlot = ListLinePlot[
  Transpose[{Range[0, steps], Population /@ history}],
  Frame -> True, FrameLabel -> {"Generation t", "Live cells N(t)"},
  PlotRange -> All, ImageSize -> 550];
areaPlot = ListLinePlot[
  Transpose[{Range[0, steps], BoxArea /@ history}],
  Frame -> True, FrameLabel -> {"Generation t", "Bounding-box area A(t)"},
  PlotRange -> All, ImageSize -> 550];
Column[{snapshots, populationPlot, areaPlot}]
(* Optional animation, evaluated in a separate input cell:
ListAnimate[ArrayPlot[#, ColorRules -> {0 -> White, 1 -> Black},
  Frame -> False, ImageSize -> 400] & /@ history]
*)

(* 6. Remove the center and compare *)
changedSeed = rSeed;
changedSeed[[2, 2]] = 0;
changedHistory = NestList[LifeStep, PlaceSeed[changedSeed, size], steps];
comparison = Table[
  {t, Population[history[[t + 1]]],
   Population[changedHistory[[t + 1]]],
   BoxArea[history[[t + 1]]], BoxArea[changedHistory[[t + 1]]]},
  {t, sampleTimes}
];
comparisonTable = Grid[Prepend[comparison,
  {"t", "Original N", "Changed N", "Original A", "Changed A"}],
  Frame -> All];
changedBoundaryTouched = AnyTrue[changedHistory, EdgeLiveQ];
Column[{comparisonTable,
  Row[{"Changed run boundary touched: ", changedBoundaryTouched}]}]

(* 7. Optional file export *)
(*
(* Save your notebook first. Files go beside that notebook. *)
outDir = NotebookDirectory[];
Export[FileNameJoin[{outDir, "life-snapshots.png"}], snapshots];
Export[FileNameJoin[{outDir, "life-population.png"}], populationPlot];
Export[FileNameJoin[{outDir, "life-area.png"}], areaPlot];
Export[FileNameJoin[{outDir, "life-comparison.csv"}],
  Prepend[comparison,
    {"t", "Original N", "Changed N", "Original A", "Changed A"}]];
(* Attach the PNG figures to the lab page and copy the table there.
   Keep your .nb file as the reproducible computational record. *)
*)
