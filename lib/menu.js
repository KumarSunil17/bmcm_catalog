import { CATEGORIES, MENU_GROUPS } from './data';

const NONVEG =
  /chicken|egg|fish|prawn|mutton|crab|kabab|kebab|keema|pomfret|dragon|podimass|devil|non[ -]?veg|poda\b|tangri|tangdi|kalmi/i;

export { CATEGORIES };

/** Flatten the compact group source into a list of products. */
export const PRODUCTS = MENU_GROUPS.flatMap((g, gi) =>
  g.items
    .trim()
    .split('\n')
    .map((line, li) => {
      const parts = line.split('|');
      const name = parts[0].trim();
      const flag = parts[1].trim().charAt(0);
      const containsEgg = /\b(?:eggs?|omelet(?:te)?s?)\b/i.test(name) || g.cat === 'egg';
      let veg;
      if (containsEgg) veg = false;
      else if (g.veg !== undefined) veg = g.veg;
      else if (flag === '!') veg = false;
      else if (flag === '^') veg = true;
      else if (flag === '?') veg = null;
      else veg = !NONVEG.test(name);
      return {
        id: `${gi}-${li}`,
        name,
        cat: g.cat,
        sub: g.sub,
        unit: g.unit || '',
        cols: g.cols || null,
        prices: parts.slice(1).map((p) => parseInt(p.replace(/[^0-9]/g, ''), 10)),
        veg,
        containsEgg,
        group: gi,
        hay: `${name} ${g.sub}`.toLowerCase()
      };
    })
);

export const CATEGORY_COUNTS = PRODUCTS.reduce((acc, p) => {
  acc[p.cat] = (acc[p.cat] || 0) + 1;
  return acc;
}, {});
