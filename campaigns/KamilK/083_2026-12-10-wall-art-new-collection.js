const campaignTranslationsSheet = '2026::10.12.26 - Wall art - new collection';

const timerTranslationsSheet = '2026::01.12.26 - Advent Calendar';

const tableQueries = [
	{ name: 'intro', tableRange: '19' },
	{ name: 'categories', tableRange: '20:23' },
	{ name: 'paragraphs', tableRange: '24:25' },
	{ name: 'timer', tableRange: '52:53', tableName: timerTranslationsSheet },
];

const wallArtHref = 'https://www.beliani.ch/accessories-decor/wall-art-frames/sort_newest/';

const links = {
	TopImage_src: translateImage({ value: '_20261210_Top.png' }),
	TopImage_href: translateLink({ value: 'content/lp26-12-10' }),

	Intro_cta_href: wallArtHref,

	Timer_href: translateLink({ value: 'content/lp26-12-01' }),
};

const palette = {
	page: '#F7EAE9',
	title: '#750000',
	text: '#000000',
	button: '#FF2F00',
	buttonText: '#FFFFFF',
};

const button = {
	variant: 'button',
	background: palette.button,
	color: palette.buttonText,
	align: 'center',
	fontSize: '20px',
	lineHeight: '24px',
	fontWeight: '600',
	letterSpacing: '0',
	paddingX: 45,
	paddingY: 15,
	mobilePaddingX: 30,
	mobilePaddingY: 11,
	borderRadius: '3px',
	textTransform: 'none',
};

const textContainer = 'newsletterContainer40px';

const TopImage_data = {};

const intro = {
	type: 'paragraph',
	position: 'afterTopImage',
	container: textContainer,
	alignment: 'center',
	color: palette.text,
	backgroundColor: palette.page,
	spaceTop: 'newsletterBottom35px',
	cta: {
		...button,
		spaceBefore: 'newsletterBottom20px',
		spaceAfter: 'newsletterBottom35px',
	},
};

const introLp = {
	...intro,
	cta: {
		...intro.cta,
		fontFamily: "'Poppins', sans-serif",
	},
};

const timer = {
	deadline: '2026-12-10',
	utmContent: 'advent_inside_banner',
};

const Inside = {
	type: 'timer',
	position: 'beforeCategories',
	color: '#FFFFFF',
	backgroundColor: '#750000',
	unitBackground: '#AC6666',
};

const tile = (block, n, id) => ({ id, src: translateImage({ value: `20261210_Pic${block}${n}.png` }) });
const photo = (block, productId) => ({
	src: getImageUrl(`ns20261210_Cat0${block}.jpg`, true),
	width: 310,
	productId,
});

const mosaic = {
	type: 'photo-mosaic',
	href: wallArtHref,
	background: palette.page,
	color: palette.text,
	container: textContainer,
	blockGap: 'newsletterBottom80px',
};

const categoryParagraph = {
	show: true,
	position: 'beforeProducts',
	align: 'center',
	spaceAfter: 'newsletterBottom20px',
};

const categories = [
	{
		...mosaic,
		paddingTop: 'newsletterBottom80px',
		spaceAfter: 'newsletterBottom80px',
		title: { show: true, align: 'center', color: palette.title, spaceAfter: 'newsletterBottom15px' },
		paragraph: categoryParagraph,
		cta: { ...button, position: 'beforeProducts', spaceAfter: 'newsletterBottom35px' },
		blocks: [
			{ photo: photo(1, 850472), side: 'left', rows: [[170, 170], [170, 170]] },
			{ photo: photo(2, 855127), side: 'right', rows: [[170, 170], [170, 170]] },
		],
		products: [
			tile(0, 1, 851818),
			tile(0, 2, 850472),
			tile(0, 3, 851357),
			tile(0, 4, 850326),
			tile(1, 1, 855127),
			tile(1, 2, 855079),
			tile(1, 3, 855150),
			tile(1, 4, 855106),
		],
	},

	{
		...mosaic,
		paddingTop: 0,
		spaceAfter: 0,
		paragraph: categoryParagraph,
		cta: { ...button, position: 'beforeProducts', spaceAfter: 'newsletterBottom35px' },
		blocks: [
			{ photo: photo(3, 734144), side: 'left', rows: [[155, 185], [340]] },
			{ photo: photo(4, 850242), side: 'right', rows: [[155, 185], [340]] },
		],
		products: [
			tile(2, 1, 734144),
			tile(2, 2, 852216),
			tile(2, 3, 855078),
			tile(2, 4, 850242),
			tile(3, 1, 852070),
			tile(3, 2, 855077),
		],
	},

	{
		type: 'default',
		href: wallArtHref,
		background: palette.page,
		color: palette.text,
		container: textContainer,
		paddingTop: 0,
		paragraph: { spaceAfter: 0 },
		cta: { ...button, spaceBefore: 'newsletterBottom35px', spaceAfter: 0 },
		spaceAfter: 'newsletterBottom80px',
	},
];

export default new entities.Campaign({
	startId: 50786,
	lpId: 33927,
	issueCardId: 569454,
	version: 'new',
	name: 'Wall art: new collection',
	date: '10.12.2026',
	figmaUrl: 'https://www.figma.com/design/5UkOfMqiPUpmnvoEO8TcBt/2026.12.10---Newsletter---Wall-art--new-collection?node-id=10002-8591&t=Hq4j6ZNU0F7onwzs-1',
	templates: [
		{
			name: 'Newsletter',
			type: types.NEWSLETTER,
			template: templates.Thursday,
			css: types.CSS.NS_THURSDAY,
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
			TopImage_data: TopImage_data,
			intro: intro,
		},
		{
			name: 'Landing',
			type: types.LANDINGPAGE,
			template: templates.Thursday,
			css: types.CSS.LP_THURSDAY,
			translationsSpreadsheet: campaignTranslationsSheet,

			background: palette.page,
			color: palette.text,

			categories: categories,
			links: links,
			tableQueries: tableQueries,
			timer: timer,
			Inside: Inside,
			TopImage_data: TopImage_data,
			intro: introLp,
		},
	],
});
