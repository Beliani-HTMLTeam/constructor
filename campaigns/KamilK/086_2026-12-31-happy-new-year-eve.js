const campaignTranslationsSheet = '2026::31.12.26 - Happy New Year Eve';

const timerTranslationsSheet = '2026::28.12.26 - Free Candle';

const tableQueries = [
	{ name: 'intro', tableRange: '19' },
	{ name: 'banner', tableRange: '20:23' },
	{ name: 'shopByCategory', tableRange: '24' },
	{ name: 'timer', tableRange: '15:16', tableName: timerTranslationsSheet },
];

const lpHref = translateLink({ value: 'content/lp26-12-31' });

const links = {
	TopImage_src: translateImage({ value: '_20261231_Pic.png' }),
	TopImage_href: lpHref,

	Intro_cta_href: lpHref,

	Timer_href: translateLink({ value: 'content/lp26-12-28' }),
};

const palette = {
	page: '#F6E7E6',
	text: '#750000',
	button: '#750000',
	buttonText: '#FFFFFF',
	banner: '#760505',
};

const button = {
	variant: 'button',
	background: palette.button,
	color: palette.buttonText,
	align: 'center',
	fontSize: '18px',
	lineHeight: '22px',
	fontWeight: '400',
	letterSpacing: '0',
	paddingX: 45,
	paddingY: 13,
	mobilePaddingX: 30,
	mobilePaddingY: 11,
	borderRadius: '3px',
	textTransform: 'none',
};

const candle = (id, number) => ({
	id,
	titlePhrase: 'Scented Candles',
	src: getImageUrl(`20270101freebie${number}.png`, true),
});

const timer = {
	theme: 'Warm Yellow',
	deadline: '2027-01-03',
	cta: { phrase: 'Shop now' },
	freebies: [candle(408793, 1), candle(409383, 2), candle(408914, 3), candle(409176, 4)],
};

const Inside = {
	type: 'timer',
	position: 'afterCategories',
	spaceAfter: 'newsletterBottom80px',
	spaceAfterBackground: palette.page,
};

const intro = {
	type: 'paragraph',
	position: 'afterTopImage',
	container: 'newsletterContainer40px',
	alignment: 'center',
	color: palette.text,
	backgroundColor: palette.page,
	spaceTop: 'newsletterBottom35px',
	spaceBottom: 'newsletterBottom45px',
	paragraph: { className: 'newYearIntro' },
};

const categoryRows = [
	[
		{ name: 'Sofas', href: 'https://www.beliani.ch/sofas/', src: translateImage({ value: '_20261231_Cat00.png' }) },
		{ name: 'Beds', href: 'https://www.beliani.ch/beds/', src: translateImage({ value: '_20261231_Cat10.png' }) },
		{ name: 'Armchairs', href: 'https://www.beliani.ch/armchairs/', src: translateImage({ value: '_20261231_Cat20.png' }) },
	],
	[
		{ name: 'Chairs', href: 'https://www.beliani.ch/chairs/', src: translateImage({ value: '_20261231_Cat30.png' }) },
		{ name: 'Tables', href: 'https://www.beliani.ch/tables/', src: translateImage({ value: '_20261231_Cat40.png' }) },
		{ name: 'Storage', href: 'https://www.beliani.ch/storage/', src: translateImage({ value: '_20261231_Cat50.png' }) },
	],
	[
		{ name: 'Kids', href: 'https://www.beliani.ch/children-room/', src: translateImage({ value: '_20261231_Cat60.png' }) },
		{ name: 'Textiles', href: 'https://www.beliani.ch/textiles/', src: translateImage({ value: '_20261231_Cat70.png' }) },
		{ name: 'Lighting', href: 'https://www.beliani.ch/lighting/', src: translateImage({ value: '_20261231_Cat80.png' }) },
	],
	[
		{ name: 'Bathtubs', href: 'https://www.beliani.ch/bathtubs-hot-tubs/', src: translateImage({ value: '_20261231_Cat90.png' }) },
		{ name: 'Desks', href: 'https://www.beliani.ch/office-furniture/desks-eng/', src: translateImage({ value: '_20261231_Cat100.png' }) },
		{ name: 'Rugs', href: 'https://www.beliani.ch/rugs/', src: translateImage({ value: '_20261231_Cat110.png' }) },
	],
];

