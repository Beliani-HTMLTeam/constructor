import { Categories } from '../components/Categories.js';

const enrichProductEntry = async ({ product, getProductById, getCategoryLink }) => {
  try {
    if (!product) return null;

    const normalizedHref =
      product.href && typeof getCategoryLink === 'function' ? getCategoryLink(product.href) : product.href;

    if (typeof getProductById !== 'function') {
      return normalizedHref ? { ...product, href: normalizedHref } : product;
    }

    const fetchedProduct = await getProductById(
      product.id,
      product.src,
      product.useDescription ? { useDescription: true } : undefined
    );
    if (!fetchedProduct) return null;

    return normalizedHref ? { ...product, ...fetchedProduct, href: normalizedHref } : { ...product, ...fetchedProduct };
  } catch (err) {
    console.error('getProductById error for', product, err);
    return null;
  }
};

const enrichCategoryProducts = async ({ category, getProductById, getCategoryLink }) => {
  const productEntries = Array.isArray(category?.products) ? category.products : [];
  const products = await Promise.all(
    productEntries.map((product) => enrichProductEntry({ product, getProductById, getCategoryLink }))
  );

  const freebiesRows = Array.isArray(category?.freebies)
    ? category.freebies
    : Array.isArray(category?.freebies?.rows)
      ? category.freebies.rows
      : [];
  const enrichedFreebiesRows = await Promise.all(
    freebiesRows.map(async (row) => {
      if (!Array.isArray(row)) return [];

      return Promise.all(row.map((product) => enrichProductEntry({ product, getProductById, getCategoryLink })));
    })
  );

  // category.imageProductId: the category image links to this product instead of the category href
  const imageProduct = category?.imageProductId
    ? await enrichProductEntry({ product: { id: category.imageProductId }, getProductById, getCategoryLink })
    : null;

  return {
    ...category,
    ...(imageProduct?.href && { imageHref: imageProduct.href }),
    products: products.filter(Boolean),
    freebies: category?.freebies ? enrichedFreebiesRows : category?.freebies,
  };
};

const normalizeCategoryForRender = ({
  category,
  index,
  queries,
  getCategoryTitle,
  getCategoryLink,
  add_utm,
  country,
  type,
}) => {
  const countrySlug = String(country ?? '').toLowerCase();
  queries = index === null ? {} : queries;
  const name = queries?.categories?.[index]
    ? queries.categories[index]
    : category?.nameOverride
      ? category.nameOverride
      : category?.nameOverrides?.[countrySlug]
        ? category.nameOverrides[countrySlug]
        : category?.name
          ? getCategoryTitle(category.name)
          : category?.name;

  let href = '';
  if (queries?.categoryLinks?.[index]) {
    href = add_utm(queries.categoryLinks[index]);
  } else if (category?.hrefOverrides?.[countrySlug]) {
    href = add_utm(category.hrefOverrides[countrySlug]);
  } else if (category?.href) {
    if (category?.skipLinkTranslation) {
      href =
        typeof category.href === 'string'
          ? getCategoryLink(category.href, { suppressWarning: true })
          : add_utm(category.href?.href);
    } else {
      href = typeof category.href === 'string' ? getCategoryLink(category.href) : add_utm(category.href?.href);
    }
  }

  let src =
    category?.srcByCountry?.[country] ??
    category?.srcByCountry?.default ??
    category?.srcByType?.[type] ??
    category?.src;

  if (src && typeof src === 'object') {
    src = src.src;
  }

  const paragraphText = category?.paragraph?.textOverrides?.[countrySlug] ?? null;
  const ctaText = category?.cta?.textOverrides?.[countrySlug] ?? queries?.categoryButton?.[index] ?? null;

  const tilesOverride = Array.isArray(category?.tiles)
    ? category.tiles.map((tile) => {
        const hrefOverride = tile?.hrefOverrides?.[countrySlug];
        return hrefOverride ? { ...tile, resolvedHref: add_utm(hrefOverride) } : tile;
      })
    : null;

  return {
    ...category,
    queryIndex: index,
    href,
    name,
    src,
    ...(tilesOverride !== null && { tiles: tilesOverride }),
    ...(paragraphText !== null && { paragraphText }),
    ...(ctaText !== null && { ctaText }),
  };
};

export const CategoriesHandler = async ({
  categories,
  getProductById,
  getCategoryLink,
  getCategoryTitle,
  queries,
  add_utm,
  links,
  type,
  country,
  getPhrase,
  categoryImageTdClass,
  theme,
  disableHighPrice = false,
  indexOffset = 0,
  queryIndexOffset = indexOffset,
}) => {
  const safeCategories = Array.isArray(categories) ? categories : [];
  if (safeCategories.length === 0) {
    return '';
  }

  const categoriesWithProducts = await Promise.all(
    safeCategories.map((category) => enrichCategoryProducts({ category, getProductById, getCategoryLink }))
  );

  const source = categoriesWithProducts.length > 0 ? categoriesWithProducts : safeCategories;
  let queryCounter = queryIndexOffset;
  const categoriesForRender = source.map((category) =>
    normalizeCategoryForRender({
      category,
      index: category?.skipQuery ? null : queryCounter++,
      queries,
      getCategoryTitle,
      getCategoryLink,
      add_utm,
      country,
      type,
    })
  );

  return Categories({
    getPhrase,
    getCategoryLink,
    getCategoryTitle,
    categories: categoriesForRender,
    queries,
    add_utm,
    links,
    type,
    country,
    categoryImageTdClass,
    theme,
    disableHighPrice,
    indexOffset
  });
};
