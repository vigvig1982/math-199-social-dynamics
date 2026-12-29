# An artificial society

MATH 199 · Final investigation · Wolfram Cloud · artificial society · Vignon S. Oussa

[Read and experiment](https://vignonoussa.com/math-for-social-dynamics-ebook/#sd-society) · [Starter](starters/15-society.nb) · [Class notebook](15-society.nb) · [Wolfram source](15-society.wl)

## If a model can make a hundred people, what else must it do to explain something?

The class generator makes 100 fictional rows. Each independently draws one value in each of nine fields. The fields are financial group, ethnicity, politics, religion, age band, gender code, marital status, occupation and education. Their option counts are 3, 3, 2, 3, 9, 10, 2, 3 and 3. The original labels were classroom placeholders. Use codes for the exercise.

**Expected count in each financial group = 100 × 1/3**

One saved run counted 33 working, 38 middle and 29 upper. Those counts total 100. They are one draw from a model giving each option equal probability. The categories are reductive and the equal chances are assumptions. The generator can even assign graduate education to someone in the 0–10 band.

Compare a fresh draw with the recorded financial counts. Find how often the youngest band coincides with the graduate code. Switch on one consistency check and inspect the same rows again. Financial counts should stay fixed.

The original nine lists are shown with their exact classroom labels in the experiment and in the source record. They are artificial categories. A marked education entry becomes unassigned in the optional consistency check. Neither the flag nor its repair was in the classroom generator.

## What makes a society?

The opening question asks about connected people, the groups they form and the spaces where they live. The notebook first builds a table of attributes. It does not yet connect the rows. Explain what a claim about friendship would require beyond the nine entries. Decide which attributes you can leave out entirely.

## Build one individual

Make one list per field. Choose a valid index independently in each list and retrieve its label. For age there are nine possible indices. The first denotes 0–10, the next eight ranges end with the separate over-80 category. The gender entries are the ten placeholder strings 1 through 10. No meanings are supplied for them. Read the complete nine lists below. They are deliberately crude classroom assumptions and cannot support inference about actual identities.

## Build one hundred and count

Repeat the entire row generator 100 times. Society[[All,1]] takes the first field from all rows. Counts gives the distribution of that field. In the stored example the order of appearance was Middle class 38, Working class 33 and Upperclass 29. Their sum is 100. Dividing by 100 gives the empirical proportions. A new call to RandomChoice will generally give different frequencies.

## Try to break the generator

With independent uniform draws, an age from 0–10 and graduate education coincide with probability 1/27. Flag that pair on the same row. Changing the education field to an unassigned code preserves the financial counts. It does not establish a realistic joint distribution. Explain how dependence between two attributes might change the frequency.

## Finish the seminar investigation

Distinguish population construction from a dynamical model. Attach a contact graph to the row IDs. Let one person begin informed, propagate the message and compare reach across three edge probabilities. Use at least 20 fresh runs at each setting. Include the hand check, a table, a plot, sources, one model correction and a remaining limitation. The graph is a proposed final extension of the class table.

[Original record · Artifical society.nb](records/society.nb)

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

## Use the nine classroom lists and retrieve labels

~~~wolfram
BlockRandom[SeedRandom[199];
  Module[{fields,person,society},fields = {{"Working class","Middle class","Upperclass"},{"Minority","Mixed","Majority"},{"Left","Right"},{"Muslim","Christian","Atheist"},{"0-10","11-20","21-30","31-40","41-50","51-60","61-70","71-80",">80"},Map[ToString,Range[10]],{"Married","Not Married"},{"Part time","Full time","Unemployed"},{"HS","College","Graduate"}};
  person = Map[Function[f,RandomChoice[f]],fields];
  society = Table[Map[Function[f,RandomChoice[f]],fields],{100}];
  {person,Dimensions[society],Counts[Part[society,All,1]]}]]
~~~

This preserves the original list order and the independent uniform choices. The demonstration row precedes the separate population of 100.

## Check

Under independent sampling, how many rows out of 100 are expected to have both of these codes?

<details><summary>Hint and explanation</summary>

One of nine age bands and one of three education codes trigger the flag. Independence is doing important work.

The probability is 1/27, giving about 3.70 flags per 100 rows on average. The added check replaces those education entries with an unassigned code. That fixes one contradiction while leaving others possible.

</details>

## Modeling journal

Final Artificial Society Report · Combine two course ideas. Define agents and rules. Run a baseline and one meaningful modification. Test three parameter settings. For a random model run at least 20 independent trials per setting. Present two labeled pieces of evidence, a hand check, a limitation and a revision. Explain the comparison in a short showcase.
