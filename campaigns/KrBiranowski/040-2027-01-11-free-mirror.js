import { createTemplates } from './shared/createTemplates.js';
import { generateLinks } from './shared/generateLinks.js';
import { createImages } from './shared/createImages.js';
import { getCampaignInfo } from './shared/getCampaignInfo.js';
import { mapProducts } from './shared/mapProducts.js';
import { filledCta } from './shared/cta.js';
import { createTableQueries } from './shared/createTableQueries.js';
import { theme } from './shared/theme.js';

// Main
const campaignInfo = getCampaignInfo('20270111');
const campaignTranslationsSheet = campaignInfo.sheet('11.01.27 - Hallway Free mirror');
const image = createImages(getImageUrl, campaignInfo.dateString, translateImage);

const tableQueries = createTableQueries({
  offer: '25:26',
  offer_date: '27',
  offer_code: '28',
  freebie_teaser: '29',
  intro: '30:31',
  condition: '32:34',
});

const links = generateLinks({
  date: campaignInfo.dateString,
  custom: {
    Intro_cta_href: 'https://www.beliani.ch/hallway/',
  },
});

const topImage_data = image('{date}_topImage.gif');

const catData = [
  {
    name: 'Hallway seating',
    href: 'https://www.beliani.ch/hallway-seating/',
  },
  {
    name: 'Console tables',
    href: 'https://www.beliani.ch/tables/console-tables/',
  },
  {
    name: 'Shoe cabinets',
    href: 'https://www.beliani.ch/storage/shoe-cabinets/',
  },
  {
    name: 'Coat stands',
    href: 'https://www.beliani.ch/storage/coat-stands/',
  },
];

const prodData = mapProducts(image, [
  { name: 'Free', ids: ['325012', '314485', '314310', '314370'] },
  ['592591', '564765', '518609', '672655'],
  ['682746', '387435', '570208', '601034'],
  ['499403', '651119', '651176', '651004'],
  ['168112', '527288', '527345', '559799'],
]);

let categories = catData.map((cat, index) => ({
  name: cat.name,
  src: image(`{date}_Cat{index}.jpg`, { index: index + 1 }),
  spaceBefore: false,
  href: cat.href,
  imageProductId: cat.imageProductId,
  skipLinkTranslation: true,
  background: index % 2 === 0 ? theme.warmYellow[15] : theme.subtlePeach[100],
  color: theme.black,
  type: 'grid',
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
    color: theme.black,
    position: 'beforeImg',
    align: 'left',
    tdClass: 'newsletterContainer',
    spaceBefore: index === 0
      ? false
      : 'newsletterBottom35px',
    spaceAfter: 'newsletterBottom35px',
    className: 'categoryTitle',
    style: `font-weight: 600;`,
  },
  paragraph: { show: false },
  product: {
    prices: true,
    name: true,
    align: 'left',
    color: theme.black,
    spaceBefore: 'newsletterBottom35px',
    gapBetweenVertical: true,
    outsideSpace: false,
    tdClass: 'newsletterContainer',
    lowPriceColor: theme.cozyBrown[100],
    highPriceColor: theme.cozyBrown[100],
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
    background: theme.happyRed[10],
    color: theme.white,
    spaceAfter: false,
    spaceColor: theme.happyRed[10],
    combineOfferParts: false,
    offer: {
      showLabel: true,
      background: theme.warmYellow[15],
      labelUppercase: false,
      labelWeight: 400,
      labelColor: theme.cozyBrown[100],
      headlineColor: theme.black,
      textColor: theme.black,
      dateColor: theme.black,
      dateCase: 'normal',
      spaceBefore: 'newsletterBottom35px',
      labelSpaceAfter: 'newsletterBottom15px',
      headlineSpaceAfter: 'newsletterBottom15px',
      textSpaceAfter: 'newsletterBottom15px',
      ctaSpaceAfter: 'newsletterBottom15px',
      spaceAfter: 'newsletterBottom35px',
      cta: filledCta({ borderWidth: '12px 30px', fontWeight: 'regular' }),
    },
    freebie: {
      subtype: 'grid',
      productStyle: true,
      joinNameTeaser: false,
      background: theme.subtlePeach[100],
      titleCase: 'normal',
      color: theme.black,
      headerColor: theme.black,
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
  background: theme.softPeach[20],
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
    spaceBottom: 'newsletterBottom80px',
    titleSpace: 'newsletterBottom35px',
    paragraphSpace: 'newsletterBottom35px',
    position: 'afterFreebies',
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
  startId: '51428',
  name: `${campaignInfo.name} - Hallway Free Mirror`,
  date: campaignInfo.date,
  issueCardId: '574381',
  lpId: '34263',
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
