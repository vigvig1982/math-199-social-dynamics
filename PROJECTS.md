# A writing path through Math for Social Dynamics

Keep a dated journal inside your working notebook. Use one entry per investigation. Write down the question, prediction, fixed settings, one deliberate change and the evidence. Finish with one limitation and a revision. Preserve the seed for a run you wish to reproduce. Give each independent trial a fresh draw.

## From a question to an experiment

| Milestone | What to bring |
| --- | --- |
| Project 0 · The Social Puzzle | A one-page observation, a focused question, measurable variables, a source you have evaluated, an assumption, a limitation and a change prompted by feedback. Practice opening, running, saving and reopening a notebook. |
| 1 · Rules Make Worlds | Labs 2–3. Extend a repeated rule or compare three parameter settings. Include a two-step hand calculation and a labeled trace. |
| 2 · A Connected Society | Labs 4–5. Compare spread on two graphs. Show the changed link and identify the first round when outcomes differ. Add Lab 6 trials for Report I. |
| 3 · Local Decisions, Global Patterns | Lab 7 and Journal Synthesis 1. Hold the initial pattern fixed. Change a local condition. Compare at least two measures of the pattern and explain one mechanism. |
| 4 · An Opinion or Resource Society | Use one of Labs 8–10. Keep the initial state fixed and change a listening, copying or exchange rule. Show what the numbers imply and what they leave open. |
| 5 · When an Algorithm Joins Society | Labs 11–12. Compute an item ranking by hand, then compare exposure policies. Document ties and the response rule. |

## Three reports

The Fall 2026 writing plan called for at least five pages per paper. Cite sources consistently by author and year and include a reference list. A source can support a choice of model or document a setting. It does not automatically validate the model.

1. **Information, Networks, and Evidence.** Expand Mini Project 2. Use the Lab 6 distribution, at least two credible background sources, a draft, feedback and a revision. Explain how the graph and the contact rule contribute separately.
2. **Emergence, Clustering, and Social Dynamics.** Develop Mini Project 3 or the opinion investigation. Use at least three sources. Relate the local rule to a measured global pattern and test a competing explanation. Revise after feedback.
3. **Final Artificial Society Report.** Normally six to eight pages and at least three sources. Combine two familiar ideas, give the model specification and explain a new comparison. Include your model check and a remaining limitation.

## Reproducible final investigation

Prepare a one-page proposal, working prototype, experiment plan, full draft, revision and short showcase. Submit an editable notebook with the report. Identify your own contribution and credit sources of code or ideas.

- State the question and define agents, variables, units, initial conditions and the order of updates.
- Work out a small case by hand. Decide how to detect an error before running the larger experiment.
- Compare a baseline with a meaningful modification. Test three reasonable values of one important parameter.
- For a stochastic model, run at least 20 independent trials per setting. Set the seed once outside the trial loop. Report a typical result and its variability. Twenty trials are a starting point.
- Include at least two labeled pieces of quantitative evidence, such as a table of medians and ranges and a plot of several runs. Label axes, state sample sizes and record settings.
- Use the last journal entry to name one correction you made and one remaining limitation. Explain both at the showcase.

### A possible study

At equal transmission probability, does an extra bridge change typical reach after five rounds? Keep the source at 1, compare the original eight-person graph with the same graph plus edge 3–7 and test contact chances 0.25, 0.50 and 0.75. Compare the median and range and the fraction reaching all eight. Ensure the deterministic p = 1 run agrees with shortest path distances. This example is an optional starting point.

| Network | Contact chance | Horizon | Runs | Median | Minimum and maximum | Fraction reaching all |
| --- | --- | --- | --- | --- | --- | --- |
| Original | 0.25 | 5 | 20 or more | | | |
| Extra bridge | 0.25 | 5 | 20 or more | | | |

Copy the rows for the other settings. End with a claim bounded by the experiment, one piece of evidence that supports it and a condition under which it might fail.
