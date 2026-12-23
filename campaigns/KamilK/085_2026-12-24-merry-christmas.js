const campaignTranslationsSheet = '2026::24.12.26 - Merry Christmas';

const timerTranslationsSheet = '2026::01.12.26 - Advent Calendar';

const tableQueries = [
	{ name: 'intro', tableRange: '17' },
	{ name: 'banner', tableRange: '18:20' },
	{ name: 'timer', tableRange: '52:53', tableName: timerTranslationsSheet },
];

const lpHref = translateLink({ value: 'content/lp26-12-24' });

const links = {
	TopImage_src: translateImage({ value: '20261224_Gif.gif' }),
	TopImage_href: lpHref,

	Intro_cta_href: lpHref,

	Timer_href: translateLink({ value: 'content/lp26-12-01' }),
};

const palette = {
	page: '#F6E7E6',
	text: '#000000',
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

const TopImage_data = {};

const timer = {
	deadline: '2026-12-24',
	utmContent: 'advent_inside_banner',
	cta: { phrase: 'See more' },
};

const Inside = {
	type: 'timer',
	position: 'beforeCategories',
	color: '#FFFFFF',
	backgroundColor: '#750000',
	unitBackground: '#AC6666',
};

const intro = {
	type: 'paragraph',
	position: 'afterTimer',
	container: 'newsletterContainer55px',
	alignment: 'center',
	color: palette.text,
	backgroundColor: palette.page,
	spaceTop: 'newsletterBottom35px',
	spaceBottom: 'newsletterBottom45px',
	paragraph: { className: 'christmasIntro' },
};

const categoryTiles = [
	{ name: 'Outdoor', href: 'https://www.beliani.ch/garden-furniture/outdoor-furniture/' },
	{ name: 'Sofas', href: 'https://www.beliani.ch/sofas/' },
	{ name: 'Beds', href: 'https://www.beliani.ch/beds/' },
	{ name: 'Armchairs', href: 'https://www.beliani.ch/armchairs/' },
	{ name: 'Chairs', href: 'https://www.beliani.ch/chairs/' },
	{ name: 'Tables', href: 'https://www.beliani.ch/tables/' },
	{ name: 'Storage', href: 'https://www.beliani.ch/storage/' },
	{ name: 'Kids', href: 'https://www.beliani.ch/children-room/' },
	{ name: 'Textiles', href: 'https://www.beliani.ch/textiles/' },
	{ name: 'Lighting', href: 'https://www.beliani.ch/lighting/' },
	{ name: 'Bathtubs', href: 'https://www.beliani.ch/bathtubs-hot-tubs/' },
	{ name: 'Desks', href: 'https://www.beliani.ch/office-furniture/desks-eng/' },
	{ name: 'Rugs', href: 'https://www.beliani.ch/rugs/' },
	{ name: 'Accessories', href: 'https://www.beliani.ch/home-accessories/accessories-decor/' },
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
			height: 310,
			href: 'https://www.beliani.ch/',
			container: 'newsletterContainer10px',
			query: 'banner',
			paddingTop: 'newsletterBottom20px',
			paddingBottom: 'newsletterBottom30px',
			title: { className: 'winterBannerTitle', color: palette.buttonText },
			subtitle: { className: 'winterBannerSubtitle', color: palette.buttonText, spaceBefore: 'newsletterBottom10px' },
			cta: {
				...button,
				background: palette.buttonText,
				color: palette.button,
				spaceBefore: 'newsletterBottom25px',
			},
		},
	},
	{
		type: 'small-tiles',
		background: palette.page,
		color: palette.text,
		paddingTop: 'newsletterBottom35px',
		paragraph: { spaceAfter: 0 },
		spaceAfter: 'newsletterBottom35px',
		tiles: {
			background: '750000',
			text: 'ffffff',
			items: categoryTiles,
		},
	},
];

const additionalCss = `
.christmasIntro{font-size:25px;line-height:1.2;font-family:"Open Sans",sans-serif;font-weight:400;}
.winterBannerTitle{font-size:44px;line-height:1.2;font-family:"Open Sans",sans-serif;font-weight:400;}
.winterBannerSubtitle{font-size:30px;line-height:1.2;font-family:"Open Sans",sans-serif;font-weight:400;}
@media screen and (max-width:768px){.christmasIntro{font-size:18px;}.winterBannerTitle{font-size:24px;}.winterBannerSubtitle{font-size:18px;}}
`;

const additionalCssLp = `
#newsletter .christmasIntro{font-size:25px;line-height:1.2;font-family:"Poppins",sans-serif;font-weight:400;}
#newsletter .winterBannerTitle{font-size:44px;line-height:1.2;font-family:"Poppins",sans-serif;font-weight:400;}
#newsletter .winterBannerSubtitle{font-size:30px;line-height:1.2;font-family:"Poppins",sans-serif;font-weight:400;}
@media screen and (max-width:768px){#newsletter .christmasIntro{font-size:18px;}#newsletter .winterBannerTitle{font-size:24px;}#newsletter .winterBannerSubtitle{font-size:18px;}}
`;

export default new entities.Campaign({
	startId: 51074,
	lpId: 34116,
	issueCardId: 570427,
	version: 'new',
	name: 'Merry Christmas',
	date: '24.12.2026',
	figmaUrl: 'https://www.figma.com/design/pgI6VCUTpIqV4L2YXd9wMj/Newsletter-Merry-Christmas---Thursday-2026.12.24?node-id=0-1&t=HxwpnhHx3MQLvTgT-1',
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
			TopImage_data: TopImage_data,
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
			TopImage_data: TopImage_data,
			intro: intro,
		},
	],
});
