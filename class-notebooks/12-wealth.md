# Where do the resources go?

MATH 199 · Lab 10 · Wolfram Cloud · dist.nb · Vignon S. Oussa

[Read and experiment](https://vignonoussa.com/math-for-social-dynamics-ebook/#sd-wealth) · [Starter](starters/12-wealth.nb) · [Class notebook](12-wealth.nb) · [Wolfram source](12-wealth.wl)

## How can a growing total coexist with an increasingly uneven distribution?

The class model puts 100 agents on a random graph with 230 edges. Initial resources are lognormal with log mean 4.5 and log standard deviation 0.45. Role cutoffs start at 115 and 230 and scale with 1.015ᵗ. Each step uses the old roles for every transaction.

**Next total = 1.015 × old total + correction from the zero floor**

From a balance of 80 a worker pays a middle agent min(0.025 × 80, 2.5) = 2. A worker pays an owner 4.5% capped at 4. A middle agent pays an owner 3.5% capped at 3.5. Within a role, the richer transfers 1% of the difference. These paired changes sum to zero.

Compare the original pool weights with equal shares on the same graph and starting balances. Follow the top ten agents’ share alongside the total. Then set growth to zero. What still moves?

Floor negative balances at zero. Deduct 1.2% of the result and pool that deduction with 1.5% of the old total. For post-drain balance b, the weights are 0.6, 1.5 + 0.01b and 3 + 0.04b by ascending role. Divide each weight by their sum, allocate the pool and recompute roles. Clipping a negative balance creates resources. Record it separately. Equal weights are an added control.

## Read the original display

The source calls this an intentionally simplified simulation. Seed 42 fixes one graph and one lognormal population. The spring layout is held fixed for 100 updates. Disk size depends on the square root of balance plus 10, scaled using the largest value across the run. Red represents workers, blue with a light center represents middle agents and green with a gold center represents owners. The inner marks provide a second cue. Read the total and both moving cutoffs before comparing frames.

## Classify before exchanging

A balance equal to 115 at t = 0 enters the middle group. A balance equal to 230 enters the owner group. At t = 1 the bars are 116.725 and 233.45. If a balance stayed at 115, its role would change even though no money was lost. Assign old roles first. Compute each transfer from the same old balances and use opposite signs at the two endpoints.

## Trace one worker and one middle agent

For old balances 80 and 150 the transfer is 2. The intermediate balances are 78 and 152. Draining 1.2% leaves 77.064 and 150.176. The pool contains 2.76 returned units plus 3.45 in growth. Allocate 6.21 with weights 0.6 and 3.00176. The final pair totals 233.45. Compare this with splitting the same pool equally.

## Reconcile all 230 links

After summing transfers, clip any negative balances to zero. Let F be the sum of the deficits erased. If T was the total, the clipped total is T + F. Removing and then returning the drain cancels exactly. The remaining addition is gT. Check the residual T′ − (1 + g)T − F at every step. A small floating-point residual is expected. A positive floor correction is a separate modeling effect.

## Compare distributions

At t = 0, 10, 50 and 100 record group counts, total resources, the median and the share held by the ten largest balances. Reuse the initial graph and balances for a second allocation. Scaling the cutoff by the growth factor makes a class change a different question from a dollar gain. Histograms and top shares extend the original moving network view.

[Original record · dist.nb](records/dist.nb)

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

## Follow a payment through the pool

~~~wolfram
Module[{w = {80,150},b,pool,weights},b = w+{-2,2};
  pool = 0.012*Total[b]+0.015*Total[w];
  b = 0.988*b;
  weights = {0.6,1.5+0.01*Last[b]};
  {b,pool,weights,b+pool*weights/Total[weights],b+pool/2}]
~~~

Compare individual balances before rounding. Both allocations have the same total.

## Replay the network with the original visual encoding

~~~wolfram
BlockRandom[SeedRandom[42];
  Module[{n = 100,g,w0,adj,role,flow,step,h,growth = 0.015,equal = False,pos,edges,maxW},g = RandomGraph[{n,230}];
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
  pos = 20*Map[Rescale,Transpose[GraphEmbedding[g,"SpringElectricalEmbedding"]]];
  pos = Transpose[pos];
  edges = Map[Function[e,Line[Part[pos,Apply[List,e]]]],EdgeList[g]];
  maxW = Max[Flatten[Part[h,All,1]]];
  Manipulate[Module[{w = Part[h,k+1,1],r,radii,colors},r = role[w,k];
  radii = Map[Function[x,Rescale[Sqrt[x+10],{Sqrt[10],Sqrt[maxW+10]},{0.035,0.45}]],w];
  colors = {RGBColor[0.9,0.25,0.2],RGBColor[0.2,0.55,0.9],RGBColor[0.1,0.85,0.3]};
  Graphics[{{LightGray,Thin,edges},Table[{Part[colors,Part[r,i]],EdgeForm[Black],Disk[Part[pos,i],Part[radii,i]],Which[Part[r,i]==3 && Part[radii,i]>0.055,{Yellow,Disk[Part[pos,i],0.28*Part[radii,i]]},Part[r,i]==2 && Part[radii,i]>0.055,{White,Disk[Part[pos,i],0.22*Part[radii,i]]},True,Nothing]},{i,n}]},PlotRange->All,PlotRangePadding->0.5,ImageSize->560,PlotLabel->Column[{Row[{"t = ",k,"   Workers ",Count[r,1],"   Middle ",Count[r,2],"   Owners ",Count[r,3]}],Row[{"Total ",Round[Total[w],0.1],"   Owner cutoff ",Round[230*(1+growth)^k,0.1]}]}]]],{k,0,100,1},SaveDefinitions->True]]]
~~~

The graph keeps one layout across 101 frames. The largest balance in the entire history fixes the scale of all disks. A white or yellow center marks a middle agent or an owner when the disk is large enough.

## Check

If two workers start with 80 and 100 and have only each other as neighbors, what are their balances just after exchange?

<details><summary>Hint and explanation</summary>

Take one percent of the gap and move it from the larger to the smaller balance. Stop before the drain.

The transfer is 0.2, leaving 80.2 and 99.8. The sum stays 180. With 1.5% growth and no floor correction the full step ends at 182.7 in total, independent of pool weights.

</details>

## Modeling journal

Make a histogram for two dates. Report both a share and a total. Explain which change comes from exchange and which comes from pool allocation. Compare roles using the moving cutoffs.
