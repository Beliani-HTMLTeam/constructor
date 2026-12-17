const campaignTranslationsSheet = '2026::17.12.26 - Bestsellers 2026';

const timerTranslationsSheet = '2026::01.12.26 - Advent Calendar';

const tableQueries = [
	{ name: 'topTitles', tableRange: '15:17' },
	{ name: 'intro', tableRange: '19' },
	{ name: 'categories', tableRange: '20:28' },
	{ name: 'titles', tableRange: '20:28' },
	{ name: 'paragraphs', tableRange: '29:37' },
	{ name: 'timer', tableRange: '52:53', tableName: timerTranslationsSheet },
];

const lpHref = translateLink({ value: 'content/lp26-12-17' });

const links = {
	TopImage_src: translateImage({ value: '20261217_GifNSLT.gif' }),
	TopImage_href: lpHref,

	Intro_cta_href: lpHref,

	Timer_href: translateLink({ value: 'content/lp26-12-01' }),
};

const palette = {
	page: '#FFFFFF',
	text: '#000000',
	button: '#750000',
	buttonText: '#FFFFFF',
};

const button = {
	variant: 'button',
	background: palette.button,
	color: palette.buttonText,
	align: 'center',
	fontSize: '20px',
	lineHeight: '24px',
	fontWeight: '400',
	letterSpacing: '0',
	paddingX: 45,
	paddingY: 12,
	mobilePaddingX: 30,
	mobilePaddingY: 10,
	borderRadius: '3px',
	textTransform: 'none',
};

const TopImage_data = {};

const intro = {
	type: 'paragraph',
	position: 'afterTopImage',
	container: 'newsletterContainer25px',
	alignment: 'center',
	color: palette.text,
	backgroundColor: palette.page,
	spaceTop: 'newsletterBottom35px',
	cta: {
		...button,
		spaceBefore: 'newsletterBottom35px',
		spaceAfter: 'newsletterBottom35px',
	},
};

