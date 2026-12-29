import { getState } from '@/main/state/appState';
import { priceFormats } from '@/helpers/priceFormats.js';

export function parsePrice(product, options) {
  const shop = getState('shop');

  return {
    ...product,
    lowPrice: product.lowPrice != null ? priceFormats[shop.slug](product.lowPrice, options) : '',
    highPrice:
      product.highPrice !== null
        ? priceFormats[shop.slug](
            product.country === 'pl' ? Math.ceil(product.highPrice).toString() : product.highPrice,
            options
          )
        : '',
  };
}
