/* Science You Can Eat: the site's science video series. One entry per video; files live in /public/science.
   Videos are 9:16 (the same cut we post to TikTok and Reels), H.264 MP4 with AAC sound, plus a poster JPG
   (the cover frame at 1.5 s) and a WebVTT captions file.
   Each episode has its own page at /science/[slug]: the video, a step-by-step walk through what happens
   (steps start at `t` seconds, so the page can follow along and jump), and the cast of its recipe.
   `cast` on a step names cast members of that recipe (R[recipe].cast[i][0]) that the step is about. */
export type SciStep = { t: number; h: string; p: string; cast?: string[] };
export type ScienceVideo = {
  id: string;
  /** URL slug under /science. */
  slug: string;
  /** Recipe the episode is about (an id in R). */
  recipe: string;
  /** Short name for cards and links. */
  name: string;
  title: string;
  blurb: string;
  src: string;
  poster: string;
  captions?: string;
  seconds: number;
  uploaded: string; // ISO date, for search engines
  steps: SciStep[];
  /** Where it shows: 'oven' = beside the oven timeline on /science and on oven-baked recipes. */
  slot?: 'oven';
  /** Recipe ids that get this video beside their own timeline, ahead of the general oven video. */
  recipes?: string[];
};

export const SERIES = 'Science You Can Eat';

const v = (slug: string, seconds: number, uploaded: string) => ({
  src: `/science/${slug}.mp4`, poster: `/science/${slug}.jpg`, captions: `/science/${slug}.vtt`, seconds, uploaded,
});

