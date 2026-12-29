# From stories to variables

MATH 199 · Lab 1 · Week 2 & in-class activities · Vignon S. Oussa

[Read and experiment](https://vignonoussa.com/math-for-social-dynamics-ebook/#sd-traits) · [Starter](starters/02-traits.nb) · [Class notebook](02-traits.nb) · [Wolfram source](02-traits.wl)

## How many people in a fictional population meet a condition?

The classroom notebook represents a person by an ordered row of five numbers in [0, 1]. Read them as openness, conscientiousness, extraversion, agreeableness and neuroticism, abbreviated O, C, E, A and N. Order matters. The row (0.5, 0.1, 0.4, 0.8, 0.23) has openness 0.5 and agreeableness 0.8.

**Estimated share = qualifying rows ÷ n**

Generate 15 rows. Give each entry an independent uniform draw. The interval above 0.6 has length 0.4, so the expected openness count is 15 × 0.4 = 6. The count on your screen may differ. A larger sample often gives a steadier fraction, with occasional moves away from the target.

Change the number of rows from 15 to 2,000. Compare the single conditions with the three-part condition. Keep one table throughout a trial. The plot reads its prefixes from left to right.

These invented scores illustrate sampling. Their distribution and independence have no empirical standing as a description of people. The edited code keeps each row intact and uses the inclusive cutoffs in the written exercise.

## Read one table

~~~wolfram
BlockRandom[SeedRandom[199];
  Module[{p = RandomReal[{0,1},{15,5}]}, {MatrixForm[p],MatrixPlot[p],Count[Map[Function[r,Part[r,1]>0.6],p],True],Count[Map[Function[r,Part[r,2]>=0.4],p],True]}]]
~~~

The third and fourth outputs count openness above 0.6 and conscientiousness at least 0.4.

## One row, three tests

~~~wolfram
BlockRandom[SeedRandom[199];
  Module[{p = RandomReal[{0,1},{2000,5}],hits}, hits = Map[Function[r,Boole[Part[r,1]>0.6]],p];
  {ListLinePlot[Accumulate[hits]/Range[2000],PlotRange->{0,1},AxesLabel->{"n","share"}],N[Count[Map[Function[r,Part[r,5]>=0.6],p],True]/2000],N[Count[Map[Function[r,Part[r,2]>=0.7 && Part[r,4]>=0.8 && Part[r,5]<=0.2],p],True]/2000]}]]
~~~

The running openness share fluctuates around 0.4. The two final proportions estimate 0.4 and 0.012.

## Check

What is the chance that the same person has C ≥ 0.7, A ≥ 0.8 and N ≤ 0.2?

<details><summary>Hint and explanation</summary>

The three intervals have lengths 0.3, 0.2 and 0.2. Which assumption lets you multiply?

Independence gives 0.3 × 0.2 × 0.2 = 0.012. At n = 15 the expected count is 0.18. A table with no matches is plausible. Drawing three new people would change the question, even when this artificial independence assumption masks the error.

</details>

## Modeling journal

Keep a seed fixed. Report a count and a proportion for each of two sample sizes. Change the seed and explain what fluctuates. Include the five column labels on any table you share.
