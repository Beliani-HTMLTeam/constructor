import { Space } from '../Space.js';

const ROW_WIDTH = 650;

const resolveSrc = (src) => (src && typeof src === 'object' ? src.src : src) ?? '';

const pct = (value, total) => `${+((value / total) * 100).toFixed(3)}%`;

const imageLink = ({ href, src, alt = '', width }) =>
  `<a href="${href || '#'}" target="_blank" style="display: block; line-height: 0; text-decoration: none;"><img src="${resolveSrc(src)}" alt="${alt}" width="${width}" style="display: block; width: 100%; max-width: ${width}px; height: auto; border: 0;" loading="lazy"></a>`;

const tableOpen = (background) =>
  `<table role="presentation" cellspacing="0" cellpadding="0" border="0" width="100%" style="width: 100%; border-collapse: collapse; mso-table-lspace: 0pt; mso-table-rspace: 0pt; background-color: ${background};" bgcolor="${background}">`;

export const render = ({ products, categoryHref, category = {} }) => {
  const blocks = Array.isArray(category.blocks) ? category.blocks : [];
  const tiles = Array.isArray(products) ? products : [];
  if (!blocks.length) return '';

  const background = category.background ?? '#ffffff';
  const fallbackHref = categoryHref || '#';
  const productHref = (id) =>
    tiles.find((product) => [product?.main_id, product?.id].map(String).includes(String(id)))?.href;

  let cursor = 0;

  const html = blocks
    .map((block, blockIndex) => {
      const photo = block.photo ?? {};
      const photoWidth = Number(photo.width ?? 310);
      const mosaicWidth = ROW_WIDTH - photoWidth;
      const side = block.side ?? (blockIndex % 2 === 0 ? 'left' : 'right');

      const rows = (Array.isArray(block.rows) ? block.rows : [])
        .map((widths) => {
          const rowTotal = widths.reduce((sum, width) => sum + Number(width), 0);

          const cells = widths
            .map((width) => {
              const product = tiles[cursor++];
              if (!product) return `<td width="${width}" style="width: ${pct(width, rowTotal)}; padding: 0;"></td>`;

              return `<td width="${width}" valign="top" style="width: ${pct(width, rowTotal)}; padding: 0; vertical-align: top; font-size: 0; line-height: 0;">${imageLink(
                {
                  href: product.href || fallbackHref,
                  src: product.src,
                  alt: product.name ?? '',
                  width,
                }
              )}</td>`;
            })
            .join('');

          return `<tr><td style="padding: 0;">${tableOpen(background)}<tr>${cells}</tr></table></td></tr>`;
        })
        .join('');

      const photoCell = `<td width="${photoWidth}" valign="top" style="width: ${pct(photoWidth, ROW_WIDTH)}; padding: 0; vertical-align: top; font-size: 0; line-height: 0;">${imageLink(
        {
          href: (photo.productId && productHref(photo.productId)) || fallbackHref,
          src: photo.src,
          width: photoWidth,
        }
      )}</td>`;

      const mosaicCell = `<td width="${mosaicWidth}" valign="top" style="width: ${pct(mosaicWidth, ROW_WIDTH)}; padding: 0; vertical-align: top;">${tableOpen(background)}${rows}</table></td>`;

      const gap = blockIndex > 0 && category.blockGap ? Space({ insideTr: true, className: category.blockGap }) : '';

      return `${gap}<tr><td style="padding: 0;">${tableOpen(background)}<tr>${side === 'left' ? photoCell + mosaicCell : mosaicCell + photoCell}</tr></table></td></tr>`;
    })
    .join('');

  return `
  <tr>
    <td style="padding: 0;">
      ${tableOpen(background)}
        ${html}
      </table>
    </td>
  </tr>`;
};
