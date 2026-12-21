import { createTemplates } from './shared/createTemplates.js';
import { generateLinks } from './shared/generateLinks.js';
import { createImages } from './shared/createImages.js';
import { getCampaignInfo } from './shared/getCampaignInfo.js';
import { mapProducts } from './shared/mapProducts.js';
import { theme } from './shared/theme.js';

// Main
const campaignTranslationsSheet = '2026::23.12.26 - Clutter free home';
const campaignInfo = getCampaignInfo('20261223');
const image = createImages(getImageUrl, campaignInfo.dateString, translateImage);

const tableQueries = [
  { name: 'TopImageTitle', tableRange: '17:18' },
  { name: 'intro', tableRange: '20' },
  { name: 'paragraphs', tableRange: '21:24' },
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
    Intro_cta_href: 'https://www.beliani.ch/storage/',
    Timer_href: 'content/lp26-12-01',
  },
});

const TopImageTitle_data = {
  color: theme.black,
  backgroundColor: theme.subtlePeach[100],
  type: 'twoSameLines',
  align: 'center',
};

const topImage_data = image('{date}_topImage.jpg');

const catData = [
  {
    name: 'Sideboards',
    href: 'https://www.beliani.ch/storage/sideboards/',
  },
  {
    name: 'Bookcases & Shelving Units',
    href: 'https://www.beliani.ch/storage/bookcases-and-shelves/',
  },
  {
    name: 'Shoe cabinets',
    href: 'https://www.beliani.ch/storage/shoe-cabinets/',
  },
  {
    name: 'Baskets & containers',
    href: 'https://www.beliani.ch/storage/baskets-containers/',
  },
];

const addData = [
  {
    name: 'Wardrobes',
    href: 'https://www.beliani.ch/storage/wardrobes/',
  },
  {
    name: 'Storage ottomans',
    href: 'https://www.beliani.ch/storage/storage-ottomans/',
  },
  {
    name: 'Coat stands',
    href: 'https://www.beliani.ch/storage/coat-stands/',
  },
  {
    name: 'TV stands',
    href: 'https://www.beliani.ch/storage/tv-stands/',
  },
];

const additionalCss = `
.newsletterContainer40px {
padding-left: 40px !important;
padding-right: 40px !important;
}

.introParagraphNormal {
  font-size: 18px !important;
}


@media screen and (max-width: 768px) {
  .introParagraphNormal {
    font-size: 15px !important;
  }

	.newsletterContainer40px {
    padding-left: 20px !important;
    padding-right: 20px !important;
  }
}
`;

const additionalCssLp = `
#newsletter .newsletterContainer40px {
  padding-left: 40px !important;
  padding-right: 40px !important;
  }

#newsletter .ctaBtn {
  font-size: 20px;
}

#newsletter .newsletterTitleH1 {
  font-size: 40px;
}

#newsletter .introParagraphNormal {
  font-size: 18px !important;
}


  @media screen and (max-width: 768px) {
    #newsletter .introParagraphNormal {
      font-size: 15px !important;
    }

    #newsletter .newsletterContainer40px {
      padding-left: 20px !important;
      padding-right: 20px !important;
    }
  }
`;

const prodData = mapProducts(image, [
  ['813802', '852006', '601886', '354563'],
  ['645962', '556407', '115255', '170608'],
  ['651004', '672840', '564423', '708177'],
  ['364606', '372041', '354866', '582976'],
]);

