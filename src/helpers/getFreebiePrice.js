// Prices arrive already formatted, so a missing one can look like ' €' or '0,00 €' - look for a non-zero digit.
const hasPrice = (price) => /[1-9]/.test(String(price ?? ''));

// Crossed-out price of a freebie: the low (current) price, or the high price when there is no low one.
export function getFreebiePrice(product) {
  return hasPrice(product.lowPrice) ? product.lowPrice : product.highPrice || product.lowPrice || '';
}
