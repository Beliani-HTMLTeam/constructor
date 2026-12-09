import { Product } from '../Product.js';
import { Space } from '../Space.js';

export const render = ({
  products,
  showPrices,
  showNames,
  prodSettings = {},
  gapBetweenVertical = true,
  gapBetweenHorizontal = true,
  country,
  align = 'left',
  queries,
  insideContainer = true,
  color,
  id,
  imageSide,
  theme = {},
  tdClass = 'newsletterContainer',
}) => {
  let productsInnerHtml = '';

  const filterProductByCategory = (productsData, country) => {
    if (!Array.isArray(productsData)) return productsData;

    const isVisible = (product) => {
      if (Array.isArray(product.exclude) && product.exclude.includes(country)) return false;

      if (Array.isArray(product.visibility) && !product.visibility.includes(country))
        return product.visibility.includes(country);

      return true;
    };

    if (Array.isArray(productsData[0])) {
      return productsData
        .map((row) => row.filter(isVisible))
        .filter((row) => row.length > 0);
    }

    return productsData.filter(isVisible);
  };

  if (Array.isArray(products)) {
    const cols = 2;
    const productBackground = prodSettings.background ?? '';
    productsInnerHtml += `
    <tr>
      <td${productBackground ? ` bgcolor="${productBackground}"` : ''} style="color:${color};border:0;mso-border-alt:none;${productBackground ? `background-color:${productBackground};` : ''}" ${insideContainer ? `class="${prodSettings.tdClass ?? tdClass}"` : ''}>
        <table role="presentation" cellspacing="0" cellpadding="0" border="0" width="100%"${productBackground ? ` bgcolor="${productBackground}"` : ''} style="border:0;mso-border-alt:none;border-collapse:collapse;border-spacing:0;mso-table-lspace:0pt;mso-table-rspace:0pt;${productBackground ? `background-color:${productBackground};` : ''}">`;
    
    if (prodSettings.spaceBefore)
      productsInnerHtml += Space({ insideTr: true, className: prodSettings.spaceBefore, bg: productBackground })

    let filteredProducts = filterProductByCategory(products, country)

    for (let i = 0; i < filteredProducts.length; i += cols) {
      productsInnerHtml += '<tr>';

      const rowHasHighPrice = filteredProducts.slice(i, i + cols).some((p) => Boolean(p?.highPrice));

      for (let c = 0; c < cols; c++) {
        let product = filteredProducts[i + c];

        if (product !== undefined) {
          product.settings = prodSettings ?? {};
          product.reserveHighPrice = rowHasHighPrice;
        }

        // The gap between the two tiles is drawn by two empty cells in the outer background,
        // so each tile cell can carry the tile background itself. Cells in one row are always
        // drawn at the same height, so both tiles end at the same line even when one has
        // an extra line (e.g. the old price).
        if (c > 0 && gapBetweenHorizontal) {
          // prettier-ignore
          productsInnerHtml += `<td${productBackground ? ` bgcolor="${productBackground}"` : ''} class="newsletterRight10px" style="font-size:0;line-height:0;border:0;mso-border-alt:none;${productBackground ? `background-color:${productBackground};` : ''}">&nbsp;</td><td${productBackground ? ` bgcolor="${productBackground}"` : ''} class="newsletterLeft10px" style="font-size:0;line-height:0;border:0;mso-border-alt:none;${productBackground ? `background-color:${productBackground};` : ''}">&nbsp;</td>`;
        }

        const cellBackground = product ? (prodSettings.insideColor ?? productBackground) : productBackground;

        // prettier-ignore
        productsInnerHtml += `<td${cellBackground ? ` bgcolor="${cellBackground}"` : ''} style="color:${color};width:50%;vertical-align:top;border:0;mso-border-alt:none;${cellBackground ? `background-color:${cellBackground};` : ''}" width="50%">`;

        if (product) {
          productsInnerHtml += Product(product, showPrices, showNames, color, theme, align, gapBetweenVertical)
        }

        productsInnerHtml += '</td>';
      }

      productsInnerHtml += '</tr>';

      if (prodSettings?.outsideSpace && i + cols < filteredProducts.length)
        productsInnerHtml += Space({ insideTr: true, className: prodSettings.outsideSpace })
    }

    productsInnerHtml += '</table></td></tr>';

  }

  return productsInnerHtml;
};
