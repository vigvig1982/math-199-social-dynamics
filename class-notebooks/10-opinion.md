# Who listens to whom?

MATH 199 · Lab 8 · Opinion dynamics lessons · Vignon S. Oussa

[Read and experiment](https://vignonoussa.com/math-for-social-dynamics-ebook/#sd-opinion) · [Starter](starters/10-opinion.nb) · [Class notebook](10-opinion.nb) · [Wolfram source](10-opinion.wl)

## Can six people keep talking and still end up in separate groups?

A campus group is dividing a budget between indoor and outdoor activities. Record each preferred outdoor share between 0 and 1. Begin with 0.10, 0.20, 0.30, 0.70, 0.80 and 0.90. A person listens to every opinion at distance at most ε from their own, including themselves.

**New opinion = sum of accepted opinions ÷ number accepted**

At ε = 0.15 the first listener accepts 0.10 and 0.20. Their mean is 0.15. The second listener hears three people and stays at 0.20. Everyone uses the old list. The complete next row is 0.15, 0.20, 0.25, 0.75, 0.80, 0.85.

Move ε to 1, then to 0.05, and return to 0.15. Change the round. The spread is the highest opinion minus the lowest. Which setting freezes the original disagreement?

The weighted lab lets a listener reserve a share s for their own view. The rest goes to a weighted mean of neighbors. With no incoming weight, keep the current view. The second cell explores this separate rule for two people.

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

## Check

What happens in one round when everyone accepts every opinion?

<details><summary>Hint and explanation</summary>

All six listeners use the same sum, 3. Divide it by the size of the group.

All six move to 0.5 and stay there. With ε = 0.05, each listens only to themselves. With ε = 0.15, two groups settle at 0.2 and 0.8 after the second update.

</details>

## Modeling journal

Draw the listening sets for two different tolerances. Compare final spreads. Explain what ε leaves out about why a person might trust a speaker.
