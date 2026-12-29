# Local decisions, global patterns

MATH 199 · Lab 7 · Game of Life workshop · Vignon S. Oussa

[Read and experiment](https://vignonoussa.com/math-for-social-dynamics-ebook/#sd-life) · [Starter](starters/08-life.nb) · [Class notebook](08-life.nb) · [Wolfram source](08-life.wl)

## Can a pattern travel when every position on the board stays fixed?

On an 81 × 81 board each cell is alive or dead. Count its eight horizontal, vertical and diagonal neighbors. Treat cells beyond the boundary as dead. Read one complete generation before writing the next one. The five-cell R-pentomino was the class challenge.

**Birth at 3 neighbors     ·     survival at 2 or 3     ·     otherwise death**

Start with three live cells in a horizontal line. Each tip sees only the center, so both tips die. The center has two neighbors and survives. The cells just above and below it each see three, so they become alive. The new line is vertical.

First verify a block, a blinker and a glider. Then follow the R-pentomino to generation 80. Compare population with bounding area, the number of cells in the smallest enclosing rectangle. The view follows the occupied cells. Check the board edge indicator.

This is a mathematical example of emergence. A mobile pattern does not require a rule for movement. The alternative birth rule is a new comparison for the syllabus threshold investigation.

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

## Check

Why is an unchanged count insufficient evidence of a fixed pattern?

<details><summary>Hint and explanation</summary>

Compare all the occupied coordinates of the blinker before and after one step.

Both generations have three cells, but their locations differ. The block is fixed. The blinker returns after two generations. The glider translates one row down and one column right after four. A board touching the edge needs a larger-board check.

</details>

## Modeling journal

Mini Project 3 · Start from the same R. Compare births at exactly 3 with births at 3 or 6, keeping survival fixed. Plot population and bounding area. In Journal Synthesis 1 explain how local decisions generated a larger pattern and where the social analogy breaks down.
