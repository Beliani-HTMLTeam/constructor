import { ImageWithLink } from './ImageWithLink.js';
import { Space } from './Space.js';
import { Paragraph } from './Paragraph.js';
import { toast } from 'sonner';
import { CTA } from './CTA.js';
import { Line } from './Line.js';
import { translateImage } from '@/helpers/translateImage.js';
import { translateLink } from '@/helpers/translateLink.js';
import { TitleBox } from './TileBox.js';
import { computeValue } from '@/helpers/computeValue.js';

export const renderCategory = async ({ category, index: id, context }) => {
  const {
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
    disableHighPrice,
  } = context;
  const isDeal = category.type === 'deal';
  const background = isDeal ? (theme?.dealBg ?? 'transparent') : (category.background ?? theme.white ?? 'white');
  const color = category.color ?? theme.black ?? '#000000';
  const titleColor = category?.title?.color ?? color;

  const styles = `background: ${background}; color: ${color}; ${category.styles || ''}`;

  const queryIndex = category.queryIndex === undefined ? id : category.queryIndex;
  const catLinkQuery = queries.categoryLinks && queryIndex !== null ? queries.categoryLinks[queryIndex] : '';
  const ctaHref = category.href ?? (catLinkQuery ? add_utm(catLinkQuery) : '');
  const ctaButtonHref =
    typeof category.cta === 'object' && category.cta?.href ? getCategoryLink(category.cta.href) : ctaHref;
  
  const showTitle = category?.title?.show !== false && category.name;

  const TitleElement = !showTitle
      ? ''
      : category.title?.variant === 'box'
        ? TitleBox({
            category,
            title: category.title,
            href: ctaHref,
            ctaText: getPhrase(category.title.box?.link?.phrase ?? 'Shop now'),
            type,
            theme,
          })
        : `
        ${category.title?.spaceBefore ? Space({ insideTr: true, className: category.title.spaceBefore }) : ''}
      
        <tr>
          <td class="${category?.title?.tdClass ?? 'newsletterContainer'}">
            ${Paragraph({
              text: category.name,
              color: titleColor,
              background: background,
              align: category.title?.align ?? 'left',
              insideTable: true,
              spanStyle: `color: ${titleColor};${category?.title?.style ?? ''}`,
              tableContainer: false,
              className: category.title?.className ?? 'categoryTitle',
            })}
          </td>
        </tr>

        ${category.title?.spaceAfter ? Space({ insideTr: true, className: category.title.spaceAfter }) : Space({ insideTr: true, className: 'newsletterBottom15px' })}
        `;

  const ImageElement = category.src
    ? ImageWithLink({
        href: category.imageHref ?? ctaHref,
        src: category.src,
        insideTr: true,
        tdClass: categoryImageTdClass,
        background,
        type,
      })
    : '';

  const ParagraphElement = category?.paragraph?.show
    ? `
      ${category.paragraph.spaceBefore ? Space({ insideTr: true, className: category.paragraph.spaceBefore }) : ''}

      <tr>
        <td>
          ${Paragraph({
            text: category.paragraphText ?? (queryIndex !== null ? queries?.paragraphs?.[queryIndex] : undefined) ?? 'Translation not found',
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
    : category?.paragraph?.spaceAfter
      ? Space({ insideTr: true, className: category.paragraph.spaceAfter })
      : '';

  const paragraphPositionRaw = category?.paragraph?.position ?? 'beforeProducts';
  const paragraphPosition =
    paragraphPositionRaw === 'underProducts'
      ? 'afterProducts'
      : paragraphPositionRaw === 'underCategoryImage' || paragraphPositionRaw === 'afterCategoryImage'
        ? 'afterImg'
        : paragraphPositionRaw === 'above'
          ? 'beforeImg'
          : paragraphPositionRaw;

  const SpaceBeforeProducts = category?.spaceBeforeProducts
    ? Space({ insideTr: true, className: category.spaceBeforeProducts })
    : '';

  const ctaSrc = typeof category.cta === 'object' && category.cta?.src ? category.cta.src : null;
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
          background,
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
          freebieSettings: category?.freebie ?? {},
          ctaSrc,
          theme,
          disableHighPrice,
          combineOfferParts: category?.combineOfferParts ?? false,
          ctaSettings: category?.cta ?? {},
          offerSettings: category?.offer ?? {},
          offerSpaceAfter: category?.offerSpaceAfter ?? '',
          tdClass: category?.tdClass ?? 'newsletterContainer',
          displayType: category?.displayType ?? '2col',
          tileBgColor: category?.tileBgColor,
          tileTextColor: category?.tileTextColor,
          tileSettings: category?.tile,
        })
      : '';

  const insideBannerHref = (() => {
    const href = category?.insideBanner?.link?.href;
    if (!href) return '';
    if (typeof href === 'string') return getCategoryLink(href, { suppressWarning: true });

    const url = typeof href.href === 'string' ? href.href : computeValue(href)?.href;
    return url ? add_utm(url) : '';
  })();

  const insideBannerSrc = (() => {
    let src = category?.insideBanner?.image?.src ?? category?.insideBanner?.image;
    while (src && typeof src === 'object' && 'src' in src) src = src.src;
    return typeof src === 'string' ? src : '';
  })();

  const insideBannerElement = category?.insideBanner
    ? `
      ${category.insideBanner?.spaceAfter ? Space({ insideTr: true, className: category.insideBanner?.spaceAfter }) : ''}
      ${
        insideBannerSrc && insideBannerHref
          ? ImageWithLink({
              href: insideBannerHref,
              src: insideBannerSrc,
              insideTr: true,
              tdClass: categoryImageTdClass ?? category.insideBanner?.tdClass,
              type,
            })
          : ''
      }
      ${category.insideBanner?.spaceBefore ? Space({ insideTr: true, className: category.insideBanner?.spaceBefore }) : ''}
    `
    : '';

  const INSIDE_BANNER_POSITIONS = [
    'beforeTitle',
    'afterTitle',
    'beforeParagraph',
    'afterParagraph',
    'beforeImg',
    'afterImg',
    'beforeProducts',
    'afterProducts',
    'beforeCta',
    'afterCta',
  ];
  let insideBannerPosition = category?.insideBanner?.position ?? 'afterImg';
  if (!INSIDE_BANNER_POSITIONS.includes(insideBannerPosition)) {
    const message = `Category "${category.name}": insideBanner position "${insideBannerPosition}" is not supported (${INSIDE_BANNER_POSITIONS.join(', ')}). Using afterImg.`;
    toast.error(message, { id: message });
    insideBannerPosition = 'afterImg';
  }
  const bannerAt = (position) => (insideBannerPosition === position ? insideBannerElement : '');
  const withBanner = (name, element) => `${bannerAt(`before${name}`)}${element}${bannerAt(`after${name}`)}`;

  const ParagraphWithBanner = withBanner('Paragraph', ParagraphElement);
  const ParagraphBeforeImg = paragraphPosition === 'beforeImg' ? ParagraphWithBanner : '';
  const ParagraphAfterImg = paragraphPosition === 'afterImg' ? ParagraphWithBanner : '';
  const ParagraphBeforeProducts = paragraphPosition === 'beforeProducts' ? ParagraphWithBanner : '';
  const ParagraphAfterProducts = paragraphPosition === 'afterProducts' ? ParagraphWithBanner : '';

  // Object-format cta uses categoryButton from queries; fallback is TRANSLATION NOT FOUND (not a phrase)
  const ctaText =
    category.ctaText ??
    (typeof category.cta === 'object'
      ? (category.cta?.text ?? (category.cta?.phrase ? getPhrase(category.cta.phrase) : 'TRANSLATION NOT FOUND'))
      : category.cta?.phrase
        ? getPhrase(category.cta.phrase)
        : (getPhrase('See more') ?? 'TRANSLATION NOT FOUND'));
  const ctaVariant = typeof category.cta === 'object' && category.cta?.variant ? category.cta.variant : 'filled';

  // CTAElement only renders for non-deal categories
  const CTAElement =
    category.cta && !isDeal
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
        fontWeight: category?.cta?.fontWeight,
      })}
      ${category?.cta?.spaceBefore ? Space({ insideTr: true, className: category.cta.spaceBefore }) : ''}
    `
      : '';

  let ctaPos = 'afterProducts';

  if (category?.ctaPosition) ctaPos = category.ctaPosition;

  const titlePos = category.title?.position ?? 'beforeImg';
  const TitleWithBanner = withBanner('Title', TitleElement);
  const CTAWithBanner = withBanner('Cta', CTAElement);

  const ConditionElement =
    !isDeal && category.showCondition && queries?.condition
      ? `
      ${Space({ insideTr: true, className: 'newsletterBottom20px' })}
      <tr>
        <td align="center" class="newsletterContainer" style="text-align: center;">
          <span class="conditionText" style="font-size: 11px; color: #777777; line-height: 1.4; display: block;">
            ${Array.isArray(queries.condition) ? queries.condition.join('<br>') : queries.condition}
          </span>
        </td>
      </tr>
    `
      : '';

  return `
  <tr>
    <td style="${styles}" bgcolor="${background}">
      <table style="${styles}" bgcolor="${background}" cellspacing="0" cellpadding="0" border="0" width="100%">
        ${
          !isDeal && (category.paddingTop == null || category.paddingTop > 0)
            ? Space({
                insideTr: true,
                className: `newsletterBottom${category.paddingTop ?? (id === 0 ? 45 : 35)}px`,
              })
            : ''
        }

        ${titlePos === 'beforeImg' ? TitleWithBanner : ''}

        ${ParagraphBeforeImg}

        ${withBanner('Img', ImageElement)}

        ${ParagraphAfterImg}

        ${titlePos === 'afterImg' ? TitleWithBanner : ''}

        ${ParagraphBeforeProducts}

        ${SpaceBeforeProducts}

        ${ctaPos === 'afterParagraph' ? CTAWithBanner : ''}

        ${withBanner('Products', ProductsElement)}

        ${ParagraphAfterProducts}

        ${ConditionElement}

        ${ctaPos === 'afterProducts' ? CTAWithBanner : ''}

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
      </table>
    </td>
  </tr>
  `;
};

