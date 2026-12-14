// The recipe audit register. Every recipe in lib/data.js needs an entry here, or tests/recipe-audit.test.js fails.
// Adding an entry is the sign-off that the manual part of the audit was done (docs/RECIPE-AUDIT.md, steps 1–4):
// numbers cross-checked against at least one reliable source, doneness cues and temperatures checked, allergens tagged.
//   kind      which proportion and doneness rules apply (see KINDS in tests/audit/kinds.js)
//   styleKind a different kind for one style (a no-yeast style of a yeast recipe)
//   reviewed  date of the last full audit (YYYY-MM-DD)
//   sources   where the numbers were cross-checked (keys of SOURCES, or a URL)
//   internal  yeast loaves and rolls whose bake step must give an internal temperature (custards always must)
//   baked     true once Butter Judgment has test-baked it (keep in step with the "test bake pending" label)

export const SOURCES = {
  ka_pct: "https://www.kingarthurbaking.com/pro/reference/bakers-percentage",
  ka_weights: "https://www.kingarthurbaking.com/learn/ingredient-weight-chart",
  atk_done: "https://www.americastestkitchen.com/articles/99-how-to-know-when-your-pie-is-done",
  atk_cheesecake: "https://www.americastestkitchen.com/how-tos/5559-knowing-when-pies-pastries-and-cheesecakes-are-done",
  tw_temps: "https://blog.thermoworks.com/baked-good-doneness-temps/",
  usda_temps: "https://www.foodsafety.gov/food-safety-charts/safe-minimum-internal-temperatures",
  fda_allergens: "https://www.fda.gov/food/nutrition-food-labeling-and-critical-foods/food-allergies",
};

const D = '2026-12-12';
const base = ['ka_pct', 'ka_weights', 'fda_allergens'];
const r = (kind, extra = [], more = {}) => ({ kind, reviewed: D, sources: [...base, ...extra], baked: false, ...more });

export const AUDIT = {
  'chocolate-chip-cookies': r('cookie', ['tw_temps']),
  brownies: r('bar', ['tw_temps']),
  muffins: r('quickbread', ['tw_temps']),
  biscuits: r('quickbread'),
  pancakes: r('batter'),
  banana: r('quickbread', ['tw_temps']),
  scones: r('quickbread'),
  pie: r('pastry', ['atk_done']),
  'sugar-cookies': r('cookie'),
  'oatmeal-cookies': r('cookie'),
  snickerdoodles: r('cookie'),
  'peanut-butter-cookies': r('cookie'),
  blondies: r('bar'),
  cupcakes: r('cake', ['tw_temps']),
  cornbread: r('quickbread'),
  waffles: r('batter'),
  'cinnamon-rolls': r('yeast', ['tw_temps'], { internal: true }),
  'pizza-dough': r('yeast'),
  croissants: r('yeast'),
  bagels: r('yeast'),
  focaccia: r('yeast'),
  'sandwich-bread': r('yeast', ['tw_temps'], { internal: true }),
  'dinner-rolls': r('yeast', ['tw_temps'], { internal: true }),
  'chocolate-cake': r('cake', ['tw_temps']),
  cheesecake: r('custard', ['atk_cheesecake', 'tw_temps']),
  shortbread: r('cookie'),
  gingerbread: r('cookie'),
  'peanut-butter-blossoms': r('cookie'),
  'pecan-pie': r('custard', ['atk_done', 'tw_temps', 'usda_temps']),
  'pumpkin-pie': r('custard', ['atk_done', 'tw_temps', 'usda_temps']),
  'monkey-bread': r('yeast', ['tw_temps'], { styleKind: { quick: 'quickbread' }, internal: true }),
  'cranberry-orange-bread': r('quickbread'),
  'pumpkin-bread': r('quickbread', ['tw_temps', 'https://www.kingarthurbaking.com/recipes/easy-pumpkin-bread-recipe']),
  'yule-log': r('sponge'),
  'lemon-bars': r('custard', ['usda_temps']),
  'carrot-cake': r('cake'),
  'apple-pie': r('fruit', ['atk_done']),
  'apple-crisp': r('fruit'),
  'soft-pretzels': r('yeast'),
  quiche: r('custard', ['usda_temps', 'tw_temps']),
  'crinkle-cookies': r('cookie'),
  biscotti: r('cookie'),
  'vanilla-cake': r('cake', ['tw_temps']),
  'pound-cake': r('cake', ['tw_temps']),
  cobbler: r('fruit'),
  'coffee-cake': r('cake'),
  'dutch-baby': r('batter'),
  granola: r('granola'),
  naan: r('yeast', [], { styleKind: { quick: 'quickbread' } }),
  'cream-puffs': r('choux'),
  brioche: r('yeast', ['tw_temps'], { internal: true }),
};

