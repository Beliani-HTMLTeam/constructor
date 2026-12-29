import { Space } from './Space.js';
import { Paragraph } from './Paragraph.js';
import { CTA, resolveFontWeight } from './CTA.js';

const Intro = ({
  text = 'Translation not found',
  spaceTop = 'newsletterBottom35px',
  spaceBottom = 'newsletterBottom35px',
  paragraphSpace = 'newsletterBottom25px',
  titleSpace = 'newsletterBottom20px',
  paragraphAlign = 'center',
  containerClass = '',
  color,
  backgroundColor,
  ctaHref,
  ctaText = 'SHOP NOW',
  secondaryLinkHref,
  secondaryLinkText = 'SEE MORE >',
  type = 'newsletter',
  ctaSrc = null,
  ctaVariant = null,
  theme = {},
  showCta = true,
  disableLine = false,
  ctaSettings = {},
  options = {},
}) => {
  const resolvedBg = backgroundColor ?? theme.introBg ?? '#750000';
  const resolvedColor = color ?? theme.introText ?? '#ffffff';

  const hasTitleAndParagraph = Array.isArray(text) && text.length > 1;
  const hasSingleArrayValue = Array.isArray(text) && text.length === 1;

  const normalizeText = (value) => {
    if (typeof value !== 'string') return '';
    return String(value).trim();
  };

  const introTitle = hasTitleAndParagraph ? normalizeText(text[0] ?? 'TRANSLATION NOT FOUND') : '';
  const introParagraph = hasTitleAndParagraph
    ? normalizeText(text[1] ?? 'TRANSLATION NOT FOUND')
    : hasSingleArrayValue
      ? normalizeText(text[0] ?? 'TRANSLATION NOT FOUND')
      : normalizeText(text ?? 'TRANSLATION NOT FOUND');

  const isRedBlock = resolvedBg.toLowerCase() === (theme.introBg ?? '#750000').toLowerCase();
  const textColor = isRedBlock ? (theme.primaryText ?? '#ffffff') : resolvedColor;
  const btnVariant = ctaVariant ?? 'filled';

  const sectionStyle = `background-color: ${resolvedBg}; color: ${textColor}; border-collapse: collapse; mso-table-lspace: 0pt; mso-table-rspace: 0pt;`;
  const wrapperCellStyle = `padding: 0; margin: 0; background-color: ${resolvedBg};`;

  const titleColor = options?.titleColor ?? textColor;
  const titleFontWeight = resolveFontWeight(options?.titleFontWeight);
  const paragraphColor = options?.paragraphColor ?? textColor;

  const titleClass = 'introTitleNormal';
  const paragraphClass = 'introParagraphNormal';

  const IntroTitleElement = introTitle
    ? `
    <tr>
      <td align="${paragraphAlign}"${containerClass ? ` class=${containerClass}` : ''}>
        <span class="${options?.titleClass ?? titleClass}" style="color: ${titleColor};${titleFontWeight ? ` font-weight: ${titleFontWeight};` : ''}">
          ${introTitle}
        </span>
      </td>
    </tr>
    ${titleSpace === false ? '' : Space({ insideTr: true, className: titleSpace ?? 'newsletterBottom20px' })}
    `
    : '';

  const IntroParagraphElement = introParagraph
    ? `
    <tr>
      <td align="${paragraphAlign}"${containerClass ? ` class=${containerClass}` : ''}>
        <span class="${options?.paragraphClass ?? paragraphClass}" style="color: ${paragraphColor};">
          ${introParagraph}
        </span>
      </td>
    </tr>
    ${paragraphSpace === false ? '' : Space({ insideTr: true, className: paragraphSpace ?? 'newsletterBottom25px' })}
    `
    : '';

  const CTAElement = ctaHref && ctaText
    ? `
    <tr>
      <td align="${ctaSettings?.align ?? paragraphAlign}">
        ${CTA({
          href: ctaHref,
          text: ctaText,
          variant: btnVariant,
          type: type,
          src: ctaSrc,
          align: paragraphAlign,
          color: ctaSettings?.color ?? '#000000',
          bg: ctaSettings?.bg ?? theme?.secondary ?? '#ffe0d4',
          alwaysRenderAsImage: false,
          transform: ctaSettings?.transform ?? '',
          theme,
          borderColor: ctaSettings?.borderColor ?? '',
          borderWidth: ctaSettings?.borderWidth ?? '',
          fontWeight: ctaSettings?.fontWeight,
        })}
      </td>
    </tr>
    `
    : '';

  const SecondaryLinkElement = secondaryLinkHref && secondaryLinkText
    ? `
    ${Space({ insideTr: true, className: 'newsletterBottom15px' })}
    <tr>
      <td align="${ctaSettings?.align ?? paragraphAlign}">
        ${type === 'newsletter'
          ? CTA({
              href: secondaryLinkHref,
              text: secondaryLinkText,
              variant: 'filled',
              bg: theme?.secondary ?? '#ffe0d4',
              color: theme?.secondaryText ?? '#750000',
              type,
              align: paragraphAlign,
              theme,
            })
          : `<a href="${secondaryLinkHref}" class="introSecondaryLink" style="font-size: 13px; color: ${textColor} !important; text-decoration: underline;">${secondaryLinkText}</a>`}
      </td>
    </tr>
    `
    : '';

  return `
    <tr>
      <td style="${wrapperCellStyle}">
        <table cellspacing="0" cellpadding="0" border="0" width="100%" style="${sectionStyle}">
          ${!disableLine ? `
            <tr>
              <td class="newsletterContainer" align="center">
                <img loading="lazy" src="https://pictureserver.net/static/2026/line_black.jpg" style="display:block; max-width: 100%;"  alt="Line separator">
              </td>
            </tr>
            ` : ''
          }
          ${ spaceTop === false ? '' : Space({ className: spaceTop || 'newsletterBottom35px', insideTr: true })}

          ${IntroTitleElement}
            
          ${IntroParagraphElement}

          ${showCta ? CTAElement : ''}

          ${showCta ? SecondaryLinkElement : ''}
    
          ${ spaceBottom === false ? '' : Space({ className: spaceBottom || 'newsletterBottom35px', insideTr: true })}
        </table>
      </td>
    </tr>
  `;
};

export { Intro };
