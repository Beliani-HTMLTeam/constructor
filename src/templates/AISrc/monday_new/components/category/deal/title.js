const resolveSheetTeaser = ({ index, queries = {} }) => {
  const teasers = [queries.freebie_teaser].flat().filter((t) => t != null && String(t).trim() !== '');
  return teasers.length === 1 ? teasers[0] : queries.freebie_teaser?.[index];
};

export const resolveFreebieName = ({ product, settings = {} }) => {
  const rawName = product.name ?? '';
  return settings.nameWeight ? `<span style="font-weight:${settings.nameWeight};">${rawName}</span>` : rawName;
};

export const resolveFreebieTeaser = ({ product, index, queries = {} }) =>
  resolveSheetTeaser({ index, queries }) ?? (product.useDescription ? product.description : '') ?? '';

export const resolveFreebieTitle = ({ product, index, queries = {}, settings = {}, joinNameTeaser = false }) => {
  const name = resolveFreebieName({ product, settings });
  const sheetTeaser = resolveSheetTeaser({ index, queries });

  const teaser = joinNameTeaser
    ? resolveFreebieTeaser({ product, index, queries })
    : product.useDescription
      ? (sheetTeaser ?? product.description ?? 'product description not found')
      : '';

  if (!joinNameTeaser) {
    return { name, teaser, title: [name, teaser].filter(Boolean).join('<br>'), size: product.size ?? '' };
  }

  const parts = joinNameTeaser === 'nameFirst' ? [name, teaser] : [teaser, name];
  const joined = parts.filter(Boolean).join(' ');

  return { name: joined, teaser: '', title: joined, size: product.size ?? '' };
};
