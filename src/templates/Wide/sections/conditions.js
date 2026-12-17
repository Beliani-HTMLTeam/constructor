const DEFAULT_TITLE = { footer: 'Conditions title' };
const DEFAULT_TEXT = { footer: 'Conditions_description' };

export const render = ({ section, h }) => {
  const title = h.text(section.title ?? DEFAULT_TITLE);
  const text = h.text(section.text ?? DEFAULT_TEXT);

  return `
<div class="wideConditions">
  <div class="wideConditionsText">${title} ${text}</div>
</div>`;
};
