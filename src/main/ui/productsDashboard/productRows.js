import { getRowCountry } from '@/main/products/sellers.js';

function groupByMaster(rawProducts) {
  const products = new Map();

  for (const raw of rawProducts) {
    const country = getRowCountry(raw);
    if (!country) continue;

    const id = String(raw.saved_params.master_sa || raw.id);
    if (!products.has(id)) products.set(id, { id, name: '', markets: new Map() });

    const product = products.get(id);
    const market = product.markets.get(country);

    product.name ||= raw.article_name ?? '';

    // the renderer uses the first row of a market, a later duplicate only decides if the market is active
    if (market) {
      market.inactive = market.inactive && raw.data?.inactive;
      continue;
    }

    product.markets.set(country, {
      country,
      price: raw.saved_params.ShopPrice,
      oldPrice: raw.saved_params.ShopHPrice,
      inactive: raw.data?.inactive,
    });
  }

  return [...products.values()].map((product) => ({ ...product, markets: [...product.markets.values()] }));
}

function marketsStatus(markets) {
  if (markets.some((market) => market.inactive === true)) return 'inactive';
  if (markets.some((market) => market.inactive === undefined)) return 'unknown';
  return 'active';
}

const rowWithoutData = (id, status) => ({ id, name: '', markets: [], missingMarkets: [], status });

export function buildProductRows(rawProducts, { usedIds = [], pictures = new Map(), isUnknown = () => true } = {}) {
  const products = groupByMaster(rawProducts);
  const allCountries = [...new Set(products.flatMap(({ markets }) => markets.map(({ country }) => country)))];
  const idsWithData = new Set(products.map(({ id }) => id));

  const rowsWithoutData = usedIds
    .filter((id) => !idsWithData.has(id))
    .map((id) => rowWithoutData(id, isUnknown(id) ? 'missing' : 'idle'));

  const rows = products.map((product) => {
    const countries = new Set(product.markets.map(({ country }) => country));

    return {
      ...product,
      missingMarkets: allCountries.filter((country) => !countries.has(country)),
      status: marketsStatus(product.markets),
    };
  });

  return [...rowsWithoutData, ...rows].map((row) => ({ ...row, picture: pictures.get(row.id) }));
}