const categories = [
	{
		type: 'bg-banner',
		background: palette.banner,
		color: palette.buttonText,
		paddingTop: 0,
		paragraph: { spaceAfter: 0 },
		spaceAfter: 0,
		banner: {
			image: getImageUrl('20261224_InsideBanner_background.png', true),
			color: palette.banner,
			href: translateLink({ value: 'content/lp26-12-27' }),
			container: 'newsletterContainer10px',
			query: 'banner',
			paddingTop: 'newsletterBottom20px',
			paddingBottom: 'newsletterBottom30px',
			title: { className: 'winterBannerTitle', fontSize: 30, color: palette.buttonText },
			subtitle: { className: 'winterBannerSubtitle', fontSize: 44, color: palette.buttonText, spaceBefore: 'newsletterBottom10px' },
			cta: {
				...button,
				background: palette.buttonText,
				color: palette.button,
				spaceBefore: 'newsletterBottom25px',
			},
		},
	},
	{
		type: 'rowswith3categories',
		href: 'https://www.beliani.ch/',
		background: palette.page,
		color: palette.text,
		paddingTop: 'newsletterBottom35px',
		paragraph: { spaceAfter: 0 },
		spaceAfter: 'newsletterBottom35px',
		container: 'categoryTilesContainer',
		containerPadding: 35,
		tileGap: 20,
		spaceBetweenRows: 0,
		heading: { query: 'shopByCategory', spaceAfter: 'newsletterBottom30px' },
		categories: categoryRows,
		cta: { ...button, spaceBefore: 'newsletterBottom15px' },
	},
];

const additionalCss = `
.newYearIntro{font-size:25px;line-height:1.2;font-family:"Open Sans",sans-serif;font-weight:400;}
.winterBannerTitle{font-size:30px;line-height:1.2;font-family:"Open Sans",sans-serif;font-weight:400;}
.winterBannerSubtitle{font-size:44px;line-height:1.2;font-family:"Open Sans",sans-serif;font-weight:400;}
.categoryTilesContainer{padding-left:35px;padding-right:35px;}
@media screen and (max-width:768px){.newYearIntro{font-size:18px;}.winterBannerTitle{font-size:18px;}.winterBannerSubtitle{font-size:26px;}.categoryTilesContainer{padding-left:10px;padding-right:10px;}.newsletterCategoryTile{width:auto !important;}.newsletterCategoryGap{width:8px !important;}}
`;

const additionalCssLp = `
#newsletter .newYearIntro{font-size:25px;line-height:1.2;font-family:"Poppins",sans-serif;font-weight:400;}
#newsletter .winterBannerTitle{font-size:30px;line-height:1.2;font-family:"Poppins",sans-serif;font-weight:400;}
#newsletter .winterBannerSubtitle{font-size:44px;line-height:1.2;font-family:"Poppins",sans-serif;font-weight:400;}
#newsletter .categoryTilesContainer{padding-left:35px;padding-right:35px;}
@media screen and (max-width:768px){#newsletter .newYearIntro{font-size:18px;}#newsletter .winterBannerTitle{font-size:18px;}#newsletter .winterBannerSubtitle{font-size:26px;}#newsletter .categoryTilesContainer{padding-left:10px;padding-right:10px;}#newsletter .newsletterCategoryTile{width:auto !important;}#newsletter .newsletterCategoryGap{width:8px !important;}}
`;

export default new entities.Campaign({
	startId: 51171,
	lpId: 34158,
	issueCardId: 571887,
	version: 'new',
	name: 'Happy New Year Eve',
	date: '31.12.2026',
	figmaUrl: 'https://www.figma.com/design/TOwctuEpGlx7HSH2UrxOCf/2026.12.31---Newsletter---Happy-New-Year-Eve?node-id=10001-8591&t=UL0TnfSd0uij3Dmm-1',
	templates: [
		{
			name: 'Newsletter',
			type: types.NEWSLETTER,
			template: templates.Thursday,
			css: types.CSS.NS_THURSDAY,
			additionalCss: additionalCss,
			translationsSpreadsheet: campaignTranslationsSheet,

			background: palette.page,
			color: palette.text,

			wrapper: types.WRAPPER,
			optimizeCss: true,

			categories: categories,
			links: links,
			tableQueries: tableQueries,
			timer: timer,
			Inside: Inside,
			intro: intro,
		},
		{
			name: 'Landing',
			type: types.LANDINGPAGE,
			template: templates.Thursday,
			css: types.CSS.LP_THURSDAY,
			additionalCss: additionalCssLp,
			translationsSpreadsheet: campaignTranslationsSheet,

			background: palette.page,
			color: palette.text,

			categories: categories,
			links: links,
			tableQueries: tableQueries,
			timer: timer,
			Inside: Inside,
			intro: intro,
		},
	],
});
