import { swapImage } from '@/helpers/swapImage.js';
import { CTA } from '../CTA.js';
import { Space } from '../Space.js';

const textRow = ({ text, className, color, container }) => `
	<tr>
		<td class="${container}" align="center">
			<span class="${className}" style="display: block; color: ${color}; text-align: center;">${text}</span>
		</td>
	</tr>`;

const backgroundStyle = (image, color) =>
	`background-color: ${color}; background-image: url(${image}); background-position: center top; background-size: cover; background-repeat: no-repeat;`;

const OUTLOOK_LINE = 1.362;

const px = (value) => Number(String(value ?? '').match(/\d+/)?.[0] ?? 0);

const getOutlookHeight = ({ texts, title, subtitle, cta, paddingTop, paddingBottom }) => {
	const spaces = [paddingTop, subtitle.spaceBefore, cta.spaceBefore, paddingBottom].reduce((sum, space) => sum + px(space), 0);
	const text = (title.fontSize + subtitle.fontSize * Math.max(texts.length - 2, 1)) * OUTLOOK_LINE;
	const button = px(cta.fontSize) * OUTLOOK_LINE * 2 + cta.paddingY * 2;

	return Math.ceil(spaces + text + button);
};

export const render = ({ category, queries, getCategoryLink, add_utm, renderType }) => {
	const { image: src, color, width = 650, height, container = 'newsletterContainer', query, title, subtitle, cta, paddingTop, paddingBottom } =
		category.banner;
	const image = renderType === 'landing' ? swapImage({ format: '.webp', src }) : src;
	const texts = queries[query] ?? [];
	const titleText = texts[0];
	const subtitleText = texts.slice(1, -1).join('<br>');
	const ctaText = texts.at(-1);
	const rectHeight = title.fontSize && subtitle.fontSize
	? getOutlookHeight({ texts, title, subtitle, cta, paddingTop, paddingBottom })
	: height;
	const bannerHref = category.banner.href;
	const href = String(typeof bannerHref === 'string' ? getCategoryLink(bannerHref) : add_utm(bannerHref.href));

	const content = `
		<table role="presentation" cellspacing="0" cellpadding="0" border="0" width="100%" style="border-collapse: collapse; mso-table-lspace: 0pt; mso-table-rspace: 0pt;">
			${Space({ insideTr: true, className: paddingTop })}
			${textRow({ text: titleText, className: title.className, color: title.color, container })}
			${Space({ insideTr: true, className: subtitle.spaceBefore })}
			${textRow({ text: subtitleText, className: subtitle.className, color: subtitle.color, container })}
			${Space({ insideTr: true, className: cta.spaceBefore })}
			<tr>
				<td align="center">
					${CTA({
						...cta,
						href,
						text: ctaText,
						bg: cta.background,
						textColor: cta.color,
						fontFamily: renderType === 'landing' ? "'Poppins', sans-serif" : undefined,
					})}
				</td>
			</tr>
			${Space({ insideTr: true, className: paddingBottom })}
		</table>`;

	return `
	<tr>
		<td background="${image}" bgcolor="${color}" valign="top" style="${backgroundStyle(image, color)}">
			<!--[if gte mso 9]>
			<v:rect xmlns:v="urn:schemas-microsoft-com:vml" fill="true" stroke="false" style="width:${width}px;${rectHeight ? `height:${rectHeight}px;` : ''}">
			<v:fill type="tile" src="${image}" color="${color}" />
			<v:textbox inset="0,0,0,0" style="mso-fit-shape-to-text:true">
			<table role="presentation" cellspacing="0" cellpadding="0" border="0" width="${width}"><tr><td valign="top">
			<![endif]-->
			<div>${content}</div>
			<!--[if gte mso 9]></td></tr></table></v:textbox></v:rect><![endif]-->
		</td>
	</tr>`;
};
