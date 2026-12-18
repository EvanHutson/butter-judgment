// The gear catalog: our favorite kitchen tools, each with a named pick and an Amazon search link.
// Links are searches for the named product (no prices: Amazon only allows live prices through its API).
import { AMAZON_TAG } from './aff';

export type Tier = 'stuffer' | 'gift' | 'splurge';
export type Product = {
  id: string; name: string; pick: string; q: string; icon: string; why: string;
  cats: string[]; tier?: Tier; recipes?: string[];
};

export const P: Product[] = [
  // Measuring and mixing
  { id: 'scale', name: 'Digital kitchen scale', pick: 'Escali Primo digital scale', q: 'Escali Primo digital kitchen scale', icon: 'scale', cats: ['tools', 'gifts'], tier: 'stuffer', why: 'The single biggest upgrade to your baking. Every recipe here works in grams.', recipes: ['chocolate-chip-cookies', 'croissants', 'pizza-dough'] },
  { id: 'cups', name: 'Measuring cups', pick: 'OXO Good Grips stainless measuring cups', q: 'OXO Good Grips stainless steel measuring cups', icon: 'cups', cats: ['tools'], why: 'Sturdy, flat rims you can level with a knife.', recipes: ['pancakes', 'waffles'] },
  { id: 'spoons', name: 'Magnetic measuring spoons', pick: 'Magnetic double-ended measuring spoons', q: 'magnetic measuring spoons set', icon: 'mspoons', cats: ['tools', 'stuffers'], tier: 'stuffer', why: 'Fit into spice jars, stick together in the drawer.' },
  { id: 'bowls', name: 'Glass mixing bowls', pick: 'Pyrex 3-piece glass mixing bowl set', q: 'Pyrex 3 piece glass mixing bowl set', icon: 'bowl', cats: ['tools'], why: 'Microwave-safe for melting butter, and you can see the dough rise.' },
  { id: 'whisk', name: 'Balloon whisk', pick: 'OXO Good Grips 11-inch balloon whisk', q: 'OXO Good Grips 11 inch balloon whisk', icon: 'whisk', cats: ['tools', 'stuffers'], tier: 'stuffer', why: 'For custards, pie fillings and anything you don\'t want to drag the mixer out for.', recipes: ['pumpkin-pie', 'pecan-pie'] },
  { id: 'danish', name: 'Danish dough whisk', pick: 'Danish dough whisk', q: 'danish dough whisk', icon: 'danish', cats: ['tools', 'stuffers'], tier: 'stuffer', why: 'Mixes stiff doughs and batters without overworking them. A great little gift.', recipes: ['banana', 'muffins'] },
  { id: 'spatula', name: 'Silicone spatula', pick: 'GIR Ultimate spatula', q: 'GIR ultimate silicone spatula', icon: 'spatula', cats: ['tools', 'stuffers'], tier: 'stuffer', why: 'One piece, heat-safe, and scrapes a bowl completely clean.', recipes: ['brownies', 'muffins'] },
  { id: 'woodspoon', name: 'Wooden spoons', pick: 'Wooden spoon set', q: 'wooden spoon set for cooking', icon: 'woodspoon', cats: ['tools', 'stuffers'], tier: 'stuffer', why: 'For thick doughs and stirring caramel without scratching the pan.' },
  { id: 'scraper', name: 'Bench scraper', pick: 'OXO Good Grips multi-purpose scraper', q: 'OXO Good Grips bench scraper', icon: 'scraper', cats: ['tools', 'stuffers'], tier: 'stuffer', why: 'Divides dough evenly, lifts it off the counter and cleans up after.', recipes: ['monkey-bread', 'dinner-rolls', 'scones'] },
  { id: 'bowlscraper', name: 'Bowl scraper', pick: 'Flexible plastic bowl scraper', q: 'flexible bowl scraper dough', icon: 'bowlscraper', cats: ['tools', 'stuffers'], tier: 'stuffer', why: 'Gets every bit of sticky dough out of the bowl.', recipes: ['focaccia', 'bagels'] },
  { id: 'scoop', name: 'Cookie scoop', pick: 'OXO Good Grips cookie scoop', q: 'OXO Good Grips cookie scoop', icon: 'scoop', cats: ['tools', 'stuffers'], tier: 'stuffer', why: 'Even cookies bake evenly. Grab two sizes.', recipes: ['chocolate-chip-cookies', 'peanut-butter-blossoms', 'muffins'] },
  { id: 'zester', name: 'Zester', pick: 'Microplane classic zester', q: 'Microplane classic zester grater', icon: 'zester', cats: ['tools', 'stuffers'], tier: 'stuffer', why: 'Fine zest with none of the bitter pith. Also great for nutmeg and chocolate.', recipes: ['cranberry-orange-bread', 'scones'] },
  { id: 'grater', name: 'Box grater', pick: 'Cuisipro box grater', q: 'box grater stainless steel', icon: 'grater', cats: ['tools'], why: 'Grate frozen butter straight into flour for flaky pastry.', recipes: ['biscuits', 'scones'] },
  { id: 'pastryblender', name: 'Pastry blender', pick: 'OXO Good Grips pastry blender', q: 'OXO Good Grips pastry blender', icon: 'pblender', cats: ['tools'], why: 'Cuts cold butter into flour without warming it up.', recipes: ['pie', 'biscuits'] },
  { id: 'rollpin', name: 'French rolling pin', pick: 'J.K. Adams French rolling pin', q: 'J.K. Adams French rolling pin', icon: 'rollpin', cats: ['tools', 'gifts'], tier: 'stuffer', why: 'Tapered ends give you control and an even crust.', recipes: ['pie', 'sugar-cookies', 'gingerbread'] },
  { id: 'brush', name: 'Silicone pastry brush', pick: 'OXO Good Grips silicone basting brush', q: 'OXO Good Grips silicone pastry brush', icon: 'brush', cats: ['tools', 'stuffers'], tier: 'stuffer', why: 'Egg wash and butter without shedding bristles.', recipes: ['croissants', 'dinner-rolls'] },
  { id: 'offset', name: 'Offset spatula', pick: 'Ateco 8-inch offset spatula', q: 'Ateco offset spatula 8 inch', icon: 'offset', cats: ['tools', 'stuffers'], tier: 'stuffer', why: 'Smooth frosting, ganache bark and spreading batter to the corners.', recipes: ['yule-log', 'chocolate-cake', 'cupcakes'] },
  { id: 'turner', name: 'Thin cookie spatula', pick: 'Thin flexible metal turner', q: 'thin flexible metal spatula turner', icon: 'turner', cats: ['tools'], why: 'Slides under delicate cookies and pancakes without breaking them.', recipes: ['pancakes', 'chocolate-chip-cookies'] },
  { id: 'cutters', name: 'Christmas cookie cutters', pick: 'Ann Clark Christmas cookie cutter set', q: 'Ann Clark Christmas cookie cutter set', icon: 'cutter', cats: ['holiday', 'stuffers'], tier: 'stuffer', why: 'Sharp, sturdy, made in the USA. Gingerbread people included.', recipes: ['gingerbread', 'sugar-cookies'] },
  { id: 'piping', name: 'Piping tips and bags', pick: 'Wilton decorating tip set', q: 'Wilton cake decorating tips set piping bags', icon: 'piping', cats: ['holiday', 'tools'], tier: 'stuffer', why: 'For icing gingerbread people and frosting cupcakes.', recipes: ['gingerbread', 'cupcakes', 'sugar-cookies'] },
  { id: 'timer', name: 'Kitchen timer', pick: 'Magnetic digital kitchen timer', q: 'magnetic digital kitchen timer', icon: 'timer', cats: ['tools', 'stuffers'], tier: 'stuffer', why: 'Loud, sticks to the oven, and doesn\'t need your phone.' },
  // Thermometers
  { id: 'oventhermo', name: 'Oven thermometer', pick: 'Rubbermaid stainless oven thermometer', q: 'Rubbermaid stainless steel oven thermometer', icon: 'oventhermo', cats: ['tools', 'stuffers'], tier: 'stuffer', why: 'Most ovens run 15–25°F off. This tells you by how much.', recipes: ['chocolate-chip-cookies', 'cheesecake'] },
  { id: 'probe', name: 'Instant-read thermometer', pick: 'ThermoWorks ThermoPop 2', q: 'ThermoWorks ThermoPop 2 instant read thermometer', icon: 'probe', cats: ['tools', 'gifts'], tier: 'gift', why: 'Know exactly when bread, pie custard or caramel is done.', recipes: ['pumpkin-pie', 'pecan-pie', 'sandwich-bread', 'monkey-bread'] },
  // Bakeware
  { id: 'sheet', name: 'Aluminum half sheet pan', pick: 'Nordic Ware Naturals half sheet', q: 'Nordic Ware Naturals aluminum half sheet pan', icon: 'sheet', cats: ['bakeware'], why: 'Light-colored, heavy and flat. The pan every cookie recipe here is written for.', recipes: ['chocolate-chip-cookies', 'gingerbread', 'shortbread'] },
  { id: 'mat', name: 'Silicone baking mat', pick: 'Silpat half-sheet baking mat', q: 'Silpat half sheet silicone baking mat', icon: 'mat', cats: ['bakeware', 'stuffers'], tier: 'stuffer', why: 'Non-stick, reusable and gives cookies even bottoms.', recipes: ['gingerbread', 'peanut-butter-blossoms'] },
  { id: 'parchment', name: 'Pre-cut parchment sheets', pick: 'Half-sheet parchment sheets', q: 'pre cut parchment paper sheets half sheet', icon: 'parchment', cats: ['bakeware'], why: 'Flat sheets that don\'t curl. Line, bake, toss.', recipes: ['brownies', 'blondies', 'yule-log'] },
  { id: 'rack', name: 'Wire cooling rack', pick: 'Checkered Chef cooling rack', q: 'Checkered Chef cooling rack', icon: 'rack', cats: ['bakeware'], why: 'Air underneath stops soggy bottoms. Fits inside a half sheet.', recipes: ['sandwich-bread', 'muffins'] },
  { id: 'pieplate', name: 'Glass pie plate', pick: 'Pyrex 9-inch glass pie plate', q: 'Pyrex 9 inch glass pie plate', icon: 'pieplate', cats: ['bakeware', 'holiday'], why: 'See the bottom crust brown, so you know when it\'s done.', recipes: ['pecan-pie', 'pumpkin-pie', 'pie'] },
  { id: 'pieweights', name: 'Ceramic pie weights', pick: 'Mrs. Anderson\'s ceramic pie weights', q: 'Mrs Anderson ceramic pie weights', icon: 'weights', cats: ['bakeware', 'stuffers'], tier: 'stuffer', why: 'Blind-bake a crust that stays flat. Dried beans work too.', recipes: ['pumpkin-pie', 'pie'] },
  { id: 'bundt', name: 'Bundt pan', pick: 'Nordic Ware Anniversary Bundt pan', q: 'Nordic Ware Anniversary Bundt pan', icon: 'bundt', cats: ['bakeware', 'holiday', 'gifts'], tier: 'gift', why: 'The classic cast-aluminum Bundt. Heavy, even and releases cleanly.', recipes: ['monkey-bread'] },
  { id: 'loaf', name: 'Metal loaf pan', pick: 'USA Pan 1 lb loaf pan', q: 'USA Pan loaf pan 1 lb', icon: 'loaf', cats: ['bakeware'], why: 'Bakes quick breads evenly, with a crust that releases.', recipes: ['banana', 'pumpkin-bread', 'cranberry-orange-bread', 'sandwich-bread'] },
  { id: 'miniloaf', name: 'Mini loaf pan', pick: 'USA Pan 4-well mini loaf pan', q: 'USA Pan mini loaf pan 4 well', icon: 'miniloaf', cats: ['bakeware', 'holiday'], why: 'Four gift-sized loaves from one batch.', recipes: ['cranberry-orange-bread', 'banana', 'pumpkin-bread'] },
  { id: 'pan913', name: '9×13 metal pan', pick: 'USA Pan 9×13 cake pan', q: 'USA Pan 9x13 cake pan', icon: 'pan913', cats: ['bakeware'], why: 'Straight sides, crisp corners. Rolls, bars and sheet cakes.', recipes: ['cinnamon-rolls', 'blondies', 'focaccia'] },
  { id: 'square', name: '8-inch square pan', pick: 'USA Pan 8-inch square pan', q: 'USA Pan 8 inch square cake pan', icon: 'square', cats: ['bakeware'], why: 'The brownie pan. Metal, straight sides, sharp corners.', recipes: ['brownies', 'blondies', 'cornbread'] },
  { id: 'rounds', name: 'Round cake pans', pick: 'Fat Daddio\'s 8×2 round pans', q: 'Fat Daddios round cake pan 8 x 2', icon: 'round', cats: ['bakeware'], why: 'Straight 2-inch sides for flat, even layers.', recipes: ['chocolate-cake'] },
  { id: 'springform', name: 'Springform pan', pick: 'Nordic Ware 9-inch springform', q: 'Nordic Ware 9 inch springform pan', icon: 'springform', cats: ['bakeware'], why: 'Cheesecake comes out clean, with the sides intact.', recipes: ['cheesecake'] },
  { id: 'jellyroll', name: 'Jelly roll pan', pick: 'Nordic Ware 10×15 jelly roll pan', q: 'Nordic Ware jelly roll pan 10 x 15', icon: 'sheet', cats: ['bakeware', 'holiday'], why: 'The right size and depth for a yule log sponge.', recipes: ['yule-log'] },
  { id: 'muffin', name: '12-cup muffin tin', pick: 'USA Pan 12-cup muffin pan', q: 'USA Pan 12 cup muffin pan', icon: 'muffin', cats: ['bakeware'], why: 'Heavy, non-stick and bakes tall, domed muffins.', recipes: ['muffins', 'cupcakes'] },
  { id: 'skillet', name: 'Cast-iron skillet', pick: 'Lodge 10.25-inch cast-iron skillet', q: 'Lodge 10.25 inch cast iron skillet', icon: 'skillet', cats: ['bakeware', 'gifts'], tier: 'gift', why: 'Crisp-edged cornbread, cookies and pan pizza. Lasts forever.', recipes: ['cornbread', 'pizza-dough'] },
  { id: 'dutch', name: 'Enamelled Dutch oven', pick: 'Lodge 6-quart enamelled Dutch oven', q: 'Lodge 6 quart enameled cast iron dutch oven', icon: 'dutch', cats: ['bakeware', 'gifts'], tier: 'gift', why: 'For bagel boiling, bread and every winter stew.', recipes: ['bagels'] },
  { id: 'steel', name: 'Pizza steel', pick: 'Baking Steel original', q: 'Baking Steel original pizza steel', icon: 'steel', cats: ['bakeware', 'gifts'], tier: 'gift', why: 'Stores and conducts more heat than a stone, for a crisp, blistered crust.', recipes: ['pizza-dough'] },
  { id: 'peel', name: 'Pizza peel', pick: 'Aluminum pizza peel', q: 'aluminum pizza peel 14 inch', icon: 'peel', cats: ['tools'], why: 'Slide pizza onto a hot steel in one confident move.', recipes: ['pizza-dough'] },
  { id: 'pizzawheel', name: 'Pizza wheel', pick: 'OXO Good Grips pizza wheel', q: 'OXO Good Grips pizza wheel', icon: 'pizzawheel', cats: ['tools'], why: 'Clean slices without dragging the cheese.', recipes: ['pizza-dough'] },
  // Knives and comfort
  { id: 'chef', name: 'Chef\'s knife', pick: 'Victorinox Fibrox Pro 8-inch chef\'s knife', q: 'Victorinox Fibrox Pro 8 inch chef knife', icon: 'knife', cats: ['knives', 'gifts'], tier: 'gift', why: 'The best-value knife there is. Sharp, light and comfortable.', recipes: ['brownies', 'cinnamon-rolls'] },
  { id: 'bread', name: 'Serrated bread knife', pick: 'Mercer Millennia 10-inch bread knife', q: 'Mercer Millennia 10 inch bread knife', icon: 'breadknife', cats: ['knives'], why: 'Slices soft bread and layer cakes without squashing them.', recipes: ['sandwich-bread', 'croissants', 'chocolate-cake'] },
  { id: 'paring', name: 'Paring knife', pick: 'Victorinox 3.25-inch paring knife', q: 'Victorinox paring knife 3.25 inch', icon: 'paring', cats: ['knives', 'stuffers'], tier: 'stuffer', why: 'For scoring bread, trimming crusts and slicing fruit.' },
  { id: 'board', name: 'Wooden cutting board', pick: 'John Boos maple cutting board', q: 'John Boos maple cutting board', icon: 'board', cats: ['knives', 'gifts'], tier: 'gift', why: 'A big, heavy board doubles as a surface for rolling dough.' },
  { id: 'sharpener', name: 'Knife sharpener', pick: 'Two-stage manual knife sharpener', q: 'manual knife sharpener', icon: 'sharpener', cats: ['knives', 'stuffers'], tier: 'stuffer', why: 'A sharp knife is a safe knife. Two minutes, good as new.' },
  { id: 'mitts', name: 'Long oven mitts', pick: 'Silicone oven mitts with quilted lining', q: 'long silicone oven mitts', icon: 'mitt', cats: ['comfort', 'stuffers'], tier: 'stuffer', why: 'Reach to the back rack without burning your forearms.' },
  { id: 'towels', name: 'Flour-sack towels', pick: 'Cotton flour-sack kitchen towels', q: 'flour sack kitchen towels cotton', icon: 'towel', cats: ['comfort', 'holiday', 'stuffers'], tier: 'stuffer', why: 'For rolling a yule log, covering rising dough and drying everything else.', recipes: ['yule-log', 'dinner-rolls'] },
  { id: 'apron', name: 'Canvas apron', pick: 'Hudson Durable Goods canvas apron', q: 'Hudson Durable Goods apron', icon: 'apron', cats: ['comfort', 'gifts'], tier: 'gift', why: 'Pockets, adjustable straps and tough enough for years of flour.' },
  { id: 'trivet', name: 'Silicone trivets', pick: 'Silicone trivet mats', q: 'silicone trivet mats heat resistant', icon: 'trivet', cats: ['comfort', 'stuffers'], tier: 'stuffer', why: 'Somewhere safe to put a hot Bundt pan down.' },
  // Specialty pans and tools, linked from the steps of the recipes that need them
  { id: 'tubepan', name: 'Tube pan', pick: 'Chicago Metallic 2-piece angel food pan', q: 'angel food tube pan removable bottom 10 inch', icon: 'bundt', cats: ['bakeware'], why: 'Uncoated, with a removable bottom and feet for cooling upside down.', recipes: ['angel-food-cake'] },
  { id: 'cookiepress', name: 'Cookie press', pick: 'OXO Good Grips cookie press', q: 'OXO Good Grips cookie press', icon: 'piping', cats: ['tools', 'holiday'], tier: 'stuffer', why: 'Even, crisp spritz cookies in a dozen shapes.', recipes: ['spritz-cookies'] },
  { id: 'donutpan', name: 'Donut pan', pick: 'Wilton 6-cavity donut pan', q: 'Wilton nonstick 6 cavity donut pan', icon: 'muffin', cats: ['bakeware'], tier: 'stuffer', why: 'Baked donuts with the hole already in.', recipes: ['baked-donuts'] },
  { id: 'madeleinepan', name: 'Madeleine pan', pick: 'Metal 12-cup madeleine pan', q: 'madeleine pan 12 cup metal', icon: 'muffin', cats: ['bakeware'], why: 'The shell molds give madeleines their shape and crisp edges.', recipes: ['madeleines'] },
  { id: 'popoverpan', name: 'Popover pan', pick: 'Nordic Ware popover pan', q: 'Nordic Ware popover pan', icon: 'muffin', cats: ['bakeware'], why: 'Deep, narrow cups push popovers up tall.', recipes: ['popovers'] },
  { id: 'frythermo', name: 'Deep-fry thermometer', pick: 'Clip-on deep-fry thermometer', q: 'clip on deep fry candy thermometer', icon: 'probe', cats: ['tools'], tier: 'stuffer', why: 'Clips to the pot so you can watch the oil temperature the whole time.', recipes: ['churros', 'yeast-doughnuts'] },
  { id: 'tortillapress', name: 'Tortilla press', pick: 'Cast-iron tortilla press', q: 'cast iron tortilla press 8 inch', icon: 'skillet', cats: ['tools'], why: 'Thin, even corn tortillas in one squeeze.', recipes: ['corn-tortillas'] },
  // Appliances
  { id: 'mixer', name: 'Stand mixer', pick: 'KitchenAid Artisan 5-quart stand mixer', q: 'KitchenAid Artisan 5 quart stand mixer', icon: 'mixer', cats: ['appliances', 'gifts'], tier: 'splurge', why: 'The dream gift. Creams butter, kneads bread and whips cream hands-free.', recipes: ['cinnamon-rolls', 'sandwich-bread', 'chocolate-chip-cookies'] },
  { id: 'handmixer', name: 'Hand mixer', pick: 'KitchenAid 5-speed hand mixer', q: 'KitchenAid 5 speed hand mixer', icon: 'handmixer', cats: ['appliances', 'gifts'], tier: 'gift', why: 'All most cookie and cake recipes need, and it fits in a drawer.', recipes: ['sugar-cookies', 'cupcakes', 'cheesecake'] },
  { id: 'waffle', name: 'Belgian waffle maker', pick: 'Cuisinart round Belgian waffle maker', q: 'Cuisinart round Belgian waffle maker', icon: 'waffle', cats: ['appliances', 'gifts'], tier: 'gift', why: 'Deep pockets and even browning for Christmas morning.', recipes: ['waffles'] },
  { id: 'griddle', name: 'Electric griddle', pick: 'Presto electric griddle', q: 'Presto electric griddle', icon: 'griddle', cats: ['appliances'], why: 'Pancakes for a crowd, all at once, at one even heat.', recipes: ['pancakes'] },
  // Gifting
  { id: 'tins', name: 'Holiday cookie tins', pick: 'Holiday cookie tins with lids', q: 'holiday cookie tins with lids', icon: 'tin', cats: ['holiday', 'stuffers'], tier: 'stuffer', why: 'Keep cookies fresh and make any batch look like a gift.', recipes: ['shortbread', 'gingerbread'] },
  { id: 'boxes', name: 'Window bakery boxes', pick: 'Bakery boxes with windows', q: 'bakery boxes with window', icon: 'box', cats: ['holiday', 'stuffers'], tier: 'stuffer', why: 'For mini loaves, cookie swaps and neighbor drop-offs.', recipes: ['cranberry-orange-bread', 'peanut-butter-blossoms'] },
];

