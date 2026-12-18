import { Intro } from '../components/Intro.js';

export const IntroHandler = ({ intro, queries, introCta_href, shopNow, countrySlug, type = 'newsletter', links, getPhrase, theme }) => {
  if (!intro) return '';

  const introColor = intro?.color ?? theme?.primaryText ?? '#ffffff';
  // empty array is truthy so || alone won't trigger the fallback
  const baseText = queries.intro?.length ? queries.intro : 'TRANSLATION NOT FOUND';

  // Optional header + title above the intro paragraph, read from other queries:
  // intro.headerQuery ('intro_header') and intro.titleQuery ('TopImageTitle', rows joined with <br />).
  const queryText = (name) => {
    const value = name ? queries?.[name] : null;
    if (Array.isArray(value)) return value.filter(Boolean).join('<br />');
    return value ?? '';
  };
  // intro.headerCase: 'sentence' turns an all-caps sheet text into "First letter capital, rest lower case"
  // (tags like <br /> are left untouched).
  const toSentenceCase = (text) => {
    let first = true;
    return String(text)
      .split(/(<[^>]*>)/)
      .map((part) => {
        if (part.startsWith('<')) return part;
        let lower = part.toLocaleLowerCase();
        if (first) {
          const idx = lower.search(/\p{L}/u);
          if (idx >= 0) {
            lower = lower.slice(0, idx) + lower.charAt(idx).toLocaleUpperCase() + lower.slice(idx + 1);
            first = false;
          }
        }
        return lower;
      })
      .join('');
  };
  const rawHeaderText = intro?.headerQuery ? queryText(intro.headerQuery) || 'TRANSLATION NOT FOUND' : '';
  const introHeaderText =
    intro?.headerCase === 'sentence' && rawHeaderText !== 'TRANSLATION NOT FOUND' ? toSentenceCase(rawHeaderText) : rawHeaderText;
  const introTitleText = intro?.titleQuery ? queryText(intro.titleQuery) || 'TRANSLATION NOT FOUND' : '';
  const introParagraphText = Array.isArray(baseText) ? baseText.join(' ') : baseText;
  const rawText = intro?.headerQuery || intro?.titleQuery
    ? [introHeaderText, introTitleText, introParagraphText]
    : baseText;
  const titleOverride = intro?.titleOverrides?.[countrySlug] ?? intro?.titleOverride;
  const introText =
    titleOverride && Array.isArray(rawText)
      ? [titleOverride, ...rawText.slice(1)]
      : rawText;
  
  let showCta = true;
  if (intro?.cta === false) showCta = false; 

  const ctaText = intro?.cta?.textOverrides?.[countrySlug] ?? intro?.cta?.text ?? shopNow ?? 'TRANSLATION NOT FOUND';
  const ctaSrc = intro?.cta?.srcByType?.[type] ?? intro?.cta?.src ?? null;
  const ctaVariant = intro?.cta?.variant ?? null;
  const secondaryLinkText = intro?.secondaryLink?.text ?? getPhrase?.('See more');
  const secondaryLinkHref = intro?.secondaryLink?.href ?? links?.Intro_secondary_href ?? introCta_href;

  return Intro({
    spaceTop: intro?.spaceTop ?? 'newsletterBottom45px',
    spaceBottom: intro?.spaceBottom ?? 'newsletterBottom40px',
    paragraphSpace: intro?.paragraphSpace ?? 'newsletterBottom25px',
    text: introText,
    paragraphAlign: intro?.alignment ?? 'center',
    color: introColor,
    backgroundColor: intro?.backgroundColor ?? '#750000',
    ctaHref: introCta_href,
    ctaText,
    ctaSrc,
    ctaVariant,
    secondaryLinkHref: intro?.secondaryLink !== false ? secondaryLinkHref : null,
    secondaryLinkText,
    type,
    theme,
    showCta,
    disableLine: intro?.disableLine ?? false,
    ctaSettings: intro?.cta,
    containerClass: intro?.containerClass,
    options: intro?.options,
    // intro.linkKeys: per-element link from the template's links, e.g. { title: 'TopImageTitle_href' }
    linkHrefs: Object.fromEntries(
      Object.entries(intro?.linkKeys ?? {})
        .map(([elem, key]) => [elem, links?.[key]])
        .filter(([, href]) => href)
    ),
  });
};
