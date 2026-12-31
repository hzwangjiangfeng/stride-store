import { PRICE_RANGES } from "./constants.mjs";

const genders = { men: "Men", women: "Women", unisex: "Unisex" };
const categories = {
  "road-running": "Road Running",
  "trail-running": "Trail Running",
  racing: "Racing",
  training: "Training",
  lifestyle: "Lifestyle",
  hiking: "Hiking",
  "retro-sneakers": "Retro Sneakers",
};

export type Gender = keyof typeof genders;
export type Category = keyof typeof categories;

export function productCategoryLabel(gender: Gender, category: Category) {
  const prefix = gender === "unisex" ? "" : `${genders[gender]}'s `;
  const suffix = category === "retro-sneakers" ? "" : " Shoes";
  return `${prefix}${categories[category]}${suffix}`;
}

function options(labels: Record<string, string>) {
  return Object.entries(labels).map(([value, label]) => ({ value, label }));
}

export const filterGroups = [
  { key: "gender", title: "Gender", options: options(genders) },
  { key: "category", title: "Category", options: options(categories) },
  { key: "price", title: "Price", options: PRICE_RANGES },
] as const;

export type FilterKey = (typeof filterGroups)[number]["key"];
export type Filters = Record<FilterKey, string[]>;

export function parseFilters(
  params: Record<string, string | string[] | undefined>,
) {
  const filters: Filters = { gender: [], category: [], price: [] };
  for (const { key, options } of filterGroups) {
    const raw = params[key];
    const values = Array.isArray(raw) ? raw : [raw];
    for (const { value } of options) {
      if (values.includes(value)) filters[key].push(value);
    }
  }
  return filters;
}
