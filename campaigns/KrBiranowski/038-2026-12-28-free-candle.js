import { createTemplates } from './shared/createTemplates.js';
import { generateLinks } from './shared/generateLinks.js';
import { createImages } from './shared/createImages.js';
import { getCampaignInfo } from './shared/getCampaignInfo.js';
import { mapProducts } from './shared/mapProducts.js';
import { filledCta } from './shared/cta.js';
import { createTableQueries } from './shared/createTableQueries.js';
import { theme } from './shared/theme.js';

// Main
const campaignInfo = getCampaignInfo('20261228');
const campaignTranslationsSheet = campaignInfo.sheet('28.12.26 - Free Candle');
const image = createImages(getImageUrl, campaignInfo.dateString, translateImage);

const tableQueries = createTableQueries({
  offer: '25:26',
  offer_date: '27',
  offer_code: '28',
  freebie_teaser: '29',
  intro: '30:31',
  categories: '32:35',
  paragraphs: '36:39',
  condition: '40:42',
});

const links = generateLinks({
  date: campaignInfo.dateString,
  custom: {
    Intro_cta_href: 'https://www.beliani.ch/',
  },
});

const topImage_data = image('{date}_topImage.gif');

const catData = [
  {
    name: 'Rest well',
    href: 'https://www.beliani.ch/bedroom-furniture/',
  },
  {
    name: 'Read more',
    href: 'https://www.beliani.ch/armchairs/',
  },
  {
    name: 'Come together',
    href: 'https://www.beliani.ch/tables/extending-tables/',
  },
  {
    name: 'Stay focused',
    href: 'https://www.beliani.ch/desks/',
  },
];

const prodData = mapProducts(image, [
  { name: 'Free', ids: ['408793', '409383', '408914', '409176'] },
  ['676227', '659368', '463530', '501032'],
  ['564214', '590543', '637672', '643052'],
  ['28026', '442799', '648472', '719917'],
  ['444594', '702666', '850975', '851020'],
]);

let categories = catData.map((cat, index) => ({
  name: cat.name,
  src: image(`{date}_Cat{index}.jpg`, { index: index + 1 }),
  spaceBefore: false,
  href: cat.href,
  imageProductId: cat.imageProductId,
  skipLinkTranslation: true,
  background: index % 2 === 0 ? theme.warmYellow[15] : theme.softPeach[100],
  color: theme.black,
  type: 'grid',
  spaceAfter: 0,
  ctaPosition: 'afterProducts',
  cta: filledCta({
    spaceBefore: index === catData.length - 1 ? 'newsletterBottom45px' : 'newsletterBottom80px',
    align: 'center',
    textOverrides: {
      fi: 'Tutustu valikoimaan',
    },
  }),
  paddingTop: false,
  title: {
    show: true,
    position: 'beforeImg',
    align: 'left',
    tdClass: 'newsletterContainer',
    spaceBefore: 'newsletterBottom35px',
    spaceAfter: 'newsletterBottom35px',
    style: `font-weight: 600;`,
  },
  paragraph: {
    show: true,
    spaceBefore: 'newsletterBottom35px',
  },
  product: {
    prices: true,
    align: 'left',
    color: theme.black,
    spaceBefore: 'newsletterBottom35px',
    outsideSpace: false,
    tdClass: 'newsletterContainer',
    lowPriceColor: theme.cozyBrown[100],
    highPriceColor: theme.cozyBrown[100],
    name: true,
  },
  products: prodData[index + 1],
}));

categories = [
  {
    copyCodeWeb: true,
    paragraph: {
      spaceAfter: '',
    },
    paddingTop: '0',
    type: 'deal',
    skipQuery: true,
    background: theme.primary,
    color: theme.black,
    spaceAfter: false,
    spaceColor: theme.softPeach[100],
    combineOfferParts: false,
    offer: {
      background: theme.warmYellow[15],
      labelColor: theme.cozyBrown[100],
      labelUppercase: false,
      labelWeight: 400,
      headlineColor: theme.black,
      textColor: theme.black,
      dateColor: theme.black,
      dateCase: 'normal',
      spaceBefore: 'newsletterBottom35px',
      labelSpaceAfter: 'newsletterBottom10px',
      headlineSpaceAfter: 'newsletterBottom15px',
      textSpaceAfter: 'newsletterBottom20px',
      ctaSpaceAfter: 'newsletterBottom15px',
      spaceAfter: 'newsletterBottom35px',
      cta: filledCta({ borderWidth: '12px 30px', fontWeight: 'regular' }), // 'regular' | 'semibold' | 'bold'
    },
    freebie: {
      subtype: 'grid',
      joinNameTeaser: true,
      background: theme.softPeach[100],
      lineColor: '#E3CCCC',
      titleCase: 'normal',
      lowPriceColor: theme.cozyBrown[100],
      highPriceColor: theme.cozyBrown[100],
      spaceBefore: 'newsletterBottom40px',
      titleSpaceAfter: 'newsletterBottom10px',
      itemSpace: 'newsletterBottom15px',
      spaceAfter: 'newsletterBottom45px',
    },
    freebies: [prodData[0]],
  },
  ...categories,
];

const templateSettings = {
  background: theme.white,
  color: theme.black,
  template: templates.MondayNew,
  topImage_data,
  shopByCategory: false,
  disableTopImageTitle: true,
  intro: {
    renderImage: true,
    color: theme.black,
    backgroundColor: theme.warmYellow[15],
    alignment: 'center',
    spaceTop: 'newsletterBottom35px',
    spaceBottom: 'newsletterBottom45px',
    paragraphSpace: 'newsletterBottom35px',
    position: 'afterFreebies',
    secondaryLink: false,
    cta: filledCta({
      spaceBefore: 'newsletterBottom80px',
      align: 'center',
      textOverrides: {
        fi: 'Tutustu valikoimaan',
      },
    }),
    disableLine: true,
    containerClass: 'newsletterContainer',
    options: {
      titleClass: 'introTitleNormal',
      titleFontWeight: 'semibold',
      paragraphClass: 'introParagraphNormal',
    },
  },
};

export default new entities.Campaign({
  startId: '51139',
  name: `${campaignInfo.name} - Free candle`,
  date: campaignInfo.date,
  issueCardId: '570877',
  lpId: '34137',
  alarm: {
    isActive: false,
  },
  isArchive: false,
  optimizeImg: true,
  version: 'new',
  figmaUrl: 'https://www.figma.com/design/GGk082KcOWtb83bZnH2ChD/',
  templates: createTemplates({
    types,
    theme,
    translationsSpreadsheet: campaignTranslationsSheet,
    categories,
    links,
    tableQueries,
    shared: templateSettings,
    newsletter: {
      css: types.CSS.NS_AI_NEW,
      optimizeCss: true,
    },
    landing: {
      css: types.CSS.LP_AI_NEW,
      disableKlarna: ['SI', 'HR'],
    },
  }),
});
