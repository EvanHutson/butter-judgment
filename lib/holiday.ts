// The holiday cookie collection: which recipe, which style, and why it belongs on the tray.
export type HolidayPick = { id: string; style: string; mix?: string; name: string; why: string; keeps: string; ship: boolean; tag?: string };
export const HOLIDAY: HolidayPick[] = [
  { id: 'gingerbread', style: 'cutout', name: 'Gingerbread people', why: 'Sturdy, sharp-edged and made for icing. The cookie kids remember.', keeps: '2 weeks airtight', ship: true, tag: 'New' },
  { id: 'peanut-butter-blossoms', style: 'classic', name: 'Peanut butter blossoms', why: 'Soft peanut butter cookies with a chocolate kiss pressed in hot.', keeps: '5 days airtight', ship: false, tag: 'New' },
  { id: 'sugar-cookies', style: 'cutout', name: 'Cut-out sugar cookies', why: 'Flat, crisp-edged shapes that hold any decoration.', keeps: '2 weeks airtight', ship: true },
  { id: 'gingerbread', style: 'chewy', name: 'Soft gingerbread cookies', why: 'Crackly sugar tops and chewy molasses middles.', keeps: '1 week airtight', ship: true, tag: 'New' },
  { id: 'snickerdoodles', style: 'soft', name: 'Snickerdoodles', why: 'Puffy, tangy and rolled in cinnamon sugar.', keeps: '1 week airtight', ship: true },
  { id: 'shortbread', style: 'classic', name: 'Scottish shortbread', why: 'Three ingredients, all butter. Gets better after a few days.', keeps: '3 weeks airtight', ship: true },
  { id: 'sugar-cookies', style: 'soft', name: 'Frosted sugar cookies', why: 'Thick, pillowy and topped with pink buttercream.', keeps: '4 days, chilled', ship: false },
  { id: 'gingerbread', style: 'snaps', name: 'Crisp gingersnaps', why: 'Thin, spicy and properly snappy. Perfect with coffee.', keeps: '3 weeks airtight', ship: true, tag: 'New' },
  { id: 'oatmeal-cookies', style: 'chewy', mix: 'cran', name: 'Cranberry white chocolate oatmeal', why: 'Festive red and white in a chewy oat cookie.', keeps: '1 week airtight', ship: true },
  { id: 'chocolate-chip-cookies', style: 'chewy', name: 'Chocolate chip cookies', why: 'The one everyone takes first. Tune it to your crowd.', keeps: '5 days airtight', ship: true },
];
export const holidayHref = (p: HolidayPick) => `/recipes/${p.id}?style=${p.style}${p.mix ? `&mix=${p.mix}` : ''}`;
