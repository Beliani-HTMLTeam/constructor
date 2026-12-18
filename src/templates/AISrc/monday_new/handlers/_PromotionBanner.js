import { PromotionBanner } from '../components/PromotionBanner.js';

export const PromotionBannerHandler = ({ promotion, queries, countrySlug, theme }) => {
  if (!promotion || promotion.show === false) return '';

  const queryName = promotion.query ?? 'promotion_banner';
  const rows = promotion.textOverrides?.[countrySlug] ?? queries?.[queryName];

  if (!rows?.length) return PromotionBanner({ rows: ['TRANSLATION NOT FOUND'] });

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
  });
};
