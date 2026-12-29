import { toast } from 'sonner';
import { buildCopyIcon } from './CopyCodeCTA.js';

const DEFAULT_COLORS = {
  bg: '#750000',
  text: '#ffffff',
  toastBg: '#ffe0d4',
};

const FONT_WEIGHTS = {
  regular: 400,
  semibold: 600,
  bold: 700,
};

export const resolveFontWeight = (value) => {
  if (value == null || value === '') return '';
  return FONT_WEIGHTS[String(value).toLowerCase()] ?? value;
};

const pick = (...values) => values.find((value) => String(value ?? '').trim() !== '');

const toSpacing = (value) => {
  const spacing = String(value ?? '').trim();
  return /^-?\d*\.?\d+$/.test(spacing) ? `${spacing}px` : spacing;
};

const renderNewsletterButton = ({ href, text, align, bgColor, textColor, borderColor, borderWidth, letterSpacing, transform, fontWeight }) => {
  if (!borderColor || !borderWidth) toast.error(`CTA ${text} needs borderWidth and borderColor attributes.`);

  const paddingProbe = document.createElement('span');
  paddingProbe.style.padding = pick(borderWidth, '12px 24px');

  const [paddingTop, paddingRight, paddingBottom, paddingLeft] = ['Top', 'Right', 'Bottom', 'Left'].map(
    (side) => Number.parseFloat(paddingProbe.style[`padding${side}`]) || 0,
  );

  const fontSize = 20;

  // Outlook limits mso-font-width to 500%; use extra spaces above that.
  const outlookSpace = (padding, raise = null) => {
    const count = Math.max(1, Math.ceil(padding / (fontSize * 5)));
    const fontWidth = padding / (fontSize * count) * 100;

    return `<i hidden style="font-style:normal;letter-spacing:0;mso-font-width:${fontWidth}%;${raise !== null ? `mso-text-raise:${raise}%;` : ''}">${'&emsp;'.repeat(count)}&#8203;</i>`;
  };

  const totalRaise = (paddingTop + paddingBottom) / fontSize * 100;
  const bottomRaise = paddingBottom / fontSize * 100;

  return `
        <table role="presentation" class="newsletterCtaTable" cellspacing="0" cellpadding="0" border="0" align="${align}" style="border-collapse:collapse;mso-table-lspace:0pt;mso-table-rspace:0pt;">
          <tr>
            <td align="${align}" style="font-size:${fontSize}px;line-height:24px;mso-line-height-rule:at-least;">
              <a href="${href}" target="_blank" class="newsletterCtaBtn" style="display:inline-block;box-sizing:border-box;max-width:100%;background-color:${bgColor};color:${textColor} !important;font-size:${fontSize}px;line-height:24px;mso-line-height-rule:at-least;text-align:center;text-decoration:none !important;text-underline-color:${bgColor};padding:${paddingTop}px ${paddingRight}px ${paddingBottom}px ${paddingLeft}px;mso-padding-alt:0;border:0 !important;border-radius:4px;letter-spacing:${pick(toSpacing(letterSpacing), '1.2px')};${transform ? `text-transform:${transform};` : ''}${fontWeight ? `font-weight:${fontWeight};` : ''}"><!--[if mso]>${outlookSpace(paddingLeft, totalRaise)}<span style="mso-text-raise:${bottomRaise}%;"><![endif]--><span style="color:${textColor} !important;text-decoration:none !important;${fontWeight ? `font-weight:${fontWeight};` : ''}">${text}</span><!--[if mso]></span>${outlookSpace(paddingRight)}<![endif]--></a>
            </td>
          </tr>
        </table>
      `;
};

const CTA = ({
  href = '#',
  text = 'GET THE CODE',
  color,
  align = 'center',
  insideTr = false,
  tdClass,
  insideTable = false,
  tableContainer = false,
  src = null,
  variant = 'filled',
  type = 'newsletter',
  codeValue = null,
  alwaysRenderAsImage = false,
  theme = {},
  getPhrase = null,
  bg = '',
  borderWidth = '',
  borderColor = '',
  transform = '',
  letterSpacing = '',
  fontWeight = '',
}) => {
  const resolvedFontWeight = resolveFontWeight(fontWeight);
  const isLanding = type === 'landing';
  const isUnderline = variant === 'underline';
  const linkHref = isLanding && codeValue ? '#' : href;
  const transformStyle = transform ? `text-transform:${transform};` : '';

  const bgColor = pick(bg, theme?.primary, DEFAULT_COLORS.bg);
  const textColor = pick(color, theme?.primaryText, DEFAULT_COLORS.text);

  const copyIcon = codeValue
    ? buildCopyIcon({
        codeValue,
        color,
        toastBg: pick(theme?.toastBg, DEFAULT_COLORS.toastBg),
        toastText: pick(theme?.toastText, theme?.primary, DEFAULT_COLORS.bg),
        label: getPhrase?.('Copy code'),
      })
    : '';

  const codeCopyHandler = codeValue
    ? `onclick="(function(e){e.preventDefault();e.stopPropagation();var btn=e.currentTarget.querySelector('button');if(btn&&!e.target.closest('button')){btn.click();}})(event)"`
    : '';

  let html;

  if (src || alwaysRenderAsImage) {
    const linkStyle = isLanding && codeValue ? 'text-decoration: none; cursor: pointer; display: inline-block;' : 'text-decoration: none;';
    html = `<a href="${linkHref}" style="${linkStyle}"><img src="${src || ''}" alt="${text || 'CTA'}" border="0" style="display: block; margin: 0 auto; max-width: 100%; height: auto;" /></a>`;
  } else if (isUnderline) {
    html = isLanding
      ? `<a href="${linkHref}" ${codeCopyHandler} class="secondaryLink" style="color: ${color};${transformStyle}">${text} ${copyIcon}</a>`
      : `<a href="${href}" class="secondaryLink" style="color: ${color};">${text}</a>`;
  } else if (isLanding) {
    html = `<a href="${linkHref}" ${codeCopyHandler} class="ctaBtn" style="background-color: ${bgColor}; color: ${textColor} !important;${letterSpacing ? `letter-spacing:${letterSpacing};` : ''}${resolvedFontWeight ? `font-weight:${resolvedFontWeight};` : ''}">${text} ${copyIcon}</a>`;
  } else {
    html = renderNewsletterButton({ href, text, align, bgColor, textColor, borderColor, borderWidth, letterSpacing, transform, fontWeight: resolvedFontWeight });
  }

  if (insideTr && insideTable) {
    throw new Error('Cannot have both insideTr and insideTable set to true - handle automatically.');
  }

  if (insideTr) {
    html = `<tr><td ${tdClass ? `class="${tdClass}"` : ''} align="${align}">${html}</td></tr>`;
  }

  if (insideTable) {
    html = `<table cellspacing="0" cellpadding="0" border="0" width="100%"><tr><td ${tableContainer ? 'class="newsletterContainer"' : ''} align="${align}">${html}</td></tr></table>`;
  }

  return html;
};

export { CTA };
