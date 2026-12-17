import { image, styleVars } from '../helpers.js';

export const render = ({ section, h }) => {
  const { background, accent, badgeText, badges = [], title, titleFirst = false, imageSide = 'right' } = section;

  const vars = styleVars({
    '--wide-hero-bg': background,
    '--wide-hero-accent': accent,
    '--wide-hero-badge-text': badgeText,
  });

  const badgesHtml = badges.map((badge) => `<div class="wideHeroBadge">${h.text(badge)}</div>`).join('');
  const titleHtml = `<div class="wideHeroTitle">${h.text(title)}</div>`;

  const heroImage = image({
    src: section.image.src,
    alt: h.text(title),
    className: 'wideHeroImg',
    loading: 'eager',
  });

  const media = section.image.href
    ? `<a class="wideHeroLink" href="${h.href(section.image.href)}">${heroImage}</a>`
    : heroImage;

  return `
<div class="${imageSide === 'left' ? 'wideHeroReverse' : 'wideHero'}"${vars}>
  <div class="wideHeroText">
    ${titleFirst ? titleHtml + badgesHtml : badgesHtml + titleHtml}
  </div>
  <div class="wideHeroMedia">${media}</div>
</div>`;
};