// Ingredients with none of the tracked allergens (wheat, milk, eggs, peanuts, tree nuts, sesame, soy, fish).
// A new ingredient must either carry ING[k].al or be listed here, after checking it really is allergen-free.
export const ALLERGEN_FREE = ['tpep', 'garlicp', 'tgarlic', 'parsley', 'gsalt', 'hbpsugar', 'hbhoney', 'hbcin', 'pjuice', 'wsoda', 'panoil', 'stsugar', 'tsprink', 'vpaste', 'vgsugar', 'vgpaste', 'ccwhite', 'ccstarch', 'tberries', 'cupsugar', 'shortening', 'coconut', 'vbutter', 'oil', 'applesauce', 'white', 'brown', 'dbrown', 'white2', 'molasses',
  'coconutsugar', 'honey', 'flax', 'water', 'aquafaba', 'plantmilk', 'pyogurt', 'lemon', 'vanilla', 'gf', 'corn', 'soda', 'soda2', 'tartar',
  'powder', 'salt', 'cocoa', 'dutch', 'choc', 'chunks', 'chips', 'espresso', 'berries', 'coarse', 'cinnamon', 'chives', 'pepper', 'hhoney',
  'flaky', 'banana', 'icewater', 'lemonzest', 'syrup', 'oats', 'raisins', 'sprinkles', 'csugar', 'chai', 'powdered', 'fvan',
  'cranberries', 'cornmeal', 'jalapeno', 'kernels', 'yeast', 'olive', 'herbs', 'fbrown', 'fcin', 'orangezest', 'batons', 'bmalt',
  'rosemary', 'tomatoes', 'olives', 'panoil', 'coffee', 'bchoc', 'fcocoa', 'rice', 'icing', 'psugar', 'ginger', 'cloves', 'nutmeg',
  'rollwhite', 'csyrup', 'maple', 'bourbon', 'pumpkin', 'fcran', 'ojuice', 'gjuice', 'pepext', 'ljuice', 'carrots', 'pineapple',
  'shcoconut', 'apples', 'sbrown', 'bsoda', 'psalt', 'bacon', 'spinach', 'broccoli', 'onion', 'rollpow', 'anise', 'gljuice', 'mberries',
  'csugar2', 'pepitas', 'sunseeds', 'ucoconut', 'garlic', 'cilantro', 'nigella', 'cpow', 'cvan', 'ccocoa', 'crbrown', 'berries2',
  'lemserve', 'mserve'];

/* Copycat favorites (lib/copycat.js). Each copycat cites its own sources in lib/copycat.js; an entry here is the
   sign-off that its numbers, method, temperatures and allergens were cross-checked like a new recipe. */
export const CC_AUDIT = Object.fromEntries(['levain-walnut', 'crumbl-chocolate-chip', 'tates-thin-crispy', 'subway-white-macadamia', 'crumbl-pink-sugar',
  'lofthouse-frosted', 'red-lobster-biscuits', 'popeyes-biscuits', 'texas-roadhouse-rolls', 'olive-garden-breadsticks', 'kings-hawaiian-rolls',
  'auntie-annes-pretzels', 'cinnabon-rolls', 'pizza-hut-pan', 'starbucks-lemon-loaf', 'starbucks-banana-nut', 'starbucks-pumpkin-bread',
  'starbucks-pumpkin-muffins', 'costco-blueberry-muffins', 'magnolia-cupcakes', 'starbucks-coffee-cake', 'starbucks-vanilla-scones',
  'cheesecake-factory-original', 'costco-pumpkin-pie', 'costco-blueberry-cheesecake-croissants'].map(k => [k, { reviewed: D, baked: false }]));

