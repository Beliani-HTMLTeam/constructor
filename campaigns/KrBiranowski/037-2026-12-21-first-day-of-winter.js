import { createTemplates } from './shared/createTemplates.js';
import { generateLinks } from './shared/generateLinks.js';
import { createImages } from './shared/createImages.js';
import { getCampaignInfo } from './shared/getCampaignInfo.js';
import { mapProducts } from './shared/mapProducts.js';
import { underlineCta } from './shared/cta.js';
import { createTableQueries } from './shared/createTableQueries.js';
import { theme } from './shared/theme.js';

const additionalCss = `
.productGap20px { padding-bottom: 20px; }

@media screen and (max-width:768px) {
  .newsletterProductLowPrice { white-space: nowrap; }
  .newsletterProductHighPrice { display: inline !important; white-space: nowrap; }
  .newsletterProductHighPriceEmpty { display: none !important; }
}
`;
const additionalCssLp = `
#newsletter .productGap20px { padding-bottom: 20px; }

@media screen and (max-width:768px) {
  #newsletter .newsletterProductLowPrice { white-space: nowrap; }
  #newsletter .newsletterProductHighPrice { display: inline !important; white-space: nowrap; }
  #newsletter .newsletterProductHighPriceEmpty { display: none !important; }
}
`;

// Main
const campaignTranslationsSheet = '2026::21.12.26 - First day of winter';
const campaignInfo = getCampaignInfo('20261221');
const image = createImages(getImageUrl, campaignInfo.dateString, translateImage);

const adventQueries = [
  { name: 'timer_title', tableRange: '11', tableName: '01.12.26 - Advent Calendar' },
  { name: 'timer', tableRange: '12:13', tableName: '01.12.26 - Advent Calendar' },
];

const tableQueries = createTableQueries(
  {
    TopImageTitle: '16:17',
    intro: '19',
    condition: '20:21',
  },
  adventQueries
);

const links = generateLinks({
  date: campaignInfo.dateString,
  custom: {
    Intro_cta_href: 'https://www.beliani.ch/home-accessories/textiles/',
    Timer_href: 'content/lp26-12-01',
  },
});

const topImage_data = image('{date}_topImage.jpg', {
  translate: true,
});

const catData = [
  {
    name: 'Scatter cushions',
    href: 'https://www.beliani.ch/accessories-decor/home-scatter-cushions/',
    imageProductId: '844968',
  },
  {
    name: 'Lighting',
    href: 'https://www.beliani.ch/lighting/',
    imageProductId: '677069',
  },
  {
    name: 'Blankets',
    href: 'https://www.beliani.ch/home-accessories/textiles/blankets-and-throws/',
    imageProductId: '572094',
  },
  {
    name: 'Rugs',
    href: 'https://www.beliani.ch/rugs/',
    imageProductId: '835957',
  },
];

const prodData = mapProducts(image, [
  ['693127', '257993', '495439', '845031'],
  ['854094', '854128', '854091', '855036'],
  ['230601', '266956', '291467', '351455'],
  ['647029', '454968', '820097', '836062'],
]);

let categories = catData.map((cat, index) => ({
  name: cat.name,
  src: image(`{date}_Cat{index}.jpg`, { index: index + 1 }),
  spaceBefore: 'newsletterBottom80px',
  href: cat.href,
  imageProductId: cat.imageProductId,
  skipLinkTranslation: true,
  background: index % 2 === 0 ? '#F7EAE9' : '#892626',
  color: index % 2 === 0 ? theme.black : theme.white,
  type: 'grid',
  spaceAfter: 0,
  tdClass: 'newsletterContainer35px',
  ctaPosition: 'afterProducts',
  cta: underlineCta({
    color: index % 2 === 0 ? theme.cozyBrown[100] : theme.white,
    spaceAfter: 'newsletterBottom35px',
    spaceBefore: 'newsletterBottom80px',
  }),
  paddingTop: index === 0 ? 60 : 80,
  title: {
    show: true,
    variant: 'box',
    position: 'afterImg',

    image: {
      mode: 'slices',
      src: index % 2 === 0
        ? image('snowfall_peach.gif')
        : image('snowfall_cozy_brown.gif'),
      space: false,
    },
    box: {
      space: 'newsletterBottom35px',
      gap: 'newsletterBottom15px',
      tdClass: 'newsletterContainer35px',
      bg: index % 2 === 0 ? '#892626' : '#F7EAE9',
      color: index % 2 === 0 ? theme.white : theme.cozyBrown[100],
    },
    align: 'center',
    tdClass: 'newsletterContainer35px',
    spaceBefore: false,
    spaceAfter: false,
    style: `font-weight: 600;`,
  },
  paragraph: { show: false },
  product: {
    prices: true,
    align: 'center',
    background: index % 2 === 0 ? '#F7EAE9' : theme.cozyBrown[85],
    color: theme.black,
    insideColor: theme.white,
    spaceBefore: null,
    outsideSpace: 'newsletterBottom35px',
    gapBetweenVertical: 'productGap20px', // above the name + under the price (see additionalCss)
    tdClass: 'newsletterContainer35px',
    lowPriceColor: theme.black,
    highPriceColor: theme.black,
    name: true,
  },
  products: prodData[index],
}));

const timer = {
  deadline: campaignInfo.isoDate,
  utmContent: 'advent_inside_banner',
  joinTexts: true,
  cta: underlineCta({
    phrase: 'See more',
    textOverrides: {
      fi: 'Avaa luukku',
    },
  }),
};

const Inside = {
  type: 'timer',
  position: 'afterTopImage',
  spaceBefore: 'newsletterBottom35px',
  spaceBeforeBackground: '#F7EAE9',
  spaceAfter: false,
  spaceAfterBackground: '#F7EAE9',
  color: theme.timerCozyBrown.color,
  backgroundColor: theme.timerCozyBrown.bg,
  unitBackground: theme.timerCozyBrown.unitBg,
};

const templateSettings = {
  background: theme.white,
  color: theme.black,
  template: templates.MondayNew,
  topImage_data,
  shopByCategory: false,
  disableTopImageTitle: true,
  Inside,
  timer,
  intro: {
    renderImage: true,
    color: theme.black,
    backgroundColor: '#F7EAE9',
    alignment: 'center',
    spaceTop: 'newsletterBottom35px',
    spaceBottom: false,
    paragraphSpace: 'newsletterBottom20px',
    position: 'afterTopImage',
    secondaryLink: false,
    cta: underlineCta({
      color: theme.cozyBrown[100],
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
      paragraphClass: 'introParagraphNormal',
    },
  },
};

export default new entities.Campaign({
  startId: '50593',
  name: `${campaignInfo.name} - First day of winter`,
  date: campaignInfo.date,
  issueCardId: '565578',
  lpId: '33811',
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
      additionalCss,
      optimizeCss: true,
    },
    landing: {
      css: types.CSS.LP_AI_NEW,
      additionalCss: additionalCssLp,
      disableKlarna: ['SI', 'HR'],
    },
  }),
});

