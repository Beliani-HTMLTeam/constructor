import { TopImageTitle } from '../components/TopImageTitle';

export const TopImageTitleHandler = ({ links, queries, TopImageTitle_data, type }) => {
  return links?.TopImageTitle_href && links?.TopImageTitle_src
    ? TopImageTitle({
        href: links.TopImageTitle_href,
        src: links.TopImageTitle_src,
        titles: queries?.TopImageTitle ?? [],
        lines: TopImageTitle_data?.lines,
        eyebrow: TopImageTitle_data?.eyebrow,
        align: TopImageTitle_data?.align,
        color: TopImageTitle_data?.color,
        backgroundColor: TopImageTitle_data?.backgroundColor,
        type: TopImageTitle_data?.type,
        renderType: type,
        container: TopImageTitle_data?.container,
        links: links,
        spaceAfter: TopImageTitle_data?.spaceAfter,
      })
    : '';
};
