import { handleProduct } from '@/main/handlers/index.js';
import { getQueryLink } from '@/helpers/getQueryLink.js';
import { getState } from '@/main/state/appState';
import { staticTranslations } from '@/api';
import { countryToLanguage } from '@/entities/Product.js';

import _templates from '@/main/data/templates.js';
import _categoriesLinks from '@/main/data/categoriesLinks.js';
import _categoriesTitles from '@/main/data/categoriesTitles.js';
import _header from '@/main/data/header.js';
import _footer from '@/main/data/footer.js';

import { toast } from 'sonner';

import prodJson from './products.example.json';

export class TemplateHandlers {
  isCalled = false;
  missingIds = new Set();
  notFoundIds = new Set();
  constructor({
    products,
    // , categoriesLinks, categoriesTitles, footer, header, templates
  }) {
    this.products = products;
    // this.categoriesLinks = categoriesLinks;
    // this.categoriesTitles = categoriesTitles;
    // this.footer = footer;
    // this.header = header;
    // this.templates = templates;
  }

  // getProductById = (productId, src, options) => {
  //   const shop = getState('shop') ?? {};
  //   const rawSeller = String(shop.seller ?? '');
  //   const seller = rawSeller.replace('Beliani.', '').toUpperCase();

  //   const DEFAULT_SHOP = { price: '00.00', oldPrice: '00.00', url: undefined };

  //   const match = prodJson[productId] ?? {
  //     name: `Product not found [id: ${productId}]`,
  //     shops: { [seller]: DEFAULT_SHOP },
  //   };

  //   const shopData = (match.shops && match.shops[seller]) ?? DEFAULT_SHOP;

  //   let product = {
  //     country: shop.slug,
  //     src,
  //     name: match.name ?? `Product not found [id: ${productId}]`,
  //     lowPrice: shopData.price,
  //     highPrice: shopData.oldPrice,
  //     href: shopData.url,
  //   };

  //   return handleProduct(product, options);
  // };

  getProductById = (productId, src, options) => {
    if (!this.isCalled && !this.products) {
      this.isCalled = true;

      return toast.error('Products not found, add products to the campaign.');
    }

    const country = getState('country');
    const shop = getState('shop');
    const languageHREF = shop.languages.find((item) => item.language.slug === country);

    let country_products = this.products?.filter((product) => product.country === shop.slug.toLowerCase());

    const product = country_products?.find((product) => Number(product.main_id) === Number(productId));

    if (!product) {
      this.notFoundIds.add(String(productId));
      if (/^\d{4,}$/.test(String(productId))) this.missingIds.add(String(productId));

      return {
        name: `Product not found [id: ${productId}]`,
        lowPrice: '00.00',
        highPrice: '00.00',
        src: src,
      };
    }

    if (!languageHREF) {
      this.notFoundIds.add(String(productId));
      console.error(`getProductById: no language found for country "${country}" in shop "${shop.slug}"`);
      return {
        name: `Product not found [id: ${productId}]`,
        lowPrice: '00.00',
        highPrice: '00.00',
        src: src,
      };
    }

    const hrefEntry = product.href?.hrefs?.[languageHREF.language.title];

    if (!hrefEntry) {
      this.notFoundIds.add(String(productId));
      console.error(`getProductById: no href entry for language "${languageHREF.language.title}" in product ${productId}`);
      return {
        name: `Product not found [id: ${productId}]`,
        lowPrice: '00.00',
        highPrice: '00.00',
        src: src,
      };
    }

    const href = shop.origin + hrefEntry.value + '.html';

    let description = '';
    if (options?.useDescription && product.shop_description) {
      const language = countryToLanguage[country?.toLowerCase()];

      const descEntry = product.shop_description[language];
      if (descEntry?.title) {
        description = descEntry.title;
        description = description.replace(product.name, '').trim();
      }
    }

    return handleProduct(
      src ? { ...product, href, src, name: product.name, description } : { ...product, href, name: product.name, description },
      options
    );
  };

