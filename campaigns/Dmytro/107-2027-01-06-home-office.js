const campaignTranslationsSheet = '2027::06.01.27 - Home office reset new year, new routine';

const tableQueries = [
  ...[
		["TopImageTitle", "17:19", campaignTranslationsSheet],
		["intro_header", "20", "2026::14.10.26 - Home office"],
		["intro", "21", campaignTranslationsSheet],
		["paragraphs", "22:25", campaignTranslationsSheet],
		["category_title_4", "26", campaignTranslationsSheet],
  ].map(([name, tableRange, tableName]) => ({
    name,
    tableRange,
    tableName,
  }))
]

const theme = {
  primary: '#FECD8C',
  primaryText: '#ffffff',
  secondary: '#F6E7E6',
  secondaryText: '#FF2F00',
  titleText: '#750000',
  black: '#000000',
  white: '#ffffff',
  grey: '#555555',
  greyLight: '#777777',
  introBg: '#750000',
  toastBg: '#F6E7E6',
  toastText: '#000000',
  ctaPrimary: '#FF2F00',
  ctaPrimaryText: '#ffffff',
  ctaSecondary: '#750000',
  ctaSecondaryText: '#ffffff',
  addColor: '#FFCCB7',
  catText: '#750000',
};

const additionalCss = `
.newsletterParagraph {
  font-size: 18px;
}
.newsletterCta {
  font-size: 20px;
  font-weight: 700 !important;
}

.newsletterAditionalTitle {
  font-weight: 600;
}

.newsletterTileTitleNl {
  font-size: 20px;
  font-family: "Open Sans", sans-serif;
  line-height: 1.2;
  text-decoration: none;
}

@media screen and (max-width: 768px) {
  .newsletterTileTitleNl {
    font-size: 15px !important;
  }
.introParagraph {
  font-size: 16px !important;
}
  .newsletterParagraph {
  font-size: 16px !important;
  }
  .newsletterCta {
    font-size: 16px !important;
  }
}
`;

const additionalCssLp = `
#newsletter .newsletterParagraph {
  font-size: 18px;
}
#newsletter .newsletterCta {
  font-size: 20px;
  font-weight: 700 !important;
}

#newsletter .newsletterAditionalTitle {
  font-weight: 600;
}

#newsletter .newsletterTileTitleNl {
  font-size: 20px;
  line-height: 1.2;
  text-decoration: none;
}

@media screen and (max-width: 768px) {
  #newsletter .newsletterTileTitleNl {
    font-size: 15px !important;
  }
  #newsletter .introParagraph {
    font-size: 16px !important;
  }
  #newsletter .newsletterParagraph {
  font-size: 16px !important;
  }

  #newsletter .newsletterCta {
    font-size: 16px !important;
  }
}
`;

// long Dutch words widen the 2-col tiles past the screen on mobile, so NL/BENL get a smaller tile title
const tileTitleClassOverrides = {
  nl: 'newsletterTileTitleNl',
  benl: 'newsletterTileTitleNl',
};

