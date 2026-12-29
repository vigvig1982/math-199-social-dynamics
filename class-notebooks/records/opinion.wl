(* 1. Enter six shares *)
ClearAll[initialOpinions, epsilon, rounds];

(* Fractions keep the threshold comparisons exact. *)
initialOpinions = {1/10, 1/5, 3/10, 7/10, 4/5, 9/10};
epsilon = 3/20;
rounds = 20;

{N[initialOpinions], N[epsilon]}

(* 2. Validate the inputs *)
ClearAll[validOpinionsQ, validThresholdQ];

validOpinionsQ[x_] :=
  ListQ[x] && Length[x] > 0 &&
    VectorQ[x, Function[value,
      NumberQ[value] && TrueQ[0 <= value <= 1]
    ]];

validThresholdQ[eps_] :=
  NumberQ[eps] && TrueQ[0 <= eps <= 1];

(* 3. Make one update *)
ClearAll[opinionStep];
opinionStep::input =
  "Use a nonempty list of real numbers in [0,1] and a threshold in [0,1].";

opinionStep[x_, eps_] := Module[{n, neighbors},
  If[!validOpinionsQ[x] || !validThresholdQ[eps],
    Message[opinionStep::input];
    Return[$Failed]
  ];
  n = Length[x];
  Table[
    neighbors = Select[Range[n],
      Function[j, TrueQ[Abs[x[[j]] - x[[i]]] <= eps]]
    ];
    Mean[x[[neighbors]]],
    {i, 1, n}
  ]
];

(* Expected: {0.15, 0.2, 0.25, 0.75, 0.8, 0.85}. *)
N[opinionStep[initialOpinions, epsilon]]

(* 4. Plot the trajectories *)
ClearAll[simulateOpinions, history, trajectories];
simulateOpinions::input =
  "Use valid opinions, a threshold in [0,1], and a nonnegative integer number of rounds.";

simulateOpinions[x_, eps_, steps_] := Module[{},
  If[!validOpinionsQ[x] || !validThresholdQ[eps] ||
      !IntegerQ[steps] || !TrueQ[steps >= 0],
    Message[simulateOpinions::input];
    Return[$Failed]
  ];
  NestList[Function[state, opinionStep[state, eps]], x, steps]
];

history = simulateOpinions[initialOpinions, epsilon, rounds];

(* Each row is a round; each column follows one person. *)
Print[TableForm[N[Take[history, 3]]]];

trajectories = ListLinePlot[
  Transpose[N[history]],
  DataRange -> {0, rounds},
  Frame -> True,
  FrameLabel -> {"Discussion round", "Opinion (0 to 1)"},
  PlotRange -> {{0, rounds}, {0, 1}},
  PlotLegends -> Table["Person " <> ToString[i],
    {i, Length[initialOpinions]}],
  PlotLabel -> "Bounded-confidence opinion dynamics",
  ImageSize -> Large
];
trajectories

(* 5. Measure spread, movement and bands *)
ClearAll[opinionSpread, opinionBands, opinionSummary];

opinionSpread[x_List] := Max[x] - Min[x];

(* Count numerical bands by gaps greater than tol in sorted opinions. *)
opinionBands[x_List, tol_] := Module[{sorted, gaps},
  sorted = Sort[N[x]];
  gaps = Rest[sorted] - Most[sorted];
  1 + Count[gaps, gap_ /; TrueQ[gap > tol]]
];

opinionSummary[h_List, eps_, tol_: 10^-8] :=
  Module[{last, next, change, spread, state},
    last = Last[h];
    next = opinionStep[last, eps];
    change = Max[Abs[N[next - last]]];
    spread = N[opinionSpread[last]];
    state = Which[
      spread <= tol, "Consensus to tolerance",
      change <= tol, "Separated and stationary to tolerance",
      True, "Still changing; run more rounds"
    ];
    <|
      "Rounds computed" -> Length[h] - 1,
      "Final opinions" -> N[last],
      "Final spread" -> spread,
      "Next-round maximum change" -> change,
      "Opinion bands at tolerance" -> opinionBands[last, tol],
      "Tolerance" -> N[tol],
      "Status" -> state
    |>
  ];

opinionSummary[history, epsilon]

(* 6. Compare five thresholds *)
ClearAll[thresholds, comparisonRows];

thresholds = {0, 3/20, 1/4, 9/20, 1};

comparisonRows = Table[
  Module[{h, s},
    h = simulateOpinions[initialOpinions, eps, rounds];
    s = opinionSummary[h, eps];
    {N[eps], s["Final opinions"], s["Final spread"],
      s["Opinion bands at tolerance"], s["Status"]}
  ],
  {eps, thresholds}
];

Grid[
  Prepend[comparisonRows,
    {"Threshold", "Final opinions", "Spread", "Bands", "Status"}],
  Frame -> All,
  Alignment -> Left
]

(* 7. Sweep 101 thresholds *)
ClearAll[thresholdGrid, sweepResults, sweepPlot];

thresholdGrid = Range[0, 100]/100;
sweepResults = Table[
  Module[{h, s},
    h = simulateOpinions[initialOpinions, eps, 40];
    s = opinionSummary[h, eps];
    {N[eps], s["Opinion bands at tolerance"],
      s["Next-round maximum change"]}
  ],
  {eps, thresholdGrid}
];

sweepPlot = ListPlot[
  sweepResults[[All, {1, 2}]],
  Frame -> True,
  FrameLabel -> {"Confidence threshold", "Opinion bands after 40 rounds"},
  PlotRange -> {{0, 1}, {0, Length[initialOpinions] + 1}},
  PlotStyle -> Directive[Darker[Red], PointSize[0.015]],
  ImageSize -> Large
];
Print[sweepPlot];

(* A nonempty result means some runs need a longer horizon. *)
Select[sweepResults, Function[row, row[[3]] > 10^-8]]

(* 8. Try 30 synthetic opinions *)
ClearAll[newPopulation, newHistory];

(* BlockRandom keeps this experiment from changing other random work. *)
newPopulation = BlockRandom[
  SeedRandom[199];
  RandomInteger[{0, 1000}, 30]/1000
];

newHistory = simulateOpinions[newPopulation, 1/5, 40];
opinionSummary[newHistory, 1/5]

(* Keep newPopulation fixed while comparing thresholds. *)

(* 9. Optional file export *)
(*
(* Evaluate these lines only when you want to save evidence. *)
Module[{folder},
  folder = SystemDialogInput["Directory"];
  If[StringQ[folder],
    Export[FileNameJoin[{folder, "Opinion_Trajectories.png"}],
      trajectories, ImageResolution -> 180];
    Export[FileNameJoin[{folder, "Opinion_History.csv"}],
      Prepend[
        MapIndexed[Prepend[N[#1], First[#2] - 1] &, history],
        Prepend[Table["Person " <> ToString[i],
          {i, Length[initialOpinions]}], "Round"]
      ]
    ]
  ]
]
*)
