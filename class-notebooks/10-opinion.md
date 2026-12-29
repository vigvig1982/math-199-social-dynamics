# Who listens to whom?

MATH 199 · Lab 8 · Opinion dynamics lessons · Vignon S. Oussa

[Read and experiment](https://vignonoussa.com/math-for-social-dynamics-ebook/#sd-opinion) · [Starter](starters/10-opinion.nb) · [Class notebook](10-opinion.nb) · [Wolfram source](10-opinion.wl)

## Can six people keep talking and still end up in separate groups?

A campus group is dividing a budget between indoor and outdoor activities. Record each preferred outdoor share between 0 and 1. Begin with 0.10, 0.20, 0.30, 0.70, 0.80 and 0.90. A person listens to every opinion at distance at most ε from their own, including themselves.

**New opinion = sum of accepted opinions ÷ number accepted**

At ε = 0.15 the first listener accepts 0.10 and 0.20. Their mean is 0.15. The second listener hears three people and stays at 0.20. Everyone uses the old list. The complete next row is 0.15, 0.20, 0.25, 0.75, 0.80, 0.85.

Move ε to 1, then to 0.05, and return to 0.15. Change the round. The spread is the highest opinion minus the lowest. Which setting freezes the original disagreement?

The weighted lab lets a listener reserve a share s for their own view. The rest goes to a weighted mean of neighbors. With no incoming weight, keep the current view. The second cell explores this separate rule for two people.

## Build the simultaneous update

Give the six people fixed IDs. For each old opinion xᵢ, select every xⱼ satisfying |xᵢ − xⱼ| ≤ ε, then take their mean. Self-listening prevents an empty list. Only after all six means have been computed may the old list be replaced. With ε = 0.15 the third person accepts 0.2 and 0.3. At the next step 0.15, 0.20 and 0.25 all hear one another.

## Run the five comparisons

Before running the class comparison predict ε = 0, 0.15, 0.25, 0.45 and 1. Keep the original six shares fixed for 20 updates. Record the range, the maximum absolute difference on one further step, the number of bands separated by gaps greater than 10⁻⁸ and the status. A small range signals agreement. A small next change can also occur with several stationary groups. Extend any unsettled run.

## Check a bridge that disappears

Use {0, 0, 3/10, 3/5, 1} and ε = 2/5. Consecutive gaps initially allow a chain across all five. After one update the row is {1/10, 1/10, 9/40, 19/30, 4/5}. The gap from the third to the fourth is 49/120, larger than 2/5. Listening links can disappear even when nobody changes the threshold.

## Averages and weights

With {0.10, 0.20, 0.40} at ε = 0.25 one step gives {0.15, 7/30, 0.30}. The mean moves from 7/30 to 41/180. In the separate weighted graph lab, a listener i reserves s for their own view and divides 1 − s among incoming links in proportion to their weights. For a listener at 0.2 with neighbor opinions 0.4 and 0.8 and weights 1 and 3, the neighbor mean is 0.7. Taking s = 0.2 gives 0.60. No incoming weight means no change.

## Investigate and report

The optional sweep uses all hundredths of [0,1]. The next cell draws 30 shares in thousandths using seed 199 and runs 40 rounds at ε = 0.2. Keep that population fixed in comparisons. Save the six-person comparison table and trajectory plots at 0.15 and 0.45. Use 150–250 words, two numerical results, an explanation using the listening sets and a limitation. In the separate weighted example change only the self-weight or one incoming link, then compare at the same round.

[Full workshop code](records/opinion.wl)

## Bounded confidence

~~~wolfram
Module[{v = {1,2,3,7,8,9}/10,e = 15/100,step},step = Function[x,Map[Function[a,Mean[Select[x,Function[b,Abs[a-b]<=e]]]],x]];
  N[NestList[step,v,5]]]
~~~

Exact fractions settle comparisons at the threshold. Numerical display is applied only after the iterations.

## Self-weight in a conversation

~~~wolfram
Module[{s = 3/4,pair = {1/10,9/10}},NestList[Function[x,s*x+(1-s)*Reverse[x]],pair,5]]
~~~

With s = 0 the two opinions swap at each step. At s = 1/2 both take the mean in a single round.

## The vanishing bridge and the shifted mean

~~~wolfram
Module[{step,p = {0,0,3/10,3/5,1},q = {1,2,4}/10},step = Function[{x,e},Map[Function[a,Mean[Select[x,Function[b,Abs[a-b]<=e]]]],x]];
  {step[p,2/5],Mean[q],Mean[step[q,1/4]]}]
~~~

Retain the exact rational boundary. The fourth listener initially includes the opinion at 1.

## Sweep the threshold and compare a second population

~~~wolfram
BlockRandom[SeedRandom[199];
  Module[{v = {1,2,3,7,8,9}/10,u,update,study,results},u = RandomInteger[{0,1000},30]/1000;
  update = Function[{p,e},Map[Function[a,Mean[Select[p,Function[b,Abs[b-a]<=e]]]],p]];
  study = Function[{p,e,n},Module[{z,change,width,bands},z = Nest[Function[x,update[x,e]],p,n];
  change = Max[Abs[update[z,e]-z]];
  width = Max[z]-Min[z];
  bands = 1+Count[Map[Function[d,d>1/10^8],Differences[Sort[z]]],True];
  {N[e],N[width],N[change],bands,Which[width<=1/10^8,"Consensus",change<=1/10^8,"Stationary groups",True,"Still changing"]}]];
  results = Table[study[v,e,20],{e,0,1,1/100}];
  {Part[results,{1,16,26,46,101}],ListPlot[Part[results,All,{1,2}],AxesLabel->{"tolerance","spread"}],study[u,1/5,40]}]]
~~~

The six-person table reports tolerance, spread, next change, band count and status. The second population is drawn once and held fixed. The full workshop below includes the original export options.

## Change one incoming link

~~~wolfram
Module[{s = 1/5,w = {1,3},p = {2/5,4/5}},NestList[Function[x,If[Total[w]==0,x,s*x+(1-s)*Dot[w,p]/Total[w]]],1/5,5]]
~~~

The other two speakers hold their views fixed. The first updated value is 3/5. Set both weights to zero to test the isolated listener.

## Check

What happens in one round when everyone accepts every opinion?

<details><summary>Hint and explanation</summary>

All six listeners use the same sum, 3. Divide it by the size of the group.

All six move to 0.5 and stay there. With ε = 0.05, each listens only to themselves. With ε = 0.15, two groups settle at 0.2 and 0.8 after the second update.

</details>

## Modeling journal

Draw the listening sets for two different tolerances. Compare final spreads. Explain what ε leaves out about why a person might trust a speaker.
