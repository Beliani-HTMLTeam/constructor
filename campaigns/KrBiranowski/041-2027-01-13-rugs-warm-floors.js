import { createTemplates } from './shared/createTemplates.js';
import { generateLinks } from './shared/generateLinks.js';
import { createImages } from './shared/createImages.js';
import { getCampaignInfo } from './shared/getCampaignInfo.js';
import { mapProducts } from './shared/mapProducts.js';
import { filledCta } from './shared/cta.js';
import { createTableQueries } from './shared/createTableQueries.js';
import { theme } from './shared/theme.js';

// Main
const campaignInfo = getCampaignInfo('20270113');
const campaignTranslationsSheet = campaignInfo.sheet('13.01.27 - Rugs: warm floors for winter');
const image = createImages(getImageUrl, campaignInfo.dateString, translateImage);
const evenOdd = (index, first, second) => (index % 2 === 0 ? first : second);

const tableQueries = createTableQueries({
  TopImageTitle: '17:18',
  intro: '20',
  paragraphs: '21:24',
  condition: '25:26',
});

const links = generateLinks({
  date: campaignInfo.dateString,
  custom: {
    Intro_cta_href: 'https://www.beliani.ch/rugs/',
    InsideBanner_href: 'content/lp26-12-27',
  },
});

const TopImageTitle_data = {
  color: theme.black,
  backgroundColor: theme.subtlePeach[100],
  type: 'twoSameLines',
  align: 'center',
};

const insideBanner = {
  position: 'beforeTitle',
  image: { src: createImages(getImageUrl, '20261227', translateImage)('{date}_insideBanner.gif', { translate: true }) },
  link: { href: links.InsideBanner_href },
  spaceBefore: false,
};

const catData = [
  {
    name: 'Wool rugs',
    href: 'https://www.beliani.ch/rugs/wool-rugs/',
  },
  {
    name: 'Modern rugs',
    href: 'https://www.beliani.ch/rugs/modern-rugs/',
  },
  {
    name: 'Jute rugs',
    href: 'https://www.beliani.ch/rugs/jute-rugs/',
  },
  {
    name: 'Doormats',
    href: 'https://www.beliani.ch/rugs/doormats/',
  },
];

const addData = [
  {
    name: 'Runner rugs',
    href: 'https://www.beliani.ch/rugs/runner-rugs/',
  },
  {
    name: 'Kids rugs',
    href: 'https://www.beliani.ch/rugs/childrens-rugs/',
  },
  {
    name: 'Bath mats',
    href: 'https://www.beliani.ch/rugs/bath-mats/',
  },
  {
    name: 'Kilim rugs',
    href: 'https://www.beliani.ch/rugs/kilim-rugs/',
  },
];

const prodData = mapProducts(image, [
  ['425636', '463348', '689959', '423678'],
  ['384365', '689844', '455004', '455203'],
  ['176163', '694386', '685555', '350408'],
  ['457024', '660660', '456375', '456339'],
]);

let categories = catData.map((cat, index) => ({
  name: cat.name,
  src: image(`{date}_Cat{index}.jpg`, { index: index + 1 }),
  spaceBefore: false,
  href: cat.href,
  imageProductId: cat.imageProductId,
  skipLinkTranslation: true,
  background: evenOdd(index, theme.subtlePeach[100], theme.cozyBrown[100]),
  color: evenOdd(index, theme.black, theme.white),
  type: 'grid',
  gapBetweenHorizontal: ['newsletter3ProdsLeft20px', 'newsletter3ProdsCenter20px', 'newsletter3ProdsRight20px'],
  spaceAfter: 0,
  paddingTop: false,
  ctaPosition: 'afterProducts',
  cta: filledCta({
    bg: evenOdd(index, theme.cozyBrown[100], theme.subtlePeach[100]),
    color: evenOdd(index, theme.white, theme.cozyBrown[100]),
    spaceAfter: 'newsletterBottom35px',
    spaceBefore: 'newsletterBottom80px',
    align: 'center',
    fontWeight: 'regular',
    textOverrides: {
      fi: 'Tutustu valikoimaan',
    },
  }),
  title: {
    show: true,
    color: evenOdd(index, theme.black, theme.white),
    position: 'afterImg',
    align: 'center',
    tdClass: 'newsletterContainer',
    spaceBefore: 'newsletterBottom35px',
    spaceAfter: 'newsletterBottom15px',
    className: 'categoryTitle',
    style: `font-weight: 600;`,
  },
  paragraph: {
    show: true,
    position: 'beforeProducts',
    align: 'center',
    spaceAfter: 'newsletterBottom35px',
  },
  product: {
    prices: true,
    name: true,
    align: 'center',
    color: theme.black,
    background: evenOdd(index, theme.subtlePeach[100], theme.cozyBrown[100]),
    insideColor: theme.white,
    spaceBefore: false,
    spaceAfter: 'newsletterBottom15px',
    gapBetweenVertical: true,
    outsideSpace: 'newsletterBottom20px',
    tdClass: 'newsletterContainer',
    lowPriceColor: theme.black,
    highPriceColor: theme.black,
  },
  products: prodData[index],
  insideBanner: index === 0 ? insideBanner : undefined,
}));

categories = [
  ...categories,
  {
    name: 'This may also interest you',
    background: theme.white,
    color: '#000000',
    type: 'categorytiles',
    displayType: '2col-img',
    cta: false,
    spaceAfter: 'newsletterBottom80px',
    tileBgColor: theme.white,
    tileTextColor: theme.black,
    paddingTop: 5,
    showTileNames: true,
    tdClass: 'newsletterContainer30px',
    title: {
      show: true,
      align: 'center',
      spaceBefore: 'newsletterBottom50px',
      spaceAfter: 'newsletterBottom40px',
    },
    paragraph: { show: false },
    tile: {
      spaceBetweenTiles: 'newsletterContainer15px',
      bottomTileSpace: 'newsletterBottom15px',
    },
    tiles: addData.map((tile, index) => ({
      ...tile,
      src: image('{date}_Add{index}.jpg', {
        index: index + 1,
        translate: true,
      }),
    })),
  },
];

const templateSettings = {
  background: theme.subtlePeach[100],
  color: theme.black,
  template: templates.MondayNew,
  TopImageTitle_data,
  disableTopImage: true,
  shopByCategory: false,
  disableTopImageTitle: false,
  intro: {
    renderImage: true,
    color: theme.black,
    backgroundColor: theme.subtlePeach[100],
    alignment: 'center',
    spaceTop: false,
    spaceBottom: 'newsletterBottom35px',
    titleSpace: 'newsletterBottom35px',
    paragraphSpace: 'newsletterBottom20px',
    position: 'afterTopImage',
    secondaryLink: false,
    cta: filledCta({
      align: 'center',
      fontWeight: 'semibold',
      textOverrides: {
        fi: 'Tutustu valikoimaan',
      },
    }),
    disableLine: true,
    containerClass: 'newsletterContainer',
    options: {
      titleColor: theme.black,
      paragraphColor: theme.black,
      titleFontWeight: 'semibold',
      titleClass: 'introTitleNormal',
      paragraphClass: 'introParagraphNormal',
    },
  },
};

export default new entities.Campaign({
  startId: '51492',
  name: `${campaignInfo.name} - Warm floors for winter`,
  date: campaignInfo.date,
  issueCardId: '574702',
  lpId: '34305',
  alarm: {
    isActive: false,
  },
  isArchive: false,
  optimizeImg: true,
  version: 'new',
  figmaUrl: 'https://www.figma.com/design/RNmWdZukDnGnErMdHfxEp6/',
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

