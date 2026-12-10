const campaignTranslationsSheet = '2027::15.01.27 - Winter Sale 3rd';

const tableQueries = [
	...[
		["intro", "18", "2026::27.12.26 - Winter Sale Start"],
	].map(([name, tableRange, tableName]) => ({
		name,
		tableRange,
		tableName,
	}))
]

const lpHref = translateLink({ value: 'content/lp27-01-15' });

const links = {
	TopImage_src: translateImage({ value: '20270115_gif.gif' }),
	TopImage_href: lpHref,

	TopImage_src_landing: translateImage({ value: '20270115_gif.gif' }),

	Intro_cta_href: 'https://www.beliani.ch/',
};

const palette = {
	accent: '#FF2F00',
	dark: '#750000',
	text: '#750000',
	page: '#FFEBE2',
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
	container: 'newsletterContainer',
	containerPadding: 20,
	tileGap: 16,
	// 'stacked' | 'inRow' | 'button' (name centered + filled button underneath)
	tileTextLayout: 'button',
	// spacer rows (Space()) above and below the name: 20px each
	tileNameSpaceBefore: 'newsletterBottom20px',
	// inline on the name cell (newsletter + LP, Outlook gets 36px line)
	tileNameFontSize: 30,
	mobileTileNameFontSize: 22,
	tileNameLineHeight: 1.2,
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
		tileImageSize: { width: 610, height: 356 },
		heading: {
			align: 'center',
			spaceAfter: 'newsletterBottom35px',
			styles: 'font-weight: 700;',
			// static phrase (templates sheet) - the campaign tab has no "Shop by category" row
			phrase: 'Shop by category',
			cta: {
				...button,
				href: 'https://www.beliani.ch/',
				spaceAfter: 'newsletterBottom80px',
			},
		},
		categories: [
			{
				name: "Sofas",
				href: 'https://www.beliani.ch/sofas/',
				src: translateImage({ value: '20270115_Cat1.png' }),
			},
		],
	},
	// Beds + Armchairs in one row (images A and B)
	{
		...categoryBase,
		columns: 2,
		paddingTop: 0,
		// A + B are one picture cut in half (the -50% badge sits on the seam) - no gap between them
		tileGap: 0,
		tileImageSize: { width: 305, height: 300 },
		categories: [
			{
				name: "Beds",
				href: 'https://www.beliani.ch/beds/',
				src: translateImage({ value: '20270115_Cat2A.png' }),
				// page-coloured strip at the seam - name + button centered on the photo
				textInset: { right: 13 },
			},
			{
				name: "Armchairs",
				href: 'https://www.beliani.ch/armchairs/',
				src: translateImage({ value: '20270115_Cat2B.png' }),
				// page-coloured strip at the seam - name + button centered on the photo
				textInset: { left: 3 },
			},
		],
	},
	{
		...categoryBase,
		columns: 1,
		spaceAfter: 'newsletterBottom80px',
		tileImageSize: { width: 610, height: 356 },
		categories: [
			{
				name: "Chairs",
				href: 'https://www.beliani.ch/chairs/ ',
				src: translateImage({ value: '20270115_Cat3.png' }),
			},
		],
	},
	// Beds + Armchairs in one row (images A and B)
	{
		...categoryBase,
		columns: 2,
		paddingTop: 0,
		// A + B are one picture cut in half (the -50% badge sits on the seam) - no gap between them
		tileGap: 0,
		tileImageSize: { width: 305, height: 300 },
		categories: [
			{
				name: "Tables",
				href: 'https://www.beliani.ch/tables',
				src: translateImage({ value: '20270115_Cat4A.png' }),
				// page-coloured strip at the seam - name + button centered on the photo
				textInset: { right: 9 },
			},
			{
				name: "Storage",
				href: 'https://www.beliani.ch/storage',
				src: translateImage({ value: '20270115_Cat4B.png' }),
				// page-coloured strip at the seam - name + button centered on the photo
				textInset: { left: 6 },
			},
		],
	},
	{
		...categoryBase,
		columns: 1,
		tileImageSize: { width: 610, height: 356 },
		categories: [
			{
				name: "Bathtubs",
				href: 'https://www.beliani.ch/bathtubs-hot-tubs',
				src: translateImage({ value: '20270115_Cat5.png' }),
			},
		],
	},
	// Beds + Armchairs in one row (images A and B)
	{
		...categoryBase,
		columns: 2,
		paddingTop: 0,
		// A + B are one picture cut in half (the -50% badge sits on the seam) - no gap between them
		tileGap: 0,
		tileImageSize: { width: 305, height: 300 },
		categories: [
			{
				name: "Desks",
				href: 'https://www.beliani.ch/office-furniture/desks',
				src: translateImage({ value: '20270115_Cat6A.png' }),
				// page-coloured strip at the seam - name + button centered on the photo
				textInset: { right: 2 },
			},
			{
				name: "Rugs",
				href: 'https://www.beliani.ch/rugs',
				src: translateImage({ value: '20270115_Cat6B.png' }),
				// page-coloured strip at the seam - name + button centered on the photo
				textInset: { left: 13 },
			},
		],
	},
	{
		...categoryBase,
		columns: 1,
		tileImageSize: { width: 610, height: 356 },
		categories: [
			{
				name: "Accessories",
				href: 'https://www.beliani.ch/home-accessories/accessories-decor',
				src: translateImage({ value: '20270115_Cat7.png' }),
			},
		],
	},
];

export default new entities.Campaign({
	startId: 50914,
	lpId: 34011,
	issueCardId: 570259,
	version: 'new',
	name: 'Winter Sale 3',
	date: '15.01.2027',
	figmaUrl: 'https://www.figma.com/design/SbH95XrlpPjKUWkdWzE8VV/Winter-Sale-3rd---Friday-2027.01.15?node-id=0-1&t=htmklVOaOwiRGfgA-1',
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