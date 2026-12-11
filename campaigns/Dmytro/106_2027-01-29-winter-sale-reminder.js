const campaignTranslationsSheet = '2027::29.01.27 - Winter Sale final reminder';

const tableQueries = [
  ...[
		["TopImageTitle", "16:17", campaignTranslationsSheet],
		["intro", "18", "2026::27.12.26 - Winter Sale Start"],
  ].map(([name, tableRange, tableName]) => ({
    name,
    tableRange,
    tableName,
  }))
]

const lpHref = translateLink({ value: 'content/lp27-01-29' });
 
const links = {
	TopImageTitle_href: lpHref,
	TopImageTitle_src: translateImage({ value: '20270129_01.png' }),
 
	TopImage_src: translateImage({ value: '20270129_gif.gif' }),
	TopImage_href: lpHref,

	Timer_href: lpHref,
};

const TopImageTitle_data = {
	  color: '#ffffff',
	  backgroundColor: '#750000',
	  type: 'twoSameLinesMedium',
		spaceAfter: false,
	};

const palette = {
	accent: '#FF2F00',
	dark: '#750000',
	text: '#ffffff',
	page: '#750000',
	cta: '#FF8C00',
	tilesBg: '#F6E7E6',
	toastBg: '#FFE0D4',
	buttonBg: "#F6E7E6"
};

const button = {
	show: true,
	align: 'center',
	variant: 'button',
	background: palette.buttonBg,
	fontSize: '20px',
	lineHeight: '24px',
	fontWeight: '600',
	letterSpacing: '0',
	paddingX: 45,
	paddingY: 15,
	mobilePaddingX: 20,
	mobilePaddingY: 10,
};

const timer = {
	deadline: '2027-01-31',

};

const timerInside = {
	type: 'timer',
	position: 'afterTiT',
	color: '#ffffff',
	backgroundColor: '#750000',
	unitBackground: '#AC6666',
	showCta: false,
	showTitles: false,
	spaceTop: 'newsletterBottom35px',
	spaceBottom: 'newsletterBottom20px',
	container: 'newsletterContainer60px',
};
 
const additionalCss = `
`;
 
const additionalCssLp = `
`;

const intro = {
	type: 'paragraph',
	position: 'afterTopImage',
	// own class - newsletterContainer60px has no mobile rule in thursday.css and is also used by the header
	container: 'newsletterContainer',
	alignment: 'center',
	color: palette.text,
	backgroundColor: palette.page,
	spaceTop: 'newsletterBottom35px',
	// no CTA here - the "Shop now" button sits under the "Shop by category" heading (categories.heading.cta)
};
 
const categories = [
	{
		type: 'small-tiles',
		href: 'https://beliani.ch',
		paddingTop: '0',
		background: palette.page,
		color: palette.text,
		paragraph: {
			position: 'afterProducts',
			spaceAfter: 'newsletterBottom35px',
		},
		spaceAfter: 'newsletterBottom35px',
		cta: {
			phrase: 'Shop all categories',
			color: palette.dark,
			 background: palette.buttonBg,
			variant: 'button',
			textTransform: 'none',
			fontSize: '20px',
			mobileFontSize: '16px',
			fontWeight: '600',
	lineHeight: '24px',
	paddingX: 45,
	paddingY: 15,
	mobilePaddingX: 20,
	mobilePaddingY: 10,
		},
		tiles: {
			padding: 6,
			background: 'f6e7e6',
			text: '750000',
			items: [
				{
					name: 'Outdoor', // uzywane jako Alt, getCategoryTitle(name)
					href: 'https://www.beliani.ch/garden-furniture', // link do kategorii -> getCategoryLink(href)
					// src -> getImageUrl(/category_tiles/${background_color to lowercase if any letters}/${text_color to lowercase if any letters}/${slug}_${name to lowercase}, true)
				},
				{ name: 'Sofas', href: 'https://www.beliani.ch/sofas' },
				{ name: 'Beds', href: 'https://www.beliani.ch/beds' },
				{ name: 'Armchairs', href: 'https://www.beliani.ch/armchairs' },
				{ name: 'Chairs', href: 'https://www.beliani.ch/chairs' },
				{ name: 'Tables', href: 'https://www.beliani.ch/tables' },
				{ name: 'Storage', href: 'https://www.beliani.ch/storage' },
				{ name: 'Kids', href: 'https://www.beliani.ch/children-room' },
				{ name: 'Textiles', href: 'https://www.beliani.ch/textiles' },
				{ name: 'Lighting', href: 'https://www.beliani.ch/lighting' },
				{ name: 'Bathtubs', href: 'https://www.beliani.ch/bathtubs-hot-tubs' },
				{ name: 'Desks', href: 'https://www.beliani.ch/office-furniture/desks' },
				{ name: 'Rugs', href: 'https://www.beliani.ch/rugs' },
				{ name: 'Accessories', href: 'https://www.beliani.ch/home-accessories/accessories-decor' },
			],
		},
	},
];
 
export default new entities.Campaign({
	startId: 50978,
	lpId: 34053,
	issueCardId: 570265,
	version: 'new',
	name: 'Winter Sale Reminder',
	date: '29.01.2027',
	figmaUrl: 'https://www.figma.com/design/TgL5en8DQWrlrGWFZqHMPB/Winter-Sale-final-reminder---Friday-2027.01.29?node-id=0-1&t=93k0Nqd0W8RHiZPu-1',
	templates: [
		{
			name: 'Newsletter',
			type: types.NEWSLETTER,
			template: templates.Friday,
			css: types.CSS.NS_FRIDAY,
			translationsSpreadsheet: campaignTranslationsSheet,
 
			background: palette.page,
			color: palette.text,
 
			wrapper: types.WRAPPER,

			Inside: timerInside,
			timer: timer,
 
			categories: categories,
			links: links,
			tableQueries: tableQueries,
			additionalCss: additionalCss,
			footer_theme: 'peach',
			optimizeCss: true,
			TopImageTitle_data: TopImageTitle_data,
			intro: intro,
		},
 
		{
			name: 'Landing',
			type: types.LANDINGPAGE,
			template: templates.Friday,
			css: types.CSS.LP_FRIDAY,
			translationsSpreadsheet: campaignTranslationsSheet,
 
			background: palette.page,
			color: palette.text,

			Inside: timerInside,
			timer: timer,
 
			categories: categories,
			links: links,
			tableQueries: tableQueries,
			additionalCss: additionalCssLp,
			footer_theme: 'peach',
			TopImageTitle_data: TopImageTitle_data,
			intro: intro,
		},
	],
});