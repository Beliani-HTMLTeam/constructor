import { Space } from '../Space.js';
import { renderFreebieGrid } from './deal/grid.js';
import { renderFreebieList } from './deal/list.js';
import { renderOfferSection } from './deal/offer.js';
import { applyTextCase } from '../../helpers/applyTextCase.js';

export const render = ({
  freebies,
  products,
  queries,
  color,
  links,
  getPhrase,
  renderType,
  categoryHref,
  freebiesPerRow = 2,
  copyCode = false,
  copyCodeWeb = false,
  country,
  offerTextOverrides,
  ctaSrc = null,
  theme = {},
  disableHighPrice = false,
  type = 'newsletter',
  combineOfferParts = false,
  displayType = '',
  ctaSettings = {},
  prodSettings = {},
  offerSettings = {},
  offerSpaceAfter = '',
  tdClass = 'newsletterContainer',
  gridSize = 'normal',
  freebieSettings = {},
}) => {
  const countrySlug = String(country ?? '').toLowerCase();
  const offerTextOverrideRaw = offerTextOverrides?.[countrySlug];
  const resolved =
    typeof offerTextOverrideRaw === 'object' && !Array.isArray(offerTextOverrideRaw)
      ? offerTextOverrideRaw[renderType === 'newsletter' ? 'ns' : 'lp']
      : offerTextOverrideRaw;

  const filterFreebiesByCountry = (freebiesData, country) => {
    if (!Array.isArray(freebiesData)) return freebiesData;

    const isVisible = (freebie) => {
      if (Array.isArray(freebie.exclude) && freebie.exclude.includes(country)) return false;

      if (Array.isArray(freebie.visibility) && !freebie.visibility.includes(country))
        return freebie.visibility.includes(country);

      return true;
    };

    if (Array.isArray(freebiesData[0])) {
      return freebiesData
        .map((row) => row.filter(isVisible))
        .filter((row) => row.length > 0);
    }

    return freebiesData.filter(isVisible);
  };

  const filteredFreebies = filterFreebiesByCountry(freebies, country);
  const offerTexts = typeof resolved === 'string' ? [resolved] : (resolved ?? null);
  const hasProducts = Array.isArray(products) && products.length > 0;
  const hasFreebiesRows =
    (Array.isArray(freebies) && freebies.length > 0) || (Array.isArray(freebies?.rows) && freebies.rows.length > 0);
  const hasDealProducts = hasProducts || hasFreebiesRows;

  const freebie = { ...prodSettings, ...freebieSettings };
  const { titlePhrase, joinNameTeaser = false } = freebie;
  const isList = (freebie.subtype ?? 'grid') === 'list';

  const resolveHeader = () => {
    if (titlePhrase === false) return '';
    if (typeof titlePhrase === 'string') return getPhrase?.(titlePhrase) ?? titlePhrase;
    return (
      queries?.freebies_title?.[0] ?? getPhrase?.(isList ? 'Your free gifts' : 'Choose from:') ?? 'TRANSLATION NOT FOUND'
    );
  };

  const chooseFromHeader = applyTextCase(resolveHeader(), freebie.titleCase, isList ? 'normal' : 'upper');

  let html = '';

  html += renderOfferSection({
    queries,
    renderType,
    links,
    getPhrase,
    offerTexts,
    ctaSrc,
    theme,
    combineOfferParts,
    displayType,
    prodSettings,
    offerSettings,
    tdClass,
  });

  if (hasDealProducts && isList) {
    html += renderFreebieList({
      queries,
      freebies: filteredFreebies,
      products,
      heading: chooseFromHeader,
      freeText: typeof getPhrase === 'function' ? getPhrase('Free') : 'FREE',
      categoryHref,
      theme,
      disableHighPrice,
      prodSettings: freebie,
      joinNameTeaser,
      tdClass,
    });
  } else if (hasDealProducts) {

    const dealColorBg = freebie.background ?? theme?.dealBg ?? theme?.primary ?? '#ffffff';
    const dealColorText = freebie.headerColor ?? theme?.black ?? '#000000';
    const dealSpace = (className, fallback) =>
      className === false || className === '' ? '' : Space({ insideTr: true, className: className ?? fallback, bg: dealColorBg });

    html += chooseFromHeader ? `
      ${dealSpace(freebie.spaceBefore, 'newsletterBottom35px')}
      <tr>
        <td style="background-color: ${dealColorBg}; color: ${dealColorText};" class=${tdClass} align="center">
          <span class="${freebie.titleClass ?? 'dealChooseFrom'}" style="color: ${dealColorText}; display: block; text-align: center;">
            ${chooseFromHeader}
          </span>
        </td>
      </tr>
      ${dealSpace(freebie.titleSpaceAfter, 'newsletterBottom35px')}
    ` : dealSpace(freebie.spaceBefore, 'newsletterBottom35px');

    html += renderFreebieGrid({
      freebies: filteredFreebies,
      products,
      color: '#000000',
      freeText: typeof getPhrase === 'function' ? getPhrase('Free') : 'FREE',
      categoryHref,
      freebiesPerRow,
      theme,
      disableHighPrice,
      prodSettings: freebie,
      queries,
      gridSize: freebie.gridSize ?? gridSize,
    });
  }

  return html;
};
