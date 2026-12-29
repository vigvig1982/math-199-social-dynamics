# From stories to variables

MATH 199 · Lab 1 · Week 2 & in-class activities · Vignon S. Oussa

[Read and experiment](https://vignonoussa.com/math-for-social-dynamics-ebook/#sd-traits) · [Starter](starters/02-traits.nb) · [Class notebook](02-traits.nb) · [Wolfram source](02-traits.wl)

## How many people in a fictional population meet a condition?

The classroom notebook represents a person by an ordered row of five numbers in [0, 1]. Read them as openness, conscientiousness, extraversion, agreeableness and neuroticism, abbreviated O, C, E, A and N. Order matters. The row (0.5, 0.1, 0.4, 0.8, 0.23) has openness 0.5 and agreeableness 0.8.

**Estimated share = qualifying rows ÷ n**

Generate 15 rows. Give each entry an independent uniform draw. The interval above 0.6 has length 0.4, so the expected openness count is 15 × 0.4 = 6. The count on your screen may differ. A larger sample often gives a steadier fraction, with occasional moves away from the target.

Begin with the saved Week 2 sample. Compare a running sample with a new table for each size up to 2,000. Change the test while keeping the five columns together.

These invented scores illustrate sampling. Their distribution and independence have no empirical standing as a description of people. The edited code keeps each row intact and uses the inclusive cutoffs in the written exercise.

## Read the table before drawing another

The two examples were (0.5, 0.1, 0.4, 0.8, 0.23) and (0.2, 0.3, 0.9, 0.8, 0.7). Their fourth entries agree, while the first is more open by 0.3 on this artificial scale. Use the saved Week 2 table in the experiment. Read row 5, then column 1. The fifth row begins with 0.107833 and 0.602624. It misses the openness cutoff but passes C ≥ 0.4. MatrixForm and postfix //MatrixForm display the same array. MatrixPlot makes its row and column structure visible.

## Count, then divide

An openness test on column 1 gives one True or False per row. In the Week 2 printout people 1, 2, 8 and 14 exceed 0.6. That is 4/15 ≈ 0.2667. The expectation 0.4 describes the sampling rule. Repeating the experiment with 15 people does not force a count of six. The in-class notebook also sampled an integer from 1 to 20. It cannot safely choose an index in a table with only 15 rows. Use 1 through the actual row count.

## Grow a population in two ways

Create the population function. Display sizes 1 through 10, then try 100. In the notebook’s size experiment, make a fresh population for each m. Plot the individual proportions through 200, then join the values through 2,000. The alternative running-share experiment keeps the first m rows of one long table. Both estimate the same probability, but successive points in the running version share observations.

## Why did the saved values look low?

The in-class notebook averages counts for sizes j = 1 through m after dividing every count by m. If the true probability is p, the mean count for size j is jp. The expected average of those displayed ratios is p(m + 1)/(2m). At m = 25 with p = 0.4 that is 0.208. Averaging again over m = 1 through 25 gives about 0.2305. Dividing each count by its own j instead targets p. Compare the recorded 20 estimates with 20 repetitions of the corrected calculation.

## Run the joint test

Use one saved row for every part of C ≥ 0.7, A ≥ 0.8 and N ≤ 0.2. The original in-class input used > 0.4 for C where the question says at least. The working version follows the wording. Exact equality has probability zero in the continuous model, yet matters for a rounded table. Keep the unrounded draws for the test. Record both the numerator and its denominator.

[Original record · Week_2.nb](records/week-2.nb)

[Original record · In-class activities.nb](records/in-class.nb)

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

## Two rows, a mesh and four queries

~~~wolfram
BlockRandom[SeedRandom[199];
  Module[{examples = {{0.5,0.1,0.4,0.8,0.23},{0.2,0.3,0.9,0.8,0.7}},p,flags},p = RandomReal[{0,1},{15,5}];
  flags = Map[Function[x,x>0.6],Part[p,All,1]];
  {examples,Part[p,5],MatrixForm[p],MatrixPlot[p,Mesh->True],Part[p,All,1],flags,Count[flags,True],Count[flags,True]/Length[p],RandomInteger[{1,Length[p]}]}]]
~~~

Run each display on the same p. A new call to RandomReal makes a different table.

## Fresh populations at each size

~~~wolfram
BlockRandom[SeedRandom[199];
  Module[{pop,shares},pop = Function[n,RandomReal[{0,1},{n,5}]];
  shares = Table[With[{p = pop[m]},N[Count[Map[Function[x,x>0.6],Part[p,All,1]],True]/m]],{m,1,2000}];
  {Table[MatrixForm[pop[k]],{k,1,10}],Dimensions[pop[100]],ListPlot[Take[shares,200],AxesLabel->{"m","share"}],ListLinePlot[shares,PlotRange->{0,1},AxesLabel->{"m","share"}]}]]
~~~

The same table is reused within a given m. Each new size has its own table.

## Twenty repeated estimates of two events

~~~wolfram
BlockRandom[SeedRandom[199];
  Module[{estimate,runs},estimate = Function[test,Mean[Table[Mean[Table[With[{p = RandomReal[{0,1},{j,5}]},N[Count[Map[test,p],True]/j]],{j,1,m}]],{m,1,25}]]];
  runs = Table[{estimate[Function[r,Part[r,5]>=0.6]],estimate[Function[r,Part[r,2]>=0.7 && Part[r,4]>=0.8 && Part[r,5]<=0.2]]},{20}];
  {runs,Mean[runs],ListLinePlot[Transpose[runs],PlotRange->{0,1},AxesLabel->{"trial","share"}]}]]
~~~

The expected shares are 0.4 and 0.012. Tiny samples make the second estimate especially uneven.

## Reproduce the printed Week 2 table

~~~wolfram
Module[{p = {{0.881413, 0.181119, 0.722434, 0.82998, 0.209058}, {0.901363, 0.968294, 0.0807961, 0.476526, 0.10752}, {0.224585, 0.135859, 0.111739, 0.243507, 0.8152}, {0.186875, 0.86978, 0.490492, 0.437777, 0.15038}, {0.107833, 0.602624, 0.778685, 0.726556, 0.791605}, {0.0201371, 0.559071, 0.360266, 0.605496, 0.388032}, {0.482568, 0.0608308, 0.739329, 0.864174, 0.213626}, {0.640713, 0.658947, 0.416439, 0.0339206, 0.50341}, {0.474137, 0.749532, 0.0229643, 0.690056, 0.547794}, {0.318378, 0.814821, 0.802079, 0.210363, 0.299422}, {0.477544, 0.839059, 0.75452, 0.0151985, 0.342627}, {0.53444, 0.13974, 0.462637, 0.613941, 0.830663}, {0.0704187, 0.28123, 0.4561, 0.446802, 0.00143676}, {0.71524, 0.435339, 0.809127, 0.129313, 0.615899}, {0.428311, 0.633253, 0.567103, 0.880529, 0.51911}},flags},flags = Map[Function[r,First[r]>0.6],p];
  {MatrixForm[p],MatrixPlot[p,Mesh->True],Part[p,5],Pick[Range[15],flags,True],Count[flags,True]/Length[p]}]
~~~

The printed precision gives rows 1, 2, 8 and 14. Compare their fraction with a fresh draw.

## Check

What is the chance that the same person has C ≥ 0.7, A ≥ 0.8 and N ≤ 0.2?

<details><summary>Hint and explanation</summary>

The three intervals have lengths 0.3, 0.2 and 0.2. Which assumption lets you multiply?

Independence gives 0.3 × 0.2 × 0.2 = 0.012. At n = 15 the expected count is 0.18. A table with no matches is plausible. Drawing three new people would change the question, even when this artificial independence assumption masks the error.

</details>

## Modeling journal

Keep a seed fixed. Report a count and a proportion for each of two sample sizes. Change the seed and explain what fluctuates. Include the five column labels on any table you share.
