import { Paragraph } from '../../Paragraph.js';
import { CTA } from '../../CTA.js';
import { Space } from '../../Space.js';
import { applyTextCase } from '../../../helpers/applyTextCase.js';

export const renderOfferSection = ({
  queries,
  renderType = 'newsletter',
  links,
  getPhrase,
  offerTexts,
  ctaSrc = null,
  theme = {},
  combineOfferParts = false,
  prodSettings = {},
  offerSettings = {},
  displayType = '',
  tdClass = 'newsletterContainer'
}) => {
  console.log(theme, 'theme in renderOfferSection');
  const t = getPhrase || ((s) => s);
  const offerItems = Array.isArray(queries?.offer) ? queries.offer : [];
  const missingTranslation = 'TRANSLATION NOT FOUND';

  const resolveOfferText = (preferred, fallbackIndex) => {
    const value = preferred ?? offerItems[fallbackIndex] ?? queries?.offer?.[fallbackIndex];

    if (value == null || value === '') {
      return missingTranslation;
    }

    return value;
  };

  const titleFromSheet = prodSettings?.titleFromSheet ?? false;
  const showLabel = offerSettings?.showLabel ?? true;
  const offerTitle = !showLabel
    ? ''
    : titleFromSheet
      ? resolveOfferText(offerTexts?.[0], 0)
      : getPhrase('Gift with purchase');

  let offset = titleFromSheet ? 0 : 1;

  let offerPart1 = resolveOfferText(offerTexts?.[1 - offset], 1 - offset);
  let offerPart2 = resolveOfferText(offerTexts?.[2 - offset], 2 - offset);

  let offerSubtitle = queries?.offer_subtitle?.[0] ?? missingTranslation;

  const offerDate = applyTextCase(queries?.offer_date?.[0] ?? offerItems[4] ?? '', offerSettings?.dateCase);
  const translatedGetCode = t('Get code') || missingTranslation;
  const codeRow = queries?.offer_code?.[0] ?? offerItems[3] ?? '';

  let codeText = '';

  const getCodeBtnText =
    renderType === 'newsletter'
      ? translatedGetCode
      : codeRow
        ? codeRow.split(':')[1].length > 0
          ? codeRow.split(':')[0].toUpperCase() + ':' + codeRow.split(':')[1]
          : `MISSING CODE`
        : `MISSING CODE`;

  if (combineOfferParts) {
    offerPart2 = `${offerPart2} ${resolveOfferText(offerTexts?.[3], 3)}`;
    if (getCodeBtnText !== 'MISSING CODE')
      codeText = codeRow.split(':')[1].trim();
    else
      codeText = 'xxx';
  } else {
    codeText = resolveOfferText(offerTexts?.[3], 3);
  }

  if (displayType === 'offerWithSubtitle') {
    offerPart1 = resolveOfferText(offerTexts?.[0], 0);
    offerPart2 = resolveOfferText(offerTexts?.[1], 1);
  }

  if (codeRow.length > 0 && getCodeBtnText !== 'MISSING CODE')
    codeText = codeRow.split(':')[1].trim();
  else
    codeText = 'xxx';

  const offer = offerSettings ?? {};
  const cta = offer.cta ?? {};
  const bgColor = offer.background ?? theme?.offerBg ?? theme?.primary ?? '#750000';
  const titleColor = offer.labelColor ?? theme?.offerTitleColor ?? '#ffffff';
  const textColor = offer.headlineColor ?? theme?.offerPrg1Color ?? '#ffffff';
  const secondaryTextColor = offer.textColor ?? theme?.offerPrg2Color ?? '#FFCCB7';
  const dateColor = offer.dateColor ?? textColor;
  const labelStyle = `${offer.labelUppercase === false ? '' : 'text-transform: uppercase; letter-spacing: 2px;'}${offer.labelSize ? ` font-size: ${offer.labelSize}px;` : ''} font-weight: ${offer.labelWeight ?? 600};`;

  const codeValue = typeof codeText === 'string' && codeText.includes(':')
    ? codeText.split(/:\s+/).slice(1).join(': ').trim()
    : codeText || '';

  let html = '';

  html += `
    <tr>
      <td style="background-color: ${bgColor}; color: ${titleColor};" align="center">
        <table cellspacing="0" cellpadding="0" border="0" width="100%" class="${tdClass}">
          ${displayType !== 'offerWithSubtitle'
            ? `
              ${offer.spaceBefore ? Space({ insideTr: true, className: offer.spaceBefore }) : ''}
              ${offerTitle ? `
                <tr>
                  <td align="center">
                    <span class="${offer.labelClass ?? 'dealOfferLabel'}" style="line-height: 1.2; ${labelStyle} color: ${titleColor}; display: block; text-align: center;">
                      ${offerTitle}
                    </span>
                  </td>
                </tr>
                ${offer.labelSpaceAfter ? Space({ insideTr: true, className: offer.labelSpaceAfter }) : ''}
              ` : ''}

              ${offerPart1 ? `
                <tr>
                  <td align="center">
                    <span class="introTitleNormal" style="color: ${textColor};">
                      ${offerPart1}
                    </span>
                  </td>
                </tr>
                ${offer.headlineSpaceAfter ? Space({ insideTr: true, className: offer.headlineSpaceAfter }) : ''}
              ` : ''}

              ${offerPart2 ? `
                <tr>
                  <td align="center">
                    <span class="introParagraphNormal" style="color: ${secondaryTextColor};">
                      ${offerPart2}
                    </span>
                  </td>
                </tr>
                ${offer.textSpaceAfter ? Space({ insideTr: true, className: offer.textSpaceAfter }) : ''}
              ` : ''}`
            : `
              ${offerPart1 ? `
                ${Space({ insideTr: true, className: 'newsletterBottom35px' })}
                <tr>
                  <td align="center">
                    <span class="introParagraphNormal" style="color: ${secondaryTextColor};">
                      ${offerPart1}
                    </span>
                  </td>
                </tr>
              ` : ''}

              ${offerPart2 ? `
                ${Space({ insideTr: true, className: 'newsletterBottom35px' })}
                <tr>
                  <td align="center">
                    <span class="introParagraphNormal" style="color: ${secondaryTextColor};">
                      ${offerPart2}
                    </span>
                  </td>
                </tr>
                ${Space({ insideTr: true, className: 'newsletterBottom35px' })}
              ` : ''}
            `}

          <tr>
            <td align="center">
              ${CTA({
                href: links?.TopImageTitle_href || links?.TopImage_href || '#',
                text: getCodeBtnText,
                variant: 'filled',
                type: renderType,
                align: 'center',
                codeValue: codeValue,
                src: renderType === 'newsletter' ? ctaSrc : null,
                getPhrase: getPhrase,
                color: cta.color ?? theme?.primary ?? '#750000',
                bg: cta.bg ?? theme?.secondary ?? '#ffe0d4',
                theme: theme,
                borderColor: cta.borderColor ?? '',
                borderWidth: cta.borderWidth ?? '',
                transform: cta.transform ?? '',
                letterSpacing: cta.letterSpacing,
                fontWeight: cta.fontWeight,
              })}
            </td>
          </tr>
          ${displayType !== 'offerWithSubtitle'
            ? `
              ${Space({ insideTr: true, className: offer.ctaSpaceAfter ?? 'newsletterBottom15px' })}

              ${offerDate ? `
                <tr>
                  <td align="center">
                    <span class="${offer.dateClass ?? 'dealOfferDate'}" style="${offer.dateSize ? `font-size: ${offer.dateSize}px; ` : ''}color: ${dateColor}; display: block; text-align: center;">
                      ${offerDate}
                    </span>
                  </td>
                </tr>
                ${Space({ insideTr: true, className: offer.spaceAfter ?? '' })}
              ` : ''}`
            : `
              ${Space({ insideTr: true, className: 'newsletterBottom35px' })}

              ${offerSubtitle ? `
                <tr>
                  <td align="center">
                    <span class="introParagraphNormal" style="color: ${secondaryTextColor};">
                      ${offerSubtitle}
                    </span>
                  </td>
                </tr>
              ` : ''}

              ${offerDate ? `
                ${Space({ insideTr: true, className: 'newsletterBottom35px' })}
                <tr>
                  <td align="center">
                    <span class="introParagraphNormal" style="color: ${secondaryTextColor};">
                      ${offerDate}
                    </span>
                  </td>
                </tr>
              ` : ''}
            `}
        </table>
      </td>
    </tr>
  `;

  return html;
};
