import { Space } from './Space.js';

const TopImageTitle = ({ href, src, title1, title2, backgroundColor, color, type, align, renderType, className = '', }) => {
  const keywords = ['retrò', 'retró', 'rétro', '%', 'halloween', 'retro'];

  function includesKeywords(title) {
    for (let keyword of keywords) {
      if (String(title).toLowerCase().includes(keyword)) {
        return true;
      }
    }

    return false;
  }

  console.log(className);

  const headingMap = {
    up_to: ['h1', 'h2'],
    up_to_bigger: ['h1', 'h2'],
    line2bigger: ['h1', 'h2'],
    standard: ['h1', 'h2'],
    standard_inverted: ['h1', 'h2'],
    twoSameLines: ['h1', 'h1'],
    singleLine: ['h1'],
    singleLineBold: ['h1'],
    halloween: ['h1', 'h2'],
  };

  const [H1, H2] = headingMap[type] || ['h1', 'h2'];

  const templates = {
    up_to: `
      <${H1} style="color:${color};text-align:${align};" class="${includesKeywords(title1) ? 'newsletterTitleH1' : 'newsletterTitleH2'}">${title1}</${H1}>
      <${H2} style="color:${color};text-align:${align};" class="${includesKeywords(title2) ? 'newsletterTitleH1' : 'newsletterTitleH2'}">${title2 ?? ''}</${H2}>
    `,
    up_to_bigger: `
      <${H1} style="color:${color};text-align:${align};" class="${includesKeywords(title1) ? 'newsletterTitleH1Bigger' : 'newsletterTitleH1Bold'}">${title1}</${H1}>
      <${H2} style="color:${color};text-align:${align};" class="${includesKeywords(title2) ? 'newsletterTitleH1Bigger' : 'newsletterTitleH1Bold'}">${title2 ?? ''}</${H2}>
    `,
    line2bigger: `
      <${H1} style="color:${color};text-align:${align};" class="${includesKeywords(title1) ? 'newsletterTitleH2BoldBigger' : 'newsletterTitleH1Bold'}">${title1}</${H1}>
      <${H2} style="color:${color};text-align:${align};" class="${includesKeywords(title2) ? 'newsletterTitleH2BoldBigger' : 'newsletterTitleH1Bold'}">${title2}</${H2}>
    `,
    standard: `
      <${H1} style="color:${color};text-align:${align};" class="newsletterTitleH1">${title1}</${H1}>
      <${H2} style="color:${color};text-align:${align};" class="newsletterTitleH2">${title2}</${H2}>
    `,
    standard_inverted: `
      <${H1} style="color:${color};text-align:${align};" class="newsletterTitleH2">${title1}</${H1}>
      <${H2} style="color:${color};text-align:${align};" class="newsletterTitleH1">${title2}</${H2}>
    `,
    twoSameLines: `
      <${H1} style="color:${color};text-align:${align};" class="newsletterTitleH1">${title1}</${H1}>
      <${H2} style="color:${color};text-align:${align};" class="newsletterTitleH1">${title2}</${H2}>
    `,
    singleLine: `
      <${H1} style="color:${color};text-align:${align};" class="newsletterTitleH1">${title1}</${H1}>
    `,
    singleLineBold: `
    <${H1} style="color:${color};text-align:${align};" class="${includesKeywords(title1) ? className ?? 'newsletterTitleH2BoldBigger' : className ?? 'newsletterTitleH1Bold'}">${title1}</${H1}>
    `,
    halloween: `
      <${H1} style="color:${color};text-align:${align};" class="${String(title1).toLowerCase().includes('halloween') ? 'newsletterTitleH1' : 'newsletterTitleH2'}">${title1}</${H1}>
      <${H2} style="color:${color};text-align:${align};" class="${String(title2).toLowerCase().includes('halloween') ? 'newsletterTitleH1' : 'newsletterTitleH2'}">${title2}</${H2}>
    `,
  };

  if (renderType === 'landing') {
    return `
    <tr><td><table cellspacing="0" cellpadding="0" border="0" width="100%" style="background-color: ${backgroundColor}; color: ${color};">
      ${Space({ insideTr: true })}
      
      <tr>
        <td style="color: ${color}" class="newsletterContainer">
          <a style="color: ${color}" class="newsletterHrefTit" href="${href}">
            ${templates[type] || 'Invalid type'}
          </a>
        </td>
      </tr>

      ${Space({ insideTr: true })}

    </table></td></tr>
    `;
  }

  return `
    <tr>
      <td style="line-height: 0; font-size: 0; padding: 0;">
        <a href="${href}" style="display: block; text-decoration: none;">
          <img alt="Top Image Title" src="${src}" style="display: block; width: 100%; max-width: 100%; height: auto; border: 0; line-height: 0;" loading="lazy">
        </a>
      </td>
    </tr>`;
};

export { TopImageTitle };
