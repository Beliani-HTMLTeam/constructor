const campaignTranslationsSheet = '2027::07.01.27 - Lighting up to 50% off';

const timerTranslationsSheet = '2027::Voucher - 04.01.27 - Sofas and Free Cushions';

const tableQueries = [
	{ name: 'intro', tableRange: '18:19' },
	{ name: 'categories', tableRange: '20:23' },
	{ name: 'paragraphs', tableRange: '24:27' },
	{ name: 'timer', tableRange: '15:16', tableName: timerTranslationsSheet },
];

const campaignImage = (name) => getImageUrl(name, true).replace(/\/static\/\d{4}\//, '/static/2027/');

const links = {
	TopImage_src: campaignImage('20270107_Gif.gif'),
	TopImage_href: translateLink({ value: 'content/lp27-01-07' }),

	Intro_cta_href: 'https://www.beliani.ch/lighting/',

	Timer_href: translateLink({ value: 'content/lp27-01-04' }),
};

const palette = {
	page: '#FFE0D9',
	alt: '#750000',
	text: '#000000',
	altText: '#FFFFFF',
	title: '#750000',
	price: '#750000',
	box: '#FFFFFF',
};

const button = {
	variant: 'button',
	background: palette.alt,
	color: palette.altText,
	align: 'center',
	fontSize: '20px',
	lineHeight: '24px',
	fontWeight: '600',
	letterSpacing: '0',
	paddingX: 45,
	paddingY: 16,
	mobilePaddingX: 30,
	mobilePaddingY: 11,
	borderRadius: '3px',
	textTransform: 'none',
};

const altButton = {
	...button,
	background: palette.page,
	color: palette.alt,
};

const intro = {
	type: 'paragraph',
	position: 'afterTimer',
	container: 'newsletterContainer40px',
	alignment: 'center',
	color: palette.text,
	backgroundColor: palette.page,
	spaceTop: 'newsletterBottom35px',
	title: { spaceAfter: 'newsletterBottom35px' },
	cta: {
		...button,
		spaceBefore: 'newsletterBottom20px',
		spaceAfter: 'newsletterBottom80px',
	},
};

const introLp = {
	...intro,
	cta: {
		...intro.cta,
		fontFamily: "'Poppins', sans-serif",
	},
};

const cushions = (id, number) => ({
	id,
	titlePhrase: 'Decorative Cushions',
	src: campaignImage(`20270107_free${number}.png`),
});

const timer = {
	deadline: '2027-01-10',
	freebies: [cushions(189169, 1), cushions(387384, 2), cushions(387245, 3), cushions(430956, 4)],
};

const Inside = {
	type: 'timer',
	theme: 'Happy Red',
	spaceBefore: 'newsletterBottom35px',
	spaceBeforeBackground: palette.page,
};

const lampsCategory = (number, name, href, products, { alt = false, first = false, last = false } = {}) => ({
	paddingTop: first ? 'newsletterBottom80px' : 'newsletterBottom35px',
	spaceAfter: last ? 'newsletterBottom80px' : 'newsletterBottom45px',

	name,
	href,
	src: campaignImage(`20270107_Cat${number}0.jpg`),
	tdClass: 'newsletterContainer',
	container: 'newsletterContainer',

	background: alt ? palette.alt : palette.page,
	color: alt ? palette.altText : palette.text,

	type: 'grid',

	title: {
		show: true,
		align: 'center',
		color: alt ? palette.altText : palette.title,
		spaceAfter: 'newsletterBottom30px',
		styles: 'font-weight: 500;',
	},

	paragraph: {
		show: true,
		align: 'center',
		container: 'newsletterContainer40px',
		spaceBefore: 'newsletterBottom35px',
		spaceAfter: 'newsletterBottom35px',
	},

	cta: {
		...(alt ? altButton : button),
		spaceBefore: 'newsletterBottom35px',
	},

	product: {
		name: true,
		align: 'center',
		background: palette.box,
		insetX: 0,
		spaceTopClass: '',
		spaceBottomClass: 'newsletterBottom30px',
		nameGapClass: 'newsletterBottom15px',
		hideLastBottomGap: true,
		gapPct: 3.08,
		containerInsetPct: 3.08,
		gapBetweenVertical: 'newsletterBottom35px',
		title: { color: palette.text },
		prices: {
			lowColor: palette.price,
			highColor: palette.price,
			reserveHighPrice: true,
		},
	},

	products: products.map((id, i) => ({
		id,
		src: campaignImage(`20270107_Pic${number}${i + 1}.png`),
	})),
});

const categories = [
	lampsCategory(0, 'Pendant Lamps', 'https://www.beliani.ch/lighting/pendant-lights/', [494511, 398081, 405978, 355442], {
		alt: true,
		first: true,
	}),

	lampsCategory(1, 'Floor Lamps', 'https://www.beliani.ch/lighting/floor-lamps/', [597039, 638242, 686043, 861927]),

	lampsCategory(2, 'Table & Bedside Lamps', 'https://www.beliani.ch/lighting/table-lamps/', [620067, 583644, 526187, 620047], {
		alt: true,
	}),

	lampsCategory(3, 'Wall Lamps', 'https://www.beliani.ch/lighting/wall-lamps/', [823817, 686747, 623440, 861879], {
		last: true,
	}),
];

const additionalCss = `
.newsletterIntroTitle{font-size:45px;}
.newsletterIntroTitle a{color:${palette.title} !important;}
@media screen and (max-width:768px){.newsletterIntroTitle{font-size:28px;}}
`;

const additionalCssLp = `
#newsletter .newsletterIntroTitle{font-size:45px;}
#newsletter .newsletterIntroTitle a{color:${palette.title} !important;}
@media screen and (max-width:768px){#newsletter .newsletterIntroTitle{font-size:28px;}}
`;

export default new entities.Campaign({
	startId: 51460,
	lpId: 34284,
	issueCardId: 574310,
	version: 'new',
	name: 'Lighting up to 50% off',
	date: '07.01.2027',
	figmaUrl: 'https://www.figma.com/design/xQxr7Bb2IcXz28tfdQqdKR/Lighting-up-to-50--off---Thursday-2027.01.07?node-id=0-1&t=qot7AtdJaA4BFzpg-1',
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
			intro: introLp,
		},
	],
});
