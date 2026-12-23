import { getRowCountry } from './sellers.js';

const describe = (raw) => ({
  price: raw.saved_params.ShopPrice ?? '—',
  'old price': raw.saved_params.ShopHPrice ?? '—',
  status: raw.data?.inactive ? 'inactive' : 'active',
});

export function findProductChanges({ id, before, after }) {
  const previousByCountry = new Map(before.map((raw) => [getRowCountry(raw), describe(raw)]));

  return after.flatMap((raw) => {
    const country = getRowCountry(raw);
    const previous = previousByCountry.get(country);
    if (!country || !previous) return [];

    return Object.entries(describe(raw))
      .filter(([field, value]) => String(value) !== String(previous[field]))
      .map(([field, value]) => ({ id, name: raw.article_name, country, field, from: previous[field], to: value }));
  });
}