const catData = [
  {
    name: 'Desks',
    href: 'https://www.beliani.ch/office-furniture/desks/',
    src: getImageUrl('20270106_Cat01.jpg', true),
    ctaPosition: 'afterProducts',
    insideBanner: {
      spaceBefore: false,
      spaceAfter: false,
      link: translateLink({ value: 'content/lp26-12-27' }),
      image: translateImage({ value: '20261227_inside.gif', relyOn: 'slug' }),
    },
    title: {
      spaceBefore: 'newsletterBottom35px',
    },
    product: {
      color: theme.titleText,
      lowPriceColor: theme.black,
      highPriceColor: theme.black,
    },
  },
  {
    name: 'Office Chairs',
    href: 'https://www.beliani.ch/office-furniture/office-chairs/',
    src: getImageUrl('20270106_Cat02.jpg', true),
    ctaPosition: 'afterProducts',
    product: {
      color: theme.titleText,
      lowPriceColor: theme.black,
      highPriceColor: theme.black,
    },
    title: {
      position: 'beforeImg',
    },
    paragraph: {
      position: 'beforeImg',
      spaceAfter: 'newsletterBottom35px',
    },
  },
  {
    name: 'Storage units & cabinets',
    href: 'https://www.beliani.ch/office-furniture/storage-units-and-cabinets/',
    src: getImageUrl('20270106_Cat03.jpg', true),
    ctaPosition: 'afterProducts',
    product: {
      color: theme.titleText,
      lowPriceColor: theme.black,
      highPriceColor: theme.black,
    },
    title: {
      position: 'beforeImg',
    },
    paragraph: {
      position: 'beforeImg',
      spaceAfter: 'newsletterBottom35px',
    },
  },
  {
    name: 'Desk lamps',
    nameQuery: 'category_title_4',
    href: 'https://www.beliani.ch/office-furniture/office-lamps/',
    src: getImageUrl('20270106_Cat04.jpg', true),
    ctaPosition: 'afterProducts',
    product: {
      color: theme.titleText,
      lowPriceColor: theme.black,
      highPriceColor: theme.black,
    },
    title: {
      position: 'beforeImg',
    },
    paragraph: {
      position: 'beforeImg',
      spaceAfter: 'newsletterBottom35px',
    },
  },
];

const prodData = [
  [
    {
      id: '851020',
      src: getImageUrl('20270106_Cat11.png', true),
    },
    {
      id: '702666',
      src: getImageUrl('20270106_Cat12.png', true),
    },
    {
      id: '702721',
      src: getImageUrl('20270106_Cat13.png', true),
    },
    {
      id: '858512',
      src: getImageUrl('20270106_Cat14.png', true),
    },
  ],
  [
    {
      id: '639214',
      src: getImageUrl('20270106_Cat21.png', true),
    },
    {
      id: '689559',
      src: getImageUrl('20270106_Cat22.png', true),
    },
    {
      id: '670403',
      src: getImageUrl('20270106_Cat23.png', true),
    },
    {
      id: '648831',
      src: getImageUrl('20270106_Cat24.png', true),
    },
  ],
  [
    {
      id: '330192',
      src: getImageUrl('20270106_Cat31.png', true),
    },
    {
      id: '686444',
      src: getImageUrl('20270106_Cat32.png', true),
    },
    {
      id: '721055',
      src: getImageUrl('20270106_Cat33.png', true),
    },
    {
      id: '859231',
      src: getImageUrl('20270106_Cat34.png', true),
    },
  ],
  [
    {
      id: '380988',
      src: getImageUrl('20270106_Cat41.png', true),
    },
    {
      id: '668703',
      src: getImageUrl('20270106_Cat42.png', true),
    },
    {
      id: '374723',
      src: getImageUrl('20270106_Cat43.png', true),
    },
    {
      id: '378717',
      src: getImageUrl('20270106_Cat44.png', true),
    },
  ],
];



const links = {
  Intro_cta_href: 'https://www.beliani.ch/office-furniture/',
  TopImageTitle_href: translateLink({ value: 'content/lp27-01-06' }),
  TopImageTitle_src: translateImage({ value: '20270106_01.png' }),

  // TopImage_src: catData[0].catImg,
  // TopImage_href: translateLink({ value: catData[0].href }),
};

// Friday template button (see src/templates/Friday/components/CTA.js)
const fridayCta = {
  paddingX: 45,
  paddingY: 14,
  mobilePaddingX: 30,
  mobilePaddingY: 12,
  fontSize: '20px',
  lineHeight: '20px',
  fontWeight: '700',
  textTransform: 'none',
  borderRadius: '4px',
};

const fridayCtaLp = {
  ...fridayCta,
  fontFamily: "'Poppins', sans-serif",
};

const TopImageTitle_data = {
  color: theme.black,
  backgroundColor: theme.secondary,
  type: 'threeLines',
};

