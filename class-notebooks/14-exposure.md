# When the feed talks back

MATH 199 · Lab 12 · Syllabus assignment · new comparison · Vignon S. Oussa

[Read and experiment](https://vignonoussa.com/math-for-social-dynamics-ebook/#sd-exposure) · [Starter](starters/14-exposure.nb) · [Class notebook](14-exposure.nb) · [Wolfram source](14-exposure.wl)

## Could a change in exposure alter which item wins next time?

Use six readers at −0.9, −0.6, −0.1, 0.1, 0.6 and 0.9. Keep the five items from Lab 11. The baseline shows each reader a nearest item. The comparison shows the center item to everyone every third round. At other rounds both rules rank by similarity, breaking ties in favor of the first item.

**x′ = (1 − α)x + αc     ·     0 ≤ α ≤ 1**

For x = 0.6, the closest item is at 0.4. With α = 0.25 the next position is 0.55. Recompute scores using that position. An exposure has now changed a later input. In this teaching model every reader moves toward the displayed item by the same fraction.

Contrast the two histories using the range of reader positions. Move α to zero before adjusting the horizon. Then try 0.25 and 1. Watch the third exposure closely.

The mechanism here is a new implementation of the syllabus comparison. A smaller range is a mathematical observation. Whether that change is desirable depends on the goal and on what the positions represent.

## Follow a single reader

A reader at 0.6 sees 0.4 and moves to 0.55 at α = 1/4. The next nearest item is still 0.4, giving 0.5125. On the third round the baseline shows 0.4 again and produces 0.484375. The intervention shows 0 and produces 0.384375. The first difference is 0.10, exactly α times the item difference.

## Track all six readers

Choose a horizon before looking at the result. For each rule compare the maximum and minimum positions and their difference. Also inspect the six individual positions. Two distributions with equal ranges can place their four interior readers very differently. Try α = 0, 1/4 and 1 and record the two histories.

## Explain the intervention

Identify the step where a changed position feeds back into the ranking. Report both a table and a trace for Mini Project 5. Explain what self-selection, interpretation or influence is missing. This comparison implements the syllabus brief. The class materials do not prescribe this particular third-round intervention.

## Two policies

~~~wolfram
Module[{v = {-9,-6,-1,1,6,9}/10,items = {-5,-2,0,2,5}/5,a = 1/4,run},run = Function[alt,FoldList[Function[{x,t},Map[Function[z,(1-a)*z+a*If[alt && Mod[t,3]==0,0,First[MinimalBy[items,Function[c,Abs[z-c]]]]]],x]],v,Range[12]]];
  {N[run[False]],N[run[True]],ListLinePlot[Map[Function[history,Map[Function[x,Max[x]-Min[x]],history]],{run[False],run[True]}],DataRange->{0,12},PlotLegends->{"nearest","third"},AxesLabel->{"round","range"}]}]
~~~

The first two updates agree. The first opportunity for the rules to differ is update 3.

## Check

Can either rule push a reader outside [−1, 1]?

<details><summary>Hint and explanation</summary>

The two coefficients are nonnegative and add to one. Where can the weighted mean fall?

The new position lies between the reader and the item. Both are in the interval. Repeating the argument gives the bound at every round. At α = 0 the reader never moves, regardless of the feed.

</details>

## Modeling journal

Mini Project 5 · Compare the exposure rules using identical readers. Produce a trace and a table. Choose one quantitative measure in advance and describe one conclusion the measure cannot settle.
