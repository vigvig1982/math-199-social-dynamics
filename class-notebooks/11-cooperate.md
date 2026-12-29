# Why cooperate?

MATH 199 · Lab 9 · Two cooperation labs · Vignon S. Oussa

[Read and experiment](https://vignonoussa.com/math-for-social-dynamics-ebook/#sd-cooperate) · [Starter](starters/11-cooperate.nb) · [Class notebook](11-cooperate.nb) · [Wolfram source](11-cooperate.wl)

## If someone earns more than either neighbor, must they keep their strategy?

On each link a cooperator C gives the other person a benefit β and pays a cost γ. A defector D gives nothing and pays nothing. With β = 8 and γ = 2, a cooperator earns 6 against C and −2 against D. A defector earns 8 against C and 0 against D.

**Score = β × cooperating neighbors − γ × degree × indicator of cooperation**

The seven-person classroom exercise starts with C at 1 and 4. Everyone copies a top scorer among themselves and their neighbors, retaining their own strategy in a tie when possible. In the eight-person exercise, β = 5, γ = 3. Earnings accumulate. Everyone must copy a neighbor. The lowest numbered best neighbor breaks a tie.

Compare the two setups. In the eight-person version, inspect 8 before and after the first update. Then change only the cost. Everyone chooses from the same previous round. The initial profile is round 1.

Seven people give 2⁷ = 128 starting profiles. With fixed edges, current scores and deterministic ties, a repeated profile forces the future to repeat. With accumulated earnings the state also includes the ledger. One repeated profile alone cannot establish a cycle.

## Read each edge twice

For a row player the four payoffs against C and D are β − γ and −γ when cooperating, β and 0 when defecting. In the seven-player example the five links incident to cooperators count five gifts, worth 8 − 2 each to the group. The total is 30. Check that the first profile is C D D C D D D and the score vector is (−4, 16, 0, −6, 8, 16, 0). A switching decision uses only eligible people and happens simultaneously.

## Follow the eight agents

Begin C C D D C D C D. The second activity calls cost ψ. With β = 5 and ψ = 3, agent 2 meets a defector and a cooperator and earns −3 + 2 = −1. Agent 8 compares agent 5 at −9 with agent 7 at −4. Even though 8 earned 10, the rule requires copying a neighbor. Accumulated earnings stay with a person who changes action.

## Change one assumption

Replace compulsory copying with a requirement that a neighbor strictly outperform the focal agent. Under that rule 8 stays D on the first update. All four original cooperators change to D, so defection fills the network. Return to the original setup before changing cost. The manuscript left some ties open. The eight-person lab uses the lowest numbered eligible best neighbor.

## Why a flat line can mislead

With two players, one C and one D, compulsory copying swaps their strategies every round. The fraction cooperating stays at 1/2, but the profile has period two. On an all-C triangle each agent earns 2(5 − 3) = 4 every round. The profile stays constant but the cumulative ledger grows. A complete state must contain everything needed to determine the next update.

## Audit all seven-player starts

Encode C as 1 and D as 0. Enumerate all 128 binary profiles at the original cost, then vary the cost with the same graph. For each trajectory, record the first repeated profile and the distance back to its first occurrence. A fixed point has period 1. Compare the class notebook’s round 5 counts with the eventual periods in the experiment. At cost 2 the eventual counts provide a check. Of the 128 starts, 118 end at all D, three at four cooperators, two at five, and five at all C. Every one reaches a fixed profile. The finite-profile argument applies to current scoring. Do not use it for an unbounded ledger.

## Seven players and all 128 starts

~~~wolfram
Module[{edges = {{1,2},{1,6},{2,3},{2,6},{2,4},{3,5},{3,6},{3,7},{4,5},{4,6},{5,6},{5,7},{6,7}},a,nbr,step,s = {1,0,0,1,0,0,0}},a = Normal[AdjacencyMatrix[Graph[Range[7],Map[Function[e,Apply[UndirectedEdge,e]],edges]]]];
  nbr = Function[i,Union[{i},Flatten[Position[Part[a,i],1]]]];
  step = Function[x,Module[{score = 8*Dot[a,x]-2*x*Map[Total,a]},Table[With[{top = MaximalBy[nbr[i],Function[j,Part[score,j]]]},If[MemberQ[Part[x,top],Part[x,i]],Part[x,i],Part[x,First[top]]]],{i,7}]]];
  {NestList[step,s,4],Counts[Map[Function[x,Total[Nest[step,x,4]]],Tuples[{0,1},7]]]}]
~~~

Here 1 encodes C. The counts group every starting profile by the number cooperating in round 5. Their frequencies must sum to 128.

## Eight players with a ledger

~~~wolfram
Module[{edges = {{1,4},{2,4},{2,7},{3,4},{3,5},{4,5},{4,6},{5,8},{6,7},{7,8}},a,step},a = Normal[AdjacencyMatrix[Graph[Range[8],Map[Function[e,Apply[UndirectedEdge,e]],edges]]]];
  step = Function[state,Module[{x = First[state],score},score = Last[state]+5*Dot[a,x]-3*x*Map[Total,a];
  {Table[Part[x,Min[MaximalBy[Flatten[Position[Part[a,i],1]],Function[j,Part[score,j]]]]],{i,8}],score}]];
  NestList[step,{{1,1,0,0,1,0,1,0},ConstantArray[0,8]},4]]
~~~

The ledger paired with each new profile includes the round that determined it. The initial ledger is zero.

## Two controls for convergence

~~~wolfram
{NestList[Reverse,{1,0},5],Table[{k,ConstantArray[2*(5-3)*k,3]},{k,0,5}]}
~~~

One experiment changes individual choices without moving the proportion. The other keeps choices fixed while earnings change.

## Continue past the fifth round

~~~wolfram
Module[{edges = {{1,2},{1,6},{2,3},{2,6},{2,4},{3,5},{3,6},{3,7},{4,5},{4,6},{5,6},{5,7},{6,7}},a,nbr,step,follow,rows,cost = 2},a = Normal[AdjacencyMatrix[Graph[Range[7],Map[Function[e,Apply[UndirectedEdge,e]],edges]]]];
  nbr = Function[i,Union[{i},Flatten[Position[Part[a,i],1]]]];
  step = Function[x,Module[{score = 8*Dot[a,x]-cost*x*Map[Total,a]},Table[With[{top = MaximalBy[nbr[i],Function[j,Part[score,j]]]},If[MemberQ[Part[x,top],Part[x,i]],Part[x,i],Part[x,First[top]]]],{i,7}]]];
  follow = Function[x,Module[{p = x,h = {},j},While[MemberQ[h,p]==False,h = Append[h,p];
  p = step[p]];
  j = First[FirstPosition[h,p]];
  {x,j-1,Length[h]-j+1,p,Total[p]}]];
  rows = Map[follow,Tuples[{0,1},7]];
  {Counts[Part[rows,All,3]],Counts[Part[Select[rows,Function[r,Part[r,3]==1]],All,5]],rows}]
~~~

Each row gives the starting profile, updates before recurrence, period, first repeated profile and its number of cooperators. The first two summaries count periods and final cooperation among fixed profiles.

## Check

Why might agent 8 switch even after earning 10?

<details><summary>Hint and explanation</summary>

Check who is eligible to be copied. In the eight-person network both neighbors of 8 cooperate at the start.

Agent 8 defects and receives two benefits of 5. Its own score is ineligible, and both neighbors cooperate. It must switch. Agent 4 starts by defecting with three cooperating neighbors, earning 15.

</details>

## Modeling journal

Mini Project 4 · Choose one opinion, cooperation or resource model. Change one assumption at a time. Show two histories and explain why they differ. Identify one real-world influence that your rule omits.
