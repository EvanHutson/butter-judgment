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
    { id: 'cinnamon-rolls', style: 'gooey', mix: 'orange', name: 'Orange cinnamon rolls', why: 'Soft, gooey and bright with orange. Shape them the night before and bake in the morning.', chips: ['Overnight rise'] },
    { id: 'croissants', style: 'classic', mix: 'choc', name: 'Pain au chocolat', why: 'The weekend project that makes the morning feel special.', chips: ['Start 2 days ahead'] },
    { id: 'scones', style: 'cream', name: 'Easy cream scones', why: 'Six ingredients, no butter to cut in. Freeze unbaked and bake from frozen.', chips: ['Bake from frozen'] },
    { id: 'sandwich-bread', style: 'milk', mix: 'cinswirl', name: 'Cinnamon swirl milk bread', why: 'Pillowy slices that make the best French toast.', chips: ['Bake the day before'] },
  ] },
  { k: 'table', t: 'The holiday table', d: 'Breads and sides for the big dinner.', picks: [
    { id: 'dinner-rolls', style: 'soft', mix: 'honey', name: 'Honey butter dinner rolls', why: 'Soft, buttery pull-apart rolls. Scale to exactly how many guests are coming.', chips: ['Make ahead and reheat'] },
    { id: 'dinner-rolls', style: 'crusty', mix: 'garlic', name: 'Crusty garlic herb rolls', why: 'Crackly crust, chewy middle, great for mopping up gravy.', chips: ['Bake same day'] },
    { id: 'cornbread', style: 'skillet', name: 'Southern skillet cornbread', why: 'Crisp-edged and not too sweet. Day-old cornbread makes the best stuffing.', chips: ['Great for stuffing'] },
    { id: 'focaccia', style: 'classic', mix: 'rosemary', name: 'Rosemary focaccia', why: 'Big, dimpled and easy to make for a crowd.', chips: ['Feeds a crowd'] },
  ] },
  { k: 'dessert', t: 'Showstopper desserts', d: 'The finish everyone remembers.', picks: [
    { id: 'cheesecake', style: 'ny', name: 'New York cheesecake', why: 'Dense, tangy and best made a day ahead.', chips: ['Make 1 to 2 days ahead'] },
    { id: 'cheesecake', style: 'basque', name: 'Burnt Basque cheesecake', why: 'No crust, no water bath, dramatic caramelised top.', chips: ['Easiest showstopper'] },
    { id: 'chocolate-cake', style: 'fudgy', mix: 'orange', name: 'Chocolate orange cake', why: 'Dense, fudgy and festive. Tastes even better the next day.', chips: ['Make a day ahead'] },
    { id: 'pie', style: 'allbutter', mix: 'sweet', name: 'Flaky pie crust', why: 'The all-butter base for pecan, pumpkin or apple pie.', chips: ['Freeze dough ahead'] },
  ] },
  { k: 'gifts', t: 'Edible gifts', d: 'Bakes that keep, travel and look great in a tin.', picks: [
    { id: 'shortbread', style: 'classic', name: 'Shortbread', why: 'Gets better with age and survives the post.', chips: ['Keeps 3 weeks', 'Ships well'] },
    { id: 'banana', style: 'moist', mix: 'pecan', name: 'Pecan banana bread loaves', why: 'Bake in mini loaf pans and wrap with a ribbon.', chips: ['Keeps 4 days', 'Freezes well'] },
    { id: 'gingerbread', style: 'snaps', name: 'Gingersnaps', why: 'Crisp, sturdy and perfect stacked in a jar.', chips: ['Keeps 3 weeks', 'Ships well'] },
    { id: 'blondies', style: 'chewy', mix: 'white', name: 'White chocolate macadamia blondies', why: 'Cut into neat squares that stack beautifully.', chips: ['Keeps 5 days', 'Ships well'] },
  ] },
];
