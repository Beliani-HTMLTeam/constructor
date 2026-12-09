import { createTemplates } from './shared/createTemplates.js';
import { generateLinks } from './shared/generateLinks.js';
import { createImages } from './shared/createImages.js';
import { getCampaignInfo } from './shared/getCampaignInfo.js';
import { mapProducts } from './shared/mapProducts.js';
import { theme } from './shared/theme';

// Product tiles:
// - gap above the name + under the price: 20px on desktop AND mobile
//   (newsletterBottom20px drops to 10px on mobile, so tiles use their own class)
// - mobile: keep the old price on the same line as the price (like desktop) and drop the
//   empty reserved line, so every tile is name + one price line + 20px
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

const tableQueries = [
  { name: 'TopImageTitle', tableRange: '16:17' },
  { name: 'intro', tableRange: '19' },
  { name: 'condition', tableRange: '20:21' },
  {
    name: 'timer_title',
    tableRange: '11',
    tableName: '01.12.26 - Advent Calendar',
  },
  {
    name: 'timer',
    tableRange: '12:13',
    tableName: '01.12.26 - Advent Calendar',
  },
];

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
  cta: {
    variant: 'underline',
    color: index % 2 === 0 ? theme.cozyBrown[100] : theme.white,
    transform: 'none',
    phrase: 'Shop now',
    spaceAfter: 'newsletterBottom35px',
    spaceBefore: 'newsletterBottom80px',
    tdClass: 'newsletterContainer35px',
    transform: 'none',
  },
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
  deadline: '2026-12-21',
  utmContent: 'advent_inside_banner',
  joinTexts: true,
  cta: {
    phrase: 'See more',
    textOverrides: {
      fi: 'Avaa luukku',
    },
  },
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
    cta: {
      variant: 'underline',
      color: theme.cozyBrown[100],
      phrase: 'Shop now',
      spaceBefore: 'newsletterBottom80px',
      tdClass: 'newsletterContainer',
      bg: theme.cozyBrown[100],
      borderColor: theme.cozyBrown[100],
      borderWidth: '15px 45px',
      transform: 'none',
      align: 'center',
      textOverrides: {
        fi: 'Tutustu valikoimaan',
      },
    },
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
