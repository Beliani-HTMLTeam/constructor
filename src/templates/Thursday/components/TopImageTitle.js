import { Space } from './Space.js';

const UP_TO_LINE = {
  ifIncludes: ['%', 'retro', 'retrò', 'retró', 'rétro', 'halloween'],
  then: 'newsletterTitleH1',
  else: 'newsletterTitleH2',
};

const PRESETS = {
  twoSameLines: { lines: ['newsletterTitleH1', 'newsletterTitleH1'] },
  singleLine: { lines: ['newsletterTitleH1'] },
  standard: { lines: ['newsletterTitleH1', 'newsletterTitleH2'] },
  standard_inverted: { lines: ['newsletterTitleH2', 'newsletterTitleH1'] },
  up_to: { lines: [UP_TO_LINE, UP_TO_LINE] },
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
}) => {
  if (renderType === 'landing') {
    const layout = resolveLayout({ type, lines, eyebrow, align });

    const renderTitle = () => {
      const rows = layout.lines.map((rule, i) => {
        const text = titles[i] ?? 'Translation not found';
        return { text, className: resolveClass(rule, text) };
      });
      const label = layout.eyebrow ? rows.shift() : null;

      const spans = rows
        .map(({ text, className }) => `<span style="display:block;" class="${className}">${text}</span>`)
        .join('');

      return `
        ${label ? `<p style="color:${color}; text-align:${layout.align};" class="${label.className}">${label.text}</p>` : ''}
        <h1 style="color:${color}; margin:0; padding:0; text-align:${layout.align};">${spans}</h1>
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

      ${Space({ insideTr: true })}

    </table></td></tr>
    `;
  }

  return `
    <tr>
      <td style="line-height: 0; font-size: 0; padding: 0;" ${container ? `class="${container}"` : ''}>
        <a href="${href}" style="display: block; text-decoration: none;">
          <img alt="Top Image Title" src="${src}" style="display: block; width: 100%; max-width: 100%; height: auto; border: 0; line-height: 0;" loading="lazy">
        </a>
      </td>
    </tr>`;
};

export { TopImageTitle };
