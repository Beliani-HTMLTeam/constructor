import { ImageWithLink } from './ImageWithLink.js';
import { Space } from './Space.js';
import { Paragraph } from './Paragraph.js';
import { toast } from 'sonner';
import { CTA } from './CTA.js';
import { Line } from './Line.js';
import { translateImage } from '@/helpers/translateImage.js';
import { translateLink } from '@/helpers/translateLink.js';

const Categories = async ({ getPhrase, getCategoryLink, getCategoryTitle, categories, queries, add_utm, links, type, country, categoryImageTdClass, theme = {}, disableHighPrice = false, }) => {
  let html = '';

  if (Array.isArray(categories)) {
    for (const category of categories) {
      html += await renderCategory(
        category,
        categories.indexOf(category),
        queries,
        getPhrase,
        getCategoryLink,
        getCategoryTitle,
        add_utm,
        links,
        type,
        country,
        categoryImageTdClass,
        theme,
        disableHighPrice
      );
    }
  }

  console.log('Categories HTML:', categories);

  return html;
};

const PLAIN_COLOR = /^(#[0-9a-f]{3,8}|[a-z]+)$/i;

// Classic Outlook draws a white hairline under a top-level #newsletter cell whose content ends with a table:
// Word adds an empty paragraph there and leaves it unpainted. Each category used to be one nested table, so
// every category got that line. For newsletters the category rows go straight into #newsletter (each painted
// with the category background), and any cell that still ends with a table gets an Outlook-only painted block
// after it. Returns null (keep the nested table) when the rows can't be moved safely.
// Same fix as the Friday template (commit 3cc5185 on dev).
const flattenCategoryRows = (rows, background, color) => {
  if (typeof DOMParser === 'undefined' || !PLAIN_COLOR.test(String(background).trim())) return null;

  const doc = new DOMParser().parseFromString(`<table><tbody>${rows}</tbody></table>`, 'text/html');
  const table = doc.body.firstElementChild;
  // anything that isn't a row got moved out of the table by the parser
  if (doc.body.children.length !== 1 || table?.localName !== 'table' || table.tBodies.length !== 1) return null;

  const trs = Array.from(table.tBodies[0].children);
  // #newsletter has one column, so every row must be a single cell
  if (trs.some((tr) => tr.localName !== 'tr' || tr.cells.length !== 1 || tr.cells[0].colSpan > 1)) return null;

  const paint = (el) => {
    if (!el.hasAttribute('bgcolor')) el.setAttribute('bgcolor', background);
    if (!el.style.backgroundColor) el.style.backgroundColor = background;
  };

  const seamFix = `<!--[if mso]><div style="background-color: ${background}; font-size: 1px; line-height: 1px; mso-line-height-rule: exactly;">&nbsp;</div><![endif]-->`;
  const endsWithTable = (td) => {
    const last = td.lastElementChild;
    if (last?.localName !== 'table') return false;
    for (let node = last.nextSibling; node; node = node.nextSibling) {
      if (node.nodeType === Node.TEXT_NODE && node.textContent.trim()) return false;
    }
    return true;
  };

  return trs
    .map((tr) => {
      paint(tr);
      const td = tr.cells[0];
      paint(td);
      if (!/^#0{3}(0{3})?$/i.test(color) && !td.style.color) td.style.color = color;
      if (endsWithTable(td)) td.insertAdjacentHTML('beforeend', seamFix);
      return tr.outerHTML;
    })
    .join('\n');
};

const renderCategory = async (category, id, queries, getPhrase, getCategoryLink, getCategoryTitle, add_utm, links, type, country, categoryImageTdClass, theme, disableHighPrice = false) => {
  const isDeal = category.type === 'deal';
  const background = isDeal ? theme?.dealBg ?? 'transparent' : (category.background ?? theme.white ?? 'white');
  const color = category.color ?? theme.black ?? '#000000';

  const styles = `background: ${background}; color: ${color}; ${category.styles || ''}`;

  const catLinkQuery = queries.categoryLinks ? queries.categoryLinks[id] : '';
  const ctaHref = category.href ?? (catLinkQuery ? add_utm(catLinkQuery) : '');
  const ctaButtonHref = (typeof category.cta === 'object' && category.cta?.href)
    ? getCategoryLink(category.cta.href)
    : ctaHref;

  const TitleElement = category?.title?.show !== false && category.name
    ? `
    ${category.title?.spaceBefore ? Space({ insideTr: true, className: category.title.spaceBefore }) : ''}
   
    <tr>
      <td class="${category?.title?.tdClass ?? 'newsletterContainer'}">
        ${Paragraph({
          text: category.name,
          color: color,
          background: background,
          align: category.title?.align ?? 'left',
          insideTable: true,
          spanStyle: `color: ${category?.title?.color ?? color};`,
          tableContainer: false,
          className: category.title?.className ?? 'categoryTitle',
        })}
      </td>
    </tr>

    ${category.title?.spaceAfter ? Space({ insideTr: true, className: category.title.spaceAfter }) : Space({ insideTr: true, className: 'newsletterBottom15px' })}
    `
    : '';

  const ImageElement = category.src
    ? ImageWithLink({
        href: ctaHref,
        src: category.src,
        insideTr: true,
        tdClass: categoryImageTdClass ?? category.tdClass ?? 'newsletterContainer',
        type,
      })
    : '';

  const ParagraphElement = category?.paragraph?.show
    ? `
      ${category.paragraph.spaceBefore ? Space({ insideTr: true, className: category.paragraph.spaceBefore }) : ''}

      <tr>
        <td>
          ${Paragraph({
            text: category.paragraphText ?? queries?.paragraphs?.[id] ?? 'Translation not found',
            align: category.paragraph.align,
            insideTable: true,
            spanStyle: `color: ${color};`,
            tableContainer: true,
            containerClass: category?.paragraph?.tdClass ?? 'newsletterContainer',
          })}
        </td>
      </tr>

      ${category.paragraph.spaceAfter ? Space({ insideTr: true, className: category.paragraph.spaceAfter }) : ''}
    `
    : category?.paragraph?.spaceAfter ? Space({ insideTr: true, className: category.paragraph.spaceAfter }) : '';

  const paragraphPositionRaw = category?.paragraph?.position ?? 'beforeProducts';
  const paragraphPosition =
    paragraphPositionRaw === 'underProducts'
      ? 'afterProducts'
      : paragraphPositionRaw === 'underCategoryImage' || paragraphPositionRaw === 'afterCategoryImage'
        ? 'afterImg'
        : paragraphPositionRaw === 'above'
          ? 'beforeImg'
          : paragraphPositionRaw;

  const ParagraphBeforeImg = paragraphPosition === 'beforeImg' ? ParagraphElement : '';
  const ParagraphAfterImg = paragraphPosition === 'afterImg' ? ParagraphElement : '';
  const ParagraphBeforeProducts = paragraphPosition === 'beforeProducts' ? ParagraphElement : '';
  const ParagraphAfterProducts = paragraphPosition === 'afterProducts' ? ParagraphElement : '';
  const SpaceBeforeProducts = category?.spaceBeforeProducts
    ? Space({ insideTr: true, className: category.spaceBeforeProducts })
    : '';

  const ctaSrc = typeof category.cta === 'object' && category.cta?.src ? category.cta.src : null;
  console.log(theme, 'theme in renderCategory');
  const ProductsElement =
    category.products || category.tiles || category.freebies
      ? await renderBody({
          products: category.products,
          freebies: category.freebies,
          tiles: category.tiles,
          showPrices: category.showPrices ?? category.product?.prices ?? true,
          prodSettings: category.product,
          showTileNames: category.showTileNames ?? true,
          showNames: category.showNames ?? category.product?.name ?? true,
          gapBetweenHorizontal: category.gapBetweenHorizontal ?? true,
          gapBetweenVertical: category.product?.gapBetweenVertical ?? true,
          align: category.product?.align ?? 'left',
          queries,
          categoryType: category.type,
          insideContainer: category.insideContainer ?? true,
          color: category.color ?? '#000000',
          id,
          imageSide: category.imageSide,
          categoryHref: ctaHref,
          getCategoryLink,
          getCategoryTitle,
          links,
          getPhrase,
          type,
          country,
          copyCode: category.copyCode,
          copyCodeWeb: category.copyCodeWeb,
          offerTextOverrides: category.offerTextOverrides,
          gridSize: category?.gridSize ?? 'normal',
          ctaSrc,
          theme,
          disableHighPrice,
          combineOfferParts: category?.combineOfferParts ?? false,
          ctaSettings: category?.cta ?? {},
          offerSpaceAfter: category?.offerSpaceAfter ?? '',
          tdClass: category?.tdClass ?? 'newsletterContainer',
          displayType: category?.displayType ?? '2col',
          tileBgColor: category?.tileBgColor,
          tileTextColor: category?.tileTextColor,
          
        })
      : '';

  const insideBannerElement = category?.insideBanner
    ? `
      ${category.insideBanner?.spaceAfter ? Space({ insideTr: true, className: category.insideBanner?.spaceAfter }) : ''}
      ${category?.insideBanner?.image && category?.insideBanner?.link ? ImageWithLink({
        href: add_utm(category.insideBanner?.link.href),
        src: category.insideBanner?.image.src,
        insideTr: true,
        tdClass: categoryImageTdClass ?? category.insideBanner?.tdClass,
        type,
      }) : ''}
      ${category.insideBanner?.spaceBefore ? Space({ insideTr: true, className: category.insideBanner?.spaceBefore }) : ''}
    `
    : '';

  // Object-format cta uses categoryButton from queries; fallback is TRANSLATION NOT FOUND (not a phrase)
  const ctaText = category.ctaText
    ?? (typeof category.cta === 'object'
      ? (category.cta?.text ?? (category.cta?.phrase ? getPhrase(category.cta.phrase) : 'TRANSLATION NOT FOUND'))
      : (category.cta?.phrase ? getPhrase(category.cta.phrase) : (getPhrase('See more') ?? 'TRANSLATION NOT FOUND')));
  const ctaVariant = typeof category.cta === 'object' && category.cta?.variant ? category.cta.variant : 'maroon';

  // CTAElement only renders for non-deal categories
  const CTAElement = category.cta && !isDeal
    ? `
      ${category?.cta?.spaceAfter ? Space({ insideTr: true, className: category.cta.spaceAfter }) : ''}
      ${CTA({
        color: category?.cta?.color ?? category.color ?? '#000000',
        href: ctaButtonHref,
        text: ctaText,
        insideTr: true,
        tdClass: category?.cta?.tdClass ?? 'newsletterContainer',
        variant: ctaVariant,
        type: type,
        src: type !== 'landing' ? ctaSrc : null,
        align: 'center',
        theme,
        bg: category?.cta?.bg ?? theme?.ctaBg ?? '#F6E7E6',
        borderColor: category?.cta?.borderColor ?? '',
        borderWidth: category?.cta?.borderWidth ?? '',
        transform: category?.cta?.transform ?? '',
        friday: category?.cta?.friday ?? null,
      })}
      ${category?.cta?.spaceBefore ? Space({ insideTr: true, className: category.cta.spaceBefore }) : ''}
    `
    : '';
  
  let ctaPos = 'afterProducts';

  if (category?.ctaPosition) ctaPos = category.ctaPosition

  const ConditionElement = (!isDeal && category.showCondition) && queries?.condition
    ? `
      ${Space({ insideTr: true, className: 'newsletterBottom20px' })}
      <tr>
        <td align="center" class="newsletterContainer" style="text-align: center;">
          <span class="conditionText" style="${type === 'newsletter' ? 'font-family: \'Open Sans\', Arial, sans-serif;' : ''} font-size: 11px; color: #777777; line-height: 1.4; display: block;">
            ${Array.isArray(queries.condition) ? queries.condition.join('<br>') : queries.condition}
          </span>
        </td>
      </tr>
    `
    : '';

  const rows = `
        ${
          !isDeal && (!category.paddingTop || category.paddingTop > 0)
            ? Space({
                insideTr: true,
                className: `newsletterBottom${category.paddingTop ?? (id === 0 ? 45 : 35)}px`,
              })
            : ''
        }

        ${!category.title?.position || category.title?.position === 'beforeImg' ? TitleElement : ''}

        ${ParagraphBeforeImg}

        ${ImageElement}

        ${insideBannerElement}

        ${ParagraphAfterImg}

        ${category.title?.position === 'afterImg' ? TitleElement : ''}

        ${ParagraphBeforeProducts}

        ${SpaceBeforeProducts}

        ${ctaPos === 'afterParagraph' ? CTAElement : ''}

        ${ProductsElement}

        ${ParagraphAfterProducts}

        ${ConditionElement}

        ${(ctaPos === 'afterProducts') ? CTAElement : ''}

        ${category.spaceAfter === 0 ? '' : Space({ insideTr: true, className: category.spaceAfter ?? 'newsletterBottom60px', bg: category?.spaceColor ?? '' })}

        ${
          category?.line?.show
            ? Line({
                insideTr: true,
                insideContainer: category?.line?.insideContainer,
                src: category?.line?.src,
              })
            : ''
        }
  `;

  if (type === 'newsletter' && !isDeal && !category.styles) {
    const flatRows = flattenCategoryRows(rows, background, color);
    if (flatRows !== null) return flatRows;
  }

  return `
  <tr>
    <td>
      <table style="${styles}" cellspacing="0" cellpadding="0" border="0" width="100%">
        ${rows}
      </table>
    </td>
  </tr>
  `;
};

const renderBody = async ({
  products,
  freebies,
  tiles,
  showPrices,
  showNames,
  prodSettings = {},
  gapBetweenHorizontal,
  gapBetweenVertical,
  align = 'left',
  queries,
  categoryType,
  insideContainer,
  color,
  id,
  imageSide,
  freebiesPerRow,
  categoryHref,
  getCategoryLink,
  getCategoryTitle,
  links,
  getPhrase,
  type,
  country,
  copyCode,
  copyCodeWeb,
  offerTextOverrides,
  ctaSrc,
  theme = {},
  disableHighPrice = false,
  combineOfferParts = false,
  ctaSettings = {},
  offerSpaceAfter = '',
  tdClass = 'newsletterContainer',
  showTileNames,
  displayType = '2col',
  tileBgColor = '',
  tileTextColor = '',
  gridSize = 'normal',
}) => {
  const categoryTypeStr = categoryType ? categoryType.toLowerCase() : 'default';

  try {
    const module = await import(`./category/${categoryTypeStr}.js`);
    return module.render({
      products,
      freebies,
      tiles,
      showPrices,
      showNames,
      gapBetweenHorizontal,
      gapBetweenVertical,
      align,
      queries,
      insideContainer,
      color,
      id,
      imageSide,
      freebiesPerRow,
      categoryHref,
      getCategoryLink,
      getCategoryTitle,
      links,
      getPhrase,
      renderType: type,
      country,
      offerTextOverrides,
      copyCode,
      copyCodeWeb,
      ctaSrc,
      theme,
      disableHighPrice,
      type,
      combineOfferParts,
      ctaSettings,
      tdClass,
      prodSettings,
      offerSpaceAfter,
      showTileNames,
      displayType,
      tileBgColor,
      tileTextColor,
      gridSize,
    });
  } catch (e) {
    toast.error(`Category type "${categoryType}" not found. Falling back to default renderer.`);
    console.error(e.message);

    const defaultModule = await import('./category/default.js');

    return defaultModule.render({
      products,
      freebies,
      showPrices,
      showNames,
      gapBetweenHorizontal,
      gapBetweenVertical,
      align,
      queries,
      insideContainer,
      color,
      id,
      imageSide,
      freebiesPerRow,
      links,
      getPhrase,
      renderType: type,
      theme,
    });
  }
};

export { Categories };
