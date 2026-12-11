import { Space } from './Space.js';

const KEYWORDS = ['%', 'retro', 'retrò', 'retró', 'rétro', 'halloween'];

const keywordLine = (then, otherwise, ifIncludes = KEYWORDS) => ({ ifIncludes, then, else: otherwise });

const PRESETS = {
  twoSameLines: { lines: ['newsletterTitleH1', 'newsletterTitleH1'] },
  twoSameLinesMedium: { lines: ['newsletterTitleH1Medium', 'newsletterTitleH1Medium'] },
  singleLine: { lines: ['newsletterTitleH1'] },
  standard: { lines: ['newsletterTitleH1', 'newsletterTitleH2'] },
  standard_inverted: { lines: ['newsletterTitleH2', 'newsletterTitleH1'] },
  up_to: { lines: [keywordLine('newsletterTitleH1', 'newsletterTitleH2'), keywordLine('newsletterTitleH1', 'newsletterTitleH2')] },
  up_to_bigger: { lines: [keywordLine('newsletterTitleH1Bigger', 'newsletterTitleH1Bold'), keywordLine('newsletterTitleH1Bigger', 'newsletterTitleH1Bold')] },
  line2bigger: { lines: [keywordLine('newsletterTitleH2BoldBigger', 'newsletterTitleH1Bold'), keywordLine('newsletterTitleH2BoldBigger', 'newsletterTitleH1Bold')] },
  halloween: { lines: [keywordLine('newsletterTitleH1', 'newsletterTitleH2', ['halloween']), keywordLine('newsletterTitleH1', 'newsletterTitleH2', ['halloween'])] },
  eyebrowLeft: { eyebrow: true, align: 'left', lines: ['newsletterTitleEyebrow', 'newsletterTitleH1'] },
};

const DEFAULT_PRESET = 'twoSameLines';

const resolveClass = (rule, text) => {
  if (typeof rule === 'string') return rule;

  const lower = String(text ?? '').toLowerCase();
  return rule.ifIncludes.some((word) => lower.includes(word)) ? rule.then : rule.else;
};

const resolveLayout = ({ type, lines, eyebrow, align }) => {
  const preset = PRESETS[type ?? DEFAULT_PRESET];
  if (!lines && !preset) return null;

  return {
    lines: lines ?? preset.lines,
    eyebrow: eyebrow ?? preset?.eyebrow ?? false,
    align: align ?? preset?.align ?? 'center',
  };
};

const imageRow = ({ href, src, container }) => `
    <tr>
      <td style="line-height: 0; font-size: 0; padding: 0;" ${container ? `class="${container}"` : ''}>
        <a href="${href}" style="display: block; text-decoration: none;">
          <img alt="Top Image Title" src="${src}" style="display: block; width: 100%; max-width: 100%; height: auto; border: 0; line-height: 0;" loading="lazy">
        </a>
      </td>
    </tr>`;

const TopImageTitle = ({
  href,
  src,
  titles = [],
  type,
  lines,
  eyebrow,
  align,
  backgroundColor,
  color,
  renderType,
  container,
  links,
  spaceAfter = 'newsletterBottom35px',
}) => {
  if (renderType !== 'landing' || links?.TopImageTitle_type === 'image') {
    return imageRow({ href, src, container });
  }

  const layout = resolveLayout({ type, lines, eyebrow, align });

  // first title line -> <h1>, every following line -> <h2>; eyebrow (if any) -> <p>
  const renderTitle = () => {
    const rows = layout.lines.map((rule, i) => {
      const text = titles[i] ?? 'Translation not found';
      return { text, className: resolveClass(rule, text) };
    });
    const label = layout.eyebrow ? rows.shift() : null;

    const headings = rows
      .map(({ text, className }, i) => {
        const tag = i === 0 ? 'h1' : 'h2';
        return `<${tag} style="color:${color}; text-align:${layout.align};" class="${className}">${text}</${tag}>`;
      })
      .join('');

    return `
      ${label ? `<p style="color:${color}; text-align:${layout.align};" class="${label.className}">${label.text}</p>` : ''}
      ${headings}
    `;
  };

  return `
    <tr><td><table cellspacing="0" cellpadding="0" border="0" width="100%" style="background-color: ${backgroundColor}; color: ${color};">
      ${Space({ insideTr: true })}

      <tr>
        <td style="color: ${color}" class="${container || 'newsletterContainer'}">
          <a style="color: ${color}" class="newsletterHrefTit" href="${href}">
            ${layout ? renderTitle() : 'Invalid type'}
          </a>
        </td>
      </tr>

      ${spaceAfter ? Space({ className: spaceAfter, insideTr: true }) : ''}

    </table></td></tr>
    `;
};

export { TopImageTitle };
