# How does information spread?

MATH 199 · Lab 5 · Information spread notebook · Vignon S. Oussa

[Read and experiment](https://vignonoussa.com/math-for-social-dynamics-ebook/#sd-news) · [Starter](starters/06-news.nb) · [Class notebook](06-news.nb) · [Wolfram source](06-news.wl)

## When is a second messenger redundant, and when is one messenger indispensable?

Start with person 1. Each round, every informed person tells every neighbor. Everyone remembers. People who have just heard the message must wait until the next round to pass it on. Write K(t) for the set of people who know by round t.

**K(t + 1) = K(t) ∪ all neighbors of members of K(t)**

At t = 1 the set is {1, 2, 3}. Both 2 and 3 tell 4 in round 2. Combining the lists into a set gives {1, 2, 3, 4}. Person 5 first hears at round 3, people 6 and 7 at round 4 and person 8 at round 5. Each first arrival equals the length of a shortest path from 1.

Move the clock to round 2. Predict the next addition. Compare runs with and without edge 4–5 and then change the source. Watch for a set that stops growing.

The edited update flattens the neighbor lists and takes a union at every step. The 300-person version allows a self-choice as in the exercise. A loop cannot inform someone new. A stable informed set may be smaller than the whole population.

## Read K as a set

K(0) = {1} contains a single ID. Its first entry is the number 1. A closed neighborhood contains the named person as well as their direct contacts. NeighborhoodGraph followed by VertexList gives {1, 2, 3} up to ordering. Save it as K(1). Do not use the newly received information until the next bell.

## Reconstruct the nested lists

At the next bell list the three closed neighborhoods separately. They are {1, 2, 3}, {1, 2, 4} and {1, 3, 4}. There are nine entries, but four distinct IDs. The original loop stored a list of lists, so its next index could retrieve an entire group where an individual was intended. Flatten, then take the union. Check that K(t) is always a subset of K(t + 1).

## Prove a stopping rule

After t rounds a person knows exactly when a path of at most t links connects them to the source. At t = 0 only the source qualifies. Appending one edge reaches the next neighbors, and every new arrival has such a predecessor. This proves the next case. If no new vertex appears in a deterministic run, no later round can add one. Failed random attempts in Lab 6 require different reasoning.

## Repeat with 300 people

Each person chooses one from all 300, so a self-choice is possible. The classroom graph can contain loops or duplicate edges. For this reach calculation remove both after drawing. Start at {1}, iterate until the set stops changing and compare it with the connected component of 1. Label a plot by round and number reached. A plateau below 300 is a prediction of the graph, not necessarily an error.

[Original record · How does information spread.nb](records/spread.nb)

## Eight people

~~~wolfram
Module[{g,step,sets},g = Graph[Range[8],Map[Function[e,Apply[UndirectedEdge,e]],{{1,2},{1,3},{2,4},{3,4},{4,5},{5,6},{5,7},{7,8}}],VertexLabels->"Name"];
  step = Function[s,Union[s,Flatten[Map[Function[i,AdjacencyList[g,i]],s]]]];
  sets = NestList[step,{1},5];
  {g,sets,Map[Length,sets]}]
~~~

Delete the pair {4,5} and repeat. Compare the final size with the source component.

## A larger society

~~~wolfram
BlockRandom[SeedRandom[199];
  Module[{v = Range[300],g,step,history},g = SimpleGraph[Graph[v,Table[UndirectedEdge[i,RandomChoice[v]],{i,v}]]];
  step = Function[s,Union[s,Flatten[Map[Function[i,AdjacencyList[g,i]],s]]]];
  history = FixedPointList[step,{1},300];
  {Map[Length,history],Length[First[Select[ConnectedComponents[g],Function[z,MemberQ[z,1]]]]],Last[history]==Sort[First[Select[ConnectedComponents[g],Function[z,MemberQ[z,1]]]]]}]]
~~~

The final informed set is the component containing 1. The last two counts can coincide because the stopping test compares successive sets.

## Inspect the unmerged neighborhoods

~~~wolfram
Module[{g,first,groups},g = Graph[Range[8],Map[Function[e,Apply[UndirectedEdge,e]],{{1,2},{1,3},{2,4},{3,4},{4,5},{5,6},{5,7},{7,8}}]];
  first = Sort[VertexList[NeighborhoodGraph[g,1]]];
  groups = Map[Function[i,Sort[VertexList[NeighborhoodGraph[g,i]]]],first];
  {first,groups,Length[Flatten[groups]],Union[Flatten[groups]]}]
~~~

Compare the nine entries in the middle calculation with the four people in the final set.

## Check

If two people tell 4 at the same time, how many new people does that add?

<details><summary>Hint and explanation</summary>

List the recipients, then remove repeated IDs and anyone already informed.

Exactly one. With the bridge present and source 1, the counts are 1, 3, 4, 5, 7, 8. Without it the source can reach only four people, however long we wait.

</details>

## Modeling journal

Mini Project 2 · Show two graphs with the same starting person. Include a labeled table of counts. Explain the first divergence using a specific edge. In Lab 6 add repeated trials for Report I.
