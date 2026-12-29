# Why cooperate?

MATH 199 · Lab 9 · Two cooperation labs · Vignon S. Oussa

[Read and experiment](https://vignonoussa.com/math-for-social-dynamics-ebook/#sd-cooperate) · [Starter](starters/11-cooperate.nb) · [Class notebook](11-cooperate.nb) · [Wolfram source](11-cooperate.wl)

## If someone earns more than either neighbor, must they keep their strategy?

On each link a cooperator C gives the other person a benefit β and pays a cost γ. A defector D gives nothing and pays nothing. With β = 8 and γ = 2, a cooperator earns 6 against C and −2 against D. A defector earns 8 against C and 0 against D.

**Score = β × cooperating neighbors − γ × degree × indicator of cooperation**

The seven-person classroom exercise starts with C at 1 and 4. Everyone copies a top scorer among themselves and their neighbors, retaining their own strategy in a tie when possible. In the eight-person exercise, β = 5, γ = 3. Earnings accumulate. Everyone must copy a neighbor. The lowest numbered best neighbor breaks a tie.

Compare the two setups. In the eight-person version, inspect 8 before and after the first update. Then change only the cost. Everyone chooses from the same previous round. The initial profile is round 1.

Seven people give 2⁷ = 128 starting profiles. With fixed edges, current scores and deterministic ties, a repeated profile forces the future to repeat. With accumulated earnings the state also includes the ledger. One repeated profile alone cannot establish a cycle.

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

## Check

Why might agent 8 switch even after earning 10?

<details><summary>Hint and explanation</summary>

Check who is eligible to be copied. In the eight-person network both neighbors of 8 cooperate at the start.

Agent 8 defects and receives two benefits of 5. Its own score is ineligible, and both neighbors cooperate. It must switch. Agent 4 starts by defecting with three cooperating neighbors, earning 15.

</details>

## Modeling journal

Mini Project 4 · Choose one opinion, cooperation or resource model. Change one assumption at a time. Show two histories and explain why they differ. Identify one real-world influence that your rule omits.