const catObj = {
  spaceBefore: false,
  skipLinkTranslation: true,
  background: theme.primary,
  color: theme.black,
  type: 'grid',
  spaceAfter: 0,
  ctaPosition: 'afterParagraph',
  tdClass: 'newsletterContainer',
  cta: {
    variant: 'button',
    color: theme.ctaSecondaryText,
    bg: theme.ctaSecondary,
    phrase: 'Shop now',
    spaceAfter: false,
    spaceBefore: 'newsletterBottom40px',
    tdClass: 'newsletterContainer',
    borderColor: theme.ctaSecondary,
    borderWidth: '15px 45px',
    friday: fridayCta,
  },
  paddingTop: false,
  title: {
    show: true,
    position: 'afterImg',
    align: 'left',
    color: theme.titleText,
    spaceBefore: 'newsletterBottom40px',
    spaceAfter: 'newsletterBottom10px',
    tdClass: 'newsletterContainer',
  },
  paragraph: {
    show: true,
    align: 'left',
    spaceAfter: false,
    tdClass: 'newsletterContainer',
  },
  product: {
    prices: true,
    nameBold: 700,
    background: theme.primary,
    spaceBefore: 'newsletterBottom35px',
    spaceAfter: 'newsletterBottom25px',
    tdClass: 'newsletterContainer',
    lowPriceColor: theme.primary,
    highPriceColor: theme.primary,
    name: true,
  },
};

const categories = [
  // main
  ...catData.map((cat, idx) => ({
    ...catObj,
    ...cat,
    product: {
      ...catObj.product,
      ...cat.product,
    },
    title: {
      ...catObj.title,
      ...cat.title,
    },
    paragraph: {
      ...catObj.paragraph,
      ...cat.paragraph,
    },
    cta: {
      ...catObj.cta,
      ...cat.cta
    },
    products: prodData[idx],
  })),
  {
    name: 'This may also interest you',
    // src: getImageUrl('20260311_Cat30.jpg', true),
    // href: 'https://www.beliani.ch/home-accessories/kitchenware-tableware/',
    background: '#FFFFFF',
    color: '#000000',
    type: 'categorytiles',
    displayType: '2col',
    cta: false,
    background: theme.primary,
    spaceAfter: 'newsletterBottom80px',
    tileBgColor: theme.white,
    tileTextColor: theme.titleText,
    paddingTop: 0,
    showTileNames: true,
    tdClass: 'newsletterContainer',
    title: {
      className: 'newsletterAditionalTitle',
      align: 'left',
      color: theme.titleText,
      show: true,
      spaceBefore: 'newsletterBottom40px',
      spaceAfter: 'newsletterBottom35px',
      tdClass: 'newsletterContainer',
    },
    paragraph: {
      show: false,
    },
    tiles: [
      {
        name: 'Clocks',
        src: getImageUrl('20270106_Add01.png', true),
        href: 'https://www.beliani.ch/office-furniture/accessories-decor/clocks/',
      },
      {
        name: 'Screens & Room Dividers',
        src: getImageUrl('20270106_Add02.png', true),
        href: 'https://www.beliani.ch/office-furniture/office-desk-dividers/',
      },
      {
        name: 'Office Accessories',
        src: getImageUrl('20270106_Add03.png', true),
        href: 'https://www.beliani.ch/office-furniture/accessories-decor/office-accessories/',
      },
      {
        name: 'Artificial Plants and Flowers',
        src: getImageUrl('20270106_Add04.png', true),
        href: 'https://www.beliani.ch/office-furniture/accessories-decor/artificial-plants-and-flowers/',
      },
      
    ].map((tile) => ({ ...tile, titleClassOverrides: tileTitleClassOverrides })),
  },
];

