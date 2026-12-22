import { Footer } from './Footer.js';
import { Header } from './Header.js';

// handlers:
import { TopImageTitleHandler } from './handlers/_TopImageTitle.js';
import { TopImageHandler } from './handlers/_TopImage.js';
import { IntroHandler } from './handlers/_Intro.js';
import { TimerHandler } from './handlers/_Timer.js';
import { CategoriesHandler } from './handlers/_Categories.js';
import { SoonEndingBannersHandler } from './handlers/_SoonEndingBanners.js';
import { getIntroCtaHref } from './helpers/getIntroCtaHref.js';
import { ImageWithLink } from './components/ImageWithLink.js';
import { TopImageSubtitleHandler } from './handlers/_TopImageSubtitle.js';
import { TopImageUpHandler } from './handlers/_TopImageUp.js';
import { getTimerLinks } from './helpers/getTimerLinks.js';
import { FOOTER_THEMES } from '@/components/footer_new.js';

const Friday = async ({
  links,
  queries,
  shop,
  country,
  type,
  id,
  categories,
  background,
  color,
  selectedCampaign,
  date,

  // campaign elements
  Inside,
  intro,
  timer,
  TopImageTitle_data,
  TopImage_data,
  TopImageSubtitle_data,
  TopImageUp_data,

  // functions passed:
  getHeader,
  getFooter,
  getCategoryLink,
  getCategoryTitle,
  getPhrase,
  getProductById,
  add_utm,

  footer_theme,
  // false = no footer (e.g. landing pages). Set per template entry; default shows it.
  showFooter = true,
}) => {
  // console.log(categories);

  console.log("advent:", queries)
  const HeaderElement = Header({ getHeader, country, background, type, id });

  const seeMore = getPhrase('See more');
  const shopLimitedTimeDeals = getPhrase('Shop limited-time deals');
  const shopNow = getPhrase('Shop now');

  // optional: TopImageUp_data.position = 'top' (default) | 'beforeTopImage'
  const TopImageUpElement = TopImageUpHandler({ links, TopImageUp_data });
  const topImageUpPosition = TopImageUp_data?.position ?? 'top';
  const TopImageUpAtTop = topImageUpPosition === 'top' ? TopImageUpElement : '';
  const TopImageUpBeforeTopImage = topImageUpPosition === 'beforeTopImage' ? TopImageUpElement : '';

  // optional: TopImageSubtitle_data.position = 'top' (default) | 'afterTopImage' | 'afterTopImageTitle'
  const TopImageSubtitleElement = TopImageSubtitleHandler({ links, TopImageSubtitle_data });
  const topImageSubtitlePosition = TopImageSubtitle_data?.position ?? 'top';
  const TopImageSubtitleAtTop = topImageSubtitlePosition === 'top' ? TopImageSubtitleElement : '';
  const TopImageSubtitleAfterTopImage = topImageSubtitlePosition === 'afterTopImage' ? TopImageSubtitleElement : '';
  const TopImageSubtitleAfterTopImageTitle = topImageSubtitlePosition === 'afterTopImageTitle' ? TopImageSubtitleElement : '';

  const TopImageTitleElement = TopImageTitleHandler({ links, queries, TopImageTitle_data, type, country });

  const TopImageTitleAfterTopImageElement = TopImageTitle_data?.position === 'afterTopImage' ? TopImageTitleElement : '';
  const TopImageTitleBeforeTopImageElement = TopImageTitle_data?.position !== 'afterTopImage' ? TopImageTitleElement : '';
  if(links?.TopImage_href == 'Home Page') {
    links.TopImage_href = getCategoryLink('https://www.beliani.ch');
  }
  const TopImageElement = TopImageHandler({ links, TopImage_data, type });

  const introCta_href = getIntroCtaHref({
    links,
    queries,
    categories,
    add_utm,
    getCategoryLink,
  });

  const introCtaText = intro?.cta?.phrase ? getPhrase(intro?.cta?.phrase) : shopNow;
  const IntroElement = IntroHandler({ intro, queries, introCta_href, introCtaText: intro?.cta?.overrides?.[country] ?? introCtaText, getCategoryLink, links, type });

const TimerElement = await TimerHandler({
  Inside,
  queries,
  links:  getTimerLinks({ links, timer, type }),
  timer,
  shopNow,
  country,
  type,
  shop,
  getProductById,
  getCategoryLink,
  getPhrase,
  add_utm,
});
  const introPosition = intro?.position ?? 'afterTopImage';
  const timerPosition = Inside?.position ?? 'beforeCategories';

  const TimerAtTop = timerPosition === 'top' ? TimerElement : '';
  const TimerAfterTiT = timerPosition === 'afterTiT' ? TimerElement : '';
  const TimerBeforeCategories = timerPosition === 'beforeCategories' ? TimerElement : '';
  const TimerAfterCategories =
    timerPosition === 'afterCategories' || timerPosition === 'underCategories' ? TimerElement : '';
  const hasTimer = Boolean(TimerElement);

  const safeCategories = Array.isArray(categories) ? categories : [];
  const freebiesIndex = safeCategories.findIndex((category) => String(category?.type).toLowerCase() === 'deal');

  const categoriesBeforeIntro =
    introPosition === 'afterFreebies' && freebiesIndex >= 0
      ? safeCategories.slice(0, freebiesIndex + 1)
      : safeCategories;
  const categoriesAfterIntro =
    introPosition === 'afterFreebies' && freebiesIndex >= 0 ? safeCategories.slice(freebiesIndex + 1) : [];

  const categoriesSharedProps = {
    getProductById,
    getCategoryLink,
    getCategoryTitle,
    queries,
    add_utm,
    links,
    type,
    country,
    getPhrase,
  };

  const CategoriesBeforeIntroElement = await CategoriesHandler({
    categories: categoriesBeforeIntro,
    ...categoriesSharedProps,
  });
  const CategoriesAfterIntroElement = await CategoriesHandler({
    categories: categoriesAfterIntro,
    ...categoriesSharedProps,
  });

  const isAfterFreebies = introPosition === 'afterFreebies';
  const isAfterTimer = introPosition === 'afterTimer' && hasTimer;
  const IntroAfterTopImageElement = isAfterFreebies || isAfterTimer ? '' : IntroElement;
  const IntroAfterFreebiesElement = introPosition === 'afterFreebies' ? IntroElement : '';
  const IntroAfterTimerBeforeCategoriesElement =
    isAfterTimer && timerPosition === 'beforeCategories' ? IntroElement : '';
  const IntroAfterTimerAfterCategoriesElement =
    isAfterTimer && (timerPosition === 'afterCategories' || timerPosition === 'underCategories') ? IntroElement : '';
		
	let hasSmallTilesCategory = false;

	if (categories.find((cat) => cat?.type === 'small-tiles' && !cat?.tiles?.dimensions)) {
		hasSmallTilesCategory = true;
	}

	const FooterElement = showFooter
		? Footer({ getFooter, getCategoryLink, getCategoryTitle, queries, country, type, id, hasSmallTilesCategory, selectedCampaign, date, theme: footer_theme })
		: '';

  return `
    ${HeaderElement}

    <table cellspacing="0" cellpadding="0" border="0" align="center" width="100%" style="max-width: 650px; width: 100%; background-color: ${background}; color: #000; border-collapse: collapse; mso-table-lspace: 0pt; mso-table-rspace: 0pt;" ${background ? `bgcolor="${background}"` : ''} id="newsletter">
      ${TopImageUpAtTop}

      ${TopImageSubtitleAtTop}

      ${TimerAtTop}

      ${TopImageTitleBeforeTopImageElement}

      ${TimerAfterTiT}

      ${TopImageUpBeforeTopImage}

      ${TopImageElement}

      ${TopImageSubtitleAfterTopImage}

      ${TopImageTitleAfterTopImageElement}

      ${TopImageSubtitleAfterTopImageTitle}

      ${IntroAfterTopImageElement}

      ${TimerBeforeCategories}

      ${IntroAfterTimerBeforeCategoriesElement}

      ${CategoriesBeforeIntroElement}

      ${IntroAfterFreebiesElement}

      ${CategoriesAfterIntroElement}

      ${TimerAfterCategories}

      ${IntroAfterTimerAfterCategoriesElement}

     ${FooterElement ? `<tr>
        <td valign="top" style="padding:0;border:0; background-color: ${FOOTER_THEMES[footer_theme].frame || '#FFCCB7'};" bgcolor="${FOOTER_THEMES[footer_theme].frame || '#FFCCB7'}">
               ${FooterElement}
        </td>
      </tr>` : ''}
    </table>
      
  `;
};

export { Friday };
