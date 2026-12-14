// Proportion rules by kind of bake. Ranges are baker's percentages (per 100 g of grain) unless noted, and sit a
// little outside what our tested styles use, inside what reliable references publish (King Arthur baker's
// percentages, ATK, standard ratios). A recipe outside them is not always wrong, but it must be looked at:
// widen a range only with a source and a note in docs/RECIPE-AUDIT.md.
//   metric: [min, max]   saltAll = salt as % of the whole batch; salt = % of grain; thick = cornstarch % of fruit
//   lift: true           a quick bread or cake must have some chemical leavening (baking powder + 3 × soda ≥ 1.5%)
//   allParts: true       count crust ingredients too (a pie crust is all crust)
//   internal: true       the bake step must give an internal temperature, in °F and °C
export const KINDS = {
  cookie: { fat: [0, 115], sugar: [20, 185], egg: [0, 100], water: [8, 90], soda: [0, 4.2], powder: [0, 4], saltAll: [0.1, 1.0] },
  bar: { fat: [40, 200], sugar: [60, 400], egg: [30, 170], water: [40, 170], soda: [0, 1], powder: [0, 3], saltAll: [0.2, 0.9] },
  // fat from 0: traditional Irish soda bread is flour, soda, salt and buttermilk only (Ballymaloe, Darina Allen).
  quickbread: { fat: [0, 70], sugar: [0, 100], egg: [0, 60], water: [45, 135], soda: [0, 3], powder: [0, 6.5], saltAll: [0.2, 1.2], lift: true },
  cake: { fat: [35, 115], sugar: [55, 200], egg: [25, 165], water: [55, 220], soda: [0, 4], powder: [0, 5.5], saltAll: [0.05, 0.8] },
  batter: { water: [140, 500], egg: [20, 320], sugar: [0, 60], soda: [0, 2], powder: [0, 6], saltAll: [0.15, 0.8] },
  yeast: { water: [50, 90], yeast: [0.2, 2.5], salt: [1.3, 3.2], fat: [0, 70], sugar: [0, 16] },
  pastry: { fat: [40, 100], water: [15, 70], salt: [1, 3], allParts: true },
  choux: { liquid: [150, 220], egg: [120, 180], fat: [50, 100] },
  granola: { fat: [15, 35], sugar: [20, 60], saltAll: [0.3, 1.2] },
  sponge: { egg: [300, 700], sugar: [150, 350] },
  fruit: { thick: [0.8, 3.5] },
  custard: { internal: true },
  // Layered bars with no batter or dough (magic bars): nothing to take a flour ratio of. Reviewed by hand.
  assembled: {},
  // Savory pies with cooked meat (chicken pot pie): the bake step must give the USDA reheating temperature, 165°F.
  savory: { internal: true },
  // Stovetop flatbreads (flour tortillas, scallion pancakes, yogurt flatbread): lean doughs, 55–75% hydration in
  // King Arthur and Serious Eats tortilla and scallion pancake formulas; yogurt counts as liquid.
  flatbread: { water: [45, 95], salt: [0.8, 3], fat: [0, 30] },
  // Stovetop cooking with nothing to take a flour ratio of and no meat (risotto, tomato sauce, vegetable fried rice).
  // Meat in any style is still held to USDA temperatures by MEAT_T in recipe-audit.test.js.
  cooked: {},
  // Churros: a cooked flour-and-water dough. Spanish churros have no egg or fat (water about 200% of flour);
  // bakery-style ones are choux-like (about 120% egg, 90% butter). Blends between them are both real styles.
  churro: { liquid: [150, 230], egg: [0, 180], fat: [0, 100] },
  // Yeasted griddle batters with no egg (crumpets): very wet, a pinch of soda for the holes.
  stovebatter: { water: [120, 220], soda: [0, 1.2], saltAll: [0.2, 1.2] },
};
