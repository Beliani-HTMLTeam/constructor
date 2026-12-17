import { computeValue } from '@/helpers/computeValue.js';
import { createHelpers, styleVars } from './helpers.js';
import revealScript from './scripts/reveal.js?raw';

const sectionModules = import.meta.glob('./sections/*.js', { eager: true });

const sectionRenderers = Object.fromEntries(
  Object.entries(sectionModules).map(([path, module]) => [path.match(/([\w-]+)\.js$/)[1], module.render])
);

const missingSection = (type) =>
  `<div class="wideMissing">Section "${type}" not found in src/templates/Wide/sections/</div>`;

const resolveCountry = (section, country) => ({ ...section, ...section.byCountry?.[country] });

const renderSection = (section, h) => {
  const render = section.render ?? sectionRenderers[section.type];

  return render ? render({ section, h }) : missingSection(section.type);
};

export const Wide = ({
  sections,
  maxWidth = 1280,
  background,
  color,
  country,
  queries,
  getPhrase,
  getFooter,
  getProductById,
  getCategoryLink,
}) => {
  const h = createHelpers({ queries, getPhrase, getFooter, getProductById, getCategoryLink });
  const body = computeValue(sections)
    .map((section) => renderSection(resolveCountry(section, country), h))
    .join('');

  const style = styleVars({ 'max-width': `${maxWidth}px`, 'background-color': background, color });

  return `<div id="newsletter"${style}><div class="wideLp">${body}</div></div><script>${revealScript.trim()}</script>`;
};
