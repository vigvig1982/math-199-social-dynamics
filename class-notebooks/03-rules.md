# Rules make worlds

MATH 199 · Lab 2 · Simple rules notebook · Vignon S. Oussa

[Read and experiment](https://vignonoussa.com/math-for-social-dynamics-ebook/#sd-rules) · [Starter](starters/03-rules.nb) · [Class notebook](03-rules.nb) · [Wolfram source](03-rules.wl)

## How much can change when we apply just one instruction over and over?

A rule assigns exactly one output to every allowed input. To repeat the same rule, make sure its output can be fed back in. An initial value and all its successive images form an orbit. Keep the initial value at step zero.

**xₙ₊₁ = f(xₙ)     ·     f(x) = 2x + 1,  x/2  or  4x(1 − x)**

Starting at 1, doubling and adding 1 gives 1, 3, 7, 15, 31. The number 15 breaks the early suggestion of primes. Starting at 0.2, the quadratic rule gives 0.64 and then 0.9216. Starting at 0.3, halving gives 0.15 and 0.075. Compute two steps by hand before plotting.

Switch between the three numerical rules and the triangle construction. For the triangles a step turns each vertex a quarter turn about the origin and divides both coordinates by 1.15. Look again after four turns.

For a second view of the quadratic, put x = sin²(πt). The double-angle identity gives 4x(1 − x) = sin²(2πt). In the Mandelbrot example the input is a complex parameter c. Starting at z = 0, iterate z² + c and ask whether the orbit stays bounded. A finite computation may leave the answer undecided.

## Three orbits

~~~wolfram
Module[{a,b,c},a = NestList[Function[x,2*x+1],1,20];
  b = NestList[Function[x,4*x*(1-x)],0.2,20];
  c = NestList[Function[x,x/2],0.3,50];
  {a,Map[PrimeQ,a],ListLinePlot[b,DataRange->{0,20},AxesLabel->{"step","state"}],ListLinePlot[c,DataRange->{0,50},PlotRange->All]}]
~~~

PrimeQ gives False for 1 and 15. The halving orbit stays positive at every finite step.

## Quarter turns

~~~wolfram
Module[{v = {{-1,1},{0,2},{1,1}}},Graphics[Table[{Opacity[0.45],Triangle[Map[Function[p,1.15^(-k)*Dot[RotationMatrix[k*Pi/2],p]],v]]},{k,0,5}],Axes->True,PlotRange->3]]
~~~

Increasing k by four preserves direction and reduces every distance by the same factor.

## Two extensions

~~~wolfram
{FullSimplify[4*Sin[Pi*t]^2*(1-Sin[Pi*t]^2)==Sin[2*Pi*t]^2],MandelbrotSetPlot[]}
~~~

The exact identity explains the angle doubling. The parameter image is a separate experiment with complex iteration.

## Check

Does the triangle return to its original state after four turns?

<details><summary>Hint and explanation</summary>

Separate the angle from the distance to the origin. Track the vertex (0, 2).

The direction returns. Its new height is 2/1.15⁴, about 1.144. The six drawings from k = 0 through 5 form a finite pattern. They cannot establish infinite self-similarity.

</details>

## Modeling journal

Mini Project 1 · Change one rule or compare three parameter settings in the next lab. Include a hand calculation, a labeled orbit and a sentence identifying what stayed fixed.
