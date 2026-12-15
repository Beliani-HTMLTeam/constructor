import { Space } from '../../Space.js';
import { resolveFreebieTitle } from './title.js';

const tableStyle = 'border:0;border-collapse:collapse;border-spacing:0;mso-table-lspace:0pt;mso-table-rspace:0pt;';

const flattenFreebies = (freebies, products) => {
  const configured = Array.isArray(freebies?.rows) ? freebies.rows : Array.isArray(freebies) ? freebies : [];
  const items = configured.flat().filter(Boolean);
  return items.length ? items : (products ?? []).filter(Boolean);
};

const renderSingleFreebie = ({ product, index, isLast, queries, settings, joinNameTeaser, categoryHref, classes, textColor, lineColor, theme, freeText, disableHighPrice }) => {
  const href = product.href ?? categoryHref ?? '#';
  const src = typeof product.src === 'object' && product.src !== null ? product.src.src : product.src;
  const { title, size } = resolveFreebieTitle({ product, index, queries, settings, joinNameTeaser });
  const sizeHtml = size ? `<br><span class="${classes.size}" style="color:${textColor};">${size}</span>` : '';

  const oldPrice = disableHighPrice ? '' : (product.lowPrice ?? product.highPrice ?? '');
  const lowColor = settings.lowPriceColor ?? theme.primary ?? textColor;
  const highColor = settings.highPriceColor ?? textColor;

  const lineStyle = lineColor && !isLast ? ` style="border-bottom: 1px solid ${lineColor};"` : '';

  return `
        <tr>
          <td width="96" valign="middle" align="center" class="${isLast ? 'dealListImageTdLast' : 'dealListImageTd'}"${lineStyle}>
            <a href="${href}" target="_blank">
              <img src="${src}" alt="${product.name || ''}" width="96" height="96" class="dealListImage" />
            </a>
          </td>

          <td valign="middle" align="left" class="${isLast ? 'dealListTitleTdLast' : 'dealListTitleTd'}"${lineStyle}>
            <a href="${href}" target="_blank" style="text-decoration: none; color: ${textColor};">
              <span class="${classes.name}" style="color: ${textColor};">${title}${sizeHtml}</span>
            </a>

            <!--[if !mso]><!-->
            <div class="dealListPriceMobile">
              ${oldPrice ? `<span class="${classes.oldPriceMobile}" style="color: ${highColor};">${oldPrice}</span>` : ''}
              <span class="${classes.freeMobile}" style="color: ${lowColor};">${freeText}</span>
            </div>
            <!--<![endif]-->
          </td>

          <td valign="middle" align="right" nowrap class="${isLast ? 'dealListPriceTdLast' : 'dealListPriceTd'}"${lineStyle}>
            ${oldPrice ? `<div class="${classes.oldPrice}" style="color: ${highColor};">${oldPrice}</div>` : ''}
            <div class="${classes.free}" style="color: ${lowColor};">${freeText}</div>
          </td>
        </tr>
  `;
};

export const renderFreebieList = ({
  queries = {},
  freebies,
  products,
  heading = '',
  freeText = 'FREE',
  categoryHref,
  theme = {},
  disableHighPrice = false,
  prodSettings = {},
  joinNameTeaser = false,
  tdClass = 'newsletterContainer',
}) => {
  const items = flattenFreebies(freebies, products);
  if (!items.length) return '';

  const background = prodSettings.background ?? theme.dealBg ?? theme.primary ?? '#ffffff';
  const textColor = prodSettings.color ?? theme.black ?? '#000000';
  const titleColor = prodSettings.titleColor ?? textColor;
  const lineColor = prodSettings.lineColor ?? '#eeeeee';
  const classes = {
    title: prodSettings.titleClass ?? 'dealListTitle',
    name: prodSettings.nameClass ?? 'dealListName',
    size: prodSettings.sizeClass ?? 'dealListSize',
    oldPrice: prodSettings.oldPriceClass ?? 'dealListOldPrice',
    free: prodSettings.freeClass ?? 'dealListFree',
    oldPriceMobile: prodSettings.oldPriceMobileClass ?? 'dealListOldPriceMobile',
    freeMobile: prodSettings.freeMobileClass ?? 'dealListFreeMobile',
  };

  const itemsHtml = items
    .map((product, index) =>
      renderSingleFreebie({
        product,
        index,
        isLast: index === items.length - 1,
        queries,
        settings: { ...prodSettings, ...product.settings },
        joinNameTeaser,
        categoryHref,
        classes,
        textColor,
        lineColor: Array.isArray(lineColor) ? lineColor[index] : lineColor,
        theme,
        freeText,
        disableHighPrice,
      })
    )
    .join('');

  const headingHtml = heading
    ? `
          <tr>
            <td colspan="3" align="left" style="${prodSettings.titleSpaceAfter ? '' : 'padding-bottom:13px;'}">
              <span class="${classes.title}" style="color:${titleColor};">${heading}</span>
            </td>
          </tr>
          ${prodSettings.titleSpaceAfter ? Space({ insideTr: true, className: prodSettings.titleSpaceAfter }) : ''}
      `
    : '';

  return `
    ${prodSettings.spaceBefore ? Space({ insideTr: true, className: prodSettings.spaceBefore, bg: background }) : ''}
    <tr>
      <td class="${tdClass}" bgcolor="${background}" style="background-color:${background};">
        <table role="presentation" cellspacing="0" cellpadding="0" border="0" width="100%" style="${tableStyle}width:100%;">
          ${headingHtml}
          ${itemsHtml}
        </table>
      </td>
    </tr>
    ${prodSettings.spaceAfter ? Space({ insideTr: true, className: prodSettings.spaceAfter, bg: background }) : ''}
  `;
};