export const byId = Object.fromEntries(P.map(p => [p.id, p])) as Record<string, Product>;

/** The recipes' "Recommended gear" titles, matched to a catalog product. */
const HW: Record<string, string> = {
  'A cast-iron skillet or baking sheet': 'skillet', 'A sharp serrated knife': 'bread', 'A 9×13 metal pan': 'pan913', 'Parchment': 'parchment', 'A 9 in round pan, 2 in deep': 'rounds', 'A whisk': 'whisk', 'A big bowl and whisk': 'bowls', 'A Dutch oven with a lid': 'dutch', 'Parchment paper': 'parchment', 'A heavy saucepan and whisk': 'whisk', 'A stand or hand mixer': 'handmixer', 'A rimmed baking sheet': 'sheet', 'A large heavy pot': 'dutch', 'A stand mixer': 'mixer', 'A 10 in cast-iron skillet': 'skillet', 'Oven mitts': 'mitts', 'A 9×13 in pan, glass or ceramic': 'pan913', 'A large baking sheet': 'sheet', 'A baking stone or steel': 'steel', 'A baking steel or stone': 'steel', 'A clean kitchen towel': 'towels', 'A baking sheet with parchment': 'sheet', 'A metal 8½×4½ in loaf pan': 'loaf', 'A 9×5 in loaf pan': 'loaf', 'A long, sharp knife': 'chef', 'A 9×13 in metal or glass pan': 'pan913', 'A large bowl and spatula': 'spatula',
  'A cast-iron skillet or comal': 'skillet', 'A crepe pan or nonstick skillet': 'skillet', 'A cast-iron or nonstick skillet': 'skillet', 'A cast-iron skillet or griddle': 'skillet', 'A ladle': 'cups',
  'A heavy pot or Dutch oven': 'dutch', 'A deep-fry thermometer': 'probe', 'A doughnut cutter': 'cutters',
 'A large skillet': 'skillet', 'A 12 in oven-safe skillet': 'skillet', 'A fish spatula': 'turner',
  'A Dutch oven or heavy pot': 'dutch', 'A 12 in cast-iron or stainless skillet': 'skillet', 'A wok or 12 in skillet': 'skillet', 'A wide, heavy pan': 'dutch', 'A heavy saucepan': 'dutch', 'A wide spatula': 'turner',
  'A big pot': 'dutch', 'A rimmed half sheet pan': 'sheet', 'A 12 in cast-iron skillet or roasting pan': 'skillet', 'A rimmed sheet and foil': 'sheet',
  'A kitchen scale': 'scale', 'A light, heavy baking sheet': 'sheet', 'A heavy, light baking sheet': 'sheet', 'A baking sheet underneath': 'sheet',
  'An oven thermometer': 'oventhermo', 'A metal pan': 'square', 'A parchment sling': 'parchment', 'Parchment rounds': 'parchment',
  'An ice-cream scoop': 'scoop', 'A large ice-cream scoop': 'scoop', 'A cookie scoop': 'scoop', 'A spatula, not a mixer': 'spatula',
  'Paper liners or grease': 'muffin', 'A muffin tin and liners': 'muffin', 'A box grater': 'grater', 'A sharp metal cutter': 'cutters',
  'Cast iron or a cake pan': 'skillet', 'A cast-iron skillet': 'skillet', 'A heavy pan or electric griddle': 'griddle', 'A ¼-cup measure or ladle': 'cups',
  'A ladle or measuring cup': 'cups', 'A thin, wide spatula': 'turner', 'A metal loaf pan': 'loaf', 'A thermometer': 'probe', 'An instant-read thermometer': 'probe',
  'A pastry blender or grater': 'pastryblender', 'A bench scraper': 'scraper', 'A glass or metal pie plate': 'pieplate', 'A glass pie plate': 'pieplate',
  'Pie weights or dried beans': 'pieweights', 'A rolling pin and a cold counter': 'rollpin', 'A rolling pin and a ruler': 'rollpin', 'A rolling pin': 'rollpin',
  'A wire rack': 'rack', 'A wire rack and low oven': 'rack', 'A waffle iron': 'waffle', 'A stand mixer (or strong arms)': 'mixer', 'A stand mixer on low': 'mixer',
  'A pizza steel or stone': 'steel', 'A pizza peel': 'peel', 'A pizza wheel': 'pizzawheel', 'A wide pot': 'dutch', 'A bowl scraper': 'bowlscraper',
  'A serrated knife': 'bread', 'A 9×13 in pan': 'pan913', 'A pastry brush': 'brush', 'Two identical cake pans': 'rounds', 'An offset spatula': 'offset',
  'A springform pan': 'springform', 'A metal pan with straight sides': 'square', 'A sharp knife': 'chef', 'A sharp knife and patience': 'chef', 'A hot knife': 'chef',
  'A Bundt pan': 'bundt', 'A microplane': 'zester', 'A jelly roll pan': 'jellyroll', 'A clean tea towel': 'towels', 'A fork or skewer': 'probe', 'A toothpick or skewer': 'probe',
  'A paring knife': 'paring', 'A glass or ceramic baking dish': 'pan913',
};
export const gearFor = (title: string): Product | undefined => byId[HW[title]];

