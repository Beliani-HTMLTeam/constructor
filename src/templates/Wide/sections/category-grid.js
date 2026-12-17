import { image, styleVars } from '../helpers.js';

const ARROW_ICON =
  '<svg class="wideCtaIcon" width="18" height="18" viewBox="0 0 18 18" aria-hidden="true">' +
  '<path d="M3 9h11M9.5 4.5 14 9l-4.5 4.5" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/>' +
  '</svg>';

const revealOrder = (order) => `style="--reveal-order: ${order}"`;

const renderFeature = (feature) => `
    <a class="wideFeature" data-reveal ${revealOrder(1)} href="${feature.href}">
      <span class="wideFeatureMedia">${image({ src: feature.src, alt: feature.name, className: 'wideFeatureImg' })}</span>
      <span class="wideFeatureName">${feature.name}</span>
    </a>`;

const renderTile = (tile, className, order) => `
    <a class="${className}" data-reveal ${revealOrder(order)} href="${tile.href}">
      <span class="wideTileMedia">${image({ src: tile.src, alt: tile.name, className: 'wideTileImg' })}</span>
      <span class="wideTileName">${tile.name}</span>
    </a>`;

const longestWordLength = (text) => Math.max(...text.split(/\s+/).map((word) => word.length));

const renderCta = (text, href, order) => `
    <a class="wideCta" data-reveal${styleVars({ '--reveal-order': order, '--wide-cta-word': longestWordLength(text) })} href="${href}">
      <span class="wideCtaText">${text}</span>
      <span class="wideCtaArrow">${ARROW_ICON}</span>
    </a>`;

export const render = ({ section, h }) => {
  const { anchor, theme, title, cta, feature, products, mobileProducts = 4 } = section;

  const categoryHref = h.href(cta.href);

  const tilesHtml = products
    .map((entry, index) => {
      const className = index < mobileProducts ? 'wideTile' : 'wideTileMore';

      return renderTile(h.product(entry, categoryHref), className, index + 2);
    })
    .join('');

  return `
<div class="${theme === 'light' ? 'wideSectionLight' : 'wideSectionDark'}" id="wide-${anchor}">
  <div class="wideSectionInner" data-reveal-group>
    <div class="wideSectionTitle" data-reveal>${h.text(title)}</div>
    <div class="wideGrid">
      ${renderFeature(h.product(feature, categoryHref))}
      ${tilesHtml}
      ${renderCta(h.text(cta.text), categoryHref, products.length + 2)}
    </div>
  </div>
</div>`;
};
