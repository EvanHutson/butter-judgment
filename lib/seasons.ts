// What's in season on the homepage. Each window runs from its start date up to the next one's start,
// so there's always exactly one feature. Edit the picks or dates here; the homepage and /seasonal pages follow.
import { HolidayPick, HOLIDAY, SECTIONS } from './holiday';

export type Season = {
  k: string; from: [number, number]; // [month 1-12, day] the window opens
  emoji: string; label: string; title: string; d: string; color: string;
  href: string; cta: string; picks: HolidayPick[];
};

const holidayPicks = [HOLIDAY[0], SECTIONS[0].picks[0], SECTIONS[2].picks[0], SECTIONS[2].picks[1]];

export const SEASONS: Season[] = [
  { k: 'fresh-start', from: [1, 2], emoji: '🍞', label: 'New year bread projects', color: '#5b4a2e', href: '/seasonal/fresh-start', cta: 'Pick a project',
    title: 'New year, new bread projects', d: 'Slow weekends are made for dough. Pick one project a week and get better every bake.',
    picks: [
      { id: 'brioche', style: 'classic', name: 'Classic brioche', why: 'Rich, golden and feathery. Knead in the butter, chill overnight, bake.', chips: ['Weekend project'], tag: 'New' },
      { id: 'naan', style: 'classic', mix: 'garlic', name: 'Garlic naan', why: 'Puffed and blistered on a hot steel in 4 minutes.', chips: ['Weeknight'], tag: 'New' },
      { id: 'bagels', style: 'classic', mix: 'everything', name: 'Everything bagels', why: 'Boiled, then baked: chewy, shiny and better than the shop.', chips: ['Weekend project'] },
      { id: 'sandwich-bread', style: 'wheat', name: 'Honey wheat sandwich loaf', why: 'Soft enough for the kids, wholesome enough for you.', chips: ['Freezes well'] },
      { id: 'focaccia', style: 'airy', mix: 'rosemary', name: 'Airy rosemary focaccia', why: 'Barely any kneading, huge bubbles, crisp olive-oil bottom.', chips: ['Beginner friendly'] },
      { id: 'pizza-dough', style: 'neo', name: 'Neapolitan pizza dough', why: 'A long, cold rise for a puffy, leopard-spotted crust.', chips: ['Make 2 days ahead'] },
      { id: 'croissants', style: 'classic', name: 'Croissants', why: 'The ultimate lamination challenge. Butter, patience, glory.', chips: ['Start 2 days ahead'] },
      { id: 'dinner-rolls', style: 'crusty', name: 'Crusty rolls', why: 'Crackly crust and chewy middle. A great first bread.', chips: ['Bake same day'] },
    ] },
  { k: 'valentines', from: [2, 1], emoji: '💝', label: "Valentine's baking", color: '#9b2242', href: '/seasonal/valentines', cta: 'Bake something sweet',
    title: "Valentine's Day baking", d: 'Chocolate, cheesecake and cut-out hearts. Scale any of them down to a batch for two.',
    picks: [
      { id: 'brownies', style: 'fudgy', mix: 'chunks', name: 'Fudgy chocolate chunk brownies', why: 'Dense, glossy-topped and scaled to an 8 in pan for two.', chips: ['Scale to 2'] },
      { id: 'chocolate-cake', style: 'fudgy', name: 'Fudgy chocolate cake', why: 'Rich and dark. Bake it in two 6 in rounds for a little layer cake.', chips: ['Small pan option'] },
      { id: 'sugar-cookies', style: 'cutout', mix: 'sprinkles', name: 'Heart sugar cookies', why: 'Crisp edges that hold the shape, made for icing.', chips: ['Keeps 2 weeks'] },
      { id: 'cheesecake', style: 'creamy', mix: 'choc', name: 'Chocolate swirl cheesecake', why: 'Silky and rich. Make it a day ahead and the night is easy.', chips: ['Make a day ahead'] },
      { id: 'cupcakes', style: 'moist', mix: 'choc', name: 'Chocolate cupcakes', why: 'Moist and deeply chocolatey. Make 6 for a cosy night in.', chips: ['Scale to 6'] },
      { id: 'croissants', style: 'classic', mix: 'choc', name: 'Pain au chocolat in bed', why: 'Breakfast in bed, but make it a weekend project.', chips: ['Start 2 days ahead'] },
    ] },
  { k: 'spring', from: [2, 22], emoji: '🌷', label: 'Spring & Easter baking', color: '#3f7a4a', href: '/seasonal/spring', cta: 'Bake for spring',
    title: 'Spring and Easter baking', d: 'Bright lemon bakes, soft rolls and a brunch spread for the long weekend.',
    picks: [
      { id: 'lemon-bars', style: 'classic', name: 'Lemon bars', why: 'Bright, sweet-tart curd on a crisp shortbread base.', chips: ['Make a day ahead'], tag: 'New' },
      { id: 'carrot-cake', style: 'classic', mix: 'nuts', name: 'Carrot cake', why: 'Moist, spiced and topped with cream cheese frosting. The Easter classic.', chips: ['Make a day ahead'], tag: 'New' },
      { id: 'scones', style: 'british', mix: 'lemon', name: 'Lemon scones', why: 'Tall, tender and bright with zest. Ready in 30 minutes.', chips: ['30 minutes'] },
      { id: 'cupcakes', style: 'fluffy', mix: 'lemon', name: 'Lemon cupcakes', why: 'Light and fluffy, with a pastel frosting for Easter.', chips: ['Kid friendly'] },
      { id: 'cinnamon-rolls', style: 'gooey', mix: 'orange', name: 'Orange cinnamon rolls', why: 'Shape them Saturday night, bake them Easter morning.', chips: ['Overnight rise'] },
      { id: 'cheesecake', style: 'ny', mix: 'lemon', name: 'Lemon cheesecake', why: 'Dense, tangy and best made a day ahead.', chips: ['Make a day ahead'] },
      { id: 'dinner-rolls', style: 'soft', mix: 'honey', name: 'Honey butter rolls', why: 'Soft and pull-apart, for the Easter table.', chips: ['Make ahead'] },
      { id: 'shortbread', style: 'meltaway', mix: 'lemon', name: 'Lemon meltaways', why: 'Tender little cookies that melt on the tongue.', chips: ['Keeps 2 weeks'] },
    ] },
  { k: 'brunch', from: [4, 25], emoji: '🥞', label: "Mother's Day brunch", color: '#b0603a', href: '/seasonal/brunch', cta: 'Plan the brunch',
    title: "Brunch season and Mother's Day", d: 'Pancakes, waffles and muffins worth getting up for, with a make-ahead option for each.',
    picks: [
      { id: 'dutch-baby', style: 'classic', mix: 'lemon', name: 'Dutch baby', why: 'One big puffy oven pancake with crisp, golden sides. Ten minutes of mixing.', chips: ['Beginner friendly'], tag: 'New' },
      { id: 'coffee-cake', style: 'crumb', name: 'Crumb coffee cake', why: 'Sour cream cake under a thick cinnamon crumb. Bake it the night before.', chips: ['Make a day ahead'], tag: 'New' },
      { id: 'quiche', style: 'classic', mix: 'lorraine', name: 'Quiche Lorraine', why: 'Bacon, Gruyère and a creamy custard in a crisp crust.', chips: ['Make ahead'], tag: 'New' },
      { id: 'pancakes', style: 'fluffy', mix: 'blue', name: 'Fluffy blueberry pancakes', why: 'Thick, tender diner-style stacks. Mix the dry the night before.', chips: ['20 minutes'] },
      { id: 'waffles', style: 'crisp', name: 'Crisp waffles', why: 'Shatter-crisp outside, airy inside, and they freeze beautifully.', chips: ['Freezes well'] },
      { id: 'muffins', style: 'bakery', mix: 'blue', name: 'Bakery blueberry muffins', why: 'Tall, domed tops with a sugary crunch.', chips: ['Bakery tops'] },
      { id: 'scones', style: 'cream', name: 'Easy cream scones', why: 'Six ingredients and no butter to cut in.', chips: ['Bake from frozen'] },
      { id: 'croissants', style: 'classic', name: 'Croissants', why: 'The showstopper. Freeze shaped and bake on the day.', chips: ['Bake from frozen'] },
      { id: 'banana', style: 'moist', mix: 'choc', name: 'Chocolate chip banana bread', why: 'Moist, rich and even better the next day.', chips: ['Make ahead'] },
    ] },
  { k: 'summer', from: [6, 1], emoji: '☀️', label: 'Summer baking', color: '#c2601e', href: '/seasonal/summer', cta: 'Bake for summer',
    title: 'Summer: cookouts and pizza night', d: 'Bakes that travel to a cookout, and pizza dough that makes Friday night.',
    picks: [
      { id: 'cobbler', style: 'biscuit', mix: 'berry', name: 'Berry cobbler', why: 'Jammy summer berries under golden buttermilk biscuits.', chips: ['Beginner friendly'], tag: 'New' },
      { id: 'soft-pretzels', style: 'classic', mix: 'salt', name: 'Soft pretzels', why: 'Shiny, salty and chewy, with a baking-soda bath for the real pretzel crust.', chips: ['Feeds a crowd'], tag: 'New' },
      { id: 'pizza-dough', style: 'ny', name: 'New York pizza dough', why: 'Thin, foldable and great on a grill or in the oven.', chips: ['Make 1 to 3 days ahead'] },
      { id: 'blondies', style: 'chewy', mix: 'choc', name: 'Chocolate chip blondies', why: 'Cut into squares and packed in a tin, they survive any picnic.', chips: ['Travels well'] },
      { id: 'cornbread', style: 'sweet', name: 'Sweet cornbread', why: 'Tender and cakey, the perfect side for barbecue.', chips: ['30 minutes'] },
      { id: 'chocolate-chip-cookies', style: 'chewy', name: 'Chewy chocolate chip cookies', why: 'The one everyone takes first. Scale to the size of the crowd.', chips: ['Feeds a crowd'] },
      { id: 'focaccia', style: 'classic', mix: 'tomato', name: 'Tomato focaccia', why: 'Summer tomatoes pressed into a dimpled, olive-oil crust.', chips: ['Feeds a crowd'] },
      { id: 'peanut-butter-cookies', style: 'chewy', mix: 'choc', name: 'Peanut butter chocolate chip cookies', why: 'Soft, salty-sweet and done in 20 minutes.', chips: ['20 minutes'] },
    ] },
  { k: 'back-to-school', from: [8, 15], emoji: '🎒', label: 'Back-to-school baking', color: '#2e5d8a', href: '/seasonal/back-to-school', cta: 'Stock the freezer',
    title: 'Back to school: lunchbox and breakfast bakes', d: 'Make a batch on Sunday, freeze it, and the week runs itself.',
    picks: [
      { id: 'muffins', style: 'tender', mix: 'choc', name: 'Chocolate chip muffins', why: 'Soft, freezer-friendly and lunchbox-sized in a mini tin.', chips: ['Freezes well'] },
      { id: 'banana', style: 'classic', mix: 'nuts', name: 'Classic banana bread', why: 'Uses up spotty bananas and slices for the whole week.', chips: ['Keeps 4 days'] },
      { id: 'oatmeal-cookies', style: 'chewy', mix: 'choc', name: 'Chewy oatmeal chocolate chip', why: 'A little more wholesome, a lot of chew.', chips: ['Freezes well'] },
      { id: 'waffles', style: 'classic', name: 'Freezer waffles', why: 'Make a big batch and toast them on busy mornings.', chips: ['Freezes well'] },
      { id: 'pancakes', style: 'classic', name: 'Classic pancakes', why: 'Mix the dry jar on Sunday for 5-minute weekday stacks.', chips: ['Make ahead'] },
      { id: 'sandwich-bread', style: 'white', name: 'Soft sandwich bread', why: 'The lunchbox loaf, with no mystery ingredients.', chips: ['Freezes well'] },
    ] },
  { k: 'fall', from: [9, 15], emoji: '🍂', label: 'Fall baking', color: '#9a4a1c', href: '/seasonal/fall', cta: 'Bake for fall',
    title: 'Fall baking', d: 'Pumpkin, spice and warm kitchens. The cosy season starts here.',
    picks: [
      { id: 'apple-crisp', style: 'classic', name: 'Apple crisp', why: 'Spiced apples under a crunchy oat topping. Pie without the stress.', chips: ['Beginner friendly'], tag: 'New' },
      { id: 'apple-pie', style: 'classic', name: 'Apple pie', why: 'Flaky double crust and juicy apples. Bake until it bubbles.', chips: ['Make a day ahead'], tag: 'New' },
      { id: 'pumpkin-pie', style: 'classic', mix: 'chai', name: 'Chai pumpkin pie', why: 'The classic, with a little extra warmth from chai spice.', chips: ['Make a day ahead'], tag: 'New' },
      { id: 'snickerdoodles', style: 'soft', mix: 'chai', name: 'Chai snickerdoodles', why: 'Puffy, tangy and rolled in chai-spiced sugar.', chips: ['Keeps 1 week'] },
      { id: 'cinnamon-rolls', style: 'gooey', mix: 'pecan', name: 'Pecan cinnamon rolls', why: 'Gooey, nutty and perfect for a chilly Saturday.', chips: ['Overnight rise'] },
      { id: 'monkey-bread', style: 'quick', name: 'Quick monkey bread', why: 'Sticky cinnamon caramel pull-apart, no yeast, under an hour.', chips: ['Under an hour'], tag: 'New' },
      { id: 'banana', style: 'moist', mix: 'pecan', name: 'Pecan banana bread', why: 'Rich, moist and toasty with pecans.', chips: ['Keeps 4 days'] },
      { id: 'gingerbread', style: 'chewy', name: 'Soft molasses cookies', why: 'Crackly sugar tops and chewy, spiced middles.', chips: ['Keeps 1 week'] },
    ] },
  { k: 'thanksgiving', from: [11, 1], emoji: '🦃', label: 'Thanksgiving baking', color: '#7a3e1a', href: '/seasonal/thanksgiving', cta: 'Plan the table',
    title: 'Thanksgiving baking', d: 'Pies, rolls and cornbread for the big table, with what to make ahead and when.',
    picks: [
      { id: 'pecan-pie', style: 'classic', name: 'Pecan pie', why: 'Glossy, gooey and loaded with toasted pecans. Make it the day before.', chips: ['Make a day ahead'], tag: 'New' },
      { id: 'pumpkin-pie', style: 'classic', name: 'Classic pumpkin pie', why: 'Firm, smooth and warmly spiced. Pull it at a wobble.', chips: ['Make a day ahead'], tag: 'New' },
      { id: 'dinner-rolls', style: 'soft', mix: 'honey', name: 'Honey butter dinner rolls', why: 'Scale to exactly how many guests are coming.', chips: ['Make ahead and reheat'] },
      { id: 'cornbread', style: 'skillet', name: 'Skillet cornbread', why: 'Crisp-edged and not too sweet. Day-old makes the best stuffing.', chips: ['Great for stuffing'] },
      { id: 'pie', style: 'allbutter', mix: 'sweet', name: 'All-butter pie crust', why: 'The flaky base for every pie on the table. Freeze discs ahead.', chips: ['Freeze ahead'] },
      { id: 'cranberry-orange-bread', style: 'classic', name: 'Cranberry orange bread', why: 'Tart, bright and perfect for the morning after.', chips: ['Keeps 5 days'], tag: 'New' },
    ] },
  { k: 'holiday', from: [11, 28], emoji: '🎄', label: 'Holiday baking', color: '#7a2e22', href: '/holiday-baking', cta: 'Plan it',
    title: 'Holiday baking', d: 'Cookies, Christmas morning, desserts and edible gifts, with a bake-ahead plan.',
    picks: holidayPicks },
];

const md = (m: number, d: number) => m * 100 + d;
/** The feature running on a given date. Windows wrap round the new year. */
export function seasonFor(date = new Date()): Season {
  const now = md(date.getMonth() + 1, date.getDate());
  let cur = SEASONS[SEASONS.length - 1];
  for (const s of SEASONS) if (md(...s.from) <= now) cur = s;
  return cur;
}
/** The season after this one, for a "coming up" hint. */
export const nextSeason = (s: Season) => SEASONS[(SEASONS.indexOf(s) + 1) % SEASONS.length];
export const seasonPage = (k: string) => SEASONS.find(s => s.k === k && s.href.startsWith('/seasonal/'));
