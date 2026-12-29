# Where do the resources go?

MATH 199 · Lab 10 · Wolfram Cloud · dist.nb · Vignon S. Oussa

[Read and experiment](https://vignonoussa.com/math-for-social-dynamics-ebook/#sd-wealth) · [Starter](starters/12-wealth.nb) · [Class notebook](12-wealth.nb) · [Wolfram source](12-wealth.wl)

## How can a growing total coexist with an increasingly uneven distribution?

The class model puts 100 agents on a random graph with 230 edges. Initial resources are lognormal with log mean 4.5 and log standard deviation 0.45. Role cutoffs start at 115 and 230 and scale with 1.015ᵗ. Each step uses the old roles for every transaction.

**Next total = 1.015 × old total + correction from the zero floor**

From a balance of 80 a worker pays a middle agent min(0.025 × 80, 2.5) = 2. A worker pays an owner 4.5% capped at 4. A middle agent pays an owner 3.5% capped at 3.5. Within a role, the richer transfers 1% of the difference. These paired changes sum to zero.

Compare the original pool weights with equal shares on the same graph and starting balances. Follow the top ten agents’ share alongside the total. Then set growth to zero. What still moves?

Floor negative balances at zero. Deduct 1.2% of the result and pool that deduction with 1.5% of the old total. For post-drain balance b, the weights are 0.6, 1.5 + 0.01b and 3 + 0.04b by ascending role. Divide each weight by their sum, allocate the pool and recompute roles. Clipping a negative balance creates resources. Record it separately. Equal weights are an added control.

## Audit a single exchange

~~~wolfram
Module[{w = {80,100},d},d = (Last[w]-First[w])/100;
  {w+{d,-d},Total[w],Total[w]*1.015}]
~~~

Only the final quantity includes growth. Keep the exchange and full-step checks distinct.

## One hundred people, one hundred steps

~~~wolfram
BlockRandom[SeedRandom[42];
  Module[{n = 100,g,w0,adj,role,flow,step,h,growth = 0.015,equal = False},g = RandomGraph[{n,230}];
  adj = Table[AdjacencyList[g,i],{i,n}];
  w0 = RandomVariate[LogNormalDistribution[4.5,0.45],n];
  role = Function[{w,t},Map[Function[z,Which[z>=230*(1+growth)^t,3,z>=115*(1+growth)^t,2,True,1]],w]];
  flow = Function[{a,b,x,y},Which[a==b,0.01*(y-x),a>b,-flow[b,a,y,x],b==2,-Min[0.025*x,2.5],a==1,-Min[0.045*x,4],True,-Min[0.035*x,3.5]]];
  step = Function[state,Module[{w = First[state],t = Part[state,2],r,d,raw,b,pool,weights,floor},r = role[w,t];
  d = Table[Total[Table[flow[Part[r,i],Part[r,j],Part[w,i],Part[w,j]],{j,Part[adj,i]}]],{i,n}];
  raw = w+d;
  b = Map[Function[z,Max[0,z]],raw];
  floor = Total[b]-Total[raw];
  pool = 0.012*Total[b]+growth*Total[w];
  b = 0.988*b;
  weights = If[equal,ConstantArray[1,n],Table[Switch[Part[r,i],1,0.6,2,1.5+0.01*Part[b,i],3,3+0.04*Part[b,i]],{i,n}]];
  {b+pool*weights/Total[weights],t+1,floor}]];
  h = NestList[step,{w0,0,0},100];
  {Histogram[{w0,First[Last[h]]},30],Counts[role[First[Last[h]],100]],Map[Function[s,Total[TakeLargest[First[s],10]]/Total[First[s]]],Take[h,{1,101,10}]],Total[Part[h,All,3]]}]]
~~~

Change equal to True and keep seed 42. Compare the two histories. The last output sums the floor corrections without compounding.

## Check

If two workers start with 80 and 100 and have only each other as neighbors, what are their balances just after exchange?

<details><summary>Hint and explanation</summary>

Take one percent of the gap and move it from the larger to the smaller balance. Stop before the drain.

The transfer is 0.2, leaving 80.2 and 99.8. The sum stays 180. With 1.5% growth and no floor correction the full step ends at 182.7 in total, independent of pool weights.

</details>

## Modeling journal

Make a histogram for two dates. Report both a share and a total. Explain which change comes from exchange and which comes from pool allocation. Compare roles using the moving cutoffs.
