import { toast } from 'sonner';
import { Space } from './Space.js';

const notify = (message) => toast.error(message, { id: message });

const FONT_WEIGHTS = {
  regular: 400,
  semibold: 600,
  bold: 700,
};

const resolveFontWeight = (value) => {
  if (value == null || value === '') return '';
  return FONT_WEIGHTS[String(value).toLowerCase()] ?? value;
};

const SPACE = '[\\s\\u00a0\\u202f]?';
const NUMBER = '\\d+(?:[.,]\\d+)?';
const PERCENT_REGEX = new RegExp(`(?:[-\\u2013\\u2212]${SPACE})?(?:${NUMBER}${SPACE}%|%${SPACE}${NUMBER})`, 'g');

const ALIGNS = ['left', 'center', 'right'];

const normalizeRows = (rows) => {
  if (!Array.isArray(rows)) return typeof rows === 'string' ? [rows] : [];
  return rows.map((row) => (Array.isArray(row) ? row.join(' ') : String(row ?? '')).trim());
};

const resolveJoinGroups = (join, rowCount) => {
  if (!join) return [];

  const groups = Array.isArray(join) && join.every(Array.isArray) ? join : [join];
  const used = new Set();

  for (const group of groups) {
    if (!Array.isArray(group) || group.length < 2) {
      notify(`Promotion banner: join ${JSON.stringify(group)} needs at least two indexes, e.g. [1, 2].`);
      return null;
    }

    for (const index of group) {
      if (!Number.isInteger(index) || index < 0 || index >= rowCount) {
        notify(`Promotion banner: index ${JSON.stringify(index)} does not exist (rows: 0-${rowCount - 1}). Join skipped.`);
        return null;
      }
      if (used.has(index)) {
        notify(`Promotion banner: index ${index} is used twice in join. Join skipped.`);
        return null;
      }
      used.add(index);
    }
  }

  return groups;
};

const buildLines = (rowCount, groups) => {
  const groupByIndex = new Map();
  groups.forEach((group) => group.forEach((index) => groupByIndex.set(index, group)));

  const lines = [];
  for (let index = 0; index < rowCount; index++) {
    const group = groupByIndex.get(index);
    if (!group) lines.push([index]);
    else if (index === Math.min(...group)) lines.push(group);
  }
  return lines;
};

const PERCENT_SHIFT = 10;

const highlightPercent = (text, { percentColor, percentFontWeight }) =>
  text.replace(PERCENT_REGEX, (match) => {
    const style = [
      `vertical-align:-${PERCENT_SHIFT}px;mso-text-raise:-${PERCENT_SHIFT}px;`,
      percentColor ? `color:${percentColor};` : '',
      percentFontWeight ? `font-weight:${percentFontWeight};` : '',
    ].join('');
    return `<span class="promotionPercent" style="${style}">${match.replace(/\s/g, '&nbsp;')}</span>`;
  });

const NEWSLETTER_WIDTH = 650;
const TEXT_FONT_SIZE = 45;
const PERCENT_FONT_SIZE = 72;
const FONT_FAMILY = '"Open Sans", sans-serif';

let measureContext = null;

const getMeasureContext = () => {
  if (measureContext) return measureContext;
  if (typeof document === 'undefined') return null;
  measureContext = document.createElement('canvas').getContext('2d');
  return measureContext;
};

const getContainerPadding = (containerClass) => {
  const match = String(containerClass ?? '').match(/(\d+)px$/);
  return match ? Number(match[1]) : 0;
};

const measureLine = (lineTexts, { textWeight, percentWeight }) => {
  const context = getMeasureContext();
  if (!context) return null;

  const measure = (text, weight, size) => {
    context.font = `${weight || 400} ${size}px ${FONT_FAMILY}`;
    return context.measureText(text).width;
  };

  return lineTexts.join(' ').split(new RegExp(`(${PERCENT_REGEX.source})`)).reduce((width, segment, index) => {
    if (!segment) return width;
    const isPercent = index % 2 === 1;
    return isPercent
      ? width + measure(segment.replace(/\s/g, '\u00a0'), percentWeight, PERCENT_FONT_SIZE)
      : width + measure(segment, textWeight, TEXT_FONT_SIZE);
  }, 0);
};

const lineOverflows = (lineTexts, options, containerClass) => {
  const width = measureLine(lineTexts, options);
  if (width == null) return false;
  return width > NEWSLETTER_WIDTH - getContainerPadding(containerClass) * 2;
};

const pickColor = (colors, index, fallback) => {
  if (Array.isArray(colors)) return colors[index] ?? fallback;
  if (colors && typeof colors === 'object') return colors[index] ?? fallback;
  return fallback;
};

const PromotionBanner = ({
  rows,
  align = 'center',
  join = false,
  background = '#750000',
  color = '#ffffff',
  colors = null,
  percentColor = null,
  fontWeight = 'regular',
  percentFontWeight = 'bold',
  spaceTop = 'newsletterBottom35px',
  spaceBottom = 'newsletterBottom35px',
  containerClass = 'newsletterContainer35px',
  lineSpace = 'newsletterBottom20px',
  breakBeforePercent = false,
}) => {
  const texts = normalizeRows(rows);
  if (!texts.some(Boolean)) return '';

  let resolvedAlign = align;
  if (!ALIGNS.includes(align)) {
    notify(`Promotion banner: align "${align}" is not supported (use left, center or right).`);
    resolvedAlign = 'center';
  }

  const groups = resolveJoinGroups(join, texts.length) ?? [];
  const lines = buildLines(texts.length, groups);

  const textWeight = resolveFontWeight(fontWeight);
  const percentWeight = resolveFontWeight(percentFontWeight);

  const LinesElement = lines
    .map((indexes) => {
      const visible = indexes.filter((index) => texts[index]);
      const parts = visible.map((index, i) => {
        const partColor = pickColor(colors, index, color);
        const html = highlightPercent(texts[index], { percentColor, percentFontWeight: percentWeight });
        const gap = i < visible.length - 1 ? ' ' : '';
        return `<span class="promotionText" style="color:${partColor};${textWeight ? `font-weight:${textWeight};` : ''}">${html}${gap}</span>`;
      });

      if (!parts.length) return '';

      let content = parts.join('');
      if (
        breakBeforePercent &&
        visible.length > 1 &&
        lineOverflows(
          visible.map((index) => texts[index]),
          { textWeight, percentWeight },
          containerClass,
        )
      ) {
        const percentIndex = content.indexOf('<span class="promotionPercent"');
        if (percentIndex > 0) content = `${content.slice(0, percentIndex).replace(/\s+$/, '')}<br>${content.slice(percentIndex)}`;
      }

      return `
          <tr>
            <td align="${resolvedAlign}"${containerClass ? ` class="${containerClass}"` : ''} style="text-align:${resolvedAlign};">
              ${content}
            </td>
          </tr>`;
    })
    .filter(Boolean)
    .join(lineSpace ? Space({ className: lineSpace, insideTr: true }) : '');

  return `
    <tr>
      <td style="padding:0;margin:0;background-color:${background};">
        <table cellspacing="0" cellpadding="0" border="0" width="100%" style="background-color:${background};color:${color};border-collapse:collapse;mso-table-lspace:0pt;mso-table-rspace:0pt;">
          ${spaceTop === false ? '' : Space({ className: spaceTop, insideTr: true })}
          ${LinesElement}
          ${spaceBottom === false ? '' : Space({ className: spaceBottom, insideTr: true })}
        </table>
      </td>
    </tr>
  `;
};

export { PromotionBanner };
