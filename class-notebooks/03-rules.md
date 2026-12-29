# Rules make worlds

MATH 199 · Lab 2 · Simple rules notebook · Vignon S. Oussa

[Read and experiment](https://vignonoussa.com/math-for-social-dynamics-ebook/#sd-rules) · [Starter](starters/03-rules.nb) · [Class notebook](03-rules.nb) · [Wolfram source](03-rules.wl)

## How much can change when we apply just one instruction over and over?

A rule assigns exactly one output to every allowed input. To repeat the same rule, make sure its output can be fed back in. An initial value and all its successive images form an orbit. Keep the initial value at step zero.

**xₙ₊₁ = f(xₙ)     ·     f(x) = 2x + 1,  x/2  or  4x(1 − x)**

Starting at 1, doubling and adding 1 gives 1, 3, 7, 15, 31. The number 15 breaks the early suggestion of primes. Starting at 0.2, the quadratic rule gives 0.64 and then 0.9216. Starting at 0.3, halving gives 0.15 and 0.075. Compute two steps by hand before plotting.

Try the six triangles, then the printout’s 201 triangles. Compare the trajectories starting just below and above 0.5. The initial value is included at step zero.

For a second view of the quadratic, put x = sin²(πt). The double-angle identity gives 4x(1 − x) = sin²(2πt). In the Mandelbrot example the input is a complex parameter c. Starting at z = 0, iterate z² + c and ask whether the orbit stays bounded. A finite computation may leave the answer undecided.

## Start with a definition

Explain a rule in your own words in one or two paragraphs. Then give at least three sentences identifying a domain X, a target Y and the requirement that each input has one output. For f(x) = 2x + 1 we get f(0) = 1 and f(2) = 5. To repeat f start at x = 1 and apply it 20 times. Nest returns one iterate. NestList includes the initial value. Adding 1 to each entry doubles the previous shifted value, so xₖ = 2ᵏ⁺¹ − 1. Check primality term by term.

## Three different questions about iteration

Plot h(x) = 4x(1 − x) for 0 ≤ x ≤ 1. Its maximum occurs at 1/2 and equals 1. Follow the orbit from 0.2 for 20 steps. The class also defined g(t) = 4 sin²(πt)(1 − sin²(πt)), plotted it from 0 to 2π and iterated it from 7.2. The identity g(t) = sin²(2πt) relates h to the angle. Reapplying g to the returned number is a different operation from doubling an angle on every step. Compare with 50 halvings from 0.3. At step k the latter equals 0.3/2ᵏ.

## From an orbit to a picture

Start at z₀ = 0 and set zₙ₊₁ = zₙ² + c. At c = −1 the orbit alternates between 0 and −1. At c = 1 the orbit is 0, 1, 2, 5, 26, … and escapes. Use MandelbrotSetPlot for the parameter portrait. A bounded-looking prefix is insufficient to establish membership. The classroom discussion also named cycles, bifurcations, chaos and synchronization. Describe what you measured before using any of these labels.

## Rotations and VignonFractal

Begin with (−1/2, 1), (0, 3/2), (1/2, 1). The larger working triangle uses (−1, 1), (0, 2), (1, 1). A turn through θ sends (x, y) to (x cos θ − y sin θ, x sin θ + y cos θ). A quarter turn gives (−1, −1), (−2, 0), (−1, 1). The notebook scales by 1.15⁻ᵏ for k = 0,…,5. Page 9 of the printout broadens this to a⁻ᵏ and kπ/n for k = −100,…,100. With a > 1, negative k enlarge the triangles. The printed table crosses 101 scale choices with ten turn divisors. That makes 1,010 pictures, each built from 201 triangles.

## A tipping point at one half

The printed lesson continues on pages 144–146. Set F(x) = 3x² − 2x³. Factor F(x) − x = x(1 − x)(2x − 1). Inside (0, 1/2) the difference is negative. Inside (1/2, 1) it is positive. Because F(x) = x²(3 − 2x) and 1 − F(x) = (1 − x)²(1 + 2x), the interval stays invariant. Each monotone bounded orbit has a limit and continuity makes that limit a fixed point. The starts 0.49 and 0.51 tend to 0 and 1 respectively. Exactly 0.5 stays at 0.5. A printed machine zero may reflect underflow.

## Check the last table

The final input rotates (1, 1) by k radians for k = 1 through 100. The first image is approximately (−0.301169, 1.38177). Squaring and adding the two coordinates cancels the mixed terms and gives 2. Rotation alone preserves length. The triangle family adds a separate scaling factor.

[Original record · How can a simple rule generate change.nb](records/simple-rules.nb)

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

## Plot a rule and iterate the trigonometric example

~~~wolfram
Module[{h = Function[x,4*x*(1-x)],g = Function[t,4*Sin[Pi*t]^2*(1-Sin[Pi*t]^2)]},{Plot[h[x],{x,0,1}],Plot[g[t],{t,0,2*Pi}],Rest[NestList[g,7.2,20]]}]
~~~

Angle doubling explains one substitution. Each subsequent call to g interprets its input as a new parameter.

## Rotate the initial triangle

~~~wolfram
Manipulate[With[{v = {{-1,1},{0,2},{1,1}}},Graphics[{Opacity[0.5],Triangle[v],Triangle[Map[Function[p,Dot[RotationMatrix[t],p]],v]]},Axes->True,GridLines->Automatic,PlotRange->3]],{t,0,2*Pi}]
~~~

At π/2 the top vertex is (−2,0). Compare this continuous control with the six discrete drawings.

## VignonFractal from the extended printout

~~~wolfram
Module[{v = {{-1,1},{0,2},{1,1}},vf},vf = Function[{a,n},Graphics[Table[Triangle[Map[Function[p,a^(-k)*Dot[RotationMatrix[k*Pi/n],p]],v]],{k,-100,100}]]];
  {vf[1.2,2],Manipulate[vf[b,j],{b,1,2,0.01},{j,1,10,1},SaveDefinitions->True]}]
~~~

The two controls visit the printed parameter table one drawing at a time. The complete table expression is included in the source notes.

## Tipping point and all three initial conditions

~~~wolfram
Module[{f = Function[x,3*x^2-2*x^3],h},h = Map[Function[s,NestList[f,s,20]],{0.49,0.5,0.51}];
  {Plot[f[x],{x,-2,2}],Factor[f[x]-x],h,ListLinePlot[h,DataRange->{0,20},PlotRange->{0,1},PlotLegends->{"0.49","0.50","0.51"}]}]
~~~

The middle orbit is stationary. Factorization explains the separation without relying on rounded numerical output.

## Rotation without scaling

~~~wolfram
Table[MatrixForm[N[Dot[RotationMatrix[k],{1,1}]]],{k,1,100}]
~~~

The angle is measured in radians. Check the Euclidean length of any two rows.

## Build the extended parameter table

~~~wolfram
Module[{v = {{-1,1},{0,2},{1,1}},vf,full = False},vf = Function[{a,n},Graphics[Table[Triangle[Map[Function[p,a^(-k)*Dot[RotationMatrix[k*Pi/n],p]],v]],{k,-100,100}]]];
  If[full,Table[vf[a,n],{a,1,2,0.01},{n,1,10}],vf[1.2,2]]]
~~~

Set full to True to produce all 101 rows of 10 pictures. Test one pair first because the complete table draws 203,010 triangles.

## Check

Does the triangle return to its original state after four turns?

<details><summary>Hint and explanation</summary>

Separate the angle from the distance to the origin. Track the vertex (0, 2).

The direction returns. Its new height is 2/1.15⁴, about 1.144. The six drawings from k = 0 through 5 form a finite pattern. They cannot establish infinite self-similarity.

</details>

## Modeling journal

Mini Project 1 · Change one rule or compare three parameter settings in the next lab. Include a hand calculation, a labeled orbit and a sentence identifying what stayed fixed.
