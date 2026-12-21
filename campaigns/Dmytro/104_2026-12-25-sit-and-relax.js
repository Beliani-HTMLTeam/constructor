const campaignTranslationsSheet = '2026::25.12.26 - Sit and Relax';

const tableQueries = [
  ...[
    ["TopImageTitle", "17:18", campaignTranslationsSheet],
		["intro", "20", campaignTranslationsSheet],
		["categories", "21:24", campaignTranslationsSheet],
		["paragraphs", "25:28", campaignTranslationsSheet],
  ].map(([name, tableRange, tableName]) => ({
    name,
    tableRange,
    tableName,
  }))
]

const lpHref = translateLink({ value: 'content/lp26-12-25' });


const links = {
  TopImageTitle_href: translateLink({ value: 'content/lp26-12-25' }),
  TopImageTitle_src: translateImage({ value: '20261225_01.png' }),
	TopImage_src: getImageUrl('20261225_top_image.jpg', true),
	TopImage_href: lpHref,

	Intro_cta_href: 'https://www.beliani.ch/living-room-furniture/',
	Timer_href: translateLink({ value: 'content/lp26-12-01' }),
};

const additionalCss = `
.newsletterTitle {
font-size: 35px;
font-weight: 500;
}
.newsletterTitleOverride{font-size: 28px; font-family: "Open Sans", sans-serif; line-height: 1.2; text-transform: uppercase; font-weight: 400;}
.newsletterProductTitleOverride{font-size: 15px; font-family: "Open Sans", sans-serif; line-height: 1.2; text-transform: uppercase; font-weight: 700; padding-left: 10px;}
@media screen and (max-width: 768px) {
.newsletterTitleOverride{font-size: 20px;}
.newsletterProductTitleOverride{font-size: 13px; padding-left: 5px;}
.newsletterProductPriceLeft {padding-left: 5px;}
.newsletterTitle {
  font-size: 24px;
  }
}
`;

const additionalCssLp = `
#newsletter .newsletterTitleOverride{font-size: 28px; line-height: 1.2; text-transform: uppercase; font-weight: 400;}
#newsletter .newsletterProductTitleOverride{font-size: 15px; line-height: 1.2; text-transform: uppercase; font-weight: 700; padding-left: 10px;}
#newsletter .newsletterTitle {
  font-size: 35px;
  font-weight: 500;
  }
#newsletter .newsletterTitleH1Fr{font-size: 43px; line-height: 51px; font-family: "Poppins", sans-serif; font-weight: 400; margin: 0;}
@media screen and (max-width: 768px) {
#newsletter .newsletterTitleH1Fr{font-size: 30px; line-height: 35px;}
#newsletter  .newsletterTitleOverride{font-size: 20px;}
#newsletter  .newsletterProductTitleOverride{font-size: 13px; padding-left: 5px;}
#newsletter  .newsletterProductPriceLeft {padding-left: 5px;}
#newsletter .newsletterTitle {
  font-size: 24px;
  }
}
`;

const TopImageTitle_data = {
  color: '#750000',
  backgroundColor: '#FFF4E6',
  type: 'twoSameLines',
  overrides: Object.fromEntries(
    ['CHFR', 'FR', 'BEFR'].map((country) => [country, { lines: ['newsletterTitleH1Fr', 'newsletterTitleH1Fr'] }])
  ),
};


const palette = {
  accent: '#FF2F00',
  dark: '#750000',
  text: '#000000',
  page: '#FFFFFF',
  body: '#FFF4E6',
  box: '#FFFFFF',
  boxBorder: '#FFCCB7',
  price: '#000000',
  newbg:'#FDF8F8',
  peach: '#FFF4E6',
  happyRed: '#FFE0D9'
};

const button = {
	show: true,
	align: 'center',
	variant: 'button',
	background: palette.accent,
	fontSize: '20px',
	lineHeight: '22px',
	fontWeight: '600',
	letterSpacing: '0',
	paddingX: 45,
	paddingY: 15,
	mobilePaddingX: 30,
	mobilePaddingY: 12,
	textTransform: 'none',
	textDecoration: 'none'
};

const intro_cta_overrides = {
  FI: "Tutustu valikoimaan"
}
 
const intro = {
  container: 'newsletterContainer35px',
  color: '#000000', // unused
  backgroundColor: '#FFF4E6', // unused
  alignment: 'center',
  type: 'paragraph',
  cta: {
    ...button,
    phrase: 'Shop now',
    show: true,
    spaceBefore: 'newsletterBottom35px',
    spaceAfter: 0,
    overrides: intro_cta_overrides,
  }
}

