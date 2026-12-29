# Local decisions, global patterns

MATH 199 · Lab 7 · Game of Life workshop · Vignon S. Oussa

[Read and experiment](https://vignonoussa.com/math-for-social-dynamics-ebook/#sd-life) · [Starter](starters/08-life.nb) · [Class notebook](08-life.nb) · [Wolfram source](08-life.wl)

## Can a pattern travel when every position on the board stays fixed?

On an 81 × 81 board each cell is alive or dead. Count its eight horizontal, vertical and diagonal neighbors. Treat cells beyond the boundary as dead. Read one complete generation before writing the next one. The five-cell R-pentomino was the class challenge.

**Birth at 3 neighbors     ·     survival at 2 or 3     ·     otherwise death**

Start with three live cells in a horizontal line. Each tip sees only the center, so both tips die. The center has two neighbors and survives. The cells just above and below it each see three, so they become alive. The new line is vertical.

Check the block, blinker and glider. Make a prediction for the R seed and the same seed without its center. Use the paired view to compare population and enclosing area at the five classroom times.

This workshop uses a finite board with a dead exterior. The population and extent use the entire board. The plots below the boards show the history so far. The alternative birth condition and the larger board are extensions.

## Count before updating

Study the center of a 3 × 3 block. With two live neighbors a live center survives but a dead center stays dead. With three neighbors either becomes live. On a 5 × 5 board predict the next state of a horizontal blinker before checking it. Count diagonals, exclude the cell itself and update the outermost row and column like all the others. Only the exterior is permanently dead.

## Test the program five ways

Check that an empty board stays empty, the block stays fixed, the blinker changes after one step, the blinker returns after two, and the glider shifts down and right by one after four. Compare coordinates, not just populations. Check the ordering of the 3 × 3 glider rows, 010, 001, 111.

## The original paired experiment

Read 011, 110, 010 as the rows of the R-pentomino. Remove only its center to get 011, 100, 010. Predict whether this matters at t = 80. Center both seeds on an 81 × 81 board. Fix the ordinary birth and survival rules. Record N(t), the number alive, and A(t), the enclosing width times height, at generations 0, 4, 20, 40 and 80 for both seeds. Include dead squares inside the rectangle. Set A = 0 for an empty board.

## Make the evidence

The first saved board is history[[1]], so the board for t is history[[t+1]]. Check for boundary contact over the entire history. Use the seven original code blocks below in order. Save snapshots at 0, 20 and 80, plus a labeled population or area plot. State the source, seed, size, boundary and times in the captions. Keep a copy of the paired table and evaluated notebook. The optional export block writes named files beside a saved notebook.

## Check the pair after your prediction

At times 0, 4, 20, 40 and 80 the original live counts are 5, 8, 32, 33 and 67. Its enclosing areas are 9, 16, 96, 176 and 817. The altered seed begins at N = 4 and A = 9. It is already empty at the second observation, t = 4. From an empty board no site can have the three neighbors required for a birth. Step back to find the first empty generation.

## Explain the pattern

Use 120–180 words. State two numerical comparisons, refer to both figures, connect the local update with the global pattern, give one limitation and propose a next test. Repeat on 121 × 121 and compare counts and areas while allowing for the different absolute coordinates. Changing the birth rule is a separate extension. Restore the original seed before trying it.

[Full workshop code](records/life.wl)

## One synchronous generation

~~~wolfram
Module[{a = {{0,0,0},{1,1,1},{0,0,0}},b},b = ListCorrelate[{{1,1,1},{1,0,1},{1,1,1}},ArrayPad[a,1]];
  {MatrixForm[b],MatrixForm[MapThread[Function[{x,k},Boole[k==3 || (k==2 && x==1)]],{a,b},2]]}]
~~~

The counts include zero padding and exclude the cell itself. The second matrix has a vertical line.

## The five-cell experiment

~~~wolfram
Module[{seed = {{0,1,1},{1,1,0},{0,1,0}},step,h,measure},step = Function[a,MapThread[Function[{x,k},Boole[k==3 || (k==2 && x==1)]],{a,ListCorrelate[{{1,1,1},{1,0,1},{1,1,1}},ArrayPad[a,1]]},2]];
  h = NestList[step,ArrayPad[seed,39],80];
  measure = Function[a,Module[{p = Position[a,1]},If[p=={},{0,0,False},{Length[p],Apply[Times,Map[Function[v,Max[v]-Min[v]+1],Transpose[p]]],Min[Flatten[p]]==1 || Max[Flatten[p]]==Length[a]}]]];
  {ArrayPlot[Last[h]],Map[measure,Take[h,{1,81,10}]],ListLinePlot[Map[Function[a,Total[Flatten[a]]],h],DataRange->{0,80},AxesLabel->{"time","live"}]}]
~~~

Rows give population, enclosing area and boundary contact every ten steps. Replace the seed by {{0,1,0},{0,0,1},{1,1,1}} to check the glider. Increase the padding to test sensitivity.

## Compare both seeds at the five workshop times

~~~wolfram
Module[{seed = {{0,1,1},{1,1,0},{0,1,0}},step,h,measure,j,stats,times},step = Function[a,MapThread[Function[{x,k},Boole[k==3 || (k==2 && x==1)]],{a,ListCorrelate[{{1,1,1},{1,0,1},{1,1,1}},ArrayPad[a,1]]},2]];
  h = NestList[step,ArrayPad[seed,39],80];
  j = NestList[step,ArrayPad[ReplacePart[seed,{2,2}->0],39],80];
  measure = Function[a,Module[{p = Position[a,1]},If[p=={},{0,0,False},{Length[p],Apply[Times,Map[Function[v,Max[v]-Min[v]+1],Transpose[p]]],Min[Flatten[p]]==1 || Max[Flatten[p]]==Length[a]}]]];
  stats = Map[Function[history,Map[measure,history]],{h,j}];
  times = {0,4,20,40,80};
  {Prepend[Table[{t,Part[stats,1,t+1,1],Part[stats,1,t+1,2],Part[stats,2,t+1,1],Part[stats,2,t+1,2]},{t,times}],{"t","N","A","changed N","changed A"}],MemberQ[Flatten[Part[stats,All,All,3]],True],GraphicsGrid[Table[ArrayPlot[Part[history,t+1],PlotLabel->Row[{"t = ",t}]],{history,{h,j}},{t,{0,20,80}}]],Table[ListLinePlot[Part[stats,All,All,i],DataRange->{0,80},PlotRange->All,PlotLegends->{"R","center removed"},AxesLabel->{"time",Part[{"population","area"},i]}],{i,2}]}]
~~~

The table includes t = 0. The Boolean tests whether any generation touched a boundary. In the snapshot grid the R seed is above its four-cell variant. Change both padding values to 59 to test 121 by 121.

## Check

Why is an unchanged count insufficient evidence of a fixed pattern?

<details><summary>Hint and explanation</summary>

Compare all the occupied coordinates of the blinker before and after one step.

Both generations have three cells, but their locations differ. The block is fixed. The blinker returns after two generations. The glider translates one row down and one column right after four. A board touching the edge needs a larger-board check.

</details>

## Modeling journal

Mini Project 3 · Compare the original R and its four-cell variant at 0, 4, 20, 40 and 80. Capture the paired table. Use snapshots and a labeled metric plot to explain a global pattern. For a separate threshold experiment keep the initial seed fixed and allow births at 6 as well as 3.
