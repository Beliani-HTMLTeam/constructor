import { styleVars } from '../helpers.js';

export const render = ({ section, h }) => {
  const { text, cta, background, button, buttonText } = section;

  const vars = styleVars({
    '--wide-intro-bg': background,
    '--wide-button-bg': button,
    '--wide-button-text': buttonText,
  });

  const ctaHtml = cta
    ? `<div class="wideIntroCta"><a class="wideButton" href="${h.href(cta.href)}">${h.text(cta.text)}</a></div>`
    : '';

  return `
<div class="wideIntro"${vars}>
  <div class="wideIntroText">${h.text(text)}</div>
  ${ctaHtml}
</div>`;
};
