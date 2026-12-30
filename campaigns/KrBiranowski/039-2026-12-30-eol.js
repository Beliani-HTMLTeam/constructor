import { createTemplates } from './shared/createTemplates.js';
import { generateLinks } from './shared/generateLinks.js';
import { createImages } from './shared/createImages.js';
import { getCampaignInfo } from './shared/getCampaignInfo.js';
import { mapProducts } from './shared/mapProducts.js';
import { filledCta } from './shared/cta.js';
import { createTableQueries } from './shared/createTableQueries.js';
import { theme } from './shared/theme.js';

// Main
const campaignInfo = getCampaignInfo('20261230');
const campaignTranslationsSheet = campaignInfo.sheet('30.12.26 - EOL');
const image = createImages(getImageUrl, campaignInfo.dateString, translateImage);

const tableQueries = createTableQueries({
  promotion_banner: '19:21',
  intro: '22',
  condition: '23:24',
});

const links = generateLinks({
  date: campaignInfo.dateString,
  custom: {
    Intro_cta_href: 'https://www.beliani.ch/last-pieces/?sort=default',
    InsideBanner_href: 'content/lp26-12-27',
  },
});

const topImage_data = image('{date}_topImage.jpg');

const insideBanner = {
  position: 'beforeTitle',
  image: { src: image('20261227_insideBanner.gif', { translate: true }) },
  link: { href: links.InsideBanner_href },
  spaceBefore: 'newsletterBottom80px',
};

const catData = [
  {
    name: 'Sofas',
    href: 'https://www.beliani.ch/last-pieces/type_sofas',
  },
  {
    name: 'Beds',
    href: 'https://www.beliani.ch/last-pieces/type_beds',
  },
  {
    name: 'Armchairs',
    href: 'https://www.beliani.ch/last-pieces/type_armchairs',
  },
  {
    name: 'Tables',
    href: 'https://www.beliani.ch/last-pieces/type_tables',
  },
  {
    name: 'Chairs',
    href: 'https://www.beliani.ch/last-pieces/type_chairs',
  },
  {
    name: 'Lighting',
    href: 'https://www.beliani.ch/last-pieces/type_lamps',
  },
  {
    name: 'Rugs',
    href: 'https://www.beliani.ch/last-pieces/type_rugs',
  },
];

const prodData = mapProducts(image, [
  ['733897', '433504', '575914'],
  ['51377', '385988', '434320', '26015'],
  ['717452', '705161', '494349'],
  ['98188', '504459', '212708', '125922'],
  ['178967', '407196', '521797'],
  ['414717', '405995', '397790', '500867'],
  ['31950', '332692', '161215', '334009'],
]);

let categories = catData.map((cat, index) => ({
  name: cat.name,
  src: image(`{date}_Cat{index}.jpg`, { index: index + 1 }),
  spaceBefore: false,
  href: cat.href,
  imageProductId: cat.imageProductId,
  skipLinkTranslation: true,
  background: theme.softPeach[20],
  color: theme.black,
  type: index === catData.length - 1 || index % 2 !== 0 ? 'grid' : '3prods',
  gapBetweenHorizontal: ['newsletter3ProdsLeft20px', 'newsletter3ProdsCenter20px', 'newsletter3ProdsRight20px'],
  spaceAfter: 0,
  paddingTop: false,
  ctaPosition: 'afterProducts',
  cta: filledCta({
    spaceBefore: 'newsletterBottom80px',
    align: 'center',
    fontWeight: 'regular',
    textOverrides: {
      fi: 'Tutustu valikoimaan',
    },
  }),
  title: {
    show: true,
    color: theme.cozyBrown[100],
    position: 'beforeImg',
    align: 'left',
    tdClass: 'newsletterContainer35px',
    spaceBefore: false,
    spaceAfter: 'newsletterBottom20px',
    className: 'categoryTitleLarge',
  },
  paragraph: { show: false },
  product: {
    prices: true,
    align: 'left',
    color: theme.black,
    spaceBefore: 'newsletterBottom35px',
    gapBetweenVertical: 'newsletterBottom20px',
    outsideSpace: false,
    tdClass: 'newsletterContainer35px',
    lowPriceColor: theme.cozyBrown[100],
    highPriceColor: theme.cozyBrown[100],
    name: true,
    breakPrice: index === catData.length - 1 || index % 2 !== 0 ? undefined : ['CZ'],
  },
  products: prodData[index],
  insideBanner: index === 0 ? insideBanner : undefined,
}));

const templateSettings = {
  background: theme.softPeach[20],
  color: theme.black,
  template: templates.MondayNew,
  topImage_data,
  shopByCategory: false,
  disableTopImageTitle: true,
  promotion: {
    position: 'afterTopImage',
    join: [1, 2],
    break: ['chde', 'de', 'at'],
    align: 'center',
    background: theme.cozyBrown[100],
    color: theme.white,
    fontWeight: 'regular',
    percentFontWeight: 'bold',
    spaceTop: 'newsletterBottom35px',
    spaceBottom: 'newsletterBottom35px',
    containerClass: 'newsletterContainer35px',
    lineSpace: 'newsletterBottom20px',
  },
  intro: {
    renderImage: true,
    color: theme.black,
    backgroundColor: theme.softPeach[20],
    alignment: 'center',
    spaceTop: 'newsletterBottom35px',
    spaceBottom: 'newsletterBottom35px',
    paragraphSpace: 'newsletterBottom20px',
    position: 'afterTopImage',
    secondaryLink: false,
    cta: filledCta({
      spaceBefore: 'newsletterBottom80px',
      align: 'center',
      fontWeight: 'semibold',
      textOverrides: {
        fi: 'Tutustu valikoimaan',
      },
    }),
    disableLine: true,
    containerClass: 'newsletterContainer35px',
    options: {
      titleClass: 'introTitleNormal',
      paragraphClass: 'introParagraphNormal',
    },
  },
};

export default new entities.Campaign({
  startId: '51332',
  name: `${campaignInfo.name} - EOL`,
  date: campaignInfo.date,
  issueCardId: '570960',
  lpId: '34221',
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