  getCategoryTitle = (column) => {
    let slug = getState('country');
    slug = String(slug).toLowerCase();

    // defensive: ensure category_titles and slug field exist
    if (
      !staticTranslations.category_titles ||
      !staticTranslations.category_titles.slug ||
      !Array.isArray(staticTranslations.category_titles.slug)
    ) {
      console.warn('Static translations for category_titles not loaded or slug field missing');
      return undefined;
    }

    const slugIndex = staticTranslations.category_titles.slug.findIndex((item) => item === slug);

    if (slugIndex === -1) {
      toast.error(`Nie znaleziono języka dla ${slug}`);
      return undefined;
    }

    // Case-insensitive key lookup
    const normalizedKeys = Object.keys(staticTranslations.category_titles).reduce((acc, key) => {
      acc[key.toLowerCase()] = key;
      return acc;
    }, {});
    const actualKey = normalizedKeys[column.toLowerCase()];

    if (!actualKey) {
      let message = `Nie znaleziono headera (klucza) dla ${column} w category title (sprawdź wielkość liter)`;
      console.warn(message);
      toast.error(message);
      return undefined;
    }

    const translationsArray = staticTranslations.category_titles[actualKey];
    if (!Array.isArray(translationsArray) || translationsArray.length <= slugIndex) {
      toast.error(`Błąd w danych tłumaczeń dla ${column}`);
      return undefined;
    }

    const title = translationsArray[slugIndex];

    if (title === '' || String(title).trim() === '' || title == null) {
      toast.error(`CATEGORY TITLE Tłumaczenie dla ${slug} ${column} jest puste!`);
      return undefined;
    }

    return title;

    // const country = getState('country');

    // const CSV_CATEGORIES = this.categoriesTitles
    //   ? this.#toCSV(this.categoriesTitles)
    //   : _categoriesTitles;
    // let country_categories = CSV_CATEGORIES.find(
    //   (category) => category.slug === country.toLowerCase()
    // );

    // if (country_categories) {
    //   return country_categories[column];
    // }
    // return undefined;
  };

  getCategoryLink = (category, options) => {
    const shop = getState('shop');
    let slug = getState('country');
    slug = String(slug).toLowerCase();

    // defensive: ensure category_links and slug field exist
    if (
      !staticTranslations.category_links ||
      !staticTranslations.category_links.slug ||
      !Array.isArray(staticTranslations.category_links.slug)
    ) {
      console.warn('Static translations for category_links not loaded or slug field missing');
      return category; // return original category as fallback
    }

    const slugIndex = staticTranslations.category_links.slug.findIndex((item) => item === slug);

    // Case-insensitive key lookup
    const normalizedKeys = Object.keys(staticTranslations.category_links).reduce((acc, key) => {
      acc[key.toLowerCase()] = key;
      return acc;
    }, {});

    // https://www.beliani.ch/sofas/corner-sofas/ => ["sofas", "corner-sofas"]

    // eg. category === https://www.beliani.ch/sofas/corner-sofas/
    const url = new URL(category);
    const path = url.pathname;

    //  we get array of path parts without empty parts
    // (eg. instead of ["", "sofas", "corner-sofas", "" we get ["sofas", "corner-sofas"])
    const categories = path.split('/').filter((part) => part.length > 0);

    let partsTranslations = [];

    categories.forEach((item) => {
      const actualItem = normalizedKeys[item.toLowerCase()];
      if (actualItem) {
        const translation = staticTranslations.category_links[actualItem][slugIndex];
        if (translation) {
          partsTranslations.push(translation);
        } else {
          partsTranslations.push(item);
          toast.error(`Brak tłumaczenia dla '${item}' w języku ${slug}`);
        }
      } else {
        partsTranslations.push(item);
        let message = `Nie znaleziono headera (klucza) dla ${item} w category links (sprawdź wielkość liter)`;
        console.warn(message);
        toast.error(message);
      }
    });

    let translatedLink = new URL(shop.origin + partsTranslations.join('/'));

    return getQueryLink(translatedLink);

    // const shop = getState('shop');
    // const country = getState('country');

    // let new_link = new URL(shop.origin);

    // const category_url = new URL(category);
    // for (const [key, value] of category_url.searchParams.entries()) {
    //   new_link.searchParams.append(key, value);
    // }

    // const CSV_CATEGORIES = this.categoriesLinks
    //   ? this.#toCSV(this.categoriesLinks)
    //   : _categoriesLinks;
    // let country_categories = CSV_CATEGORIES.find(
    //   (category) => category.slug === country.toLowerCase()
    // );

    // const pathnames = category_url.pathname.split('/').filter((pathname) => pathname.length > 0);
    // const parsed_country_categories = [];
    // for (const category of pathnames) {
    //   const categoryCandidate = country_categories[category];
    //   if (categoryCandidate) {
    //     parsed_country_categories.push(categoryCandidate);
    //   } else {
    //     Toastify({
    //       text: `Category <a target="_blank" style="weight: semibold; color: white;" href="https://www.prologistics.info/shop_cats.php?shop_id=1">${category}</a> not found in <a href="https://docs.google.com/spreadsheets/d/1g4YNCi3FzxsYpbP-BWMmz9vBJuZCz_yNIfcatqUf6O8/edit#gid=0" target="_blank" style="weight: semibold; color: white;">data/categories/data.js</a>`,
    //       escapeMarkup: false,
    //       duration: 3000,
    //     }).showToast();
    //   }
    // }
    // new_link.pathname += parsed_country_categories.join('/');
    // if (options && options.origin === false) {
    //   const cutUrl = new URL(getQueryLink(new_link)).pathname;
    //   return cutUrl;
    // }

    // return getQueryLink(new_link);
  };

