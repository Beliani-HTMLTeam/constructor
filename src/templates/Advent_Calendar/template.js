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
import { Space } from './components/Space.js';
import { ImageWithLink } from './components/ImageWithLink.js';

import { AdventConditionsBox } from './components/advent-popup/index.js';
import { AdventIcons } from './components/adventIcons.js';
import { AdventDailyDeals } from './components/adventDailyDeals.js';

const AdventCalendar2026 = async ({
  links,
  queries,
  shop,
  country,
  type,
  id,
  categories,
  background,
  color,

  // campaign elements
  Inside,
  intro,
  timer,
  TopImageTitle_data,
  TopImage_data,
  selectedCampaign,

  // functions passed:
  getHeader,
  getFooter,
  getCategoryLink,
  getCategoryTitle,
  getPhrase,
  getProductById,
  add_utm,
  footer_theme
}) => {
  // console.log(categories);
  console.log("advent:", queries)
  const HeaderElement = Header({ getHeader, country, background, type, id });

  const seeMore = getPhrase('See more');
  const shopLimitedTimeDeals = getPhrase('Shop limited-time deals');
  const shopNow = getPhrase('Shop now');
  const conditions = getFooter('Conditions title');
  const codeCopied = getPhrase('Copy code');

  const TopImageTitleElement = TopImageTitleHandler({ links, queries, TopImageTitle_data, type });
  const TopImageElement = TopImageHandler({ queries, links, TopImage_data, type, getCategoryLink, shopNow , conditions, codeCopied, country  });

  const introCta_href = links.Intro_cta_href.includes("content/") ? links.Intro_cta_href : getIntroCtaHref({
    links,
    queries,
    categories,
    add_utm,
    getCategoryLink,
  });

  // type: the LP gets the landing button (no font-family -> page font Poppins), the newsletter 'Open Sans'
  const IntroElement = IntroHandler({ intro, queries, introCta_href, shopNow, type });
  const TimerElement = TimerHandler({ Inside, queries, links, timer, shopNow, country, type, shop });
  const introPosition = intro?.position ?? 'afterTopImage';
  const timerPosition = Inside?.position ?? 'beforeCategories';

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

  const columnsImage = AdventIcons({
    queries,
    type,
    country,
    href: links?.columnsImage_href,
    tdClass: 'newsletterContainer40px',
  });
  
  const dailyDealsImage = AdventDailyDeals({
    queries,
    type,
    href: links?.daily_deals_href,
    tdClass: 'newsletterContainer40px',
  });

  const isAfterFreebies = introPosition === 'afterFreebies';
  const isAfterTimer = introPosition === 'afterTimer' && hasTimer;
  const IntroAfterTopImageElement = isAfterFreebies || isAfterTimer ? '' : IntroElement;
  const IntroAfterFreebiesElement = introPosition === 'afterFreebies' ? IntroElement : '';
  const IntroAfterTimerBeforeCategoriesElement =
    isAfterTimer && timerPosition === 'beforeCategories' ? IntroElement : '';
  const IntroAfterTimerAfterCategoriesElement =
    isAfterTimer && (timerPosition === 'afterCategories' || timerPosition === 'underCategories') ? IntroElement : '';


  const FooterElement = Footer({ getFooter, getCategoryLink, getCategoryTitle, queries, country, type, id, hasSmallTilesCategory: false, selectedCampaign,  theme: footer_theme  });

  return `
    ${HeaderElement}

    <table cellspacing="0" cellpadding="0" border="0" align="center" width="100%" style="max-width: 650px; width: 100%; background-color: ${background}; color: #000;" id="newsletter">

    <tr><td><table cellspacing="0" cellpadding="0" border="0" width="100%" style="background-color: ${TopImageTitle_data.backgroundColor}; color: ${TopImageTitle_data.color}; text-align: center;">
    <!-- space above the title: font-size / line-height 0 so classic Outlook doesn't add
         an empty text line (~15-18px) on top of the 35px padding -->
    <tr><td class="newsletterBottom35px" style="font-size:0; line-height:0; mso-line-height-rule:exactly;">&nbsp;</td></tr>

    <tr>
      <td style="color: ${TopImageTitle_data.color}; text-align: center;" class="newsletterContainer40px">
        <!-- link inside the heading (a link around a heading becomes an extra empty line in Outlook);
             margins inline + mso-margin-*-alt: Outlook ignores the class margin on headings -->
        ${type === 'newsletter'
          ? `<h4 style="color:${TopImageTitle_data.color}; margin:0; mso-margin-top-alt:0; mso-margin-bottom-alt:0;font-family:'Open Sans', sans-serif;" class="newsletterTitleH1">
          <a style="color: ${TopImageTitle_data.color}; text-decoration: none; font-family:'Open Sans', sans-serif;" class="newsletterHrefTit" href="${links.TopImageTitle_href}">${queries.introTitle}</a>
        </h4>`
          : `<h4 class="newsletterTitleH1">
          <a style="color: ${TopImageTitle_data.color}; text-decoration: none;" class="newsletterHrefTit" href="${links.TopImageTitle_href}">${queries.introTitle}</a>
        </h4>`}
      </td>
    </tr>
  ${IntroAfterTopImageElement}

  ${TopImageElement}

  ${columnsImage}

  ${Space({ insideTr: true, className: "newsletterBottom35px" })}

  ${dailyDealsImage}
  ${Space({ insideTr: true, className: 'newsletterBottom80px' })}

    </table>

    ${type !== 'newsletter' ? AdventConditionsBox({ maxWidth: 650 }) : ''}

    ${type === 'newsletter' ? FooterElement : ''}
    `;
};
// ${SoonEndingBannersHandler({ links, shopLimitedTimeDeals, country })}

export { AdventCalendar2026 };
