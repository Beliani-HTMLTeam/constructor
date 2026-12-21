import { PromotionBanner } from '../components/PromotionBanner.js';

const FONT_URL = 'https://fonts.googleapis.com/css?family=Open+Sans:300,400,600,700&subset=cyrillic-ext,latin-ext';
const FONT_TIMEOUT = 3000;

let fontReady = null;

const loadFontStylesheet = () =>
  new Promise((resolve) => {
    const existing = document.querySelector(`link[href="${FONT_URL}"][data-measure-font]`);
    if (existing) return resolve();
    const link = document.createElement('link');
    link.rel = 'stylesheet';
    link.href = FONT_URL;
    link.dataset.measureFont = 'true';
    link.onload = () => resolve();
    link.onerror = () => resolve();
    document.head.appendChild(link);
  });

const ensureMeasureFont = () => {
  if (typeof document === 'undefined' || !document.fonts) return Promise.resolve();
  if (!fontReady) {
    fontReady = Promise.race([
      loadFontStylesheet().then(() =>
        Promise.all(['400', '600', '700'].map((weight) => document.fonts.load(`${weight} 45px "Open Sans"`))),
      ),
      new Promise((resolve) => setTimeout(resolve, FONT_TIMEOUT)),
    ]).catch(() => {});
  }
  return fontReady;
};

export const PromotionBannerHandler = async ({ promotion, queries, countrySlug, theme }) => {
  if (!promotion || promotion.show === false) return '';

  const queryName = promotion.query ?? 'promotion_banner';
  const rows = promotion.textOverrides?.[countrySlug] ?? queries?.[queryName];

  if (!rows?.length) return PromotionBanner({ rows: ['TRANSLATION NOT FOUND'] });

  const breakBeforePercent =
    Array.isArray(promotion.break) && promotion.break.map((slug) => String(slug).toLowerCase()).includes(countrySlug);

  if (breakBeforePercent) await ensureMeasureFont();

  return PromotionBanner({
    rows,
    align: promotion.align,
    join: promotion.join,
    background: promotion.background ?? theme?.cozyBrown?.[100],
    color: promotion.color,
    colors: promotion.colors,
    percentColor: promotion.percentColor,
    fontWeight: promotion.fontWeight,
    percentFontWeight: promotion.percentFontWeight,
    spaceTop: promotion.spaceTop,
    spaceBottom: promotion.spaceBottom,
    containerClass: promotion.containerClass,
    lineSpace: promotion.lineSpace,
    breakBeforePercent,
  });
};
