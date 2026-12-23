import { getRenderProducts } from '@/main/products/campaignProducts.js';
import { getState } from '@/main/state/appState.js';

const NOT_FOUND_ID = /\[id: (\d+)\]/gi;

function mapPathsToIds() {
  const shop = getState('shop');
  const { language } = shop.languages.find((item) => item.language.slug === getState('country'));
  const paths = new Map();

  for (const product of getRenderProducts(getState('selectedCampaign'))) {
    const alias = product.href?.hrefs?.[language.title]?.value;
    if (product.country !== shop.slug.toLowerCase() || !alias) continue;
    paths.set(new URL(`${shop.origin}${alias}.html`).pathname, String(product.main_id));
  }

  return paths;
}

function collectIds(element, idByPath) {
  const links = [...element.querySelectorAll('a[href]')];
  if (element.matches('a[href]')) links.push(element);

  const linked = links.map(({ pathname }) => idByPath.get(pathname)).filter(Boolean);
  const notFound = [...element.textContent.matchAll(NOT_FOUND_ID)].map(([, id]) => id);
  return new Set([...linked, ...notFound]);
}

// goes up from the clicked element to the first one that holds a product; null when it holds several
export function findClickedProductId(target) {
  const idByPath = mapPathsToIds();

  for (let element = target; element; element = element.parentElement) {
    const ids = collectIds(element, idByPath);
    if (ids.size > 0) return ids.size === 1 ? [...ids][0] : null;
  }
  return null;
}
