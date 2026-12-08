const campaignTranslationsSheet = '2026::02.12.26 - Pantone';

const tableQueries = [
	{ name: 'intro', tableRange: '20' },
	{ name: 'categories', tableRange: '21:22' },
	{ name: 'categoryLinks', tableRange: '29:32' },
];

const DATE = '20261202';

const lpHref = translateLink({ value: 'content/lp26-12-02' });

const links = {
	TopImage_src: translateImage({ value: `_${DATE}_tit_desktop.png` }),
	TopImage_src_1: translateImage({ value: `_${DATE}_tit_mobile.png` }),
	TopImage_src_2: getImageUrl(`${DATE}_top.png`, true),
	TopImage_href: lpHref,

	Intro_cta_href: lpHref,
};

const TopImage_data = {
	tdClasses: {
		TopImage_src: 'pantoneDesktop',
		TopImage_src_1: 'pantoneMobile',
	},
};

const additionalCss = `
.pantoneMobile{display:none;mso-hide:all;max-height:0;overflow:hidden;font-size:0;line-height:0;}
@media screen and (max-width:768px){.pantoneDesktop{display:none !important;}.pantoneMobile{display:table-cell !important;max-height:none !important;overflow:visible !important;}}
`;

const additionalCssLp = `
#newsletter .pantoneMobile{display:none;}
@media screen and (max-width:768px){#newsletter .pantoneDesktop{display:none !important;}#newsletter .pantoneMobile{display:table-cell !important;}}
`;

const palette = {
	page: '#E9F2F3',
	text: '#000000',
	accent: '#86CED2',
	accentText: '#000000',
	outroButton: '#FFFFFF',
	outroButtonText: '#000000',
};

const introButton = {
	variant: 'button',
	background: palette.accent,
	color: palette.accentText,
	align: 'center',
	fontSize: '20px',
	lineHeight: '24px',
	fontWeight: '700',
	letterSpacing: '0',
	paddingX: 25,
	paddingY: 11,
	mobilePaddingX: 22,
	mobilePaddingY: 10,
	borderRadius: '23px',
	textTransform: 'none',
};

const intro = {
	type: 'paragraph',
	position: 'afterTopImage',
	container: 'newsletterContainer55px',
	alignment: 'center',
	color: palette.text,
	backgroundColor: palette.page,
	spaceTop: 'newsletterBottom35px',
	cta: {
		...introButton,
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

const lineSrc = getImageUrl('20261210_line.png', true);

const productCategory = (number, name, href, phrase, ids, { last = false } = {}) => ({
	paddingTop: 0,
	spaceAfter: last ? 'newsletterBottom10px' : 'newsletterBottom15px',

	name,
	href,
	src: lineSrc,
	tdClass: 'newsletterContainer40px',
	container: 'newsletterContainer40px',

	background: palette.page,
	color: palette.text,

	type: 'grid',

	title: {
		show: true,
		position: 'afterImg',
		align: 'left',
		color: palette.text,
		spaceBefore: 'newsletterBottom30px',
	},

	paragraph: {
		spaceAfter: 'newsletterBottom30px',
	},

	cta: {
		variant: 'underline',
		phrase,
		position: 'afterProducts',
		align: 'left',
		color: palette.text,
		textTransform: 'none',
		spaceBefore: 'newsletterBottom35px',
		spaceAfter: 'newsletterBottom80px',
	},

	product: {
		name: true,
		align: 'left',
		background: palette.page,
		insetX: 0,
		containerInsetPct: 6.15,
		gapPct: 1.85,
		spaceTopClass: '',
		spaceBottomClass: '',
		nameGapClass: 'newsletterBottom10px',
		gapBetweenVertical: 'newsletterBottom20px',
		hideLastBottomGap: true,
		title: { color: palette.text, styles: 'text-transform: uppercase;' },
		prices: {
			lowColor: palette.text,
			highColor: palette.text,
		},
	},

	products: ids.map((id, i) => ({
		id,
		...(id ? {} : { href }),
		src: getImageUrl(`${DATE}_Cat${number - 1}${i + 1}.png`, true),
	})),
});

const outroHref = 'https://www.beliani.ch/living-room-furniture/all+products/';

const outroDome = (src, tdClass) => ({
	paddingTop: 0,
	spaceAfter: 0,

	href: outroHref,
	src,
	tdClass,

	background: palette.accent,
	color: palette.accentText,

	paragraph: {
		spaceAfter: 0,
	},
});

const outroDesktop = outroDome(translateImage({ value: `_${DATE}_bringhome_desktop.png` }), 'pantoneDesktop');

const outroMobile = {
	...outroDome(translateImage({ value: `_${DATE}_bringhome_mobile.png` }), 'pantoneMobile'),

	cta: {
		variant: 'button',
		phrase: 'Shop the color',
		position: 'afterImg',
		background: palette.outroButton,
		color: palette.outroButtonText,
		align: 'center',
		fontSize: '20px',
		lineHeight: '24px',
		fontWeight: '400',
		letterSpacing: '0',
		paddingX: 30,
		paddingY: 16,
		mobilePaddingX: 24,
		mobilePaddingY: 12,
		borderRadius: '0',
		textTransform: 'none',
		spaceBefore: 'newsletterBottom15px',
		spaceAfter: 'newsletterBottom60px',
	},
};

const categories = [
	productCategory(1, 'Furniture', 'https://www.beliani.ch/living-room-furniture/all+products/', 'Shop furniture', [
		697276, 680210, 605145, 724772, 658893, 667273,
	]),

	productCategory(2, 'Decor', 'https://www.beliani.ch/home-accessories/all+products/', 'Shop decor', [
		194772, 498094, 397052, 345674, 695492, 734012,
	], { last: true }),

	outroDesktop,
	outroMobile,
];

export default new entities.Campaign({
	startId: 50657,
	lpId: 33854,
	issueCardId: 550760,
	version: 'new',
	name: 'Pantone',
	date: '02.12.2026',
	figmaUrl: '',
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
			TopImage_data: TopImage_data,
			intro: intro,
			additionalCss: additionalCss,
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
			TopImage_data: TopImage_data,
			intro: introLp,
			additionalCss: additionalCssLp,
		},
	],
});
