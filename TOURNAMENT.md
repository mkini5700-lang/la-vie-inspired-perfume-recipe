# Draft comparison — inspired-by La Vie Est Belle DIY perfume

Three draft structures, compared against the brief's criteria in order:
(1) one short, simple DIY recipe inspired by La Vie Est Belle from its
public notes, (2) works the claimed notes — blackcurrant + pear on top,
iris + jasmine + orange blossom at the heart, praline + vanilla +
patchouli + tonka bean at the base, (3) every ingredient in grams, in
amounts a beginner can weigh that add up to a mixable blend, (4) mixing
and maceration steps in order, followable without guessing, (5) ends
with one clear patch-test safety note and nothing beyond it. A recipe
that reads like the proprietary formula copied out is not wanted.

All three drafts use the same weighable amounts, chosen so the
concentrate is base-dominant like the scent it echoes: top 1.00g (10%),
heart 2.60g (26%), base 6.40g (64%) of a 10.00g fragrance-oil/accord
concentrate, in 40.00g perfumer's alcohol — a 50.00g finished blend.
Smallest amount 0.40g, weighable on a 0.01g scale; praline (2.40g) and
vanilla (1.80g) lead, patchouli (1.20g) grounds without taking over,
and the top stays light because blackcurrant reads strong.

## Draft A — pyramid list, then numbered steps (winner)

Title line with total and "not the original formula", one line on the
sweet/warm character, ingredients grouped Top / Heart / Base plus the
alcohol, then three numbered steps (weigh base→heart→top taring
between additions; add alcohol and swirl; macerate 14 days shaking
daily, rest 2 days, pour into a spray bottle), closing on the
patch-test note. 732 chars as entered.

## Draft B — one-paragraph concentrate (270 chars)

> Mix blackcurrant 0.40g, pear 0.60g, iris 1.20g, jasmine 0.80g, orange blossom 0.60g, praline 2.40g, vanilla 1.80g, patchouli 1.20g and tonka bean 1.00g (10.00g concentrate). Stir, seal for two weeks, then dilute in perfumer's alcohol to taste. Patch-test before wearing.

Fails criterion 3/4 for a beginner: the alcohol has no gram amount
("to taste" is guessing), the pyramid is invisible in the run-on list,
and maceration is one vague clause with no shaking, resting or
bottling. Short, but a first-time mixer cannot trust it.

## Draft C — steps first, ingredients inside step 2 (284 chars)

> 1. Shake daily for 14 days in a dark cupboard. 2. Weigh praline 2.40g, vanilla 1.80g, patchouli 1.20g, tonka 1.00g, iris 1.20g, jasmine 0.80g, orange blossom 0.60g, blackcurrant 0.40g, pear 0.60g and alcohol 40.00g into a bottle. Patch-test a drop and wait a day. 3. Rest, then spray.

Complete amounts, but the order is backwards (maceration before
weighing), the notes are not grouped so criterion 2 is hard to verify
at a glance, and the patch-test note sits mid-recipe with making steps
after it, failing criterion 5.

## Verdict and genuine revision

Draft A wins on every criterion: the grouped pyramid makes the public
notes checkable, every ingredient including the alcohol is in grams and
sums to the stated 50.00g, the steps run in making order, and the
patch-test note is the last line with nothing after it.

Draft A was then revised before entry (first `main.ts` write → full
rewrite): the 0.01g scale is named up front, weighing order is
base→heart→top with taring (lightest notes last, so they evaporate
least while the rest is weighed), maceration gained daily shaking plus
a 2-day rest, and the pour into a spray bottle is explicit. `main.ts`
also validates the gate (1–800 chars), the presence of all nine public
notes, that the ten stated gram amounts sum to 50.00g, that the last
line is the patch-test note, and read-back equality.

Final entry: 732 characters including newlines (gate 1–800).