const timer = {
	deadline: '2026-12-17',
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

const categoryHrefs = [
	'https://www.beliani.ch/sofas/',
	'https://www.beliani.ch/beds/',
	'https://www.beliani.ch/armchairs/',
	'https://www.beliani.ch/chairs/',
	'https://www.beliani.ch/tables/dining-tables/',
	'https://www.beliani.ch/tables/coffee-tables/',
	'https://www.beliani.ch/rugs/',
	'https://www.beliani.ch/lighting/',
	'https://www.beliani.ch/storage/',
];

const tile = (n, width) => ({
	src: translateImage({ value: `_20261217_Cat${n}0.png` }),
	width,
	href: categoryHrefs[n],
	titleIndex: n,
});

const categoriesNs = [
	{
		type: 'image-rows',
		href: lpHref,
		background: palette.page,
		color: palette.text,
		container: 'newsletterContainer25px',
		paddingTop: 'newsletterBottom25px',
		paragraph: { spaceAfter: 0 },
		spaceAfter: 'newsletterBottom80px',
		gap: 24,
		tiles: [
			[tile(0, 600)],
			[tile(1, 288), tile(2, 288)],
			[tile(3, 288), tile(4, 288)],
			[tile(5, 288), tile(6, 288)],
			[tile(7, 288), tile(8, 288)],
		],
		cta: {
			...button,
			spaceBefore: 'newsletterBottom35px',
			spaceAfter: 0,
		},
	},
];

const additionalCss = `
.newsletterContainer25px {
  padding-left: 25px;
  padding-right: 25px;
}

@media screen and (max-width:768px) {
  .newsletterContainer25px {
    padding-left: 15px;
    padding-right: 15px;
  }
}
`;

const lpProducts = [
	[[332198, 'LOEN'], [466285, 'TROSA'], [661003, 'ESRUM'], [688069, 'SKIEN'], [77152, 'NIMES'], [100093, 'NORREA'], [557632, 'MERI II'], [584407, 'HRISEY']],
	[[614680, 'BOUSSE'], [450894, 'VION'], [624068, 'BIERNE'], [676092, 'LUNAN'], [615959, 'ORBEY'], [591962, 'GRISETOT'], [407962, 'MOISSAC'], [712388, 'NOYON']],
	[[659178, 'TORUD'], [383702, 'OULU'], [566211, 'ESRUM'], [210029, 'VOSS'], [659065, 'PLASSEN'], [597328, 'NOLVIK'], [511584, 'FARUM'], [656530, 'BUREA']],
	[[674950, 'AVA'], [575229, 'MYLO'], [579839, 'HOLLY'], [664937, 'DALBO'], [650449, 'PENNY'], [583587, 'MINA'], [91330, 'LYNN'], [578775, 'ETHETE']],
	[[633284, 'MOORE'], [410850, 'MARAMO'], [28028, 'MADOX'], [645146, 'LOCKHART'], [643838, 'BOCA'], [312582, 'WINSTON'], [312564, 'SAVONI'], [242205, 'ALTURA']],
	[[622259, 'EASTON'], [622070, 'AMMON'], [676113, 'SEUL'], [563646, 'DACOMA'], [652251, 'KENDALL'], [592326, 'MANTI'], [597134, 'LEONA'], [624294, 'BRADLEY']],
	[[689959, 'SATNA'], [456086, 'CANBAR'], [463348, 'SINJUWI'], [308938, 'BOGONG'], [676631, 'NANGAL'], [456536, 'TOPKO'], [211866, 'NAMBUNG'], [459990, 'SAREKI']],
	[[664623, 'ILALA'], [458981, 'MASCOTA'], [565887, 'ANADYR'], [315442, 'CAINE'], [677335, 'PUNGWE'], [583205, 'EREBATO'], [647292, 'CAPLINA'], [647691, 'OSMORE']],
	[[672749, 'COSTELLO'], [569047, 'LYNWOOD'], [624257, 'BRADLEY'], [651233, 'DUBBO'], [526300, 'ALDER'], [610663, 'WINNIPEG'], [527307, 'RALTSON'], [525110, 'NIVO']],
];

const lpAnchors = ['sofas', 'beds', 'armchairs', 'chairs', 'dining-tables', 'coffee-tables', 'rugs', 'lighting', 'storage'];

const lpNames = ['Sofas', 'Beds', 'Armchairs', 'Chairs', 'Dining Tables', 'Coffee Tables', 'Rugs', 'Lighting', 'Storage'];

const lpItem = (category, n, [id, name]) => ({ id, name, src: getImageUrl(`20261217_Pic${category}${n}.png`, true) });

const lpFeature = (category, [id, name]) => ({ id, name, src: getImageUrl(`20261217_Feature${category}.jpg`, true) });

const sectionsLp = [
	{
		type: 'hero',
		background: '#F6E7E6',
		accent: '#750000',
		badges: [
			{ q: 'topTitles', i: 1 },
			{ q: 'topTitles', i: 2 },
		],
		title: { q: 'topTitles', i: 0 },
		byCountry: {
			CZ: { titleFirst: true },
			SK: { titleFirst: true },
			DE: { titleFirst: true },
			AT: { titleFirst: true },
			CHDE: { titleFirst: true },
			FI: { title: 'vuoden suosikeista' },
		},
		image: { src: getImageUrl('20261217_GifLP.gif', true) },
	},
	{
		type: 'intro',
		text: { q: 'intro', i: 0 },
		cta: { text: { phrase: 'Shop now' }, href: `#wide-${lpAnchors[0]}` },
	},
	...lpProducts.map(([feature, ...products], i) => ({
		type: 'category-grid',
		anchor: lpAnchors[i],
		theme: i % 2 === 0 ? 'dark' : 'light',
		title: { q: 'categories', i, fallback: lpNames[i] },
		cta: { text: { q: 'paragraphs', i, fallback: `Shop ${lpNames[i]}` }, href: categoryHrefs[i] },
		feature: lpFeature(i, feature),
		products: products.map((product, n) => lpItem(i, n + 2, product)),
		mobileProducts: 4,
	})),
	{ type: 'conditions' },
];

export default new entities.Campaign({
	startId: 51042,
	lpId: 34095,
	issueCardId: 565566,
	version: 'new',
	name: 'Bestsellers 2026',
	date: '17.12.2026',
	figmaUrl: 'https://www.figma.com/design/VtOcrJ8ODm2kbznshksofI/Newsletter-Bestsellers-2026---Thursday-2026.12.17?node-id=10067-2848&t=mCWOeY8l3VRidQ4f-1',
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

			categories: categoriesNs,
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
			template: templates.Wide,
			css: types.CSS.LP_WIDE,
			translationsSpreadsheet: campaignTranslationsSheet,

			maxWidth: 1820,
			background: palette.page,
			color: palette.text,

			sections: sectionsLp,
			links: links,
			tableQueries: tableQueries,
		},
	],
});