  getFooter = (column) => {
    let slug = getState('country');
    slug = String(slug).toLowerCase();

    // defensive: ensure footer and slug field exist
    if (
      !staticTranslations.footer ||
      !staticTranslations.footer.slug ||
      !Array.isArray(staticTranslations.footer.slug)
    ) {
      console.warn('Static translations for footer not loaded or slug field missing');
      return undefined;
    }

    const slugIndex = staticTranslations.footer.slug.findIndex((item) => item === slug);

    // Case-insensitive key lookup
    const normalizedKeys = Object.keys(staticTranslations.footer).reduce((acc, key) => {
      acc[key.toLowerCase()] = key;
      return acc;
    }, {});
    const actualKey = normalizedKeys[column.toLowerCase()];

    if (!actualKey) {
      toast.error(`Nie znaleziono tłumaczenia dla ${column} w stopce (sprawdź wielkość liter)`);
      return undefined;
    }

    const footer = staticTranslations.footer[actualKey][slugIndex];

    if (footer === '' || footer == null) {
      // allow empty translation for job links except for PL
      if (slug !== 'pl' && ['Job src', 'Job href'].includes(column)) return undefined;

      console.warn(`FOOTER Tłumaczenie dla ${slug} ${column} jest puste!`);
      return undefined;
    }

    return footer;
    // const CSV_FOOTER = this.footer ? this.#toCSV(this.footer) : _footer;
    // let country_footer = CSV_FOOTER.find((category) => category.slug === country.toLowerCase());
    // if (country_footer) {
    //   return country_footer[column];
    // }
    // return undefined;
  };

  getPhrase = (column) => {
    let slug = getState('country');
    slug = String(slug).toLowerCase();

    // defensive: ensure templates and slug field exist
    if (
      !staticTranslations.templates ||
      !staticTranslations.templates.slug ||
      !Array.isArray(staticTranslations.templates.slug)
    ) {
      console.warn('Static translations for templates not loaded or slug field missing');
      return undefined;
    }

    const slugIndex = staticTranslations.templates.slug.findIndex((item) => item === slug);

    // Case-insensitive key lookup
    const normalizedKeys = Object.keys(staticTranslations.templates).reduce((acc, key) => {
      acc[key.toLowerCase()] = key;
      return acc;
    }, {});
    const actualKey = normalizedKeys[column.toLowerCase()];

    if (!actualKey) {
      toast.error(`Nie znaleziono tłumaczenia dla ${column} w szablonach (sprawdź wielkość liter)`);
      return undefined;
    }

    const template = staticTranslations.templates[actualKey][slugIndex];

    if (template === '' || template == null) {
      return undefined;
    }

    return template;

    // const country = getState('country');
    // const CSV_FOOTER = this.templates ? this.#toCSV(this.templates) : _templates;
    // let country_phrase = CSV_FOOTER.find((category) => category.slug === country.toLowerCase());
    // if (country_phrase) {
    //   return country_phrase[column];
    // }
    // return undefined;
  };

  getHeader = (column) => {
    let slug = getState('country');
    slug = String(slug).toLowerCase();

    // defensive: ensure header and slug field exist
    if (
      !staticTranslations.header ||
      !staticTranslations.header.slug ||
      !Array.isArray(staticTranslations.header.slug)
    ) {
      console.warn('Static translations for header not loaded or slug field missing');
      return undefined;
    }

    const slugIndex = staticTranslations.header.slug.findIndex((item) => item === slug);

    // Case-insensitive key lookup
    const normalizedKeys = Object.keys(staticTranslations.header).reduce((acc, key) => {
      acc[key.toLowerCase()] = key;
      return acc;
    }, {});
    const actualKey = normalizedKeys[column.toLowerCase()];

    if (!actualKey) {
      toast.error(`Nie znaleziono tłumaczenia dla ${column} w nagłówku (sprawdź wielkość liter)`);
      return undefined;
    }

    const header = staticTranslations.header[actualKey][slugIndex];

    if (header === '' || header == null) {
      return undefined;
    }

    return header;

    // const CSV_FOOTER = this.header ? this.#toCSV(this.header) : _header;
    // let country_header = CSV_FOOTER.find((category) => category.slug === country.toLowerCase());
    // if (country_header) {
    //   return country_header[column];
    // }
    // return undefined;
  };

  #toCSV = (data) => {
    const [slugs, ...categoriesDB] = data;
    const csv = [];
    for (let index = 0; index < slugs.length; index++) {
      const slug = slugs[index];
      let parsed_category = {};
      for (const categoryArray of categoriesDB) {
        const key = categoryArray[0];
        parsed_category = {
          slug: slug,
          [key]: categoryArray[index],
          ...parsed_category,
        };
      }
      csv.push(parsed_category);
    }

    return csv;
  };
}