let categories = catData.map((cat, index) => ({
  name: cat.name,
  // nameOverride: 'PASCO',
  src: index === 0 ? null : image(`{date}_Cat{index}.jpg`, { index: index + 1 }),
  spaceBefore: false,
  href: cat.href,
  skipLinkTranslation: true,
  background: index % 2 === 0 ? theme.subtlePeach[100] : theme.cozyBrown[100],
  color: index % 2 === 0 ? theme.black : theme.white,
  type: 'grid',
  spaceAfter: 0,
  tdClass: '',
  ctaPosition: 'afterProducts',
  cta: {
    variant: 'cream',
    color: index % 2 === 0 ? theme.white : theme.cozyBrown[100],
    bg: index % 2 === 0 ? theme.cozyBrown[100] : theme.subtlePeach[100],
    borderColor: index % 2 === 0 ? theme.cozyBrown[100] : theme.subtlePeach[100],
    borderWidth: '15px 45px',
    fontWeight: 600,
    transform: 'none',
    phrase: 'Shop now',
    spaceAfter: 'newsletterBottom35px',
    spaceBefore: 'newsletterBottom80px',
    tdClass: 'newsletterContainer',
    transform: 'none',
  },
  paddingTop: false,
  title: {
    show: true,
    position: index === 0 ? 'beforeImg' : 'afterImg',
    align: 'center',
    spaceBefore: index === 0 ? false : 'newsletterBottom35px',
    spaceAfter: 'newsletterBottom15px',
    tdClass: 'newsletterContainer',
    style: `font-weight: 600;`,
  },
  paragraph: {
    show: true,
    position: index === 0 ? 'beforeImg' : 'beforeProducts',
    align: 'center',
    spaceAfter: 'newsletterBottom35px',
    tdClass: 'newsletterContainer40px',
  },
  product: {
    prices: true,
    align: 'center',
    background: index % 2 === 0 ? theme.subtlePeach[100] : theme.cozyBrown[100],
    color: theme.black,
    insideColor: theme.white,
    spaceBefore: null,
    outsideSpace: 'newsletterBottom20px',
    spaceAfter: false,
    tdClass: 'newsletterContainer',
    lowPriceColor: theme.black,
    highPriceColor: theme.black,
    name: true,
  },
  products: prodData[index],
}));

categories = [
  ...categories,
  {
    name: 'This may also interest you',
    // src: getImageUrl('20260311_Cat30.jpg', true),
    // href: 'https://www.beliani.ch/home-accessories/kitchenware-tableware/',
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
      src: image('{date}_Add{index}.png', {
        index: index + 1,
        translate: true,
      }),
    })),
  },
];

const timer = {
  deadline: '2026-12-23',
  utmContent: 'advent_inside_banner',
  joinTexts: true,
  cta: {
    phrase: 'See more',
  },
};

const Inside = {
  type: 'timer',
  position: 'afterTopImage',
  spaceBefore: false,
  spaceBeforeBackground: theme.subtlePeach[100],
  spaceAfter: 'newsletterBottom35px',
  spaceAfterBackground: theme.subtlePeach[100],
  color: theme.timerCozyBrown.color,
  backgroundColor: theme.timerCozyBrown.bg,
  unitBackground: theme.timerCozyBrown.unitBg,
};

const templateSettings = {
  background: theme.white,
  color: theme.black,
  template: templates.MondayNew,
  TopImageTitle_data,
  topImage_data,
  shopByCategory: false,
  disableTopImageTitle: false,
  Inside,
  timer,
  intro: {
    renderImage: true,
    color: theme.black,
    backgroundColor: theme.subtlePeach[100],
    alignment: 'center',
    spaceTop: false,
    spaceBottom: 'newsletterBottom35px',
    paragraphSpace: 'newsletterBottom20px',
    position: 'beforeTopImage',
    secondaryLink: false,
    containerClass: 'newsletterContainer40px',
    cta: {
      variant: 'cream',
      color: theme.white,
      phrase: 'Shop now',
      spaceBefore: 'newsletterBottom80px',
      tdClass: 'newsletterContainer',
      bg: theme.cozyBrown[100],
      borderColor: theme.cozyBrown[100],
      borderWidth: '15px 45px',
      fontWeight: 600,
      transform: 'none',
      align: 'center',
      textOverrides: {
        fi: 'Tutustu valikoimaan',
      },
    },
    disableLine: true,
    options: {
      titleClass: 'introTitleNormal',
      paragraphClass: 'introParagraphNormal',
    },
  },
};

export default new entities.Campaign({
  startId: '50882',
  name: `${campaignInfo.name} - Clutter free home`,
  date: campaignInfo.date,
  issueCardId: '568458',
  lpId: '33990',
  alarm: {
    isActive: false,
  },
  isArchive: false,
  optimizeImg: true,
  version: 'new',
  figmaUrl: 'https://www.figma.com/design/3kEFgrErEViqaZgPIKU4In/2026.12.23---Newsletter---Clutter-free-home?node-id=10001-8591&t=yvB0v2pkeC0ruMb9-1',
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
      additionalCss: additionalCss,
    },
    landing: {
      css: types.CSS.LP_AI_NEW,
      disableKlarna: ['SI', 'HR'],
      additionalCss: additionalCssLp,
    },
  }),
});
