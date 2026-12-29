# An artificial society

MATH 199 · Final investigation · Wolfram Cloud · artificial society · Vignon S. Oussa

[Read and experiment](https://vignonoussa.com/math-for-social-dynamics-ebook/#sd-society) · [Starter](starters/15-society.nb) · [Class notebook](15-society.nb) · [Wolfram source](15-society.wl)

## If a model can make a hundred people, what else must it do to explain something?

The class generator makes 100 fictional rows. Each independently draws one value in each of nine fields. The fields are financial group, ethnicity, politics, religion, age band, gender code, marital status, occupation and education. Their option counts are 3, 3, 2, 3, 9, 10, 2, 3 and 3. The original labels were classroom placeholders. Use codes for the exercise.

**Expected count in each financial group = 100 × 1/3**

One saved run counted 33 working, 38 middle and 29 upper. Those counts total 100. They are one draw from a model giving each option equal probability. The categories are reductive and the equal chances are assumptions. The generator can even assign graduate education to someone in the 0–10 band.

Compare a fresh draw with the recorded financial counts. Find how often the youngest band coincides with the graduate code. Switch on one consistency check and inspect the same rows again. Financial counts should stay fixed.

A table describes a population at one instant. Add a rule to model change. For instance, let each agent choose a contact, introduce a message and compare reach across network rules. Use synthetic IDs. Omit fields unrelated to the question and explain every field you retain.

## Generate rows and count

~~~wolfram
BlockRandom[SeedRandom[199];
  Module[{sizes = {3,3,2,3,9,10,2,3,3},p,flag,clean},p = Table[Map[Function[n,RandomChoice[Range[n]]],sizes],{100}];
  flag = Function[r,Part[r,5]==1 && Part[r,9]==3];
  clean = Map[Function[r,If[flag[r],ReplacePart[r,9->0],r]],p];
  {Take[p,5],Counts[Part[p,All,1]],Length[Select[p,flag]],Length[Select[clean,flag]],Part[p,All,1]==Part[clean,All,1]}]]
~~~

The financial column is unchanged. In the edited table 0 means unassigned. Keep a note of what each code means.

## A final experiment with replication

~~~wolfram
BlockRandom[SeedRandom[199];
  Module[{n = 100,v,run},v = Range[n];
  run = Function[p,Module[{g,edges},edges = Select[Subsets[v,{2}],Function[e,RandomReal[]<p]];
  g = Graph[v,Map[Function[e,Apply[UndirectedEdge,e]],edges]];
  Length[First[Select[ConnectedComponents[g],Function[z,MemberQ[z,1]]]]]]];
  Table[With[{runs = Table[run[p],{20}]},{p,Median[runs],MinMax[runs],runs}],{p,{0.01,0.02,0.04}}]]]
~~~

Everyone ultimately reached under certain transmission belongs to the source component. Each trial draws a new graph. The seed is set once, outside the loop. Compare the median with the full range.

## Check

Under independent sampling, how many rows out of 100 are expected to have both of these codes?

<details><summary>Hint and explanation</summary>

One of nine age bands and one of three education codes trigger the flag. Independence is doing important work.

The probability is 1/27, giving about 3.70 flags per 100 rows on average. The added check replaces those education entries with an unassigned code. That fixes one contradiction while leaving others possible.

</details>

## Modeling journal

Final Artificial Society Report · Combine two course ideas. Define agents and rules. Run a baseline and one meaningful modification. Test three parameter settings. For a random model run at least 20 independent trials per setting. Present two labeled pieces of evidence, a hand check, a limitation and a revision. Explain the comparison in a short showcase.
