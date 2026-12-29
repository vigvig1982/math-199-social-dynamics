# The social puzzle

MATH 199 · Lab 0 · First meeting & Project 0 · Vignon S. Oussa

[Read and experiment](https://vignonoussa.com/math-for-social-dynamics-ebook/#sd-puzzle) · [Starter](starters/01-puzzle.nb) · [Class notebook](01-puzzle.nb) · [Wolfram source](01-puzzle.wl)

## When does “everyone heard about it” become a question we can test?

An announcement passes through a group. One person remembers hearing it twice. A friend never heard it. A count of messages and a count of people answer different questions. Decide which matters before choosing a model.

**Reach = distinct people informed ÷ people in the group**

Imagine eight people, numbered 1 through 8. Person 1 starts with the news. At the first bell, 2 and 3 hear it. At the second, both tell 4. Five records now appear in the log, including the initial source. Only four people have the news. In this example, hearing it again leaves a person informed.

The log is a new illustration drawn from the class network. Move through it one round at a time. Predict the first round in which at least half of the group has heard the news.

Open a notebook in Wolfram Cloud or Mathematica. Evaluate the cell with Shift+Enter. Save a copy, reopen it and change the last ID to 5. Check the result before practicing submission. This is an ungraded access check.

## Counting once

~~~wolfram
Module[{log = {1,2,3,4,4}}, {Length[log], DeleteDuplicates[log], Length[DeleteDuplicates[log]]/8}]
~~~

The five records contain four distinct IDs. Mathematica returns the exact fraction 1/2.

## Check

Can a fraction of people reached exceed 1?

<details><summary>Hint and explanation</summary>

Match every informed person to one seat in the group. What would a ninth seat mean?

No. The numerator is a subset of the denominator. Counting repeated notices instead would give nine records for eight people by the last round, a useful warning that the unit changed.

</details>

## Modeling journal

Project 0 · Describe a social pattern in two to four sentences. Ask one focused question. Define two or three quantities and their units. Record a source, its author, date and location. Explain its relevance and one weakness. State an assumption, a limitation and a revision prompted by a peer.