const renderBody = async ({
  categoryType,
  prodSettings = {},
  align = 'left',
  theme = {},
  disableHighPrice = false,
  combineOfferParts = false,
  ctaSettings = {},
  offerSettings = {},
  offerSpaceAfter = '',
  tdClass = 'newsletterContainer',
  displayType = '2col',
  tileBgColor = '',
  tileTextColor = '',
  gridSize = 'normal',
  tileSettings = {},
  ...options
}) => {
  const rendererName = categoryType ? categoryType.toLowerCase() : 'default';

  const props = {
    ...options,
    renderType: options.type,
    prodSettings,
    align,
    theme,
    disableHighPrice,
    combineOfferParts,
    ctaSettings,
    offerSettings,
    offerSpaceAfter,
    tdClass,
    displayType,
    tileBgColor,
    tileTextColor,
    gridSize,
    tileSettings,
  };

  try {
    const renderer = await import(`./category/${rendererName}.js`);
    return renderer.render(props);
  } catch (error) {
    toast.error(
      `Category type "${categoryType}" not found. Falling back to default renderer.`,
    );
    console.error(error.message);

    const fallback = await import('./category/default.js');

    return fallback.render({
      products: props.products,
      freebies: props.freebies,
      showPrices: props.showPrices,
      showNames: props.showNames,
      gapBetweenHorizontal: props.gapBetweenHorizontal,
      gapBetweenVertical: props.gapBetweenVertical,
      align: props.align,
      queries: props.queries,
      insideContainer: props.insideContainer,
      color: props.color,
      id: props.id,
      imageSide: props.imageSide,
      freebiesPerRow: props.freebiesPerRow,
      links: props.links,
      getPhrase: props.getPhrase,
      renderType: props.renderType,
      theme: props.theme,
    });
  }
};
