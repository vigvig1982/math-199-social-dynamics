# What does a score measure?

MATH 199 · Lab 11 · Syllabus formula · new example · Vignon S. Oussa

[Read and experiment](https://vignonoussa.com/math-for-social-dynamics-ebook/#sd-score) · [Starter](starters/13-score.nb) · [Class notebook](13-score.nb) · [Wolfram source](13-score.wl)

## When two items receive the same score, what decides which one appears first?

Place a reader at x and each item at c on a line from −1 to 1. The largest possible distance is 2. Divide the distance by 2 and subtract it from 1. Smaller distances now earn higher similarity scores. Positions in this lab are invented.

**s(x, c) = 1 − |x − c| / 2**

At x = 0.2, item C at 0 scores 0.9. Item D at 0.4 also scores 0.9. The first rule chooses C because it appears earlier in our list. If a designer decides that later items win ties, the same scores deliver D.

Move x from −1 to 1. Record where the top item changes. At x = 0.2 switch the tie rule and compare the ranked tables. The calculations use hundredths to avoid accidental ties from rounding.

The syllabus gives the formula. The five positions, their labels A through E and tie comparison were constructed for this edition. A ranked list becomes a feedback system only when later behavior changes a future input.

## Rank five items

~~~wolfram
Module[{x = 1/5,items = {-1,-2/5,0,2/5,1},scores},scores = 1-Abs[x-items]/2;
  {scores,MaximalBy[Range[5],Function[j,Part[scores,j]]],First[MaximalBy[Range[5],Function[j,Part[scores,j]]]]}]
~~~

Items 3 and 4 tie for first. Change First to Last in the last expression to switch the selected item.

## Check

Can a score of 1 establish that an item is true?

<details><summary>Hint and explanation</summary>

List every quantity the score actually reads.

A score of 1 means only that x and c match. The formula has no input for evidence, provenance, truth or quality. A designer supplied the rule directly. No data were used to train it.

</details>

## Modeling journal

Calculate the scores for x = −0.5 against items at −1, 0 and 1 by hand. Explain one choice a designer made before the first score was calculated. Evaluate one background source that could help test a different notion of relevance.