const merge = (base, patch = {}) =>
  Object.entries(patch).reduce(
    (out, [key, value]) => ({
      ...out,
      [key]: value && typeof value === 'object' && !Array.isArray(value) ? merge(out[key] ?? {}, value) : value,
    }),
    { ...base }
  );

const productCategory = (number, name, href, products, overrides) => merge({
  paddingTop: 0,
  spaceAfter: 'newsletterBottom80px',
  name,
  href,
  src: getImageUrl(`20261225_Cat${number}0.jpg`),
  background: palette.peach,
  container: 'newsletterContainer35px',
  color: palette.text,

  type: 'grid',

  paragraph: { show: false, spaceAfter: 0 },
  spaceBeforeProducts: 'newsletterBottom35px',

  title: {
    show: true,
    color: palette.dark,
    align: 'center',
    spaceAfter: 'newsletterBottom35px',
    source: 'queries',

    number: {
      show: false,
      color: palette.accent,
      className: 'newsletterTitle',
    },

    paragraph: { show: true, color: palette.text,spaceAfter: 'newsletterBottom20px', spaceBefore: 'newsletterBottom20px'},
  },

  cta: {
    ...button,
    position: 'afterProducts',
    color: '#FFFFFF',
    spaceBefore: 'newsletterBottom30px',
    spaceAfter: 0,
    align: 'center',
  },

  product: {
    align: 'left',

    imageWidth: 280,
    spaceClass: 'newsletterBottom15px',

    gapBetweenVertical: 'newsletterBottom10px',
    gapBetweenHorizontal: 10,
    containerInsetPct: 0,
   
    gapPct: 1,
    hideLastBottomGap: true,
    spaceBetweenVertical: 'newsletterBottom35px',

    prices: {
      lowColor: palette.price,
      highColor: palette.price,
      reserveHighPrice: 17,
    },

    title: { color: palette.text },
  },

  products: Object.values(products).map((id, i) => ({
    id,
    src: getImageUrl(`20261225_Cat${number}${i + 1}.png`),
  })),
}, overrides);

const categories = [
  productCategory(1, 'Armchairs', 'https://www.beliani.ch/armchairs/', {
    ALSTA: 599343,
    TORE: 648874,
    JAMSA: 516830,
    ELEGY: 512127,
  }, {paddingTop: 80}),

  productCategory(2, 'Poufs & footstools', 'https://www.beliani.ch/stools/', {
    CALIENTE: 669826,
    DINNI: 428207,
    SUMPTER: 658912,
    KANSAS: 512693,
  }),

  productCategory(3, 'Side tables', 'https://www.beliani.ch/tables/side-tables/', {
    AMMON: 622108,
    KARLO: 643202,
    RONTA: 849637,
    OREANA: 569522,
  }),

  productCategory(4, 'Lanterns', 'https://www.beliani.ch/accessories-decor/lanterns/', {
    LANTAU: 232566,
    BISTAL: 325520,
    LUMBIS: 325483,
    MAURITIUS: 121564,
  }, {
    hrefOverrides: {
      CHFR: 'https://www.beliani.ch/accessoires-de-jardin/lanternes-de-jardin/',
    },
  }),
];


export default new entities.Campaign({
  startId: 51010,
  lpId: 34074,
  issueCardId: 570430,
  version: 'new',
  name: 'Sit and Relax',
  date: '25.12.2026',
  figmaUrl: 'https://www.figma.com/design/PPW2pkBKlHFoTSK8F711i4/2026.12.25---Newsletter---Sit-and-Relax?node-id=10001-8591&t=vvgNRRt8kJ4VeVzb-1',
  templates: [
    {
      name: 'Newsletter',
      type: types.NEWSLETTER,
      template: templates.Friday,
      css: types.CSS.NS_FRIDAY,
      translationsSpreadsheet: campaignTranslationsSheet,

      background: '#FFF4E6',
      color: '#000000',

      // TopImage_data: TopImage_data,

      wrapper: types.WRAPPER,
 
			categories: categories,
			links: links,
			tableQueries: tableQueries,
			additionalCss: additionalCss,
			footer_theme: 'peach',
			TopImageTitle_data: TopImageTitle_data,
			intro:intro,

			optimizeCss: true,
    },

    {
      name: 'Landing',
      type: types.LANDINGPAGE,
      template: templates.Friday,
      css: types.CSS.LP_FRIDAY,
      translationsSpreadsheet: campaignTranslationsSheet,

      background: '#FFF4E6',
      color: '#000000',
 
			categories: categories,
			links: links,
			tableQueries: tableQueries,
			additionalCss: additionalCssLp,
			footer_theme: 'peach',
			TopImageTitle_data: TopImageTitle_data,
      
      intro: intro,
			
    }
  ]
})