export function amazonUrl(p: Product): string | null {
  if (!AMAZON_TAG) return null;
  return `https://www.amazon.com/s?k=${encodeURIComponent(p.q)}&tag=${encodeURIComponent(AMAZON_TAG)}`;
}

export const SHELVES: { k: string; title: string; d: string; filter: (p: Product) => boolean }[] = [
  { k: 'gifts', title: 'Gifts for the baker in your life', d: 'The tools we would be thrilled to unwrap, from useful to dream-big.', filter: p => !!p.tier && p.tier !== 'stuffer' },
  { k: 'stuffers', title: 'Stocking stuffers', d: 'Small, useful and easy to love. Every baker uses these weekly.', filter: p => p.tier === 'stuffer' },
  { k: 'holiday', title: 'For holiday baking', d: 'Cutters, pie plates, Bundt pans and tins for cookie swaps and gifting.', filter: p => p.cats.includes('holiday') },
  { k: 'bakeware', title: 'Bakeware we love', d: 'The pans our recipes are written for. Light metal, straight sides, built to last.', filter: p => p.cats.includes('bakeware') },
  { k: 'tools', title: 'Spoons, spatulas and everyday tools', d: 'The things you reach for every bake.', filter: p => p.cats.includes('tools') },
  { k: 'knives', title: 'Knives and boards', d: 'Sharp, simple and good value.', filter: p => p.cats.includes('knives') },
  { k: 'comfort', title: 'Oven mitts, towels and aprons', d: 'Keep your hands, counters and clothes happy.', filter: p => p.cats.includes('comfort') },
  { k: 'appliances', title: 'Mixers and small appliances', d: 'Worth the counter space.', filter: p => p.cats.includes('appliances') },
];
export const TIER_LABEL: Record<Tier, string> = { stuffer: 'Stocking stuffer', gift: 'Great gift', splurge: 'Splurge' };
