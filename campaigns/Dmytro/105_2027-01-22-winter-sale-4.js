const campaignTranslationsSheet = '22.01.27 - Winter Sale 4th';

const tableQueries = [
	...[
		["intro", "18", "2026::27.12.26 - Winter Sale Start"],
		["categories_title", "17", '2027::08.01.27 - Winter Sale 2nd'],
	].map(([name, tableRange, tableName]) => ({
		name,
		tableRange,
		tableName,
	}))
]

const lpHref = translateLink({ value: 'content/lp27-01-22' });

const links = {
	TopImage_src: translateImage({ value: '20270122_gif.gif' }),
	TopImage_href: lpHref,

	TopImage_src_landing: translateImage({ value: '20270122_gif.gif' }),

	Intro_cta_href: 'https://www.beliani.ch/',
};

const palette = {
	accent: '#FF2F00',
	dark: '#750000',
	text: '#750000',
	page: '#F6E7E6',
	cta: '#FF8C00',
	buttonColor: "#F6E7E6",
	tilesBg: '#F6E7E6',
	toastBg: '#FFE0D4',
	buttonBg: "#FD9000"
};

const button = {
	show: true,
	align: 'center',
	variant: 'button',
	background: palette.dark,
	color: palette.buttonColor,
	fontSize: '20px',
	lineHeight: '20px',
	fontWeight: '600',
	letterSpacing: '0',
	paddingX: 45,
	paddingY: 15,
	// one mobile size for every CTA (heading + all tiles): the half-width tiles need the small one
	// ("Shop now" stays in one line, neighbouring buttons don't touch), so all buttons use it
	mobileFontSize: '16px',
	mobileLineHeight: '20px',
	mobilePaddingX: 15,
	mobilePaddingTop: 10,
	mobilePaddingBottom: 10,
	borderRadius: '4px',
	textTransform: 'none',
	textDecoration: 'none'
};

const additionalCss = `
.newsletterBottom45px {
		padding-bottom: 45px;}
.newsletterTitle {
	font-size: 34px;
	line-height: 1.0;
}
	

@media screen and (max-width: 768px) {
	.newsletterCategoryTile {
		font-size: 22px !important;
		line-height: 1.2 !important;}
	.newsletterTitle {
		font-size: 24px !important;
	}
	.newsletterBottom45px {
		padding-bottom: 30px;}
	.categoryTileName18 {
		font-size: 18px !important;}
	.categoryTileNameDach {
		font-size: 16px !important;}
	.categoryTileName17 {
		font-size: 17px !important;}
}
`;