export default new entities.Campaign({
  startId: '51236',
  name: 'Wednesday - Home office',
  date: '06.01.2027',
  issueCardId: '573982',
  lpId: '34200',
  // specialLpIds: {
  //   HR: '31562',
  //   SI: '31563',
  // },
  alarm: {
    isActive: false,
  },
  isArchive: false,
  optimizeImg: true,
  version: 'new',
  figmaUrl: 'https://www.figma.com/design/qNYBztkBc2F3Yg5J2ZJT36/2027.01.06---Newsletter---Home-office-reset--new-year--new-routine?node-id=0-1&t=I2yIBNDnJR2p8IBh-1',
  templates: [
    {
      background: theme.white,
      color: theme.black,
      template: templates.MondayAI,

      css: types.CSS.NS_AI_MON,
      name: 'Newsletter',
      type: types.NEWSLETTER,
      translationsSpreadsheet: campaignTranslationsSheet,
      wrapper: types.WRAPPER,
      TopImageTitle_data: TopImageTitle_data,
      disableTopImageTitle: true,
      categories: categories,
      categoryImageTdClass: false,
      links: links,
      tableQueries: tableQueries,
      shopByCategory: false,
      theme,
      intro: {
        renderImage: true,
        color: theme.black,
        backgroundColor: theme.primary,
        alignment: 'left',
        spaceTop: 'newsletterBottom25px',
        spaceBottom: 'newsletterBottom35px',
        paragraphSpace: false,
        position: 'beforeFreebies',
        headerQuery: 'intro_header',
        headerCase: 'sentence',
        titleQuery: 'TopImageTitle',
        linkKeys: { title: 'TopImageTitle_href' },
        secondaryLink: false,
        cta: {
          variant: 'button',
          color: theme.ctaPrimaryText,
          bg: theme.ctaSecondary,
          borderColor: theme.ctaSecondary,
          borderWidth: '15px 45px',
          friday: fridayCta,
          textOverrides: {
            fi: 'Tutustu valikoimaan',
          },
        },
        disableLine: true,
        containerClass: 'newsletterContainer40px',
        options: {
          useLinks: ["intro_header", "title", "paragraph", "cta"],
          align: 'left',

          headerColor: theme.secondaryText,
          headerWeight: 600,

          titleColor: theme.titleText,
          titleWeight: 600,
        },
      },
      additionalCss: additionalCss,
			footer_theme: 'peach',
      optimizeCss: true,
    },
    {
      background: theme.white,
      color: theme.black,
      template: templates.MondayAI,

      css: types.CSS.LP_AI_MON,
      name: 'Landing',
      type: types.LANDINGPAGE,
      translationsSpreadsheet: campaignTranslationsSheet,
      TopImageTitle_data: TopImageTitle_data,
      disableTopImageTitle: true,
      categories: categories,
      categoryImageTdClass: false,
      links: links,
      tableQueries: tableQueries,
      shopByCategory: false,
      theme,
      intro: {
        renderImage: true,
        color: theme.black,
        backgroundColor: theme.primary,
        alignment: 'left',
        spaceTop: 'newsletterBottom25px',
        spaceBottom: 'newsletterBottom35px',
        paragraphSpace: false,
        position: 'beforeCategories',
        headerQuery: 'intro_header',
        headerCase: 'sentence',
        titleQuery: 'TopImageTitle',
        linkKeys: { title: 'TopImageTitle_href' },
        secondaryLink: false,
        cta: {
          variant: 'button',
          color: theme.ctaPrimaryText,
          bg: theme.ctaSecondary,
          borderColor: theme.ctaSecondary,
          borderWidth: '6px 20px',
          friday: fridayCtaLp,
          textOverrides: {
            fi: 'Tutustu valikoimaan',
          },
        },
        disableLine: true,
        containerClass: 'newsletterContainer40px',
        options: {
          useLinks: ["intro_header", "title", "paragraph", "cta"],

          align: 'left',
          headerColor: theme.secondaryText,
          headerWeight: 600,

          titleColor: theme.titleText,
          titleWeight: 600,
        },
      },
      additionalCss: additionalCssLp,
			footer_theme: 'peach',
    },
  ],
});
