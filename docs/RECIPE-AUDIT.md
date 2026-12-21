# Recipe accuracy audit

Every recipe lab gets this audit before it ships, and again when its numbers change.
The brand rests on the recipes being right, so a new recipe is not done until both
halves pass: the manual review below and `npm test` (which runs `tests/recipe-audit.test.js`).

## 1. Manual review (do this by hand, with sources open)

1. **Proportions.** For each style, compare the preset grams with at least two reliable
   references (King Arthur, America's Test Kitchen / Serious Eats, a trusted cookbook).
   Check baker's percentages: flour 100, then liquid, fat, sugar, egg, salt, leavening.
   Write the sources into `tests/audit/registry.js` (`SOURCES` keys or URLs).
2. **Method.** Read every step in every style. Order, temperatures, times, pan prep and
   mixing method must match how the bake really works.
2b. **Clarity.** Read the steps as a first-time baker. Say what to line a pan with
   (parchment, a silicone mat, paper liners), and explain a kitchen term the first time it
   appears in a style: parchment sling, crimp, soft/stiff peaks, cutting in fat, stretch and
   folds, re-rolling scraps. Say "lay foil loosely over the top", not "tent". Clear, not
   longer: one short clause per term. `tests/clear-steps.test.js` enforces this.
2c. **Wait times.** Every wait says how long: rises and proofs (plus what ready looks like:
   doubled, puffy, domed above the rim, or the bagel float test), rests, chills, soaks, and
   cooling ("cool completely, about 1 hour, before frosting"). Dough that comes out of the
   fridge says how long it sits out first, or that it goes in cold. `tests/wait-times.test.js`
   enforces this for every style, mix-in and copycat.
3. **Doneness.** Every bake step gives a cue a beginner can see (golden, toothpick clean,
   center wobbles like jelly, hollow when tapped). Custards, cheesecakes, pies with egg
   fillings, quiche, enriched breads and cinnamon rolls also give an internal temperature
   in °F and °C ("about 175°F (80°C) in the middle"). Quiche and savory egg dishes reach
   160°F (71°C), the USDA egg temperature. A soft-centered custard pulled lower (Basque
   cheesecake) must say so and recommend pasteurized eggs for vulnerable eaters.
   Every °F in a step is followed by °C.
4. **Allergens.** Tag each new ingredient in `ING[k].al` (wheat, milk, eggs, peanuts,
   tree nuts, sesame, soy, fish), or add it to `ALLERGEN_FREE` in the registry after
   checking. The "Contains" line is built from the final ingredient list after swaps,
   so tags are the single source of truth. A diet button must remove every tagged
   ingredient or not be offered.
5. **Composite recipes.** If the recipe has a crust or topping that should stay the same
   across styles, list the crust keys in `r.crust` (or add topping keys to `PART` in
   `lib/engine.js`) so the texture sliders never pour filling liquid into the crust.
6. **Register it.** Add the recipe to `AUDIT` in `tests/audit/registry.js` with its kind
   (cookie, bar, quickbread, cake, batter, yeast, pastry, choux, granola, sponge, fruit,
   custard), review date, sources, and `baked:false` until someone test-bakes it.

## 2. Automated checks (fail CI)

`tests/recipe-audit.test.js` sweeps every recipe through every option:

- **Register**: every recipe is in the registry with a kind, date and sources.
- **Proportions**: each preset, every point on an 11 × 11 grid of the texture sliders,
  and every swap stays inside the ranges for its kind (`tests/audit/kinds.js`).
- **Crust**: blends never change crust amounts beyond what the styles themselves use.
- **Temperatures and times**: oven 250–550°F, kitchen choices move times by at most
  ×0.75–1.4, every °F has a matching °C, a doneness cue in each bake step, internal
  temperatures where required (custard ≥150°F unless the pasteurized-egg note is there,
  quiche ≥160°F).
- **Sizes**: counts scale linearly, the size dial only grows, pans scale by area, pan
  bake times stay sensible, the batch picture never breaks.
- **Units**: cup and spoon lines convert back to the gram amount (cups within 7%,
  spoons within 13%, 21% below 1 tsp), metric shows grams that match.
- **Allergens**: every ingredient is tagged or listed allergen-free; the Contains line
  equals the tags of the final ingredients for every setup, swap and diet.
- **Method text**: no blanks, double spaces, `undefined` or `NaN` in any setup, kitchen
  choice or unit mode.
- **Copycat favorites** (`lib/copycat.js`): each copycat is a preset on a recipe lab, with
  its own amounts, temps and steps. It must be in `CC_AUDIT` in the registry with two
  sources, and it runs through every check above (proportions, temps, sizes, units,
  allergens, method text, every kitchen choice). Naming: the chain's name never goes in
  the dish name or slug (only in the "Inspired by" line and the SEO title), and product
  trademarks (e.g. "Cheddar Bay", "Cinnabon roll") are not used at all.

## 3. Changing a range

Only widen a range in `kinds.js` with a source that shows real recipes outside it, and
note the source in a comment. Never loosen a check just to make a recipe pass.

Range notes (Dec 2026, 100-recipe expansion):
- `quickbread` fat now starts at 0: traditional Irish soda bread is only flour, soda, salt and buttermilk.
- `assembled` (magic bars): layered bars with no batter or dough, so there is no flour ratio to check. Reviewed by hand.
- `savory` (chicken pot pie): savory pies with cooked meat must give 165°F (74°C) in the center, the USDA reheating temperature.

## 4. Test bakes

Automated checks catch maths and wording mistakes, not taste. Set `baked:true` and the
date in the registry once a recipe has been baked from the site as written.
