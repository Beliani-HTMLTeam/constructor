const SHOP_CATEGORY_ORIGIN = 'https://www.beliani.ch/';

const escapeAttribute = (value) => String(value).replaceAll('"', '&quot;');

const isShopCategoryLink = (url) => url.startsWith(SHOP_CATEGORY_ORIGIN) && !url.includes('/content/');

export const styleVars = (vars) => {
  const declarations = Object.entries(vars)
    .filter(([, value]) => value)
    .map(([name, value]) => `${name}: ${value};`)
    .join(' ');

  return declarations ? ` style="${declarations}"` : '';
};

export const image = ({ src, alt = '', className, loading = 'lazy' }) =>
  `<img class="${className}" src="${src}" alt="${escapeAttribute(alt)}" loading="${loading}">`;

export const createHelpers = ({ queries, getPhrase, getFooter, getProductById, getCategoryLink }) => {
  const text = (ref) => {
    if (typeof ref === 'string') return ref;
    if (ref.phrase) return getPhrase(ref.phrase);
    if (ref.footer) return getFooter(ref.footer);

    return queries?.[ref.q]?.[ref.i] || ref.fallback || '';
  };

  const href = (link) => {
    const url = typeof link === 'object' ? link.href : link;

    return isShopCategoryLink(url) ? String(getCategoryLink(url)) : url;
  };

  const product = ({ id, name, src }, fallbackHref) => ({
    name,
    src,
    href: getProductById(id, src)?.href ?? fallbackHref,
  });

  return { text, href, product };
};
