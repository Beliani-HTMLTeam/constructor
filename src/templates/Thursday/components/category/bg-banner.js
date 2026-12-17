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

export const render = ({ category, queries, getCategoryLink, renderType }) => {
	const { image, color, width = 650, height, container = 'newsletterContainer', query, title, subtitle, cta, paddingTop, paddingBottom } =
		category.banner;
	const [titleText, subtitleText, ctaText] = queries[query] ?? [];
	const href = String(getCategoryLink(category.banner.href));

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
			<v:rect xmlns:v="urn:schemas-microsoft-com:vml" fill="true" stroke="false" style="width:${width}px;height:${height}px;">
			<v:fill type="tile" src="${image}" color="${color}" />
			<v:textbox inset="0,0,0,0">
			<table role="presentation" cellspacing="0" cellpadding="0" border="0" width="${width}" height="${height}"><tr><td valign="middle">
			<![endif]-->
			<div>${content}</div>
			<!--[if gte mso 9]></td></tr></table></v:textbox></v:rect><![endif]-->
		</td>
	</tr>`;
};