const additionalCssLp = `
#newsletter .newsletterBottom45px {
		padding-bottom: 45px;}

#newsletter .newsletterTitle {
	font-size: 34px;
	line-height: 1.0;
}

@media screen and (max-width: 768px) {
#newsletter .newsletterCategoryTile {
	font-size: 22px !important;
	line-height: 1.2 !important;}

#newsletter .newsletterTitle {
	font-size: 24px !important;
}
	#newsletter .newsletterBottom45px {
		padding-bottom: 30px;}
	#newsletter .categoryTileName18 {
		font-size: 18px !important;}
	#newsletter .categoryTileNameDach {
		font-size: 16px !important;}
	#newsletter .categoryTileName17 {
		font-size: 17px !important;}
}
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

// shared look of both category blocks: name under the image, filled button under the name
const categoryBase = {
	spaceAfter: 'newsletterBottom80px',
	background: palette.page,
	color: palette.text,
	// rowswith1category has no 'button' text layout - rowswith2categories with 1 column does
	type: 'rowswith2categories',
	showTileText: true,
	// spacing between blocks = only the previous block's spaceAfter (default newsletterBottom80px):
	// no top padding (Categories.js default: 60px first block, 35px others) and
	// no paragraph spacer (Categories.js adds 35px before the tiles when there is no paragraph)
	paddingTop: 0,
	paragraph: { spaceAfter: 0 },
	tileNameColor: palette.text,
	tileCtaColor: palette.text,
	tileImageSize: { width: 590, height: 411 },
	container: 'newsletterContainer30px',
	containerPadding: 30,
	tileGap: 16,
	// 'stacked' | 'inRow' | 'button' (name centered + filled button underneath)
	tileTextLayout: 'button',
	// spacer rows (Space()) above and below the name: 20px each
	tileNameSpaceBefore: 'newsletterBottom20px',
	// inline on the name cell (newsletter + LP, Outlook gets 36px line)
	tileNameFontSize: 30,
	mobileTileNameFontSize: 22,
	tileNameLineHeight: 1.2,
	tileNameFontWeight:700,
	// same button as the heading CTA (incl. mobile size); tileButton takes paddingTop/Bottom instead of paddingY
	tileButton: {
		...button,
		paddingTop: button.paddingY,
		paddingBottom: button.paddingY,
		// spacer row above the button (class), not padding
		spaceBefore: 'newsletterBottom20px',
	},
};

const categories = [
	// "Shop by category" + Shop now, then Sofas full width
	{
		...categoryBase,
		columns: 1,
		
		heading: {
			align: 'center',
			spaceAfter: 'newsletterBottom35px',
			styles: 'font-weight: 700;',
			// first cell of the "categories_title" tableQuery (row 17)
			query: 'categories_title',
			cta: {
				...button,
				href: 'https://www.beliani.ch/',
				spaceAfter: 'newsletterBottom80px',
			},
		},
		categories: [
			{
				name: "Living Room",
				href: 'https://www.beliani.ch/living-room-furniture/',
				src: translateImage({ value: '20270122_Cat1.png' }),
			},
		],
	},
	// Beds + Armchairs in one row (images A and B)
	{
		...categoryBase,
		columns: 1,
		spaceAfter: 'newsletterBottom80px',
		categories: [
			{
				name: "Bedroom",
				href: 'https://www.beliani.ch/bedroom-furniture/',
				src: translateImage({ value: '20270122_Cat2.png' }),
			},
		],
	},
	{
		...categoryBase,
		columns: 1,
		spaceAfter: 'newsletterBottom80px',
		categories: [
			{
				name: "Dining Room",
				href: 'https://www.beliani.ch/dining-room-furniture/',
				src: translateImage({ value: '20270122_Cat3.png' }),
			},
		],
	},
	{
		...categoryBase,
		columns: 1,
		spaceAfter: 'newsletterBottom80px',
		categories: [
			{
				name: "Bathroom",
				href: 'https://www.beliani.ch/bathroom-furniture/',
				src: translateImage({ value: '20270122_Cat4.png' }),
			},
		],
	},
	{
		...categoryBase,
		columns: 1,
		spaceAfter: 'newsletterBottom80px',
		categories: [
			{
				name: "Home Office",
				href: 'https://www.beliani.ch/office-furniture/',
				src: translateImage({ value: '20270122_Cat5.png' }),
			},
		],
	},
	{
		...categoryBase,
		columns: 1,
		spaceAfter: 'newsletterBottom80px',
		categories: [
			{
				name: "Kids Room",
				href: 'https://www.beliani.ch/children-room/',
				src: translateImage({ value: '20270122_Cat6.png' }),
			},
		],
	},
	
];

export default new entities.Campaign({
	startId: 50946,
	lpId: 34032,
	issueCardId: 570263,
	version: 'new',
	name: 'Winter Sale 4',
	date: '22.01.2027',
	figmaUrl: 'https://www.figma.com/design/F20dmjsn5uBv9PEw7fdDXG/Winter-Sale-4th---Friday-2027.01.22?node-id=4001-6&t=ESZX9k8xTsSNbAww-1',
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

			categories: categories,
			links: links,
			tableQueries: tableQueries,
			additionalCss: additionalCss,
			footer_theme: 'peach',
			optimizeCss: true,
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

			categories: categories,
			links: links,
			tableQueries: tableQueries,
			additionalCss: additionalCssLp,
			footer_theme: 'peach',
			showFooter: true,
			intro: intro,

		},
	],
});