export const SCIENCE_VIDEOS: ScienceVideo[] = [
  {
    id: 'oven-timeline', slug: 'cookie-oven', recipe: 'chocolate-chip-cookies', name: 'Cookies in the oven',
    title: 'Why a cookie spreads, puffs and browns',
    blurb: 'Melting fat, setting eggs, steam, Maillard browning and carryover heat, explained in under a minute.',
    src: '/science/oven-cookie.mp4', poster: '/science/oven-cookie.jpg', captions: '/science/oven-cookie.vtt', seconds: 52, uploaded: '2026-12-14',
    slot: 'oven',
    steps: [
      { t: 0, h: 'The question', p: 'Why does a cookie spread, puff and brown? It’s chemistry, and it happens in order as the dough heats up.' },
      { t: 4, h: 'Around 90°F: the butter melts', p: 'Butter is about 80% fat and 16% water. Once the fat melts, the dough slumps outward. That’s the spread.', cast: ['Butter'] },
      { t: 12, h: 'Around 140°F: the eggs set', p: 'Egg proteins unfold and link into a net. That net locks the shape and stops the spread.', cast: ['Eggs', 'Flour'] },
      { t: 19, h: 'At 212°F: steam and gas', p: 'The water in the butter flashes to steam and expands about 1,600 times, and baking soda adds carbon dioxide. That’s the puff.', cast: ['Butter', 'Baking soda'] },
      { t: 28, h: 'Past 300°F: browning', p: 'Amino acids and sugars react. That’s the Maillard reaction, and it makes hundreds of new flavors. Baking soda raises the pH, so it browns even faster.', cast: ['Sugar', 'Baking soda'] },
      { t: 39, h: 'Brown sugar keeps it chewy', p: 'The molasses in brown sugar holds on to water, so the middle stays soft.', cast: ['Sugar'] },
      { t: 44, h: 'Pull them early', p: 'Take them out when the centers still look underdone. Carryover heat finishes the job on the tray.' },
    ],
  },
  {
    id: 'pie-crust', slug: 'pie-crust', recipe: 'pie', name: 'Pie crust', recipes: ['pie'],
    title: 'Why cold butter makes a flaky pie crust',
    blurb: 'Steam from the water in cold butter puffs the dough into layers, and fat keeps it tender.',
    ...v('pie-crust', 33, '2026-12-21'),
    steps: [
      { t: 0, h: 'The question', p: 'Why does cold butter make a flaky pie crust?' },
      { t: 3.6, h: 'Keep the butter in cold, flat pieces', p: 'Little sheets of solid butter sit between layers of flour and water.', cast: ['Cold fat'] },
      { t: 6.3, h: 'The oven turns butter water into steam', p: 'Butter is about 16% water. In a hot oven that water turns to steam and puffs the dough apart into layers.', cast: ['Cold fat'] },
      { t: 13.6, h: 'Warm butter loses the layers', p: 'If the butter melts into the flour before baking, there’s nothing left to make steam pockets.', cast: ['Cold fat', 'Flour'] },
      { t: 17.6, h: 'Fat keeps it tender', p: 'Fat coats the flour, so less gluten forms. Less gluten means a tender crust, not a tough one.', cast: ['Cold fat', 'Flour'] },
      { t: 24.5, h: 'Ice water and a rest in the fridge', p: 'Both keep the butter solid until the oven can do its job.', cast: ['Ice water'] },
    ],
  },
  {
    id: 'pecan-pie', slug: 'pecan-pie', recipe: 'pecan-pie', name: 'Pecan pie', recipes: ['pecan-pie'],
    title: 'Why pecan pie sets glossy and gooey',
    blurb: 'Pecan pie is an egg custard packed with sugar. Here’s how it sets, and why it cracks.',
    ...v('pecan-pie', 34, '2026-12-21'),
    steps: [
      { t: 0, h: 'The question', p: 'Why does pecan pie set into that glossy, gooey filling?' },
      { t: 4.4, h: 'It’s an egg custard', p: 'The filling is eggs plus a lot of sugar and syrup.', cast: ['Eggs'] },
      { t: 6.6, h: 'Egg proteins make a net', p: 'As it bakes, the egg proteins unfold and link into a net that traps the syrup.', cast: ['Eggs', 'Corn syrup'] },
      { t: 12.1, h: 'Sugar softens the set', p: 'Sugar gets in the way of those proteins, so the filling sets softer than a plain custard.', cast: ['Brown sugar', 'Eggs'] },
      { t: 17.2, h: 'Corn syrup keeps it smooth', p: 'Corn syrup stops the sugar from forming crystals, so it stays smooth instead of grainy.', cast: ['Corn syrup'] },
      { t: 22.3, h: 'Overbaked? It cracks and weeps', p: 'Too much heat squeezes the net tight, and the top cracks and leaks syrup.', cast: ['Eggs'] },
      { t: 26.8, h: 'Pull it at a jelly jiggle', p: 'Take it out when the center jiggles like set jelly. It firms up as it cools.' },
    ],
  },
  {
    id: 'cinnamon-rolls', slug: 'cinnamon-rolls', recipe: 'cinnamon-rolls', name: 'Cinnamon rolls', recipes: ['cinnamon-rolls'],
    title: 'Why cinnamon rolls rise, and taste better overnight',
    blurb: 'Yeast makes the gas, gluten traps it, and a night in the fridge builds flavor.',
    ...v('cinnamon-rolls', 33, '2026-12-21'),
    steps: [
      { t: 0, h: 'The question', p: 'Why do cinnamon rolls rise, and why do they taste better after a night in the fridge?' },
      { t: 5.5, h: 'Yeast makes the gas', p: 'Yeast eats sugar and gives off carbon dioxide and a little alcohol.', cast: ['Yeast'] },
      { t: 10, h: 'Gluten traps it', p: 'Kneading builds gluten, a stretchy web that holds the gas bubbles, so the dough puffs up.', cast: ['Flour'] },
      { t: 15.5, h: 'The fridge builds flavor', p: 'In the cold, the yeast slows way down, but flavor keeps building, so the rolls taste deeper.', cast: ['Yeast'] },
      { t: 21.9, h: 'One last puff in the oven', p: 'The gas expands one last time before the dough sets.', cast: ['Yeast'] },
      { t: 26.1, h: 'Shape tonight, bake in the morning', p: 'Shape them the night before and bake them on Christmas morning.' },
    ],
  },
  {
    id: 'cheesecake', slug: 'cheesecake', recipe: 'cheesecake', name: 'Cheesecake', recipes: ['cheesecake'],
    title: 'Why cheesecakes crack',
    blurb: 'A cheesecake is a custard. Too much heat makes the egg proteins shrink and split the top.',
    ...v('cheesecake', 31, '2026-12-21'),
    steps: [
      { t: 0, h: 'The question', p: 'Why do cheesecakes crack?' },
      { t: 2.6, h: 'It’s really a custard', p: 'Its egg proteins set as they heat, just like a custard.', cast: ['Eggs', 'Cream cheese'] },
      { t: 7.6, h: 'Too hot and it splits', p: 'Push the proteins too hot and they tighten, squeeze out water and shrink, and the top splits.', cast: ['Eggs'] },
      { t: 12.9, h: 'A water bath keeps it gentle', p: 'Water can’t get hotter than boiling, so the edges bake gently while the middle catches up.', cast: ['Low heat'] },
      { t: 18.7, h: 'Pull it at a wobble', p: 'Take it out while the center still wobbles. It keeps cooking as it cools.', cast: ['Time'] },
      { t: 22.7, h: 'Cool it slowly', p: 'A sudden chill makes it shrink and crack, so let it cool down gradually.', cast: ['Time'] },
    ],
  },
  {
    id: 'croissants', slug: 'croissants', recipe: 'croissants', name: 'Croissants', recipes: ['croissants'],
    title: 'How croissants get all those layers',
    blurb: 'Cold butter folded into 27 layers, then pushed apart by steam in a hot oven.',
    ...v('croissants', 30, '2026-12-21'),
    steps: [
      { t: 0, h: 'The question', p: 'How does a croissant get all those layers?' },
      { t: 3.3, h: 'Butter wrapped in dough', p: 'Bakers wrap a flat sheet of cold butter in dough, then roll it out and fold it.', cast: ['Laminating butter', 'Flour'] },
      { t: 7.9, h: '27 layers of butter', p: 'Three folds in thirds make 27 layers of butter, each one between sheets of dough.', cast: ['Laminating butter'] },
      { t: 13.2, h: 'Steam pushes them apart', p: 'In a hot oven the water in the dough and butter turns to steam and lifts every layer, while the butter crisps them.', cast: ['Laminating butter'] },
      { t: 20.4, h: 'Why the butter stays cold', p: 'If it melts into the dough, the layers merge and you get bread.', cast: ['Laminating butter', 'Time'] },
    ],
  },
  {
    id: 'bagels', slug: 'bagels', recipe: 'bagels', name: 'Bagels', recipes: ['bagels'],
    title: 'Why bagels get boiled before they bake',
    blurb: 'A stiff dough and a quick boil set the skin, so the rise stays inside as chew.',
    ...v('bagels', 32, '2026-12-21'),
    steps: [
      { t: 0, h: 'The question', p: 'Why do bagels get boiled before they bake? It’s the chew.' },
      { t: 4.6, h: 'A stiff dough', p: 'Bagel dough has less water than most bread, so it starts out dense.', cast: ['Low water', 'Bread flour'] },
      { t: 9.6, h: 'Then comes the boil', p: 'Hot water sets the starch on the outside into a thin, shiny skin.', cast: ['The boil'] },
      { t: 15.4, h: 'The skin holds the rise in', p: 'In the oven that skin is already set, so the bagel can’t puff into a fluffy roll. The rise stays inside as chew.', cast: ['The boil', 'Bread flour'] },
      { t: 23.4, h: 'Malt for the crust', p: 'A spoonful of malt in the water helps the crust brown and blister.', cast: ['Barley malt'] },
      { t: 27.2, h: 'Skip the boil?', p: 'Then you’ve made a roll with a hole.' },
    ],
  },
  {
    id: 'focaccia', slug: 'focaccia', recipe: 'focaccia', name: 'Focaccia', recipes: ['focaccia'],
    title: 'Why focaccia has those huge holes',
    blurb: 'A dough so wet it almost pours lets gas grow into big bubbles. The oil does the rest.',
    ...v('focaccia', 32, '2026-12-21'),
    steps: [
      { t: 0, h: 'The question', p: 'Why does focaccia have those huge holes? It’s the water.' },
      { t: 4.5, h: 'A dough that almost pours', p: 'Focaccia dough is very wet.', cast: ['Water'] },
      { t: 7.7, h: 'Gluten stretches like a balloon', p: 'All that water lets the gluten stretch, so gas from the yeast grows into big bubbles instead of tiny ones.', cast: ['Water', 'Bread flour', 'Yeast'] },
      { t: 14.7, h: 'No kneading needed', p: 'A few gentle folds line up the gluten for you.', cast: ['Bread flour'] },
      { t: 18.9, h: 'The oil matters too', p: 'A pool of oil in the pan fries the bottom golden and crisp, and the dimples on top catch even more.', cast: ['Olive oil', 'Dimpling'] },
      { t: 26, h: 'Wetter dough, bigger holes', p: 'Make it light and airy, or thin and crisp.', cast: ['Water'] },
    ],
  },
  {
    id: 'pizza-dough', slug: 'pizza-dough', recipe: 'pizza-dough', name: 'Pizza dough', recipes: ['pizza-dough'],
    title: 'Why pizza dough tastes better when you wait',
    blurb: 'A slow, cool rise builds flavor, and a blazing oven puffs the rim.',
    ...v('pizza-dough', 34, '2026-12-21'),
    steps: [
      { t: 0, h: 'The question', p: 'Why does pizza dough taste better when you wait?' },
      { t: 3.4, h: 'First, time', p: 'With just a pinch of yeast and a slow, cool rise, the yeast works for hours.', cast: ['Yeast', 'Time'] },
      { t: 10.2, h: 'Flavor builds, gluten relaxes', p: 'The long rise builds flavor and relaxes the gluten, so the dough stretches without snapping back.', cast: ['Flour', 'Time'] },
      { t: 15.5, h: 'Then, heat', p: 'A blazing hot oven turns the water in the rim to steam all at once, and it puffs before the crust sets.', cast: ['Water'] },
      { t: 23.4, h: 'The airy, spotted edge', p: 'That burst of steam is what gives the rim its bubbles and spots.', cast: ['Water'] },
      { t: 25.5, h: 'How to use it', p: 'Leave a thick rim, skip the rolling pin, and get your oven as hot as it goes.' },
    ],
  },
];

export const episode = (slug: string) => SCIENCE_VIDEOS.find(v => v.slug === slug);
export const episodeHref = (v: ScienceVideo) => `/science/${v.slug}`;

/** The video for the general oven timeline on /science. */
export const ovenVideo = () => SCIENCE_VIDEOS.find(v => v.slot === 'oven');

/** The video for a recipe's timeline: its own if it has one, else the general oven video for oven bakes. */
export function videoForRecipe(id: string, heat?: string, perBase?: string) {
  const own = SCIENCE_VIDEOS.find(v => v.recipes?.includes(id));
  if (own) return own;
  const inOven = !heat || heat === 'oven';
  return inOven && perBase !== 'griddle batch' ? ovenVideo() : undefined;
}
