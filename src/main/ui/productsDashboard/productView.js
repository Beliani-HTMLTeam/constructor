import { priceFormats } from '@/helpers/priceFormats.js';

export const getMarket = (row, country) => row.markets.find((market) => market.country === country);

export const formatPrice = (price, country) => priceFormats[country === 'CH' ? 'CHDE' : country](price);

export function getDiscount(market) {
  const price = Number(market?.price);
  const oldPrice = Number(market?.oldPrice);
  return price > 0 && oldPrice > price ? Math.round((1 - price / oldPrice) * 100) : 0;
}

export const isProblem = (row) =>
  row.status === 'inactive' || row.status === 'missing' || row.missingMarkets.length > 0;

// Prologistics old prices are left out for PL in the extension, so "full price" says nothing there
const hasFullPrice = (row, country) => {
  const market = getMarket(row, country);
  return Boolean(market) && country !== 'PL' && getDiscount(market) === 0;
};

export const FILTERS = [
  { key: 'all', label: 'All', matches: () => true },
  { key: 'problems', label: 'Problems', matches: isProblem },
  { key: 'discounted', label: 'Discounted', matches: (row, country) => getDiscount(getMarket(row, country)) > 0 },
  { key: 'full-price', label: 'Full price', matches: hasFullPrice },
  { key: 'idle', label: 'Not fetched', matches: (row) => row.status === 'idle' },
];

const SORT_VALUES = {
  name: (row) => row.name,
  price: (row, country) => Number(getMarket(row, country)?.price ?? 0),
  discount: (row, country) => getDiscount(getMarket(row, country)),
  markets: (row) => row.markets.filter((market) => !market.inactive).length,
};

export function sortRows(rows, { key, descending }, country) {
  if (!key) return rows;

  const valueOf = SORT_VALUES[key];
  const direction = descending ? -1 : 1;

  return [...rows].sort((a, b) => {
    const [first, second] = [valueOf(a, country), valueOf(b, country)];
    return direction * (typeof first === 'string' ? first.localeCompare(second) : first - second);
  });
}

// several names or IDs can be pasted at once
export function matchesSearch(row, search) {
  const terms = search.toLowerCase().split(/[\s,;]+/).filter(Boolean);
  const name = row.name.toLowerCase();
  return terms.length === 0 || terms.some((term) => name.includes(term) || row.id.includes(term));
}
