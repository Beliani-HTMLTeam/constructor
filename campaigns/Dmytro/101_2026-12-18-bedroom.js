const campaignTranslationsSheet = '2026::18.12.26 - Bedroom';

const tableQueries = [
  ...[
		["intro", "19", campaignTranslationsSheet],
		["timer", "56:57", '2026::01.12.26 - Advent Calendar']
  ].map(([name, tableRange, tableName]) => ({
    name,
    tableRange,
    tableName,
  }))
]

const lpHref = translateLink({ value: 'content/lp26-12-18' });


const links = {
	TopImage_src: translateImage({ value: '20261218_img.png' }),
	TopImage_href: lpHref,

	Intro_cta_href: 'https://www.beliani.ch/bedroom-furniture/',
	Timer_href: translateLink({ value: 'content/lp26-12-01' }),
};

const additionalCss = `
.newsletterTitleOverride{font-size: 28px; font-family: "Open Sans", sans-serif; line-height: 1.2; text-transform: uppercase; font-weight: 400;}
.newsletterProductTitleOverride{font-size: 15px; font-family: "Open Sans", sans-serif; line-height: 1.2; text-transform: uppercase; font-weight: 700; padding-left: 10px;}
@media screen and (max-width: 768px) {
.newsletterTitleOverride{font-size: 20px;}
.newsletterProductTitleOverride{font-size: 13px; padding-left: 5px;}
.newsletterProductPriceLeft {padding-left: 5px;}
}
`;

const additionalCssLp = `
#newsletter .newsletterTitleOverride{font-size: 28px; line-height: 1.2; text-transform: uppercase; font-weight: 400;}
#newsletter .newsletterProductTitleOverride{font-size: 15px; line-height: 1.2; text-transform: uppercase; font-weight: 700; padding-left: 10px;}
@media screen and (max-width: 768px) {
#newsletter  .newsletterTitleOverride{font-size: 20px;}
#newsletter  .newsletterProductTitleOverride{font-size: 13px; padding-left: 5px;}
#newsletter  .newsletterProductPriceLeft {padding-left: 5px;}
}
`;



const palette = {
  accent: '#FF2F00',
  dark: '#750000',
  text: '#000000',
  page: '#FFFFFF',
  body: '#F6E7E6',
  box: '#FFFFFF',
  boxBorder: '#FFCCB7',
  price: '#000000',
  newbg:'#FDF8F8',
  peach: '#F6E7E6',
  happyRed: '#FFE0D9'
};

const button = {
	show: true,
	align: 'center',
	variant: 'button',
	background: palette.dark,
	fontSize: '20px',
	lineHeight: '18px',
	fontWeight: '400',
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
  container: 'newsletterContainer',
  color: '#000000', // unused
  backgroundColor: '#FFF5F1', // unused
  alignment: 'center',
  type: 'paragraph',
  cta: {
    ...button,
    phrase: 'Shop now',
    show: true,
    spaceBefore: 'newsletterBottom35px',
    spaceAfter: 'newsletterBottom35px',
    overrides: intro_cta_overrides,
  }
}

const timer = {
	deadline: '2026-12-20',
	utmContent: 'advent_inside_banner',
  cta: {
		phrase: 'See more',
		// overrides: {
		// 	FI: 'Avaa luukku',
		// },
	},
};

const timerInside = {
	type: 'timer',
	position: 'beforeCategories',
	color: '#ffffff',
	backgroundColor: '#750000',
	unitBackground: '#AC6666',
	container: 'newsletterContainer60px',
};



const merge = (base, patch = {}) =>
  Object.entries(patch).reduce(
    (out, [key, value]) => ({
      ...out,
      [key]: value && typeof value === 'object' && !Array.isArray(value) ? merge(out[key] ?? {}, value) : value,
    }),
    { ...base }
  );

const productCategory = (number, name, href, products, overrides) => merge({
  paddingTop: 35,
  spaceAfter: 'newsletterBottom80px',
  name,
  href,
  src: getImageUrl(`20261218_Cat0${number}.jpg`),
  background: palette.peach,

  color: palette.text,

  type: 'grid',

  paragraph: { show: false, spaceAfter: 0 },
  spaceBeforeProducts: 'newsletterBottom35px',

  title: {
    show: true,
    color: palette.text,
    align: 'center',
    spaceAfter: 35,

    number: {
      show: false,
      color: palette.accent,
      className: 'newsletterTitle',
    },

    paragraph: { show: false, color: palette.text, spaceBefore: 'newsletterBottom30px' },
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

    imageWidth: 295,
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
    src: getImageUrl(`20261218_Cat${number}${i + 1}.png`),
  })),
}, overrides);

const categories = [
  productCategory(1, 'Beds', 'https://www.beliani.ch/beds/', {
    SOULISSE: 834589,
    BOUSSE: 614718,
    LUNAN: 676112,
    WIZERNES: 614130,
  }, {paddingTop: 60}),

  productCategory(2, 'Mattresses', 'https://www.beliani.ch/mattresses/', {
    'FLEX DUO PLUS': 610414,
    'BREEZE HYBRID 7 PLUS': 499876,
    'SILENT HYBRID 7 PLUS': 499457,
    'COOL FLEX 7 PRO': 495151,
  }, { background: palette.happyRed }),

  productCategory(3, 'Bedside Tables', 'https://www.beliani.ch/storage/bedside-tables/', {
    KIMBERLEY : 866262,
    TOMINGLEY: 839291,
    BRADLEY: 448773,
    TAROOM: 854636,
  }),

  productCategory(4, 'Storage', 'https://www.beliani.ch/storage/sideboards/', {
    KORVO: 855866,
    BLYTHE: 600977,
    OPOCO: 406681,
    PEROTE: 354635,
  },  { background: palette.happyRed }),
];


export default new entities.Campaign({
  startId: 50850,
  lpId: 33969,
  issueCardId: 568368,
  version: 'new',
  name: 'Bedroom',
  date: '18.12.2026',
  figmaUrl: 'https://www.figma.com/design/gJC19Pslomy3yiboJhxi0v/Newsletter-Bedroom---Friday-2026.12.18?node-id=0-1&t=odhJ1ZiAZo7CdfJb-1',
  templates: [
    {
      name: 'Newsletter',
      type: types.NEWSLETTER,
      template: templates.Friday,
      css: types.CSS.NS_FRIDAY,
      translationsSpreadsheet: campaignTranslationsSheet,

      background: '#F6E7E6',
      color: '#000000',

      // TopImage_data: TopImage_data,

      wrapper: types.WRAPPER,

      Inside: timerInside,
			timer: timer,
 
			categories: categories,
			links: links,
			tableQueries: tableQueries,
			additionalCss: additionalCss,
			footer_theme: 'peach',
			// TopImageTitle_data: TopImageTitle_data,
			intro:intro,

			optimizeCss: true,
    },

    {
      name: 'Landing',
      type: types.LANDINGPAGE,
      template: templates.Friday,
      css: types.CSS.LP_FRIDAY,
      translationsSpreadsheet: campaignTranslationsSheet,

      background: '#F6E7E6',
      color: '#000000',

      Inside: timerInside,
			timer: timer,
 
			categories: categories,
			links: links,
			tableQueries: tableQueries,
			additionalCss: additionalCssLp,
			footer_theme: 'peach',
			// TopImageTitle_data: TopImageTitle_data,
      
      intro: intro,
			
    }
  ]
})