import { createTemplates } from './shared/createTemplates.js';
import { generateLinks } from './shared/generateLinks.js';
import { createImages } from './shared/createImages.js';
import { getCampaignInfo } from './shared/getCampaignInfo.js';
import { mapProducts } from './shared/mapProducts.js';
import { filledCta } from './shared/cta.js';
import { createTableQueries } from './shared/createTableQueries.js';
import { theme } from './shared/theme.js';

// Main
const campaignInfo = getCampaignInfo('20270104');
const campaignTranslationsSheet = campaignInfo.sheet('Voucher - 04.01.27 - Sofas and Free Cushions');
const image = createImages(getImageUrl, campaignInfo.dateString, translateImage);

const tableQueries = createTableQueries({
  offer: '25:26',
  offer_date: '27',
  offer_code: '28',
  intro: '29:30',
  condition: '31:33',
});

const links = generateLinks({
  date: campaignInfo.dateString,
  custom: {
    Intro_cta_href: 'https://www.beliani.ch/sofas/',
  },
});

const topImage_data = image('{date}_topImage.gif');

const catData = [
  {
    name: 'Corner sofas',
    href: 'https://www.beliani.ch/sofas/corner-sofas/',
  },
  {
    name: '3 Seater sofas',
    href: 'https://www.beliani.ch/sofas/3-seater-sofas/',
  },
  {
    name: 'Sofa beds',
    href: 'https://www.beliani.ch/sofas/sofa-beds/',
  },
  {
    name: 'Chaise Lounges',
    href: 'https://www.beliani.ch/sofas/chaise-lounge/',
  },
];

const prodData = mapProducts(image, [
  { name: 'Free', ids: ['189169', '387245', '387384', '430956'] },
  ['618670', '572113', '572817', '432299'],
  ['702859', '698450', '678537', '705487'],
  ['672199', '425828', '633303', '584426'],
  ['647576', '655738', '572588', '430711'],
]);

let categories = catData.map((cat, index) => ({
  name: cat.name,
  src: image(`{date}_Cat{index}.jpg`, { index: index + 1 }),
  spaceBefore: false,
  href: cat.href,
  imageProductId: cat.imageProductId,
  skipLinkTranslation: true,
  background: index % 2 === 0 ? theme.warmYellow[15] : theme.happyRed[10],
  color: theme.black,
  type: 'big-grid',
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
    position: 'afterImg',
    align: 'center',
    tdClass: 'newsletterContainer35px',
    spaceBefore: 'newsletterBottom80px',
    spaceAfter: 'newsletterBottom35px',
    className: 'categoryTitle',
  },
  paragraph: { show: false },
  product: {
    prices: true,
    name: true,
    align: 'left',
    color: theme.black,
    gapBetweenVertical: true,
    outsideSpace: false,
    tdClass: 'newsletterContainer35px',
    lowPriceColor: theme.cozyBrown[100],
    highPriceColor: theme.cozyBrown[100],
    big: {
      align: 'center',
    },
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
      showLabel: false,
      background: theme.happyRed[10],
      labelUppercase: false,
      labelWeight: 400,
      headlineColor: theme.cozyBrown[100],
      textColor: theme.black,
      dateColor: theme.black,
      dateCase: 'normal',
      spaceBefore: 'newsletterBottom35px',
      labelSpaceAfter: 'newsletterBottom10px',
      headlineSpaceAfter: 'newsletterBottom20px',
      textSpaceAfter: 'newsletterBottom35px',
      ctaSpaceAfter: 'newsletterBottom20px',
      spaceAfter: 'newsletterBottom70px',
      cta: filledCta({ borderWidth: '12px 30px', fontWeight: 'regular' }),
    },
    freebie: {
      subtype: 'grid',
      productStyle: true,
      joinNameTeaser: false,
      background: theme.happyRed[10],
      titleCase: 'normal',
      color: theme.black,
      headerColor: theme.black,
      lowPriceColor: theme.cozyBrown[100],
      highPriceColor: theme.cozyBrown[100],
      spaceBefore: false,
      titleSpaceAfter: false,
      itemSpace: 'newsletterBottom15px',
      spaceAfter: 'newsletterBottom80px',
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
    paragraphSpace: 'newsletterBottom20px',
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
    containerClass: 'newsletterContainer35px',
    options: {
      titleColor: theme.cozyBrown[100],
      paragraphColor: theme.black,
      titleClass: 'introTitleNormal',
      paragraphClass: 'introParagraphNormal',
    },
  },
};

export default new entities.Campaign({
  startId: '51396',
  name: `${campaignInfo.name} - Sofas and Free Cushions`,
  date: campaignInfo.date,
  issueCardId: '573794',
  lpId: '34242',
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