/* 100-recipe expansion (lib/data-100.js), audited 2026-12-13. */
const D2 = '2026-12-13';
const r2 = (kind, extra = [], more = {}) => ({ kind, reviewed: D2, sources: [...base, ...extra], baked: false, ...more });
Object.assign(AUDIT, {
  'zucchini-bread': r2('quickbread', ['tw_temps', 'https://www.kingarthurbaking.com/recipes/zucchini-bread-recipe']),
  'beer-bread': r2('quickbread', ['tw_temps']),
  'irish-soda-bread': r2('quickbread', ['tw_temps']),
  'magic-bars': r2('assembled'),
  'red-velvet-cake': r2('cake', ['tw_temps']),
  'olive-oil-cake': r2('cake', ['tw_temps']),
  'key-lime-pie': r2('custard', ['usda_temps', 'atk_done']),
  'cherry-pie': r2('fruit', ['atk_done']),
  'baked-oatmeal': r2('batter'),
  'no-knead-bread': r2('yeast', ['tw_temps'], { internal: true }),
});
ALLERGEN_FREE.push('zucchini', 'caraway', 'redcolor', 'kljuice', 'limezest', 'cherries', 'dapple', 'lattice');
Object.assign(AUDIT, {
  'blueberry-pie': r2('fruit', ['atk_done']),
  'sweet-potato-pie': r2('custard', ['atk_done', 'tw_temps', 'usda_temps']),
  'chocolate-cream-pie': r2('custard', ['usda_temps']),
  'lemon-meringue-pie': r2('custard', ['usda_temps', 'https://www.fsis.usda.gov/food-safety/safe-food-handling-and-preparation/eggs/shell-eggs-farm-table']),
  galette: r2('fruit'),
  'chicken-pot-pie': r2('savory', ['usda_temps']),
  'angel-food-cake': r2('sponge', ['tw_temps']),
  'pineapple-upside-down-cake': r2('cake', ['tw_temps']),
  'tres-leches-cake': r2('cake', ['tw_temps']),
  'flourless-chocolate-cake': r2('custard', ['tw_temps', 'usda_temps']),
});
ALLERGEN_FREE.push('peaches', 'fsugar', 'sweetpot', 'msugar', 'mtartar', 'chicken', 'stock', 'carrotd', 'celery', 'peas', 'thyme', 'fsalt', 'ubrown', 'pring', 'mcherry', 'wpow', 'wvan');
Object.assign(AUDIT, {
  challah: r2('yeast', ['tw_temps', 'https://www.kingarthurbaking.com/recipes/classic-challah-recipe'], { internal: true }),
  ciabatta: r2('yeast', ['tw_temps']),
  pita: r2('yeast', ['https://www.kingarthurbaking.com/recipes/pita-bread-recipe']),
  baguettes: r2('yeast', ['tw_temps', 'https://www.kingarthurbaking.com/recipes/classic-baguettes-recipe']),
  'burger-buns': r2('yeast', ['tw_temps'], { internal: true }),
  'cinnamon-swirl-bread': r2('yeast', ['tw_temps'], { internal: true }),
  'garlic-knots': r2('yeast'),
  babka: r2('yeast', ['tw_temps'], { internal: true }),
  'sticky-buns': r2('yeast', ['tw_temps'], { internal: true }),
});
ALLERGEN_FREE.push('poppy', 'swsugar', 'swcin', 'swbrown', 'bkchoc', 'bkpsugar', 'bkcocoa', 'bksyrup', 'sthoney', 'stbrown');
Object.assign(AUDIT, {
  'thumbprint-cookies': r2('cookie'),
  'coconut-macaroons': r2('assembled'),
  'snowball-cookies': r2('cookie'),
  'raspberry-crumb-bars': r2('cookie'),
  'spritz-cookies': r2('cookie'),
  'monster-cookies': r2('assembled'),
  'lava-cakes': r2('assembled', ['usda_temps']),
  madeleines: r2('cake'),
  'strawberry-shortcake': r2('quickbread'),
});
ALLERGEN_FREE.push('jam', 'rjam', 'dchoc', 'rcocoa', 'strawb', 'ssugar');
Object.assign(AUDIT, {
  popovers: r2('batter', ['tw_temps']),
  'bran-muffins': r2('quickbread', ['tw_temps']),
  'lemon-poppy-seed-muffins': r2('quickbread', ['tw_temps']),
  'double-chocolate-muffins': r2('quickbread', ['tw_temps']),
  'baked-donuts': r2('quickbread'),
  'sheet-pan-pancakes': r2('batter'),
  'french-toast-casserole': r2('custard', ['usda_temps']),
  'breakfast-strata': r2('savory', ['usda_temps']),
  'cheese-danish': r2('assembled'),
  'egg-bites': r2('savory', ['usda_temps']),
  'breakfast-cookies': r2('assembled'),
});
ALLERGEN_FREE.push('pseed', 'sausage', 'dmustard', 'dsugar', 'dcin');
// Stovetop bakes, 14 Dec 2026 (lib/data-stove.js). Pan temperatures are surface temperatures.
Object.assign(AUDIT, {
  crepes: r2('batter'),
  'english-muffins': r2('yeast', [], { internal: true }),
  crumpets: r2('stovebatter'),
  'flour-tortillas': r2('flatbread'),
  'corn-tortillas': r2('assembled'),
  'scallion-pancakes': r2('flatbread'),
  'welsh-cakes': r2('cookie'),
  'skillet-flatbread': r2('flatbread'),
});
ALLERGEN_FREE.push('buckwheat', 'masa', 'lard', 'scallions', 'fryoil', 'currants', 'dust', 'cmeal', 'lemsug');
// Fried bakes, 14 Dec 2026. Oil temperatures 350–375°F per King Arthur and Serious Eats frying guides.
Object.assign(AUDIT, {
  churros: r2('churro'),
  beignets: r2('yeast'),
  'yeast-doughnuts': r2('yeast'),
});
ALLERGEN_FREE.push('deepoil', 'gpsugar', 'gvan');
// Dinner, 14 Dec 2026 (lib/data-dinner.js). Internal temperatures from the USDA chart (usda_temps).
Object.assign(AUDIT, {
  'mac-and-cheese': r2('savory', ['usda_temps']),
  lasagna: r2('savory', ['usda_temps']),
  meatloaf: r2('savory', ['usda_temps']),
  'sheet-pan-chicken': r2('savory', ['usda_temps']),
  'roast-chicken': r2('savory', ['usda_temps']),
  'baked-ziti': r2('savory', ['usda_temps']),
});
ALLERGEN_FREE.push('gbeef', 'gpork', 'gturkey', 'isausage', 'wchicken', 'thighs', 'potatoes', 'ctomato', 'tpaste', 'oregano', 'rpflake', 'paprika', 'ketchup', 'gketch', 'gbsug', 'gvin', 'lemonw', 'onionw', 'ghead', 'fthyme', 'basil');
Object.assign(AUDIT, {
  'shepherds-pie': r2('savory', ['usda_temps']),
  enchiladas: r2('savory', ['usda_temps']),
  'roast-salmon': r2('savory', ['usda_temps']),
  'pork-tenderloin': r2('savory', ['usda_temps']),
});
ALLERGEN_FREE.push('glamb', 'russet', 'bstock', 'ctort', 'bbeans', 'cumin', 'lemzest', 'dill', 'honey2', 'ptender', 'drosemary', 'gmust', 'gbrown2');
// Stovetop cooking, 14 Dec 2026 (lib/data-cook.js).
Object.assign(AUDIT, {
  chili: r2('savory', ['usda_temps']),
  'pan-seared-chicken': r2('savory', ['usda_temps']),
  'fried-rice': r2('cooked', ['usda_temps']),
  risotto: r2('cooked'),
  'tomato-sauce': r2('cooked'),
});
ALLERGEN_FREE.push('bpepper', 'chilip', 'kbeans', 'wbeans', 'cbreast', 'crice', 'cthigh', 'scal2', 'arborio', 'hstock', 'wwine', 'mush', 'onhalf', 'sbasil');
