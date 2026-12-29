# Who is connected to whom?

MATH 199 · Lab 4 · Network notebook & cloud variant · Vignon S. Oussa

[Read and experiment](https://vignonoussa.com/math-for-social-dynamics-ebook/#sd-graph) · [Starter](starters/05-graph.nb) · [Class notebook](05-graph.nb) · [Wolfram source](05-graph.wl)

## Can a single link hold two communities together?

Draw a triangle on a, b, c and a second on d, e, f. Connect c to d. Give g a place on the page but leave it alone. A vertex is an individual. An undirected edge represents mutual contact. A path is a chain of such contacts. A component is a maximal group linked by paths.

**degree(i) = sum of row i in the adjacency matrix**

The graph has seven vertices and seven edges. Its degrees in order are 2, 2, 3, 3, 2, 2, 0. Their sum is 14 because each edge is counted at both ends. The matrix is symmetric. An empty row for g preserves evidence of isolation.

Read row c and follow the path a → c → d → f. Remove the bridge, then connect g to a. Compare degree, connectedness and the number of components after each change.

The small Wolfram Cloud version uses 20 vertices. The local notebook scales to 700 and redraws 20 times. Each vertex picks another. We merge reciprocal choices into one undirected edge. A later comparison allows each possible pair to connect independently.

## Restore all seven names

Keep vertices in the order a, b, c, d, e, f, g. The class picture used colored diamonds, with g separate. List the pairs ab, ac, bc, cd, de, df, ef. The row for c is (1, 1, 0, 1, 0, 0, 0). The row for e contains ones only in the d and f columns. Check the individual calls VertexDegree[G,g] = 0 and VertexDegree[G,e] = 2 before computing the full list.

## Walk the graph

There is no direct link from a to f. A shortest path is a → c → d → f, of length three. No shorter one can cross the only connection between triangles and still reach f. Compare the components after deleting c–d. A vertex can remain in the graph even when it appears in no edge. This is why the original Graph call explicitly lists the vertices.

## Twenty random pictures

Let V = {1,…,n}. For each k, choose uniformly from V with k removed. Draw an undirected link. The local file stores one choice list R, then makes 20 new drawings at n = 700. The cloud example starts smaller at 20. Reciprocal picks describe one relationship in a simple graph. The printed count of choices and the number of distinct edges can differ. Keep the seven-person graph separate when assigning a large graph to G.

## What can chance connect?

The independent-edge activity gives each of n(n − 1)/2 pairs probability q. A particular vertex is isolated with probability (1 − q)ⁿ⁻¹. By contrast the one-choice construction guarantees it a neighbor. Test q = 0 and q = 1, compare connected components, then discuss whether a message could ever cross between them.

[Original record · Who is connected to whom.nb](records/connections.nb)

## Read the classroom graph

~~~wolfram
Module[{g = Graph[{"a","b","c","d","e","f","g"},Map[Function[e,Apply[UndirectedEdge,e]],{{"a","b"},{"a","c"},{"b","c"},{"c","d"},{"d","e"},{"d","f"},{"e","f"}}],VertexLabels->"Name"]},{g,VertexDegree[g],EdgeCount[g],ConnectedComponents[g],MatrixForm[Normal[AdjacencyMatrix[g]]]}]
~~~

The last row is zero and the two entries for c–d agree.

## Twenty drawings

~~~wolfram
BlockRandom[SeedRandom[199];
  Module[{n = 20,v,graphs},v = Range[n];
  graphs = Table[SimpleGraph[Graph[v,Table[UndirectedEdge[i,RandomChoice[DeleteCases[v,i]]],{i,v}]]],{20}];
  {First[graphs],Map[EdgeCount,graphs],Map[Function[g,Length[ConnectedComponents[g]]],graphs]}]]
~~~

Repeat with n = 700. No one is isolated because everyone chooses another person. That fact alone cannot guarantee connectedness.

## Count choices and check the isolate

~~~wolfram
BlockRandom[SeedRandom[199];
  Module[{n = 700,v,picks,g},v = Range[n];
  picks = Table[UndirectedEdge[k,RandomChoice[Complement[v,{k}]]],{k,v}];
  g = SimpleGraph[Graph[v,picks]];
  {Length[picks],EdgeCount[g],VertexCount[g],Min[VertexDegree[g]],Graph[g,VertexSize->Tiny]}]]
~~~

Search for reciprocal picks if the number of distinct edges falls below 700.

## Check

How can a vertex with no links affect an average?

<details><summary>Hint and explanation</summary>

Compare the same total degree divided by six and by seven.

The average degree falls from 14/6 to 14/7 = 2 when the isolate is included. The original graph has two components. Deleting c–d creates three while leaving both triangles intact.

</details>

## Modeling journal

Make a graph with one extra edge. Predict two rows that will change. Explain whether that link creates a shorter route, joins components or does both for some pair of vertices.
