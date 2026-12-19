// Holiday baking: the cookie tray plus Christmas morning, the holiday table, desserts and edible gifts.
export type HolidayPick = { id: string; style: string; mix?: string; name: string; why: string; chips: string[]; tag?: string };
export const holidayHref = (p: HolidayPick) => `/recipes/${p.id}?style=${p.style}${p.mix ? `&mix=${p.mix}` : ''}`;

export const HOLIDAY: HolidayPick[] = [
  { id: 'gingerbread', style: 'cutout', name: 'Gingerbread people', why: 'Sturdy, sharp-edged and made for icing. The cookie kids remember.', chips: ['Keeps 2 weeks', 'Ships well'], tag: 'New' },
  { id: 'peanut-butter-blossoms', style: 'classic', name: 'Peanut butter blossoms', why: 'Soft peanut butter cookies with a chocolate kiss pressed in hot.', chips: ['Keeps 5 days'], tag: 'New' },
  { id: 'sugar-cookies', style: 'cutout', name: 'Cut-out sugar cookies', why: 'Flat, crisp-edged shapes that hold any decoration.', chips: ['Keeps 2 weeks', 'Ships well'] },
  { id: 'gingerbread', style: 'chewy', name: 'Soft gingerbread cookies', why: 'Crackly sugar tops and chewy molasses middles.', chips: ['Keeps 1 week', 'Ships well'], tag: 'New' },
  { id: 'snickerdoodles', style: 'soft', name: 'Snickerdoodles', why: 'Puffy, tangy and rolled in cinnamon sugar.', chips: ['Keeps 1 week', 'Ships well'] },
  { id: 'shortbread', style: 'classic', name: 'Scottish shortbread', why: 'Three ingredients, all butter. Gets better after a few days.', chips: ['Keeps 3 weeks', 'Ships well'] },
  { id: 'sugar-cookies', style: 'soft', name: 'Frosted sugar cookies', why: 'Thick, pillowy and topped with pink buttercream.', chips: ['Keeps 4 days, chilled'] },
  { id: 'gingerbread', style: 'snaps', name: 'Crisp gingersnaps', why: 'Thin, spicy and properly snappy. Perfect with coffee.', chips: ['Keeps 3 weeks', 'Ships well'], tag: 'New' },
  { id: 'oatmeal-cookies', style: 'chewy', mix: 'cran', name: 'Cranberry white chocolate oatmeal', why: 'Festive red and white in a chewy oat cookie.', chips: ['Keeps 1 week', 'Ships well'] },
  { id: 'chocolate-chip-cookies', style: 'chewy', name: 'Chocolate chip cookies', why: 'The one everyone takes first. Tune it to your crowd.', chips: ['Keeps 5 days', 'Ships well'] },
];

export const SECTIONS: { k: string; t: string; d: string; picks: HolidayPick[] }[] = [
  { k: 'morning', t: 'Christmas morning', d: 'Make-ahead breakfasts so you can stay in your pyjamas.', picks: [
    { id: 'monkey-bread', style: 'classic', name: 'Monkey bread', why: 'Sticky cinnamon caramel pull-apart bread. Shape it the night before, let it rise slowly in the fridge and bake in the morning.', chips: ['Overnight rise', 'Feeds 12'], tag: 'New' },
    { id: 'cinnamon-rolls', style: 'gooey', mix: 'orange', name: 'Orange cinnamon rolls', why: 'Soft, gooey and bright with orange. Shape them the night before and bake in the morning.', chips: ['Overnight rise'] },
    { id: 'croissants', style: 'classic', mix: 'choc', name: 'Pain au chocolat', why: 'The weekend project that makes the morning feel special.', chips: ['Start 2 days ahead'] },
    { id: 'sandwich-bread', style: 'milk', mix: 'cinswirl', name: 'Cinnamon swirl milk bread', why: 'Pillowy slices that make the best French toast.', chips: ['Bake the day before'] },
  ] },
  { k: 'table', t: 'The holiday table', d: 'Breads and sides for the big dinner.', picks: [
    { id: 'dinner-rolls', style: 'soft', mix: 'honey', name: 'Honey butter dinner rolls', why: 'Soft, buttery pull-apart rolls. Scale to exactly how many guests are coming.', chips: ['Make ahead and reheat'] },
    { id: 'dinner-rolls', style: 'crusty', mix: 'garlic', name: 'Crusty garlic herb rolls', why: 'Crackly crust, chewy middle, great for mopping up gravy.', chips: ['Bake same day'] },
    { id: 'cornbread', style: 'skillet', name: 'Southern skillet cornbread', why: 'Crisp-edged and not too sweet. Day-old cornbread makes the best stuffing.', chips: ['Great for stuffing'] },
    { id: 'focaccia', style: 'classic', mix: 'rosemary', name: 'Rosemary focaccia', why: 'Big, dimpled and easy to make for a crowd.', chips: ['Feeds a crowd'] },
  ] },
  { k: 'dessert', t: 'Showstopper desserts', d: 'The finish everyone remembers.', picks: [
    { id: 'yule-log', style: 'classic', name: 'Yule log', why: 'Chocolate sponge rolled around whipped cream, with ganache bark. Looks hard, isn\'t.', chips: ['Make a day ahead'], tag: 'New' },
    { id: 'pecan-pie', style: 'classic', name: 'Pecan pie', why: 'Glossy, gooey and loaded with toasted pecans. Or go maple, or chocolate bourbon.', chips: ['Make a day ahead'], tag: 'New' },
    { id: 'pumpkin-pie', style: 'silky', name: 'Silky pumpkin pie', why: 'Creamy custard, deeper spice and a crisp blind-baked crust.', chips: ['Make a day ahead'], tag: 'New' },
    { id: 'cheesecake', style: 'ny', name: 'New York cheesecake', why: 'Dense, tangy and best made a day ahead.', chips: ['Make 1 to 2 days ahead'] },
  ] },
  { k: 'gifts', t: 'Edible gifts', d: 'Bakes that keep, travel and look great in a tin.', picks: [
    { id: 'shortbread', style: 'classic', name: 'Shortbread', why: 'Gets better with age and survives the post.', chips: ['Keeps 3 weeks', 'Ships well'] },
    { id: 'cranberry-orange-bread', style: 'moist', name: 'Cranberry orange mini loaves', why: 'Tart, bright and festive. Bake four minis and wrap each with a ribbon.', chips: ['Keeps 5 days', 'Freezes well'], tag: 'New' },
    { id: 'gingerbread', style: 'snaps', name: 'Gingersnaps', why: 'Crisp, sturdy and perfect stacked in a jar.', chips: ['Keeps 3 weeks', 'Ships well'] },
    { id: 'blondies', style: 'chewy', mix: 'white', name: 'White chocolate macadamia blondies', why: 'Cut into neat squares that stack beautifully.', chips: ['Keeps 5 days', 'Ships well'] },
  ] },
];
