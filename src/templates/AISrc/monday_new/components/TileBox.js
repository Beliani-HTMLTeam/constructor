import { Space } from './Space.js';
import { Paragraph } from './Paragraph.js';
import { CTA } from './CTA.js';
import { ImageWithLink } from './ImageWithLink.js';

const toSpace = (value) =>
  typeof value === 'string' ? { top: value, bottom: value } : { top: value?.top, bottom: value?.bottom };

const spaceRow = (className) => (className ? Space({ insideTr: true, className }) : '');

export const TitleBox = ({ category, title, href, ctaText, type, theme }) => {
  const image = title.image ?? {};
  const box = title.box ?? {};
  const mode = image.mode ?? 'background';

  const imageSpace = toSpace(image.space);
  const boxSpace = toSpace(box.space ?? 'newsletterBottom35px');
  const boxBg = box.bg ?? theme.cozyBrown[100];
  const boxColor = box.color ?? theme.white;
  const fallbackBg = image.fallbackBg ?? category.background ?? theme.white;
  const width = image.width ?? 600;

  const boxHtml = `
    <tr>
      <td class="${box.outerTdClass ?? ''}" bgcolor="${boxBg}" style="background: ${boxBg};">
        <table cellspacing="0" cellpadding="0" border="0" width="100%" bgcolor="${boxBg}">
          ${spaceRow(boxSpace.top)}
          <tr>
            <td class="${box.tdClass ?? 'newsletterContainer'}">
              ${Paragraph({
                text: category.name,
                color: boxColor,
                background: boxBg,
                align: title.align ?? 'center',
                insideTable: true,
                tableContainer: false,
                spanStyle: `color: ${boxColor};${title.style ?? ''}`,
                className: title.className ?? 'categoryTitle',
              })}
            </td>
          </tr>
          ${
            box.link !== false
              ? `
            ${spaceRow(box.gap ?? 'newsletterBottom15px')}
            ${CTA({
              variant: 'underline',
              color: box.link?.color ?? boxColor,
              href,
              text: ctaText,
              insideTr: true,
              tdClass: box.tdClass ?? 'newsletterContainer',
              type,
              align: 'center',
              theme,
              transform: 'none',
            })}`
              : ''
          }
          ${spaceRow(boxSpace.bottom)}
        </table>
      </td>
    </tr>`;

  const sectionBg = category.background ?? theme.white;
  const wrap = (rows) =>
    title.tdClass
      ? `
    <tr>
      <td class="${title.tdClass}" bgcolor="${sectionBg}" style="background-color: ${sectionBg};">
        <table cellspacing="0" cellpadding="0" border="0" width="100%">
          ${rows}
        </table>
      </td>
    </tr>`
      : rows;

  if (mode === 'slices') {
    const topSrc = image.top ?? image.src;
    const bottomSrc = image.bottom ?? image.src;

    const strip = (src) =>
      src
        ? ImageWithLink({
            href,
            src,
            insideTr: true,
            tdClass: image.tdClass ?? '',
            background: fallbackBg,
            type,
            block: true,
          })
        : '';

    return `
      ${spaceRow(title.spaceBefore)}
      ${wrap(`
        ${strip(topSrc)}
        ${spaceRow(imageSpace.top)}
        ${boxHtml}
        ${spaceRow(imageSpace.bottom)}
        ${strip(bottomSrc)}
      `)}
      ${spaceRow(title.spaceAfter)}`;
  }

  const src = image.src;

  return `
    ${spaceRow(title.spaceBefore)}
    ${wrap(`
    <tr>
      <td class="${image.tdClass ?? 'newsletterContainer30px'}"
          background="${src}" bgcolor="${fallbackBg}"
          style="background-color: ${fallbackBg}; background-image: url('${src}'); background-repeat: ${image.repeat ?? 'repeat'}; background-position: center top; background-size: ${image.size ?? '100% auto'};">
        <!--[if gte mso 9]>
        <v:rect xmlns:v="urn:schemas-microsoft-com:vml" fill="true" stroke="false" style="width:${width}px;">
          <v:fill type="tile" src="${src}" color="${fallbackBg}" />
          <v:textbox inset="0,0,0,0" style="mso-fit-shape-to-text:true">
        <![endif]-->
        <table cellspacing="0" cellpadding="0" border="0" width="100%">
          ${spaceRow(imageSpace.top)}
          ${boxHtml}
          ${spaceRow(imageSpace.bottom)}
        </table>
        <!--[if gte mso 9]></v:textbox></v:rect><![endif]-->
      </td>
    </tr>
    `)}
    ${spaceRow(title.spaceAfter)}`;
};