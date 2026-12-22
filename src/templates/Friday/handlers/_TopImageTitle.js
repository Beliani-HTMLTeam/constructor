import { TopImageTitle } from '../components/TopImageTitle';

export const TopImageTitleHandler = ({ links, queries, TopImageTitle_data, type, country }) => {
  // Per-country patch over TopImageTitle_data:
  // TopImageTitle_data.overrides = { CHFR: { lines: ['newsletterTitleH1Fr', 'newsletterTitleH1Fr'] } }
  const data = { ...TopImageTitle_data, ...TopImageTitle_data?.overrides?.[country] };

  return links?.TopImageTitle_href && links?.TopImageTitle_src
    ? TopImageTitle({
        href: links.TopImageTitle_href,
        src: links.TopImageTitle_src,
        titles: queries?.TopImageTitle ?? [],
        lines: data?.lines,
        eyebrow: data?.eyebrow,
        align: data?.align,
        color: data?.color,
        backgroundColor: data?.backgroundColor,
        type: data?.type,
        renderType: type,
        container: data?.container,
        links: links,
        spaceAfter: data?.spaceAfter,
      })
    : '';
};
