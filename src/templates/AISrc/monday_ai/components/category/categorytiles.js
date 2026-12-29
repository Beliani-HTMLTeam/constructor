import { Product } from '../Product.js';
import { ImageWithLink } from '../ImageWithLink.js';
import { Paragraph } from '../Paragraph.js';
import { Space } from '../Space.js';

export const render = ({
  products,
  tiles,
  showPrices,
  showNames,
  getPhrase,
  gapBetweenVertical = true,
  align = 'left',
  queries,
  insideContainer = true,
  color,
  id,
  imageSide,
  getCategoryLink,
  getCategoryTitle,
  country,
  tdClass = 'newsletterContainer',
  displayType = '2col',
  tileBgColor = '',
  tileTextColor,
}) => {
  let productsInnerHtml = '';

  const items = tiles || products;

  if (Array.isArray(items)) {
    productsInnerHtml += `
    <tr>
      <td style="color: ${color}" ${insideContainer ? `class="${tdClass}"` : ''}>
        <table cellspacing="0" cellpadding="0" border="0" width="100%">`;

    if (displayType === '4col' && tiles) {
      const gap = 5;
      const totalGaps = (items.length - 1) * gap;
      const colWidth = Math.floor((610 - totalGaps) / items.length);

      productsInnerHtml += `<tr>`;
      for (let c = 0; c < items.length; c++) {
        const item = items[c];
        const href = item.resolvedHref ?? (getCategoryLink ? getCategoryLink(item.href) : item.href);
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
      // Gap dimensions follow the container's desktop and mobile CSS rules.
      const gapClass = `col2imgGap ${tdClass || 'newsletterContainer'}`;
      const gapStyle = 'padding:0!important;line-height:0;font-size:0;mso-line-height-rule:exactly;';

      for (let i = 0; i < items.length; i += cols) {
        if (i > 0) {
          //productsInnerHtml += `<tr><td colspan="3" class="${gapClass}" style="${gapStyle}"></td></tr>`;
          productsInnerHtml += Space({ insideTr: true, className: 'newsletterBottom70px' });
        }
        productsInnerHtml += '<tr>';

        for (let c = 0; c < cols; c++) {
          const item = items[i + c];

          if (c > 0) {
            // Padding cannot collapse like an empty cell's width when both images request 50%.
            productsInnerHtml += `<td width="0" class="${tdClass || 'newsletterContainer'}" style="width:0;padding-right:0!important;padding-top:0!important;padding-bottom:0!important;line-height:0;font-size:0;mso-line-height-rule:exactly;"></td>`;
          }

          productsInnerHtml += `<td width="50%" style="width:50%;vertical-align:top;">`;

          if (item) {
            const href = item.resolvedHref ?? (getCategoryLink ? getCategoryLink(item.href) : item.href);
            const name = getCategoryTitle ? getCategoryTitle(item.name) : item.name;
            const nameOverride = item?.nameOverrides?.[country?.toLowerCase()] ?? name;

            productsInnerHtml += `<table width="100%" border="0" cellpadding="0" cellspacing="0">`;
            productsInnerHtml += ImageWithLink({
              src: typeof item.src === 'object' ? item.src.src : item.src,
              href,
              alt: nameOverride ?? '',
              insideTr: true,
              align: 'center',
            });
            productsInnerHtml += '</table>';
          }

          productsInnerHtml += '</td>';
        }

        productsInnerHtml += '</tr>';
      }
    } else if (tiles) {
      // 2-col tiles: image, title and CTA each get their own table row shared by both columns,
      // so the CTAs of a pair stay on one line when one title wraps to 2-3 lines (mobile).
      const cols = 2;
      const colClass = (c) => ((c + 1) % 2 !== 0 ? 'class="newsletterRight10px"' : 'class="newsletterLeft10px"');
      const gapRow = (className) =>
        `<tr><td colspan="${cols}" class="${className}" style="border:0;mso-border-alt:none;font-size:0;line-height:0;mso-line-height-rule:exactly;"></td></tr>`;

      for (let i = 0; i < items.length; i += cols) {
        const rowItems = Array.from({ length: cols }, (_, c) => items[i + c]).map((item) => {
          if (!item) return null;
          const href = item.resolvedHref ?? (getCategoryLink ? getCategoryLink(item.href) : item.href);
          const name = getCategoryTitle ? getCategoryTitle(item.name) : item.name;
          const nameOverride = item?.nameOverrides?.[country.toLowerCase()] !== undefined ? item.nameOverrides[country.toLowerCase()] : name;
          // titleClassOverrides: { nl: 'className' } - own title class for a country (styled in the campaign additionalCss)
          const titleClass = item?.titleClassOverrides?.[country.toLowerCase()] ?? 'newsletterAdditionalCategoryTitle';
          return { item, href, nameOverride, titleClass };
        });

        const cells = (renderCell, valign = 'top') =>
          '<tr>' +
          rowItems
            .map((entry, c) => `<td style="color: ${color}; width:50%;vertical-align:${valign};" width="50%" valign="${valign}" ${colClass(c)}>${entry ? renderCell(entry) : ''}</td>`)
            .join('') +
          '</tr>';

        // images
        productsInnerHtml += cells(({ item, href }) =>
          `<table width="100%" border="0" cellpadding="0" cellspacing="0">${ImageWithLink({ src: item.src, href, insideTr: true, align: 'center' })}</table>`
        );
        productsInnerHtml += gapRow('newsletterBottom10px');

        // titles (may wrap to several lines)
        productsInnerHtml += cells(({ href, nameOverride, titleClass }) => `
          <a class="${titleClass}" href="${href}" style="color: ${tileTextColor ?? color}; font-weight: 700;">
            ${nameOverride}
          </a>`);
        productsInnerHtml += gapRow('newsletterBottom5px');

        // CTAs, on one line for the whole row
        productsInnerHtml += cells(({ href }) => `
          <a class="newsletterAdditionalCategoryCta" href="${href}" style="color: ${tileTextColor ?? color}; font-weight: 700;">
            ${getPhrase('Shop now')}
          </a>`);
        productsInnerHtml += gapRow('newsletterBottom20px');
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
              const href = item.resolvedHref ?? (getCategoryLink ? getCategoryLink(item.href) : item.href);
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

              productsInnerHtml += Space({ insideTr: true, className: 'newsletterBottom10px' });

              productsInnerHtml += `
              <tr>
                <td align="left">
                  <a class="newsletterAdditionalCategoryTitle" href="${href}" style="color: ${tileTextColor ?? color}; font-weight: 700;">
                    ${nameOverride}
                  </a>
                </td>
              </tr>
              ${Space({ insideTr: true, className: 'newsletterBottom5px'})}
              <tr>
                <td align="left">
                  <a class="newsletterAdditionalCategoryCta" href="${href}" style="color: ${tileTextColor ?? color}; font-weight: 700;">
                    ${getPhrase('Shop now')}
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
        productsInnerHtml += Space({ insideTr: true, className: 'newsletterBottom20px'})
      }
    }

    productsInnerHtml += `</table></td></tr>`;
  }

  return productsInnerHtml;
};
