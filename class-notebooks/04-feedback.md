# The return path

MATH 199 · Lab 3 · Feedback notebook · Vignon S. Oussa

[Read and experiment](https://vignonoussa.com/math-for-social-dynamics-ebook/#sd-feedback) · [Starter](starters/04-feedback.nb) · [Class notebook](04-feedback.nb) · [Wolfram source](04-feedback.wl)

## What changes when a system uses its own output as its next input?

A state x records where the system is. An input u helps determine the next state. A measurement y reports something about it. The class starts x and u with two independent numbers between 0 and 1. Here the controls let you hold that pair fixed while changing the return path.

**x′ = cos(x² + u²)     ·     y′ = sin((x′)²)     ·     u′ = cosh(y′/(1 + y′))**

Read left to right. Compute the new x first, measure that new state, then return a signal. With x = u = 0, the first new state is 1, the reading is sin(1) ≈ 0.8415 and the input is about 1.106. The next state uses that input. Angles are in radians.

Compare the class rule with a fixed input and a half-strength return. The slider blends the original input and the returned signal. With weight 1 you have the notebook rule. With weight 0 the input stays at its initial value.

The controls add a comparison to the original return function. The functions are chosen to investigate feedback. Interpreting this signal as a social measurement would require a separate argument.

## State, measurement and return

~~~wolfram
Module[{x = 0.3,u = 0.6,y},Table[x = Cos[x^2+u^2];
  y = Sin[x^2];
  u = Cosh[y/(1+y)];
  {x,y,u},{k,1,20}]]
~~~

Each row contains the newly computed state, measurement and next input. Change 20 to any integer from 2 to 50.

## A reproducible random start

~~~wolfram
BlockRandom[SeedRandom[199];
  Module[{x0 = RandomReal[],u0 = RandomReal[],run},run = Function[w,Module[{x = x0,u = u0,y},Table[x = Cos[x^2+u^2];
  y = Sin[x^2];
  u = (1-w)*u0+w*Cosh[y/(1+y)];
  x,{k,1,50}]]];
  {x0,u0,ListLinePlot[Map[run,{0,0.5,1}],PlotLegends->{"fixed","half","full"},AxesLabel->{"step","state"}]}]]
~~~

The initial state and input are reused for all three runs. The first state is independent of the return weight.

## Check

Why can the denominator in the return path never vanish after a state update?

<details><summary>Hint and explanation</summary>

Find the range of cosine first. Square that interval before taking sine.

Every new state lies in [−1, 1], so its square lies in [0, 1]. Sine is nonnegative there, which makes 1 + y at least 1.

</details>

## Modeling journal

Compare return weights 0, 0.5 and 1 through step 20. Explain why the first state is identical in all three runs and identify when two traces first differ.
