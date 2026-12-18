export const applyTextCase = (text, textCase, fallback = 'normal') => {
  if (typeof text !== 'string') return text;

  const mode = ['normal', 'lower', 'upper'].includes(textCase) ? textCase : fallback;

  if (mode === 'upper') return text.toUpperCase();
  if (mode === 'lower') return text.toLowerCase();
  return text;
};
