import { getState, setState } from '@/main/state/appState.js';

export const PREVIEW_MODE = { DESKTOP: 'desktop', TABLET: 'tablet', MOBILE: 'mobile' };
export const PREVIEW_ORIENT = { PORTRAIT: 'portrait', LANDSCAPE: 'landscape' };

export const PREVIEW_SIZES = {
  [PREVIEW_MODE.TABLET]: { width: 820, height: 1180 },
  [PREVIEW_MODE.MOBILE]: { width: 390, height: 844 },
};

const PREVIEW_ROOT_SELECTOR = '#app-content';

// Poppins is the live pages' base font, so an explicit font-family (arial, ...) stands out in the preview
const BASE_FONT_HEAD = [
  '<link rel="preconnect" href="https://fonts.googleapis.com">',
  '<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>',
  '<link href="https://fonts.googleapis.com/css2?family=Poppins:wght@300;400;600;700&display=swap" rel="stylesheet">',
  "<style>html{font-family:'Poppins',sans-serif}</style>",
].join('');

const MODE_TITLES = { [PREVIEW_MODE.TABLET]: 'Tablet preview', [PREVIEW_MODE.MOBILE]: 'Mobile preview' };

export function getFrameSize(mode, orient) {
  const size = PREVIEW_SIZES[mode];
  if (!size) return null;

  return orient === PREVIEW_ORIENT.LANDSCAPE ? { width: size.height, height: size.width } : size;
}

function executeScripts(rootElement) {
  rootElement.querySelectorAll('script').forEach((oldScript) => {
    const newScript = document.createElement('script');

    for (const attribute of oldScript.attributes) {
      newScript.setAttribute(attribute.name, attribute.value);
    }

    newScript.text = oldScript.textContent || '';
    oldScript.replaceWith(newScript);
  });
}

function toFrameDocument(html) {
  const headOpeningTag = /<head[^>]*>/i;

  if (/^\s*<!doctype/i.test(html)) {
    return headOpeningTag.test(html)
      ? html.replace(headOpeningTag, (tag) => tag + BASE_FONT_HEAD)
      : BASE_FONT_HEAD + html;
  }

  return [
    '<!doctype html><html><head>',
    '<meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1">',
    BASE_FONT_HEAD,
    `</head><body style="margin:0">${html}</body></html>`,
  ].join('');
}

// the iframe never scrolls itself (#app does), so its height follows the content; the device height is the minimum
function fitFrameToContent(frame, minHeight) {
  const frameDocument = frame.contentDocument;
  const frameWindow = frame.contentWindow;
  if (!frameDocument || !frameWindow) return;

  const setHeight = () => {
    const contentHeight = Math.ceil(frameDocument.documentElement.getBoundingClientRect().height);
    frame.style.height = `${Math.max(contentHeight, minHeight)}px`;
  };

  setHeight();
  new frameWindow.ResizeObserver(setHeight).observe(frameDocument.documentElement);
}

function renderInFrame(root, html, mode, size) {
  const frame = document.createElement('iframe');
  frame.className = 'preview-frame';
  frame.title = MODE_TITLES[mode];
  frame.scrolling = 'no';
  frame.style.width = `${size.width}px`;
  frame.style.height = `${size.height}px`;
  frame.addEventListener('load', () => fitFrameToContent(frame, size.height));
  frame.srcdoc = toFrameDocument(html);

  root.replaceChildren(frame);
}

function renderInline(root, html) {
  root.innerHTML = html;
  executeScripts(root);
}

export function showPreview(html, root = document.querySelector(PREVIEW_ROOT_SELECTOR)) {
  if (!root) return;

  const mode = getState('previewMode');
  const size = getFrameSize(mode, getState('previewOrient'));

  if (size) {
    renderInFrame(root, html, mode, size);
  } else {
    renderInline(root, html);
  }
}

export function setPreviewMode(mode, orient = PREVIEW_ORIENT.PORTRAIT) {
  setState('previewOrient', orient);
  setState('previewMode', mode);

  const renderedHtml = getState('html');
  if (renderedHtml) showPreview(renderedHtml);
}
