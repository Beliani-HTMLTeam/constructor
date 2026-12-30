import { Product } from '../Product.js';
import { ImageWithLink } from '../ImageWithLink.js';
import { Paragraph } from '../Paragraph.js';
import { Space } from '../Space.js';
import { toast } from 'sonner';

const getTileHref = (item, getCategoryLink) => {
  if (item.resolvedHref) return item.resolvedHref;

  if (!item.href) {
    const message = `Tile "${item.name}" has no link (href is empty).`;
    toast.error(message, { id: message });
    return '';
  }

  return getCategoryLink ? getCategoryLink(item.href) : item.href;
};

export const render = ({
  products,
  tiles,
  showPrices,
  showNames,
  gapBetweenVertical = true,
  align = 'left',
  queries,
  insideContainer = true,
  color,
  background = '',
  id,
  imageSide,
  getCategoryLink,
  getCategoryTitle,
  country,
  tdClass = 'newsletterContainer',
  displayType = '2col',
  tileBgColor = '',
  tileTextColor,
  tileSettings = {},
}) => {
  let productsInnerHtml = '';

  const items = tiles || products;

  if (Array.isArray(items)) {
    productsInnerHtml += `
    <tr>
      <td style="color: ${color}" ${insideContainer ? `class="${tdClass}"` : ''}>
        <table cellspacing="0" cellpadding="0" border="0" width="100%" ${background ? `bgcolor="${background}"` : ''} style="border-collapse:collapse;border-spacing:0;">`;

    if (displayType === '4col' && tiles) {
      const gap = 5;
      const totalGaps = (items.length - 1) * gap;
      const colWidth = Math.floor((610 - totalGaps) / items.length);

      productsInnerHtml += `<tr>`;
      for (let c = 0; c < items.length; c++) {
        const item = items[c];
        const href = getTileHref(item, getCategoryLink);
        const name = getCategoryTitle ? getCategoryTitle(item.name) : item.name;
        const nameOverride = item?.nameOverrides?.[country.toLowerCase()] !== undefined ? item.nameOverrides[country.toLowerCase()] : name;

        if (c > 0 && gap > 0) {
          productsInnerHtml += `<td width="${gap}" class="col4tileGap" style="width:${gap}px;line-height:1px;font-size:1px;">&nbsp;</td>`;
        }

        productsInnerHtml += `<td width="${colWidth}" class="col4tile" style="width:${colWidth}px;vertical-align:top;">
          <table width="100%" border="0" cellpadding="0" cellspacing="0">`;

          productsInnerHtml += ImageWithLink({
            src: typeof item.src === 'object' ? item.src.src : item.src,
            href,
            alt: nameOverride ?? '',
            insideTr: true,
            align: 'center',
            width: colWidth,
            height: colWidth,
          });

        productsInnerHtml += `</table>
        </td>`;
      }
      productsInnerHtml += `</tr>`;
    } else if (displayType === '2col-img' && tiles) {
      const cols = 2;

      for (let i = 0; i < items.length; i += cols) {
        if (i > 0) {
          productsInnerHtml += `<tr><td colspan="2" class="${tileSettings?.bottomTileSpace ?? 'newsletterBottom70px'}" style="font-size:0;line-height:0;mso-line-height-rule:exactly;"></td></tr>`;
        }
        productsInnerHtml += '<tr>';

        for (let c = 0; c < cols; c++) {
          const item = items[i + c];

          const gapPaddingClass = c === 0 ? 'newsletterRight10px' : 'newsletterLeft10px';
          productsInnerHtml += `<td width="50%" class="${gapPaddingClass}" ${background ? `bgcolor="${background}"` : ''} style="${background ? `background-color:${background};` : ''}width:50%;vertical-align:top;font-size:0;line-height:0;">`;

          if (item) {
            const href = getTileHref(item, getCategoryLink);
            const name = getCategoryTitle ? getCategoryTitle(item.name) : item.name;
            const nameOverride = item?.nameOverrides?.[country?.toLowerCase()] ?? name;

            productsInnerHtml += `<table width="100%" border="0" cellpadding="0" cellspacing="0" style="border-collapse:collapse;border-spacing:0;">`;
            productsInnerHtml += ImageWithLink({
              src: typeof item.src === 'object' ? item.src.src : item.src,
              href,
              alt: nameOverride ?? '',
              insideTr: true,
              align: 'center',
              background,
              block: true,
            });
            productsInnerHtml += '</table>';
          }

          productsInnerHtml += '</td>';
        }

        productsInnerHtml += '</tr>';
      }
    } else {
      const cols = 2;

      for (let i = 0; i < items.length; i += cols) {
        productsInnerHtml += '<tr>';

        for (let c = 0; c < cols; c++) {
          const item = items[i + c];
          const colClass = (c + 1) % 2 !== 0 ? 'class="newsletterRight10px"' : 'class="newsletterLeft10px"';

          // prettier-ignore
          productsInnerHtml += `<td style="color: ${color}; width:50%;vertical-align:top;" width="50%" ${colClass}>`;

          if (item) {
            if (tiles) {
              const href = getTileHref(item, getCategoryLink);
              const name = getCategoryTitle ? getCategoryTitle(item.name) : item.name;
              const countryCode = queries?.country?.toLowerCase() ?? '';
              let nameOverride = item?.nameOverrides?.[country.toLowerCase()] !== undefined ? item.nameOverrides[country.toLowerCase()] : name;

              productsInnerHtml += `<table width="100%" border="0" cellpadding="0" cellspacing="0">`;

              productsInnerHtml += ImageWithLink({
                src: item.src,
                href: href,
                insideTr: true,
                align: 'center',
              });

              productsInnerHtml += Space({ insideTr: true, className: 'newsletterBottom35px' });

              productsInnerHtml += `
              <tr>
                <td align="center" style="text-align: center;">
                  <a class="newsletterAdditionalCategoryTitle" href="${href}" style="color: ${color}; text-decoration: underline;">
                    ${nameOverride}
                  </a>
                </td>
              </tr>
              `;

              productsInnerHtml += `</table>`;
            } else {
              productsInnerHtml += Product(item, showPrices, showNames, color, align, gapBetweenVertical);
            }
          }

          productsInnerHtml += '</td>';
        }

        productsInnerHtml += '</tr>';
      }
    }

    productsInnerHtml += `</table></td></tr>`;
  }

  return productsInnerHtml;
};
