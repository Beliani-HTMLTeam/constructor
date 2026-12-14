const campaignTranslationsSheet = '2027::08.01.27 - Winter Sale 2nd';

const tableQueries = [
	...[
		["intro", "18", "2026::27.12.26 - Winter Sale Start"],
		["categories_title", "17", campaignTranslationsSheet],
	].map(([name, tableRange, tableName]) => ({
		name,
		tableRange,
		tableName,
	}))
]

const lpHref = translateLink({ value: 'content/lp27-01-08' });

const links = {
	TopImage_src: translateImage({ value: '20270108_gif.gif' }),
	TopImage_href: lpHref,

	TopImage_src_landing: translateImage({ value: '20270108_video.mp4' }),

	Intro_cta_href: 'https://www.beliani.ch/',
};

const palette = {
	accent: '#FF2F00',
	dark: '#750000',
	text: '#750000',
	page: '#FFF4E6',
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
	fontWeight: '500',
	letterSpacing: '0',
	paddingX: 45,
	paddingY: 15,
	mobilePaddingX: 30,
	mobilePaddingY: 12,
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
	cta: {
		...button,
		spaceBefore: 'newsletterBottom35px',
		spaceAfter: '0',
	},
};

const categories = [
	{
		background: palette.page,
		color: palette.text,
		// rowswith1category has no 'button' text layout - rowswith2categories with 1 column does
		type: 'rowswith2categories',
		columns: 1,
		paddingTop: 0,
		showTileText: true,
		tileNameColor: palette.text,
		tileCtaColor: palette.text,
		// long names - smaller on mobile: FI/PL 18px, CHDE/AT/DE 17px (see additionalCss)
		// PT stays 20px - its long Bathtubs name is shortened via overrides instead
		// tileNameClass: { 'FI,PL': 'categoryTileName18', DACH: 'categoryTileNameDach', 'BENL,NL': 'categoryTileName17' },
		spaceBetweenRows: 'newsletterBottom80px',
		spaceAfter: 'newsletterBottom60px',
		container: 'newsletterContainer',
		containerPadding: 20,
		tileImageSize: { width: 610, height: 412 },
		tileGap: 16,
		// 'stacked' | 'inRow' | 'button' (name centered + filled button underneath)
		tileTextLayout: 'button',
		// name above the image, button under it
		tileNamePosition: 'top',
		tileNameSpaceAfter: 'newsletterBottom35px',
		// inline on the name cell (newsletter + LP, Outlook gets 36px line)
		tileNameFontSize: 30,
		mobileTileNameFontSize: 22,
		tileNameLineHeight: 1.2,
		// same button as the intro CTA: tileButton takes paddingTop/Bottom instead of paddingY,
		// and its own mobile defaults (16px font, 20px line, 20px side padding) are switched off
		tileButton: {
			...button,
			paddingTop: button.paddingY,
			paddingBottom: button.paddingY,
			mobilePaddingTop: button.mobilePaddingY,
			mobilePaddingBottom: button.mobilePaddingY,
			mobileFontSize: null,
			mobileLineHeight: null,
			// spacer row above the button (class), not padding
			spaceBefore: 'newsletterBottom35px',
			// "Acheter maintenant" wraps on mobile - smaller font keeps it in one line
			// overrides: {
			// 	'FR,CHFR,BEFR': { mobileFontSize: '14px', paddingX: 30, mobilePaddingX: 7 },
			// 	'ES': { mobilePaddingX: 10 },
			// 	'CHDE,AT,DE': { mobilePaddingX: 10 },
			// 	// RO still wrapped at 14px - less side padding (default 20px) leaves room for one line
			// 	RO: { mobileFontSize: '14px', mobilePaddingX: 10 },
			// },
		},
		heading: {
			align: 'center',
			spaceAfter: 'newsletterBottom35px',
			styles: 'font-weight: 700;',
			// first cell of the "categories_title" tableQuery (row 17)
			query: 'categories_title',
		},
		categories:
			[
				{
					name: "Living Room",
					href: 'https://www.beliani.ch/living-room-furniture/',
					src: translateImage({ value: '20270108_Cat1.png' }),
				},
				{
					name: "Bedroom",
					href: 'https://www.beliani.ch/bedroom-furniture/',
					src: translateImage({ value: '20270108_Cat2.png' }),
				},
				{
					name: "Dining Room",
					href: 'https://www.beliani.ch/dining-room-furniture/',
					src: translateImage({ value: '20270108_Cat3.png' }),
				},
				{
					name: "Bathroom",
					href: 'https://www.beliani.ch/bathroom-furniture/',
					src: translateImage({ value: '20270108_Cat4.png' }),
				},
				{
					name: "Office",
					href: 'https://www.beliani.ch/office-furniture/',
					src: translateImage({ value: '20270108_Cat5.png' }),
				},
				{
					name: "Kids Room",
					href: 'https://www.beliani.ch/children-room/',
					src: translateImage({ value: '20270108_Cat6.png' }),
				},
			]
	},
];

export default new entities.Campaign({
	startId: 50818,
	lpId: 33948,
	issueCardId: 570259,
	version: 'new',
	name: 'Winter Sale 2',
	date: '08.01.2027',
	figmaUrl: 'https://www.figma.com/design/bb1mn63mF8aVdrmWqfn9g6/Winter-Sale-2nd---Friday-2027.01.08?node-id=0-1&t=kodtjovL8f0XBNOU-1',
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