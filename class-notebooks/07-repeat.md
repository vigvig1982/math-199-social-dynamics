# Why repeat a simulation?

MATH 199 · Lab 6 · Repeated trials & random graph lab · Vignon S. Oussa

[Read and experiment](https://vignonoussa.com/math-for-social-dynamics-ebook/#sd-repeat) · [Starter](starters/07-repeat.nb) · [Class notebook](07-repeat.nb) · [Wolfram source](07-repeat.wl)

## If two runs disagree, what does the model actually predict?

Keep the eight people and the source from Lab 5. Give each informed-to-uninformed contact a fresh independent chance p to succeed every round. A missed message can be tried again. Stop every run at the same round and count those informed. This is an edited implementation of the repeated-trial assignment.

**Average reach = sum of final counts ÷ number of runs**

At p = 0.5, two independent attempts reach person 4 with probability 1 − (1 − 0.5)² = 0.75, provided 2 and 3 already know. This is conditional. If both must first receive the news, the probability that 4 knows by the end of round 2 is 1 − (1 − p²)².

Use 20 trials, then 500. Compare the entire frequency table with the mean. At p = 1 the simulation should reproduce the exact Lab 5 result. At p = 0 it should leave the source alone.

A second experiment redraws the network itself. With n vertices, there are n(n − 1)/2 possible undirected pairs. At independent link probability q the expected edge count is q times that number. Distinguish randomness in who can speak from randomness in whether a message arrives.

## Specify the experiment

Draw the eight-person graph once. In each round test only links with exactly one informed endpoint at the beginning of that round. Use a fresh draw for each such link. Remember all successes, including those from previous rounds. At a fixed horizon record the number informed. Changing the graph in the middle of a trial would mix two mechanisms.

## From a table to a distribution

For each possible final count from 1 to 8 write the number of trials ending there. The frequencies must add to the trial count. Multiply each count by its frequency and divide the sum by the number of trials to recover the mean. A mean of 5.3 is possible even though a run can never finish with 5.3 people.

## Make the comparison fair

Record p, the round limit, source, graph and seed. Run at least 20 trials per setting. Repeat with 500. With the bridge missing the right four people cannot hear, even at p = 1. With it present, all eight hear by round 5 at p = 1. Check these endpoints before interpreting intermediate probabilities. Independent runs use fresh draws within the loop.

## Prepare Report I

Compare two frequency tables with the same horizon. Record the median, range and fraction of runs reaching all eight. Explain one unusually small count in terms of events that might have failed. Distinguish a conditional calculation about two known senders from the probability that those senders were reached in time.

## Retry on the same network

~~~wolfram
BlockRandom[SeedRandom[199];
  Module[{edges = {{1,2},{1,3},{2,4},{3,4},{4,5},{5,6},{5,7},{7,8}},p = 0.5,step,counts},step = Function[s,Union[s,Flatten[Select[edges,Function[e,Length[Intersection[s,e]]==1 && RandomReal[]<p]]]]];
  counts = Table[Length[Nest[step,{1},5]],{200}];
  {Counts[counts],N[Mean[counts]],MinMax[counts]}]]
~~~

The input set is held fixed until all contacts have been tested. Change p to 0 and 1 as checks.

## Random connections

~~~wolfram
BlockRandom[SeedRandom[199];
  Module[{n = 20,q = 0.1,links},links = Subsets[Range[n],{2}];
  {q*Binomial[n,2],Table[Length[Select[links,Function[e,RandomReal[]<q]]],{20}]}]]
~~~

The expected number of edges is 19. An isolated vertex is possible under this rule.

## Check

At p = 0.5, what is the probability that 4 has heard by round 2?

<details><summary>Hint and explanation</summary>

The two paths use four different edges. Each path needs two successes. Calculate the chance both paths fail.

Each path succeeds with probability 1/4. Both fail with probability (3/4)², so the answer is 7/16. A finite trial fraction will usually differ.

</details>

## Modeling journal

Report I · Keep the horizon, success probability and source fixed. Compare two network structures. Supply a frequency table, a measure of center and an exception to any claim about a typical run. Record enough settings to reproduce the experiment.
