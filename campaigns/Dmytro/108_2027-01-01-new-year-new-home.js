const campaignTranslationsSheet = '2027::01.01.27 - New year, new home';

const tableQueries = [
  ...[
		["intro", "19", campaignTranslationsSheet],
		["timer", "15:16", '2026::28.12.26 - Free Candle']
  ].map(([name, tableRange, tableName]) => ({
    name,
    tableRange,
    tableName,
  }))
]

const lpHref = translateLink({ value: 'content/lp27-01-01' });


const links = {
	TopImage_src: translateImage({ value: '20270101_01.png' }),
	TopImage_href: lpHref,

	Intro_cta_href: 'https://www.beliani.ch/',
	Timer_href: translateLink({ value: 'content/lp26-12-28' }),
};

const additionalCss = `

}
`;

const additionalCssLp = `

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
  subtlePeach: '#EAD9D9'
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
	freebies: [
		// FRUITY BLOOM
		{
			id: 408793,
			titlePhrase: 'Scented Candles',
			src: getImageUrl('20270101freebie1.png', true),
		},
		// SIMPLICITY
		{
			id: 409383,
			titlePhrase: 'Scented Candles',
			src: getImageUrl('20270101freebie2.png', true),
		},
		// CLASSY TINT
		{
			id: 408914,
			titlePhrase: 'Scented Candles',
			src: getImageUrl('20270101freebie3.png', true),
		},
		// SHEER JOY
		{
			id: 409176,
			titlePhrase: 'Scented Candles',
			src: getImageUrl('20270101freebie4.png', true),
		}
	],
	theme: 'Warm Yellow',
	deadline: '2027-01-03',
}

const timerInside = {
	type: 'timer',
	position: 'beforeCategories',
	color: '#000000',
	backgroundColor: '#FD9000',
	unitBackground: '#FECD8C',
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
  src: getImageUrl(`20270101_Cat${number}0.jpg`),
  background: palette.peach,

  color: palette.text,

  type: 'grid',

  paragraph: { show: false, spaceAfter: 0 },
  spaceBeforeProducts: 'newsletterBottom35px',

  title: {
    show: true,
    color: palette.text,
    align: 'left',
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
    src: getImageUrl(`20270101_Cat${number}${i + 1}.png`),
  })),
}, overrides);

const categories = [
  productCategory(1, 'Living room', 'https://www.beliani.ch/living-room-furniture/', {
    HUSUM: 866178,
    CONZA: 636095,
    CHARGES: 685534,
    DAGARI: 425670,
  }, {paddingTop: 60}),

  productCategory(2, 'Bedroom', 'https://www.beliani.ch/bedroom-furniture/', {
    CAUGE:828018 ,
    NAMURKACH: 828018,
    KARGIL: 729299,
    CHAGYL: 503210,
  }, { background: palette.subtlePeach }),

  productCategory(3, 'Dining room', 'https://www.beliani.ch/dining-room-furniture/', {
    SUMMER: 866178,
    IRWIN: 811444,
    LERRYN: 729356,
    CANTHO: 426066,
  }),

  productCategory(4, 'Bathroom', 'https://www.beliani.ch/bathroom-furniture/', {
    SERENA: 661157,
    PELOTAS: 610945,
    IRUPU: 198257,
    GELDO: 509817,
  },  { background: palette.subtlePeach }),
];


export default new entities.Campaign({
  startId: 51204,
  lpId: 34179,
  issueCardId: 573230,
  version: 'new',
  name: 'New year, new home',
  date: '01.01.2027',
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
			footer_theme: 'subtlePeach',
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
			footer_theme: 'subtlePeach',
			// TopImageTitle_data: TopImageTitle_data,
      
      intro: intro,
			
    }
  ]
})