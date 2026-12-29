# What is emergence?

MATH 199 · Synthesis 1 · Emergence notebook · Vignon S. Oussa

[Read and experiment](https://vignonoussa.com/math-for-social-dynamics-ebook/#sd-birds) · [Starter](starters/09-birds.nb) · [Class notebook](09-birds.nb) · [Wolfram source](09-birds.wl)

## Why do the birds gather near the center before they have even moved?

Place 50 points in a unit disk. For each, choose an angle uniformly from 0 to 2π and a radius uniformly from 0 to 1. Give each point a direction vector with two independently drawn components between −1 and 1. These are initial conditions. No bird has yet responded to another.

**(x, y) = (r cos θ, r sin θ)     ·     area inside radius r = πr²**

A uniform radius puts half the points inside radius 1/2 on average. That inner disk occupies just one quarter of the area. The initial crowding comes from the sampling rule. To sample uniformly by area let r = √U, with U uniform on [0, 1].

Keep the angles and the underlying draws fixed. Switch the radius rule. Count the dots inside the small circle and compare the share with your prediction. Inspect the first direction vector separately.

The area-uniform comparison is an extension. Independent vector components do not give every bird the same speed. To model flocking you would still need a movement rule, an interaction neighborhood and a boundary rule.

## Draw a single bird

Plot x² + y² ≤ 1 with each axis ranging from −2 to 2. To place a single red point, take r in [0,1] and θ in [0,2π]. At r = 1/2 and θ = π/3 the point is (1/4, √3/4). Its squared distance from the origin is 1/4. Use this check before replacing the two numbers with random draws.

## Repeat the notebook construction

The first list of 50 stores coordinate pairs. A second list stores two-component direction vectors. Pair Pos[[1]] with Dir[[1]], then inspect each separately. The final cell draws a fresh group of 40 and stores Point objects. Distinguish a list of coordinates from the graphics instructions that render them. Both versions start from independent uniform radii.

## Is the center special?

In the original sampling rule a ring from 0.1 to 0.2 has the same probability as one from 0.8 to 0.9. Their areas differ. Keep each underlying U and angle fixed and compare r = U with r = √U. The second rule makes the chance of landing within radius a equal to a². Record the inner share under both and repeat with another seed.

## From initialization to emergence

A vector (1,1) is longer than (1,0), and sampling components in a square favors some directions. A common speed would require normalization and a convention for zero. There is no motion or alignment step in the notebook. Use that absence to test a claim that the points must have attracted one another.

[Original record · What is emergence.nb](records/emergence.nb)

## Positions and directions

~~~wolfram
BlockRandom[SeedRandom[199];
  Module[{u = RandomReal[{0,1},50],a = RandomReal[{0,2*Pi},50],v = RandomReal[{-1,1},{50,2}],pos,p,q},pos = Function[r,Transpose[{r*Cos[a],r*Sin[a]}]];
  p = pos[u];
  q = pos[Sqrt[u]];
  {First[p],First[v],Map[Function[z,Count[Map[Function[b,Norm[b]<=0.5],z],True]],{p,q}],GraphicsRow[Map[Function[z,Graphics[{Circle[],Circle[{0,0},0.5],Point[z]},PlotRange->1.05]],{p,q}]]}]]
~~~

Match the first position with its direction. The two pictures use the same random numbers. Only the transformation of radius changes.

## One red point and a second drawing of forty

~~~wolfram
BlockRandom[SeedRandom[199];
  Module[{disk,make,p,q},disk = RegionPlot[x^2+y^2<=1,{x,-2,2},{y,-2,2},GridLines->Automatic];
  make = Function[n,Table[With[{r = RandomReal[],t = RandomReal[{0,2*Pi}]},{r*Cos[t],r*Sin[t]}],{n}]];
  p = First[make[1]];
  q = Map[Point,make[40]];
  {Show[disk,Graphics[{Red,Point[p]}]],Show[disk,Graphics[q]]}]]
~~~

The forty-point picture is another initialization, not a later generation of the fifty.

## Check

With 50 birds, how many should we expect inside the small disk under each rule?

<details><summary>Hint and explanation</summary>

For the second rule solve √U ≤ 1/2 for U.

The expected counts are 25 and 12.5. A mean over repeated drawings can be fractional even though a single count must be an integer.

</details>

## Modeling journal

Report II · Use the threshold experiment or the opinion lesson. Describe a pattern, name a local mechanism and test one competing explanation. For your final proposal specify a starting population, one rule, one comparison and a check.
