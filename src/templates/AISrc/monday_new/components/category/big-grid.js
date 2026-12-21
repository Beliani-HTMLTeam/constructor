import { Product } from '../Product.js';
import { Space } from '../Space.js';

const isVisible = (product, country) => {
  if (!product) return false;
  if (Array.isArray(product.exclude) && product.exclude.includes(country)) return false;
  if (Array.isArray(product.visibility) && !product.visibility.includes(country)) return false;
  return true;
};

export const render = ({
  products,
  showPrices,
  showNames,
  prodSettings = {},
  gapBetweenVertical = true,
  gapBetweenHorizontal = true,
  align = 'left',
  insideContainer = true,
  color,
  theme = {},
  tdClass = 'newsletterContainer',
  categoryHref,
  country,
}) => {
  if (!Array.isArray(products) || products.length === 0) return '';

  const visibleProducts = products.filter((p) => isVisible(p, country));
  if (visibleProducts.length === 0) return '';

  const { big: bigOverrides = {}, ...baseSettings } = prodSettings;
  const bigSettings = { ...baseSettings, ...bigOverrides };
  const bigAlign = bigOverrides.align ?? 'center';

  const bg = baseSettings.background ?? '';
  const bgAttr = bg ? ` bgcolor="${bg}"` : '';
  const bgStyle = bg ? `background-color:${bg};` : '';

  const renderProduct = (product, settings, productAlign, reserveHighPrice) => {
    product.settings = settings;
    product.reserveHighPrice = reserveHighPrice;
    const withLink = product.useCategoryLink && categoryHref ? { ...product, categoryLink: categoryHref } : product;
    return Product(
      withLink,
      showPrices,
      showNames,
      color,
      theme,
      productAlign,
      gapBetweenVertical,
      product.useCategoryLink
    );
  };

  let html = `
    <tr>
      <td${bgAttr} style="color:${color};${bgStyle}" ${insideContainer ? `class="${baseSettings.tdClass ?? tdClass}"` : ''}>
        <table role="presentation" cellspacing="0" cellpadding="0" border="0" width="100%"${bgAttr} style="border-collapse:collapse;${bgStyle}">`;

  if (baseSettings.spaceBefore) html += Space({ insideTr: true, className: baseSettings.spaceBefore, bg });

  let i = 0;
  let isBigRow = true;

  while (i < visibleProducts.length) {
    if (isBigRow) {
      html += `<tr><td colspan="2"${bgAttr} style="vertical-align:top;${bgStyle}">${renderProduct(visibleProducts[i], bigSettings, bigAlign, false)}</td></tr>`;
      i += 1;
    } else {
      const row = visibleProducts.slice(i, i + 2);
      const rowHasHighPrice = row.some((p) => Boolean(p?.highPrice));

      html += '<tr>';
      for (let c = 0; c < 2; c++) {
        const gapClass = gapBetweenHorizontal
          ? `class="${c === 0 ? 'newsletterRight10px' : 'newsletterLeft10px'}"`
          : '';
        const product = row[c];
        html += `<td${bgAttr} style="width:50%;vertical-align:top;${bgStyle}" width="50%" ${gapClass}>${product ? renderProduct(product, baseSettings, align, rowHasHighPrice) : ''}</td>`;
      }
      html += '</tr>';
      i += 2;
    }

    if (baseSettings.outsideSpace && i < visibleProducts.length)
      html += Space({ insideTr: true, className: baseSettings.outsideSpace, bg });

    isBigRow = !isBigRow;
  }

  html += '</table></td></tr>';
  return html;
};
